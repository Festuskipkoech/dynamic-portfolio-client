import React from 'react';
import { User } from 'lucide-react';

const AboutSection = ({ personalInfo }) => {
  if (!personalInfo) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-300 rounded mb-4 w-32"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-300 rounded w-full"></div>
            <div className="h-4 bg-gray-300 rounded w-5/6"></div>
            <div className="h-4 bg-gray-300 rounded w-4/5"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center mb-6">
        <User className="w-6 h-6 text-blue-600 mr-3" />
        <h3 className="text-2xl font-bold text-gray-900">About Me</h3>
      </div>

      <div className="prose prose-gray max-w-none">
        {personalInfo.bio ? (
          <p className="text-gray-600 leading-relaxed whitespace-pre-line">
            {personalInfo.bio}
          </p>
        ) : (
          <div className="text-gray-400 italic p-8 text-center border-2 border-dashed border-gray-200 rounded-lg">
            <User className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Add your bio to tell visitors about your background, experience, and what drives you professionally.</p>
          </div>
        )}
      </div>

      {/* Professional Summary */}
      {personalInfo.title && (
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h4 className="text-lg font-semibold text-gray-900 mb-3">Professional Focus</h4>
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-blue-800 font-medium">{personalInfo.title}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AboutSection;