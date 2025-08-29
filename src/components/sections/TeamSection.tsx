import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle } from 'lucide-react'; // Changed to CheckCircle icon

gsap.registerPlugin(ScrollTrigger);

const WaveMarqueeSection = () => {
  const features = [
    "100% Placement Assistance",
    "Learn in Tamil",
    "Expert Trainers",
    "Hands-on Training",
    "AI-powered Marketing",
    "Individual Attention",
    "Internship Opportunities",
    "Entrepreneurship Focus",
  ];

  const marqueeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const marquee = marqueeRef.current;
      if (!marquee) return;
      
      // The .marquee-item now includes both the icon and the text
      const items = gsap.utils.toArray(".marquee-item");
      if (items.length === 0) return;

      const totalWidth = items.reduce((acc, item) => acc + item.offsetWidth, 0);

      // 1. Main Horizontal Scrolling Animation
      const horizontalTween = gsap.to(items, {
        x: `-=${totalWidth / 2}`,
        duration: 40,
        ease: "none",
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize(x => parseFloat(x) % (totalWidth / 2)),
        },
      });

      // 2. Vertical Wave Animation for each item
      items.forEach((item, i) => {
        gsap.to(item, {
          y: -15, // Wave amplitude
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          duration: 1.5,
          delay: i * 0.1,
        });
      });

      // 3. Hover Effect for each item
      items.forEach(item => {
        item.addEventListener("mouseenter", () => {
          gsap.to(item, { 
            scale: 1.05, 
            filter: "drop-shadow(0 0 10px rgba(255, 165, 0, 0.8))",
            duration: 0.3, 
            ease: "power2.out" 
          });
        });
        item.addEventListener("mouseleave", () => {
          gsap.to(item, { 
            scale: 1, 
            filter: "drop-shadow(0 0 4px rgba(255, 165, 0, 0.5))",
            duration: 0.3, 
            ease: "power2.out" 
          });
        });
      });

      // 4. Adjust speed based on scroll velocity
      ScrollTrigger.create({
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const timeScale = gsap.utils.clamp(0.5, 3, 1 + Math.abs(velocity) / 1000);
          gsap.to(horizontalTween, { timeScale, duration: 0.2 });
        },
      });

    }, marqueeRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full relative py-6 md:py-8 overflow-hidden bg-gradient-to-b from-[#290202] to-black">
      {/* Fading Edges */}
      <div className="absolute top-0 left-0 w-32 md:w-64 h-full bg-gradient-to-r from-[#14100C] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-32 md:w-64 h-full bg-gradient-to-l from-[#14100C] to-transparent z-10 pointer-events-none"></div>

      {/* Marquee Track */}
      <div ref={marqueeRef} className="flex items-center gap-16">
        {/* Render features twice for a seamless loop */}
        {[...features, ...features].map((feature, i) => (
          <div 
            key={`feature-wrapper-${i}`} 
            className="marquee-item flex items-center gap-4 flex-shrink-0 cursor-pointer"
            style={{ filter: "drop-shadow(0 0 4px rgba(255, 165, 0, 0.5))" }}
          >
            <CheckCircle className="w-8 h-8 text-amber-400 flex-shrink-0" />
            <span className="text-xl lg:text-2xl font-extrabold bg-gradient-to-r from-amber-300 via-orange-400 to-red-500 bg-clip-text text-transparent whitespace-nowrap">
              {feature}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WaveMarqueeSection;