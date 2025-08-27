import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthProvider from './context/AuthContext.jsx';
import ProtectedRoute from './components/common/ProtectedRoute';

// Admin Components
import Login from './components/admin/Login';
import AdminLayout from './components/admin/AdminLayout';
import Dashboard from './components/admin/Dashboard';
import PersonalInfoManager from './components/admin/PersonalInfoManager';
import ProjectsManager from './components/admin/ProjectManager.jsx';
import SkillsManager from './components/admin/SkillsManager.jsx';
import WorkExperienceManager from './components/admin/WorkExperienceManager.jsx';
import EducationManager from './components/admin/EducationManager.jsx';

// Public Portfolio Component
import Portfolio from './components/public/Portfolio';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Portfolio Route */}
          <Route path="/" element={<Portfolio />} />
          <Route path="/portfolio" element={<Portfolio />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<Login />} />

          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <Dashboard />
                </AdminLayout>
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/admin/personal-info" 
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <PersonalInfoManager />
                </AdminLayout>
              </ProtectedRoute>
            } 
          />
          
          <Route
            path="/admin/projects"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <ProjectsManager/>
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/admin/skills"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <SkillsManager/>
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/admin/work"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <WorkExperienceManager/>
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/admin/education"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <EducationManager/>
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          
          {/* Admin Redirect */}
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;