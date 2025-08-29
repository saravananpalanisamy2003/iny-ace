import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image animation - smoother, with scale
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: -80, scale: 0.9 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Content animation - smoother fade & slide
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: 80, scale: 0.98 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Stats animation - staggered and softer
      gsap.fromTo(
        ".stat-item",
        { opacity: 0, y: 40, scale: 0.85 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power2.out",
          stagger: 0.25,
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Counter animation - delayed to match stat cards
      gsap.fromTo(
        ".counter",
        { innerText: 0 },
        {
          innerText: (i, target) => target.getAttribute("data-count"),
          duration: 2,
          ease: "power1.out",
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 85%",
          }
        }
      );

      // Decorative element gentle float
      gsap.to(".floating-decor", {
        y: 15,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        duration: 3
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left - Image */}
          <div ref={imageRef} className="relative">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Students learning together"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              
              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-emerald-500 rounded-2xl -z-10 floating-decor"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-purple-300 rounded-full opacity-60 floating-decor"></div>
              
              {/* Floating SVG */}
              <div className="absolute bottom-0 right-0 transform translate-x-8 translate-y-8 floating-decor">
                <svg width="120" height="80" viewBox="0 0 120 80" className="text-emerald-400">
                  <path
                    d="M10 40 Q 60 10, 110 40 Q 60 70, 10 40"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    className="animate-pulse"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div ref={contentRef} className="space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
                About Inymart Academy
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Inymart Academy is Trichy's most trusted digital marketing training institute in Trichy,
                  with over 8 years of expertise in shaping successful careers. Our digital marketing course
                  in Trichy, taught in Tamil, makes complex topics like SEO, social media marketing, and
                  content creation accessible to beginners and professionals.
                </p>
                <p>
                  Our certified trainers, with extensive industry experience, deliver practical, job-ready
                  training tailored to your needs. We offer flexible, affordable digital marketing course in
                  Tamil Nadu, keeping you updated with the latest digital trends.
                </p>
                <p>
                  With 800+ successful learners and a thriving community, we're the go-to hub for digital
                  marketing education. Our 100% placement support ensures you land your dream job, backed by
                  15+ global certifications to boost your credibility.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-2 gap-8">
              <div className="stat-item text-center p-6 bg-emerald-50 rounded-2xl">
                <div className="text-4xl font-bold text-emerald-600 mb-2">
                  <span className="counter" data-count="800">0</span>+
                </div>
                <p className="text-slate-700 font-semibold">Successful Learners</p>
              </div>
              <div className="stat-item text-center p-6 bg-purple-50 rounded-2xl">
                <div className="text-4xl font-bold text-purple-600 mb-2">
                  <span className="counter" data-count="100">0</span>%
                </div>
                <p className="text-slate-700 font-semibold">Placement Support</p>
              </div>
            </div>

            <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
