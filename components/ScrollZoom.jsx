'use client';
import { useEffect, useRef } from 'react';

export default function ScrollZoom({ children, style, subtle = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const elCenter = rect.top + rect.height / 2;
      const viewCenter = viewH / 2;
      const dist = Math.abs(elCenter - viewCenter) / viewH;
      const maxZoom = subtle ? 0.035 : 0.02;
      const scale = 1 + Math.max(0, maxZoom * (1 - dist / 0.7));

      el.style.transform = `scale(${scale})`;
    };

    update();
    document.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      document.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [subtle]);

  return (
    <div
      ref={ref}
      style={{
        transition: 'transform 0.65s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        transformOrigin: 'center center',
        ...style,
      }}
    >
      {children}
    </div>
  );
}