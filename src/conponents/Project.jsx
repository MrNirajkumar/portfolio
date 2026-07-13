import { useState, useEffect, useRef } from "react";

const projects = [
 
//   {
//   id: 1,
//   name: "E-Commerce Management System",
//   tagline: "Secure online shopping powered by Java",
//   description: "A full-featured Java Full Stack e-commerce application built with Spring Boot and React.js. Features JWT authentication, role-based access, product & category management, shopping cart, order processing, and MySQL database integration.",
//   tech: [
//     "Spring Boot",
//     "Spring Security",
//     "React.js",
//     "MySQL",
//     "JPA/Hibernate",
//     "JWT",
//     "Tailwind CSS"
//   ],
//   link: "#",
//   bg: "linear-gradient(135deg, #050d1a 0%, #062240 40%, #083560 70%, #062240 100%)",
//   accentLines: [
//     { x1: 55, y1: 5, x2: 72, y2: 50, x2e: 65, y2e: 88 },
//   ],
//   label: "LIVE PREVIEW",
// },
{
  id: 2,
  name: "Insurance Claim Management System",
  tagline: "Simplifying insurance claim processing",
  description: "A Java Full Stack insurance claim management system developed using Spring Boot and React.js. Includes JWT authentication, claim submission, approval workflow, policy management, and secure REST APIs with MySQL.",
  tech: [
    "Spring Boot",
    "Spring Security",
    "React.js",
    "MySQL",
    "REST API",
    "JPA/Hibernate",
    "JWT"
  ],
  link: "#",
  bg: "linear-gradient(135deg, #041a15 0%, #062e22 40%, #0a4a35 70%, #062e22 100%)",
  accentLines: [
    { x1: 62, y1: 10, x2: 78, y2: 55, x2e: 72, y2e: 90 },
  ],
  label: "LIVE PREVIEW",
},
{
  id: 3,
  name: "Employee Management System",
  tagline: "Efficient employee administration",
  description: "A Java Full Stack employee management application built with Spring Boot and React.js. Supports employee CRUD operations, department management, role-based authentication, and MySQL database integration.",
  tech: [
    "Spring Boot",
    "React.js",
    "Spring Security",
    "MySQL",
    "REST API",
    "JPA/Hibernate",
    "Bootstrap"
  ],
  link: "#",
  bg: "linear-gradient(135deg, #050d1a 0%, #062240 40%, #083560 70%, #062240 100%)",
  accentLines: [
    { x1: 55, y1: 5, x2: 72, y2: 50, x2e: 65, y2e: 88 },
  ],
  label: "LIVE PREVIEW",
},
{
  id: 4,
  name: "Hospital Management System",
  tagline: "Smart healthcare management",
  description: "A hospital management system built using Spring Boot and React.js for managing doctors, patients, appointments, billing, and medical records with secure JWT authentication.",
  tech: [
    "Spring Boot",
    "React.js",
    "MySQL",
    "Spring Security",
    "JWT",
    "JPA/Hibernate"
  ],
  link: "#",
  bg: "linear-gradient(135deg, #041a15 0%, #062e22 40%, #0a4a35 70%, #062e22 100%)",
  accentLines: [
    { x1: 62, y1: 10, x2: 78, y2: 55, x2e: 72, y2e: 90 },
  ],
  label: "LIVE PREVIEW",
},
{
  id: 5,
  name: "Library Management System",
  tagline: "Manage books with ease",
  description: "A Java Full Stack library management system featuring book inventory, issue/return management, student records, authentication, and admin dashboard using Spring Boot and React.js.",
  tech: [
    "Spring Boot",
    "React.js",
    "MySQL",
    "Spring Security",
    "REST API",
    "JPA/Hibernate"
  ],
  link: "#",
  bg: "linear-gradient(135deg, #050d1a 0%, #062240 40%, #083560 70%, #062240 100%)",
  accentLines: [
    { x1: 55, y1: 5, x2: 72, y2: 50, x2e: 65, y2e: 88 },
  ],
  label: "LIVE PREVIEW",
},
];

