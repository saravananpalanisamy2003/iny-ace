import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Header from './Header';
import NeonOfferPopup from './NeonOfferPopup'; // --- 1. IMPORT THE NEW POPUP ---

// --- Placeholder Images ---
import user1 from '../assets/bg6.jpg';
import user2 from '../assets/bg7.jpg';
import user3 from '../assets//1.png';
import user4 from '../assets/2.png';
import user5 from '../assets/bg5.jpg';
import user6 from '../assets/bg1.jpg';
import user7 from '../assets/3.png';
import user8 from '../assets/4.png';
import user9 from '../assets/5.png';
import user10 from '../assets/6.png';
import user11 from '../assets/7.png';
import user12 from '../assets/8.png';
import user13 from '../assets/bg9.jpg';
import user14 from '../assets/bg3.jpg';
import user15 from '../assets/bg4.jpg';

// --- 1. IMPORT YOUR BACKGROUND IMAGE HERE ---
import heroBg from '../assets/hero-bg.png'; // Make sure this path is correct!

const users = [
    { id: 1, img: user1 }, { id: 2, img: user2 }, { id: 3, img: user3 },
    { id: 4, img: user4 }, { id: 5, img: user5 }, { id: 6, img: user6 },
    { id: 7, img: user7 }, { id: 8, img: user8 }, { id: 9, img: user9 },
    { id: 10, img: user10 }, { id: 11, img: user11 }, { id: 12, img: user12 },
    { id: 13, img: user13 }, { id: 14, img: user14 }, { id: 15, img: user15 },
];

const HeroSection = () => {
    // --- 2. ADD STATE AND AN EFFECT TO CONTROL THE POPUP ---
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowPopup(true);
        }, 3000); // 5000 milliseconds = 5 seconds

        // Cleanup the timer if the component unmounts
        return () => clearTimeout(timer);
    }, []); // Empty dependency array ensures this runs only once on mount


    // Animation variants for the text
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 15, stiffness: 100 } },
    };

    // --- 3D Ring Calculation ---
    const numImages = users.length;
    const radius = '35rem';
    const angleIncrement = 360 / numImages;

    // --- Snowfall Circles ---
    const circles = Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: -Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 5 + 5,
        delay: Math.random() * 5,
    }));


    return (
        <div className="bg-[#0a0a0a]">
            {/* --- 3. RENDER THE POPUP CONDITIONALLY --- */}
            <AnimatePresence>
                {showPopup && <NeonOfferPopup onClose={() => setShowPopup(false)} />}
            </AnimatePresence>

            <section className="relative w-full min-h-screen flex flex-col items-center text-white overflow-hidden pt-22 ">

                {/* --- HEADER MOVED AND POSITIONED HERE --- */}
                <div className="absolute top-0 left-0 right-0 z-50">
                    <Header />
                </div>

                {/* --- BACKGROUND IMAGE --- */}
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center"
                    // --- 2. USE THE IMPORTED VARIABLE HERE ---
                    style={{ backgroundImage: `url(${heroBg})`, backgroundPosition: `top` }}
                >
                    <div className="absolute inset-0 bg-black/50"></div> {/* Optional: Adds a dark overlay for better text readability */}
                </div>

                {/* --- FLOATING CIRCLES (SNOWFALL EFFECT) --- */}
                <div className="absolute inset-0 z-10 overflow-hidden">
                    {circles.map(circle => (
                        <motion.div
                            key={circle.id}
                            className="absolute bg-white/30 rounded-full"
                            style={{
                                width: `${circle.size}px`,
                                height: `${circle.size}px`,
                                left: `${circle.x}%`,
                            }}
                            animate={{
                                y: ['-10vh', '110vh'],
                            }}
                            transition={{
                                duration: circle.duration,
                                delay: circle.delay,
                                repeat: Infinity,
                                ease: 'linear'
                            }}
                        />
                    ))}
                </div>


                <div className="relative z-20 flex   flex-col items-center text-center w-full px-3  mx-auto">
                    {/* Main Headline and Subtext */}
                    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="pt-[170px] flex flex-col items-center gap-3 sm:px-3">
                        <motion.h6
                            className="text-sm bg-white/30 px-5 py-2 rounded-full md:text-sm font-bold tracking-tight"
                            animate={{
                                scale: [1, 0.92, 1], // shrink slightly then return
                            }}
                            transition={{
                                duration: 3,       // slower & smoother
                                repeat: Infinity,  // loop forever
                                ease: "easeInOut",  // smooth in & out
                            }}
                        >
                            No.1 Digital Marketing Training Institute in Trichy
                        </motion.h6>




                        <motion.h1 variants={itemVariants} className="text-3xl md:text-4xl font-bold tracking-tight">
                            Inymart
                            Institute  of
                            <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent"> Digital Learnings</span>
                        </motion.h1>
                        <motion.p variants={itemVariants} className="max-w-3xl text-lg text-gray-300">
                            Inymart Academy, the top digital marketing training institute in Trichy, transforms careers in just 12 weeks with our industry-leading digital marketing course in Trichy.
                        </motion.p>
                        <motion.button variants={itemVariants} className="flex items-center justify-center gap-2 px-6 py-3 font-bold bg-white border-2 border-white backdrop-blur-lg text-black rounded-lg shadow-lg hover:bg-white/0 hover:text-orange-500 transition-all duration-300">
                            Start Learning Today
                            <ArrowRight className="w-5 h-5" />
                        </motion.button>
                    </motion.div>
                </div>

                {/* --- 3D Rotating Carousel --- */}
                <div className="relative top-5 w-full h-[30rem] mt-[0px] flex items-center justify-center">
                    {/* The 3D viewport */}
                    <div className="absolute w-full h-full" style={{ perspective: '500px' }}>
                        <motion.div
                            className="absolute w-full h-full"
                            style={{
                                transformStyle: 'preserve-3d',
                                transform: 'translateZ(-25rem)', // Pushes the ring away
                            }}
                            animate={{ rotateY: 360 }}
                            transition={{ duration: 50, ease: 'linear', repeat: Infinity }}
                        >
                            {users.map((user, index) => (
                                <div
                                    key={`${user.id}-${index}`}
                                    className="absolute top-1/2 left-1/2 -mt-[22rem] -ml-[7rem] w-[18rem] h-[28rem] rounded-2xl overflow-hidden px-8"
                                    style={{
                                        transform: `rotateY(${index * angleIncrement}deg) translateZ(${radius})`
                                    }}
                                >
                                    <img src={user.img} alt={`User ${user.id}`} className="w-full h-[100%] object-cover rounded-xl" />
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* The SOLID OVERLAYS */}
                    <div className="absolute left-0 top-0 bottom-0 "></div>
                    <div className="absolute right-0 top-0 bottom-0 "></div>
                </div>
            </section>
        </div>
    );
};

export default HeroSection;