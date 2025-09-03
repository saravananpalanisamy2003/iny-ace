import React, { createContext, useContext, useState, ReactNode } from 'react';

// ----------------------------------------------------------------
// 1. CONTEXT DEFINITION
// ----------------------------------------------------------------

// Define types for the context
interface PopupContextType {
  isPopupOpen: boolean;
  openPopup: () => void;
  closePopup: () => void;
}

const PopupContext = createContext<PopupContextType | undefined>(undefined);

// ----------------------------------------------------------------
// 2. POPUP PROVIDER COMPONENT
// ----------------------------------------------------------------

interface PopupProviderProps {
  children: ReactNode;
}

export const PopupProvider: React.FC<PopupProviderProps> = ({ children }) => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const openPopup = () => {
    setIsPopupOpen(true);
    document.body.style.overflow = 'hidden'; // Prevent scrolling
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    document.body.style.overflow = 'auto'; // Restore scrolling
  };

  return (
    <PopupContext.Provider value={{ isPopupOpen, openPopup, closePopup }}>
      {children}
    </PopupContext.Provider>
  );
};

// ----------------------------------------------------------------
// 3. CUSTOM HOOK
// ----------------------------------------------------------------

export const usePopup = () => {
  const context = useContext(PopupContext);
  if (!context) {
    throw new Error('usePopup must be used within a PopupProvider');
  }
  return context;
};

// ----------------------------------------------------------------
// 4. POPUP FORM COMPONENT (CORRECTED)
// ----------------------------------------------------------------

interface PopupFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PopupForm: React.FC<PopupFormProps> = ({ isOpen, onClose }) => {
  // State for form data
  const [formData, setFormData] = useState({
    reason: '',
    fullName: '',
    location: '',
    mobileNo: '',
    email: '',
    occupation: '',
    message: '',
  });

  // State for submission status and response message
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [responseMessage, setResponseMessage] = useState('');

  if (!isOpen) return null;

  // Handler to update state on input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handler for form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setResponseMessage('');

    try {
      // NOTE: This fetch URL is a placeholder. Replace it with your actual API endpoint.
      const response = await fetch('/api/demo_submission.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || result.status !== 'success') {
        throw new Error(result.message || 'An unknown server error occurred.');
      }
      
      setStatus('success');
      setResponseMessage(result.message || 'Thank you! Your submission was successful.');
      // Reset form on success
      setFormData({ reason: '', fullName: '', location: '', mobileNo: '', email: '', occupation: '', message: '' });

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred. Please try again.';
      setStatus('error');
      setResponseMessage(errorMessage);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 backdrop-blur-md flex items-center justify-center z-[9999]">
      <div className="bg-gray-900 p-6 rounded-xl shadow-2xl w-full max-w-md relative" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl font-bold"
        >
          ✕
        </button>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-yellow-500 mb-2">Book Your Free Demo</h2>
          <p className="text-gray-400">Fill in your details and we'll contact you shortly.</p>
        </div>
        
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="reason" className="block text-sm font-medium text-gray-300">
              Select a reason for contact
            </label>
            <select
              id="reason"
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            >
              <option value="" disabled>Select a reason...</option>
              <option value="general">General Inquiry</option>
              <option value="course">Course Information</option>
              <option value="admission">Admission/Enrollment</option>
              <option value="support">Support</option>
              <option value="community">Join Our Community</option>
              <option value="partnership">Partnership Request</option>
              <option value="internship">Internship</option>
              <option value="workshop">Workshop</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-300">
                Full Name
              </label>
              <input
                type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange}
                className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Your name" required
              />
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-300">
                Location
              </label>
              <input
                type="text" id="location" name="location" value={formData.location} onChange={handleChange}
                className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Your location" required
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="mobileNo" className="block text-sm font-medium text-gray-300">
                Mobile No
              </label>
              <input
                type="tel" id="mobileNo" name="mobileNo" value={formData.mobileNo} onChange={handleChange}
                className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Your mobile number" required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                Email ID
              </label>
              <input
                type="email" id="email" name="email" value={formData.email} onChange={handleChange}
                className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Your email" required
              />
            </div>
          </div>
          <div>
            <label htmlFor="occupation" className="block text-sm font-medium text-gray-300">
              Occupation
            </label>
            <input
              type="text" id="occupation" name="occupation" value={formData.occupation} onChange={handleChange}
              className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Your occupation"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300">
              Message
            </label>
            <textarea
              id="message" name="message" value={formData.message} onChange={handleChange}
              className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 h-24 resize-none"
              placeholder="Your message"
            />
          </div>
          
          {responseMessage && (
            <p className={`text-sm text-center ${status === 'success' ? 'text-green-400' : 'text-red-400'}`}>
              {responseMessage}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="px-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-md hover:from-orange-400 hover:to-red-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? 'Submitting...' : 'Submit Details'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};