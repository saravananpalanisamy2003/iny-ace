import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, ChevronRight, Share2, Search, TrendingUp, Heart, Users, Target, CheckCircle, BarChart, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { blogPosts } from '../data/blogPosts';
import BlogBanner from '../../assets/blog1.png';

const SmallBusinessDigitalMarketing: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50 font-sans text-gray-900">
            <Header />

            {/* Hero Section */}
            <section 
                className="bg-gray-900 text-white pt-40 pb-20 relative overflow-hidden"
                style={{ backgroundImage: `url(${BlogBanner})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
                <div className="absolute inset-0 bg-black/60 z-0"></div>
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-600 rounded-full blur-[120px] opacity-20 translate-x-1/2 -translate-y-1/2 z-0"></div>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="inline-block px-4 py-1.5 bg-orange-500 text-white rounded-full text-sm font-semibold mb-6 shadow-md">
                        Small Business
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white tracking-tight leading-tight">
                        How Small Businesses Can Compete with Big Brands Using Digital Marketing
                    </h1>
                    <div className="flex items-center justify-center space-x-4 text-sm text-gray-200 mt-8">
                        <span className="font-semibold text-orange-400">By Inymart Expert</span>
                        <span className="opacity-50">•</span>
                        <span>June 09, 2026</span>
                        <span className="opacity-50">•</span>
                        <span>5 min read</span>
                    </div>
                </div>
            </section>

            {/* Main Layout */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                    
                    {/* Main Article Content */}
                    <main className="lg:col-span-3">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }} 
                            animate={{ opacity: 1, y: 0 }} 
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="bg-white rounded-[2rem] p-6 sm:p-10 shadow-2xl"
                        >
                            <article className="prose prose-lg max-w-none text-justify text-gray-700 prose-p:text-justify">
                                <div className="bg-gray-50 rounded-[2rem] p-8 md:p-12 shadow-sm border border-gray-100 mb-10 text-left">
                                    <h3 className="text-xl font-bold text-gray-900 mt-0 mb-3">Quick Summary</h3>
                                    <p className="m-0 text-gray-700 text-justify leading-relaxed">
                                        Many small businesses believe they cannot compete with large brands because of limited budgets and resources. However, digital marketing has changed the rules of competition. With the right strategies, small businesses can attract customers, build trust, and establish a strong online presence. From SEO and content marketing to social media and paid advertising, digital marketing gives small businesses the tools they need to stand out and grow sustainably.
                                    </p>
                                </div>

                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    In today's digital-first world, customers no longer choose a business simply because it is the biggest or most well-known. Instead, they choose brands that provide value, solve problems, and connect with them effectively online. This shift has created incredible opportunities for small businesses to compete with industry giants.
                                </p>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Digital marketing has become one of the most powerful tools for business growth. By leveraging the right digital strategies, small businesses can reach their ideal audience, generate quality leads, and build lasting customer relationships without requiring massive marketing budgets.
                                </p>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    For entrepreneurs, business owners, and aspiring marketers, understanding these strategies is essential for long-term success. Training programs that focus on practical digital marketing skills, live projects, and current industry trends help individuals and businesses stay competitive in the evolving digital landscape.
                                </p>

                                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Why Small Businesses Have a Competitive Advantage</h2>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Many people assume large brands automatically have the upper hand. While they may have bigger budgets, small businesses often have advantages that large corporations struggle to match.
                                </p>
                                <ul className="space-y-2 mt-4 mb-8">
                                    <li className="flex items-center"><CheckCircle className="w-5 h-5 text-orange-500 mr-3" /> Faster decision-making</li>
                                    <li className="flex items-center"><CheckCircle className="w-5 h-5 text-orange-500 mr-3" /> Personalized customer service</li>
                                    <li className="flex items-center"><CheckCircle className="w-5 h-5 text-orange-500 mr-3" /> Stronger local connections</li>
                                    <li className="flex items-center"><CheckCircle className="w-5 h-5 text-orange-500 mr-3" /> Greater flexibility</li>
                                    <li className="flex items-center"><CheckCircle className="w-5 h-5 text-orange-500 mr-3" /> More authentic brand communication</li>
                                </ul>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    When combined with effective digital marketing, these strengths can help small businesses create meaningful customer experiences and build loyal communities.
                                </p>

                                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Focus on Local SEO</h2>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    One of the most effective ways for small businesses to compete is through Local SEO. When customers search for services or products in their area, businesses that appear in local search results often receive the highest-quality leads.
                                </p>
                                <p className="font-semibold text-gray-900 mt-6 text-justify">To improve local visibility:</p>
                                <ul className="list-disc pl-6 mb-8">
                                    <li>Optimize your Google Business Profile</li>
                                    <li>Use location-specific keywords</li>
                                    <li>Collect customer reviews</li>
                                    <li>Create local content</li>
                                    <li>Maintain accurate business information across platforms</li>
                                </ul>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Local SEO helps businesses attract customers who are actively searching for solutions nearby.
                                </p>

                                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Build Authority Through Content Marketing</h2>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Content marketing allows small businesses to educate their audience while building trust. Useful content includes:
                                </p>
                                <ul className="list-disc pl-6 mb-8">
                                    <li>Blog articles</li>
                                    <li>How-to guides</li>
                                    <li>Industry insights</li>
                                    <li>Case studies</li>
                                    <li>Educational videos</li>
                                </ul>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Instead of directly selling, content marketing focuses on solving customer problems. Over time, this positions the business as a trusted authority in its niche. Businesses that consistently publish valuable content often achieve better search engine rankings and stronger customer engagement.
                                </p>

                                <img 
                                    src="src/assets/Picture2.png" 
                                    alt="Local SEO and content marketing infographic for small business growth." 
                                    className="w-full h-[400px] object-cover rounded-2xl my-10"
                                />

                                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Use Social Media to Create Meaningful Connections</h2>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Large brands often struggle to create personal relationships with customers. Small businesses can use this opportunity to build stronger engagement through social media.
                                </p>
                                <p className="font-semibold text-gray-900 mt-6 text-justify">Effective social media strategies include:</p>
                                <ul className="list-disc pl-6 mb-8">
                                    <li>Sharing educational content</li>
                                    <li>Posting customer success stories</li>
                                    <li>Responding quickly to comments</li>
                                    <li>Hosting live sessions</li>
                                    <li>Creating short-form video content</li>
                                </ul>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Social media platforms allow businesses to showcase their personality and connect directly with their audience in ways traditional advertising cannot.
                                </p>

                                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Invest in Search Engine Optimization (SEO)</h2>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    SEO helps businesses appear in search engine results when potential customers are looking for products or services.
                                </p>
                                <p className="font-semibold text-gray-900 mt-6 text-justify">Benefits of SEO include:</p>
                                <ul className="list-disc pl-6 mb-8">
                                    <li>Increased website traffic</li>
                                    <li>Better online visibility</li>
                                    <li>Higher credibility</li>
                                    <li>Long-term lead generation</li>
                                    <li>Improved conversion opportunities</li>
                                </ul>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Unlike paid advertising, SEO continues to deliver value over time, making it a cost-effective strategy for small businesses.
                                </p>

                                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Run Highly Targeted Advertising Campaigns</h2>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Digital advertising allows businesses to compete without spending huge amounts of money. Platforms such as Google Ads, Facebook Ads, Instagram Ads, LinkedIn Ads, and YouTube Ads offer advanced targeting options that help businesses reach specific audiences based on interests, demographics, location, and behavior.
                                </p>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    This ensures marketing budgets are used efficiently while maximizing return on investment.
                                </p>

                                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Build Trust Through Reviews and Testimonials</h2>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Customer trust plays a major role in purchasing decisions. Positive reviews help businesses improve credibility, increase conversions, enhance local SEO performance, and build brand reputation.
                                </p>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Encouraging satisfied customers to leave reviews can significantly influence future buying decisions.
                                </p>

                                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Leverage Email Marketing</h2>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Email marketing remains one of the highest-performing digital marketing channels. Businesses can use email campaigns to:
                                </p>
                                <ul className="list-disc pl-6 mb-8">
                                    <li>Nurture leads</li>
                                    <li>Share valuable content</li>
                                    <li>Promote products and services</li>
                                    <li>Increase repeat purchases</li>
                                    <li>Build long-term customer relationships</li>
                                </ul>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Personalized email communication helps businesses stay connected with customers and improve retention rates.
                                </p>

                                <img 
                                    src="src/assets/Picture3.png" 
                                    alt="SEO, digital advertising, customer reviews, and email marketing infographic for small business growth." 
                                    className="w-full h-64 md:h-[400px] object-cover rounded-2xl my-10"
                                />

                                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Learn and Adapt to New Digital Trends</h2>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Digital marketing evolves rapidly. Businesses that continuously update their knowledge and skills often outperform competitors.
                                </p>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Practical digital marketing training that includes SEO, social media marketing, content marketing, paid advertising, analytics, and live project experience can help professionals and business owners stay ahead of industry changes. Many modern training programs emphasize hands-on learning and real-world applications to prepare learners for today's competitive market.
                                </p>

                                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Measure Performance and Improve</h2>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Successful digital marketing relies on data-driven decisions. Businesses should regularly monitor:
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
                                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center text-sm md:text-base"><BarChart className="w-5 h-5 text-orange-500 mr-3 flex-shrink-0" /> Website traffic</div>
                                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center text-sm md:text-base"><Search className="w-5 h-5 text-orange-500 mr-3 flex-shrink-0" /> Search rankings</div>
                                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center text-sm md:text-base"><Target className="w-5 h-5 text-orange-500 mr-3 flex-shrink-0" /> Lead generation</div>
                                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center text-sm md:text-base"><TrendingUp className="w-5 h-5 text-orange-500 mr-3 flex-shrink-0" /> Conversion rates</div>
                                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center text-sm md:text-base"><Users className="w-5 h-5 text-orange-500 mr-3 flex-shrink-0" /> Social media engagement</div>
                                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center text-sm md:text-base"><FileText className="w-5 h-5 text-orange-500 mr-3 flex-shrink-0" /> Advertising performance</div>
                                </div>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Tracking these metrics helps identify what works and where improvements are needed.
                                </p>

                                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Conclusion</h2>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    Competing with big brands is no longer about having the largest marketing budget. Through strategic use of SEO, content marketing, social media marketing, email marketing, local SEO, and targeted advertising, small businesses can build strong online visibility and attract loyal customers.
                                </p>
                                <p className="text-justify text-gray-700 mt-4 leading-relaxed">
                                    The businesses that succeed are those that continuously learn, adapt, and focus on delivering value to their audience. By mastering digital marketing and implementing proven strategies, small businesses can successfully compete with larger competitors and achieve sustainable growth in today's digital economy.
                                </p>

                                <div className="mt-16 pt-10 border-t border-gray-200">
                                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-left">Frequently Asked Questions</h2>
                                    <div className="space-y-6">
                                        <div>
                                            <h4 className="text-lg font-bold text-gray-900">Can small businesses really compete with big brands online?</h4>
                                            <p className="text-gray-700 mt-2 text-justify">Yes. Digital marketing allows small businesses to target specific audiences, build personal relationships, and create highly relevant customer experiences.</p>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-gray-900">Which digital marketing strategy is most effective for small businesses?</h4>
                                            <p className="text-gray-700 mt-2 text-justify">SEO, content marketing, social media marketing, and local SEO are among the most effective long-term strategies.</p>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-gray-900">Why is SEO important for small businesses?</h4>
                                            <p className="text-gray-700 mt-2 text-justify">SEO improves visibility in search engines, attracts organic traffic, and generates leads without relying entirely on paid advertising.</p>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-gray-900">How can social media help small businesses grow?</h4>
                                            <p className="text-gray-700 mt-2">Social media increases brand awareness, improves customer engagement, and helps businesses build stronger relationships with their audience.</p>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-gray-900">Why should business owners learn digital marketing?</h4>
                                            <p className="text-gray-700 mt-2">Understanding digital marketing helps business owners make better marketing decisions, generate more leads, and grow their businesses effectively in a digital-first world.</p>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        </motion.div>
                    </main>

                    {/* Sidebar Column */}
                    <aside className="lg:col-span-1 lg:sticky lg:top-32 lg:self-start space-y-10">
                        {/* Table of Contents */}
                        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] mb-6">Table of Contents</h3>
                            <ul className="space-y-4">
                                <li><a href="#" className="flex items-center text-gray-600 hover:text-orange-500 transition-colors text-sm font-medium"><ChevronRight className="w-4 h-4 mr-1 text-gray-300" /> Why Small Businesses Have an Advantage</a></li>
                                <li><a href="#" className="flex items-center text-gray-600 hover:text-orange-500 transition-colors text-sm font-medium"><ChevronRight className="w-4 h-4 mr-1 text-gray-300" /> Focus on Local SEO</a></li>
                                <li><a href="#" className="flex items-center text-gray-600 hover:text-orange-500 transition-colors text-sm font-medium"><ChevronRight className="w-4 h-4 mr-1 text-gray-300" /> Content Marketing Strategy</a></li>
                                <li><a href="#" className="flex items-center text-gray-600 hover:text-orange-500 transition-colors text-sm font-medium"><ChevronRight className="w-4 h-4 mr-1 text-gray-300" /> Social Media Connections</a></li>
                                <li><a href="#" className="flex items-center text-gray-600 hover:text-orange-500 transition-colors text-sm font-medium"><ChevronRight className="w-4 h-4 mr-1 text-gray-300" /> Digital Advertising</a></li>
                                <li><a href="#" className="flex items-center text-gray-600 hover:text-orange-500 transition-colors text-sm font-medium"><ChevronRight className="w-4 h-4 mr-1 text-gray-300" /> Customer Trust & Reviews</a></li>
                                <li><a href="#" className="flex items-center text-gray-600 hover:text-orange-500 transition-colors text-sm font-medium"><ChevronRight className="w-4 h-4 mr-1 text-gray-300" /> Email Marketing</a></li>
                                <li><a href="#" className="flex items-center text-gray-600 hover:text-orange-500 transition-colors text-sm font-medium"><ChevronRight className="w-4 h-4 mr-1 text-gray-300" /> Measure Performance</a></li>
                            </ul>
                        </div>

                        {/* More Articles Section */}
                        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] mb-6">More Articles</h3>
                            <div className="space-y-6">
                                {/* Hardcoded mock post 1 */}
                                <Link to="#" className="flex items-start group">
                                    <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 mr-4 shadow-sm border border-gray-100">
                                        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80" alt="Maximizing Productivity" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    </div>
                                    <div className="flex-grow pt-1">
                                        <div className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider mb-2 border border-emerald-200 text-emerald-700 bg-emerald-50/50">
                                            Productivity
                                        </div>
                                        <h4 className="text-sm font-bold text-slate-800 leading-tight mb-1.5 group-hover:text-orange-500 transition-colors line-clamp-2">
                                            Maximizing Productivity in Soundproof Private Cabins
                                        </h4>
                                        <p className="text-xs text-slate-400 font-medium">4 min read</p>
                                    </div>
                                </Link>

                                {/* Hardcoded mock post 2 */}
                                <Link to="#" className="flex items-start group">
                                    <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 mr-4 shadow-sm border border-gray-100">
                                        <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=400&q=80" alt="Virtual Offices" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    </div>
                                    <div className="flex-grow pt-1">
                                        <div className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider mb-2 border border-purple-200 text-purple-700 bg-purple-50/50">
                                            Business
                                        </div>
                                        <h4 className="text-sm font-bold text-slate-800 leading-tight mb-1.5 group-hover:text-orange-500 transition-colors line-clamp-2">
                                            Why Virtual Offices are Essential for Modern...
                                        </h4>
                                        <p className="text-xs text-slate-400 font-medium">3 min read</p>
                                    </div>
                                </Link>
                            </div>
                        </div>

                        {/* Call to Action Section */}
                        <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] p-8 rounded-3xl shadow-xl text-center relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500 rounded-full blur-[60px] opacity-30"></div>
                            <h3 className="text-2xl font-bold text-white mb-4 relative z-10">
                                100% Placement Guaranteed!
                            </h3>
                            <p className="text-gray-300 mb-6 relative z-10">
                                Secure your career with our free demo class today! Limited seats available.
                            </p>
                            <a href="https://www.inymartacademy.com" target="_blank" rel="noopener noreferrer" className="block w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-full hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 relative z-10">
                                Book Your Free Demo 🚀
                            </a>
                        </div>
                    </aside>
                </div>
            </div>
            
            <Footer />
        </div>
    );
};

export default SmallBusinessDigitalMarketing;
