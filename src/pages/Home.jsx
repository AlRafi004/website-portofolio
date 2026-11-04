import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { FeaturedWorkSection } from "../components/FeaturedWorkSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { AboutSection } from "../components/AboutSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";

export const Home = () => {
  return (
    <div className="min-h-screen bg-transparent text-foreground overflow-x-hidden body-light-effect ai-shell">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedWorkSection />
        <ExperienceSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};
