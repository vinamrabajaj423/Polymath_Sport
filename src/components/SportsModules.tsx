import React, { useState } from 'react';
import { ChevronRight, Star, Upload, Target, Award } from 'lucide-react';
import BadgeModal from './BadgeModal';

const SportsModules: React.FC = () => {
  const [selectedSport, setSelectedSport] = useState<number | null>(null);
  const [showBadgeModal, setShowBadgeModal] = useState(false);
  const [earnedBadge, setEarnedBadge] = useState<{ title: string; discount: string } | null>(null);

  const sports = [
    {
      name: "Badminton",
      icon: "🏸",
      color: "#FFA500",
      description: "Master the art of precision and agility in badminton",
      levels: ["Beginner", "Intermediate", "Advanced"],
      equipment: ["Racket: Yonex Arcsaber 11", "Shuttlecock: Victor Gold", "Shoes: Asics Court Control"],
      mentors: [
        { name: "Sarah Chen", specialty: "Doubles Strategy", rating: 4.9 },
        { name: "Raj Patel", specialty: "Singles Technique", rating: 4.8 }
      ],
      goals: ["Perfect Drop Shot", "Improve Footwork", "Master Smash Technique"],
      badge: { title: "Shuttlecock Master", discount: "15%" }
    },
    {
      name: "Tennis",
      icon: "🎾",
      color: "#3498DB",
      description: "Develop power, precision, and court strategy in tennis",
      levels: ["Beginner", "Intermediate", "Advanced"],
      equipment: ["Racket: Wilson Pro Staff", "Balls: Penn Championship", "Shoes: Nike Air Zoom"],
      mentors: [
        { name: "Mike Rodriguez", specialty: "Serve Technique", rating: 4.9 },
        { name: "Emma Thompson", specialty: "Baseline Play", rating: 4.7 }
      ],
      goals: ["Perfect Forehand", "Improve Serve Speed", "Master Net Play"],
      badge: { title: "Court Champion", discount: "20%" }
    },
    {
      name: "Table Tennis",
      icon: "🏓",
      color: "#2ECC71",
      description: "Excel in speed, spin, and strategy in table tennis",
      levels: ["Beginner", "Intermediate", "Advanced"],
      equipment: ["Paddle: Butterfly Timo Boll", "Balls: DHS 3-Star", "Table: Stiga Pro"],
      mentors: [
        { name: "Li Wei", specialty: "Spin Techniques", rating: 4.8 },
        { name: "Anna Schmidt", specialty: "Attack Strategy", rating: 4.9 }
      ],
      goals: ["Master Topspin", "Improve Reaction Time", "Perfect Backhand"],
      badge: { title: "Ping Pong Pro", discount: "10%" }
    }
  ];

  const handleEarnBadge = (badge: { title: string; discount: string }) => {
    setEarnedBadge(badge);
    setShowBadgeModal(true);
  };

  return (
    <section id="sports" className="py-20 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Sports <span className="text-[#FFA500]">Modules</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose your sport and start your journey from beginner to advanced level with expert guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {sports.map((sport, index) => (
            <div 
              key={index} 
              className="space-y-6"
              id={sport.name.toLowerCase().replace(' ', '-')}
            >
              {/* Sport Card */}
              <div
                className={`bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-[#FFA500] transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                  selectedSport === index ? 'ring-2 ring-offset-2 ring-[#FFA500]' : ''
                }`}
                onClick={() => setSelectedSport(selectedSport === index ? null : index)}
              >
                <div className="text-center space-y-4">
                  <div className="text-6xl">{sport.icon}</div>
                  <h3 className="text-2xl font-bold text-white">{sport.name}</h3>
                  <p className="text-gray-300">{sport.description}</p>
                  
                  {/* Skill Levels */}
                  <div className="flex justify-center space-x-2">
                    {sport.levels.map((level, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-700 rounded-full text-sm font-medium text-white"
                      >
                        {level}
                      </span>
                    ))}
                  </div>
                  
                  <button
                    className="flex items-center justify-center space-x-2 w-full mt-4 bg-[#FFA500] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#e6940e] transition-all duration-300"
                  >
                    <span>Explore Module</span>
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Expanded Details */}
              {selectedSport === index && (
                <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 animate-fade-in">
                  <div className="space-y-6">
                    {/* Equipment Recommendations */}
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                        <Target className="h-5 w-5 mr-2 text-[#FFA500]" />
                        Equipment Recommendations
                      </h4>
                      <ul className="space-y-2">
                        {sport.equipment.map((item, idx) => (
                          <li key={idx} className="text-gray-300 flex items-center space-x-2">
                            <div className="w-2 h-2 rounded-full bg-[#FFA500]"></div>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Mentors */}
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3">Mentor Suggestions</h4>
                      <div className="space-y-3">
                        {sport.mentors.map((mentor, idx) => (
                          <div key={idx} className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
                            <div className="w-10 h-10 bg-[#FFA500] rounded-full flex items-center justify-center text-lg font-semibold text-white">
                              {mentor.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-white">{mentor.name}</div>
                              <div className="text-sm text-gray-400">{mentor.specialty}</div>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 text-yellow-400 fill-current" />
                              <span className="text-sm font-medium text-white">{mentor.rating}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Upload Video */}
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3">Upload Your Practice Video</h4>
                      <button className="w-full border-2 border-dashed border-gray-600 rounded-lg p-6 hover:border-[#FFA500] transition-colors">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-300">Click to upload or drag and drop</p>
                        <p className="text-sm text-gray-500">MP4, MOV up to 100MB</p>
                      </button>
                    </div>

                    {/* Skill Goals */}
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3">Skill Goals & Milestones</h4>
                      <div className="space-y-2">
                        {sport.goals.map((goal, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                            <span className="text-gray-300">{goal}</span>
                            <button
                              onClick={() => handleEarnBadge(sport.badge)}
                              className="px-3 py-1 text-sm font-medium bg-[#FFA500] text-white rounded-lg hover:bg-[#e6940e] transition-colors"
                            >
                              Complete
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {showBadgeModal && earnedBadge && (
        <BadgeModal
          badge={earnedBadge}
          onClose={() => setShowBadgeModal(false)}
        />
      )}
    </section>
  );
};

export default SportsModules;