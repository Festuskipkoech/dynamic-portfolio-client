import React from 'react';
import { Star, Code, Palette, Database, Globe } from 'lucide-react';
import { THEME_CLASSES } from '../../utils/theme';
import { usePortfolio } from '../../context/PortfolioContext';
import publicApi from '../../services/publicApi';

const SkillsSection = () => {
  const { skills, loading } = usePortfolio();

  const getCategoryIcon = (category) => {
    const iconMap = {
      'Programming': Code,
      'Design': Palette,
      'Database': Database,
      'Web Development': Globe,
      'Frontend': Code,
      'Backend': Database,
      'DevOps': Globe,
      'Tools': Code
    };
    return iconMap[category] || Code;
  };

  const groupSkillsByCategory = (skills) => {
    return skills.reduce((acc, skill) => {
      const category = skill.category || 'Other';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(skill);
      return acc;
    }, {});
  };

  const renderProficiencyStars = (proficiency) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < proficiency
            ? 'text-yellow-400 fill-yellow-400'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  if (loading) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-48 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-64 mx-auto mb-12"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-200 rounded-xl h-48"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!skills.length) {
    return null;
  }

  const groupedSkills = groupSkillsByCategory(skills);

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Here are the technologies and skills I've mastered throughout my journey
          </p>
        </div>

        {/* Skills by Category */}
        <div className="space-y-12">
          {Object.entries(groupedSkills).map(([category, categorySkills]) => {
            const CategoryIcon = getCategoryIcon(category);
            
            return (
              <div key={category} className="space-y-6">
                {/* Category Header */}
                <div className="flex items-center justify-center mb-8">
                  <div className={`${THEME_CLASSES.CARDS.DEFAULT} px-6 py-3 flex items-center space-x-3`}>
                    <CategoryIcon className="w-6 h-6 text-blue-600" />
                    <h3 className="text-2xl font-semibold text-gray-800">{category}</h3>
                  </div>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {categorySkills.map((skill) => (
                    <div key={skill.id} className={`${THEME_CLASSES.CARDS.FEATURE} p-6 group`}>
                      {/* Skill Icon */}
                      {skill.icon_url && (
                        <div className="mb-4 flex justify-center">
                          <img
                            src={publicApi.getImageUrl(skill.icon_url)}
                            alt={skill.name}
                            className="w-12 h-12 object-contain group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                      )}

                      {/* Skill Name */}
                      <h4 className="text-xl font-semibold text-gray-800 mb-3 text-center">
                        {skill.name}
                      </h4>

                      {/* Proficiency Stars */}
                      <div className="flex justify-center mb-3">
                        {renderProficiencyStars(skill.proficiency)}
                      </div>

                      {/* Experience */}
                      {skill.years_experience && (
                        <div className="text-center">
                          <span className={`text-sm font-medium px-3 py-1 rounded-full ${THEME_CLASSES.GRADIENTS.PRIMARY} text-white`}>
                            {skill.years_experience} {skill.years_experience === 1 ? 'year' : 'years'}
                          </span>
                        </div>
                      )}

                      {/* Proficiency Level Text */}
                      <div className="mt-3 text-center">
                        <span className="text-sm text-gray-600">
                          {skill.proficiency === 5 && 'Expert'}
                          {skill.proficiency === 4 && 'Advanced'}
                          {skill.proficiency === 3 && 'Intermediate'}
                          {skill.proficiency === 2 && 'Beginner'}
                          {skill.proficiency === 1 && 'Novice'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Skills Summary */}
        <div className={`mt-16 ${THEME_CLASSES.CARDS.DEFAULT} p-8 text-center`}>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Skills Summary
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className={`text-3xl font-bold mb-2 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
                {skills.length}
              </div>
              <div className="text-gray-600">Total Skills</div>
            </div>
            <div>
              <div className={`text-3xl font-bold mb-2 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
                {Object.keys(groupedSkills).length}
              </div>
              <div className="text-gray-600">Categories</div>
            </div>
            <div>
              <div className={`text-3xl font-bold mb-2 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
                {Math.round(skills.reduce((acc, skill) => acc + (skill.years_experience || 0), 0) / skills.length * 10) / 10}
              </div>
              <div className="text-gray-600">Avg. Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;