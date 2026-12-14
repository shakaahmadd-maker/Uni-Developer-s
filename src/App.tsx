import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { PageRoute } from './data/careData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ConsultationModal } from './components/ConsultationModal';
import { LandingPage } from './pages/LandingPage';
import { ServicesPage } from './pages/ServicesPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Free In-Home Care Assessment');

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#services') {
        setActivePage('services');
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleNavigate = (page: PageRoute, sectionId?: string) => {
    setActivePage(page);
    if (page === 'services') {
      window.history.replaceState(null, '', '#services');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#home');
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenConsultation = (service = 'Free In-Home Care Assessment') => {
    setSelectedService(service);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#1B2A4A]">
        <Navbar
          activePage={activePage}
          onNavigate={handleNavigate}
          onOpenConsultation={handleOpenConsultation}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {activePage === 'home' ? (
              <motion.div
                key="page-home"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <LandingPage
                  onNavigateToServices={() => handleNavigate('services')}
                  onOpenConsultation={handleOpenConsultation}
                />
              </motion.div>
            ) : (
              <motion.div
                key="page-services"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <ServicesPage
                  onNavigateHome={() => handleNavigate('home')}
                  onOpenConsultation={handleOpenConsultation}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} onOpenConsultation={handleOpenConsultation} />
        <FloatingWhatsApp />
        <ConsultationModal
          isOpen={modalOpen}
          initialService={selectedService}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
