import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import type { ProjectEntry } from '../data/siteConfig';
import {
  createCarouselBackdropTexture,
  createCarouselCardTexture,
  createFloorOverlayTexture,
  createSideWallTexture,
  createSlideCanvasTexture,
  createSpotlightWallTexture,
} from './artworkTextures';
import {
  createCrimsonFinale,
  createFurnishedCorridor,
  createInfiniteCastle,
  type CastleStage,
  type CorridorStage,
  type FinaleStage,
} from './corridorAndCastle';
import { CrtPostShader } from './crtPostShader';
import { StageTransitionShader } from './transitionShader';

export type ExperienceMode = 'landing' | 'carousel' | 'project' | 'corridor' | 'castle' | 'finale' | 'transition';

interface GalleryExperienceOptions {
  canvas: HTMLCanvasElement;
  projects: ProjectEntry[];
  logoUrl: string;
  initialMode?: ExperienceMode;
  onSlideChange: (slideIndex: number, totalSlides: number) => void;
  onModeChange: (mode: ExperienceMode) => void;
  onActiveProjectChange: (project: ProjectEntry) => void;
  onTimelineChange?: (progress: number) => void;
  onOpenPoster?: () => void;
  onReady: () => void;
}

const PANEL_SPACING = 6.8;

// Timeline keyframes:
// 0.00 = Landing
// 0.65 .. 1.95 = 7-Page Carousel (01/07 at 0.65, 07/07 at 1.95)
// 1.95 .. 2.55 = Carousel -> Robotic Corridor (Curved 3D Portal Card expansion)
// 2.55 = Robotic Corridor settled
// 2.55 .. 3.35 = Robotic Corridor -> Infinite Castle (Horizontal split-screen wipe)
// 3.35 = Infinite Castle settled
// 3.35 .. 4.20 = Infinite Castle -> Crimson Finale (Smooth radial depth dissolve)
// 4.20 = Crimson Finale settled
const T_LANDING = 0.0;
const T_CAROUSEL_START = 0.65;
const T_CAROUSEL_END = 1.95;
const T_CORRIDOR = 2.55;
const T_CASTLE = 3.35;
const T_FINALE = 4.2;

interface BayResources {
  group: THREE.Group;
  artMaterial: THREE.MeshBasicMaterial;
  artMesh: THREE.Mesh;
  wallMesh: THREE.Mesh;
  slideIndex: number;
}

export class GalleryExperience {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly mainScene: THREE.Scene;
  private readonly mainCamera: THREE.PerspectiveCamera;
  private readonly composer: EffectComposer;
  private readonly bloomPass: UnrealBloomPass;
  private readonly crtPass: ShaderPass;
  private readonly projects: ProjectEntry[];
  private readonly logoImg: HTMLImageElement;

  // Offscreen render targets & dedicated scenes for multi-frame portal/split transitions
  private readonly rtA: THREE.WebGLRenderTarget;
  private readonly rtB: THREE.WebGLRenderTarget;
  private readonly compositeScene = new THREE.Scene();
  private readonly compositeCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly compositeMaterial: THREE.ShaderMaterial;

  private readonly subCamera: THREE.PerspectiveCamera;
  private readonly corridorScene = new THREE.Scene();
  private readonly castleScene = new THREE.Scene();
  private readonly finaleScene = new THREE.Scene();

  private readonly landingGroup = new THREE.Group();
  private landingOrb: THREE.Points | null = null;
  private landingRings: THREE.Mesh[] = [];
  private landingGridMats: THREE.Material[] = [];

  private readonly roomGroup = new THREE.Group();
  private readonly hallShellGroup = new THREE.Group();
  private readonly baysGroup = new THREE.Group();
  private readonly carouselGroup = new THREE.Group();

  private readonly corridorStage: CorridorStage;
  private readonly castleStage: CastleStage;
  private readonly finaleStage: FinaleStage;

  private readonly bays: BayResources[] = [];
  private readonly carouselCards: { mesh: THREE.Mesh; projectIndex: number }[] = [];
  private corridorPortalCard: THREE.Mesh | null = null;
  private readonly raycaster = new THREE.Raycaster();

  private activeProjectIndex = 0;
  private builtProjectIndex = -1;
  private isProjectOpen = false;
  private projectBlend = 0;
  private currentReportedMode: ExperienceMode;

  private scrollTimeline = T_LANDING;
  private targetScrollTimeline = T_LANDING;
  private lastScrollDir: 1 | -1 = 1;
  private scrollSnapTimer: number | null = null;

  private slideOffset = 0;
  private targetSlideOffset = 0;
  private currentSlideIdx = 0;
  private isCylindricalRoom = false;
  private cylinderSlideCount = 0;
  private wheelSnapTimer: number | null = null;

  private pointerX = 0;
  private pointerY = 0;
  private targetPointerX = 0;
  private targetPointerY = 0;

  private isDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private dragDeltaTotal = 0;

  private readonly darkColor = new THREE.Color('#05060a');
  private readonly lightColor = new THREE.Color('#ebebed');
  private readonly castleColor = new THREE.Color('#0a2338');
  private readonly bgColor = new THREE.Color('#05060a');

  private rafId = 0;
  private clock = new THREE.Clock();
  private lastFrameTime = performance.now();
  private disposed = false;

  private readonly onSlideChange: (slideIndex: number, totalSlides: number) => void;
  private readonly onModeChange: (mode: ExperienceMode) => void;
  private readonly onActiveProjectChange: (project: ProjectEntry) => void;
  private readonly onTimelineChange?: (progress: number) => void;
  private readonly onOpenPoster?: () => void;

  constructor(options: GalleryExperienceOptions) {
    this.projects = options.projects;
    this.currentReportedMode = options.initialMode ?? 'landing';
    this.onSlideChange = options.onSlideChange;
    this.onModeChange = options.onModeChange;
    this.onActiveProjectChange = options.onActiveProjectChange;
    this.onTimelineChange = options.onTimelineChange;
    this.onOpenPoster = options.onOpenPoster;

    this.logoImg = new Image();
    this.logoImg.crossOrigin = 'anonymous';
    this.logoImg.src = options.logoUrl;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio, 2);

    this.renderer = new THREE.WebGLRenderer({
      canvas: options.canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    const rtW = Math.max(2, Math.floor(width * dpr));
    const rtH = Math.max(2, Math.floor(height * dpr));
    this.rtA = new THREE.WebGLRenderTarget(rtW, rtH, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    });
    this.rtB = new THREE.WebGLRenderTarget(rtW, rtH, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    });

    this.mainScene = new THREE.Scene();
    this.mainScene.background = this.bgColor;
    this.mainScene.fog = new THREE.FogExp2('#05060a', 0.022);

    const aspect = width / Math.max(1, height);
    const adaptiveFov = this.computeAdaptiveFov(aspect);
    this.mainCamera = new THREE.PerspectiveCamera(adaptiveFov, aspect, 0.1, 100);
    this.mainCamera.position.set(0, 0.1, 6.5);

    this.subCamera = new THREE.PerspectiveCamera(adaptiveFov, aspect, 0.1, 100);

    // Setup dedicated scenes for Corridor, Infinite Castle, and Crimson Finale
    this.corridorStage = createFurnishedCorridor();
    this.corridorScene.background = new THREE.Color('#05060a');
    this.corridorScene.fog = new THREE.FogExp2('#05060a', 0.032);
    this.corridorScene.add(this.corridorStage.group);

    this.castleStage = createInfiniteCastle();
    this.castleScene.background = this.castleColor;
    this.castleScene.fog = new THREE.FogExp2('#0a2338', 0.022);
    this.castleScene.add(this.castleStage.group);

    this.finaleStage = createCrimsonFinale();
    this.finaleScene.background = new THREE.Color('#240905');
    this.finaleScene.fog = new THREE.FogExp2('#240905', 0.036);
    this.finaleScene.add(this.finaleStage.group);

    // Composite pass scene (renders rtA + rtB transitions, then passes into CRT post-shader)
    this.compositeMaterial = new THREE.ShaderMaterial({
      uniforms: {
        tSceneA: { value: this.rtA.texture },
        tSceneB: { value: this.rtB.texture },
        uMode: { value: 0 },
        uProgress: { value: 0 },
        uTime: { value: 0 },
      },
      vertexShader: StageTransitionShader.vertexShader,
      fragmentShader: StageTransitionShader.fragmentShader,
      depthTest: false,
      depthWrite: false,
    });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.compositeMaterial);
    this.compositeScene.add(quad);

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.compositeScene, this.compositeCamera));
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.36, 0.55, 0.72);
    this.composer.addPass(this.bloomPass);
    this.crtPass = new ShaderPass(CrtPostShader);
    this.composer.addPass(this.crtPass);

    this.buildLandingStage();
    this.buildGalleryRoom();
    this.buildCarouselCards();

    this.mainScene.add(this.landingGroup);
    this.mainScene.add(this.roomGroup);
    this.mainScene.add(this.carouselGroup);

    this.bindEvents();
    this.animate();

    requestAnimationFrame(() => {
      options.onReady();
    });
  }

  private buildLandingStage(): void {
    const count = 4200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const cCyan = new THREE.Color('#2bc4ff');
    const cViolet = new THREE.Color('#7c5cff');
    const cPink = new THREE.Color('#e855b6');
    const tmpColor = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const radius = 1.65 + (Math.random() - 0.5) * 0.14;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const t = (y / radius + 1) * 0.5;
      if (t > 0.5) {
        tmpColor.copy(cViolet).lerp(cCyan, (t - 0.5) * 2);
      } else {
        tmpColor.copy(cPink).lerp(cViolet, t * 2);
      }
      colors[i * 3] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.landingOrb = new THREE.Points(geo, mat);
    this.landingOrb.position.set(1.9, 0.15, -1.2);
    this.landingGroup.add(this.landingOrb);

    const ringConfigs = [
      { r: 2.25, color: '#2bc4ff', tiltX: 1.15, tiltY: 0.25 },
      { r: 2.55, color: '#7c5cff', tiltX: -1.05, tiltY: 0.45 },
      { r: 2.05, color: '#e855b6', tiltX: 1.4, tiltY: -0.35 },
    ];
    ringConfigs.forEach((cfg) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(cfg.r, 0.008, 10, 96),
        new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: 0.42,
        }),
      );
      ring.position.copy(this.landingOrb!.position);
      ring.rotation.set(cfg.tiltX, cfg.tiltY, 0);
      this.landingRings.push(ring);
      this.landingGroup.add(ring);
    });

    const grid = new THREE.GridHelper(36, 36, '#2bc4ff', '#161822');
    grid.position.set(0, -2.3, -2);
    const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.22;
    });
    this.landingGridMats = gridMats;
    this.landingGroup.add(grid);
  }

  private buildGalleryRoom(): void {
    const reflector = new Reflector(new THREE.PlaneGeometry(56, 22), {
      clipBias: 0.003,
      textureWidth: 512,
      textureHeight: 512,
      color: 0x35353a,
    });
    reflector.rotation.x = -Math.PI / 2;
    reflector.position.set(0, -2.35, 0);
    this.hallShellGroup.add(reflector);

    const floorOverlayTex = createFloorOverlayTexture();
    const floorOverlay = new THREE.Mesh(
      new THREE.PlaneGeometry(56, 22),
      new THREE.MeshBasicMaterial({
        map: floorOverlayTex,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
      }),
    );
    floorOverlay.rotation.x = -Math.PI / 2;
    floorOverlay.position.set(0, -2.345, 0);
    this.hallShellGroup.add(floorOverlay);

    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(56, 22),
      new THREE.MeshBasicMaterial({ color: '#0d0d10' }),
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 3.15, 0);
    this.hallShellGroup.add(ceiling);

    const beamMat = new THREE.MeshStandardMaterial({
      color: '#25252b',
      roughness: 0.65,
      metalness: 0.15,
    });
    const beamRimMat = new THREE.MeshBasicMaterial({ color: '#2b2824' });
    for (let i = -4; i <= 4; i++) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 18), beamMat);
      beam.position.set(i * 3.1, 2.94, 0.5);
      this.hallShellGroup.add(beam);

      const bottomTrim = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 18), beamRimMat);
      bottomTrim.rotation.x = Math.PI / 2;
      bottomTrim.position.set(i * 3.1, 2.71, 0.5);
      this.hallShellGroup.add(bottomTrim);
    }

    const sideWallTex = createSideWallTexture();
    const sideWallMat = new THREE.MeshBasicMaterial({ map: sideWallTex });

    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 6.2), sideWallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-6.4, 0.45, 1.2);
    this.hallShellGroup.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 6.2), sideWallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(6.4, 0.45, 1.2);
    this.hallShellGroup.add(rightWall);

    const benchMat = new THREE.MeshStandardMaterial({
      color: '#1a1a20',
      roughness: 0.35,
      metalness: 0.35,
    });
    const benchHighlightMat = new THREE.MeshBasicMaterial({ color: '#33302c' });

    [-5.55, 5.55].forEach((bx) => {
      const bench = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.38, 12.5), benchMat);
      bench.position.set(bx, -2.16, 1.6);
      this.hallShellGroup.add(bench);

      const rim = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 12.5), benchHighlightMat);
      rim.rotation.x = -Math.PI / 2;
      rim.position.set(bx, -1.965, 1.6);
      this.hallShellGroup.add(rim);
    });

    const hallAmbient = new THREE.AmbientLight('#fff4e4', 0.55);
    this.hallShellGroup.add(hallAmbient);

    const overheadFill = new THREE.PointLight('#ffe8cb', 9.5, 18, 1.4);
    overheadFill.position.set(0, 2.2, 1.5);
    this.hallShellGroup.add(overheadFill);

    this.roomGroup.add(this.hallShellGroup);
    this.buildProjectBays();
    this.roomGroup.add(this.baysGroup);
  }

  private buildProjectBays(): void {
    const seenMats = new Set<THREE.Material>();
    this.bays.forEach((b) => {
      if (!seenMats.has(b.artMaterial)) {
        seenMats.add(b.artMaterial);
        b.artMaterial.map?.dispose();
        b.artMaterial.dispose();
      }
    });
    this.bays.length = 0;
    this.baysGroup.clear();

    this.builtProjectIndex = this.activeProjectIndex;
    const project = this.projects[this.activeProjectIndex];
    const count = project.slides.length;
    this.isCylindricalRoom = count > 4;
    this.cylinderSlideCount = count;
    this.baysGroup.position.set(0, 0, 0);
    this.baysGroup.rotation.set(0, 0, 0);

    const wallTex = createSpotlightWallTexture();
    const backWallMat = new THREE.MeshBasicMaterial({ map: wallTex });
    const frameMat = new THREE.MeshStandardMaterial({
      color: '#070709',
      roughness: 0.5,
      metalness: 0.4,
    });

    // For smaller multi-slide cylindrical sets (e.g. 5 posters), repeat around a 10-bay drum (~36deg step)
    // so adjacent left/right panels curve into view identically to the 13-video cylinder.
    const repeatFactor = this.isCylindricalRoom && count <= 6 ? 2 : 1;
    const ringCount = count * repeatFactor;
    const radius = this.isCylindricalRoom ? (ringCount * PANEL_SPACING) / (Math.PI * 2) : 0;
    if (this.isCylindricalRoom) {
      this.baysGroup.position.set(0, 0, -2.38 - radius);

      // Architectural top truss & glowing floor rim ring defining the 360° cylindrical drum
      const ringMat = new THREE.MeshStandardMaterial({
        color: '#1b1d26',
        roughness: 0.35,
        metalness: 0.7,
      });
      const topTruss = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.14, 10, 72), ringMat);
      topTruss.rotation.x = Math.PI / 2;
      topTruss.position.set(0, 3.12, 0);
      this.baysGroup.add(topTruss);

      const floorRim = new THREE.Mesh(
        new THREE.TorusGeometry(radius + 0.08, 0.032, 8, 72),
        new THREE.MeshBasicMaterial({ color: project.accentColor, transparent: true, opacity: 0.22 }),
      );
      floorRim.rotation.x = Math.PI / 2;
      floorRim.position.set(0, -2.32, 0);
      this.baysGroup.add(floorRim);
    }

    const wallWidth = this.isCylindricalRoom ? PANEL_SPACING + 0.35 : PANEL_SPACING;
    const zShift = this.isCylindricalRoom ? 2.38 : 0;

    const slideMaterials = project.slides.map((slide) => {
      const tex = createSlideCanvasTexture(slide, this.logoImg);
      return new THREE.MeshBasicMaterial({ map: tex });
    });

    for (let slot = 0; slot < ringCount; slot++) {
      const slideIdx = slot % count;
      const artMat = slideMaterials[slideIdx];
      const bay = new THREE.Group();

      if (this.isCylindricalRoom) {
        const angle = (slot / ringCount) * Math.PI * 2;
        bay.position.set(radius * Math.sin(angle), 0, radius * Math.cos(angle));
        bay.rotation.y = angle;
      } else {
        bay.position.set(slot * PANEL_SPACING, 0, 0);
      }

      const wall = new THREE.Mesh(new THREE.PlaneGeometry(wallWidth, 6.2), backWallMat);
      wall.position.set(0, 0.45, -2.55 + zShift);
      bay.add(wall);

      const pilaster = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 6.2, 0.45),
        new THREE.MeshStandardMaterial({ color: '#131317', roughness: 0.78 }),
      );
      pilaster.position.set(-PANEL_SPACING * 0.5, 0.45, -2.35 + zShift);
      bay.add(pilaster);

      const artwork = new THREE.Mesh(new THREE.PlaneGeometry(4.95, 2.78), artMat);
      artwork.position.set(0, 0.22, -2.38 + zShift);
      bay.add(artwork);

      const bezel = new THREE.Mesh(new THREE.BoxGeometry(5.07, 2.9, 0.08), frameMat);
      bezel.position.set(0, 0.22, -2.44 + zShift);
      bay.add(bezel);

      this.bays.push({
        group: bay,
        artMaterial: artMat,
        artMesh: artwork,
        wallMesh: wall,
        slideIndex: slideIdx,
      });
      this.baysGroup.add(bay);
    }
  }

  private buildCarouselCards(): void {
    const backdropTex = createCarouselBackdropTexture();
    const backdropMat = new THREE.MeshBasicMaterial({
      map: backdropTex,
      transparent: true,
      opacity: 1,
    });
    const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(36, 22), backdropMat);
    backdrop.name = 'carousel-backdrop';
    backdrop.position.set(0, 0, -9);
    this.carouselGroup.add(backdrop);

    const cardVert = /* glsl */ `
      uniform float uCurve;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float distFromCenter = length(uv - 0.5);
        pos.z += (0.14 - distFromCenter * distFromCenter * 0.42) * uCurve;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `;

    const cardFrag = /* glsl */ `
      uniform sampler2D uMap;
      uniform float uTime;
      uniform float uTilt;
      uniform float uOpacity;
      varying vec2 vUv;

      float hash(float n) { return fract(sin(n) * 43758.5453123); }

      void main() {
        vec2 uv = vUv;
        float edge = smoothstep(0.22, 0.5, abs(uv.x - 0.5)) * abs(uTilt);
        float slice = floor(uv.y * 90.0);
        float jitter = (hash(slice + floor(uTime * 8.0)) - 0.5) * 0.014 * edge;
        uv.x = clamp(uv.x + jitter, 0.0, 1.0);
        vec4 texel = texture2D(uMap, uv);
        gl_FragColor = vec4(texel.rgb, texel.a * uOpacity);
      }
    `;

    this.projects.forEach((proj, idx) => {
      const cardTex = createCarouselCardTexture(proj, this.logoImg, this.projects.length);
      const cardMat = new THREE.ShaderMaterial({
        transparent: true,
        uniforms: {
          uMap: { value: cardTex },
          uTime: { value: 0 },
          uTilt: { value: 0 },
          uOpacity: { value: 1 },
          uCurve: { value: 1 },
        },
        vertexShader: cardVert,
        fragmentShader: cardFrag,
      });

      const card = new THREE.Mesh(new THREE.PlaneGeometry(4.05, 2.48, 24, 16), cardMat);
      this.carouselCards.push({ mesh: card, projectIndex: idx });
      this.carouselGroup.add(card);
    });

    // Live 6th Curved 3D Portal Card for Robotic Corridor expansion (Carousel -> Corridor!)
    const portalMat = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uMap: { value: this.rtB.texture },
        uTime: { value: 0 },
        uTilt: { value: 0 },
        uOpacity: { value: 1 },
        uCurve: { value: 1 },
      },
      vertexShader: cardVert,
      fragmentShader: cardFrag,
    });
    this.corridorPortalCard = new THREE.Mesh(new THREE.PlaneGeometry(4.05, 2.48, 24, 16), portalMat);
    this.carouselGroup.add(this.corridorPortalCard);
  }

  public setMode(nextMode: ExperienceMode): void {
    if (nextMode === 'project') {
      this.enterProject();
      return;
    }

    this.isProjectOpen = false;
    const prev = this.targetScrollTimeline;
    if (nextMode === 'landing') {
      this.targetScrollTimeline = T_LANDING;
    } else if (nextMode === 'carousel') {
      const currentCardFrac = this.activeProjectIndex / Math.max(1, this.projects.length - 1);
      this.targetScrollTimeline =
        T_CAROUSEL_START + currentCardFrac * (T_CAROUSEL_END - T_CAROUSEL_START);
    } else if (nextMode === 'corridor') {
      this.targetScrollTimeline = T_CORRIDOR;
    } else if (nextMode === 'castle') {
      this.targetScrollTimeline = T_CASTLE;
    } else if (nextMode === 'finale') {
      this.targetScrollTimeline = T_FINALE;
    }
    this.lastScrollDir = this.targetScrollTimeline >= prev ? 1 : -1;
  }

  public enterProject(projectIndex?: number): void {
    const targetIdx = typeof projectIndex === 'number'
      ? THREE.MathUtils.clamp(projectIndex, 0, this.projects.length - 1)
      : this.activeProjectIndex;

    if (targetIdx !== this.activeProjectIndex) {
      this.activeProjectIndex = targetIdx;
      this.onActiveProjectChange(this.projects[this.activeProjectIndex]);
    }

    const cardFrac = targetIdx / Math.max(1, this.projects.length - 1);
    this.targetScrollTimeline = T_CAROUSEL_START + cardFrac * (T_CAROUSEL_END - T_CAROUSEL_START);
    this.scrollTimeline = this.targetScrollTimeline;

    if (targetIdx !== this.builtProjectIndex) {
      this.buildProjectBays();
    }

    this.targetSlideOffset = 0;
    this.slideOffset = 0;
    this.currentSlideIdx = 0;
    this.isProjectOpen = true;
    const total = this.projects[this.activeProjectIndex].slides.length;
    this.onSlideChange(0, total);
    this.reportMode('project');
  }

  public stepSlide(delta: number): void {
    if (!this.isProjectOpen) return;
    if (this.isCylindricalRoom) {
      this.targetSlideOffset = Math.round(this.targetSlideOffset) + delta;
      return;
    }
    const maxIdx = this.bays.length - 1;
    this.targetSlideOffset = THREE.MathUtils.clamp(Math.round(this.targetSlideOffset) + delta, 0, maxIdx);
  }

  public jumpToSlide(index: number): void {
    if (!this.isProjectOpen) return;
    if (this.isCylindricalRoom) {
      const n = this.cylinderSlideCount;
      const currentRound = Math.round(this.targetSlideOffset);
      const currentMod = ((currentRound % n) + n) % n;
      let diff = (((index - currentMod) % n) + n) % n;
      if (diff > n / 2) diff -= n;
      this.targetSlideOffset = currentRound + diff;
      return;
    }
    const maxIdx = this.bays.length - 1;
    this.targetSlideOffset = THREE.MathUtils.clamp(Math.round(index), 0, maxIdx);
  }

  public stepCarousel(delta: number): void {
    this.isProjectOpen = false;
    const nextIdx = THREE.MathUtils.clamp(this.activeProjectIndex + delta, 0, this.projects.length - 1);
    const cardFrac = nextIdx / Math.max(1, this.projects.length - 1);
    this.targetScrollTimeline = T_CAROUSEL_START + cardFrac * (T_CAROUSEL_END - T_CAROUSEL_START);
  }

  private reportMode(mode: ExperienceMode): void {
    if (this.currentReportedMode !== mode) {
      this.currentReportedMode = mode;
      this.onModeChange(mode);
    }
  }

  private snapTimelineToNearest(): void {
    const t = this.targetScrollTimeline;
    const stops = [T_LANDING];
    const count = this.projects.length;
    for (let i = 0; i < count; i++) {
      stops.push(T_CAROUSEL_START + (i / (count - 1)) * (T_CAROUSEL_END - T_CAROUSEL_START));
    }
    stops.push(T_CORRIDOR, T_CASTLE, T_FINALE);

    // Balanced direction-aware snap: ignore small accidental jitter (< ~22-26%), commit intentional scrolls
    for (let i = 0; i < stops.length - 1; i++) {
      const a = stops[i];
      const b = stops[i + 1];
      if (t >= a && t < b) {
        const frac = (t - a) / (b - a);
        if (this.lastScrollDir > 0) {
          this.targetScrollTimeline = frac > 0.22 ? b : a;
        } else {
          this.targetScrollTimeline = frac < 0.74 ? a : b;
        }
        return;
      }
    }
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('wheel', this.handleWheel, { passive: false });
    window.addEventListener('pointermove', this.handlePointerMove);
    window.addEventListener('pointerdown', this.handlePointerDown);
    window.addEventListener('pointerup', this.handlePointerUp);
  }

  private computeAdaptiveFov(aspect: number): number {
    if (aspect >= 1) return 46;
    // Widen vertical FOV smoothly on portrait phones/tablets so 3D cards & gallery bays stay framed
    return THREE.MathUtils.clamp(46 / Math.pow(Math.max(aspect, 0.35), 0.42), 46, 68);
  }

  private handleResize = (): void => {
    if (this.disposed) return;
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio, 2);
    const aspect = w / h;
    const adaptiveFov = this.computeAdaptiveFov(aspect);

    this.mainCamera.fov = adaptiveFov;
    this.mainCamera.aspect = aspect;
    this.mainCamera.updateProjectionMatrix();
    this.subCamera.fov = adaptiveFov;
    this.subCamera.aspect = aspect;
    this.subCamera.updateProjectionMatrix();

    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    this.bloomPass.resolution.set(w, h);

    const rtW = Math.max(2, Math.floor(w * dpr));
    const rtH = Math.max(2, Math.floor(h * dpr));
    this.rtA.setSize(rtW, rtH);
    this.rtB.setSize(rtW, rtH);
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (
      document.body.classList.contains('is--menu-open') ||
      document.body.classList.contains('is--lightbox-open')
    ) {
      return;
    }

    if (this.isProjectOpen) {
      if (e.key === 'ArrowRight') this.stepSlide(1);
      else if (e.key === 'ArrowLeft') this.stepSlide(-1);
      else if (e.key === 'Escape') this.setMode('carousel');
      return;
    }

    if (e.key === 'ArrowDown') {
      if (this.targetScrollTimeline < T_CAROUSEL_START - 0.1) this.setMode('carousel');
      else if (this.targetScrollTimeline < T_CAROUSEL_END - 0.05) this.stepCarousel(1);
      else if (this.targetScrollTimeline < T_CORRIDOR - 0.1) this.setMode('corridor');
      else if (this.targetScrollTimeline < T_CASTLE - 0.1) this.setMode('castle');
      else this.setMode('finale');
    } else if (e.key === 'ArrowUp') {
      if (this.targetScrollTimeline > T_CASTLE + 0.1) this.setMode('castle');
      else if (this.targetScrollTimeline > T_CORRIDOR + 0.1) this.setMode('corridor');
      else if (this.targetScrollTimeline > T_CAROUSEL_END + 0.1) {
        this.targetScrollTimeline = T_CAROUSEL_END;
      } else if (this.targetScrollTimeline > T_CAROUSEL_START + 0.05) this.stepCarousel(-1);
      else this.setMode('landing');
    } else if (e.key === 'ArrowRight' && this.currentReportedMode === 'carousel') {
      this.stepCarousel(1);
    } else if (e.key === 'ArrowLeft' && this.currentReportedMode === 'carousel') {
      this.stepCarousel(-1);
    } else if (e.key === 'Enter') {
      if (this.currentReportedMode === 'landing') this.setMode('carousel');
      else if (this.currentReportedMode === 'carousel') this.enterProject();
    } else if (e.key === 'Escape') {
      this.setMode('landing');
    }
  };

  private handleWheel = (e: WheelEvent): void => {
    if (document.body.classList.contains('is--menu-open')) return;
    e.preventDefault();

    if (this.isProjectOpen) {
      const maxSlide = this.bays.length - 1;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 0.65) {
        const nextOffset = this.targetSlideOffset + e.deltaX * 0.0028;
        this.targetSlideOffset = this.isCylindricalRoom
          ? nextOffset
          : THREE.MathUtils.clamp(nextOffset, 0, maxSlide);
        if (this.wheelSnapTimer !== null) window.clearTimeout(this.wheelSnapTimer);
        this.wheelSnapTimer = window.setTimeout(() => {
          const rounded = Math.round(this.targetSlideOffset);
          this.targetSlideOffset = this.isCylindricalRoom
            ? rounded
            : THREE.MathUtils.clamp(rounded, 0, maxSlide);
        }, 120);
      } else if (Math.abs(e.deltaY) > 55) {
        this.setMode('carousel');
      } else {
        const nextOffset = this.targetSlideOffset + e.deltaY * 0.0022;
        this.targetSlideOffset = this.isCylindricalRoom
          ? nextOffset
          : THREE.MathUtils.clamp(nextOffset, 0, maxSlide);
        if (this.wheelSnapTimer !== null) window.clearTimeout(this.wheelSnapTimer);
        this.wheelSnapTimer = window.setTimeout(() => {
          const rounded = Math.round(this.targetSlideOffset);
          this.targetSlideOffset = this.isCylindricalRoom
            ? rounded
            : THREE.MathUtils.clamp(rounded, 0, maxSlide);
        }, 120);
      }
      return;
    }

    // Continuous virtual scroll across the entire 0.0 -> 4.0 timeline!
    if (Math.abs(e.deltaY) >= 6) {
      this.lastScrollDir = e.deltaY > 0 ? 1 : -1;
    }
    this.targetScrollTimeline = THREE.MathUtils.clamp(
      this.targetScrollTimeline + e.deltaY * 0.00095,
      T_LANDING,
      T_FINALE,
    );

    if (this.scrollSnapTimer !== null) window.clearTimeout(this.scrollSnapTimer);
    this.scrollSnapTimer = window.setTimeout(() => {
      this.snapTimelineToNearest();
    }, 450);
  };

  private handlePointerMove = (e: PointerEvent): void => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    this.targetPointerX = nx;
    this.targetPointerY = ny;

    if (!this.isDragging) {
      if (this.isProjectOpen) {
        const mouse = new THREE.Vector2(nx, -ny);
        this.mainCamera.updateMatrixWorld();
        this.baysGroup.updateMatrixWorld(true);
        this.raycaster.setFromCamera(mouse, this.mainCamera);
        const hits = this.raycaster.intersectObjects(
          this.bays.flatMap((b) => [b.artMesh, b.wallMesh]),
          false,
        );
        const hitBay =
          hits.length > 0
            ? this.bays.find((b) => b.artMesh === hits[0].object || b.wallMesh === hits[0].object)
            : undefined;
        const hitSlideIdx = hitBay ? hitBay.slideIndex : -1;
        const activeSlide = this.projects[this.activeProjectIndex]?.slides[this.currentSlideIdx];
        const canOpenActiveExternal =
          hitSlideIdx === this.currentSlideIdx &&
          hits.length > 0 &&
          hitBay !== undefined &&
          hits[0].object === hitBay.artMesh &&
          Boolean(activeSlide?.driveViewUrl || activeSlide?.posterUrl);
        this.renderer.domElement.style.cursor =
          (hitSlideIdx >= 0 && hitSlideIdx !== this.currentSlideIdx) || canOpenActiveExternal ? 'pointer' : 'grab';
      } else if (this.currentReportedMode === 'carousel') {
        const mouse = new THREE.Vector2(nx, -ny);
        this.mainCamera.updateMatrixWorld();
        this.raycaster.setFromCamera(mouse, this.mainCamera);
        const hits = this.raycaster.intersectObjects(this.carouselCards.map((c) => c.mesh), false);
        this.renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
      } else {
        this.renderer.domElement.style.cursor = 'grab';
      }
      return;
    }
    const dx = e.clientX - this.dragStartX;
    const dy = e.clientY - this.dragStartY;
    this.dragDeltaTotal += Math.abs(dx) + Math.abs(dy);

    if (this.isProjectOpen) {
      const nextOffset = this.targetSlideOffset - dx * 0.0036;
      this.targetSlideOffset = this.isCylindricalRoom
        ? nextOffset
        : THREE.MathUtils.clamp(nextOffset, 0, this.bays.length - 1);
    } else {
      if (Math.abs(dy) > 1) {
        this.lastScrollDir = dy < 0 ? 1 : -1;
      }
      this.targetScrollTimeline = THREE.MathUtils.clamp(
        this.targetScrollTimeline - dy * 0.0022,
        T_LANDING,
        T_FINALE,
      );
    }

    this.dragStartX = e.clientX;
    this.dragStartY = e.clientY;
  };

  private handlePointerDown = (e: PointerEvent): void => {
    if (
      document.body.classList.contains('is--menu-open') ||
      document.body.classList.contains('is--lightbox-open')
    ) {
      return;
    }
    const target = e.target as HTMLElement | null;
    if (
      target &&
      target.closest(
        'header, nav, button, a, aside, iframe, .video-stage, .poster-stage, .slide-pills, .ending-fact, .info-modal, .poster-lightbox, .site-menu',
      )
    ) {
      return;
    }
    this.isDragging = true;
    this.dragStartX = e.clientX;
    this.dragStartY = e.clientY;
    this.dragDeltaTotal = 0;
  };

  private handlePointerUp = (e: PointerEvent): void => {
    if (!this.isDragging) return;
    this.isDragging = false;

    const mouse = new THREE.Vector2(
      (e.clientX / window.innerWidth) * 2 - 1,
      -(e.clientY / window.innerHeight) * 2 + 1,
    );

    if (this.isProjectOpen) {
      if (this.dragDeltaTotal < 12) {
        this.mainCamera.updateMatrixWorld();
        this.baysGroup.updateMatrixWorld(true);
        this.raycaster.setFromCamera(mouse, this.mainCamera);
        const targets = this.bays.flatMap((b) => [b.artMesh, b.wallMesh]);
        const hits = this.raycaster.intersectObjects(targets, false);
        if (hits.length > 0) {
          const hitObj = hits[0].object;
          const bayIdx = this.bays.findIndex((b) => b.artMesh === hitObj || b.wallMesh === hitObj);
          if (bayIdx >= 0) {
            const hitBay = this.bays[bayIdx];
            if (hitBay.slideIndex !== this.currentSlideIdx) {
              if (this.isCylindricalRoom) {
                const ringSlots = this.bays.length;
                const currentRound = Math.round(this.targetSlideOffset);
                const currentSlot = ((currentRound % ringSlots) + ringSlots) % ringSlots;
                let ringDiff = (((bayIdx - currentSlot) % ringSlots) + ringSlots) % ringSlots;
                if (ringDiff > ringSlots / 2) ringDiff -= ringSlots;
                this.targetSlideOffset = currentRound + ringDiff;
              } else {
                this.jumpToSlide(hitBay.slideIndex);
              }
            } else {
              const activeSlide = this.projects[this.activeProjectIndex]?.slides[hitBay.slideIndex];
              if (hitObj === hitBay.artMesh) {
                if (activeSlide?.posterUrl) {
                  this.onOpenPoster?.();
                } else if (activeSlide?.driveViewUrl) {
                  window.open(activeSlide.driveViewUrl, '_blank', 'noopener,noreferrer');
                }
              }
            }
            return;
          }
        }
      }
      const rounded = Math.round(this.targetSlideOffset);
      this.targetSlideOffset = this.isCylindricalRoom
        ? rounded
        : THREE.MathUtils.clamp(rounded, 0, this.bays.length - 1);
    } else {
      if (this.dragDeltaTotal < 12 && this.currentReportedMode === 'carousel') {
        this.mainCamera.updateMatrixWorld();
        this.raycaster.setFromCamera(mouse, this.mainCamera);
        const hits = this.raycaster.intersectObjects(this.carouselCards.map((c) => c.mesh), false);
        if (hits.length > 0) {
          const hitCard = this.carouselCards.find((c) => c.mesh === hits[0].object);
          if (hitCard) {
            if (hitCard.projectIndex === this.activeProjectIndex) {
              this.enterProject(hitCard.projectIndex);
            } else {
              const cardFrac = hitCard.projectIndex / Math.max(1, this.projects.length - 1);
              this.lastScrollDir = hitCard.projectIndex > this.activeProjectIndex ? 1 : -1;
              this.targetScrollTimeline =
                T_CAROUSEL_START + cardFrac * (T_CAROUSEL_END - T_CAROUSEL_START);
            }
            return;
          }
        }
      }
      this.snapTimelineToNearest();
    }
  };

  private renderCorridorTo(target: THREE.WebGLRenderTarget, elapsed: number): void {
    this.corridorStage.arms.forEach((arm) => {
      const wave = Math.sin(elapsed * 1.45 - arm.index * 0.35);
      arm.upper.rotation.z = wave * 0.055 * arm.side;
      arm.wrist.rotation.z =
        (Math.cos(elapsed * 1.8 - arm.index * 0.35) * 0.08 + this.pointerX * 0.14) * arm.side;
    });
    this.corridorStage.cursorLight.position.set(
      this.pointerX * 3.1,
      0.55 - this.pointerY * 1.35,
      2.0 - this.pointerY * 3.2,
    );
    this.corridorStage.cursorHalo.position.copy(this.corridorStage.cursorLight.position);

    const pulseZ = 4.2 - ((elapsed * 7.2) % 34.0);
    this.corridorStage.pulseOrb.position.set(0, -1.92, pulseZ);
    this.corridorStage.pulseLight.position.set(0, -1.65, pulseZ);

    const pulseIdx = Math.floor((elapsed * 6.5) % this.corridorStage.centerChips.length);
    this.corridorStage.centerChips.forEach((chip, idx) => {
      const mat = chip.material as THREE.MeshBasicMaterial;
      const active = idx === pulseIdx || idx === (pulseIdx + 1) % this.corridorStage.centerChips.length;
      mat.color.setHex(active ? 0x99ff88 : 0x11dd00);
    });

    this.subCamera.position.set(
      this.pointerX * 0.28,
      0.55 - this.pointerY * 0.16,
      5.1 + Math.sin(elapsed * 0.45) * 0.32,
    );
    this.subCamera.lookAt(this.pointerX * 0.16, -0.78 - this.pointerY * 0.1, -12.0);

    const prev = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(target);
    this.renderer.clear();
    this.renderer.render(this.corridorScene, this.subCamera);
    this.renderer.setRenderTarget(prev);
  }

  private renderCastleTo(target: THREE.WebGLRenderTarget, elapsed: number, tiltOut: number): void {
    this.castleStage.motes.position.y = Math.sin(elapsed * 0.45) * 0.85;
    this.castleStage.cursorLight.position.set(
      this.pointerX * 3.8,
      -this.pointerY * 4.5 - 2.0,
      -4.5,
    );
    this.castleStage.cursorHalo.position.copy(this.castleStage.cursorLight.position);
    this.subCamera.position.set(
      this.pointerX * 0.45,
      4.2 - this.pointerY * 0.24 - tiltOut * 2.5,
      3.8 + Math.sin(elapsed * 0.32) * 0.4,
    );
    this.subCamera.lookAt(this.pointerX * 0.22, -12.5 - tiltOut * 5.0, -13.0);

    const prev = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(target);
    this.renderer.clear();
    this.renderer.render(this.castleScene, this.subCamera);
    this.renderer.setRenderTarget(prev);
  }

  private renderFinaleTo(target: THREE.WebGLRenderTarget, elapsed: number): void {
    this.finaleStage.lanterns.forEach((l, i) => {
      l.rotation.z = Math.sin(elapsed * 1.6 + i) * 0.05 + this.pointerX * 0.06;
    });
    this.finaleStage.cursorLight.position.set(
      this.pointerX * 2.4,
      0.2 - this.pointerY * 1.4,
      0.5 - this.pointerY * 2.5,
    );
    this.finaleStage.cursorHalo.position.copy(this.finaleStage.cursorLight.position);
    this.subCamera.position.set(
      this.pointerX * 0.32,
      0.1 - this.pointerY * 0.15,
      3.8 + Math.sin(elapsed * 0.35) * 0.25,
    );
    this.subCamera.lookAt(this.pointerX * 0.14, -0.15 - this.pointerY * 0.1, -10.0);

    const prev = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(target);
    this.renderer.clear();
    this.renderer.render(this.finaleScene, this.subCamera);
    this.renderer.setRenderTarget(prev);
  }

  private renderMainSceneTo(target: THREE.WebGLRenderTarget): void {
    const prev = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(target);
    this.renderer.clear();
    this.renderer.render(this.mainScene, this.mainCamera);
    this.renderer.setRenderTarget(prev);
  }

  private animate = (): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);

    const now = performance.now();
    const dt = Math.min((now - this.lastFrameTime) / 1000, 0.05);
    this.lastFrameTime = now;
    const elapsed = this.clock.getElapsedTime();

    const fastLerp = 1 - Math.exp(-9.0 * dt);
    const timelineLerp = 1 - Math.exp(-4.2 * dt);

    this.pointerX += (this.targetPointerX - this.pointerX) * fastLerp;
    this.pointerY += (this.targetPointerY - this.pointerY) * fastLerp;

    this.projectBlend += ((this.isProjectOpen ? 1 : 0) - this.projectBlend) * fastLerp;
    this.scrollTimeline += (this.targetScrollTimeline - this.scrollTimeline) * timelineLerp;
    const t = this.scrollTimeline;
    this.onTimelineChange?.(t);

    // Determine active UI mode from continuous timeline & projectBlend
    if (this.isProjectOpen) {
      this.reportMode('project');
    } else if (t < 0.25) {
      this.reportMode('landing');
    } else if (t >= 0.42 && t < T_CAROUSEL_END + 0.16) {
      this.reportMode('carousel');
    } else if (t >= T_CORRIDOR - 0.09 && t < T_CORRIDOR + 0.09) {
      this.reportMode('corridor');
    } else if (t >= T_CASTLE - 0.09 && t < T_CASTLE + 0.09) {
      this.reportMode('castle');
    } else if (t >= T_FINALE - 0.16) {
      this.reportMode('finale');
    } else {
      this.reportMode('transition');
    }

    // Update Landing orb
    if (this.landingOrb) {
      this.landingOrb.rotation.y = elapsed * 0.16 + this.pointerX * 0.25;
      this.landingOrb.rotation.x = this.pointerY * 0.15;
    }

    let rippleStrength = 0.0;
    let rippleY = 0.5;
    let vignette = 0.28;
    let aberration = 0.0014;

    if (this.projectBlend > 0.08) {
      // Gallery Room View
      this.landingGroup.visible = false;
      this.carouselGroup.visible = false;
      this.roomGroup.visible = true;

      this.bgColor.copy(this.darkColor);
      if (this.mainScene.fog instanceof THREE.FogExp2) {
        this.mainScene.fog.color.copy(this.bgColor);
        this.mainScene.fog.density = 0.024;
      }

      this.slideOffset += (this.targetSlideOffset - this.slideOffset) * fastLerp;
      const ringSlots = this.bays.length;
      const totalSlides = this.cylinderSlideCount || ringSlots;
      let activeIdx: number;

      if (this.isCylindricalRoom) {
        this.baysGroup.rotation.y = -(this.slideOffset / ringSlots) * Math.PI * 2;
        const rawRound = Math.round(this.slideOffset);
        activeIdx = ((rawRound % totalSlides) + totalSlides) % totalSlides;
      } else {
        this.baysGroup.rotation.y = 0;
        this.baysGroup.position.x = -this.slideOffset * PANEL_SPACING;
        activeIdx = THREE.MathUtils.clamp(Math.round(this.slideOffset), 0, totalSlides - 1);
      }

      if (activeIdx !== this.currentSlideIdx) {
        this.currentSlideIdx = activeIdx;
        this.onSlideChange(activeIdx, totalSlides);
      }

      const portraitPullback = this.mainCamera.aspect < 1 ? (1 - this.mainCamera.aspect) * 1.45 : 0;
      this.mainCamera.position.set(
        this.pointerX * 0.34,
        0.18 - this.pointerY * 0.14,
        (this.isCylindricalRoom ? 6.65 : 6.2) + portraitPullback,
      );
      this.mainCamera.lookAt(this.pointerX * 0.16, 0.08 - this.pointerY * 0.1, -2.3);

      this.renderMainSceneTo(this.rtA);
      this.compositeMaterial.uniforms.uMode.value = 0;
    } else if (t < T_CORRIDOR - 0.01) {
      // Phase 0 -> 2.35: Landing -> Carousel -> Expanding Corridor Portal Card (step_24_shot_2!)
      this.roomGroup.visible = false;
      const landingPhase = THREE.MathUtils.smoothstep(t, 0.0, T_CAROUSEL_START);
      this.landingGroup.visible = landingPhase < 0.98;
      this.carouselGroup.visible = landingPhase > 0.04;

      // Animate landing exit
      const landingAlpha = 1 - landingPhase;
      this.landingGroup.position.y = landingPhase * 3.5;
      if (this.landingOrb) {
        (this.landingOrb.material as THREE.PointsMaterial).opacity = 0.88 * landingAlpha;
      }
      this.landingRings.forEach((ring, idx) => {
        ring.rotation.z = elapsed * (0.14 + idx * 0.05) * (idx % 2 === 0 ? 1 : -1);
        (ring.material as THREE.MeshBasicMaterial).opacity = 0.45 * landingAlpha;
      });
      this.landingGridMats.forEach((m) => {
        m.opacity = 0.22 * landingAlpha;
      });

      // Animate Carousel cards + Corridor Portal Card rising from below Card 05/05
      const carouselScroll = THREE.MathUtils.clamp(
        ((t - T_CAROUSEL_START) / (T_CAROUSEL_END - T_CAROUSEL_START)) * (this.projects.length - 1),
        0,
        this.projects.length - 1,
      );
      const corridorExpand = THREE.MathUtils.smoothstep(t, T_CAROUSEL_END, T_CORRIDOR);

      if (corridorExpand > 0.005) {
        this.renderCorridorTo(this.rtB, elapsed);
      }

      const backdropAlpha = THREE.MathUtils.smoothstep(t, 0.15, T_CAROUSEL_START) * (1 - corridorExpand * 0.85);
      const backdropMesh = this.carouselGroup.getObjectByName('carousel-backdrop') as THREE.Mesh | undefined;
      if (backdropMesh && backdropMesh.material instanceof THREE.MeshBasicMaterial) {
        backdropMesh.material.opacity = backdropAlpha;
      }

      const cardFadeIn = THREE.MathUtils.smoothstep(t, 0.1, T_CAROUSEL_START);
      this.carouselCards.forEach(({ mesh }, idx) => {
        const rel = idx - carouselScroll - corridorExpand * 1.45;
        mesh.position.y = -rel * 2.95 + 0.18 - (1 - cardFadeIn) * 4.5;
        mesh.position.z = -Math.abs(rel) * 1.15 - 0.3;
        mesh.position.x = this.pointerX * 0.22;
        mesh.rotation.x = rel * 0.34;
        mesh.rotation.z = rel * 0.07;

        const mat = mesh.material as THREE.ShaderMaterial;
        mat.uniforms.uTime.value = elapsed;
        mat.uniforms.uTilt.value = rel;
        mat.uniforms.uOpacity.value = cardFadeIn;
      });

      if (this.corridorPortalCard) {
        this.corridorPortalCard.visible = corridorExpand > 0.005;
        const portalRel = 1.15 * (1 - corridorExpand);
        const camDist = 6.2 - 1.35;
        const visH = 2 * Math.tan(THREE.MathUtils.degToRad(this.mainCamera.fov * 0.5)) * camDist;
        const visW = visH * this.mainCamera.aspect;
        const exactScaleY = visH / 2.48;
        const exactScaleX = visW / 4.05;
        const sx = THREE.MathUtils.lerp(1.0, exactScaleX, corridorExpand);
        const sy = THREE.MathUtils.lerp(1.0, exactScaleY, corridorExpand);
        this.corridorPortalCard.scale.set(sx, sy, 1);
        this.corridorPortalCard.position.set(
          this.pointerX * 0.22 * (1 - corridorExpand),
          -portalRel * 2.95 + 0.18 * (1 - corridorExpand),
          THREE.MathUtils.lerp(-1.1, 1.35, corridorExpand),
        );
        this.corridorPortalCard.rotation.set(portalRel * 0.28, 0, portalRel * 0.05);
        const pMat = this.corridorPortalCard.material as THREE.ShaderMaterial;
        pMat.uniforms.uTime.value = elapsed;
        pMat.uniforms.uTilt.value = portalRel;
        pMat.uniforms.uCurve.value = 1 - corridorExpand;
        pMat.uniforms.uOpacity.value = Math.min(1, corridorExpand * 2.5);
      }

      const nearestIdx = THREE.MathUtils.clamp(Math.round(carouselScroll), 0, this.projects.length - 1);
      if (nearestIdx !== this.activeProjectIndex) {
        this.activeProjectIndex = nearestIdx;
        this.onActiveProjectChange(this.projects[nearestIdx]);
      }

      this.bgColor.copy(this.darkColor).lerp(this.lightColor, backdropAlpha);
      if (this.mainScene.fog instanceof THREE.FogExp2) {
        this.mainScene.fog.color.copy(this.bgColor);
        this.mainScene.fog.density = THREE.MathUtils.lerp(0.022, 0.008, backdropAlpha);
      }

      this.mainCamera.position.set(
        this.pointerX * 0.28,
        THREE.MathUtils.lerp(0.1, 0.0, landingPhase) - this.pointerY * 0.18,
        THREE.MathUtils.lerp(6.5, 7.4, landingPhase) - corridorExpand * 1.2,
      );
      this.mainCamera.lookAt(
        THREE.MathUtils.lerp(0.4, 0.0, landingPhase),
        0,
        THREE.MathUtils.lerp(-1.0, -2.0, landingPhase),
      );

      this.renderMainSceneTo(this.rtA);
      this.compositeMaterial.uniforms.uMode.value = 0;

      rippleStrength = corridorExpand * 0.45;
      rippleY = 0.22 + corridorExpand * 0.1;
      vignette = THREE.MathUtils.lerp(0.28, 0.1, backdropAlpha);
    } else if (t < T_CASTLE - 0.01) {
      // Phase 2.35 -> 3.15: Robotic Corridor -> Infinite Castle Horizontal Split Wipe (step_26_shot_2!)
      const splitProgress = THREE.MathUtils.clamp((t - T_CORRIDOR) / (T_CASTLE - T_CORRIDOR), 0, 1);
      this.renderCorridorTo(this.rtA, elapsed);

      if (splitProgress > 0.005) {
        this.renderCastleTo(this.rtB, elapsed, 0);
        this.compositeMaterial.uniforms.uMode.value = 1;
        this.compositeMaterial.uniforms.uProgress.value = splitProgress;
      } else {
        this.compositeMaterial.uniforms.uMode.value = 0;
      }

      rippleStrength =
        splitProgress < 0.04
          ? 0.24
          : THREE.MathUtils.lerp(0.28, 0.62, Math.sin(splitProgress * Math.PI));
      rippleY =
        splitProgress < 0.04 ? 0.045 : THREE.MathUtils.lerp(0.12, 0.88, splitProgress);
    } else {
      // Phase 3.15 -> 4.00: Infinite Castle -> Crimson Finale Smooth Aperture Dive
      const portalProgress = THREE.MathUtils.clamp((t - T_CASTLE) / (T_FINALE - T_CASTLE), 0, 1);

      if (portalProgress < 0.995) {
        this.renderCastleTo(this.rtA, elapsed, portalProgress);
      }
      if (portalProgress > 0.005) {
        this.renderFinaleTo(portalProgress > 0.995 ? this.rtA : this.rtB, elapsed);
      }

      if (portalProgress <= 0.005 || portalProgress >= 0.995) {
        this.compositeMaterial.uniforms.uMode.value = 0;
      } else {
        this.compositeMaterial.uniforms.uMode.value = 2;
        this.compositeMaterial.uniforms.uProgress.value = portalProgress;
      }

      rippleStrength = THREE.MathUtils.lerp(0.55, 0.32, portalProgress) * Math.sin(portalProgress * Math.PI);
      rippleY = THREE.MathUtils.lerp(0.62, 0.45, portalProgress);
    }

    // Adjust bloom strength smoothly per stage (minimal on bright white carousel, luminous on dark/neon stages)
    const targetBloom =
      this.currentReportedMode === 'carousel'
        ? 0.04
        : this.currentReportedMode === 'finale'
          ? 0.56
          : this.currentReportedMode === 'castle'
            ? 0.48
            : this.currentReportedMode === 'corridor'
              ? 0.52
              : 0.38;
    this.bloomPass.strength += (targetBloom - this.bloomPass.strength) * fastLerp;

    this.compositeMaterial.uniforms.uTime.value = elapsed;
    this.crtPass.uniforms.uTime.value = elapsed;
    this.crtPass.uniforms.uVignette.value = vignette;
    this.crtPass.uniforms.uAberration.value = aberration;
    this.crtPass.uniforms.uRippleStrength.value = rippleStrength;
    this.crtPass.uniforms.uRippleY.value = rippleY;

    this.composer.render();
  };

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    if (this.wheelSnapTimer !== null) window.clearTimeout(this.wheelSnapTimer);
    if (this.scrollSnapTimer !== null) window.clearTimeout(this.scrollSnapTimer);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('wheel', this.handleWheel);
    window.removeEventListener('pointermove', this.handlePointerMove);
    window.removeEventListener('pointerdown', this.handlePointerDown);
    window.removeEventListener('pointerup', this.handlePointerUp);
    this.bays.forEach((b) => {
      b.artMaterial.map?.dispose();
      b.artMaterial.dispose();
    });
    this.rtA.dispose();
    this.rtB.dispose();
    this.renderer.dispose();
  }
}
