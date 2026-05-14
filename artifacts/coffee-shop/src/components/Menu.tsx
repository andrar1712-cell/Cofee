import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

type Category = 'Coffee' | 'Non Coffee' | 'Dessert' | 'Snack';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  isBestSeller?: boolean;
  category: Category;
}

const menuItems: MenuItem[] = [
  // Coffee
  { id: 'c1', name: 'Es Kopi Susu Aren', description: 'Espresso blend, fresh milk, dan gula aren organik pilihan.', price: 35000, rating: 4.9, isBestSeller: true, category: 'Coffee' },
  { id: 'c2', name: 'Manual Brew V60', description: 'Single origin beans diseduh dengan metode V60 untuk clean cup.', price: 45000, rating: 4.8, category: 'Coffee' },
  { id: 'c3', name: 'Caramel Macchiato', description: 'Espresso, steamed milk, vanilla syrup, dan caramel drizzle.', price: 42000, rating: 4.7, category: 'Coffee' },
  { id: 'c4', name: 'Kopi Susu Gula Semut', description: 'Signature iced coffee dengan sentuhan gula semut tradisional.', price: 38000, rating: 4.8, isBestSeller: true, category: 'Coffee' },
  { id: 'c5', name: 'Cafe Latte', description: 'Double ristretto dipadukan dengan silky steamed milk.', price: 40000, rating: 4.6, category: 'Coffee' },
  { id: 'c6', name: 'Americano', description: 'Espresso blend khas Nusantara dengan sentuhan air panas.', price: 30000, rating: 4.7, category: 'Coffee' },
  { id: 'c7', name: 'Mochaccino', description: 'Paduan sempurna espresso, cokelat premium, dan susu.', price: 45000, rating: 4.5, category: 'Coffee' },
  
  // Non Coffee
  { id: 'n1', name: 'Signature Matcha Latte', description: 'Premium Uji matcha dengan susu segar dan sedikit pemanis.', price: 45000, rating: 4.9, isBestSeller: true, category: 'Non Coffee' },
  { id: 'n2', name: 'Artisan Chocolate', description: 'Cokelat hitam premium diseduh dengan susu panas.', price: 42000, rating: 4.8, category: 'Non Coffee' },
  { id: 'n3', name: 'Lychee Yakult Breeze', description: 'Mocktail segar dengan campuran leci, yakult, dan daun mint.', price: 38000, rating: 4.7, category: 'Non Coffee' },
  { id: 'n4', name: 'Earl Grey Tea', description: 'Teh hitam klasik dengan sentuhan aroma bergamot.', price: 30000, rating: 4.5, category: 'Non Coffee' },
  { id: 'n5', name: 'Red Velvet Latte', description: 'Minuman creamy dengan rasa kue red velvet klasik.', price: 40000, rating: 4.6, category: 'Non Coffee' },
  { id: 'n6', name: 'Taro Latte', description: 'Ekstrak talas asli dipadukan dengan susu kental manis.', price: 40000, rating: 4.7, category: 'Non Coffee' },

  // Dessert
  { id: 'd1', name: 'Burnt Cheesecake', description: 'Basque burnt cheesecake dengan bagian tengah yang lumer.', price: 55000, rating: 4.9, isBestSeller: true, category: 'Dessert' },
  { id: 'd2', name: 'Classic Tiramisu', description: 'Layer mascarpone cream dan ladyfingers yang dicelup kopi.', price: 60000, rating: 4.8, category: 'Dessert' },
  { id: 'd3', name: 'Klepon Cake', description: 'Kue rasa pandan dengan isian unti kelapa gula merah.', price: 45000, rating: 4.7, category: 'Dessert' },
  { id: 'd4', name: 'Fudgy Brownie', description: 'Brownies cokelat pekat dengan tekstur fudgy dan kacang almond.', price: 40000, rating: 4.8, category: 'Dessert' },
  { id: 'd5', name: 'Lemon Meringue Tart', description: 'Tart segar dengan isian curd lemon dan meringue manis.', price: 48000, rating: 4.6, category: 'Dessert' },
  { id: 'd6', name: 'Croffle Pandan', description: 'Croissant waffle renyah dengan siraman saus pandan.', price: 35000, rating: 4.7, category: 'Dessert' },

  // Snack
  { id: 's1', name: 'Truffle Fries', description: 'Kentang goreng renyah dengan minyak truffle dan keju parmesan.', price: 45000, rating: 4.8, isBestSeller: true, category: 'Snack' },
  { id: 's2', name: 'Singkong Goreng Keju', description: 'Singkong empuk digoreng renyah dengan taburan keju melimpah.', price: 35000, rating: 4.7, category: 'Snack' },
  { id: 's3', name: 'Mix Platter', description: 'Kombinasi sosis, kentang, chicken wings, dan onion rings.', price: 65000, rating: 4.6, category: 'Snack' },
  { id: 's4', name: 'Cireng Salju Bumbu Rujak', description: 'Cireng kenyal dengan cocolan bumbu rujak pedas manis.', price: 30000, rating: 4.9, category: 'Snack' },
  { id: 's5', name: 'Chicken Popcorn', description: 'Potongan ayam dada digoreng tepung renyah dengan saus tartar.', price: 40000, rating: 4.5, category: 'Snack' },
  { id: 's6', name: 'Nachos Bolognese', description: 'Keripik jagung dengan saus daging sapi cincang dan saus keju.', price: 50000, rating: 4.8, category: 'Snack' },
];

