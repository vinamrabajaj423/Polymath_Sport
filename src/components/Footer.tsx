import React from 'react';
import { Phone, Mail, ExternalLink, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#333333] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-[#2ECC71]">Polymath Sports</h3>
            <p className="text-gray-300">
              Your comprehensive multi-sport training platform powered by AI technology.
            </p>
            <div className="flex items-center space-x-2 text-gray-300">
              <Heart className="h-4 w-4 text-red-400" />
              <span className="text-sm">Thanks for visiting our site – Think Tank Titans</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-300 hover:text-[#2ECC71] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-[#2ECC71] transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#2ECC71] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#2ECC71] transition-colors">
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Information</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-[#2ECC71]" />
                <div className="space-y-1">
                  <a href="tel:8851432650" className="text-gray-300 hover:text-white transition-colors">
                    8851432650
                  </a>
                  <br />
                  <a href="tel:9664305848" className="text-gray-300 hover:text-white transition-colors">
                    9664305848
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-[#2ECC71] mt-0.5" />
                <div className="space-y-1">
                  <a href="mailto:vinamrabajaj16@gmail.com" className="text-gray-300 hover:text-white transition-colors block">
                    vinamrabajaj16@gmail.com
                  </a>
                  <a href="mailto:gargvaishali472@gmail.com" className="text-gray-300 hover:text-white transition-colors block">
                    gargvaishali472@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* LinkedIn */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Connect With Us</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.linkedin.com/in/vinamra-bajaj-b83618327/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-300 hover:text-[#3498DB] transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Vinamra Bajaj</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/vaishali-garg-837437332/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-300 hover:text-[#3498DB] transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Vaishali Garg</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-300">
            © 2025 Polymath Sports. All rights reserved. | Built with ❤️ by Think Tank Titans
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;