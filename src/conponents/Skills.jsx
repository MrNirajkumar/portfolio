const skills = [
  {
    name: "JavaScript",
    icon: (
      <svg viewBox="0 0 32 32" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="4" fill="#00d4a0" fillOpacity="0.15" stroke="#00d4a0" strokeWidth="1.5"/>
        <text x="16" y="23" textAnchor="middle" fontSize="14" fontWeight="900" fill="#00d4a0" fontFamily="monospace">JS</text>
      </svg>
    ),
  },
  {
    name: "React.js",
    icon: (
      <svg viewBox="0 0 48 48" width="52" height="52" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="4" fill="#00d4a0"/>
        <ellipse cx="24" cy="24" rx="20" ry="8" fill="none" stroke="#00d4a0" strokeWidth="2"/>
        <ellipse cx="24" cy="24" rx="20" ry="8" fill="none" stroke="#00d4a0" strokeWidth="2" transform="rotate(60 24 24)"/>
        <ellipse cx="24" cy="24" rx="20" ry="8" fill="none" stroke="#00d4a0" strokeWidth="2" transform="rotate(120 24 24)"/>
      </svg>
    ),
  },
  {
  name: "Servlet",
  icon: (
    <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
      <rect
        x="8"
        y="8"
        width="32"
        height="32"
        rx="4"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <path
        d="M16 18H32M16 24H28M16 30H24"
        stroke="#00d4a0"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <text
        x="24"
        y="42"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill="#00d4a0"
        fontFamily="monospace"
      >
        SRV
      </text>
    </svg>
  ),
},

 {
  name: "Spring Security",
  icon: (
    <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M24 6 L36 10 V22 C36 31 30 38 24 42 C18 38 12 31 12 22 V10 Z"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <path
        d="M20 22 V18 A4 4 0 0 1 28 18 V22"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <rect
        x="18"
        y="22"
        width="12"
        height="8"
        rx="2"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
    </svg>
  ),
},
{
  name: "JPA / Hibernate",
  icon: (
    <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
      <ellipse
        cx="24"
        cy="12"
        rx="12"
        ry="5"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <path
        d="M12 12 V28 C12 31 17 34 24 34 C31 34 36 31 36 28 V12"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <text
        x="24"
        y="27"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill="#00d4a0"
        fontFamily="monospace"
      >
        JPA
      </text>
    </svg>
  ),
},
  {
    name: "Python",
    icon: (
      <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 6 C16 6 12 10 12 16 L12 22 L24 22 L24 24 L8 24 C4 24 2 27 2 31 L2 36 C2 42 6 46 14 46 L16 46 L16 40 C16 34 20 30 24 30 L34 30 C38 30 40 27 40 24 L40 16 C40 10 36 6 24 6Z" fill="none" stroke="#00d4a0" strokeWidth="2"/>
        <circle cx="18" cy="15" r="2" fill="#00d4a0"/>
        <path d="M24 42 C32 42 36 38 36 32 L36 26 L24 26 L24 24 L40 24 C44 24 46 21 46 17 L46 12 C46 6 42 2 34 2 L32 2 L32 8 C32 14 28 18 24 18 L14 18 C10 18 8 21 8 24 L8 32 C8 38 12 42 24 42Z" fill="none" stroke="#00d4a0" strokeWidth="2" strokeOpacity="0.5"/>
        <circle cx="30" cy="33" r="2" fill="#00d4a0" fillOpacity="0.5"/>
      </svg>
    ),
  },
  {
  name: "JDBC",
  icon: (
    <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
      <rect
        x="8"
        y="10"
        width="32"
        height="28"
        rx="3"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <line
        x1="16"
        y1="18"
        x2="32"
        y2="18"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <line
        x1="16"
        y1="24"
        x2="28"
        y2="24"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <line
        x1="16"
        y1="30"
        x2="30"
        y2="30"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <text
        x="24"
        y="44"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill="#00d4a0"
        fontFamily="monospace"
      >
        JDBC
      </text>
    </svg>
  ),
},
  {
    name: "MySQL",
    icon: (
      <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="24" cy="12" rx="16" ry="6" fill="none" stroke="#00d4a0" strokeWidth="2"/>
        <path d="M8 12 L8 24 C8 27.3 15.2 30 24 30 C32.8 30 40 27.3 40 24 L40 12" fill="none" stroke="#00d4a0" strokeWidth="2"/>
        <path d="M8 24 L8 36 C8 39.3 15.2 42 24 42 C32.8 42 40 39.3 40 36 L40 24" fill="none" stroke="#00d4a0" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    name: "Java",
    icon: (
      <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 8 C20 8 14 14 16 20 C18 26 12 28 12 28 C12 28 20 26 22 20 C24 14 20 8 20 8Z" fill="none" stroke="#00d4a0" strokeWidth="2"/>
        <path d="M26 8 C26 8 32 14 30 20 C28 26 34 28 34 28 C34 28 26 26 24 20 C22 14 26 8 26 8Z" fill="none" stroke="#00d4a0" strokeWidth="2" strokeOpacity="0.6"/>
        <path d="M14 34 C14 34 12 36 14 37 C20 40 28 40 34 37 C36 36 34 34 34 34" fill="none" stroke="#00d4a0" strokeWidth="2"/>
        <path d="M16 38 C16 38 14 40 16 41 C20 43 28 43 32 41 C34 40 32 38 32 38" fill="none" stroke="#00d4a0" strokeWidth="2" strokeOpacity="0.6"/>
      </svg>
    ),
  },
  {
    name: "HTML5",
    icon: (
      <svg viewBox="0 0 48 48" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
        <polygon points="6,4 10,44 24,48 38,44 42,4" fill="none" stroke="#00d4a0" strokeWidth="2"/>
        <polyline points="14,14 34,14 32,34 24,36 16,34 15,26 30,26 31,18 13,18" fill="none" stroke="#00d4a0" strokeWidth="1.8"/>
      </svg>
    ),
  },
  {
    name: "CSS3",
    icon: (
      <svg viewBox="0 0 48 48" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
        <polygon points="6,4 10,44 24,48 38,44 42,4" fill="none" stroke="#00d4a0" strokeWidth="2"/>
        <path d="M14 14 L34 14 L33 22 L18 22 L18.5 26 L33 26 L31 38 L24 40 L17 38 L16.5 32 L20 32 L20.3 35 L24 36 L28 35 L28.5 30 L15 30 L13 14Z" fill="none" stroke="#00d4a0" strokeWidth="1.5"/>
      </svg>
    ),
  },
{
  name: "Bootstrap 5",
  icon: (
    <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
      <rect
        x="8"
        y="8"
        width="32"
        height="32"
        rx="6"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <text
        x="24"
        y="29"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        fill="#00d4a0"
        fontFamily="monospace"
      >
        B
      </text>
    </svg>
  ),
},
  {
    name: "Git",
    icon: (
      <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="18" width="12" height="12" rx="2" fill="none" stroke="#00d4a0" strokeWidth="2" transform="rotate(45 24 24)"/>
        <circle cx="10" cy="14" r="4" fill="none" stroke="#00d4a0" strokeWidth="2"/>
        <circle cx="10" cy="34" r="4" fill="none" stroke="#00d4a0" strokeWidth="2"/>
        <circle cx="38" cy="14" r="4" fill="none" stroke="#00d4a0" strokeWidth="2"/>
        <line x1="14" y1="14" x2="19.5" y2="19.5" stroke="#00d4a0" strokeWidth="2"/>
        <line x1="10" y1="18" x2="10" y2="30" stroke="#00d4a0" strokeWidth="2"/>
        <line x1="14" y1="34" x2="19.5" y2="28.5" stroke="#00d4a0" strokeWidth="2"/>
        <line x1="34" y1="14" x2="28.5" y2="19.5" stroke="#00d4a0" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    name: "GitHub",
    icon: (
      <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 4 C13 4 4 13 4 24 C4 33 10 40 18 43 C19 43.2 19 42.5 19 42 L19 38 C13 39.5 12 36 11.5 34.5 C11.2 33.7 10 32 9 31.5 C8.2 31 6.5 30 9 30 C11 30 13 32 13.5 33 C16 37 20 36 21 35.5 C21.3 34 22 33 22.7 32.5 C17 31.5 11 29 11 20 C11 17.5 12 15.5 13.5 14 C13.2 13.2 12 11 13.5 8 C13.5 8 15.5 7.5 20 10.5 C21.7 10 23.3 10 25 10 C26.7 10 28.3 10 30 10.5 C34.5 7.2 36.5 8 36.5 8 C38 11 36.8 13.2 36.5 14 C38 15.5 39 17.5 39 20 C39 29 33 31.5 27.3 32.5 C28.2 33.3 29 34.8 29 37 L29 42 C29 42.5 29 43.2 30 43 C38 40 44 33 44 24 C44 13 35 4 24 4Z" fill="none" stroke="#00d4a0" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    name: "VS Code",
    icon: (
      <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
        <path d="M34 6 L44 12 L44 36 L34 42 L4 28 L4 20 Z" fill="none" stroke="#00d4a0" strokeWidth="2"/>
        <path d="M34 6 L34 42" stroke="#00d4a0" strokeWidth="1.5" strokeOpacity="0.5"/>
        <path d="M4 20 L20 24 L4 28" fill="none" stroke="#00d4a0" strokeWidth="1.5" strokeOpacity="0.5"/>
        <polyline points="15,16 22,24 15,32" fill="none" stroke="#00d4a0" strokeWidth="2"/>
        <line x1="23" y1="31" x2="30" y2="31" stroke="#00d4a0" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    name: "C/C++",
    icon: (
      <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
        <path d="M30 14 C27 10 22 8 18 10 C12 13 10 20 12 27 C14 34 20 38 26 37 C30 36 33 33 34 30" fill="none" stroke="#00d4a0" strokeWidth="2.5"/>
        <line x1="38" y1="22" x2="44" y2="22" stroke="#00d4a0" strokeWidth="2"/>
        <line x1="41" y1="19" x2="41" y2="25" stroke="#00d4a0" strokeWidth="2"/>
      </svg>
    ),
  },
  {
  name: "Postman",
  icon: (
    <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
      <circle
        cx="24"
        cy="24"
        r="16"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <line
        x1="24"
        y1="24"
        x2="34"
        y2="14"
        stroke="#00d4a0"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle
        cx="24"
        cy="24"
        r="2.5"
        fill="#00d4a0"
      />
      <path
        d="M16 32 A12 12 0 0 0 32 32"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
    </svg>
  ),
},
{
  name: "Apache Maven",
  icon: (
    <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10 34 L18 14 L24 26 L30 14 L38 34"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="18"
        y1="34"
        x2="30"
        y2="34"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <text
        x="24"
        y="44"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill="#00d4a0"
        fontFamily="monospace"
      >
        MVN
      </text>
    </svg>
  ),
},
{
  name: "RESTful API",
  icon: (
    <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
      <rect
        x="5"
        y="14"
        width="14"
        height="20"
        rx="3"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <rect
        x="29"
        y="14"
        width="14"
        height="20"
        rx="3"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <line
        x1="19"
        y1="24"
        x2="29"
        y2="24"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <polyline
        points="24,20 29,24 24,28"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <text
        x="12"
        y="27"
        textAnchor="middle"
        fontSize="6"
        fontWeight="700"
        fill="#00d4a0"
        fontFamily="monospace"
      >
        API
      </text>
    </svg>
  ),
},
{
  name: "JWT Authentication",
  icon: (
    <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
      <circle
        cx="24"
        cy="24"
        r="18"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <path
        d="M18 22V18a6 6 0 0 1 12 0v4"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <rect
        x="16"
        y="22"
        width="16"
        height="12"
        rx="2"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <circle
        cx="24"
        cy="28"
        r="2"
        fill="#00d4a0"
      />
    </svg>
  ),
},
{
  name: "Eclipse IDE",
  icon: (
    <svg viewBox="0 0 48 48" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
      <circle
        cx="24"
        cy="24"
        r="16"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <path
        d="M14 24 H34"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <path
        d="M24 14 V34"
        stroke="#00d4a0"
        strokeWidth="2"
      />
      <circle
        cx="24"
        cy="24"
        r="5"
        fill="none"
        stroke="#00d4a0"
        strokeWidth="2"
      />
    </svg>
  ),
},
];

const duplicated = [...skills, ...skills];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      style={{
        background: "#040d0b",
        padding: "80px 0",
        overflow: "hidden",
        position: "relative",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      {/* Background glow */}
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: "50%", height: "100%",
        background: "radial-gradient(ellipse at 85% 50%, rgba(0,180,120,0.12) 0%, transparent 65%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", top: 0, left: 0,
        width: "40%", height: "100%",
        background: "radial-gradient(ellipse at 10% 50%, rgba(0,100,70,0.08) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: 52, padding: "0 20px" }}>
        <h2 style={{
          fontSize: "clamp(28px, 4vw, 44px)",
          fontWeight: 800,
          margin: "0 0 10px",
          background: "linear-gradient(90deg, #00d4a0 30%, #a78bfa 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>
          My Skills
        </h2>
        <p style={{
          fontSize: "clamp(13px, 1.4vw, 16px)",
          color: "#7a9990",
          margin: 0,
          letterSpacing: 0.5,
        }}>
          Modern Applications | Modern Technologies
        </p>
      </div>

      {/* Marquee row */}
      <div style={{ position: "relative" }}>
        {/* Left fade */}
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: 120,
          background: "linear-gradient(to right, #040d0b, transparent)",
          zIndex: 2, pointerEvents: "none",
        }} />
        {/* Right fade */}
        <div style={{
          position: "absolute", right: 0, top: 0, bottom: 0, width: 120,
          background: "linear-gradient(to left, #040d0b, transparent)",
          zIndex: 2, pointerEvents: "none",
        }} />

        <div style={{
          display: "flex",
          gap: 0,
          animation: "marquee 28s linear infinite",
          width: "max-content",
        }}>
          {duplicated.map((skill, i) => (
            <div key={i} style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              padding: "0 36px",
              minWidth: 110,
              transition: "opacity 0.2s",
              cursor: "default",
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.7"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              <div style={{
                width: 72, height: 72,
                borderRadius: "50%",
                border: "1.5px solid rgba(0,212,160,0.22)",
                background: "rgba(0,212,160,0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                {skill.icon}
              </div>
              <span style={{
                fontSize: 13,
                color: "#8fa89f",
                fontWeight: 500,
                whiteSpace: "nowrap",
                letterSpacing: 0.2,
              }}>
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}