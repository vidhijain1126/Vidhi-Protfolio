import React from 'react';
import { Code, Palette, Search, Smartphone, Database, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <Code className="w-6 h-6" />,
      color: 'blue',
      skills: [
        { name: 'HTML', level: 95 },
        { name: 'CSS', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'Bootstrap', level: 90 },
        { name: 'Responsive Design', level: 95 }
      ]
    },
    {
      title: 'Design & Tools',
      icon: <Palette className="w-6 h-6" />,
      color: 'purple',
      skills: [
        { name: 'Figma', level: 85 },
        { name: 'UI/UX', level: 80 },
        { name: 'Canva', level: 90 },
        { name: 'PowerPoint', level: 95 }
      ]
    },
    {
      title: 'CMS & E-Commerce',
      icon: <Smartphone className="w-6 h-6" />,
      color: 'blue',
      skills: [
        { name: 'WordPress', level: 95 },
        { name: 'WooCommerce', level: 85 },
        { name: 'Botpress', level: 75 },
        { name: 'SEO', level: 80 }
      ]
    },
    {
      title: 'Backend & Database',
      icon: <Database className="w-6 h-6" />,
      color: 'purple',
      skills: [
        { name: 'Java', level: 75 },
        { name: 'SQL', level: 80 },
        { name: 'PHP', level: 70 },
        { name: 'MySQL', level: 75 }
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: {
        bg: 'bg-blue-100 dark:bg-blue-900',
        text: 'text-blue-600 dark:text-blue-400',
        progress: 'bg-blue-600',
        border: 'border-blue-200 dark:border-blue-700'
      },
      purple: {
        bg: 'bg-purple-100 dark:bg-purple-900',
        text: 'text-purple-600 dark:text-purple-400',
        progress: 'bg-purple-600',
        border: 'border-purple-200 dark:border-purple-700'
      }
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="skills" className="py-20 bg-comfort-bg dark:bg-gray-900 relative">
      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233b82f6' fill-opacity='0.3'%3E%3Cpath d='M0 0h40v40H0V0zm40 40h40v40H40V40zm0-40h2l-2 2V0zm0 4l4-4h2l-6 6V4zm0 4l8-8h2L40 10V8zm0 4L52 0h2L40 14v-2zm0 4L56 0h2L40 18v-2zm0 4L60 0h2L40 22v-2zm0 4L64 0h2L40 26v-2zm0 4L68 0h2L40 30v-2zm0 4L72 0h2L40 34v-2zm0 4L76 0h2L40 38v-2zm0 4L80 0v2L42 40h-2zm4 0L80 4v2L46 40h-2zm4 0L80 8v2L50 40h-2zm4 0l28-28v2L54 40h-2zm4 0l24-24v2L58 40h-2zm4 0l20-20v2L62 40h-2zm4 0l16-16v2L66 40h-2zm4 0l12-12v2L70 40h-2zm4 0l8-8v2l-6 6h-2zm4 0l4-4v2L78 40h-2z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-comfort-text-primary dark:text-white mb-4">
            Skills & Expertise
          </h2>
          <p className="text-comfort-text-muted dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive skill set spanning frontend, backend, design, and digital marketing
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const colorClasses = getColorClasses(category.color);
            
            return (
              <div 
                key={categoryIndex}
                className={`border-2 ${colorClasses.border} rounded-2xl p-6 bg-comfort-surface dark:bg-gray-800 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}
              >
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 ${colorClasses.bg} rounded-full flex items-center justify-center mr-4`}>
                    <span className={colorClasses.text}>
                      {category.icon}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-comfort-text-primary dark:text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-comfort-text-secondary dark:text-gray-300">
                          {skill.name}
                        </span>
                        <span className="text-sm text-comfort-text-muted dark:text-gray-400">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-comfort-border dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 ${colorClasses.progress} rounded-full transition-all duration-1000 ease-out`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Skills Tags */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-comfort-text-primary dark:text-white mb-8">
            Technologies & Tools
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'HTML5', 'CSS3', 'JavaScript', 'WordPress', 'Figma', 'PowerPoint',
              'Canva', 'WooCommerce', 'Botpress', 'Responsive Design', 'SEO',
              'UI/UX', 'Bootstrap', 'Java', 'SQL', 'PHP', 'MySQL', 'Elementor'
            ].map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-gradient-to-r from-blue-50/50 to-purple-50/50 dark:from-gray-700 dark:to-gray-600 text-comfort-text-secondary dark:text-gray-300 rounded-full text-sm font-medium hover:from-blue-100/70 hover:to-purple-100/70 dark:hover:from-gray-600 dark:hover:to-gray-500 transition-all duration-300 transform hover:scale-105"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;