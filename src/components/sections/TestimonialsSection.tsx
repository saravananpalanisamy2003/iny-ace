import React from "react";
import { motion } from "framer-motion";
import deens from '../../assets/about.png';
import form from '../../assets/form-img-724x1024.jpg';
import asmath from '../../assets/asmath.jpeg';
import mercy from '../../assets/mercy.jpeg';
import dinesh from '../../assets/dinesh.jpeg';
import aron from '../../assets/aron.jpeg';
import aravind from '../../assets/aravind.jpeg';
import aiwen from '../../assets/aiwen.jpeg';
import ashwin from '../../assets/ashwin.jpeg';
import sakthi from '../../assets/sakthi.jpeg';
import asmiya from '../../assets/asmiya.jpeg';
import afzal from '../../assets/afzal.jpeg';
import sharukh from '../../assets/sharuk.jpeg';
import { usePopup, PopupForm } from '../pages/PopupSolution';

const testimonials = [
  {
    id: 1,
    name: "Asmath",
    role: "SEO Executive",
    avatar: asmath, // Using existing image
    text: "When I joined Inymart Academy, I didn’t even know what SEO was. The trainers guided me step-by-step, gave me real projects to work on, and within 4 months, I landed my first job as an SEO Specialist. Now, I handle clients from India and abroad with confidence.",
  },
  {
    id: 2,
    name: "Aravind",
    role: "Social Media Analyst",
    avatar: aravind, // Matching existing image
    text: "I was working in retail, but I always wanted to do something creative. Inymart’s Digital Marketing Course opened my eyes to social media marketing. Today, I’m managing Instagram and Facebook campaigns for a leading fashion brand, and I'm loving every bit of it.",
  },
  {
    id: 3,
    name: "Dinesh Kumar",
    role: "Social Media Analyst",
    avatar: dinesh, // Using existing image
    text: "I had an interest in numbers but didn’t know how to use it in a career. Inymart taught me how to run Meta Ads effectively. Now, I work in a Bangalore startup, managing lakhs worth of ad budgets every month.",
  },
  {
    id: 4,
    name: "Aaron",
    role: "Content Marketing Executive",
    avatar: aron, // Using existing image
    text: "I always loved writing but didn’t know how to turn it into a career. Inymart helped me understand content marketing and storytelling. Today, I’m a Content Marketing Executive at a media company, creating campaigns that people remember.",
  },
  {
    id: 5,
    name: "Aiwen",
    role: "SEO Specialist",
    avatar: aiwen, // Using existing image
    text: "My dream was to work in e-commerce. The trainers at Inymart gave me hands-on training in product listing optimization, ad campaigns, and analytics. I’m now working with an online fashion store and helping them boost sales every month.",
  },
  {
    id: 6,
    name: "Sakthi",
    role: "Digital Marketing Analyst",
    avatar: sakthi, // Using existing image
    text: "I wanted to start my career in digital marketing but wasn’t sure where to begin. Inymart’s training gave me complete practical knowledge in SEO, social media, and paid ads. Now, I’m working as a Digital Marketing Executive, managing campaigns and helping my company grow its online presence every day.",
  },
  {
    id: 7,
    name: "Asmiya",
    role: "SEO Specialist",
    avatar: asmiya, // Using existing image
    text: "My dream was to build a career in digital marketing. The trainers at Inymart gave me hands-on training in keyword research, on-page SEO, technical optimization, and analytics. I’m now working as an SEO Specialist for a company, helping them improve their search rankings and drive more organic traffic every month.",
  },
  {
    id: 8,
    name: "Mercy",
    role: "Digital Marketing Executive",
    avatar: mercy, // Matching existing image
    text: "My dream was to build a career in digital marketing. The trainers at Inymart gave me hands-on training in SEO, social media management, paid ads, and analytics. I’m now working as a Digital Marketing Executive, running campaigns across multiple platforms and helping my company grow its online presence every month.",
  },
  {
    id: 9,
    name: "Afzal",
    role: "Digital Marketing Analyst",
    avatar: afzal, // Using existing image
    text: "I was a B.Com graduate with no tech background. Inymart gave me practical training in SEO, PPC, and analytics. Today, I’m a Digital Marketing Analyst at an MNC in Coimbatore, and I feel proud of my growth.",
  },
  {
    id: 10,
    name: "Sharukhan",
    role: "SEO Executive",
    avatar: sharukh, // Using existing image
    text: "I was a B.Com graduate with no technical background. Inymart gave me practical training in keyword research, on-page SEO, and analytics. Today, I’m working as an SEO Executive in a reputed company, helping them improve their website rankings and organic traffic, and I feel proud of my growth.",
  },
];

