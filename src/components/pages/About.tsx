import React from 'react';
import { CheckCircle, Users, Award, Globe, BookOpen, Target } from 'lucide-react';
import Header from '../Header';
import about from '../../assets/about.png';
import SectionAbout from '../sections/SectionAbout';
import Footer from '../Footer';
// import TestimonialsSection from '../sections/TestimonialsSection';
import CallToActionSection from '../sections/CallToAction';
import TestimonialsSection from '../sections/TestimonialsSection';

const About: React.FC = () => {
  const features = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Cutting-Edge Syllabus",
      description: "Master the latest trends in our digital marketing course in Trichy, updated regularly by industry experts."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Trainers",
      description: "Learn from certified professionals with 10+ years of experience in digital marketing."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Top Digital Marketing Course",
      description: "Gain skills in SEO, SEM, and social media marketing in just 12 weeks."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Flexible Learning",
      description: "Choose online or offline classes with personalized attention at our digital marketing training institute in Trichy."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "100% Placement Support",
      description: "Secure high-paying jobs with our dedicated career assistance."
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Learn in Tamil",
      description: "Understand complex concepts easily in your native language."
    }
  ];

  const skills = [
    "SEO Mastery: Optimize websites for top Google rankings with proven strategies",
    "Social Media Strategies: Create high-impact campaigns on platforms like Instagram and LinkedIn",
    "AI-Powered Marketing: Leverage advanced AI tools to drive results in 12 weeks",
    "Content Creation: Craft engaging content that converts visitors into customers",
    "Email Marketing: Build targeted campaigns to grow and retain audiences",
    "PPC Advertising: Run cost-effective pay-per-click ads for maximum ROI"
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative bg-black text-white pb-[60px]  overflow-hidden"  style={{
          backgroundImage: `url(${about})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}>
          <Header/>
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 pt-[320px]">
          <div className="text-center">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              About <span className="bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">
              Inymart Academy
            </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Trichy's most trusted digital marketing training institute with over 8 years of expertise in shaping successful careers
            </p>
          </div>
        </div>
      </section>
<SectionAbout/>
      {/* Main Content */}
      
      {/* <TestimonialsSection/> */}
      {/* <CallToActionSection/> */}
      <div className='mb-[70px]'></div>
    <Footer/>
    </div>
  );
};

export default About;
