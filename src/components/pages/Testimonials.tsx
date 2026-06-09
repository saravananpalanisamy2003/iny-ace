import React, { useEffect, useRef } from 'react';
import Header from '../Header';
import { usePopup, PopupForm } from '../pages/PopupSolution';
import Footer from '../Footer';
import { ArrowRight } from 'lucide-react';
import community1 from '../../assets/community1.jpeg';
import community2 from '../../assets/community2.jpeg';
import community3 from '../../assets/community3.jpeg';
import community13 from '../../assets/community4.jpeg';
import community12 from '../../assets/community5.jpg';
import community4 from '../../assets/IMG1.jpg';
import community5 from '../../assets/IMG10_.jpeg';
import community6 from '../../assets/IMG11_.jpeg';
import community7 from '../../assets/IMG12_.jpeg';
import community8 from '../../assets/IMG13_.jpeg';
import community9 from '../../assets/IMG14.jpeg';
import community10 from '../../assets/IMG15.jpeg';
import community11 from '../../assets/IMG16.jpeg';
import community14 from '../../assets/IMG14_.jpeg';
import community15 from '../../assets/IMG15_.jpeg';
import community16 from '../../assets/IMG16_.jpeg';
import community17 from '../../assets/IMG17_.jpeg';
import community18 from '../../assets/gallery1.jpeg';
import whatsappIcon from '../../assets/whatsapp.png';
import { motion, useReducedMotion } from 'framer-motion';

// --- MOCK DATA (Unchanged) --- //
const galleryImages = [
    { id: 15, src: community10, alt: '' },
    { id: 1, src: community18, alt: '' },
    { id: 2, src: community11, alt: '' },
    { id: 3, src: community4, alt: '' },
    { id: 4, src: community5, alt: '' },
    { id: 5, src: community6, alt: '' },
    { id: 6, src: community7, alt: '' },
    { id: 7, src: community8, alt: '' },
    { id: 8, src: community9, alt: '' },
    { id: 9, src: community12, alt: '' },
    { id: 10, src: community13, alt: '' },
    { id: 11, src: community14, alt: '' },
    { id: 12, src: community15, alt: '' },
    { id: 13, src: community16, alt: '' },
    { id: 14, src: community17, alt: '' }
];
const WhatsAppIcon = () => {
  const shouldReduceMotion = useReducedMotion();

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/919791763904', '_blank');
  };

  const iconVariants = {
    idle: { scale: 1 },
    hover: { scale: shouldReduceMotion ? 1 : 1.2 },
    pulse: {
      scale: shouldReduceMotion ? 1 : [1, 1.15, 1],
      transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
    },
  };

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-[100] cursor-pointer"
      variants={iconVariants}
      initial="idle"
      animate="pulse"
      whileHover="hover"
      onClick={handleWhatsAppClick}
      title="Chat with us on WhatsApp"
    >
      <motion.div
        className="absolute inset-0 bg-green-300/80 rounded-full"
        animate={{ scale: shouldReduceMotion ? 1 : [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <img src={whatsappIcon} alt="WhatsApp" className="relative w-14 h-14 rounded-full shadow-lg" />
    </motion.div>
  );
};




// --- REUSABLE ANIMATION HOOK --- //
const useBlurInAnimation = (ref) => {
    useEffect(() => {
        if (!window.gsap || !ref.current) return;
        window.gsap.fromTo(ref.current,
            { opacity: 0, filter: 'blur(10px)', scale: 1.05 },
            {
                opacity: 1,
                filter: 'blur(0px)',
                scale: 1,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: ref.current,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                }
            }
        );
    }, [ref]);
};

// --- LAYOUT COMPONENTS --- //

const AnimatedBackground = () => (
    <div className="fixed top-0 left-0 w-full h-full -z-50 overflow-hidden bg-[#100a06]">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,87,34,0.3),rgba(255,255,255,0))]"></div>
    </div>
);

// --- PAGE SECTION COMPONENTS --- //

const Hero = () => {
    const { openPopup } = usePopup();
    const heroRef = useRef(null);
    const imagesRef = useRef(null);

    useEffect(() => {
        if (!window.gsap) return;
        const timeline = window.gsap.timeline();
        timeline.fromTo(heroRef.current.querySelectorAll('.animate-in'), {
            y: 40, opacity: 0
        }, {
            y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power3.out'
        })
            .fromTo(imagesRef.current.querySelectorAll('div'), {
                opacity: 0, scale: 0.95
            }, {
                opacity: 1, scale: 1, duration: 1, stagger: 0.1, ease: 'power3.out'
            }, "-=1.2");
    }, []);

    useEffect(() => {
        if (!window.gsap) return;
        const heroElement = heroRef.current;
        if (!heroElement) return;

        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const xPercent = (clientX / window.innerWidth - 0.5) * 2;
            const yPercent = (clientY / window.innerHeight - 0.5) * 2;
            window.gsap.to(imagesRef.current, {
                x: xPercent * -30, y: yPercent * -15, duration: 0.8, ease: "power2.out"
            });
        };
        heroElement.addEventListener('mousemove', handleMouseMove);
        return () => heroElement.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section ref={heroRef} className="relative flex items-center min-h-screen px-4 mt-[-120px] pt-[40px] overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-80 [background-image:radial-gradient(circle_at_1px_1px,_rgba(255,255,255,0.2)_1px,_transparent_0)] [background-size:20px_20px]"></div>
            <div className="container mx-auto grid md:grid-cols-2 max-w-7xl gap-8 items-center pt-20">
                <div className="relative z-10 text-center md:text-left">
                    <h1 className="animate-in text-5xl md:text-6xl font-bold text-white mb-6">
                        Join Our Community of
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-red-400 animate-shimmer bg-[length:200%_100%] pl-1">
                            Marketing Experts
                        </span>
                    </h1>
                    <p className="animate-in text-lg md:text-xl text-orange-100/80 max-w-xl mx-auto md:mx-0 mb-8">
                        Connect with top marketers worldwide at Inymart Academy's community hub in Trichy. Exchange growth ideas, learn cutting-edge tech, and team up on game-changing digital marketing campaigns.
                    </p>
                    <div className="animate-in">
                        <button className="group relative inline-flex items-center justify-center px-8 py-3 font-semibold text-white bg-orange-600 rounded-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-[0_0_20px_rgba(255,112,67,0.8)] hover:scale-105">
                            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-orange-500 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                            <span className="relative flex items-center" onClick={openPopup}>
                                Join The Community
                                <ArrowRight className="h-5 w-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                            </span>
                        </button>
                    </div>
                </div>
                <div ref={imagesRef} className="relative h-[50vh] md:h-[60vh] z-0">
                    <div className="absolute top-0 left-0 w-3/5 h-3/5 rounded-2xl overflow-hidden border-2 border-orange-500/20 shadow-2xl">
                        <img src={community1} alt="Marketing strategy session" className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute bottom-0 left-1/4 w-2/5 h-1/2 rounded-2xl overflow-hidden border-2 border-orange-500/20 shadow-2xl">
                        <img src={community2} alt="Digital analytics dashboard" className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute top-1/4 right-0 w-1/2 h-2/3 rounded-2xl overflow-hidden border-2 border-orange-500/20 shadow-2xl">
                        <img src={community3} alt="Creative UI design process" className="w-full h-full object-cover" />
                    </div>
                </div>
            </div>
        </section>
    );
};

const Gallery = () => {
    const sectionRef = useRef(null);
    const gridRef = useRef(null);
    useBlurInAnimation(sectionRef);

    useEffect(() => {
        if (!window.gsap) return;
        const cols = window.gsap.utils.toArray(".gallery-col");
        cols.forEach((col) => {
            window.gsap.to(col, {
                y: 0, // Reset to 0 after initial animation
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: 'top 80%', // Adjusted to start later for better control
                    end: 'bottom 20%',
                    scrub: 0.8, // Reduced scrub for smoother motion
                }
            });
        });
    }, []);

    const columns = [[], [], []];
    galleryImages.forEach((img, i) => columns[i % 3].push(img));

    return (
        <section id="gallery" ref={sectionRef} className="py-24 overflow-hidden">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl font-bold text-white mb-4">Gallery</h2>
                <p className="text-orange-200/70 text-xl mb-20">Snapshots from our vibrant community of marketers and builders.</p>
                <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                    {columns.map((col, i) => (
                        <div key={i} className="grid gap-4 md:gap-6 gallery-col" style={{ minHeight: '400px' }}>
                            {col.map(image => (
                                <div key={image.id} className="overflow-hidden rounded-xl group relative border border-orange-500/10">
                                    <img src={image.src} alt={image.alt} className="w-full h-64 object-cover transform transition-transform duration-700 ease-in-out group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                                        <p className="text-white text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-in-out">{image.alt}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};



const JoinCommunity = () => {
    const sectionRef = useRef(null);
    const { openPopup } = usePopup();
    useBlurInAnimation(sectionRef);

    return (
        <section className="py-12">
            <div ref={sectionRef} className="container max-w-3xl mx-auto px-6">
                <div className="bg-gradient-to-br from-orange-950/30 to-orange-950/10 border border-orange-500/20 rounded-2xl p-8 md:p-12 text-center backdrop-blur-lg shadow-2xl shadow-orange-950/50">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Become a Community Insider</h2>
                    <p className="text-orange-200/70 max-w-xl mx-auto mb-8">
                        Get the weekly digest of top strategies, event invites, and exclusive resources delivered to your inbox.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-lg mx-auto">
                        <button className="group w-[230px] flex items-center justify-center px-4 py-3 font-semibold text-white bg-orange-600 rounded-full hover:shadow-[0_0_20px_rgba(255,112,67,0.8)] hover:scale-105 transform transition-all duration-300" onClick={openPopup}>
                            Get Access
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- MAIN APP COMPONENT --- //
export default function App() {
    const { isPopupOpen, closePopup } = usePopup();
    useEffect(() => {
        const loadScript = (src, id) => new Promise((resolve, reject) => {
            if (document.getElementById(id)) return resolve();
            const script = document.createElement('script');
            script.id = id; script.src = src; script.async = true;
            script.onload = resolve; script.onerror = reject;
            document.body.appendChild(script);
        });

        Promise.all([
            loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js', 'gsap-script'),
            loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js', 'scrolltrigger-script')
        ]).then(() => {
            if (window.gsap && window.ScrollTrigger) {
                window.gsap.registerPlugin(window.ScrollTrigger);
            }
        }).catch(error => console.error("Failed to load GSAP scripts:", error));
    }, []);

    return (
        <div className="bg-[#100a06] text-orange-100/90 font-sans antialiased overflow-x-hidden">
            <AnimatedBackground />
            <Header />
            <main>
                <Hero />
                <Gallery />
                <JoinCommunity />
            </main>
            <PopupForm isOpen={isPopupOpen} onClose={closePopup} />
            <Footer />
            {/* Add WhatsApp Icon */}
      <WhatsAppIcon />
        </div>
    );
}