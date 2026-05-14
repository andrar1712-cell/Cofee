import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const testimonials = [
  {
    id: 1,
    name: 'Raditya Dika',
    role: 'Creative Director',
    text: 'Vibesnya gila sih. Salah satu spot terbaik di Jakarta Selatan buat nulis script. Kopinya consistently enak dan playlistnya pas banget buat fokus.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Nadia Saphira',
    role: 'Content Creator',
    text: 'Tiap sudut Instagramable banget! Pencahayaannya cinematic, bikin foto-foto jadi estetik tanpa perlu banyak edit. Matcha Latte-nya the best in town.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Bima Arya',
    role: 'Software Engineer',
    text: 'Tempat pelarian dari WFH yang monoton. WiFi kenceng, colokan banyak, dan kursi kerjanya ergonomis. Baristanya juga ramah-ramah.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Sarah Amalia',
    role: 'Architect',
    text: 'Suka banget sama desain interiornya. Penggabungan industrial dengan warm lighting bikin betah nongkrong lama-lama. V60 Gayo-nya recommended!',
    rating: 5,
  }
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Cerita Mereka
          </h2>
          <p className="text-muted-foreground text-lg">
            Kopi Nusantara melalui mata dan pengalaman para pelanggan setia kami.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-card/30 backdrop-blur-md border border-white/5 hover:border-primary/30 transition-colors duration-300 relative overflow-hidden group">
                <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/10 group-hover:text-primary/20 transition-colors" />
                <CardContent className="p-8 relative z-10 flex flex-col h-full">
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  
                  <p className="text-foreground/90 italic mb-8 flex-1 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="mt-auto">
                    <h4 className="font-serif font-bold text-lg">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
