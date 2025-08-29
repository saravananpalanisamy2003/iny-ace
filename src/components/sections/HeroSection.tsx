import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Menu, X, ChevronDown, BarChart2, Mail, Smartphone, Target, DollarSign, PenTool } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);
  const imageRef = useRef(null);
  const floatingIconsRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // GSAP Animations
    const tl = gsap.timeline();

    // Animate floating icons
    floatingIconsRef.current.forEach((icon, index) => {
      if (icon) {
        gsap.set(icon, { opacity: 0, scale: 0 });
        gsap.to(icon, {
          opacity: 0.4,
          scale: 1,
          duration: 1,
          delay: index * 0.2,
          ease: "back.out(1.7)"
        });
        
        gsap.to(icon, {
          y: -20,
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut",
          delay: index * 0.5
        });
      }
    });

    // Main content animations
    tl.from(titleRef.current, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out"
    })
    .from(subtitleRef.current, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.5")
    .from(buttonsRef.current, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.3")
    .from(imageRef.current, {
      opacity: 0,
      scale: 0.8,
      duration: 1,
      ease: "power3.out"
    }, "-=0.5");

    // Parallax effect for background
    gsap.to(heroRef.current, {
      backgroundPosition: "50% 100px",
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen bg-gradient-to-br from-gray-900 to-red-900 overflow-hidden">
      <style>{`
        @keyframes floatUpDown {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .floating-icon {
          position: absolute;
          color: rgba(255, 255, 255, 0.4);
          width: 40px;
          height: 40px;
        }
        .floating-barchart2 {
          left: 5%;
          top: 20%;
        }
        .floating-mail {
          left: 10%;
          top: 30%;
        }
        .floating-smartphone {
          left: 15%;
          top: 40%;
        }
        .floating-target {
          right: 15%;
          top: 25%;
        }
        .floating-dollarsign {
          right: 10%;
          top: 60%;
        }
        .floating-pentool {
          right: 20%;
          top: 35%;
        }
      `}</style>

      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3 w-36">
              <div className="text-2xl font-bold text-white">
                <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                  Inymart
                </span>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden lg:flex items-center space-x-10">
              <a href="#home" className="cursor-pointer hover:text-orange-600 transition-colors text-white">Home</a>
              <a href="#about" className="cursor-pointer hover:text-orange-600 transition-colors text-white">About</a>
              <div className="flex items-center space-x-1 cursor-pointer hover:text-orange-600 transition-colors text-white">
                <span>Courses</span>
                <ChevronDown className="w-4 h-4" />
              </div>
              <a href="#testimonials" className="cursor-pointer hover:text-orange-600 transition-colors text-white">Reviews</a>
              <a href="#contact" className="cursor-pointer hover:text-orange-600 transition-colors text-white">Contact</a>
            </nav>

            {/* Enroll Button */}
            <div className="hidden lg:block">
              <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-orange-200">
                Enroll Now
              </button>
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
          <div className="lg:hidden bg-white/95 backdrop-blur-sm border-t border-gray-100">
            <div className="px-4 py-4 space-y-4">
              <div className="space-y-2 text-gray-700">
                <div className="py-2 border-b border-gray-100">Home</div>
                <div className="py-2 border-b border-gray-100">About</div>
                <div className="py-2 border-b border-gray-100">Courses</div>
                <div className="py-2 border-b border-gray-100">Reviews</div>
                <div className="py-2 border-b border-gray-100">Contact</div>
                <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full font-semibold transition-colors mt-4">
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Floating Digital Marketing Icons */}
      <div className="pointer-events-none">
        <BarChart2 
          ref={el => floatingIconsRef.current[0] = el}
          className="floating-icon floating-barchart2" 
        />
        <Mail 
          ref={el => floatingIconsRef.current[1] = el}
          className="floating-icon floating-mail" 
        />
        <Smartphone 
          ref={el => floatingIconsRef.current[2] = el}
          className="floating-icon floating-smartphone" 
        />
        <Target 
          ref={el => floatingIconsRef.current[3] = el}
          className="floating-icon floating-target" 
        />
        <DollarSign 
          ref={el => floatingIconsRef.current[4] = el}
          className="floating-icon floating-dollarsign" 
        />
        <PenTool 
          ref={el => floatingIconsRef.current[5] = el}
          className="floating-icon floating-pentool" 
        />
      </div>

      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.11) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.11) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        ></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-[25px]">
        <div className="text-center space-y-12">
          {/* Trust Badge */}
          <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full">
            <span className="text-white font-medium">Trusted by Over 800+ Learners</span>
          </div>

          {/* Main Heading with infinite typed animation */}
          <div className="space-y-6">
            <h1 ref={titleRef} className="text-4xl lg:text-5xl max-w-6xl mx-auto font-bold text-white leading-tight">
              <TypeAnimation
                sequence={[
                  'No.1 Digital Marketing Course in Trichy, Tamil Nadu',
                  3000,
                  'Transform Your Career in Just 12 Weeks',
                  3000,
                  'Learn Digital Marketing in Tamil',
                  3000,
                ]}
                speed={50}
                style={{ display: 'inline-block' }}
                repeat={Infinity}
                cursor={true}
              />
            </h1>

            <p ref={subtitleRef} className="text-xl lg:text-xl text-white/90 max-w-5xl mx-auto leading-relaxed">
              Inymart Academy, the top digital marketing training institute in Trichy, transforms careers
              in just 12 weeks with our industry-leading digital marketing course in Trichy. Learn in
              Tamil with expert trainers, gain hands-on skills in AI-powered marketing, SEO, and social
              media, and secure your future with 100% placement support.
            </p>
          </div>

          {/* CTA Buttons */}
          <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-lg">
              Book Your Free Demo Class Today!
            </button>
            <button className="flex items-center space-x-2 text-white hover:text-white/80 transition-colors text-lg border border-white/30 px-6 py-4 rounded-full hover:bg-white/10">
              <span>Read Our 5-Star Google Reviews</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Interface Mockup */}
          <div ref={imageRef} className="mt-16 relative">
            <div className="max-w-6xl mx-auto">
              <img 
                className="rounded-3xl max-h-[500px] w-full object-cover shadow-2xl" 
                src='https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200' 
                alt="Digital Marketing Training" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;