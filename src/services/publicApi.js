import { API_BASE_URL } from '../utils/constants';

class PublicApiService {
  async request(endpoint, options = {}) {
    const config = {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return response.json();
  }

  // Get complete portfolio data for public display
  async getPortfolio() {
    return this.request('/api/v1/portfolio');
  }

  // Get detailed project information for project detail pages
  async getProjectDetails(projectId) {
    return this.request(`/api/v1/projects/${projectId}`);
  }

  // Helper method to construct full image URLs
  getImageUrl(imagePath) {
    if (!imagePath) return null;
    if (imagePath.startsWith('http')) return imagePath;
    return `${API_BASE_URL}${imagePath}`;
  }
}

export default new PublicApiService();