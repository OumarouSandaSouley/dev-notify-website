import DesktopCompanionSection from "./components/DesktopCompanionSection";
import HeroSection from "./components/HeroSection";
import InstallSection from "./components/InstallSection";
import SignalsSection from "./components/SignalsSection";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import WorkflowSection from "./components/WorkflowSection";
// import './App.css'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <WorkflowSection />
        <SignalsSection />
        <DesktopCompanionSection />
        <InstallSection />
        <SiteFooter />
      </main>
    </>
  );
}
