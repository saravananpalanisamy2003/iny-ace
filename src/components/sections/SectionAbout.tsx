import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  BookOpen, 
  Users, 
  Target, 
  TrendingUp,
  CheckCircle,
  Star,
  ArrowRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CoursesPage = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const whyChooseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.fromTo(heroRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power3.out"
        }
      );

      // About section animation
      gsap.fromTo(aboutRef.current,
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: aboutRef.current,
            start: "top 80%",
          }
        }
      );

      // Features animation
      gsap.fromTo(".feature-card",
        { opacity: 0, y: 80, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
          stagger: 0.2,
          scrollTrigger: {
            trigger: featuresRef.current,
            start: "top 80%",
          }
        }
      );

      // Why choose animation
      gsap.fromTo(".why-choose-item",
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: whyChooseRef.current,
            start: "top 80%",
          }
        }
      );

      // Floating animations
      gsap.to(".floating-element", {
        y: -20,
        duration: 3,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.5
      });

      // Pulse animations
      gsap.to(".pulse-element", {
        scale: 1.1,
        duration: 2,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.3
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: BookOpen,
      title: "Course Management",
      description: "Comprehensive digital marketing curriculum with hands-on projects",
      color: "bg-orange-500/20 text-orange-400"
    },
    {
      icon: TrendingUp,
      title: "Students Progress Tracking",
      description: "Monitor your learning journey with detailed analytics and feedback",
      color: "bg-red-500/20 text-red-400"
    },
    {
      icon: Users,
      title: "Interactive Live Class",
      description: "Real-time interaction with expert trainers and fellow students",
      color: "bg-yellow-500/20 text-yellow-400"
    },
    {
      icon: Target,
      title: "Quiz and Assignments",
      description: "Regular assessments to test your digital marketing knowledge",
      color: "bg-orange-500/20 text-orange-400"
    }
  ];

  const whyChoosePoints = [
    "Updated and Industry-Relevant Syllabus: Learn from digital marketing experts with real-world experience.",
    "Top Digital Marketing Course in Trichy: Master SEO, SEM, social media marketing, and AI tools in just 12 weeks.",
    "Online & Offline Classes: Personalized attention for every student.",
    "100% Placement Support: We help you secure your dream digital marketing job.",
    "Learn in Tamil: Study comfortably in your native language for better understanding.",
    "Global Certifications: Earn 15+ prestigious certifications to enhance your career prospects."
  ];

  const aboutPoints = [
    "Course Catalog & Program Information",
    "Online Application & Admission Process", 
    "Financial Aid and Scholarships"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-orange-950 text-gray-200 overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Floating Dots */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-orange-400 rounded-full opacity-30 floating-element"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-20">
        {/* About Section */}
        <section ref={aboutRef} className="mb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Images */}
            {/* Left - Images */}
<div className="relative">
  <div className="grid grid-cols-2 gap-6">
    {/* Left Column */}
    <div className="space-y-6">
      {/* Top Image */}
      <div className="w-full h-[350px] rounded-2xl overflow-hidden shadow-lg border border-white/20">
        <img
          src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400"
          alt="Digital Marketing Training"
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Stats Box */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg">
        <div className="text-center">
          <div className="text-4xl font-black mb-2">8+</div>
          <div className="text-base opacity-90">Years Experience</div>
        </div>
      </div>
    </div>

    {/* Right Column */}
    <div className="flex flex-col items-center justify-start space-y-6">
      {/* Tall Image */}
       {/* Small Tag */}
       <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg">
        <div className="text-center">
          <div className="text-4xl font-black mb-2">800+</div>
          <div className="text-base opacity-90">Successful Students</div>
        </div>
      </div>
      
      <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-lg border border-white/20">
        <img
          src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400"
          alt="Learn Online Anywhere"
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>

     
    </div>
  </div>

  {/* Experience Badge - Floating */}
  {/* <div className="absolute -bottom-6 left-6 bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/20">
    <div className="flex items-center space-x-3">
      <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center">
        <Star className="w-6 h-6 text-white" />
      </div>
      <div>
        <div className="text-2xl font-black text-white">8+</div>
        <div className="text-sm text-gray-300">Years of Excellence</div>
      </div>
    </div>
  </div> */}
</div>


            {/* Right - Content */}
            <div className="space-y-8 mb-20">
              <div className="inline-block bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-semibold border border-orange-500/30">
                ABOUT US
              </div>
              
              <h2 className="text-4xl lg:text-4xl font-black text-white leading-tight">
                Your Trusted 
                <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                  {" "}Digital Marketing Partner
                </span> in Trichy
              </h2>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                With over 8 years of experience, Inymart Academy stands as a top choice for the digital marketing course in Tamil Nadu. 
                We turn jobless aspirations into thriving careers with our expertly crafted digital marketing training. 
                Our passionate trainers simplify complex concepts like SEO, social media marketing, content creation, SEM, and AI-powered marketing into practical lessons delivered in Tamil.
              </p>

              {/* About Points */}
              <div className="space-y-4">
                {aboutPoints.map((point, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-300 font-medium">{point}</span>
                  </div>
                ))}
              </div>

              <button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
                <span>MORE ABOUT</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section ref={whyChooseRef} className="mb-20">
          <div className="text-center mb-16">
            <div className="inline-block bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-semibold mb-4 border border-orange-500/30">
              WHY CHOOSE INYMART ACADEMY
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-6">
              Why Choose Inymart Academy for Your 
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                Digital Marketing Training in Trichy?
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {whyChoosePoints.map((point, index) => (
              <div key={index} className="why-choose-item flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:border-orange-400/50 hover:shadow-lg transition-all duration-300">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <p className="text-gray-300 leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-lg rounded-3xl p-12 text-white border border-orange-400/30">
            <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
              Ready to Start Your Digital Marketing Journey?
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Join Inymart Academy today and become part of Tamil Nadu's premier digital marketing hub! 
              Transform your career with our expert training and 100% placement support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105">
                Enroll Now
              </button>
              <button className="border-2 border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-white px-8 py-4 rounded-xl font-bold transition-all duration-300">
                Download Brochure
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CoursesPage;
