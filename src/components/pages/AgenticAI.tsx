import React, { useEffect, useRef } from 'react';
import { ArrowRight, Zap, Brain, Rocket, Star, CheckCircle, TrendingUp, Bot, Sparkles } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from '../Header';
import Footer from '../Footer';

gsap.registerPlugin(ScrollTrigger);

export default function AgenticAI() {
  const heroRef = useRef(null);
  const featuresRef = useRef([]);
  const floatingIconsRef = useRef([]);

  useEffect(() => {
    // Hero animation with special effects
    gsap.fromTo(heroRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1.2, ease: "back.out(1.7)" }
    );

    // Floating AI icons animation
    floatingIconsRef.current.forEach((icon, index) => {
      if (icon) {
        gsap.set(icon, { opacity: 0, scale: 0 });
        gsap.to(icon, {
          opacity: 0.6,
          scale: 1,
          duration: 1,
          delay: index * 0.3,
          ease: "back.out(1.7)"
        });
        
        gsap.to(icon, {
          y: -30,
          rotation: 360,
          duration: 6,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut",
          delay: index * 0.8
        });
      }
    });

    // Features animation
    gsap.fromTo(featuresRef.current,
      { opacity: 0, y: 50, rotationX: 15 },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".features-section",
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  const aiFeatures = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Content Generation",
      description: "Create compelling marketing content using advanced AI models like GPT-4, Claude, and specialized marketing AI tools.",
      highlights: ["Blog Posts & Articles", "Social Media Content", "Email Campaigns", "Ad Copy Generation"]
    },
    {
      icon: <Bot className="w-8 h-8" />,
      title: "Marketing Automation Agents",
      description: "Build intelligent agents that automate complex marketing workflows and decision-making processes.",
      highlights: ["Lead Scoring Automation", "Campaign Optimization", "Customer Journey Mapping", "Predictive Analytics"]
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "AI-Powered Analytics",
      description: "Leverage machine learning for deep insights, predictive modeling, and data-driven marketing strategies.",
      highlights: ["Predictive Customer Behavior", "ROI Optimization", "Market Trend Analysis", "Performance Forecasting"]
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Personalization at Scale",
      description: "Create hyper-personalized customer experiences using AI-driven segmentation and content optimization.",
      highlights: ["Dynamic Content", "Behavioral Targeting", "Real-time Personalization", "Customer Lifetime Value"]
    }
  ];

  const aiTools = [
    "ChatGPT & GPT-4 for Marketing",
    "Claude AI for Content Strategy", 
    "Midjourney for Visual Content",
    "Jasper AI for Copywriting",
    "HubSpot AI Marketing Hub",
    "Salesforce Einstein AI",
    "Adobe Sensei for Creative AI",
    "Google AI Marketing Platform"
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Floating AI Icons */}
      <div className="fixed inset-0 pointer-events-none z-10">
        <Brain 
          ref={el => floatingIconsRef.current[0] = el}
          className="absolute top-20 left-10 w-12 h-12 text-purple-400 opacity-0"
        />
        <Bot 
          ref={el => floatingIconsRef.current[1] = el}
          className="absolute top-40 right-20 w-10 h-10 text-blue-400 opacity-0"
        />
        <Sparkles 
          ref={el => floatingIconsRef.current[2] = el}
          className="absolute bottom-40 left-20 w-8 h-8 text-pink-400 opacity-0"
        />
        <Zap 
          ref={el => floatingIconsRef.current[3] = el}
          className="absolute bottom-20 right-10 w-14 h-14 text-yellow-400 opacity-0"
        />
      </div>
 
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screenbg-gradient-to-br from-purple-900 via-black to-blue-900">
       <Header/>
       <div className=' flex items-center justify-center '>
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #7c3aed 0%, transparent 50%),
                             radial-gradient(circle at 75% 75%, #3b82f6 0%, transparent 50%)`,
          }}></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 pb-20 text-center">
          {/* Special Badge */}
          <div className="inline-block mb-8">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-[2px] rounded-full">
              <div className="bg-black px-6 py-3 rounded-full flex items-center space-x-2">
                <Rocket className="w-5 h-5 text-purple-400" />
                <span className="text-white font-bold"> REVOLUTIONARY COURSE</span>
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              </div>
            </div>
          </div>

          <h1 className="text-6xl lg:text-8xl font-bold mb-8 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Agentic AI
            </span>
            <br />
            <span className="text-white">Marketing</span>
          </h1>

          <p className="text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed">
            Master the future of marketing with AI agents that think, learn, and execute campaigns autonomously. 
            Be among the first to harness the power of <span className="text-purple-400 font-bold">Agentic AI</span> for marketing dominance.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-10 py-5 rounded-full font-bold transition-all duration-300 shadow-2xl hover:shadow-purple-500/25 transform hover:scale-105 text-xl">
              🤖 Join the AI Revolution
            </button>
            <button className="flex items-center space-x-2 text-white hover:text-purple-400 transition-colors text-xl border-2 border-purple-500 px-8 py-5 rounded-full hover:bg-purple-500/10">
              <span>Watch AI Demo</span>
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>

          {/* Special Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">8</div>
              <div className="text-gray-400">Weeks Intensive</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">AI</div>
              <div className="text-gray-400">Powered Tools</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">₹25L</div>
              <div className="text-gray-400">Avg. Salary</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">1st</div>
              <div className="text-gray-400">In India</div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* What Makes This Special */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">
              Why <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Agentic AI</span> is the Future
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Traditional marketing automation is reactive. Agentic AI is proactive, intelligent, and autonomous. 
              It doesn't just follow rules—it learns, adapts, and makes decisions like a human expert.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-gradient-to-br from-purple-900/50 to-black p-8 rounded-3xl border border-purple-500/30">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Thinks Independently</h3>
              <p className="text-gray-300 leading-relaxed">
                AI agents analyze data, identify patterns, and make strategic decisions without human intervention, 
                optimizing campaigns 24/7.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-900/50 to-black p-8 rounded-3xl border border-blue-500/30">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Executes at Scale</h3>
              <p className="text-gray-300 leading-relaxed">
                Handle thousands of campaigns simultaneously, personalizing content for millions of users 
                with superhuman speed and precision.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-900/50 to-black p-8 rounded-3xl border border-green-500/30">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Learns Continuously</h3>
              <p className="text-gray-300 leading-relaxed">
                Every interaction teaches the AI agent something new, making it smarter and more effective 
                with each campaign iteration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Features */}
      <section className="features-section py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Master AI-Powered Marketing</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Learn to build, deploy, and manage AI agents that revolutionize marketing effectiveness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {aiFeatures.map((feature, index) => (
              <div 
                key={index}
                ref={el => featuresRef.current[index] = el}
                className="group relative"
              >
                <div className="p-[2px] rounded-3xl bg-gradient-to-tr from-purple-500 via-pink-500 to-blue-500 hover:shadow-[0_0_40px_10px_#8b5cf650] transition-all duration-300">
                  <div className="bg-black rounded-3xl p-8 h-full">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white">
                        {feature.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
                    </div>
                    
                    <p className="text-gray-300 mb-6 leading-relaxed">{feature.description}</p>
                    
                    <div className="space-y-3">
                      {feature.highlights.map((highlight, hIndex) => (
                        <div key={hIndex} className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                          <span className="text-gray-200">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Tools Mastery */}
      <section className="py-20 bg-gradient-to-br from-purple-900/20 to-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Master <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Cutting-Edge AI Tools</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get hands-on experience with the most advanced AI marketing tools in the industry
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {aiTools.map((tool, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-900/30 to-black p-6 rounded-2xl border border-purple-500/20 hover:border-purple-400/50 transition-all duration-300 hover:bg-purple-900/50">
                <div className="flex items-center space-x-3">
                  <Bot className="w-6 h-6 text-purple-400 flex-shrink-0" />
                  <span className="text-white font-medium">{tool}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exclusive Opportunity */}
      <section className="py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="mb-8">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6">
              <span className="text-white font-bold">⚡ LIMITED TIME OFFER</span>
            </div>
          </div>

          <h2 className="text-5xl font-bold text-white mb-6">Be Among the First 50 AI Marketing Pioneers</h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            This revolutionary course is launching exclusively for visionary marketers who want to lead the AI transformation. 
            Only 50 seats available in the inaugural batch.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
            <button className="bg-white text-purple-600 px-10 py-5 rounded-full font-bold hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-white/25 transform hover:scale-105 text-xl">
              🚀 Secure Your Spot - ₹2,99,999
            </button>
            <button className="border-2 border-white text-white px-8 py-5 rounded-full font-bold hover:bg-white hover:text-purple-600 transition-all duration-300 text-xl">
              Schedule AI Demo Call
            </button>
          </div>

          <div className="text-white/80 space-y-2">
            <p>🎯 100% Job Guarantee | 🤖 Personal AI Mentor | 🌟 Lifetime Access</p>
            <p className="text-lg font-bold">⏰ Early Bird Discount: Save ₹50,000 (Valid till this month)</p>
          </div>
        </div>
      </section>
      <Footer/>
    </div>
  );
}