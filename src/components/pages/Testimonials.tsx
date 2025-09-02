import React, { useState, useEffect, useRef } from 'react';
import Header from '../Header';
import { usePopup, PopupForm } from '../pages/PopupSolution';
import Footer from '../Footer';
import { ArrowRight, CalendarDays, Users, Star, BrainCircuit, Code, Twitter, Linkedin, Github } from 'lucide-react';
import community1 from '../../assets/community1.jpeg';
import community2 from '../../assets/community2.jpeg';
import community3 from '../../assets/community3.jpeg';
import community13 from '../../assets/community4.jpeg';
import community12 from '../../assets/community5.jpg';
import community4 from '../../assets/IMG1.jpg';
import community5 from '../../assets/IMG10.jpeg';
import community6 from '../../assets/IMG11.jpeg';
import community7 from '../../assets/IMG12.jpeg';
import community8 from '../../assets/IMG13.jpeg';
import community9 from '../../assets/IMG14.jpeg';
import community10 from '../../assets/IMG15.jpeg';
import community11 from '../../assets/IMG16.jpeg';

// --- MOCK DATA (Unchanged) --- //
const galleryImages = [
    { id: 1, src: community10, alt: 'Team collaborating on a project' },
    { id: 2, src: community11, alt: 'Digital marketing workshop' },
    { id: 3, src: community4, alt: 'Presenter at a marketing seminar' },
    { id: 4, src: community5, alt: 'Networking event for professionals' },
    { id: 5, src: community6, alt: 'Celebrating a successful campaign launch' },
    { id: 6, src: community7, alt: 'Creative brainstorming session' },
    { id: 7, src: community8, alt: 'Content creation setup' },
    { id: 8, src: community9, alt: 'Social media meetup' },
    {id:9, src:community12, alt:''},
    {id:10, src:community13, alt:''}
];

const successStories = [
    {
        name: 'Sunrise Brew Co.',
        story: 'Partnering with this collective helped us triple our online engagement. The insights from fellow marketers were invaluable!',
        image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=200',
    },
    {
        name: 'Apex Fitness Gear',
        story: 'The collaborative projects have been a game-changer. We launched a co-branded campaign that boosted our sales by 40%.',
        image: 'https://images.unsplash.com/photo-1547919307-1d6765242520?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=200',
    },
    {
        name: 'Quantum Solutions',
        story: 'The access to bleeding-edge AI marketing tools and workshops gave us a significant competitive advantage.',
        image: 'https://images.unsplash.com/photo-1521737451536-00a86f871b56?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=200',
    },
    {
        name: 'Eco Threads',
        story: 'An amazing network of professionals. The peer-to-peer support system is unlike any other professional group I\'ve been a part of.',
        image: 'https://images.unsplash.com/photo-1581403341630-a6e0b3d14257?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=200',
    },
];

const upcomingEvents = [
    {
        date: 'SEP 15',
        title: 'Generative AI in Content Creation',
        description: 'Explore how AI platforms are changing the game for visual marketing and ad copy.',
        icon: BrainCircuit
    },
    {
        date: 'OCT 05',
        title: 'Workshop: Advanced SEO & SEM',
        description: 'A deep dive into the latest search engine algorithms and paid advertising strategies.',
        icon: Code
    },
    {
        date: 'NOV 22',
        title: 'The Annual Marketing Summit 2025',
        description: 'Our annual flagship event featuring industry leaders, networking, and a look into the future of marketing.',
        icon: Star
    }
];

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
       const { isPopupOpen, openPopup, closePopup } = usePopup(); // Get openPopup here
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
        // CHANGE 2: Removed pt-24 from the section tag
        <section ref={heroRef} className="relative flex items-center min-h-screen px-4 mt-[-120px] pt-[40px] overflow-hidden">
            {/* CHANGE 1: Added dotted background div */}
            <div className="absolute inset-0 z-0 opacity-80 [background-image:radial-gradient(circle_at_1px_1px,_rgba(255,255,255,0.2)_1px,_transparent_0)] [background-size:20px_20px]"></div>

            {/* CHANGE 3: Added pt-20 to the container to create space for the fixed header */}
            <div className="container mx-auto grid md:grid-cols-2 max-w-7xl gap-8 items-center pt-20">
                <div className="relative z-10 text-center md:text-left">
                    <h1 className="animate-in text-5xl md:text-6xl font-bold text-white mb-6">
                        The Convergence of<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-red-400 animate-shimmer bg-[length:200%_100%]">
                            Marketing Minds
                        </span>
                    </h1>
                    <p className="animate-in text-lg md:text-xl text-orange-100/80 max-w-xl mx-auto md:mx-0 mb-8">
                        This is the nexus for the world's brightest marketers. Share growth strategies, master new tech, and collaborate on the campaigns that will define tomorrow.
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

// const UpcomingEvents = () => {
//     const sectionRef = useRef(null);
//     useBlurInAnimation(sectionRef);

//     useEffect(() => {
//         if (!window.gsap) return;
//         const q = window.gsap.utils.selector(sectionRef);
//         const path = q(".timeline-path-fill")[0];
//         window.gsap.from(path, {
//             scaleY: 0, transformOrigin: 'top center', duration: 2, ease: 'power2.inOut',
//             scrollTrigger: { trigger: sectionRef.current, start: 'top 50%', end: 'bottom 80%', scrub: 1 }
//         });
//     }, []);

    // return (
        // <section id="events" ref={sectionRef} className="py-24">
        //     <div className="container mx-auto px-6 text-center">
        //         <h2 className="text-4xl font-bold text-white mb-4">Community Knowledge Hub</h2>
        //         <p className="text-orange-200/70 text-lg mb-16">Exclusive events to sharpen your marketing toolkit.</p>
        //         <div className="relative max-w-3xl mx-auto">
        //             <div className="absolute left-1/2 -translate-x-1/2 top-2 h-full w-1 bg-orange-500/10 rounded-full timeline-path">
        //                 <div className="w-full h-full bg-orange-500 rounded-full timeline-path-fill"></div>
        //             </div>
        //             <div className="space-y-12">
        //                 {upcomingEvents.map((event, index) => (
        //                     <div key={index} className="relative flex items-center timeline-event">
        //                         <div className="absolute left-1/2 -translate-x-1/2 z-10">
        //                             <div className="w-10 h-10 bg-[#100a06] border-2 border-orange-500 rounded-full flex items-center justify-center">
        //                                 <event.icon className="w-5 h-5 text-orange-400" />
        //                             </div>
        //                         </div>
        //                         <div className={`w-[calc(50%-2.5rem)] p-6 rounded-xl border border-orange-500/20 shadow-lg backdrop-blur-md bg-orange-950/20 hover:border-orange-500/50 hover:bg-orange-950/40 transition-all duration-300 text-left ${index % 2 === 0 ? 'mr-auto' : 'ml-auto'}`}>
        //                             <p className="text-orange-400 font-bold text-sm mb-1">{event.date}</p>
        //                             <h3 className="font-bold text-xl text-white mb-2">{event.title}</h3>
        //                             <p className="text-orange-200/60 text-sm">{event.description}</p>
        //                         </div>
        //                     </div>
        //                 ))}
        //             </div>
        //         </div>
        //     </div>
        // </section>
//     );
// };

