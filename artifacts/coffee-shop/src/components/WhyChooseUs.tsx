import { motion } from 'framer-motion';
import { Coffee, Music, Wifi, Flame } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    title: 'Premium Beans',
    description: 'Single-origin terbaik dari Aceh Gayo, Flores Bajawa, dan Toraja Kalosi.',
    icon: Coffee,
  },
  {
    title: 'Cozy Atmosphere',
    description: 'Interior industrial-aesthetic yang hangat, sempurna untuk bersantai atau bekerja.',
    icon: Flame,
  },
  {
    title: 'Live Music',
    description: 'Nikmati kurasi artis lokal dan sesi akustik setiap akhir pekan.',
    icon: Music,
  },
  {
    title: 'Work Friendly',
    description: 'WiFi super cepat dan colokan listrik di setiap meja untuk produktivitasmu.',
    icon: Wifi,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-black/20 border-y border-border/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
            Vibe Check
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
            Kenapa Kopi Nusantara?
          </h2>
          <p className="text-muted-foreground text-lg">
            Kami memperhatikan setiap detail, mulai dari biji kopi hingga playlist musik, untuk memastikan kunjunganmu selalu berkesan.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full bg-card/40 backdrop-blur-sm border-border/30 hover:border-primary/50 transition-colors duration-300 group">
                <CardContent className="p-8 flex flex-col items-center text-center">
                  <div className="mb-6 p-4 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
