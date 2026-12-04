'use client';

import { useEffect, useState } from 'react';

export default function HomeIntro() {
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFinished(true);
      return;
    }

    const timer = window.setTimeout(() => setFinished(true), 4600);
    return () => window.clearTimeout(timer);
  }, []);

  if (finished) return null;

  return (
    <>
      <style>{`
        @keyframes homeIntroTomatoTravel {
          from {
            transform: translate3d(calc(50vw - 77px), calc(50vh - 38px), 0) scale(3);
          }
          to {
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes homeIntroOverlayFade {
          to { opacity: 0; visibility: hidden; }
        }
        .home-intro-overlay {
          position: fixed;
          inset: 0;
          z-index: 100;
          overflow: hidden;
          background: #FFFBF0;
          animation: homeIntroOverlayFade 0.55s 3.95s ease forwards;
        }
        .home-intro-tomato {
          position: absolute;
          left: 48px;
          top: 9px;
          width: 58px;
          height: 58px;
          object-fit: contain;
          animation: homeIntroTomatoTravel 2.6s 1.35s cubic-bezier(0.65, 0, 0.35, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .home-intro-overlay { display: none; }
        }
      `}</style>
      <div className="home-intro-overlay" aria-hidden="true">
        <img className="home-intro-tomato" src="/logoheader.png" alt="" />
      </div>
    </>
  );
}
