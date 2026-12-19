import DesktopCompanionSection from "./components/DesktopCompanionSection";
import HeroSection from "./components/HeroSection";
import InstallSection from "./components/InstallSection";
import SignalsSection from "./components/SignalsSection";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import WorkflowSection from "./components/WorkflowSection";
import DocsPage from "./components/DocsPage";

export default function App({
  initialPath = typeof window === "undefined" ? "/" : window.location.pathname,
}: { initialPath?: string }) {
  if (initialPath.startsWith("/docs")) {
    const initialSlug = initialPath.replace(/^\/docs\/?/, "").split("/")[0];
    return <DocsPage initialSlug={initialSlug} />;
  }

  return (
    <div className="overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-paper focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-ink focus:outline-2 focus:outline-offset-2 focus:outline-lavender"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <WorkflowSection />
        <SignalsSection />
        <DesktopCompanionSection />
        <InstallSection />
      </main>
      <SiteFooter />
    </div>
  );
}
