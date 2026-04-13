import { useEffect, useRef, useState } from 'react';
import { Phone, MapPin, Mail, Package, Clock, Shield } from 'lucide-react';

const About = () => {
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
      id="about"
      ref={sectionRef}
      className="relative py-24 bg-brand-black overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative w-full section-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual Content */}
          <div className="relative h-[500px] hidden lg:block">
            {/* Main Delivery Box */}
            <div
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-card-bg rounded-3xl border border-white/10 flex items-center justify-center transition-all duration-1000 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
              style={{ animation: 'float 4s ease-in-out infinite' }}
            >
              <Package className="w-32 h-32 text-brand-red" />
            </div>

            {/* Floating Icons */}
            <div
              className={`absolute top-10 right-10 w-20 h-20 bg-brand-red/20 rounded-2xl flex items-center justify-center transition-all duration-1000 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ animation: 'float 3.5s ease-in-out infinite 0.5s' }}
            >
              <Clock className="w-10 h-10 text-brand-red" />
            </div>

            <div
              className={`absolute bottom-20 left-10 w-20 h-20 bg-brand-yellow/20 rounded-2xl flex items-center justify-center transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ animation: 'float 4.5s ease-in-out infinite 1s' }}
            >
              <Shield className="w-10 h-10 text-brand-yellow" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-brand-red/10 rounded-full blur-[60px]" />
          </div>

          {/* Right - Content */}
          <div className="space-y-8">
            {/* Section Label */}
            <div
              className={`inline-flex items-center gap-2 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <div className="w-8 h-0.5 bg-brand-red" />
              <span className="text-brand-red font-semibold uppercase tracking-wider text-sm">About Us</span>
            </div>

            {/* Heading */}
            <h2
              className={`text-4xl sm:text-5xl font-bold text-white leading-tight transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              Your Trusted{' '}
              <span className="text-brand-red">Delivery Partner</span>
            </h2>

            {/* Description */}
            <div
              className={`space-y-4 transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <p className="text-lg text-white/70">
                Skip the rush! Chaw Chaw got you covered! We are Abakaliki's premier 
                logistics and delivery service. Send us what you want, we deliver it 
                anywhere in the city.
              </p>
              <p className="text-white/70">
                Fast Delivery. Reliable Service. We handle packages, documents, groceries, 
                and anything you need delivered. Let's get your items where they need to go!
              </p>
            </div>

            {/* Features */}
            <div
              className={`grid grid-cols-2 gap-4 transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              {[
                'Same-Day Delivery',
                'Affordable Rates',
                'Package Insurance',
                'Real-time Tracking'
              ].map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-white/80"
                >
                  <div className="w-2 h-2 bg-brand-yellow rounded-full" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>

            {/* Contact Info */}
            <div
              className={`space-y-3 pt-4 transition-all duration-700 delay-400 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <p className="text-white font-semibold">Contact Us:</p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="tel:+2349079238981"
                  className="flex items-center gap-2 text-white/70 hover:text-brand-red transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">+234 907 923 8981</span>
                </a>
                <a
                  href="mailto:chawlogistics@gmail.com"
                  className="flex items-center gap-2 text-white/70 hover:text-brand-red transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">chawlogistics@gmail.com</span>
                </a>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">No. 7 Ojiowere Street, Abakaliki, Ebonyi State</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
