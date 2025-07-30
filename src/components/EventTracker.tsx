import React, { useState } from 'react';
import { Calendar, Plus, Activity, Target, TrendingUp, Clock } from 'lucide-react';

const EventTracker: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [activities, setActivities] = useState<{ [key: string]: Array<{ activity: string; calories: number; time: string }> }>({
    [new Date().toISOString().split('T')[0]]: [
      { activity: "Badminton Training", calories: 450, time: "09:00" },
      { activity: "Gym Workout", calories: 300, time: "18:30" }
    ]
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [newActivity, setNewActivity] = useState({ activity: '', calories: '', time: '' });

  const handleAddActivity = () => {
    if (newActivity.activity && newActivity.calories && newActivity.time) {
      const updatedActivities = {
        ...activities,
        [selectedDate]: [
          ...(activities[selectedDate] || []),
          {
            activity: newActivity.activity,
            calories: parseInt(newActivity.calories),
            time: newActivity.time
          }
        ]
      };
      setActivities(updatedActivities);
      setNewActivity({ activity: '', calories: '', time: '' });
      setShowAddForm(false);
    }
  };

  const getDayActivities = (date: string) => activities[date] || [];
  const getTotalCalories = (date: string) => 
    getDayActivities(date).reduce((sum, activity) => sum + activity.calories, 0);

  const getWeeklyStats = () => {
    const today = new Date();
    const weekDates = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      return date.toISOString().split('T')[0];
    });
    
    const totalCalories = weekDates.reduce((sum, date) => sum + getTotalCalories(date), 0);
    const totalActivities = weekDates.reduce((sum, date) => sum + getDayActivities(date).length, 0);
    
    return { totalCalories, totalActivities };
  };

  const weeklyStats = getWeeklyStats();

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#333333]">
            Event <span className="text-[#2ECC71]">Tracker</span>
          </h2>
          <p className="text-xl text-[#333333] max-w-3xl mx-auto">
            Log your daily activities, track calories burned, and monitor your progress over time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stats Cards */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-gradient-to-br from-[#2ECC71] to-[#27ae60] rounded-2xl p-6 text-white">
              <div className="flex items-center space-x-3 mb-4">
                <Activity className="h-8 w-8" />
                <h3 className="text-xl font-bold">Weekly Summary</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>Total Activities</span>
                  <span className="text-2xl font-bold">{weeklyStats.totalActivities}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Calories Burned</span>
                  <span className="text-2xl font-bold">{weeklyStats.totalCalories}</span>
                </div>
              </div>
            </div>

            <div className="bg-[#F2F2F2] rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Target className="h-6 w-6 text-[#3498DB]" />
                <h3 className="text-lg font-bold text-[#333333]">Daily Goal</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[#333333]">Target Calories</span>
                  <span className="font-bold text-[#3498DB]">500</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-[#3498DB] h-3 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min((getTotalCalories(selectedDate) / 500) * 100, 100)}%` }}
                  ></div>
                </div>
                <p className="text-sm text-[#333333]">
                  {getTotalCalories(selectedDate)}/500 calories burned today
                </p>
              </div>
            </div>
          </div>

          {/* Calendar and Activities */}
          <div className="lg:col-span-2 space-y-6">
            {/* Date Picker */}
            <div className="bg-[#F2F2F2] rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-6 w-6 text-[#2ECC71]" />
                  <h3 className="text-xl font-bold text-[#333333]">Activity Log</h3>
                </div>
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="flex items-center space-x-2 bg-[#FFA500] text-white px-4 py-2 rounded-lg hover:bg-[#e6940e] transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Activity</span>
                </button>
              </div>

              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2ECC71] focus:border-transparent"
              />

              {/* Add Activity Form */}
              {showAddForm && (
                <div className="bg-white rounded-xl p-4 mb-4 border border-gray-200">
                  <h4 className="font-semibold text-[#333333] mb-3">Add New Activity</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder="Activity name"
                      value={newActivity.activity}
                      onChange={(e) => setNewActivity({...newActivity, activity: e.target.value})}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2ECC71] focus:border-transparent"
                    />
                    <input
                      type="number"
                      placeholder="Calories burned"
                      value={newActivity.calories}
                      onChange={(e) => setNewActivity({...newActivity, calories: e.target.value})}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2ECC71] focus:border-transparent"
                    />
                    <input
                      type="time"
                      value={newActivity.time}
                      onChange={(e) => setNewActivity({...newActivity, time: e.target.value})}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2ECC71] focus:border-transparent"
                    />
                  </div>
                  <div className="flex space-x-2 mt-3">
                    <button
                      onClick={handleAddActivity}
                      className="bg-[#2ECC71] text-white px-4 py-2 rounded-lg hover:bg-[#27ae60] transition-colors"
                    >
                      Add Activity
                    </button>
                    <button
                      onClick={() => setShowAddForm(false)}
                      className="border border-gray-300 text-[#333333] px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Activities List */}
              <div className="space-y-3">
                {getDayActivities(selectedDate).length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Activity className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                    <p>No activities logged for this date</p>
                  </div>
                ) : (
                  getDayActivities(selectedDate).map((activity, index) => (
                    <div key={index} className="bg-white rounded-xl p-4 flex items-center justify-between shadow-sm">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-[#2ECC71] rounded-full"></div>
                        <div>
                          <h4 className="font-medium text-[#333333]">{activity.activity}</h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{activity.time}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <TrendingUp className="h-3 w-3" />
                              <span>{activity.calories} cal</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventTracker;