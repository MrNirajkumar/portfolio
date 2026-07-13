import React, { useState, useRef } from 'react';
import { Play, Pause } from 'lucide-react'; // ✅ FIXED IMPORT

const Footer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const handleMusicToggle = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <footer className="relative bg-gradient-to-r from-black via-blue-850 to-blue-700 text-white py-16 overflow-hidden">
      
      {/* 🎵 Hidden Audio */}
      <audio
        ref={audioRef}
        src="/music.mp3"  // 👉 apne public folder me music.mp3 daalo
        loop
      />

      {/* Decorative gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"
        style={{ animationDelay: '2s' }}
      />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Name */}
        <div className="text-center mb-8">
          <h2 className="text-5xl md:text-6xl font-bold mb-2">Niraj Kumar</h2>
          <div className="w-32 h-1 bg-blue-500 mx-auto rounded-full" />
        </div>

        {/* Quote */}
        <div className="text-center mb-8">
          <p className="text-lg md:text-xl italic text-gray-300 max-w-2xl mx-auto">
            "Success is when preparation meets opportunity."
          </p>
        </div>

        {/* Copyright */}
        <div className="text-center text-gray-400 text-sm">
          <p>© 2026 Niraj kumar. All rights reserved.</p>
        </div>
      </div>

      {/* 🎵 Music Button */}
     

       
    </footer>
  );
};

export default Footer;