import React from 'react';
import { Mail, Phone, MapPin, ExternalLink, Github, Linkedin } from 'lucide-react';
import { THEME_CLASSES } from '../../utils/theme';
import { usePortfolio } from '../../context/PortfolioContext';
import publicApi from '../../services/publicApi';

const HeroSection = () => {
  const { personalInfo, loading } = usePortfolio();

  if (loading) {
    return (
      <section className={`min-h-screen flex items-center justify-center ${THEME_CLASSES.GRADIENTS.BACKGROUND}`}>
        <div className="animate-pulse text-center">
          <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4"></div>
          <div className="h-8 bg-gray-300 rounded w-64 mx-auto mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-48 mx-auto"></div>
        </div>
      </section>
    );
  }

  if (!personalInfo) {
    return (
      <section className={`min-h-screen flex items-center justify-center ${THEME_CLASSES.GRADIENTS.BACKGROUND}`}>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-600">Portfolio Coming Soon</h2>
          <p className="text-gray-500 mt-2">Content is being prepared...</p>
        </div>
      </section>
    );
  }

  const socialLinks = [
    { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
    { icon: Phone, href: `tel:${personalInfo.phone}`, label: 'Phone' },
    { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: Github, href: personalInfo.github, label: 'GitHub' },
    { icon: ExternalLink, href: personalInfo.website, label: 'Website' }
  ].filter(link => link.href);

  return (
    <section className={`min-h-screen flex items-center justify-center ${THEME_CLASSES.GRADIENTS.BACKGROUND} px-4`}>
      <div className="max-w-4xl mx-auto text-center">
        {/* Profile Image */}
        {personalInfo.profile_image && (
          <div className="mb-8">
            <img
              src={publicApi.getImageUrl(personalInfo.profile_image)}
              alt={personalInfo.full_name}
              className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto shadow-2xl border-4 border-white object-cover"
            />
          </div>
        )}

        {/* Name and Title */}
        <h1 className={`text-5xl md:text-7xl font-bold mb-4 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
          {personalInfo.full_name}
        </h1>
        
        <h2 className="text-2xl md:text-3xl text-gray-600 font-light mb-6">
          {personalInfo.title}
        </h2>

        {/* Location */}
        {personalInfo.location && (
          <div className="flex items-center justify-center text-gray-500 mb-8">
            <MapPin className="w-5 h-5 mr-2" />
            <span className="text-lg">{personalInfo.location}</span>
          </div>
        )}

        {/* Bio */}
        {personalInfo.bio && (
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed">
            {personalInfo.bio}
          </p>
        )}

        {/* Social Links */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${THEME_CLASSES.CARDS.DEFAULT} p-4 hover:scale-105 transition-all duration-300 group`}
              aria-label={link.label}
            >
              <link.icon className="w-6 h-6 text-blue-600 group-hover:text-purple-600 transition-colors duration-300" />
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className={THEME_CLASSES.BUTTONS.PRIMARY}
          >
            View My Work
          </button>
          
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className={THEME_CLASSES.BUTTONS.SECONDARY}
          >
            Get In Touch
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full mx-auto flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;