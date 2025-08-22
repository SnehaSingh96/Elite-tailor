import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

const Hero = () => {
  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden bg-elite-dark">
      {/* Video background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.6)' }}
        >
          <source src="/videosrc/EliteTailor.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-elite-dark/50 to-elite-dark/80 z-10"></div>
      
      {/* Content overlay - simplified like sartoriamilano.com */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-20">
        <div className="container-fluid text-center max-w-5xl">
          <h1 className="text-6xl md:text-8xl font-serif font-light mb-6 leading-tight animate-slide-down uppercase tracking-wider">
            Elite Tailor
          </h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-10 uppercase tracking-[0.3em] font-light animate-slide-down" style={{ animationDelay: '0.2s' }}>
            Crafting Perfection
          </p>
          <div className="mt-16 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <a href="#about" className="text-white border border-white/50 px-12 py-3 uppercase tracking-widest text-sm hover:bg-white/10 transition-all">
              Discover Our World
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer z-20"
        onClick={scrollToServices}
      >
        <ChevronDown className="w-8 h-8 text-white" />
      </div>
    </section>
  );
};

export default Hero;
