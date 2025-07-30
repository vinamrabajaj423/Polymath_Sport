import React from 'react';
import { X, Award, Star } from 'lucide-react';

interface BadgeModalProps {
  badge: { title: string; discount: string };
  onClose: () => void;
}

const BadgeModal: React.FC<BadgeModalProps> = ({ badge, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full relative animate-bounce-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="h-6 w-6" />
        </button>
        
        <div className="text-center space-y-6">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-[#FFA500] to-[#FF6B35] rounded-full flex items-center justify-center mx-auto animate-pulse">
              <Award className="h-12 w-12 text-white" />
            </div>
            <div className="absolute -top-2 -right-2">
              <Star className="h-8 w-8 text-yellow-400 fill-current animate-spin-slow" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-[#333333]">🎉 Congratulations!</h3>
            <p className="text-lg font-semibold text-[#2ECC71]">
              You earned a {badge.title}!
            </p>
          </div>
          
          <div className="bg-gradient-to-r from-[#2ECC71] to-[#3498DB] rounded-xl p-4 text-white">
            <p className="text-lg font-semibold mb-2">Special Reward Unlocked!</p>
            <p className="text-2xl font-bold">{badge.discount} OFF</p>
            <p className="text-sm">your next premium plan</p>
          </div>
          
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 bg-[#FFA500] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#e6940e] transition-colors"
            >
              Claim Reward
            </button>
            <button
              onClick={onClose}
              className="flex-1 border-2 border-[#2ECC71] text-[#2ECC71] px-6 py-3 rounded-xl font-semibold hover:bg-[#2ECC71] hover:text-white transition-colors"
            >
              Continue Training
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BadgeModal;