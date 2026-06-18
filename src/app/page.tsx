import { HeroContent } from "@/components/HeroContent";
import { IntroSweep } from "@/components/IntroSweep";
import { ParallaxBackground } from "@/components/ParallaxBackground";
import { ScrollLoupeEffect } from "@/components/ScrollLoupeEffect";

export default function Home() {
  return (
    <>
      {/* Nền + intro tách riêng — không nằm trong perspective/loupe */}
      <IntroSweep />
      <ParallaxBackground />

      <main className="relative z-10 min-h-screen">
        <ScrollLoupeEffect>
          <HeroContent />
        </ScrollLoupeEffect>
      </main>
    </>
  );
}
