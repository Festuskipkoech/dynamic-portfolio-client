import React from 'react';
import { THEME_CLASSES } from '../../utils/theme';

const LoadingScreen = () => {
  return (
    <div className={`min-h-screen flex items-center justify-center ${THEME_CLASSES.GRADIENTS.BACKGROUND}`}>
      <div className="text-center">
        {/* Main Loading Animation */}
        <div className="relative mb-8">
          <div className={`w-20 h-20 rounded-full ${THEME_CLASSES.GRADIENTS.PRIMARY} animate-pulse mx-auto`}></div>
          <div className="absolute inset-0 w-20 h-20 rounded-full border-4 border-transparent border-t-blue-600 animate-spin mx-auto"></div>
        </div>

        {/* Loading Text */}
        <h2 className={`text-2xl font-bold mb-2 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
          Loading Portfolio
        </h2>
        <p className="text-gray-600 animate-pulse">
          Preparing something awesome for you...
        </p>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-2 mt-4">
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;