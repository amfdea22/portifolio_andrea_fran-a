import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import { navItems } from "./data/portfolio";
import { useReveal } from "./hooks/useReveal";
import { useScrollSpy } from "./hooks/useScrollSpy";

const sectionIds = navItems.map(([, id]) => id);

function App() {
  const activeId = useScrollSpy(sectionIds);
  useReveal();

  return (
    <div className="site-shell">
      <Header activeId={activeId} />
      <main id="conteudo-principal">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
