import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Kamal Abraham",
      role: "Pro Course",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=200",
      rating: 5,
      text: "Learning is the most powerful tool to change the world. One thing that can't be taken from you. A mind is a terrible thing to waste. Education is a key to success and freedom from all the forces to learn we love. The best education system I love this. Plan upon yet way get cold spot its week.",
      badge: "Excellent Quality"
    },
    {
      name: "Kensaual Martin",
      role: "Laravel Basic",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=200",
      rating: 5,
      text: "Education is the most powerful tool to change the world. One thing that can't be taken from you. A mind is a terrible thing to waste. Education is a key to success and freedom from all the forces to learn we love. The best education platform. Plan upon yet way get cold spot its week. Almost do am or limits hearts. Resolve parties but why she shewing.",
      badge: "Best Course Ever"
    },
    {
      name: "Michel Dark",
      role: "WordPress Course",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=200",
      rating: 5,
      text: "Education is the most powerful tool to change the world. One thing that can't be taken from you. A mind is a terrible thing to waste of perfection. Key to success and freedom from all the forces to learn we love. The best education platform. Plan upon yet way get cold spot its week. Almost do am or limits hearts. Resolve parties but why she shewing. She sang know now.",
      badge: "Great Quality"
    },
    {
      name: "Kensaual Martin",
      role: "Laravel Basic",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=200",
      rating: 5,
      text: "Education is the most powerful tool to change the world. One thing that can't be taken from you. A mind is a terrible thing to waste. Education is a key to success and freedom from all the forces to learn we love. The best education platform. Plan upon yet way get cold spot its week. Almost do am or limits hearts. Resolve parties but why she shewing. She sang know now.",
      badge: "Best Course Ever"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-teal-100 text-teal-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            STUDENT FEEDBACK
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
            Best review from our
            <br />
            successful student
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative"
            >
              {/* Badge */}
              <div className="absolute -top-3 left-6">
                <div className="bg-teal-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-2">
                  <Quote className="w-4 h-4" />
                  <span>{testimonial.badge}</span>
                </div>
              </div>

              {/* Rating */}
              <div className="flex space-x-1 mb-4 mt-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-6">
                {testimonial.text}
              </p>

              {/* Author Info */}
              <div className="flex items-center space-x-3 pt-4 border-t border-gray-100">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-slate-800 text-sm">{testimonial.name}</div>
                  <div className="text-xs text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;