'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { playSwitchSound, playStampSound } from '@/lib/sound';
import { Sparkles, Sliders, Eye, EyeOff, Layers, Volume2, VolumeX, RefreshCw } from 'lucide-react';

const SCENES = [
  { id: 'ruins', label: 'Classical Ruins', icon: '🏛', image: '/images/vintage/classical_ruins.jpg' },
  { id: 'aurora', label: 'Aurora Cabin', icon: '❄', image: '/images/vintage/aurora_cabin_ascii.png' },
  { id: 'mosaic', label: 'Temple Mosaic', icon: '✦', image: '/images/vintage/classical_ruins_ascii.jpg' },
];

const STYLES = [
  { id: 'mosaic', label: 'Mosaic Grid', icon: '▣' },
  { id: 'stipple', label: 'Stipple Dots', icon: '◉' },
  { id: 'ascii', label: 'ASCII Glyphs', icon: '🔤' },
];

const GLYPHS = [' ', '·', ':', '-', '=', '+', '*', '%', '#', '@', '█'];
const BLOCK_LEVELS = [' ', '░', '▒', '▓', '█'];

export default function AsciiCanvasBackground() {
  const canvasRef = useRef(null);
  const [activeScene, setActiveScene] = useState('ruins');
  const [activeStyle, setActiveStyle] = useState('mosaic');
  const [opacityLevel, setOpacityLevel] = useState(0.28); // 0.15 to 0.55
  const [isControlsOpen, setIsControlsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Mouse tracking & ripple states
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000, radius: 180, down: false });
  const ripplesRef = useRef([]);
  const imageCacheRef = useRef(new Map());
  const animationFrameRef = useRef(null);
  const particlesRef = useRef([]);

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
          // Downsample image to small canvas for fast pixel sampling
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
      // Create ripple wave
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

    const render = () => {
      time += 0.015;

      // Handle retina resolution & canvas sizing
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

      // Smooth mouse lerp
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.1;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.1;

      // Update ripples
      for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
        const r = ripplesRef.current[i];
        r.radius += r.speed;
        r.opacity -= 0.018;
        if (r.opacity <= 0 || r.radius >= r.maxRadius) {
          ripplesRef.current.splice(i, 1);
        }
      }

      // Check sampled image data
      const cached = imageCacheRef.current.get(activeScene);
      const cellPx = 14; // Size of each ASCII / mosaic cell in screen pixels
      const cols = Math.ceil(width / cellPx);
      const rows = Math.ceil(height / cellPx);

      ctx.font = '11px "Space Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;
      const mouseRadius = mouseRef.current.radius;

      // Draw each cell
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * cellPx;
          const y = r * cellPx;

          // Compute normalized image coords
          const u = c / cols;
          const v = r / rows;

          let red = 40, green = 111, blue = 112; // default vintage teal fallback

          if (cached && cached.data) {
            const smpX = Math.min(Math.floor(u * cached.width), cached.width - 1);
            const smpY = Math.min(Math.floor(v * cached.height), cached.height - 1);
            const idx = (smpY * cached.width + smpX) * 4;
            red = cached.data[idx];
            green = cached.data[idx + 1];
            blue = cached.data[idx + 2];
          } else {
            // Procedural landscape approximation if image still loading
            const wave = Math.sin(u * 12 + time) * Math.cos(v * 8);
            red = Math.floor(185 + wave * 30);
            green = Math.floor(91 + wave * 20);
            blue = Math.floor(55 + wave * 15);
          }

          // Luminance calculation
          const lum = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;

          // Distance from cursor
          const distToMouse = Math.hypot(x + cellPx / 2 - mouseX, y + cellPx / 2 - mouseY);
          let mouseInfluence = 0;
          if (distToMouse < mouseRadius) {
            mouseInfluence = Math.pow(1 - distToMouse / mouseRadius, 2);
          }

          // Ripple effect calculation
          let rippleInfluence = 0;
          for (const rip of ripplesRef.current) {
            const d = Math.hypot(x - rip.x, y - rip.y);
            const diff = Math.abs(d - rip.radius);
            if (diff < 35) {
              rippleInfluence += (1 - diff / 35) * rip.opacity;
            }
          }

          // Alpha modulation based on opacity level, mouse torch, and ripples
          const baseAlpha = opacityLevel * (0.35 + lum * 0.65);
          const totalAlpha = Math.min(0.9, baseAlpha + mouseInfluence * 0.45 + rippleInfluence * 0.4);

          // Subtle wave displacement
          const dispX = Math.sin(time * 2 + v * 8) * (1 + mouseInfluence * 4);
          const dispY = Math.cos(time * 1.5 + u * 8) * (1 + mouseInfluence * 4);
          const drawX = x + cellPx / 2 + dispX;
          const drawY = y + cellPx / 2 + dispY;

          // Color boost on mouse torch
          const rColor = Math.min(255, Math.floor(red + mouseInfluence * 40));
          const gColor = Math.min(255, Math.floor(green + mouseInfluence * 40));
          const bColor = Math.min(255, Math.floor(blue + mouseInfluence * 40));

          if (activeStyle === 'mosaic') {
            // Style 1: Mosaic Grid (Matching user's Image 2)
            const gap = 1.2;
            const tileSize = cellPx - gap;
            ctx.fillStyle = `rgba(${rColor}, ${gColor}, ${bColor}, ${totalAlpha})`;
            ctx.fillRect(x + gap / 2 + dispX, y + gap / 2 + dispY, tileSize, tileSize);

            // Subtle inner highlight if luminance is high or near mouse
            if (mouseInfluence > 0.3 || lum > 0.7) {
              ctx.fillStyle = `rgba(255, 255, 255, ${mouseInfluence * 0.3 + lum * 0.15})`;
              ctx.fillRect(x + gap / 2 + dispX + 1, y + gap / 2 + dispY + 1, tileSize - 2, 1.5);
            }
          } else if (activeStyle === 'stipple') {
            // Style 2: Stipple Halftone Dots (Matching user's Image 3)
            const dotRadius = Math.max(1, (cellPx / 2.2) * (0.3 + lum * 0.7) * (1 + mouseInfluence * 0.4));
            ctx.beginPath();
            ctx.arc(drawX, drawY, dotRadius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${rColor}, ${gColor}, ${bColor}, ${totalAlpha})`;
            ctx.fill();
          } else {
            // Style 3: ASCII Glyph Matrix
            const glyphIdx = Math.min(GLYPHS.length - 1, Math.floor(lum * GLYPHS.length));
            const char = GLYPHS[glyphIdx];
            ctx.fillStyle = `rgba(${rColor}, ${gColor}, ${bColor}, ${totalAlpha * 1.2})`;
            ctx.fillText(char, drawX, drawY);
          }
        }
      }

      // Render floating seasonal particles (leaves / snowflakes)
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
  }, [activeScene, activeStyle, opacityLevel]);

  return (
    <>
      {/* Background Canvas: Fixed full viewport, low z-index */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[-1] transition-opacity duration-500"
        aria-hidden="true"
      />

      {/* Tactile Control Apparatus Dock (Bottom-Right) */}
      <div className="fixed bottom-4 right-4 z-40">
        {/* Toggle Pill Button */}
        <button
          type="button"
          onClick={() => {
            playSwitchSound();
            setIsControlsOpen(!isControlsOpen);
          }}
          className="vintage-btn py-1.5 px-3 text-[0.72rem] tracking-widest uppercase flex items-center gap-2 bg-[var(--bg-surface)] border-2 border-[var(--ink)] shadow-[2px_2px_0_var(--ink)]"
          aria-expanded={isControlsOpen}
          aria-label="Toggle Tactile Canvas Apparatus"
        >
          <span className="text-sm">🎛</span>
          <span className="font-poster font-bold text-[var(--ink)] hidden sm:inline">
            ASCII CANVAS APPARATUS
          </span>
          <span className="font-mono text-[0.65rem] text-[var(--vintage-teal)] font-bold">
            [{activeScene.toUpperCase()} &bull; {activeStyle.toUpperCase()}]
          </span>
        </button>

        {/* Expanded Tactile Instrument Panel */}
        {isControlsOpen && (
          <div className="absolute bottom-12 right-0 w-80 bg-[var(--bg-card)] border-2 border-[var(--ink)] p-4 shadow-[5px_5px_0_var(--ink)] space-y-4 animate-in fade-in zoom-in-95 duration-150">
            {/* Panel Header */}
            <div className="flex items-center justify-between pb-2 border-b border-[var(--ink-rule)]">
              <div className="flex items-center gap-1.5">
                <Sparkles size={14} className="text-[var(--vintage-orange)]" />
                <span className="font-poster text-xs uppercase tracking-[0.15em] text-[var(--ink)] font-bold">
                  CANVAS CONTROLLER
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  playSwitchSound();
                  setIsControlsOpen(false);
                }}
                className="font-mono text-xs text-[var(--ink-faint)] hover:text-[var(--ink)]"
              >
                [✕]
              </button>
            </div>

            {/* 1. Scene Selection */}
            <div>
              <span className="font-poster text-[0.68rem] uppercase tracking-wider text-[var(--ink-faint)] block mb-1.5">
                ACTIVE SCENE COMPOSITION:
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {SCENES.map((scene) => (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => {
                      playSwitchSound();
                      setActiveScene(scene.id);
                    }}
                    className={`p-1.5 border text-center transition-all ${
                      activeScene === scene.id
                        ? 'border-[var(--ink)] bg-[var(--vintage-teal)] text-white font-bold shadow-[1px_1px_0_var(--ink)]'
                        : 'border-[var(--ink-rule)] bg-[var(--bg-surface)] text-[var(--ink)] hover:border-[var(--ink)]'
                    }`}
                  >
                    <span className="block text-sm">{scene.icon}</span>
                    <span className="font-poster text-[0.62rem] uppercase tracking-wider block mt-0.5 truncate">
                      {scene.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Rendering Style Selection */}
            <div>
              <span className="font-poster text-[0.68rem] uppercase tracking-wider text-[var(--ink-faint)] block mb-1.5">
                MOSAIC &amp; STIPPLE RENDER STYLE:
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {STYLES.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => {
                      playSwitchSound();
                      setActiveStyle(style.id);
                    }}
                    className={`p-1.5 border text-center transition-all ${
                      activeStyle === style.id
                        ? 'border-[var(--ink)] bg-[var(--vintage-orange)] text-white font-bold shadow-[1px_1px_0_var(--ink)]'
                        : 'border-[var(--ink-rule)] bg-[var(--bg-surface)] text-[var(--ink)] hover:border-[var(--ink)]'
                    }`}
                  >
                    <span className="block text-sm">{style.icon}</span>
                    <span className="font-poster text-[0.62rem] uppercase tracking-wider block mt-0.5 truncate">
                      {style.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Intensity / Opacity Level Slider */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-poster text-[0.68rem] uppercase tracking-wider text-[var(--ink-faint)]">
                  AMBIENT LUMINESCENCE:
                </span>
                <span className="font-mono text-xs font-bold text-[var(--ink)]">
                  {Math.round(opacityLevel * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0.12"
                max="0.55"
                step="0.01"
                value={opacityLevel}
                onChange={(e) => setOpacityLevel(parseFloat(e.target.value))}
                className="w-full accent-[var(--vintage-teal)] cursor-pointer"
              />
              <div className="flex justify-between text-[0.62rem] font-mono text-[var(--ink-faint)] mt-0.5">
                <span>Subtle Folio</span>
                <span>Vivid Mosaic</span>
              </div>
            </div>

            {/* Hint Notice */}
            <div className="pt-2 border-t border-[var(--ink-rule)] text-[0.65rem] font-editorial-body italic text-[var(--ink-faint)] text-center">
              &ldquo;Move cursor or click anywhere to illuminate and ripple the classical mosaic.&rdquo;
            </div>
          </div>
        )}
      </div>
    </>
  );
}

