import React, { useState } from 'react';
import { Send } from 'lucide-react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    problem: '',
    subject: '',
    message: '',
    terms: false,
    privacy: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
  };

  return (
    <div className="bg-linear-to-br from-blue-950 to-blue-900 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              What Is Swastha Plus?
            </h2>
            
            <div className="space-y-4 text-lg leading-relaxed text-blue-100">
              <p>
                Swastha Plus is a next-generation medical assistance app built to make healthcare simple, accessible, and smart.
              </p>
              <p>
                From booking doctor and lab appointments to scheduling home sample collections and making secure online payments — everything is just a tap away.
              </p>
              <p>
                With both free and paid telemedicine options (audio/video consultations), Awastha Plus connects you with trusted doctors anytime, anywhere.
              </p>
              <p className="font-semibold text-white">
                Your health, your comfort — powered by technology.
              </p>
            </div>

            {/* Paper Plane Icon */}
            <div className="pt-8">
              <div className="relative w-64 h-32 select-none" aria-hidden="true">
                <svg className="w-full h-full" viewBox="0 0 300 150">
                  <defs>
                    <linearGradient id="planePathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.3" />
                      <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0.9" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 50 100 Q 100 50, 150 80 T 250 50"
                    stroke="url(#planePathGradient)"
                    strokeWidth="3"
                    strokeDasharray="180"
                    strokeLinecap="round"
                    fill="none"
                    className="animate-draw"
                    opacity="0.9"
                  />
                </svg>
                <Send className="absolute top-4 right-8 w-12 h-12 text-white transform drop-shadow-lg animate-float" />
                <div className="absolute top-6 right-12 w-2 h-2 rounded-full bg-cyan-300 blur-[1px] animate-twinkle"></div>
              </div>
            </div>
          </div>

          {/* Right Content - Contact Form */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-2xl">
            <h3 className="text-3xl md:text-4xl font-bold text-blue-950 mb-2">
              Contact US
            </h3>
            <p className="text-gray-600 mb-8">Contact US</p>

            <div className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <input
                type="text"
                name="problem"
                placeholder="problem"
                value={formData.problem}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
              ></textarea>

              <div className="space-y-2">
                <label className="flex items-start gap-2 text-sm text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleChange}
                    className="mt-0.5 w-4 h-4 text-cyan-500 rounded focus:ring-cyan-500"
                  />
                  <span>Lorem ipsum dolor sit amet, consectetur adipiscing</span>
                </label>

                <label className="flex items-start gap-2 text-sm text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    name="privacy"
                    checked={formData.privacy}
                    onChange={handleChange}
                    className="mt-0.5 w-4 h-4 text-cyan-500 rounded focus:ring-cyan-500"
                  />
                  <span>
                    *Lorem ipsum dolor sit amet, cons{' '}
                    <span className="text-cyan-500 hover:underline cursor-pointer">
                      Eiusmod Tempor
                    </span>
                  </span>
                </label>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-4 rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                Contact us
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Local styles for subtle animations with reduced-motion support */}
      <style>{`
        @keyframes draw { from { stroke-dashoffset: 180; } to { stroke-dashoffset: 0; } }
        .animate-draw { animation: draw 2.2s ease-in-out infinite alternate; }

        @keyframes floatPlane { 0% { transform: translateY(0) rotate(45deg);} 50% { transform: translateY(-6px) rotate(45deg);} 100% { transform: translateY(0) rotate(45deg);} }
        .animate-float { animation: floatPlane 3s ease-in-out infinite; }

        @keyframes twinkle { 0%, 100% { opacity: 0.2; transform: translateY(0) scale(1);} 50% { opacity: 1; transform: translateY(-3px) scale(1.2);} }
        .animate-twinkle { animation: twinkle 2.6s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .animate-draw, .animate-float, .animate-twinkle { animation: none !important; }
        }
      `}</style>
    </div>
  );
};

export default ContactSection;