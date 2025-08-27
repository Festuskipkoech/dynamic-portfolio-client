import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Loader,
  Upload,
  FileText,
  Building,
  Calendar,
  Award,
  Image as ImageIcon,
  Download,
  BookOpen,
  Ribbon,
  Laptop,
  CheckCircle,
  Clock,
  MapPin,
  Star
} from 'lucide-react';
import apiService from '../../services/api';
import Toast from '../common/Toast';
import Loading from '../common/Loading';

const EDUCATION_TYPES = [
  { value: 'degree', label: 'Degree', icon: GraduationCap, color: 'blue' },
  { value: 'certification', label: 'Certification', icon: Ribbon, color: 'green' },
  { value: 'course', label: 'Course', icon: BookOpen, color: 'purple' },
  { value: 'bootcamp', label: 'Bootcamp', icon: Laptop, color: 'orange' },
  { value: 'workshop', label: 'Workshop', icon: Award, color: 'pink' },
  { value: 'other', label: 'Other', icon: FileText, color: 'gray' }
];

const DEGREE_LEVELS = [
  { value: 'high_school', label: 'High School Diploma' },
  { value: 'associate', label: 'Associate Degree' },
  { value: 'bachelor', label: 'Bachelor\'s Degree' },
  { value: 'master', label: 'Master\'s Degree' },
  { value: 'doctorate', label: 'Doctorate/PhD' },
  { value: 'professional', label: 'Professional Degree' },
  { value: 'other', label: 'Other' }
];

