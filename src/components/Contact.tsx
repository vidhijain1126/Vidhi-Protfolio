import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Github, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitOk, setSubmitOk] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    setSubmitOk(false);

    try {
      // Try backend first (secure token flow)
      let usedBackend = false;
      try {
        const backendPath = '/api/contact';
        const backendRes = await fetch(backendPath, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });

        if (backendRes.ok) {
          usedBackend = true;
        } else {
          // For 4xx/5xx from backend, fall through to public form if configured
          // We still capture the error text for debugging, but don't block fallback
          // const errText = await backendRes.text();
        }
      } catch (networkErr) {
        // Backend unreachable; fall back to public form
      }

      if (!usedBackend) {
        // Fallback to Baserow Public Form submission
        const formUrl = import.meta.env.VITE_BASEROW_FORM_URL as string | undefined;
        const fieldName = import.meta.env.VITE_BASEROW_FIELD_NAME as string | undefined;
        const fieldEmail = import.meta.env.VITE_BASEROW_FIELD_EMAIL as string | undefined;
        const fieldSubject = import.meta.env.VITE_BASEROW_FIELD_SUBJECT as string | undefined;
        const fieldMessage = import.meta.env.VITE_BASEROW_FIELD_MESSAGE as string | undefined;

        if (!formUrl || !fieldName || !fieldEmail || !fieldSubject || !fieldMessage) {
          const missing = [
            ['VITE_BASEROW_FORM_URL', formUrl],
            ['VITE_BASEROW_FIELD_NAME', fieldName],
            ['VITE_BASEROW_FIELD_EMAIL', fieldEmail],
            ['VITE_BASEROW_FIELD_SUBJECT', fieldSubject],
            ['VITE_BASEROW_FIELD_MESSAGE', fieldMessage]
          ]
            .filter(([k, v]) => !v)
            .map(([k]) => k)
            .join(', ');
          throw new Error(`Baserow is not configured. Missing: ${missing}`);
        }

        const payload = new FormData();
        payload.append(fieldName, formData.name);
        payload.append(fieldEmail, formData.email);
        payload.append(fieldSubject, formData.subject);
        payload.append(fieldMessage, formData.message);

        const res = await fetch(formUrl, { method: 'POST', body: payload });
        if (!res.ok) throw new Error('Failed to submit form');
      }

      setSubmitOk(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: any) {
      setSubmitError(err?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: 'Email',
      value: 'vidhisukhlecha8@gmail.com',
      href: 'mailto:vidhisukhlecha8@gmail.com',
      color: 'blue'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: 'Phone',
      value: '+91 7976492237',
      href: 'tel:+917976492237',
      color: 'purple'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: 'Location',
      value: 'Bikaner, Rajasthan, India',
      href: '#',
      color: 'blue'
    }
  ];

  const socialLinks = [
    {
      icon: <Linkedin className="w-6 h-6" />,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/vidhi-sukhlecha/',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      icon: <Github className="w-6 h-6" />,
      label: 'GitHub',
      href: 'https://github.com/vidhijain1126',
      color: 'bg-purple-600 hover:bg-purple-700'
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      label: 'WhatsApp',
      href: 'https://wa.me/917976492237',
      color: 'bg-blue-600 hover:bg-blue-700'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: {
        bg: 'bg-blue-100 dark:bg-blue-900',
        text: 'text-blue-600 dark:text-blue-400',
        border: 'border-blue-500'
      },
      purple: {
        bg: 'bg-purple-100 dark:bg-purple-900',
        text: 'text-purple-600 dark:text-purple-400',
        border: 'border-purple-500'
      }
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="contact" className="py-20 min-h-screen flex items-center bg-gradient-to-r from-blue-50 via-purple-50 to-white dark:from-gray-800 dark:via-purple-900 dark:to-blue-900 relative">
      {/* Wave Pattern Background */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%238b5cf6' fill-opacity='0.3' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Let's Work Together
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to bring your ideas to life? I'd love to hear about your project and discuss how we can work together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Get In Touch
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8">
                I'm always interested in hearing about new opportunities and exciting projects. 
                Whether you have a question, a project idea, or just want to say hello, feel free to reach out!
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const colorClasses = getColorClasses(info.color);
                
                return (
                  <a
                    key={index}
                    href={info.href}
                    className="flex items-center p-4 bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
                  >
                    <div className={`w-12 h-12 ${colorClasses.bg} rounded-full flex items-center justify-center mr-4`}>
                      <span className={colorClasses.text}>
                        {info.icon}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {info.label}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400">
                        {info.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Connect With Me
              </h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 ${social.color} text-white rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg`}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 relative z-10 max-w-xl w-full mx-auto self-start">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {submitOk && (
                <div className="p-3 rounded-lg bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                  Thank you! Your message has been sent.
                </div>
              )}
              {submitError && (
                <div className="p-3 rounded-lg bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100">
                  {submitError}
                </div>
              )}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors resize-none"
                  placeholder="Tell me about your project or ask me anything..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
                {submitting ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </div>
          
          {/* CTA Section - Full Width */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white shadow-2xl">
              <h4 className="text-2xl sm:text-3xl font-bold mb-3">Ready to Start Your Project?</h4>
              <p className="text-blue-100 mb-6 text-base sm:text-lg max-w-2xl">
                Let's discuss your requirements and create something amazing together.
              </p>
              <button 
                onClick={() => {
                  const element = document.querySelector('#contact form');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="bg-white text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-blue-50 transition-colors"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;