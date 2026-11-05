'use client';

import { useEffect, useRef, useState } from 'react';
import { SCENES, STYLES, getAsciiConfig, subscribeAsciiConfig } from '@/lib/asciiState';

const GLYPHS = [' ', '·', ':', '-', '=', '+', '*', '%', '#', '@', '█'];

export default function AsciiCanvasBackground() {
  const canvasRef = useRef(null);
  const [config, setConfig] = useState(getAsciiConfig);

  // Mouse tracking & ripple states
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000, radius: 180 });
  const ripplesRef = useRef([]);
  const imageCacheRef = useRef(new Map());
  const animationFrameRef = useRef(null);
  const particlesRef = useRef([]);

  // Subscribe to config changes from SidebarClient
  useEffect(() => {
    setConfig(getAsciiConfig());
    const unsub = subscribeAsciiConfig((newConfig) => {
      setConfig({ ...newConfig });
    });
    return unsub;
  }, []);

  // Initialize particles for falling snow / leaves
  useEffect(() => {
    particlesRef.current = Array.from({ length: 65 }, () => ({
      x: Math.random() * 1200,
      y: Math.random() * 800,
      speedY: 0.4 + Math.random() * 0.8,
      speedX: (Math.random() - 0.5) * 0.4,
      size: 1 + Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
      char: Math.random() > 0.5 ? '•' : '❄',
    }));
  }, []);

  // Preload images into memory
  useEffect(() => {
    SCENES.forEach((scene) => {
      if (!imageCacheRef.current.has(scene.id)) {
        const img = new Image();
        img.src = scene.image;
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          const sampleCanvas = document.createElement('canvas');
          const sampleW = 128;
          const sampleH = Math.round(128 * (img.height / img.width));
          sampleCanvas.width = sampleW;
          sampleCanvas.height = sampleH;
          const ctx = sampleCanvas.getContext('2d', { willReadFrequently: true });
          if (ctx) {
            ctx.drawImage(img, 0, 0, sampleW, sampleH);
            try {
              const imgData = ctx.getImageData(0, 0, sampleW, sampleH);
              imageCacheRef.current.set(scene.id, {
                img,
                data: imgData.data,
                width: sampleW,
                height: sampleH,
              });
            } catch (e) {
              imageCacheRef.current.set(scene.id, { img, width: sampleW, height: sampleH });
            }
          }
        };
      }
    });
  }, []);

  // Mouse interaction handlers
  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };

    const handleClick = (e) => {
      ripplesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        radius: 5,
        maxRadius: 280,
        opacity: 0.8,
        speed: 6.5,
      });
      if (ripplesRef.current.length > 5) ripplesRef.current.shift();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  // Main Canvas Rendering Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;
    const { scene: activeScene, style: activeStyle, opacity: opacityLevel } = config;

    const render = () => {
      time += 0.015;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;

      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.1;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.1;

      for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
        const r = ripplesRef.current[i];
        r.radius += r.speed;
        r.opacity -= 0.018;
        if (r.opacity <= 0 || r.radius >= r.maxRadius) {
          ripplesRef.current.splice(i, 1);
        }
      }

      const cached = imageCacheRef.current.get(activeScene);
      const cellPx = 14;
      const cols = Math.ceil(width / cellPx);
      const rows = Math.ceil(height / cellPx);

      ctx.font = '11px "Space Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;
      const mouseRadius = mouseRef.current.radius;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * cellPx;
          const y = r * cellPx;
          const u = c / cols;
          const v = r / rows;

          let red = 40, green = 111, blue = 112;

          if (cached && cached.data) {
            const smpX = Math.min(Math.floor(u * cached.width), cached.width - 1);
            const smpY = Math.min(Math.floor(v * cached.height), cached.height - 1);
            const idx = (smpY * cached.width + smpX) * 4;
            red = cached.data[idx];
            green = cached.data[idx + 1];
            blue = cached.data[idx + 2];
          } else {
            const wave = Math.sin(u * 12 + time) * Math.cos(v * 8);
            red = Math.floor(185 + wave * 30);
            green = Math.floor(91 + wave * 20);
            blue = Math.floor(55 + wave * 15);
          }

          const lum = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;
          const distToMouse = Math.hypot(x + cellPx / 2 - mouseX, y + cellPx / 2 - mouseY);
          let mouseInfluence = 0;
          if (distToMouse < mouseRadius) {
            mouseInfluence = Math.pow(1 - distToMouse / mouseRadius, 2);
          }

          let rippleInfluence = 0;
          for (const rip of ripplesRef.current) {
            const d = Math.hypot(x - rip.x, y - rip.y);
            const diff = Math.abs(d - rip.radius);
            if (diff < 35) {
              rippleInfluence += (1 - diff / 35) * rip.opacity;
            }
          }

          const baseAlpha = opacityLevel * (0.35 + lum * 0.65);
          const totalAlpha = Math.min(0.9, baseAlpha + mouseInfluence * 0.45 + rippleInfluence * 0.4);

          const dispX = Math.sin(time * 2 + v * 8) * (1 + mouseInfluence * 4);
          const dispY = Math.cos(time * 1.5 + u * 8) * (1 + mouseInfluence * 4);
          const drawX = x + cellPx / 2 + dispX;
          const drawY = y + cellPx / 2 + dispY;

          const rColor = Math.min(255, Math.floor(red + mouseInfluence * 40));
          const gColor = Math.min(255, Math.floor(green + mouseInfluence * 40));
          const bColor = Math.min(255, Math.floor(blue + mouseInfluence * 40));

          if (activeStyle === 'mosaic') {
            const gap = 1.2;
            const tileSize = cellPx - gap;
            ctx.fillStyle = `rgba(${rColor}, ${gColor}, ${bColor}, ${totalAlpha})`;
            ctx.fillRect(x + gap / 2 + dispX, y + gap / 2 + dispY, tileSize, tileSize);

            if (mouseInfluence > 0.3 || lum > 0.7) {
              ctx.fillStyle = `rgba(255, 255, 255, ${mouseInfluence * 0.3 + lum * 0.15})`;
              ctx.fillRect(x + gap / 2 + dispX + 1, y + gap / 2 + dispY + 1, tileSize - 2, 1.5);
            }
          } else if (activeStyle === 'stipple') {
            const dotRadius = Math.max(1, (cellPx / 2.2) * (0.3 + lum * 0.7) * (1 + mouseInfluence * 0.4));
            ctx.beginPath();
            ctx.arc(drawX, drawY, dotRadius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${rColor}, ${gColor}, ${bColor}, ${totalAlpha})`;
            ctx.fill();
          } else {
            const glyphIdx = Math.min(GLYPHS.length - 1, Math.floor(lum * GLYPHS.length));
            const char = GLYPHS[glyphIdx];
            ctx.fillStyle = `rgba(${rColor}, ${gColor}, ${bColor}, ${totalAlpha * 1.2})`;
            ctx.fillText(char, drawX, drawY);
          }
        }
      }

      for (const p of particlesRef.current) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(time + p.phase) * 0.3;
        if (p.y > height) p.y = -10;
        if (p.x > width) p.x = 0;
        if (p.x < 0) p.x = width;

        ctx.font = '10px monospace';
        if (activeScene === 'aurora') {
          ctx.fillStyle = `rgba(230, 245, 255, ${0.45 * opacityLevel})`;
          ctx.fillText('❄', p.x, p.y);
        } else {
          ctx.fillStyle = `rgba(185, 91, 55, ${0.45 * opacityLevel})`;
          ctx.fillText('•', p.x, p.y);
        }
      }

      ctx.restore();
      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [config]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[-1] transition-opacity duration-500"
      aria-hidden="true"
    />
  );
}
