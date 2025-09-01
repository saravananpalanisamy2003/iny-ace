import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin, Clock, Users, Award, BookOpen, Target, Briefcase, Zap, Layers, Rocket, Star, Cpu, TrendingUp, ChevronDown, Play, X, ShieldCheck, Video, UserCheck } from 'lucide-react';  // 1. Add these icons to your lucide-react import statement at the top of the file



// 2. Replace the entire old section with this new code
import { usePopup, PopupForm } from '../pages/PopupSolution';
// Import assets
import IMG1 from '../../assets/IMG1.jpg';
import IMG2 from '../../assets/inymart-thumnail_11zon.png';
import IMG3 from '../../assets/IMG9.jpeg';
import LOGO1 from '../../assets/icons/1.png';
import LOGO2 from '../../assets/icons/2.png';
import LOGO3 from '../../assets/icons/3.png';
import LOGO4 from '../../assets/icons/4.png';
import LOGO5 from '../../assets/icons/5.png';
import LOGO6 from '../../assets/icons/6.png';
import LOGO7 from '../../assets/icons/7.png';
import LOGO8 from '../../assets/icons/8.png';
import LOGO9 from '../../assets/icons/9.png';
import LOGO10 from '../../assets/icons/10.png';
import LOGO11 from '../../assets/icons/11.png';
import LOGO12 from '../../assets/icons/12.png';
import LOGO13 from '../../assets/icons/13.png';
import LOGO14 from '../../assets/icons/14.png';
import LOGO15 from '../../assets/icons/15.png';
import IMG4 from '../../assets/bg7.jpg';
import Footer from '../Footer';
import Header from '../Header';

gsap.registerPlugin(ScrollTrigger);

// Marquee Component
const Marquee = ({ children, duration = 50, direction = 'left' }) => {
  const marqueeVariants = {
    animate: {
      x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: 'loop',
          duration: duration,
          ease: 'linear',
        },
      },
    },
  };

  return (
    <div className="w-full overflow-hidden">
      <motion.div
        className="flex whitespace-nowrap gap-8"
        variants={marqueeVariants}
        animate="animate"
      >
        <span className="flex gap-8">{children}</span>
        <span className="flex gap-8">{children}</span>
      </motion.div>
    </div>
  );
};

