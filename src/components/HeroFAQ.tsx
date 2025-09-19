import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const HeroFAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'What is Inymart Academy?',
      answer: 'Inymart Academy is a leading digital marketing training institute in Trichy, offering career-oriented courses with hands-on training, expert guidance and 100% placement assistance. Located at Ayodhya Complex, Thennur High Rd, we equip students with skills in SEO, SMM, and more.',
    },
    {
      question: 'What digital marketing courses does Inymart Academy offer in Trichy?',
      answer: 'We provide comprehensive digital marketing courses in Trichy, covering SEO, SEM, social media marketing, email marketing, and content creation, suitable for beginners, professionals, and entrepreneurs.',
    },
    {
  "question": "Who can benefit from Inymart Academy\'s digital marketing training?",
  "answer": "Anyone can! Our courses are designed for students, job seekers, business owners and professionals looking to master digital marketing skills and advance their careers in today's growing digital landscape.Anyone can! Our courses are designed for students,job seekers, business owners and professionals looking to master digital marketing skills and advance their careers in today's growing digital landscape."
},
    {
      question: 'How does Inymart Academy ensure success for its students in Trichy?',
      answer: 'As a top digital marketing training institute in Trichy, we offer practical training, industry-recognized certifications, one-on-one mentoring, and placement support to ensure career success.',
    },
    {
      question: 'How can I enroll in a digital marketing course at Inymart Academy?',
      answer: 'You can book a free demo class or enroll online through https://inymartacademy.com or visit our head office at No.17, C3, Third Floor, Ayodhya Complex, Thennur High Rd, Trichy.You can book a free demo class or enroll online through https://inymartacademy.com or visit our head office at No.17, C3, Third Floor, Ayodhya Complex, Thennur High Rd, Trichy',
    },
    {
      question: 'Is Inymart Academy really the best digital marketing training institute in Trichy?',
      answer: 'Yes, Inymart Academy is regarded as the best digital marketing training institute in Trichy because numerous learners have benefited from its programs and the academy  consistently receives excellent reviews and 5 Star ratings for it\'s quality training and placement support',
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

export default HeroFAQ;