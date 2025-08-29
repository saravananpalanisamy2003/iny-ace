import React from 'react';
import { Star, Users, Clock } from 'lucide-react';

const LiveClassSection = () => {
  return (
    <section className="py-20 bg-[#0d0606] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-white space-y-8">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <span className="text-white font-medium">LIVE CLASS</span>
            </div>

            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                Interactive LIVE and
                <br />
                Self-Paced{" "}
                <span className="bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">
                  Online Courses
                </span>
              </h2>

            </div>

            {/* Process Steps */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold text-sm">01</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Enroll Class</h3>
                  <p className="text-white/80">Choose from our wide range of courses and enroll instantly</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold text-sm">02</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Join Live</h3>
                  <p className="text-white/80">Attend interactive live sessions with expert instructors</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold text-sm">03</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Become an expert</h3>
                  <p className="text-white/80">Master skills through hands-on practice and real projects</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Video Call Interface */}
          <div className="relative">
            {/* Main Video Grid */}
            <div className="bg-gray-800 rounded-2xl p-4 shadow-2xl">
              <div className="grid grid-cols-3 gap-2 mb-4">
                {/* Video Participants */}
                <div className="aspect-video bg-gray-700 rounded-lg overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300"
                    alt="Participant 1"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-video bg-gray-700 rounded-lg overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=300"
                    alt="Participant 2"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-video bg-gray-700 rounded-lg overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300"
                    alt="Participant 3"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-video bg-gray-700 rounded-lg overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=300"
                    alt="Participant 4"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-video bg-gray-700 rounded-lg overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300"
                    alt="Participant 5"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-video bg-gray-700 rounded-lg overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=300"
                    alt="Participant 6"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Video Controls */}
              <div className="flex items-center justify-center space-x-4">
                <button className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center hover:bg-gray-500 transition-colors">
                  <span className="text-white">🎤</span>
                </button>
                <button className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center hover:bg-gray-500 transition-colors">
                  <span className="text-white">📹</span>
                </button>
                <button className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center hover:bg-gray-500 transition-colors">
                  <span className="text-white">💬</span>
                </button>
                <button className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors">
                  <span className="text-white">📞</span>
                </button>
              </div>
            </div>

            {/* Instructor Card */}
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-6 shadow-xl max-w-xs">
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=100"
                  alt="Instructor"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-slate-800">Instructor: Deen Mohammad</div>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Course Taken</span>
                  <span className="font-semibold">28</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Average Rating</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">4.9</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Online Students</span>
                  <span className="font-semibold">126</span>
                </div>
              </div>

              <button className="w-full bg-teal-500 hover:bg-teal-600 text-white py-2 rounded-lg font-semibold mt-4 transition-colors">
                Join Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveClassSection;