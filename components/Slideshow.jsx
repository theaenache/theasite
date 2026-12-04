'use client';
import { useState, useEffect, useRef } from 'react';

const slides = [
  { label: 'About',    href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Visual',   href: '/visual' },
  { label: 'Blog',     href: '/blog' },
];

const baseLayouts = [
  { xPct: 12, yPct: 30, wPct: 18, hPct: 32, rot: 0 },
  { xPct: 33, yPct: 36, wPct: 16, hPct: 28, rot: 0 },
  { xPct: 54, yPct: 28, wPct: 20, hPct: 35, rot: 0 },
  { xPct: 74, yPct: 34, wPct: 16, hPct: 30, rot: 0 },
];

const stripLayouts = [
  { xPct: 14, yPct: 0, wPct: 22, rot: 0 },
  { xPct: 64, yPct: 0, wPct: 22, rot: 0 },
];

const slidePhotos = [
  [                                                              // About
    { src: '/images/slideshow/about/aboutss-1.png' },
    { src: '/images/slideshow/about/aboutss-2.png' },
  ],
  [                                                              // Projects
    { src: '/images/slideshow/projects/projss-1.png' },
    { src: '/images/slideshow/projects/projss-2.png' },
  ],
  [                                                              // Visual
    { src: '/images/slideshow/visual/visualss-1.png' },
    { src: '/images/slideshow/visual/visualss-2.png' },
  ],
  [                                                              // Blog
    { src: '/images/slideshow/blog/blogss-1.png' },
    { src: '/images/slideshow/blog/blogss-2.png' },
  ],
];

function PhotoCard({ photo, layout, slideLabel, slideHref, isAbout }) {
  const [hovered, setHovered] = useState(false);

  const wiggle = hovered ? (layout.xPct < 50 ? -3 : 3) : 0;
  const scale = hovered ? 1.02 : 1;
  const transform = `rotate(${layout.rot + wiggle}deg) scale(${scale})`;

  if (!photo.src) return (
    <div style={{
      position: 'absolute',
      left: `${layout.xPct}%`,
      top: `calc(72px + ${layout.yPct}%)`,
      width: `${layout.wPct}%`,
      paddingBottom: `${layout.hPct}%`,
      transform: `rotate(${layout.rot}deg)`,
      boxShadow: '0 4px 20px rgba(84,22,29,0.1)',
      background: 'transparent',
      zIndex: 4,
    }}/>
  );

  if (isAbout) {
    return (
      <a
        href={slideHref}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: 'absolute',
          left: `${layout.xPct}%`,
          top: 0,
          height: '100%',
          transform,
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          boxShadow: hovered ? '0 8px 32px rgba(84,22,29,0.2)' : '0 4px 20px rgba(84,22,29,0.1)',
          display: 'block',
          textDecoration: 'none',
          zIndex: hovered ? 8 : 4,
          cursor: 'pointer',
        }}
      >
        <img
          src={photo.src}
          alt={slideLabel}
          style={{
            display: 'block',
            width: 'auto',
            height: '100%',
            filter: 'grayscale(100%) sepia(25%) contrast(1.08) brightness(1.08)',
          }}
        />
      </a>
    );
  }

  return (
    <a
      href={slideHref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'absolute',
        left: `${layout.xPct}%`,
        top: `calc(72px + ${layout.yPct}%)`,
        width: `${layout.wPct}%`,
        paddingBottom: `${layout.hPct}%`,
        transform,
        boxShadow: hovered ? '0 8px 32px rgba(84,22,29,0.2)' : '0 4px 20px rgba(84,22,29,0.1)',
        overflow: 'hidden',
        display: 'block',
        textDecoration: 'none',
        zIndex: hovered ? 8 : 4,
        cursor: 'pointer',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
    >
      <div style={{ position: 'absolute', inset: 0 }}>
        <img
          src={photo.src}
          alt={slideLabel}
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover',
            filter: 'grayscale(100%) sepia(25%) contrast(1.08) brightness(1.08)',
            display: 'block',
          }}
        />
      </div>
    </a>
  );
}

