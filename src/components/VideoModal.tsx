import React, { useEffect } from 'react';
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
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const isVertical =
    project.aspectRatio === '9/16' ||
    project.aspectRatio === 'vertical' ||
    project.orientation === 'vertical';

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
        padding: isVertical ? '12px' : '16px',
      }}
      onClick={onClose}
    >
      <div
        className={`modal-container ${isVertical ? 'modal-vertical-only' : 'modal-horizontal'}`}
        style={
          isVertical
            ? {
                position: 'relative',
                width: 'min(92vw, 440px, calc(88dvh * 9 / 16))',
                aspectRatio: '9 / 16',
                backgroundColor: '#000',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-active)',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9)',
                overflow: 'hidden',
              }
            : {
                position: 'relative',
                width: '100%',
                maxWidth: '960px',
                maxHeight: '92dvh',
                backgroundColor: 'var(--bg-surface)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-active)',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }
        }
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Fechar vídeo"
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            zIndex: 30,
            width: '36px',
            height: '36px',
            backgroundColor: 'rgba(12, 16, 20, 0.85)',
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

        {/* VIDEO WRAPPER */}
        <div
          className="modal-video-wrapper"
          style={
            isVertical
              ? {
                  width: '100%',
                  height: '100%',
                  backgroundColor: '#000',
                }
              : {
                  backgroundColor: '#000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 9',
                  maxHeight: '64dvh',
                  margin: '0 auto',
                  flexShrink: 0,
                }
          }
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
                objectFit: isVertical ? 'cover' : 'contain',
                display: 'block',
              }}
            />
          )}
        </div>

        {/* DETAILS BODY (ONLY FOR HORIZONTAL 16:9 VIDEOS) */}
        {!isVertical && (
          <div
            className="modal-details-body modal-details-horizontal"
            style={{
              padding: '24px 28px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '28px',
              borderTop: '1px solid var(--border-subtle)',
              flex: 1,
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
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
                  marginBottom: '8px',
                }}
              >
                {project.title}
              </h3>

              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.55, marginBottom: project.gearUsed?.length ? '14px' : '0' }}>
                {project.description}
              </p>

              {project.gearUsed && project.gearUsed.length > 0 && (
                <div style={{ marginTop: '12px' }}>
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
              style={{
                width: 'auto',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              Quero um Vídeo Deste Nível
              <ArrowRight style={{ width: '15px', height: '15px' }} />
            </button>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .modal-container.modal-horizontal {
            max-height: 92dvh !important;
          }
          .modal-horizontal .modal-video-wrapper {
            max-height: 45dvh !important;
          }
          .modal-details-body {
            padding: 16px !important;
          }
          .modal-details-horizontal {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 14px !important;
          }
          .modal-details-horizontal .btn-primary {
            width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
};
