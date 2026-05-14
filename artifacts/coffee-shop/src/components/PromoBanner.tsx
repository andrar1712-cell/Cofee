import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function PromoBanner() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      let target = new Date();
      
      // Target is 3 PM (15:00) today
      target.setHours(15, 0, 0, 0);

      // If it's past 3 PM but before 5 PM, target is 5 PM (end of happy hour)
      if (now.getHours() >= 15 && now.getHours() < 17) {
        target.setHours(17, 0, 0, 0);
      } 
      // If it's past 5 PM, target is 3 PM tomorrow
      else if (now.getHours() >= 17) {
        target.setDate(target.getDate() + 1);
      }

      const difference = target.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background with warm amber gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#e8833a] via-[#c66018] to-[#e8833a] z-0" />
      
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
      <div 
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      />

      <div className="container relative z-10 mx-auto px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <span className="font-bold tracking-[0.2em] uppercase text-sm mb-4 block text-white/80">
            Daily Special
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 drop-shadow-md">
            HAPPY HOUR: 15.00 – 17.00
          </h2>
          <p className="text-xl md:text-2xl font-medium mb-10 text-white/90">
            Semua minuman <span className="bg-white text-[#c66018] px-3 py-1 rounded-md font-bold mx-1">DISKON 20%</span> khusus dine-in.
          </p>

          <div className="flex justify-center items-center gap-4 md:gap-8">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 md:w-20 md:h-20 glass-card bg-black/20 flex items-center justify-center rounded-xl mb-2 border-white/20">
                <span className="font-mono text-2xl md:text-3xl font-bold">{formatNumber(timeLeft.hours)}</span>
              </div>
              <span className="text-xs font-medium uppercase tracking-wider text-white/70">Hours</span>
            </div>
            <span className="font-serif text-4xl font-bold pb-6">:</span>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 md:w-20 md:h-20 glass-card bg-black/20 flex items-center justify-center rounded-xl mb-2 border-white/20">
                <span className="font-mono text-2xl md:text-3xl font-bold">{formatNumber(timeLeft.minutes)}</span>
              </div>
              <span className="text-xs font-medium uppercase tracking-wider text-white/70">Mins</span>
            </div>
            <span className="font-serif text-4xl font-bold pb-6">:</span>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 md:w-20 md:h-20 glass-card bg-black/20 flex items-center justify-center rounded-xl mb-2 border-white/20">
                <span className="font-mono text-2xl md:text-3xl font-bold">{formatNumber(timeLeft.seconds)}</span>
              </div>
              <span className="text-xs font-medium uppercase tracking-wider text-white/70">Secs</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