function PhotoPanel({ slide, si, current, fading }) {
  const isAbout = slide.label === 'About';
  const isProjects = slide.label === 'Projects';
  const isVisual = slide.label === 'Visual';
  const isBlog = slide.label === 'Blog';
  const isStrip = isAbout || isProjects || isVisual || isBlog;
  const photos = slidePhotos[si];
  const layouts = isStrip ? stripLayouts : baseLayouts;
  const offset = (si - current + slides.length) % slides.length;
  const verticalOffset = offset > slides.length / 2 ? offset - slides.length : offset;

  return (
    <div style={{
      position: 'absolute', top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      transform: `translateY(${verticalOffset * 100}%)`,
      transition: fading ? 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
    }}>
      {photos.map((photo, pi) => (
        <PhotoCard
          key={pi}
          photo={photo}
          layout={layouts[pi % layouts.length]}
          slideLabel={slide.label}
          slideHref={slide.href}
          isAbout={isStrip}
        />
      ))}
    </div>
  );
}

function PhotoStrip({ current, fading }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 1 }}>
      {slides.map((slide, si) => (
        <PhotoPanel key={si} slide={slide} si={si} current={current} fading={fading} />
      ))}
    </div>
  );
}

export default function Slideshow() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const touchStart = useRef(null);
  const touchEnd = useRef(null);

  const goTo = (index) => {
    if (index === current || fading) return;
    setFading(true);
    setCurrent(index);
    setTimeout(() => setFading(false), 350);
  };

  const handleTouchStart = (e) => {
    touchStart.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
    touchEnd.current = null;
  };

  const handleTouchMove = (e) => {
    touchEnd.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = () => {
    if (!touchStart.current || !touchEnd.current) return;
    const diffX = touchStart.current.x - touchEnd.current.x;
    const diffY = touchStart.current.y - touchEnd.current.y;
    if (Math.max(Math.abs(diffX), Math.abs(diffY)) > 50) {
      const direction = Math.abs(diffY) > Math.abs(diffX)
        ? Math.sign(diffY)
        : Math.sign(diffX);
      goTo(Math.max(0, Math.min(slides.length - 1, current + direction)));
    }
    touchStart.current = null;
    touchEnd.current = null;
  };

  const handleWheel = (e) => {
    if (Math.abs(e.deltaY) < 20 || Math.abs(e.deltaY) < Math.abs(e.deltaX) || fading) return;
    const direction = e.deltaY > 0 ? 1 : -1;
    const next = current + direction;
    if (next >= 0 && next < slides.length) {
      e.preventDefault();
      goTo(next);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [current, fading]);

  return (
    <div
      style={{
        position: 'relative', width: '100%', height: '100vh',
        overflow: 'hidden', background: '#FFFBF0',
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onWheel={handleWheel}
    >
      <PhotoStrip current={current} fading={fading} />

      {/* Left arrow */}
      <button
        onClick={() => goTo((current - 1 + slides.length) % slides.length)}
        aria-label="Previous slide"
        style={{
          position: 'absolute', left: 'calc(var(--border-width) + 12px)',
          top: '50%', transform: 'translateY(-50%)',
          zIndex: 10, background: 'none', border: 'none',
          cursor: 'pointer', padding: '8px',
          opacity: 0.25, transition: 'opacity 0.2s ease',
          fontFamily: "'Cinzel', serif", fontSize: '16px',
          color: '#54161D', lineHeight: 1,
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = 0.7}
        onMouseLeave={e => e.currentTarget.style.opacity = 0.25}
      >‹</button>

      {/* Right arrow */}
      <button
        onClick={() => goTo((current + 1) % slides.length)}
        aria-label="Next slide"
        style={{
          position: 'absolute', right: 'calc(var(--border-width) + 34px)',
          top: '50%', transform: 'translateY(-50%)',
          zIndex: 10, background: 'none', border: 'none',
          cursor: 'pointer', padding: '8px',
          opacity: 0.25, transition: 'opacity 0.2s ease',
          fontFamily: "'Cinzel', serif", fontSize: '16px',
          color: '#54161D', lineHeight: 1,
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = 0.7}
        onMouseLeave={e => e.currentTarget.style.opacity = 0.25}
      >›</button>

      {/* Vertical slide indicators */}
      <div style={{
        position: 'absolute', right: 'calc(var(--border-width) + 2px)',
        top: 'calc(50% + 70px)', transform: 'translateY(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        gap: '7px', zIndex: 10,
      }}>
        {slides.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} aria-label={`Go to slide ${i + 1}`} style={{
            width: '4px', height: i === current ? '12px' : '4px',
            borderRadius: '4px', background: '#54161D',
            opacity: i === current ? 0.7 : 0.2,
            border: 'none', cursor: 'pointer', padding: 0,
            transition: 'height 0.3s ease, opacity 0.3s ease',
          }}/>
        ))}
      </div>
    </div>
  );
}