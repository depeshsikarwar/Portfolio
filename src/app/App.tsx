import { lazy, Suspense, useEffect, useState } from 'react';
import { AboutSection } from '@/components/about/AboutSection';
import { AchievementsSection } from '@/components/achievements/AchievementsSection';
import { CommandPalette } from '@/components/common/CommandPalette';
import { ContactSection } from '@/components/contact/ContactSection';
import { TimelineSection } from '@/components/experience/TimelineSection';
import { HeroSection } from '@/components/hero/HeroSection';
import { Footer } from '@/components/layout/Footer';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { Navbar } from '@/components/navigation/Navbar';
import { OpenSourceSection } from '@/components/opensource/OpenSourceSection';
import { ProjectsSection } from '@/components/projects/ProjectsSection';
import { SkillsSection } from '@/components/skills/SkillsSection';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';
import { CoreFallback } from '@/scenes/three/CoreFallback';

const CoreCanvas = lazy(() => import('@/scenes/three/CoreCanvas'));

export function App() {
  const scrollProgressRef = useScrollProgress();
  const reducedMotion = useReducedMotion();
  const { supported: webglSupported, isMobile } = useWebGLSupport();
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="engineering-grid relative min-h-screen bg-canvas text-ink">
      <ScrollProgress />

      {webglSupported ? (
        <Suspense fallback={<CoreFallback />}>
          <CoreCanvas
            scrollProgressRef={scrollProgressRef}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
        </Suspense>
      ) : (
        <CoreFallback />
      )}

      <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />

      <main id="main" className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <AchievementsSection />
        <OpenSourceSection />
        <TimelineSection />
        <ContactSection />
      </main>

      <Footer />

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
export default App;
