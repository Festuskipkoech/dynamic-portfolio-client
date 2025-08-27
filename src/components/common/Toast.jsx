import React, { useEffect } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import { UI_CONSTANTS } from '../../utils/constants';

const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, UI_CONSTANTS.TOAST_DURATION);
    
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed top-4 right-4 z-50 flex items-center px-4 py-3 rounded-lg shadow-lg transition-all duration-300 animate-slide-in ${
      type === 'success' 
        ? 'bg-green-50 border border-green-200 text-green-800' 
        : 'bg-red-50 border border-red-200 text-red-800'
    }`}>
      {type === 'success' ? (
        <CheckCircle className="w-5 h-5 mr-2" />
      ) : (
        <XCircle className="w-5 h-5 mr-2" />
      )}
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
};

export default Toast;