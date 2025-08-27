import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Loader,
  Calendar,
  MapPin,
  Building,
  Upload,
  ExternalLink,
  CheckCircle
} from 'lucide-react';
import apiService from '../../services/api';
import Toast from '../common/Toast';
import Loading from '../common/Loading';

const EMPLOYMENT_TYPES = [
  { value: 'full-time', label: 'Full-time' },
  { value: 'part-time', label: 'Part-time' },
  { value: 'contract', label: 'Contract' },
  { value: 'freelance', label: 'Freelance' },
  { value: 'internship', label: 'Internship' }
];

const WorkExperienceManager = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingExperience, setEditingExperience] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [toast, setToast] = useState(null);
  
  const [formData, setFormData] = useState({
    job_title: '',
    company: '',
    company_website: '',
    location: '',
    employment_type: 'full-time',
    start_date: '',
    end_date: '',
    is_current: false,
    description: '',
    achievements: '',
    technologies_used: ''
  });

  const [selectedLogo, setSelectedLogo] = useState(null);

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      const data = await apiService.getWorkExperiences();
      // Sort by start date (most recent first)
      const sortedData = data.sort((a, b) => new Date(b.start_date) - new Date(a.start_date));
      setExperiences(sortedData);
    } catch (error) {
      console.log("Error", error)
      showToast('Failed to fetch work experiences', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const resetForm = () => {
    setFormData({
      job_title: '',
      company: '',
      company_website: '',
      location: '',
      employment_type: 'full-time',
      start_date: '',
      end_date: '',
      is_current: false,
      description: '',
      achievements: '',
      technologies_used: ''
    });
    setSelectedLogo(null);
    setEditingExperience(null);
    setShowForm(false);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newValue = value;
    
    if (type === 'checkbox') {
      newValue = checked;
      // If marking as current job, clear end date
      if (name === 'is_current' && checked) {
        setFormData(prev => ({ ...prev, [name]: newValue, end_date: '' }));
        return;
      }
    }
    
    setFormData(prev => ({ ...prev, [name]: newValue }));
  };

  const handleLogoSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        showToast('Please select an image file', 'error');
        return;
      }
      
      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        showToast('File size must be less than 5MB', 'error');
        return;
      }
      
      setSelectedLogo(file);
    }
  };

  // Helper function to ensure achievements is always an array
  const getAchievementsAsArray = (achievements) => {
    if (!achievements) return [];
    if (Array.isArray(achievements)) return achievements;
    if (typeof achievements === 'string') {
      return achievements.split('\n').map(item => item.trim()).filter(item => item);
    }
    return [];
  };

  // Helper function to ensure technologies is always an array
  const getTechnologiesAsArray = (technologies) => {
    if (!technologies) return [];
    if (Array.isArray(technologies)) return technologies;
    if (typeof technologies === 'string') {
      return technologies.split(',').map(tech => tech.trim()).filter(tech => tech);
    }
    return [];
  };

  const handleEdit = (experience) => {
    setEditingExperience(experience);
    setFormData({
      job_title: experience.job_title || '',
      company: experience.company || '',
      company_website: experience.company_website || '',
      location: experience.location || '',
      employment_type: experience.employment_type || 'full-time',
      start_date: experience.start_date || '',
      end_date: experience.end_date || '',
      is_current: experience.is_current || false,
      description: experience.description || '',
      achievements: getAchievementsAsArray(experience.achievements).join('\n'),
      technologies_used: getTechnologiesAsArray(experience.technologies_used).join(', ')
    });
    setShowForm(true);
  };

  const handleDelete = async (experienceId) => {
    if (!window.confirm('Are you sure you want to delete this work experience? This action cannot be undone.')) {
      return;
    }

    try {
      await apiService.deleteWorkExperience(experienceId);
      await fetchExperiences();
      showToast('Work experience deleted successfully', 'success');
    } catch (error) {
      console.log("Error", error)
      showToast('Failed to delete work experience', 'error');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate dates
    if (!formData.is_current && formData.end_date && formData.start_date) {
      if (new Date(formData.end_date) < new Date(formData.start_date)) {
        showToast('End date cannot be earlier than start date', 'error');
        return;
      }
    }

    setSaving(true);

    try {
      // Prepare data
      const experienceData = {
        ...formData,
        achievements: formData.achievements 
          ? formData.achievements.split('\n').map(item => item.trim()).filter(item => item)
          : [],
        technologies_used: formData.technologies_used
          ? formData.technologies_used.split(',').map(tech => tech.trim()).filter(tech => tech)
          : []
      };

      let experience;
      if (editingExperience) {
        experience = await apiService.updateWorkExperience(editingExperience.id, experienceData);
      } else {
        experience = await apiService.createWorkExperience(experienceData);
      }

      // Upload logo if selected
      if (selectedLogo) {
        setUploadingLogo(true);
        try {
          await apiService.uploadCompanyLogo(experience.id, selectedLogo);
        } catch (error) {
            console.log("Error", error)
          showToast('Experience saved but logo upload failed', 'warning');
        } finally {
          setUploadingLogo(false);
        }
      }

      await fetchExperiences();
      resetForm();
      showToast(
        editingExperience ? 'Work experience updated successfully' : 'Work experience created successfully', 
        'success'
      );
    } catch (error) {
      console.log("Error", error)
      showToast('Failed to save work experience', 'error');
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long' 
    });
  };

  const calculateDuration = (startDate, endDate, isCurrent) => {
    if (!startDate) return '';
    
    const start = new Date(startDate);
    const end = isCurrent ? new Date() : (endDate ? new Date(endDate) : new Date());
    
    const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    
    let duration = '';
    if (years > 0) {
      duration += `${years} year${years !== 1 ? 's' : ''}`;
    }
    if (remainingMonths > 0) {
      if (duration) duration += ' ';
      duration += `${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
    }
    
    return duration || '< 1 month';
  };

  if (loading) return <Loading message="Loading work experiences..." />;

  return (
    <div className="max-w-7xl mx-auto">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Work Experience</h2>
            <p className="text-gray-600">Manage your professional work history</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Experience
          </button>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-300">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  {editingExperience ? 'Edit Work Experience' : 'Add Work Experience'}
                </h3>
                <button
                  onClick={resetForm}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Job Title and Company */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Job Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="job_title"
                      value={formData.job_title}
                      onChange={handleInputChange}
                      required
                      className="input-primary"
                      placeholder="e.g., Senior Software Engineer"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      required
                      className="input-primary"
                      placeholder="e.g., Tech Innovations Inc."
                    />
                  </div>
                </div>

                {/* Location and Employment Type */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        className="input-with-icon"
                        placeholder="e.g., San Francisco, CA / Remote"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Employment Type
                    </label>
                    <select
                      name="employment_type"
                      value={formData.employment_type}
                      onChange={handleInputChange}
                      className="input-primary"
                    >
                      {EMPLOYMENT_TYPES.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Company Website */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company Website
                  </label>
                  <div className="relative">
                    <ExternalLink className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="url"
                      name="company_website"
                      value={formData.company_website}
                      onChange={handleInputChange}
                      className="input-with-icon"
                      placeholder="https://company.com"
                    />
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Start Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      name="start_date"
                      value={formData.start_date}
                      onChange={handleInputChange}
                      required
                      className="input-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      End Date
                    </label>
                    <input
                      type="date"
                      name="end_date"
                      value={formData.end_date}
                      onChange={handleInputChange}
                      disabled={formData.is_current}
                      className="input-primary disabled:bg-gray-50 disabled:text-gray-500"
                    />
                  </div>
                </div>

                {/* Current Position Toggle */}
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="is_current"
                    checked={formData.is_current}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label className="ml-2 text-sm font-medium text-gray-700">
                    I currently work here
                  </label>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Job Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="input-primary resize-none"
                    placeholder="Describe your role, responsibilities, and what you accomplished in this position..."
                  />
                </div>

                {/* Key Achievements */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Key Achievements (Optional)
                  </label>
                  <textarea
                    name="achievements"
                    value={formData.achievements}
                    onChange={handleInputChange}
                    rows={4}
                    className="input-primary resize-none"
                    placeholder="List your key achievements, one per line:&#10;• Increased sales by 25%&#10;• Led a team of 5 developers&#10;• Implemented new system that reduced costs by 30%"
                  />
                  <p className="text-xs text-gray-500 mt-1">Enter each achievement on a new line</p>
                </div>

                {/* Technologies Used */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Technologies/Skills Used
                  </label>
                  <input
                    type="text"
                    name="technologies_used"
                    value={formData.technologies_used}
                    onChange={handleInputChange}
                    className="input-primary"
                    placeholder="JavaScript, React, Node.js, AWS, Docker (comma separated)"
                  />
                </div>

                {/* Company Logo Upload */}
                {!editingExperience && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Logo (Optional)
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoSelect}
                        className="hidden"
                        id="logo-upload"
                      />
                      <label htmlFor="logo-upload" className="cursor-pointer">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600">Click to upload company logo</p>
                        <p className="text-xs text-gray-500">Max size: 5MB • Formats: PNG, JPG, WebP</p>
                      </label>
                      {selectedLogo && (
                        <p className="text-sm text-green-600 mt-2">
                          ✓ {selectedLogo.name} selected
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Form Actions */}
                <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving || uploadingLogo}
                    className="btn-primary"
                  >
                    {saving || uploadingLogo ? (
                      <>
                        <Loader className="w-5 h-5 animate-spin mr-2" />
                        {uploadingLogo ? 'Uploading...' : 'Saving...'}
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5 mr-2" />
                        {editingExperience ? 'Update Experience' : 'Create Experience'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Work Experience Timeline */}
      {experiences.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-200">
          <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Work Experience Yet</h3>
          <p className="text-gray-600 mb-6">Start building your professional timeline by adding your work experience</p>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Your First Experience
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {experiences.map((experience, index) => {
            const achievementsArray = getAchievementsAsArray(experience.achievements);
            const technologiesArray = getTechnologiesAsArray(experience.technologies_used);
            
            return (
              <div key={experience.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 relative">
                {/* Timeline Line */}
                {index < experiences.length - 1 && (
                  <div className="absolute left-16 top-20 w-0.5 h-full bg-gray-200"></div>
                )}
                
                {/* Timeline Dot */}
                <div className="absolute left-12 top-8 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  {experience.is_current ? (
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                  ) : (
                    <CheckCircle className="w-4 h-4 text-white" />
                  )}
                </div>

                <div className="ml-16">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      {/* Company Logo */}
                      {experience.company_logo_url ? (
                        <img
                          src={`http://127.0.0.1:8000${experience.company_logo_url}`}
                          alt={`${experience.company} logo`}
                          className="w-12 h-12 object-contain bg-gray-50 rounded-lg p-1"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                          <Building className="w-6 h-6 text-gray-400" />
                        </div>
                      )}

                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">
                          {experience.job_title}
                          {experience.is_current && (
                            <span className="ml-2 inline-block px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                              Current
                            </span>
                          )}
                        </h3>
                        <div className="flex items-center space-x-4 text-gray-600">
                          <span className="font-medium">{experience.company}</span>
                          {experience.location && (
                            <>
                              <span>•</span>
                              <span className="flex items-center">
                                <MapPin className="w-4 h-4 mr-1" />
                                {experience.location}
                              </span>
                            </>
                          )}
                          <span>•</span>
                          <span className="capitalize">{experience.employment_type}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      {experience.company_website && (
                        <a
                          href={experience.company_website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-700"
                          title="Visit Company Website"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <button
                        onClick={() => handleEdit(experience)}
                        className="text-blue-600 hover:text-blue-700"
                        title="Edit Experience"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(experience.id)}
                        className="text-red-600 hover:text-red-700"
                        title="Delete Experience"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="flex items-center text-gray-600 mb-4">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>
                      {formatDate(experience.start_date)} - {
                        experience.is_current ? 'Present' : formatDate(experience.end_date)
                      }
                    </span>
                    <span className="ml-2 text-gray-500">
                      • {calculateDuration(experience.start_date, experience.end_date, experience.is_current)}
                    </span>
                  </div>

                  {/* Description */}
                  <div className="mb-4">
                    <p className="text-gray-700 leading-relaxed">
                      {experience.description}
                    </p>
                  </div>

                  {/* Key Achievements */}
                  {achievementsArray.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Key Achievements:</h4>
                      <ul className="list-disc list-inside space-y-1">
                        {achievementsArray.map((achievement, idx) => (
                          <li key={idx} className="text-gray-700 text-sm">
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Technologies Used */}
                  {technologiesArray.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {technologiesArray.map((tech, idx) => (
                          <span
                            key={idx}
                            className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Career Summary */}
      {experiences.length > 0 && (
        <div className="mt-12 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Career Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {experiences.length}
              </div>
              <div className="text-sm text-gray-600">Total Positions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {experiences.filter(exp => exp.is_current).length}
              </div>
              <div className="text-sm text-gray-600">Current Positions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {new Set(experiences.flatMap(exp => getTechnologiesAsArray(exp.technologies_used))).size}
              </div>
              <div className="text-sm text-gray-600">Technologies Used</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkExperienceManager;