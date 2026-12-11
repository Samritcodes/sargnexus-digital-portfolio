import * as THREE from 'three';

function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function createDeckPlateTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#202530';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(255,255,255,0.09)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(180,200,225,0.06)';
  for (let x = 14; x < 256; x += 32) {
    for (let y = 6; y < 256; y += 32) {
      ctx.fillRect(x, y, 12, 18);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 24);
  return tex;
}

function createPcbTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#23a44c';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#90f5af';
  ctx.lineWidth = 3;
  for (let i = 24; i < 232; i += 28) {
    ctx.beginPath();
    ctx.moveTo(18, i);
    ctx.lineTo(238, i);
    ctx.stroke();
  }
  ctx.fillStyle = '#14171c';
  ctx.fillRect(54, 54, 72, 72);
  ctx.fillRect(148, 134, 58, 62);
  ctx.fillStyle = '#f2fff6';
  ctx.fillRect(22, 22, 26, 26);
  ctx.fillRect(172, 32, 42, 22);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCastleFacadeTexture(seed: number): THREE.CanvasTexture {
  const rand = seededRand(seed);
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#406a8f';
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(12, 28, 46, 0.55)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  for (let x = 0; x < 512; x += 44) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }

  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 5; col++) {
      const wx = 20 + col * 98;
      const wy = 22 + row * 82;
      const lit = rand() > 0.78;
      ctx.fillStyle = lit ? '#f2fbff' : '#0b2238';
      ctx.fillRect(wx, wy, 58, 48);
      ctx.strokeStyle = '#78add4';
      ctx.lineWidth = 3;
      ctx.strokeRect(wx, wy, 58, 48);
      if (!lit) {
        ctx.fillStyle = '#254a6b';
        ctx.fillRect(wx + 27, wy + 3, 4, 42);
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createShutterTexture(label: string, accent: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  // Warm richly lit yokocho timber & terracotta facade
  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, '#782214');
  bg.addColorStop(0.55, '#52150c');
  bg.addColorStop(1, '#2b0905');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Corrugated shutter & timber paneling
  for (let y = 0; y < 512; y += 16) {
    ctx.fillStyle = y % 32 === 0 ? 'rgba(255, 145, 70, 0.16)' : 'rgba(0, 0, 0, 0.22)';
    ctx.fillRect(0, y, 512, 10);
  }

  // Glowing amber shoji storefront window
  const winGrad = ctx.createLinearGradient(0, 180, 0, 480);
  winGrad.addColorStop(0, 'rgba(255, 195, 95, 0.72)');
  winGrad.addColorStop(1, 'rgba(220, 75, 22, 0.35)');
  ctx.fillStyle = winGrad;
  ctx.fillRect(36, 180, 215, 290);
  ctx.strokeStyle = 'rgba(255, 215, 130, 0.75)';
  ctx.lineWidth = 4;
  ctx.strokeRect(36, 180, 215, 290);

  // Shoji lattice bars
  ctx.strokeStyle = 'rgba(65, 18, 10, 0.65)';
  ctx.lineWidth = 3;
  for (let gx = 90; gx < 240; gx += 54) {
    ctx.beginPath();
    ctx.moveTo(gx, 180);
    ctx.lineTo(gx, 470);
    ctx.stroke();
  }
  for (let gy = 250; gy < 460; gy += 72) {
    ctx.beginPath();
    ctx.moveTo(36, gy);
    ctx.lineTo(251, gy);
    ctx.stroke();
  }

  // Illuminated shop signboard
  ctx.fillStyle = '#330b06';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 5;
  ctx.fillRect(284, 38, 182, 396);
  ctx.strokeRect(284, 38, 182, 396);

  ctx.fillStyle = accent;
  ctx.font = '800 30px monospace';
  ctx.textAlign = 'center';
  const chars = label.split('');
  chars.forEach((ch, idx) => {
    ctx.fillText(ch, 375, 92 + idx * 36);
  });
  ctx.textAlign = 'left';

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRadialGlowTexture(inner: string, mid: string, outer: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.35, mid);
  grad.addColorStop(1, outer);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export interface CorridorStage {
  group: THREE.Group;
  arms: { upper: THREE.Object3D; wrist: THREE.Object3D; side: number; index: number }[];
  centerChips: THREE.Mesh[];
  cursorLight: THREE.PointLight;
  cursorHalo: THREE.Sprite;
  pulseLight: THREE.PointLight;
  pulseOrb: THREE.Group;
}

export function createFurnishedCorridor(): CorridorStage {
  const group = new THREE.Group();
  const arms: { upper: THREE.Object3D; wrist: THREE.Object3D; side: number; index: number }[] = [];
  const centerChips: THREE.Mesh[] = [];

  const deckTex = createDeckPlateTexture();
  const pcbTex = createPcbTexture();

  // Floor deck with crisp brushed texture
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 48),
    new THREE.MeshStandardMaterial({
      color: '#2a303d',
      map: deckTex,
      roughness: 0.45,
      metalness: 0.45,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -2.25, -14);
  group.add(floor);

  // Clean bright brushed-steel center conveyor rails
  const brightRailMat = new THREE.MeshStandardMaterial({
    color: '#c7d0dd',
    roughness: 0.28,
    metalness: 0.65,
  });
  const darkTrackMat = new THREE.MeshStandardMaterial({
    color: '#1b1f27',
    roughness: 0.5,
    metalness: 0.55,
  });
  const centerBed = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.1, 46), darkTrackMat);
  centerBed.position.set(0, -2.2, -14);
  group.add(centerBed);

  [-0.42, 0.42].forEach((rx) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, 46), brightRailMat);
    rail.position.set(rx, -2.18, -14);
    group.add(rail);
  });

  // High-visibility orange, crimson & gold parallel power conduits
  const cableConfigs = [
    { x: 1.94, color: '#ff7d1a', emissive: '#592000', r: 0.042 },
    { x: 2.09, color: '#e6392e', emissive: '#4d0808', r: 0.036 },
    { x: 2.23, color: '#ffbe2e', emissive: '#4f3300', r: 0.03 },
  ];
  cableConfigs.forEach((cfg) => {
    [-1, 1].forEach((side) => {
      const conduit = new THREE.Mesh(
        new THREE.CylinderGeometry(cfg.r, cfg.r, 46, 10),
        new THREE.MeshStandardMaterial({
          color: cfg.color,
          emissive: cfg.emissive,
          roughness: 0.28,
          metalness: 0.2,
        }),
      );
      conduit.rotation.x = Math.PI / 2;
      conduit.position.set(side * cfg.x, -2.14, -14);
      group.add(conduit);
    });
  });

  // Surgical pale-silver robotic armor materials (clean studio contrast, NO green tint!)
  const armorMidMat = new THREE.MeshStandardMaterial({
    color: '#9aa5b5',
    roughness: 0.42,
    metalness: 0.35,
  });
  const jointDarkMat = new THREE.MeshStandardMaterial({
    color: '#20242d',
    roughness: 0.45,
    metalness: 0.65,
  });
  const capSilverMat = new THREE.MeshStandardMaterial({
    color: '#e5ebf4',
    roughness: 0.22,
    metalness: 0.72,
  });
  const pcbMat = new THREE.MeshStandardMaterial({
    map: pcbTex,
    emissive: '#0e4a20',
    emissiveIntensity: 0.45,
    roughness: 0.38,
  });
  const orangeWireMat = new THREE.MeshStandardMaterial({
    color: '#ff7d24',
    emissive: '#451800',
    roughness: 0.32,
  });

  const pedGeo = new THREE.CylinderGeometry(0.15, 0.2, 0.85, 16);
  const pcbGeo = new THREE.BoxGeometry(0.52, 0.055, 0.52);
  const bollardGeo = new THREE.CylinderGeometry(0.085, 0.105, 0.56, 12);
  const bollardCapGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.07, 12);
  const coilGeo = new THREE.CylinderGeometry(0.16, 0.19, 0.58, 16);

  // Smooth S-curved industrial robotic arm curves (matching reference silhouette!)
  const flangeGeo = new THREE.CylinderGeometry(0.48, 0.62, 0.28, 20);
  const turretGeo = new THREE.CylinderGeometry(0.32, 0.38, 0.44, 18);
  const servoJointGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.48, 16);
  const wristCylinderGeo = new THREE.CylinderGeometry(0.17, 0.14, 0.46, 16);

  const armPipeMat = new THREE.MeshStandardMaterial({
    color: '#e2e9f2',
    roughness: 0.32,
    metalness: 0.24,
  });
  const blueWireMat = new THREE.MeshStandardMaterial({ color: '#2b8cff', roughness: 0.35 });
  const greenWireMat = new THREE.MeshStandardMaterial({ color: '#2bd965', roughness: 0.35 });

  // Pre-build shared S-curve arm geometries for left (-1) and right (+1)
  const buildArmTube = (side: number) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 3.1, -1.65, 0),
      new THREE.Vector3(side * 2.55, -0.82, 0),
      new THREE.Vector3(side * 2.95, 0.15, 0),
      new THREE.Vector3(side * 2.15, 0.85, 0),
      new THREE.Vector3(side * 1.48, 0.58, 0),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.22, 14, false);
  };
  const armTubeLeft = buildArmTube(-1);
  const armTubeRight = buildArmTube(1);

  const buildArmWireTube = (side: number, offsetZ: number) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 2.9, -1.6, offsetZ),
      new THREE.Vector3(side * 2.38, -0.8, offsetZ),
      new THREE.Vector3(side * 2.75, 0.12, offsetZ),
      new THREE.Vector3(side * 2.02, 0.72, offsetZ),
      new THREE.Vector3(side * 1.48, 0.45, offsetZ),
    ]);
    return new THREE.TubeGeometry(curve, 18, 0.022, 6, false);
  };
  const armWireLeftA = buildArmWireTube(-1, 0.18);
  const armWireLeftB = buildArmWireTube(-1, -0.18);
  const armWireRightA = buildArmWireTube(1, 0.18);
  const armWireRightB = buildArmWireTube(1, -0.18);

  for (let i = 0; i < 16; i++) {
    const z = 3.6 - i * 2.1;

    // Center slot frame + individually pulsing green LED chip
    const slotFrame = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.05, 0.52), brightRailMat);
    slotFrame.position.set(0, -2.14, z);
    group.add(slotFrame);

    const slotWell = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.06, 0.36), jointDarkMat);
    slotWell.position.set(0, -2.13, z);
    group.add(slotWell);

    const chip = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.07, 0.16),
      new THREE.MeshBasicMaterial({ color: '#11ff00' }),
    );
    chip.position.set(0, -2.11, z);
    centerChips.push(chip);
    group.add(chip);

    [-1, 1].forEach((side) => {
      // Inner taller PCB pedestal with silver collar + green traced circuit board
      const ped = new THREE.Mesh(pedGeo, jointDarkMat);
      ped.position.set(side * 1.1, -1.82, z);
      group.add(ped);

      const pcbFrame = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.05, 0.58), brightRailMat);
      pcbFrame.position.set(side * 1.1, -1.4, z);
      group.add(pcbFrame);

      const pcb = new THREE.Mesh(pcbGeo, pcbMat);
      pcb.position.set(side * 1.1, -1.37, z);
      group.add(pcb);

      // Flanking silver-capped bollard
      const bollard = new THREE.Mesh(bollardGeo, jointDarkMat);
      bollard.position.set(side * 0.72, -1.96, z + 0.55);
      group.add(bollard);

      const cap = new THREE.Mesh(bollardCapGeo, capSilverMat);
      cap.position.set(side * 0.72, -1.66, z + 0.55);
      group.add(cap);

      // Outer coil canister + curved orange jumper tube
      const coil = new THREE.Mesh(coilGeo, jointDarkMat);
      coil.position.set(side * 1.66, -1.96, z - 0.35);
      group.add(coil);

      const jumperCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 1.66, -1.7, z - 0.35),
        new THREE.Vector3(side * 1.84, -1.76, z - 0.12),
        new THREE.Vector3(side * 2.0, -2.12, z + 0.12),
      ]);
      const jumper = new THREE.Mesh(
        new THREE.TubeGeometry(jumperCurve, 10, 0.025, 8, false),
        orangeWireMat,
      );
      group.add(jumper);

      // Sculpted S-curved articulated robotic arm assembly
      const flange = new THREE.Mesh(flangeGeo, armPipeMat);
      flange.position.set(side * 3.1, -2.1, z);
      group.add(flange);

      const turret = new THREE.Mesh(turretGeo, armorMidMat);
      turret.position.set(side * 3.1, -1.74, z);
      group.add(turret);

      const armPivot = new THREE.Group();
      armPivot.position.set(0, 0, z);

      const armMesh = new THREE.Mesh(side < 0 ? armTubeLeft : armTubeRight, armPipeMat);
      armPivot.add(armMesh);

      // Servo joint knuckles along the S-curve
      const k1 = new THREE.Mesh(servoJointGeo, armorMidMat);
      k1.rotation.x = Math.PI / 2;
      k1.position.set(side * 2.55, -0.82, 0);
      armPivot.add(k1);

      const k2 = new THREE.Mesh(servoJointGeo, jointDarkMat);
      k2.rotation.x = Math.PI / 2;
      k2.position.set(side * 2.95, 0.15, 0);
      armPivot.add(k2);

      // Colored servo cable bundles hugging the S-curve
      armPivot.add(new THREE.Mesh(side < 0 ? armWireLeftA : armWireRightA, orangeWireMat));
      armPivot.add(new THREE.Mesh(side < 0 ? armWireLeftB : armWireRightB, side < 0 ? blueWireMat : greenWireMat));

      const wristPivot = new THREE.Group();
      wristPivot.position.set(side * 1.48, 0.56, 0);

      const wristCyl = new THREE.Mesh(wristCylinderGeo, jointDarkMat);
      wristCyl.position.y = -0.22;
      wristPivot.add(wristCyl);

      const gripper = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.34), armorMidMat);
      gripper.position.y = -0.46;
      wristPivot.add(gripper);

      armPivot.add(wristPivot);
      arms.push({ upper: armPivot, wrist: wristPivot, side, index: i });
      group.add(armPivot);
    });
  }

  // Architectural ceiling light gantry + luminous linear bars + soft volumetric shafts
  const glowBeamTex = createRadialGlowTexture(
    'rgba(185, 240, 255, 0.92)',
    'rgba(78, 185, 255, 0.34)',
    'rgba(10, 28, 52, 0)',
  );
  const gantryMat = new THREE.MeshStandardMaterial({
    color: '#1b2230',
    roughness: 0.45,
    metalness: 0.65,
  });
  const lightBarMat = new THREE.MeshBasicMaterial({ color: '#c4f2ff' });
  const shaftMat = new THREE.MeshBasicMaterial({
    map: glowBeamTex,
    transparent: true,
    opacity: 0.24,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  for (let b = 0; b < 8; b++) {
    const gz = 2.4 - b * 3.8;
    const arch = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.14, 0.22), gantryMat);
    arch.position.set(0, 2.02, gz);
    group.add(arch);

    const lightBar = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.06, 0.14), lightBarMat);
    lightBar.position.set(0, 1.94, gz);
    group.add(lightBar);

    const fixtureLight = new THREE.PointLight('#7cd4ff', b % 2 === 0 ? 4.2 : 2.6, 8.5, 1.6);
    fixtureLight.position.set(0, 1.78, gz);
    group.add(fixtureLight);

    const beamPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.6), shaftMat);
    beamPlane.position.set(0, 0.35, gz);
    group.add(beamPlane);
  }

  // Traveling luminous energy orb & halo gliding down the center conveyor track
  const pulseOrb = new THREE.Group();
  const pulseCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 16, 16),
    new THREE.MeshBasicMaterial({ color: '#ffb870' }),
  );
  pulseOrb.add(pulseCore);

  const orbHaloTex = createRadialGlowTexture(
    'rgba(255, 220, 150, 1)',
    'rgba(255, 102, 24, 0.65)',
    'rgba(255, 60, 0, 0)',
  );
  const pulseSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: orbHaloTex,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  pulseSprite.scale.set(1.55, 1.55, 1);
  pulseOrb.add(pulseSprite);
  pulseOrb.position.set(0, -1.92, 0);
  group.add(pulseOrb);

  const pulseLight = new THREE.PointLight('#ff6e1a', 15, 11, 1.35);
  pulseLight.position.set(0, -1.75, 0);
  group.add(pulseLight);

  // Moody architectural studio lighting (contrasts crisp silver steel against glowing cursor + overhead shafts)
  const hemi = new THREE.HemisphereLight('#b8d6f5', '#0e131c', 0.68);
  group.add(hemi);

  const overheadKey = new THREE.DirectionalLight('#eef6ff', 1.35);
  overheadKey.position.set(0.5, 6.0, 4.5);
  group.add(overheadKey);

  const rimBack = new THREE.DirectionalLight('#6cbdff', 1.45);
  rimBack.position.set(0, 2.6, -15);
  group.add(rimBack);

  const cursorLight = new THREE.PointLight('#80ddff', 18, 18, 1.25);
  cursorLight.position.set(0, 0.5, 2.0);
  group.add(cursorLight);

  const cursorHaloTex = createRadialGlowTexture(
    'rgba(210, 246, 255, 0.9)',
    'rgba(78, 195, 255, 0.38)',
    'rgba(20, 90, 180, 0)',
  );
  const cursorHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: cursorHaloTex,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  cursorHalo.scale.set(3.4, 3.4, 1);
  cursorHalo.position.copy(cursorLight.position);
  group.add(cursorHalo);

  return { group, arms, centerChips, cursorLight, cursorHalo, pulseLight, pulseOrb };
}

