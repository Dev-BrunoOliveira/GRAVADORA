import React, { useState, useEffect } from 'react';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'background-color 0.25s ease, border-color 0.25s ease',
        padding: '14px 0',
        backgroundColor: scrolled || menuOpen ? 'rgba(12, 16, 20, 0.94)' : 'rgba(12, 16, 20, 0.58)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
        {/* LEFT: BRAND & TECHNICAL META */}
        <a href="#" onClick={() => setMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <img
            src="/logo.jpg"
            alt="GoudContent Logo Emblem"
            style={{
              height: '36px',
              width: '36px',
              objectFit: 'cover',
              borderRadius: '2px',
              border: '1px solid var(--border-subtle)',
            }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                className="font-display"
                style={{
                  fontSize: '0.98rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--text-main)',
                }}
              >
                GOUD<span style={{ color: 'var(--accent-sand)' }}>CONTENT</span>
              </span>
              <span
                className="animate-rec"
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-copper)',
                  display: 'inline-block',
                }}
                title="REC ACTIVE"
              />
            </div>
            <span
              className="font-display"
              style={{
                fontSize: '0.62rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--text-dim)',
                display: 'block',
              }}
            >
              SP · BR — PRODUTORA AUDIOVISUAL
            </span>
          </div>
        </a>

        {/* RIGHT: INSTAGRAM + MENU+ TRIGGER (DESKTOP & MOBILE) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <a
            href="https://www.instagram.com/goudcontent/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da GoudContent"
            title="@goudcontent no Instagram"
            className="header-icon-btn"
            style={{
              width: '34px',
              height: '34px',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>

          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="font-display menu-trigger-btn"
            style={{
              height: '34px',
              background: menuOpen ? 'var(--accent-sand)' : 'transparent',
              border: '1px solid',
              borderColor: menuOpen ? 'var(--accent-sand)' : 'var(--border-subtle)',
              color: menuOpen ? '#0c1014' : 'var(--text-main)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              padding: '0 16px',
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              transition: 'all 0.2s ease',
            }}
          >
            {menuOpen ? 'FECHAR —' : 'MENU +'}
          </button>
        </div>
      </div>

      {/* UNIFIED EDITORIAL MENU DROPDOWN */}
      {menuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: 'var(--bg-primary)',
            borderBottom: '1px solid var(--border-subtle)',
            padding: '24px 0 36px',
          }}
        >
          <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <a href="#cases" onClick={() => setMenuOpen(false)} className="menu-drawer-link" style={menuLinkStyle}>
              <span style={{ color: 'var(--accent-sand)', fontSize: '0.78rem', letterSpacing: '0.16em', marginRight: '18px' }}>01</span>
              <span>Cases</span>
            </a>
            <a href="#equipe" onClick={() => setMenuOpen(false)} className="menu-drawer-link" style={menuLinkStyle}>
              <span style={{ color: 'var(--accent-sand)', fontSize: '0.78rem', letterSpacing: '0.16em', marginRight: '18px' }}>02</span>
              <span>Equipe</span>
            </a>
            <a href="#contato" onClick={() => setMenuOpen(false)} className="menu-drawer-link" style={menuLinkStyle}>
              <span style={{ color: 'var(--accent-sand)', fontSize: '0.78rem', letterSpacing: '0.16em', marginRight: '18px' }}>03</span>
              <span>Contato</span>
            </a>

            <div style={{ paddingTop: '22px' }}>
              <a
                href="#contato"
                onClick={() => setMenuOpen(false)}
                className="btn-primary"
                style={{ width: 'auto' }}
              >
                Fale com a gente →
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .header-icon-btn:hover {
          border-color: var(--accent-gold) !important;
          color: var(--accent-gold) !important;
        }
        .menu-trigger-btn:hover {
          border-color: var(--accent-sand) !important;
        }
        .menu-drawer-link:hover {
          color: var(--accent-sand) !important;
        }
      `}</style>
    </header>
  );
};

const menuLinkStyle: React.CSSProperties = {
  color: 'var(--text-main)',
  textDecoration: 'none',
  fontSize: 'clamp(1.6rem, 3.2vw, 2.4rem)',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '-0.02em',
  fontFamily: 'var(--font-editorial)',
  padding: '16px 0',
  borderBottom: '1px solid var(--border-subtle)',
  display: 'flex',
  alignItems: 'center',
  transition: 'color 0.2s ease',
};
