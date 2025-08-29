import React, { useState } from 'react';

// --- INTERFACE (No changes) ---
interface FormData {
  course: string;
  batch: string;
  duration: string;
  image: File | null;
  name: string;
  fatherName: string;
  gender: string;
  occupation: string;
  dateOfBirth: string;
  age: string;
  bloodGroup: string;
  email: string;
  phone: string;
  address: string;
  pincode: string;
  country: string;
  countryFirst: string;
  aadharNumber: string;
  aadharCard: File | null;
  signature: File | null;
  qualification: string;
  specify: string;
  university: string;
  acceptTerms: boolean;
}

const StudentApplicationForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    // Initial state remains the same
    course: '', batch: '', duration: '', image: null, name: '', fatherName: '', gender: '', occupation: '', dateOfBirth: '', age: '', bloodGroup: '', email: '', phone: '', address: '', pincode: '', country: '', countryFirst: '', aadharNumber: '', aadharCard: null, signature: null, qualification: '', specify: '', university: '', acceptTerms: false,
  });

  // --- CORE LOGIC (No changes) ---
  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (field: keyof FormData, file: File | null) => {
    setFormData(prev => ({ ...prev, [field]: file }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.acceptTerms) {
        alert("Please accept the Terms and Conditions to submit.");
        return;
    }
    console.log('Form submitted:', formData);
    alert('🎉 Application submitted successfully!');
  };

  // --- UI COMPONENTS ---
  
  const SectionHeader = ({ text }: { text: string }) => (
    <h2 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-blue-500">{text}</h2>
  );

  const InputField = ({ label, type = 'text', required = false, ...props }: any) => (
    <div>
        <label className="text-sm font-medium text-gray-600">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <input 
            type={type}
            required={required}
            className="w-full bg-white border border-gray-300 text-gray-800 p-3 mt-1.5 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...props}
        />
    </div>
  );

  const FileInputField = ({ label, field, required = false }: { label: string; field: keyof FormData; required?: boolean }) => (
    <div>
        <label className="text-sm font-medium text-gray-600">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <div className="flex items-center mt-1.5">
            <label htmlFor={field} className="cursor-pointer px-4 py-2 text-sm bg-gray-100 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-200">
                Choose File
            </label>
            <input 
                type="file"
                id={field}
                required={required}
                onChange={(e) => handleFileChange(field, e.target.files?.[0] || null)}
                className="hidden"
            />
            <span className="ml-4 text-gray-500 text-sm truncate">
                {formData[field] ? (formData[field] as File).name : 'No file chosen'}
            </span>
        </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 font-sans flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-6xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
        <div className="text-center p-8 bg-white border-b border-gray-200">
            <h1 className="text-3xl font-bold text-gray-900">Student Application Form</h1>
            <p className="text-gray-500 mt-1">Please fill out your details below.</p>
        </div>
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2">
            
            {/* --- LEFT COLUMN --- */}
            <div className="p-8 md:p-10 space-y-10">
                <section>
                    <SectionHeader text="Course Details" />
                    <div className="space-y-6">
                        <InputField label="Select Your Course" required />
                        <InputField label="Select Your Batch" required />
                        <InputField label="Duration" />
                    </div>
                </section>

                <section>
                    <SectionHeader text="Personal Details" />
                    <div className="space-y-6">
                        <FileInputField label="Upload Image" field="image" />
                        <InputField label="Name" required />
                        <InputField label="Father's Name" required />
                        <InputField label="Select Your Gender" required />
                        <InputField label="Select Your Occupation" required />
                        <InputField label="Date Of Birth" type="date" required />
                        <div className="grid grid-cols-2 gap-6">
                            <InputField label="Age" type="number" required />
                            <InputField label="Blood Group" />
                        </div>
                    </div>
                </section>
                
                <section>
                    <SectionHeader text="Educational Qualification" />
                    <div className="space-y-6">
                        <InputField label="Qualification" required />
                        <InputField label="Specify [Optional]" />
                        <InputField label="University/College/School [Optional]" />
                    </div>
                </section>
            </div>

            {/* --- RIGHT COLUMN --- */}
            <div className="p-8 md:p-10 space-y-10 bg-gray-50 border-l border-gray-200">
                <section>
                    <SectionHeader text="Contact Details" />
                    <div className="space-y-6">
                        <InputField label="Your Email" type="email" required />
                        <InputField label="Phone Number" type="tel" required />
                        <InputField label="Address" required />
                        <div className="grid grid-cols-2 gap-6">
                            <InputField label="District" required />
                            <InputField label="Pincode" required />
                        </div>
                        <InputField label="Select Country" required />
                        <InputField label="State / Province" required />
                        <InputField label="Aadhar Number" required />
                        <FileInputField label="Upload Aadhar card" field="aadharCard" />
                        <FileInputField label="Upload Your Signature" field="signature" />
                    </div>
                </section>
                
                <section>
                    <SectionHeader text="Terms and Conditions" />
                    <div className="text-xs text-gray-500 space-y-2 p-4 bg-white border border-gray-200 rounded-lg max-h-40 overflow-y-auto">
                        <p>• Classes are available in English & Tamil.</p>
                        <p>• A maximum of 10 days leave is permitted. Please inform the office in advance.</p>
                        <p>• Attendance at all student meetings is mandatory.</p>
                        <p>• Registration and course fees are non-refundable.</p>
                    </div>
                </section>
                
                <div className="pt-4 space-y-6">
                    <label className="flex items-center space-x-3 cursor-pointer">
                        <input 
                            type="checkbox" 
                            checked={formData.acceptTerms}
                            onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
                            className="h-5 w-5 border-gray-300 rounded text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">I accept the Terms and Conditions.</span>
                    </label>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-lg font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed"
                    >
                      Register
                    </button>
                </div>
            </div>
        </form>
      </div>
    </div>
  );
};

export default StudentApplicationForm;