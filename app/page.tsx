import { Navbar } from "@/components/navbar/navbar";
import { HeroCarousel } from "@/components/hero/hero-carousel";
import { OurServices } from "@/components/services/our-services";
import { OutreachSuperpowers } from "@/components/outreach/outreach-superpowers";
import { TestimonialsSection } from "@/components/testimonials/testimonials-section";
import { ComparisonSection } from "@/components/comparison/comparison-section";
import { FAQSection } from "@/components/faq/faq-section";
import { ContactSection } from "@/components/contact/contact-section";
import { FooterSection } from "@/components/footer/footer-section";
import { AILampHero } from "@/components/ai/ai-lamp-hero";




export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
      <Navbar />
  
      <HeroCarousel />
 
      <OurServices />
      <OutreachSuperpowers />
      <TestimonialsSection />
      <ComparisonSection />
      <FAQSection />
      <AILampHero />
      <ContactSection />
      <FooterSection />
      
    </main>
  );
}