export interface CastleStage {
  group: THREE.Group;
  motes: THREE.Points;
  cursorLight: THREE.PointLight;
  cursorHalo: THREE.Sprite;
}

export function createInfiniteCastle(): CastleStage {
  const group = new THREE.Group();
  const rand = seededRand(909);

  const facadeTexA = createCastleFacadeTexture(101);
  const facadeTexB = createCastleFacadeTexture(202);

  const towerMatA = new THREE.MeshStandardMaterial({
    color: '#7ab2de',
    map: facadeTexA,
    roughness: 0.65,
    metalness: 0.12,
  });
  const towerMatB = new THREE.MeshStandardMaterial({
    color: '#578eba',
    map: facadeTexB,
    roughness: 0.7,
    metalness: 0.1,
  });
  const concreteTrimMat = new THREE.MeshStandardMaterial({
    color: '#8dc2eb',
    roughness: 0.58,
  });
  const litWindowMat = new THREE.MeshBasicMaterial({ color: '#f2fbff' });

  // Glowing cyan atmospheric shaft down the deep center chasm
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = 512;
  glowCanvas.height = 512;
  const gctx = glowCanvas.getContext('2d')!;
  const shaftGrad = gctx.createLinearGradient(0, 0, 512, 0);
  shaftGrad.addColorStop(0, 'rgba(10, 32, 54, 0)');
  shaftGrad.addColorStop(0.28, 'rgba(66, 152, 212, 0.48)');
  shaftGrad.addColorStop(0.5, 'rgba(175, 232, 255, 0.96)');
  shaftGrad.addColorStop(0.72, 'rgba(66, 152, 212, 0.48)');
  shaftGrad.addColorStop(1, 'rgba(10, 32, 54, 0)');
  gctx.fillStyle = shaftGrad;
  gctx.fillRect(0, 0, 512, 512);

  const shaftTex = new THREE.CanvasTexture(glowCanvas);
  const shaftPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 50),
    new THREE.MeshBasicMaterial({ map: shaftTex, transparent: true, depthWrite: false }),
  );
  shaftPlane.position.set(0, -14, -18);
  group.add(shaftPlane);

  for (let tier = 0; tier < 16; tier++) {
    const z = 2.0 - tier * 2.2;
    const yBase = -tier * 1.45;

    [-1, 1].forEach((side) => {
      const xOffset = side * (3.9 + (tier % 3) * 0.7 + rand() * 0.4);
      const bWidth = 3.2 + rand() * 1.5;
      const bHeight = 10.5 + rand() * 5.0;
      const bDepth = 2.5 + rand() * 1.1;

      const block = new THREE.Mesh(
        new THREE.BoxGeometry(bWidth, bHeight, bDepth),
        (tier + (side > 0 ? 1 : 0)) % 2 === 0 ? towerMatA : towerMatB,
      );
      block.position.set(xOffset, yBase - 1.5, z);
      group.add(block);

      const ledge = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.48, 1.5), concreteTrimMat);
      ledge.position.set(xOffset - side * (bWidth * 0.5 + 0.38), yBase + (rand() - 0.5) * 3.5, z);
      group.add(ledge);

      if (rand() > 0.45) {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.6), litWindowMat);
        win.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
        win.position.set(
          xOffset - side * (bWidth * 0.5 + 0.02),
          yBase + (rand() - 0.5) * 4.2,
          z + (rand() - 0.5) * 0.8,
        );
        group.add(win);
      }
    });
  }

  const moteCount = 420;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (rand() - 0.5) * 7.5;
    motePos[i * 3 + 1] = -rand() * 26 + 3;
    motePos[i * 3 + 2] = -rand() * 28 + 2;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const motes = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({
      color: '#d4f2ff',
      size: 0.06,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    }),
  );
  group.add(motes);

  const hemi = new THREE.HemisphereLight('#b5e9ff', '#0a2238', 1.35);
  group.add(hemi);

  const chasmLight = new THREE.PointLight('#9ee6ff', 18, 46, 1.15);
  chasmLight.position.set(0, -3, -5);
  group.add(chasmLight);

  const frontFill = new THREE.DirectionalLight('#cceeff', 1.65);
  frontFill.position.set(0, 6, 6);
  group.add(frontFill);

  const cursorLight = new THREE.PointLight('#9cf0ff', 18, 28, 1.1);
  cursorLight.position.set(0, 0, -4);
  group.add(cursorLight);

  const castleHaloTex = createRadialGlowTexture(
    'rgba(215, 248, 255, 0.85)',
    'rgba(90, 200, 255, 0.32)',
    'rgba(10, 45, 90, 0)',
  );
  const cursorHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: castleHaloTex,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  cursorHalo.scale.set(5.2, 5.2, 1);
  cursorHalo.position.copy(cursorLight.position);
  group.add(cursorHalo);

  return { group, motes, cursorLight, cursorHalo };
}

