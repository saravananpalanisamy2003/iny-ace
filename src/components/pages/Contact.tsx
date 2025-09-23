
import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { User, HelpCircle, Phone, Mail, MessageSquare, Send, CheckCircle, X } from 'lucide-react';
import Header from '../Header';
import Footer from '../Footer';
import contact_image from '../../assets/contact.jpg';
const contactImage = contact_image;
import whatsappIcon from '../../assets/whatsapp.png';


const ContactPage = () => {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    reason: '',
    mobile: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [responseMessage, setResponseMessage] = useState('');
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const reasons = [
    'General Inquiry',
    'Course Information',
    'Admission/Enrollment',
    'Support',
    'Partnership Request',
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
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setResponseMessage('');

    try {
      const response = await fetch('/api/contact_submission.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'An unknown server error occurred.');
      }

      setStatus('success');
      setResponseMessage(result.message);
      setFormData({ name: '', reason: '', mobile: '', email: '', message: '' });
      setShowSuccessPopup(true);

      // Auto-close success popup after 3 seconds
      setTimeout(() => {
        setShowSuccessPopup(false);
        setStatus('idle');
      }, 3000);
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
      setResponseMessage(error instanceof Error ? error.message : 'An error occurred. Please try again later.');
    }
  };

  // Animation variants for submit button
  const buttonVariants = {
    idle: { scale: 1 },
    submitting: {
      scale: shouldReduceMotion ? 1 : [1, 1.05, 1],
      transition: { repeat: Infinity, duration: 0.6, ease: 'easeInOut' },
    },
  };

  // Animation variants for success popup
  const successVariants = {
    hidden: { opacity: 0, scale: shouldReduceMotion ? 1 : 0.8, y: shouldReduceMotion ? 0 : 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: 'easeOut',
        when: 'beforeChildren',
        staggerChildren: 0.2,
      },
    },
    exit: { opacity: 0, scale: shouldReduceMotion ? 1 : 0.8, y: shouldReduceMotion ? 0 : -50, transition: { duration: 0.3 } },
  };

  const childVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: { opacity: 1, y: 0, transition: { duration: shouldReduceMotion ? 0 : 0.4 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-orange-950 text-gray-200">
      <Header />
      <main className="py-10 md:py-14 px-4">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row bg-black/50 rounded-2xl shadow-2xl shadow-orange-950/50 overflow-hidden border border-orange-500/20">
          <div className="w-full lg:w-[40%] h-64 lg:h-auto">
            <img
              src={contactImage}
              alt="Contact Visual"
              className="object-cover h-full w-full"
            />
          </div>
          <div className="w-full lg:w-[60%] p-6 md:p-10">
            <form onSubmit={handleSubmit} className="w-full space-y-5">
              <h2 className="text-3xl text-white font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-500">
                Get In Touch
              </h2>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-400" size={20} />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="relative">
                <HelpCircle className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-400" size={20} />
                <select
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 appearance-none"
                  required
                >
                  <option value="">Select a reason for contact</option>
                  {reasons.map((r, idx) => (
                    <option value={r} key={idx}>{r}</option>
                  ))}
                </select>
              </div>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-400" size={20} />
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Mobile Number"
                  required
                />
              </div>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-400" size={20} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="example@email.com"
                  required
                />
              </div>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 text-orange-400" size={20} />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                  placeholder="Your Message"
                  required
                />
              </div>
              {status === 'error' && responseMessage && (
                <div className="flex items-center gap-3 p-3 rounded-lg text-sm bg-red-900/50 text-red-300">
                  <XCircle size={20} />
                  <span>{responseMessage}</span>
                </div>
              )}
              <div className="pt-3">
                <motion.button
                  type="submit"
                  disabled={status === 'submitting'}
                  variants={buttonVariants}
                  animate={status === 'submitting' ? 'submitting' : 'idle'}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold py-3 rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-lg shadow-orange-500/30 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <motion.svg
                        className="w-5 h-5 mr-2 text-white"
                        animate={{ rotate: shouldReduceMotion ? 0 : 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                        viewBox="0 0 24 24"
                      >
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </motion.svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </div>
        </div>
        <AnimatePresence>
          {showSuccessPopup && (
            <motion.div
              className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[1000]"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { duration: 0.3 } },
                exit: { opacity: 0, transition: { duration: 0.3 } },
              }}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.div
                className="bg-gray-900 p-8 rounded-xl shadow-2xl w-full max-w-md text-center border border-orange-500/30"
                variants={successVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => {
                    setShowSuccessPopup(false);
                    setStatus('idle');
                  }}
                  className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl font-bold"
                >
                  <X size={24} />
                </button>
                <motion.div
                  initial={{ scale: 0, rotate: shouldReduceMotion ? 0 : -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: 'easeOut' }}
                >
                  <CheckCircle className="text-green-500 w-16 h-16 mx-auto mb-4" />
                </motion.div>
                <motion.h2
                  variants={childVariants}
                  className="text-2xl font-bold text-white mb-2"
                >
                  Thank You!
                </motion.h2>
                <motion.p
                  variants={childVariants}
                  className="text-gray-300 text-sm leading-relaxed"
                >
                  {responseMessage || 'Your message has been sent successfully. Our team will get in touch with you soon.'}
                </motion.p>
                <motion.div variants={childVariants} className="mt-4">
                  <button
                    onClick={() => {
                      setShowSuccessPopup(false);
                      setStatus('idle');
                    }}
                    className="px-6 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition-all duration-300"
                  >
                    Close
                  </button>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <section className="max-w-6xl mx-auto mt-16 md:mt-20">
          <h2 className="text-3xl font-bold text-center text-white mb-8">
            Our Location
          </h2>
          <div className="rounded-2xl overflow-hidden border-2 border-orange-500/30 shadow-lg">
            <iframe
              title="Our Location on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.918103359601!2d78.68172561483672!3d10.817579261390653!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf5d5cb148e67%3A0x492170b1a0b0b1f8!2sInymart%20Institute%20of%20Digital%20Learning's%20%7CTop%20Digital%20Marketing%20Course%20In%20India%20and%20Best%20Digital%20Marketing%20Course!5e0!3m2!1sen!2sin!4v1598682848380!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>
      <Footer />
       {/* Add WhatsApp Icon */}
      <WhatsAppIcon />
    </div>
  );
};

export default ContactPage;
