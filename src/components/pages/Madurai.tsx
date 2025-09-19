import React, { useEffect, useRef } from 'react';
import { FaPlayCircle, FaRobot, FaLaptopCode, FaStar, FaGoogle, FaArrowRight, FaUserTie, FaPencilRuler, FaChartLine, FaBullhorn, FaPhoneAlt, FaAward } from 'react-icons/fa';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import madhu from '../../assets/hr.png';
import ceo from '../../assets/ceo.png';
import shan from '../../assets/shan.png';
import deen from '../../assets/deen.png';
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
import { useLocation } from 'react-router-dom';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Testimonial Slider Component (Right to Left - Smooth Infinite, Full-Width with Overlays)
const TestimonialSliderRightToLeft = ({ testimonials }) => {
  const scrollRef = useRef(null);
  const doubledTestimonials = [...testimonials, ...testimonials];
  const location = useLocation();
  const maduraiSectionRef = useRef(null);

  useEffect(() => {
    // Check if the URL has a hash and it matches our target section
    if (location.hash === '#madurai') {
      const element = document.getElementById('madurai');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]); 

  useEffect(() => {
    const panels = gsap.utils.toArray(scrollRef.current?.children || []);
    if (panels.length === 0) return;

    // Dynamically calculate the width of one set of testimonials
    let setWidth = 0;
    for (let i = 0; i < testimonials.length; i++) {
      setWidth += panels[i].offsetWidth + 24; // 24px from space-x-6
    }
    setWidth -= 24; // Remove last gap

    gsap.to(panels, {
      x: -setWidth,
      ease: 'none',
      duration: 40,
      repeat: -1,
      modifiers: {
        x: (x) => `${gsap.utils.wrap(-setWidth, 0, parseFloat(x))}px`,
      },
    });
  }, [testimonials]);

  return (
    <div className="relative w-full overflow-hidden py-8">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-orange-50 via-orange-100/50 to-transparent pointer-events-none z-10"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-orange-50 via-orange-100/50 to-transparent pointer-events-none z-10"></div>
      <div ref={scrollRef} className="flex space-x-6 px-8">
        {doubledTestimonials.map((t, index) => (
          <div key={index} className="flex-shrink-0 w-[350px] md:w-[450px] h-[250px] bg-white/95 backdrop-blur-sm rounded-lg p-6 shadow-lg text-gray-800 flex flex-col justify-center items-start border border-orange-300/60">
            <div className="flex text-amber-500 mb-2">
              {[...Array(5)].map((_, i) => <FaStar key={i} />)}
            </div>
            <p className="text-base italic mb-3 leading-relaxed">"{t.quote}"</p>
            <p className="font-semibold text-sm text-orange-700">— {t.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Testimonial Slider Component (Left to Right - Smooth Infinite, Full-Width with Overlays)
const TestimonialSliderLeftToRight = ({ testimonials }) => {
  const scrollRef = useRef(null);
  const doubledTestimonials = [...testimonials.reverse(), ...testimonials.reverse()];

  useEffect(() => {
    const panels = gsap.utils.toArray(scrollRef.current?.children || []);
    if (panels.length === 0) return;

    let setWidth = 0;
    for (let i = 0; i < testimonials.length; i++) {
      setWidth += panels[i].offsetWidth + 24;
    }
    setWidth -= 24;

    gsap.to(panels, {
      x: setWidth,
      ease: 'none',
      duration: 40,
      repeat: -1,
      modifiers: {
        x: (x) => `${gsap.utils.wrap(0, setWidth, parseFloat(x))}px`,
      },
    });
  }, [testimonials]);

  return (
    <div className="relative w-full overflow-hidden py-8">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-orange-50 via-orange-100/50 to-transparent pointer-events-none z-10"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-orange-50 via-orange-100/50 to-transparent pointer-events-none z-10"></div>
      <div ref={scrollRef} className="flex space-x-6 px-8">
        {doubledTestimonials.map((t, index) => (
          <div key={index} className="flex-shrink-0 w-[350px] md:w-[450px] h-[250px] bg-white/95 backdrop-blur-sm rounded-lg p-6 shadow-lg text-gray-800 flex flex-col justify-center items-start border border-orange-300/60">
            <div className="flex text-amber-500 mb-2">
              {[...Array(5)].map((_, i) => <FaStar key={i} />)}
            </div>
            <p className="text-base italic mb-3 leading-relaxed">"{t.quote}"</p>
            <p className="font-semibold text-sm text-orange-700">— {t.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
// Tool Logo Slider Component (Right to Left - Smooth Infinite)
const ToolLogoSlider = ({ tools }) => {
  const scrollRef = useRef(null);
  const doubledTools = [...tools, ...tools];

  useEffect(() => {
    const panels = gsap.utils.toArray(scrollRef.current?.children || []);
    if (panels.length === 0) return;

    let setWidth = 0;
    for (let i = 0; i < tools.length; i++) {
      setWidth += panels[i].offsetWidth + 24;
    }
    setWidth -= 24;

    gsap.to(panels, {
      x: -setWidth,
      ease: 'none',
      duration: 30,
      repeat: -1,
      modifiers: {
        x: (x) => `${gsap.utils.wrap(-setWidth, 0, parseFloat(x))}px`,
      },
    });
  }, [tools]);

  return (
    <div className="relative w-full overflow-hidden py-8">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-orange-50 via-orange-100/50 to-transparent pointer-events-none z-10"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-orange-50 via-orange-100/50 to-transparent pointer-events-none z-10"></div>
      <div ref={scrollRef} className="flex space-x-6 px-8">
        {doubledTools.map((tool, index) => (
          <div key={index} className="flex-shrink-0 w-[150px] h-[100px] bg-white/95 backdrop-blur-sm rounded-lg shadow-lg flex items-center justify-center border border-orange-300/60">
            <img src={tool.logo} alt={tool.name} className="w-24 h-24 object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
};
// Main InymartAcademy Component
const InymartAcademy = () => {
  const heroRef = useRef(null);
  const whyChooseRef = useRef(null);
  const teamRef = useRef(null);
  const careerRef = useRef(null);
  const learningRef = useRef(null);
  const benefitsRef = useRef(null);
  const certRef = useRef(null);
  const enrollRef = useRef(null);
  const offerRef = useRef(null);
const toolsCoveredRef = useRef(null);
  // GSAP Animations for Each Section
  useEffect(() => {
    // Offer Header Animation: Subtle pulse and slide
    gsap.fromTo(
      offerRef.current?.children,
      { opacity: 0, y: -20 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
      }
    );
    gsap.to(offerRef.current?.querySelector('.offer-text'), {
      scale: 1.05,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power2.inOut',
    });
gsap.fromTo(
      toolsCoveredRef.current?.querySelectorAll('.tools-covered-content'),
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: toolsCoveredRef.current,
          start: 'top 80%',
        },
      }
    );
    // Hero Section: Fade and slide content
    gsap.fromTo(
      heroRef.current.children,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top 80%',
        },
      }
    );

    // Why Choose Us: Cards slide in from sides
    gsap.fromTo(
      whyChooseRef.current.querySelectorAll('.card'),
      { opacity: 0, x: (index) => (index % 2 === 0 ? -100 : 100) },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.3,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: whyChooseRef.current,
          start: 'top 75%',
        },
      }
    );

    // Team: Cards scale and fade in
    gsap.fromTo(
      teamRef.current.querySelectorAll('.team-card'),
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.2,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: teamRef.current,
          start: 'top 75%',
        },
      }
    );

    // Career Paths: Cards slide up
    gsap.fromTo(
      careerRef.current.querySelectorAll('.career-card'),
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: careerRef.current,
          start: 'top 75%',
        },
      }
    );

    // Learning Journey: Timeline items fade and slide alternately
    gsap.fromTo(
      learningRef.current.querySelectorAll('.journey-item'),
      { opacity: 0, x: (index) => (index % 2 === 0 ? 100 : -100) },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.3,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: learningRef.current,
          start: 'top 75%',
        },
      }
    );

    // Course Benefits: Cards pop in
    gsap.fromTo(
      benefitsRef.current.querySelectorAll('.benefit-card'),
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.2,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: benefitsRef.current,
          start: 'top 75%',
        },
      }
    );

    // Certifications: Badges slide in from sides
    gsap.fromTo(
      certRef.current.querySelectorAll('.cert-card'),
      { opacity: 0, x: (index) => (index % 2 === 0 ? -100 : 100) },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: certRef.current,
          start: 'top 75%',
        },
      }
    );

    // Enroll: Content fades and scales
    gsap.fromTo(
      enrollRef.current.children,
      { opacity: 0, scale: 0.95 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: enrollRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  const testimonials = [
    { name: 'Aysha Begam', quote: "Inymart's online training and internships landed me a job—great for beginners!" },
    { name: 'Idhaya Rani', quote: "Expert guidance and support made this course a top choice." },
    { name: 'Karthik', quote: "Clear online lessons and patient help were outstanding." },
    { name: 'Bhuvena Divya', quote: "Best online digital marketing course—hands-on and practical!" },
    { name: 'UPENDRAN K J', quote: "Gained confidence with Manoj and Deen's virtual seminars." },
    { name: 'Priya S', quote: "Practical projects boosted my skills!" },
    { name: 'Ramesh Kumar', quote: "The Gen AI integration transformed my understanding of SEO—highly recommend!" },
    { name: 'Sita Devi', quote: "Flexible online schedule fit perfectly with my job; placement team was amazing." },
    { name: 'Vijay M', quote: "From zero to pro in digital marketing—thanks to the interactive modules." },
    { name: 'Lakshmi N', quote: "Certifications opened doors I didn't know existed. Worth every penny!" },
    { name: 'Arun S', quote: "Real-world projects with AI tools prepared me for the industry perfectly." },
    { name: 'Meera R', quote: "Supportive trainers and community made learning enjoyable and effective." },
  ];
const tools = [
    { name: 'Google Analytics', logo: LOGO1 },
    { name: 'Canva', logo: LOGO2 },
    { name: 'Semrush', logo: LOGO3 },
    { name: 'Ahrefs', logo: LOGO4 },
    { name: 'Google Ads', logo: LOGO5 },
    { name: 'Hootsuite', logo: LOGO6 },
    { name: 'Hootsuite', logo: LOGO7 },
    { name: 'Hootsuite', logo: LOGO8 },
    { name: 'Hootsuite', logo: LOGO9 },
    { name: 'Hootsuite', logo: LOGO10 },
    { name: 'Hootsuite', logo: LOGO11 },
    { name: 'Hootsuite', logo: LOGO12 },
    { name: 'Hootsuite', logo: LOGO13},
    { name: 'Hootsuite', logo: LOGO14 },
    { name: 'Hootsuite', logo: LOGO15 },
    { name: 'Hootsuite', logo: LOGO16 },
    { name: 'Google Ads', logo: LOGO17 },
    { name: 'Hootsuite', logo: LOGO18 },
    { name: 'Hootsuite', logo: LOGO19 },
    { name: 'Hootsuite', logo: LOGO20 },
    { name: 'Hootsuite', logo: LOGO21 },
    { name: 'Hootsuite', logo: LOGO22 },
    { name: 'Hootsuite', logo: LOGO23 },
    { name: 'Hootsuite', logo: LOGO24 },
    { name: 'Hootsuite', logo: LOGO25 },
    { name: 'Hootsuite', logo: LOGO26 },
    { name: 'Hootsuite', logo: LOGO27 },
    { name: 'Hootsuite', logo: LOGO28 },
  ];
  const team = [
    { name: 'Manoj Jeevagan', role: 'CEO of Inymart', bio: 'A visionary leader with over a decade of experience in digital marketing, leading placement training.', imageUrl: ceo },
    { name: 'Madhuvandhini C', role: 'Admin Executive', bio: 'Ensures seamless online support for students and staff.', imageUrl: madhu },
    { name: 'Shanthini A', role: 'Digital Marketing Trainer', bio: 'Simplifies Gen AI with engaging virtual sessions.', imageUrl: shan },
    { name: 'Deen Mohamed J', role: 'Digital Marketing Executive', bio: 'Shares practical AI insights online.', imageUrl: deen },
  ];

  const careerPaths = [
    { title: 'Digital Marketing Manager', icon: <FaUserTie />, description: 'Lead strategies and teams to achieve marketing goals.', image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg' },
    { title: 'Content Marketing Specialist', icon: <FaPencilRuler />, description: 'Craft compelling content that engages audiences.', image: 'https://images.pexels.com/photos/3184412/pexels-photo-3184412.jpeg' },
    { title: 'SEO Analyst', icon: <FaChartLine />, description: 'Optimize websites to rank higher on search engines.', image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg' },
    { title: 'Social Media Manager', icon: <FaBullhorn />, description: 'Build online communities on platforms like Facebook.', image: 'https://images.pexels.com/photos/3184478/pexels-photo-3184478.jpeg' },
  ];

  const learningJourney = [
    { title: 'Digital Marketing Basics', description: 'Grasp fundamentals and Gen AI role.', image: 'https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg' },
    { title: 'SEO & SEM', description: 'Master keywords and Google Ads with AI.', image: 'https://images.pexels.com/photos/699459/pexels-photo-699459.jpeg' },
    { title: 'Social Media', description: 'Manage campaigns on Facebook and Instagram.', image: 'https://images.pexels.com/photos/5490276/pexels-photo-5490276.jpeg' },
    { title: 'Email & Affiliate Marketing', description: 'Learn automation and commission strategies.', image: 'https://images.pexels.com/photos/6483621/pexels-photo-6483621.jpeg' },
  ];

  const courseBenefits = [
    { title: 'Individual Attention Classes', text: 'Small virtual batches for personalized guidance.', icon: <FaUserTie /> },
    { title: '100% Placement Assistance', text: 'Guaranteed job support to launch your career.', icon: <FaArrowRight /> },
    { title: 'Internship Opportunities', text: 'Gain real-world experience with top firms online.', icon: <FaChartLine /> },
    { title: '15+ Career-Oriented Certifications', text: 'Earn credentials from Google, HubSpot, and more.', icon: <FaAward /> },
    { title: 'Hands-On Training', text: 'Apply skills through live, interactive projects.', icon: <FaPencilRuler /> },
    { title: '80% Practical Classes', text: 'Focus on real-life applications over theory.', icon: <FaGoogle /> },
  ];

  return (
    <div className="font-sans text-gray-900 bg-gradient-to-b from-orange-50 to-amber-50 min-h-screen overflow-x-hidden">
      {/* Top Header with Limited Offer - Material Design Banner */}
      <header ref={offerRef} className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-orange-600 to-amber-600 text-white py-3 shadow-lg">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6">
          <div className="offer-text flex items-center space-x-2 text-sm font-medium animate-pulse">
            <FaStar className="text-yellow-300" />
            <span>Limited Offer: 20% Off on Enrollment! Valid for Next 48 Hours</span>
          </div>
          <button className="px-6 py-2 bg-white text-orange-600 rounded-full font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 whitespace-nowrap">
            Claim Now
          </button>
        </div>
      </header>

      <div className="pt-16">
        {/* Hero Section - Light Orange-Golden Gradient */}
        <section ref={heroRef} className="relative py-14 md:py-14 bg-gradient-to-br from-orange-100 via-amber-100 to-yellow-100 overflow-hidden rounded-bl-[100px] rounded-br-[100px] border-b border-orange-200/50">
          <div className="absolute inset-0 opacity-60 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="container mx-auto px-4 max-w-7xl relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <span className="text-sm font-semibold text-orange-600 uppercase tracking-wider">Smart Education</span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight my-4">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-600">Boost Your Career with</span>
                <br />
                Inymart Academy's Online Digital Marketing Course in Madurai
              </h1>
              <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                Welcome to Inymart Academy, a leader with over 10 years of excellence in digital education, now offering an innovative online digital marketing course in Madurai powered by Generative AI (Gen AI). Designed for beginners and professionals, this program delivers top-tier training online, ensuring accessibility for Madurai learners. With 100% placement assistance, we equip you with skills to thrive in the digital world from the comfort of home.
              </p>
              <button className="inline-flex items-center px-8 py-4 mt-8 text-base font-bold rounded-full shadow-lg text-white bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 transition-all transform hover:scale-105 relative overflow-hidden group border border-orange-200/30 mx-auto lg:mx-0">
                <span className="relative z-10">Book Free Demo Class</span>
                <FaPlayCircle className="ml-3 text-2xl relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
            <div className="w-full lg:w-1/2 relative flex justify-center items-center">
              <div className="relative w-full md:right-[-50px] max-w-lg aspect-square bg-gradient-to-br from-orange-400/0 to-amber-500/0 rounded-[80px] rotate-45  border border-orange-200/50">
                <img src="https://images.pexels.com/photos/5490276/pexels-photo-5490276.jpeg" alt="Young professional" className="absolute w-full h-full object-cover rounded-3xl -rotate-45 border border-white/20" />
              </div>
              <div className="absolute top-1/2 left-0 w-48 h-20 bg-white/95 rounded-2xl shadow-xl -translate-x-1/4 -translate-y-1/2 p-4 text-center border border-orange-200/50">
                <p className="font-bold text-3xl text-orange-600">100%</p>
                <p className="text-sm text-gray-600">Placement Assistance</p>
              </div>
              <div className="absolute bottom-0 right-0 w-48 h-20 bg-white/95 rounded-2xl shadow-xl translate-x-1/4 translate-y-1/2 p-4 text-center border border-orange-200/50">
                <p className="font-bold text-3xl text-amber-600">10+</p>
                <p className="text-sm text-gray-600">Years of Experience</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial Slider Section - Light Orange-Golden Gradient */}
        <section className="relative py-16 bg-gradient-to-b from-white via-white/100 to-white/100 border-y border-orange-200/30">
          <div className="absolute inset-0 opacity-100 bg-[url('https://www.transparenttextures.com/patterns/subtle-squares.png')]"></div>
          <div className="absolute inset-0 opacity-10 bg-white"></div>
          <div className="w-full">
            <div className="px-4 text-center max-w-7xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Students Say</h2>
              <p className="text-lg text-gray-700 mb-12">Hear from those who've excelled with us.</p>
            </div>
            <TestimonialSliderRightToLeft testimonials={testimonials} />
          </div>
        </section>

        <section ref={whyChooseRef} className="relative py-16 bg-gradient-to-br from-orange-100/50 via-amber-100/50 to-yellow-100/50 border-b border-orange-200/30">
  <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wavecut.png')]"></div>
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="flex flex-col lg:flex-row items-center gap-12">
      <div className="w-full lg:w-1/2 mb-12 lg:mb-0 lg:pr-12 text-center lg:text-left">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Inymart Academy's Course in Madurai?</h2>
        <p className="text-lg text-gray-700 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
          With a decade of proven expertise, our online course integrates Gen AI tools like AI content creation and campaign analytics, keeping you competitive in Madurai's market.
        </p>
        <div className="space-y-6 max-w-md mx-auto lg:mx-0">
          {[
            { icon: <FaStar className="text-2xl" />, title: '10 Years of Excellence', text: "We've trained thousands for successful careers." },
            { icon: <FaRobot className="text-2xl" />, title: 'Gen AI Edge', text: 'Master AI-driven SEO, ads, and content strategies.' },
            { icon: <FaLaptopCode className="text-2xl" />, title: 'Online Convenience', text: 'Learn from anywhere in Madurai with flexible access.' },
          ].map((item, index) => (
            <div key={index} className="card bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-md border border-orange-300/60 flex items-start hover:shadow-lg transition-shadow duration-300">
              <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-3 rounded-full mr-4 text-white shadow-md flex-shrink-0 flex items-center justify-center">
                {item.icon}
              </div>
              <div>
                <h4 className="font-bold text-xl text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-700 text-sm">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full lg:w-1/2 flex justify-center">
        <div className="relative w-full">
          <div className="relative w-full aspect-square bg-gradient-to-br from-orange-400/50 to-amber-500/50 rounded-[40px] rotate-0 shadow-md overflow-hidden border border-orange-300/60">
            <img
              src="https://images.pexels.com/photos/3184455/pexels-photo-3184455.jpeg"
              alt="Student learning online"
              className="absolute w-full h-full object-cover rounded-[40px] -rotate-3 scale-105 border border-white/10"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

          {/* Expert Team Section - Light Orange-Golden Gradient */}
      <section ref={teamRef} className="relative py-16 bg-gradient-to-b from-white via-amber-100/30 to-yellow-100/20 border-b border-orange-200/30">
        <div className="absolute inset-0 opacity-25 bg-[url('https://www.transparenttextures.com/patterns/3px-tile.png')]"></div>
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Expert Team</h2>
          <p className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed">Our faculty brings real-world expertise to your screen, ensuring high-quality learning.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {team.map((member, index) => (
              <div key={index} className="team-card flex flex-col items-center group">
                <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                  <img src={member.imageUrl} alt={member.name} className="relative w-full h-full object-cover rounded-full z-10 border-4 border-white/50 shadow-md group-hover:shadow-lg transition-shadow duration-300" />
                  <div className="absolute w-full h-full bg-gradient-to-br from-orange-800/80 to-red-800/90 rounded-full opacity-90 group-hover:opacity-70 transition-opacity duration-300"></div>
                </div>
                <div className="mt-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-orange-600 font-medium text-xl mb-3">{member.role}</p>
                  {/* <p className="text-sm text-gray-700 leading-relaxed max-w-xs">{member.bio}</p> */}
                </div>
              </div>
            ))}
          </div>
          <button className="inline-flex items-center px-8 py-4 mt-12 text-base font-bold rounded-full shadow-md text-white bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 transition-all transform hover:scale-105 border border-orange-200/30">
            Talk with our Trainer
            <FaArrowRight className="ml-2" />
          </button>
        </div>
      </section>

        {/* Career Paths Section - Light Orange-Golden Gradient */}
        <section ref={careerRef} className="relative py-16 bg-gradient-to-br from-white via-amber-100/30 to-yellow-100/30 border-b border-orange-200/30">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/diagonal-lines.png')]"></div>
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Career Paths Ahead</h2>
            <p className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed">Complete the online digital marketing course in Madurai and step into roles like:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {careerPaths.map((path, index) => (
                <div key={index} className="career-card bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 border border-orange-300/60 flex flex-col items-center text-center group">
                  <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-orange-500 to-amber-600 rounded-full mb-4 shadow-inner text-white text-3xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    {path.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{path.title}</h3>
                  <p className="text-base text-gray-700 leading-relaxed mb-4">{path.description}</p>
                  <img src={path.image} alt={path.title} className="w-full h-32 object-cover rounded-lg shadow-md border border-orange-300/60" />
                </div>
              ))}
            </div>
            <p className="mt-10 text-lg text-gray-800">Expect salaries from <span className="font-bold text-orange-700">1.5L to 5L per annum</span> with flexible options, backed by our placement support.</p>
          </div>
        </section>

        {/* Learning Journey Section - Dark with Glowing Orange-Golden Accents */}
        <section ref={learningRef} className="relative py-16 bg-gradient-to-br from-gray-900 via-orange-900 to-gray-900 overflow-hidden">
          <div className="absolute inset-0 opacity-15 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-amber-400/40 to-orange-600/40 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-l from-orange-600/40 to-amber-400/40 rounded-full blur-2xl animate-pulse delay-1000"></div>
          </div>
          <div className="container mx-auto px-4 max-w-7xl text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 drop-shadow-lg">Your Learning Journey</h2>
            <p className="text-lg text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed drop-shadow-md">Our online curriculum covers:</p>
            <div className="relative flex flex-col items-center max-w-6xl mx-auto">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-amber-400 via-orange-600 to-amber-600 rounded-full shadow-lg"></div>
              {learningJourney.map((item, index) => (
                <div key={index} className={`journey-item relative mb-16 w-full h-auto flex items-center ${index % 2 === 0 ? 'flex-row-reverse justify-end' : 'justify-start'}`}>
                  <div className={`absolute w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 via-orange-600 to-amber-600 border-4 border-white/20 shadow-lg z-10 flex items-center justify-center text-white font-bold text-sm drop-shadow-xl ${index % 2 === 0 ? 'right-1/2 translate-x-1/2' : 'left-1/2 -translate-x-1/2'}`}>
                    {index + 1}
                  </div>
                  <div className={`p-6 md:p-8 bg-white/10 backdrop-blur-md rounded-xl shadow-lg text-white/90 hover:shadow-2xl transition-all duration-300 w-full max-w-4xl border border-orange-500/30 ${index % 2 === 0 ? 'mr-[calc(50%+24px)]' : 'ml-[calc(50%+24px)]'}`}>
                    <h4 className="font-bold text-2xl md:text-3xl text-amber-300 mb-2 drop-shadow-md">{item.title}</h4>
                    <p className="text-lg mt-2 text-gray-300 leading-relaxed drop-shadow-sm">{item.description}</p>
                    <img src={item.image} alt={item.title} className="mt-6 rounded-lg shadow-lg w-full h-64 md:h-80 object-cover border border-white/10 drop-shadow-xl" />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-12 text-xl text-white font-medium drop-shadow-lg">Practical projects ensure <span className="text-amber-400 font-bold">job-readiness</span>.</p>
          </div>
        </section>

        {/* Course Benefits Section - Light Orange-Golden Gradient */}
        <section ref={benefitsRef} className="relative py-16 bg-gradient-to-br from-white via-white to-white border-b border-orange-200/30">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/subtle-dots.png')]"></div>
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Course Benefits That Stand Out</h2>
            <p className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed">These benefits ensure you gain marketable skills and accelerate your career.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courseBenefits.map((benefit, index) => (
                <div key={index} className="benefit-card bg-amber-100/30 backdrop-blur-sm p-6 md:p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-orange-300/60 flex flex-col items-center text-center group">
                  <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center bg-gradient-to-br from-orange-500 to-amber-600 rounded-full mb-4 shadow-inner text-white text-2xl md:text-3xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-base text-gray-700 leading-relaxed">{benefit.text}</p>
                </div>
              ))}
            </div>
            <button className="inline-flex items-center px-10 py-5 mt-12 text-lg font-bold rounded-full shadow-xl text-white bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 transition-all transform hover:scale-105 border border-orange-300/60">
              Ride with us
              <FaArrowRight className="ml-3 text-2xl" />
            </button>
          </div>
        </section>
{/* Tools Covered Section with Logo Slider */}
        <section ref={toolsCoveredRef} className="relative py-16 bg-gradient-to-br from-white via-amber-100/30 to-yellow-100/30 border-b border-orange-200/30">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/subtle-squares.png')]"></div>
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <div className="tools-covered-content">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tools Covered in Our Course</h2>
              <p className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed">Explore the industry-leading tools you'll master to excel in digital marketing, from analytics to content creation.</p>
              <ToolLogoSlider tools={tools} />
            </div>
          </div>
        </section>
        {/* Certifications Section - Light Orange-Golden Gradient */}
        <section ref={certRef} className="relative py-16 bg-gradient-to-br from-orange-100 via-amber-100 to-yellow-100">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Get Certified</h2>
            <p className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed">Earn the Master's in Digital Marketing Certificate from Inymart Academy, plus:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: <FaGoogle />, text: 'Google Digital Garage', color: 'orange-700' },
                { icon: <span>HubSpot</span>, text: 'Digital Advertising', color: 'amber-600' },
                { icon: <span>Semrush</span>, text: 'SEO Certification', color: 'orange-700' },
              ].map((cert, index) => (
                <div key={index} className="cert-card bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-md flex items-center justify-center text-gray-900 font-semibold text-lg hover:shadow-lg transition-shadow duration-300 border border-orange-300/60 group">
                  <span className={`text-${cert.color} text-3xl mr-3 group-hover:scale-110 transition-transform`}>{cert.icon}</span>
                  {cert.text}
                </div>
              ))}
            </div>
            <p className="mt-8 text-xl text-gray-900 font-medium">+ 12 more industry-recognized certifications. These boost your professional profile.</p>
          </div>
        </section>

        {/* Enroll Today Section - Light Orange-Golden Gradient */}
        <section ref={enrollRef} className="relative py-16 border-y border-orange-200/30">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-100 via-amber-100 to-yellow-100"></div>
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/noisy-grid.png')]"></div>
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div 
              className="bg-cover bg-center bg-no-repeat rounded-3xl p-8 md:p-12 text-center shadow-xl border border-white/30 backdrop-blur-sm relative overflow-hidden max-w-4xl mx-auto" 
              style={{ backgroundImage: "url('https://images.pexels.com/photos/4240586/pexels-photo-4240586.jpeg')" }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 to-black/40 rounded-3xl"></div>
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 drop-shadow-lg">Ready to Transform Your Career?</h2>
                <p className="text-xl text-white/95 mb-6 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
                  Enroll in our cutting-edge Digital Marketing Course and unlock your full potential with Generative AI-powered training and industry-recognized certifications.
                </p>
                <button className="inline-flex items-center px-10 py-4 text-lg font-bold rounded-full shadow-xl text-white bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 transition-all transform hover:scale-105 mb-8 border border-white/20">
                  Enroll Now
                  <FaArrowRight className="ml-3 text-2xl" />
                </button>
                <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 text-lg">
                  <div className="flex items-center space-x-3">
                    <FaPhoneAlt className="text-orange-400 text-2xl" />
                    <span className="font-semibold text-white drop-shadow-sm">+91 98765 43210</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-orange-400 text-2xl">✉</span>
                    <span className="font-semibold text-white drop-shadow-sm">madurai@inymart.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default InymartAcademy;