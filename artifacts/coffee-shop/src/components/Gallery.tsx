import { motion } from 'framer-motion';

const galleryItems = [
  { id: 1, label: "Vibes ✓", className: "col-span-1 row-span-1", gradient: "from-[#2A1B14] to-[#1A0F0A]" },
  { id: 2, label: "Aesthetic ✓", className: "col-span-1 md:col-span-2 row-span-2", gradient: "from-[#3A2218] to-[#1A0F0A]" },
  { id: 3, label: "Perfect Pour ✓", className: "col-span-1 row-span-1", gradient: "from-[#4A2D1F] to-[#1A0F0A]" },
  { id: 4, label: "Cozy Corner ✓", className: "col-span-1 row-span-2", gradient: "from-[#2D1B11] to-[#0A0503]" },
  { id: 5, label: "Fresh Beans ✓", className: "col-span-1 row-span-1", gradient: "from-[#381E10] to-[#140A06]" },
  { id: 6, label: "Live Music ✓", className: "col-span-1 md:col-span-2 row-span-1", gradient: "from-[#422514] to-[#1C0E08]" },
  { id: 7, label: "Late Night ✓", className: "col-span-1 row-span-1", gradient: "from-[#1F110A] to-[#0A0503]" },
  { id: 8, label: "Worth it ✓", className: "col-span-1 row-span-1", gradient: "from-[#311A0E] to-[#140A06]" },
  { id: 9, label: "Work Friendly ✓", className: "col-span-1 row-span-1", gradient: "from-[#3D2112] to-[#1A0F0A]" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 scroll-mt-20 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
              Instagram
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold">
              Captured Moments
            </h2>
          </div>
          <a 
            href="#" 
            className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 font-medium"
            data-testid="link-instagram"
          >
            Follow us @kopinusantara
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4 md:gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${item.className}`}
              data-testid={`gallery-item-${item.id}`}
            >
              {/* Fallback gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-transform duration-700 group-hover:scale-110`} />
              
              {/* Noise overlay */}
              <div 
                className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none"
                style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
              />

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-serif text-xl italic drop-shadow-md translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
