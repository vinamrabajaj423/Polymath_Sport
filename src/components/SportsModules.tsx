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
    <section id="sports" className="py-20 bg-[#F2F2F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#333333]">
            Sports <span className="text-[#2ECC71]">Modules</span>
          </h2>
          <p className="text-xl text-[#333333] max-w-3xl mx-auto">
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
                className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                  selectedSport === index ? 'ring-2 ring-offset-2' : ''
                }`}
                style={{ 
                  ringColor: selectedSport === index ? sport.color : 'transparent' 
                }}
                onClick={() => setSelectedSport(selectedSport === index ? null : index)}
              >
                <div className="text-center space-y-4">
                  <div className="text-6xl">{sport.icon}</div>
                  <h3 className="text-2xl font-bold text-[#333333]">{sport.name}</h3>
                  <p className="text-[#333333]">{sport.description}</p>
                  
                  {/* Skill Levels */}
                  <div className="flex justify-center space-x-2">
                    {sport.levels.map((level, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-[#F2F2F2] rounded-full text-sm font-medium text-[#333333]"
                      >
                        {level}
                      </span>
                    ))}
                  </div>
                  
                  <button
                    className="flex items-center justify-center space-x-2 w-full mt-4 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
                    style={{ backgroundColor: sport.color }}
                  >
                    <span>Explore Module</span>
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Expanded Details */}
              {selectedSport === index && (
                <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in">
                  <div className="space-y-6">
                    {/* Equipment Recommendations */}
                    <div>
                      <h4 className="text-lg font-semibold text-[#333333] mb-3 flex items-center">
                        <Target className="h-5 w-5 mr-2" style={{ color: sport.color }} />
                        Equipment Recommendations
                      </h4>
                      <ul className="space-y-2">
                        {sport.equipment.map((item, idx) => (
                          <li key={idx} className="text-[#333333] flex items-center space-x-2">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: sport.color }}></div>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Mentors */}
                    <div>
                      <h4 className="text-lg font-semibold text-[#333333] mb-3">Mentor Suggestions</h4>
                      <div className="space-y-3">
                        {sport.mentors.map((mentor, idx) => (
                          <div key={idx} className="flex items-center space-x-3 p-3 bg-[#F2F2F2] rounded-lg">
                            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-lg font-semibold text-white">
                              {mentor.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-[#333333]">{mentor.name}</div>
                              <div className="text-sm text-gray-600">{mentor.specialty}</div>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 text-yellow-400 fill-current" />
                              <span className="text-sm font-medium">{mentor.rating}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Upload Video */}
                    <div>
                      <h4 className="text-lg font-semibold text-[#333333] mb-3">Upload Your Practice Video</h4>
                      <button className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-gray-400 transition-colors">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600">Click to upload or drag and drop</p>
                        <p className="text-sm text-gray-500">MP4, MOV up to 100MB</p>
                      </button>
                    </div>

                    {/* Skill Goals */}
                    <div>
                      <h4 className="text-lg font-semibold text-[#333333] mb-3">Skill Goals & Milestones</h4>
                      <div className="space-y-2">
                        {sport.goals.map((goal, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-[#F2F2F2] rounded-lg">
                            <span className="text-[#333333]">{goal}</span>
                            <button
                              onClick={() => handleEarnBadge(sport.badge)}
                              className="px-3 py-1 text-sm font-medium text-white rounded-lg transition-colors"
                              style={{ backgroundColor: sport.color }}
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