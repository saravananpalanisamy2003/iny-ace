import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Users, Clock, ShoppingCart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CoursesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const coursesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
          }
        }
      );

      // Tabs animation
      gsap.fromTo(".course-tab",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: tabsRef.current,
            start: "top 80%",
          }
        }
      );

      // Courses animation
      gsap.fromTo(".course-card",
        { opacity: 0, y: 80, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
          stagger: 0.2,
          scrollTrigger: {
            trigger: coursesRef.current,
            start: "top 80%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const tabs = [
    { name: "Digital Marketing", courses: "24 Courses", active: true },
    { name: "SEO Mastery", courses: "26 Courses", active: false },
    { name: "Social Media", courses: "15 Courses", active: false },
    { name: "Content Creation", courses: "12 Courses", active: false }
  ];

  const courses = [
    {
      title: "Complete Digital Marketing Mastery Course",
      instructor: "Inymart Expert",
      role: "Digital Marketing Specialist",
      rating: 5.0,
      students: 457,
      lessons: 108,
      price: 25000,
      originalPrice: 35000,
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400",
      badge: "BESTSELLER"
    },
    {
      title: "Advanced SEO & Content Strategy",
      instructor: "Tamil Expert",
      role: "SEO Specialist",
      rating: 5.0,
      students: 260,
      lessons: 65,
      price: 18000,
      originalPrice: 25000,
      image: "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=400",
      badge: "NEW"
    },
    {
      title: "Social Media Marketing in Tamil",
      instructor: "Inymart Team",
      role: "Social Media Expert",
      rating: 5.0,
      students: 465,
      lessons: 78,
      price: 15000,
      originalPrice: 22000,
      image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400",
      badge: "POPULAR"
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-16">
          <div className="inline-block bg-emerald-100 text-emerald-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            LATEST COURSES
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
            Most Popular Courses
          </h2>
        </div>

        {/* Course Tabs */}
        <div ref={tabsRef} className="flex flex-wrap justify-center gap-4 mb-16">
          {tabs.map((tab, index) => (
            <div
              key={index}
              className={`course-tab px-8 py-4 rounded-full cursor-pointer transition-all duration-300 ${
                tab.active
                  ? 'bg-emerald-500 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-emerald-50 hover:text-emerald-600'
              }`}
            >
              <div className="text-center">
                <div className="font-semibold">{tab.name}</div>
                <div className="text-sm opacity-80">{tab.courses}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Courses Grid */}
        <div ref={coursesRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="course-card group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Course Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    course.badge === 'BESTSELLER' ? 'bg-orange-500 text-white' :
                    course.badge === 'NEW' ? 'bg-green-500 text-white' :
                    'bg-purple-500 text-white'
                  }`}>
                    {course.badge}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <button className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                    <span className="text-white">♡</span>
                  </button>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                {/* Rating */}
                <div className="flex items-center space-x-2 mb-3">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-sm font-semibold">({course.rating})</span>
                </div>

                {/* Instructor */}
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <span className="text-emerald-600 font-bold text-sm">
                      {course.instructor.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{course.instructor}</div>
                    <div className="text-xs text-gray-500">{course.role}</div>
                  </div>
                </div>

                {/* Course Title */}
                <h3 className="text-lg font-bold text-slate-800 mb-4 group-hover:text-emerald-600 transition-colors">
                  {course.title}
                </h3>

                {/* Course Stats */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.lessons} Lessons</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{course.students} Students</span>
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-slate-800">₹{course.price.toLocaleString()}</span>
                    <span className="text-sm text-gray-500 line-through ml-2">₹{course.originalPrice.toLocaleString()}</span>
                  </div>
                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
                    <ShoppingCart className="w-4 h-4" />
                    <span>Enroll</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-12 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
            View All Courses
          </button>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;