
import React, { createContext, useContext, useState, ReactNode } from 'react';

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

// Hook to use the popup context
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
}

export const PopupForm: React.FC<PopupFormProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 backdrop-blur-md flex items-center justify-center z-[9999] h-screen w-screen">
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
        <form className="space-y-4">
          <div>
            <label htmlFor="reason" className="block text-sm font-medium text-gray-300">
              Select a reason for contact
            </label>
            <select
              id="reason"
              className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Select a reason</option>
              <option value="general">General Inquiry</option>
              <option value="course">Course Information</option>
              <option value="admission">Admission/Enrollment</option>
              <option value="support">Support</option>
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
                className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-300">
                Location
              </label>
              <input
                type="text"
                id="location"
                className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Your location"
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
                className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Your mobile number"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                Email ID
              </label>
              <input
                type="email"
                id="email"
                className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Your email"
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
              className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Your occupation"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300">
              Message
            </label>
            <textarea
              id="message"
              className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 h-24 resize-none"
              placeholder="Your message"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-md hover:from-orange-400 hover:to-red-400"
            >
              Submit Details
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
