import React, { useState, useEffect } from 'react';
import { Play } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    idea: ''
  });
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const generateStars = () => {
      const newStars = [];
      for (let i = 0; i < 100; i++) {
        newStars.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 2 + 1,
          duration: Math.random() * 3 + 2
        });
      }
      setStars(newStars);
    };
    generateStars();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    alert('Message sent! 🚀');
  };

return (
  <div
    id="contact"
    className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center p-4"
  >
      {/* Animated Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute bg-white rounded-full animate-pulse"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: `${star.duration}s`
          }}
        />
      ))}

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center max-w-7xl relative z-10">
        {/* Left Side - Astronaut Illustration */}
        <div className="flex justify-center items-center">
          <div className="relative">
            {/* Moon/Planet Background */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-96 h-96 rounded-full bg-gradient-to-br from-blue-900 to-blue-950 opacity-80">
                <div className="absolute top-20 left-16 w-12 h-12 rounded-full bg-blue-950 opacity-60" />
                <div className="absolute top-32 right-20 w-20 h-20 rounded-full bg-blue-950 opacity-60" />
                <div className="absolute bottom-24 left-24 w-16 h-16 rounded-full bg-blue-950 opacity-60" />
                <div className="absolute bottom-32 right-16 w-10 h-10 rounded-full bg-blue-950 opacity-60" />
              </div>
            </div>

            {/* Astronaut SVG */}
            <svg
              className="relative z-10 w-full max-w-md drop-shadow-2xl"
              viewBox="0 0 400 500"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <ellipse cx="280" cy="220" rx="35" ry="70" fill="#FF5722" transform="rotate(-25 280 220)" />
              <rect x="270" y="160" width="15" height="80" fill="#8B4513" transform="rotate(-25 280 200)" />
              <circle cx="275" cy="175" r="8" fill="#FFD700" />
              <ellipse cx="200" cy="280" rx="80" ry="100" fill="#2C3E50" />
              <ellipse cx="150" cy="260" rx="25" ry="70" fill="#ECF0F1" transform="rotate(-30 150 260)" />
              <ellipse cx="250" cy="250" rx="25" ry="75" fill="#ECF0F1" transform="rotate(35 250 250)" />
              <rect x="160" y="240" width="80" height="15" fill="#FF6B35" rx="7" />
              <rect x="160" y="280" width="80" height="15" fill="#FF6B35" rx="7" />
              <rect x="160" y="320" width="80" height="15" fill="#FF6B35" rx="7" />
              <ellipse cx="170" cy="370" rx="30" ry="80" fill="#ECF0F1" />
              <ellipse cx="230" cy="370" rx="30" ry="80" fill="#ECF0F1" />
              <ellipse cx="170" cy="440" rx="35" ry="25" fill="#95A5A6" />
              <ellipse cx="230" cy="440" rx="35" ry="25" fill="#95A5A6" />
              <ellipse cx="170" cy="440" rx="25" ry="15" fill="#34495E" />
              <ellipse cx="230" cy="440" rx="25" ry="15" fill="#34495E" />
              <circle cx="200" cy="150" r="70" fill="#34495E" opacity="0.3" />
              <ellipse cx="200" cy="150" rx="65" ry="70" fill="#87CEEB" opacity="0.4" />
              <ellipse cx="180" cy="130" rx="25" ry="35" fill="white" opacity="0.6" />
              <ellipse cx="200" cy="210" rx="75" ry="20" fill="#FFD700" />
              <ellipse cx="200" cy="210" rx="65" ry="15" fill="#FFA500" />
              <rect x="130" y="240" width="40" height="80" fill="#95A5A6" rx="10" />
              <rect x="135" y="250" width="30" height="15" fill="#7F8C8D" rx="5" />
              <rect x="135" y="280" width="30" height="15" fill="#7F8C8D" rx="5" />
              <path d="M 170 220 Q 140 240 145 270" stroke="#C0C0C0" strokeWidth="6" fill="none" />
              <circle cx="140" cy="300" r="18" fill="#95A5A6" />
              <circle cx="270" cy="200" r="18" fill="#95A5A6" />
            </svg>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="w-full max-w-2xl">
          <div className="bg-gray-900/80 backdrop-blur-lg rounded-3xl p-8 lg:p-12 border border-gray-800 shadow-2xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-8">
              Let's Work Together
            </h1>

            <div className="space-y-6">
              <div>
                <label className="block text-gray-300 mb-2 font-medium">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full px-4 py-4 bg-gray-800/50 border border-gray-700 rounded-xl text-gray-300 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-medium">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="w-full px-4 py-4 bg-gray-800/50 border border-gray-700 rounded-xl text-gray-300 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-medium">
                  Service Needed <span className="text-red-800">*</span>
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-4 bg-gray-300 border border-gray-500 rounded-xl text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all appearance-none cursor-pointer"
                >
                  <option value="">Something in mind?</option>
                  <option value="web-development">Web Development</option>
                  <option value="mobile-app">Mobile App</option>
                  <option value="ui-ux-design">UI/UX Design</option>
                  <option value="consulting">Consulting</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-medium">
                  Idea <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="idea"
                  value={formData.idea}
                  onChange={handleChange}
                  placeholder="Enter your idea"
                  rows="5"
                  className="w-full px-4 py-4 bg-gray-800/50 border border-gray-700 rounded-xl text-gray-300 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                />
              </div>

              <div className="relative pt-4">
                <div className="absolute -bottom-2 right-4 text-yellow-400 text-sm italic opacity-80">
                 
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 group relative overflow-hidden shadow-lg hover:shadow-blue-500/50"
                >
                  <span className="relative z-10 text-lg">Send Message</span>
                  
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;