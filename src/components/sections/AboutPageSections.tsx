import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BookOpen,
  Users,
  Award,
  Clock,
  Target,
  Globe,
  CheckCircle,
  Star,
  GraduationCap,
  TrendingUp,
  Zap,
  Phone,
  ArrowRight,
  Monitor,
  Lightbulb,
  Briefcase,
  MapPin,
  MessageSquareText,
  Rocket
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
      gsap.fromTo(".why-choose-item-new",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.15,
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
      color: "bg-orange-100 text-orange-600"
    },
    {
      icon: TrendingUp,
      title: "Students Progress Tracking",
      description: "Monitor your learning journey with detailed analytics and feedback",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Users,
      title: "Interactive Live Class",
      description: "Real-time interaction with expert trainers and fellow students",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: Target,
      title: "Quiz and Assignments",
      description: "Regular assessments to test your digital marketing knowledge",
      color: "bg-green-100 text-green-600"
    }
  ];

  const whyChoosePoints = [
    {
      icon: Lightbulb,
      title: "Industry-Relevant Syllabus",
      description: "Learn from digital marketing experts with real-world experience and an always-updated curriculum.",
      image: "https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      icon: MapPin,
      title: "Top Digital Marketing Course in Coimbatore",
      description: "Master SEO, SEM, social media marketing, and AI tools in just 12 weeks, right here in Coimbatore.",
      image: "https://images.pexels.com/photos/7319237/pexels-photo-7319237.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      icon: Monitor,
      title: "Online & Offline Flexibility",
      description: "Choose your learning style with personalized attention in both online and offline classes.",
      image: "https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      icon: Briefcase,
      title: "100% Placement Support",
      description: "We help you secure your dream digital marketing job with comprehensive placement assistance.",
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      icon: MessageSquareText,
      title: "Learn in Tamil (Local Language)",
      description: "Study comfortably in your native language for better understanding and retention of complex concepts.",
      image: "https://images.pexels.com/photos/4050287/pexels-photo-4050287.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      icon: Award,
      title: "Global Certifications",
      description: "Earn 15+ prestigious certifications to enhance your career prospects and global recognition.",
      image: "https://images.pexels.com/photos/6326075/pexels-photo-6326075.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ];

  const aboutPoints = [
    "Course Catalog & Program Information",
    "Online Application & Admission Process",
    "Financial Aid and Scholarships"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-green-50 to-blue-50 overflow-hidden relative">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-r from-orange-200/30 to-red-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-blue-200/30 to-purple-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-green-200/30 to-teal-200/30 rounded-full blur-3xl"></div>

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
        {/* Hero Section */}
        <section ref={heroRef} className="mb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold">
                WHY CHOOSE US?
              </div>

              <h1 className="text-4xl lg:text-6xl font-black text-slate-800 leading-tight">
                Innovative and effective
                <br />
                <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                  learning approaches
                </span>
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed">
                Educate the ultimate destination for knowledge seekers and education's elite.
                We are committed to transforming special education through global channels
                without standards complaint systems.
              </p>

              {/* Feature Grid */}
              <div ref={featuresRef} className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="feature-card bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-white/50 hover:shadow-lg transition-all duration-300">
                      <div className={`w-10 h-10 rounded-xl ${feature.color} flex items-center justify-center mb-3`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-slate-800 text-sm mb-1">{feature.title}</h3>
                      <p className="text-xs text-gray-600">{feature.description}</p>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center space-x-2 text-green-600">
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold">24/7 hrs Ready to our support team</span>
              </div>

              <button className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
                <span>GET STARTED</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Right Content - Circular Images */}
            <div className="relative">
              <div className="relative w-full max-w-lg mx-auto">
                {/* Main circular arrangement */}
                <div className="relative w-80 h-80 mx-auto">
                  {/* Center circle */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl floating-element">
                    <img
                      src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300"
                      alt="Student"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Top circle */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-24 rounded-full overflow-hidden border-4 border-orange-300 shadow-lg floating-element">
                    <img
                      src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=300"
                      alt="Learning"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Right circle */}
                  <div className="absolute top-1/2 right-0 transform -translate-y-1/2 w-28 h-28 rounded-full overflow-hidden border-4 border-green-300 shadow-lg floating-element">
                    <img
                      src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300"
                      alt="Success"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Experience Badge */}
                <div className="absolute bottom-4 left-4 bg-white rounded-2xl p-4 shadow-xl pulse-element">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-black text-slate-800">8+</div>
                      <div className="text-sm text-gray-600">Years of Experience</div>
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-orange-400 rounded-full opacity-60 pulse-element"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-green-400 rounded-full opacity-60 pulse-element"></div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section ref={aboutRef} className="mb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Images */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="w-full h-48 rounded-2xl overflow-hidden shadow-lg">
                    <img
                      src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Digital Marketing Training"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl p-6 text-white">
                    <div className="text-center">
                      <div className="text-3xl font-black mb-2">800+</div>
                      <div className="text-sm opacity-90">Successful Students</div>
                    </div>
                  </div>
                </div>
                <div className="pt-8">
                  <div className="w-full h-56 rounded-2xl overflow-hidden shadow-lg">
                    <img
                      src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Learn Online Anywhere"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="bg-green-500 text-white px-4 py-2 rounded-xl text-sm font-semibold mt-4 inline-block">
                    Learn Online Anywhere
                  </div>
                </div>
              </div>

              {/* Experience Badge */}
              <div className="absolute bottom-4 left-4 bg-white rounded-2xl p-4 shadow-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-black text-slate-800">8+</div>
                    <div className="text-sm text-gray-600">Years of Excellence</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Content */}
            <div className="space-y-8">
              <div className="inline-block bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-semibold">
                ABOUT US
              </div>

              <h2 className="text-4xl lg:text-5xl font-black text-slate-800 leading-tight">
                About Inymart Academy – Your Trusted
                <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                  {" "}Digital Marketing Partner
                </span> in Coimbatore
              </h2>

              <p className="text-lg text-gray-600 leading-relaxed">
                With over 8 years of experience, Inymart Academy stands as a top choice for the digital marketing course in Tamil Nadu. We turn jobless aspirations into thriving careers with our expertly crafted digital marketing training. Our passionate trainers simplify complex concepts like SEO, social media marketing, content creation, SEM, and AI-powered marketing into easy, practical lessons delivered entirely in Tamil.
              </p>

              <p className="text-lg text-gray-600 leading-relaxed">
                Whether you're a beginner or a professional seeking to enhance your skills, our flexible and affordable courses are designed to fit your schedule. We provide 100% placement support to help you land your dream job in digital marketing. At Inymart, we focus on continuous learning by incorporating the latest industry trends, ensuring you stay ahead in the competitive digital market.
              </p>

              {/* About Points */}
              <div className="space-y-4">
                {aboutPoints.map((point, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">{point}</span>
                  </div>
                ))}
              </div>

              {/* Contact Info */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 bg-green-100 px-4 py-2 rounded-full">
                  <Phone className="w-4 h-4 text-green-600" />
                  <span className="text-green-700 font-semibold">+91 9876543210</span>
                </div>
              </div>

              <button className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
                <span>MORE ABOUT</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* Why Choose Section (Redesigned) */}
        <section ref={whyChooseRef} className="mb-20">
          <div className="text-center mb-16">
            <div className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              WHY CHOOSE INYMART ACADEMY
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-slate-800 mb-6">
              Unlock Your Potential with Inymart Academy –
              <br />
              <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                Your Digital Marketing Success Partner in Coimbatore
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover the compelling reasons why aspiring digital marketers choose Inymart Academy for transformative learning experiences and career-defining opportunities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChoosePoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <div key={index} className="why-choose-item-new group relative bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-300" style={{ backgroundImage: `url(${point.image})` }}></div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mb-4 transform group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{point.title}</h3>
                    <p className="text-gray-700 leading-relaxed">{point.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <button className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-3 mx-auto">
              <span>EXPLORE ALL COURSES</span>
              <Rocket className="w-6 h-6" />
            </button>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Start Your Digital Marketing Journey?</h3>
            <p className="text-orange-100 mb-8 max-w-2xl mx-auto">
              Join Inymart Academy today and become part of Tamil Nadu's premier digital marketing hub!
              Transform your career with our expert training and 100% placement support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-orange-600 px-8 py-4 rounded-xl font-bold hover:bg-orange-50 transition-colors transform hover:scale-105 duration-300">
                Enroll Now
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 rounded-xl font-bold transition-all duration-300">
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