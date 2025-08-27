// API Configuration
export const API_BASE_URL = 'http://localhost:8000';

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/api/v1/admin/login',
  PUBLIC_PORTFOLIO: '/api/v1/portfolio',
  PUBLIC_PROJECT_DETAILS: '/api/v1/projects', 
  
  // Personal Info
  PERSONAL_INFO: '/api/v1/admin/personal-info',
  PERSONAL_INFO_UPLOAD: '/api/v1/admin/personal-info/upload',
  
  // File Upload
  UPLOAD: '/api/v1/admin/upload',
  
  // Dashboard
  DASHBOARD: '/api/v1/admin/dashboard',
    
  // Projects (for future use)
  PROJECTS: '/api/v1/admin/projects',
  
  // Skills (for future use)
  SKILLS: '/api/v1/admin/skills',
  
  // Experience (for future use)
  EXPERIENCES: '/api/v1/admin/work-experiences',
  
  // Education (for future use)
  EDUCATION: '/api/v1/admin/education'
};

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user'
};

// Form Validation Rules
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[+]?[\d\s\-()]+$/,
  URL_REGEX: /^https?:\/\/.+/,
  MIN_PASSWORD_LENGTH: 6,
  MAX_BIO_LENGTH: 1000,
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'],
  MAX_IMAGE_SIZE: 5 * 1024 * 1024 // 5MB
};

// UI Constants
export const UI_CONSTANTS = {
  TOAST_DURATION: 3000,
  DEBOUNCE_DELAY: 500,
  ANIMATION_DURATION: 300
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Session expired. Please login again.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  UPLOAD_ERROR: 'File upload failed. Please try again.',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
  FILE_TOO_LARGE: 'File size should be less than 5MB',
  INVALID_FILE_TYPE: 'Please upload a valid image file (JPEG, PNG, WebP)',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_URL: 'Please enter a valid URL starting with http:// or https://',
  REQUIRED_FIELD: 'This field is required'
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Welcome back! Login successful.',
  LOGOUT_SUCCESS: 'You have been logged out successfully.',
  UPDATE_SUCCESS: 'Information updated successfully!',
  UPLOAD_SUCCESS: 'File uploaded successfully!',
  SAVE_SUCCESS: 'Changes saved successfully!'
};

// Theme Configuration
export const THEME = {
  COLORS: {
    PRIMARY: 'blue',
    SECONDARY: 'purple',
    SUCCESS: 'green',
    ERROR: 'red',
    WARNING: 'yellow',
    INFO: 'blue'
  },
  GRADIENTS: {
    PRIMARY: 'from-blue-600 to-purple-600',
    HOVER: 'from-blue-700 to-purple-700',
    BACKGROUND: 'from-blue-50 via-white to-purple-50'
  }
};

export const FILE_UPLOAD = {
  MAX_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
  ALLOWED_DOCUMENT_TYPES: ['application/pdf'],
};

// UI Constants
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 20, 50],
};

export const FORM_VALIDATION = {
  MAX_TEXT_LENGTH: 255,
  MAX_DESCRIPTION_LENGTH: 1000,
  MIN_PASSWORD_LENGTH: 6,
};
