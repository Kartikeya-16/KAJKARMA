import { Navbar } from "@/components/navbar/navbar";
import { EvaluationBanner } from "@/components/banner/evaluation-banner";
import { Hero } from "@/components/hero/hero";


export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <EvaluationBanner />
      <Hero />
    </main>
  );
}
