import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

// Layout & Common Components
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ScrollProgress from './components/common/ScrollProgress';
import BackToTop from './components/common/BackToTop';

// Section Components
import LoadingScreen from './components/sections/LoadingScreen';
import Hero from './components/sections/Hero';
import FeaturedModels from './components/sections/FeaturedModels';
import Performance from './components/sections/Performance';
import InteriorLuxury from './components/sections/InteriorLuxury';
import Technology from './components/sections/Technology';
import WhyPorsche from './components/sections/WhyPorsche';
import Testimonials from './components/sections/Testimonials';
import FAQ from './components/sections/FAQ';
import Contact from './components/sections/Contact';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Loading Cover Page Screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onFinished={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Website Content */}
      {!isLoading && (
        <>
          {/* Scroll progress indicators */}
          <ScrollProgress />

          {/* Sticky transparent header navbar */}
          <Navbar />

          <main style={{ flexGrow: 1 }}>
            {/* 1. Hero Section */}
            <Hero />

            {/* 2. Models Specification Grid */}
            <FeaturedModels />

            {/* 3. Performance stats dynamic bars */}
            <Performance />

            {/* 4. Luxury Interior Grid */}
            <InteriorLuxury />

            {/* 5. Technology Glass Cards */}
            <Technology />

            {/* 6. Why Porsche Historical Milestones */}
            <WhyPorsche />

            {/* 7. Client Testimonials Carousel */}
            <Testimonials />

            {/* 8. Collapsible Accordions FAQ */}
            <FAQ />

            {/* 9. Contact Inquiry Form */}
            <Contact />
          </main>

          {/* Premium Footer */}
          <Footer />

          {/* Back to top button */}
          <BackToTop />
        </>
      )}
    </>
  );
}

export default App;
