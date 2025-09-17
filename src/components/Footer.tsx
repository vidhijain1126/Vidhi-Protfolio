import React from 'react';
import { Heart, Mail, Phone, Linkedin, Github, MessageSquare } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Digital Solutions', href: '#digital-solutions' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    {
      icon: <Mail className="w-5 h-5" />,
      href: 'mailto:vidhisukhlecha8@gmail.com',
      label: 'Email'
    },
    {
      icon: <Phone className="w-5 h-5" />,
      href: 'tel:+917976492237',
      label: 'Phone'
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      href: 'https://www.linkedin.com/in/vidhi-sukhlecha/',
      label: 'LinkedIn'
    },
    {
      icon: <Github className="w-5 h-5" />,
      href: 'https://github.com/vidhijain1126',
      label: 'GitHub'
    },
    {
      icon: <MessageSquare className="w-5 h-5" />,
      href: 'https://wa.me/917976492237',
      label: 'WhatsApp'
    }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-full md:col-span-2 mb-8 md:mb-0">
            <div className="mb-4">
              <button 
                onClick={scrollToTop}
                className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 hover:from-blue-300 hover:to-purple-300 transition-colors"
              >
                Vidhi Sukhlecha
              </button>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              Web Developer specializing in WordPress, HTML, CSS, and UI/UX design. 
              Creating responsive, high-performing websites that drive real results.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links and Contact - Side by side on mobile */}
          <div className="col-span-full md:col-span-2 grid grid-cols-2 md:grid-cols-2 gap-8">
            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-gray-300 hover:text-purple-400 transition-colors cursor-pointer text-sm md:text-base"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Contact Info</h3>
              <div className="space-y-3">
                <div className="flex items-center text-gray-300">
                  <Mail className="w-4 h-4 mr-2 md:mr-3 text-blue-400 flex-shrink-0" />
                  <span className="text-xs md:text-sm break-all">vidhisukhlecha8@gmail.com</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Phone className="w-4 h-4 mr-2 md:mr-3 text-purple-400 flex-shrink-0" />
                  <span className="text-xs md:text-sm">+91 7976492237</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <div className="w-4 h-4 mr-2 md:mr-3 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  </div>
                  <span className="text-xs md:text-sm">Bikaner, Rajasthan</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} Vidhi Sukhlecha. All rights reserved.
            </div>
            <div className="flex items-center text-gray-400 text-sm">
              <span>Made&nbsp;</span>
              <span>by Worvid Creation | Vidhi Sukhlecha</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;