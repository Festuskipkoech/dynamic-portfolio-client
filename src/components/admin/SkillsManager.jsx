import React, { useState, useEffect } from 'react';
import { 
  Star, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Loader,
  Code,
  Palette,
  Database,
  Smartphone,
  Globe,
  Wrench,
  CheckCircle,
  Circle
} from 'lucide-react';
import apiService from '../../services/api';
import Toast from '../common/Toast';
import Loading from '../common/Loading';

const SKILL_CATEGORIES = [
  { value: 'programming', label: 'Programming Languages', icon: Code },
  { value: 'frontend', label: 'Frontend Technologies', icon: Globe },
  { value: 'backend', label: 'Backend Technologies', icon: Database },
  { value: 'mobile', label: 'Mobile Development', icon: Smartphone },
  { value: 'design', label: 'Design & UI/UX', icon: Palette },
  { value: 'tools', label: 'Tools & Software', icon: Wrench }
];

const PROFICIENCY_LEVELS = [
  { value: 1, label: 'Beginner', color: 'bg-red-500', description: 'Basic understanding' },
  { value: 2, label: 'Novice', color: 'bg-orange-500', description: 'Limited experience' },
  { value: 3, label: 'Intermediate', color: 'bg-yellow-500', description: 'Some experience' },
  { value: 4, label: 'Advanced', color: 'bg-blue-500', description: 'Extensive experience' },
  { value: 5, label: 'Expert', color: 'bg-green-500', description: 'Highly experienced' }
];

