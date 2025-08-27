import React from 'react';
import { Heart, ArrowUp, Mail, Phone, MapPin, Linkedin, Github, ExternalLink } from 'lucide-react';
import { THEME_CLASSES } from '../../utils/theme';
import { usePortfolio } from '../../context/PortfolioContext';

const Footer = () => {
  const { personalInfo, projects, skills} = usePortfolio();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' }
  ];

  const contactInfo = [
    { icon: Mail, label: personalInfo?.email, href: `mailto:${personalInfo?.email}` },
    { icon: Phone, label: personalInfo?.phone, href: `tel:${personalInfo?.phone}` },
    { icon: MapPin, label: personalInfo?.location, href: null }
  ].filter(info => info.label);

  const socialLinks = [
    { icon: Linkedin, href: personalInfo?.linkedin, label: 'LinkedIn' },
    { icon: Github, href: personalInfo?.github, label: 'GitHub' },
    { icon: ExternalLink, href: personalInfo?.website, label: 'Website' }
  ].filter(link => link.href);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white relative">
      {/* Main Footer Content */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className={`text-3xl font-bold mb-3 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
                {personalInfo?.full_name || 'Portfolio'}
              </h3>
              <p className="text-gray-300 text-lg mb-2">
                {personalInfo?.title || 'Professional Portfolio'}
              </p>
              {personalInfo?.location && (
                <div className="flex items-center text-gray-400">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{personalInfo.location}</span>
                </div>
              )}
            </div>
            
            {personalInfo?.bio && (
              <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
                {personalInfo.bio.length > 150 
                  ? `${personalInfo.bio.substring(0, 150)}...` 
                  : personalInfo.bio
                }
              </p>
            )}

            {/* Portfolio Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-4 bg-gray-800 rounded-lg">
                <div className={`text-2xl font-bold ${THEME_CLASSES.GRADIENTS.TEXT}`}>
                  {projects?.length || 0}
                </div>
                <div className="text-gray-400 text-sm">Projects</div>
              </div>
              <div className="text-center p-4 bg-gray-800 rounded-lg">
                <div className={`text-2xl font-bold ${THEME_CLASSES.GRADIENTS.TEXT}`}>
                  {skills?.length || 0}
                </div>
                <div className="text-gray-400 text-sm">Skills</div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.getElementById(link.href.substring(1));
                      if (element) {
                        const offsetTop = link.href === '#hero' ? 0 : element.offsetTop - 80;
                        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                      }
                    }}
                    className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 transform block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Get In Touch</h4>
            <div className="space-y-3 mb-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center text-gray-300">
                  <info.icon className="w-4 h-4 mr-3 text-blue-400" />
                  {info.href ? (
                    <a
                      href={info.href}
                      className="hover:text-white transition-colors duration-300"
                    >
                      {info.label}
                    </a>
                  ) : (
                    <span>{info.label}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Social Links */}
            {socialLinks.length > 0 && (
              <div>
                <h5 className="text-lg font-medium mb-3">Follow Me</h5>
                <div className="flex space-x-4">
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-all duration-300 hover:scale-110 group"
                      aria-label={link.label}
                    >
                      <link.icon className="w-5 h-5 text-gray-400 group-hover:text-blue-400" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            <p className="flex items-center">
              © {currentYear} {personalInfo?.full_name || 'Portfolio'}. 
              <span className="mx-2">Made with</span>
              <Heart className="w-4 h-4 text-red-500 mx-1" />
              <span>and React</span>
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-gray-400 text-sm">
              Last updated: {personalInfo?.updated_at ? new Date(personalInfo.updated_at).toLocaleDateString() : 'Recently'}
            </span>
            
            <button
              onClick={scrollToTop}
              className={`p-2 rounded-lg ${THEME_CLASSES.GRADIENTS.PRIMARY} hover:scale-110 transition-all duration-300 shadow-lg`}
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;