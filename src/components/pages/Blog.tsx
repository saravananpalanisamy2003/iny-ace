import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BarChart3, TrendingUp, Briefcase, DollarSign, Zap, CheckCircle, XCircle, Users, BookOpen, Clock, Lightbulb, MapPin, Mail, Phone, Sun, Code, MessageSquare, Shield, Globe, TrendingDown } from 'lucide-react';
import Footer from '../Footer';
import Header from '../Header';
import Blogbg from '../../assets/blog-bg.png';
// Color constants
const DM_DARK_BG = '#0A0A12';
const DM_TEXT_LIGHT = '#F5F5F7';
const DM_LAVA_START = '#e23c00ff';
const DM_GOLDEN_END = '#d09c01ff';
const DM_CARD_BG = 'rgba(28, 28, 42, 0.8)';
const DM_ACCENT_GLOW = 'rgba(255, 193, 7, 0.25)';
const DM_LAVA_GLOW = 'rgba(255, 69, 0, 0.25)';
const DM_CODE_BG = 'rgba(40, 40, 60, 0.7)';

// LavaText Component
const LavaText: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className = '' }) => (
    <span
        style={{ backgroundImage: `linear-gradient(135deg, ${DM_LAVA_START}, ${DM_GOLDEN_END})` }}
        className={`text-transparent bg-clip-text font-extrabold ${className}`}
    >
        {children}
    </span>
);

// LavaButton Component
const LavaButton: React.FC<{ children: React.ReactNode, className?: string, href: string, isOutline?: boolean }> = ({ children, className = '', href, isOutline = false }) => (
    <motion.a
        href={href}
        style={{
            background: isOutline ? 'transparent' : `linear-gradient(135deg, ${DM_LAVA_START} 0%, ${DM_GOLDEN_END} 100%)`,
            color: isOutline ? DM_GOLDEN_END : DM_DARK_BG,
            boxShadow: isOutline ? `0 0 10px ${DM_ACCENT_GLOW}` : `0 4px 20px ${DM_LAVA_GLOW}`,
            border: `2px solid ${isOutline ? DM_ACCENT_GLOW : 'transparent'}`,
        }}
        className={`inline-flex items-center justify-center px-8 py-3 font-semibold text-lg rounded-xl transition-all duration-300 ${className}`}
        whileHover={{
            scale: 1.05,
            boxShadow: `0 6px 25px ${DM_LAVA_GLOW}, 0 0 30px ${DM_ACCENT_GLOW}`,
        }}
        whileTap={{ scale: 0.95 }}
    >
        {children}
    </motion.a>
);

// SidebarSection Component
const SidebarSection: React.FC<{ title: string, children: React.ReactNode, className?: string }> = ({ title, children, className = '' }) => (
    <motion.div
        style={{
            background: `rgba(28, 28, 42, 0.6)`,
            boxShadow: `0 4px 30px rgba(0,0,0,0.5), 0 0 10px ${DM_ACCENT_GLOW} inset`,
            border: `1px solid ${DM_ACCENT_GLOW}`,
            backdropFilter: 'blur(12px)',
        }}
        className={`p-6 lg:p-8 rounded-2xl mb-8 ${className}`}
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
    >
        <h3 style={{ color: DM_GOLDEN_END, borderBottom: `2px solid ${DM_LAVA_GLOW}` }} className="text-xl lg:text-2xl font-semibold pb-3 mb-6 tracking-wide">
            {title}
        </h3>
        {children}
    </motion.div>
);

// ContentCard Component
const ContentCard: React.FC<{ children: React.ReactNode, className?: string, isHighlight?: boolean }> = ({ children, className = '', isHighlight = false }) => (
    <motion.div
        style={{
            background: `rgba(28, 28, 42, 0.6)`,
            boxShadow: isHighlight ? `0 0 30px ${DM_LAVA_GLOW}` : `0 4px 15px rgba(0,0,0,0.5)`,
            border: isHighlight ? `2px solid ${DM_LAVA_START}` : `1px solid ${DM_LAVA_GLOW}`,
            backdropFilter: 'blur(12px)',
        }}
        className={`p-8 rounded-xl transition-all duration-300 ${className}`}
        whileHover={{ scale: 1.02, boxShadow: `0 6px 25px rgba(0,0,0,0.6), 0 0 30px ${DM_LAVA_GLOW}` }}
    >
        {children}
    </motion.div>
);

// AnimatedSection Component
const AnimatedSection: React.FC<{ children: React.ReactNode, delay?: number, id: string, className?: string }> = ({ children, delay = 0, id, className = '' }) => (
    <motion.div
        id={id}
        className={className}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay, ease: [0.4, 0, 0.2, 1] }}
    >
        {children}
    </motion.div>
);

// Data for Sidebar
const recentPosts = [
    { title: 'The Power of Storytelling: How to Make Your Brand\'s Voice...', date: 'Oct 13, 2025', icon: '📖' },
    { title: 'Mastering Content Calendars: A Guide to Consistent Strat...', date: 'Oct 12, 2025', icon: '📅' },
    { title: 'Social Media Trends for 2025: What to Watch and How to...', date: 'Oct 21, 2025', icon: '📱' },
    { title: 'Creating a Visual Identity: Tips for Aesthetic & Brand Consi...', date: 'Oct 19, 2025', icon: '🎨' },
];

// Data for Career Levels
const careerLevels = [
    {
        level: 'Entry-Level (0-2 years)',
        roles: 'Executive, SEO Analyst, Content Writer, SMM Coordinator',
        icon: <TrendingDown className="w-8 h-8" />,
        color: 'text-gray-400',
    },
    {
        level: 'Mid-Level (2-5 years)',
        roles: 'SEO Manager, PPC Specialist, Social Media Manager',
        icon: <TrendingUp className="w-8 h-8" />,
        color: 'text-yellow-500',
    },
    {
        level: 'Senior-Level (5+ years)',
        roles: 'Digital Marketing Manager, Head of Growth, CMO',
        icon: <Zap className="w-8 h-8" />,
        color: 'text-red-500',
    },
    {
        level: 'Freelance Opportunities',
        roles: 'Consultant, Specialist (High Monthly Income)',
        icon: <Globe className="w-8 h-8" />,
        color: 'text-green-500',
    },
];

// Main Component
const DigitalMarketingBlogPage: React.FC = () => {
    return (
        <div style={{ backgroundColor: DM_DARK_BG, color: DM_TEXT_LIGHT }} className="min-h-screen antialiased relative overflow-hidden">
            {/* Subtle Background Patterns */}
            <div className="absolute inset-0 z-0 opacity-10" style={{ background: `radial-gradient(circle at top left, ${DM_LAVA_START}1A 0%, transparent 30%)` }}></div>
            <div className="absolute inset-0 z-0 opacity-40" style={{ background: `radial-gradient(circle at bottom right, ${DM_GOLDEN_END}1A 0%, transparent 30%)` }}></div>

            {/* Top Header */}
            <div
                style={{
                    background: `linear-gradient(135deg, red, red)`,
                    color: DM_DARK_BG,
                    borderBottom: `2px solid ${DM_ACCENT_GLOW}`,
                }}
                className="w-full py-4 text-center z-20 fixed top-0"
            >
                <h1 className="text-lg sm:text-md font-bold text-white tracking-tight">
                    Introducing new digital marketing mastery
                </h1>
            </div>

            {/* Hero Section with Header */}
            <motion.header
                style={{
                    background: `rgba(28, 28, 42, 0.03)`,
                    backdropFilter: 'blur(12px)',
                    minHeight: '100vh',
                    width: '100vw',
                    margin: 0,
                    padding: 0,
                }}
                className="relative z-10 text-center flex flex-col items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
            >
                <div className="w-full">
                    <Header />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-8 md:pt-60 w-full">
                   <img
                   style={{
                    backgroundRepeat:`no-repeat`,
                }}
                        src={Blogbg}
                        alt="Digital Marketing Hero"
                        className="absolute z-[-1] inset-0 w-full h-full object-cover opacity-50"
                    />
                    <motion.h1
                        className="text-4xl sm:text-5xl md:text-6xl  mt-6 font-semibold mb-6 tracking-tight leading-tight"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <LavaText className="text-5xl md:text-5xl opacity-100">Complete Guide to Digital Marketing in 2025</LavaText>
                    </motion.h1>
                    <p className="max-w-4xl mx-auto text-lg sm:text-xl opacity-100 mb-6 leading-relaxed font-light  ">
                        Master AI-powered personalization, SEO, content marketing, and fast-track your career with expert insights and 100% placement support.
                    </p>
                    <div className="flex justify-center space-x-6">
                        <LavaButton href="#main-content">Explore Guide <Sparkles className="w-5 h-5 ml-2" /></LavaButton>
                        <LavaButton href="#contact" isOutline={true}>Book Free Demo</LavaButton>
                    </div>
                   
                </div>
            </motion.header>

            {/* Main Content Layout */}
            <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 relative z-10">
                <div id="main-content" className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                    {/* Main Article Column */}
                    <main className="lg:col-span-3">
                        {/* Quick Answer (Section 0) */}
                        <AnimatedSection id="quick-answer" delay={0.1}>
                            <ContentCard className="mb-12 border-l-8" style={{ borderColor: DM_LAVA_START }}>
                                <h2 style={{ color: DM_GOLDEN_END }} className="text-3xl font-semibold mb-6 flex items-center">
                                    <Lightbulb className="w-7 h-7 mr-3" /> Quick Answer: Your Digital Marketing Blueprint
                                </h2>
                                <p className="text-lg leading-relaxed opacity-90  ">
                                    Digital marketing promotes products or brands through online channels like search engines, social media, email, and websites. In 2025, it includes SEO, content marketing, social media, PPC, and AI-powered personalization. Whether you're exploring career options or looking to upskill, this guide covers fundamentals to advanced strategies—and how quality training with placement support can fast-track your success.
                                </p>
                                <img
                                    src="https://images.pexels.com/photos/3194521/pexels-photo-3194521.jpeg"
                                    alt="Digital Marketing Overview"
                                    className="w-full h-48 object-cover rounded-lg mt-6"
                                />
                            </ContentCard>
                        </AnimatedSection>

                        {/* What is Digital Marketing? (Section 1) */}
                        <AnimatedSection id="section-0" delay={0.3}>
                            <section className="mb-16" style={{ background: `rgba(10, 10, 18, 0.6)`, backdropFilter: 'blur(12px)', borderRadius: '1rem', padding: '2rem' }}>
                                <h2 className="text-4xl font-semibold mb-8 flex items-center pt-4">
                                    <BarChart3 className="w-8 h-8 mr-3" style={{ color: DM_GOLDEN_END }} /> What is Digital Marketing?
                                </h2>
                                <p className="mb-6 text-lg leading-relaxed opacity-90  ">
                                    Digital marketing is the strategic use of internet-based platforms to connect with customers, build brand awareness, and drive business growth. Unlike traditional marketing that relies on print ads or TV commercials, digital marketing leverages online channels where people spend most of their time today.
                                </p>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <ContentCard className="p-6">
                                        <h4 style={{ color: DM_LAVA_START }} className="text-2xl font-semibold mb-5">
                                            Core Digital Primitives:
                                        </h4>
                                        <ul className="list-none space-y-4 text-lg  ">
                                            <li className="flex items-center"><span style={{ color: DM_GOLDEN_END }} className="mr-4 text-2xl">⚡</span>Search engine visibility and optimization</li>
                                            <li className="flex items-center"><span style={{ color: DM_GOLDEN_END }} className="mr-4 text-2xl">💡</span>Data-driven decision making</li>
                                            <li className="flex items-center"><span style={{ color: DM_GOLDEN_END }} className="mr-4 text-2xl">💬</span>Two-way customer communication</li>
                                            <li className="flex items-center"><span style={{ color: DM_GOLDEN_END }} className="mr-4 text-2xl">👤</span>Personalized user experiences</li>
                                            <li className="flex items-center"><span style={{ color: DM_GOLDEN_END }} className="mr-4 text-2xl">📈</span>Measurable ROI on campaigns</li>
                                        </ul>
                                    </ContentCard>
                                    <img
                                        src="https://images.pexels.com/photos/927451/pexels-photo-927451.jpeg"
                                        alt="Digital Marketing Channels"
                                        className="w-full h-64 object-cover rounded-lg"
                                    />
                                </div>
                            </section>
                        </AnimatedSection>

                        {/* Why Digital Marketing Matters in 2025 (Section 2) */}
                        <AnimatedSection id="section-1" delay={0.4}>
                            <section className="mb-16" style={{ background: `rgba(28, 28, 42, 0.6)`, backdropFilter: 'blur(12px)', borderRadius: '1rem', padding: '2rem' }}>
                                <h2 className="text-4xl font-semibold mb-8 flex items-center pt-4">
                                    <TrendingUp className="w-8 h-8 mr-3" style={{ color: DM_GOLDEN_END }} /> Why Digital Marketing Matters in 2025
                                </h2>
                                <p className="mb-8 text-lg leading-relaxed opacity-90  ">
                                    Over 5.4 billion people are now active internet users. Your customers are online, researching products, reading reviews, and making purchase decisions through digital channels.
                                </p>
                                <div className="grid md:grid-cols-2 gap-6">
                                    {[
                                        { title: 'Cost-Effective', desc: 'Small businesses compete with giants using targeted campaigns at a fraction of traditional ad costs.', icon: <DollarSign className="w-6 h-6" style={{ color: DM_LAVA_START }} /> },
                                        { title: 'Measurable Results', desc: 'Detailed analytics show exactly who viewed, clicked, and converted on your campaigns. Zero guesswork.', icon: <BarChart3 className="w-6 h-6" style={{ color: DM_LAVA_START }} /> },
                                        { title: 'Precise Targeting', desc: 'Reach 25-34-year-old fitness enthusiasts in Madurai through demographic and behavior-based filters.', icon: <Users className="w-6 h-6" style={{ color: DM_LAVA_START }} /> },
                                        { title: 'High-Demand Career', desc: 'Businesses invest 60-70% of budgets digitally, driving a constant, premium demand for skilled professionals.', icon: <Briefcase className="w-6 h-6" style={{ color: DM_LAVA_START }} /> },
                                    ].map((point, index) => (
                                        <ContentCard key={index} className="p-6">
                                            <div className="flex items-center mb-3">
                                                <div className="p-2 rounded-full" style={{ background: DM_CODE_BG }}>{point.icon}</div>
                                                <strong style={{ color: DM_GOLDEN_END }} className="text-xl font-semibold ml-4">{point.title}</strong>
                                            </div>
                                            <p className="text-base opacity-90 mt-2  ">{point.desc}</p>
                                        </ContentCard>
                                    ))}
                                </div>
                                <img
                                    src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg"
                                    alt="Digital Marketing Impact"
                                    className="w-full h-48 object-cover rounded-lg mt-6"
                                />
                            </section>
                        </AnimatedSection>

                        {/* Types of Digital Marketing (Section 3) */}
                        <AnimatedSection id="section-2" delay={0.5}>
                            <section className="mb-16" style={{ background: `rgba(40, 40, 60, 0.6)`, backdropFilter: 'blur(12px)', borderRadius: '1rem', padding: '2rem' }}>
                                <h2 className="text-4xl font-semibold mb-8 flex items-center pt-4">
                                    <Zap className="w-8 h-8 mr-3" style={{ color: DM_GOLDEN_END }} /> Core Disciplines of Digital Marketing
                                </h2>
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {[
                                        { title: 'SEO & SEM', detail: 'Optimizes websites for higher organic search rankings. Essential for storefront visibility.', image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg' },
                                        { title: 'PPC Advertising', detail: 'Paid ads for instant results. Ideal for promotions and quick product launches.', image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg' },
                                        { title: 'Social Media', detail: 'Build communities and drive influence on platforms like Instagram, LinkedIn, and YouTube.', image: 'https://images.pexels.com/photos/158826/structure-light-led-movement-158826.jpeg' },
                                        { title: 'Content Strategy', detail: 'Creating valuable blogs, videos, and eBooks to attract, engage, and build brand trust.', image: 'https://images.pexels.com/photos/3194521/pexels-photo-3194521.jpeg' },
                                        { title: 'Email Automation', detail: 'Targeted messages to nurture leads and drive conversions ($42 ROI per $1 spent).', image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg' },
                                        { title: 'Video & Visuals', detail: 'High-impact content for YouTube and TikTok, generating 1200% more shares.', image: 'https://images.pexels.com/photos/3082341/pexels-photo-3082341.jpeg' },
                                    ].map((item, index) => (
                                        <ContentCard key={index} className="p-0 overflow-hidden rounded-xl">
                                            <img src={item.image} alt={item.title} className="w-full h-40 object-cover transition-transform duration-500 hover:scale-105" />
                                            <div className="p-6">
                                                <h4 style={{ color: DM_LAVA_START }} className="text-xl font-semibold mb-3">{item.title}</h4>
                                                <p className="text-base opacity-90  ">{item.detail}</p>
                                            </div>
                                        </ContentCard>
                                    ))}
                                </div>
                            </section>
                        </AnimatedSection>

                        {/* How to Start Your Digital Marketing Journey (Section 4) */}
                        <AnimatedSection id="section-3" delay={0.6}>
                            <section className="mb-16" style={{ background: `rgba(28, 28, 42, 0.6)`, backdropFilter: 'blur(12px)', borderRadius: '1rem', padding: '2rem' }}>
                                <h2 className="text-4xl font-semibold mb-8 flex items-center pt-4">
                                    <BookOpen className="w-8 h-8 mr-3" style={{ color: DM_GOLDEN_END }} /> How to Start Your Digital Marketing Journey
                                </h2>
                                <h3 style={{ color: DM_LAVA_START }} className="text-2xl font-semibold mb-6 mt-8">
                                    Step 1: Choose Your Learning Velocity
                                </h3>
                                <div className="grid md:grid-cols-3 gap-6">
                                    {[
                                        { title: 'Self-Learning (6-12 mos)', desc: 'Cost-effective but slow, lacks mentorship, and zero job placement support.', icon: <Clock className="w-10 h-10 mx-auto" />, highlight: false },
                                        { title: 'Online Courses (3-6 mos)', desc: 'Structured basics, but lacks crucial hands-on projects and career guidance.', icon: <BookOpen className="w-10 h-10 mx-auto" />, highlight: false },
                                        { title: 'Pro Training + Placement (3-4 mos)', desc: 'The Fast Track: Comprehensive, live projects, mentorship, and guaranteed job placement.', icon: <Zap className="w-10 h-10 mx-auto" />, highlight: true },
                                    ].map((item, index) => (
                                        <ContentCard key={index} className="p-6 text-center" isHighlight={item.highlight}>
                                            <div style={{ color: item.highlight ? DM_LAVA_START : DM_GOLDEN_END }} className="mb-3">{item.icon}</div>
                                            <p style={{ color: item.highlight ? DM_LAVA_START : DM_GOLDEN_END }} className="font-semibold text-xl mb-3">{item.title}</p>
                                            <p className="text-base opacity-80  ">{item.desc}</p>
                                        </ContentCard>
                                    ))}
                                </div>
                                <img
                                    src="https://images.pexels.com/photos/3184297/pexels-photo-3184297.jpeg"
                                    alt="Learning Pathways"
                                    className="w-full h-48 object-cover rounded-lg mt-6"
                                />
                                <h3 style={{ color: DM_LAVA_START }} className="text-2xl font-semibold mb-6 mt-10">
                                    Step 2: Master the Skill Matrix
                                </h3>
                                <div className="grid md:grid-cols-3 gap-6">
                                    {[
                                        { title: 'Technical Skills', items: ['SEO and keyword research', 'Google Analytics & data analysis', 'PPC campaign management', 'Email marketing platforms'], icon: <Code className="w-5 h-5 mr-2" /> },
                                        { title: 'Creative Skills', items: ['Content writing & copywriting', 'Graphic design (Canva, Adobe)', 'Video editing basics', 'Visual storytelling'], icon: <MessageSquare className="w-5 h-5 mr-2" /> },
                                        { title: 'Analytical Skills', items: ['Data interpretation', 'A/B testing', 'ROI calculation', 'Performance reporting'], icon: <BarChart3 className="w-5 h-5 mr-2" /> },
                                    ].map((skill, index) => (
                                        <ContentCard key={index} className="p-6">
                                            <h4 style={{ color: DM_GOLDEN_END }} className="font-semibold text-xl mb-4 flex items-center">
                                                {skill.icon}{skill.title}
                                            </h4>
                                            <ul className="list-disc list-inside space-y-2 text-base opacity-80   ml-2">
                                                {skill.items.map((item, i) => <li key={i}>{item}</li>)}
                                            </ul>
                                        </ContentCard>
                                    ))}
                                </div>
                                <h3 style={{ color: DM_LAVA_START }} className="text-2xl font-semibold mb-6 mt-10">
                                    Steps 3-5: Certification, Experience, & Placement
                                </h3>
                                <p className="text-lg leading-relaxed opacity-90  ">
                                    <strong style={{ color: DM_GOLDEN_END }}>Step 3: Certify:</strong> Get official Google, HubSpot, and Semrush certifications. <strong className="italic opacity-80">Remember: Certs + Experience = Job!</strong><br />
                                    <strong style={{ color: DM_GOLDEN_END }}>Step 4: Build Experience:</strong> Manage live campaigns and create measurable results via quality training programs.<br />
                                    <strong style={{ color: DM_GOLDEN_END }}>Step 5: Placement:</strong> Leverage resume building, mock interviews, and direct hiring connections to secure your role.
                                </p>
                            </section>
                        </AnimatedSection>

                        {/* Career Opportunities & Salary (Section 5) */}
                        <AnimatedSection id="section-4" delay={0.7}>
                            <section className="mb-16" style={{ background: `rgba(40, 40, 60, 0.6)`, backdropFilter: 'blur(12px)', borderRadius: '1rem', padding: '2rem' }}>
                                <h2 className="text-4xl font-semibold mb-8 flex items-center pt-4">
                                    <Briefcase className="w-8 h-8 mr-3" style={{ color: DM_GOLDEN_END }} /> Career Opportunity Matrix & Compensation
                                </h2>
                                <p className="mb-8 text-lg leading-relaxed opacity-90  ">
                                    The digital economy is booming, projected to grow by 10% annually through 2030. Explore the trajectory and earning potential in this high-growth field.
                                </p>
                                <div className="grid lg:grid-cols-3 gap-8 mb-10">
                                    {careerLevels.slice(0, 3).map((level, index) => (
                                        <motion.div
                                            key={index}
                                            className="p-6 rounded-xl relative overflow-hidden"
                                            style={{
                                                background: `rgba(28, 28, 42, 0.6)`,
                                                border: `2px solid ${level.color === 'text-red-500' ? DM_LAVA_START : DM_GOLDEN_END}`,
                                                boxShadow: index === 2 ? `0 0 25px ${DM_LAVA_GLOW}` : `0 0 15px ${DM_ACCENT_GLOW}`,
                                                backdropFilter: 'blur(12px)',
                                            }}
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ type: 'spring', stiffness: 300 }}
                                        >
                                            <div className="flex items-center mb-4">
                                                <div className={`p-3 rounded-full mr-4 ${level.color}`} style={{ backgroundColor: DM_CODE_BG }}>{level.icon}</div>
                                                <h3 className="text-2xl font-semibold"><LavaText>{level.level}</LavaText></h3>
                                            </div>
                                            <div className="pl-4 border-l-4" style={{ borderColor: level.color === 'text-red-500' ? DM_LAVA_START : DM_GOLDEN_END }}>
                                                <p className="text-base opacity-80 font-medium italic mb-2  ">Key Roles:</p>
                                                <p className="text-lg font-semibold leading-relaxed  ">{level.roles}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                    <motion.div
                                        className="p-6 rounded-xl relative overflow-hidden lg:col-span-3"
                                        style={{
                                            background: `rgba(40, 40, 60, 0.6)`,
                                            border: `2px solid ${DM_GOLDEN_END}`,
                                            boxShadow: `0 0 15px ${DM_ACCENT_GLOW}`,
                                            backdropFilter: 'blur(12px)',
                                        }}
                                        whileHover={{ scale: 1.01 }}
                                        transition={{ type: 'spring', stiffness: 300 }}
                                    >
                                        <div className="flex items-center">
                                            <div className="p-3 rounded-full mr-4 text-green-500" style={{ backgroundColor: DM_CARD_BG }}>{careerLevels[3].icon}</div>
                                            <h3 className="text-2xl font-semibold mr-4"><LavaText>{careerLevels[3].level}:</LavaText></h3>
                                            <p className="text-xl font-semibold  ">Earn <strong style={{ color: DM_LAVA_START }}>₹50,000 - 2,00,000+ monthly</strong> working globally.</p>
                                        </div>
                                    </motion.div>
                                </div>
                                <ContentCard className="p-8 mt-10" isHighlight={true}>
                                    <h4 style={{ color: DM_GOLDEN_END }} className="text-3xl font-semibold mb-8 flex items-center">
                                        Annual Salary Expectations (INR - All India)
                                    </h4>
                                    <div className="space-y-6">
                                        {[
                                            { level: 'Entry-Level', range: '₹3 - 6 Lakhs', width: '30%', color: '#3B82F6' },
                                            { level: 'Mid-Level', range: '₹6 - 15 Lakhs', width: '60%', color: DM_GOLDEN_END },
                                            { level: 'Senior-Level', range: '₹15 - 40+ Lakhs', width: '90%', color: DM_LAVA_START },
                                        ].map((data, index) => (
                                            <div key={index}>
                                                <div className="flex justify-between items-center mb-1">
                                                    <span className="text-lg font-semibold  ">{data.level}</span>
                                                    <span style={{ color: data.color }} className="text-lg font-semibold">{data.range}</span>
                                                </div>
                                                <div className="h-4 rounded-full w-full" style={{ backgroundColor: DM_CODE_BG }}>
                                                    <motion.div
                                                        className="h-full rounded-full"
                                                        style={{ backgroundColor: data.color }}
                                                        initial={{ width: 0 }}
                                                        whileInView={{ width: data.width }}
                                                        transition={{ duration: 1.5, delay: 0.2 * index }}
                                                        viewport={{ once: true }}
                                                    ></motion.div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <p className="mt-8 italic text-base opacity-80  ">
                                        Note: Local entry salaries (Madurai/Tamil Nadu) typically start at ₹2.5 - 4 lakhs.
                                    </p>
                                </ContentCard>
                            </section>
                        </AnimatedSection>

                        {/* Choosing the Right Training Institute (Section 6) */}
                        <AnimatedSection id="section-5" delay={0.8}>
                            <section className="mb-16" style={{ background: `rgba(28, 28, 42, 0.6)`, backdropFilter: 'blur(12px)', borderRadius: '1rem', padding: '2rem' }}>
                                <h2 className="text-4xl font-semibold mb-8 flex items-center pt-4">
                                    <CheckCircle className="w-8 h-8 mr-3" style={{ color: DM_GOLDEN_END }} /> Choosing Your High-Impact Training Partner
                                </h2>
                                <h4 style={{ color: DM_LAVA_START }} className="text-2xl font-semibold mb-6">
                                    ✅ Key Features of Quality Programs:
                                </h4>
                                <div className="grid md:grid-cols-2 gap-6">
                                    {[
                                        { title: '100% Placement Guarantee', desc: 'Full support: resume building, mock interviews, and direct hiring connections.', icon: <Briefcase className="w-6 h-6" /> },
                                        { title: 'Hands-On Live Projects', desc: 'Manage actual campaigns and budgets to build a portfolio of measurable results.', icon: <Code className="w-6 h-6" /> },
                                        { title: 'Industry-Expert Trainers', desc: 'Learn from current practitioners, not just academic instructors, for real-world insights.', icon: <Users className="w-6 h-6" /> },
                                        { title: 'AI & Future-Proof Curriculum', desc: 'Covers SEO, SEM, SMM, Analytics, and crucial AI integration in marketing.', icon: <Sparkles className="w-6 h-6" /> },
                                    ].map((feature, index) => (
                                        <ContentCard key={index} className="p-6 flex items-start" isHighlight={false}>
                                            <span style={{ color: DM_LAVA_START }} className="flex-shrink-0 mr-4 mt-1">{feature.icon}</span>
                                            <div>
                                                <strong style={{ color: DM_GOLDEN_END }} className="font-semibold text-lg">{feature.title}</strong>
                                                <p className="text-sm opacity-80 mt-1  ">{feature.desc}</p>
                                            </div>
                                        </ContentCard>
                                    ))}
                                </div>
                                <img
                                    src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg"
                                    alt="Training Features"
                                    className="w-full h-48 object-cover rounded-lg mt-6"
                                />
                                <h4 style={{ color: DM_LAVA_START }} className="text-2xl font-semibold mb-6 mt-10">
                                    ❌ Red Flags to Avoid:
                                </h4>
                                <div className="grid md:grid-cols-2 gap-6 text-red-400">
                                    <p className="text-lg flex items-start  "><XCircle className="w-6 h-6 mr-4 flex-shrink-0" />No live projects or practical training</p>
                                    <p className="text-lg flex items-start  "><XCircle className="w-6 h-6 mr-4 flex-shrink-0" />No placement support or vague promises</p>
                                    <p className="text-lg flex items-start  "><XCircle className="w-6 h-6 mr-4 flex-shrink-0" />Outdated curriculum or no student reviews</p>
                                    <p className="text-lg flex items-start  "><XCircle className="w-6 h-6 mr-4 flex-shrink-0" />Trainers with no current industry experience</p>
                                </div>
                            </section>
                        </AnimatedSection>

                        {/* Frequently Asked Questions (Section 7) */}
                        <AnimatedSection id="section-6" delay={0.9}>
                            <section className="mb-16" style={{ background: `rgba(40, 40, 60, 0.6)`, backdropFilter: 'blur(12px)', borderRadius: '1rem', padding: '2rem' }}>
                                <h2 className="text-4xl font-semibold mb-8 flex items-center pt-4">
                                    <MessageSquare className="w-8 h-8 mr-3" style={{ color: DM_GOLDEN_END }} /> Frequently Asked Questions
                                </h2>
                                <AnimatePresence>
                                    {[
                                        { q: 'Is digital marketing hard to learn?', a: 'It is beginner-friendly, requiring curiosity and creativity over technical coding. With focused training, anyone can become proficient in 3-4 months.' },
                                        { q: 'How long does it take to learn digital marketing?', a: 'Professional training condenses the learning curve to 3-4 months, providing structured learning, projects, and placement support for the fastest route to a job.' },
                                        { q: 'Do I need a degree in marketing?', a: 'No! The industry values skills and measurable results over formal degrees. A strong portfolio and certifications are far more important.' },
                                        { q: 'What is the benefit of 100% placement guarantee?', a: 'It ensures comprehensive support (resume, interviews, company connections) until you secure a job, dramatically accelerating your career launch.' },
                                    ].map((faq, index) => (
                                        <motion.details
                                            key={index}
                                            style={{ background: `rgba(28, 28, 42, 0.6)`, boxShadow: `0 4px 15px rgba(0,0,0,0.4)`, border: `1px solid ${DM_ACCENT_GLOW}`, backdropFilter: 'blur(12px)' }}
                                            className="mb-4 p-6 rounded-xl cursor-pointer"
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5, delay: index * 0.1 }}
                                        >
                                            <summary className="text-lg font-semibold text-white hover:text-[${DM_GOLDEN_END}] transition duration-200">
                                                {faq.q}
                                            </summary>
                                            <p className="mt-4 text-base leading-relaxed opacity-90  ">{faq.a}</p>
                                        </motion.details>
                                    ))}
                                </AnimatePresence>
                            </section>
                        </AnimatedSection>

                        {/* Key Takeaways (Section 8) */}
                        <AnimatedSection id="key-takeaways" delay={1.0}>
                            <section
                                style={{
                                    background: `rgba(28, 28, 42, 0.6)`,
                                    boxShadow: `0 8px 30px ${DM_LAVA_GLOW}`,
                                    border: `2px solid ${DM_LAVA_START}`,
                                    backdropFilter: 'blur(12px)',
                                }}
                                className="p-10 rounded-2xl mb-16"
                            >
                                <h2 style={{ color: DM_LAVA_START }} className="text-3xl font-semibold mb-6 flex items-center">
                                    <Sun className="w-8 h-8 mr-3" /> Key Takeaways
                                </h2>
                                <ul className="list-none space-y-4 text-lg  ">
                                    <li className="flex items-center"><span style={{ color: DM_GOLDEN_END }} className="text-3xl mr-4">🚀</span>No technical degree or coding required</li>
                                    <li className="flex items-center"><span style={{ color: DM_GOLDEN_END }} className="text-3xl mr-4">🚀</span>Quality training with placement fast-tracks careers</li>
                                    <li className="flex items-center"><span style={{ color: DM_GOLDEN_END }} className="text-3xl mr-4">🚀</span>Hands-on projects outweigh theory</li>
                                </ul>
                                <p className="mt-8 text-xl font-semibold italic opacity-90  ">
                                    Demand for skilled digital marketers exceeds supply. Start now to seize the opportunity.
                                </p>
                                <img
                                    src="https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg"
                                    alt="Key Takeaways"
                                    className="w-full h-48 object-cover rounded-lg mt-6"
                                />
                            </section>
                        </AnimatedSection>
                    </main>

                    {/* Sidebar Column */}
                    <aside className="lg:col-span-1 lg:sticky lg:top-8 lg:self-start">
                        {/* Search Section */}
                        <SidebarSection title="Search Guide">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    style={{ background: DM_CODE_BG, border: `1px solid ${DM_ACCENT_GLOW}`, color: DM_TEXT_LIGHT }}
                                    className="w-full p-4 pl-6 rounded-full focus:outline-none focus:ring-2 focus:ring-[${DM_GOLDEN_END}] transition duration-300 placeholder-opacity-70  "
                                />
                                <span style={{ color: DM_LAVA_START }} className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                                    </svg>
                                </span>
                            </div>
                        </SidebarSection>

                        {/* Author/Expert Section */}
                        <SidebarSection title="About Inymart Academy Expert">
                            <div className="text-center">
                                <div
                                    style={{ backgroundImage: `linear-gradient(135deg, ${DM_LAVA_START}, ${DM_GOLDEN_END})` }}
                                    className="w-32 h-32 rounded-full mx-auto mb-6 p-1 overflow-hidden"
                                >
                                    <div className="w-full h-full rounded-full bg-cover bg-center" style={{ backgroundImage: `url('https://images.pexels.com/photos/807598/pexels-photo-807598.jpeg')` }}></div>
                                </div>
                                <h4 style={{ color: DM_LAVA_START }} className="text-xl font-semibold mb-2">
                                    Inymart Academy
                                </h4>
                                <p className="text-base opacity-90 mb-4   flex items-center justify-center">
                                    <MapPin className="w-4 h-4 mr-2" style={{ color: DM_GOLDEN_END }} /> Trichy, Tamil Nadu
                                </p>
                                <p className="text-base leading-relaxed opacity-90  ">
                                    Experts with 10+ years of industry experience, dedicated to securing your high-paying career.
                                </p>
                            </div>
                        </SidebarSection>

                        {/* Recent Posts Section */}
                        <SidebarSection title="Recent Intelligence Feeds">
                            <ul className="space-y-6">
                                {recentPosts.map((post, index) => (
                                    <li key={index} className="flex items-start group transition-all duration-300 hover:translate-x-1 hover:bg-white/5 p-2 rounded-lg">
                                        <span className="flex-shrink-0 w-12 h-12 flex items-center justify-center text-xl bg-white/10 rounded-lg mr-4">{post.icon}</span>
                                        <div>
                                            <p className="text-sm opacity-60  ">{post.date}</p>
                                            <a href="#" className="text-base font-semibold hover:text-[${DM_LAVA_START}] transition duration-200">
                                                {post.title}
                                            </a>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </SidebarSection>

                        {/* Call to Action Section */}
                        <div id="contact">
                            <SidebarSection title="Career Activation Protocol" className="text-center" style={{ border: `2px solid ${DM_LAVA_START}` }}>
                                <h3 style={{ color: DM_GOLDEN_END }} className="text-2xl font-semibold mb-4">
                                    100% Placement Guaranteed!
                                </h3>
                                <p className="text-base opacity-90 mb-6  ">
                                    Secure your career with our free demo class today! Limited seats available.
                                </p>
                                <LavaButton href="https://www.inymartacademy.com" className="w-full text-lg">Book Your Free Demo 🚀</LavaButton>
                            </SidebarSection>
                        </div>

                        {/* Contact Information */}
                        <SidebarSection title="Contact Node" className="text-center">
                            <p style={{ color: DM_LAVA_START }} className="text-lg font-semibold mb-4">
                                Inymart Academy
                            </p>
                            <div className="space-y-3">
                                <p className="text-base opacity-90   flex items-center justify-center">
                                    <MapPin className="w-4 h-4 mr-2" style={{ color: DM_GOLDEN_END }} /> Trichy, Tamil Nadu
                                </p>
                                <p className="text-base opacity-90   flex items-center justify-center">
                                    <Phone className="w-4 h-4 mr-2" style={{ color: DM_GOLDEN_END }} /> +91 80565 53322
                                </p>
                                <p className="text-base opacity-90   flex items-center justify-center">
                                    <Mail className="w-4 h-4 mr-2" style={{ color: DM_GOLDEN_END }} /> inymart@gmail.com
                                </p>
                            </div>
                        </SidebarSection>
                    </aside>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default DigitalMarketingBlogPage;