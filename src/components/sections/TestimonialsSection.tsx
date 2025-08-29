import React from "react";
import { motion } from "framer-motion";
import deens from '../../assets/about.png';

import form from '../../assets/form-img-724x1024.jpg';

const testimonials = [
  {
    id: 1,
    name: "Priya",
    role: "SEO Analyst",
    avatar:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    text: "When I joined Inymart Academy, I had zero knowledge about SEO. Thanks to Mentor Deen’s step-by-step guidance, I learned keyword research, on-page, and off-page optimization. Today, I work as an SEO Analyst at a reputed IT company in Chennai, managing multiple client websites.",
  },
  {
    id: 2,
    name: "Aravind",
    role: "Social Media Manager",
    avatar:
      "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    text: "I was working in retail but wanted to enter digital marketing. Shanthini Mam’s creative approach to social media campaigns inspired me. Now, I’m a Social Media Manager for a leading fashion brand, where my Instagram strategies increased engagement by 200%.",
  },
  {
    id: 3,
    name: "Keerthana",
    role: "PPC (Google Ads) Specialist",
    avatar:
      "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    text: "Numbers always excited me, but I didn’t know how to use them in marketing. With Manoj Jeevagan Sir’s in-depth PPC training, I became confident in running Google Ads and Meta Ads campaigns. Today, I manage ad budgets worth lakhs every month for a Bangalore-based startup.",
  },
  {
    id: 4,
    name: "Karthik",
    role: "Content Marketing Executive",
    avatar:
      "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    text: "I loved writing but didn’t know how to turn it into a career. Shanthini Mam’s content marketing classes helped me build the skills I needed. Now I work as a Content Marketing Executive, creating blogs, social posts, and brand stories for a media company.",
  },
  {
    id: 5,
    name: "Nivetha",
    role: "E-commerce Marketing Specialist",
    avatar:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    text: "I wanted to work in the e-commerce field. With Deen Sir’s training in product listing optimization and ad targeting, I landed a role as an E-commerce Marketing Specialist in an online fashion store, helping them boost sales through targeted campaigns.",
  },
  {
    id: 6,
    name: "Dinesh",
    role: "Freelance Digital Marketer",
    avatar:
      "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    text: "I always wanted career freedom. Manoj Jeevagan Sir mentored me on client handling, lead generation, and proposal writing. Today, I’m a freelance digital marketer serving clients from India, Dubai, and Singapore.",
  },
  {
    id: 7,
    name: "Harini",
    role: "Email Marketing Strategist",
    avatar:
      "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    text: "Email marketing felt boring until Shanthini Mam showed me how automation can change business growth. Now, I work as an Email Marketing Strategist for a SaaS company, creating high-converting campaigns that bring in consistent leads.",
  },
  {
    id: 8,
    name: "Santhosh",
    role: "YouTube Marketing Specialist",
    avatar:
      "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    text: "I had a small YouTube channel but didn’t know how to grow it. Deen Sir taught me YouTube SEO, thumbnails, and audience engagement strategies. Today, I manage YouTube campaigns for a tech brand and help them reach millions of views.",
  },
  {
    id: 9,
    name: "Lavanya",
    role: "Digital Marketing Analyst",
    avatar:
      "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    text: "As a B.Com graduate, I had no technical skills. With the combined mentorship of Deen Sir (SEO), Shanthini Mam (Social Media), and Manoj Jeevagan Sir (Paid Ads), I became a Digital Marketing Analyst in a Coimbatore MNC, handling SEO, PPC, and analytics.",
  },
  {
    id: 10,
    name: "Praveen",
    role: "Brand Strategist",
    avatar:
      "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    text: "I wanted to build brands from scratch. The mentors at Inymart Academy — Deen, Shanthini, and Manoj Jeevagan — taught me everything from branding to ad promotions. Today, I work as a Brand Strategist for a luxury real estate company, creating campaigns that close high-value deals.",
  },
  {
    id: 11,
    name: "Santhosh",
    role: "YouTube Marketing Specialist",
    avatar:
      "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    text: "I had a small YouTube channel but didn’t know how to grow it. Deen Sir taught me YouTube SEO, thumbnails, and audience engagement strategies. Today, I manage YouTube campaigns for a tech brand and help them reach millions of views.",
  },
  {
    id: 12,
    name: "Lavanya",
    role: "Digital Marketing Analyst",
    avatar:
      "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    text: "As a B.Com graduate, I had no technical skills. With the combined mentorship of Deen Sir (SEO), Shanthini Mam (Social Media), and Manoj Jeevagan Sir (Paid Ads), I became a Digital Marketing Analyst in a Coimbatore MNC, handling SEO, PPC, and analytics.",
  },
  {
    id: 13,
    name: "Praveen",
    role: "Brand Strategist",
    avatar:
      "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    text: "I wanted to build brands from scratch. The mentors at Inymart Academy — Deen, Shanthini, and Manoj Jeevagan — taught me everything from branding to ad promotions. Today, I work as a Brand Strategist for a luxury real estate company, creating campaigns that close high-value deals.",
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
  const col2 = testimonials.filter((_, i) => i % 3 === 1);
  const col3 = testimonials.filter((_, i) => i % 3 === 2);

  return (
    <section className="relative py-20 px-4 sm:px-8 bg-black text-white overflow-hidden">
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
      <div className="text-center pt-[80px] bg-[black]">
          {/* Avatars Row */}
          <div className="flex justify-center -space-x-4 mb-6">
            <img className="w-16 h-16 rounded-full border-2 border-black" src={deens} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black" src={form} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black" src={deens} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black" src={form} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black" src={deens} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black" src={form} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black" src={deens} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black" src={form} alt="user" />
            <img className="w-16 h-16 rounded-full border-2 border-black" src={deens} alt="user" />
          </div>

          {/* Highlight Text */}
          <h2 className="text-xl md:text-2xl font-bold mb-3">
            <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
              +25,000 Students
            </span><span className="text-white pl-3">
            building their careers with Inymart Academy</span>
          </h2>

          {/* Description */}
          <p className="text-gray-400 max-w-2xl mx-auto mb-6 text-sm md:text-base">
            Our students trust Inymart Academy for practical learning and hands-on projects.
            We empower them with skills to achieve career growth in the digital era.
          </p>

          {/* CTA */}
          <button className="px-6 py-3 bg-gradient-to-r from-orange-500 via-red-500 to-yellow-400 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition">
            Begin Your Journey with Us
          </button>
        </div>
    </section>
  );
}
