import React, { useState } from 'react';
import { 
  User, 
  Trophy, 
  TrendingUp, 
  Apple, 
  Star,
  Settings,
  MessageCircle,
  LogOut,
  Video,
  Upload,
  Play,
  ExternalLink,
  Users,
  MapPin,
  DollarSign,
  Calendar
} from 'lucide-react';

interface DashboardProps {
  user: { name: string; email: string } | null;
  isLoggedIn: boolean;
  onLogout: () => void;
}

type DashboardSection = 'profile' | 'diet' | 'progress' | 'settings' | 'mentor' | 'video' | 'competitions';

const Dashboard: React.FC<DashboardProps> = ({ user, isLoggedIn, onLogout }) => {
  const [currentSection, setCurrentSection] = useState<DashboardSection>('profile');

  // If user is not logged in, show a message to log in
  if (!isLoggedIn || !user) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6">
        <div className="max-w-4xl mx-auto bg-gray-800 rounded-xl p-8 text-center">
          <h1 className="text-3xl font-bold mb-4">Welcome to Polymath Sports</h1>
          <p className="text-gray-300 mb-8">Please log in to access your dashboard and training tools.</p>
          <button 
            onClick={() => window.location.href = '/#login'}
            className="bg-[#FFA500] hover:bg-[#e69500] text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            Go to Login Page
          </button>
        </div>
      </div>
    );
  }

  // For logged-in users, show the full dashboard
  const displayUser = user;

  const navigationItems = [
    { id: 'profile', label: 'Profile', icon: User, color: 'text-blue-400' },
    { id: 'diet', label: 'Diet Suggestions', icon: Apple, color: 'text-red-400' },
    { id: 'progress', label: 'Your Progress', icon: TrendingUp, color: 'text-green-400' },
    { id: 'video', label: 'Video Analysis', icon: Video, color: 'text-indigo-400' },
    { id: 'competitions', label: 'Competitions', icon: Trophy, color: 'text-orange-400' },
    { id: 'settings', label: 'Settings', icon: Settings, color: 'text-purple-400' },
    { id: 'mentor', label: 'Contact Mentor', icon: MessageCircle, color: 'text-yellow-400' },
  ];

  const renderProfileSection = () => (
    <div className="space-y-6">
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center">
          <User className="h-5 w-5 mr-2 text-blue-400" />
          Profile Information
        </h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
              {displayUser.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">{displayUser.name}</h3>
              <p className="text-gray-400">{displayUser.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-700">
            <div>
              <p className="text-gray-400 text-sm">Member Since</p>
              <p className="text-white font-medium">January 2024</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Current Level</p>
              <p className="text-white font-medium">Intermediate</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-bold text-white mb-4">Quick Stats</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-gray-700/50 rounded-lg">
            <p className="text-2xl font-bold text-white">45</p>
            <p className="text-gray-400 text-sm">Total Sessions</p>
          </div>
          <div className="text-center p-4 bg-gray-700/50 rounded-lg">
            <p className="text-2xl font-bold text-white">7</p>
            <p className="text-gray-400 text-sm">Day Streak</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDietSection = () => (
    <div className="space-y-6">
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center">
          <Apple className="h-5 w-5 mr-2 text-red-400" />
          Today's Diet Plan
        </h2>
        <div className="space-y-4">
          {[
            { meal: 'Breakfast', suggestion: 'Oatmeal with berries and nuts', calories: 350, protein: '12g', timing: '7:00 AM' },
            { meal: 'Pre-workout', suggestion: 'Banana with almond butter', calories: 200, protein: '6g', timing: '5:30 PM' },
            { meal: 'Post-workout', suggestion: 'Protein shake with banana', calories: 280, protein: '25g', timing: '7:00 PM' },
            { meal: 'Dinner', suggestion: 'Grilled chicken with quinoa', calories: 450, protein: '35g', timing: '8:30 PM' }
          ].map((meal, index) => (
            <div key={index} className="p-4 bg-gray-700/50 rounded-lg border border-gray-600">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-white">{meal.meal}</h3>
                <span className="text-xs text-gray-400">{meal.timing}</span>
              </div>
              <p className="text-sm text-gray-300 mb-2">{meal.suggestion}</p>
              <div className="flex justify-between text-xs text-gray-400">
                <span>{meal.calories} cal</span>
                <span>{meal.protein} protein</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProgressSection = () => (
    <div className="space-y-6">
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center">
          <TrendingUp className="h-5 w-5 mr-2 text-green-400" />
          Sports Progress
        </h2>
        <div className="space-y-4">
          {[
            { name: 'Badminton', progress: 75, icon: '🏸', mentor: 'Sarah Chen' },
            { name: 'Tennis', progress: 45, icon: '🎾', mentor: 'Mike Rodriguez' },
            { name: 'Table Tennis', progress: 30, icon: '🏓', mentor: 'Li Wei' }
          ].map((sport, index) => (
            <div key={index} className="p-4 bg-gray-700/50 rounded-lg border border-gray-600">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{sport.icon}</span>
                  <div>
                    <h3 className="font-semibold text-white">{sport.name}</h3>
                    <p className="text-sm text-gray-400">Mentor: {sport.mentor}</p>
                  </div>
                </div>
                <span className="text-white font-medium">{sport.progress}%</span>
              </div>
              <div className="w-full bg-gray-600 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${sport.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-bold text-white mb-4">Weekly Progress</h3>
        <div className="grid grid-cols-7 gap-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
            <div key={index} className="text-center">
              <div className={`p-3 rounded-lg border ${
                index < 3 ? 'border-green-500 bg-green-500/20' : 'border-gray-600 bg-gray-700/50'
              }`}>
                <p className="text-sm font-medium text-white">{day}</p>
                <p className="text-xs text-gray-400">2h</p>
                {index < 3 && (
                  <div className="w-2 h-2 bg-green-400 rounded-full mx-auto mt-1"></div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSettingsSection = () => (
    <div className="space-y-6">
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center">
          <Settings className="h-5 w-5 mr-2 text-purple-400" />
          Account Settings
        </h2>
        <div className="space-y-4">
          <div className="p-4 bg-gray-700/50 rounded-lg border border-gray-600">
            <h3 className="font-semibold text-white mb-2">Notifications</h3>
            <p className="text-sm text-gray-300 mb-3">Manage your notification preferences</p>
            <button className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors">
              Configure
            </button>
          </div>
          <div className="p-4 bg-gray-700/50 rounded-lg border border-gray-600">
            <h3 className="font-semibold text-white mb-2">Privacy</h3>
            <p className="text-sm text-gray-300 mb-3">Control your privacy settings</p>
            <button className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors">
              Manage
            </button>
          </div>
          <div className="p-4 bg-gray-700/50 rounded-lg border border-gray-600">
            <h3 className="font-semibold text-white mb-2">Preferences</h3>
            <p className="text-sm text-gray-300 mb-3">Customize your experience</p>
            <button className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors">
              Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMentorSection = () => (
    <div className="space-y-6">
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center">
          <MessageCircle className="h-5 w-5 mr-2 text-yellow-400" />
          Contact Your Mentor
        </h2>
        <div className="space-y-4">
          {[
            { name: 'Sarah Chen', sport: 'Badminton', rating: 4.9, available: true },
            { name: 'Mike Rodriguez', sport: 'Tennis', rating: 4.9, available: true },
            { name: 'Li Wei', sport: 'Table Tennis', rating: 4.8, available: false }
          ].map((mentor, index) => (
            <div key={index} className="p-4 bg-gray-700/50 rounded-lg border border-gray-600">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                    {mentor.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{mentor.name}</h3>
                    <p className="text-sm text-gray-400">{mentor.sport} Mentor</p>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-white">{mentor.rating}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-sm ${mentor.available ? 'text-green-400' : 'text-gray-400'}`}>
                  {mentor.available ? 'Available' : 'Busy'}
                </span>
                <button 
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    mentor.available 
                      ? 'bg-yellow-500 text-white hover:bg-yellow-600' 
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                  disabled={!mentor.available}
                >
                  Message
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderVideoSection = () => (
    <div className="space-y-6">
      {/* Upload Video */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center">
          <Video className="h-5 w-5 mr-2 text-indigo-400" />
          Video Analysis
        </h2>
        <p className="text-gray-400 mb-6">Upload or record a video of your technique for personalized feedback from mentors</p>
        
        <div className="space-y-4">
          {/* Upload Area */}
          <div className="border-2 border-dashed border-gray-600 rounded-xl p-8 text-center hover:border-indigo-500 transition-colors">
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Upload Your Video</h3>
            <p className="text-gray-400 mb-4">Drag and drop your video file or click to browse</p>
            <button className="bg-indigo-500 text-white px-6 py-3 rounded-lg hover:bg-indigo-600 transition-colors">
              Choose File
            </button>
            <p className="text-xs text-gray-500 mt-2">MP4, MOV, AVI up to 100MB</p>
          </div>

          {/* Record Video */}
          <div className="bg-gray-700/50 rounded-xl p-6 border border-gray-600">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Play className="h-5 w-5 mr-2 text-green-400" />
              Record New Video
            </h3>
            <p className="text-gray-400 mb-4">Record your technique directly from your device camera</p>
            <button className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors">
              Start Recording
            </button>
          </div>
        </div>
      </div>

      {/* Recent Videos */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-bold text-white mb-4">Recent Videos</h3>
        <div className="space-y-4">
          {[
            { title: 'Badminton Serve Technique', date: '2 days ago', status: 'Analyzed', mentor: 'Sarah Chen' },
            { title: 'Tennis Forehand Practice', date: '1 week ago', status: 'Pending', mentor: 'Mike Rodriguez' },
            { title: 'Table Tennis Backhand', date: '2 weeks ago', status: 'Analyzed', mentor: 'Li Wei' }
          ].map((video, index) => (
            <div key={index} className="p-4 bg-gray-700/50 rounded-lg border border-gray-600">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                    <Video className="h-6 w-6 text-indigo-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{video.title}</h4>
                    <p className="text-sm text-gray-400">Mentor: {video.mentor} • {video.date}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    video.status === 'Analyzed' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {video.status}
                  </span>
                  <button className="text-indigo-400 hover:text-indigo-300">
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCompetitionsSection = () => (
    <div className="space-y-6">
      {/* Upcoming Competitions */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center">
          <Trophy className="h-5 w-5 mr-2 text-orange-400" />
          Upcoming Competitions
        </h2>
        <p className="text-gray-400 mb-6">Discover and apply for upcoming sports competitions</p>
        
        <div className="space-y-4">
          {[
            {
              name: 'National Badminton Championship 2024',
              sport: 'Badminton',
              date: 'March 15-20, 2024',
              location: 'Delhi Sports Complex, New Delhi',
              prize: '$10,000',
              participants: '128 players',
              deadline: 'February 28, 2024',
              level: 'Intermediate to Advanced',
              description: 'Annual national championship featuring top players from across the country. Categories include Men\'s Singles, Women\'s Singles, and Mixed Doubles.',
              requirements: 'Valid sports license, minimum 2 years experience',
              registrationFee: '$150'
            },
            {
              name: 'Tennis Open Tournament',
              sport: 'Tennis',
              date: 'April 5-12, 2024',
              location: 'Mumbai Tennis Club, Mumbai',
              prize: '$15,000',
              participants: '64 players',
              deadline: 'March 20, 2024',
              level: 'All Levels',
              description: 'Open tennis tournament welcoming players of all skill levels. Separate categories for beginners, intermediate, and advanced players.',
              requirements: 'Age 16+, basic tennis equipment',
              registrationFee: '$100'
            },
            {
              name: 'Table Tennis State Championship',
              sport: 'Table Tennis',
              date: 'May 10-15, 2024',
              location: 'Chennai Indoor Stadium, Chennai',
              prize: '$5,000',
              participants: '96 players',
              deadline: 'April 25, 2024',
              level: 'Intermediate to Advanced',
              description: 'State-level table tennis championship with multiple age categories and skill divisions.',
              requirements: 'State resident, minimum 1 year experience',
              registrationFee: '$75'
            }
          ].map((competition, index) => (
            <div key={index} className="p-6 bg-gray-700/50 rounded-xl border border-gray-600">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-2">{competition.name}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {competition.date}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {competition.location}
                    </span>
                    <span className="flex items-center">
                      <DollarSign className="h-4 w-4 mr-1" />
                      {competition.prize}
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {competition.participants}
                    </span>
                  </div>
                  <p className="text-gray-300 mb-3">{competition.description}</p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-400">Level:</span>
                      <span className="text-white ml-2">{competition.level}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Registration Fee:</span>
                      <span className="text-white ml-2">{competition.registrationFee}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Requirements:</span>
                      <span className="text-white ml-2">{competition.requirements}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Application Deadline:</span>
                      <span className="text-white ml-2">{competition.deadline}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-gray-600">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-400">Status:</span>
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs">Open for Applications</span>
                </div>
                <button className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors flex items-center space-x-2">
                  <ExternalLink className="h-4 w-4" />
                  <span>Apply Now</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* My Applications */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-bold text-white mb-4">My Applications</h3>
        <div className="space-y-3">
          {[
            { competition: 'National Badminton Championship 2024', status: 'Applied', date: 'Jan 15, 2024' },
            { competition: 'Tennis Open Tournament', status: 'Under Review', date: 'Jan 10, 2024' }
          ].map((app, index) => (
            <div key={index} className="p-4 bg-gray-700/50 rounded-lg border border-gray-600">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-white">{app.competition}</h4>
                  <p className="text-sm text-gray-400">Applied on {app.date}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  app.status === 'Applied' 
                    ? 'bg-blue-500/20 text-blue-400' 
                    : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {app.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentSection) {
      case 'profile':
        return renderProfileSection();
      case 'diet':
        return renderDietSection();
      case 'progress':
        return renderProgressSection();
      case 'video':
        return renderVideoSection();
      case 'competitions':
        return renderCompetitionsSection();
      case 'settings':
        return renderSettingsSection();
      case 'mentor':
        return renderMentorSection();
      default:
        return renderProfileSection();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
      <div className="flex h-full">
        {/* Sidebar */}
        <div className="w-80 bg-gray-900 border-r border-gray-700 flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-gray-700">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-white">Dashboard</h1>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <div className="space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentSection(item.id as DashboardSection)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    currentSection === item.id
                      ? 'bg-gray-700 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <item.icon className={`h-5 w-5 ${item.color}`} />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-gray-700">
            <button
              onClick={onLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut className="h-5 w-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-gray-800 overflow-y-auto">
          <div className="p-8">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 