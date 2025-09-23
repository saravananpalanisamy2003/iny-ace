
import React, { useEffect, useRef } from 'react';
import { ArrowRight, Target, Cpu, MapPin, Award, Users, Package, DollarSign, Lightbulb } from 'lucide-react';
import { gsap } from 'gsap';
import { usePopup, PopupForm } from '../pages/PopupSolution';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from '../Header';
import Footer from '../Footer';
import IMG4 from '../../assets/IMG17.jpeg';
import IMG5 from '../../assets/bg6.jpg';
import IMG6 from '../../assets/IMG2.jpg';
import IMG7 from '../../assets/IMG3.jpeg';
import SocialFAQ from './SocialFAQ';
import IMG8 from '../../assets/IMG9.jpeg';
import IMG9 from '../../assets/IMG8.jpeg';
import IMG10 from '../../assets/IMG7.jpeg';
import ai1 from '../../assets/ai1.jpg';
import ai2 from '../../assets/ai2.jpg';
import ai3 from '../../assets/ai3.jpg';
import ai4 from '../../assets/ai4.jpg';
import ai5 from '../../assets/ai5.jpg';
import whatsappIcon from '../../assets/whatsapp.png';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export default function SocialMediaTrichy() {
  const { isPopupOpen, openPopup, closePopup } = usePopup();
  const pageRef = useRef(null);
  const counterRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('.animated-section');
      sections.forEach((section) => {
        const elems = section.querySelectorAll('.animate-in');
        gsap.fromTo(
          elems,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
            },
          }
        );
      });

      if (counterRef.current) {
        gsap.from(counterRef.current, {
          textContent: 0,
          duration: 2,
          ease: 'power1.inOut',
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: counterRef.current,
            start: 'top 90%',
          },
        });
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Replace the existing 'gameChangerFeatures' array with this one
  // Replace the existing 'gameChangerFeatures' array with this one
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

