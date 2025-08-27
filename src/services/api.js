import { API_BASE_URL, API_ENDPOINTS, STORAGE_KEYS } from '../utils/constants';

class ApiService {
  async request(endpoint, options = {}) {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      ...options,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    if (!response.ok) {
      if (response.status === 401) {
        // Token expired, redirect to login
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        window.location.href = '/admin/login';
        return;
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return response.json();
  }

  // Auth endpoints
  async login(credentials) {
    return this.request(API_ENDPOINTS.LOGIN, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  // Personal Info endpoints
  async getPersonalInfo() {
    return this.request(API_ENDPOINTS.PERSONAL_INFO);
  }

  async updatePersonalInfo(data) {
    return this.request(API_ENDPOINTS.PERSONAL_INFO, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Public portfolio endpoint (for preview)
  async getPublicPortfolio() {
    return this.request(API_ENDPOINTS.PUBLIC_PORTFOLIO);
  }

  // File upload - using the personal info upload endpoint
  async uploadFile(file) {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/api/v1/admin/personal-info/upload`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    return response.json();
  }

  // Skills endpoints
  async getSkills() {
    return this.request(API_ENDPOINTS.SKILLS);
  }

  async getSkill(id) {
    return this.request(`${API_ENDPOINTS.SKILLS}/${id}`);
  }

  async createSkill(skillData) {
    return this.request(API_ENDPOINTS.SKILLS, {
      method: 'POST',
      body: JSON.stringify(skillData),
    });
  }

  async updateSkill(id, skillData) {
    return this.request(`${API_ENDPOINTS.SKILLS}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(skillData),
    });
  }

  async deleteSkill(id) {
    return this.request(`${API_ENDPOINTS.SKILLS}/${id}`, {
      method: 'DELETE',
    });
  }

  // Work Experience endpoints
  async getWorkExperiences() {
    return this.request(API_ENDPOINTS.EXPERIENCES);
  }

  async getWorkExperience(id) {
    return this.request(`${API_ENDPOINTS.EXPERIENCES}/${id}`);
  }

  async createWorkExperience(experienceData) {
    return this.request(API_ENDPOINTS.EXPERIENCES, {
      method: 'POST',
      body: JSON.stringify(experienceData),
    });
  }

  async updateWorkExperience(id, experienceData) {
    return this.request(`${API_ENDPOINTS.EXPERIENCES}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(experienceData),
    });
  }

  async deleteWorkExperience(id) {
    return this.request(`${API_ENDPOINTS.EXPERIENCES}/${id}`, {
      method: 'DELETE',
    });
  }

  async uploadCompanyLogo(experienceId, file) {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.EXPERIENCES}/${experienceId}/logo`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Logo upload failed');
    }

    return response.json();
  }

  // Project endpoints
  async getProjects() {
    return this.request(API_ENDPOINTS.PROJECTS);
  }

  async getProject(id) {
    return this.request(`${API_ENDPOINTS.PROJECTS}/${id}`);
  }

  async createProject(projectData) {
    return this.request(API_ENDPOINTS.PROJECTS, {
      method: 'POST',
      body: JSON.stringify(projectData),
    });
  }

  async updateProject(id, projectData) {
    return this.request(`${API_ENDPOINTS.PROJECTS}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(projectData),
    });
  }

  async deleteProject(id) {
    return this.request(`${API_ENDPOINTS.PROJECTS}/${id}`, {
      method: 'DELETE',
    });
  }

  async uploadProjectImages(projectId, files, captions = [], mainImageIndex = 0) {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    const formData = new FormData();
    
    files.forEach((file) => {
      formData.append('files', file);
    });
    
    if (captions.length > 0) {
      formData.append('captions', JSON.stringify(captions));
    }
    
    formData.append('main_image_index', mainImageIndex.toString());

    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.PROJECTS}/${projectId}/images`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Project images upload failed');
    }

    return response.json();
  }

  async deleteProjectImage(imageId) {
    return this.request(`${API_ENDPOINTS.PROJECTS}/images/${imageId}`, {
      method: 'DELETE',
    });
  }

  // Education endpoints
  async getEducation() {
    return this.request(API_ENDPOINTS.EDUCATION);
  }

  async getEducationById(id) {
    return this.request(`${API_ENDPOINTS.EDUCATION}/${id}`);
  }

  async createEducation(educationData) {
    return this.request(API_ENDPOINTS.EDUCATION, {
      method: 'POST',
      body: JSON.stringify(educationData),
    });
  }

  async updateEducation(id, educationData) {
    return this.request(`${API_ENDPOINTS.EDUCATION}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(educationData),
    });
  }

  async deleteEducation(id) {
    return this.request(`${API_ENDPOINTS.EDUCATION}/${id}`, {
      method: 'DELETE',
    });
  }

  async uploadCertificate(educationId, file) {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.EDUCATION}/${educationId}/certificate`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Certificate upload failed');
    }

    return response.json();
  }

  async uploadInstitutionLogo(educationId, file) {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.EDUCATION}/${educationId}/logo`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Institution logo upload failed');
    }

    return response.json();
  }

  // Dashboard stats (placeholder for future implementation)
  async getDashboardStats() {
    // This endpoint doesn't exist in your backend yet
    // return this.request(API_ENDPOINTS.DASHBOARD);
    return Promise.resolve({
      stats: {
        projects: 0,
        skills: 0,
        experiences: 0,
        education: 0
      }
    });
  }
}

export default new ApiService();