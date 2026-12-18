import React, { useState } from 'react';
import { Send, Phone, Mail, MapPin, CheckCircle2, ArrowUpRight, ArrowUp } from 'lucide-react';

export const ContactFooter: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappDirectUrl =
    'https://wa.me/5511985187954?text=Olá!%20Gostaria%20de%20solicitar%20um%20orçamento%20audiovisual%20com%20a%20GoudContent';

  return (
    <section
      id="contato"
      style={{
        backgroundColor: 'var(--bg-primary)',
        paddingTop: '100px',
        paddingBottom: '90px',
        position: 'relative',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        {/* CLOSING EDITORIAL HEADLINE (sand.black sesh-12 style) */}
        <div
          style={{
            paddingBottom: '56px',
            marginBottom: '56px',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <span
            className="font-display"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--accent-sand)',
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
            DISPONÍVEL PARA GRAVAÇÕES
          </span>

          <h2
            className="font-editorial"
            style={{
              fontSize: 'clamp(2.1rem, 5vw, 4.2rem)',
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: '-0.03em',
              textTransform: 'uppercase',
              color: 'var(--text-main)',
              maxWidth: '900px',
            }}
          >
            NÃO É SÓ O VÍDEO. É A{' '}
            <span style={{ color: 'var(--accent-sand)' }}>CERTEZA</span> DE QUE VAI DAR CERTO.
          </h2>
        </div>

        {/* MAIN CONTACT GRID */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.15fr)',
            gap: '56px',
          }}
          className="contact-grid"
        >
          {/* LEFT: DIRECT INFO */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '32px' }}>
            <div>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '1rem',
                  lineHeight: 1.65,
                  marginBottom: '36px',
                  maxWidth: '460px',
                }}
              >
                Fale diretamente com nossa produção para comerciais, coberturas esportivas, eventos ao vivo ou reels de alta conversão.
              </p>

              <div style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <div style={contactRowStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Phone style={{ width: '16px', height: '16px', color: 'var(--accent-sand)' }} />
                    <span style={contactMetaStyle}>WhatsApp Direto</span>
                  </div>
                  <strong style={contactValueStyle}>+55 11 985187954</strong>
                </div>

                <div style={contactRowStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Mail style={{ width: '16px', height: '16px', color: 'var(--accent-sand)' }} />
                    <span style={contactMetaStyle}>Email Comercial</span>
                  </div>
                  <strong style={contactValueStyle}>contato@goudcontent.com.br</strong>
                </div>

                <div style={contactRowStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <MapPin style={{ width: '16px', height: '16px', color: 'var(--accent-sand)' }} />
                    <span style={contactMetaStyle}>Atuação</span>
                  </div>
                  <strong style={contactValueStyle}>São Paulo / SP — Atendimento Brasil</strong>
                </div>
              </div>
            </div>

            <div>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>Chamar no WhatsApp</span>
                <ArrowUpRight style={{ width: '16px', height: '16px' }} />
              </a>
            </div>
          </div>

          {/* RIGHT: SHARP BRIEFING FORM */}
          <div
            style={{
              padding: '36px',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '36px 12px' }}>
                <CheckCircle2 style={{ width: '44px', height: '44px', color: 'var(--accent-sand)', margin: '0 auto 16px auto' }} />
                <h3
                  className="font-editorial"
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: 'var(--text-main)',
                    textTransform: 'uppercase',
                    marginBottom: '12px',
                  }}
                >
                  Mensagem Enviada
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '24px' }}>
                  Recebemos suas informações. Entraremos em contato via WhatsApp em breve.
                </p>
                <button onClick={() => setSubmitted(false)} className="btn-secondary">
                  Enviar Outra Mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--text-main)',
                    }}
                  >
                    Contato Rápido
                  </h3>
                  <span
                    className="font-display"
                    style={{ fontSize: '0.68rem', letterSpacing: '0.14em', color: 'var(--accent-sand)' }}
                  >
                    BRIEFING
                  </span>
                </div>

                <div>
                  <label style={inputLabelStyle}>Nome / Empresa *</label>
                  <input
                    type="text"
                    required
                    placeholder="Seu nome ou marca"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={inputLabelStyle}>WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="(11) 98518-7954"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={inputLabelStyle}>Ideia do Projeto *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Descreva brevemente o vídeo que precisa..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '6px' }}>
                  <Send style={{ width: '15px', height: '15px' }} />
                  Enviar Solicitação
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 868px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
        }
      `}</style>
    </section>
  );
};

export const SiteFooterBar: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        backgroundColor: 'var(--bg-primary)',
        padding: '28px 0 40px',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img
            src="/logo.jpg"
            alt="GoudContent Logo"
            style={{
              height: '30px',
              width: '30px',
              objectFit: 'cover',
              borderRadius: '2px',
              border: '1px solid var(--border-subtle)',
            }}
          />
          <span
            className="font-display"
            style={{
              fontSize: '0.88rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              color: 'var(--text-main)',
            }}
          >
            GOUD<span style={{ color: 'var(--accent-sand)' }}>CONTENT</span>
          </span>
        </div>

        <p
          className="font-display"
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'var(--text-dim)',
          }}
        >
          GOUDCONTENT ©{new Date().getFullYear()} ALL RIGHTS RESERVED
        </p>

        <button
          onClick={scrollToTop}
          className="font-display"
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--accent-sand)',
            fontSize: '0.68rem',
            fontWeight: 700,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: 0,
          }}
        >
          Voltar ao topo
          <ArrowUp style={{ width: '14px', height: '14px' }} />
        </button>
      </div>
    </footer>
  );
};

const contactRowStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px',
  padding: '16px 0',
  borderBottom: '1px solid var(--border-subtle)',
  flexWrap: 'wrap',
};

const contactMetaStyle: React.CSSProperties = {
  fontSize: '0.7rem',
  color: 'var(--text-dim)',
  textTransform: 'uppercase',
  letterSpacing: '0.14em',
  fontFamily: 'var(--font-display)',
  fontWeight: 600,
};

const contactValueStyle: React.CSSProperties = {
  fontSize: '0.95rem',
  color: 'var(--text-main)',
  fontWeight: 600,
};

const inputLabelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '0.7rem',
  fontWeight: 600,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'var(--accent-sand)',
  marginBottom: '8px',
  fontFamily: 'var(--font-display)',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '13px 14px',
  borderRadius: '0px',
  backgroundColor: '#000000',
  border: '1px solid var(--border-subtle)',
  color: 'var(--text-main)',
  fontSize: '0.9rem',
  outline: 'none',
  fontFamily: 'var(--font-main)',
};
