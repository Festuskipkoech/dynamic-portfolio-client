import React, { useState, useEffect } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Globe, 
  Camera, 
  Save, 
  Loader,
  Eye,
  Monitor,
  Smartphone
} from 'lucide-react';
import apiService from '../../services/api';
import Toast from '../common/Toast';
import Loading from '../common/Loading';
import PersonalInfoPreview from './PersonalInfoReview';
import { SUCCESS_MESSAGES, ERROR_MESSAGES, VALIDATION } from '../../utils/constants';

const PersonalInfoManager = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    title: '',
    bio: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    website: '',
    profile_image: ''
  });
  
  const [previewData, setPreviewData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState(null);
  const [previewMode, setPreviewMode] = useState('desktop');
  const [showPreview, setShowPreview] = useState(true);

  useEffect(() => {
    fetchPersonalInfo();
    fetchPreviewData();
  }, []);

  // Update preview data when form data changes
  useEffect(() => {
    setPreviewData({
      personal_info: formData,
      projects: [],
      skills: [],
      experiences: []
    });
  }, [formData]);

  const fetchPersonalInfo = async () => {
    try {
      const data = await apiService.getPersonalInfo();
      setFormData(data);
    } catch (error) {
      console.log("Error", error)
      showToast(ERROR_MESSAGES.GENERIC_ERROR, 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchPreviewData = async () => {
    try {
      const data = await apiService.getPublicPortfolio();
      setPreviewData(data);
    } catch (error) {
      // If portfolio data doesn't exist yet, that's okay
      console.warn('Portfolio data not available yet', error);
    }
  };

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const validateForm = () => {
    const errors = [];

    if (formData.email && !VALIDATION.EMAIL_REGEX.test(formData.email)) {
      errors.push(ERROR_MESSAGES.INVALID_EMAIL);
    }

    if (formData.linkedin && !VALIDATION.URL_REGEX.test(formData.linkedin)) {
      errors.push('Please enter a valid LinkedIn URL');
    }

    if (formData.github && !VALIDATION.URL_REGEX.test(formData.github)) {
      errors.push('Please enter a valid GitHub URL');
    }

    if (formData.website && !VALIDATION.URL_REGEX.test(formData.website)) {
      errors.push('Please enter a valid website URL');
    }

    if (formData.bio && formData.bio.length > VALIDATION.MAX_BIO_LENGTH) {
      errors.push(`Bio should be less than ${VALIDATION.MAX_BIO_LENGTH} characters`);
    }

    return errors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file
    if (!VALIDATION.ALLOWED_IMAGE_TYPES.includes(file.type)) {
      showToast(ERROR_MESSAGES.INVALID_FILE_TYPE, 'error');
      return;
    }

    if (file.size > VALIDATION.MAX_IMAGE_SIZE) {
      showToast(ERROR_MESSAGES.FILE_TOO_LARGE, 'error');
      return;
    }

    setUploading(true);
    try {
      const result = await apiService.uploadFile(file);
      setFormData(prev => ({ ...prev, profile_image: result.file_url }));
      showToast(SUCCESS_MESSAGES.UPLOAD_SUCCESS, 'success');
    } catch (error) {
      console.log("Error", error)
      showToast(ERROR_MESSAGES.UPLOAD_ERROR, 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      showToast(validationErrors[0], 'error');
      return;
    }

    setSaving(true);

    try {
      await apiService.updatePersonalInfo(formData);
      await fetchPreviewData(); // Refresh preview with saved data
      showToast(SUCCESS_MESSAGES.UPDATE_SUCCESS, 'success');
    } catch (error) {
      console.log("Error", error)
      showToast(ERROR_MESSAGES.GENERIC_ERROR, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading message="Loading personal information..." />;

  return (
    <div className="max-w-full mx-auto">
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
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Personal Information</h2>
            <p className="text-gray-600">Update your personal details and see live preview</p>
          </div>
          
          {/* Preview Controls */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              <Eye className="w-4 h-4" />
              <span>{showPreview ? 'Hide Preview' : 'Show Preview'}</span>
            </button>
            
            {showPreview && (
              <div className="flex items-center space-x-2 bg-white border border-gray-300 rounded-lg p-1">
                <button
                  onClick={() => setPreviewMode('desktop')}
                  className={`p-2 rounded ${previewMode === 'desktop' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <Monitor className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setPreviewMode('mobile')}
                  className={`p-2 rounded ${previewMode === 'mobile' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <Smartphone className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`flex ${showPreview ? 'space-x-8' : ''}`}>
        {/* Form Section */}
        <div className={`${showPreview ? 'w-1/2' : 'w-full max-w-4xl mx-auto'}`}>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <form onSubmit={handleSubmit} className="p-8 space-y-8">
              {/* Profile Image Section */}
              <div className="flex flex-col items-center mb-8">
                <div className="relative mb-4">
                  {formData.profile_image ? (
                    <img
                      src={`http://127.0.0.1:8000${formData.profile_image}`}
                      alt="Profile"
                      className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center border-4 border-white shadow-lg">
                      <User className="w-12 h-12 text-gray-400" />
                    </div>
                  )}
                  <div className="absolute bottom-0 right-0">
                    <label className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full cursor-pointer shadow-lg transition-colors duration-200">
                      <Camera className="w-4 h-4" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                  {uploading && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                      <Loader className="w-8 h-8 text-white animate-spin" />
                    </div>
                  )}
                </div>
                <p className="text-gray-600 text-sm text-center">
                  Click the camera icon to update your profile image<br />
                  <span className="text-xs text-gray-500">Max size: 5MB • Formats: JPEG, PNG, WebP</span>
                </p>
              </div>

              {/* Personal Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleInputChange}
                      required
                      className="input-with-icon"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Professional Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                    className="input-primary"
                    placeholder="e.g., Full Stack Developer"
                  />
                </div>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bio / About
                  <span className="text-gray-500 ml-2">({formData.bio.length}/{VALIDATION.MAX_BIO_LENGTH})</span>
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  rows={4}
                  maxLength={VALIDATION.MAX_BIO_LENGTH}
                  className="input-primary resize-none"
                  placeholder="Tell us about yourself, your experience, and what drives you..."
                />
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="input-with-icon"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="input-with-icon"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                </div>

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
                      placeholder="City, Country"
                    />
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Social Links</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      LinkedIn URL
                    </label>
                    <div className="relative">
                      <Linkedin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="url"
                        name="linkedin"
                        value={formData.linkedin}
                        onChange={handleInputChange}
                        className="input-with-icon"
                        placeholder="https://linkedin.com/in/yourprofile"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      GitHub URL
                    </label>
                    <div className="relative">
                      <Github className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="url"
                        name="github"
                        value={formData.github}
                        onChange={handleInputChange}
                        className="input-with-icon"
                        placeholder="https://github.com/yourusername"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Personal Website
                    </label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="url"
                        name="website"
                        value={formData.website}
                        onChange={handleInputChange}
                        className="input-with-icon"
                        placeholder="https://yourwebsite.com"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end pt-6 border-t border-gray-200">
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary"
                >
                  {saving ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin mr-2" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5 mr-2" />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Preview Section */}
        {showPreview && (
          <div className="w-1/2">
            <div className="sticky top-6">
              <PersonalInfoPreview 
                data={previewData} 
                mode={previewMode}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonalInfoManager;