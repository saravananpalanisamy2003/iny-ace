import React, { useEffect, useRef, useState } from 'react';
import { Helmet, HelmetProvider } from "react-helmet-async";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin, Clock, Users, Award, BookOpen, Target, Briefcase, Zap, Layers, Rocket, Star, Cpu, TrendingUp, ChevronDown, Play, X, ShieldCheck, Video, UserCheck } from 'lucide-react';
import { usePopup, PopupForm, PopupProvider } from './PopupSolution';
import IMG1 from '../../assets/IMG1.jpg';
import NeonOfferPopup from '../NeonOfferPopup';
import whatsappIcon from '../../assets/whatsapp.png';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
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
import LOGO16 from '../../assets/icons/16.png';
import LOGO17 from '../../assets/icons/17.png';
import LOGO18 from '../../assets/icons/18.png';
import LOGO19 from '../../assets/icons/19.png';
import LOGO20 from '../../assets/icons/20.png';
import LOGO21 from '../../assets/icons/21.png';
import LOGO22 from '../../assets/icons/22.png';
import LOGO23 from '../../assets/icons/23.png';
import LOGO24 from '../../assets/icons/24.png';
import LOGO25 from '../../assets/icons/25.png';
import LOGO26 from '../../assets/icons/26.png';
import LOGO27 from '../../assets/icons/27.png';
import LOGO28 from '../../assets/icons/28.png';
import IMG4 from '../../assets/IMG20.jpg';
import Footer from '../Footer';
import Header from '../Header';

gsap.registerPlugin(ScrollTrigger);

// Define types for components
interface MarqueeProps {
  children: React.ReactNode;
  duration?: number;
  direction?: 'left' | 'right';
}

interface LogoItemProps {
  tool: { name: string; logo: string };
}

interface VideoPlayIconProps {
  youtubeUrl?: string;
  isVideoOpen: boolean;
  setIsVideoOpen: (value: boolean) => void;
}

interface AnimatedNumberProps {
  value: number;
  precision?: number;
}

interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  text: string;
}

interface Stat {
  icon: React.ComponentType<{ className?: string }>;
  value: number;
  suffix: string;
  label: string;
  precision?: number;
}

interface Tool {
  name: string;
  logo: string;
}

interface FAQ {
  q: string;
  a: string;
}

interface CareerData {
  focus: string;
  roles: string[];
  description: string;
}

interface WhyInymartCard {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}

// Marquee Component
const Marquee: React.FC<MarqueeProps> = ({ children, duration = 40, direction = 'left' }) => {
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
    <div className="w-full overflow-hidden py-4">
      <motion.div
        className="flex whitespace-nowrap gap-8"
        variants={marqueeVariants}
        animate="animate"
        style={{ minWidth: '200%' }}
      >
        <div className="flex gap-8 mr-8">{children}</div>
        <div className="flex gap-8">{children}</div>
      </motion.div>
    </div>
  );
};

// LogoItem Component
const LogoItem: React.FC<LogoItemProps> = ({ tool }) => (
  <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center bg-gray-800/50 rounded-lg border border-white/10 transition-all duration-300 hover:bg-gray-700/50 hover:scale-105" title={tool.name}>
    <img
      src={tool.logo}
      alt={`${tool.name} logo`}
      className="h-24 w-auto object-contain"
    />
  </div>
);

