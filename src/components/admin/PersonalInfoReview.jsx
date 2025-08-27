import React from 'react';
import { Eye, Smartphone, Monitor } from 'lucide-react';
import HeroSection from '../portfolio/HeroSection';
import AboutSection from '../portfolio/AboutSection';
import ContactSection from '../portfolio/ContactSection';

const PersonalInfoPreview = ({ personalInfo, isLoading }) => {
  const [viewMode, setViewMode] = React.useState('desktop'); // desktop, mobile

  if (isLoading) {
    return (
      <div className="bg-gray-100 p-6 rounded-xl">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-600 border-t-transparent mx-auto mb-4"></div>
            <p className="text-gray-600">Loading preview...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 p-6 rounded-xl h-full">
      {/* Preview Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Eye className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Live Preview</h3>
        </div>
        
        {/* View Mode Toggle */}
        <div className="flex items-center space-x-2 bg-white rounded-lg p-1">
          <button
            onClick={() => setViewMode('desktop')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              viewMode === 'desktop'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Monitor className="w-4 h-4" />
            <span>Desktop</span>
          </button>
          <button
            onClick={() => setViewMode('mobile')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              viewMode === 'mobile'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Mobile</span>
          </button>
        </div>
      </div>

      {/* Preview Container */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
        <div className={`transition-all duration-300 ${
          viewMode === 'mobile' ? 'max-w-sm mx-auto' : 'w-full'
        }`}>
          {/* Browser-like Header */}
          <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <div className="flex space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="flex-1 bg-white rounded px-3 py-1 text-sm text-gray-600 border border-gray-200 ml-4">
                yourportfolio.com
              </div>
            </div>
          </div>

          {/* Preview Content */}
          <div className={`overflow-y-auto ${
            viewMode === 'mobile' ? 'max-h-96' : 'max-h-[600px]'
          }`}>
            <div className="p-6 space-y-8">
              {/* Hero Section */}
              <HeroSection personalInfo={personalInfo} />
              
              {/* About Section */}
              <AboutSection personalInfo={personalInfo} />
              
              {/* Contact Section */}
              <ContactSection personalInfo={personalInfo} />
            </div>
          </div>
        </div>
      </div>

      {/* Preview Info */}
      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-800">
          <span className="font-medium">💡 Preview Tip:</span> Changes you make in the form will be reflected here in real-time. 
          This is how your portfolio will look to visitors.
        </p>
      </div>
    </div>
  );
};

export default PersonalInfoPreview;