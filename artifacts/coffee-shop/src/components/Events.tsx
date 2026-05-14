import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const events = [
  {
    id: 1,
    title: 'Jazz Night with Andi Rianto',
    date: 'Jumat, 24 Nov',
    time: '20:00 - 23:00',
    description: 'Nikmati malam santai dengan alunan musik jazz live. Signature cocktails & coffee mocktails available.',
    type: 'Live Music'
  },
  {
    id: 2,
    title: 'Acoustic Session',
    date: 'Sabtu, 25 Nov',
    time: '19:00 - 22:00',
    description: 'Bawa teman-temanmu untuk menikmati lagu-lagu hits akustik yang dibawakan oleh musisi indie lokal.',
    type: 'Live Music'
  },
  {
    id: 3,
    title: 'Open Mic Night',
    date: 'Minggu, 26 Nov',
    time: '18:00 - 21:00',
    description: 'Panggung terbuka untuk stand-up comedy, puisi, atau nyanyian. Free coffee untuk performers!',
    type: 'Community'
  },
  {
    id: 4,
    title: 'Coffee Cupping Workshop',
    date: 'Rabu, 29 Nov',
    time: '15:00 - 17:00',
    description: 'Belajar mengenali profil rasa kopi dari berbagai daerah di Nusantara bersama Head Roaster kami.',
    type: 'Workshop'
  }
];

export function Events() {
  const scrollToReservation = () => {
    const el = document.querySelector('#reservation');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="events" className="py-24 md:py-32 scroll-mt-20 bg-black/20 border-y border-border/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
              What's On
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Events & Live Music
            </h2>
            <p className="text-muted-foreground text-lg">
              Agenda mingguan di Kopi Nusantara. Kosongkan jadwalmu dan nikmati vibe-nya.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group h-full bg-card/40 backdrop-blur-sm border-border/30 hover:border-primary/50 transition-colors duration-300 overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors" />
                <CardContent className="p-6 md:p-8 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {event.type}
                    </span>
                  </div>
                  
                  <h3 className="font-serif text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                    {event.title}
                  </h3>
                  
                  <div className="space-y-3 mb-6 flex-1">
                    <div className="flex items-center text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-3 text-primary/70" />
                      <span className="text-sm">{event.date}</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Clock className="w-4 h-4 mr-3 text-primary/70" />
                      <span className="text-sm">{event.time}</span>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground/90 mb-8 line-clamp-2">
                    {event.description}
                  </p>
                  
                  <Button 
                    variant="outline" 
                    className="w-full sm:w-auto mt-auto border-border/50 hover:bg-primary hover:text-primary-foreground hover:border-primary"
                    onClick={scrollToReservation}
                    data-testid={`button-book-event-${event.id}`}
                  >
                    Book a Table
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
