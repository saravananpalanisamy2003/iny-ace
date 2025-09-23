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
      question: 'Does Inymart Academy offer courses in Social Media Marketing?',
      answer: 'Yes, Our Social Media Marketing Course in Trichy covers Facebook, Instagram, LinkedIn, and Twitter strategies, content creation, paid ads, and analytics, delivered by experts at our digital marketing training institute in Trichy.',
    },
    {
      question: 'Will the Social Media Marketing Course actually be worth my time and energy?',
      answer: 'With 5 star ratings from over 200+ reviews from the learners of 35+ batches trained, Inymart Academy has a proven record of providing expert training in Social Media Marketing and ensuring 100% placement assistance. With 5 star ratings from over 200+ reviews from the learners of 35+ batches trained, Inymart Academy has a proven record of providing expert training in Social Media Marketing and ensuring 100% placement assistance.',
    },
    {
      question: 'Who can benefit from Inymart Academy\'s Social Media Marketing training?',
      answer: 'Anyone can! Our courses are designed for students, job seekers, business owners and professionals looking to master Social Media Marketing skills to amplify their reach',
    },
    {
      question: 'What topics does the Social Media Marketing Course by Inymart Academy cover?',
      answer: 'We cover everything from content planning and hashtag strategies to Instagram campaigns, Reels, and performance analytics providing hands-on training to gain social media expertise.',
    },
    {
      question: 'Will I get certified if I take up this Social Media Marketing Course?',
      answer: 'Yes! We will provide you with an Inymart Academy  Certification along with guidance to gaincertification badges from Meta, HubSpot and Google, enhancing your social media marketing credentials.',
    },
    {
      question: 'How long is the Social Media Marketing Course in Trichy at Inymart Academy?',
      answer: 'The course spans 3 to 6 months, with flexible online and offline options at our Trichy training center to suit your schedule.',
    },
    {
      question: 'Does Inymart Academy offer 100% placement support for real?',
      answer: 'Yes, As a leading digital marketing training institute in Trichy, we provide 100% placement assistance, including resume help and job connections for social media roles.',
    },
    {
      question: 'What kind of hands-on-experience and skills will I gain from this course?',
      answer: 'We help you get real-world experience through live campaigns, hands-on training with tools like Canva and Meta Business Suite, and strategies focused on ROI.',
    },
    {
      question: ' Are online classes available at Inymart Academy for Social Media Marketing?',
      answer: ' Yes, We offer both online and offline digital marketing courses in Trichy with interactive sessions to ensure effective learning.',
    },
    {
      question: 'How can I enroll in the Social Media Marketing Course at Inymart Academy?',
      answer: 'You can book a free demo class or enroll online through https://inymartacademy.com or visit our head office at No.17, C3, Third Floor, Ayodhya Complex, Thennur High Rd, Trichy.',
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