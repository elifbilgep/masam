import { GlassNav } from '@/design-system/components/GlassNav';
import { Footer } from '@/design-system/components/Footer';
import { HeroSection } from '@/modules/landing/HeroSection';
import { FeaturesSection } from '@/modules/landing/FeaturesSection';
import { FlowSection } from '@/modules/landing/FlowSection';
import { VibesSection } from '@/modules/landing/VibesSection';
import { BuilderPreview } from '@/modules/landing/BuilderPreview';
import { CTASection } from '@/modules/landing/CTASection';

export default function LandingPage() {
  return (
    <>
      <GlassNav />
      <main>
        <HeroSection />
        <FeaturesSection />
        <FlowSection />
        <VibesSection />
        <BuilderPreview />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
