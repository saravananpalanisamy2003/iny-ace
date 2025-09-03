import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { usePopup, PopupForm } from '../pages/PopupSolution';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroImage from '../../assets/img9.jpeg'; // replace with your chosen image

gsap.registerPlugin(ScrollTrigger);

export default function CallToActionSection() {
  const { isPopupOpen, openPopup, closePopup } = usePopup(); // Get openPopup here
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const animItems = [headerRef.current, textRef.current, buttonRef.current];

    gsap.fromTo(
      animItems,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="max-w-7xl mx-auto mt-[80px] p-5 bg-white/20 backdrop-blur-xl rounded-2xl overflow-hidden border border-gradient-to-br from-orange-700 to-red-900"
    >
      <div className="grid md:grid-cols-2 bg-[#0A0A0A] relative">
        {/* Left Side - Text */}
        <div className="p-10 flex flex-col justify-center text-white relative z-10">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            ref={headerRef}
          >
            Start Your Digital Marketing Journey with <br />
            <span className="bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">
              Inymart Academy
            </span>{' '}
            in Trichy
          </h2>
          <p
            className="text-gray-400 mb-6"
            ref={textRef}
          >
            Enroll now in the best digital marketing course in Trichy and unlock your potential with Inymart Academy — where quality education meets guaranteed career success.
          </p>
          <button
            ref={buttonRef}
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl max-w-3xl lg:w-[350px]" onClick={openPopup}
          >
            Book Free Demo Class →
          </button>
          <PopupForm isOpen={isPopupOpen} onClose={closePopup} />
        </div>

        {/* Right Side - Image with gradient overlay */}
        <div
          className="relative"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0A0A0A]"></div>
        </div>
      </div>
    </section>
  );
}
