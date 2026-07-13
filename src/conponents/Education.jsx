import React, { useState } from 'react';
import { Play } from 'lucide-react';

export default function Education () {
  const [isPlaying, setIsPlaying] = useState(false);

  const experiences = [
    {
      id: 1,
      position: "above",
      role: "Java Full Stack traine",
      company: "JSPIDERS.",
      period: "Jan 2026 – july 2026",
      description:
        "Worked as a Java Full Stack Developer trainee using the Web technologies and J2EE. Completed 2 end-to-end projects, built responsive frontends with React.js, secure RESTful APIs with SpringBoot, and managed MySQL databases with full CRUD operations.",
    },
    {
      id: 2,
      position: "below",
      role: "B.Tech CSE ",
      company: "BBSBEC, FGS(Punjab)",
      period: "2022 – 2026",
      description:
        "I'm a Computer Science and Engineering graduate and Java Full-Stack Developer with a strong foundation in Data Structures, Object-Oriented Programming (OOP), DBMS, and Computer Networks. I specialize in building scalable, secure, and user-centric web applications using Java, Spring Boot, React.js, and MySQL. Passionate about solving real-world problems, I continuously enhance my skills to develop efficient and high-quality software solutions.",
    },
    {
      id: 3,
      position: "above",
      role: "Certified Developer",
      company: "JSPIDERS",
      period: "2026 – 2026",
      description:
        "Completed Java Programming certification from jSpiders and Data Structures & Algorithms from also jspidres, reinforcing core programming and problem-solving skills.",
    },
  ];

  return (
    <section className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative overflow-hidden">
      {/* Subtle corner glows */}
      <div className="absolute top-0 left-0 w-1/3 h-2/5 bg-gradient-radial from-blue-900/35 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-1/3 h-2/5 bg-gradient-radial from-blue-900/25 via-transparent to-transparent pointer-events-none" />

      {/* Title */}
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-12 sm:mb-16 lg:mb-20 text-center z-10">
        Experience
      </h2>

      {/* Desktop Timeline (hidden on mobile) */}
      <div className="hidden lg:block relative w-full max-w-6xl z-10">
        {/* Cards above the line */}
        <div className="flex justify-around items-end mb-0 min-h-64">
          {experiences.map((exp) =>
            exp.position === "above" ? (
              <div key={exp.id} className="w-[28%] bg-gray-900/85 border border-white/8 rounded-xl p-6 text-white">
                <h3 className="text-base lg:text-lg font-bold mb-1">{exp.role}</h3>
                <p className="text-xs lg:text-sm text-blue-300 mb-3 font-medium">
                  {exp.company} | {exp.period}
                </p>
                <p className="text-xs lg:text-sm text-gray-300 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ) : (
              <div key={exp.id} className="w-[28%]" />
            )
          )}
        </div>

        {/* Connector stems above */}
        <div className="flex justify-around items-end h-8">
          {experiences.map((exp) => (
            <div key={exp.id} className="w-[28%] flex justify-center">
              {exp.position === "above" && (
                <div className="w-0.5 h-8 bg-white/35" />
              )}
            </div>
          ))}
        </div>

        {/* Timeline line + dots */}
        <div className="relative h-0.5">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/50" />

          {/* Dots */}
          <div className="absolute top-1/2 left-0 right-0 flex justify-around -translate-y-1/2">
            {experiences.map((exp, i) => (
              <div key={exp.id} className="w-[28%] flex justify-center">
                <div className={`rounded-full flex-shrink-0 ${
                  i === experiences.length - 1 
                    ? 'w-5 h-5 bg-white/30 border-2 border-white/40'
                    : 'w-6 h-6 bg-white'
                }`} />
              </div>
            ))}
          </div>
        </div>

        {/* Connector stems below */}
        <div className="flex justify-around h-8">
          {experiences.map((exp) => (
            <div key={exp.id} className="w-[28%] flex justify-center">
              {exp.position === "below" && (
                <div className="w-0.5 h-8 bg-white/35" />
              )}
            </div>
          ))}
        </div>

        {/* Cards below the line */}
        <div className="flex justify-around items-start min-h-60">
          {experiences.map((exp) =>
            exp.position === "below" ? (
              <div key={exp.id} className="w-[28%] bg-gray-900/85 border border-white/8 rounded-xl p-6 text-white">
                <h3 className="text-base lg:text-lg font-bold mb-1">{exp.role}</h3>
                <p className="text-xs lg:text-sm text-blue-300 mb-3 font-medium">
                  {exp.company} | {exp.period}
                </p>
                <p className="text-xs lg:text-sm text-gray-300 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ) : (
              <div key={exp.id} className="w-[28%]" />
            )
          )}
        </div>
      </div>

      {/* Mobile/Tablet Vertical Timeline */}
      <div className="lg:hidden w-full max-w-3xl z-10">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-white/30" />

          {/* Experience items */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative pl-16 sm:pl-20">
                {/* Dot */}
                <div className={`absolute left-3.5 top-0 rounded-full ${
                  index === experiences.length - 1
                    ? 'w-5 h-5 bg-white/30 border-2 border-white/40'
                    : 'w-6 h-6 bg-white'
                }`} />

                {/* Card */}
                <div className="bg-gray-900/85 border border-white/8 rounded-xl p-5 sm:p-6 text-white">
                  <h3 className="text-lg sm:text-xl font-bold mb-2">{exp.role}</h3>
                  <p className="text-sm sm:text-base text-blue-300 mb-3 font-medium">
                    {exp.company}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-400 mb-3">
                    {exp.period}
                  </p>
                  <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Music Player Button */}
     
    </section>
  );
}