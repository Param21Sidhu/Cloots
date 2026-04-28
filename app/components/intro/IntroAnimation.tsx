'use client';

/**
 * IntroAnimation
 *
 * On every page load:
 *   1. Black overlay covers the screen.
 *   2. "Cl∞ts" fades in at the center, large.
 *   3. Logo travels to the top-center (its permanent navbar position).
 *   4. Overlay fades out and unmounts — logo stays fixed at the top forever.
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LogoMark from './LogoMark';
import '@/app/styles/introAnimation.css';

type Stage = 'center' | 'top' | 'done';

export default function IntroAnimation() {
  const [stage, setStage] = useState<Stage>('center');
  const [overlayMounted, setOverlayMounted] = useState(true);

  useEffect(() => {
    // 800ms  → hold centered
    // 1000ms → travel to top
    // 1750ms → start fading overlay
    // 2350ms → unmount overlay
    const t1 = setTimeout(() => setStage('top'),        1000);
    const t2 = setTimeout(() => setStage('done'),       1750);
    const t3 = setTimeout(() => setOverlayMounted(false), 2350);

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <>
      {/* ── Black overlay — fades out independently ── */}
      <AnimatePresence>
        {overlayMounted && (
          <motion.div
            className="intro-overlay"
            initial={{ opacity: 1 }}
            animate={{ opacity: stage === 'done' ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <div className="intro-ambient" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Logo — always mounted, travels from center to top, stays there ── */}
      {/*
       * x: '-50%' keeps the element horizontally centered at left:50%
       * (static, never animated). top + y + scale are animated per stage.
       */}
      <motion.div
        aria-hidden="true"
        className="intro-logo-fixed"
        style={{ x: '-50%' }}
        initial={{ top: '50%', y: '-50%', opacity: 0 }}
        animate={
          stage === 'center'
            ? { top: '50%',  y: '-50%', opacity: 1 }
            : { top: '28px', y: '0%',   opacity: 1 }
        }
        transition={
          stage === 'center'
            ? { duration: 0.45, ease: 'easeOut' }
            : { duration: 0.75, ease: [0.76, 0, 0.24, 1] }
        }
      >
        <LogoMark size={62} />
      </motion.div>
    </>
  );
}
