import { useState, useCallback } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import OpeningAnimation from './components/OpeningAnimation';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import CoffeeCollection from './components/CoffeeCollection';
import CoffeeSlider from './components/CoffeeSlider';
import About from './components/About';
import Gallery from './components/Gallery';
import VideoSection from './components/VideoSection';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Stats from './components/Stats';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function AppContent({ introComplete }: { introComplete: boolean }) {
  return (
    <div className={`transition-opacity duration-1000 ${introComplete ? 'opacity-100' : 'opacity-0'}`}>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <CoffeeCollection />
        <CoffeeSlider />
        <About />
        <Gallery />
        <VideoSection />
        <Testimonials />
        <FAQ />
        <Stats />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  const [introComplete, setIntroComplete] = useState(() => !!localStorage.getItem('velvet-brew-intro'));

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  return (
    <ThemeProvider>
      <OpeningAnimation onComplete={handleIntroComplete} />
      <AppContent introComplete={introComplete} />
    </ThemeProvider>
  );
}

export default App;
