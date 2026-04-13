import { useEffect, useRef, useState } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Chinedu Okonkwo',
    role: 'Business Owner',
    avatar: '/assets/avatar-1.jpg',
    rating: 5,
    text: 'Chaw Chaw never disappoints! My packages always arrive on time and in perfect condition. The riders are polite and professional. Best delivery service in Abakaliki!'
  },
  {
    name: 'Amara Nwosu',
    role: 'Regular Customer',
    avatar: '/assets/avatar-2.jpg',
    rating: 5,
    text: 'I love how easy it is to book a delivery. The service is simple to use and they handle everything with care. Highly recommend for all your delivery needs!'
  },
  {
    name: 'Emeka Okafor',
    role: 'Shop Owner',
    avatar: '/assets/avatar-3.jpg',
    rating: 5,
    text: 'As a business owner, partnering with Chaw Chaw has helped me deliver products to my customers quickly. Their service is reliable and professional.'
  },
  {
    name: 'Chinedu Okonkwo',
    role: 'Business Owner',
    avatar: '/assets/avatar-1.jpg',
    rating: 5,
    text: 'Chaw Chaw never disappoints! My packages always arrive on time and in perfect condition. The riders are polite and professional. Best delivery service in Abakaliki!'
  },
  {
    name: 'Amara Nwosu',
    role: 'Regular Customer',
    avatar: '/assets/avatar-2.jpg',
    rating: 5,
    text: 'I love how easy it is to book a delivery. The service is simple to use and they handle everything with care. Highly recommend for all your delivery needs!'
  },
  {
    name: 'Emeka Okafor',
    role: 'Shop Owner',
    avatar: '/assets/avatar-3.jpg',
    rating: 5,
    text: 'As a business owner, partnering with Chaw Chaw has helped me deliver products to my customers quickly. Their service is reliable and professional.'
  }
];

const TestimonialCard = ({ testimonial }: { testimonial: typeof testimonials[0] }) => {
  return (
    <div className="flex-shrink-0 w-[350px] sm:w-[400px] card-brand p-6 mx-3 group hover:shadow-card-hover transition-all duration-500">
      {/* Quote Icon */}
      <div className="mb-4">
        <Quote className="w-8 h-8 text-brand-red/40" />
      </div>

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-brand-yellow text-brand-yellow" />
        ))}
      </div>

      {/* Text */}
      <p className="text-white/80 text-sm leading-relaxed mb-6">
        "{testimonial.text}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover border-2 border-brand-red/30"
        />
        <div>
          <p className="text-white font-semibold">{testimonial.name}</p>
          <p className="text-white/50 text-sm">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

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
      id="testimonials"
      ref={sectionRef}
      className="relative py-24 bg-brand-black overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-red/5 via-transparent to-brand-red/5" />

      <div className="relative">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4 section-padding">
          <div
            className={`inline-flex items-center gap-2 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <div className="w-8 h-0.5 bg-brand-red" />
            <span className="text-brand-red font-semibold uppercase tracking-wider text-sm">Testimonials</span>
            <div className="w-8 h-0.5 bg-brand-red" />
          </div>
          
          <h2
            className={`text-4xl sm:text-5xl font-bold text-white transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            What Our <span className="text-brand-red">Customers</span> Say
          </h2>
          
          <p
            className={`text-white/70 max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            Don't just take our word for it. Here's what our happy customers have to say about our delivery service.
          </p>
        </div>

        {/* Marquee Container */}
        <div
          className={`relative transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Gradient Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-brand-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-brand-black to-transparent z-10 pointer-events-none" />

          {/* Scrolling Track */}
          <div
            className={`flex ${isPaused ? '' : 'animate-marquee'}`}
            style={{
              animationPlayState: isPaused ? 'paused' : 'running',
              width: 'fit-content'
            }}
          >
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>

        {/* Rating Summary */}
        <div
          className={`text-center mt-16 section-padding transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <div className="inline-flex items-center gap-4 bg-brand-card-bg rounded-2xl px-8 py-4 border border-white/10">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-brand-yellow text-brand-yellow" />
              ))}
            </div>
            <div className="text-left">
              <p className="text-white font-bold">4.9/5.0</p>
              <p className="text-white/60 text-sm">Based on 500+ reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
