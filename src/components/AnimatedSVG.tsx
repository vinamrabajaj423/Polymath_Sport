import React, { useState, useEffect } from 'react';

const AnimatedSVG: React.FC = () => {
  const [animationState, setAnimationState] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationState((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-80 h-80 sm:w-96 sm:h-96">
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background Circle */}
        <circle
          cx="200"
          cy="200"
          r="180"
          fill="url(#gradient)"
          className="transition-all duration-1000"
        />
        
        {/* Gradient Definition */}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8F5E8" />
            <stop offset="100%" stopColor="#E3F2FD" />
          </linearGradient>
        </defs>

        {/* Person Figure */}
        <g className={`transition-all duration-1000 ${animationState >= 3 ? 'animate-bounce' : ''}`}>
          {/* Head */}
          <circle
            cx="200"
            cy="120"
            r="25"
            fill={animationState === 0 ? "#3498DB" : animationState >= 3 ? "#FFA500" : "#2ECC71"}
            className="transition-all duration-1000"
          />
          
          {/* Body */}
          <rect
            x="185"
            y="145"
            width="30"
            height="60"
            rx="15"
            fill={animationState === 0 ? "#3498DB" : animationState >= 3 ? "#FFA500" : "#2ECC71"}
            className="transition-all duration-1000"
          />
          
          {/* Arms */}
          <rect
            x="160"
            y="155"
            width="20"
            height="8"
            rx="4"
            fill={animationState === 0 ? "#3498DB" : animationState >= 3 ? "#FFA500" : "#2ECC71"}
            className={`transition-all duration-1000 ${animationState >= 2 ? 'rotate-12' : ''}`}
            style={{ transformOrigin: '170px 159px' }}
          />
          <rect
            x="220"
            y="155"
            width="20"
            height="8"
            rx="4"
            fill={animationState === 0 ? "#3498DB" : animationState >= 3 ? "#FFA500" : "#2ECC71"}
            className={`transition-all duration-1000 ${animationState >= 2 ? '-rotate-12' : ''}`}
            style={{ transformOrigin: '230px 159px' }}
          />
          
          {/* Legs */}
          <rect
            x="190"
            y="205"
            width="8"
            height="35"
            rx="4"
            fill={animationState === 0 ? "#3498DB" : animationState >= 3 ? "#FFA500" : "#2ECC71"}
            className="transition-all duration-1000"
          />
          <rect
            x="202"
            y="205"
            width="8"
            height="35"
            rx="4"
            fill={animationState === 0 ? "#3498DB" : animationState >= 3 ? "#FFA500" : "#2ECC71"}
            className="transition-all duration-1000"
          />
        </g>

        {/* Plus Signs */}
        {animationState === 1 && (
          <g className="animate-pulse">
            <g transform="translate(120, 180)">
              <rect x="18" y="8" width="4" height="24" fill="#2ECC71" />
              <rect x="8" y="18" width="24" height="4" fill="#2ECC71" />
            </g>
            <g transform="translate(260, 180)">
              <rect x="18" y="8" width="4" height="24" fill="#2ECC71" />
              <rect x="8" y="18" width="24" height="4" fill="#2ECC71" />
            </g>
          </g>
        )}

        {/* Sports Equipment */}
        {animationState >= 2 && (
          <g className="animate-fade-in">
            {/* Badminton Racket */}
            <g transform="translate(100, 100)" className={animationState >= 3 ? 'animate-wiggle' : ''}>
              <ellipse cx="15" cy="15" rx="12" ry="18" stroke="#FFA500" strokeWidth="2" fill="none" />
              <rect x="14" y="33" width="2" height="25" fill="#8B4513" />
              <line x1="8" y1="10" x2="22" y2="20" stroke="#FFA500" strokeWidth="1" />
              <line x1="8" y1="20" x2="22" y2="10" stroke="#FFA500" strokeWidth="1" />
            </g>
            
            {/* Tennis Racket */}
            <g transform="translate(280, 120)" className={animationState >= 3 ? 'animate-wiggle' : ''}>
              <ellipse cx="15" cy="15" rx="14" ry="20" stroke="#3498DB" strokeWidth="3" fill="none" />
              <rect x="14" y="35" width="2" height="30" fill="#8B4513" />
              <circle cx="15" cy="15" r="8" stroke="#3498DB" strokeWidth="1" fill="none" />
            </g>
            
            {/* Table Tennis Paddle */}
            <g transform="translate(300, 260)" className={animationState >= 3 ? 'animate-wiggle' : ''}>
              <ellipse cx="15" cy="12" rx="15" ry="12" fill="#DC143C" />
              <rect x="14" y="24" width="2" height="20" fill="#8B4513" />
              <ellipse cx="15" cy="12" rx="12" ry="9" fill="#FF6B6B" />
            </g>
          </g>
        )}

        {/* Energy Lines */}
        {animationState >= 3 && (
          <g className="animate-pulse">
            <path
              d="M 80 80 Q 200 60 320 80"
              stroke="#FFA500"
              strokeWidth="3"
              fill="none"
              strokeDasharray="5,5"
            />
            <path
              d="M 80 320 Q 200 340 320 320"
              stroke="#FFA500"
              strokeWidth="3"
              fill="none"
              strokeDasharray="5,5"
            />
          </g>
        )}
      </svg>
    </div>
  );
};

export default AnimatedSVG;