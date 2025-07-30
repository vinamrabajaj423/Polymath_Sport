import React, { useState } from 'react';
import { 
  Brain, 
  Target, 
  Video, 
  Apple, 
  Calendar, 
  Award, 
  TrendingUp,
  ChevronRight,
  CheckCircle
} from 'lucide-react';

const Features: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const features = [
    {
      icon: Brain,
      title: "AI Progress Guidance",
      description: "Get personalized recommendations and insights based on your performance data and training patterns.",
      benefits: ["Real-time feedback", "Performance analytics", "Adaptive training plans"]
    },
    {
      icon: Target,
      title: "Sport-Specific Training Plans",
      description: "Customized training programs for badminton, tennis, and table tennis at all skill levels.",
      benefits: ["Beginner to advanced levels", "Progressive skill development", "Expert-designed routines"]
    },
    {
      icon: Video,
      title: "Upload & Compare Skill Videos",
      description: "Record your practice sessions and get AI-powered analysis comparing with professional techniques.",
      benefits: ["Video analysis", "Technique comparison", "Improvement suggestions"]
    },
    {
      icon: Apple,
      title: "Personalized Diet Recommendations",
      description: "Nutrition plans tailored to your sport, training intensity, and personal goals.",
      benefits: ["Sport-specific nutrition", "Meal planning", "Supplement guidance"]
    },
    {
      icon: Calendar,
      title: "Calorie Tracking & Event Calendar",
      description: "Monitor your daily activities, track calories burned, and schedule training sessions.",
      benefits: ["Activity logging", "Calorie monitoring", "Training scheduler"]
    },
    {
      icon: Award,
      title: "Badge Rewards with Premium Discounts",
      description: "Earn achievement badges and unlock exclusive discounts on premium features.",
      benefits: ["Achievement system", "Premium discounts", "Motivation tracking"]
    },
    {
      icon: TrendingUp,
      title: "Track Skill Level: Beginner / Intermediate / Advanced",
      description: "Monitor your progression across different sports and skill categories.",
      benefits: ["Skill assessment", "Progress tracking", "Level advancement"]
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#333333]">
            Powerful <span className="text-[#2ECC71]">Features</span>
          </h2>
          <p className="text-xl text-[#333333] max-w-3xl mx-auto">
            Everything you need to excel in your athletic journey, powered by cutting-edge AI technology.
          </p>
        </div>

        {/* Desktop Tabs */}
        <div className="hidden lg:block">
          <div className="flex space-x-1 bg-[#F2F2F2] rounded-xl p-1 mb-8">
            {features.map((feature, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`flex-1 px-4 py-3 rounded-lg transition-all duration-300 font-medium text-sm ${
                  activeTab === index
                    ? 'bg-white text-[#2ECC71] shadow-sm'
                    : 'text-[#333333] hover:text-[#2ECC71]'
                }`}
              >
                <feature.icon className="h-4 w-4 mx-auto mb-1" />
                {feature.title}
              </button>
            ))}
          </div>

          <div className="bg-[#F2F2F2] rounded-2xl p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#2ECC71] rounded-xl flex items-center justify-center">
                    {React.createElement(features[activeTab].icon, { className: "h-6 w-6 text-white" })}
                  </div>
                  <h3 className="text-2xl font-bold text-[#333333]">
                    {features[activeTab].title}
                  </h3>
                </div>
                <p className="text-[#333333] text-lg leading-relaxed">
                  {features[activeTab].description}
                </p>
                <ul className="space-y-3">
                  {features[activeTab].benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-[#2ECC71]" />
                      <span className="text-[#333333]">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-center">
                <div className="w-80 h-64 bg-white rounded-xl shadow-lg flex items-center justify-center">
                  {React.createElement(features[activeTab].icon, { 
                    className: "h-24 w-24 text-[#2ECC71] opacity-20" 
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden grid grid-cols-1 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#F2F2F2] rounded-xl p-6 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-[#2ECC71] rounded-xl flex items-center justify-center flex-shrink-0">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <div className="space-y-3 flex-1">
                  <h3 className="text-xl font-bold text-[#333333]">{feature.title}</h3>
                  <p className="text-[#333333]">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-[#2ECC71]" />
                        <span className="text-[#333333]">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;