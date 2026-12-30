import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { BrandHero } from "@/components/sections/BrandHero";
import { CategoryShowcase } from "@/components/sections/CategoryShowcase";
import { ContactSection } from "@/components/sections/ContactSection";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { PromotionalShowcase } from "@/components/sections/PromotionalShowcase";
import { StorefrontProvider } from "@/components/storefront/StorefrontProvider";

export default function Home() {
  const currentYear = new Date().getFullYear();

  return (
    <StorefrontProvider>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <BrandHero />
        <CategoryShowcase />
        <ProductShowcase />
        <PromotionalShowcase />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter year={currentYear} />
    </StorefrontProvider>
  );
}
