import React from 'react';
import { Brain, Target, Video, Apple, Calendar, Award, TrendingUp } from 'lucide-react';

const AppOverview: React.FC = () => {
  const features = [
    { icon: Brain, text: "AI-powered guidance" },
    { icon: Target, text: "Multi-sport platform" },
    { icon: TrendingUp, text: "Skill tracking" },
    { icon: Video, text: "Training modules" },
    { icon: Apple, text: "Diet mentorship" },
    { icon: Calendar, text: "Event calendar" },
    { icon: Award, text: "Reward system" }
  ];

  return (
    <section className="py-20 bg-[#F2F2F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#333333]">
              What is <span className="text-[#2ECC71]">Polymath Sports</span>?
            </h2>
            <p className="text-xl text-[#333333] max-w-4xl mx-auto leading-relaxed">
              An AI-powered, multi-sport platform offering skill tracking, training modules, 
              personalized routines, and diet mentorship – all in one comprehensive solution 
              for athletes, students, fitness enthusiasts, and coaches.
            </p>
          </div>

          {/* Feature Icons Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-6 mt-12">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center space-y-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-105"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#2ECC71] to-[#3498DB] rounded-lg flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <p className="text-sm font-medium text-[#333333] text-center">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#2ECC71] mb-2">3+</div>
              <div className="text-[#333333] font-medium">Sports Covered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#3498DB] mb-2">AI</div>
              <div className="text-[#333333] font-medium">Powered Insights</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#FFA500] mb-2">24/7</div>
              <div className="text-[#333333] font-medium">Training Access</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppOverview;