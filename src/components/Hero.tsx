import React from 'react';
import { Play, Users, Trophy, Star, Video, Apple, MessageCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen bg-[#1a1a1a] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-white">Transform Your</span>
            <br />
            <span className="text-[#FFA500]">Sports Journey</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Join thousands of athletes who have elevated their game with personalized mentorship, 
            video analysis, and expert guidance from world-class coaches.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#FFA500] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#e6940e] transition-colors">
              Get Started Today
            </button>
            <button className="border-2 border-[#FFA500] text-[#FFA500] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#FFA500] hover:text-white transition-colors">
              Watch Demo
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          <div className="text-center">
            <div className="text-4xl font-bold text-[#FFA500] mb-2">50K+</div>
            <div className="text-gray-300">Active Athletes</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#FFA500] mb-2">200+</div>
            <div className="text-gray-300">Expert Mentors</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#FFA500] mb-2">15+</div>
            <div className="text-gray-300">Olympic Athletes</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#FFA500] mb-2">95%</div>
            <div className="text-gray-300">Success Rate</div>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {/* Mentor Suggestions */}
          <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 hover:border-[#FFA500] transition-colors">
            <div className="flex items-center mb-4">
              <MessageCircle className="h-8 w-8 text-[#FFA500] mr-3" />
              <h3 className="text-xl font-bold text-white">Expert Mentorship</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Get personalized guidance from world-class mentors including:
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-sm text-gray-300">
                <Star className="h-4 w-4 text-[#FFA500] mr-2" />
                <span><strong className="text-white">Sarah Chen</strong> - Badminton Olympic Medalist</span>
              </div>
              <div className="flex items-center text-sm text-gray-300">
                <Star className="h-4 w-4 text-[#FFA500] mr-2" />
                <span><strong className="text-white">Mike Rodriguez</strong> - Tennis Grand Slam Champion</span>
              </div>
              <div className="flex items-center text-sm text-gray-300">
                <Star className="h-4 w-4 text-[#FFA500] mr-2" />
                <span><strong className="text-white">Li Wei</strong> - Table Tennis World Champion</span>
              </div>
            </div>
          </div>

          {/* Video Analysis */}
          <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 hover:border-[#FFA500] transition-colors">
            <div className="flex items-center mb-4">
              <Video className="h-8 w-8 text-[#FFA500] mr-3" />
              <h3 className="text-xl font-bold text-white">Video Analysis</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Advanced video capture and analysis technology to perfect your technique:
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-sm text-gray-300">
                <Play className="h-4 w-4 text-[#FFA500] mr-2" />
                <span>HD Video Recording</span>
              </div>
              <div className="flex items-center text-sm text-gray-300">
                <Play className="h-4 w-4 text-[#FFA500] mr-2" />
                <span>AI-Powered Analysis</span>
              </div>
              <div className="flex items-center text-sm text-gray-300">
                <Play className="h-4 w-4 text-[#FFA500] mr-2" />
                <span>Personalized Feedback</span>
              </div>
            </div>
          </div>

          {/* Diet Suggestions */}
          <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 hover:border-[#FFA500] transition-colors">
            <div className="flex items-center mb-4">
              <Apple className="h-8 w-8 text-[#FFA500] mr-3" />
              <h3 className="text-xl font-bold text-white">Nutrition Plans</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Customized diet and nutrition plans designed for peak performance:
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-sm text-gray-300">
                <Apple className="h-4 w-4 text-[#FFA500] mr-2" />
                <span>Personalized Meal Plans</span>
              </div>
              <div className="flex items-center text-sm text-gray-300">
                <Apple className="h-4 w-4 text-[#FFA500] mr-2" />
                <span>Pre/Post Workout Nutrition</span>
              </div>
              <div className="flex items-center text-sm text-gray-300">
                <Apple className="h-4 w-4 text-[#FFA500] mr-2" />
                <span>Performance Optimization</span>
              </div>
            </div>
          </div>
        </div>

        {/* Success Stories */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Champion Success Stories</h2>
          <p className="text-xl text-gray-300 mb-12">
            Meet some of our athletes who have achieved international recognition
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FFA500] to-[#e6940e] rounded-full mx-auto mb-4 flex items-center justify-center">
                <Trophy className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Priya Sharma</h3>
              <p className="text-gray-300 mb-3">Badminton Player</p>
              <p className="text-sm text-gray-400 mb-4">
                "With Sarah Chen's mentorship, I improved my serve technique and won the National Championship."
              </p>
              <div className="flex items-center justify-center text-[#FFA500]">
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </div>
            </div>

            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FFA500] to-[#e6940e] rounded-full mx-auto mb-4 flex items-center justify-center">
                <Trophy className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Rahul Kumar</h3>
              <p className="text-gray-300 mb-3">Tennis Player</p>
              <p className="text-sm text-gray-400 mb-4">
                "Video analysis helped me perfect my forehand. Now I'm competing at international level."
              </p>
              <div className="flex items-center justify-center text-[#FFA500]">
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </div>
            </div>

            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FFA500] to-[#e6940e] rounded-full mx-auto mb-4 flex items-center justify-center">
                <Trophy className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Anjali Patel</h3>
              <p className="text-gray-300 mb-3">Table Tennis Player</p>
              <p className="text-sm text-gray-400 mb-4">
                "The nutrition plan transformed my energy levels. I'm now a state champion!"
              </p>
              <div className="flex items-center justify-center text-[#FFA500]">
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-[#FFA500] to-[#e6940e] rounded-xl p-8">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Transform Your Game?
            </h2>
            <p className="text-xl text-white mb-6">
              Join thousands of athletes who have already elevated their performance
            </p>
            <button className="bg-white text-[#FFA500] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors">
              Start Your Journey Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;