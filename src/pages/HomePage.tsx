import { useEffect } from 'react';
import { HeroSpotlight } from '../components/HeroSpotlight';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { ContactSection } from '../components/ContactSection';

export function HomePage() {
  useEffect(() => {
    document.title = 'Rishanthi — Frontend Developer & Web Designer';
  }, []);

  return (
    <>
      <HeroSpotlight />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}
