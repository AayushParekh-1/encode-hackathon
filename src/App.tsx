import { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TracksSection from './components/TracksSection';
import PrizeSection from './components/PrizeSection';
import SponsorsSection from './components/SponsorsSection';
import CTASection from './components/CTASection';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />}
      <div className={`transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <HeroSection />
        <AboutSection />
        <TracksSection />
        <PrizeSection />
        <SponsorsSection />
        <CTASection />
      </div>
    </>
  );
}

export default App;
