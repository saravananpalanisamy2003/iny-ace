import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, CheckCircle, Award, Users, Code, MapPin, Calendar, UserCheck } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from '../Header';
import Footer from '../Footer';
import IMG10 from '../../assets/IMG16.jpeg' 
import { usePopup, PopupForm } from '../pages/PopupSolution';
import IMG11 from '../../assets/IMG17.jpeg'
import IMG12 from '../../assets/IMG18.jpeg'
import IMG13 from '../../assets/IMG19.jpeg'
import IMG14 from '../../assets/IMG2.jpg'
import IMG15 from '../../assets/IMG12.jpeg'
import whatsappIcon from '../../assets/whatsapp.png';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);
const WhatsAppIcon = () => {
  const shouldReduceMotion = useReducedMotion();

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/918056553322', '_blank');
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
// Background with a warm, glowing sunrise/lava feel
const SunriseBackground = () => (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#1a110a]">
        <div className="absolute -top-1/2 -left-1/4 h-[1000px] w-[1000px] rounded-full bg-gradient-radial from-red-900/40 via-transparent to-transparent blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-1/2 -right-1/4 h-[1000px] w-[1000px] rounded-full bg-gradient-radial from-orange-900/30 via-transparent to-transparent blur-3xl animate-pulse-slow-delay"></div>
    </div>
);

// Accordion Item Component for Workshop Highlights
const AccordionItem = ({ title, content, isOpen, onClick }) => (
    <div className="border border-orange-500/20 rounded-lg overflow-hidden animate-item bg-black/20 backdrop-blur-sm">
        <button onClick={onClick} className="w-full flex justify-between items-center p-5 text-left hover:bg-orange-900/40 transition-colors">
            <span className="text-lg font-semibold text-white">{title}</span>
            <ChevronDown className={`w-6 h-6 text-orange-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        
        <div className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
            <div className="overflow-hidden">
                <p className="p-5 text-orange-200 bg-black/20">{content}</p>
            </div>
        </div>
    </div>
);

export default function Workshop() {
      const { isPopupOpen, openPopup, closePopup } = usePopup(); // Get openPopup here
    const mainRef = useRef(null);
    const [openAccordion, setOpenAccordion] = useState(0);

    // --- YOUR PROVIDED CONTENT, STRUCTURED FOR THE NEW DESIGN ---
    const workshopContent = {
        title: "Digital Marketing Workshop",
        location: "Trichy",
        subtitle: "Master the Skills to Grow Your Career",
        description: "Join Inymart Academy’s expert-led workshop designed to give you practical knowledge and actionable strategies in digital marketing. Whether you are a student, business owner, or marketing enthusiast, our workshop covers everything you need to succeed online.",
        whyAttend: [
            { icon: Code, title: "Hands-On Learning", text: "Engage in practical exercises and analyze real-world case studies to build applicable skills." },
            { icon: Users, title: "Expert Trainers", text: "Learn from seasoned digital marketing professionals with years of industry experience." },
            { icon: Award, title: "Get Certified", text: "Earn a certificate upon completion to enhance your professional resume and showcase your new expertise." },
            { icon: MapPin, title: "Local Focus", text: "Designed for participants in Trichy with relevant, local case examples and networking opportunities." },
        ],
        whoShouldJoin: [
            "Students and freshers looking to start a career.",
            "Local business owners wanting to grow online.",
            "Marketing professionals seeking to upskill.",
            "Anyone interested in modern marketing techniques.",
        ],
        highlights: [
            { title: "Intro to DM & Tools", content: "Get a comprehensive introduction to foundational digital marketing concepts and the essential tools used by professionals today." },
            { title: "SEO & Ranking Strategies", content: "Discover powerful strategies to improve website SEO, perform keyword research, and achieve higher search engine rankings." },
            { title: "Social Media Campaigns", content: "Learn the art of creating and managing successful social media campaigns that engage audiences and build brand loyalty." },
            { title: "Google Ads Mastery", content: "Understand how to use paid advertising platforms like Google Ads effectively to drive targeted traffic and generate leads." },
            { title: "Analytics & Tracking", content: "Master the skills of tracking campaign performance with analytics tools, allowing you to measure ROI and make data-driven decisions." },
        ],
        register: {
            title: "Register for the Workshop in Trichy",
            text: "Take the next step in your digital marketing journey. Register now to boost your skills, connect with industry experts, and get certified with Inymart Academy.",
        }
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.utils.toArray('.animated-section').forEach(section => {
                const elems = section.querySelectorAll('.animate-item');
                gsap.fromTo(elems,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.15,
                        scrollTrigger: { trigger: section, start: 'top 85%', toggleActions: 'play none none reverse' }
                    }
                );
            });
             gsap.to('.parallax-image', {
                yPercent: -15, ease: 'none',
                scrollTrigger: { trigger: '.parallax-container', start: 'top bottom', end: 'bottom top', scrub: true }
            });
        }, mainRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={mainRef} className="bg-[#1a110a] text-white font-sans overflow-x-hidden">
            <SunriseBackground />

            <main className="relative z-10">
                {/* --- HERO SECTION --- */}
                <section className="relative h-screen flex items-center justify-center text-center overflow-hidden animated-section">
                    {/* --- ✅ HEADER MOVED AND POSITIONED HERE --- */}
                    <div className="absolute top-0 left-0 right-0 z-50">
                        {/* Ensure your Header component has a transparent background, e.g., bg-transparent */}
                        <Header />
                    </div>

                    <div className="absolute inset-0 parallax-container">
                         
                        <img src={IMG10} alt="Person watching a sunrise" className="parallax-image absolute inset-0 h-full w-full object-cover opacity-50"/>
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1a110a] via-[#1a110a]/50 to-transparent"></div>
                    </div>
                    <div className="relative max-w-5xl mx-auto px-6">
                        <h1 className="text-4xl md:text-6xl font-bold p-2 leading-tight mb-4 animate-item bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 bg-clip-text text-transparent">
                            {workshopContent.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-orange-200 font-semibold mb-8 animate-item">
                            {workshopContent.subtitle}
                        </p>
                        <p className="text-lg md:text-xl text-orange-200/80 max-w-3xl mx-auto mb-10 leading-relaxed animate-item">
                            {workshopContent.description}
                        </p>
                        <div className="animate-item">
                            <button className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-black transition-all duration-300 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-lg hover:from-orange-500 hover:to-yellow-500 shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 transform hover:scale-105" onClick={openPopup}>
                                Register Now <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                            </button>
                           
                        </div>
                    </div>
                </section>

                {/* --- WHY ATTEND SECTION (VERTICAL LAYOUT) --- */}
                <section className="py-8 animated-section">
                    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            {workshopContent.whyAttend.map((item, index) => (
                                <div key={index} className="flex items-start animate-item">
                                    <div className="flex-shrink-0 h-16 w-16 rounded-full bg-orange-900/50 border border-orange-500/30 flex items-center justify-center mr-6">
                                        <item.icon className="w-8 h-8 text-orange-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                                        <p className="text-orange-200/80 leading-relaxed">{item.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="h-[500px] rounded-2xl overflow-hidden animate-item">
                            
                            <img src={IMG11} alt="Engaged workshop audience" className="w-full h-full object-cover"/>
                        </div>
                    </div>
                </section>
                
                 {/* --- WHO SHOULD JOIN & WORKSHOP GALLERY --- */}
                <section className="py-14 bg-black/20 animated-section">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-item">Is This Workshop For You?</h2>
                            <p className="text-xl text-orange-300 mb-12 max-w-3xl mx-auto animate-item">This workshop is perfect for the ambitious minds ready to make an impact.</p>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-4 pt-12">
                                    <img src={IMG12} alt="Workshop collaboration" className="h-64 w-full object-cover rounded-lg animate-item"/>
                                    <img src={IMG13} alt="Team brainstorming" className="h-64 w-full object-cover rounded-lg animate-item"/>
                                </div>
                                <div className="space-y-4">
                                     <img src={IMG14} alt="Presenter at a workshop" className="h-64 w-full object-cover rounded-lg animate-item"/>
                                     <img src={IMG15} alt="Networking at a seminar" className="h-64 w-full object-cover rounded-lg animate-item"/>
                                </div>
                            </div>
                            <div>
                                <ul className="space-y-4">
                                    {workshopContent.whoShouldJoin.map((item, index) => (
                                        <li key={index} className="flex text-lg p-4 bg-orange-900/30 rounded-lg border border-orange-500/20 animate-item">
                                            <CheckCircle className="w-7 h-7 text-orange-400 mr-4 mt-1 flex-shrink-0" />
                                            <span className="text-orange-200">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- WORKSHOP HIGHLIGHTS (ACCORDION) --- */}
                <section className="py-14 animated-section">
                    <div className="max-w-4xl mx-auto px-6">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-item">Workshop Highlights</h2>
                            <p className="text-xl text-orange-300 max-w-3xl mx-auto animate-item">A curriculum designed for immediate, real-world application.</p>
                        </div>
                        <div className="space-y-4">
                            {workshopContent.highlights.map((item, index) => (
                                <AccordionItem key={index} title={item.title} content={item.content} isOpen={openAccordion === index} onClick={() => setOpenAccordion(openAccordion === index ? -1 : index)} />
                            ))}
                        </div>
                    </div>
                </section>
                
                {/* --- REGISTRATION CTA --- */}
                <section className="py-14 animated-section">
                    <div className="relative max-w-5xl mx-auto px-6 py-16 text-center overflow-hidden border border-orange-500/20 rounded-2xl bg-black/20 backdrop-blur-md">
                        <div className="absolute inset-0 z-0 opacity-20">
                             
                            <img src="https://images.pexels.com/photos/2156881/pexels-photo-2156881.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Abstract light trails" className="w-full h-full object-cover"/>
                        </div>
                        <div className="relative">
                            <h2 className="text-3xl md:text-4xl font-bold text-white animate-item mb-6">{workshopContent.register.title}</h2>
                            <p className="text-lg text-orange-200 mb-10 leading-relaxed max-w-3xl mx-auto animate-item">{workshopContent.register.text}</p>
                            <div className="animate-item">
                               <button className="group relative inline-flex items-center justify-center px-10 py-4 text-xl font-bold text-black transition-all duration-300 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-lg hover:from-orange-500 hover:to-yellow-500 shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 transform hover:scale-105" onClick={openPopup}>
                                    <span className="flex items-center justify-center"><Calendar className="w-6 h-6 mr-3" /> Secure Your Spot</span>
                                </button>
                                
                            </div>
                        </div>
                    </div>
                </section>
            </main>
 <PopupForm isOpen={isPopupOpen} onClose={closePopup} />
            <Footer />
              {/* Add WhatsApp Icon */}
      <WhatsAppIcon />
        </div>
    );
}