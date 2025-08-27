import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, ExternalLink, MessageCircle } from 'lucide-react';
import { THEME_CLASSES } from '../../utils/theme';
import { usePortfolio } from '../../context/PortfolioContext';

const ContactSection = () => {
  const { personalInfo, loading } = usePortfolio();

  if (loading) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse text-center">
            <div className="h-8 bg-gray-300 rounded w-48 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-64 mx-auto mb-12"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gray-200 rounded-xl h-64"></div>
              <div className="bg-gray-200 rounded-xl h-64"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!personalInfo) {
    return null;
  }

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      description: 'Send me an email'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      description: 'Give me a call'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: personalInfo.location,
      href: null,
      description: 'Where I\'m based'
    }
  ].filter(method => method.value);

  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: personalInfo.linkedin,
      description: 'Connect professionally'
    },
    {
      icon: Github,
      label: 'GitHub',
      href: personalInfo.github,
      description: 'Check out my code'
    },
    {
      icon: ExternalLink,
      label: 'Website',
      href: personalInfo.website,
      description: 'Visit my website'
    }
  ].filter(link => link.href);

  return (
    <section id="contact" className={`py-20 px-4 ${THEME_CLASSES.GRADIENTS.BACKGROUND}`}>
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
            Let's Work Together
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to start your next project? I'd love to hear from you. 
            Get in touch and let's make something amazing together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className={`${THEME_CLASSES.CARDS.FEATURE} p-8`}>
            <div className="flex items-center mb-6">
              <MessageCircle className="w-8 h-8 text-blue-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-800">Get In Touch</h3>
            </div>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              I'm always interested in hearing about new opportunities, 
              interesting projects, and potential collaborations. Whether you have 
              a question or just want to say hi, feel free to reach out!
            </p>

            {/* Contact Methods */}
            <div className="space-y-6">
              {contactMethods.map((method, index) => (
                <div key={index} className="flex items-start group">
                  <div className={`p-3 rounded-lg ${THEME_CLASSES.GRADIENTS.PRIMARY} text-white mr-4`}>
                    <method.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800 mb-1">{method.label}</h4>
                    <p className="text-gray-600 text-sm mb-2">{method.description}</p>
                    {method.href ? (
                      <a
                        href={method.href}
                        className="text-blue-600 hover:text-purple-600 transition-colors duration-300 font-medium"
                      >
                        {method.value}
                      </a>
                    ) : (
                      <span className="text-gray-700 font-medium">{method.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Links & Quick Actions */}
          <div className="space-y-8">
            {/* Social Links */}
            {socialLinks.length > 0 && (
              <div className={`${THEME_CLASSES.CARDS.FEATURE} p-8`}>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Connect With Me</h3>
                <div className="space-y-4">
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-300 group"
                    >
                      <div className="p-2 bg-gray-100 group-hover:bg-blue-100 rounded-lg mr-4 transition-colors duration-300">
                        <link.icon className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                          {link.label}
                        </h4>
                        <p className="text-gray-600 text-sm">{link.description}</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors duration-300" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className={`${THEME_CLASSES.CARDS.FEATURE} p-8`}>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h3>
              <div className="space-y-4">
                {personalInfo.email && (
                  <a
                    href={`mailto:${personalInfo.email}?subject=Project%20Inquiry&body=Hi%20${personalInfo.full_name.split(' ')[0]},%0A%0AI'm%20interested%20in%20discussing%20a%20project%20with%20you.`}
                    className={`${THEME_CLASSES.BUTTONS.PRIMARY} w-full text-center block`}
                  >
                    <Mail className="w-5 h-5 mr-2 inline" />
                    Send Project Inquiry
                  </a>
                )}
                
                <button
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`${THEME_CLASSES.BUTTONS.SECONDARY} w-full text-center block`}
                >
                  View My Work
                </button>

                {personalInfo.linkedin && (
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-blue-700 hover:bg-blue-800 text-white font-medium px-6 py-3 rounded-lg transition-colors duration-300 text-center block"
                  >
                    <Linkedin className="w-5 h-5 mr-2 inline" />
                    Connect on LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Call-to-Action */}
        <div className={`mt-16 ${THEME_CLASSES.CARDS.DEFAULT} p-8 text-center`}>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Ready to Start Your Project?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            I'm currently available for new opportunities and would love to discuss 
            how we can work together to bring your ideas to life.
          </p>
          {personalInfo.email && (
            <a
              href={`mailto:${personalInfo.email}?subject=Let's%20Work%20Together&body=Hi%20${personalInfo.full_name.split(' ')[0]},%0A%0AI'd%20like%20to%20discuss%20working%20together%20on%20a%20project.`}
              className={`${THEME_CLASSES.BUTTONS.PRIMARY} inline-flex items-center`}
            >
              <Mail className="w-5 h-5 mr-2" />
              Let's Get Started
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;