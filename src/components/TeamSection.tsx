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
          {/* LEFT: HARMONIOUS EDITORIAL COPY (NO OVERLAP WITH VIDEO) */}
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
                marginBottom: '20px',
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

            <h2
              className="font-editorial"
              style={{
                fontSize: 'clamp(1.9rem, 3.2vw, 2.95rem)',
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: '-0.025em',
                color: 'var(--text-main)',
                marginBottom: '28px',
              }}
            >
              Por trás de cada grande entrega, existe um time que{' '}
              <span style={{ color: 'var(--accent-gold)' }}>faz tudo acontecer.</span>
            </h2>

            <div className="team-story-body">
              <p style={bodyParagraphStyle}>
                Entre câmeras, ideias, correria e muitos takes, também existem risadas, parceria e aquela energia boa de quem gosta do que faz.
              </p>

              <p style={bodyParagraphStyle}>
                Na Goud, acreditamos que o resultado vai{' '}
                <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>
                  muito além das imagens
                </strong>
                . Está também na forma como construímos cada projeto, na conexão entre as pessoas e na alegria de fazer parte de tudo isso.
              </p>

              <p style={bodyParagraphStyle}>
                Porque trabalhar junto também é sobre aproveitar o caminho. É assim que a gente gosta de{' '}
                <span style={{ position: 'relative', display: 'inline-block', color: 'var(--text-main)', fontWeight: 600 }}>
                  contar histórias.
                  <svg
                    viewBox="0 0 210 10"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    style={{
                      position: 'absolute',
                      left: 0,
                      bottom: '-4px',
                      width: '100%',
                      height: '8px',
                      pointerEvents: 'none',
                    }}
                  >
                    <path
                      d="M2 6C65 2.5 148 2.5 208 5.5"
                      stroke="var(--accent-gold)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </p>
            </div>

            {/* CLOSING SIGNATURE BLOCK */}
            <div
              style={{
                marginTop: '34px',
                paddingTop: '26px',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <p
                className="font-editorial"
                style={{
                  fontSize: 'clamp(1.15rem, 1.8vw, 1.5rem)',
                  fontWeight: 700,
                  lineHeight: 1.3,
                  letterSpacing: '-0.02em',
                  color: 'var(--text-main)',
                }}
              >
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
                      left: '-4px',
                      top: '-6px',
                      width: 'calc(100% + 8px)',
                      height: 'calc(100% + 12px)',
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

              <span
                className="font-script"
                style={{
                  fontSize: '1.85rem',
                  color: 'var(--accent-copper)',
                  lineHeight: 1.1,
                }}
              >
                Obrigado, Time! 💛
              </span>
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
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: clamp(40px, 5vw, 72px);
        }
        .team-editorial-copy {
          flex: 1;
          min-width: 0;
          max-width: 600px;
        }
        .team-story-body {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .team-video-stage {
          position: relative;
          flex: 0 0 46%;
          height: clamp(580px, 78vh, 760px);
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          overflow: hidden;
        }
        @media (max-width: 960px) {
          .team-editorial-wrap {
            flex-direction: column;
            align-items: stretch;
            gap: 36px;
          }
          .team-editorial-copy {
            width: 100%;
            max-width: 100%;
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

const bodyParagraphStyle: React.CSSProperties = {
  fontFamily: 'var(--font-main)',
  fontSize: 'clamp(0.98rem, 1.2vw, 1.1rem)',
  fontWeight: 400,
  lineHeight: 1.7,
  color: 'var(--text-secondary)',
};
