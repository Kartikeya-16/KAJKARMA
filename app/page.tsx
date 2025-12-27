import { Navbar } from "@/components/navbar/navbar";
import { HeroCarousel } from "@/components/hero/hero-carousel";



export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
      <Navbar />
  
      <HeroCarousel />
      
    </main>
  );
}
