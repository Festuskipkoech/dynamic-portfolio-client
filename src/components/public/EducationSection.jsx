import React from 'react';
import { Calendar, Award, GraduationCap, FileText} from 'lucide-react';
import { THEME_CLASSES } from '../../utils/theme';
import { usePortfolio } from '../../context/PortfolioContext';
import publicApi from '../../services/publicApi';

const EducationSection = () => {
  const { education, loading } = usePortfolio();

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const [year, month] = dateString.split('-');
    const monthNames = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };

  const sortedEducation = education.sort((a, b) => {
    // Sort by start date (most recent first)
    const dateA = new Date(a.start_date || '1900-01');
    const dateB = new Date(b.start_date || '1900-01');
    return dateB - dateA;
  });

  const degrees = sortedEducation.filter(edu => !edu.is_certification);
  const certifications = sortedEducation.filter(edu => edu.is_certification);

  if (loading) {
    return (
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-48 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-64 mx-auto mb-12"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-gray-200 rounded-xl h-48"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!education.length) {
    return null;
  }

  const EducationCard = ({ edu, type }) => (
    <div className={`${THEME_CLASSES.CARDS.FEATURE} p-6 group`}>
      {/* Header with Institution Logo */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300 mb-2">
            {edu.degree} {edu.field_of_study && `in ${edu.field_of_study}`}
          </h3>
          <h4 className="text-lg text-gray-600 font-semibold">
            {edu.institution}
          </h4>
        </div>
        
        {/* Institution Logo */}
        {edu.institution_logo_url && (
          <div className="ml-4">
            <img
              src={publicApi.getImageUrl(edu.institution_logo_url)}
              alt={`${edu.institution} logo`}
              className="w-16 h-16 object-contain rounded-lg"
            />
          </div>
        )}
      </div>

      {/* Duration */}
      <div className="flex items-center text-gray-500 mb-4">
        <Calendar className="w-4 h-4 mr-2" />
        <span>
          {formatDate(edu.start_date)}
          {edu.end_date && ` - ${formatDate(edu.end_date)}`}
        </span>
      </div>

      {/* Academic Details */}
      <div className="space-y-3 mb-4">
        {/* GPA */}
        {edu.gpa && (
          <div className="flex items-center justify-between">
            <span className="text-gray-600">GPA:</span>
            <span className="font-semibold text-gray-800">{edu.gpa}</span>
          </div>
        )}

        {/* Honors */}
        {edu.honors && (
          <div className="flex items-center text-yellow-600">
            <Award className="w-4 h-4 mr-2" />
            <span className="font-medium">{edu.honors}</span>
          </div>
        )}
      </div>

      {/* Certificate Link */}
      {edu.certificate_url && (
        <div className="mt-4">
          <a
            href={publicApi.getImageUrl(edu.certificate_url)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-blue-600 hover:text-purple-600 transition-colors duration-300"
          >
            <FileText className="w-4 h-4 mr-2" />
            <span className="text-sm font-medium">
              View {type === 'certification' ? 'Certificate' : 'Diploma'}
            </span>
          </a>
        </div>
      )}
    </div>
  );

  return (
    <section id="education" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
            Education & Certifications
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            My academic background and professional certifications
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Formal Education */}
          {degrees.length > 0 && (
            <div>
              <div className="flex items-center mb-8">
                <GraduationCap className="w-8 h-8 text-blue-600 mr-3" />
                <h3 className="text-3xl font-bold text-gray-800">Formal Education</h3>
              </div>
              
              <div className="space-y-6">
                {degrees.map((edu) => (
                  <EducationCard key={edu.id} edu={edu} type="degree" />
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <div>
              <div className="flex items-center mb-8">
                <Award className="w-8 h-8 text-purple-600 mr-3" />
                <h3 className="text-3xl font-bold text-gray-800">Certifications</h3>
              </div>
              
              <div className="space-y-6">
                {certifications.map((cert) => (
                  <EducationCard key={cert.id} edu={cert} type="certification" />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Education Summary */}
        <div className={`mt-16 ${THEME_CLASSES.CARDS.DEFAULT} p-8 text-center`}>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Education Summary
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className={`text-3xl font-bold mb-2 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
                {degrees.length}
              </div>
              <div className="text-gray-600">Degrees</div>
            </div>
            <div>
              <div className={`text-3xl font-bold mb-2 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
                {certifications.length}
              </div>
              <div className="text-gray-600">Certifications</div>
            </div>
            <div>
              <div className={`text-3xl font-bold mb-2 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
                {education.filter(edu => edu.honors).length}
              </div>
              <div className="text-gray-600">With Honors</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;