const SceneSVG = ({ project, index }) => {
  const colors = index === 0
    ? { stroke: "#00d4a0", glow: "rgba(0,212,160,0.18)", sky: "#041a15", ground: "#062e22" }
    : { stroke: "#4499ff", glow: "rgba(68,153,255,0.15)", sky: "#050d1a", ground: "#062240" };

  return (
    <svg
      viewBox="0 0 1200 500"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`skyGrad${index}`} cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor={colors.glow} />
          <stop offset="100%" stopColor={colors.sky} />
        </radialGradient>
        <radialGradient id={`glowRad${index}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={colors.stroke} stopOpacity="0.6" />
          <stop offset="100%" stopColor={colors.stroke} stopOpacity="0" />
        </radialGradient>
        <filter id={`blur${index}`}>
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* Sky background */}
      <rect width="1200" height="500" fill={`url(#skyGrad${index})`} />

      {/* Aurora streaks */}
      {[0.12, 0.2, 0.28, 0.36, 0.44].map((op, i) => (
        <path
          key={i}
          d={`M${-100 + i * 80},${80 + i * 15} Q${300 + i * 120},${40 + i * 10} ${700 + i * 80},${100 + i * 20} T${1300 + i * 50},${60 + i * 15}`}
          fill="none"
          stroke={colors.stroke}
          strokeWidth={`${3 - i * 0.4}`}
          strokeOpacity={op}
          filter={`url(#blur${index})`}
        />
      ))}

      {/* Ground plane */}
      <ellipse cx="600" cy="500" rx="900" ry="200" fill={colors.ground} fillOpacity="0.9" />
      <ellipse cx="600" cy="500" rx="700" ry="130" fill={colors.sky} fillOpacity="0.5" />

      {/* Ground grid lines */}
      {[-6, -4, -2, 0, 2, 4, 6].map((offset, i) => (
        <line
          key={i}
          x1={600 + offset * 180}
          y1={320}
          x2={600 + offset * 60}
          y2={500}
          stroke={colors.stroke}
          strokeWidth="0.5"
          strokeOpacity="0.15"
        />
      ))}
      {[320, 360, 400, 440, 480].map((y, i) => {
        const spread = (y - 320) / 180;
        return (
          <line
            key={i}
            x1={600 - 600 * spread}
            y1={y}
            x2={600 + 600 * spread}
            y2={y}
            stroke={colors.stroke}
            strokeWidth="0.5"
            strokeOpacity={0.12 - i * 0.01}
          />
        );
      })}

      {/* Stone monoliths */}
      {[
        { cx: 380, base: 395, w: 55, h: 130, op: 0.7 },
        { cx: 820, base: 410, w: 45, h: 100, op: 0.55 },
        { cx: 260, base: 420, w: 35, h: 80, op: 0.45 },
        { cx: 960, base: 415, w: 38, h: 90, op: 0.4 },
        { cx: 1060, base: 430, w: 28, h: 60, op: 0.3 },
      ].map((s, i) => (
        <ellipse
          key={i}
          cx={s.cx}
          cy={s.base - s.h / 2}
          rx={s.w / 2}
          ry={s.h / 2}
          fill="#0a2a22"
          fillOpacity={s.op}
          stroke={colors.stroke}
          strokeWidth="0.8"
          strokeOpacity="0.2"
        />
      ))}

      {/* Glowing neon monolith */}
      <g>
        <rect x="820" y="200" width="8" height="180" rx="2"
          fill="none" stroke={colors.stroke} strokeWidth="2.5" strokeOpacity="0.9"
          filter={`url(#blur${index})`} />
        <rect x="820" y="200" width="8" height="180" rx="2"
          fill="none" stroke={colors.stroke} strokeWidth="1" strokeOpacity="1" />
        <line x1="820" y1="200" x2="870" y2="240"
          stroke={colors.stroke} strokeWidth="2" strokeOpacity="0.8" />
        <line x1="828" y1="200" x2="878" y2="240"
          stroke={colors.stroke} strokeWidth="2" strokeOpacity="0.8" />
        <line x1="870" y1="240" x2="878" y2="240"
          stroke={colors.stroke} strokeWidth="1.5" strokeOpacity="0.6" />
        <line x1="870" y1="240" x2="878" y2="380"
          stroke={colors.stroke} strokeWidth="1.5" strokeOpacity="0.6" />
        <line x1="878" y1="240" x2="886" y2="380"
          stroke={colors.stroke} strokeWidth="1.5" strokeOpacity="0.5" />
        <ellipse cx="853" cy="385" rx="18" ry="6"
          fill={colors.stroke} fillOpacity="0.25"
          filter={`url(#blur${index})`} />
      </g>

      {/* Glow pool on ground */}
      <ellipse cx="853" cy="400" rx="80" ry="25"
        fill={colors.stroke} fillOpacity="0.08"
        filter={`url(#blur${index})`} />

      {/* Stars */}
      {[
        [100, 50], [200, 80], [350, 30], [500, 60], [650, 20],
        [780, 70], [900, 40], [1050, 65], [1150, 30], [450, 110],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={Math.random() < 0.5 ? 1 : 1.5}
          fill="white" fillOpacity={0.3 + (i % 4) * 0.1} />
      ))}

      {/* Scroll hint text rotated right edge */}
      <text
        x="1190" y="350"
        fontSize="10" fill="white" fillOpacity="0.25"
        textAnchor="middle"
        transform="rotate(-90, 1190, 350)"
        fontFamily="Segoe UI, sans-serif"
        letterSpacing="2"
      >
        DRAG TO DISCOVER
      </text>
    </svg>
  );
};

