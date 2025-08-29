import React from "react";

const logos = [
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",

  
];

export default function InfiniteLogoSlider() {
  return (
    <section className="bg-[#15171B] mb-10 py-10 px-6">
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
  );
}
