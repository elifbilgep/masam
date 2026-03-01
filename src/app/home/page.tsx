import { GlassNav } from '@/design-system/components/GlassNav';
import { HomeHero } from '@/modules/home/HomeHero';
import { FeatureGrid } from '@/modules/home/FeatureGrid';
import { ShowcaseStrip } from '@/modules/home/ShowcaseStrip';
import { ProductsStrip } from '@/modules/home/ProductsStrip';
import { QuickActions } from '@/modules/home/QuickActions';
import { Footer } from '@/design-system/components/Footer';

export default function HomePage() {
  return (
    <>
      {/* Ambient background orbs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="ambient-orb orb-purple" />
        <div className="ambient-orb orb-blue" />
        <div className="ambient-orb orb-pink" />
      </div>

      <GlassNav variant="home" />
      <main className="pt-16 min-h-screen relative"
        style={{ background: 'radial-gradient(ellipse 70% 60% at center top, #ffffff 0%, #f4f5f7 15%, #e8e9ed 35%, #d8dae0 55%, #c8c9cd 75%, #bfc1c7 100%)' }}
      >
        <HomeHero />
        <FeatureGrid />

        {/* Full-bleed 3D product marquee */}
        <ProductsStrip />

        {/* Bottom section */}
        <section className="relative z-[1] px-6 md:px-12 pb-4 max-w-[1320px] mx-auto flex flex-col gap-4">
          <ShowcaseStrip />
        </section>

        <QuickActions />
      </main>
      <Footer />
    </>
  );
}
