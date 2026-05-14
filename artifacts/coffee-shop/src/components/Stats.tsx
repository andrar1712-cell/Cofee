import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { id: 1, label: 'Customers', value: 10000, suffix: '+', displayValue: '10K+' },
  { id: 2, label: 'Coffee Variants', value: 50, suffix: '+', displayValue: '50+' },
  { id: 3, label: 'Rating', value: 4.9, suffix: '★', displayValue: '4.9★', isFloat: true },
  { id: 4, label: 'Years Experience', value: 5, suffix: '', displayValue: '5' },
];

function AnimatedCounter({ value, suffix, isFloat, duration = 2 }: { value: number, suffix: string, isFloat?: boolean, duration?: number }) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      const totalSteps = 60;
      const stepTime = Math.abs(Math.floor((duration * 1000) / totalSteps));
      const increment = end / totalSteps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [value, inView, duration]);

  const displayCount = isFloat ? count.toFixed(1) : Math.floor(count);

  return (
    <span ref={nodeRef} className="font-serif text-4xl md:text-5xl font-bold text-primary">
      {displayCount}{suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative -mt-20 z-20 py-10 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl p-8 shadow-xl"
        >
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 divide-x-0 md:divide-x divide-border/20">
            {stats.map((stat, index) => (
              <motion.div 
                key={stat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col items-center justify-center text-center px-4"
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} isFloat={stat.isFloat} />
                <span className="mt-2 text-sm font-medium tracking-wider text-muted-foreground uppercase">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
