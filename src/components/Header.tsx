import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Star } from 'lucide-react';
import inymart from '../assets/inymart.png';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // State to manage which dropdown is open (useful if you add more dropdowns later)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- Data-Driven Navigation ---
  // This approach makes it easy to add, remove, or reorder menu items.

  const courseMenuItems = [
    { name: 'Masters in Digital Marketing', href: '/digital-marketing-course-in-trichy' },
    { name: 'Social Media Marketing', href: '/social-media-marketing-course-in-trichy' },
    { name: 'Workshop', href: '/workshop' },
    { name: 'Internship', href: '/internship' },
    // { name: 'Agentic AI', href: '/agentic-ai', featured: true, description: 'AI-Powered Marketing Revolution' }
  ];

  // Unified menu items array for both desktop and mobile
  const menuItems = [
    { name: 'Home', href: '/' },
    { name: 'Courses', children: courseMenuItems }, // Courses is now a main item with children
    { name: 'Blog', href: '/blog' },
    { name: 'Community', href: '/community' },
    { name: 'Contact', href: '/contact' },
  ];

  // Helper function to close all menus
  const closeAllMenus = () => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  };


  return (
    <>
      <header
        className={`absolute w-full top-0 z-[100] transition-all duration-300 ${
          isScrolled ? 'bg-black/80 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 w-36" onClick={closeAllMenus}>
              <img src={inymart} alt="Inymart" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-10">
              {menuItems.map((item) => (
                item.children ? (
                  // --- Dropdown Menu Item ---
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => window.innerWidth >= 1024 && setOpenDropdown(item.name)}
                    onMouseLeave={() => window.innerWidth >= 1024 && setOpenDropdown(null)}
                  >
                    <button className="flex items-center space-x-1 text-white hover:text-orange-500 transition-colors font-medium">
                      <span>{item.name}</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    {openDropdown === item.name && (
                      <div className="absolute top-[15px] left-1/2 -translate-x-1/2 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 py-4 z-50">
                        <div className="px-4 pb-3 border-b border-gray-100">
                          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Our Courses</h3>
                        </div>
                        {item.children.map((childItem, index) => (
                          <Link
                            key={index}
                            to={childItem.href}
                            onClick={() => setOpenDropdown(null)}
                            className={`block px-4 py-3 hover:bg-orange-50 transition-colors ${
                              childItem.featured ? 'bg-gradient-to-r from-orange-50 to-red-50 border-l-4 border-orange-500' : ''
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className={`font-medium ${childItem.featured ? 'text-orange-600' : 'text-gray-700'}`}>
                                {childItem.name}
                              </span>
                              {childItem.featured && (
                                <div className="flex items-center space-x-1">
                                  <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
                                  <span className="text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded-full">
                                    NEW
                                  </span>
                                </div>
                              )}
                            </div>
                            {childItem.featured && (
                              <p className="text-sm text-gray-600 mt-1">{childItem.description}</p>
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  // --- Regular Menu Item ---
                  <Link key={item.name} to={item.href} className="text-white hover:text-orange-500 transition-colors font-medium">
                    {item.name}
                  </Link>
                )
              ))}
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
              {menuItems.map((item) => (
                item.children ? (
                  // --- Mobile Dropdown ---
                  <div key={item.name} className="border-t border-gray-100 pt-2 relative">
                    <button
                      onClick={() => setOpenDropdown(openDropdown === item.name ? null : item.name)}
                      className="block w-full text-left py-2 text-gray-700 hover:text-orange-600 transition-colors font-medium flex items-center justify-between"
                    >
                      {item.name}
                      <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === item.name ? 'rotate-180' : ''}`} />
                    </button>
                    {openDropdown === item.name && (
                      <div className="pl-4 border-l-2 border-gray-100 ml-1">
                        {item.children.map((childItem, index) => (
                          <Link
                            key={index}
                            to={childItem.href}
                            onClick={closeAllMenus}
                            className="block py-2 text-gray-600 hover:text-orange-600"
                          >
                            {childItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                   // --- Mobile Regular Link ---
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={closeAllMenus}
                    className="block w-full text-left py-2 text-gray-700 hover:text-orange-600 transition-colors font-medium"
                  >
                    {item.name}
                  </Link>
                )
              ))}

              {/* CTA Button for mobile */}
              <Link
                to="/student-application"
                onClick={closeAllMenus}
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