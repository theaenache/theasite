'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Visual', href: '/visual' },
  { label: 'Blog', href: '/blog' },
  { label: 'Intake', href: '/intake' },
];

/* small SVG embroidery motif shown beside each hovered item */
function MotifIcon() {
  return (
    <img src="/patterns/patt7.png" alt="" style={{ width: '18px', height: '18px', objectFit: 'contain', flexShrink: 0 }} />
  );
}

export default function HamburgerMenu() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const pathname = usePathname();

  return (
    <div style={{ position: 'relative' }}>
      {/* hamby button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation menu"
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', flexDirection: 'column', gap: '5px',
          padding: '8px', zIndex: 200, position: 'relative',
        }}
      >
        {[0, 1, 2].map(i => (
          <span key={i} style={{
            display: 'block', width: '22px', height: '1.5px',
            background: '#54161D',
            transformOrigin: 'center',
            transition: 'transform 0.25s ease, opacity 0.25s ease',
            transform: open
              ? i === 0 ? 'translateY(6.5px) rotate(45deg)'
              : i === 2 ? 'translateY(-6.5px) rotate(-45deg)'
              : 'none'
              : 'none',
            opacity: open && i === 1 ? 0 : 1,
          }}/>
        ))}
      </button>

      {/* Menu links float below the header without a panel. */}
      <div style={{
        position: 'absolute',
        top: 'calc(100% + 22px)',
        right: 0,
        width: '160px',
        padding: '4px 0',
        zIndex: 300,
        pointerEvents: open ? 'all' : 'none',
        opacity: open ? 1 : 0,
        transform: open ? 'translateY(0)' : 'translateY(-6px)',
        transformOrigin: 'top right',
        transition: 'opacity 0.2s ease, transform 0.2s ease',
      }}>
        {menuItems.map(item => {
          const isActive = pathname === item.href;
          const isHovered = hovered === item.label;
          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              onMouseEnter={() => setHovered(item.label)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px',
                padding: '7px 4px',
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '15px',
                fontWeight: '400',
                letterSpacing: '0.2px',
                textAlign: 'right',
                color: '#54161D',
                transition: 'color 0.18s ease',
                textDecoration: 'none',
              }}
            >
              <span style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '18px',
                height: '18px',
                flexShrink: 0,
                opacity: isHovered ? 1 : 0,
                transform: isHovered ? 'translateX(0)' : 'translateX(-6px)',
                transition: 'opacity 0.18s ease, transform 0.18s ease',
              }}>
                <MotifIcon />
              </span>
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* clickaway overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 150 }}
        />
      )}
    </div>
  );
}