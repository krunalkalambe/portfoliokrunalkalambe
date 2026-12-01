import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">

      <Navbar />

      <main>

        <Home />

        <About />

        <Skills />

        <Projects />

        <Contact />

      </main>

      <Footer />

    </div>
  );
}

export default App;