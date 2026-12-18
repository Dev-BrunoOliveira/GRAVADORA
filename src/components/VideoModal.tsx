import React from 'react';
import type { VideoProject } from '../types';
import { X, Camera, ArrowRight, CheckCircle2 } from 'lucide-react';

interface VideoModalProps {
  project: VideoProject | null;
  onClose: () => void;
  onOpenContact: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ project, onClose, onOpenContact }) => {
  if (!project) return null;

  const isVertical =
    project.aspectRatio === '9/16' ||
    project.aspectRatio === 'vertical' ||
    project.orientation === 'vertical';

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        backgroundColor: 'rgba(12, 16, 20, 0.94)',
        backdropFilter: 'blur(14px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={onClose}
    >
      <div
        className={`modal-container ${isVertical ? 'modal-vertical' : 'modal-horizontal'}`}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: isVertical ? '400px' : '940px',
          maxHeight: '88vh',
          backgroundColor: 'var(--bg-surface)',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border-active)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9)',
          overflow: 'hidden',
          display: isVertical ? 'flex' : 'grid',
          flexDirection: isVertical ? 'column' : undefined,
          gridTemplateColumns: isVertical ? undefined : 'minmax(0, 1.45fr) minmax(280px, 1fr)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            zIndex: 30,
            width: '36px',
            height: '36px',
            backgroundColor: 'var(--bg-primary)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-main)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'border-color 0.2s ease',
          }}
          title="Fechar Visualização"
        >
          <X style={{ width: '16px', height: '16px' }} />
        </button>

        {/* REAL VIDEO PLAYER */}
        <div
          className="modal-video-wrapper"
          style={{
            backgroundColor: 'var(--bg-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            padding: isVertical ? '14px 14px 0 14px' : '0',
            width: '100%',
            flexShrink: 0,
          }}
        >
          <video
            src={project.videoUrl}
            controls
            autoPlay
            playsInline
            style={{
              width: isVertical ? 'auto' : '100%',
              maxWidth: '100%',
              height: 'auto',
              maxHeight: isVertical ? '40vh' : '54vh',
              aspectRatio: isVertical ? '9 / 16' : '16 / 9',
              objectFit: 'contain',
            }}
          />
        </div>

        {/* FICHA TÉCNICA */}
        <div
          className="modal-details-body"
          style={{
            padding: isVertical ? '18px 20px 20px' : '28px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderLeft: isVertical ? 'none' : '1px solid var(--border-subtle)',
            borderTop: isVertical ? '1px solid var(--border-subtle)' : 'none',
            flex: 1,
          }}
        >
          <div>
            {(project.categoryLabel || project.fps) && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                {project.categoryLabel && (
                  <span className="badge-tag">{project.categoryLabel}</span>
                )}
                {project.fps && (
                  <span className="badge-tag badge-orange">{project.fps}</span>
                )}
              </div>
            )}

            <span
              className="font-display"
              style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.16em',
                color: 'var(--accent-sand)',
                display: 'block',
              }}
            >
              {project.client}
            </span>

            <h3
              className="font-editorial"
              style={{
                fontSize: '1.25rem',
                fontWeight: 700,
                color: 'var(--text-main)',
                lineHeight: 1.15,
                textTransform: 'uppercase',
                marginTop: '6px',
                marginBottom: '10px',
              }}
            >
              {project.title}
            </h3>

            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.55, marginBottom: '16px' }}>
              {project.description}
            </p>

            {/* GEAR LIST */}
            {project.gearUsed && project.gearUsed.length > 0 && (
              <div style={{ marginBottom: '16px' }}>
                <h4
                  className="font-display"
                  style={{
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.14em',
                    color: 'var(--accent-sand)',
                    marginBottom: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Camera style={{ width: '13px', height: '13px' }} />
                  Equipamentos
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {project.gearUsed.map((gear, idx) => (
                    <li
                      key={idx}
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--text-main)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <CheckCircle2 style={{ width: '13px', height: '13px', color: 'var(--accent-sand)' }} />
                      {gear}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* CTA */}
          <button
            onClick={() => {
              onClose();
              onOpenContact();
            }}
            className="btn-primary"
            style={{ width: '100%', marginTop: '12px' }}
          >
            Quero um Vídeo Deste Nível
            <ArrowRight style={{ width: '15px', height: '15px' }} />
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .modal-container {
            max-height: 85vh !important;
          }
          .modal-horizontal {
            grid-template-columns: 1fr !important;
          }
          .modal-horizontal video {
            max-height: 28vh !important;
          }
          .modal-vertical video {
            max-height: 32vh !important;
          }
          .modal-details-body {
            padding: 16px !important;
          }
        }
      `}</style>
    </div>
  );
};
