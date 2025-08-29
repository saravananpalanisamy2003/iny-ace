import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import AboutSection from './components/sections/AboutSection';
import CoursesSection from './components/sections/CoursesSection';
import CertificationsSection from "./components/sections/CertificationSection";
import TeamSection from './components/sections/TeamSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import ContactSection from './components/sections/ContactSection';
import StudentForm from './components/pages/StudentForm';
import MastersDigitalMarketing from './components/pages/MastersDigitalMarketing';
import DiplomaDigitalMarketing from './components/pages/DiplomaDigitalMarketing';
import Workshop from './components/pages/Workshop';
import Internship from './components/pages/Internship';
import AgenticAI from './components/pages/AgenticAI';
import About from './components/pages/About';
import Contact from './components/pages/Contact';
import Blog from './components/pages/Blog';
import Testimonials from './components/pages/Testimonials';

// Home Page Component
function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        <div id="home">
          <HeroSection />
        </div>
        
        <TeamSection />
        <TestimonialsSection />
        <AboutSection />
        <CertificationsSection />
        
        <CoursesSection />
        
        
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router basename='/new'>
      <Routes>
        <Route path="/" element={<HomePage />} />
        
        {/* Direct pages — each will now import & render Header internally */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/student-application" element={<StudentForm />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/masters-digital-marketing" element={<MastersDigitalMarketing />} />
        <Route path="/diploma-digital-marketing" element={<DiplomaDigitalMarketing />} />
        <Route path="/workshop" element={<Workshop />} />
        <Route path="/internship" element={<Internship />} />
        <Route path="/agentic-ai" element={<AgenticAI />} />
      </Routes>
    </Router>
  );
}

export default App;
