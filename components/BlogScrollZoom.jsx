'use client';
import { useEffect, useRef } from 'react';

export default function BlogScrollZoom({ html, src, alt = '' }) {
  const contentRef = useRef(null);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const frames = [...content.querySelectorAll('.post-image-frame, .post-cover-frame')];
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId = 0;

    function updateZoom() {
      frameId = 0;
      if (motionPreference.matches) {
        frames.forEach(frame => {
          frame.querySelector('img')?.style.removeProperty('transform');
        });
        return;
      }

      const viewportCenter = window.innerHeight / 2;
      frames.forEach(frame => {
        const rect = frame.getBoundingClientRect();
        const distance = Math.min(1, Math.abs(rect.top + rect.height / 2 - viewportCenter) / window.innerHeight);
        const scale = 1 + Math.max(0, 0.025 * (1 - distance / 0.65));
        const image = frame.querySelector('img');
        if (image) image.style.transform = `scale(${scale})`;
      });
    }

    function scheduleUpdate() {
      if (!frameId) frameId = window.requestAnimationFrame(updateZoom);
    }

    updateZoom();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    motionPreference.addEventListener('change', scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      motionPreference.removeEventListener('change', scheduleUpdate);
    };
  }, []);

  return (
    <>
      <style>{`
        .post-image-frame {
          display: block;
          overflow: hidden;
          width: min(1120px, calc(100vw - 48px));
          max-width: none;
          position: relative;
          left: 50%;
          transform: translateX(-50%);
          margin: 2rem 0;
        }
        .post-cover-frame {
          width: min(1120px, calc(100vw - 48px));
          aspect-ratio: 16 / 9;
          max-width: none;
          position: relative;
          left: 50%;
          transform: translateX(-50%);
          overflow: hidden;
          margin: 0 0 48px;
        }
        .post-image-frame:first-of-type {
          margin-bottom: 3rem;
        }
        .post-image-frame img,
        .post-cover-frame img {
          width: 100%;
          height: auto;
          display: block;
          margin: 0;
          will-change: transform;
        }
        .post-cover-frame img {
          height: 100%;
          object-fit: cover;
        }
      `}</style>
      {src ? (
        <div ref={contentRef} className="post-cover-frame">
          <img src={src} alt={alt} />
        </div>
      ) : (
        <div
          ref={contentRef}
          className="post-body"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )}
    </>
  );
}
