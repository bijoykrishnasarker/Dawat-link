import type { CardSide } from './card-assets';
import { getCardSpec } from './designs/catalog';

function drawCornerAlpona(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 8; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 4);
    ctx.beginPath();
    ctx.ellipse(r * 0.45, 0, r * 0.35, r * 0.14, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(r * 0.88, 0, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawArchFrame(ctx: CanvasRenderingContext2D, w: number, h: number, m: number, color: string, lineWidth = 2) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  const rx = (w - m * 2) / 2;
  const archTop = m + rx * 0.65;
  ctx.beginPath();
  ctx.moveTo(m, h - m);
  ctx.lineTo(m, archTop);
  ctx.quadraticCurveTo(m, m + 16, w / 2, m);
  ctx.quadraticCurveTo(w - m, m + 16, w - m, archTop);
  ctx.lineTo(w - m, h - m);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

function drawFlower(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, petalColor: string, centerColor: string, petals = 8) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = petalColor;
  for (let i = 0; i < petals; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / petals);
    ctx.beginPath();
    ctx.ellipse(r * 0.55, 0, r * 0.45, r * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = centerColor;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.26, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function renderDesignBackdrop(
  designId: string,
  side: CardSide,
  width: number,
  height: number,
  scale: number,
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);

  const spec = getCardSpec(designId);
  const bg = side === 'back' ? spec.backBg : spec.frontBg;
  const accent = side === 'back' ? spec.backAccent : spec.frontAccent;
  const primary = side === 'back' ? spec.backPrimary : spec.frontPrimary;

  // Base paper background
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle paper grain / vignette
  const grad = ctx.createRadialGradient(width / 2, height / 2, width * 0.2, width / 2, height / 2, height * 0.75);
  grad.addColorStop(0, 'rgba(255,255,255,0.06)');
  grad.addColorStop(1, 'rgba(0,0,0,0.10)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Outer gilded / classic frame
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, width - 36, height - 36);
  ctx.lineWidth = 1;
  ctx.strokeRect(26, 26, width - 52, height - 52);

  switch (designId) {
    case 'lal-paar': {
      ctx.fillStyle = '#9E1B24';
      ctx.fillRect(14, 14, width - 28, 16);
      ctx.fillRect(14, height - 30, width - 28, 16);
      ctx.fillRect(14, 14, 16, height - 28);
      ctx.fillRect(width - 30, 14, 16, height - 28);
      drawCornerAlpona(ctx, 56, 56, 28, '#B88424');
      drawCornerAlpona(ctx, width - 56, 56, 28, '#B88424');
      drawCornerAlpona(ctx, 56, height - 56, 28, '#B88424');
      drawCornerAlpona(ctx, width - 56, height - 56, 28, '#B88424');
      break;
    }
    case 'rickshaw-art': {
      const colors = ['#FF477E', '#FFD166', '#06D6A0', '#FF7B00'];
      for (let x = 42; x <= width - 42; x += 48) {
        drawFlower(ctx, x, 42, 16, colors[Math.floor(x / 48) % colors.length]!, '#FFE17D', 8);
        drawFlower(ctx, x, height - 42, 16, colors[Math.floor(x / 48) % colors.length]!, '#FFE17D', 8);
      }
      ctx.strokeStyle = '#FFD166';
      ctx.lineWidth = 3;
      ctx.strokeRect(32, 32, width - 64, height - 64);
      break;
    }
    case 'jamdani-biye': {
      ctx.strokeStyle = '#D9A441';
      ctx.lineWidth = 1.2;
      for (let x = 36; x <= width - 36; x += 22) {
        ctx.beginPath();
        ctx.moveTo(x, 32);
        ctx.lineTo(x + 8, 42);
        ctx.lineTo(x, 52);
        ctx.lineTo(x - 8, 42);
        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x, height - 52);
        ctx.lineTo(x + 8, height - 42);
        ctx.lineTo(x, height - 32);
        ctx.lineTo(x - 8, height - 42);
        ctx.closePath();
        ctx.stroke();
      }
      drawArchFrame(ctx, width, height, 34, '#E7C170', 1.8);
      break;
    }
    case 'alpona-biye': {
      ctx.save();
      ctx.globalAlpha = 0.22;
      drawCornerAlpona(ctx, width / 2, side === 'back' ? 80 : 120, 74, '#FFFFFF');
      ctx.restore();
      drawCornerAlpona(ctx, 54, 54, 24, '#FFFFFF');
      drawCornerAlpona(ctx, width - 54, 54, 24, '#FFFFFF');
      drawCornerAlpona(ctx, 54, height - 54, 24, '#FFFFFF');
      drawCornerAlpona(ctx, width - 54, height - 54, 24, '#FFFFFF');
      break;
    }
    case 'golap-bouquet': {
      drawFlower(ctx, 58, 60, 22, '#C83E52', '#F7D08A', 7);
      drawFlower(ctx, 90, 44, 15, '#E26D7E', '#F7D08A', 6);
      drawFlower(ctx, width - 58, height - 60, 22, '#C83E52', '#F7D08A', 7);
      drawFlower(ctx, width - 90, height - 44, 15, '#E26D7E', '#F7D08A', 6);
      break;
    }
    case 'lily-doves':
    case 'golden-tree': {
      drawArchFrame(ctx, width, height, 30, '#F3D488', 2);
      ctx.fillStyle = '#F3D488';
      for (let i = 0; i < 12; i++) {
        const sx = 45 + ((i * 73) % (width - 90));
        const sy = 40 + ((i * 41) % 90);
        ctx.beginPath();
        ctx.arc(sx, sy, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      if (designId === 'golden-tree') {
        ctx.strokeStyle = 'rgba(243, 210, 132, 0.25)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(width / 2, height - 34);
        ctx.lineTo(width / 2, height - 125);
        ctx.moveTo(width / 2, height - 95);
        ctx.quadraticCurveTo(width / 2 - 40, height - 115, width / 2 - 70, height - 140);
        ctx.moveTo(width / 2, height - 95);
        ctx.quadraticCurveTo(width / 2 + 40, height - 115, width / 2 + 70, height - 140);
        ctx.stroke();
      }
      break;
    }
    case 'padma-pond': {
      if (side !== 'back') {
        ctx.fillStyle = 'rgba(229, 148, 174, 0.55)';
        drawFlower(ctx, 76, height - 74, 24, '#E88BA7', '#F6C95E', 10);
        drawFlower(ctx, width - 76, height - 74, 24, '#E88BA7', '#F6C95E', 10);
        ctx.fillStyle = 'rgba(232, 194, 118, 0.45)';
        ctx.beginPath();
        ctx.arc(width / 2, 68, 22, 0, Math.PI * 2);
        ctx.fill();
      } else {
        drawArchFrame(ctx, width, height, 32, '#E8C276', 2);
      }
      break;
    }
    case 'royal-elephants': {
      drawArchFrame(ctx, width, height, 30, '#B88424', 2.4);
      ctx.fillStyle = '#B88424';
      for (let x = 52; x <= width - 52; x += 26) {
        ctx.beginPath();
        ctx.arc(x, 38, 2.2, 0, Math.PI * 2);
        ctx.arc(x, height - 38, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      drawFlower(ctx, 64, height - 68, 18, '#7A1826', '#E8C276', 8);
      drawFlower(ctx, width - 64, height - 68, 18, '#7A1826', '#E8C276', 8);
      break;
    }
    case 'stained-glass': {
      const jewel = ['#D97706', '#0E7490', '#BE185D', '#047857'];
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = jewel[i % jewel.length]!;
        ctx.globalAlpha = 0.28;
        ctx.fillRect(30 + i * ((width - 60) / 8), 22, (width - 60) / 8 - 2, 14);
        ctx.fillRect(30 + i * ((width - 60) / 8), height - 36, (width - 60) / 8 - 2, 14);
      }
      ctx.globalAlpha = 1;
      drawArchFrame(ctx, width, height, 34, accent, 2);
      break;
    }
    case 'navy-monogram': {
      drawArchFrame(ctx, width, height, 32, '#D6A349', 2);
      drawFlower(ctx, 56, 56, 16, 'rgba(243,213,141,0.55)', '#F3D58D', 6);
      drawFlower(ctx, width - 56, 56, 16, 'rgba(243,213,141,0.55)', '#F3D58D', 6);
      drawFlower(ctx, 56, height - 56, 16, 'rgba(243,213,141,0.55)', '#F3D58D', 6);
      drawFlower(ctx, width - 56, height - 56, 16, 'rgba(243,213,141,0.55)', '#F3D58D', 6);
      break;
    }
    case 'nakshi-kantha': {
      // Quilted ivory cotton texture + layered terracotta & indigo Kantha stitch borders
      ctx.save();
      ctx.strokeStyle = 'rgba(164, 43, 40, 0.12)';
      ctx.lineWidth = 0.8;
      for (let y = 38; y < height - 38; y += 14) {
        ctx.beginPath();
        ctx.setLineDash([4, 6]);
        ctx.moveTo(36, y);
        ctx.lineTo(width - 36, y);
        ctx.stroke();
      }
      ctx.setLineDash([8, 5]);
      ctx.strokeStyle = '#A42B28';
      ctx.lineWidth = 2.4;
      ctx.strokeRect(20, 20, width - 40, height - 40);
      ctx.strokeStyle = '#2A4E6C';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(28, 28, width - 56, height - 56);
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(36, 36, width - 72, height - 72);
      ctx.restore();
      for (let x = 64; x <= width - 64; x += 44) {
        drawCornerAlpona(ctx, x, 28, 9, '#A42B28');
        drawCornerAlpona(ctx, x, height - 28, 9, '#2A4E6C');
      }
      drawCornerAlpona(ctx, 56, 56, 22, '#A42B28');
      drawCornerAlpona(ctx, width - 56, 56, 22, '#2A4E6C');
      drawCornerAlpona(ctx, 56, height - 56, 22, '#2A4E6C');
      drawCornerAlpona(ctx, width - 56, height - 56, 22, '#A42B28');
      break;
    }
    case 'genda-holud': {
      // Rich marigold garland with individual green mango leaves and maroon inner border
      ctx.strokeStyle = '#6D1119';
      ctx.lineWidth = 2;
      ctx.strokeRect(24, 24, width - 48, height - 48);
      const drawLeaf = (lx: number, ly: number, rot: number) => {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(rot);
        ctx.fillStyle = '#2D6A4F';
        ctx.beginPath();
        ctx.ellipse(0, 0, 13, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      for (let x = 38; x <= width - 38; x += 34) {
        drawLeaf(x - 11, 46, -0.55);
        drawLeaf(x + 11, 46, 0.55);
        drawLeaf(x - 11, height - 46, 0.55);
        drawLeaf(x + 11, height - 46, -0.55);
        drawFlower(ctx, x, 34, 16, '#EA580C', '#FDE047', 12);
        drawFlower(ctx, x, 34, 9, '#F59E0B', '#B91C1C', 8);
        drawFlower(ctx, x, height - 34, 16, '#EA580C', '#FDE047', 12);
        drawFlower(ctx, x, height - 34, 9, '#F59E0B', '#B91C1C', 8);
      }
      for (let y = 76; y <= height - 76; y += 38) {
        drawFlower(ctx, 32, y, 13, '#EA580C', '#FDE047', 10);
        drawFlower(ctx, width - 32, y, 13, '#EA580C', '#FDE047', 10);
      }
      break;
    }
    case 'moyur-holud': {
      for (let x = 48; x <= width - 48; x += 48) {
        drawFlower(ctx, x, 42, 14, '#0F766E', '#F8CE46', 8);
        drawFlower(ctx, x, height - 42, 14, '#0F766E', '#F8CE46', 8);
      }
      drawArchFrame(ctx, width, height, 34, primary, 1.8);
      break;
    }
  }

  return canvas;
}
