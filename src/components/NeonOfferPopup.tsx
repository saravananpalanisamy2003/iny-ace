import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';

// Replace with actual image path
import popupImage from '../assets/form-img-724x1024.jpg';

// Define the type for the component's props
interface SunriseOfferPopupProps {
  onClose: () => void;
}

// Define the expected API response type
interface ApiResponse {
  success?: boolean;
  message?: string;
  status?: string; // Some APIs might use 'status' instead of 'success'
}

const SunriseOfferPopup: React.FC<SunriseOfferPopupProps> = ({ onClose }) => {
  // State to manage views: 'offer', 'form', 'loading', 'success', or 'error'
  const [view, setView] = useState<'offer' | 'form' | 'loading' | 'success' | 'error'>('offer');
  const [errorMessage, setErrorMessage] = useState<string>('');

  // State for form inputs
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    mobile: '',
    email: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setView('loading');

    try {
      const response = await fetch('/api/sunrise_submission.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      // Check HTTP status code first
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result: ApiResponse = await response.json();

      // Check for success (handle multiple possible success indicators)
      const isSuccess =
        result.success === true ||
        result.status === 'success' ||
        response.status === 200; // Fallback to HTTP 200 if no explicit success field

      if (isSuccess) {
        setFormData({ name: '', location: '', mobile: '', email: '' }); // Reset form
        setView('success');
      } else {
        setErrorMessage(result.message || 'Submission failed. Please try again.');
        setView('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setErrorMessage(error instanceof Error ? error.message : 'An error occurred. Please try again later.');
      setView('error');
    }
  };

  // --- Animation Variants ---
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.3 } },
  };

  const modalVariants = {
    hidden: { scale: 0.8, opacity: 0, y: 50 },
    visible: {
      scale: 1,
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 15, stiffness: 200 },
    },
    exit: { scale: 0.8, opacity: 0, y: 50, transition: { duration: 0.3 } },
  };

  const contentVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.3, ease: 'easeIn' } },
  };

  const loadingVariants = {
    animate: {
      rotate: 360,
      transition: { repeat: Infinity, duration: 1, ease: 'linear' },
    },
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex justify-center items-center p-4"
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-3xl bg-gradient-to-br from-[#211812] to-[#14100C] border border-orange-500/30 rounded-2xl text-white shadow-[0_0_35px_rgba(249,115,22,0.3)] flex overflow-hidden"
        variants={modalVariants}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-amber-300 transition-colors z-20"
        >
          <X size={24} />
        </button>

        {/* Left Side: Image */}
        <div className="hidden md:block md:w-5/12 flex-shrink-0 overflow-hidden">
          <motion.img
            src={popupImage}
            alt="Digital Marketing Mentor"
            className="w-full h-full object-cover"
            variants={{
              hidden: { opacity: 0, x: -100 },
              visible: { opacity: 1, x: 0, transition: { duration: 1, ease: 'easeOut' } },
              exit: { opacity: 0, x: 100, transition: { duration: 0.8, ease: 'easeIn' } },
            }}
            initial="hidden"
            animate="visible"
            exit="exit"
          />
        </div>

        {/* Right Side: Content */}
        <div className="w-full md:w-7/12 p-8 sm:p-12 flex flex-col justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            {view === 'offer' && (
              <motion.div
                key="offer"
                variants={contentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <h3
                  className="text-lg font-semibold text-white tracking-wider relative inline-block self-start"
                  style={{ textShadow: '0 0 8px rgba(251, 190, 36, 0.26)' }}
                >
                  Develop Skills, Get a Job?
                  <span className="absolute bottom-[-8px] left-0 w-2/3 h-[2px] bg-amber-400"></span>
                </h3>
                <h2 className="text-3xl lg:text-4xl font-bold mt-8 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                  Launch your digital marketing career <span className="text-white">Within 12 weeks.</span>
                </h2>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-amber-300 flex-shrink-0" />
                    <span className="text-gray-300 text-md leading-tight">100% placement assistance</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-amber-300 flex-shrink-0" />
                    <span className="font-semibold text-gray-300 text-md leading-tight">Learn in Tamil</span>
                  </div>
                </div>
                <button
                  onClick={() => setView('form')}
                  className="w-full sm:w-auto self-start mt-8 px-8 py-3 text-lg font-bold text-white bg-gradient-to-r from-orange-500 to-red-600 rounded-lg shadow-[0_0_15px_rgba(249,115,22,0.5)] hover:shadow-[0_0_25px_rgba(249,115,22,0.8)] hover:scale-105 transition-all duration-300"
                >
                  Book Free Demo Class &gt;&gt;
                </button>
              </motion.div>
            )}

            {view === 'form' && (
              <motion.div
                key="form"
                variants={contentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="w-full"
              >
                <button
                  onClick={() => setView('offer')}
                  className="flex items-center gap-2 text-sm text-amber-300 hover:text-amber-100 transition-colors mb-4"
                >
                  <ArrowLeft size={16} /> Back to Offer
                </button>
                <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                  Book Your Free Demo
                </h2>
                <p className="text-gray-400 mb-6">Fill out your details, and we'll buzz you on your mobile soon!</p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="text-sm font-semibold text-gray-300">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="mt-1 w-full bg-[#2a201a] border-2 border-orange-500/30 rounded-md p-2 text-white focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="location" className="text-sm font-semibold text-gray-300">
                        Location
                      </label>
                      <input
                        type="text"
                        name="location"
                        id="location"
                        required
                        value={formData.location}
                        onChange={handleInputChange}
                        className="mt-1 w-full bg-[#2a201a] border-2 border-orange-500/30 rounded-md p-2 text-white focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="mobile" className="text-sm font-semibold text-gray-300">
                        Mobile No
                      </label>
                      <input
                        type="tel"
                        name="mobile"
                        id="mobile"
                        required
                        value={formData.mobile}
                        onChange={handleInputChange}
                        className="mt-1 w-full bg-[#2a201a] border-2 border-orange-500/30 rounded-md p-2 text-white focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="text-sm font-semibold text-gray-300">
                        Email ID
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="mt-1 w-full bg-[#2a201a] border-2 border-orange-500/30 rounded-md p-2 text-white focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full mt-2 py-3 text-lg font-bold text-white bg-gradient-to-r from-orange-500 to-red-600 rounded-lg shadow-[0_0_15px_rgba(249,115,22,0.5)] hover:shadow-[0_0_25px_rgba(249,115,22,0.8)] hover:scale-105 transition-all duration-300"
                  >
                    Submit Details
                  </button>
                </form>
              </motion.div>
            )}

            {view === 'loading' && (
              <motion.div
                key="loading"
                variants={contentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="text-center flex flex-col items-center justify-center h-full"
              >
                <motion.div
                  className="w-16 h-16 border-4 border-t-amber-400 border-orange-500/30 rounded-full"
                  variants={loadingVariants}
                  animate="animate"
                />
                <p className="text-gray-300 mt-4">Submitting your details...</p>
              </motion.div>
            )}

            {view === 'success' && (
              <motion.div
                key="success"
                variants={contentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="text-center flex flex-col items-center justify-center h-full"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, transition: { type: 'spring', stiffness: 200, damping: 10 } }}
                >
                  <CheckCircle className="text-green-500 w-20 h-20 mb-4" />
                </motion.div>
                <h2 className="text-3xl font-bold text-white mb-2">Thank You!</h2>
                <p className="text-gray-300 max-w-xs">
                  Your request for a free demo has been submitted. Our team will get in touch with you soon.
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 px-6 py-2 text-lg font-bold text-white bg-gradient-to-r from-orange-500 to-red-600 rounded-lg hover:scale-105 transition-all duration-300"
                >
                  Close
                </button>
              </motion.div>
            )}

            {view === 'error' && (
              <motion.div
                key="error"
                variants={contentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="text-center flex flex-col items-center justify-center h-full"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, transition: { type: 'spring', stiffness: 200, damping: 10 } }}
                >
                  <AlertCircle className="text-red-500 w-20 h-20 mb-4" />
                </motion.div>
                <h2 className="text-3xl font-bold text-white mb-2">Oops, Something Went Wrong!</h2>
                <p className="text-gray-300 max-w-xs mb-4">{errorMessage}</p>
                <div className="flex gap-4">
                  <button
                    onClick={() => setView('form')}
                    className="px-6 py-2 text-lg font-bold text-white bg-gradient-to-r from-orange-500 to-red-600 rounded-lg hover:scale-105 transition-all duration-300"
                  >
                    Try Again
                  </button>
                  <button
                    onClick={onClose}
                    className="px-6 py-2 text-lg font-bold text-gray-300 border border-orange-500/30 rounded-lg hover:text-white hover:border-amber-400 transition-all duration-300"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SunriseOfferPopup;