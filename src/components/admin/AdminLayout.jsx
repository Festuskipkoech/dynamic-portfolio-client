import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LogOut, 
  Settings, 
  Home, 
  User, 
  FolderOpen,
  Lightbulb,
  GraduationCap,
  Briefcase,
  Shield
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const AdminLayout = ({ children }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const isActive = (path) => location.pathname === path;

  // Navigation items configuration
  const navigationItems = [
    {
      path: '/admin/dashboard',
      label: 'Dashboard',
      icon: Home,
      description: 'Overview & analytics'
    },
    {
      path: '/admin/personal-info',
      label: 'Personal Info',
      icon: User,
      description: 'Basic information'
    },
    {
      path: '/admin/projects',
      label: 'Projects',
      icon: FolderOpen,
      description: 'Portfolio projects'
    },
    {
      path: '/admin/skills',
      label: 'Skills',
      icon: Lightbulb,
      description: 'Technical abilities'
    },
    {
      path: '/admin/education',
      label: 'Education',
      icon: GraduationCap,
      description: 'Academic background'
    },
    {
      path: '/admin/work',
      label: 'Work Experience',
      icon: Briefcase,
      description: 'Professional history'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Admin Dashboard
                </h1>
                <p className="text-gray-600 text-sm font-medium">Manage your portfolio content</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* User Info */}
              <div className="hidden sm:flex items-center space-x-3 px-4 py-2 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Admin</p>
                  <p className="text-xs text-gray-500">Portfolio Manager</p>
                </div>
              </div>
              
              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200 border border-red-200 hover:border-red-300 group"
                title="Logout from admin panel"
              >
                <LogOut className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                <span className="hidden sm:inline font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="px-6">
          <div className="flex space-x-1 overflow-x-auto scrollbar-hide">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`group flex items-center space-x-3 px-4 py-4 border-b-2 text-sm font-medium transition-all duration-200 whitespace-nowrap min-w-max ${
                    active
                      ? 'border-blue-500 text-blue-600 bg-blue-50/50'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  title={item.description}
                >
                  <Icon className={`w-4 h-4 transition-all duration-200 ${
                    active 
                      ? 'text-blue-600 scale-110' 
                      : 'text-gray-500 group-hover:text-gray-700 group-hover:scale-105'
                  }`} />
                  <span className={`${active ? 'font-semibold' : ''}`}>
                    {item.label}
                  </span>
                  
                  {/* Active indicator dot */}
                  {active && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="bg-white px-6 py-3 border-b border-gray-100">
        <div className="flex items-center space-x-2 text-sm">
          <Home className="w-4 h-4 text-gray-400" />
          <span className="text-gray-400">/</span>
          <span className="text-gray-600">Admin</span>
          <span className="text-gray-400">/</span>
          <span className="font-medium text-gray-900">
            {navigationItems.find(item => isActive(item.path))?.label || 'Dashboard'}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <main className="p-6">
        <div className="max-w-7xl mx-auto">
          {/* Content Container with subtle shadow */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 min-h-[calc(100vh-280px)]">
            <div className="p-6">
              {children}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 px-6 py-4 mt-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <span>© 2024 Admin Dashboard</span>
            <span>•</span>
            <span>Portfolio Management System</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>Version 1.0.0</span>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>System Online</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AdminLayout;