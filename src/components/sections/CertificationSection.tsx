import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import dms from '../../assets/dm.png';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePopup, PopupForm } from '../pages/PopupSolution';
import { TrendingUp, ThumbsUp, Bot, PenSquare, Mail, MousePointerClick } from 'lucide-react';

const dm = dms;
gsap.registerPlugin(ScrollTrigger);

// --- Card Component (no changes needed) ---
const SkillCard = ({ icon, title, description }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: cardRef.current, start: 'top 90%' },
        }
      );
    }
  }, []);

  return (
    <div
      ref={cardRef}
      className="bg-gradient-to-br from-zinc-900/80 to-zinc-800/60 
               p-6 rounded-2xl border border-orange-400/30 
               group transition-all duration-300 
               hover:border-amber-400/60 
               hover:shadow-[0_0_25px_rgba(251,191,36,0.35)]
               backdrop-blur-sm"
    >
      <div className="grid grid-cols-[auto,1fr] gap-5 items-start">
        <div className="flex-shrink-0 w-20 h-20 rounded-full flex items-center justify-center 
                        bg-gradient-to-tr from-orange-500/20 to-red-500/20 
                        border border-orange-400/40 shadow-md group-hover:shadow-lg">
          {icon}
        </div>
        <div>
          <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
          <p className="text-zinc-400 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
};

// --- Animated Lines (no changes needed) ---
const AnimatedLines = () => {
  const svgRef = useRef(null);

  useEffect(() => {
    const paths = svgRef.current?.querySelectorAll('path');
    paths?.forEach((path) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
    });
    gsap.to(paths, {
      strokeDashoffset: 0,
      duration: 2,
      ease: 'power1.inOut',
      scrollTrigger: { trigger: svgRef.current, start: 'top center', scrub: 1 },
    });
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      <svg ref={svgRef} width="100%" height="100%" viewBox="0 0 1440 800" fill="none" preserveAspectRatio="none">
        <path d="M-100 150 Q 150 200, 200 350 T 300 700" stroke="url(#warm-gradient)" strokeWidth="2" strokeOpacity="0.5" />
        <path d="M-50 400 Q 100 450, 150 600 T 250 850" stroke="url(#warm-gradient)" strokeWidth="1" strokeOpacity="0.3" />
        <path d="M1540 100 Q 1290 150, 1240 300 T 1140 650" stroke="url(#warm-gradient)" strokeWidth="2" strokeOpacity="0.5" />
        <path d="M1540 500 Q 1190 350, 1140 600 T 1040 750" stroke="url(#warm-gradient)" strokeWidth="2" strokeOpacity="0.5" />
        <defs>
          <linearGradient id="warm-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#f97316" stopOpacity="1" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#e0d100ff" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

// --- Main Section ---
const InymartLearnSection = () => {
  const { isPopupOpen, openPopup, closePopup } = usePopup(); // Get openPopup here
  const mainSectionRef = useRef(null);

  useEffect(() => {
    if (mainSectionRef.current) {
      gsap.fromTo(
        mainSectionRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.2,
          scrollTrigger: { trigger: mainSectionRef.current, start: 'top 80%' },
        }
      );
    }
  }, []);

  const skills = [
    { title: 'SEO Mastery', description: 'Improve your website’s visibility with proven SEO strategies.', icon: <TrendingUp className="w-8 h-8 text-amber-300" /> },
    { title: 'Social Media Strategies', description: 'Engage your audience across social platforms.', icon: <ThumbsUp className="w-8 h-8 text-orange-400" /> },
    { title: 'AI-Powered Marketing', description: 'Boost results with the latest AI-driven tools.', icon: <Bot className="w-8 h-8 text-red-400" /> },
    { title: 'Content Creation', description: 'Craft compelling content that resonates.', icon: <PenSquare className="w-8 h-8 text-yellow-400" /> },
    { title: 'Email Marketing', description: 'Reach and grow your subscribers with impactful campaigns.', icon: <Mail className="w-8 h-8 text-orange-300" /> },
    { title: 'PPC Advertising', description: 'Maximize ROI with smart ad spending.', icon: <MousePointerClick className="w-8 h-8 text-red-300" /> },
  ];

  return (
    <div className="relative bg-black text-white py-10 lg:py-10 px-4 overflow-hidden">
      <AnimatedLines />
      <div className="container mx-auto">
        <div className="max-w-7xl mx-auto rounded-3xl p-8 md:p-10 lg:p-10 border border-yellow-500/50 relative bg-black/80 backdrop-blur-lg">
          {/* Top Section */}
          <div ref={mainSectionRef} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16 lg:mb-10">
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 py-3 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
                What Will You Learn at Inymart Academy?
              </h1>
              <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
                Our 12-week, Tamil-medium program transforms beginners into digital marketing professionals. Get hands-on training, mentorship, and industry-recognized certifications.
              </p>
              <button
                className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 hover:from-yellow-300 hover:via-orange-400 hover:to-red-400 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-orange-500/40"
                onClick={openPopup} // Use the openPopup function from usePopup
              >
                Explore Our Curriculum
              </button>
              <PopupForm isOpen={isPopupOpen} onClose={closePopup} />
            </div>
            <div className="flex items-center justify-center">
              <img
                src={dm}
                alt="Digital Marketing"
                className="w-full max-w-md h-auto object-cover rounded-xl shadow-orange-900/50"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/400x300/000000/FFFFFF?text=Inymart';
                }}
              />
            </div>
          </div>

          {/* Skill Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, i) => (
              <SkillCard key={i} {...skill} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InymartLearnSection;