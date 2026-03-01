import { Toaster } from "@/components/ui/sonner";
import { useEffect, useRef } from "react";
import CollectionSection from "./components/CollectionSection";
import CraftSection from "./components/CraftSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import StorySection from "./components/StorySection";
import { useInitialize } from "./hooks/useQueries";

function AppContent() {
  const initialize = useInitialize();
  const initialized = useRef(false);

  // Seed products on mount (only once)
  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      initialize.mutate();
    }
  }, [initialize]);

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#080808", color: "#f5f5f5" }}
    >
      <Navbar />
      <main>
        <HeroSection />
        <CollectionSection />
        <CraftSection />
        <StorySection />
      </main>
      <Footer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#111111",
            border: "1px solid #CC2200",
            color: "#f5f5f5",
            fontFamily: "Cabinet Grotesk, sans-serif",
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
