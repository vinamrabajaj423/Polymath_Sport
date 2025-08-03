import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook, MessageCircle, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get in <span className="text-[#FFA500]">Touch</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Have questions about our platform? Want to join our team of mentors? 
            We'd love to hear from you. Reach out to us through any of the channels below.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#FFA500] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Email</h4>
                    <a 
                      href="mailto:polymathsport42@gmail.com" 
                      className="text-[#FFA500] hover:text-[#e6940e] transition-colors"
                    >
                      polymathsport42@gmail.com
                    </a>
                    <p className="text-gray-400 text-sm mt-1">We typically respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#FFA500] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Phone</h4>
                    <a 
                      href="tel:+91-9876543210" 
                      className="text-[#FFA500] hover:text-[#e6940e] transition-colors"
                    >
                      +91 98765 43210
                    </a>
                    <p className="text-gray-400 text-sm mt-1">Mon-Fri: 9:00 AM - 6:00 PM IST</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#FFA500] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Office</h4>
                    <p className="text-gray-300">
                      Polymath Sports Headquarters<br />
                      Tech Park, Sector 62<br />
                      Noida, Uttar Pradesh 201301<br />
                      India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <Clock className="h-5 w-5 text-[#FFA500] mr-2" />
                Business Hours
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-300">Monday - Friday</span>
                  <span className="text-white font-medium">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Saturday</span>
                  <span className="text-white font-medium">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Sunday</span>
                  <span className="text-white font-medium">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media & Quick Contact */}
          <div className="space-y-8">
            {/* Social Media */}
            <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6">Follow Us</h3>
              <p className="text-gray-300 mb-6">
                Stay updated with the latest news, athlete success stories, and training tips.
              </p>
              
              <div className="space-y-4">
                <a 
                  href="https://linkedin.com/company/polymath-sports" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors group"
                >
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                    <Linkedin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold group-hover:text-[#FFA500] transition-colors">LinkedIn</h4>
                    <p className="text-gray-400 text-sm">Connect with our professional network</p>
                  </div>
                </a>

                <a 
                  href="https://instagram.com/polymathsports" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <Instagram className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold group-hover:text-[#FFA500] transition-colors">Instagram</h4>
                    <p className="text-gray-400 text-sm">Follow our athlete journey stories</p>
                  </div>
                </a>

                <a 
                  href="https://facebook.com/polymathsports" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors group"
                >
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                    <Facebook className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold group-hover:text-[#FFA500] transition-colors">Facebook</h4>
                    <p className="text-gray-400 text-sm">Join our sports community</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <MessageCircle className="h-5 w-5 text-[#FFA500] mr-2" />
                Quick Message
              </h3>
              <form className="space-y-4">
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-[#FFA500] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    placeholder="Your Email"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-[#FFA500] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <textarea 
                    placeholder="Your Message"
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-[#FFA500] focus:outline-none transition-colors resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-[#FFA500] text-white py-3 rounded-lg font-semibold hover:bg-[#e6940e] transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Frequently Asked Questions</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-white font-semibold mb-2">How do I get started?</h4>
              <p className="text-gray-300 text-sm">
                Simply sign up for an account, complete your profile, and we'll match you with the perfect mentor for your sport and skill level.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">What sports do you support?</h4>
              <p className="text-gray-300 text-sm">
                We currently support Badminton, Tennis, Table Tennis, and are expanding to include more sports soon.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">How much does it cost?</h4>
              <p className="text-gray-300 text-sm">
                We offer various subscription plans starting from ₹999/month. Contact us for detailed pricing information.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Can I become a mentor?</h4>
              <p className="text-gray-300 text-sm">
                Yes! If you have professional experience in sports, we'd love to hear from you. Email us your credentials.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact; 