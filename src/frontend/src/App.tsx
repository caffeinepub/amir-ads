import { useState, useCallback } from "react";
import { SplashScreen } from "./components/SplashScreen";
import { HeroSection } from "./components/HeroSection";
import { ServicesSection } from "./components/ServicesSection";
import { ResultsSection } from "./components/ResultsSection";
import { CaseStudiesSection } from "./components/CaseStudiesSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { CTASection } from "./components/CTASection";
import { BookingModal } from "./components/BookingModal";
import { Footer } from "./components/Footer";

export default function App() {
  const [splashDone, setSplashDone] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  const handleSplashDismiss = useCallback(() => {
    setSplashDone(true);
  }, []);

  const openBooking = useCallback(() => {
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  return (
    <>
      {/* Splash screen */}
      {!splashDone && <SplashScreen onDismiss={handleSplashDismiss} />}

      {/* Main content */}
      <div
        className="min-h-screen w-full"
        style={{
          maxWidth: "480px",
          margin: "0 auto",
          background: "oklch(0.09 0.008 275)",
        }}
      >
        <main>
          <HeroSection onBookCall={openBooking} />
          <ServicesSection />
          <ResultsSection />
          <CaseStudiesSection />
          <TestimonialsSection />
          <CTASection onBookCall={openBooking} />
        </main>

        <Footer />
      </div>

      {/* Booking modal */}
      <BookingModal open={bookingOpen} onClose={closeBooking} />
    </>
  );
}
