import { FeaturesSection } from "./components/features-section"
import { HeroSection } from "./components/hero-section"
import { TestimonialsSection } from "./components/testimonials-section"
import { ProductHighlights } from "./components/product-highlights"
import { PricingSection } from "./components/pricing-section"
import { Footer } from "./components/footer"

export default function Home() {
  return (
    <main className="flex flex-col">
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <ProductHighlights />
      <PricingSection />
      <Footer />
    </main>
  )
}