function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-[transparent] border border-orange-500/50 rounded-2xl p-6 text-center shadow-xl mx-2 my-3 relative">
      <div className="absolute top-6 right-6 text-6xl text-teal-200 font-serif opacity-20">
        "
      </div>
      <div className="flex items-center gap-4 justify-center mb-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h4 className="font-bold text-start text-white">{testimonial.name}</h4>
          <p className="text-gray-300 text-sm">{testimonial.role}</p>
        </div>
      </div>
      <p className="text-gray-200 py-5 leading-relaxed font-bold text-md md:text-base">
        {testimonial.text}
      </p>
    </div>
  );
}

function MarqueeColumn({ testimonials, duration, delay }) {
  return (
    <div className="overflow-hidden h-[750px] relative">
      <motion.div
        className="flex flex-col"
        animate={{ y: ["0%", "-100%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration,
          delay,
        }}
      >
        {[...testimonials, ...testimonials].map((t, idx) => (
          <TestimonialCard key={idx} testimonial={t} />
        ))}
      </motion.div>
    </div>
  );
}

export default function TestimonialsSection() {
  const col1 = testimonials.filter((_, i) => i % 3 === 0);
  const { isPopupOpen, openPopup, closePopup } = usePopup(); // Get openPopup here
  const col2 = testimonials.filter((_, i) => i % 3 === 1);
  const col3 = testimonials.filter((_, i) => i % 3 === 2);

  return (
    <section className="relative py-10 px-4 sm:px-8 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-16">
          Real Stories, <span className="bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">
                  Real Win
                </span>
        </h2>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black to-transparent z-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent z-20 pointer-events-none" />

          <MarqueeColumn testimonials={col1} duration={50} delay={0} />
          <MarqueeColumn testimonials={col2} duration={50} delay={2} />
          <MarqueeColumn testimonials={col3} duration={50} delay={4} />
        </div>
      </div>
      <div className="text-center pt-[40px] bg-[black]">
          {/* Avatars Row */}
          <div className="flex justify-center -space-x-4 mb-6">
            <img className="w-16 h-16 rounded-full border-2 border-black object-cover" src={afzal} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black object-cover" src={asmath} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black object-cover" src={sakthi} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black object-cover" src={asmiya} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black object-cover" src={sharukh} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black object-cover" src={dinesh} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black object-cover" src={aron} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black object-cover" src={aravind} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black object-cover" src={afzal} alt="user" />
          </div>

          {/* Highlight Text */}
          <h2 className="text-xl md:text-2xl font-bold">
            <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
              25,000+ Students
            </span><span className="text-white pl-3">
            building their careers with Inymart Academy</span>
          </h2>

          {/* Description */}
          <p className="text-gray-400 max-w-2xl mx-auto mb-6 text-sm md:text-base">
            Our students trust Inymart Academy for practical learning and hands-on projects.
            We empower them with skills to achieve career growth in the digital era.
          </p>

          {/* CTA */}
          <button className="px-6 py-3 bg-gradient-to-r from-orange-500 via-red-500 to-yellow-400 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition" onClick={openPopup}>
            Begin Your Journey with Us
          </button>
           <PopupForm isOpen={isPopupOpen} onClose={closePopup} />
        </div>
    </section>
  );
}