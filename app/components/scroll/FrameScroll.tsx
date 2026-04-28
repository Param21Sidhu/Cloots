'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TOTAL_FRAMES, FRAMES_BASE_PATH, SCROLL_HEIGHT_VH } from '@/app/lib/constants';
import '../../styles/animations.css';

gsap.registerPlugin(ScrollTrigger);

function padded(n: number): string {
  return String(n).padStart(4, '0');
}

interface TextStage {
  startFrame: number;
  endFrame: number;
  heading: string;
  sub: string;
}

const TEXT_STAGES: TextStage[] = [
  { startFrame: 0, endFrame: 50, heading: 'Right is your taste', sub: 'Swipe right on the looks you love.' },
  { startFrame: 55, endFrame: 107, heading: 'Left moves on', sub: 'Not for you? Keep it moving.' },
];

export default function FrameScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const [loadProgress, setLoadProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [activeStage, setActiveStage] = useState<number | null>(0);

  // Preload frames
  useEffect(() => {
    const images: HTMLImageElement[] = [];
    let loaded = 0;

    function onLoad() {
      loaded++;
      setLoadProgress(Math.round((loaded / TOTAL_FRAMES) * 100));
      if (loaded === TOTAL_FRAMES) {
        imagesRef.current = images;
        setReady(true);
        drawFrame(0);
      }
    }

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `${FRAMES_BASE_PATH}${padded(i + 1)}.webp`;
      img.onload = onLoad;
      img.onerror = onLoad; // don't stall on broken frames
      images[i] = img;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function drawFrame(index: number) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const imgRatio = iw / ih;
    const canvasRatio = cw / ch;

    let drawW: number, drawH: number, drawX: number, drawY: number;
    if (imgRatio > canvasRatio) {
      drawH = ch;
      drawW = drawH * imgRatio;
      drawX = (cw - drawW) / 2;
      drawY = 0;
    } else {
      drawW = cw;
      drawH = drawW / imgRatio;
      drawX = 0;
      drawY = (ch - drawH) / 2;
    }

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }

  // Canvas size sync
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      drawFrame(currentFrameRef.current);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // GSAP ScrollTrigger — drives frame updates
  useEffect(() => {
    if (!ready) return;
    const container = containerRef.current;
    if (!container) return;

    const obj = { frame: 0 };

    const st = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate(self) {
        const next = Math.min(
          Math.floor(self.progress * TOTAL_FRAMES),
          TOTAL_FRAMES - 1
        );
        if (next !== currentFrameRef.current) {
          currentFrameRef.current = next;
          drawFrame(next);

          // Determine active text stage
          const stageIndex = TEXT_STAGES.findIndex(
            (s) => next >= s.startFrame && next <= s.endFrame
          );
          setActiveStage(stageIndex === -1 ? null : stageIndex);
        }
      },
    });

    // Progress bar
    gsap.to('.scroll-progress-bar', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      },
    });

    return () => {
      st.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  return (
    <>
      {/* Fixed progress bar */}
      <div
        className="scroll-progress-bar"
        style={{ width: '100%', scaleX: 0 } as React.CSSProperties}
      />

      <div
        ref={containerRef}
        className="frame-scroll-container"
        style={{ height: `${SCROLL_HEIGHT_VH}vh` }}
      >
        <div className="frame-sticky">
          <canvas ref={canvasRef} className="frame-canvas" />

          {/* Loading overlay */}
          {!ready && (
            <div className="frame-loading">
              <div className="flex flex-col items-center gap-4">
                <p className="text-white text-sm tracking-widest uppercase opacity-60">
                  Loading
                </p>
                <div className="flex gap-2">
                  <div className="loading-dot" />
                  <div className="loading-dot" />
                  <div className="loading-dot" />
                </div>
                <p className="text-white text-xs opacity-40">{loadProgress}%</p>
              </div>
            </div>
          )}

          {/* Text overlays */}
          {ready && (
            <div className="scroll-text-overlay">
              {TEXT_STAGES.map((stage, i) => (
                <div
                  key={i}
                  className={`scroll-text-stage ${activeStage === i ? 'visible' : ''}`}
                >
                  <h2 className="text-white text-4xl md:text-6xl font-bold tracking-tight drop-shadow-xl">
                    {stage.heading}
                  </h2>
                  <p className="text-white/70 text-lg md:text-xl mt-4 max-w-md mx-auto drop-shadow-lg">
                    {stage.sub}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
