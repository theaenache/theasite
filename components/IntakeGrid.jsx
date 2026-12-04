'use client';
import { useEffect, useMemo, useRef, useState } from 'react';

function RatingBadge({ rating }) {
  const n = Number(rating || 0);
  return (
    <span style={{ fontFamily: "'Cinzel', serif", fontSize: '13px', letterSpacing: '1px', whiteSpace: 'nowrap', color: '#54161D' }}>
      {n === 10 ? '10' : n.toFixed(1)}
      <span style={{ color: 'rgba(84,22,29,0.4)' }}>/10</span>
    </span>
  );
}

function IntakeModal({ item, onClose, onCategoryClick }) {
  if (!item) return null;
  return (
    <div className="intake-modal-overlay" onClick={onClose}>
      <div className="intake-modal-panel" onClick={e => e.stopPropagation()}>
        <button className="intake-modal-close" onClick={onClose} aria-label="Close entry">
          ×
        </button>

        <div className="intake-modal-copy">
            <button
              type="button"
              className="intake-modal-category"
              onClick={() => onCategoryClick(item.category)}
            >
              {item.category?.toUpperCase()}
            </button>

            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '32px', fontWeight: '500', color: '#54161D', lineHeight: '1.05', marginBottom: item.creator ? '6px' : '12px' }}>
              {item.title}
            </h2>

            {item.creator && (
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '16px', color: 'rgba(84,22,29,0.6)', marginBottom: '12px' }}>
                {item.creator}
              </p>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <RatingBadge rating={item.rating} />
              {item.date && (
                <p style={{ fontFamily: "'Cinzel', serif", fontSize: '9px', letterSpacing: '1.5px', color: 'rgba(84,22,29,0.45)' }}>
                  {new Date(item.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              )}
            </div>

            {item.content?.split('\n\n').map((para, i) => (
              <p key={i} style={{
                fontFamily: "'Inter', sans-serif", fontWeight: '300',
                fontSize: '14px', color: 'rgba(84,22,29,0.8)',
                lineHeight: '1.75', marginBottom: '14px',
              }}>
                {para}
              </p>
            ))}
        </div>
      </div>
    </div>
  );
}

const BASE_CATEGORIES = ['Books', 'Albums', 'Films', 'Places', 'Things', 'Art'];

const SORT_OPTIONS = [
  { value: 'rating-desc', label: 'Highest Rated' },
  { value: 'date-desc', label: 'Newest First' },
  { value: 'date-asc', label: 'Oldest First' },
];

