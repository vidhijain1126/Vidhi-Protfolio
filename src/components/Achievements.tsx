import React, { useState, useEffect } from 'react';
import { Award, BookOpen, Code, FolderOpen } from 'lucide-react';

const Achievements = () => {
  const [counters, setCounters] = useState({
    awards: 0,
    certificates: 0,
    skills: 0,
    projects: 0
  });

  const targets = {
    awards: 5,
    certificates: 10,
    skills: 15,
    projects: 20
  };

  const achievements = [
    {
      icon: <Award className="w-8 h-8" />,
      label: 'Awards',
      value: counters.awards,
      target: targets.awards,
      suffix: '+',
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-100 dark:bg-blue-900'
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      label: 'Certificates',
      value: counters.certificates,
      target: targets.certificates,
      suffix: '+',
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-100 dark:bg-purple-900'
    },
    {
      icon: <Code className="w-8 h-8" />,
      label: 'Skills Mastered',
      value: counters.skills,
      target: targets.skills,
      suffix: '+',
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-100 dark:bg-blue-900'
    },
    {
      icon: <FolderOpen className="w-8 h-8" />,
      label: 'Major Projects',
      value: counters.projects,
      target: targets.projects,
      suffix: '+',
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-100 dark:bg-purple-900'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Start animations
            Object.keys(targets).forEach((key) => {
              let start = 0;
              const end = targets[key as keyof typeof targets];
              const duration = 2000;
              const incrementTime = duration / end;
              
              const timer = setInterval(() => {
                start += 1;
                setCounters(prev => ({ ...prev, [key]: start }));
                
                if (start >= end) {
                  clearInterval(timer);
                }
              }, incrementTime);
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    const element = document.getElementById('achievements-section');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <section id="achievements" className="py-20 bg-gradient-to-br from-purple-50 via-blue-50 to-white dark:from-purple-900 dark:via-blue-900 dark:to-gray-900 relative">
      {/* Star Pattern Background */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236366f1' fill-opacity='0.4'%3E%3Cpath d='M30 6l4.5 13.5H48L36 30l4.5 13.5L30 36l-10.5 7.5L24 30 12 19.5h13.5z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Achievements & Milestones
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            A testament to my dedication and growth in the field of web development
          </p>
        </div>

        <div id="achievements-section" className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
            >
              <div className={`w-16 h-16 ${achievement.bg} rounded-full flex items-center justify-center mx-auto mb-6`}>
                <span className={achievement.color}>
                  {achievement.icon}
                </span>
              </div>
              
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {achievement.value}{achievement.suffix}
              </div>
              
              <div className="text-gray-600 dark:text-gray-400 font-medium">
                {achievement.label}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Achievements */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
              <Award className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-3" />
              Recognition & Awards
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300">Excellence in Wordpress Web Development</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">2024</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300">Certification in UI/UX</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">2024</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300">Outstanding WordPress Development</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">2024</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300">Cretification in SEO Optimization</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">2024</span>
              </div>
          
           <div className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300">Responsive Design Innovation</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">2023</span>
              </div>
          
              <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300">Karate National Bronze Medallist</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">2019</span>
              </div>
            </div>
          </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
              <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-3" />
              Professional Development
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <h4 className="font-semibold text-gray-900 dark:text-white">Continuous Learning</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  Completed 15+ online courses in web development and design
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <h4 className="font-semibold text-gray-900 dark:text-white">Industry Engagement</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  Active Doing Internships In Web Development.
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <h4 className="font-semibold text-gray-900 dark:text-white">Team Cordination</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  Manage and work with in the team of 5.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;