import React, { useState, useEffect } from 'react';
import { ChevronRight, Play, Users } from 'lucide-react';
import AnimatedSVG from './AnimatedSVG';

const Hero: React.FC = () => {
  const [currentQuote, setCurrentQuote] = useState(0);
  const quotes = [
    "Train like a polymath",
    "Become a Diligent Player", 
    "Every Sport Builds You"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-white to-[#F2F2F2] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#333333] leading-tight">
                Explore personalized training across{' '}
                <span className="text-[#2ECC71]">badminton</span>,{' '}
                <span className="text-[#3498DB]">tennis</span>,{' '}
                <span className="text-[#FFA500]">table tennis</span>, and more.
              </h1>
              
              <div className="space-y-2">
                <p className="text-xl text-[#333333] font-semibold">Your fitness freak is here.</p>
                <p className="text-lg text-[#2ECC71] font-medium">Math your fitness.</p>
              </div>

              {/* Animated Quotes */}
              <div className="h-8 flex items-center">
                <p className="text-[#3498DB] font-medium text-lg animate-fade-in-out">
                  {quotes[currentQuote]}
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#FFA500] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#e6940e] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg">
                <Play className="h-5 w-5" />
                <span>Start Training</span>
              </button>
              
              <button className="bg-[#2ECC71] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#27ae60] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg">
                <Users className="h-5 w-5" />
                <span>Join Waitlist</span>
              </button>
              
              <button className="border-2 border-[#3498DB] text-[#3498DB] px-8 py-4 rounded-xl font-semibold hover:bg-[#3498DB] hover:text-white transition-all duration-300 flex items-center justify-center space-x-2">
                <span>Explore Sports</span>
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Right Content - Animated SVG */}
          <div className="flex justify-center lg:justify-end">
            <AnimatedSVG />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;