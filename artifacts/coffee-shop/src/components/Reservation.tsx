import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarIcon, Clock, Users, MessageSquare, CheckCircle2 } from 'lucide-react';
import { format } from 'date-fns';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

export function Reservation() {
  const [date, setDate] = useState<Date>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset form after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
        setDate(undefined);
      }, 5000);
    }, 1500);
  };

  const timeSlots = [
    "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", 
    "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"
  ];

  return (
    <section id="reservation" className="py-24 md:py-32 scroll-mt-20 relative overflow-hidden">
      {/* Cinematic background accents */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] -z-10 rounded-full" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-amber-500/5 blur-[100px] -z-10 rounded-full" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-5/12 flex flex-col justify-center"
          >
            <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
              Book a Table
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Amankan <br className="hidden md:block" />
              Tempatmu.
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Baik untuk meeting santai, kencan, atau sekadar menikmati me-time. Beri tahu kami kapan kamu akan datang, dan meja terbaik akan siap menunggumu.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="mt-1 p-2 rounded-full bg-primary/10 text-primary mr-4">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg">Grup & Event</h4>
                  <p className="text-muted-foreground text-sm">Untuk reservasi lebih dari 10 orang, silakan hubungi kami via WhatsApp untuk penawaran khusus.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-7/12"
          >
            <Card className="bg-card/50 backdrop-blur-xl border border-border/50 shadow-2xl overflow-hidden relative">
              
              {isSuccess && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 z-50 bg-card/95 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center"
                  data-testid="reservation-success-overlay"
                >
                  <motion.div
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                  >
                    <CheckCircle2 className="w-20 h-20 text-green-500 mb-6 mx-auto" />
                  </motion.div>
                  <h3 className="font-serif text-3xl font-bold mb-2">Reservasi Berhasil!</h3>
                  <p className="text-muted-foreground">
                    Terima kasih. Kami telah mengirimkan konfirmasi detail reservasi ke nomor WhatsApp kamu. Sampai jumpa di Kopi Nusantara!
                  </p>
                </motion.div>
              )}

              <CardContent className="p-8 md:p-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground/80">Nama Lengkap</Label>
                      <Input id="name" required placeholder="John Doe" className="bg-background/50 border-border/50 focus:border-primary" data-testid="input-reserve-name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-foreground/80">Nomor HP / WhatsApp</Label>
                      <Input id="phone" type="tel" required placeholder="0812xxxxxx" className="bg-background/50 border-border/50 focus:border-primary" data-testid="input-reserve-phone" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label className="text-foreground/80">Tanggal</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full justify-start text-left font-normal bg-background/50 border-border/50 hover:bg-background/80 hover:text-foreground",
                              !date && "text-muted-foreground"
                            )}
                            data-testid="btn-reserve-date"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP") : <span>Pilih Tanggal</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 border-border/50">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            initialFocus
                            disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-foreground/80">Jam</Label>
                      <Select required>
                        <SelectTrigger className="bg-background/50 border-border/50" data-testid="select-reserve-time">
                          <Clock className="w-4 h-4 mr-2 text-muted-foreground" />
                          <SelectValue placeholder="Pilih Jam" />
                        </SelectTrigger>
                        <SelectContent className="border-border/50">
                          {timeSlots.map(time => (
                            <SelectItem key={time} value={time}>{time}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-foreground/80">Jumlah Orang</Label>
                      <Select required>
                        <SelectTrigger className="bg-background/50 border-border/50" data-testid="select-reserve-pax">
                          <Users className="w-4 h-4 mr-2 text-muted-foreground" />
                          <SelectValue placeholder="Berapa pax?" />
                        </SelectTrigger>
                        <SelectContent className="border-border/50">
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} {num === 1 ? 'Orang' : 'Orang'}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="requests" className="text-foreground/80">Special Requests (Opsional)</Label>
                    <div className="relative">
                      <MessageSquare className="absolute top-3 left-3 w-4 h-4 text-muted-foreground" />
                      <Textarea 
                        id="requests" 
                        placeholder="Ulang tahun, meeting, atau preferensi tempat duduk..." 
                        className="pl-10 min-h-[100px] bg-background/50 border-border/50 focus:border-primary resize-none"
                        data-testid="input-reserve-notes"
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-12 text-lg font-medium" 
                    disabled={isSubmitting || !date}
                    data-testid="btn-submit-reservation"
                  >
                    {isSubmitting ? 'Memproses...' : 'Konfirmasi Reservasi'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
