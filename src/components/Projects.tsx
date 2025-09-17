import React, { useState } from 'react';
import { ExternalLink, Github, X, Code, Palette, ShoppingCart, Users } from 'lucide-react';

// Import project images
import interactiveAnimationImg from '../assets/image/intractiveanimation.png';
import amkStaffingImg from '../assets/image/amkglobalstaffing.png';
import ashokTrustImg from '../assets/image/ashoktrust.png';
import sportsAcademyImg from '../assets/image/sportsacademy.png';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: 'Interactive Animation Demo',
      description: 'Showcased CSS & JS animations with responsive design.',
      longDescription: 'A comprehensive demonstration of modern web animations featuring CSS transitions, JavaScript interactions, and responsive design principles. This project showcases advanced animation techniques including parallax scrolling, hover effects, and smooth page transitions.',
      image: interactiveAnimationImg,
      technologies: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
      category: 'Frontend',
      icon: <Code className="w-6 h-6" />,
      color: 'blue'
    },
    {
      id: 2,
      title: 'AMK Staffing',
      description: 'Created a recruitment process flow using Elementor & Flexbox.',
      longDescription: 'A professional recruitment website built with WordPress and Elementor. Features include automated application processing, candidate tracking, job posting management, and responsive design optimized for both recruiters and job seekers.',
      image: amkStaffingImg,
      technologies: ['WordPress', 'Elementor', 'CSS', 'Flexbox'],
      category: 'WordPress',
      icon: <Users className="w-6 h-6" />,
      color: 'purple'
    },
    {
      id: 3,
      title: 'Ashok Trust',
      description: 'Designed an accessible and emotional storytelling website with Elementor.',
      longDescription: 'An impactful non-profit website focusing on accessibility and emotional storytelling. The design emphasizes user experience for all abilities, with features like screen reader compatibility, high contrast modes, and intuitive navigation.',
      image: ashokTrustImg,
      technologies: ['WordPress', 'Elementor', 'Accessibility', 'SEO'],
      category: 'WordPress',
      icon: <Palette className="w-6 h-6" />,
      color: 'purple'
    },
    {
      id: 4,
      title: 'Sports Academy Management Web App',
      description: 'Built with HTML, CSS, JS, PHP, MySQL for student/coach management.',
      longDescription: 'A comprehensive web application for sports academy management featuring student enrollment, coach assignment, schedule management, payment tracking, and performance analytics. Built with a robust backend and intuitive frontend.',
      image: sportsAcademyImg,
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      category: 'Full Stack',
      icon: <Users className="w-6 h-6" />,
      color: 'blue'
    },
    {
      id: 5,
      title: 'Interactive Card Animation Demo',
      description: 'Built animated cards with HTML/CSS/JS.',
      longDescription: 'A modern card-based interface showcasing smooth animations and micro-interactions. Features flip animations, hover effects, dynamic content loading, and responsive grid layouts that adapt to different screen sizes.',
      image: interactiveAnimationImg,
      technologies: ['HTML', 'CSS', 'JavaScript', 'Animation'],
      category: 'Frontend',
      icon: <Code className="w-6 h-6" />,
      color: 'blue'
    },
    {
      id: 6,
      title: 'E-Commerce Site (WordPress + WooCommerce)',
      description: 'Created a scalable, secure online shop.',
      longDescription: 'A full-featured e-commerce platform built with WordPress and WooCommerce. Includes payment gateway integration, inventory management, order tracking, customer accounts, and responsive design optimized for mobile shopping.',
      image: amkStaffingImg,
      technologies: ['WordPress', 'WooCommerce', 'PHP', 'Payment Gateway'],
      category: 'E-Commerce',
      icon: <ShoppingCart className="w-6 h-6" />,
      color: 'purple'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: {
        bg: 'bg-blue-100 dark:bg-blue-900',
        text: 'text-blue-600 dark:text-blue-400',
        gradient: 'from-blue-600 to-blue-800',
        border: 'border-blue-500'
      },
      purple: {
        bg: 'bg-purple-100 dark:bg-purple-900',
        text: 'text-purple-600 dark:text-purple-400',
        gradient: 'from-purple-600 to-purple-800',
        border: 'border-purple-500'
      }
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-800 dark:via-blue-900 dark:to-purple-900 relative">
      {/* Hexagon Pattern Background */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='56' height='100' viewBox='0 0 56 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236366f1' fill-opacity='0.4'%3E%3Cpath d='M28 66L0 50L0 16L28 0L56 16L56 50L28 66L28 100'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my recent work spanning web development, design, and digital solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const colorClasses = getColorClasses(project.color);
            
            return (
              <div
                key={project.id}
                className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer"
                onClick={() => setSelectedProject(project.id)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-semibold">View Details</span>
                  </div>
                  <div className={`absolute top-4 right-4 w-12 h-12 ${colorClasses.bg} rounded-full flex items-center justify-center`}>
                    <span className={colorClasses.text}>
                      {project.icon}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className={`inline-block px-3 py-1 ${colorClasses.bg} ${colorClasses.text} rounded-full text-sm font-medium mb-3`}>
                    {project.category}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded text-xs">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <button className={`w-full py-2 bg-gradient-to-r ${colorClasses.gradient} text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300`}>
                    Read More
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75">
            <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              {(() => {
                const project = projects.find(p => p.id === selectedProject)!;
                const colorClasses = getColorClasses(project.color);
                
                return (
                  <>
                    <div className="relative">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-64 object-cover"
                      />
                      <button
                        onClick={() => setSelectedProject(null)}
                        className="absolute top-4 right-4 w-10 h-10 bg-white/90 dark:bg-gray-800/90 rounded-full flex items-center justify-center hover:bg-white dark:hover:bg-gray-800 transition-colors"
                      >
                        <X className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                      </button>
                    </div>

                    <div className="p-8">
                      <div className={`inline-block px-4 py-2 ${colorClasses.bg} ${colorClasses.text} rounded-full text-sm font-medium mb-4`}>
                        {project.category}
                      </div>
                      
                      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        {project.title}
                      </h2>
                      
                      <p className="text-gray-600 dark:text-gray-400 text-lg mb-6 leading-relaxed">
                        {project.longDescription}
                      </p>

                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                          Technologies Used
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <button className={`flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${colorClasses.gradient} text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300`}>
                          <ExternalLink className="w-5 h-5" />
                          View Live
                        </button>
                        <button className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300">
                          <Github className="w-5 h-5" />
                          View Code
                        </button>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;