import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const SocialFAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'What is the Social Media Marketing Course offered by Inymart Academy in Trichy?',
      answer: 'Our Social Media Marketing Course in Trichy covers Facebook, Instagram, LinkedIn, and Twitter strategies, content creation, paid ads, and analytics, delivered by experts at our digital marketing training institute in Trichy.',
    },
    {
      question: 'Why choose Inymart Academy for a Social Media Marketing Course in Trichy?',
      answer: 'With a 4.9/5 rating from 215 reviews and 35+ batches trained, Inymart Academy offers hands-on social media training and 100% placement support at our Trichy location (Ayodhya Complex, Thennur High Rd).',
    },
    {
      question: 'Who can join the Social Media Marketing Course in Trichy at Inymart Academy?',
      answer: 'This course is ideal for students, entrepreneurs, marketers, and beginners in Trichy looking to master social media marketing, with no prior experience required.',
    },
    {
      question: 'What topics are covered in Inymart Academy’s Social Media Marketing Course in Trichy?',
      answer: 'Learn content planning, hashtag strategies, ad campaigns, Instagram Reels, and performance analytics in our comprehensive Social Media Marketing Course in Trichy.',
    },
    {
      question: 'Does Inymart Academy provide certifications for its Social Media Marketing Course in Trichy?',
      answer: 'Yes, you’ll earn an Inymart Academy certification, plus guidance for certifications from Meta, HubSpot, and Google, enhancing your social media marketing credentials.',
    },
    {
      question: 'How long is the Social Media Marketing Course in Trichy at Inymart Academy?',
      answer: 'The course spans 3 to 6 months, with flexible online and offline options at our Trichy training center to suit your schedule.',
    },
    {
      question: 'Does Inymart Academy offer placement support for its Social Media Marketing Course in Trichy?',
      answer: 'As a leading digital marketing training institute in Trichy, we provide 100% placement assistance, including resume help and job connections for social media roles.',
    },
    {
      question: 'What practical skills will I gain from the Social Media Marketing Course in Trichy?',
      answer: 'Gain hands-on experience with live campaigns, tools like Canva and Meta Business Suite, and ROI-driven strategies in our Social Media Marketing Course in Trichy.',
    },
    {
      question: 'Can I take the Social Media Marketing Course in Trichy online or offline?',
      answer: 'Inymart Academy offers both online and offline classes for the Social Media Marketing Course in Trichy, ensuring interactive learning in your preferred format.',
    },
    {
      question: 'How do I enroll in Inymart Academy’s Social Media Marketing Course in Trichy?',
      answer: 'Visit https://inymartacademy.com/new, fill out the inquiry form, or visit our office at No.17, C3, 3rd Floor, Ayodhya Complex, Thennur High Rd, Trichy, to enroll or book a demo.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative py-14 bg-[#14100C] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-gradient-to-t from-orange-900/20 to-transparent rounded-full blur-3xl pointer-events-none"></div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Frequently Asked <span className="text-orange-500">Questions</span></h2>
          <p className="text-xl text-orange-100/80 max-w-3xl mx-auto">Have questions? We’ve got answers - Here are some of the most common queries we get from aspiring digital marketers in Trichy.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-900 to-black rounded-lg border border-white/10 overflow-hidden">
              <button onClick={() => toggleFAQ(index)} className="w-full flex justify-between items-center p-6 text-left">
                <span className="text-lg font-semibold text-white">{faq.question}</span>
                <motion.div animate={{ rotate: activeIndex === index ? 180 : 0 }} transition={{ duration: 0.3 }}>
                  <ChevronDown className="w-6 h-6 text-orange-400" />
                </motion.div>
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-orange-100/80 leading-relaxed">{faq.answer}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialFAQ;