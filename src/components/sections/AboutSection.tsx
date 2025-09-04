import React, { useEffect, useRef } from "react";
import { usePopup, PopupForm } from '../pages/PopupSolution';
import { Player } from "@lottiefiles/react-lottie-player";
import about from '../../assets/about-bg.png';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const DiversitySection = () => {
    const { isPopupOpen, openPopup, closePopup } = usePopup(); // Get openPopup here
  const sectionRef = useRef(null);
  const rocketRef = useRef(null); // This now refers to the container for the image and its background animation
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
        },
      });

      // SLOWER Rocket animation
      tl.from(rocketRef.current, {
        x: 200,
        y: 200,
        opacity: 0,
        scale: 0.7,
        duration: 4, // 🐢 SLOWER: Increased from 2 to 4 seconds
        ease: "power3.out",
      });

      // SLOWER Text animation
      tl.from(
        textRef.current.querySelectorAll(".fade-text"),
        {
          opacity: 0,
          y: 50,
          duration: 1.8, // 🐢 SLOWER: Increased from 1.2 to 2.4 seconds
          stagger: 0.2,  // 🐢 MORE DELAY: Increased from 0.3 to 0.5 seconds
          ease: "power3.out",
        },
        "-=1" // This timing can remain the same
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-[80px] bg-gradient-to-br from-black via-gray-900 to-orange-950 text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Image and Lottie animation behind it */}
          <div className="relative flex justify-center items-center h-full min-h-[300px] lg:min-h-[450px]" ref={rocketRef}> {/* Increased min-height for larger image, full height to contain Lottie */}
            {/* Lottie Animation behind the image */}
            <div className="absolute inset-0 rotate-[45deg] bottom-0 right-0 z-0 opacity-20"> {/* Higher opacity for better visibility behind the image */}
              <Player
                autoplay
                loop
                src="/Social Icons Marketing.json" // Make sure this path is correct
                style={{ height: '100%', width: '100%', scale: '1.6' }} // Slightly increase scale for background
              />
            </div>
            {/* The about image */}
            <img 
              src={about} 
              alt="About Inymart Academy" 
              className="relative z-10 w-full h-[630px] rounded-sm object-cover p-4 lg:p-0" // relative z-10 to keep image above Lottie, object-contain to fit
              style={{ maxWidth: '600px', maxHeight: '800px', }} // Explicit max size for the image
            />
          </div>

          {/* Right side - Text content */}
          <div ref={textRef} className="space-y-5">
            <h2 className="fade-text text-3xl lg:text-4xl font-bold leading-tight text-white">
              About{" "}
              <span className="bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">
                Inymart Academy
              </span>{" "}
              <br />
              <span className="text-2xl">
                Your Trusted Digital Marketing Partner in Trichy
              </span>
            </h2>

            <p className="fade-text text-md text-gray-300 text-justify font-semibold leading-relaxed">
              With over 10+ years of experience, Inymart Academy stands as a top choice
              for the digital marketing course in Tamil Nadu. We turn jobless aspirations
              into thriving careers with our expertly crafted digital marketing training.
            </p>
            <p className="fade-text text-md text-gray-300 text-justify font-semibold leading-relaxed">
              Our passionate trainers simplify complex concepts like SEO, social media
              marketing, content creation, SEM, and AI-powered marketing into easy, practical
              lessons delivered entirely in Tamil. Whether you're a beginner or a professional
              seeking to enhance your skills, our flexible and affordable courses are designed to
              fit your schedule.
            </p>
            <p className="fade-text text-md text-gray-300 font-semibold text-justify leading-relaxed">
              We provide 100% placement support to help you land your dream job in digital
              marketing. At Inymart, we focus on continuous learning by incorporating the latest
              industry trends, ensuring you stay ahead in the competitive digital market.
            </p>

            <div className="fade-text grid md:grid-cols-2 gap-8">
              <div className="text-center md:text-left">
                <div className="text-3xl font-bold text-orange-500 mb-2">10+</div>
                <div className="text-xl font-semibold text-gray-200">
                  Years of Experience
                </div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-3xl font-bold text-orange-500 mb-2">
                  100%
                </div>
                <div className="text-xl font-semibold text-gray-200">
                  Placement Assistance
                </div>
              </div>
            </div>

            <button className="fade-text bg-gradient-to-r from-red-500 to-yellow-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 shadow-lg hover:shadow-xl  block text-start" onClick={openPopup}>
              Get Started
            </button>
            <PopupForm isOpen={isPopupOpen} onClose={closePopup} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiversitySection;