import React, { useState } from 'react';
// --- Using a placeholder image. To use your local image, uncomment the next line. ---
// import contact from '../../assets/contact.jpg';
import Footer from '../Footer';
import Header from '../Header';
import contact from '../../assets/contact.jpg';

// Added icons for a better UI
import { User, HelpCircle, Phone, Mail, MessageSquare, Send } from 'lucide-react';

// Using a placeholder image from Unsplash for demonstration
const contactImage = contact;

const ContactPage = () => {
  const [form, setForm] = useState({
    name: '',
    reason: '',
    mobile: '',
    email: '',
    message: '',
  });

  const reasons = [
    'General Inquiry',
    'Course Information',
    'Admission/Enrollment',
    'Support',
    'Partnership Request',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', form);
    // TODO: Add backend API call here
    alert('Thank you for your message! We will get back to you soon.');
    // Optionally reset form
    setForm({ name: '', reason: '', mobile: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-orange-950 text-gray-200">
      <Header />
      <main className="py-10 md:py-20 px-4">
        {/* Contact Form & Image Section */}
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row bg-black/50 rounded-2xl shadow-2xl shadow-orange-950/50 overflow-hidden border border-orange-500/20">
          {/* Left: Image (Responsive) */}
          <div className="w-full lg:w-[40%] h-64 lg:h-auto">
            <img
              src={contactImage}
              alt="Contact Visual"
              className="object-cover h-full w-full"
            />
          </div>

          {/* Right: Form (Responsive) */}
          <div className="w-full lg:w-[60%] p-6 md:p-10">
            <form onSubmit={handleSubmit} className="w-full space-y-5">
              <h2 className="text-3xl text-white font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-500">
                Get In Touch
              </h2>

              {/* Input Fields with Icons */}
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-400" size={20} />
                <input type="text" name="name" value={form.name} onChange={handleChange} className="w-full pl-10 pr-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all" placeholder="Enter your name" required />
              </div>

              <div className="relative">
                <HelpCircle className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-400" size={20} />
                <select name="reason" value={form.reason} onChange={handleChange} className="w-full pl-10 pr-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 appearance-none" required >
                  <option value="">Select a reason for contact</option>
                  {reasons.map((r, idx) => (<option value={r} key={idx}>{r}</option>))}
                </select>
              </div>

              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-400" size={20} />
                <input type="tel" name="mobile" value={form.mobile} onChange={handleChange} className="w-full pl-10 pr-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Mobile Number" required />
              </div>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-400" size={20} />
                <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full pl-10 pr-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="example@email.com" required />
              </div>

              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 text-orange-400" size={20} />
                <textarea name="message" value={form.message} onChange={handleChange} rows={4} className="w-full pl-10 pr-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none" placeholder="Your Message" required ></textarea>
              </div>

              <div className="pt-3">
                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold py-3 rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-lg shadow-orange-500/30 transform hover:scale-105">
                  <Send size={20} />
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Google Map Section */}
        <section className="max-w-6xl mx-auto mt-16 md:mt-20">
          <h2 className="text-3xl font-bold text-center text-white mb-8">
            Our Location
          </h2>
          <div className="rounded-2xl overflow-hidden border-2 border-orange-500/30 shadow-lg">
            {/* To change the location, go to Google Maps, find your address, click "Share", then "Embed a map", and copy the new iframe src into the line below. */}
            <iframe
              title="Our Location on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.918103359601!2d78.68172561483672!3d10.817579261390653!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf5d5cb148e67%3A0x492170b1a0b0b1f8!2sInymart%20Institute%20of%20Digital%20Learning's%20%7CTop%20Digital%20Marketing%20Course%20In%20India%20and%20Best%20Digital%20Marketing%20Course!5e0!3m2!1sen!2sin!4v1598682848380!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;