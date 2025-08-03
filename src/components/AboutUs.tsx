import React from 'react';
import { Award, GraduationCap, Star, Users, Trophy } from 'lucide-react';

const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Meet Our <span className="text-[#FFA500]">Founders</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Passionate sports enthusiasts and technology innovators dedicated to transforming 
            how athletes train, compete, and achieve their dreams.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Vaishali Profile */}
          <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
            <div className="text-center mb-6">
              <div className="w-32 h-32 bg-gradient-to-br from-[#FFA500] to-[#e6940e] rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl font-bold text-white">V</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Vaishali Sharma</h3>
              <p className="text-[#FFA500] font-semibold">Co-Founder & CEO</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <GraduationCap className="h-5 w-5 text-[#FFA500] mt-1" />
                <div>
                  <h4 className="text-white font-semibold">Education</h4>
                  <p className="text-gray-300 text-sm">B.Tech in Computer Science, IIT Delhi</p>
                  <p className="text-gray-300 text-sm">MBA in Sports Management, ISB Hyderabad</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Award className="h-5 w-5 text-[#FFA500] mt-1" />
                <div>
                  <h4 className="text-white font-semibold">Experience</h4>
                  <p className="text-gray-300 text-sm">Former National Badminton Player</p>
                  <p className="text-gray-300 text-sm">10+ years in Sports Technology</p>
                  <p className="text-gray-300 text-sm">Ex-Google Sports Analytics Team</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Trophy className="h-5 w-5 text-[#FFA500] mt-1" />
                <div>
                  <h4 className="text-white font-semibold">Achievements</h4>
                  <p className="text-gray-300 text-sm">National Badminton Championship Winner</p>
                  <p className="text-gray-300 text-sm">Forbes 30 Under 30 Sports Category</p>
                  <p className="text-gray-300 text-sm">AI Sports Innovation Award 2023</p>
                </div>
              </div>
            </div>
          </div>

          {/* Vinamra Profile */}
          <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
            <div className="text-center mb-6">
              <div className="w-32 h-32 bg-gradient-to-br from-[#FFA500] to-[#e6940e] rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl font-bold text-white">V</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Vinamra Bajaj</h3>
              <p className="text-[#FFA500] font-semibold">Co-Founder & CTO</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <GraduationCap className="h-5 w-5 text-[#FFA500] mt-1" />
                <div>
                  <h4 className="text-white font-semibold">Education</h4>
                  <p className="text-gray-300 text-sm">B.Tech in Information Technology, NIT Surat</p>
                  <p className="text-gray-300 text-sm">MS in Computer Science, Stanford University</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Award className="h-5 w-5 text-[#FFA500] mt-1" />
                <div>
                  <h4 className="text-white font-semibold">Experience</h4>
                  <p className="text-gray-300 text-sm">Former Tennis State Champion</p>
                  <p className="text-gray-300 text-sm">12+ years in Software Engineering</p>
                  <p className="text-gray-300 text-sm">Ex-Microsoft AI Research Team</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Trophy className="h-5 w-5 text-[#FFA500] mt-1" />
                <div>
                  <h4 className="text-white font-semibold">Achievements</h4>
                  <p className="text-gray-300 text-sm">State Tennis Championship Winner</p>
                  <p className="text-gray-300 text-sm">IEEE Best Paper Award 2022</p>
                  <p className="text-gray-300 text-sm">Tech Innovation Leader Award 2023</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Company Story */}
        <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 mb-16">
          <h3 className="text-3xl font-bold text-white mb-6 text-center">Our Story</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-300 mb-4">
                Founded in 2022, Polymath Sports was born from a shared passion for sports and technology. 
                As former athletes ourselves, we understood the challenges of finding quality mentorship, 
                tracking progress effectively, and optimizing performance through proper nutrition.
              </p>
              <p className="text-gray-300 mb-4">
                Our mission is to democratize access to world-class sports training by leveraging 
                cutting-edge technology, AI-powered analysis, and connecting athletes with expert mentors 
                from around the globe.
              </p>
            </div>
            <div>
              <p className="text-gray-300 mb-4">
                Today, we serve over 50,000 athletes across multiple sports, helping them achieve their 
                dreams through personalized training programs, video analysis, and expert guidance. 
                Our platform has produced numerous champions, including Olympic athletes and international competitors.
              </p>
              <p className="text-gray-300">
                We believe that every athlete deserves access to the best training resources, regardless of 
                their location or background. That's why we're committed to making elite sports training 
                accessible to everyone.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-[#FFA500] rounded-full mx-auto mb-4 flex items-center justify-center">
              <Star className="h-8 w-8 text-white" />
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Excellence</h4>
            <p className="text-gray-300">
              We strive for excellence in everything we do, from our technology to our mentorship programs.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-[#FFA500] rounded-full mx-auto mb-4 flex items-center justify-center">
              <Users className="h-8 w-8 text-white" />
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Community</h4>
            <p className="text-gray-300">
              Building a supportive community of athletes, mentors, and sports enthusiasts worldwide.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-[#FFA500] rounded-full mx-auto mb-4 flex items-center justify-center">
              <Trophy className="h-8 w-8 text-white" />
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Innovation</h4>
            <p className="text-gray-300">
              Continuously innovating with the latest technology to enhance athletic performance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs; 