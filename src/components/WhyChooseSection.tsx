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
  CheckCircle
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const WhyChooseSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
          }
        }
      );

      // Features animation
      gsap.fromTo(".feature-card",
        { opacity: 0, y: 80, rotationX: 45 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
          stagger: 0.15,
          scrollTrigger: {
            trigger: featuresRef.current,
            start: "top 80%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: BookOpen,
      title: "Cutting-Edge Syllabus",
      description: "Master the latest trends in our digital marketing course in Trichy, updated regularly by industry experts.",
      color: "emerald"
    },
    {
      icon: Users,
      title: "Expert Trainers",
      description: "Learn from certified professionals with 10+ years of experience in digital marketing.",
      color: "blue"
    },
    {
      icon: Award,
      title: "Top Digital Marketing Course",
      description: "Gain skills in SEO, SEM, and social media marketing in just 12 weeks.",
      color: "purple"
    },
    {
      icon: Clock,
      title: "Flexible Learning",
      description: "Choose online or offline classes with personalized attention at our digital marketing training institute.",
      color: "orange"
    },
    {
      icon: Target,
      title: "100% Placement Support",
      description: "Secure high-paying jobs with our dedicated career assistance.",
      color: "red"
    },
    {
      icon: Globe,
      title: "Learn in Tamil",
      description: "Understand complex concepts easily in your native language.",
      color: "teal"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      emerald: "bg-emerald-100 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white",
      blue: "bg-blue-100 text-blue-600 group-hover:bg-blue-500 group-hover:text-white",
      purple: "bg-purple-100 text-purple-600 group-hover:bg-purple-500 group-hover:text-white",
      orange: "bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white",
      red: "bg-red-100 text-red-600 group-hover:bg-red-500 group-hover:text-white",
      teal: "bg-teal-100 text-teal-600 group-hover:bg-teal-500 group-hover:text-white"
    };
    return colors[color as keyof typeof colors] || colors.emerald;
  };

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
            Why Choose Inymart Academy?
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Join Inymart Academy, the leading hub for digital marketing courses in Tamil Nadu,
            and start your success story!
          </p>
        </div>

        {/* Features Grid */}
        <div ref={featuresRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="feature-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 ${getColorClasses(feature.color)}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-emerald-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
                <div className="mt-6 flex items-center text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm font-semibold">Learn More</span>
                  <CheckCircle className="w-4 h-4 ml-2" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Certifications Highlight */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl p-12 text-white text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Global Certifications</h3>
            <p className="text-xl mb-8 opacity-90">
              Earn 15+ industry-recognized credentials to enhance your resume and boost your credibility in the digital marketing industry.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {['Google Ads', 'Facebook Blueprint', 'HubSpot', 'SEMrush', 'Hootsuite'].map((cert, index) => (
                <div key={index} className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
                  <span className="font-semibold">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;