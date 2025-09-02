import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import { usePopup, PopupForm } from './pages/PopupSolution';
import NeonOfferPopup from './NeonOfferPopup';

// --- Placeholder Images ---
import user1 from '../assets/1.jpeg';
import user2 from '../assets/2.png';
import user3 from '../assets/3.jpeg';
import user4 from '../assets/4.png';
import user5 from '../assets/5.png';
import user6 from '../assets/6.png';
import user7 from '../assets/7.png';
import user8 from '../assets/8.png';
import user9 from '../assets/9.png';
import user10 from '../assets/10.png';
import user11 from '../assets/11.png';
import user12 from '../assets/12.jpeg';
import user13 from '../assets/13.jpeg';
import user14 from '../assets/14.jpeg';
import user15 from '../assets/15.jpeg';
import heroBg from '../assets/hero-bg.png'; // Make sure this path is correct!

const VideoPlayIcon = () => {
    const { isPopupOpen, openPopup, closePopup } = usePopup(); // Get openPopup here
  return (
    <div className="absolute top-[480px] md:top-[380px] inset-0 flex items-center justify-center">
      {/* Main container for the button and its animations */}
      <motion.div
        className="relative"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Layer 1 (Farthest, largest pulse) */}
        <motion.div
          className="absolute inset-0 rounded-[10px] w-auto h-[65px] py-2 bg-white/30"
          animate={{
            scale: [1, 1.1, 1], // Expands the most
            opacity: [0.6, 0, 0.6],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            
          }}
        />

        {/* Layer 2 (Closer, smaller pulse) */}
        <motion.div
          className="absolute inset-0 rounded-[10px] w-auto h-[65px] py-2 bg-white/40"
          animate={{
            scale: [1, 1.2, 1], // Expands less than the outer layer
            opacity: [0.6, 0, 0.6],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Layer 3 (The visible button) */}
        <div className="relative w-auto px-8 py-4 flex items-center my-1 justify-center text-gray-900 font-bold hover:bg-[transparent] hover:text-white border border-orange-900 hover:border-white bg-white rounded-[10px] cursor-pointer shadow-lg" onClick={openPopup}>
          Start Learning Today
        </div>
         <PopupForm isOpen={isPopupOpen} onClose={closePopup} />
      </motion.div>
    </div>
  );
};

const users = [
    { id: 1, img: user1 }, { id: 2, img: user2 }, { id: 3, img: user3 },
    { id: 4, img: user4 }, { id: 5, img: user5 }, { id: 6, img: user6 },
    { id: 7, img: user7 }, { id: 8, img: user8 }, { id: 9, img: user9 },
    { id: 10, img: user10 }, { id: 11, img: user11 }, { id: 12, img: user12 },
    { id: 13, img: user13 }, { id: 14, img: user14 }, { id: 15, img: user15 },
];

const HeroSection = () => {
    
    const [showPopup, setShowPopup] = React.useState(false);

    React.useEffect(() => {
        const timer = setTimeout(() => {
            setShowPopup(true);
        }, 8000);
        return () => clearTimeout(timer);
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 15, stiffness: 100 } },
    };

    const numImages = users.length;
    const radius = '35rem';
    const angleIncrement = 360 / numImages;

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
            <AnimatePresence>
                {showPopup && <NeonOfferPopup onClose={() => setShowPopup(false)} />}
            </AnimatePresence>

            <section className="relative w-full min-h-screen flex flex-col items-center text-white overflow-hidden pt-22 ">
                <div className="absolute top-0 left-0 right-0 z-50">
                    <Header />
                </div>
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${heroBg})`, backgroundPosition: `top` }}
                >
                    <div className="absolute inset-0 bg-black/50"></div>
                </div>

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
                            animate={{ y: ['-10vh', '110vh'] }}
                            transition={{
                                duration: circle.duration,
                                delay: circle.delay,
                                repeat: Infinity,
                                ease: 'linear'
                            }}
                        />
                    ))}
                </div>

                <div className="relative z-20 flex flex-col items-center text-center w-full px-3 mx-auto">
                    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="pt-[170px] flex flex-col items-center gap-3 relative mb-12 sm-px-3">
                        <motion.h6
                            className="text-sm bg-white/30 px-5 py-2 rounded-full md:text-sm font-bold tracking-tight"
                            animate={{ scale: [1, 0.92, 1] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            No.1 Digital Marketing Training Institute in Trichy
                        </motion.h6>
                        <motion.h1 variants={itemVariants} className="text-3xl md:text-4xl font-bold tracking-tight">
                            Inymart Institute of
                            <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent"> Digital Learnings</span>
                        </motion.h1>
                        <motion.p variants={itemVariants} className="max-w-3xl text-lg text-gray-300">
                            Inymart Academy, the top digital marketing training institute in Trichy, transforms careers in just 12 weeks with our industry-leading digital marketing course in Trichy.
                        </motion.p>
                        <VideoPlayIcon />
                    </motion.div>
                </div>

                <div className="relative top-5 w-full h-[30rem] mt-[0px] flex items-center justify-center">
                    <div className="absolute w-full h-full" style={{ perspective: '500px' }}>
                        <motion.div
                            className="absolute w-full h-full"
                            style={{
                                transformStyle: 'preserve-3d',
                                transform: 'translateZ(-25rem)',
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

                    <div className="absolute left-0 top-0 bottom-0 "></div>
                    <div className="absolute right-0 top-0 bottom-0 "></div>
                </div>
            </section>
        </div>
    );
};

export default HeroSection;