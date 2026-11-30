
import { useState } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";

import About from "./sections/About";
import Resume from "./sections/Resume";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import { AnimatePresence, motion } from "framer-motion";

function App() {
  const [theme, setTheme] = useState("dark");
  const [activeSection, setActiveSection] = useState("about");

  const sections = {
    about: <About />,
    resume: <Resume />,
    skills: <Skills />,
    projects: <Projects />,
    contact: <Contact />,
  };

  return (
    <div className={`app ${theme}`}>
      <Sidebar />

      <main className="main-content">
        <Navbar
          activeSection={activeSection}
          onNavigate={setActiveSection}
        />

        <ThemeToggle theme={theme} setTheme={setTheme} />

        <div className="sections-container">
  <AnimatePresence mode="wait">
    <motion.section
      key={activeSection}
      className="active-section"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {sections[activeSection]}
    </motion.section>
  </AnimatePresence>
</div>
      </main>
    </div>
  );
}

export default App;