const formatRupiah = (price: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);
};

export function Menu() {
  const [activeTab, setActiveTab] = useState<Category>('Coffee');

  return (
    <section id="menu" className="py-24 md:py-32 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
            Our Menu
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Dibuat dengan Passion
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Jelajahi kurasi menu kami. Dari signature coffee yang membangkitkan semangat hingga hidangan penutup yang memanjakan lidah.
          </p>
        </div>

        <Tabs defaultValue="Coffee" onValueChange={(v) => setActiveTab(v as Category)} className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="bg-card/50 backdrop-blur-md border border-border/50 h-auto p-1.5 rounded-full overflow-x-auto w-full md:w-auto flex flex-nowrap hide-scrollbar">
              {['Coffee', 'Non Coffee', 'Dessert', 'Snack'].map((cat) => (
                <TabsTrigger 
                  key={cat} 
                  value={cat}
                  className="rounded-full px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-medium whitespace-nowrap"
                  data-testid={`tab-${cat.toLowerCase().replace(' ', '-')}`}
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <div className="min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {menuItems.filter(item => item.category === activeTab).map((item) => (
                    <motion.div 
                      key={item.id}
                      whileHover={{ scale: 1.02 }}
                      className="group p-6 rounded-2xl bg-gradient-to-b from-card/80 to-card/20 border border-border/40 hover:border-primary/30 transition-all duration-300 relative overflow-hidden"
                      data-testid={`menu-item-${item.id}`}
                    >
                      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                      
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1 pr-4">
                          <h3 className="font-serif font-bold text-xl mb-1 group-hover:text-primary transition-colors">{item.name}</h3>
                          {item.isBestSeller && (
                            <Badge variant="secondary" className="bg-amber-500/20 text-amber-500 hover:bg-amber-500/30 border-none px-2 py-0.5 mt-1">
                              BEST SELLER
                            </Badge>
                          )}
                        </div>
                        <div className="font-medium text-lg text-primary whitespace-nowrap">
                          {formatRupiah(item.price)}
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {item.description}
                      </p>
                      
                      <div className="flex items-center text-sm font-medium">
                        <span className="text-yellow-500 mr-1">★</span>
                        <span>{item.rating}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Tabs>
      </div>
    </section>
  );
}
