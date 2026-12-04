'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SearchBar({ index }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [scrollThumb, setScrollThumb] = useState({ height: 0, top: 0, visible: false });
  const searchRef = useRef(null);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    function handleSiteSearch(event) {
      const searchQuery = event.detail?.query;
      if (typeof searchQuery !== 'string') return;
      setQuery(searchQuery);
      setOpen(true);
    }

    window.addEventListener('site-search', handleSiteSearch);
    return () => window.removeEventListener('site-search', handleSiteSearch);
  }, []);

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(event) {
      if (!searchRef.current?.contains(event.target)) setOpen(false);
    }

    document.addEventListener('pointerdown', handleOutsideClick);
    return () => document.removeEventListener('pointerdown', handleOutsideClick);
  }, [open]);

  const q = query.trim().toLowerCase();
  const matches = q
    ? index.filter(item =>
        item.keyword.toLowerCase().includes(q) ||
        item.label?.toLowerCase().includes(q)
      )
    : [];

  useEffect(() => {
    const results = resultsRef.current;
    if (!open || !results) return;

    function updateThumb() {
      const { scrollHeight, clientHeight, scrollTop } = results;
      if (scrollHeight <= clientHeight) {
        setScrollThumb({ height: 0, top: 0, visible: false });
        return;
      }

      const height = Math.max(12, clientHeight * clientHeight / scrollHeight);
      const top = scrollTop / (scrollHeight - clientHeight) * (clientHeight - height);
      setScrollThumb({ height, top, visible: true });
    }

    updateThumb();
    results.addEventListener('scroll', updateThumb);
    window.addEventListener('resize', updateThumb);
    return () => {
      results.removeEventListener('scroll', updateThumb);
      window.removeEventListener('resize', updateThumb);
    };
  }, [open, q, matches.length]);

  function go(href) {
    setOpen(false);
    setQuery('');
    router.push(href);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (matches.length > 0) go(matches[0].href);
  }

  return (
    <div ref={searchRef} className={`search-bar${open ? ' open' : ''}`}>
      <style>{`
        .search-bar {
          position: relative;
          display: flex;
          align-items: center;
          min-width: 34px;
          gap: 5px;
        }
        .search-bar.open {
          max-width: min(440px, calc(100vw - 190px));
        }
        .search-form {
          display: flex;
          flex: 0 1 auto;
          align-items: center;
          gap: 5px;
        }
        .search-input {
          width: clamp(105px, 13vw, 165px);
          min-width: 0;
          border: 0;
          border-bottom: 1px solid rgba(84,22,29,0.1);
          outline: none;
          background: transparent;
          font-family: 'Cormorant Garamond', serif;
          font-size: 15px;
          font-weight: 400;
          color: #111111;
          padding: 5px 2px;
        }
        .search-input::placeholder { color: rgba(17,17,17,0.42); }
        .search-results-popup {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          width: min(314px, calc(100vw - 38px));
          max-height: min(240px, calc(100vh - 100px));
          overflow: hidden;
          padding: 8px;
          border: 1px solid rgba(84,22,29,0.05);
          border-radius: 12px;
          background: #FFF9F5;
          box-shadow: 0 12px 32px rgba(58,26,28,0.14);
          z-index: 60;
        }
        .search-results {
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 2px;
          max-height: min(220px, calc(100vh - 120px));
          overflow-y: auto;
          padding-right: 12px;
          scrollbar-width: none;
        }
        .search-results::-webkit-scrollbar { display: none; }
        .search-scroll-indicator {
          position: absolute;
          top: 8px;
          right: 10px;
          bottom: 8px;
          width: 4px;
          pointer-events: none;
        }
        .search-scroll-indicator-thumb {
          position: absolute;
          top: 0;
          right: 0;
          width: 4px;
          border-radius: 4px;
          background: rgba(84,22,29,0.7);
        }
        .search-result {
          text-align: left;
          background: none;
          border: 0;
          border-radius: 7px;
          cursor: pointer;
          padding: 8px 10px;
          font-family: 'Cormorant Garamond', serif;
          font-size: 15px;
          font-weight: 400;
          color: rgba(84,22,29,0.72);
          white-space: normal;
          transition: background 0.18s ease, color 0.18s ease;
        }
        .search-result:hover {
          background: rgba(173,104,111,0.11);
          color: #7A3540;
        }
        @media (max-width: 600px) {
          .search-input { width: clamp(90px, 27vw, 130px); }
          .search-bar.open { max-width: calc(100vw - 150px); }
        }
      `}</style>

      {open && (
        <form className="search-form" onSubmit={handleSubmit}>
          <input
            className="search-input"
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search..."
            aria-label="Search site"
            onKeyDown={e => {
              if (e.key === 'Escape') setOpen(false);
            }}
          />
        </form>
      )}
      <button
        onClick={() => setOpen(o => !o)}
        aria-label={open ? 'Close search' : 'Open search'}
        aria-expanded={open}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          padding: '8px', display: 'flex', alignItems: 'center',
          flexShrink: 0,
        }}
      >
        <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
          <circle cx="7" cy="7" r="5.5" stroke="#54161D" strokeWidth="1.3"/>
          <line x1="11" y1="11" x2="16" y2="16" stroke="#54161D" strokeWidth="1.3" strokeLinecap="round"/>
        </svg>
      </button>

      {open && q.length > 0 && (
        <div className="search-results-popup">
          <div
            ref={resultsRef}
            className="search-results"
            aria-label="Search results"
          >
            {matches.map((item, i) => (
              <button
                key={`${item.keyword}-${item.href}-${i}`}
                type="button"
                onClick={() => go(item.href)}
                className="search-result"
              >
                {item.keyword}{item.label ? `: ${item.label}` : ''}
              </button>
            ))}
            {matches.length === 0 && (
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '12px', color: 'rgba(17,17,17,0.58)', whiteSpace: 'nowrap' }}>
                No matches
              </span>
            )}
          </div>
          {scrollThumb.visible && (
            <div className="search-scroll-indicator" aria-hidden="true">
              <div
                className="search-scroll-indicator-thumb"
                style={{ height: `${scrollThumb.height}px`, transform: `translateY(${scrollThumb.top}px)` }}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
