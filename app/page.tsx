import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import TemplateCategories from "@/components/landing/TemplateCategories";
import PopularTemplates from "@/components/landing/PopularTemplates";
import Formats from "@/components/landing/Formats";
import CommunityShowcase from "@/components/landing/CommunityShowcase";
import CTA from "@/components/landing/CTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <TemplateCategories />
      <PopularTemplates />
      <Formats />
      <CommunityShowcase />
      <CTA />
    </main>
  );
}