const Gallery = () => {
    const sectionRef = useRef(null);
    const gridRef = useRef(null);
    useBlurInAnimation(sectionRef);

    useEffect(() => {
        if (!window.gsap) return;
        const cols = window.gsap.utils.toArray(".gallery-col");
        cols.forEach((col, i) => {
            const y = i % 2 === 0 ? -100 : 100;
            window.gsap.to(col, {
                y, scrollTrigger: {
                    trigger: gridRef.current, start: 'top bottom', end: 'bottom top', scrub: 1.5,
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
                <p className="text-orange-200/70 text-lg mb-20 ">Snapshots from our vibrant community of marketers and builders.</p>
                <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                    {columns.map((col, i) => (
                        <div key={i} className="grid gap-4 md:gap-6 gallery-col">
                            {col.map(image => (
                                <div key={image.id} className="overflow-hidden rounded-xl group relative border border-orange-500/10">
                                    <img src={image.src} alt={image.alt} className="w-full h-auto object-cover transform transition-transform duration-700 ease-in-out group-hover:scale-110" />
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

const SuccessStories = () => {
    const sectionRef = useRef(null);
    useBlurInAnimation(sectionRef);

    return (
        <section id="stories" ref={sectionRef} className="py-24 relative">
            <div className="container mx-auto text-center">
                <h2 className="text-4xl font-bold text-white mb-4">Member Success Stories</h2>
                <p className="text-orange-200/70 text-lg mb-16">Real impact stories from marketers in our community.</p>
            </div>
            <div className="relative w-full overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-24 before:bg-gradient-to-r before:from-[#100a06] before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-24 after:bg-gradient-to-l after:from-[#100a06] after:to-transparent">
                <div className="flex animate-marquee hover:pause">
                    {[...successStories, ...successStories].map((story, index) => (
                        <div key={index} className="flex-shrink-0 w-80 md:w-96 mx-4">
                            <div className="bg-orange-950/20 border border-orange-500/20 p-6 rounded-xl h-full flex flex-col items-center text-center backdrop-blur-md">
                                <img src={story.image} alt={story.name} className="w-20 h-20 rounded-full mb-4 border-2 border-orange-400 object-cover" />
                                <p className="text-orange-100/80 italic mb-4 flex-grow">"{story.story}"</p>
                                <h3 className="font-bold text-orange-400 mt-auto">{story.name}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const JoinCommunity = () => {
    const sectionRef = useRef(null);
       const { isPopupOpen, openPopup, closePopup } = usePopup(); // Get openPopup here
    useBlurInAnimation(sectionRef);

    return (
        <section className="py-24">
            <div ref={sectionRef} className="container max-w-3xl mx-auto px-6">
                <div className="bg-gradient-to-br from-orange-950/30 to-orange-950/10 border border-orange-500/20 rounded-2xl p-8 md:p-12 text-center backdrop-blur-lg shadow-2xl shadow-orange-950/50">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Become a Community Insider</h2>
                    <p className="text-orange-200/70 max-w-xl mx-auto mb-8">
                        Get the weekly digest of top strategies, event invites, and exclusive resources delivered to your inbox.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-lg mx-auto">
                        {/* <input
                            type="email"
                            placeholder="Enter your marketing email"
                            className="w-full px-5 py-3 rounded-full border-2 border-transparent bg-black/30 text-white placeholder-orange-200/40 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                        /> */}
                        <button className="group w-[230px] flex items-center justify-center px-4 py-3 font-semibold text-white bg-orange-600 rounded-full hover:shadow-[0_0_20px_rgba(255,112,67,0.8)] hover:scale-105 transform transition-all duration-300" onClick={openPopup}>
                            Get Access
                            {/* <ArrowRight className="h-5 w-5 ml-2 transition-transform group-hover:translate-x-1" /> */}
                        </button>
                         
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- MAIN APP COMPONENT --- //
export default function App() {
    const [scriptsLoaded, setScriptsLoaded] = useState(false);
   const { isPopupOpen, openPopup, closePopup } = usePopup(); // Get openPopup here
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
                setScriptsLoaded(true);
            }
        }).catch(error => console.error("Failed to load GSAP scripts:", error));
    }, []);

    // if (!scriptsLoaded) {
    //     return <div className="flex items-center justify-center h-screen bg-[#100a06] text-orange-400 font-sans">Loading Marketing Community...</div>;
    // }

    return (
        // CHANGE 4: Added overflow-x-hidden to prevent horizontal scrollbars
        <div className="bg-[#100a06] text-orange-100/90 font-sans antialiased overflow-x-hidden">
            <AnimatedBackground />
            <Header />
            <main>
                <Hero />
                {/* <UpcomingEvents /> */}
                <Gallery />
                {/* <SuccessStories /> */}
                <JoinCommunity />
            </main>
             <PopupForm isOpen={isPopupOpen} onClose={closePopup} />
            <Footer />
        </div>
    );
}