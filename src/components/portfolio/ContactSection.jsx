import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

const ContactSection = ({ personalInfo }) => {
  if (!personalInfo) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-300 rounded mb-4 w-32"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="h-12 bg-gray-300 rounded"></div>
            <div className="h-12 bg-gray-300 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  const contactItems = [
    {
      icon: Mail,
      label: 'Email',
      value: personalInfo.email,
      href: personalInfo.email ? `mailto:${personalInfo.email}` : null,
      color: 'text-red-500'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: personalInfo.phone,
      href: personalInfo.phone ? `tel:${personalInfo.phone}` : null,
      color: 'text-green-500'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: personalInfo.location,
      href: null,
      color: 'text-purple-500'
    }
  ];

  const socialItems = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: personalInfo.linkedin,
      href: personalInfo.linkedin,
      color: 'text-blue-600'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: personalInfo.github,
      href: personalInfo.github,
      color: 'text-gray-800'
    },
    {
      icon: Globe,
      label: 'Website',
      value: personalInfo.website,
      href: personalInfo.website,
      color: 'text-indigo-600'
    }
  ];

  const hasContactInfo = contactItems.some(item => item.value);
  const hasSocialLinks = socialItems.some(item => item.value);

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center mb-6">
        <Mail className="w-6 h-6 text-blue-600 mr-3" />
        <h3 className="text-2xl font-bold text-gray-900">Get In Touch</h3>
      </div>

      {!hasContactInfo && !hasSocialLinks ? (
        <div className="text-gray-400 italic p-8 text-center border-2 border-dashed border-gray-200 rounded-lg">
          <Mail className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Add your contact information and social links to help visitors connect with you.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Contact Information */}
          {hasContactInfo && (
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contactItems.map((item, index) => {
                  if (!item.value) return null;
                  
                  const Icon = item.icon;
                  const content = (
                    <div className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors duration-200">
                      <Icon className={`w-5 h-5 ${item.color} mr-3`} />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{item.label}</div>
                        <div className="text-sm text-gray-600">{item.value}</div>
                      </div>
                    </div>
                  );

                  return item.href ? (
                    <a key={index} href={item.href} className="block">
                      {content}
                    </a>
                  ) : (
                    <div key={index}>
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Social Links */}
          {hasSocialLinks && (
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Social Links</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {socialItems.map((item, index) => {
                  if (!item.value) return null;
                  
                  const Icon = item.icon;
                  return (
                    <a
                      key={index}
                      href={item.value}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 group"
                    >
                      <Icon className={`w-5 h-5 ${item.color} mr-3 group-hover:scale-110 transition-transform duration-200`} />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{item.label}</div>
                        <div className="text-sm text-gray-600 truncate">
                          {item.value.replace(/^https?:\/\//, '')}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ContactSection;