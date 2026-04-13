import { useEffect, useRef, useState } from 'react';
import { Zap, Smartphone, Map, ArrowRight, Package, Clock, Shield } from 'lucide-react';

const services = [
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'Get your packages delivered in 30 minutes or less. Our riders are always ready to deliver anything you need, anywhere in Abakaliki.',
    image: '/assets/service-fast-delivery.jpg',
    color: 'from-brand-red to-brand-red-dark'
  },
  {
    icon: Smartphone,
    title: 'Easy Booking',
    description: 'Request a delivery with just a few taps. Our user-friendly platform makes it simple to book and track your deliveries.',
    image: '/assets/service-easy-ordering.jpg',
    color: 'from-brand-yellow to-amber-500'
  },
  {
    icon: Map,
    title: 'Wide Coverage',
    description: 'We cover all of Abakaliki and surrounding areas. No matter where you are, we\'ve got you covered for all your delivery needs.',
    image: '/assets/service-wide-coverage.jpg',
    color: 'from-brand-red to-brand-yellow'
  }
];

const Services = () => {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 bg-brand-black overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-red/5 to-transparent" />

      <div className="relative w-full section-padding">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div
            className={`inline-flex items-center gap-2 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <div className="w-8 h-0.5 bg-brand-red" />
            <span className="text-brand-red font-semibold uppercase tracking-wider text-sm">Our Services</span>
            <div className="w-8 h-0.5 bg-brand-red" />
          </div>
          
          <h2
            className={`text-4xl sm:text-5xl font-bold text-white transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            What We <span className="text-brand-red">Offer</span>
          </h2>
          
          <p
            className={`text-white/70 max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            Experience the best logistics and delivery service in Abakaliki. 
            We deliver anything you need, anywhere in the city.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`group relative card-brand overflow-hidden transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                {/* Card Image */}
                <div className="relative h-48 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-60 z-10`} />
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-4 right-4 z-20 w-12 h-12 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-brand-red transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Learn More Link */}
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-brand-red font-medium text-sm group/link"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>

                {/* Hover Glow Effect */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`}
                />
                
                {/* Bottom Accent Line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </div>
            );
          })}
        </div>

        {/* Additional Features */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          {[
            { icon: Package, label: 'Any Package Size' },
            { icon: Clock, label: 'On-Time Delivery' },
            { icon: Shield, label: 'Secure Handling' },
            { icon: Map, label: 'City-Wide Coverage' },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center gap-3 p-4 bg-brand-card-bg rounded-2xl border border-white/5"
              >
                <div className="w-12 h-12 bg-brand-red/20 rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-brand-red" />
                </div>
                <span className="text-white/80 text-sm font-medium text-center">{item.label}</span>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-12 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <a href="#contact" className="btn-primary inline-flex items-center gap-2">
            <span>Request a Delivery</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