export default function IntakeGrid({ items, initialCategory, initialOpenSlug }) {
  const railRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState(initialCategory || 'All');
  const [sortBy, setSortBy] = useState('rating-desc');
  const [selected, setSelected] = useState(() =>
    initialOpenSlug ? items.find(i => i.slug === initialOpenSlug) || null : null
  );

  useEffect(() => {
    setSelected(initialOpenSlug ? items.find(i => i.slug === initialOpenSlug) || null : null);
  }, [initialOpenSlug, items]);

  const categories = useMemo(() => {
    const fromItems = items.map(i => i.category).filter(Boolean);
    const set = new Set([...BASE_CATEGORIES, ...fromItems]);
    return ['All', ...Array.from(set)];
  }, [items]);

  const filtered = activeCategory === 'All'
    ? items
    : items.filter(i => i.category === activeCategory);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    if (sortBy === 'date-desc') arr.sort((a, b) => new Date(b.date) - new Date(a.date));
    else if (sortBy === 'date-asc') arr.sort((a, b) => new Date(a.date) - new Date(b.date));
    else arr.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return arr;
  }, [filtered, sortBy]);

  function searchByCategory(category) {
    setSelected(null);
    window.dispatchEvent(new CustomEvent('site-search', { detail: { query: category } }));
  }

  return (
    <>
      <style>{`
        .intake-tab {
          font-family: 'Cormorant Garamond', serif;
          font-size: 17px;
          letter-spacing: 0.2px;
          padding: 5px 10px 4px;
          border: 0;
          position: relative;
          background: none;
          cursor: pointer;
          color: rgba(84,22,29,0.56);
          transition: border-color 0.18s ease, color 0.18s ease;
        }
        .intake-tab.active, .intake-tab:hover {
          color: #54161D;
        }
        .intake-tab.active {
          font-weight: 700;
        }
        .intake-tab.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 35%;
          width: 30%;
          border-bottom: 1px solid rgba(84,22,29,0.65);
        }
        .intake-sort {
          font-family: 'Cormorant Garamond', serif;
          font-size: 15px;
          letter-spacing: 0.2px;
          padding: 5px 22px 5px 8px;
          border: 0;
          background-color: transparent;
          color: rgba(84,22,29,0.7);
          cursor: pointer;
          appearance: none;
          -webkit-appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M0 0L5 6L10 0' fill='%2354161D' fill-opacity='0.5'/%3E%3C/svg%3E");
          background-size: 10px 6px;
          background-repeat: no-repeat;
          background-position: right 10px center;
        }
        .intake-sort:hover {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M0 0L5 6L10 0' fill='%2354161D' fill-opacity='0.5'/%3E%3C/svg%3E");
        }
        .intake-heading {
          text-align: center;
          margin: 0 auto 34px;
          max-width: 700px;
        }
        .intake-heading h1 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(42px, 7vw, 76px);
          line-height: 0.94;
          font-weight: 400;
          letter-spacing: -1.5px;
          color: #54161D;
        }
        .intake-filters {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
          align-items: center;
          gap: 16px;
          margin-bottom: 40px;
        }
        .intake-categories {
          grid-column: 2;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
        }
        .intake-filters .intake-sort {
          grid-column: 3;
          justify-self: end;
        }
        .intake-rail-wrap {
          position: relative;
          margin-left: calc(0px - var(--border-width) - 48px);
          margin-right: calc(0px - var(--border-width) - 48px);
          padding: 0 calc(var(--border-width) + 48px);
        }
        .intake-rail {
          display: flex;
          gap: 24px;
          overflow-x: auto;
          overscroll-behavior-x: contain;
          scroll-snap-type: x mandatory;
          scroll-padding-inline: calc(var(--border-width) + 48px);
          padding: 8px 0 22px;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: thin;
          scrollbar-color: rgba(84,22,29,0.35) transparent;
        }
        .intake-rail::-webkit-scrollbar {
          height: 2px;
        }
        .intake-rail::-webkit-scrollbar-track {
          background: transparent;
        }
        .intake-rail::-webkit-scrollbar-thumb {
          background: rgba(84,22,29,0.35);
          border-radius: 2px;
        }
        .intake-card {
          flex: 0 0 clamp(190px, 22vw, 250px);
          scroll-snap-align: start;
          border: 0;
          cursor: pointer;
          text-align: left;
          background: none;
          padding: 0;
          color: #54161D;
        }
        .intake-card-cover {
          height: clamp(250px, 31vw, 340px);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: rgba(84,22,29,0.045);
          border: 0.5px solid rgba(84,22,29,0.12);
          box-shadow: 0 4px 14px rgba(48,24,20,0.08);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .intake-card:hover .intake-card-cover,
        .intake-card:focus-visible .intake-card-cover {
          transform: translateY(-5px);
          box-shadow: 0 12px 24px rgba(48,24,20,0.14);
        }
        .intake-card-cover img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }
        .intake-card-meta {
          padding: 13px 2px 0;
        }
        .intake-rail-controls {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          margin: 8px 0 22px;
        }
        .intake-rail-arrows {
          display: flex;
          gap: 10px;
        }
        .intake-rail-arrows button {
          width: 28px;
          height: 28px;
          padding: 0;
          border: 0;
          background: transparent;
          color: #54161D;
          cursor: pointer;
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px;
          font-weight: 300;
          line-height: 1;
          transition: opacity 0.18s ease, transform 0.18s ease;
        }
        .intake-rail-arrows button:hover {
          opacity: 0.65;
        }
        .intake-rail-arrows button:first-child:hover {
          transform: translateX(-2px);
        }
        .intake-rail-arrows button:last-child:hover {
          transform: translateX(2px);
        }
        .intake-modal-copy { padding: 18px 16px 18px 0; }
        .intake-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 500;
          background: rgba(74,34,41,0.28);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: max(12px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));
        }
        .intake-modal-panel {
          background: #FFF8F5;
          border: 1px solid rgba(173,104,111,0.34);
          border-radius: 16px;
          box-shadow: 0 18px 70px rgba(49,20,25,0.24);
          max-width: 820px;
          width: 100%;
          padding: clamp(18px, 3.5vw, 32px);
          position: relative;
          max-height: 100%;
          overflow-y: auto;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
        }
        .intake-modal-panel {
          scrollbar-width: thin;
          scrollbar-color: rgba(136,35,48,0.65) rgba(136,35,48,0.08);
        }
        .intake-modal-panel::-webkit-scrollbar {
          width: 2px;
        }
        .intake-modal-panel::-webkit-scrollbar-track {
          background: rgba(136,35,48,0.08);
          border-radius: 4px;
        }
        .intake-modal-panel::-webkit-scrollbar-thumb {
          background: rgba(136,35,48,0.65);
          border-radius: 4px;
        }
        .intake-modal-close {
          position: absolute;
          top: 24px;
          right: 32px;
          z-index: 1;
          padding: 4px;
          background: transparent;
          border: 0;
          cursor: pointer;
          font-family: 'Cormorant Garamond', serif;
          font-size: 16px;
          line-height: 1;
          color: rgba(84,22,29,0.6);
        }
        .intake-modal-close:hover {
          color: #54161D;
        }
        .intake-modal-category {
          font-family: 'Cinzel', serif;
          font-size: 9px;
          letter-spacing: 1px;
          color: #54161D;
          background: transparent;
          border: 0.5px solid rgba(84,22,29,0.3);
          padding: 4px 10px;
          display: inline-block;
          margin-bottom: 16px;
          cursor: pointer;
          transition: color 0.18s ease, background 0.18s ease, border-color 0.18s ease;
        }
        .intake-modal-category:hover,
        .intake-modal-category:focus-visible {
          color: #FFF8F5;
          background: #A64A55;
          border-color: #A64A55;
        }
        .intake-modal-copy {
          padding: 0;
        }
        .intake-modal-copy h2 {
          font-size: clamp(25px, 5vw, 32px) !important;
          overflow-wrap: anywhere;
        }
        .intake-modal-copy p {
          overflow-wrap: anywhere;
        }
        @media (max-width: 900px) {
          .intake-filters {
            display: flex;
            flex-direction: column;
            gap: 10px;
          }
          .intake-categories {
            width: 100%;
            justify-content: center;
          }
          .intake-filters .intake-sort { align-self: flex-end; }
          .intake-rail-wrap {
            margin-inline: -24px;
            padding-inline: 24px;
          }
          .intake-rail { scroll-padding-inline: 24px; }
        }
        @media (max-width: 640px) {
          .intake-card { flex-basis: 68vw; }
          .intake-card-cover { height: 76vw; max-height: 340px; }
          .intake-rail { gap: 16px; }
          .intake-rail-arrows { display: none; }
          .intake-modal-panel {
            padding: 18px;
          }
        }
      `}</style>

      <header className="intake-heading" aria-label="My Personal Curation">
        <h1>MY PERSONAL<br />CURATION</h1>
      </header>

      <div className="intake-filters">
        <div className="intake-categories">
          {categories.map(cat => (
            <button
              key={cat}
              className={`intake-tab${activeCategory === cat ? ' active' : ''}`}
              onClick={() => {
                setActiveCategory(cat);
                railRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          className="intake-sort"
          value={sortBy}
          onChange={e => {
            setSortBy(e.target.value);
            railRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
          }}
          aria-label="Sort entries"
        >
          {SORT_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {sorted.length === 0 ? (
        <p style={{ color: 'rgba(84,22,29,0.4)', fontFamily: "'Cormorant Garamond', serif", fontSize: '20px' }}>
          Nothing here yet.
        </p>
      ) : (
        <>
          <div className="intake-rail-wrap">
            <div className="intake-rail" ref={railRef} role="region" aria-label="Intake selections" tabIndex={0}>
              {sorted.map(item => (
                <button key={item.slug} className="intake-card" onClick={() => setSelected(item)}>
                  <div className="intake-card-cover">
                    {item.cover ? (
                      <img src={item.cover} alt={item.title} />
                    ) : (
                      <p style={{
                        fontFamily: "'Cinzel', serif", fontSize: '11px',
                        letterSpacing: '1.5px', color: 'rgba(84,22,29,0.45)',
                        padding: '20px', textAlign: 'center',
                      }}>
                        {item.title?.toUpperCase()}
                      </p>
                    )}
                  </div>
                  <div className="intake-card-meta">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                      <span style={{
                        fontFamily: "'Cinzel', serif", fontSize: '8px',
                        letterSpacing: '1px', color: 'rgba(84,22,29,0.48)',
                      }}>
                        {item.category?.toUpperCase()}
                      </span>
                      <RatingBadge rating={item.rating} />
                    </div>
                    <h2 style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '19px', fontWeight: '500',
                      color: '#54161D', lineHeight: '1.15',
                    }}>
                      {item.title}
                    </h2>
                    {item.creator && (
                      <p style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontStyle: 'italic', fontSize: '13px',
                        color: 'rgba(84,22,29,0.55)', marginTop: '3px',
                      }}>
                        {item.creator}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="intake-rail-controls">
            <div className="intake-rail-arrows">
              <button
                type="button"
                aria-label="Scroll selections left"
                onClick={() => railRef.current?.scrollBy({ left: -500, behavior: 'smooth' })}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Scroll selections right"
                onClick={() => railRef.current?.scrollBy({ left: 500, behavior: 'smooth' })}
              >
                →
              </button>
            </div>
          </div>
        </>
      )}

      <IntakeModal
        item={selected}
        onClose={() => setSelected(null)}
        onCategoryClick={searchByCategory}
      />
    </>
  );
}
