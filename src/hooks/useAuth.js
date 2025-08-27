import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

export const useIsAuthenticated = () => {
  const { user } = useAuth();
  return !!user;
};

export const useToken = () => {
  const { user } = useAuth();
  return user?.token || localStorage.getItem('token');
};

export const useAuthLoading = () => {
  const { loading } = useAuth();
  return loading;
};