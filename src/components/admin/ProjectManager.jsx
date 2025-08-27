import React, { useState, useEffect } from 'react';
import { 
  FolderOpen, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Loader,
  Upload,
  Image as ImageIcon,
  ExternalLink,
  Github,
  Calendar,
  Tag,
  Eye,
  EyeOff,
  Star,
  Code,
  Globe,
  Clock,
  CheckCircle2,
  AlertCircle,
  Filter,
  Search,
  Grid,
  List
} from 'lucide-react';
import apiService from '../../services/api';
import Toast from '../common/Toast';
import Loading from '../common/Loading';

const ProjectsManager = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all'); // 'all', 'featured', 'recent'
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    detailed_description: '',
    technologies: '',
    project_url: '',
    github_url: '',
    start_date: '',
    end_date: '',
    is_featured: false
  });

  const [selectedImages, setSelectedImages] = useState([]);
  const [imageCaptions, setImageCaptions] = useState([]);

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    filterProjects();
  }, [projects, searchTerm, filterStatus]);

  const fetchProjects = async () => {
    try {
      const data = await apiService.getProjects();
      setProjects(data);
    } catch (error) {
      showToast('Failed to fetch projects', error);
    } finally {
      setLoading(false);
    }
  };

  const filterProjects = () => {
    let filtered = projects;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(project =>
        project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (project.technologies && project.technologies.some(tech =>
          tech.toLowerCase().includes(searchTerm.toLowerCase())
        ))
      );
    }

    // Status filter
    if (filterStatus === 'featured') {
      filtered = filtered.filter(project => project.is_featured);
    } else if (filterStatus === 'recent') {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      filtered = filtered.filter(project =>
        new Date(project.created_at || project.start_date) >= thirtyDaysAgo
      );
    }

    setFilteredProjects(filtered);
  };

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      detailed_description: '',
      technologies: '',
      project_url: '',
      github_url: '',
      start_date: '',
      end_date: '',
      is_featured: false
    });
    setSelectedImages([]);
    setImageCaptions([]);
    setEditingProject(null);
    setShowForm(false);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    setSelectedImages(files);
    setImageCaptions(new Array(files.length).fill(''));
  };

  const handleCaptionChange = (index, caption) => {
    const newCaptions = [...imageCaptions];
    newCaptions[index] = caption;
    setImageCaptions(newCaptions);
  };

  const removeImage = (index) => {
    const newImages = selectedImages.filter((_, i) => i !== index);
    const newCaptions = imageCaptions.filter((_, i) => i !== index);
    setSelectedImages(newImages);
    setImageCaptions(newCaptions);
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setFormData({
      name: project.name || '',
      description: project.description || '',
      detailed_description: project.detailed_description || '',
      technologies: Array.isArray(project.technologies) ? project.technologies.join(', ') : (project.technologies || ''),
      project_url: project.project_url || '',
      github_url: project.github_url || '',
      start_date: project.start_date || '',
      end_date: project.end_date || '',
      is_featured: project.is_featured || false
    });
    setShowForm(true);
  };

  const handleDelete = async (projectId) => {
    if (!window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      return;
    }

    try {
      await apiService.deleteProject(projectId);
      await fetchProjects();
      showToast('Project deleted successfully', 'success');
    } catch (error) {
      showToast('Failed to delete project', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      // Convert technologies string to array
      const projectData = {
        ...formData,
        technologies: formData.technologies.split(',').map(tech => tech.trim()).filter(tech => tech)
      };

      let project;
      if (editingProject) {
        project = await apiService.updateProject(editingProject.id, projectData);
      } else {
        project = await apiService.createProject(projectData);
      }

      // Upload images if any
      if (selectedImages.length > 0) {
        setUploading(true);
        try {
          await apiService.uploadProjectImages(
            project.id, 
            selectedImages, 
            imageCaptions,
            0 // First image as main
          );
        } catch (error) {
          showToast('Project saved but image upload failed', error);
        } finally {
          setUploading(false);
        }
      }

      await fetchProjects();
      resetForm();
      showToast(
        editingProject ? 'Project updated successfully' : 'Project created successfully', 
        'success'
      );
    } catch (error) {
      console.log("Error", error)
      showToast('Failed to save project', 'error');
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Ongoing';
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    });
  };

  const getProjectStatus = (project) => {
    if (!project.end_date) return 'In Progress';
    if (new Date(project.end_date) > new Date()) return 'In Progress';
    return 'Completed';
  };

  if (loading) return <Loading message="Loading projects..." />;

  return (
    <div className="space-y-6">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Projects Portfolio
            </h2>
            <p className="text-gray-600 flex items-center gap-2">
              <FolderOpen className="w-4 h-4" />
              Showcase your creative work and technical expertise
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center gap-2 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            Create Project
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center gap-4">
            {/* Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Projects</option>
                <option value="featured">Featured Only</option>
                <option value="recent">Recent Projects</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'grid' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            Total: {projects.length}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Star className="w-3 h-3 text-yellow-500" />
            Featured: {projects.filter(p => p.is_featured).length}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <CheckCircle2 className="w-3 h-3 text-green-500" />
            Completed: {projects.filter(p => getProjectStatus(p) === 'Completed').length}
          </div>
        </div>
      </div>

      {/* Enhanced Form Modal with Blur Background */}
      {showForm && (
        <div className="fixed inset-0 bg-white/30 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto border border-white/20 animate-in zoom-in-95 duration-300">
            <div className="p-8">
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">
                    {editingProject ? 'Edit Project' : 'Create New Project'}
                  </h3>
                  <p className="text-gray-600">
                    {editingProject ? 'Update your project details' : 'Add a new project to your portfolio'}
                  </p>
                </div>
                <button
                  onClick={resetForm}
                  className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Basic Information Section */}
                <div className="space-y-6">
                  <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Code className="w-5 h-5 text-blue-600" />
                    Basic Information
                  </h4>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="Enter your project name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Technologies Used
                      </label>
                      <input
                        type="text"
                        name="technologies"
                        value={formData.technologies}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="React, Node.js, MongoDB, AWS (comma separated)"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Short Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                      placeholder="Brief, compelling description of your project"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Detailed Description
                    </label>
                    <textarea
                      name="detailed_description"
                      value={formData.detailed_description}
                      onChange={handleInputChange}
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                      placeholder="Detailed explanation of the project, challenges solved, your approach, key features..."
                    />
                  </div>
                </div>

                {/* Links Section */}
                <div className="space-y-6">
                  <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-blue-600" />
                    Project Links
                  </h4>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Live Demo URL
                      </label>
                      <div className="relative">
                        <ExternalLink className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="url"
                          name="project_url"
                          value={formData.project_url}
                          onChange={handleInputChange}
                          className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                          placeholder="https://yourproject.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Source Code (GitHub)
                      </label>
                      <div className="relative">
                        <Github className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="url"
                          name="github_url"
                          value={formData.github_url}
                          onChange={handleInputChange}
                          className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                          placeholder="https://github.com/username/repository"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline Section */}
                <div className="space-y-6">
                  <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-blue-600" />
                    Project Timeline
                  </h4>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Start Date
                      </label>
                      <input
                        type="date"
                        name="start_date"
                        value={formData.start_date}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        End Date <span className="text-gray-400">(Leave empty if ongoing)</span>
                      </label>
                      <input
                        type="date"
                        name="end_date"
                        value={formData.end_date}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Special Settings */}
                <div className="space-y-6">
                  <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Star className="w-5 h-5 text-blue-600" />
                    Special Settings
                  </h4>
                  
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        name="is_featured"
                        checked={formData.is_featured}
                        onChange={handleInputChange}
                        className="w-4 h-4 text-yellow-600 border-gray-300 rounded focus:ring-yellow-500"
                      />
                      <label className="ml-3 flex items-center gap-2 text-sm font-medium text-gray-900">
                        <Star className="w-4 h-4 text-yellow-500" />
                        Mark as Featured Project
                      </label>
                    </div>
                    <p className="text-xs text-gray-600 ml-7 mt-1">
                      Featured projects will be highlighted prominently in your portfolio
                    </p>
                  </div>
                </div>

                {/* Enhanced Image Upload */}
                {!editingProject && (
                  <div className="space-y-6">
                    <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <ImageIcon className="w-5 h-5 text-blue-600" />
                      Project Images
                    </h4>
                    
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-all">
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageSelect}
                        className="hidden"
                        id="image-upload"
                      />
                      <label htmlFor="image-upload" className="cursor-pointer">
                        <Upload className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                        <p className="text-lg font-medium text-gray-900 mb-2">Upload Project Screenshots</p>
                        <p className="text-gray-600">PNG, JPG, WebP up to 10MB each</p>
                        <p className="text-sm text-gray-500 mt-2">Click here or drag and drop files</p>
                      </label>
                    </div>

                    {/* Selected Images Preview */}
                    {selectedImages.length > 0 && (
                      <div className="space-y-4">
                        <h5 className="font-medium text-gray-900">Selected Images ({selectedImages.length})</h5>
                        <div className="space-y-3">
                          {selectedImages.map((file, index) => (
                            <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                              <div className="flex-shrink-0">
                                <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                                  <ImageIcon className="w-6 h-6 text-gray-400" />
                                </div>
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-gray-900 truncate">{file.name}</p>
                                <p className="text-sm text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                              </div>
                              <div className="flex-1">
                                <input
                                  type="text"
                                  placeholder="Enter caption (optional)"
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  value={imageCaptions[index] || ''}
                                  onChange={(e) => handleCaptionChange(index, e.target.value)}
                                />
                              </div>
                              <button
                                type="button"
                                onClick={() => removeImage(index)}
                                className="text-red-500 hover:text-red-700 p-1"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Form Actions */}
                <div className="flex justify-end space-x-4 pt-8 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving || uploading}
                    className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium shadow-lg"
                  >
                    {saving || uploading ? (
                      <>
                        <Loader className="w-5 h-5 animate-spin mr-2 inline" />
                        {uploading ? 'Uploading Images...' : 'Saving Project...'}
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5 mr-2 inline" />
                        {editingProject ? 'Update Project' : 'Create Project'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Projects Display */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-200">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FolderOpen className="w-12 h-12 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {projects.length === 0 ? 'No Projects Yet' : 'No Projects Found'}
          </h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            {projects.length === 0 
              ? 'Start building your portfolio by adding your first project and showcase your work to the world'
              : 'Try adjusting your search terms or filters to find what you\'re looking for'
            }
          </p>
          {projects.length === 0 && (
            <button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center gap-2 font-medium shadow-lg mx-auto"
            >
              <Plus className="w-5 h-5" />
              Create Your First Project
            </button>
          )}
        </div>
      ) : (
        <div className={viewMode === 'grid' 
          ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
          : 'space-y-6'
        }>
          {filteredProjects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              viewMode={viewMode}
              onEdit={handleEdit}
              onDelete={handleDelete}
              formatDate={formatDate}
              getProjectStatus={getProjectStatus}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// Enhanced Project Card Component
const ProjectCard = ({ project, viewMode, onEdit, onDelete, formatDate, getProjectStatus }) => {
  const status = getProjectStatus(project);
  const isCompleted = status === 'Completed';

  // Helper function to safely handle technologies
  const getTechnologiesArray = (technologies) => {
    if (!technologies) return [];
    if (typeof technologies === 'string') {
      return technologies.split(',').map(t => t.trim()).filter(t => t);
    }
    return Array.isArray(technologies) ? technologies : [];
  };

  const techArray = getTechnologiesArray(project.technologies);

  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all duration-200">
        <div className="flex gap-6">
          {/* Project Image */}
          <div className="flex-shrink-0">
            {project.images && project.images.length > 0 ? (
              <div className="w-24 h-24 bg-gray-200 rounded-lg relative overflow-hidden">
                <img
                  src={`http://127.0.0.1:8000${project.images.find(img => img.is_main)?.image_url || project.images[0].image_url}`}
                  alt={project.title || project.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                <ImageIcon className="w-8 h-8 text-blue-600" />
              </div>
            )}
          </div>

          {/* Project Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-semibold text-gray-900">{project.title || project.name}</h3>
                {(project.featured || project.is_featured) && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                    <Star className="w-3 h-3" />
                    Featured
                  </span>
                )}
                <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${
                  isCompleted 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {isCompleted ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                  {status}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                {(project.live_url || project.project_url) && (
                  <a
                    href={project.live_url || project.project_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 p-1 hover:bg-blue-50 rounded transition-colors"
                    title="View Live Demo"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-gray-700 p-1 hover:bg-gray-50 rounded transition-colors"
                    title="View Source Code"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                <button
                  onClick={() => onEdit(project)}
                  className="text-blue-600 hover:text-blue-700 p-1 hover:bg-blue-50 rounded transition-colors"
                  title="Edit Project"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDelete(project.id)}
                  className="text-red-600 hover:text-red-700 p-1 hover:bg-red-50 rounded transition-colors"
                  title="Delete Project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <p className="text-gray-600 text-sm mb-3 line-clamp-2">{project.description}</p>
            
            {/* Technologies */}
            {techArray.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-3">
                {techArray.slice(0, 4).map((tech, index) => (
                  <span
                    key={index}
                    className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
                {techArray.length > 4 && (
                  <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                    +{techArray.length - 4} more
                  </span>
                )}
              </div>
            )}

            {/* Timeline */}
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {formatDate(project.start_date)} - {formatDate(project.end_date)}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid View
  return (
    <div className="group bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:border-blue-200">
      {/* Project Image */}
      <div className="relative">
        {project.images && project.images.length > 0 ? (
          <div className="h-48 bg-gray-200 relative overflow-hidden">
            <img
              src={`http://127.0.0.1:8000${project.images.find(img => img.is_main)?.image_url || project.images[0].image_url}`}
              alt={project.title || project.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        ) : (
          <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
            <ImageIcon className="w-16 h-16 text-blue-600 opacity-50" />
          </div>
        )}
        
        {/* Overlay badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          {(project.featured || project.is_featured) && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-500 text-white text-xs font-medium rounded-full shadow-lg">
              <Star className="w-3 h-3" />
              Featured
            </span>
          )}
          <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full shadow-lg ${
            isCompleted 
              ? 'bg-green-500 text-white' 
              : 'bg-blue-500 text-white'
          }`}>
            {isCompleted ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
            {status}
          </span>
        </div>

        {/* Action buttons overlay */}
        <div className="absolute top-3 right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {(project.live_url || project.project_url) && (
            <a
              href={project.live_url || project.project_url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/90 backdrop-blur-sm text-blue-600 hover:text-blue-700 p-2 rounded-lg shadow-lg hover:bg-white transition-colors"
              title="View Live Demo"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/90 backdrop-blur-sm text-gray-600 hover:text-gray-700 p-2 rounded-lg shadow-lg hover:bg-white transition-colors"
              title="View Source Code"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {project.title || project.name}
          </h3>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {project.description}
        </p>

        {/* Technologies */}
        {techArray.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {techArray.slice(0, 3).map((tech, index) => (
                <span
                  key={index}
                  className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full hover:bg-blue-200 transition-colors"
                >
                  {tech}
                </span>
              ))}
              {techArray.length > 3 && (
                <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                  +{techArray.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Timeline */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formatDate(project.start_date)}
          </span>
          <span>-</span>
          <span>{formatDate(project.end_date)}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            {(project.live_url || project.project_url) && (
              <a
                href={project.live_url || project.project_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 p-2 rounded-lg transition-colors"
                title="View Live Demo"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-700 hover:bg-gray-50 p-2 rounded-lg transition-colors"
                title="View Source Code"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onEdit(project)}
              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 p-2 rounded-lg transition-colors"
              title="Edit Project"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(project.id)}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors"
              title="Delete Project"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsManager;