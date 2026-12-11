import * as THREE from 'three';
import type { ProjectEntry, SlideDetail } from '../data/siteConfig';

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[n] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function drawVisualMotif(
  ctx: CanvasRenderingContext2D,
  slide: SlideDetail,
  w: number,
  h: number,
  logoImg: HTMLImageElement | null,
  posterImg: HTMLImageElement | null = null,
): void {
  const rx = 740;
  const ry = 138;
  const rw = 468;
  const rh = 445;

  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 1.5;
  ctx.fillRect(rx, ry, rw, rh);
  ctx.strokeRect(rx, ry, rw, rh);

  if (slide.preset === 'sn-emblem') {
    const cx = rx + rw * 0.5;
    const cy = ry + rh * 0.5;
    const glow = ctx.createRadialGradient(cx, cy, 20, cx, cy, 195);
    glow.addColorStop(0, 'rgba(124, 92, 255, 0.45)');
    glow.addColorStop(0.55, 'rgba(43, 196, 255, 0.16)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, 195, 0, Math.PI * 2);
    ctx.fill();

    // Orbital rings
    ctx.strokeStyle = 'rgba(43, 196, 255, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 165, 58, -0.25, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(232, 85, 182, 0.4)';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 145, 48, 0.35, 0, Math.PI * 2);
    ctx.stroke();

    if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
      const logoW = 240;
      const logoH = logoW * (logoImg.naturalHeight / logoImg.naturalWidth);
      ctx.drawImage(logoImg, cx - logoW / 2, cy - logoH / 2, logoW, logoH);
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 44px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('SARGNEXUS DIGITAL', cx, cy + 16);
      ctx.textAlign = 'left';
    }
  } else if (slide.preset === 'grid-card') {
    const cols = 3;
    const rows = 2;
    const pad = 22;
    const cellW = (rw - pad * 4) / cols;
    const cellH = (rh - pad * 3) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = rx + pad + c * (cellW + pad);
        const cy = ry + pad + r * (cellH + pad);
        ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.025)';
        ctx.strokeStyle = (r === 0 && c === 0) ? slide.accentColor : 'rgba(255,255,255,0.14)';
        ctx.fillRect(cx, cy, cellW, cellH);
        ctx.strokeRect(cx, cy, cellW, cellH);
        ctx.fillStyle = slide.accentColor;
        ctx.fillRect(cx + 12, cy + 16, 26, 4);
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.fillRect(cx + 12, cy + 34, cellW - 24, 6);
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(cx + 12, cy + 48, cellW * 0.6, 6);
      }
    }
  } else if (slide.preset === 'metrics') {
    // Telemetry bars + rising curve
    const baseY = ry + rh - 52;
    const bars = [0.38, 0.52, 0.46, 0.68, 0.82, 0.94];
    bars.forEach((val, i) => {
      const bx = rx + 34 + i * 68;
      const bh = val * 250;
      ctx.fillStyle = i === bars.length - 1 ? slide.accentColor : 'rgba(255,255,255,0.18)';
      ctx.fillRect(bx, baseY - bh, 42, bh);
    });
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    bars.forEach((val, i) => {
      const px = rx + 55 + i * 68;
      const py = baseY - val * 250 - 16;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.font = '600 13px monospace';
    ctx.fillText('PERFORMANCE TRAJECTORY // LIVE KPI', rx + 30, ry + 38);
  } else if (slide.preset === 'showcase') {
    // 9:16 Reel frame + 2 square post frames + motion timeline
    ctx.strokeStyle = slide.accentColor;
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fillRect(rx + 26, ry + 26, 170, 295);
    ctx.strokeRect(rx + 26, ry + 26, 170, 295);
    ctx.fillStyle = slide.accentColor;
    ctx.beginPath();
    ctx.moveTo(rx + 98, ry + 158);
    ctx.lineTo(rx + 128, ry + 174);
    ctx.lineTo(rx + 98, ry + 190);
    ctx.closePath();
    ctx.fill();

    // Two square creative cards
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.fillRect(rx + 216, ry + 26, 224, 138);
    ctx.strokeRect(rx + 216, ry + 26, 224, 138);
    ctx.fillRect(rx + 216, ry + 183, 224, 138);
    ctx.strokeRect(rx + 216, ry + 183, 224, 138);

    // Motion timeline tracks at bottom
    [0, 1, 2].forEach((t) => {
      const ty = ry + 345 + t * 26;
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.fillRect(rx + 26, ty, rw - 52, 14);
      ctx.fillStyle = t === 0 ? slide.accentColor : 'rgba(255,255,255,0.4)';
      ctx.fillRect(rx + 42 + t * 44, ty, 190 - t * 25, 14);
    });
  } else if (slide.preset === 'design-board') {
    if (posterImg && posterImg.complete && posterImg.naturalWidth > 0) {
      // Crisp 4:5 portrait gallery frame mounted neatly inside the exhibition bay
      const boxX = rx + 18;
      const boxY = 74;
      const boxW = rw - 36;
      const boxH = 568;
      ctx.fillStyle = '#090c12';
      ctx.fillRect(boxX, boxY, boxW, boxH);
      ctx.strokeStyle = slide.accentColor;
      ctx.lineWidth = 2;
      ctx.strokeRect(boxX, boxY, boxW, boxH);

      const pad = 16;
      const footerH = 32;
      const availW = boxW - pad * 2;
      const availH = boxH - pad * 2 - footerH;
      const scale = Math.min(availW / posterImg.naturalWidth, availH / posterImg.naturalHeight);
      const drawW = posterImg.naturalWidth * scale;
      const drawH = posterImg.naturalHeight * scale;
      const drawX = boxX + (boxW - drawW) * 0.5;
      const drawY = boxY + pad + (availH - drawH) * 0.5;

      ctx.drawImage(posterImg, drawX, drawY, drawW, drawH);

      ctx.fillStyle = slide.accentColor;
      ctx.font = '700 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CLICK POSTER PANEL TO EXPAND FULL VIEW ⤢', boxX + boxW * 0.5, boxY + boxH - 12);
      ctx.textAlign = 'left';
    } else {
      // Fallback 2x2 Design & Social Artboard Slots
      const slots = [
        { x: 24, y: 24, w: 204, h: 196, label: '01 // 4:5 DESIGN SLOT' },
        { x: 242, y: 24, w: 200, h: 196, label: '02 // CAROUSEL FRAME' },
        { x: 24, y: 234, w: 204, h: 170, label: '03 // CONNECTING GRID' },
        { x: 242, y: 234, w: 200, h: 170, label: '04 // BRAND VISUAL' },
      ];
      slots.forEach((slot, idx) => {
        ctx.fillStyle = idx % 2 === 0 ? `${slide.accentColor}1c` : 'rgba(255,255,255,0.04)';
        ctx.fillRect(rx + slot.x, ry + slot.y, slot.w, slot.h);
        ctx.strokeStyle = idx === 0 ? slide.accentColor : 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(rx + slot.x, ry + slot.y, slot.w, slot.h);

        ctx.fillStyle = slide.accentColor;
        ctx.fillRect(rx + slot.x + 12, ry + slot.y + 14, 18, 4);
        ctx.font = '700 11px monospace';
        ctx.fillText(slot.label, rx + slot.x + 12, ry + slot.y + slot.h - 14);
      });
    }
  } else if (slide.preset === 'video-reel') {
    // Main 16:9 / 9:16 Video & Testimony Screening Frame
    const vx = rx + 24;
    const vy = ry + 26;
    const vw = rw - 48;
    const vh = 250;
    ctx.fillStyle = `${slide.accentColor}16`;
    ctx.fillRect(vx, vy, vw, vh);
    ctx.strokeStyle = slide.accentColor;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(vx, vy, vw, vh);

    // Play circle & triangle icon in center
    const cx = vx + vw * 0.5;
    const cy = vy + vh * 0.46;
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.strokeStyle = slide.accentColor;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy - 15);
    ctx.lineTo(cx + 18, cy);
    ctx.lineTo(cx - 10, cy + 15);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    ctx.fillStyle = slide.accentColor;
    ctx.font = '700 12px monospace';
    ctx.fillText(
      slide.videoFileName
        ? `LIVE REEL // ${slide.videoFileName}`
        : 'REC ● HD VIDEO BAY',
      vx + 16,
      vy + 24,
    );

    // Audio waveform + scrub timeline below
    for (let i = 0; i < 28; i++) {
      const barH = 12 + ((i * 19 + 7) % 34);
      ctx.fillStyle = i < 16 ? slide.accentColor : 'rgba(255,255,255,0.28)';
      ctx.fillRect(rx + 26 + i * 15, ry + 332 - barH, 8, barH);
    }
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(rx + 26, ry + 360, rw - 52, 10);
    ctx.fillStyle = slide.accentColor;
    ctx.fillRect(rx + 26, ry + 360, (rw - 52) * 0.58, 10);
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.font = '600 11px monospace';
    ctx.fillText(
      slide.driveViewUrl
        ? 'ACTIVE SCREENING · CLICK PANEL OR ↗ TO OPEN IN NEW TAB'
        : '00:26 / 00:45 // READY FOR VIDEO & QUOTE',
      rx + 26,
      ry + 392,
    );
  } else if (slide.preset === 'feedback') {
    // Verified review cards
    [0, 1, 2].forEach((idx) => {
      const cy = ry + 26 + idx * 134;
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.strokeStyle = idx === 0 ? slide.accentColor : 'rgba(255,255,255,0.16)';
      ctx.fillRect(rx + 26, cy, rw - 52, 114);
      ctx.strokeRect(rx + 26, cy, rw - 52, 114);
      ctx.fillStyle = slide.accentColor;
      ctx.font = '700 14px monospace';
      ctx.fillText('★★★★★  VERIFIED CLIENT', rx + 46, cy + 34);
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.fillRect(rx + 46, cy + 54, rw - 110, 8);
      ctx.fillStyle = 'rgba(255,255,255,0.32)';
      ctx.fillRect(rx + 46, cy + 74, rw - 160, 8);
    });
  } else if (slide.preset === 'contact') {
    ctx.fillStyle = slide.accentColor;
    ctx.font = '700 14px monospace';
    ctx.fillText('DIRECT CHANNELS // 24/7', rx + 28, ry + 42);
    const items = [
      ['EMAIL', 'partners@sargnexus.digital'],
      ['PHONE', '+91 8763585769'],
      ['WEB', 'sargnexus.digital'],
      ['OFFICE', 'Patrapada, Bhubaneswar'],
    ];
    items.forEach(([k, v], idx) => {
      const iy = ry + 92 + idx * 84;
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      ctx.fillRect(rx + 28, iy, rw - 56, 66);
      ctx.fillStyle = '#9aa0ae';
      ctx.font = '600 12px monospace';
      ctx.fillText(k, rx + 46, iy + 24);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 16px monospace';
      ctx.fillText(v, rx + 46, iy + 48);
    });
  }

  // Subtle top-right coordinate marker
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.font = '600 11px monospace';
  ctx.fillText(`${w}×${h} // SARGNEXUS DIGITAL`, rx + 16, ry + rh - 14);
  ctx.restore();
}

export function createSlideCanvasTexture(
  slide: SlideDetail,
  logoImg: HTMLImageElement | null,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 720;
  const ctx = canvas.getContext('2d')!;

  let posterImg: HTMLImageElement | null = null;
  if (slide.posterUrl) {
    posterImg = new Image();
    posterImg.crossOrigin = 'anonymous';
    posterImg.src = slide.posterUrl;
  }

  const drawFrame = () => {
    const w = canvas.width;
    const h = canvas.height;

    ctx.fillStyle = '#06070b';
    ctx.fillRect(0, 0, w, h);

    // Subtle radial accent wash
    const bgGlow = ctx.createRadialGradient(w * 0.72, h * 0.45, 30, w * 0.72, h * 0.45, 560);
    bgGlow.addColorStop(0, `${slide.accentColor}26`);
    bgGlow.addColorStop(1, 'rgba(6, 7, 11, 0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, w, h);

    // Subtle technical grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Header row
    ctx.fillStyle = slide.accentColor;
    ctx.font = '700 15px monospace';
    ctx.fillText(slide.sectionCode, 64, 72);

    if (slide.badge) {
      ctx.strokeStyle = slide.accentColor;
      ctx.strokeRect(64, 88, ctx.measureText(slide.badge).width + 26, 28);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 12px monospace';
      ctx.fillText(slide.badge, 77, 107);
    }

    // Headline & subheadline
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 44px monospace';
    let nextY = wrapText(ctx, slide.headline, 64, 178, 620, 50);

    ctx.fillStyle = '#a9b0be';
    ctx.font = '600 15px monospace';
    nextY = wrapText(ctx, slide.subheadline, 64, nextY + 12, 620, 24);

    // Bullet points
    let bulletY = Math.max(nextY + 34, 330);
    slide.bullets.forEach((b) => {
      ctx.fillStyle = slide.accentColor;
      ctx.fillRect(64, bulletY - 12, 8, 8);
      ctx.fillStyle = '#eceef4';
      ctx.font = '600 18px monospace';
      bulletY = wrapText(ctx, b, 88, bulletY, 600, 26) + 18;
    });

    // Right-hand structured visual diagram
    drawVisualMotif(ctx, slide, w, h, logoImg, posterImg);

    // Bottom footer strip
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.font = '600 12px monospace';
    ctx.fillText('SARGNEXUS DIGITAL — COMPLETE COMPANY PORTFOLIO', 64, h - 42);
  };

  drawFrame();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;

  if (logoImg && !logoImg.complete) {
    logoImg.addEventListener('load', () => {
      drawFrame();
      tex.needsUpdate = true;
    });
  }

  if (posterImg) {
    posterImg.addEventListener('load', () => {
      drawFrame();
      tex.needsUpdate = true;
    });
  }

  if (slide.imageUrl) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      tex.needsUpdate = true;
    };
    img.src = slide.imageUrl;
  }

  return tex;
}

export function createCarouselCardTexture(
  project: ProjectEntry,
  logoImg: HTMLImageElement | null,
  totalPages = 7,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 780;
  const ctx = canvas.getContext('2d')!;

  const drawCard = () => {
    const w = canvas.width;
    const h = canvas.height;

    ctx.fillStyle = project.carouselColor;
    ctx.fillRect(0, 0, w, h);

    // Accent glow
    const grad = ctx.createRadialGradient(w * 0.8, h * 0.25, 30, w * 0.75, h * 0.35, 580);
    grad.addColorStop(0, `${project.accentColor}44`);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle border frame
    ctx.strokeStyle = `${project.accentColor}55`;
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, w - 48, h - 48);

    // Top row: Page index + Logo mark
    const totalStr = String(totalPages).padStart(2, '0');
    ctx.fillStyle = project.accentColor;
    ctx.font = '700 22px monospace';
    ctx.fillText(`PAGE ${project.pageNumber} // ${totalStr}`, 64, 88);

    if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
      const logoH = 44;
      const logoW = logoH * (logoImg.naturalWidth / logoImg.naturalHeight);
      ctx.drawImage(logoImg, w - logoW - 48, 48, logoW, logoH);
    }

    // Main Page Title
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 56px monospace';
    const afterTitleY = wrapText(ctx, project.shortTitle, 64, 185, w - 140, 66);

    // Page Summary
    ctx.fillStyle = '#c8cedc';
    ctx.font = '600 20px monospace';
    const afterInfoY = wrapText(ctx, project.info, 64, afterTitleY + 22, w - 160, 30);

    // Key Highlights preview (top highlights or briefing + video count)
    let py = Math.max(afterInfoY + 42, 415);
    const previewItems =
      project.slides.length > 5
        ? [
            { num: '01', text: project.slides[0].headline },
            { num: '02', text: project.slides[1].headline },
            { num: '03–13', text: `${project.slides.length - 2} LIVE CLIENT VIDEO REELS` },
            { num: '↗', text: 'CLICK ANY REEL BAY TO PLAY OR OPEN IN NEW TAB' },
          ]
        : project.slides.length === 5
          ? [
              { num: '01', text: project.slides[0].headline },
              { num: '02', text: project.slides[1].headline },
              { num: '03', text: project.slides[2].headline },
              { num: '04–05', text: 'TIMES OF BHUBANESWAR & LIVING DIORAMA' },
            ]
          : project.slides.map((s, i) => ({ num: `0${i + 1}`, text: s.headline }));

    previewItems.forEach((item) => {
      ctx.fillStyle = project.accentColor;
      ctx.font = '700 18px monospace';
      ctx.fillText(item.num, 64, py);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 20px monospace';
      ctx.fillText(item.text, 134, py);
      py += 46;
    });

    // Bottom CTA tag
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.font = '600 16px monospace';
    ctx.fillText('CLICK CARD OR > OPEN PAGE < TO EXPLORE IN 3D', 64, h - 58);
  };

  drawCard();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;

  if (logoImg && !logoImg.complete) {
    logoImg.addEventListener('load', () => {
      drawCard();
      tex.needsUpdate = true;
    });
  }

  return tex;
}

export function createSpotlightWallTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#101012';
  ctx.fillRect(0, 0, 512, 512);

  const rand = seededRandom(42);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.018)';
  for (let i = 0; i < 3500; i++) {
    ctx.fillRect(rand() * 512, rand() * 512, 1.5, 1.5);
  }

  const cone = ctx.createRadialGradient(256, 20, 30, 256, 230, 340);
  cone.addColorStop(0, 'rgba(240, 220, 192, 0.62)');
  cone.addColorStop(0.38, 'rgba(170, 152, 128, 0.28)');
  cone.addColorStop(0.75, 'rgba(56, 50, 44, 0.12)');
  cone.addColorStop(1, 'rgba(16, 16, 18, 0)');
  ctx.fillStyle = cone;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSideWallTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#232120');
  grad.addColorStop(0.5, '#151517');
  grad.addColorStop(1, '#09090b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createFloorOverlayTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 512, 512);
  ctx.fillStyle = 'rgba(10, 10, 12, 0.68)';
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 2;
  const step = 128;
  for (let i = 0; i <= 512; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 6);
  return tex;
}

export function createCarouselBackdropTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#ebebed';
  ctx.fillRect(0, 0, 1024, 1024);

  ctx.save();
  ctx.translate(40, 260);
  ctx.rotate(-0.14);
  ctx.fillStyle = 'rgba(145, 150, 160, 0.14)';
  ctx.font = '600 12px monospace';

  const lines = [
    '00:00:01 [sargnexus] digital growth & engineering portfolio',
    '00:00:04 [page-01] who we are :: mission & philosophy',
    '00:00:08 [page-02] capabilities :: social · web · meta/google ads',
    '00:00:12 [page-03] showcase :: motion · ugc · logos · websites',
    '00:00:15 [page-04] designs studio :: static · carousels · grids',
    '00:00:18 [page-05] videos :: 11 client reels · bespoke edits',
    '00:00:21 [page-06] client feedback :: testimonials & case results',
    '00:00:24 [page-07] why choose us :: contact & strategy',
  ];

  for (let row = 0; row < 34; row++) {
    ctx.fillText(lines[row % lines.length], (row % 3) * 45, row * 26);
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
