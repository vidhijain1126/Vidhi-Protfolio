import React from 'react';
import { MapPin, GraduationCap, Code } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-r from-purple-50/30 via-comfort-bg to-blue-50/30 dark:from-gray-800 dark:via-purple-900 dark:to-gray-900 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%238b5cf6' fill-opacity='0.3'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-comfort-text-primary dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-comfort-text-muted dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Passionate about creating digital experiences that make a difference
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-comfort-text-secondary dark:text-gray-300 text-lg leading-relaxed">
              I’m a web developer and digital marketer from Bikaner with 2+ years of experience. I build responsive, accessible websites using WordPress, HTML, CSS, and thoughtful UI/UX, and I grow brands with performance‑driven Facebook Ads, creative banners, professional logos, and custom digital invitations. My process covers brief → wireframes → build → QA → launch, backed by SEO essentials and analytics to turn designs into results—more traffic, leads, and sales. From concept to handoff, I deliver end‑to‑end solutions that look great and perform.
            </p>

            <div className="grid sm:grid-cols-3 gap-6 mt-8">
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold text-comfort-text-primary dark:text-white">Location</h3>
                <p className="text-comfort-text-muted dark:text-gray-400">Bikaner, Rajasthan</p>
              </div>

              <div className="text-center p-4">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="font-semibold text-comfort-text-primary dark:text-white">Education</h3>
                <p className="text-comfort-text-muted dark:text-gray-400">BCA, MSc (Ongoing)</p>
              </div>

              <div className="text-center p-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold text-comfort-text-primary dark:text-white">Experience</h3>
                <p className="text-comfort-text-muted dark:text-gray-400">2+ Years</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Education</h3>
              
              <div className="space-y-6">
                <div className="border-l-4 border-white/30 pl-6">
                  <h4 className="font-semibold text-lg">Master of Science in Computer Applications</h4>
                  <p className="text-white/80">MGSU - Ongoing</p>
                </div>
                
                <div className="border-l-4 border-white/30 pl-6">
                  <h4 className="font-semibold text-lg">Bachelor of Computer Applications</h4>
                  <p className="text-white/80">MGSU, Shri Jain Girls PG College</p>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="font-semibold text-lg mb-4">Certifications & Training</h4>
                <ul className="text-white/90 space-y-2">
                  <li>• Web Development (WordPress) - Askin Softech</li>
                  <li>• LinkedIn Skill-up Certifications</li>
                  <li>• FreeCodeCamp, SoloLearn, LetsUpgrade</li>
                  <li>• Quad Cyber Challenge, SimpLearn</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;