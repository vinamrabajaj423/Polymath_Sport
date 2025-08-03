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
    <section id="home" className="min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#333333] leading-tight">
                Explore personalized training across{' '}
                <a 
                  href="#badminton" 
                  className="text-[#2ECC71] hover:text-[#27ae60] underline decoration-2 underline-offset-4 hover:decoration-[#27ae60] transition-all duration-300 cursor-pointer"
                >
                  badminton
                </a>,{' '}
                <a 
                  href="#tennis" 
                  className="text-[#3498DB] hover:text-[#2980b9] underline decoration-2 underline-offset-4 hover:decoration-[#2980b9] transition-all duration-300 cursor-pointer"
                >
                  tennis
                </a>,{' '}
                <a 
                  href="#table-tennis" 
                  className="text-[#FFA500] hover:text-[#e6940e] underline decoration-2 underline-offset-4 hover:decoration-[#e6940e] transition-all duration-300 cursor-pointer"
                >
                  table tennis
                </a>, and more.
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