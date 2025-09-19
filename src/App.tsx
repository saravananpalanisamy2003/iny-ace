import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import AboutSection from './components/sections/AboutSection';
import CoursesSection from './components/sections/CoursesSection';
import CertificationsSection from './components/sections/CertificationSection';
import TeamSection from './components/sections/TeamSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import ContactSection from './components/sections/ContactSection';
import StudentForm from './components/pages/StudentForm';
import MastersDigitalMarketing from './components/pages/MastersDigitalMarketing';
import DiplomaDigitalMarketing from './components/pages/DiplomaDigitalMarketing';
import Workshop from './components/pages/Workshop';
import Internship from './components/pages/Internship';
import AgenticAI from './components/pages/AgenticAI';
import Thanjavur from './components/pages/Thanjavur.tsx';
import About from './components/pages/About';
import HeroFAQ from './components/HeroFAQ';
import Contact from './components/pages/Contact';
import Blog from './components/pages/Blog';
import Madurai from './components/pages/Madurai';
import Testimonials from './components/pages/Testimonials';
import { PopupProvider, PopupForm, usePopup } from './components/pages/PopupSolution';

// Home Page Component
function HomePage() {
  const { isPopupOpen, closePopup } = usePopup(); // Access popup context

  return (
    <div className="min-h-screen bg-white">
      <main>
        <div id="home">
          <HeroSection />
        </div>
        <TeamSection />
        <TestimonialsSection />
        <AboutSection />
        {/* <CertificationsSection /> */}
        <CoursesSection />
        <ContactSection />
        <HeroFAQ/>
      </main>
      <Footer />
      <PopupForm isOpen={isPopupOpen} onClose={closePopup} />
    </div>
  );
}

function App() {
  return (
    <PopupProvider>
      <Router basename='/'>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/madurai" element={<Madurai />} />
          <Route path="/thanjavur" element={<Thanjavur />} />
          <Route path="/student-application" element={<StudentForm />} />
          <Route path="/community" element={<Testimonials />} />
          <Route path="/digital-marketing-course-in-trichy" element={<MastersDigitalMarketing />} />
          <Route path="/social-media-marketing-course-in-trichy" element={<DiplomaDigitalMarketing />} />
          <Route path="/workshop" element={<Workshop />} />
          <Route path="/internship" element={<Internship />} />
          <Route path="/agentic-ai" element={<AgenticAI />} />
        </Routes>
      </Router>
    </PopupProvider>
  );
}

export default App;