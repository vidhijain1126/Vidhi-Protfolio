import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import DigitalSolutions from '../components/DigitalSolutions';
import Achievements from '../components/Achievements';
import Contact from '../components/Contact';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <DigitalSolutions />
      {/* Projects and Experience removed from homepage */}
      <Achievements />
      <Contact />
    </>
  );
};

export default Home;


