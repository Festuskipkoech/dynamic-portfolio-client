import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import { API_BASE_URL } from '../../utils/constants';

const HeroSection = ({ personalInfo }) => {
  if (!personalInfo) {
    return (
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-xl animate-pulse">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
          <div className="h-8 bg-gray-300 rounded mb-2 max-w-xs mx-auto"></div>
          <div className="h-6 bg-gray-300 rounded mb-4 max-w-sm mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-xl">
      <div className="text-center">
        {/* Profile Image */}
        <div className="mb-6">
          {personalInfo.profile_image ? (
            <img
              src={`${API_BASE_URL}${personalInfo.profile_image}`}
              alt={personalInfo.full_name || 'Profile'}
              className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-white shadow-lg"
            />
          ) : (
            <div className="w-24 h-24 rounded-full mx-auto bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center border-4 border-white shadow-lg">
              <span className="text-white text-2xl font-bold">
                {personalInfo.full_name ? personalInfo.full_name.charAt(0).toUpperCase() : '?'}
              </span>
            </div>
          )}
        </div>

        {/* Name and Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {personalInfo.full_name || 'Your Name'}
        </h1>
        <h2 className="text-xl text-blue-600 font-semibold mb-4">
          {personalInfo.title || 'Your Professional Title'}
        </h2>

        {/* Bio */}
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
          {personalInfo.bio || 'Share your professional story and what makes you unique...'}
        </p>

        {/* Contact Info */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          {personalInfo.location && (
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>{personalInfo.location}</span>
            </div>
          )}
          {personalInfo.email && (
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;