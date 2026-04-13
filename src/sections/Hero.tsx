import { useEffect, useRef } from 'react';
import { ArrowRight, Zap, MapPin, Clock } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const riderRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (riderRef.current) {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        const x = (clientX / innerWidth - 0.5) * 10;
        const y = (clientY / innerHeight - 0.5) * 10;
        riderRef.current.style.transform = `translate(${x}px, ${y}px) rotateY(${x}deg) rotateX(${-y}deg)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-brand-black"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-red/20 via-brand-black to-brand-red-dark/30" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Speed Lines */}
        <svg className="absolute top-1/4 left-0 w-full h-32 opacity-20" viewBox="0 0 1200 100">
          <line x1="0" y1="50" x2="1200" y2="50" stroke="#DC2626" strokeWidth="2" strokeDasharray="20 40">
            <animate attributeName="stroke-dashoffset" from="0" to="60" dur="1s" repeatCount="indefinite" />
          </line>
          <line x1="0" y1="70" x2="1200" y2="70" stroke="#FACC15" strokeWidth="1" strokeDasharray="15 30">
            <animate attributeName="stroke-dashoffset" from="0" to="45" dur="0.8s" repeatCount="indefinite" />
          </line>
        </svg>
        
        {/* Floating Lightning Bolts */}
        <Zap className="absolute top-20 left-[10%] w-8 h-8 text-brand-yellow animate-pulse" />
        <Zap className="absolute top-40 right-[15%] w-6 h-6 text-brand-red animate-pulse animation-delay-300" />
        <Zap className="absolute bottom-40 left-[20%] w-10 h-10 text-brand-yellow animate-pulse animation-delay-500" />
        
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-red/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-brand-yellow/10 rounded-full blur-[80px] animate-pulse animation-delay-300" />
      </div>

      <div className="relative w-full section-padding py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-brand-red/20 border border-brand-red/30 rounded-full px-4 py-2 animate-fade-in">
              <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
              <span className="text-sm font-medium text-white/90">Fast Delivery in Abakaliki</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-white leading-none">
                <span className="block animate-slide-up">Chaw</span>
                <span className="block text-brand-red animate-slide-up animation-delay-100">Chaw</span>
              </h1>
              <p className="text-xl sm:text-2xl text-brand-yellow font-semibold animate-slide-up animation-delay-200">
                Fast. Reliable. Always-Ready.
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-white/70 max-w-lg mx-auto lg:mx-0 animate-slide-up animation-delay-300">
              Fast Like Thunder. Sure Like Chaw Chaw! Request anything and we'll deliver it 
              anywhere in Abakaliki. Your custom delivery service for all your needs.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up animation-delay-400">
              <a
                href="#contact"
                className="btn-primary flex items-center justify-center gap-2 group"
              >
                <span>Request Delivery Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#services"
                className="px-6 py-3 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Learn More</span>
              </a>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start pt-4 animate-slide-up animation-delay-500">
              <div className="flex items-center gap-2 text-white/60">
                <Clock className="w-5 h-5 text-brand-red" />
                <span className="text-sm">30 min delivery</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <MapPin className="w-5 h-5 text-brand-red" />
                <span className="text-sm">City-wide coverage</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <Zap className="w-5 h-5 text-brand-yellow" />
                <span className="text-sm">Live tracking</span>
              </div>
            </div>
          </div>

          {/* Right Content - Rider Image */}
          <div className="relative flex justify-center lg:justify-end perspective-1000">
            <div
              ref={riderRef}
              className="relative transition-transform duration-200 ease-out"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Glow Effect Behind Rider */}
              <div className="absolute inset-0 bg-brand-red/30 rounded-full blur-[60px] scale-75" />
              
              {/* Rider Image */}
              <img
                src="/assets/hero-rider.png"
                alt="Chaw Chaw Delivery Rider"
                className="relative z-10 w-full max-w-md lg:max-w-lg xl:max-w-xl drop-shadow-2xl animate-float"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-brand-card-bg border border-white/10 rounded-2xl px-6 py-3 shadow-card animate-bounce-in animation-delay-500">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">Fast Delivery</p>
                    <p className="text-white/60 text-sm">Guaranteed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-black to-transparent" />
    </section>
  );
};

export default Hero;
