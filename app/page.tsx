import HeroSection from "@/components/home/HeroSection"
import AboutSection from "@/components/home/AboutSection"
import ServicesSection from "@/components/home/ServicesSection"
import GalleryShowcase from "@/components/home/GalleryShowcase"
import ProductsGallery from "@/components/home/ProductsGallery"
import BrandsSection from "@/components/home/BrandsSection"
import FounderSection from "@/components/home/FounderSection"
import WhyChooseSection from "@/components/home/WhyChooseSection"
import StatsSection from "@/components/home/StatsSection"
import TestimonialsSection from "@/components/home/TestimonialsSection"
import ContactSection from "@/components/home/ContactSection"
import Footer from "@/components/home/Footer"

export default function Home() {
  return (
    <div className="w-full">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <StatsSection />
      <GalleryShowcase />
      <ProductsGallery />
      <BrandsSection />
      <FounderSection />
      <TestimonialsSection />
      <WhyChooseSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
