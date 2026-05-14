import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Stats } from '@/components/Stats';
import { About } from '@/components/About';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { Menu } from '@/components/Menu';
import { Gallery } from '@/components/Gallery';
import { Events } from '@/components/Events';
import { PromoBanner } from '@/components/PromoBanner';
import { Testimonials } from '@/components/Testimonials';
import { Reservation } from '@/components/Reservation';
import { Location } from '@/components/Location';
import { Footer } from '@/components/Footer';
import { LoadingScreen } from '@/components/LoadingScreen';
import { CustomCursor } from '@/components/CustomCursor';

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-background text-foreground overflow-x-hidden">
      <CustomCursor />
      <LoadingScreen />
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <WhyChooseUs />
      <Menu />
      <PromoBanner />
      <Gallery />
      <Events />
      <Testimonials />
      <Reservation />
      <Location />
      <Footer />
    </main>
  );
}