export default function Project () {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [dir, setDir] = useState(1);
  const total = projects.length;

  const goTo = (next) => {
    if (animating || next === current) return;
    setDir(next > current ? 1 : -1);
    setAnimating(true);
    setTimeout(() => {
      setCurrent(next);
      setAnimating(false);
    }, 380);
  };

  const prev = () => goTo((current - 1 + total) % total);
  const next = () => goTo((current + 1) % total);

  const proj = projects[current];

return (
  <section
    id="projects"
    style={{
      minHeight: "100vh",
      background: "#051a13",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "60px 5% 80px",
      position: "relative",
      overflow: "hidden",
      fontFamily: "'Segoe UI', sans-serif",
    }}
  >
      {/* Outer teal bg glow */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at 50% 0%, rgba(0,160,100,0.22) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      {/* Section title */}
      <p style={{
       fontSize: "clamp(28px, 4vw, 44px)",
        color: "#ffffff",
        fontWeight: 700,
        letterSpacing: 1,
        margin: "0 0 36px",
        zIndex: 2,
      }}>
        My Work
      </p>

      {/* Scrolling project name watermark */}
      <div style={{
        position: "absolute",
        top: 60,
        left: 0,
        width: "100%",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 1,
      }}>
        <div style={{
          display: "inline-block",
          animation: "watermark 12s linear infinite",
          whiteSpace: "nowrap",
          fontSize: "clamp(48px, 8vw, 100px)",
          fontWeight: 900,
          color: "rgba(255,255,255,0.06)",
          letterSpacing: -2,
        }}>
          {proj.name}&nbsp;&nbsp;&nbsp;{proj.name}&nbsp;&nbsp;&nbsp;{proj.name}&nbsp;&nbsp;&nbsp;
        </div>
      </div>

      {/* Main card */}
      <div style={{
        position: "relative",
        width: "100%",
        maxWidth: 1100,
        borderRadius: 20,
        overflow: "hidden",
        aspectRatio: "16 / 6.5",
        zIndex: 2,
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 0 60px rgba(0,212,160,0.08)",
        opacity: animating ? 0 : 1,
        transform: animating ? `translateX(${dir * 40}px)` : "translateX(0)",
        transition: "opacity 0.38s ease, transform 0.38s ease",
      }}>
        {/* 3D Scene */}
        <div style={{ position: "absolute", inset: 0 }}>
          <SceneSVG project={proj} index={current} />
        </div>

        {/* Overlay gradient left */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to right, rgba(4,12,8,0.85) 0%, rgba(4,12,8,0.5) 45%, transparent 75%)",
        }} />

        {/* Project info */}
        <div style={{
          position: "absolute",
          bottom: 0, left: 0, top: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "36px 48px",
          maxWidth: 520,
        }}>
          <p style={{
            fontSize: "clamp(9px, 0.9vw, 11px)",
            color: "rgba(255,255,255,0.5)",
            letterSpacing: 2,
            margin: "0 0 10px",
            fontWeight: 600,
          }}>
            PROJECT {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </p>
          <h2 style={{
            fontSize: "clamp(20px, 2.8vw, 36px)",
            fontWeight: 800,
            color: "#ffffff",
            margin: "0 0 10px",
            lineHeight: 1.2,
          }}>
            {proj.name}
          </h2>
          <p style={{
            fontSize: "clamp(12px, 1.1vw, 14px)",
            color: "rgba(255,255,255,0.65)",
            margin: "0 0 18px",
            lineHeight: 1.7,
          }}>
            {proj.description}
          </p>

          {/* Tech tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
            {proj.tech.map((t) => (
              <span key={t} style={{
                background: "rgba(0,212,160,0.12)",
                border: "1px solid rgba(0,212,160,0.25)",
                color: "#00d4a0",
                fontSize: "clamp(9px, 0.85vw, 11px)",
                padding: "3px 10px",
                borderRadius: 20,
                fontWeight: 600,
                letterSpacing: 0.3,
              }}>
                {t}
              </span>
            ))}
          </div>

          <a href={proj.link} style={{
            color: "rgba(255,255,255,0.7)",
            fontSize: "clamp(10px, 0.9vw, 12px)",
            fontWeight: 700,
            letterSpacing: 2,
            textDecoration: "underline",
            textUnderlineOffset: 4,
          }}>
            {proj.label}
          </a>
        </div>

        {/* Nav arrows inside card */}
        <button onClick={prev} style={{
          position: "absolute", left: 16, top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          color: "#fff", width: 38, height: 38, borderRadius: "50%",
          cursor: "pointer", fontSize: 16, display: "flex",
          alignItems: "center", justifyContent: "center",
          transition: "background 0.2s",
        }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(0,212,160,0.2)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
        >‹</button>
        <button onClick={next} style={{
          position: "absolute", right: 16, top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          color: "#fff", width: 38, height: 38, borderRadius: "50%",
          cursor: "pointer", fontSize: 16, display: "flex",
          alignItems: "center", justifyContent: "center",
          transition: "background 0.2s",
        }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(0,212,160,0.2)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
        >›</button>
      </div>

      {/* Dot indicators */}
      <div style={{ display: "flex", gap: 10, marginTop: 24, zIndex: 2 }}>
        {projects.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} style={{
            width: i === current ? 24 : 8,
            height: 8, borderRadius: 4,
            background: i === current ? "#00d4a0" : "rgba(255,255,255,0.2)",
            border: "none", cursor: "pointer", padding: 0,
            transition: "all 0.3s",
          }} />
        ))}
      </div>

      {/* View Project button */}
      <a href={proj.link} style={{
        marginTop: 36,
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(8px)",
        color: "#ffffff",
        padding: "14px 44px",
        borderRadius: 10,
        fontWeight: 700,
        fontSize: 16,
        textDecoration: "none",
        border: "1px solid rgba(255,255,255,0.2)",
        zIndex: 2,
        transition: "all 0.2s",
        display: "inline-block",
      }}
        onMouseEnter={e => { e.target.style.background = "rgba(0,212,160,0.2)"; e.target.style.borderColor = "#00d4a0"; }}
        onMouseLeave={e => { e.target.style.background = "rgba(255,255,255,0.1)"; e.target.style.borderColor = "rgba(255,255,255,0.2)"; }}
      >
        View Project
      </a>

      {/* Music prompt */}
      <div style={{
        position: "fixed", bottom: 28, right: 36,
        display: "flex", alignItems: "center", gap: 10,
        color: "rgba(255,255,255,0.35)", fontSize: 13, zIndex: 10,
      }}>
        <span style={{ fontStyle: "italic" }}>Wanna play music while scrolling?</span>
        <button style={{
          width: 38, height: 38, borderRadius: "50%",
          background: "#00d4a0", border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg viewBox="0 0 24 24" fill="#040d0b" width="14" height="14">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      </div>

      <style>{`
        @keyframes watermark {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </section>
  );
}