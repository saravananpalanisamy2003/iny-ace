import React, { useEffect, useRef, useState } from 'react';
// 1. IMPORT LIBRARIES DIRECTLY
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Clock, Users, Award, BookOpen, Target, Briefcase, Zap, Layers, Rocket, Star, Cpu, TrendingUp, ChevronDown } from 'lucide-react';
import Footer from '../Footer'; 
import Header from '../Header'; 

// 2. Register the GSAP plugin once
gsap.registerPlugin(ScrollTrigger);

function DiplomaDigitalMarketing() {
  const [openFaq, setOpenFaq] = useState<number | null>(0); // Keep the first FAQ open initially

  // Refs for animation targets
  const sectionRefs = useRef<HTMLElement[]>([]);
  const addToRefs = (el: HTMLElement | null) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  // 3. GSAP animations now run in a standard useEffect
  useEffect(() => {
    // Animate sections as they scroll into view
    sectionRefs.current.forEach((section) => {
        const heading = section.querySelector('h2');
        const content = section.querySelectorAll('.animate-in');

        gsap.fromTo(heading, 
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 85%', toggleActions: 'play none none reverse' } }
        );

        gsap.fromTo(content,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none reverse' } }
        );
    });
    
    // Custom animation for the Tools section
    const toolsSection = document.querySelector('.tools-section');
    if (toolsSection) {
      const toolCards = toolsSection.querySelectorAll('.tool-card');
      gsap.fromTo(toolCards,
        { opacity: 0, scale: 0.8, y: 50 },
        {
          opacity: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: toolsSection, start: 'top 70%', toggleActions: 'play none none reverse' }
        }
      );
    }
    
    // Cleanup ScrollTrigger instances on component unmount
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const whyChooseUsCards = [
      { icon: Layers, title: 'Holistic Skill-Building', desc: 'From SEO secrets to viral social media hacks—master it all in one immersive journey.' },
      { icon: Award, title: 'Certifications That Count', desc: 'Dual badges from industry giants, plus our exclusive Trichy Digital Pro certification.' },
      { icon: Rocket, title: 'Fast-Track to Success', desc: 'Become job-ready in 4 months with a powerful portfolio that wows recruiters from day one.' },
      { icon: Clock, title: 'Flexible Freedom', desc: 'Access 50+ on-demand modules for anytime learning, ideal for Tamilnadu\'s busy bees.' },
      { icon: Zap, title: 'Freelance Freedom Kit', desc: 'Get equipped with powerful tools for automation and proven client-winning strategies.' },
      { icon: Star, title: 'Rave Reviews from Real People', desc: '4.9+ stars from 800+ Trichy voices who say our practical training is unmatched.' }
  ];
  
  const toolLogos = [
    { name: 'Google Analytics', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Google_Analytics_logo.svg/512px-Google_Analytics_logo.svg.png' },
    { name: 'Google Ads', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Google_Ads_logo.svg/512px-Google_Ads_logo.svg.png' },
    { name: 'SEMrush', logo: 'https://cdn.worldvectorlogo.com/logos/semrush.svg' },
    { name: 'Ahrefs', logo: 'https://cdn.worldvectorlogo.com/logos/ahrefs.svg' },
    { name: 'Meta for Business', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Facebook_f_logo_%282019%29.svg/512px-Facebook_f_logo_%282019%29.svg.png' },
    { name: 'HubSpot', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/HubSpot_Logo.svg/512px-HubSpot_Logo.svg.png' },
    { name: 'Canva', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/7/7c/Canva_logo_2021.svg/512px-Canva_logo_2021.svg.png' },
    { name: 'Mailchimp', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Mailchimp_Logo.svg/512px-Mailchimp_Logo.svg.png' },
  ];

  const faqs = [
    { q: "What makes Inymart Academy’s digital marketing course in Trichy the best?", a: "Our course includes SEO, Meta ads, social media marketing, AI tools, and Search Everywhere Optimization (SEO 2.0), taught in Tamil/Thanglish for easy learning. With 10+ certifications and 100% job placement support, it’s designed for success." },
    { q: "Who can enroll in the digital marketing course in Trichy at Inymart Academy?", a: "Our course is perfect for beginners, students, job seekers, and aspiring entrepreneurs in Trichy and Tamil Nadu. No prior experience is needed—just a desire to learn." },
    { q: "How long does the digital marketing course in Trichy take to complete?", a: "The course lasts 12 weeks. You’ll get lifetime access to 10+ video modules, allowing flexible learning at your own pace." },
    { q: "Does Inymart Academy, the digital marketing training institute in Trichy, offer job placement?", a: "Yes! Our course includes 100% job placement support. We help you secure jobs, freelance projects, or start your own agency." },
    { q: "What certifications are included in the digital marketing course in Trichy?", a: "You’ll earn 10+ industry-recognized certifications covering SEO, Google Ads, social media, and more, boosting your career in Trichy and beyond." },
    { q: "Is the digital marketing course in Trichy taught in Tamil?", a: "Yes! Our course is taught in Tamil/Thanglish, making it accessible for Trichy and Tamil Nadu students." },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <section ref={addToRefs} className="relative min-h-screen flex items-center bg-gradient-to-b from-[#110400] via-[#3b1200] to-black">
        <div className="absolute inset-0 opacity-20">
             <img src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Background" className="w-full h-full object-cover"/>
        </div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 w-full">
          <Header />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center py-20">
            <div className="space-y-6 animate-in">
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-orange-200 font-semibold">
                🌟 Trichy's #1 Digital Marketing Institute
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
                Best Digital Marketing Course in Trichy with{' '}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ff8a00] via-[#ff5a00] to-[#ff2a6c]">
                  100% Placement
                </span>
              </h1>
              <p className="text-lg text-orange-100/90 max-w-2xl">
                Imagine transforming your passion into a high-demand career. Our program blends cutting-edge AI tools with real-world strategies, ensuring you're not just learning, but leading.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <button className="flex items-center justify-center gap-3 bg-gradient-to-r from-[#ff7a00] to-[#ff3a00] text-white px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-300">
                  Start Your Journey Now <ArrowRight className="w-5 h-5" />
                </button>
                <button className="flex items-center justify-center gap-3 border-2 border-orange-700 text-orange-100 px-8 py-3 rounded-full hover:bg-white/10 transition-colors duration-300">
                  Book Free Counseling
                </button>
              </div>
            </div>
            <div className="relative animate-in">
              <div className="absolute -inset-2 bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl blur-xl opacity-20"></div>
              <img 
                  src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Team collaborating"
                  className="relative w-full h-full object-cover rounded-3xl shadow-2xl"
              />
              <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md p-3 rounded-xl text-xs font-semibold text-green-300 border border-green-500/30">
                  Next Batch Starts: September 30, 2025
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* "Why Choose Us" Section */}
      <section ref={addToRefs} className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
                The <span className="text-orange-500">Game-Changer</span> For Your Career in Trichy
            </h2>
            <p className="text-xl text-orange-100/80 max-w-3xl mx-auto">
                We go beyond theory. Build campaigns inspired by Trichy's culture, analyze data from local businesses, and forge your path to success.
            </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="relative animate-in">
                    <div className="absolute -inset-4 bg-gradient-to-br from-orange-900 to-transparent rounded-3xl blur-2xl opacity-30"></div>
                    <img 
                        src="https://images.pexels.com/photos/4348403/pexels-photo-4348403.jpeg" 
                        alt="A person focused on a laptop"
                        className="relative w-full rounded-2xl shadow-xl"
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {whyChooseUsCards.map((card, i) => (
                        <div key={i} className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-white/10 hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-2 animate-in">
                            <card.icon className="w-10 h-10 text-orange-400 mb-4" />
                            <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                            <p className="text-orange-100/70 text-sm leading-relaxed">{card.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>
      
      {/* Syllabus Section */}
      <section ref={addToRefs} className="py-24" style={{backgroundImage: `linear-gradient(to bottom, #000000, #150600, #000000)`}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-white mb-4">Your Roadmap to Digital Mastery</h2>
                <p className="text-xl text-orange-100/80 max-w-3xl mx-auto">
                    A syllabus crafted by Trichy's top industry experts—this is your direct path to relevance and expertise.
                </p>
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
                                <div className="bg-black/30 border border-white/10 backdrop-blur-sm p-6 rounded-lg w-full max-w-sm">
                                    <h3 className="text-2xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-500">{module.title}</h3>
                                    <p className="text-orange-100/80">{module.desc}</p>
                                </div>
                            </div>
                        </div>
                        <div className="hidden md:flex justify-center items-center w-12 h-12 rounded-full bg-orange-500 shadow-[0_0_20px_theme(colors.orange.500)] flex-shrink-0">
                            <module.icon className="w-6 h-6 text-white"/>
                        </div>
                        <div className="md:hidden flex items-center gap-4 w-full bg-black/30 border border-white/10 p-4 rounded-lg">
                            <div className="flex justify-center items-center w-12 h-12 rounded-full bg-orange-500 flex-shrink-0">
                                <module.icon className="w-6 h-6 text-white"/>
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
      <section ref={addToRefs} className="py-24 bg-[#0A0A0A] tools-section relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-15"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-4">
            Master the <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-400">Industry-Standard Toolkit</span>
          </h2>
          <p className="text-xl text-orange-100/80 max-w-3xl mx-auto mb-16">
            Get hands-on experience with the exact same software used by top marketing agencies and global brands.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {toolLogos.map((tool) => (
              <div key={tool.name} className="group tool-card">
                  <div className="bg-black/30 backdrop-blur-md border border-white/10 rounded-2xl p-8 h-full flex justify-center items-center transform transition-all duration-300 group-hover:bg-white/10 group-hover:border-orange-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-orange-500/20">
                    <img src={tool.logo} alt={tool.name} className="h-12 md:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-110" style={{filter: 'brightness(0) invert(1) drop-shadow(0 0 5px rgba(255,255,255,0.3))'}}/>
                  </div>
                  <p className="mt-4 text-sm font-semibold text-orange-200/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{tool.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Outcomes Section */}
      <section ref={addToRefs} className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-white mb-4">Your Future Career Awaits</h2>
                <p className="text-xl text-orange-100/80 max-w-3xl mx-auto">Step into high-demand roles and launch a career that's both fulfilling and future-proof.</p>
            </div>
            <div className="space-y-16">
                {[
                  {img: "https://images.pexels.com/photos/6476254/pexels-photo-6476254.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", title: "SEO & SEM Specialist", desc: "Become the expert that businesses rely on to get discovered online. Master the art and science of ranking on search engines and managing paid campaigns."},
                  {img: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", title: "Social Media & Content Marketer", desc: "Craft compelling stories and build vibrant online communities. Learn to create content that not only engages but also converts followers into loyal customers."},
                  {img: "https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", title: "Digital Marketing Manager", desc: "Lead the charge by developing and executing comprehensive digital strategies. This role is your opportunity to oversee entire campaigns and drive business growth."}
                ].map((career, i) => (
                    <div key={i} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center animate-in ${i % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}`}>
                        <div className={`relative ${i % 2 !== 0 ? 'lg:col-start-2' : ''}`}>
                          <div className="absolute -inset-3 bg-gradient-to-r from-orange-800 to-red-800 rounded-2xl blur-xl opacity-25"></div>
                          <img src={career.img} alt={career.title} className="relative rounded-2xl w-full shadow-lg"/>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-3xl font-bold text-white">{career.title}</h3>
                            <p className="text-lg text-orange-100/80 leading-relaxed">{career.desc}</p>
                            <button className="text-orange-400 font-semibold inline-flex items-center gap-2 group">
                                Learn More 
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"/>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section ref={addToRefs} className="py-24 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Frequently Asked <span className="text-orange-500">Questions</span>
            </h2>
            <p className="text-xl text-orange-100/80 max-w-3xl mx-auto">
              Have questions? We've got answers. Here are some of the most common queries we get from aspiring digital marketers in Trichy.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-900 to-black rounded-lg border border-white/10 overflow-hidden animate-in">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex justify-between items-center p-6 text-left"
                >
                  <span className="text-lg font-semibold text-white">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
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
                      <div className="px-6 pb-6 text-orange-100/80 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={addToRefs} className="relative py-24 bg-gradient-to-t from-[#110400] to-black">
        <div className="absolute inset-0 opacity-20">
            <img src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="CTA Background" className="w-full h-full object-cover"/>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Ignite Your Career in Trichy Today</h2>
            <p className="text-xl text-orange-100/80 mb-8 leading-relaxed">
                Join 1,000+ successful graduates. With flexible payment options and our placement promise, your success story is waiting to be written.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-in">
                <button className="bg-gradient-to-r from-[#ff7a00] to-[#ff3a00] text-white px-10 py-4 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg hover:shadow-orange-500/40 text-lg">
                    Claim Your Spot
                </button>
                <button className="border-2 border-orange-400 text-orange-100 px-10 py-4 rounded-full font-semibold hover:bg-orange-400 hover:text-black transition-all duration-300 text-lg">
                    Download Syllabus
                </button>
            </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

export default function App() {
  return <DiplomaDigitalMarketing />;
}