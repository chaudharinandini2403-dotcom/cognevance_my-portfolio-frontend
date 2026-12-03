import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Info, Code2 } from 'lucide-react';
import Card from './Card.jsx';
import Button from './Button.jsx';

export default function ProjectCard({
  project,
  onViewDetails,
  onActionNotification
}) {
  const handleGithubClick = (e) => {
    e.stopPropagation();
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
    } else if (onActionNotification) {
      onActionNotification(`GitHub repository for "${project.title}" will be linked upon public release.`);
    }
  };

  const handleDemoClick = (e) => {
    e.stopPropagation();
    if (project.demoUrl) {
      window.open(project.demoUrl, '_blank', 'noopener,noreferrer');
    } else if (onActionNotification) {
      onActionNotification(`Live deployment demo for "${project.title}" will be activated upon public staging.`);
    }
  };

  return (
    <Card variant="glass" padding="none" hoverable={true} className="project-card">
      {/* 1. Project Image & Overlay */}
      <div className="project-image-wrapper">
        <img 
          src={project.image} 
          alt={`${project.title} - ${project.category} Project Showcase`} 
          className="project-image"
          loading="lazy"
          decoding="async"
          width="400"
          height="240"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = '/profile-avatar.svg';
          }}
        />
        <div className="project-image-overlay" />
        <span className="project-category-badge">{project.category}</span>
      </div>

      {/* 2. Project Card Content */}
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.shortDesc}</p>

        {/* 3. Technology Stack Pills */}
        <div className="project-tech-stack">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="project-tech-pill">
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="project-tech-pill project-tech-pill-more">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* 4. Action Buttons (GitHub, Live Demo, Details) */}
        <div className="project-actions-row">
          <Button
            variant="secondary"
            size="sm"
            icon={
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            }
            onClick={handleGithubClick}
            className="project-action-btn"
            title="GitHub Repository"
          >
            Repo
          </Button>

          <Button
            variant="secondary"
            size="sm"
            icon={<ExternalLink size={13} />}
            onClick={handleDemoClick}
            className="project-action-btn"
            title="Live Demo"
          >
            Demo
          </Button>

          <Button
            variant="primary"
            size="sm"
            icon={<Info size={13} />}
            onClick={() => onViewDetails(project)}
            className="project-action-btn project-action-btn-primary"
            title="View Full Project Details"
          >
            Details
          </Button>
        </div>
      </div>
    </Card>
  );
}
