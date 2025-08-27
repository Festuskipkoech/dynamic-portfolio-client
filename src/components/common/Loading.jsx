import React from 'react';
import { Loader } from 'lucide-react';

const Loading = ({ message = 'Loading...' }) => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="flex flex-col items-center">
      <Loader className="w-8 h-8 animate-spin text-blue-600 mb-4" />
      <p className="text-gray-600">{message}</p>
    </div>
  </div>
);

export default Loading;