// Updated VideoPlayIcon Component
const VideoPlayIcon = ({ youtubeUrl = 'https://www.youtube.com/embed/wntFLhj5iyc?si=0Tz3URH7KQ8o5RP7', isVideoOpen, setIsVideoOpen }) => {
  const handlePlayClick = () => {
    setIsVideoOpen(true);
  };

  const handleCloseClick = () => {
    setIsVideoOpen(false);
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {isVideoOpen ? (
        <div className="relative w-full h-full bg-black rounded-3xl shadow-2xl">
          <iframe
            className="w-full h-full rounded-3xl"
            src={`${youtubeUrl}?autoplay=1`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <button
            onClick={handleCloseClick}
            className="absolute top-2 right-2 p-2 bg-orange-500 rounded-full hover:bg-orange-600 transition-all duration-300"
            aria-label="Close video"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>
      ) : (
        <motion.div
          className="relative"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="absolute inset-0 bg-orange-500 rounded-full"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.7, 0, 0.7],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute inset-0 bg-orange-400 rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
          />
          <div
            onClick={handlePlayClick}
            className="relative w-20 h-20 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center shadow-2xl cursor-pointer hover:from-orange-600 hover:to-red-700 transition-all duration-300 z-10"
            aria-label="Play video"
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Play className="w-10 h-10 text-white fill-current ml-1" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

// Animated Number Component
const AnimatedNumber = ({ value, precision = 0 }) => {
    const ref = useRef<HTMLSpanElement>(null);
  
    useEffect(() => {
      const element = ref.current;
      if (!element) return;
  
      const trigger = ScrollTrigger.create({
        trigger: element,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          const counter = { val: 0 };
          gsap.to(counter, {
            val: value,
            duration: 2.5,
            ease: 'power3.out',
            onUpdate: () => {
              if(ref.current) {
                ref.current.textContent = counter.val.toLocaleString(undefined, {
                  minimumFractionDigits: precision,
                  maximumFractionDigits: precision,
                });
              }
            }
          });
        }
      });
  
      return () => trigger.kill();
    }, [value, precision]);
  
    return <span ref={ref}>0</span>;
};


function DiplomaDigitalMarketing() {
  const { isPopupOpen, openPopup, closePopup } = usePopup();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const sectionRefs = useRef<HTMLElement[]>([]);
  const addToRefs = (el: HTMLElement | null) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  useEffect(() => {
    sectionRefs.current.forEach((section) => {
      const heading = section.querySelector('h2');
      const content = section.querySelectorAll('.animate-in');
      if (heading) {
        gsap.fromTo(
          heading,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 85%', toggleActions: 'play none none reverse' }
          }
        );
      }
      if (content.length) {
        gsap.fromTo(
          content,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none reverse' }
          }
        );
      }
    });
    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  }, []);

  const heroFeatures = [
    { icon: BookOpen, text: "Learn in Tamil with Updated Syllabus" },
    { icon: UserCheck, text: "Personalized Individual Attention" },
    { icon: Layers, text: "Flexible Online & Offline Classes" },
  ];
  
  // --- NEW STATS DATA ---
  const stats = [
    { icon: Users, value: 25000, suffix: '+', label: 'Students Trained' },
    { icon: Award, value: 100, suffix: '%', label: 'Placement Assistance' },
    { icon: TrendingUp, value: 12, suffix: '%', label: 'Weeks' },
    { icon: Star, value: 100, suffix: '%', label: 'Student Satisfication',  },
  ];

  const whyChooseUsCards = [
    { icon: Layers, title: 'Holistic Skill-Building', desc: 'From SEO secrets to viral social media hacks—master it all in one immersive journey.' },
    { icon: Award, title: 'Certifications That Count', desc: 'Dual badges from industry giants, plus our exclusive Trichy Digital Pro certification.' },
    { icon: Rocket, title: 'Fast-Track to Success', desc: 'Become job-ready in 4 months with a powerful portfolio that wows recruiters from day one.' },
    { icon: Clock, title: 'Flexible Freedom', desc: 'Access 50+ on-demand modules for anytime learning, ideal for Tamilnadu\'s busy bees.' },
    { icon: Zap, title: 'Freelance Freedom Kit', desc: 'Get equipped with powerful tools for automation and proven client-winning strategies.' },
    { icon: Star, title: 'Rave Reviews from Real People', desc: '4.9+ stars from 800+ Trichy voices who say our practical training is unmatched.' }
  ];

  const toolLogos = [
    { name: 'Google Analytics', logo: LOGO1 },
    { name: 'Google Ads', logo: LOGO10 },
    { name: 'SEMrush', logo: LOGO11 },
    { name: 'Ahrefs', logo: LOGO12 },
    { name: 'Meta for Business', logo: LOGO13 },
    { name: 'HubSpot', logo: LOGO14 },
    { name: 'Canva', logo: LOGO15 },
    { name: 'Mailchimp', logo: LOGO4 },
    { name: 'Notion', logo: LOGO2 },
    { name: 'Slack', logo: LOGO3 },
    { name: 'Trello', logo: LOGO5 },
    { name: 'WordPress', logo: LOGO6 },
  ];

  const topRowLogos = toolLogos.slice(0, Math.ceil(toolLogos.length / 2));
  const bottomRowLogos = toolLogos.slice(Math.ceil(toolLogos.length / 2));

  const faqs = [
    { q: "What makes Inymart Academy's digital marketing course in Trichy the best?", a: "Our course includes SEO, Meta ads, social media marketing, AI tools, and Search Everywhere Optimization (SEO 2.0), taught in Tamil/Thanglish for easy learning. With 10+ certifications and 100% job placement support, it's designed for success." },
    { q: "Who can enroll in the digital marketing course in Trichy at Inymart Academy?", a: "Our course is perfect for beginners, students, job seekers, and aspiring entrepreneurs in Trichy and Tamil Nadu. No prior experience is needed—just a desire to learn." },
    { q: "How long does the digital marketing course in Trichy take to complete?", a: "The course lasts 12 weeks. You'll get lifetime access to 10+ video modules, allowing flexible learning at your own pace." },
    { q: "Does Inymart Academy, the digital marketing training institute in Trichy, offer job placement?", a: "Yes! Our course includes 100% job placement support. We help you secure jobs, freelance projects, or start your own agency." },
    { q: "What certifications are included in the digital marketing course in Trichy?", a: "You'll earn 10+ industry-recognized certifications covering SEO, Google Ads, social media, and more, boosting your career in Trichy and beyond." },
    { q: "Is the digital marketing course in Trichy taught in Tamil?", a: "Yes! Our course is taught in Tamil/Thanglish, making it accessible for Trichy and Tamil Nadu students." },
  ];

  const LogoItem = ({ tool }) => (
    <div className="px-8 mx-4 flex-shrink-0" title={tool.name}>
      <div className="h-20 px-10 flex justify-center items-center">
        <img
          src={tool.logo}
          alt={tool.name}
          className="h-16 w-auto object-contain transition-transform duration-300 hover:scale-110"
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Hero Section with VideoPlayIcon */}
      <section
  ref={addToRefs}
  className="relative min-h-screen flex items-center bg-gradient-to-b from-[#110400] via-[#3b1200] to-black"
>
  {/* --- Background Image --- */}
  <div className="absolute inset-0 opacity-20">
    <img src={IMG1} alt="Background" className="w-full h-full object-cover" />
  </div>
  <div className="absolute inset-0 bg-black/60"></div>

  <div className="relative z-10 w-full">
    <Header />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center py-10 ">
      
      {/* --- IMAGE FIRST ON MOBILE --- */}
      <div className="relative animate-in order-1 lg:order-2 ">
        <div className="absolute -inset-2 bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl blur-xl opacity-20"></div>
        <div className="relative w-full md:h-[400px] rounded-3xl shadow-2xl overflow-hidden">
          <img
            src={IMG2}
            alt="Team collaborating"
            className={`w-full h-full object-contain ${isVideoOpen ? 'hidden' : 'block'}`}
          />
          <VideoPlayIcon
            youtubeUrl="https://www.youtube.com/embed/wntFLhj5iyc?si=0Tz3URH7KQ8o5RP7"
            isVideoOpen={isVideoOpen}
            setIsVideoOpen={setIsVideoOpen}
          />
        </div>

        {!isVideoOpen && (
          <>
            <div className="absolute md:bottom-[-20px] left-4 bg-[#f7d785]/100 backdrop-blur-md p-2 rounded-xl border border-black/50 shadow-lg">
              <div className="flex justify-center gap-0.2 text-yellow-800">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-gray-800 text-center font-bold mt-1 md:text-sm text-[10px]">
                5/5 (5,800+ Reviews)
              </p>
            </div>
            <div className="absolute md:bottom-4 sm:bottom-[-20px] right-4 bg-black/50 backdrop-blur-md p-3 rounded-xl text-xs font-semibold text-green-300 border border-green-500/30">
              Next Batch Starts: September 10, 2025
            </div>
          </>
        )}
      </div>

      {/* --- TEXT SECOND ON MOBILE --- */}
      <div className="space-y-6 animate-in order-2 lg:order-1 mt-20 lg:mt-2">
        <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-orange-200 font-semibold">
          🌟 Trichy's #1 Digital Marketing Institute
        </div>

        <h1 className="text-4xl sm:text-4xl lg:text-4xl font-extrabold leading-tight text-white">
          Best Digital Marketing Course in Trichy with{' '}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ff8a00] via-[#ff5a00] to-[#ff2a6c]">
            100% Placement Assistance
          </span>
        </h1>

        {/* --- NEW BULLET POINTS --- */}
        <div className="mt-6 space-y-4">
          {heroFeatures.map((feature, index) => (
            <div key={index} className="flex items-center gap-4 animate-in">
              <div className="flex-shrink-0 bg-orange-500/20 text-orange-400 rounded-full p-2.5">
                <feature.icon className="w-5 h-5" />
              </div>
              <span className="text-lg text-orange-100/90 font-medium">
                {feature.text}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button
            className="flex items-center justify-center gap-3 bg-gradient-to-r from-[#ff7a00] to-[#ff3a00] text-white px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
            onClick={openPopup}
          >
            Book your free demo class <ArrowRight className="w-5 h-5" />
          </button>
          <button
            className="flex items-center justify-center gap-3 border-2 border-orange-700 text-orange-100 px-8 py-3 rounded-full hover:bg-white/10 transition-colors duration-300"
            onClick={openPopup}
          >
            Book Free Counseling
          </button>
        </div>
      </div>
    </div>
  </div>
</section>

      
        {/* --- NEW STATS SECTION --- */}
        <section ref={addToRefs} className="bg-black py-16 -mt-1 relative z-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                {stats.map((stat, index) => (
                    <div key={index} className="flex flex-col items-center justify-center p-4 bg-gray-900/20 rounded-lg animate-in">
                    <stat.icon className="w-8 h-8 md:w-10 md:h-10 text-orange-400 mb-3" />
                    <div className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-orange-300 to-red-400">
                        <AnimatedNumber value={stat.value} precision={stat.precision || 0} />
                        {stat.suffix}
                    </div>
                    <p className="text-xs md:text-sm font-medium text-orange-100/70 mt-1">{stat.label}</p>
                    </div>
                ))}
                </div>
            </div>
        </section>


      {/* --- NEW SECTION WITH MOVED CONTENT --- */}
      <section ref={addToRefs} className="relative py-16 bg-black overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-5" 
          style={{ backgroundImage: `url(${IMG1})` }}
        ></div>
        <div className="absolute inset-0 bg-black/70 backdrop-blur-xl"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-in p-8 bg-gray-900/30 border border-white/10 rounded-2xl shadow-2xl space-y-5">
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-500">
                From Trichy's Heart, For Tamilnadu's Future
              </h2>
              <p className="text-orange-100/80 text-justify leading-relaxed">
                Imagine transforming your passion for creativity into a high-demand career, right here in the heart of Trichy. At our institute, we're not just teaching a Digital Marketing Course—we're crafting success stories that resonate with the vibrant spirit of Tamilnadu. Whether you're a fresh graduate navigating the bustling streets near Rockfort, a working professional eyeing that next big promotion, or a housewife seeking a fulfilling new venture, our program is your gateway to thriving in the digital world.
              </p>
              <p className="text-orange-100/80 text-justify leading-relaxed">
                As the Best Digital Marketing Course in Trichy, we blend cutting-edge AI tools with real-world strategies, ensuring you're not just learning, but leading. Forget cookie-cutter classes; our training is tailored for Trichy's dynamic job market, from local startups to global agencies.
              </p>
            </div>
            <div className="animate-in relative">
              <div className="absolute -inset-3 bg-gradient-to-br from-orange-700 to-transparent rounded-3xl blur-2xl opacity-40"></div>
              <img src={IMG4} alt="Learning Digital Marketing in Trichy" className="relative w-full h-full object-cover rounded-2xl shadow-2xl" />
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10">
                <p className="text-sm font-semibold text-orange-300">
                  <span className="font-bold">Pro Tip:</span> 15 mins from Trichy Station & 10 mins from Chatram Bus Stand.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Why Choose Us Section */}
   

{/* Why Choose Us Section --- REPLACE THE OLD SECTION WITH THIS ENTIRE BLOCK */}
<section ref={addToRefs} className="relative py-16 bg-black overflow-hidden">
    <div className="absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 w-[800px] h-[800px] bg-orange-900/30 rounded-full blur-3xl pointer-events-none"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      {/* Section Header */}
      <div className="text-center mb-12 animate-in">
        <h2 className="text-4xl font-bold text-white mb-4">
          Why We're the <span className="text-orange-500">Game-Changer</span> For Your Career in Trichy
        </h2>
        <p className="text-xl text-orange-100/80 max-w-4xl mx-auto leading-relaxed">
          In a sea of generic courses, we shine by making education experiential. Picture this: Building your first campaign inspired by Trichy's festivals and analyzing real data from local businesses. That's the magic of our program.
        </p>
      </div>
      
      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { icon: Layers, title: 'Holistic Skill-Building', desc: 'From SEO secrets to viral social media hacks—master it all in one immersive journey.' },
          { icon: Award, title: 'Certifications That Count', desc: 'Dual badges from industry giants, plus our exclusive Trichy Digital Pro certification.' },
          { icon: Rocket, title: 'Fast-Track to Success', desc: 'Become job-ready in 4 months with a powerful portfolio that wows recruiters from day one.' },
          { icon: Clock, title: 'Flexible Freedom', desc: 'Access 50+ on-demand modules for anytime learning, ideal for Tamilnadu\'s busy bees.' },
          { icon: Briefcase, title: 'Freelance Freedom Kit', desc: 'Get equipped with powerful tools for automation and proven client-winning strategies.' },
          { icon: Star, title: 'Rave Reviews from Real People', desc: '4.9+ stars from 800+ Trichy voices who say our practical training is unmatched.' }
        ].map((card, i) => (
          <div key={i} className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-white/10 hover:border-orange-500/80 shadow-xl transition-all duration-300 hover:-translate-y-2 animate-in">
            <card.icon className="w-10 h-10 text-orange-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
            <p className="text-orange-100/70 text-sm leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>

      {/* Final Call to Action */}
      <div className="text-center mt-16 animate-in">
        <h3 className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-orange-300 to-red-400 mb-6">
          1,000+ Trichy Careers Ignited – Yours Could Be Next!
        </h3>
        <button 
          onClick={openPopup}
          className="bg-gradient-to-r from-[#ff7a00] to-[#ff3a00] text-white px-10 py-4 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg hover:shadow-orange-500/40 text-lg"
        >
          Claim Your Spot and Ignite Your Potential
        </button>
      </div>

    </div>
</section>

      {/* Syllabus Section */}
      <section ref={addToRefs} className="py-14" style={{ backgroundImage: `linear-gradient(to bottom, #000000, #150600, #000000)` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Your Roadmap to Digital Mastery</h2>
            <p className="text-xl text-orange-100/80 max-w-3xl mx-auto">A syllabus crafted by Trichy's top industry experts—this is your direct path to relevance and expertise.</p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-orange-500/0 via-orange-500/50 to-orange-500/0 hidden md:block"></div>
            {[
              { icon: Target, title: 'SEO Mastery', desc: 'Rank #1 on Google with cutting-edge strategies.' },
              { icon: Users, title: 'Social Media Marketing', desc: 'Build viral campaigns on Instagram & LinkedIn.' },
              { icon: Cpu, title: 'AI-Powered Marketing', desc: 'Leverage AI tools for a competitive edge.' },
              { icon: BookOpen, title: 'Content Creation', desc: 'Craft content that captivates and converts.' },
              { icon: TrendingUp, title: 'PPC & SEM', desc: 'Run profitable ad campaigns with confidence.' },
              { icon: Briefcase, title: 'Career Development', desc: 'Portfolio building, interviews, and job placement.' }
            ].map((module, i) => (
              <div key={i} className={`flex md:items-center mb-12 animate-in ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className="hidden md:flex w-1/2">
                  <div className={`w-full flex ${i % 2 === 0 ? 'justify-end pr-8' : 'justify-start pl-8'}`}>
                    <div className="bg-black/30 border border-white/50 backdrop-blur-sm p-6 rounded-lg w-full max-w-sm">
                      <h3 className="text-2xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-500">{module.title}</h3>
                      <p className="text-orange-100/80">{module.desc}</p>
                    </div>
                  </div>
                </div>
                <div className="hidden md:flex justify-center items-center w-12 h-12 rounded-full bg-orange-500 shadow-[0_0_20px_theme(colors.orange.500)] flex-shrink-0">
                  <module.icon className="w-6 h-6 text-white" />
                </div>
                <div className="md:hidden flex items-center gap-4 w-full bg-black/30 border border-white/80 p-4 rounded-lg">
                  <div className="flex justify-center items-center w-12 h-12 rounded-full bg-orange-500 flex-shrink-0">
                    <module.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-orange-400">{module.title}</h3>
                    <p className="text-orange-100/80 text-sm">{module.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section ref={addToRefs} className="py-14 bg-[#0A0A0A] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Master the <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-400">Industry-Standard Toolkit</span>
          </h2>
          <p className="text-xl text-orange-100/80 max-w-3xl mx-auto mb-16">
            Get hands-on experience with the exact same software used by top agencies.
          </p>
          <div className="space-y-8">
            <Marquee duration={20} direction="right">
              {topRowLogos.map((tool, index) => <LogoItem key={`top-${index}`} tool={tool} />)}
            </Marquee>
            <Marquee duration={20} direction="left">
              {bottomRowLogos.map((tool, index) => <LogoItem key={`bottom-${index}`} tool={tool} />)}
            </Marquee>
          </div>
        </div>
      </section>

      {/* Career Outcomes Section */}
      <section ref={addToRefs} className="relative py-14 bg-black overflow-hidden">
        <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-[700px] h-[700px] bg-red-900/25 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Your Future Career Awaits</h2>
            <p className="text-xl text-orange-100/80 max-w-3xl mx-auto">Step into high-demand roles and launch a career that's both fulfilling and future-proof.</p>
          </div>
          <div className="space-y-16">
            {[
              { img: "https://images.pexels.com/photos/6476254/pexels-photo-6476254.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", title: "SEO & SEM Specialist", desc: "Become the expert that businesses rely on to get discovered online. Master the art and science of ranking on search engines and managing paid campaigns." },
              { img: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", title: "Social Media & Content Marketer", desc: "Craft compelling stories and build vibrant online communities. Learn to create content that not only engages but also converts followers into loyal customers." },
              { img: "https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", title: "Digital Marketing Manager", desc: "Lead the charge by developing and executing comprehensive digital strategies. This role is your opportunity to oversee entire campaigns and drive business growth." }
            ].map((career, i) => (
              <div key={i} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center animate-in ${i % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={`relative ${i % 2 !== 0 ? 'lg:col-start-2' : ''}`}>
                  <div className="absolute -inset-3 bg-gradient-to-r from-orange-800 to-red-800 rounded-2xl blur-xl opacity-25"></div>
                  <img src={career.img} alt={career.title} className="relative rounded-2xl w-full shadow-lg" />
                </div>
                <div className="space-y-4">
                  <h3 className="text-3xl font-bold text-white">{career.title}</h3>
                  <p className="text-lg text-orange-100/80 leading-relaxed">{career.desc}</p>
            _  <button className="text-orange-400 font-semibold inline-flex items-center gap-2 group" onClick={openPopup}>
                    Learn More <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section ref={addToRefs} className="relative py-14 bg-black overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-gradient-to-t from-orange-900/20 to-transparent rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Frequently Asked <span className="text-orange-500">Questions</span></h2>
            <p className="text-xl text-orange-100/80 max-w-3xl mx-auto">Have questions? We've got answers. Here are some of the most common queries we get from aspiring digital marketers in Trichy.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-900 to-black rounded-lg border border-white/10 overflow-hidden animate-in">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex justify-between items-center p-6 text-left">
                  <span className="text-lg font-semibold text-white">{faq.q}</span>
                  <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown className="w-6 h-6 text-orange-400" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
          _         exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-orange-100/80 leading-relaxed">{faq.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={addToRefs} className="relative py-14 bg-gradient-to-t from-[#110400] to-black">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="CTA Background" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ignite Your Career in Trichy Today</h2>
          <p className="text-xl text-orange-100/80 mb-8 leading-relaxed">
            Join 1,000+ successful graduates. With flexible payment options and our placement promise, your success story is waiting to be written.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-in">
            <button className="bg-gradient-to-r from-[#ff7a00] to-[#ff3a00] text-white px-10 py-4 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg hover:shadow-orange-500/40 text-lg" onClick={openPopup}>
              Book Your Free Demo Class
            </button>
            <button className="border-2 border-orange-400 text-orange-100 px-10 py-4 rounded-full font-semibold hover:bg-orange-400 hover:text-black transition-all duration-300 text-lg" onClick={openPopup}>
              Download Syllabus
            </button>
          </div>
        </div>
      </section>

      <Footer />
      <PopupForm isOpen={isPopupOpen} onClose={closePopup} />
    </div>
  );
}
export default function App() {
  return <DiplomaDigitalMarketing />;
}