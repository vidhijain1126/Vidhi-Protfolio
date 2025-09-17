import React from 'react';
import { Palette, Instagram, ExternalLink, Sparkles, Image, Megaphone, Users } from 'lucide-react';

const DigitalSolutions = () => {
  const services = [
    {
      icon: <Megaphone className="w-8 h-8" />,
      title: 'Facebook Ads Management',
      description: 'Strategic ad campaigns that drive engagement and conversions',
      features: ['Campaign Strategy', 'Audience Targeting', 'Performance Analytics', 'ROI Optimization']
    },
    {
      icon: <Image className="w-8 h-8" />,
      title: 'Banner & Graphics Design',
      description: 'Eye-catching visuals that capture attention and communicate your message',
      features: ['Social Media Banners', 'Web Banners', 'Print Materials', 'Brand Graphics']
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Logo Creation',
      description: 'Professional logo designs that represent your brand identity',
      features: ['Brand Identity', 'Vector Graphics', 'Multiple Formats', 'Brand Guidelines']
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Digital Invitations',
      description: 'Beautiful, personalized invitations for all your special occasions',
      features: ['Wedding Invitations', 'Event Cards', 'Corporate Invites', 'Animated Designs']
    }
  ];

  const portfolioLinks = [
    {
      title: 'Digital Invitation Showcase',
      description: 'Watch my latest digital invitation designs in action',
      url: 'https://www.instagram.com/worvid.creation/reel/DOfSrA5Ekzw/',
      platform: 'Instagram',
      icon: <Instagram className="w-6 h-6" />,
      color: 'from-pink-500 to-purple-600'
    },
    {
      title: 'Design Portfolio',
      description: 'Explore my complete design portfolio and creative work',
      url: 'https://www.canva.com/design/DAGskG37gE8/oiNFe6yitXGjPxwd-Bj8qA/edit?utm_content=DAGskG37gE8&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton',
      platform: 'Canva',
      icon: <Palette className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-600'
    }
  ];

  return (
    <section id="digital-solutions" className="py-20 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-indigo-900 dark:to-purple-900 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236366f1' fill-opacity='0.4'%3E%3Cpath d='M30 30c0-11-9-20-20-20s-20 9-20 20 9 20 20 20 20-9 20-20zm20 0c0-11-9-20-20-20s-20 9-20 20 9 20 20 20 20-9 20-20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Digital Solutions & Creative Services
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
            From Facebook ads to stunning digital invitations, I provide comprehensive digital marketing 
            and design solutions that help your brand stand out in the digital landscape.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-full flex items-center justify-center mb-6">
                <span className="text-blue-600 dark:text-blue-400">
                  {service.icon}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {service.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Portfolio Showcase */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              My Creative Portfolio
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Explore my latest work and see the quality of designs I create for my clients
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {portfolioLinks.map((link, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-r p-[2px] hover:shadow-2xl transition-all duration-300"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${link.color} opacity-75 group-hover:opacity-100 transition-opacity`}></div>
                <div className="relative bg-white dark:bg-gray-900 rounded-2xl p-6 h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${link.color} rounded-full flex items-center justify-center text-white`}>
                      {link.icon}
                    </div>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
                      {link.platform}
                    </span>
                  </div>
                  
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {link.title}
                  </h4>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {link.description}
                  </p>

                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${link.color} text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                  >
                    <ExternalLink className="w-5 h-5" />
                    View Portfolio
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Elevate Your Brand?
            </h3>
            <p className="text-blue-100 text-lg mb-6 max-w-2xl mx-auto">
              Let's work together to create stunning digital solutions that capture attention, 
              engage your audience, and drive real results for your business.
            </p>
            <button
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors transform hover:scale-105"
            >
              Start Your Project
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitalSolutions;