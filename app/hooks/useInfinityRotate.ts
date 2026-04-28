'use client';

import { useEffect, useRef } from 'react';

/**
 * Drives a continuous 360° rotation on an SVG element via requestAnimationFrame.
 * Since the infinity symbol has 2-fold rotational symmetry it visually repeats
 * every 180°, giving a smooth "forever turning" feel.
 */
export function useInfinityRotate(speed = 0.4) {
  const ref = useRef<SVGSVGElement | null>(null);
  const angleRef = useRef(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    let last = performance.now();

    function frame(now: number) {
      const delta = now - last;
      last = now;
      angleRef.current = (angleRef.current + speed * (delta / 16.67)) % 360;
      if (ref.current) {
        ref.current.style.transform = `rotate(${angleRef.current}deg)`;
      }
      rafRef.current = requestAnimationFrame(frame);
    }

    rafRef.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafRef.current);
  }, [speed]);

  return ref;
}