const SkillsManager = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const [formData, setFormData] = useState({
    name: '',
    category: 'programming',
    proficiency_level: 3,
    years_of_experience: 0,
    description: '',
    is_featured: false
  });

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const data = await apiService.getSkills();
      setSkills(data);
    } catch (error) {
      console.log("Error", error)
      showToast('Failed to fetch skills', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'programming',
      proficiency_level: 3,
      years_of_experience: 0,
      description: '',
      is_featured: false
    });
    setEditingSkill(null);
    setShowForm(false);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : type === 'number' ? parseInt(value) : value
    }));
  };

  const handleEdit = (skill) => {
    setEditingSkill(skill);
    setFormData({
      name: skill.name || '',
      category: skill.category || 'programming',
      proficiency_level: skill.proficiency_level || 3,
      years_of_experience: skill.years_of_experience || 0,
      description: skill.description || '',
      is_featured: skill.is_featured || false
    });
    setShowForm(true);
  };

  const handleDelete = async (skillId) => {
    if (!window.confirm('Are you sure you want to delete this skill?')) {
      return;
    }

    try {
      await apiService.deleteSkill(skillId);
      await fetchSkills();
      showToast('Skill deleted successfully', 'success');
    } catch (error) {
      console.log("Error", error)
      showToast('Failed to delete skill', 'error');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (editingSkill) {
        await apiService.updateSkill(editingSkill.id, formData);
      } else {
        await apiService.createSkill(formData);
      }

      await fetchSkills();
      resetForm();
      showToast(
        editingSkill ? 'Skill updated successfully' : 'Skill created successfully', 
        'success'
      );
    } catch (error) {
      console.log("Error", error)
      showToast('Failed to save skill', 'error');
    } finally {
      setSaving(false);
    }
  };

  const getCategoryIcon = (category) => {
    const categoryObj = SKILL_CATEGORIES.find(cat => cat.value === category);
    return categoryObj ? categoryObj.icon : Code;
  };

  const getProficiencyInfo = (level) => {
    return PROFICIENCY_LEVELS.find(p => p.value === level) || PROFICIENCY_LEVELS[2];
  };

  const renderProficiencyStars = (level) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= level ? 'text-yellow-500 fill-current' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const filteredSkills = selectedCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === selectedCategory);

  const groupedSkills = SKILL_CATEGORIES.reduce((acc, category) => {
    acc[category.value] = skills.filter(skill => skill.category === category.value);
    return acc;
  }, {});

  if (loading) return <Loading message="Loading skills..." />;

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
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Skills</h2>
            <p className="text-gray-600">Manage your technical skills and expertise</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Skill
          </button>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  {editingSkill ? 'Edit Skill' : 'Add New Skill'}
                </h3>
                <button
                  onClick={resetForm}
                  className="text-gray-500 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Skill Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="input-primary"
                      placeholder="e.g., JavaScript, React, Python"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="input-primary"
                    >
                      {SKILL_CATEGORIES.map((category) => (
                        <option key={category.value} value={category.value}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Proficiency and Experience */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Proficiency Level <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="proficiency_level"
                      value={formData.proficiency_level}
                      onChange={handleInputChange}
                      className="input-primary"
                    >
                      {PROFICIENCY_LEVELS.map((level) => (
                        <option key={level.value} value={level.value}>
                          {level.label} - {level.description}
                        </option>
                      ))}
                    </select>
                    <div className="mt-2">
                      {renderProficiencyStars(formData.proficiency_level)}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Years of Experience
                    </label>
                    <input
                      type="number"
                      name="years_of_experience"
                      value={formData.years_of_experience}
                      onChange={handleInputChange}
                      min="0"
                      max="50"
                      className="input-primary"
                      placeholder="0"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description (Optional)
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={3}
                    className="input-primary resize-none"
                    placeholder="Describe your experience with this skill, notable projects, or achievements..."
                  />
                </div>

                {/* Featured Toggle */}
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="is_featured"
                    checked={formData.is_featured}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label className="ml-2 text-sm font-medium text-gray-700">
                    Featured Skill (will be prominently displayed)
                  </label>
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
                    disabled={saving}
                    className="btn-primary"
                  >
                    {saving ? (
                      <>
                        <Loader className="w-5 h-5 animate-spin mr-2" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5 mr-2" />
                        {editingSkill ? 'Update Skill' : 'Create Skill'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div className="mb-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter by Category</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
              selectedCategory === 'all'
                ? 'bg-blue-100 text-blue-700 border border-blue-300'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Skills ({skills.length})
          </button>
          {SKILL_CATEGORIES.map((category) => {
            const IconComponent = category.icon;
            const count = groupedSkills[category.value]?.length || 0;
            return (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  selectedCategory === category.value
                    ? 'bg-blue-100 text-blue-700 border border-blue-300'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                <span>{category.label} ({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Skills List */}
      {filteredSkills.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-200">
          <Star className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {selectedCategory === 'all' ? 'No Skills Yet' : 'No Skills in This Category'}
          </h3>
          <p className="text-gray-600 mb-6">
            {selectedCategory === 'all' 
              ? 'Start building your skills portfolio by adding your first skill'
              : 'Add skills to this category to see them here'
            }
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Your First Skill
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => {
            const IconComponent = getCategoryIcon(skill.category);
            const proficiencyInfo = getProficiencyInfo(skill.proficiency_level);
            
            return (
              <div key={skill.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {skill.name}
                        {skill.is_featured && (
                          <span className="ml-2 inline-block w-2 h-2 bg-yellow-500 rounded-full"></span>
                        )}
                      </h3>
                      <p className="text-sm text-gray-500 capitalize">
                        {SKILL_CATEGORIES.find(cat => cat.value === skill.category)?.label}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(skill)}
                      className="text-blue-600 hover:text-blue-700"
                      title="Edit Skill"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(skill.id)}
                      className="text-red-600 hover:text-red-700"
                      title="Delete Skill"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Proficiency Level */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      {proficiencyInfo.label}
                    </span>
                    {skill.years_of_experience > 0 && (
                      <span className="text-sm text-gray-500">
                        {skill.years_of_experience} year{skill.years_of_experience !== 1 ? 's' : ''}
                      </span>
                    )}
                  </div>
                  {renderProficiencyStars(skill.proficiency_level)}
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${proficiencyInfo.color}`}
                      style={{ width: `${(skill.proficiency_level / 5) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Description */}
                {skill.description && (
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {skill.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Skills Summary */}
      {skills.length > 0 && (
        <div className="mt-12 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {SKILL_CATEGORIES.map((category) => {
              const IconComponent = category.icon;
              const count = groupedSkills[category.value]?.length || 0;
              return (
                <div key={category.value} className="text-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <IconComponent className="w-6 h-6 text-gray-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-900">{count}</p>
                  <p className="text-xs text-gray-500">{category.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillsManager;