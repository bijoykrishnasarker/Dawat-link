'use client';

import React, { useEffect, useRef } from 'react';

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Real-time GLSL PBR stage: procedural fBM noise, finite-difference normal maps,
// GGX roughness map, HDRI golden-hour sky, volumetric god-rays, soft shadows & planar reflection.
const FRAG_SRC = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.05;
    a *= 0.5;
  }
  return v;
}

// HDRI Golden-Hour Sky Dome
vec3 sampleHdriSky(vec2 dir) {
  float y = clamp(dir.y, -0.2, 1.0);
  vec3 zenith = vec3(0.24, 0.14, 0.22);
  vec3 mid = vec3(0.86, 0.55, 0.28);
  vec3 horizon = vec3(1.00, 0.86, 0.56);
  vec3 sky = mix(horizon, mid, smoothstep(0.0, 0.45, y));
  sky = mix(sky, zenith, smoothstep(0.4, 1.0, y));
  vec2 sunPos = vec2(0.0, 0.24);
  float sunDist = length(dir - sunPos);
  sky += vec3(1.0, 0.92, 0.68) * exp(-sunDist * 6.5) * 1.35;
  sky += vec3(1.0, 0.72, 0.36) * exp(-sunDist * 2.2) * 0.45;
  return sky;
}

// Scalloped Mughal Archway SDF
float mughalArchMask(vec2 p) {
  float x = abs(p.x);
  float archTop = 0.64 - 0.52 * x * x + 0.022 * sin(x * 28.0);
  float insideX = smoothstep(0.74, 0.70, x);
  float insideY = smoothstep(archTop + 0.025, archTop - 0.015, p.y);
  return insideX * insideY;
}

// Procedural heightfield for Normal Map + Roughness Map
float marbleHeight(vec2 p) {
  float vein = sin(p.x * 7.0 + fbm(p * 3.5) * 5.0) * 0.5 + 0.5;
  return fbm(p * 6.0) * 0.6 + vein * 0.4;
}

void main() {
  vec2 uv = vUv;
  vec2 p = (uv - vec2(0.5, 0.34)) * vec2(uRes.x / uRes.y, 1.0);
  float floorY = 0.28;
  bool isFloor = uv.y < floorY;

  // Light source inside the grand arch
  vec3 lightDir = normalize(vec3(sin(uTime * 0.35) * 0.12, 0.45, 0.85));
  vec3 viewDir = normalize(vec3(p.x * 0.3, p.y * 0.3, 1.0));
  vec3 halfVec = normalize(lightDir + viewDir);

  if (!isFloor) {
    float archOpen = mughalArchMask(p);
    vec3 sky = sampleHdriSky(vec2(p.x * 0.75, (uv.y - floorY) / (1.0 - floorY)));

    // Volumetric Light God-Rays streaming from arch center
    vec2 rayOrigin = vec2(0.0, 0.30);
    vec2 toFrag = p - rayOrigin;
    float angle = atan(toFrag.y, toFrag.x);
    float rays = pow(0.5 + 0.5 * sin(angle * 11.0 + uTime * 0.45), 3.0) * 0.6
               + pow(0.5 + 0.5 * sin(angle * 19.0 - uTime * 0.3), 4.0) * 0.4;
    float radialFade = exp(-length(toFrag) * 1.9);
    float haze = fbm(p * 3.2 + vec2(0.0, -uTime * 0.12));
    vec3 volLight = vec3(1.0, 0.86, 0.54) * rays * radialFade * (0.55 + 0.45 * haze) * 0.95;

    // Carved Mughal sandstone & gold filigree wall with Procedural Normal + Roughness Map
    float hC = marbleHeight(p * 2.4);
    float hX = marbleHeight((p + vec2(0.004, 0.0)) * 2.4);
    float hY = marbleHeight((p + vec2(0.0, 0.004)) * 2.4);
    vec3 normal = normalize(vec3((hC - hX) * 6.5, (hC - hY) * 6.5, 1.0));
    float roughness = mix(0.22, 0.58, fbm(p * 8.0));

    // Gold border trim along arch rim
    float rim = smoothstep(0.08, 0.0, abs(archOpen - 0.5));
    vec3 wallAlbedo = mix(vec3(0.48, 0.11, 0.14), vec3(0.84, 0.66, 0.30), rim + hC * 0.35);

    float ndl = max(dot(normal, lightDir), 0.0);
    float specPow = mix(64.0, 8.0, roughness);
    float spec = pow(max(dot(normal, halfVec), 0.0), specPow) * (1.0 - roughness);
    vec3 wallLit = wallAlbedo * (0.35 + 0.85 * ndl) + vec3(1.0, 0.9, 0.65) * spec * 0.75;

    // Soft ambient occlusion inside archway edges
    float ao = smoothstep(0.0, 0.35, archOpen);
    vec3 bg = mix(wallLit, sky * (0.85 + 0.15 * ao), archOpen);
    bg += volLight * (0.45 + 0.55 * archOpen);

    // Warm chandelier glow at top center
    float chand = exp(-length(p - vec2(0.0, 0.50)) * 6.5);
    bg += vec3(1.0, 0.94, 0.72) * chand * 0.85;

    gl_FragColor = vec4(bg, 1.0);
  } else {
    // Polished Marble Floor with Planar Reflection, Normal Map, Roughness Map & Soft Shadow
    float depth = (floorY - uv.y) / floorY;
    vec2 floorUv = vec2((uv.x - 0.5) / (0.28 + depth * 1.15), depth * 3.8);

    float hC = marbleHeight(floorUv);
    float hX = marbleHeight(floorUv + vec2(0.008, 0.0));
    float hY = marbleHeight(floorUv + vec2(0.0, 0.008));
    vec3 nFloor = normalize(vec3((hC - hX) * 3.0, 1.0, (hC - hY) * 3.0));
    float roughness = mix(0.08, 0.30, fbm(floorUv * 3.0));

    // Planar Reflection of the HDRI sky + golden archway
    vec2 reflUv = vec2(uv.x, floorY + (floorY - uv.y) * 1.25) + nFloor.xz * 0.025;
    vec2 rp = (reflUv - vec2(0.5, 0.34)) * vec2(uRes.x / uRes.y, 1.0);
    vec3 reflSky = sampleHdriSky(vec2(rp.x * 0.75, clamp((reflUv.y - floorY) / (1.0 - floorY), 0.0, 1.0)));
    float reflArch = mughalArchMask(rp);
    vec3 planarRefl = mix(vec3(0.42, 0.14, 0.14), reflSky, reflArch);

    // Marble base color with golden veins
    vec3 marbleBase = mix(vec3(0.95, 0.89, 0.78), vec3(0.76, 0.60, 0.36), smoothstep(0.62, 0.85, hC));
    float fresnel = pow(1.0 - clamp(depth, 0.0, 1.0), 2.0) * (1.0 - roughness);
    vec3 col = mix(marbleBase * 0.78, planarRefl * 1.05, 0.38 + 0.45 * fresnel);

    // Soft Shadow under the couple standing at center of terrace
    vec2 shadowP = vec2((uv.x - 0.5) * 3.2, (floorY - uv.y) * 8.5 - 0.35);
    float softShadow = 1.0 - 0.48 * exp(-dot(shadowP, shadowP) * 1.9);
    col *= softShadow;

    // Specular floor gleam
    float gleam = pow(max(dot(nFloor, normalize(vec3(0.0, 0.7, 0.7))), 0.0), 24.0) * (1.0 - roughness);
    col += vec3(1.0, 0.92, 0.70) * gleam * 0.32;

    gl_FragColor = vec4(col, 1.0);
  }
}
`;

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  isPetal: boolean;
  phase: number;
}

function drawCoupleFigure(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  twirlAngle: number,
  alpha: number,
  isReflection: boolean
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  if (isReflection) {
    ctx.translate(cx, baseY + 6);
    ctx.scale(1, -0.58);
    ctx.translate(-cx, -baseY);
  }

  const spinCos = Math.cos(twirlAngle);
  const spinSin = Math.sin(twirlAngle);
  const flare = 1 + Math.abs(spinSin) * 0.32;
  const groomX = cx - 28 + Math.sin(twirlAngle * 0.5) * 4;
  const brideX = cx + 26 + spinSin * 6;

  // --- GROOM (Ivory Sherwani + Golden Rim Light) ---
  ctx.save();
  ctx.translate(groomX, baseY);
  // Soft shadow on sherwani
  const gGrad = ctx.createLinearGradient(-16, -96, 18, 0);
  gGrad.addColorStop(0, '#FFFDF7');
  gGrad.addColorStop(0.6, '#F4E5CA');
  gGrad.addColorStop(1, '#D8B780');
  ctx.fillStyle = gGrad;
  ctx.beginPath();
  ctx.moveTo(-14, -76);
  ctx.quadraticCurveTo(0, -82, 14, -76);
  ctx.lineTo(18, -18);
  ctx.lineTo(-18, -18);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#C99B49';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Legs
  ctx.fillStyle = '#EBD8B7';
  ctx.fillRect(-10, -18, 7, 18);
  ctx.fillRect(3, -18, 7, 18);

  // Head & Royal Pagri Turban
  ctx.fillStyle = '#EBBFA0';
  ctx.beginPath();
  ctx.arc(0, -90, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFF9EE';
  ctx.beginPath();
  ctx.ellipse(0, -96, 11.5, 6.5, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#D4A553';
  ctx.stroke();

  // Raised arm holding bride's hand
  ctx.strokeStyle = '#FAF0DC';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(10, -68);
  ctx.quadraticCurveTo(26, -86, brideX - groomX - 6, -94);
  ctx.stroke();
  ctx.restore();

  // --- BRIDE (Crimson-Gold Lehenga with Subsurface Scattering Backlight & Twirl) ---
  ctx.save();
  ctx.translate(brideX, baseY);

  // Subsurface Scattering (SSS) glowing crimson-amber halo through veil edges
  const sssGrad = ctx.createRadialGradient(0, -48, 8, 0, -48, 46 * flare);
  sssGrad.addColorStop(0, 'rgba(255, 130, 88, 0.55)');
  sssGrad.addColorStop(0.55, 'rgba(220, 48, 56, 0.28)');
  sssGrad.addColorStop(1, 'rgba(255, 180, 90, 0)');
  ctx.fillStyle = sssGrad;
  ctx.beginPath();
  ctx.arc(0, -46, 46 * flare, 0, Math.PI * 2);
  ctx.fill();

  // Bride's raised arm meeting groom's hand
  ctx.strokeStyle = '#EBBFA0';
  ctx.lineWidth = 3.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4, -66);
  ctx.quadraticCurveTo(-8, -82, -6, -94);
  ctx.stroke();

  // Twirling Crimson-Gold Flaring Skirt
  const scaleX = Math.max(0.28, Math.abs(spinCos)) * 0.4 + 0.6;
  ctx.save();
  ctx.scale(scaleX * flare, 1);
  const skirtGrad = ctx.createLinearGradient(-34, -68, 34, 0);
  skirtGrad.addColorStop(0, '#FF6B5A'); // SSS backlit rim
  skirtGrad.addColorStop(0.25, '#C82231');
  skirtGrad.addColorStop(0.75, '#8F1520');
  skirtGrad.addColorStop(1, '#FF8F66'); // SSS backlit rim
  ctx.fillStyle = skirtGrad;
  ctx.beginPath();
  ctx.moveTo(-11, -68);
  ctx.quadraticCurveTo(0, -74, 11, -68);
  ctx.lineTo(36, -2);
  ctx.quadraticCurveTo(0, 7, -36, -2);
  ctx.closePath();
  ctx.fill();

  // Gold zari hemline shimmer
  ctx.strokeStyle = '#F7DC94';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-32, -9);
  ctx.quadraticCurveTo(0, 0, 32, -9);
  ctx.stroke();
  ctx.restore();

  // Head & Sheer Backlit Dupatta Veil
  ctx.fillStyle = '#EBBFA0';
  ctx.beginPath();
  ctx.arc(0, -84, 9.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(214, 46, 58, 0.72)';
  ctx.beginPath();
  ctx.moveTo(-12, -88);
  ctx.quadraticCurveTo(0, -100, 14, -86);
  ctx.lineTo(24 * flare, -18);
  ctx.lineTo(-16 * flare, -18);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#F6D78E';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.restore();
  ctx.restore();
}

export function MehfilPbrStage() {
  const glCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const glCanvas = glCanvasRef.current;
    const fxCanvas = fxCanvasRef.current;
    if (!glCanvas || !fxCanvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 340;
    const height = 270;
    glCanvas.width = width * dpr;
    glCanvas.height = height * dpr;
    fxCanvas.width = width * dpr;
    fxCanvas.height = height * dpr;

    // Initialize WebGL PBR shader
    const gl = glCanvas.getContext('webgl', { alpha: false, antialias: true });
    let prog: WebGLProgram | null = null;
    let uTimeLoc: WebGLUniformLocation | null = null;
    let uResLoc: WebGLUniformLocation | null = null;

    if (gl) {
      const compile = (type: number, src: string) => {
        const s = gl.createShader(type);
        if (!s) return null;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      };
      const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
      const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
      if (vs && fs) {
        prog = gl.createProgram();
        if (prog) {
          gl.attachShader(prog, vs);
          gl.attachShader(prog, fs);
          gl.linkProgram(prog);
          gl.useProgram(prog);
          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
          const aPos = gl.getAttribLocation(prog, 'aPos');
          gl.enableVertexAttribArray(aPos);
          gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
          uTimeLoc = gl.getUniformLocation(prog, 'uTime');
          uResLoc = gl.getUniformLocation(prog, 'uRes');
        }
      }
    }

    const ctx = fxCanvas.getContext('2d');
    const particles: Particle[] = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.4 + Math.random() * 0.9,
      vx: (Math.random() - 0.5) * 0.35,
      vy: 0.25 + Math.random() * 0.45,
      size: 1.8 + Math.random() * 3.4,
      isPetal: i % 3 === 0,
      phase: Math.random() * Math.PI * 2,
    }));

    let raf = 0;
    const start = performance.now();

    const frame = (now: number) => {
      const t = (now - start) / 1000;

      // 1. Render WebGL PBR Backdrop (HDRI, Normal/Roughness Maps, Volumetric Rays, Planar Floor)
      if (gl && prog && uTimeLoc && uResLoc) {
        gl.viewport(0, 0, glCanvas.width, glCanvas.height);
        gl.uniform1f(uTimeLoc, t);
        gl.uniform2f(uResLoc, glCanvas.width, glCanvas.height);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      // 2. Render Couple Twirl with Multi-Sample Motion Blur, Planar Reflection & Volumetric Particles
      if (ctx) {
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, width, height);

        const cx = width * 0.5;
        const baseY = height * 0.72;
        const twirlAngle = t * 1.65;

        // Planar Reflection on Marble Floor (mirrored + softly faded)
        drawCoupleFigure(ctx, cx, baseY, twirlAngle, 0.26, true);

        // Soft contact shadow under feet
        const sh = ctx.createRadialGradient(cx, baseY + 2, 4, cx, baseY + 2, 62);
        sh.addColorStop(0, 'rgba(38, 12, 6, 0.42)');
        sh.addColorStop(1, 'rgba(38, 12, 6, 0)');
        ctx.fillStyle = sh;
        ctx.beginPath();
        ctx.ellipse(cx, baseY + 2, 62, 11, 0, 0, Math.PI * 2);
        ctx.fill();

        // Multi-Sample Motion Blur Trails as the bride twirls
        for (let s = 3; s >= 1; s--) {
          drawCoupleFigure(ctx, cx, baseY, twirlAngle - s * 0.14, 0.12 * (4 - s), false);
        }
        // Main crisp SSS-lit Couple
        drawCoupleFigure(ctx, cx, baseY, twirlAngle, 1.0, false);

        // Depth-sorted Bokeh Dust Motes & Backlit Rose Petals
        for (const pt of particles) {
          pt.x += pt.vx + Math.sin(t + pt.phase) * 0.25;
          pt.y += pt.vy * pt.z;
          if (pt.y > height + 10) {
            pt.y = -10;
            pt.x = Math.random() * width;
          }
          if (pt.x < -10) pt.x = width + 10;
          if (pt.x > width + 10) pt.x = -10;

          ctx.save();
          ctx.translate(pt.x, pt.y);
          if (pt.isPetal) {
            ctx.rotate(t * 1.2 + pt.phase);
            ctx.fillStyle = 'rgba(235, 118, 124, 0.72)';
            ctx.beginPath();
            ctx.ellipse(0, 0, pt.size * 1.4, pt.size * 0.8, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const g = ctx.createRadialGradient(0, 0, 0, 0, 0, pt.size * 2.2);
            g.addColorStop(0, 'rgba(255, 244, 198, 0.92)');
            g.addColorStop(1, 'rgba(255, 214, 120, 0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(0, 0, pt.size * 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        ctx.restore();
      }

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 340,
        height: 270,
        margin: '0 auto',
        borderRadius: 18,
        overflow: 'hidden',
        border: '1.5px solid rgba(212, 169, 90, 0.85)',
        boxShadow: '0 14px 34px rgba(56, 22, 8, 0.42)',
        background: '#2E140B',
      }}
    >
      <canvas
        ref={glCanvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
      />
      <canvas
        ref={fxCanvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
      />
    </div>
  );
}
