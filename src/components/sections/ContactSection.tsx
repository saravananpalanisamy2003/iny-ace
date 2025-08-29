import React, { useEffect, useRef, Component, ReactNode } from 'react';
import { FaStar } from 'react-icons/fa';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import deen from '../../assets/deen.png';
import shan from '../../assets/shan.png';
import madhu from '../../assets/hr.png';
import ceo from '../../assets/ceo.png';
import CallToActionSection from './CallToAction';

gsap.registerPlugin(ScrollTrigger);

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="text-center py-10">
          <h2 className="text-2xl font-bold text-red-500">Something went wrong.</h2>
          <p className="text-gray-600">Please try again later or contact support.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

const mentors = [
  {
    name: 'Manoj Jeevagan',
    role: 'Senior SEO Specialist',
    rating: 4.9,
    experience: '10+ Years Experience',
    avatar: ceo,
    specialization: "Instagram & Facebook Marketing"
  },
  {
    name: 'Madhuvandhini C',
    role: 'Student Coordinator',
    rating: 4.8,
    experience: '8+ Years Experience',
    avatar: madhu,
    specialization: "Instagram & Facebook Marketing"
  },
  {
    name: 'Shanthini A',
    role: 'Digital Marketing Mentor',
    rating: 4.95,
    experience: '5+ Years Experience',
    avatar: shan,
    specialization: "Instagram & Facebook Marketing"
  },
  {
    name: 'Deen Mohammad J',
    role: 'Digital Marketing executive',
    rating: 4.85,
    experience: '5+ Years Experience',
    avatar: deen,
    specialization: "Technical Lead"
  },
];

