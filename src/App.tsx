import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Stats from './sections/Stats';
import Testimonials from './sections/Testimonials';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-black">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Services />
        <Stats />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
