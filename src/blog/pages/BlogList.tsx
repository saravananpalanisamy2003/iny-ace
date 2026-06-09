import React from 'react';
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import BlogBanner from '../../assets/blog1.png';

const BlogList: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section 
          className="bg-gray-900 text-white pt-40 pb-32 relative overflow-hidden"
          style={{ backgroundImage: `url(${BlogBanner})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="absolute inset-0 bg-black/60 z-0"></div>
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-600 rounded-full blur-[100px] opacity-30 translate-x-1/2 -translate-y-1/2 z-0"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-600 rounded-full blur-[100px] opacity-30 -translate-x-1/2 translate-y-1/2 z-0"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-block px-4 py-1.5 bg-orange-500 text-white rounded-full text-sm font-semibold mb-6 shadow-md">
              Latest Insights
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight drop-shadow-md">
              Stories & Insights from <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">Inymart</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-4 leading-relaxed drop-shadow-sm">
              Trends, comprehensive guides, and success stories to fast-track your career in the digital ecosystem.
            </p>
            <div className="text-xs text-gray-400 tracking-widest uppercase font-bold mt-8">
              Discovered {blogPosts.length} Articles
            </div>
          </div>
        </section>

        {/* Blog Grid Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-20 -mt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div 
                key={post.id} 
                className="bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border border-gray-100 flex flex-col h-full"
              >
                {/* Image Container */}
                <div className="relative h-64 w-full overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="object-cover w-full h-full transform object-center group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-orange-600 shadow-sm">
                    {post.category}
                  </div>
                </div>

                {/* Content Container */}
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center text-xs text-gray-500 mb-4 space-x-4">
                    <span className="flex items-center">
                      <Calendar className="h-3.5 w-3.5 mr-1.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center">
                      <Clock className="h-3.5 w-3.5 mr-1.5" />
                      {post.readTime}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors leading-tight">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 flex-grow leading-relaxed line-clamp-3">
                    {post.description}
                  </p>
                  
                  {/* Footer (Author & Read More) */}
                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                        <User className="h-4.5 w-4.5" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">
                        By {post.author}
                      </span>
                    </div>
                    <Link 
                      to={post.href} 
                      className="flex items-center text-orange-500 font-bold text-sm hover:text-red-600 hover:underline transition-colors"
                    >
                      Read Article <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BlogList;
