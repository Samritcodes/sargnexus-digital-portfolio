export const CrtPostShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uAberration: { value: 0.0014 },
    uGrain: { value: 0.036 },
    uVignette: { value: 0.28 },
    uGlitchIntensity: { value: 0.2 },
    uRippleStrength: { value: 0.0 },
    uRippleY: { value: 0.52 },
    uTransitionSurge: { value: 0.0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uAberration;
    uniform float uGrain;
    uniform float uVignette;
    uniform float uGlitchIntensity;
    uniform float uRippleStrength;
    uniform float uRippleY;
    uniform float uTransitionSurge;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float dist = length(centered);

      // Micro CRT barrel curvature + gentle transition zoom-pulse
      vec2 curvedUv = centered * (1.0 + 0.03 * dist * dist - uTransitionSurge * 0.045) + 0.5;
      if (curvedUv.x < 0.0 || curvedUv.x > 1.0 || curvedUv.y < 0.0 || curvedUv.y > 1.0) {
        gl_FragColor = vec4(0.01, 0.01, 0.012, 1.0);
        return;
      }

      // Signature horizontal liquid-ripple seam
      if (uRippleStrength > 0.001) {
        float bandDist = abs(curvedUv.y - uRippleY);
        float bandMask = exp(-bandDist * bandDist * 220.0) * uRippleStrength;
        float waveA = sin(curvedUv.y * 210.0 + uTime * 4.2 + curvedUv.x * 14.0);
        float waveB = cos(curvedUv.y * 360.0 - uTime * 2.8);
        curvedUv.x += (waveA * 0.007 + waveB * 0.008) * bandMask;
        curvedUv.y += sin(curvedUv.x * 75.0 + uTime * 2.2) * 0.003 * bandMask;
      }

      // Chromatic aberration radially outward + subtle surge during transitions
      float totalAberration = uAberration + uTransitionSurge * 0.0045;
      vec2 shift = centered * totalAberration * (0.6 + dist * 2.2);
      float r = texture2D(tDiffuse, curvedUv + shift).r;
      float g = texture2D(tDiffuse, curvedUv).g;
      float b = texture2D(tDiffuse, curvedUv - shift).b;
      vec3 col = vec3(r, g, b);

      // Subtle CRT scanline modulation
      float scan = sin(curvedUv.y * 900.0) * 0.01;
      col -= scan;

      // Sparse 1px horizontal glitch dashes
      float rowBucket = floor(curvedUv.y * 420.0);
      float timeBucket = floor(uTime * 11.0);
      float rowRand = hash(vec2(rowBucket, timeBucket));
      if (rowRand > 0.997) {
        float xStart = hash(vec2(rowBucket * 3.1, timeBucket));
        float xLen = 0.02 + 0.03 * hash(vec2(rowBucket, timeBucket + 4.0));
        if (curvedUv.x > xStart && curvedUv.x < xStart + xLen) {
          col += vec3(0.28, 0.25, 0.18) * uGlitchIntensity * 2.2;
        }
      }

      // Animated film grain
      float grain = (hash(curvedUv * 1200.0 + fract(uTime * 17.3)) - 0.5) * uGrain;
      col += grain;

      // Edge vignette
      float vig = smoothstep(0.35, 0.95, dist);
      col *= 1.0 - vig * uVignette;

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `,
};