export interface FinaleStage {
  group: THREE.Group;
  lanterns: THREE.Group[];
  cursorLight: THREE.PointLight;
  cursorHalo: THREE.Sprite;
}

export function createCrimsonFinale(): FinaleStage {
  const group = new THREE.Group();
  const lanterns: THREE.Group[] = [];

  // Wet alley street floor catching crimson & amber lantern glow
  const streetFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 34),
    new THREE.MeshStandardMaterial({
      color: '#290c08',
      roughness: 0.24,
      metalness: 0.52,
    }),
  );
  streetFloor.rotation.x = -Math.PI / 2;
  streetFloor.position.set(0, -2.25, -10);
  group.add(streetFloor);

  const shutterTextures = [
    createShutterTexture('SARGNEXUS', '#ff632b'),
    createShutterTexture('DIGITAL', '#ffc145'),
    createShutterTexture('CREATIVE', '#ff3b5c'),
    createShutterTexture('GROWTH', '#ff942e'),
  ];

  const pipeMat = new THREE.MeshStandardMaterial({ color: '#3a1a15', roughness: 0.5, metalness: 0.6 });
  const crateMat = new THREE.MeshStandardMaterial({ color: '#4d1b10', roughness: 0.8 });

  // Overhead pipes & timber cross-beams bridging the yokocho alley ceiling (no empty black void)
  [-1.2, 1.35].forEach((px) => {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 26, 10), pipeMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(px, 2.15, -9);
    group.add(pipe);
  });

  const beamMat = new THREE.MeshStandardMaterial({ color: '#4d1a0f', roughness: 0.72 });
  for (let b = 0; b < 7; b++) {
    const z = 1.4 - b * 3.1;
    const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.22, 0.28), beamMat);
    crossBeam.position.set(0, 2.38, z);
    group.add(crossBeam);
  }

  // Warm illuminated far end-wall of the street alley (eliminating black corridor vanishing point)
  const endWall = new THREE.Mesh(
    new THREE.PlaneGeometry(6.4, 5.2),
    new THREE.MeshBasicMaterial({ color: '#5c180a' }),
  );
  endWall.position.set(0, 0.35, -18.5);
  group.add(endWall);

  for (let i = 0; i < 6; i++) {
    const z = 1.6 - i * 3.4;

    [-1, 1].forEach((side, sIdx) => {
      const tex = shutterTextures[(i + sIdx) % shutterTextures.length];
      const wall = new THREE.Mesh(
        new THREE.PlaneGeometry(3.35, 5.2),
        new THREE.MeshStandardMaterial({
          map: tex,
          emissive: '#380d06',
          emissiveMap: tex,
          emissiveIntensity: 0.65,
          roughness: 0.55,
        }),
      );
      wall.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      wall.position.set(side * 3.05, 0.35, z);
      group.add(wall);

      const awning = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.24, 3.2),
        new THREE.MeshStandardMaterial({ color: '#42120b', roughness: 0.65 }),
      );
      awning.position.set(side * 2.65, 2.2, z);
      group.add(awning);

      // Alley crates & shop stools on ground
      if (i < 4) {
        const crate = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.68, 0.75), crateMat);
        crate.position.set(side * 2.45, -1.91, z + 0.6);
        group.add(crate);
      }
    });

    if (i < 5) {
      const lanternGroup = new THREE.Group();
      lanternGroup.position.set(2.05 - i * 0.14, 1.15 + (i % 2) * 0.25, z + 0.3);

      const isRed = i % 2 === 0;
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(0.3, 14, 14),
        new THREE.MeshBasicMaterial({
          color: isRed ? '#ff3314' : '#ffd269',
        }),
      );
      body.scale.set(0.85, 1.35, 0.85);
      lanternGroup.add(body);

      const capGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.06, 10);
      const capMat = new THREE.MeshBasicMaterial({ color: '#140503' });
      const topCap = new THREE.Mesh(capGeo, capMat);
      topCap.position.y = 0.4;
      lanternGroup.add(topCap);

      const botCap = new THREE.Mesh(capGeo, capMat);
      botCap.position.y = -0.4;
      lanternGroup.add(botCap);

      lanterns.push(lanternGroup);
      group.add(lanternGroup);
    }
  }

  // Glowing cyan mini CRT monitor sitting on lower-right alley ground
  const crtBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.48, 0.48),
    new THREE.MeshStandardMaterial({ color: '#241a1d', roughness: 0.48 }),
  );
  crtBox.position.set(1.18, -1.98, -2.4);
  crtBox.rotation.y = -0.35;
  group.add(crtBox);

  const crtScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.36),
    new THREE.MeshBasicMaterial({ color: '#70dcff' }),
  );
  crtScreen.position.set(1.09, -1.96, -2.16);
  crtScreen.rotation.y = -0.35;
  group.add(crtScreen);

  const amb = new THREE.AmbientLight('#b83924', 1.15);
  group.add(amb);

  const lanternGlow = new THREE.PointLight('#ff4b1f', 16, 20, 1.25);
  lanternGlow.position.set(1.4, 1.2, -1.0);
  group.add(lanternGlow);

  const deepAmber = new THREE.PointLight('#ffa033', 12, 24, 1.3);
  deepAmber.position.set(-0.8, 0.8, -7.5);
  group.add(deepAmber);

  const cursorLight = new THREE.PointLight('#ffb066', 16, 18, 1.2);
  cursorLight.position.set(0, 0.2, 0.5);
  group.add(cursorLight);

  const finaleHaloTex = createRadialGlowTexture(
    'rgba(255, 225, 165, 0.82)',
    'rgba(255, 110, 35, 0.34)',
    'rgba(80, 15, 5, 0)',
  );
  const cursorHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: finaleHaloTex,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  cursorHalo.scale.set(3.2, 3.2, 1);
  cursorHalo.position.copy(cursorLight.position);
  group.add(cursorHalo);

  return { group, lanterns, cursorLight, cursorHalo };
}
