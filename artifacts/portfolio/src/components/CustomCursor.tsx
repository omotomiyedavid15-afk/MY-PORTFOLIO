import { useEffect, useRef } from 'react';
import { useCursor } from '@/hooks/useCursor';
import gsap from 'gsap';

export function CustomCursor() {
  const { position, isHovering } = useCursor();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ringRef.current || !dotRef.current) return;

    // Fast update for the dot
    gsap.to(dotRef.current, {
      x: position.x,
      y: position.y,
      duration: 0.1,
      ease: 'power2.out',
    });

    // Lagging update for the ring
    gsap.to(ringRef.current, {
      x: position.x,
      y: position.y,
      duration: 0.3,
      ease: 'power3.out',
    });
  }, [position]);

  return (
    <>
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none z-[100] rounded-full border border-white/40 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out flex items-center justify-center
          ${isHovering ? 'w-12 h-12 bg-white/5 border-white' : 'w-8 h-8'}
        `}
        style={{ mixBlendMode: 'difference' }}
      />
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 pointer-events-none z-[100] w-1 h-1 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300
          ${isHovering ? 'opacity-0' : 'opacity-100'}
        `}
        style={{ mixBlendMode: 'difference' }}
      />
    </>
  );
}
