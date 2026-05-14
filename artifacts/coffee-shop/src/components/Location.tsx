import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Location() {
  return (
    <section className="py-24 md:py-32 border-t border-border/10 bg-black/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/3 flex flex-col justify-center"
          >
            <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
              Visit Us
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8">
              Lokasi & <br/> Jam Buka
            </h2>
            
            <div className="space-y-8 mb-10">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-primary mr-4 mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-lg mb-1">Alamat</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Jl. Kemang Raya No. 72<br />
                    Bangka, Kec. Mampang Prapatan<br />
                    Jakarta Selatan, 12730
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Clock className="w-6 h-6 text-primary mr-4 mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-lg mb-1">Jam Operasional</h4>
                  <div className="space-y-1 text-muted-foreground">
                    <p className="flex justify-between w-48">
                      <span>Senin - Kamis:</span>
                      <span>10:00 - 23:00</span>
                    </p>
                    <p className="flex justify-between w-48">
                      <span>Jumat - Minggu:</span>
                      <span>10:00 - 01:00</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="w-6 h-6 text-primary mr-4 mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-lg mb-1">Kontak</h4>
                  <p className="text-muted-foreground">
                    +62 812 3456 7890<br />
                    hello@kopinusantara.id
                  </p>
                </div>
              </div>
            </div>

            <Button 
              size="lg" 
              className="w-full sm:w-auto"
              onClick={() => window.open('https://maps.google.com', '_blank')}
              data-testid="btn-get-directions"
            >
              <Navigation className="w-4 h-4 mr-2" />
              Get Directions
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-2/3 h-[400px] lg:h-auto min-h-[400px] rounded-2xl overflow-hidden glass-card border-border/20 p-2"
          >
            {/* Google Maps Embed */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0526715694386!2d106.81308311537025!3d-6.256793595470557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f17042aee8a1%3A0x63351ec3cb659c9!2sJl.%20Kemang%20Raya%20No.72%2C%20Bangka%2C%20Kec.%20Mampang%20Prpt.%2C%20Kota%20Jakarta%20Selatan%2C%20Daerah%20Khusus%20Ibukota%20Jakarta%2012730!5e0!3m2!1sen!2sid!4v1650000000000!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0, borderRadius: '0.75rem', filter: 'grayscale(0.6) contrast(1.2)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Kopi Nusantara Location"
              data-testid="map-iframe"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
