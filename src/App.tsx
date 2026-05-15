import Navbar from './components/Navbar';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css'

function App() {
  return (
    <>
    <Navbar />
        <section id="About">
          <About />
        </section>

        <section id="Projects">
          <Projects />
        </section>

        <section id="Contact">
          <Contact />
        </section>
    
    <Footer />
   
    </>
  );
}

export default App;
