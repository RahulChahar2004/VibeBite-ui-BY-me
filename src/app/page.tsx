import { Hero } from "@/components/sections/hero";
import { Ingredients } from "@/components/sections/ingredients";
import { Nutrition } from "@/components/sections/nutrition";
import { Storytelling } from "@/components/sections/storytelling";
import { CTA } from "@/components/sections/cta";
import { MusicFood } from "@/components/sections/music-food";
import { MoodPlaylist } from "@/components/sections/mood-playlist";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      <Hero />
      <Ingredients />
      <Nutrition />
      <MusicFood />
      <MoodPlaylist />
      <Storytelling />
      <CTA />
      <Footer />
    </main>
  );
}