// VideoPlayIcon Component
const VideoPlayIcon: React.FC<VideoPlayIconProps> = ({ youtubeUrl = 'https://www.youtube.com/embed/wntFLhj5iyc?si=0Tz3URH7KQ8o5RP7', isVideoOpen, setIsVideoOpen }) => {
  const handlePlayClick = () => {
    setIsVideoOpen(true);
  };

  const handleCloseClick = () => {
    setIsVideoOpen(false);
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <AnimatePresence>
        {isVideoOpen ? (
          <motion.div
            key="video"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="relative w-full h-full bg-black rounded-3xl shadow-2xl"
          >
            <iframe
              className="w-full h-full rounded-3xl"
              src={`${youtubeUrl}&autoplay=1`}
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
          </motion.div>
        ) : (
          <motion.div
            key="play-button"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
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
      </AnimatePresence>
    </div>
  );
};

// WhatsAppIcon Component
const WhatsAppIcon: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/919791763904', '_blank');
  };

  const iconVariants = {
    idle: { scale: 1 },
    hover: { scale: shouldReduceMotion ? 1 : 1.2 },
    pulse: {
      scale: shouldReduceMotion ? 1 : [1, 1.15, 1],
      transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
    },
  };

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-[100] cursor-pointer"
      variants={iconVariants}
      initial="idle"
      animate="pulse"
      whileHover="hover"
      onClick={handleWhatsAppClick}
      title="Chat with us on WhatsApp"
    >
      <motion.div
        className="absolute inset-0 bg-green-300/80 rounded-full"
        animate={{ scale: shouldReduceMotion ? 1 : [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <img src={whatsappIcon} alt="WhatsApp" className="relative w-14 h-14 rounded-full shadow-lg" />
    </motion.div>
  );
};

// Animated Number Component
const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ value, precision = 0 }) => {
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
            if (ref.current) {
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

const DiplomaDigitalMarketing: React.FC = () => {
  const [showPopup, setShowPopup] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  const { isPopupOpen, openPopup, closePopup } = usePopup();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState<boolean>(false);
  const [formType, setFormType] = useState<'demo' | 'counselor'>('demo');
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

  const heroFeatures: Feature[] = [
    { icon: BookOpen, text: "Updated Syllabus" },
    { icon: UserCheck, text: "100% Placement Success Rate" },
    { icon: Layers, text: "Learn in Tamil" },
  ];

  const stats: Stat[] = [
    { icon: Users, value: 10000, suffix: '+', label: 'Students Trained' },
    { icon: Award, value: 100, suffix: '%', label: 'Placement Assistance' },
    { icon: TrendingUp, value: 12, suffix: '', label: 'Weeks' },
    { icon: Star, value: 100, suffix: '%', label: 'Student Satisfaction' },
  ];

  const toolLogos: Tool[] = [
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
    { name: 'Tool 13', logo: LOGO16 },
    { name: 'Tool 14', logo: LOGO17 },
    { name: 'Tool 15', logo: LOGO18 },
    { name: 'Tool 16', logo: LOGO19 },
    { name: 'Tool 17', logo: LOGO20 },
    { name: 'Tool 18', logo: LOGO21 },
    { name: 'Tool 19', logo: LOGO22 },
    { name: 'Tool 20', logo: LOGO23 },
    { name: 'Tool 21', logo: LOGO24 },
    { name: 'Tool 22', logo: LOGO25 },
    { name: 'Tool 23', logo: LOGO26 },
    { name: 'Tool 24', logo: LOGO27 },
    { name: 'Tool 25', logo: LOGO28 },
    { name: 'Tool 26', logo: LOGO7 },
    { name: 'Tool 27', logo: LOGO8 },
    { name: 'Tool 28', logo: LOGO9 },
  ];

  const topRowLogos = toolLogos.slice(0, Math.ceil(toolLogos.length / 2));
  const bottomRowLogos = toolLogos.slice(Math.ceil(toolLogos.length / 2));

  const faqs: FAQ[] = [
    { q: "What is digital marketing?", a: "Digital marketing is the promotion of products or services using online channels like search engines, social media, email, and websites to reach and engage target audiences." },
    { q: "Is digital marketing a good career in 2025?", a: "Yes, digital marketing is an excellent career choice in 2025 with 35% annual job growth in India, starting salaries of ₹2.5-4 LPA, remote work opportunities, and strong demand in cities like Madurai." },
    { q: "Do I need coding knowledge to learn digital marketing?", a: "No, you do not need any coding knowledge to learn digital marketing. The field requires creativity, analytical thinking, and communication skills rather than programming expertise." },
    { q: "What are the class modes available?", a: "We offer flexible learning options — attend classes online from anywhere or join our offline sessions at the institute, based on your convenience and schedule." },
    { q: "Can I learn digital marketing while working full-time?", a: "Yes, you can learn digital marketing while working full-time through weekend batches or evening batches designed specifically for working professionals." },
    { q: "What is the duration of the digital marketing course in Madurai?", a: "The digital marketing course duration at Inymart Academy Madurai is 3 months for the complete professional course, with options for 1-month foundation courses and personalized training timelines." },
    { q: "What topics are covered in digital marketing course?", a: "The digital marketing course covers 12 modules: SEO, Social Media Marketing, Google Ads, Content Marketing, Email Marketing, Web Analytics, E-commerce Marketing, Affiliate Marketing, Freelancing, Career Preparation, AI Tools, and Marketing Automation." },
    { q: "Is the digital marketing course difficult to learn?", a: "No, digital marketing is not difficult to learn for beginners. With structured training and practical exercises, most students grasp concepts within the first 2-3 weeks, regardless of their educational background." },
    { q: "What tools will I learn in this digital marketing course?", a: "You will master 30+ industry-standard tools including Google Analytics, Google Ads, SEMrush, Facebook Ads Manager, Canva Pro, Mailchimp, WordPress, Hootsuite, Ahrefs, and ChatGPT for marketing." },
    { q: "Do you provide 100% job placement guarantee?", a: "No, we do not provide 100% job placement guarantee as it's unrealistic. However, we offer 100% placement assistance until you're placed, with a 99% historical success rate for students who actively participate in the placement process." },
  ];

  const handleOpenPopup = (type: 'demo' | 'counselor') => {
    setFormType(type);
    openPopup();
  };

  const careerData: CareerData[] = [
    {
      focus: 'SEO & Paid Media',
      roles: ['SEO Specialist', 'PPC Specialist', 'SEM Specialist'],
      description: 'Dominate website rankings and crush paid ad campaigns!',
    },
    {
      focus: 'Content & Influence',
      roles: ['Content Strategist', 'Influencer Marketing Manager'],
      description: 'Create buzzworthy content and lead the trend pack!',
    },
    {
      focus: 'Email & CRM',
      roles: ['Email Marketing Specialist', 'CRM Manager'],
      description: 'Supercharge campaigns and build unbreakable customer bonds!',
    },
    {
      focus: 'Analytics & Data',
      roles: ['Web Analyst', 'CRO Specialist'],
      description: 'Unlock data insights and turbocharge conversions!',
    },
    {
      focus: 'Paid Advertising',
      roles: ['Paid Media Strategist', 'Affiliate Marketing Manager'],
      description: 'Drive explosive traffic and revenue growth!',
    },
    {
      focus: 'Specialized Roles',
      roles: ['Video Marketing Specialist', 'App Marketing Manager'],
      description: 'Master cutting-edge platforms and tools!',
    },
  ];

  const whyInymartCards: WhyInymartCard[] = [
    {
      icon: UserCheck,
      title: 'Personalized Learning',
      desc: 'Enjoy one-on-one attention with tailored guidance to master your skills effectively.',
    },
    {
      icon: Clock,
      title: 'Flexible Learning',
      desc: 'Choose between online and offline classes to suit your schedule and convenience.',
    },
    {
      icon: BookOpen,
      title: 'Cutting-Edge Syllabus',
      desc: 'Learn the latest trends in SEO, social media, Google Analytics 4, and more.',
    },
    {
      icon: Zap,
      title: 'Practical Approach',
      desc: 'Thrive with 80% hands-on training through real projects and tools.',
    },
    {
      icon: Award,
      title: 'Industry Certifications',
      desc: 'Earn 15+ certificates to boost your resume and validate your expertise.',
    },
    {
      icon: Briefcase,
      title: 'Placement Assistance',
      desc: 'Secure your future with 100% placement support and top employer connections.',
    },
  ];

  return (
    <>
      {/* SEO Meta Tags using React Helmet */}
      <Helmet>
        <title>Digital Marketing Course in Madurai | 100% Placement | Inymart</title>
        <meta name="description" content="Best Digital Marketing Course in Madurai with 100% placement support. Learn SEO, Social Media, Google Ads. 10,000+ students placed. Enroll now!" />
        <meta name="keywords" content="Digital Marketing Course in Madurai, Digital Marketing Training in Madurai, Best Digital Marketing Institute in Madurai" />
        <link rel="canonical" href="https://www.inymartacademy.com/digital-marketing-course-in-madurai" />
        <meta property="og:title" content="Digital Marketing Course in Madurai | 100% Placement | Inymart" />
        <meta property="og:description" content="Best Digital Marketing Course in Madurai with 100% placement support..." />
        <meta property="og:image" content={IMG2} />
        <meta property="og:url" content="https://www.inymartacademy.com/digital-marketing-course-in-madurai" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Digital Marketing Course in Madurai | 100% Placement | Inymart" />
        <meta name="twitter:description" content="Best Digital Marketing Course in Madurai..." />
        <meta name="twitter:image" content={IMG2} />
        <script type="text/javascript">
          {`
            (function() {
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-S9350SCG80');
            })();
          `}
        </script>
        
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-S9350SCG80"></script>
      </Helmet>

      <div className="min-h-screen bg-black text-white overflow-x-hidden">
        <AnimatePresence>
          {showPopup && <NeonOfferPopup onClose={() => setShowPopup(false)} />}
        </AnimatePresence>

        {/* Hero Section */}
        <section ref={addToRefs} className="relative min-h-screen flex items-center bg-gradient-to-b from-[#110400] via-[#3b1200] to-black">
          <div className="absolute inset-0 opacity-20">
            <img src={IMG1} alt="Background" className="w-full h-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative z-10 w-full">
            <Header />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center py-10">
              <div className="relative animate-in order-2 lg:order-2">
                <div className="absolute -inset-2 bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl blur-xl opacity-20"></div>
                <div className="relative w-full aspect-[16/9] md:h-[400px] rounded-3xl shadow-2xl overflow-hidden">
                  <AnimatePresence>
                    <motion.img
                      key="thumbnail"
                      src={IMG2}
                      alt="Team collaborating"
                      className="w-full h-full object-contain absolute inset-0"
                      initial={{ opacity: 1 }}
                      animate={{ opacity: isVideoOpen ? 0 : 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </AnimatePresence>
                  <VideoPlayIcon
                    youtubeUrl="https://www.youtube.com/embed/wntFLhj5iyc?si=0Tz3URH7KQ8o5RP7"
                    isVideoOpen={isVideoOpen}
                    setIsVideoOpen={setIsVideoOpen}
                  />
                </div>
                {!isVideoOpen && (
                  <>
                    <div className="absolute md:bottom-[-20px] bottom-0 lg:bottom-6 left-4 bg-[#f7d785]/100 backdrop-blur-md p-2 rounded-xl border border-black/50 shadow-lg">
                      <div className="flex justify-center gap-0.2 text-yellow-800">
                        <Star className="w-3 h-3 fill-current" />
                        <Star className="w-3 h-3 fill-current" />
                        <Star className="w-3 h-3 fill-current" />
                        <Star className="w-3 h-3 fill-current" />
                        <Star className="w-3 h-3 fill-current" />
                      </div>
                      <p className="text-gray-800 text-center font-bold mt-1 md:text-sm text-[8px]">
                        4.8/5 (800+ Reviews)
                      </p>
                    </div>
                    <div className="absolute md:bottom-4 sm:bottom-[-23px] right-4 bg-black/50 backdrop-blur-md p-2 rounded-xl text-[10px] lg:text-[14px] font-semibold text-green-300 border border-green-500/30">
                      Next Batch Starts: November 20, 2025
                    </div>
                  </>
                )}
              </div>
              <div className="space-y-6 animate-in order-1 lg:order-1 lg:mt-2">
                <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-orange-200 font-semibold">
                  Madurai's #1 Digital Marketing Institute
                </div>
                <h1 className="text-4xl sm:text-4xl lg:text-3xl font-extrabold leading-tight text-white">
                  Digital Marketing Course in Madurai with{' '}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ff8a00] via-[#ff5a00] to-[#ff2a6c]">
                    100% Placement Support
                  </span>
                </h1>
                <p className="text-md text-orange-100/90">
                  Master SEO, Social Media, Google Ads & Content Marketing in 3 Months | Learn from Google Certified Trainers | Get Hired by Top Companies in Madurai & Beyond
                </p>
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
                    onClick={() => handleOpenPopup('demo')}
                  >
                    Book Free Demo Class <ArrowRight className="w-5 h-5" />
                  </button>
                  <button
                    className="flex items-center justify-center gap-3 border-2 border-orange-700 text-orange-100 px-8 py-3 rounded-full hover:bg-white/10 transition-colors duration-300"
                    onClick={() => handleOpenPopup('counselor')}
                  >
                    Talk to Career Counsellor
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section ref={addToRefs} className="bg-black py-8 -mt-1 relative z-20">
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

        {/* About Section */}
        <section ref={addToRefs} className="relative py-16 bg-black overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center opacity-5" style={{ backgroundImage: `url(${IMG1})` }}></div>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-xl"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-in relative">
                <div className="absolute -inset-3 bg-gradient-to-br from-orange-700 to-transparent rounded-3xl blur-2xl opacity-40"></div>
                <img src={IMG4} alt="Learning Digital Marketing in Madurai" className="relative w-full h-full md:h-[870px] object-cover rounded-2xl shadow-2xl" />
              </div>
              <div className="animate-in p-8 rounded-2xl shadow-2xl space-y-5">
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-500">
                  Why Inymart Academy is Your Top Choice for Digital Marketing Courses in Madurai
                </h2>
                <p className="text-orange-100/80 text-justify leading-relaxed">
                  Founded in 2016 by expert digital marketing professionals, Inymart Academy brings unparalleled expertise to transform your career through top-tier training.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                  {whyInymartCards.map((card, i) => (
                    <div
                      key={i}
                      className="bg-gradient-to-br from-gray-900 to-black p-4 rounded-xl border border-yellow-700/70 hover:border-red-500/100 shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-in"
                    >
                      <card.icon className="w-10 h-10 text-orange-400 d-inline" />
                      <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                      <p className="text-orange-100/70 text-sm leading-relaxed">{card.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section ref={addToRefs} className="relative py-16 bg-black overflow-hidden">
          <div className="absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 w-[800px] h-[800px] bg-orange-900/30 rounded-full blur-3xl pointer-events-none"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-12 animate-in">
              <h2 className="text-4xl font-bold text-white mb-4">
                Your Path to Excelling in Digital Marketing with <span className="text-orange-500">Inymart Academy</span>
              </h2>
              <p className="text-xl text-orange-100/80 max-w-4xl mx-auto leading-relaxed">
                Discover a clear, step-by-step journey to become a skilled digital marketing professional, crafted to provide you with essential expertise and market-ready abilities.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Target, title: 'SEO Excellence', desc: 'Lay a solid groundwork in search engine optimization to enhance online presence and rankings.' },
                { icon: Users, title: 'Social Media Mastery', desc: 'Learn to connect with audiences and boost growth on platforms like Instagram, Facebook, and Twitter.' },
                { icon: Cpu, title: 'AI-Driven Marketing', desc: 'Harness artificial intelligence tools to craft tailored campaigns and improve results.' },
                { icon: BookOpen, title: 'Content Development', desc: 'Create engaging content strategies that attract and convert your ideal audience.' },
                { icon: TrendingUp, title: 'PPC & SEM Skills', desc: 'Master pay-per-click advertising and search engine marketing for maximum returns.' },
                { icon: Briefcase, title: 'Career Advancement', desc: 'Refine your resume, excel in interviews, and land your dream job with personalized career guidance.' },
              ].map((card, i) => (
                <div key={i} className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-yellow-700/70 hover:border-red-500/100 shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-in">
                  <card.icon className="w-10 h-10 text-orange-400 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                  <p className="text-orange-100/70 text-sm leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-16 animate-in">
              <h3 className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-orange-300 to-red-400 mb-6">
                Enroll now in our digital marketing course in Madurai—available both online and offline—and gain 100% placement assistance to launch your career with confidence!
              </h3>
              <button
                onClick={() => handleOpenPopup('demo')}
                className="bg-gradient-to-r from-[#ff7a00] to-[#ff3a00] text-white px-10 py-4 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg hover:shadow-orange-500/40 text-lg"
              >
                Book Free Demo Class
              </button>
            </div>
          </div>
        </section>

        {/* Syllabus Section */}
        <section ref={addToRefs} className="py-2" style={{ backgroundImage: `linear-gradient(to bottom, #000000, #150600, #000000)` }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Your Shortcut to Digital Marketing Success</h2>
              <p className="text-xl text-orange-100/80 max-w-3xl mx-auto">
                Battle-tested strategies from Madurai's elite marketing experts. Transform from beginner to industry authority in 7 strategic phases—with guaranteed placement in your dream role.
              </p>
            </div>
            <div className="relative">
              <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-orange-500/0 via-orange-500/50 to-orange-500/0 hidden md:block"></div>
              {[
                { icon: Target, title: 'SEO Excellence', desc: 'Crush competitors with advanced keyword targeting, technical audits, and white-hat link acquisition. Skyrocket organic traffic by 300% and claim page-one dominance that employers crave.' },
                { icon: Users, title: 'Social Media Mastery', desc: 'Engineer viral content that stops the scroll. Command Instagram, Facebook, LinkedIn, and Twitter algorithms to build rabid audiences—skills top agencies pay ₹80K+ monthly for.' },
                { icon: Cpu, title: 'AI-Driven Marketing', desc: 'Weaponize ChatGPT, machine learning, and automation to 10X productivity. Slash campaign costs by 70% while mastering the #1 skill recruiters demand in 2025.' },
                { icon: BookOpen, title: 'Content Strategy', desc: 'Craft magnetic blogs, videos, and emails that rank, engage, and sell. Build a portfolio of real results that lands interviews with Fortune 500 brands instantly.' },
                { icon: TrendingUp, title: 'PPC & Paid Ads', desc: 'Deploy laser-targeted Google Ads, Facebook campaigns, and retargeting funnels. Generate 5-10X ROAS consistently—become the paid ads specialist every company desperately needs.' },
                { icon: Briefcase, title: 'Analytics and Growth', desc: 'Decode user behavior with GA4, heatmaps, and conversion path analysis. Present data-driven insights that prove you are promotion-ready and worth premium salaries' },
                { icon: Briefcase, title: 'Placement and Career Launch', desc: 'Land your dream job with our 100% placement support. Get interview-ready with resume building, mock interviews, and direct connections to 200+ hiring partners' },
              ].map((module, i) => (
                <div key={i} className={`flex md:items-center mb-10 lg:mb-[120px] animate-in ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="hidden md:flex w-1/2">
                    <div className={`w-full flex ${i % 2 === 0 ? 'justify-end pr-8' : 'justify-start pl-8'}`}>
                      <div className="bg-black/30 border border-white/50 backdrop-blur-sm p-6 rounded-lg w-full max-w-md">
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
        <section ref={addToRefs} className="py-16 bg-[#0A0A0A] relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Unlock the <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-400">Industry-Standard Tool Kit</span>
            </h2>
            <p className="text-xl text-orange-100/80 max-w-3xl mx-auto mb-12">
              Gain practical experience with leading tools and software used by experts to stay competitive.
            </p>
            <div className="space-y-6">
              <Marquee duration={40} direction="right">
                {topRowLogos.map((tool, index) => <LogoItem key={`top-${index}`} tool={tool} />)}
              </Marquee>
              <Marquee duration={40} direction="left">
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
              <h2 className="text-4xl font-bold text-white mb-4">Get Job-Ready with Inymart Academy’s Digital Training!</h2>
            </div>
            <div className="overflow-x-auto">
              <div className="min-w-[800px] bg-gradient-to-br from-gray-900 to-black rounded-2xl shadow-2xl border border-orange-500/20 overflow-hidden">
                <div className="grid grid-cols-12 bg-black/50 backdrop-blur-sm p-4 border-b border-orange-500/30">
                  <div className="col-span-4 text-lg font-bold text-orange-400 flex items-center">FOCUS</div>
                  <div className="col-span-4 text-lg font-bold text-orange-400 flex items-center">ROLES</div>
                  <div className="col-span-4 text-lg font-bold text-orange-400 flex items-center">JOB DESCRIPTION</div>
                </div>
                {careerData.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`grid grid-cols-12 p-6 border-b border-white/10 last:border-b-0 hover:bg-orange-900/10 transition-colors duration-300 animate-in ${index % 2 === 0 ? 'bg-gray-800/20' : 'bg-gray-900/20'}`}
                  >
                    <div className="col-span-4 flex items-center">
                      <div className="relative flex items-center">
                        <div className="absolute left-0 w-0 h-0 border-t-[20px] border-t-transparent border-l-[30px] border-l-orange-500 border-b-[20px] border-b-transparent"></div>
                        <span className="pl-10 text-white font-semibold bg-orange-500/20 py-2 px-4 rounded-r-full">{item.focus}</span>
                      </div>
                    </div>
                    <div className="col-span-4 flex flex-col justify-center">
                      <ul className="list-disc pl-5 space-y-1 text-orange-100/90">
                        {item.roles.map((role, rIndex) => (
                          <li key={rIndex} className="text-sm md:text-base">{role}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-span-4 flex items-center text-orange-100/80 text-sm md:text-base">
                      {item.description}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="text-center mt-16 animate-in">
              <h3 className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-orange-300 to-red-400 mb-6">
                Kickstart Your Journey! Enjoy 100% Placement Assistance, flexible online & offline classes in Madurai, and an updated syllabus for 2025 success. Enroll now in our digital marketing course in Madurai and unleash your potential!
              </h3>
              <button
                onClick={() => handleOpenPopup('demo')}
                className="bg-gradient-to-r from-[#ff7a00] to-[#ff3a00] text-white px-10 py-4 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg hover:shadow-orange-500/40 text-lg"
              >
                Book Free Demo Class
              </button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section ref={addToRefs} className="relative py-14 bg-black overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-gradient-to-t from-orange-900/20 to-transparent rounded-full blur-3xl pointer-events-none"></div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Frequently Asked <span className="text-orange-500">Questions</span></h2>
              <p className="text-xl text-orange-100/80 max-w-3xl mx-auto">Got questions? We’ve got you covered! Check out the top queries from aspiring digital marketers in Madurai, answered here for you.</p>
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
                        exit={{ height: 0, opacity: 0 }}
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
            <h2 className="text-4xl font-bold mb-6">Begin your career in <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ff8a00] via-[#ff5a00] to-[#ff2a6c]">
                 DIGITAL MARKETING!
                </span></h2>
            <p className="text-xl text-orange-100/80 mb-8 leading-relaxed">
             Get 100% placement assistance, flexible online & offline classes in Madurai, and a fully updated 2025 syllabus.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-in">
              <button
                className="bg-gradient-to-r from-[#ff7a00] to-[#ff3a00] text-white px-10 py-4 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg hover:shadow-orange-500/40 text-lg"
                onClick={() => handleOpenPopup('demo')}
              >
                Enroll now and unlock your potential for success!
              </button>
            </div>
          </div>
        </section>

        <Footer />
        <PopupForm isOpen={isPopupOpen} onClose={closePopup} formType={formType} />
        <WhatsAppIcon />
      </div>
    </>
  );
};

export default function App() {
  return (
    <HelmetProvider>
      <PopupProvider>
        <DiplomaDigitalMarketing />
      </PopupProvider>
    </HelmetProvider>
  );
}