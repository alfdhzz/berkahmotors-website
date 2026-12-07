import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import CvtPricingSection from './components/CvtPricingSection'
import ServicesBentoSection from './components/ServicesBentoSection'
import ShopeeBannerSection from './components/ShopeeBannerSection'
import WhyUsSection from './components/WhyUsSection'
import FooterLocationSection from './components/FooterLocationSection'
import FloatingWhatsApp from './components/FloatingWhatsApp'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <CvtPricingSection />
        <ServicesBentoSection />
        <ShopeeBannerSection />
        <WhyUsSection />
      </main>
      <FooterLocationSection />
      <FloatingWhatsApp />
    </div>
  )
}
