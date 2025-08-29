import React from 'react';
// Make sure to import the Instagram icon
import { Facebook, Instagram, Youtube, Linkedin, Phone, Mail, MapPin, Clock } from 'lucide-react';
import inymart from '../assets/inymart.png'; // Ensure this path is correct

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0d0606] text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Column 1: Logo, Description & Socials */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 w-24">
              <img src={inymart} alt="Inymart Academy Logo" />
            </div>
            <p className="text-gray-300 leading-relaxed">
              With over 10 years of proven excellence, Trichy’s most trusted digital marketing training institute is here to transform your career. Learn in Tamil and get 100% placement support.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/inymart" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <Facebook className="w-5 h-5" />
                </div>
              </a>
              <a href="https://www.instagram.com/inymart_academy?igsh=NGo3YnluZmFldTFh" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <Instagram className="w-5 h-5" />
                </div>
              </a>
              <a href="https://www.youtube.com/@inymartinstituteofdigitall5852" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <Youtube className="w-5 h-5" />
                </div>
              </a>
              <a href="https://www.linkedin.com/company/inymart-institute-of-digital-learnings/?viewAsMember=true" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <Linkedin className="w-5 h-5" />
                </div>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('courses')}
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  Courses
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('testimonials')}
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  Success Stories
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('team')}
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  Our Team
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Courses */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Our Courses</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Complete Digital Marketing</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">SEO Specialist Course</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Social Media Marketing</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">PPC Advertising</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Content Marketing</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-orange-400 flex-shrink-0 mt-1" />
                <a href="tel:+918056553322" className="text-gray-300 hover:text-orange-400 transition-colors">
                  +91 80565 53322
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-orange-400 flex-shrink-0 mt-1" />
                <a href="mailto:inymart@gmail.com" className="text-gray-300 hover:text-orange-400 transition-colors">
                  inymart@gmail.com
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-400 flex-shrink-0 mt-1" />
                <p className="text-gray-300">
                  No.17, C3, 3rd Floor, Ayodhya Complex, Thennur High Road, Srinivasapuram, Tennur, Tiruchirappalli, Tamil Nadu 620017.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-orange-400 flex-shrink-0 mt-1" />
                <p className="text-gray-300">Mon - Fri: 10:00 AM - 6:30 PM</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 mt-12 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Inymart Academy. All Rights Reserved. | 
            <span className="text-orange-400"> Best Digital Marketing Course in Trichy, Tamil Nadu</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;