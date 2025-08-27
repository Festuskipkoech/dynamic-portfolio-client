import React from 'react';
import PortfolioProvider, { usePortfolio } from '../../context/PortfolioContext';
import Navigation from './Navigation';
import HeroSection from './HeroSection';
import SkillsSection from './SkillsSection';
import ProjectsSection from './ProjectsSection';
import ExperienceSection from './ExperienceSection';
import EducationSection from './EducationSection';
import ContactSection from './ContactSection';
import Footer from './Footer';
import LoadingScreen from './LoadingScreen';
import ErrorScreen from './ErrorScreen';

// Portfolio Content Component (wrapped by provider)
const PortfolioContent = () => {
  const { loading, error, refetch } = usePortfolio();

  if (loading) {
    return <LoadingScreen />;
  }

  if (error) {
    return <ErrorScreen error={error} onRetry={refetch} />;
  }

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section id="hero">
          <HeroSection />
        </section>

        {/* Skills Section */}
        <SkillsSection />

        {/* Projects Section */}
        <ProjectsSection />

        {/* Experience Section */}
        <ExperienceSection />

        {/* Education Section */}
        <EducationSection />

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

// Main Portfolio Component (with provider)
const Portfolio = () => {
  return (
    <PortfolioProvider>
      <PortfolioContent />
    </PortfolioProvider>
  );
};

export default Portfolio;