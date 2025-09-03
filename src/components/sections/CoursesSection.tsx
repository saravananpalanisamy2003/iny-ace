import React, { useEffect, useRef } from 'react';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import thinking from '../../assets/thinking.png'; // Assuming your image path is correct
import { Rocket, Users, Award, Laptop, Briefcase, Mic, Lightbulb } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- Helper component for the feature items with the new design ---
const FeatureItem = ({ icon, number, title, description, side }) => {
  const itemRef = useRef(null);

  useEffect(() => {
    const el = itemRef.current;
    if (el) {
      gsap.fromTo(el,
        { opacity: 0, x: side === 'left' ? -50 : 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    }
  }, [side]);

  return (
    <div ref={itemRef} className={`flex items-start space-x-5 group mb-8 ${side === 'right' ? 'lg:text-right lg:flex-row-reverse lg:space-x-reverse' : ''}`}>
      <div className="relative flex-shrink-0">
        <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center 
                        transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-orange-500/30">
          <div className="text-white text-3xl">{icon}</div>
        </div>
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-300 rounded-full flex items-center justify-center 
                        text-orange-900 font-bold text-sm border-2 border-[#1a140f]">
          {number}
        </div>
      </div>
      <div>
        <h3 className="text-white font-bold text-xl mb-1">{title}</h3>
        <p className="text-orange-100/70 text-base leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

// --- Main Component ---
const InymartAdvantages = () => {
    const titleRef = useRef(null);
    const manRef = useRef(null);
    const lightbulbRef = useRef(null);

    useEffect(() => {
        const titleEl = titleRef.current;
        const manEl = manRef.current;
        const lightbulbEl = lightbulbRef.current;

        // Animate Title
        if(titleEl) {
            gsap.fromTo(titleEl.children,
                { opacity: 0, y: -30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: 'power3.out',
                    stagger: 0.2,
                    scrollTrigger: {
                        trigger: titleEl,
                        start: 'top 80%',
                    }
                }
            );
        }

        // Animate Man Image
        if(manEl) {
            gsap.fromTo(manEl,
                { opacity: 0, y: 50, scale: 0.9, rotate: -5 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotate: 0,
                    duration: 1.5,
                    ease: 'elastic.out(1, 0.3)',
                    scrollTrigger: {
                        trigger: manEl,
                        start: 'top 95%',
                    }
                }
            );
        }
        
        // Animate Lightbulb
        if(lightbulbRef) {
            gsap.fromTo(lightbulbRef.current,
                { opacity: 0, y: 50, scale: 0.5 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.5,
                    delay: 0.8,
                    ease: 'elastic.out(1, 0.5)',
                    scrollTrigger: {
                        trigger: manRef.current,
                        start: 'top 80%',
                    }
                }
            );
        }

    }, []);

  const features = [
    {
      icon: <Rocket />,
      number: '01',
      title: 'Cutting-Edge Syllabus',
      description: 'Master the latest trends in our digital marketing course in Trichy, updated regularly by industry experts.',
      side: 'left'
    },
    {
      icon: <Award />,
      number: '02',
      title: 'Expert Trainers',
      description: 'Learn from certified professionals with 10+ years of experience in digital marketing.',
      side: 'left'
    },
    {
      icon: <Briefcase />,
      number: '03',
      title: '100% Placement Support',
      description: 'Secure high-paying jobs with our dedicated career assistance after the course.',
      side: 'left'
    },
    {
      icon: <Laptop />,
      number: '04',
      title: 'Flexible Learning',
      description: 'Choose online or offline classes with personalized attention at our institute in Trichy.',
      side: 'right'
    },
    {
      icon: <Users />,
      number: '05',
      title: 'Top Digital Marketing Course',
      description: 'Gain skills in SEO, SEM, and social media marketing in just 12 weeks of training.',
      side: 'right'
    },
    {
      icon: <Mic />,
      number: '06',
      title: 'Learn in Tamil',
      description: 'Understand complex concepts easily in your native language for better learning.',
      side: 'right'
    },
  ];

  return (
    <div className="bg-gradient-to-b from-[#14100C] to-[#25170A] py-10 lg:py-10 px-4 sm:px-6 lg:px-8 overflow-hidden relative">
        {/* Background glowing orbs */}
        <div className="absolute top-0 left-0 -translate-x-1/4 w-96 h-96 bg-orange-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 translate-x-1/4 w-96 h-96 bg-red-500/10 rounded-full filter blur-3xl"></div>

      <div className="container max-w-7xl w-full mx-auto">
        <div ref={titleRef} className="text-center mb-16">
          <span className="inline-block mr-2 text-white">● ● ●</span>
            <span className='text-white'>INYMART ACADEMY</span>
            <span className="inline-block ml-2 text-white">● ● ●</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-2 leading-tight">
            Why Choose <span className="bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">
                Inymart Academy?
              </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Left Column */}
          <div className="flex flex-col space-y-12">
            {features.slice(0, 3).map((feature, index) => (
              <FeatureItem key={index} {...feature} />
            ))}
          </div>

          {/* Center Column */}
          <div className="relative flex justify-center items-end h-full min-h-[500px] lg:min-h-0">
              <div ref={manRef} className="relative sm:bottom-0 md:bottom-[-40px] z-10">
                <img
                  src={thinking}
                  alt="Man thinking about digital marketing strategies"
                  className="max-w-full h-[600px] object-cover sm:opacity-0 md:opacity-100 drop-shadow-2xl"
                  onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/400x600/14100C/FFFFFF?text=Inymart'; }}
                />
              </div>
              <div ref={lightbulbRef} className="absolute top-0 lg:top-1/4 right-1/4 z-20 text-amber-300 text-6xl">
                 <Lightbulb size={60} className="drop-shadow-[0_0_15px_rgba(252,211,77,0.8)]"/>
              </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col space-y-12">
            {features.slice(3, 6).map((feature, index) => (
              <FeatureItem key={index} {...feature} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InymartAdvantages;