import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden"
    >
      {/* Background gradients and noise */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-card via-background to-black z-0" />
      <div className="absolute inset-0 bg-black/40 z-[1]" />
      <div 
        className="absolute inset-0 z-[2] opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      />
      
      {/* Cinematic lighting accents */}
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/20 blur-[100px] z-[1]" />
      <div className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px] z-[1]" />

      <div className="container relative z-10 mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mx-auto max-w-4xl"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
            className="mb-4 block text-sm font-medium uppercase tracking-[0.3em] text-primary"
          >
            Kopi Nusantara Jakarta
          </motion.span>
          <h1 className="mb-6 font-serif text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl lg:text-8xl text-white">
            More Than Coffee, <br />
            <span className="gradient-text italic">It's Your Second Home.</span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/70 sm:text-xl">
            Tempat nongkrong nyaman dengan kopi berkualitas, live music, dan vibes terbaik. 
            Designed for those who appreciate the aesthetic.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button 
              size="lg" 
              className="min-w-[200px] text-base"
              onClick={() => scrollTo('#menu')}
              data-testid="button-hero-menu"
            >
              Lihat Menu
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="min-w-[200px] text-base bg-white/5 border-white/20 text-white hover:bg-white/10"
              onClick={() => scrollTo('#reservation')}
              data-testid="button-hero-reserve"
            >
              Reservasi Meja
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <button 
          onClick={() => scrollTo('#about')}
          className="flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors"
          data-testid="button-scroll-down"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
}
