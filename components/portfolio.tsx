import { SiteChrome } from "./chrome";
import { HeroSection } from "./sections/hero";
import { ServicesSection } from "./sections/services";
import { WhyChooseSection } from "./sections/why-choose";
import { ProcessSection } from "./sections/process";
import { AboutSection } from "./sections/about";
import { ProjectsSection } from "./sections/projects";
import { SolutionGuideSection } from "./sections/solution-guide";
import { TechnologiesSection } from "./sections/technologies";
import { ContactSection } from "./sections/contact";
import { SiteFooter } from "./sections/footer";
import { BackgroundEffects } from "./background-effects";
import { ContentProvider } from "./content";

export function Portfolio() {
  return (
    <ContentProvider>
      <div className="portfolio-root">
        <BackgroundEffects />
        <SiteChrome />
        <main>
          <HeroSection />
          <ServicesSection />
          <WhyChooseSection />
          <ProcessSection />
          <ProjectsSection />
          <SolutionGuideSection />
          <AboutSection />
          <TechnologiesSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </ContentProvider>
  );
}
