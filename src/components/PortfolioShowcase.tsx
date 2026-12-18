import React, { useState, useEffect } from 'react';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import type { VideoProject } from '../types';
import { Play, ChevronDown, ChevronUp, ArrowUpRight } from 'lucide-react';

interface PortfolioShowcaseProps {
  onSelectProject: (project: VideoProject) => void;
}

export const PortfolioShowcase: React.FC<PortfolioShowcaseProps> = ({ onSelectProject }) => {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );
  const [showAllMobile, setShowAllMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const visibleProjects = isMobile && !showAllMobile
    ? PORTFOLIO_PROJECTS.slice(0, 4)
    : PORTFOLIO_PROJECTS;

  return (
    <section
      id="cases"
      style={{
        padding: '110px 0',
        backgroundColor: 'var(--bg-primary)',
        position: 'relative',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        {/* EDITORIAL SECTION HEADER (sand.black sesh-07 style) */}
        <div className="cases-header-row">
          <div>
            <span
              className="font-display"
              style={{
                display: 'block',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--accent-sand)',
                marginBottom: '12px',
              }}
            >
              Cases Gravadora GoudContent
            </span>
            <h2
              className="font-editorial"
              style={{
                fontSize: 'clamp(2.8rem, 6.5vw, 5rem)',
                fontWeight: 700,
                lineHeight: 0.92,
                letterSpacing: '-0.03em',
                textTransform: 'uppercase',
                color: 'var(--text-main)',
              }}
            >
              CASES<span style={{ color: 'var(--accent-sand)' }}>.</span>
            </h2>
          </div>

          <div style={{ maxWidth: '460px' }}>
            <p
              className="font-display"
              style={{
                fontSize: '1.05rem',
                fontWeight: 600,
                color: 'var(--text-main)',
                marginBottom: '8px',
                lineHeight: 1.4,
              }}
            >
              Um pouco da nossa trajetória em tela.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
              Aqui você encontra uma seleção de projetos que refletem nossa paixão pelo audiovisual e nosso compromisso com a excelência em cada produção.
            </p>
          </div>
        </div>

        {/* TWO-COLUMN EDITORIAL GALLERY */}
        <div className="portfolio-grid">
          {visibleProjects.map((project, index) => {
            const isVertical =
              project.aspectRatio === '9/16' ||
              project.aspectRatio === 'vertical' ||
              project.orientation === 'vertical';

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="case-card"
                style={{
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  border: '1px solid var(--border-subtle)',
                  backgroundColor: 'var(--bg-surface)',
                  transition: 'border-color 0.25s ease',
                }}
              >
                {/* MEDIA FRAME */}
                <div
                  className="case-media-frame"
                  style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16 / 10',
                    overflow: 'hidden',
                    backgroundColor: 'var(--bg-primary)',
                    borderBottom: '1px solid var(--border-subtle)',
                  }}
                >
                  <img
                    src={project.thumbnailUrl}
                    alt={project.title}
                    className="case-thumb"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: isVertical ? 'center 22%' : 'center',
                      transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.4s ease',
                      filter: 'brightness(0.84) contrast(1.05)',
                    }}
                  />

                  {/* GRADIENT OVERLAY */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.12) 50%, rgba(0,0,0,0.45) 100%)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      padding: '16px',
                    }}
                  >
                    {/* TOP META */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span
                        className="font-display"
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          letterSpacing: '0.16em',
                          color: 'var(--accent-sand)',
                          backgroundColor: 'rgba(12, 16, 20, 0.84)',
                          padding: '5px 10px',
                          border: '1px solid rgba(224, 160, 72, 0.35)',
                        }}
                      >
                        {String(index + 1).padStart(2, '0')} · {isVertical ? '9:16 VERTICAL' : '16:9 CINEMA'}
                      </span>

                      <span
                        className="case-arrow font-display"
                        style={{
                          width: '32px',
                          height: '32px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: 'rgba(12, 16, 20, 0.84)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--text-main)',
                          transition: 'all 0.25s ease',
                        }}
                      >
                        <ArrowUpRight style={{ width: '15px', height: '15px' }} />
                      </span>
                    </div>

                    {/* CENTER PLAY TRIGGER */}
                    <div
                      className="case-play-btn"
                      style={{
                        alignSelf: 'center',
                        width: '54px',
                        height: '54px',
                        backgroundColor: 'rgba(12, 16, 20, 0.75)',
                        border: '1px solid rgba(239, 239, 239, 0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.25s ease',
                      }}
                    >
                      <Play style={{ width: '18px', height: '18px', fill: '#efefef', color: '#efefef', marginLeft: '2px' }} />
                    </div>

                    <div />
                  </div>
                </div>

                {/* CAPTION ROW (sand.black clean metadata footer) */}
                <div
                  style={{
                    padding: '18px 20px',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: '16px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <h3
                      className="font-display"
                      style={{
                        fontSize: '1.15rem',
                        fontWeight: 700,
                        color: 'var(--text-main)',
                        letterSpacing: '-0.01em',
                        textTransform: 'uppercase',
                        marginBottom: '4px',
                      }}
                    >
                      {project.title}
                    </h3>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                      {project.description}
                    </p>
                  </div>

                  <span
                    className="font-display"
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-sand)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {project.client}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* MOBILE SHOW MORE / SHOW LESS BUTTON */}
        {isMobile && PORTFOLIO_PROJECTS.length > 4 && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '32px' }}>
            <button
              onClick={() => setShowAllMobile((prev) => !prev)}
              className="btn-secondary"
              style={{ width: 'auto' }}
            >
              <span>{showAllMobile ? 'Ver menos cases' : 'Ver mais cases'}</span>
              {showAllMobile ? (
                <ChevronUp style={{ width: '16px', height: '16px' }} />
              ) : (
                <ChevronDown style={{ width: '16px', height: '16px' }} />
              )}
            </button>
          </div>
        )}
      </div>

      <style>{`
        .cases-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 32px;
          margin-bottom: 52px;
          padding-bottom: 32px;
          border-bottom: 1px solid var(--border-subtle);
          flex-wrap: wrap;
        }
        .case-card:hover {
          border-color: var(--border-active);
        }
        .case-card:hover .case-thumb {
          transform: scale(1.04);
          filter: brightness(0.95) contrast(1.08);
        }
        .case-card:hover .case-play-btn {
          background-color: var(--accent-sand);
          border-color: var(--accent-sand);
        }
        .case-card:hover .case-play-btn svg {
          fill: #0c1014 !important;
          color: #0c1014 !important;
        }
        .case-card:hover .case-arrow {
          border-color: var(--accent-sand);
          color: var(--accent-sand);
        }
      `}</style>
    </section>
  );
};
