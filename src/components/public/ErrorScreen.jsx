import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { THEME_CLASSES } from '../../utils/theme';

const ErrorScreen = ({ error, onRetry }) => {
  return (
    <div className={`min-h-screen flex items-center justify-center ${THEME_CLASSES.GRADIENTS.BACKGROUND} px-4`}>
      <div className="text-center max-w-md">
        {/* Error Icon */}
        <div className="mb-8">
          <AlertTriangle className="w-20 h-20 text-red-500 mx-auto" />
        </div>

        {/* Error Message */}
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Oops! Something went wrong
        </h2>
        
        <p className="text-gray-600 mb-8 leading-relaxed">
          We're having trouble loading the portfolio content. This might be a temporary issue.
        </p>

        {/* Error Details (in development) */}
        {process.env.NODE_ENV === 'development' && error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-left">
            <h3 className="font-semibold text-red-800 mb-2">Error Details:</h3>
            <p className="text-red-700 text-sm font-mono">{error}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={onRetry}
            className={`${THEME_CLASSES.BUTTONS.PRIMARY} flex items-center mx-auto`}
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Try Again
          </button>

          <button
            onClick={() => window.location.reload()}
            className={`${THEME_CLASSES.BUTTONS.SECONDARY} flex items-center mx-auto`}
          >
            <Home className="w-5 h-5 mr-2" />
            Reload Page
          </button>
        </div>

        {/* Help Text */}
        <p className="text-gray-500 text-sm mt-8">
          If the problem persists, please check your internet connection or try again later.
        </p>
      </div>
    </div>
  );
};

export default ErrorScreen;