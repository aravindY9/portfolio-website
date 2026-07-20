import VideoIntro from '@/components/VideoIntro';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import EducationSection from '@/components/EducationSection';
import ContactSection from '@/components/ContactSection';
import SectionTransition from '@/components/SectionTransition';
import ScrollRevealWrapper from '@/components/ScrollRevealWrapper';

export default function Home() {
  return (
    <main>
      <VideoIntro />
      <SectionTransition variant="warp" />
      <ScrollRevealWrapper effect="rise">
        <AboutSection />
      </ScrollRevealWrapper>
      <SectionTransition variant="horizon" />
      <ScrollRevealWrapper effect="tilt">
        <SkillsSection />
      </ScrollRevealWrapper>
      <SectionTransition variant="shatter" />
      <ScrollRevealWrapper effect="slide">
        <ExperienceSection />
      </ScrollRevealWrapper>
      <SectionTransition variant="vortex" />
      <ScrollRevealWrapper effect="zoom">
        <ProjectsSection />
      </ScrollRevealWrapper>
      <SectionTransition variant="warp" />
      <ScrollRevealWrapper effect="tilt">
        <EducationSection />
      </ScrollRevealWrapper>
      <SectionTransition variant="horizon" />
      <ScrollRevealWrapper effect="rise">
        <ContactSection />
      </ScrollRevealWrapper>
    </main>
  );
}
