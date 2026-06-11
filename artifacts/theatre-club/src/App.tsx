import { useRef, useState, useCallback, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ExpressionsLanding from "@/components/ExpressionsLanding";
import StickyHeader from "@/components/StickyHeader";
import AboutUs from "@/components/AboutUs";
import Achievements from "@/components/Achievements";
import Theatron from "@/components/Theatron";
import PKM from "@/components/PKM";

const queryClient = new QueryClient();

// Landing sequence is 320vh — header reveals after the user scrolls past it
const LANDING_VH = 320;

function TheatreApp() {
  const [headerVisible, setHeaderVisible] = useState(false);
  const mainContentRef = useRef<HTMLDivElement>(null);

  // Show/hide header based on scroll position
  useEffect(() => {
    const threshold = (LANDING_VH / 100) * window.innerHeight;

    const onScroll = () => {
      const pastLanding = window.scrollY >= threshold * 0.85;
      setHeaderVisible(pastLanding);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleEnter = useCallback(() => {
    setHeaderVisible(true);
    if (mainContentRef.current) {
      mainContentRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleLogoClick = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <StickyHeader visible={headerVisible} onLogoClick={handleLogoClick} />
      <ExpressionsLanding onEnter={handleEnter} />
      <div ref={mainContentRef}>
        <AboutUs />
        <Achievements />
        <Theatron />
        <PKM />
      </div>
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TheatreApp />
    </QueryClientProvider>
  );
}
