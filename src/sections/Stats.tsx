import { useEffect, useRef, useState } from 'react';
import { Package, Users, Star, Bike } from 'lucide-react';

const stats = [
  {
    icon: Package,
    value: 5000,
    suffix: '+',
    label: 'Orders Delivered',
    color: 'text-brand-red'
  },
  {
    icon: Users,
    value: 50,
    suffix: '+',
    label: 'Active Riders',
    color: 'text-brand-yellow'
  },
  {
    icon: Star,
    value: 99,
    suffix: '%',
    label: 'Satisfaction Rate',
    color: 'text-brand-red'
  },
  {
    icon: Bike,
    value: 24,
    suffix: '/7',
    label: 'Service Hours',
    color: 'text-brand-yellow'
  }
];

const AnimatedCounter = ({ 
  value, 
  suffix, 
  isVisible 
}: { 
  value: number; 
  suffix: string; 
  isVisible: boolean;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, isVisible]);

  return (
    <span className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const Stats = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 bg-brand-black overflow-hidden"
    >
      {/* Background Split */}
      <div className="absolute inset-0">
        <div className="absolute inset-y-0 left-0 w-1/2 bg-brand-black" />
        <div className="absolute inset-y-0 right-0 w-1/2 bg-brand-red/10" />
      </div>

      {/* Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-red to-transparent" />

      <div className="relative w-full section-padding">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`text-center space-y-3 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Icon */}
                <div className="flex justify-center">
                  <div className="w-14 h-14 bg-brand-card-bg rounded-2xl flex items-center justify-center border border-white/10">
                    <Icon className={`w-7 h-7 ${stat.color}`} />
                  </div>
                </div>

                {/* Value */}
                <div className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white">
                  <AnimatedCounter 
                    value={stat.value} 
                    suffix={stat.suffix} 
                    isVisible={isVisible} 
                  />
                </div>

                {/* Label */}
                <p className="text-white/60 text-sm sm:text-base font-medium">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Gradient Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-red to-transparent" />
    </section>
  );
};

export default Stats;
