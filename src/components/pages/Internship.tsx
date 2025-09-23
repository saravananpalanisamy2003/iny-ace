import React from 'react';
import { ArrowRight, CheckCircle, IndianRupee, Briefcase, Users, Award, Code, Mail, MessageSquare, Quote } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from '../Header';
import { usePopup, PopupForm } from '../pages/PopupSolution';
import Footer from '../Footer';
import IMG10 from '../../assets/IMG14.jpeg'
import IMG11 from '../../assets/IMG15.jpeg'
import whatsappIcon from '../../assets/whatsapp.png';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);
const WhatsAppIcon = () => {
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

// Reusing the same theme background for brand consistency
const SunriseBackground = () => (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#1a110a]">
        <div className="absolute -top-1/2 -left-1/4 h-[1000px] w-[1000px] rounded-full bg-gradient-radial from-red-900/40 via-transparent to-transparent blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-1/2 -right-1/4 h-[1000px] w-[1000px] rounded-full bg-gradient-radial from-orange-900/30 via-transparent to-transparent blur-3xl animate-pulse-slow-delay"></div>
    </div>
);

// Reusable animated title for sections
const AnimatedTitle = ({ children, className }) => (
    <h2 className={`text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 bg-clip-text text-transparent animate-item ${className}`}>
        {children}
    </h2>
);


export default function Internship() {
    const { isPopupOpen, openPopup, closePopup } = usePopup(); // Get openPopup here
    const mainRef = React.useRef(null);
    
    // --- YOUR INTERNSHIP CONTENT ---
    const pageContent = {
        hero: {
            title: "Digital Marketing Internship in Trichy",
            subtitle: "Launch Your Career with Inymart Academy",
            description: "This isn't just an internship; it's your launchpad. Get the real-world skills, hands-on experience, and expert mentorship you need to go from learner to leader in the digital marketing industry."
        },
        whyChooseUs: [
            { icon: IndianRupee, title: "Paid Internship", description: "Your talent and time are valuable. Earn a competitive stipend while you learn and contribute to real projects." },
            { icon: Code, title: "Hands-On Projects", description: "Move beyond theory. You'll work on live digital marketing campaigns for SEO, PPC, and social media." },
            { icon: Users, title: "Expert Mentors", description: "You're not alone. Learn directly from seasoned professionals dedicated to your growth and career success." },
            { icon: Award, title: "Professional Certification", description: "Graduate with a recognized certificate that validates your skills and boosts your professional profile." }
        ],
        whoShouldApply: [
            "Students pursuing marketing or business.",
            "Recent graduates eager to start a career.",
            "Passionate learners craving real-world exposure.",
            "Anyone in the Trichy region ready to commit."
        ],
        whatYouWillLearn: [
            "Advanced SEO & SEM Strategies",
            "Paid Campaign Management",
            "Content Creation & Email Marketing",
            "Data Analytics & Reporting",
        ],
        successStory: {
            name: "Priya Kumar",
            role: "Ex-Intern, Now Digital Strategist",
            quote: "The Inymart internship was a game-changer. I went from having classroom knowledge to managing real client budgets in three months. The mentorship gave me the confidence to land my dream job immediately after.",
            image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        },
        howToApply: {
            title: "Ready to Launch Your Career?",
            description: "Your application is the first step. Submit your resume and a brief letter explaining why you're passionate about digital marketing. We review every application personally.",
            cta: "Apply for Internship"
        }
    };

    React.useEffect(() => {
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
                yPercent: -20, ease: 'none',
                scrollTrigger: { trigger: '.parallax-container', start: 'top bottom', end: 'bottom top', scrub: true }
            });
            // Timeline animation
            gsap.from('.timeline-line', {
                scaleY: 0,
                duration: 2,
                ease: 'power2.inOut',
                scrollTrigger: { trigger: '.timeline-section', start: 'top 60%' }
            });

        }, mainRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={mainRef} className="bg-[#1a110a] text-white font-sans overflow-x-hidden">
            <SunriseBackground />

            {/* Header is positioned inside the Hero Section */}
            
            <main className="relative z-10">
                {/* --- HERO SECTION --- */}
                <section className="relative h-screen flex items-center justify-center text-center overflow-hidden animated-section">
                    <div className="absolute top-0 left-0 right-0 z-50">
                        <Header />
                    </div>
                    <div className="absolute inset-0 parallax-container">
                        
                        <img src={IMG10} alt="Digital road leading to a sunrise" className="parallax-image absolute inset-0 h-full w-full object-cover opacity-40"/>
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1a110a] via-[#1a110a]/60 to-transparent"></div>
                    </div>
                    <div className="relative max-w-5xl mx-auto px-6 py-10">
                        <h1 className="text-4xl md:text-6xl  font-bold leading-tight mb-4 animate-item bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 bg-clip-text text-transparent">
                            {pageContent.hero.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-orange-200 font-semibold mb-8 animate-item">
                            {pageContent.hero.subtitle}
                        </p>
                        <p className="text-lg md:text-xl text-orange-200/80 max-w-3xl mx-auto mb-10 leading-relaxed animate-item">
                            {pageContent.hero.description}
                        </p>
                        <div className="animate-item">
                            <button className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-black transition-all duration-300 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-lg hover:from-orange-500 hover:to-yellow-500 shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 transform hover:scale-105" onClick={openPopup}>
                                Begin Your Journey <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                            </button>
                          
                        </div>
                    </div>
                </section>

                {/* --- WHY CHOOSE US (TIMELINE LAYOUT) --- */}
                <section className="py-14 timeline-section">
                    <div className="max-w-4xl mx-auto px-6">
                        <div className="text-center mb-16 animated-section">
                            <AnimatedTitle>Your Journey With Us</AnimatedTitle>
                        </div>
                        <div className="relative">
                            <div className="timeline-line absolute left-1/2 -ml-[2px] h-full w-1 bg-orange-500/20 origin-top"></div>
                            {pageContent.whyChooseUs.map((item, index) => (
                                <div key={index} className={`relative mb-20 animated-section`}>
                                    <div className={`flex items-center ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                                        <div className="flex-1">
                                            <div className={`p-6 ml-10 mr-10 bg-black/20 backdrop-blur-sm border border-orange-500/20 rounded-lg shadow-lg hover:shadow-orange-500/20 hover:border-orange-500 transition-all animate-item ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                                                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                                                <p className="text-orange-200/80">{item.description}</p>
                                            </div>
                                        </div>
                                        <div className="absolute left-1/2 -translate-x-1/2 h-16 w-16 rounded-full bg-orange-900 border-4 border-orange-500 flex items-center justify-center animate-item">
                                            <item.icon className="w-8 h-8 text-orange-400" />
                                        </div>
                                        <div className="flex-1"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* --- THE EXPERIENCE SECTION --- */}
                <section className="py-14 bg-black/20 animated-section">
                    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="animate-item">
                            <AnimatedTitle className="mb-8">The Internship Experience</AnimatedTitle>
                            <h3 className="text-xl font-semibold text-orange-300 mb-4">Who We're Looking For:</h3>
                             <ul className="space-y-3 mb-8">
                                {pageContent.whoShouldApply.map((item, index) => (
                                    <li key={index} className="flex items-center"><CheckCircle className="w-5 h-5 text-orange-400 mr-3" /><span className="text-orange-200/90">{item}</span></li>
                                ))}
                            </ul>
                             <h3 className="text-xl font-semibold text-orange-300 mb-4">What You'll Master:</h3>
                             <ul className="space-y-3">
                                {pageContent.whatYouWillLearn.map((item, index) => (
                                    <li key={index} className="flex items-center"><CheckCircle className="w-5 h-5 text-orange-400 mr-3" /><span className="text-orange-200/90">{item}</span></li>
                                ))}
                            </ul>
                        </div>
                        <div className="h-[550px] rounded-2xl overflow-hidden animate-item">
                            
                            <img src={IMG11} alt="Young professional team working together" className="w-full h-full object-cover"/>
                        </div>
                    </div>
                </section>

                {/* --- SUCCESS STORY --- */}
                {/* <section className="py-14 animated-section">
                    <div className="max-w-4xl mx-auto px-6 text-center">
                        <img src={pageContent.successStory.image} alt={pageContent.successStory.name} className="w-24 h-24 rounded-full mx-auto mb-6 border-4 border-orange-500/50 animate-item"/>
                        <div className="relative animate-item">
                            <Quote className="absolute -top-4 -left-4 w-12 h-12 text-orange-500/20" />
                            <p className="text-xl italic text-orange-200/90 mb-6 leading-relaxed">"{pageContent.successStory.quote}"</p>
                            <Quote className="absolute -bottom-4 -right-4 w-12 h-12 text-orange-500/20 transform rotate-180" />
                        </div>
                        <div className="animate-item">
                            <h4 className="text-xl font-bold text-white">{pageContent.successStory.name}</h4>
                            <p className="text-orange-400">{pageContent.successStory.role}</p>
                        </div>
                    </div>
                </section> */}
                
                {/* --- REGISTRATION CTA --- */}
                <section className="py-14 animated-section">
                    <div className="relative max-w-5xl mx-auto px-6 py-16 text-center overflow-hidden border border-orange-500/20 rounded-2xl bg-black/20 backdrop-blur-md">
                        <div className="relative">
                            <AnimatedTitle className="mb-6">{pageContent.howToApply.title}</AnimatedTitle>
                            <p className="text-lg text-orange-200 mb-10 leading-relaxed max-w-3xl mx-auto animate-item">{pageContent.howToApply.description}</p>
                            <div className="animate-item">
                               <button className="group relative inline-flex items-center justify-center px-10 py-4 text-xl font-bold text-black transition-all duration-300 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-lg hover:from-orange-500 hover:to-yellow-500 shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 transform hover:scale-105" onClick={openPopup}>
                                    <span className="flex items-center justify-center"><Mail className="w-6 h-6 mr-3" /> {pageContent.howToApply.cta}</span>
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