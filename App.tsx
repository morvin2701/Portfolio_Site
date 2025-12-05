// Removed direct React import as it's not needed with the new JSX transform
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Specialization from './components/Specialization';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#030014] min-h-screen text-white selection:bg-brand-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Specialization />
        <Projects />
        <Skills />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;