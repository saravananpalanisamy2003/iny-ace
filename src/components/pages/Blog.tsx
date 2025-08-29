import React from 'react';
import { Calendar, User, ArrowRight, Tag, Clock } from 'lucide-react';


const Blog: React.FC = () => {
  const featuredPost = {
    id: 1,
    title: "The Future of Digital Marketing: AI-Powered Strategies for 2025",
    excerpt: "Discover how artificial intelligence is revolutionizing digital marketing and learn the essential AI tools every marketer needs to master in 2025.",
    image: "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg",
    category: "AI Marketing",
    date: "January 15, 2025",
    author: "Inymart Team",
    readTime: "8 min read"
  };

  const blogPosts = [
    {
      id: 2,
      title: "SEO Mastery: Complete Guide to Ranking #1 on Google in 2025",
      excerpt: "Learn the latest SEO strategies and techniques that actually work. From keyword research to technical SEO, master everything you need to dominate search results.",
      image: "https://images.pexels.com/photos/3184311/pexels-photo-3184311.jpeg",
      category: "SEO",
      date: "January 12, 2025",
      author: "Priya Sharma",
      readTime: "12 min read"
    },
    {
      id: 3,
      title: "Social Media Marketing Trends That Will Dominate 2025",
      excerpt: "Stay ahead of the curve with the latest social media marketing trends. From short-form videos to AI-generated content, discover what's next.",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg",
      category: "Social Media",
      date: "January 10, 2025",
      author: "Karthik Raj",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Email Marketing Automation: Convert Leads into Customers",
      excerpt: "Build powerful email marketing funnels that convert. Learn advanced automation strategies to nurture leads and boost your ROI.",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg",
      category: "Email Marketing",
      date: "January 8, 2025",
      author: "Meera Krishnan",
      readTime: "10 min read"
    },
    {
      id: 5,
      title: "PPC Advertising: Maximize ROI with Smart Bidding Strategies",
      excerpt: "Master Google Ads and Facebook Ads with proven strategies. Learn how to optimize your campaigns for maximum return on investment.",
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg",
      category: "PPC",
      date: "January 5, 2025",
      author: "Rajesh Kumar",
      readTime: "9 min read"
    },
    {
      id: 6,
      title: "Content Marketing Strategy: Create Content That Converts",
      excerpt: "Develop a winning content marketing strategy that drives traffic and conversions. Learn how to create content your audience actually wants to read.",
      image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg",
      category: "Content Marketing",
      date: "January 3, 2025",
      author: "Anitha Devi",
      readTime: "7 min read"
    },
    {
      id: 7,
      title: "Digital Marketing Career Guide: From Beginner to Expert",
      excerpt: "Complete roadmap to building a successful digital marketing career. Learn the skills, certifications, and strategies you need to succeed.",
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg",
      category: "Career",
      date: "December 30, 2024",
      author: "Inymart Team",
      readTime: "15 min read"
    }
  ];

  const categories = [
    { name: "All", count: 25 },
    { name: "SEO", count: 8 },
    { name: "Social Media", count: 6 },
    { name: "PPC", count: 4 },
    { name: "Email Marketing", count: 3 },
    { name: "Content Marketing", count: 4 }
  ];

  return (
    <div className="min-h-screen bg-white">
      
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-black via-gray-900 to-orange-900 text-white py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
          <div className="absolute top-20 right-20 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-48 h-48 bg-orange-400/10 rounded-full blur-2xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center">
            <div className="inline-block bg-orange-500/20 backdrop-blur-sm px-6 py-2 rounded-full border border-orange-500/30 mb-8">
              <span className="text-orange-400 font-semibold text-sm">BLOG INSIGHTS</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold mb-8 leading-tight">
              Digital Marketing <span className="text-orange-500">Blog</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Stay updated with the latest trends, strategies, and insights in digital marketing
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="inline-block bg-orange-50 px-6 py-2 rounded-full border border-orange-200 mb-8">
            <span className="text-orange-500 font-semibold text-sm">FEATURED POST</span>
          </div>
          
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-20">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover min-h-[400px]"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    {featuredPost.category}
                  </span>
                </div>
              </div>
              
              <div className="p-12 flex flex-col justify-center">
                <div className="flex items-center space-x-6 text-sm text-gray-500 mb-6">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{featuredPost.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
                
                <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6 leading-tight">
                  {featuredPost.title}
                </h2>
                
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  {featuredPost.excerpt}
                </p>
                
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-2 w-fit">
                  <span>Read Full Article</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Content */}
            <div className="lg:w-2/3">
              <div className="inline-block bg-white px-6 py-2 rounded-full border border-orange-200 mb-8">
                <span className="text-orange-500 font-semibold text-sm">LATEST ARTICLES</span>
              </div>
              
              <div className="grid gap-8">
                {blogPosts.map((post) => (
                  <div key={post.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="relative overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                            {post.category}
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-8">
                        <div className="flex items-center space-x-4 text-xs text-gray-500 mb-4">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{post.date}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <User className="w-3 h-3" />
                            <span>{post.author}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                        
                        <h3 className="text-xl font-bold text-black mb-3 line-clamp-2 group-hover:text-orange-500 transition-colors">
                          {post.title}
                        </h3>
                        
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>
                        
                        <button className="flex items-center space-x-2 text-orange-500 font-semibold text-sm hover:text-orange-600 transition-colors">
                          <span>READ MORE</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="lg:w-1/3">
              <div className="sticky top-8 space-y-8">
                {/* Categories */}
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <h3 className="text-2xl font-bold text-black mb-6">Categories</h3>
                  <div className="space-y-3">
                    {categories.map((category, index) => (
                      <button
                        key={index}
                        className="flex items-center justify-between w-full p-3 rounded-xl hover:bg-orange-50 transition-colors text-left"
                      >
                        <span className="font-medium text-gray-700">{category.name}</span>
                        <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded-full text-xs font-semibold">
                          {category.count}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Newsletter Signup */}
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-8 rounded-2xl text-white">
                  <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
                  <p className="text-orange-100 mb-6">
                    Get the latest digital marketing insights delivered to your inbox weekly.
                  </p>
                  <div className="space-y-4">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="w-full px-4 py-3 rounded-xl bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-300"
                    />
                    <button className="w-full bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold transition-colors">
                      Subscribe Now
                    </button>
                  </div>
                </div>
                
                {/* Popular Tags */}
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <h3 className="text-2xl font-bold text-black mb-6">Popular Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Digital Marketing', 'SEO', 'Social Media', 'PPC', 'Content Marketing', 'Email Marketing', 'Analytics', 'Conversion'].map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 hover:bg-orange-100 text-gray-700 hover:text-orange-600 px-3 py-2 rounded-full text-sm font-medium cursor-pointer transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Blog;