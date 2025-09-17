import React from 'react';
import { Download, Mail, Phone, Linkedin, Github } from 'lucide-react';

const Hero = () => {
  const handleDownloadCV = () => {
    // In a real implementation, this would download the actual CV
    alert('CV download feature would be implemented here');
  };

  const handleHireMe = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-28 md:pt-36 pb-20">
      {/* Stylish Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-purple-50/20 to-comfort-bg dark:from-gray-900 dark:via-purple-900 dark:to-blue-900"></div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 dark:opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236366f1' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-100/40 dark:bg-blue-800 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-50 dark:opacity-70 animate-blob"></div>
      <div className="absolute top-40 right-20 w-72 h-72 bg-purple-100/40 dark:bg-purple-800 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-50 dark:opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-20 left-40 w-72 h-72 bg-pink-100/40 dark:bg-pink-800 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-50 dark:opacity-70 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-comfort-text-primary dark:text-white mb-6">
            Vidhi <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Sukhlecha</span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-comfort-text-secondary dark:text-gray-300 mb-8 font-light">
            Web Developer | WordPress Specialist | Digital Marketing Expert
          </p>
          
          <p className="text-lg text-comfort-text-muted dark:text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Creating responsive websites, stunning digital designs, and strategic marketing campaigns 
            that drive engagement and deliver exceptional results for your business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              onClick={handleHireMe}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              Hire Me
            </button>
            <a href="public/Vidhi resume-1-1.pdf" target="blank"><button
              className="px-8 w-full py-4 border-2 border-blue-600 text-blue-600 dark:text-blue-400 font-semibold rounded-full hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download CV
            </button></a>
          </div>

          <div className="flex justify-center space-x-6">
            <a
              href="mailto:vidhisukhlecha8@gmail.com"
              className="p-3 bg-comfort-surface dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 text-comfort-text-secondary dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              <Mail className="w-6 h-6" />
            </a>
            <a
              href="tel:7976492237"
              className="p-3 bg-comfort-surface dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 text-comfort-text-secondary dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400"
            >
              <Phone className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/vidhi-sukhlecha/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-comfort-surface dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 text-comfort-text-secondary dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="https://github.com/vidhijain1126"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-comfort-surface dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 text-comfort-text-secondary dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400"
            >
              <Github className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;