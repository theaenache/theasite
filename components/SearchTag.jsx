'use client';

export default function SearchTag({ children }) {
  function searchForTag() {
    window.dispatchEvent(new CustomEvent('site-search', { detail: { query: children } }));
  }

  return (
    <button
      type="button"
      onClick={searchForTag}
      onMouseEnter={event => {
        event.currentTarget.style.color = '#FFF8F5';
        event.currentTarget.style.background = '#A64A55';
        event.currentTarget.style.borderColor = '#A64A55';
      }}
      onMouseLeave={event => {
        event.currentTarget.style.color = '#54161D';
        event.currentTarget.style.background = 'transparent';
        event.currentTarget.style.borderColor = 'rgba(84,22,29,0.3)';
      }}
      onFocus={event => {
        event.currentTarget.style.color = '#FFF8F5';
        event.currentTarget.style.background = '#A64A55';
        event.currentTarget.style.borderColor = '#A64A55';
      }}
      onBlur={event => {
        event.currentTarget.style.color = '#54161D';
        event.currentTarget.style.background = 'transparent';
        event.currentTarget.style.borderColor = 'rgba(84,22,29,0.3)';
      }}
      aria-label={`Search for ${children}`}
      style={{
        padding: '4px 10px',
        border: '0.5px solid rgba(84,22,29,0.3)',
        background: 'transparent',
        color: '#54161D',
        fontFamily: "'Cinzel', serif",
        fontSize: '9px',
        letterSpacing: '1px',
        cursor: 'pointer',
        transition: 'color 0.18s ease, background 0.18s ease, border-color 0.18s ease',
      }}
    >
      {children.toUpperCase()}
    </button>
  );
}
