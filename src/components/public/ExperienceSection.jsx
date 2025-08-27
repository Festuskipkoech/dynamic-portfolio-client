import React from 'react';
import { MapPin, Calendar, ExternalLink, CheckCircle } from 'lucide-react';
import { THEME_CLASSES } from '../../utils/theme';
import { usePortfolio } from '../../context/PortfolioContext';
import publicApi from '../../services/publicApi';

const ExperienceSection = () => {
  const { workExperiences, loading } = usePortfolio();

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const [year, month] = dateString.split('-');
    const monthNames = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };

  const getAchievements = (achievements) => {
    if (!achievements) return [];
    return achievements.split('\n').filter(achievement => achievement.trim());
  };

  const getTechnologies = (technologies) => {
    if (!technologies) return [];
    return technologies.split(',').map(tech => tech.trim()).filter(Boolean);
  };

  const sortedExperiences = workExperiences.sort((a, b) => {
    // Sort by start date (most recent first)
    if (a.is_current && !b.is_current) return -1;
    if (!a.is_current && b.is_current) return 1;
    
    const dateA = new Date(a.start_date || '1900-01');
    const dateB = new Date(b.start_date || '1900-01');
    return dateB - dateA;
  });

  if (loading) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-48 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-64 mx-auto mb-12"></div>
            <div className="space-y-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-gray-200 rounded-xl h-64"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!workExperiences.length) {
    return null;
  }

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
            Work Experience
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            My professional journey and the experiences that have shaped my career
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-0.5 w-0.5 h-full bg-gradient-to-b from-blue-600 to-purple-600"></div>

          {/* Experience Items */}
          <div className="space-y-12">
            {sortedExperiences.map((experience, index) => {
              const achievements = getAchievements(experience.achievements);
              const technologies = getTechnologies(experience.technologies);
              
              return (
                <div key={experience.id} className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}>
                  {/* Timeline Dot */}
                  <div className={`absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full ${
                    experience.is_current 
                      ? 'bg-green-500 ring-4 ring-green-200 animate-pulse' 
                      : THEME_CLASSES.GRADIENTS.PRIMARY
                  } z-10`}></div>

                  {/* Content Card */}
                  <div className={`${THEME_CLASSES.CARDS.FEATURE} ml-16 md:ml-0 p-8 ${
                    index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                  } md:w-1/2 group`}>
                    
                    {/* Company Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                          {experience.position}
                        </h3>
                        <h4 className="text-xl text-gray-600 font-semibold mt-1">
                          {experience.company}
                        </h4>
                      </div>
                      
                      {/* Company Logo */}
                      {experience.company_logo_url && (
                        <div className="ml-4">
                          <img
                            src={publicApi.getImageUrl(experience.company_logo_url)}
                            alt={`${experience.company} logo`}
                            className="w-12 h-12 object-contain rounded-lg"
                          />
                        </div>
                      )}
                    </div>

                    {/* Experience Details */}
                    <div className="space-y-3 mb-6">
                      {/* Duration */}
                      <div className="flex items-center text-gray-500">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>
                          {formatDate(experience.start_date)}
                          {' - '}
                          {experience.is_current ? (
                            <span className="text-green-600 font-medium">Present</span>
                          ) : (
                            formatDate(experience.end_date)
                          )}
                        </span>
                      </div>

                      {/* Location */}
                      {experience.location && (
                        <div className="flex items-center text-gray-500">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span>{experience.location}</span>
                        </div>
                      )}

                      {/* Current Job Badge */}
                      {experience.is_current && (
                        <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Current Position
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    {experience.description && (
                      <div className="mb-6">
                        <p className="text-gray-600 leading-relaxed">
                          {experience.description}
                        </p>
                      </div>
                    )}

                    {/* Key Achievements */}
                    {achievements.length > 0 && (
                      <div className="mb-6">
                        <h5 className="font-semibold text-gray-800 mb-3">Key Achievements:</h5>
                        <ul className="space-y-2">
                          {achievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-start text-gray-600">
                              <CheckCircle className="w-4 h-4 mr-3 mt-0.5 text-green-500 flex-shrink-0" />
                              <span className="text-sm">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Technologies */}
                    {technologies.length > 0 && (
                      <div className="mb-4">
                        <h5 className="font-semibold text-gray-800 mb-3">Technologies Used:</h5>
                        <div className="flex flex-wrap gap-2">
                          {technologies.map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Company Website Link */}
                    {experience.company_website && (
                      <div className="mt-4">
                        <a
                          href={experience.company_website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-blue-600 hover:text-purple-600 transition-colors duration-300"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          <span className="text-sm font-medium">Visit Company Website</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Experience Summary */}
        <div className={`mt-16 ${THEME_CLASSES.CARDS.DEFAULT} p-8 text-center`}>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Professional Summary
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className={`text-3xl font-bold mb-2 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
                {workExperiences.length}
              </div>
              <div className="text-gray-600">Companies</div>
            </div>
            <div>
              <div className={`text-3xl font-bold mb-2 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
                {workExperiences.filter(exp => exp.is_current).length}
              </div>
              <div className="text-gray-600">Current Roles</div>
            </div>
            <div>
              <div className={`text-3xl font-bold mb-2 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
                {new Set(
                  workExperiences
                    .map(exp => getTechnologies(exp.technologies))
                    .flat()
                ).size}
              </div>
              <div className="text-gray-600">Technologies</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;