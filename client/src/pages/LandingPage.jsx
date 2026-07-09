import Navbar from '../components/layout/Navbar';
import HeroSection from '../components/landing/HeroSection';
import PopularCompanies from '../components/landing/PopularCompanies';

const LandingPage = () => (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
    <Navbar />
    <HeroSection />
    <PopularCompanies />
    <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-500 dark:border-gray-800">
      © 2026 InvestAI — Investment Research Agent
    </footer>
  </div>
);

export default LandingPage;
