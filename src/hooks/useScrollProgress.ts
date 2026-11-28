import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Tracks normalized document scroll progress (0..1) inside a mutable ref
 * via GSAP ScrollTrigger so 3D frames read it with zero React re-renders.
 */
export function useScrollProgress() {
  const progressRef = useRef<number>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      });
    });

    const onScrollFallback = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0) {
        progressRef.current = Math.min(1, Math.max(0, window.scrollY / max));
      }
    };

    window.addEventListener('scroll', onScrollFallback, { passive: true });
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener('scroll', onScrollFallback);
      ctx.revert();
    };
  }, []);

  return progressRef;
}
