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
    BACKGROUND: 'from-blue-50 via-white to-purple-50',
    TEXT: 'from-blue-600 to-purple-600',
    CARD: 'from-white to-blue-50/30'
  }
};

// Tailwind CSS classes for consistent styling
export const THEME_CLASSES = {
  GRADIENTS: {
    PRIMARY: 'bg-gradient-to-r from-blue-600 to-purple-600',
    HOVER: 'hover:bg-gradient-to-r hover:from-blue-700 hover:to-purple-700',
    BACKGROUND: 'bg-gradient-to-br from-blue-50 via-white to-purple-50',
    TEXT: 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent',
    CARD: 'bg-gradient-to-br from-white to-blue-50/30'
  },
  BUTTONS: {
    PRIMARY: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium px-6 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl',
    SECONDARY: 'border-2 border-blue-600 text-blue-600 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white font-medium px-6 py-3 rounded-lg transition-all duration-300'
  },
  CARDS: {
    DEFAULT: 'bg-white/70 backdrop-blur-sm border border-blue-100 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300',
    FEATURE: 'bg-gradient-to-br from-white to-blue-50/30 border border-blue-100 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1'
  }
};