const EducationManager = () => {
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingEducation, setEditingEducation] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState(null);
  
  const [formData, setFormData] = useState({
    institution_name: '',
    degree_title: '',
    field_of_study: '',
    education_type: 'degree',
    degree_level: 'bachelor',
    start_date: '',
    end_date: '',
    gpa: '',
    description: '',
    is_current: false
  });

  const [certificateFile, setCertificateFile] = useState(null);
  const [logoFile, setLogoFile] = useState(null);

  useEffect(() => {
    fetchEducation();
  }, []);

  const fetchEducation = async () => {
    try {
      const data = await apiService.getEducation();
      // Sort by start date (most recent first)
      const sortedData = data.sort((a, b) => new Date(b.start_date) - new Date(a.start_date));
      setEducation(sortedData);
    } catch (error) {
      showToast('Failed to fetch education records', error);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const resetForm = () => {
    setFormData({
      institution_name: '',
      degree_title: '',
      field_of_study: '',
      education_type: 'degree',
      degree_level: 'bachelor',
      start_date: '',
      end_date: '',
      gpa: '',
      description: '',
      is_current: false
    });
    setCertificateFile(null);
    setLogoFile(null);
    setEditingEducation(null);
    setShowForm(false);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newValue = type === 'checkbox' ? checked : value;
    
    // If marking as current, clear end date
    if (name === 'is_current' && checked) {
      setFormData(prev => ({ ...prev, [name]: newValue, end_date: '' }));
      return;
    }
    
    setFormData(prev => ({ ...prev, [name]: newValue }));
  };

  const handleFileChange = (e, fileType) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file size
    const maxSize = fileType === 'certificate' ? 10 * 1024 * 1024 : 5 * 1024 * 1024; // 10MB for certificates, 5MB for logos
    if (file.size > maxSize) {
      showToast(`File size must be less than ${maxSize / (1024 * 1024)}MB`, 'error');
      return;
    }

    // Validate file type
    const allowedTypes = fileType === 'certificate' 
      ? ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png']
      : ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    
    if (!allowedTypes.includes(file.type)) {
      showToast(`Invalid file type. Please select a ${fileType === 'certificate' ? 'PDF or image' : 'image'} file.`, 'error');
      return;
    }

    if (fileType === 'certificate') {
      setCertificateFile(file);
    } else if (fileType === 'logo') {
      setLogoFile(file);
    }
  };

  const handleEdit = (educationItem) => {
    setEditingEducation(educationItem);
    setFormData({
      institution_name: educationItem.institution_name || '',
      degree_title: educationItem.degree_title || '',
      field_of_study: educationItem.field_of_study || '',
      education_type: educationItem.education_type || 'degree',
      degree_level: educationItem.degree_level || 'bachelor',
      start_date: educationItem.start_date || '',
      end_date: educationItem.end_date || '',
      gpa: educationItem.gpa || '',
      description: educationItem.description || '',
      is_current: educationItem.is_current || false
    });
    setShowForm(true);
  };

  const handleDelete = async (educationId) => {
    if (!window.confirm('Are you sure you want to delete this education record? This action cannot be undone.')) {
      return;
    }

    try {
      await apiService.deleteEducation(educationId);
      await fetchEducation();
      showToast('Education record deleted successfully', 'success');
    } catch (error) {
      showToast('Failed to delete education record', error);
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
      let educationItem;
      if (editingEducation) {
        educationItem = await apiService.updateEducation(editingEducation.id, formData);
      } else {
        educationItem = await apiService.createEducation(formData);
      }

      // Upload certificate if provided
      if (certificateFile) {
        setUploading(true);
        try {
          await apiService.uploadCertificate(educationItem.id, certificateFile);
        } catch (error) {
          showToast('Education saved but certificate upload failed', error);
        }
      }

      // Upload institution logo if provided
      if (logoFile) {
        try {
          await apiService.uploadInstitutionLogo(educationItem.id, logoFile);
        } catch (error) {
          showToast('Education saved but logo upload failed', error);
        }
      }

      await fetchEducation();
      resetForm();
      showToast(
        editingEducation ? 'Education updated successfully' : 'Education created successfully', 
        'success'
      );
    } catch (error) {
      showToast('Failed to save education record', error);
    } finally {
      setSaving(false);
      setUploading(false);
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

  const getEducationTypeConfig = (type) => {
    return EDUCATION_TYPES.find(t => t.value === type) || EDUCATION_TYPES[0];
  };

  if (loading) return <Loading message="Loading education records..." />;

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
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Education</h2>
            <p className="text-gray-600">Manage your educational background and certifications</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary group"
          >
            <Plus className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-200" />
            Add Education
          </button>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-300">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                  <GraduationCap className="w-7 h-7 mr-3 text-blue-600" />
                  {editingEducation ? 'Edit Education' : 'Add New Education'}
                </h3>
                <button
                  onClick={resetForm}
                  className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-lg transition-colors duration-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Education Type Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Education Type <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {EDUCATION_TYPES.map((type) => {
                      const Icon = type.icon;
                      const isSelected = formData.education_type === type.value;
                      return (
                        <label
                          key={type.value}
                          className={`relative flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                            isSelected
                              ? `border-${type.color}-500 bg-${type.color}-50 text-${type.color}-700`
                              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="education_type"
                            value={type.value}
                            checked={isSelected}
                            onChange={handleInputChange}
                            className="sr-only"
                          />
                          <Icon className={`w-5 h-5 mr-3 ${isSelected ? `text-${type.color}-600` : 'text-gray-400'}`} />
                          <span className="font-medium">{type.label}</span>
                          {isSelected && (
                            <CheckCircle className={`w-4 h-4 ml-auto text-${type.color}-600`} />
                          )}
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Institution Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="institution_name"
                        value={formData.institution_name}
                        onChange={handleInputChange}
                        required
                        className="input-with-icon"
                        placeholder="University of Example"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {formData.education_type === 'certification' ? 'Certificate Name' : 'Degree/Program Title'} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="degree_title"
                      value={formData.degree_title}
                      onChange={handleInputChange}
                      required
                      className="input-primary"
                      placeholder={
                        formData.education_type === 'certification' 
                          ? 'AWS Certified Solutions Architect' 
                          : formData.education_type === 'course'
                          ? 'Full Stack Web Development'
                          : 'Bachelor of Science'
                      }
                    />
                  </div>
                </div>

                {/* Degree Level (only for degrees) */}
                {formData.education_type === 'degree' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Degree Level
                    </label>
                    <select
                      name="degree_level"
                      value={formData.degree_level}
                      onChange={handleInputChange}
                      className="input-primary"
                    >
                      {DEGREE_LEVELS.map((level) => (
                        <option key={level.value} value={level.value}>
                          {level.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Field of Study */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Field of Study {formData.education_type === 'degree' && <span className="text-red-500">*</span>}
                  </label>
                  <input
                    type="text"
                    name="field_of_study"
                    value={formData.field_of_study}
                    onChange={handleInputChange}
                    required={formData.education_type === 'degree'}
                    className="input-primary"
                    placeholder="Computer Science, Web Development, Data Science, etc."
                  />
                </div>

                {/* Dates and GPA */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      GPA/Grade (Optional)
                    </label>
                    <div className="relative">
                      <Star className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="gpa"
                        value={formData.gpa}
                        onChange={handleInputChange}
                        className="input-with-icon"
                        placeholder="3.8, A, First Class, etc."
                      />
                    </div>
                  </div>
                </div>

                {/* Current Education Toggle */}
                <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                  <input
                    type="checkbox"
                    name="is_current"
                    checked={formData.is_current}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label className="ml-3 text-sm font-medium text-gray-700 flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-blue-600" />
                    I am currently enrolled in this program
                  </label>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description & Achievements
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    className="input-primary resize-none"
                    placeholder="Notable achievements, coursework, projects, honors, thesis topics, relevant skills gained..."
                  />
                </div>

                {/* File Uploads */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Certificate Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Certificate/Diploma
                    </label>
                    <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors duration-200 ${
                      certificateFile ? 'border-green-300 bg-green-50' : 'border-gray-300 hover:border-gray-400'
                    }`}>
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange(e, 'certificate')}
                        className="hidden"
                        id="certificate-upload"
                      />
                      <label htmlFor="certificate-upload" className="cursor-pointer">
                        <FileText className={`w-8 h-8 mx-auto mb-2 ${certificateFile ? 'text-green-600' : 'text-gray-400'}`} />
                        <p className={`text-sm font-medium ${certificateFile ? 'text-green-700' : 'text-gray-600'}`}>
                          {certificateFile ? `✓ ${certificateFile.name}` : 'Upload Certificate'}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">PDF, JPG, PNG • Max 10MB</p>
                      </label>
                    </div>
                  </div>

                  {/* Institution Logo Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Institution Logo
                    </label>
                    <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors duration-200 ${
                      logoFile ? 'border-blue-300 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
                    }`}>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, 'logo')}
                        className="hidden"
                        id="logo-upload"
                      />
                      <label htmlFor="logo-upload" className="cursor-pointer">
                        <ImageIcon className={`w-8 h-8 mx-auto mb-2 ${logoFile ? 'text-blue-600' : 'text-gray-400'}`} />
                        <p className={`text-sm font-medium ${logoFile ? 'text-blue-700' : 'text-gray-600'}`}>
                          {logoFile ? `✓ ${logoFile.name}` : 'Upload Logo'}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">JPG, PNG, WebP • Max 5MB</p>
                      </label>
                    </div>
                  </div>
                </div>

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
                    disabled={saving || uploading}
                    className="btn-primary"
                  >
                    {saving || uploading ? (
                      <>
                        <Loader className="w-5 h-5 animate-spin mr-2" />
                        {uploading ? 'Uploading files...' : 'Saving...'}
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5 mr-2" />
                        {editingEducation ? 'Update Education' : 'Add Education'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Education List */}
      {education.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <GraduationCap className="w-10 h-10 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">No Education Records Yet</h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Start building your educational profile by adding degrees, certifications, courses, and other learning experiences.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Your First Education Record
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {education.map((educationItem, index) => {
            const typeConfig = getEducationTypeConfig(educationItem.education_type);
            const Icon = typeConfig.icon;
            
            return (
              <div key={educationItem.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 relative hover:shadow-md transition-shadow duration-200">
                {/* Timeline Line */}
                {index < education.length - 1 && (
                  <div className="absolute left-16 top-20 w-0.5 h-full bg-gray-200"></div>
                )}
                
                {/* Timeline Dot */}
                <div className={`absolute left-12 top-8 w-8 h-8 bg-${typeConfig.color}-600 rounded-full flex items-center justify-center shadow-lg`}>
                  {educationItem.is_current ? (
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                  ) : (
                    <CheckCircle className="w-4 h-4 text-white" />
                  )}
                </div>

                <div className="ml-16">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4 flex-1">
                      {/* Institution Logo or Icon */}
                      <div className="flex-shrink-0">
                        {educationItem.institution_logo_url ? (
                          <img
                            src={`http://127.0.0.1:8000${educationItem.institution_logo_url}`}
                            alt={educationItem.institution_name}
                            className="w-14 h-14 rounded-xl object-contain bg-gray-50 p-2"
                          />
                        ) : (
                          <div className={`w-14 h-14 bg-${typeConfig.color}-100 rounded-xl flex items-center justify-center`}>
                            <Icon className={`w-7 h-7 text-${typeConfig.color}-600`} />
                          </div>
                        )}
                      </div>

                      {/* Education Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-1">
                              {educationItem.degree_title}
                              {educationItem.is_current && (
                                <span className="ml-3 inline-block px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
                                  Current
                                </span>
                              )}
                            </h3>
                            <div className="flex items-center space-x-4 text-gray-600 mb-2">
                              <span className="font-medium text-blue-600">{educationItem.institution_name}</span>
                              {educationItem.field_of_study && (
                                <>
                                  <span>•</span>
                                  <span>{educationItem.field_of_study}</span>
                                </>
                              )}
                            </div>
                            <div className={`inline-flex items-center px-2 py-1 bg-${typeConfig.color}-100 text-${typeConfig.color}-800 text-xs rounded-full font-medium`}>
                              <Icon className={`w-3 h-3 mr-1 text-${typeConfig.color}-600`} />
                              {typeConfig.label}
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center space-x-2 ml-4">
                            {educationItem.certificate_url && (
                              <a
                                href={`http://127.0.0.1:8000${educationItem.certificate_url}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-green-600 hover:text-green-700 hover:bg-green-50 p-2 rounded-lg transition-colors duration-200"
                                title="View Certificate"
                              >
                                <Download className="w-4 h-4" />
                              </a>
                            )}
                            <button
                              onClick={() => handleEdit(educationItem)}
                              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 p-2 rounded-lg transition-colors duration-200"
                              title="Edit Education"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(educationItem.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors duration-200"
                              title="Delete Education"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Date and Status */}
                        <div className="flex items-center flex-wrap gap-4 mt-3 text-sm text-gray-600">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2" />
                            <span>
                              {formatDate(educationItem.start_date)} - {
                                educationItem.is_current ? 'Present' : formatDate(educationItem.end_date)
                              }
                            </span>
                            <span className="ml-2 text-gray-500">
                              • {calculateDuration(educationItem.start_date, educationItem.end_date, educationItem.is_current)}
                            </span>
                          </div>
                          
                          {educationItem.gpa && (
                            <div className="flex items-center">
                              <Star className="w-4 h-4 mr-1 text-yellow-500" />
                              <span className="font-medium">GPA: {educationItem.gpa}</span>
                            </div>
                          )}
                        </div>

                        {/* Description */}
                        {educationItem.description && (
                          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                            <p className="text-gray-700 text-sm leading-relaxed">
                              {educationItem.description}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Education Summary */}
      {education.length > 0 && (
        <div className="mt-12 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Award className="w-5 h-5 mr-2 text-blue-600" />
            Education Summary
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {education.length}
              </div>
              <div className="text-sm text-gray-600">Total Records</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {education.filter(edu => edu.education_type === 'degree').length}
              </div>
              <div className="text-sm text-gray-600">Degrees</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {education.filter(edu => edu.education_type === 'certification').length}
              </div>
              <div className="text-sm text-gray-600">Certifications</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">
                {education.filter(edu => edu.is_current).length}
              </div>
              <div className="text-sm text-gray-600">In Progress</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EducationManager;