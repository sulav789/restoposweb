import { useState } from 'react';
import { useGitHubData } from '@/hooks/useGitHubData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { Navbar } from '@/components/Navigation/Navbar';
import { HeroSection } from '@/components/Hero/HeroSection';
import { ProductIntroSection } from '@/components/ProductShowcase/ProductIntroSection';
import { FeatureShowcaseSection } from '@/components/FeatureSections/FeatureShowcaseSection';
import { OfflinePhilosophySection } from '@/components/ProductShowcase/OfflinePhilosophySection';
import { ScreenshotGallerySection } from '@/components/ScreenshotGallery/ScreenshotGallerySection';
import { OpenSourceSection } from '@/components/OpenSource/OpenSourceSection';
import { TechStackSection } from '@/components/TechStack/TechStackSection';
import { SystemRequirementsSection } from '@/components/SystemRequirements/SystemRequirementsSection';
import { DownloadSection } from '@/components/Download/DownloadSection';
import { ChangelogSection } from '@/components/Changelog/ChangelogSection';
import { DocumentationSection } from '@/components/Documentation/DocumentationSection';
import { FaqSection } from '@/components/FAQ/FaqSection';
import { FinalCtaSection } from '@/components/Hero/FinalCtaSection';
import { Footer } from '@/components/Footer/Footer';
import type { ScreenshotAsset } from '@/types';

export function App() {
  const reducedMotion = useReducedMotion();
  useSmoothScroll(reducedMotion);
  const github = useGitHubData();
  const [activeScreenshot, setActiveScreenshot] = useState<ScreenshotAsset | null>(null);

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar latestVersion={github.latestRelease?.tag_name ?? null} />

      <main id="main-content" tabIndex={-1}>
        <HeroSection
          github={github}
          onExpandScreenshot={(shot) => setActiveScreenshot(shot)}
        />
        <ProductIntroSection />
        <FeatureShowcaseSection
          onExpandScreenshot={(shot) => setActiveScreenshot(shot)}
        />
        <OfflinePhilosophySection />
        <ScreenshotGallerySection
          activeScreenshot={activeScreenshot}
          onSelectScreenshot={setActiveScreenshot}
        />
        <OpenSourceSection github={github} />
        <TechStackSection />
        <SystemRequirementsSection />
        <DownloadSection github={github} />
        <ChangelogSection github={github} />
        <DocumentationSection />
        <FaqSection />
        <FinalCtaSection github={github} />
      </main>

      <Footer github={github} />
    </div>
  );
}

export default App;
