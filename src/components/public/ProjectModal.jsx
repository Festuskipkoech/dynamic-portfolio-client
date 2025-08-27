import React, { useState, useEffect } from 'react';
import { X, ExternalLink, Github, Calendar, ChevronLeft, ChevronRight, Star, Clock, User, Tag } from 'lucide-react';
import { THEME_CLASSES } from '../../utils/theme';
import publicApi from '../../services/publicApi';

const ProjectModal = ({ project, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [projectDetails, setProjectDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const fetchProjectDetails = async () => {
      try {
        setLoading(true);
        const details = await publicApi.getProjectDetails(project.id);
        setProjectDetails(details);
      } catch (error) {
        console.error('Failed to fetch project details:', error);
        setProjectDetails(project);
      } finally {
        setLoading(false);
      }
    };

    fetchProjectDetails();
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project.id]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 200); // Match animation duration
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      handleClose();
    }
    if (e.key === 'ArrowLeft') {
      handlePreviousImage();
    }
    if (e.key === 'ArrowRight') {
      handleNextImage();
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePreviousImage = () => {
    if (projectDetails?.images?.length) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? projectDetails.images.length - 1 : prev - 1
      );
    }
  };

  const handleNextImage = () => {
    if (projectDetails?.images?.length) {
      setCurrentImageIndex((prev) => 
        prev === projectDetails.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const getTechStack = (technologies) => {
    if (!technologies) return [];
    return technologies.split(',').map(tech => tech.trim()).filter(Boolean);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'completed': { 
        color: 'bg-emerald-100 text-emerald-800 border-emerald-200', 
        text: 'Completed',
        icon: '✓'
      },
      'in_progress': { 
        color: 'bg-blue-100 text-blue-800 border-blue-200', 
        text: 'In Progress',
        icon: '⏳'
      },
      'planned': { 
        color: 'bg-amber-100 text-amber-800 border-amber-200', 
        text: 'Planned',
        icon: '📋'
      },
      'on_hold': { 
        color: 'bg-gray-100 text-gray-800 border-gray-200', 
        text: 'On Hold',
        icon: '⏸'
      }
    };
    return statusConfig[status] || statusConfig['completed'];
  };

  // Loading state
  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
          <div className="animate-pulse">
            {/* Header skeleton */}
            <div className="h-6 bg-gray-200 rounded-full mx-6 mt-6 w-24"></div>
            
            {/* Image skeleton */}
            <div className="h-80 bg-gray-200 m-6 rounded-xl"></div>
            
            {/* Content skeleton */}
            <div className="px-6 pb-6 space-y-4">
              <div className="h-8 bg-gray-200 rounded-lg w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
              <div className="flex gap-2">
                <div className="h-8 bg-gray-200 rounded-full w-20"></div>
                <div className="h-8 bg-gray-200 rounded-full w-16"></div>
                <div className="h-8 bg-gray-200 rounded-full w-24"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!projectDetails) {
    return null;
  }

  const techStack = getTechStack(projectDetails.technologies);
  const statusBadge = getStatusBadge(projectDetails.status);
  const images = projectDetails.images || [];
  const currentImage = images[currentImageIndex];

  return (
    <div 
      className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-all duration-300 ${
        isClosing ? 'opacity-0 backdrop-blur-none' : 'opacity-100'
      }`}
      onClick={handleOverlayClick}
    >
      <div className={`bg-white rounded-2xl max-w-5xl w-full max-h-[95vh] overflow-hidden shadow-2xl transform transition-all duration-300 ${
        isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
      }`}>
        
        {/* Header with close button and status */}
        <div className="relative bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-sm font-medium border ${statusBadge.color} flex items-center gap-1`}>
                <span>{statusBadge.icon}</span>
                {statusBadge.text}
              </span>
              {projectDetails.featured && (
                <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                  <Star className="w-3 h-3" />
                  Featured
                </div>
              )}
            </div>
            
            <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-200 rounded-full transition-colors duration-200 group"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-gray-500 group-hover:text-gray-700" />
            </button>
          </div>
        </div>

        {/* Content wrapper with custom scrollbar */}
        <div className="overflow-y-auto max-h-[calc(95vh-80px)] custom-scrollbar">
          {/* Image Gallery */}
          {images.length > 0 && (
            <div className="relative bg-gray-900">
              <div className="relative h-80 md:h-96">
                <img
                  src={publicApi.getImageUrl(currentImage.image_url)}
                  alt={currentImage.caption || projectDetails.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Gradient overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                
                {/* Image Navigation */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={handlePreviousImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/90 hover:bg-white backdrop-blur-sm rounded-full transition-all duration-200 shadow-lg"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-700" />
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/90 hover:bg-white backdrop-blur-sm rounded-full transition-all duration-200 shadow-lg"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-700" />
                    </button>

                    {/* Image counter */}
                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
                      {currentImageIndex + 1} / {images.length}
                    </div>

                    {/* Image indicators */}
                    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
                      {images.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-2 h-2 rounded-full transition-all duration-200 ${
                            index === currentImageIndex
                              ? 'bg-white scale-125'
                              : 'bg-white/60 hover:bg-white/80'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}

                {/* Image caption */}
                {currentImage.caption && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent text-white p-6">
                    <p className="text-sm font-medium">{currentImage.caption}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="p-8">
            {/* Project Header */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 leading-tight">
                {projectDetails.title}
              </h1>
              
              {/* Meta information */}
              <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-6">
                {projectDetails.client_name && (
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span className="font-medium">{projectDetails.client_name}</span>
                  </div>
                )}
                
                {(projectDetails.start_date || projectDetails.end_date) && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {projectDetails.start_date}
                      {projectDetails.end_date && ` → ${projectDetails.end_date}`}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                Project Overview
              </h2>
              <div className="prose prose-gray max-w-none">
                {projectDetails.detailed_description ? (
                  <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {projectDetails.detailed_description}
                  </div>
                ) : (
                  <p className="text-gray-700 leading-relaxed">{projectDetails.description}</p>
                )}
              </div>
            </div>

            {/* Technologies */}
            {techStack.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Tag className="w-5 h-5" />
                  Technologies & Tools
                </h2>
                <div className="flex flex-wrap gap-3">
                  {techStack.map((tech, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 text-blue-800 rounded-xl text-sm font-medium hover:shadow-md transition-shadow duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-200">
              {projectDetails.live_url && (
                <a
                  href={projectDetails.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[200px] bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <ExternalLink className="w-5 h-5" />
                  View Live Demo
                </a>
              )}
              
              {projectDetails.github_url && (
                <a
                  href={projectDetails.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[200px] bg-gray-800 hover:bg-gray-900 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <Github className="w-5 h-5" />
                  View Source Code
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e0;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #a0aec0;
        }
      `}</style>
    </div>
  );
};

export default ProjectModal;