import React from 'react';
import { Calendar, MapPin, Building, Award, Users, Code, Palette, TrendingUp } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: 'Digital Marketing & IT Specialist',
      company: 'AMK Global Group, Canada',
      location: 'Remote',
      period: '2025',
      type: 'Internship',
      icon: <TrendingUp className="w-6 h-6" />,
      description: 'Focused on comprehensive digital marketing strategies including lead generation, campaign optimization, and creating high-converting WordPress landing pages to drive business growth.',
      responsibilities: [
        'Generated qualified leads through targeted digital marketing strategies',
        'Optimized Facebook and Google ad campaigns for maximum ROI',
        'Created high-converting WordPress landing pages and funnels',
        'Designed professional banners, logos, and digital marketing materials',
        'Developed digital invitations and promotional content for events',
        'Analyzed campaign performance and provided actionable insights'
      ],
      achievements: [
        'Generated 200+ qualified leads monthly',
        'Improved campaign ROI by 35% through optimization',
        'Created 50+ marketing materials and designs',
        'Increased conversion rates by 28% on landing pages'
      ],
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      id: 2,
      title: 'Web Developer Intern',
      company: 'AMK Global Group, Canada',
      location: 'Remote',
      period: '2024 - 2025',
      type: 'Internship',
      icon: <Code className="w-6 h-6" />,
      description: 'Built responsive websites, developed chatbots, and created SEO-optimized blog content. Collaborated with cross-functional teams to deliver high-quality web solutions.',
      responsibilities: [
        'Developed responsive websites using HTML, CSS, and JavaScript',
        'Created and implemented chatbot solutions for customer engagement',
        'Wrote SEO-optimized blog content to improve search rankings',
        'Collaborated with design team on UI/UX improvements',
        'Optimized website performance and loading speeds'
      ],
      achievements: [
        'Improved website loading speed by 40%',
        'Increased user engagement by 25%',
        'Successfully delivered 15+ projects on time',
        'Achieved 95% client satisfaction rate'
      ],
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      id: 3,
      title: 'WordPress Development Internship',
      company: 'Askin Softech',
      location: 'Bikaner, Rajasthan',
      period: '2023-24',
      type: 'Training',
      icon: <Palette className="w-6 h-6" />,
      description: 'Completed comprehensive training in WordPress development, UI/UX design, HTML, CSS, and Figma, building a strong foundation in modern web development practices.',
      responsibilities: [
        'Mastered WordPress development and customization techniques',
        'Learned advanced UI/UX design principles and best practices',
        'Gained proficiency in HTML5, CSS3, and responsive design',
        'Developed expertise in Figma for professional design workflows',
        'Built multiple practice projects to reinforce learning'
      ],
      achievements: [
        'Completed comprehensive training with distinction',
        'Built 10+ practice projects showcasing various skills',
        'Mastered entire WordPress ecosystem and tools',
        'Received certification in web development'
      ],
      color: 'indigo',
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      id: 4,
      title: 'Course Instructor',
      company: 'SIP Abacus Academy',
      location: 'Bikaner, Rajasthan',
      period: '2022 - 2023',
      type: 'Teaching',
      icon: <Users className="w-6 h-6" />,
      description: 'Taught arithmetic skills and provided mentoring to students, developing strong communication and leadership abilities while helping students achieve academic success.',
      responsibilities: [
        'Taught arithmetic and advanced mental math techniques',
        'Mentored students in academic and personal development',
        'Developed innovative curriculum and teaching materials',
        'Conducted regular assessments and progress tracking',
        'Organized educational workshops and competitions'
      ],
      achievements: [
        'Successfully taught 100+ students with excellent results',
        'Achieved 95% student satisfaction and retention rate',
        'Developed innovative teaching methods adopted by academy',
        'Improved student performance by average 40%'
      ],
      color: 'green',
      gradient: 'from-green-500 to-teal-500'
    }
  ];

  const stats = [
    { label: 'Years Experience', value: '2+', icon: <Calendar className="w-6 h-6" /> },
    { label: 'Projects Completed', value: '25+', icon: <Code className="w-6 h-6" /> },
    { label: 'Happy Clients', value: '15+', icon: <Users className="w-6 h-6" /> },
    { label: 'Certifications', value: '10+', icon: <Award className="w-6 h-6" /> }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: {
        dot: 'bg-blue-500',
        badge: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
        responsibilitiesBg: 'bg-blue-50 dark:bg-blue-900/20',
        achievementsBg: 'bg-amber-50 dark:bg-amber-900/20',
        border: 'border-blue-200 dark:border-blue-700'
      },
      purple: {
        dot: 'bg-purple-500',
        badge: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
        responsibilitiesBg: 'bg-purple-50 dark:bg-purple-900/20',
        achievementsBg: 'bg-amber-50 dark:bg-amber-900/20',
        border: 'border-purple-200 dark:border-purple-700'
      },
      green: {
        dot: 'bg-green-500',
        badge: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
        responsibilitiesBg: 'bg-green-50 dark:bg-green-900/20',
        achievementsBg: 'bg-amber-50 dark:bg-amber-900/20',
        border: 'border-green-200 dark:border-green-700'
      },
      indigo: {
        dot: 'bg-indigo-500',
        badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
        responsibilitiesBg: 'bg-indigo-50 dark:bg-indigo-900/20',
        achievementsBg: 'bg-amber-50 dark:bg-amber-900/20',
        border: 'border-indigo-200 dark:border-indigo-700'
      }
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="hidden sm:block absolute top-20 left-10 w-32 h-32 bg-blue-200 dark:bg-blue-800 rounded-full blur-3xl opacity-30 animate-blob"></div>
      <div className="hidden sm:block absolute bottom-20 right-10 w-40 h-40 bg-purple-200 dark:bg-purple-800 rounded-full blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="hidden sm:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-pink-200 dark:bg-pink-800 rounded-full blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%236366f1' fill-opacity='0.3'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Professional Journey
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            My evolution in web development, digital marketing, and creative design
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 rounded-full"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const colorClasses = getColorClasses(exp.color);
              
              return (
                <div key={exp.id} className="relative group">
                  {/* Timeline Dot */}
                  <div className={`hidden md:block absolute left-6 w-6 h-6 ${colorClasses.dot} rounded-full border-4 border-white dark:border-gray-900 shadow-lg z-10 group-hover:scale-125 transition-transform duration-300`}>
                    <div className={`absolute inset-0 ${colorClasses.dot} rounded-full animate-ping opacity-20`}></div>
                  </div>
                  
                  {/* Content Card */}
                  <div className="md:ml-20">
                    <div className={`bg-white dark:bg-gray-800 rounded-2xl p-5 sm:p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 ${colorClasses.border} group-hover:border-opacity-100`}>
                      {/* Header */}
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                        <div className="flex-1">
                          <div className="flex items-center gap-4 mb-3">
                            <div className={`w-12 h-12 bg-gradient-to-r ${exp.gradient} rounded-xl flex items-center justify-center text-white shadow-lg`}>
                              {exp.icon}
                            </div>
                            <div>
                              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                                {exp.title}
                              </h3>
                              <span className={`inline-block px-4 py-1 ${colorClasses.badge} rounded-full text-sm font-medium mt-1`}>
                                {exp.type}
                              </span>
                            </div>
                          </div>
                          
                          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 text-gray-600 dark:text-gray-400 mb-4">
                            <div className="flex items-center">
                              <Building className="w-5 h-5 mr-2" />
                              <span className="font-semibold">{exp.company}</span>
                            </div>
                            <div className="flex items-center">
                              <Calendar className="w-5 h-5 mr-2" />
                              <span>{exp.period}</span>
                            </div>
                            <div className="flex items-center">
                              <MapPin className="w-5 h-5 mr-2" />
                              <span>{exp.location}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-700 dark:text-gray-300 mb-6 sm:mb-8 text-base sm:text-lg leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Two Column Layout */}
                      <div className="grid lg:grid-cols-2 gap-8">
                        {/* Key Responsibilities */}
                        <div className={`${colorClasses.responsibilitiesBg} rounded-xl p-6 border ${colorClasses.border}`}>
                          <div className="flex items-center gap-3 mb-4">
                            <div className={`w-8 h-8 bg-gradient-to-r ${exp.gradient} rounded-lg flex items-center justify-center`}>
                              <Code className="w-4 h-4 text-white" />
                            </div>
                            <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                              Key Responsibilities
                            </h4>
                          </div>
                          <ul className="space-y-3">
                            {exp.responsibilities.map((responsibility, idx) => (
                              <li key={idx} className="text-gray-700 dark:text-gray-300 flex items-start">
                                <span className={`w-2 h-2 ${colorClasses.dot} rounded-full mt-2.5 mr-3 flex-shrink-0`}></span>
                                <span className="leading-relaxed">{responsibility}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Key Achievements */}
                        <div className={`${colorClasses.achievementsBg} rounded-xl p-6 border border-amber-200 dark:border-amber-700`}>
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-8 h-8 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
                              <Award className="w-4 h-4 text-white" />
                            </div>
                            <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                              Key Achievements
                            </h4>
                          </div>
                          <ul className="space-y-3">
                            {exp.achievements.map((achievement, idx) => (
                              <li key={idx} className="text-gray-700 dark:text-gray-300 flex items-start">
                                <span className="w-2 h-2 bg-amber-500 rounded-full mt-2.5 mr-3 flex-shrink-0"></span>
                                <span className="leading-relaxed font-medium">{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white shadow-2xl">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Work Together?
            </h3>
            <p className="text-blue-100 text-lg mb-6 max-w-2xl mx-auto">
              Let's discuss how my experience in web development and digital marketing can help bring your vision to life.
            </p>
            <button
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors transform hover:scale-105 shadow-lg"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;