import { useEffect, useRef, useState } from 'react';
import { 
  Bike, 
  Phone, 
  MapPin, 
  Mail,
  ArrowRight,
  Clock
} from 'lucide-react';

// Custom TikTok Icon since lucide doesn't have it
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Testimonials', href: '#testimonials' },
];

const supportLinks = [
  { name: 'FAQ', href: '#' },
  { name: 'Terms of Service', href: '#' },
  { name: 'Privacy Policy', href: '#' },
  { name: 'Contact Us', href: '#contact' },
];

const socialLinks = [
  { 
    name: 'TikTok', 
    href: 'https://www.tiktok.com/@chaw__chaww', 
    icon: TikTokIcon 
  },
  { 
    name: 'Instagram', 
    href: 'https://www.instagram.com/delivery_service_in_abakaliki', 
    icon: ({ className }: { className?: string }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    )
  },
  { 
    name: 'Facebook', 
    href: 'https://www.facebook.com/profile.php?id=61558825006157', 
    icon: ({ className }: { className?: string }) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    )
  },
];

const Footer = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
    setEmail('');
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative bg-brand-black overflow-hidden"
    >
      {/* Top Gradient Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-red to-transparent" />

      {/* CTA Section */}
      <div className="relative py-20 section-padding">
        <div
          className={`max-w-4xl mx-auto text-center space-y-6 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Ready to <span className="text-brand-red">Deliver?</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Experience the fastest delivery service in Abakaliki. Send us what you want, 
            and we'll deliver it anywhere in the city!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+2349079238981" className="btn-primary flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              <span>Call Now</span>
            </a>
            <a 
              href="mailto:chawlogistics@gmail.com"
              className="px-6 py-3 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative py-16 section-padding border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div
            className={`space-y-6 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <a href="#home" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-brand-red rounded-xl flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
                <Bike className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Chaw<span className="text-brand-red">Chaw</span>
              </span>
            </a>
            <p className="text-white/60 text-sm leading-relaxed">
              Fast. Reliable. Always-Ready. Your trusted logistics and delivery partner 
              in Abakaliki, delivering anything you need, anywhere in the city.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a 
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-brand-card-bg rounded-xl flex items-center justify-center text-white/60 hover:text-brand-yellow hover:bg-white/5 transition-all duration-300"
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <h3 className="text-white font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-white/60 hover:text-brand-red transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div
            className={`space-y-6 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <h3 className="text-white font-semibold text-lg">Support</h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-white/60 hover:text-brand-red transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div
            className={`space-y-6 transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <h3 className="text-white font-semibold text-lg">Contact Us</h3>
            <div className="space-y-4">
              <a 
                href="tel:+2349079238981"
                className="flex items-center gap-3 text-white/60 hover:text-brand-red transition-colors duration-300"
              >
                <Phone className="w-5 h-5" />
                <span className="text-sm">+234 907 923 8981</span>
              </a>
              <a 
                href="mailto:chawlogistics@gmail.com"
                className="flex items-center gap-3 text-white/60 hover:text-brand-red transition-colors duration-300"
              >
                <Mail className="w-5 h-5" />
                <span className="text-sm">chawlogistics@gmail.com</span>
              </a>
              <div className="flex items-start gap-3 text-white/60">
                <MapPin className="w-5 h-5 mt-0.5" />
                <span className="text-sm">No. 7 Ojiowere Street, Abakaliki, Ebonyi State</span>
              </div>
              <div className="flex items-center gap-3 text-white/60">
                <Clock className="w-5 h-5" />
                <span className="text-sm">Open 24/7</span>
              </div>
            </div>

            {/* Newsletter */}
            <form onSubmit={handleSubmit} className="pt-4">
              <p className="text-white font-medium text-sm mb-3">Subscribe to our newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-brand-card-bg border border-white/10 rounded-xl px-4 py-2 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-brand-red transition-colors"
                  required
                />
                <button 
                  type="submit"
                  className="bg-brand-red hover:bg-brand-red-dark text-white p-2 rounded-xl transition-colors duration-300"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative py-6 section-padding border-t border-white/10">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Chaw Chaw Logistics. All rights reserved.
          </p>
          <p className="text-white/40 text-sm">
            Designed with <span className="text-brand-red">♥</span> in Abakaliki
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
