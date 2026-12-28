import React, { useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import type { VideoProject } from '../types';
import { Play, ChevronDown, ChevronUp, ArrowUpRight } from 'lucide-react';

interface PortfolioShowcaseProps {
  onSelectProject: (project: VideoProject) => void;
}

const INITIAL_HORIZONTAL_COUNT = 4;
const INITIAL_VERTICAL_COUNT = 4;

export const PortfolioShowcase: React.FC<PortfolioShowcaseProps> = ({ onSelectProject }) => {
  const [showAll, setShowAll] = useState<boolean>(false);

  const isVerticalProject = (project: VideoProject) =>
    project.aspectRatio === '9/16' ||
    project.aspectRatio === 'vertical' ||
    project.orientation === 'vertical';

  const horizontalProjects = PORTFOLIO_PROJECTS.filter((p) => !isVerticalProject(p));
  const verticalProjects = PORTFOLIO_PROJECTS.filter((p) => isVerticalProject(p));

  const visibleHorizontal = showAll
    ? horizontalProjects
    : horizontalProjects.slice(0, INITIAL_HORIZONTAL_COUNT);

  const visibleVertical = showAll
    ? verticalProjects
    : verticalProjects.slice(0, INITIAL_VERTICAL_COUNT);

  const hasMoreProjects =
    horizontalProjects.length > INITIAL_HORIZONTAL_COUNT ||
    verticalProjects.length > INITIAL_VERTICAL_COUNT;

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
        {/* HEADER */}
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
              Cases da Produtora GoudContent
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
              Aqui você encontra uma seleção de projetos em formato cinema e conteúdos verticais pensados para mobile.
            </p>
          </div>
        </div>

        {/* 1. GRADE HORIZONTAL (16:9 CINEMA) */}
        {visibleHorizontal.length > 0 && (
          <div style={{ marginBottom: '72px' }}>
            <h3
              className="font-display"
              style={{
                fontSize: '0.75rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '24px',
              }}
            >
              16:9 Cinema
            </h3>

            <div className="portfolio-grid">
              {visibleHorizontal.map((project, index) => (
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
                  <div
                    className="case-media-frame"
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '16 / 9',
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
                        transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.4s ease',
                        filter: 'brightness(0.84) contrast(1.05)',
                      }}
                    />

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
                          {String(index + 1).padStart(2, '0')} · 16:9 CINEMA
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
              ))}
            </div>
          </div>
        )}

        {/* 2. GRADE VERTICAL (9:16 FORMATO CELULAR) */}
        {visibleVertical.length > 0 && (
          <div>
            <h3
              className="font-display"
              style={{
                fontSize: '0.75rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '24px',
              }}
            >
              9:16 Vertical · Mobile / Reels
            </h3>

            <div className="vertical-phones-grid">
              {visibleVertical.map((project, index) => (
                <article
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  className="case-card phone-card"
                  style={{ cursor: 'pointer' }}
                >
                  {/* MOLDURA DE CELULAR */}
                  <div className="phone-frame">
                    <div className="phone-notch" />
                    <div className="phone-screen">
                      <img
                        src={project.thumbnailUrl}
                        alt={project.title}
                        className="case-thumb"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'center 20%',
                          transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.4s ease',
                          filter: 'brightness(0.86) contrast(1.05)',
                        }}
                      />

                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background:
                            'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.08) 45%, rgba(0,0,0,0.4) 100%)',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          padding: '16px 14px',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span
                            className="font-display"
                            style={{
                              fontSize: '0.62rem',
                              fontWeight: 700,
                              letterSpacing: '0.14em',
                              color: 'var(--accent-sand)',
                              backgroundColor: 'rgba(12, 16, 20, 0.84)',
                              padding: '4px 8px',
                              borderRadius: '999px',
                              border: '1px solid rgba(224, 160, 72, 0.35)',
                            }}
                          >
                            {String(index + 1).padStart(2, '0')} · 9:16
                          </span>
                        </div>

                        <div
                          className="case-play-btn"
                          style={{
                            alignSelf: 'center',
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(12, 16, 20, 0.72)',
                            border: '1px solid rgba(239, 239, 239, 0.5)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.25s ease',
                          }}
                        >
                          <Play style={{ width: '16px', height: '16px', fill: '#efefef', color: '#efefef', marginLeft: '2px' }} />
                        </div>

                        <div>
                          <h4
                            className="font-display"
                            style={{
                              fontSize: '0.95rem',
                              fontWeight: 700,
                              color: '#fff',
                              textTransform: 'uppercase',
                              marginBottom: '2px',
                            }}
                          >
                            {project.title}
                          </h4>
                          <span
                            className="font-display"
                            style={{
                              fontSize: '0.65rem',
                              letterSpacing: '0.12em',
                              textTransform: 'uppercase',
                              color: 'var(--accent-sand)',
                            }}
                          >
                            {project.client}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* BOTÃO VER MAIS */}
        {hasMoreProjects && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '56px' }}>
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-secondary font-display"
              style={{
                width: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
              }}
            >
              <span>{showAll ? 'Ver menos projetos' : 'Ver mais projetos'}</span>
              {showAll ? (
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
        .vertical-phones-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 28px;
        }
        .phone-frame {
          position: relative;
          background: #09090b;
          border: 2px solid var(--border-subtle);
          border-radius: 34px;
          padding: 10px;
          transition: border-color 0.25s ease, transform 0.35s ease;
        }
        .phone-notch {
          position: absolute;
          top: 16px;
          left: 50%;
          transform: translateX(-50%);
          width: 68px;
          height: 16px;
          background: #09090b;
          border-radius: 999px;
          z-index: 3;
        }
        .phone-screen {
          position: relative;
          width: 100%;
          aspect-ratio: 9 / 16;
          border-radius: 24px;
          overflow: hidden;
          background: #000;
        }
        .case-card:hover .phone-frame {
          border-color: var(--accent-sand);
          transform: translateY(-4px);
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
        @media (max-width: 1024px) {
          .vertical-phones-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px;
          }
        }
        @media (max-width: 480px) {
          .vertical-phones-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
          }
          .phone-frame {
            border-radius: 24px;
            padding: 6px;
          }
          .phone-screen {
            border-radius: 18px;
          }
          .phone-notch {
            top: 10px;
            width: 46px;
            height: 10px;
          }
        }
      `}</style>
    </section>
  );
};