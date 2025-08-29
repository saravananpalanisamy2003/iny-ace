import React from 'react';
import { CheckCircle } from 'lucide-react';

const NewsletterSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-teal-400 via-blue-500 to-purple-600 rounded-3xl overflow-hidden relative">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 right-10 w-32 h-32 border border-white/30 rounded-full"></div>
            <div className="absolute bottom-10 left-10 w-24 h-24 border border-white/30 rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-64 h-64 border border-white/20 rounded-full"></div>
            </div>
          </div>

          <div className="relative grid lg:grid-cols-2 gap-12 items-center p-12">
            {/* Left Content */}
            <div className="text-white space-y-8">
              <div className="space-y-6">
                <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                  Subscribe to our newsletter, We
                  <br />
                  don't make any spam.
                </h2>
              </div>

              {/* Features */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-300" />
                  <span className="text-white/90">Easy to Access</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-300" />
                  <span className="text-white/90">No Credit card</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-300" />
                  <span className="text-white/90">10M student onboard with us</span>
                </div>
              </div>

              {/* Newsletter Form */}
              <div className="flex flex-col sm:flex-row gap-4 max-w-md">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="flex-1 px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <button className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap">
                  Subscribe Now
                </button>
              </div>
            </div>

            {/* Right Content - Illustration */}
            <div className="relative">
              <div className="relative">
                {/* Character Illustration */}
                <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center">
                  <div className="w-48 h-48 mx-auto mb-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                    <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center">
                      <span className="text-6xl">👨‍💻</span>
                    </div>
                  </div>
                  <div className="text-white">
                    <div className="text-xl font-semibold mb-2">Join Our Community</div>
                    <div className="text-white/80">Learn with thousands of students worldwide</div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">📚</span>
                </div>
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-xl">✨</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;