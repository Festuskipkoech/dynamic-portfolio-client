// components/public/ProjectsSection.jsx
import React, { useState } from 'react';
import { ExternalLink, Github, Calendar, Eye, Star, Filter } from 'lucide-react';
import { THEME_CLASSES } from '../../utils/theme';
import { usePortfolio } from '../../context/PortfolioContext';
import publicApi from '../../services/publicApi';
import ProjectModal from './ProjectModal';

const ProjectsSection = () => {
  const { projects, loading } = usePortfolio();
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const getStatusBadge = (status) => {
    const statusConfig = {
      'completed': { color: 'bg-green-100 text-green-800', text: 'Completed' },
      'in_progress': { color: 'bg-blue-100 text-blue-800', text: 'In Progress' },
      'planned': { color: 'bg-yellow-100 text-yellow-800', text: 'Planned' },
      'on_hold': { color: 'bg-gray-100 text-gray-800', text: 'On Hold' }
    };
    return statusConfig[status] || statusConfig['completed'];
  };

  const getTechStack = (technologies) => {
    if (!technologies) return [];
    return technologies.split(',').map(tech => tech.trim()).filter(Boolean);
  };

  const getFilteredProjects = () => {
    if (filter === 'all') return projects;
    if (filter === 'featured') return projects.filter(p => p.featured);
    return projects.filter(p => p.status === filter);
  };

  const getFilterOptions = () => {
    const statuses = [...new Set(projects.map(p => p.status))];
    return [
      { value: 'all', label: 'All Projects' },
      { value: 'featured', label: 'Featured' },
      ...statuses.map(status => ({
        value: status,
        label: getStatusBadge(status).text
      }))
    ];
  };

  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  if (loading) {
    return (
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-48 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-64 mx-auto mb-12"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-200 rounded-xl h-96"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!projects.length) {
    return null;
  }

  const filteredProjects = getFilteredProjects();

  return (
    <>
      <section id="projects" className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${THEME_CLASSES.GRADIENTS.TEXT}`}>
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Explore some of my recent work and personal projects
            </p>

            {/* Filter Options */}
            <div className="flex flex-wrap justify-center gap-2">
              {getFilterOptions().map((option) => (
                <button
                  key={option.value}
                  onClick={() => setFilter(option.value)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    filter === option.value
                      ? THEME_CLASSES.BUTTONS.PRIMARY
                      : 'bg-white text-gray-600 hover:bg-blue-50 border border-gray-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => {
              const mainImage = project.images?.find(img => img.is_main) || project.images?.[0];
              const techStack = getTechStack(project.technologies);
              const statusBadge = getStatusBadge(project.status);

              return (
                <div key={project.id} className={`${THEME_CLASSES.CARDS.FEATURE} overflow-hidden group`}>
                  {/* Project Image */}
                  <div className="relative h-48 bg-gradient-to-br from-blue-100 to-purple-100">
                    {mainImage ? (
                      <img
                        src={publicApi.getImageUrl(mainImage.image_url)}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-6xl text-blue-300">🚀</div>
                      </div>
                    )}

                    {/* Featured Badge */}
                    {project.featured && (
                      <div className="absolute top-4 left-4">
                        <div className="bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-medium flex items-center">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </div>
                      </div>
                    )}

                    {/* Status Badge */}
                    <div className="absolute top-4 right-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusBadge.color}`}>
                        {statusBadge.text}
                      </span>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    {/* Title and Client */}
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors duration-300">
                        {project.title}
                      </h3>
                      {project.client_name && (
                        <p className="text-sm text-gray-500">
                          Client: {project.client_name}
                        </p>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    {techStack.length > 0 && (
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-2">
                          {techStack.slice(0, 3).map((tech, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                          {techStack.length > 3 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                              +{techStack.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Project Timeline */}
                    {(project.start_date || project.end_date) && (
                      <div className="flex items-center text-gray-500 text-sm mb-4">
                        <Calendar className="w-4 h-4 mr-2" />
                        {project.start_date} {project.end_date && `- ${project.end_date}`}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleProjectClick(project)}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </button>

                      <div className="flex space-x-2">
                        {project.live_url && (
                          <a
                            href={project.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 border border-gray-300 hover:border-blue-600 hover:text-blue-600 rounded-lg transition-colors duration-300"
                            aria-label="View Live Demo"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}

                        {project.github_url && (
                          <a
                            href={project.github_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 border border-gray-300 hover:border-blue-600 hover:text-blue-600 rounded-lg transition-colors duration-300"
                            aria-label="View Source Code"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* No Projects Message */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Filter className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No projects found
              </h3>
              <p className="text-gray-500">
                Try adjusting your filter or check back later for new projects.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
};

export default ProjectsSection;