const gameChangerFeatures = [
  { 
    icon: Target, 
    title: "ROI-Driven Strategies", 
    description: "Learn to craft campaigns that convert followers into paying clients, with real Trichy examples like boosting a local cafe's foot traffic by 40% via Instagram Reels.", 
    image: ai1 // Free Pixabay AI illustration
  },
  { 
    icon: Cpu, 
    title: "AI-Powered Efficiency", 
    description: "As a busy entrepreneur, time is money. Master AI tools for automated content creation and ad optimization—saving you hours while amplifying reach.", 
    image: ai2 // Free AI-generated vector
  },
  { 
    icon: MapPin, 
    title: "Local GEO Mastery", 
    description: "Target Trichy-specific audiences with geo-fencing on Facebook and Google My Business integration, ensuring your ads hit nearby prospects ready to buy.", 
    image: ai3 // Freepik AI-generated flat design
  },
  { 
    icon: Lightbulb, 
    title: "Entrepreneur-Focused Modules", 
    description: "Tailored for business owners—no beginner basics. Dive into scaling tactics like influencer collaborations for Trichy markets and crisis management for brand protection.", 
    image: ai4 // Freepik AI illustration
  },
  { 
    icon: Users, 
    title: "Flexible for Hustlers", 
    description: "Weekend batches, live online sessions, or in-person at our Trichy center. Fit learning around your schedule without pausing your empire-building.", 
    image: ai5 // Another Freepik AI-generated scene
  }
];

  const highlights = [
    { icon: Package, title: "Hands-On Projects", description: "Build and launch a live campaign for your own business during the course—track results in real-time." },
    { icon: Award, title: "Certification with Edge", description: "Earn a dual certificate (course completion + AI Social Media Specialist) that's recognized by Trichy employers and boosts your LinkedIn profile." },
    { icon: DollarSign, title: "Affordable & Value-Packed", description: "Just ₹15,999 (limited-time offer)—includes lifetime access to updates, tools worth ₹5,000, and a private entrepreneur network." },
    { icon: Users, title: "Small Batches for Big Impact", description: "Max 10 students per class for personalized feedback from our 12+ year expert trainer." }
  ];

  return (
    <div ref={pageRef} className="min-h-screen bg-[#14100C] text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col animated-section">
        <div className="absolute inset-0 bg-gradient-to-b from-[#14100C] via-[#14100C] to-[#25170A] z-0" />
        <div className="absolute inset-0 opacity-80">
          <img src="https://images.pexels.com/photos/7130475/pexels-photo-7130475.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" className="w-full h-full object-cover" alt="Warm texture" />
        </div>
        <div className="absolute inset-0 bg-black/50" />

        <Header />

        <div className="relative z-10 flex-grow flex items-center justify-center py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left animate-in">
              <h1 className="text-4xl lg:text-4xl font-extrabold mb-6 leading-tight">
                Make Your Business Grow Like Crazy with the Best
                <span className="block mt-2 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                  Social Media Course in Trichy
                </span>
              </h1>
              <p className="text-lg text-orange-100/80 max-w-2xl mx-auto text-justify lg:mx-0 mb-8">
                Are you a Trichy business owner struggling to turn social media likes into loyal customers? Or an entrepreneur tired of wasting ad budgets on generic campaigns that don't deliver ROI? Imagine dominating your local markets with laser-focused strategies that skyrocket your leads by 3x in just 45 days. Our Social Media Course in Trichy is designed exclusively for go-getters like you, blending hands-on tactics with AI tools to build unbreakable online empires. No fluff, just results. Enroll now and transform your business!
              </p>
              <button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-10 py-4 rounded-full font-bold transition-all duration-300 shadow-2xl hover:shadow-orange-500/40 transform hover:scale-105 text-xl inline-flex items-center gap-3" onClick={openPopup}>
                Grow with us <ArrowRight className="w-6 h-6" />
              </button>
            </div>
            <div className="relative animate-in">
              <div className="absolute -inset-2 bg-gradient-to-r from-amber-500 to-red-600 rounded-3xl blur-xl opacity-40" />
              <img src={IMG5} alt="Entrepreneurs collaborating" className="relative w-full h-full md:h-[400px] object-cover rounded-2xl shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Advantage Section */}
      <section className="py-14 bg-[#1a140f] animated-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative animate-in">
            <div className="absolute -inset-3 bg-orange-900/50 rounded-3xl blur-2xl opacity-50" />
            <img src={IMG4} alt="Trichy street" className="relative rounded-2xl shadow-xl w-full" />
          </div>
          <div className="animate-in">
            <h2 className="text-4xl font-bold mb-6">
              Your <span className="text-orange-500">Secret Weapon</span> in India's Competitive Market
            </h2>
            <p className="text-lg text-orange-100/80 max-w-2xl">
              In Trichy's competitive landscape—from bustling retail shops in Chennai to emerging startups in Trichy media isn't optional; it's your key to success. But generic courses won't cut it. Ours stands out by focusing on tangible, local, entrepreneurial wins.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-14 bg-[#14100C] animated-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-20">
          {gameChangerFeatures.map((feature, index) => (
            <div key={index} className={`grid grid-cols-1 lg:flex gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="relative animate-in lg:w-1/2">
                <div className="absolute -inset-3 bg-gradient-to-r from-amber-700 to-red-800 rounded-2xl blur-xl opacity-20" />
                <img src={feature.image} alt={feature.title} className="relative rounded-2xl w-full shadow-lg" />
              </div>
              <div className="space-y-4 animate-in lg:w-1/2">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white">{feature.title}</h3>
                <p className="text-lg text-orange-100/80 leading-relaxed max-w-2xl">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="py-14 bg-[#1a140f] relative overflow-hidden animated-section">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')] opacity-[0.03]" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4 animate-in">
            Actionable Training, <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Real Results</span>
          </h2>
          <p className="text-xl text-orange-100/80 max-w-3xl mx-auto mb-16 animate-in">
            Forget theory-heavy lectures. This Social Media Course in Trichy is packed with actionable insights to fuel your business growth:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {highlights.map((item, index) => (
              <div key={index} className="bg-[#211812] p-8 rounded-3xl border border-orange-500/20 transform transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/50 hover:bg-[#2a1e16] animate-in">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500/20 to-red-600/20 rounded-2xl flex items-center justify-center border border-orange-500/30 mb-6">
                  <item.icon className="w-8 h-8 text-orange-400" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-orange-100/70 leading-relaxed">{item.description}</p>
                {item.title === "Affordable & Value-Packed" && (
                  <div className="mt-4 text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                    ₹15,999 <span className="text-lg text-gray-400">(limited-time offer)</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
<SocialFAQ/>
      {/* Social Proof */}
      <section className="py-10 bg-[#14100C] animated-section">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4 animate-in">
            Join a Network of <span className="text-orange-500">Winners</span>
          </h2>
          <p className="text-xl text-orange-100/80 leading-relaxed animate-in">
            Join over <span ref={counterRef} className="text-5xl font-extrabold bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent">200+</span>+ Trichy entrepreneurs who've doubled their online sales post-course.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-14 animated-section">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Person working" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14100C] via-[#14100C_c0] to-[#14100C]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-8 animate-in">Ready to be next?</h2>
          <div className="animate-in">
            <button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-12 py-4 rounded-full font-bold transition-all duration-300 shadow-2xl hover:shadow-orange-500/40 transform hover:scale-105 text-xl" onClick={openPopup}>
              Enquire Now
            </button>
          </div>
        </div>
      </section>

      <Footer />
      <PopupForm isOpen={isPopupOpen} onClose={closePopup} />
      {/* Add WhatsApp Icon */}
      <WhatsAppIcon />
    </div>
  );
}
