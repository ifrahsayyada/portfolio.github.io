

import React from 'react';
import './App.css';

import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Hero from './screens/Hero';

import About from './screens/About';
import Projects from './screens/Projects';
import Skills from './screens/Skills';
import Contact from './screens/Contact';

function App() {
  const [theme, setTheme] = React.useState('dark');

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  return (
    <div className={`App min-vh-100 d-flex flex-column ${theme === 'dark' ? 'bg-dark text-white' : 'bg-light text-dark'}`}>
      <NavBar theme={theme} toggleTheme={toggleTheme} />
      <main className="flex-grow-1">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
