import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MetricsMarquee } from './components/MetricsMarquee';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { KineticScrollSection } from './components/KineticScrollSection';
import { TeamSection } from './components/TeamSection';
import { ContactFooter, SiteFooterBar } from './components/ContactFooter';
import { VideoModal } from './components/VideoModal';

import type { VideoProject } from './types';

export function App() {
  const [selectedProject, setSelectedProject] = useState<VideoProject | null>(null);

  const handleOpenPortfolio = () => {
    const element = document.getElementById('cases');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', color: 'var(--text-main)' }}>
      {/* HEADER */}
      <Header />

      {/* HERO SECTION */}
      <Hero onOpenPortfolio={handleOpenPortfolio} />

      {/* CASES SHOWCASE (2-COLUMN EDITORIAL GALLERY) */}
      <PortfolioShowcase onSelectProject={setSelectedProject} />

      {/* KINETIC SCROLL SECTION */}
      <KineticScrollSection />

      {/* EQUIPE */}
      <TeamSection />

      {/* CONTATO */}
      <ContactFooter />

      {/* MANIFESTO & MÉTRICAS */}
      <MetricsMarquee />

      {/* RODAPÉ FINAL */}
      <SiteFooterBar />

      {/* SHOWREEL VIDEO MODAL */}
      <VideoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenContact={handleOpenContact}
      />
    </div>
  );
}

export default App;
