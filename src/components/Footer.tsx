import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Linkedin, Phone, Mail, MapPin, Clock } from 'lucide-react';
import inymart from '../assets/inymart.png';

const Footer = () => {
  const navigate = useNavigate();

  const navigateToSection = (route: string) => {
    navigate(route);
  };

  return (
    <footer className="bg-gradient-to-b from-[#1a0e0e] to-[#0d0606] text-white relative overflow-hidden">
      {/* Glowing Top Border Only */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-orange-500 shadow-[0_0_15px_2px_rgba(255,87,34,0.8)]"></div>

      <div className="max-w-7xl mx-auto px-4 py-10 relative z-10">
        <div className="grid md:grid-cols-3 lg:grid-cols-3 gap-12">
          {/* Column 1: Logo, Description & Socials */}
          <div className="space-y-6">
            <div className="flex items-center space-x-4 w-36">
              <img src={inymart} alt="Inymart Academy Logo" className="w-full h-auto" />
            </div>
            <p className="text-gray-300 leading-relaxed text-sm md:text-base">
              With over 10+ years of proven excellence, Trichy's most trusted digital marketing training institute is here to transform your career. Learn in Tamil and get 100% placement support.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/inymart" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-orange-500 transition-all transform hover:scale-110 duration-300">
                  <Facebook className="w-5 h-5" />
                </div>
              </a>
              <a href="https://www.instagram.com/inymart_academy?igsh=NGo3YnluZmFldTFh" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-orange-500 transition-all transform hover:scale-110 duration-300">
                  <Instagram className="w-5 h-5" />
                </div>
              </a>
              <a href="https://www.youtube.com/@inymartinstituteofdigitall5852" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-orange-500 transition-all transform hover:scale-110 duration-300">
                  <Youtube className="w-5 h-5" />
                </div>
              </a>
              <a href="https://www.linkedin.com/company/inymart-institute-of-digital-learnings/?viewAsMember=true" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-orange-500 transition-all transform hover:scale-110 duration-300">
                  <Linkedin className="w-5 h-5" />
                </div>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-orange-400">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <button
                  onClick={() => navigateToSection('/digital-marketing-course-in-trichy')}
                  className="text-gray-300 hover:text-orange-400 transition-colors text-sm md:text-base"
                >
                  Master's in Digital Marketing
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToSection('/social-media-marketing-course-in-trichy')}
                  className="text-gray-300 hover:text-orange-400 transition-colors text-sm md:text-base"
                >
                  Diploma in Social Media Marketing
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToSection('/workshop')}
                  className="text-gray-300 hover:text-orange-400 transition-colors text-sm md:text-base"
                >
                  Workshop
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToSection('/internship')}
                  className="text-gray-300 hover:text-orange-400 transition-colors text-sm md:text-base"
                >
                  Internship
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToSection('/community')}
                  className="text-gray-300 hover:text-orange-400 transition-colors text-sm md:text-base"
                >
                  Community
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToSection('/contact')}
                  className="text-gray-300 hover:text-orange-400 transition-colors text-sm md:text-base"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-orange-400">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-orange-400 flex-shrink-0 mt-1" />
                <a href="tel:+918056553322" className="text-gray-300 hover:text-orange-400 transition-colors text-sm md:text-base">
                  +91 80565 53322
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-orange-400 flex-shrink-0 mt-1" />
                <a href="mailto:digitalmarketing@inymart.in" className="text-gray-300 hover:text-orange-400 transition-colors text-sm md:text-base">
                  digitalmarketing@inymart.in
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-400 flex-shrink-0 mt-1" />
                <p className="text-gray-300 text-sm md:text-base">
                  No.17, C3, 3rd Floor, Ayodhya Complex, Thennur High Road, Srinivasapuram, Tennur, Tiruchirappalli, Tamil Nadu 620017.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-orange-400 flex-shrink-0 mt-1" />
                <p className="text-gray-300 text-sm md:text-base">Mon - Sat: 10:00 AM - 6:30 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-orange-500/20 mt-12 pt-6 text-center">
          <p className="text-gray-400 text-sm md:text-base">
            © {new Date().getFullYear()} Inymart Academy. All Rights Reserved. |
            <a
              href="https://inymartacademy.com/digital-marketing-course-in-madurai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 cursor-pointer hover:underline transition-all duration-300 ml-1"
            >
              Digital Marketing Course in Madurai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
