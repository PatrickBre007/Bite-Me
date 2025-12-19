import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import HowWeWork from './components/HowWeWork';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import './App.css';

function App() {
  useEffect(() => {
    // Previeni il browser dal ripristinare la posizione di scroll
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    // Porta sempre in cima alla pagina
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Menu />
      <About />
      <HowWeWork />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
