'use client';
import { Fragment, useEffect, useState } from 'react';
import { MinimalFooter } from '@/components/Footer';
import { projects } from '@/lib/projects';

const patternImages = [
  '/patterns/patt1.png',
  '/patterns/patt2.png',
  '/patterns/patt3.png',
  '/patterns/patt4.png',
  '/patterns/patt5.png',
  '/patterns/patt6.png',
  '/patterns/patt7.png',
];

function PatternTile({ index }) {
  return (
    <div style={{ width: '100%', height: '100%', background: '#FFFBF0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12%' }}>
      <img src={patternImages[index % patternImages.length]} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}/>
    </div>
  );
}

function ProjectModal({ project, onClose, onTagClick }) {
  if (!project) return null;
  return (
    <div className="project-modal-overlay" onClick={onClose}>
      <div className="project-modal-panel" onClick={e => e.stopPropagation()}>
        <button className="project-modal-close" onClick={onClose} aria-label="Close project">
          ×
        </button>

        <p style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', letterSpacing: '2px', color: 'rgba(84,22,29,0.45)', marginBottom: '12px' }}>
          {project.year}
        </p>

        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '28px', fontWeight: '500', color: '#54161D', lineHeight: '1.2', marginBottom: '20px' }}>
          {project.title}
        </h2>

        {project.tags?.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
            {project.tags.map(tag => (
              <button key={tag} type="button" className="project-modal-tag" onClick={() => onTagClick(tag)} style={{
                fontFamily: "'Cinzel', serif", fontSize: '9px',
                letterSpacing: '1px', color: '#54161D',
                border: '0.5px solid rgba(84,22,29,0.3)',
                padding: '4px 10px',
                background: 'transparent',
                cursor: 'pointer',
              }}>
                {tag.toUpperCase()}
              </button>
            ))}
          </div>
        )}

        <div style={{ marginBottom: '24px' }}>
          {project.description.split('\n\n').map((para, i) => (
            <p key={i} style={{
              fontFamily: "'Inter', sans-serif", fontWeight: '300',
              fontSize: '14px', color: 'rgba(84,22,29,0.8)',
              lineHeight: '1.75', marginBottom: '14px',
            }}>
              {para}
            </p>
          ))}
        </div>

        {project.collaborators && (
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'rgba(84,22,29,0.55)', marginBottom: '28px' }}>
            {project.collaborators}
          </p>
        )}

        {/* Photo gallery */}
        {project.images?.length > 0 && (
          <div style={{ borderTop: '0.5px solid rgba(84,22,29,0.15)', paddingTop: '24px', marginBottom: '24px' }}>
            <p style={{ fontFamily: "'Cinzel', serif", fontSize: '9px', letterSpacing: '2px', color: 'rgba(84,22,29,0.4)', marginBottom: '16px' }}>
              PHOTOS
            </p>
            {project.images.map((img, i) => (
              <div key={i} style={{ marginBottom: '20px' }}>
                <img src={img.src} alt={img.caption} style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '8px' }}/>
                {img.caption && (
                  <p style={{ fontFamily: "'Cinzel', serif", fontSize: '9px', letterSpacing: '1.5px', color: 'rgba(84,22,29,0.4)', textAlign: 'center' }}>
                    {img.caption}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Link button */}
        {project.link && (
          <a href={project.link} target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            fontFamily: "'Cinzel', serif", fontSize: '10px',
            letterSpacing: '1.5px', color: '#FFFBF0',
            background: '#54161D',
            padding: '12px 24px', textDecoration: 'none', marginTop: '8px',
          }}>
            {project.linkLabel || 'VIEW PROJECT'} ↗
          </a>
        )}
      </div>
    </div>
  );
}

