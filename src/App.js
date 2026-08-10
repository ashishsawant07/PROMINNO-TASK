import React from 'react';
import { 
  Navbar, 
  Hero, 
  WhyUs, 
  Stats, 
  Partners, 
  Blog, 
  Testimonials, 
  FAQ, 
  CTA, 
  Footer 
} from './components';

function App() {
  return (
    <div className="font-sans text-textMain bg-white w-full overflow-x-hidden selection:bg-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <WhyUs />
        <Stats />
        <Partners />
        <Blog />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
