import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Check, X } from 'lucide-react'; // Ensure Check is imported for success alert
import Pdf from '../../assets/DM syllabus.pdf'; // Assuming file is renamed without spaces for safety; adjust path if needed

// Define types for the context
interface PopupContextType {
  isPopupOpen: boolean;
  openPopup: () => void;
  closePopup: () => void;
}

const PopupContext = createContext<PopupContextType | undefined>(undefined);

// Popup Provider Component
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

// Custom Hook for Popup
export const usePopup = () => {
  const context = useContext(PopupContext);
  if (!context) {
    throw new Error('usePopup must be used within a PopupProvider');
  }
  return context;
};

// Popup Form Component
interface PopupFormProps {
  isOpen: boolean;
  onClose: () => void;
  formType?: 'demo' | 'syllabus'; // Made optional to allow fallback
}

export const PopupForm: React.FC<PopupFormProps> = ({ isOpen, onClose, formType }) => {
  // Fallback to 'demo' if no specific type mentioned (defensive prop handling)
  const effectiveFormType = formType ?? 'demo';

  // Form state
  const [formData, setFormData] = useState({
    reason: '',
    fullName: '',
    location: '',
    mobileNo: '',
    email: '',
    occupation: '',
    message: '',
  });

  // Submission status and response message
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [responseMessage, setResponseMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false); // New state to control success alert visibility

  // Reset form when popup opens or formType changes
  useEffect(() => {
    if (isOpen) {
      setFormData({
        reason: '',
        fullName: '',
        location: '',
        mobileNo: '',
        email: '',
        occupation: '',
        message: '',
      });
      setStatus('idle');
      setResponseMessage('');
      setShowSuccess(false);
    }
  }, [isOpen, effectiveFormType]);

  if (!isOpen) return null;

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async () => {
    // Validate required fields
    if (!formData.reason || !formData.fullName || !formData.location || !formData.mobileNo || !formData.email || !formData.occupation || !formData.message) {
      setStatus('error');
      setResponseMessage('Please fill in all required fields.');
      return;
    }

    setStatus('submitting');
    setResponseMessage('');

    try {
      // Simulate API call (replace '/api/demo_submission.php' with your actual endpoint)
      const response = await fetch('/api/demo_submission.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || result.status !== 'success') {
        throw new Error(result.message || 'An unknown server error occurred.');
      }

      // On success: Hide form, show alert, trigger download if syllabus
      setStatus('success');
      setShowSuccess(true);
      setResponseMessage(`Your ${effectiveFormType === 'demo' ? 'demo request' : 'syllabus request'} was successful.`);

      // Trigger PDF download for syllabus form
      if (effectiveFormType === 'syllabus') {
        const pdfUrl = Pdf; // Resolved URL from import
        const link = document.createElement('a');
        link.href = pdfUrl;
        link.download = 'Inymart-Digital-Marketing-Syllabus.pdf'; // File name for download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      // Reset form
      setFormData({
        reason: '',
        fullName: '',
        location: '',
        mobileNo: '',
        email: '',
        occupation: '',
        message: '',
      });

      // Auto-close popup after 3 seconds to show success alert
      setTimeout(() => {
        onClose();
      }, 3000);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred. Please try again.';
      setStatus('error');
      setResponseMessage(errorMessage);
    }
  };

  // Success Alert Component (renders instead of form on success)
  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 backdrop-blur-md flex items-center justify-center z-[9999]">
        <div className="bg-green-900 p-8 rounded-xl shadow-2xl w-full max-w-md relative text-center" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-green-400 hover:text-white text-xl font-bold"
          >
            <X className="w-5 h-5" /> {/* Use X icon for close */}
          </button>
          <div className="mb-6">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Success!</h2>
            <p className="text-green-200 text-sm leading-relaxed">
              {responseMessage}{' '}
              {effectiveFormType === 'syllabus' && (
                <span>PDF is downloading...</span>
              )}
            </p>
            {effectiveFormType === 'demo' && (
              <p className="text-green-300 text-xs mt-2">We'll contact you shortly.</p>
            )}
          </div>
          <div className="flex justify-center">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition-all duration-300"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Normal form render (with error message if any)
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 backdrop-blur-md flex items-center justify-center z-[9999]">
      <div className="bg-gray-900 p-6 rounded-xl shadow-2xl w-full max-w-md relative" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl font-bold"
        >
          <X className="w-5 h-5" /> {/* Use X icon for close */}
        </button>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-yellow-500 mb-2">
            {effectiveFormType === 'demo' ? 'Book Your Free Demo' : 'Download Syllabus'}
          </h2>
          <p className="text-gray-400">
            {effectiveFormType === 'demo'
              ? 'Fill in your details and we will contact you shortly.'
              : 'Fill in your details to download the syllabus.'}
          </p>
        </div>

        <div className="space-y-4">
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
              <option value="" disabled>
                Select a reason...
              </option>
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
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-300">
                Location
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Your location"
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="mobileNo" className="block text-sm font-medium text-gray-300">
                Mobile No
              </label>
              <input
                type="tel"
                id="mobileNo"
                name="mobileNo"
                value={formData.mobileNo}
                onChange={handleChange}
                className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Your mobile number"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                Email ID
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Your email"
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="occupation" className="block text-sm font-medium text-gray-300">
              Occupation
            </label>
            <input
              type="text"
              id="occupation"
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
              className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Your occupation"
              required
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 h-24 resize-none"
              placeholder="Your message"
              required
            />
          </div>

          {status === 'error' && responseMessage && (
            <p className="text-sm text-center text-red-400">{responseMessage}</p>
          )}

          <div className="flex justify-end">
            <button
              type="button" // Use button type to avoid form submission issues in sandbox
              onClick={handleSubmit}
              disabled={status === 'submitting'}
              className="px-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-md hover:from-orange-400 hover:to-red-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'submitting'
                ? 'Submitting...'
                : effectiveFormType === 'demo'
                ? 'Submit Details'
                : 'Download Syllabus'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};