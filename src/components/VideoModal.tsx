import React from 'react';
import type { VideoProject } from '../types';
import { X, Camera, ArrowRight, CheckCircle2 } from 'lucide-react';

interface VideoModalProps {
  project: VideoProject | null;
  onClose: () => void;
  onOpenContact: () => void;
}

const getVimeoEmbedUrl = (url: string): string | null => {
  if (!url) return null;

  if (url.includes('player.vimeo.com/video/')) {
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}autoplay=1&title=0&byline=0&portrait=0`;
  }

  const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([a-zA-Z0-9]+))?/);
  if (match) {
    const videoId = match[1];
    const hash = match[2] ? `&h=${match[2]}` : '';
    return `https://player.vimeo.com/video/${videoId}?autoplay=1&title=0&byline=0&portrait=0${hash}`;
  }

  return null;
};

export const VideoModal: React.FC<VideoModalProps> = ({ project, onClose, onOpenContact }) => {
  if (!project) return null;

  const vimeoEmbedUrl = getVimeoEmbedUrl(project.videoUrl);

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
        className="modal-container modal-vertical"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '780px',
          maxHeight: '92vh',
          backgroundColor: 'var(--bg-surface)',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border-active)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9)',
          overflow: 'hidden',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 380px) minmax(260px, 1fr)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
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

        <div
          className="modal-video-wrapper"
          style={{
            backgroundColor: '#000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            width: '100%',
            aspectRatio: '9 / 16',
            maxHeight: '92vh',
            margin: '0 auto',
          }}
        >
          {vimeoEmbedUrl ? (
            <iframe
              src={vimeoEmbedUrl}
              title={project.title}
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
              allowFullScreen
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                display: 'block',
              }}
            />
          ) : (
            <video
              src={project.videoUrl}
              controls
              autoPlay
              playsInline
              style={{
                width: '100%',
                height: '100%',
                aspectRatio: '9 / 16',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          )}
        </div>

        <div
          className="modal-details-body"
          style={{
            padding: '28px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderLeft: '1px solid var(--border-subtle)',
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
          .modal-container.modal-vertical {
            display: flex !important;
            flex-direction: column !important;
            max-width: 420px !important;
            max-height: 92vh !important;
          }
          .modal-video-wrapper {
            max-height: 55vh !important;
            width: auto !important;
            max-width: 100% !important;
          }
          .modal-details-body {
            border-left: none !important;
            border-top: 1px solid var(--border-subtle) !important;
            padding: 16px !important;
          }
        }
      `}</style>
    </div>
  );
};