export default function ProjectsClient({ openId }) {
  const [selected, setSelected] = useState(() =>
    openId ? projects.find(p => String(p.id) === String(openId)) || null : null
  );

  useEffect(() => {
    setSelected(openId ? projects.find(p => String(p.id) === String(openId)) || null : null);
  }, [openId]);

  function searchByTag(tag) {
    setSelected(null);
    window.dispatchEvent(new CustomEvent('site-search', { detail: { query: tag } }));
  }

  return (
    <>
      <style>{`
        .projects-heading {
          text-align: center;
          margin: 0 auto 56px;
          max-width: 700px;
        }
        .projects-heading h1 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(42px, 7vw, 76px);
          line-height: 0.94;
          font-weight: 400;
          letter-spacing: -1.5px;
          color: #54161D;
        }
        .project-modal-tag {
          transition: color 0.18s ease, background 0.18s ease, border-color 0.18s ease;
        }
        .project-modal-tag:hover,
        .project-modal-tag:focus-visible {
          color: #FFF8F5 !important;
          background: #A64A55 !important;
          border-color: #A64A55 !important;
        }
        .project-tile {
          aspect-ratio: 1/1;
          position: relative;
          border: 0.5px solid rgba(84,22,29,0.1);
          overflow: hidden;
          cursor: pointer;
          background: rgba(84,22,29,0.04);
        }
        .project-overlay {
          position: absolute;
          inset: 0;
          background: rgba(84,22,29,0.9);
          backdrop-filter: blur(3px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: clamp(12px, 3vw, 28px);
          opacity: 0;
          transform: scale(0.97);
          transition: opacity 0.24s ease, transform 0.24s ease;
        }
        .project-tile:hover .project-overlay,
        .project-tile:focus-visible .project-overlay {
          opacity: 1;
          transform: scale(1);
        }
        .project-overlay-title {
          margin: 0;
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(18px, 3vw, 30px);
          font-weight: 500;
          color: #FFFBF0;
          text-align: center;
          line-height: 1.05;
          text-wrap: balance;
        }
        .project-overlay-link {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(12px, 1.8vw, 15px);
          font-style: italic;
          color: rgba(255,251,240,0.78);
          transition: color 0.2s ease;
        }
        .pattern-tile {
          aspect-ratio: 1/1;
          position: relative;
          border: 0.5px solid rgba(84,22,29,0.1);
          overflow: hidden;
        }
        .project-modal-overlay {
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
        .project-modal-panel {
          position: relative;
          width: 100%;
          max-width: 820px;
          max-height: 100%;
          overflow-y: auto;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
          padding: clamp(18px, 3.5vw, 32px);
          background: #FFF8F5;
          border: 1px solid rgba(173,104,111,0.34);
          border-radius: 16px;
          box-shadow: 0 18px 70px rgba(49,20,25,0.24);
          scrollbar-width: thin;
          scrollbar-color: rgba(136,35,48,0.65) rgba(136,35,48,0.08);
        }
        .project-modal-panel::-webkit-scrollbar { width: 2px; }
        .project-modal-panel::-webkit-scrollbar-track {
          background: rgba(136,35,48,0.08);
          border-radius: 4px;
        }
        .project-modal-panel::-webkit-scrollbar-thumb {
          background: rgba(136,35,48,0.65);
          border-radius: 4px;
        }
        .project-modal-close {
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
        .project-modal-close:hover {
          color: #54161D;
        }
        .project-modal-panel h2,
        .project-modal-panel p {
          overflow-wrap: anywhere;
        }
        @media (max-width: 640px) {
          .projects-heading { margin-bottom: 40px; }
          .project-modal-panel { padding: 18px; }
        }
      `}</style>

      <div style={{ padding: 'clamp(60px, 8vw, 100px) calc(var(--border-width) + 48px)' }}>
        <header className="projects-heading" aria-label="My Projects">
          <h1>MY PROJECTS</h1>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px' }}>
          {projects.map((project, i) => (
            i % 2 === 0 ? (
              <Fragment key={project.id}>
                <div key={`pat-${i}`} className="pattern-tile">
                  <PatternTile index={i} />
                </div>
                <div key={`proj-${i}`} className="project-tile" onClick={() => setSelected(project)}>
                  {project.cover && <img src={project.cover} alt={project.title} style={{ width:'100%', height:'100%', objectFit:'cover' }}/>}
                  <div className="project-overlay">
                    <p className="project-overlay-title">{project.title}</p>
                    <span className="project-overlay-link">take a peek</span>
                  </div>
                </div>
              </Fragment>
            ) : (
              <Fragment key={project.id}>
                <div key={`proj-${i}`} className="project-tile" onClick={() => setSelected(project)}>
                  {project.cover && <img src={project.cover} alt={project.title} style={{ width:'100%', height:'100%', objectFit:'cover' }}/>}
                  <div className="project-overlay">
                    <p className="project-overlay-title">{project.title}</p>
                    <span className="project-overlay-link">take a peek</span>
                  </div>
                </div>
                <div key={`pat-${i}`} className="pattern-tile">
                  <PatternTile index={i} />
                </div>
              </Fragment>
            )
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} onTagClick={searchByTag} />
      <MinimalFooter />
    </>
  );
}
