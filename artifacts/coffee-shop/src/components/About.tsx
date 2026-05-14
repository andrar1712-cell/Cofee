import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 scroll-mt-20 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
              Our Story
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
              Kami percaya bahwa secangkir kopi bukan sekadar minuman — ini adalah pengalaman.
            </h2>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                Berdiri di tengah hiruk-pikuk Jakarta, Kopi Nusantara lahir dari kerinduan akan tempat persinggahan yang hangat. Tempat di mana ide-ide besar bertukar, tawa tercipta, dan ketenangan dapat ditemukan di sela-sela kesibukan.
              </p>
              <p>
                Kami memilih biji kopi terbaik dari seluruh penjuru Nusantara—mulai dari dataran tinggi Gayo, kesejukan Toraja, hingga eksotisme Flores. Setiap cangkir diseduh dengan presisi dan gairah, menghasilkan profil rasa yang tak terlupakan.
              </p>
              <p className="italic font-serif text-foreground/80 border-l-2 border-primary pl-6 py-2 mt-8">
                "Lebih dari sekadar kedai kopi, kami adalah ruang kreatif, tempat bersantai, dan rumah keduamu di kota ini."
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            {/* Aesthetic Image Container using CSS gradients */}
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-black via-card to-[#2a1711] transition-transform duration-700 group-hover:scale-105" />
              
              {/* Abstract Coffee Art Elements */}
              <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[80px] mix-blend-screen" />
              <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-[#e8833a]/30 rounded-full blur-[60px] mix-blend-screen" />
              
              <div className="absolute inset-0 border border-white/5 rounded-2xl" />
              <div className="absolute bottom-6 left-6 right-6 p-6 glass-card rounded-xl">
                <p className="font-serif text-xl mb-1">Single Origin Roastery</p>
                <p className="text-sm text-white/60">Kemang, Jakarta Selatan</p>
              </div>
            </div>
            
            {/* Decorative background accent */}
            <div className="absolute -z-10 -bottom-8 -right-8 w-full h-full border border-primary/20 rounded-2xl" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
