import * as THREE from 'three';

function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function createMilkmaidPointsGeometry(count = 24000): THREE.BufferGeometry {
  const rand = seededRand(1658);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 3);

  const pushPoint = (
    idx: number,
    x: number,
    y: number,
    z: number,
    r: number,
    g: number,
    b: number,
  ) => {
    const i3 = idx * 3;
    positions[i3] = x;
    positions[i3 + 1] = y;
    positions[i3 + 2] = z;

    // Vermeer chiaroscuro: warmer/brighter from upper-left (-x, +y), deeper shadow on right (+x)
    const lightDir = THREE.MathUtils.clamp(0.75 - x * 0.65 + y * 0.35 + z * 0.25, 0.22, 1.35);
    colors[i3] = Math.min(1, r * lightDir);
    colors[i3 + 1] = Math.min(1, g * lightDir);
    colors[i3 + 2] = Math.min(1, b * lightDir);

    seeds[i3] = rand() * Math.PI * 2;
    seeds[i3 + 1] = 0.4 + rand() * 0.9;
    seeds[i3 + 2] = rand();
  };

  const sampleShell = (rx: number, ry: number, rz: number) => {
    const u = rand() * Math.PI * 2;
    const v = Math.acos(2 * rand() - 1);
    const rad = Math.pow(rand(), 0.35);
    return {
      x: Math.sin(v) * Math.cos(u) * rx * rad,
      y: Math.cos(v) * ry * rad,
      z: Math.sin(v) * Math.sin(u) * rz * rad,
    };
  };

  for (let i = 0; i < count; i++) {
    const p = i / count;

    if (p < 0.17) {
      // Linen headscarf & cap (bright ivory/cream with folded wing back)
      const s = sampleShell(0.24, 0.27, 0.26);
      const wing = rand() > 0.68 ? 0.12 : 0;
      pushPoint(
        i,
        0.22 + s.x + wing,
        0.78 + s.y - wing * 0.5,
        s.z - wing * 0.3,
        0.96,
        0.94,
        0.89,
      );
    } else if (p < 0.23) {
      // Face & neck tilted gently downward toward pitcher
      const s = sampleShell(0.14, 0.16, 0.16);
      pushPoint(i, 0.14 + s.x, 0.68 + s.y, 0.08 + s.z, 0.85, 0.67, 0.52);
    } else if (p < 0.44) {
      // Warm yellow/ochre bodice & puffed sleeves
      const t = rand();
      const s = sampleShell(0.27 + t * 0.04, 0.34, 0.25);
      const fold = Math.sin(s.x * 22 + s.y * 10) * 0.08;
      pushPoint(
        i,
        0.24 + s.x,
        0.26 + s.y,
        s.z,
        0.86 + fold,
        0.67 + fold * 0.8,
        0.28,
      );
    } else if (p < 0.52) {
      // Forearms reaching forward + earthenware pouring jug
      const isJug = rand() > 0.55;
      if (isJug) {
        const s = sampleShell(0.11, 0.13, 0.11);
        pushPoint(i, -0.14 + s.x, 0.07 + s.y, 0.14 + s.z, 0.72, 0.39, 0.24);
      } else {
        const arm = rand() > 0.5 ? 1 : -1;
        const t = rand();
        const s = sampleShell(0.06, 0.06, 0.06);
        pushPoint(
          i,
          0.16 - t * 0.28 + s.x,
          0.26 - t * 0.16 + s.y,
          arm * 0.1 + s.z,
          0.78,
          0.61,
          0.46,
        );
      }
    } else if (p < 0.55) {
      // Thin luminous milk stream pouring down into bowl
      const t = rand();
      const jitter = (rand() - 0.5) * 0.018;
      pushPoint(i, -0.22 + jitter, 0.02 - t * 0.24, 0.14 + jitter, 0.96, 0.96, 0.94);
    } else if (p < 0.78) {
      // Iconic ultramarine/cobalt blue apron + red underskirt edge
      const s = sampleShell(0.32, 0.48, 0.28);
      const isRedSkirt = s.x > 0.18 && rand() > 0.45;
      const crease = Math.sin(s.x * 26) * 0.09;
      if (isRedSkirt) {
        pushPoint(i, 0.24 + s.x, -0.35 + s.y, s.z, 0.62, 0.22, 0.18);
      } else {
        pushPoint(
          i,
          0.2 + s.x,
          -0.33 + s.y,
          s.z + 0.03,
          0.14 + crease * 0.4,
          0.42 + crease * 0.6,
          0.78 + crease,
        );
      }
    } else if (p < 0.88) {
      // Wicker basket, bread loaves & glazed bowl on table
      const item = rand();
      if (item < 0.45) {
        const s = sampleShell(0.18, 0.1, 0.16);
        pushPoint(i, -0.52 + s.x, -0.2 + s.y, 0.08 + s.z, 0.78, 0.61, 0.35);
      } else if (item < 0.75) {
        const s = sampleShell(0.13, 0.08, 0.13);
        pushPoint(i, -0.23 + s.x, -0.22 + s.y, 0.13 + s.z, 0.68, 0.42, 0.24);
      } else {
        const s = sampleShell(0.11, 0.07, 0.11);
        pushPoint(i, -0.35 + s.x, -0.18 + s.y, -0.02 + s.z, 0.85, 0.7, 0.44);
      }
    } else {
      // Draped indigo tablecloth & table surface
      const tx = -0.78 + rand() * 0.82;
      const tz = -0.25 + rand() * 0.55;
      const drop = tx < -0.55 || tz > 0.2 ? -rand() * 0.32 : 0;
      const ty = -0.31 + drop + (rand() - 0.5) * 0.03;
      pushPoint(i, tx, ty, tz, 0.18, 0.38, 0.56);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
  return geo;
}

export function createMilkmaidPointsMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
    uniforms: {
      uTime: { value: 0 },
      uDispersion: { value: 0 },
      uPointScale: { value: 1 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aSeed;
      uniform float uTime;
      uniform float uDispersion;
      uniform float uPointScale;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vColor = color;
        vec3 pos = position;

        // Subtle organic breath
        float phase = aSeed.x + uTime * 1.1;
        pos.x += sin(phase) * 0.008;
        pos.y += cos(phase * 0.8) * 0.008;

        // Curl-like dispersion for Slide 03
        if (uDispersion > 0.001) {
          float wave = sin(pos.y * 4.5 + uTime * 1.4 + aSeed.x);
          float swirl = cos(pos.x * 4.0 + uTime * 1.1 + aSeed.z * 6.2831);
          vec3 drift = vec3(
            0.42 + wave * 0.35 + aSeed.z * 0.45,
            0.38 + abs(swirl) * 0.55,
            (aSeed.z - 0.5) * 0.75
          ) * uDispersion * (0.45 + aSeed.z * 0.9);
          pos += drift;
          vColor = mix(vColor, vec3(0.76, 0.72, 0.98), uDispersion * 0.65);
        }

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = (6.8 * aSeed.y * uPointScale * uPixelRatio) / max(-mvPosition.z, 0.5);
        vAlpha = mix(0.82, 0.55, uDispersion);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        if (d > 0.5) discard;
        float glow = smoothstep(0.5, 0.05, d);
        gl_FragColor = vec4(vColor * (0.75 + glow * 0.65), glow * vAlpha);
      }
    `,
  });
}
