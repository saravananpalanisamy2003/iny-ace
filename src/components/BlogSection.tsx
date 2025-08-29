import React from "react";

const featuress = [
  {
    title: "SEO Mastery",
    description: "Optimize websites for top Google rankings using proven strategies and hands-on practice.",
  },
  {
    title: "Social Media Strategies",
    description: "Create high-impact campaigns on platforms like Instagram and LinkedIn, tailored for your brand.",
  },
  {
    title: "AI-Powered Marketing",
    description: "Leverage advanced AI tools for marketing success in just 12 weeks.",
  },
  {
    title: "Content Creation",
    description: "Craft engaging content that converts visitors into loyal customers.",
  },
  {
    title: "Email Marketing",
    description: "Build targeted campaigns to grow, engage, and retain your audience.",
  },
  {
    title: "PPC Advertising",
    description: "Run cost-effective pay-per-click ads to maximize your ROI.",
  },
];
const logos = [
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",

  
];
const academyFeatured = [
  "Google",
  "HubSpot",
  "Meta",
  "Coursera",
  "SEMRush",
  "LinkedIn",
  "Canva",
  "Moz"
];

export default function InymartAcademySection() {
  return (
    <section className="bg-[#0d0606] text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl font-bold mb-4 text-center">
          What Will You Learn at {" "}
                <span className="bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">
                 Inymart Acadmey?
                </span>
        </h2>
        {/* Description */}
        <p className="text-lg mb-14 text-center">
          Our 12-week digital marketing course in Trichy, taught in Tamil, transforms beginners into experts with hands-on training and <span className="font-semibold">8 globally recognized certifications</span>.
        </p>
        {/* Features (Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {featuress.map((feature, idx) => (
            <div key={idx} className="relative group">
              {/* Gradient Border */}
              <div
                className={` h-[180px]
                  p-[2px] rounded-2xl
                  bg-gradient-to-tr from-[#838383] via-[#838383] to-[#3c3c3c]
                  transition-all duration-300
                  group-hover:shadow-[0_0_10px_3px_#ff910079]
                  group-hover:from-[red]
                  group-hover:to-[yellow]
                `}
              >
                {/* Card Content */}
                <div className="
                  rounded-2xl bg-[#0a0a0aeb] p-7 h-full
                  transition-all duration-300
                  group-hover:bg-gradient-to-tr group-hover:from-[#0d0606] group-hover:to-[#0d0606]
                ">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-semibold">{feature.title}</h3>
                    {/* Arrow Button */}
                    <span className={`
                      inline-flex items-center justify-center w-10 h-10 rounded-full
                      bg-gradient-to-tr from-[#252525] to-[#252525] transition-all duration-300
                      border-2 border-[gray] group-hover:border-[gray]
                      group-hover:from-[red] group-hover:to-[yellow]
                      shadow-md
                    `}>
                      <svg
                        width="60"
                        height="60"
                        fill="none"
                        stroke="white"
                        strokeWidth="1"
                        className="transition-all duration-300"
                        viewBox="0 0 20 20"
                      >
                        <path d="M7 13l5-5m0 0H7m5 0v6" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                  </div>
                  <p className="text-[#C8C8CF]">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Featured In */}
        {/* <div className="mt-6">
          <p className="text-center text-[#A5A5A5] mb-6 text-lg font-semibold">
            8 Globally Recognized Certifications From
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {academyFeatured.map((name, idx) => (
              <span
                key={idx}
                className="text-lg font-bold uppercase tracking-wide text-[#E2E2E2] opacity-80"
              >
                {name}
              </span>
            ))}
          </div>
        </div> */}
      </div>
      <section className="bg-[transparent] my-20 py-10 px-6">
      <h2 className="text-white text-2xl font-bold text-center mb-6">
        Trusted By Leading Brands
      </h2>
      <div
        className="relative overflow-hidden"
        aria-label="Infinite logo slider py-10"
      >
        <div
          className="flex animate-slide-left-infinite whitespace-nowrap"
          style={{ animationPlayState: "running" }}
        >
          {[...logos, ...logos].map((src, idx) => (
            <div
              key={idx}
              className="inline-flex items-center justify-center mx-8"
              style={{ minWidth: 150 }}
            >
              <img
                src={src}
                alt={`Logo ${idx + 1}`}
                className="max-h-16 object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        @keyframes slide-left-infinite {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-slide-left-infinite {
          animation: slide-left-infinite 20s linear infinite;
        }
        .animate-slide-left-infinite:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
    </section>
    
  );
}
