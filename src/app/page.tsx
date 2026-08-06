import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatisticsSection from "@/components/StatisticsSection";
import AboutSection from "@/components/AboutSection";
import CategoriesSection from "@/components/CategoriesSection";
import FeaturedProductsSection from "@/components/FeaturedProductsSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import SocialMediaSection from "@/components/SocialMediaSection";
import BranchesSection from "@/components/BranchesSection";
import AiUpgradeSection from "@/components/AiUpgradeSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <StatisticsSection />
      <AboutSection />
      <CategoriesSection />
      <FeaturedProductsSection />
      <WhyChooseUsSection />
      <SocialMediaSection />
      <BranchesSection />
      <AiUpgradeSection />
      <CTASection />
      <Footer />
      <ChatbotWidget />
    </main>
  );
}
