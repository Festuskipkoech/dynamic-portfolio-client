import React, { createContext, useContext, useState, useEffect } from 'react';
import publicApi from '../services/publicApi';

const PortfolioContext = createContext();

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within PortfolioProvider');
  }
  return context;
};

const PortfolioProvider = ({ children }) => {
  const [portfolioData, setPortfolioData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPortfolio = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await publicApi.getPortfolio();
      setPortfolioData(data);
    } catch (err) {
      console.error('Failed to fetch portfolio:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const value = {
    portfolioData,
    loading,
    error,
    refetch: fetchPortfolio,
    personalInfo: portfolioData?.personal_info || null,
    skills: portfolioData?.skills || [],
    workExperiences: portfolioData?.work_experiences || [],
    projects: portfolioData?.projects || [],
    education: portfolioData?.education || []
  };

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
};

export default PortfolioProvider;