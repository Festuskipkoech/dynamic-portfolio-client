import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  CheckCircle, 
  Briefcase, 
  FolderOpen, 
  Star, 
  GraduationCap,
  Settings,
  Plus 
} from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();

  const managementSections = [
    {
      title: 'Personal Info',
      description: 'Manage your personal details, contact information, and social links',
      icon: User,
      color: 'blue',
      route: '/admin/personal-info',
      available: true
    },
    {
      title: 'Projects',
      description: 'Showcase your work with detailed project information and images',
      icon: FolderOpen,
      color: 'green',
      route: '/admin/projects',
      available: true
    },
    {
      title: 'Skills',
      description: 'Highlight your technical skills and proficiency levels',
      icon: Star,
      color: 'purple',
      route: '/admin/skills',
      available: true
    },
    {
      title: 'Work Experience',
      description: 'Document your professional journey and achievements',
      icon: Briefcase,
      color: 'orange',
      route: '/admin/work-experience',
      available: true
    },
    {
      title: 'Education',
      description: 'Add your educational background and certifications',
      icon: GraduationCap,
      color: 'indigo',
      route: '/admin/education',
      available: true
    },
    {
      title: 'Portfolio Settings',
      description: 'Advanced portfolio configuration and customization',
      icon: Settings,
      color: 'gray',
      route: '/admin/settings',
      available: false // This can remain as coming soon
    }
  ];

  const quickActions = [
    {
      title: 'Update Profile',
      icon: User,
      color: 'blue',
      route: '/admin/personal-info',
      available: true
    },
    {
      title: 'Add Projects',
      icon: Plus,
      color: 'green',
      route: '/admin/projects',
      available: true
    },
    {
      title: 'Manage Skills',
      icon: Star,
      color: 'purple',
      route: '/admin/skills',
      available: true
    },
    {
      title: 'Add Experience',
      icon: Briefcase,
      color: 'orange',
      route: '/admin/work-experience',
      available: true
    }
  ];

  const getColorClasses = (color, available = true) => {
    if (!available) {
      return {
        icon: 'text-gray-400',
        bg: 'bg-gray-100',
        button: 'bg-gray-50 text-gray-400 cursor-not-allowed',
        hover: '',
        border: 'border-gray-200'
      };
    }

    const colorMap = {
      blue: {
        icon: 'text-blue-500',
        bg: 'bg-blue-100',
        button: 'bg-blue-50 text-blue-600 hover:bg-blue-100',
        hover: 'hover:shadow-md hover:border-blue-300',
        border: 'border-blue-200'
      },
      green: {
        icon: 'text-green-500',
        bg: 'bg-green-100',
        button: 'bg-green-50 text-green-600 hover:bg-green-100',
        hover: 'hover:shadow-md hover:border-green-300',
        border: 'border-green-200'
      },
      purple: {
        icon: 'text-purple-500',
        bg: 'bg-purple-100',
        button: 'bg-purple-50 text-purple-600 hover:bg-purple-100',
        hover: 'hover:shadow-md hover:border-purple-300',
        border: 'border-purple-200'
      },
      orange: {
        icon: 'text-orange-500',
        bg: 'bg-orange-100',
        button: 'bg-orange-50 text-orange-600 hover:bg-orange-100',
        hover: 'hover:shadow-md hover:border-orange-300',
        border: 'border-orange-200'
      },
      indigo: {
        icon: 'text-indigo-500',
        bg: 'bg-indigo-100',
        button: 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100',
        hover: 'hover:shadow-md hover:border-indigo-300',
        border: 'border-indigo-200'
      },
      gray: {
        icon: 'text-gray-500',
        bg: 'bg-gray-100',
        button: 'bg-gray-50 text-gray-600 hover:bg-gray-100',
        hover: 'hover:shadow-md hover:border-gray-300',
        border: 'border-gray-200'
      }
    };

    return colorMap[color] || colorMap.blue;
  };

  const handleNavigation = (route, available) => {
    if (available) {
      navigate(route);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h2>
        <p className="text-gray-600">Welcome to your portfolio admin panel</p>
      </div>

      {/* Portfolio Status */}
      <div className="mb-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Portfolio Status</h3>
          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
        </div>
        <p className="text-gray-600 mb-4">
          Your portfolio is active and ready to showcase your work
        </p>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm font-medium text-green-600">Active</span>
          </div>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            View Public Portfolio →
          </button>
        </div>
      </div>

      {/* Management Sections */}
      <div className="mb-12">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Portfolio Management</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {managementSections.map((section) => {
            const IconComponent = section.icon;
            const colors = getColorClasses(section.color, section.available);
            
            return (
              <div
                key={section.title}
                className={`bg-white rounded-xl shadow-sm border ${colors.border} p-6 transition-all duration-200 ${colors.hover} ${
                  section.available ? 'cursor-pointer' : 'opacity-60'
                }`}
                onClick={() => handleNavigation(section.route, section.available)}
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold text-gray-900">{section.title}</h4>
                  <div className={`w-8 h-8 ${colors.bg} rounded-lg flex items-center justify-center`}>
                    <IconComponent className={`w-5 h-5 ${colors.icon}`} />
                  </div>
                </div>
                <p className="text-gray-600 mb-4 text-sm">
                  {section.description}
                </p>
                <button
                  className={`w-full py-2 px-4 rounded-lg transition-colors duration-200 font-medium text-sm ${colors.button}`}
                  disabled={!section.available}
                >
                  {section.available ? 'Manage' : 'Coming Soon'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h3>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action) => {
              const IconComponent = action.icon;
              const colors = getColorClasses(action.color, action.available);
              
              return (
                <button
                  key={action.title}
                  onClick={() => handleNavigation(action.route, action.available)}
                  disabled={!action.available}
                  className={`p-4 border rounded-lg transition-all duration-200 text-center ${
                    action.available 
                      ? `border-gray-200 hover:${colors.border} hover:bg-${action.color}-50` 
                      : 'border-gray-200 opacity-50 cursor-not-allowed'
                  }`}
                >
                  <IconComponent className={`w-6 h-6 mx-auto mb-2 ${colors.icon}`} />
                  <span className={`text-sm font-medium ${action.available ? 'text-gray-700' : 'text-gray-400'}`}>
                    {action.title}
                  </span>
                  {!action.available && (
                    <div className="text-xs text-gray-400 mt-1">Coming Soon</div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Stats Overview (placeholder for future enhancement) */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Projects', value: '0', color: 'green' },
          { label: 'Skills', value: '0', color: 'purple' },
          { label: 'Experience', value: '0', color: 'orange' },
          { label: 'Education', value: '0', color: 'indigo' }
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
            <div className={`text-2xl font-bold text-${stat.color}-600 mb-1`}>
              {stat.value}
            </div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;