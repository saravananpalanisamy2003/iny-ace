import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Star } from 'lucide-react';
import inymart from '../assets/inymart.png';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCoursesDropdownOpen, setIsCoursesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const courseMenuItems = [
    { name: 'Masters in Digital Marketing', href: '/masters-digital-marketing' },
    { name: 'Social Media Marketing', href: '/diploma-digital-marketing' },
    { name: 'Workshop', href: '/workshop' },
    { name: 'Internship', href: '/internship' },
    { name: 'Agentic AI', href: '/agentic-ai', featured: true }
  ];

  // Define main menu items for consistent navigation (Online Application removed)
  const mainMenuItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Community', href: '/testimonials' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-black/30 backdrop-blur-sm shadow-orange-900/50' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 w-36">
              <img src={inymart} alt="Inymart" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {mainMenuItems.map(item => (
                <Link key={item.name} to={item.href} className="text-white hover:text-orange-500 transition-colors font-medium">
                  {item.name}
                </Link>
              ))}

              {/* Courses Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => window.innerWidth >= 1024 && setIsCoursesDropdownOpen(true)}
                onMouseLeave={() => window.innerWidth >= 1024 && setIsCoursesDropdownOpen(false)}
              >
                <button
                  onClick={() => setIsCoursesDropdownOpen(prev => !prev)}
                  className="flex items-center space-x-1 text-white hover:text-orange-500 transition-colors font-medium"
                >
                  <span>Courses</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {isCoursesDropdownOpen && (
                  <div className="absolute top-[15px] left-1/2 -translate-x-1/2 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 py-4 z-50">
                    <div className="px-4 pb-3 border-b border-gray-100">
                      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Our Courses</h3>
                    </div>
                    {courseMenuItems.map((item, index) => (
                      <Link
                        key={index}
                        to={item.href}
                        onClick={() => setIsCoursesDropdownOpen(false)}
                        className={`block px-4 py-3 hover:bg-orange-50 transition-colors ${
                          item.featured ? 'bg-gradient-to-r from-orange-50 to-red-50 border-l-4 border-orange-500' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`font-medium ${item.featured ? 'text-orange-600' : 'text-gray-700'}`}>
                            {item.name}
                          </span>
                          {item.featured && (
                            <div className="flex items-center space-x-1">
                              <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
                              <span className="text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded-full">
                                NEW
                              </span>
                            </div>
                          )}
                        </div>
                        {item.featured && (
                          <p className="text-sm text-gray-600 mt-1">AI-Powered Marketing Revolution</p>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Link
                to="/student-application"
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Online Application
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-white"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="px-4 py-4 space-y-2">
              {/* Main navigation links */}
              {mainMenuItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-left py-2 text-gray-700 hover:text-orange-600 transition-colors font-medium"
                >
                  {item.name}
                </Link>
              ))}

              {/* Courses dropdown for mobile */}
              <div className="border-t border-gray-100 pt-2 relative">
                <button
                  onClick={() => setIsCoursesDropdownOpen(prev => !prev)}
                  className="block w-full text-left py-2 text-gray-700 hover:text-orange-600 transition-colors font-medium flex items-center justify-between"
                >
                  Courses <ChevronDown className={`w-4 h-4 transition-transform ${isCoursesDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {isCoursesDropdownOpen && (
                  <div className="pl-4 border-l-2  border-gray-100 ml-1">
                    {courseMenuItems.map((item, index) => (
                      <Link
                        key={index}
                        to={item.href}
                        onClick={() => {
                          setIsCoursesDropdownOpen(false);
                          setIsMobileMenuOpen(false);
                        }}
                        className="block py-2 text-gray-600 hover:text-orange-600"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* CTA Button for mobile */}
              <Link
                to="/student-application"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-center bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full font-semibold transition-colors mt-4"
              >
                Online Application
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;