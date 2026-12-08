import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import HeroSection from './components/landing/HeroSection.jsx';
import ProblemSection from './components/landing/ProblemSection.jsx';
import WorkflowSection from './components/landing/WorkflowSection.jsx';
import FeaturesSection from './components/landing/FeaturesSection.jsx';
import NutritionTrackingSection from './components/landing/NutritionTrackingSection.jsx';
import AppPreviewSection from './components/landing/AppPreviewSection.jsx';
import AudienceSection from './components/landing/AudienceSection.jsx';
import SafetySection from './components/landing/SafetySection.jsx';
import FaqSection from './components/landing/FaqSection.jsx';
import WaitlistSection from './components/landing/WaitlistSection.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержанию
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <ProblemSection />
        <WorkflowSection />
        <FeaturesSection />
        <NutritionTrackingSection />
        <AppPreviewSection />
        <AudienceSection />
        <SafetySection />
        <FaqSection />
        <WaitlistSection />
      </main>
      <Footer />
    </>
  );
}
