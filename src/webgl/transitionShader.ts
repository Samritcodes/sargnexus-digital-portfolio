export const StageTransitionShader = {
  uniforms: {
    tSceneA: { value: null },
    tSceneB: { value: null },
    uMode: { value: 0 }, // 0: direct tSceneA, 1: horizontal split wipe (A top -> B bottom), 2: rotating castle A -> zooming tilted portal B
    uProgress: { value: 0 },
    uTime: { value: 0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tSceneA;
    uniform sampler2D tSceneB;
    uniform float uMode;
    uniform float uProgress;
    uniform float uTime;
    varying vec2 vUv;

    vec2 rotate2D(vec2 p, float angle) {
      float c = cos(angle);
      float s = sin(angle);
      return mat2(c, -s, s, c) * p;
    }

    void main() {
      // Mode 0: direct pass-through of Scene A
      if (uMode < 0.5) {
        gl_FragColor = texture2D(tSceneA, vUv);
        return;
      }

      // Mode 1: Horizontal split-screen wipe (Robotic Corridor -> Infinite Castle, bottom-to-top reveal)
      if (uMode < 1.5) {
        float t = clamp(uProgress, 0.0, 1.0);
        float eased = t * t * (3.0 - 2.0 * t);
        // splitY rises smoothly from 0.0 (100% Scene A) to 1.0 (100% Scene B)
        float splitY = eased;
        float seamDist = abs(vUv.y - splitY);
        float seamWave = sin(vUv.x * 42.0 + uTime * 4.5) * 0.005 * exp(-seamDist * seamDist * 320.0);

        vec2 uvA = vec2(vUv.x, clamp(vUv.y - eased * 0.32, 0.0, 1.0));
        vec2 uvB = vec2(vUv.x, clamp(vUv.y + (1.0 - eased) * 0.14, 0.0, 1.0));
        vec4 colA = texture2D(tSceneA, uvA);
        vec4 colB = texture2D(tSceneB, uvB);

        // Soft feathered horizontal seam with subtle cyan-teal energy glow
        float mask = smoothstep(splitY - 0.028, splitY + 0.028, vUv.y + seamWave);
        vec4 blended = mix(colB, colA, mask);
        float seamGlow = exp(-seamDist * seamDist * 550.0) * sin(t * 3.14159);
        blended.rgb += vec3(0.18, 0.55, 0.88) * seamGlow * 0.25;
        gl_FragColor = blended;
        return;
      }

      // Mode 2: Smooth depth-dive radial aperture crossfade (Infinite Castle -> Yokocho Finale, zero sharp tile edges)
      float t = clamp(uProgress, 0.0, 1.0);
      float eased = t * t * (3.0 - 2.0 * t);

      // Gently zoom deeper into the glowing chasm of Infinite Castle
      vec2 castleCentered = vUv - 0.5;
      float castleAngle = eased * 0.12;
      float castleScale = 1.0 / (1.0 + eased * 0.72);
      vec2 castleUv = rotate2D(castleCentered * castleScale, castleAngle) + 0.5;
      vec4 castleCol = texture2D(tSceneA, clamp(castleUv, 0.01, 0.99));
      castleCol.rgb *= mix(1.0, 0.42, eased);

      // Smoothly advance camera forward into the warm-lit Yokocho Finale
      float finaleScale = mix(0.76, 1.0, eased);
      vec2 finaleUv = (vUv - 0.5) * finaleScale + 0.5;
      vec4 finaleCol = texture2D(tSceneB, clamp(finaleUv, 0.005, 0.995));

      // Soft, wide-feathered radial aperture + smooth global opacity crossfade
      float aspectDist = length((vUv - 0.5) * vec2(1.22, 1.0));
      float radius = mix(-0.18, 1.15, eased);
      float feather = mix(0.32, 0.42, 1.0 - eased);
      float radialMask = smoothstep(radius + feather, radius - feather, aspectDist);
      float globalFade = smoothstep(0.12, 0.92, eased);
      float mixAmt = clamp(max(radialMask * 0.85, globalFade), 0.0, 1.0);

      // Subtle warm atmospheric bridge around the transition midpoint
      float warmBridge = sin(eased * 3.14159) * 0.14;
      vec4 finalCol = mix(castleCol, finaleCol, mixAmt);
      finalCol.rgb += vec3(0.85, 0.28, 0.08) * warmBridge * (1.0 - aspectDist * 0.5);
      gl_FragColor = finalCol;
    }
  `,
};
