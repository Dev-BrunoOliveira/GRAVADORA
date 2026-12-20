import React, { useEffect, useRef, useState } from 'react';

export const TeamSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoMissing, setVideoMissing] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="equipe"
      style={{
        padding: '110px 0',
        backgroundColor: 'var(--bg-primary)',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        <div className="team-editorial-wrap">
          {/* LEFT: EDITORIAL MANIFESTO */}
          <div className="team-editorial-copy">
            <span
              className="font-display"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--accent-gold)',
                marginBottom: '24px',
              }}
            >
              <span
                className="animate-rec"
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-copper)',
                  display: 'inline-block',
                }}
              />
              EQUIPE GOUDCONTENT
            </span>

            <div className="team-paragraphs font-editorial">
              <p style={editorialParagraphStyle}>
                Por trás de cada grande entrega, existe um time de pessoas que faz tudo acontecer. 💛
                <br />
                Entre câmeras, ideias, correria e muitos takes, também existem risadas, parceria e aquela energia boa de quem gosta do que faz.
                Na Goud, acreditamos que o resultado vai{' '}
                <span style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap' }}>
                  muito além das imagens.
                  <svg
                    viewBox="0 0 210 14"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    style={{
                      position: 'absolute',
                      left: '-2px',
                      bottom: '-6px',
                      width: '102%',
                      height: '12px',
                      pointerEvents: 'none',
                    }}
                  >
                    <path
                      d="M2 5.5C58 2.5 148 2 206 4.5"
                      stroke="var(--accent-gold)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M6 11C64 8.5 152 8 202 10"
                      stroke="var(--accent-copper)"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{' '}
                Está também na forma como construímos cada projeto, na conexão entre as pessoas e na alegria de fazer parte de tudo isso.
              </p>

              <p style={editorialParagraphStyle}>
                Porque trabalhar junto também é sobre aproveitar o caminho.{' '}
                É assim que a gente gosta de{' '}
                <span style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap' }}>
                  contar histórias.
                  <svg
                    viewBox="0 0 260 12"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    style={{
                      position: 'absolute',
                      left: '-2px',
                      bottom: '-4px',
                      width: '102%',
                      height: '10px',
                      pointerEvents: 'none',
                    }}
                  >
                    <path
                      d="M3 7.5C82 3.5 182 3.5 256 6.5"
                      stroke="var(--accent-gold)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{' '}
                Obrigado Time!
              </p>

              <p style={editorialParagraphStyle}>
                Forjados{' '}
                <span style={{ position: 'relative', display: 'inline-block', padding: '0 8px', whiteSpace: 'nowrap' }}>
                  na vida real
                  <svg
                    viewBox="0 0 240 68"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    style={{
                      position: 'absolute',
                      left: '-6px',
                      top: '-8px',
                      width: 'calc(100% + 12px)',
                      height: 'calc(100% + 16px)',
                      pointerEvents: 'none',
                    }}
                  >
                    <ellipse
                      cx="120"
                      cy="34"
                      rx="114"
                      ry="27"
                      transform="rotate(-2 120 34)"
                      stroke="var(--accent-gold)"
                      strokeWidth="1.9"
                    />
                  </svg>
                </span>
                , levando o melhor para o digital.
              </p>
            </div>
          </div>

          {/* RIGHT: LARGE NATIVE HTML5 VIDEO (AUTOPLAY ON SCROLL) */}
          <div className="team-video-stage">
            <video
              ref={videoRef}
              src="/equipe.mp4"
              muted
              loop
              playsInline
              preload="auto"
              onError={() => setVideoMissing(true)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: videoMissing ? 'none' : 'block',
                filter: 'contrast(1.06) saturate(1.05)',
              }}
            />

            {videoMissing && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '32px',
                  textAlign: 'center',
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <span
                  className="font-display"
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    color: 'var(--accent-gold)',
                    textTransform: 'uppercase',
                    marginBottom: '10px',
                  }}
                >
                  Aguardando arquivo do vídeo
                </span>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', maxWidth: '320px', lineHeight: 1.55 }}>
                  Salve o arquivo MP4 do Reel em <code style={{ color: 'var(--text-main)' }}>public/equipe.mp4</code> para reproduzir nativamente no site.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .team-editorial-wrap {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: clamp(32px, 5vw, 64px);
          min-height: 760px;
        }
        .team-editorial-copy {
          position: relative;
          z-index: 2;
          flex: 1;
          min-width: 0;
          padding: 32px 0;
        }
        .team-paragraphs {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }
        .team-video-stage {
          position: relative;
          z-index: 1;
          flex: 0 0 46%;
          height: clamp(640px, 82vh, 860px);
          background-color: var(--bg-surface);
          overflow: hidden;
        }
        @media (max-width: 960px) {
          .team-editorial-wrap {
            flex-direction: column;
            min-height: auto;
            gap: 36px;
          }
          .team-editorial-copy {
            width: 100%;
            max-width: 100%;
            padding: 0;
          }
          .team-paragraphs {
            gap: 24px;
          }
          .team-video-stage {
            width: 100%;
            flex: none;
            height: 520px;
          }
        }
      `}</style>
    </section>
  );
};

const editorialParagraphStyle: React.CSSProperties = {
  fontSize: 'clamp(1.3rem, 2.2vw, 2.1rem)',
  fontWeight: 700,
  lineHeight: 1.2,
  letterSpacing: '-0.02em',
  color: 'var(--text-main)',
};