export default function MentorsSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLHeadingElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const lottieRef = useRef<any>(null); // Still keeping this even if Lottie is commented out for structural integrity.

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );

    gsap.fromTo(
      cardsRef.current.filter((card) => card !== null),
      { opacity: 0, scale: 0.9, y: 20 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      }
    );

    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      const image = card.querySelector('img');
      const infoDiv = card.querySelector('.mentor-info'); // Use a class to target specifically
      const stars = card.querySelectorAll('svg');
      const backgroundShape = card.querySelector('.background-shape'); // Target the new shape

      gsap.fromTo(
        image,
        { scale: 0.8, opacity: 0, rotate: index % 2 === 0 ? -5 : 5 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        infoDiv,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        stars,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Initial state for the background shape (off-screen)
      gsap.set(backgroundShape, {
        x: index % 2 === 0 ? '-100%' : '100%', // Start from left for even, right for odd
        opacity: 0,
        scale: 0.8,
        rotate: index % 2 === 0 ? -45 : 45
      });


      const handleMouseEnter = () => {
        gsap.to(image, { scale: 1.1, duration: 0.3, ease: 'power2.out' });
        gsap.to(card, {
          scale: 1.03,
          boxShadow: '0 15px 30px rgba(255, 122, 0, 0.3)',
          duration: 0.3,
          ease: 'power2.out',
          backgroundColor: 'white', // Change background to white on hover
        });
        gsap.to(infoDiv.querySelector('h3'), { color: '#FF7A00', duration: 0.3 }); // Orange text
        gsap.to(infoDiv.querySelectorAll('p'), { color: '#e5e5e5ff', duration: 0.3 }); // Dark text

        // Animate background shape on hover
        gsap.to(backgroundShape, {
          x: '0%', // Move to center
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.6,
          ease: 'power3.out',
        });
      };

      const handleMouseLeave = () => {
        gsap.to(image, { scale: 1, duration: 0.3, ease: 'power2.out' });
        gsap.to(card, {
          scale: 1,
          boxShadow: '0 10px 15px rgba(128, 128, 128, 0)',
          duration: 0.3,
          ease: 'power2.out',
          backgroundColor: 'transparent', // Revert background
        });
        gsap.to(infoDiv.querySelector('h3'), { color: '#FF7A00', duration: 0.3 }); // Keep orange, or change back if desired
        gsap.to(infoDiv.querySelectorAll('p'), { color: 'white', duration: 0.3 }); // Revert text

        // Animate background shape off-screen
        gsap.to(backgroundShape, {
          x: index % 2 === 0 ? '-100%' : '100%',
          opacity: 0,
          scale: 0.8,
          rotate: index % 2 === 0 ? -45 : 45,
          duration: 0.6,
          ease: 'power3.in',
        });
      };

      card.addEventListener('mouseenter', handleMouseEnter);
      card.addEventListener('mouseleave', handleMouseLeave);

      // Store handlers to remove them later
      card.dataset.mouseEnterHandler = handleMouseEnter.toString();
      card.dataset.mouseLeaveHandler = handleMouseLeave.toString();
    });

    // Lottie animation (if used)
    if (lottieRef.current) {
      gsap.fromTo(
        lottieRef.current.container,
        { opacity: 0, scale: 0.95, y: 20 },
        {
          opacity: 0.2,
          scale: 1,
          y: 0,
          duration: 1.5,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
    }

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      cardsRef.current.forEach((card) => {
        if (card && card.dataset.mouseEnterHandler && card.dataset.mouseLeaveHandler) {
          const mouseEnterHandler = eval(`(${card.dataset.mouseEnterHandler})`); // Safely parse back to function
          const mouseLeaveHandler = eval(`(${card.dataset.mouseLeaveHandler})`); // Safely parse back to function
          card.removeEventListener('mouseenter', mouseEnterHandler);
          card.removeEventListener('mouseleave', mouseLeaveHandler);
        }
      });
    };
  }, []);

  return (
    <ErrorBoundary>
      <section className="relative bg-gradient-to-b from-[#000000] via-[#290202] to-[#000000] py-[150px] px-6 text-white overflow-hidden" ref={sectionRef}>
        
        <div className="relative max-w-7xl mx-auto text-center z-10">
          <h2
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
            ref={headerRef}
          >
            Meet the Mentors Who'll <span className="bg-gradient-to-r from-red-600 to-yellow-500 bg-clip-text text-transparent">
              Shape Your Success
            </span>
          </h2>
          <p className="text-xl text-white mb-16 max-w-3xl mx-auto">
            Our trainers bring years of digital marketing expertise and real-world experience,
            dedicated to helping you master the skills needed to excel in the digital marketing
            field.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {mentors.map((mentor, index) => (
              <div
                key={index}
                ref={el => (cardsRef.current[index] = el)}
                className="relative rounded-3xl overflow-hidden group transition-all duration-500 ease-out h-96"
                style={{
                  backgroundColor: 'transparent',
                  boxShadow: '0 10px 15px rgba(128, 128, 128, 0)',
                  transition: 'background-color 0.3s, box-shadow 0.3s, scale 0.3s',
                }}
              >
                {/* Dynamic background shape */}
                <div className={`absolute inset-0 z-0 bg-gradient-to-br from-red-600 to-orange-600 transform ${index % 2 === 0 ? 'skew-y-12' : '-skew-y-12'} background-shape`}></div>
                
                {/* Person image */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-60 h-auto overflow-hidden rounded-2xl z-30">
                  <img
                    src={mentor.avatar}
                    alt={mentor.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Name and role */}
                <div className="absolute bottom-0 w-full flex flex-col items-center p-6 z-40">
                  <div className="bg-gradient-to-br from-gray-800 to-black border-2 border-yellow-700 rounded-xl px-5 py-3 shadow-md mentor-info">
                    <h3 className="text-xl font-bold text-orange-700">{mentor.name}</h3>
                    <p className="text-white text-sm">{mentor.role}</p>
                    <p className="text-white text-xs mt-1">{mentor.experience}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <CallToActionSection />
      </section>
    </ErrorBoundary>
  );
}