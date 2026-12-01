import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };
    evaluate();
    finePointer.addEventListener('change', evaluate);
    reducedMotion.addEventListener('change', evaluate);

    const handleMove = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, input, select, textarea, [role="button"]'));
      setHoveringInteractive(interactive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      finePointer.removeEventListener('change', evaluate);
      reducedMotion.removeEventListener('change', evaluate);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!enabled || !visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Soft ambient radial spotlight */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
        style={{
          left: pos.x,
          top: pos.y,
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 68%)',
          opacity: 0.75,
        }}
      />
      {/* Crisp precision ring */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform duration-150 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          width: hoveringInteractive ? '34px' : '22px',
          height: hoveringInteractive ? '34px' : '22px',
          borderColor: hoveringInteractive ? 'var(--accent-sky)' : 'var(--border-strong)',
          opacity: hoveringInteractive ? 0.85 : 0.45,
        }}
      />
    </div>
  );
};
