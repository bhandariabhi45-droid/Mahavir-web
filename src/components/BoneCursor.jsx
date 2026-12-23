import React, { useEffect, useRef, useState } from 'react';
import { useWebsite } from '../context/WebsiteContext';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, select, textarea, label, summary, .interactive-hover';

export default function BoneCursor() {
  const { settings } = useWebsite();
  const enabled = settings?.theme?.enableBoneCursor === true;

  const cursorRef = useRef(null);
  const targetPos = useRef({ x: -120, y: -120 });
  const currentPos = useRef({ x: -120, y: -120 });
  const rafRef = useRef(null);

  const [isSupported, setIsSupported] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    const checkSupport = () => {
      const finePointer = window.matchMedia('(pointer: fine)').matches;
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const hasTouchOnly = coarse && !finePointer;
      setIsSupported(Boolean(finePointer && !hasTouchOnly && !reducedMotion && enabled));
    };

    checkSupport();
    window.addEventListener('resize', checkSupport);
    return () => window.removeEventListener('resize', checkSupport);
  }, [enabled]);

  useEffect(() => {
    if (!isSupported) {
      document.body.classList.remove('custom-bone-cursor');
      return;
    }

    document.body.classList.add('custom-bone-cursor');

    const onMouseMove = (e) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);

      const target = e.target;
      if (target && target.closest) {
        setHovering(Boolean(target.closest(INTERACTIVE_SELECTOR)));
      }
    };

    const onMouseDown = () => setClicking(true);
    const onMouseUp = () => setClicking(false);
    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    const animate = () => {
      const ease = 0.24;
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * ease;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('custom-bone-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isSupported, visible]);

  if (!isSupported) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: -4,
        left: -4,
        zIndex: 99999,
        pointerEvents: 'none',
        opacity: visible ? 1 : 0,
        transition: 'opacity 180ms ease',
        willChange: 'transform',
      }}
    >
      <div
        style={{
          transform: `rotate(${hovering ? '-22deg' : '-34deg'}) scale(${
            clicking ? 0.86 : hovering ? 1.22 : 1
          })`,
          transformOrigin: '6px 6px',
          transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          filter: hovering
            ? 'drop-shadow(0 0 8px rgba(243, 215, 122, 0.75)) drop-shadow(0 2px 4px rgba(0,0,0,0.4))'
            : 'drop-shadow(0 2px 5px rgba(0, 0, 0, 0.38))',
        }}
      >
        <svg width="30" height="18" viewBox="0 0 60 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="goldBoneGrad" x1="4" y1="6" x2="56" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F3D77A" />
              <stop offset="52%" stopColor="#D4A017" />
              <stop offset="100%" stopColor="#A87912" />
            </linearGradient>
          </defs>
          {/* Golden medical bone silhouette */}
          <path
            d="M15.5 13.2C14.2 8.8 10.2 5.8 6.4 7C2.9 8.1 1.5 12.1 3.3 15.3C4.3 17.1 4.3 18.9 3.3 20.7C1.5 23.9 2.9 27.9 6.4 29C10.2 30.2 14.2 27.2 15.5 22.8C17.1 22.3 19.6 22 22.2 22H37.8C40.4 22 42.9 22.3 44.5 22.8C45.8 27.2 49.8 30.2 53.6 29C57.1 27.9 58.5 23.9 56.7 20.7C55.7 18.9 55.7 17.1 56.7 15.3C58.5 12.1 57.1 8.1 53.6 7C49.8 5.8 45.8 8.8 44.5 13.2C42.9 13.7 40.4 14 37.8 14H22.2C19.6 14 17.1 13.7 15.5 13.2Z"
            fill="url(#goldBoneGrad)"
            stroke="#6E4D08"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M21 17.2H39"
            stroke="#FFF4CC"
            strokeOpacity="0.65"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
