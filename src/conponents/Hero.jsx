import { useEffect, useState } from "react";


const roles = ["Software Developer", " Java Full Stack Developer", "Software Engineer"];

const socialLinks = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M23.5 6.2a3.01 3.01 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.5A3.01 3.01 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3.01 3.01 0 0 0 2.1 2.1C4.5 20.5 12 20.5 12 20.5s7.5 0 9.4-.5a3.01 3.01 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.7 15.5V8.5l6.3 3.5-6.3 3.5z"/>
      </svg>
    ),
  },
  {
    name: "X",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/niraj-kumar-8a6040284/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/ni_rajjthakur03?igsh=ODhqazhocG11anB0",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/MrNirajkumar",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    ),
  },
];

const RobotSVG = () => (
  <svg viewBox="0 0 320 400" xmlns="#" style={{ width: "100%", maxWidth: 340, filter: "drop-shadow(0 20px 60px rgba(0,200,150,0.18))" }}>
    <defs>
      <radialGradient id="bodyGrad" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor="#1a3a35" />
        <stop offset="100%" stopColor="#0a1f1c" />
      </radialGradient>
      <radialGradient id="headGrad" cx="50%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#0f2e28" />
        <stop offset="100%" stopColor="#050f0d" />
      </radialGradient>
      <radialGradient id="glowEye" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ff6b9d" stopOpacity="1" />
        <stop offset="100%" stopColor="#cc3366" stopOpacity="0.6" />
      </radialGradient>
      <filter id="eyeGlow">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <radialGradient id="bgGlow" cx="70%" cy="50%" r="60%">
        <stop offset="0%" stopColor="#00d4a0" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#000" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="240" cy="200" rx="160" ry="160" fill="url(#bgGlow)" />
    <ellipse cx="160" cy="390" rx="70" ry="10" fill="#000" fillOpacity="0.4" />
    <rect x="90" y="340" width="40" height="45" rx="10" fill="url(#bodyGrad)" />
    <rect x="190" y="340" width="40" height="45" rx="10" fill="url(#bodyGrad)" />
    <rect x="95" y="375" width="38" height="18" rx="9" fill="#1a3a35" />
    <rect x="187" y="375" width="38" height="18" rx="9" fill="#1a3a35" />
    <rect x="68" y="175" width="30" height="110" rx="15" fill="url(#bodyGrad)" />
    <rect x="222" y="175" width="30" height="110" rx="15" fill="url(#bodyGrad)" />
    <rect x="85" y="200" width="20" height="14" rx="7" fill="#00d4a0" fillOpacity="0.3" />
    <rect x="215" y="200" width="20" height="14" rx="7" fill="#00d4a0" fillOpacity="0.3" />
    <rect x="80" y="215" width="25" height="12" rx="6" fill="#0a2e28" />
    <rect x="215" y="215" width="25" height="12" rx="6" fill="#0a2e28" />
    <rect x="95" y="200" width="130" height="155" rx="22" fill="url(#bodyGrad)" />
    <rect x="115" y="220" width="90" height="55" rx="10" fill="#0a2520" />
    <rect x="120" y="225" width="38" height="16" rx="4" fill="#00d4a0" fillOpacity="0.12" />
    <rect x="162" y="225" width="38" height="16" rx="4" fill="#00d4a0" fillOpacity="0.08" />
    <rect x="120" y="247" width="80" height="6" rx="3" fill="#00d4a0" fillOpacity="0.2" />
    <rect x="120" y="257" width="55" height="6" rx="3" fill="#00d4a0" fillOpacity="0.12" />
    <rect x="125" y="295" width="70" height="28" rx="14" fill="#00d4a0" fillOpacity="0.2" />
    <rect x="138" y="304" width="44" height="10" rx="5" fill="#00d4a0" fillOpacity="0.5" />
    <rect x="108" y="90" width="104" height="120" rx="52" fill="url(#headGrad)" />
    <rect x="108" y="130" width="104" height="80" rx="16" fill="url(#headGrad)" />
    <ellipse cx="160" cy="90" rx="52" ry="52" fill="url(#headGrad)" />
    <ellipse cx="160" cy="90" rx="48" ry="48" fill="#080e0d" />
    <rect x="128" y="72" width="22" height="36" rx="11" fill="url(#glowEye)" filter="url(#eyeGlow)" />
    <rect x="170" y="72" width="22" height="36" rx="11" fill="url(#glowEye)" filter="url(#eyeGlow)" />
    <rect x="133" y="77" width="12" height="8" rx="4" fill="#ffaacc" fillOpacity="0.6" />
    <rect x="175" y="77" width="12" height="8" rx="4" fill="#ffaacc" fillOpacity="0.6" />
    <ellipse cx="160" cy="90" rx="48" ry="48" fill="none" stroke="#0f3530" strokeWidth="3" />
    <path d="M108 130 Q108 150 160 155 Q212 150 212 130" fill="#0a1f1c" />
    <rect x="130" y="38" width="12" height="30" rx="6" fill="#0a2520" />
    <ellipse cx="136" cy="36" rx="8" ry="8" fill="#0f3530" stroke="#00d4a0" strokeWidth="1.5" strokeOpacity="0.4" />
    <rect x="178" y="38" width="12" height="30" rx="6" fill="#0a2520" />
    <ellipse cx="184" cy="36" rx="8" ry="8" fill="#0f3530" stroke="#00d4a0" strokeWidth="1.5" strokeOpacity="0.4" />
    <rect x="128" y="154" width="64" height="14" rx="7" fill="#061512" />
    <rect x="135" y="159" width="50" height="4" rx="2" fill="#00d4a0" fillOpacity="0.15" />
    <path d="M108 148 Q108 165 160 168 Q212 165 212 148" fill="none" stroke="#0d2e28" strokeWidth="1" />
    <circle cx="50" cy="80" r="3" fill="#00d4a0" fillOpacity="0.4" />
    <circle cx="270" cy="120" r="2" fill="#00d4a0" fillOpacity="0.3" />
    <circle cx="35" cy="220" r="2" fill="#00d4a0" fillOpacity="0.25" />
    <circle cx="285" cy="300" r="3" fill="#00d4a0" fillOpacity="0.2" />
  </svg>
);

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const full = roles[roleIndex];
    let i = displayed.length;

    if (typing) {
      if (i < full.length) {
        const t = setTimeout(() => setDisplayed(full.slice(0, i + 1)), 80);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (i > 0) {
        const t = setTimeout(() => setDisplayed(full.slice(0, i - 1)), 40);
        return () => clearTimeout(t);
      } else {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIndex]);

return (
  <section
    id="home"
    style={{
      minHeight: "100vh",
      background: "#040d0b",
      display: "flex",
      alignItems: "center",
      padding: "0 6%",
      position: "relative",
      overflow: "hidden",
      fontFamily: "'Segoe UI', sans-serif",
    }}
  >
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: "55%", height: "100%",
        background: "radial-gradient(ellipse at 80% 50%, rgba(0,180,120,0.13) 0%, transparent 65%)",
        pointerEvents: "none",
      }} />

      {[
        { top: "12%", left: "8%", size: 3, op: 0.5 },
        { top: "25%", left: "42%", size: 2, op: 0.35 },
        { top: "70%", left: "15%", size: 2.5, op: 0.4 },
        { top: "55%", left: "55%", size: 2, op: 0.3 },
        { top: "85%", left: "35%", size: 3, op: 0.45 },
        { top: "40%", left: "72%", size: 2, op: 0.25 },
        { top: "8%", left: "62%", size: 2.5, op: 0.35 },
      ].map((s, i) => (
        <div key={i} style={{
          position: "absolute", top: s.top, left: s.left,
          width: s.size, height: s.size, borderRadius: "50%",
          background: "#00d4a0", opacity: s.op, pointerEvents: "none",
        }} />
      ))}

      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        maxWidth: 1200,
        margin: "0 auto",
        gap: 40,
        zIndex: 1,
      }}>
        <div style={{ flex: 1, maxWidth: 600 }}>
          <p style={{
            fontSize: 18,
            color: "#ffffff",
            marginBottom: 12,
            fontWeight: 500,
            letterSpacing: 0.3,
          }}>
            {displayed}
            <span style={{
              display: "inline-block", width: 2, height: "1.1em",
              background: "#00d4a0", marginLeft: 3, verticalAlign: "middle",
              animation: "blink 1s step-end infinite",
            }} />
          </p>

          <h1 style={{ margin: 0, lineHeight: 1.05 }}>
            <span style={{ fontSize: "clamp(36px, 5vw, 58px)", color: "#00d4a0", fontWeight: 700, display: "block" }}>
              Hello, I'm
            </span>
            <span style={{ fontSize: "clamp(42px, 6.5vw, 74px)", color: "#ffffff", fontWeight: 800, display: "block" }}>
              Niraj Kumar
            </span>
          </h1>

          <p style={{
            color: "#8fa89f",
            fontSize: "clamp(14px, 1.5vw, 17px)",
            lineHeight: 1.7,
            marginTop: 20,
            marginBottom: 36,
            maxWidth: 480,
          }}>
            I turn complex ideas into seamless, high-impact web experiences — building modern, scalable, and lightning-fast Full stack applications that make a difference.
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 44 }}>
            <a href="#projects" style={{
              background: "#00d4a0",
              color: "#040d0b",
              padding: "13px 28px",
              borderRadius: 30,
              fontWeight: 700,
              fontSize: 15,
              textDecoration: "none",
              transition: "all 0.2s",
              display: "inline-block",
            }}
              onMouseEnter={e => e.target.style.background = "#00b88a"}
              onMouseLeave={e => e.target.style.background = "#00d4a0"}
            >
              View My Work
            </a>
            <a href="/JavaFullStackDev-Nj.pdf"
              target="_blank"
              rel="noopener noreferrer" style={{
              background: "transparent",
              color: "#ffffff",
              padding: "12px 28px",
              borderRadius: 30,
              fontWeight: 600,
              fontSize: 15,
              textDecoration: "none",
              border: "1.5px solid rgba(255,255,255,0.55)",
              transition: "all 0.2s",
              display: "inline-block",
            }}
              onMouseEnter={e => { e.target.style.borderColor = "#00d4a0"; e.target.style.color = "#00d4a0"; }}
              onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.55)"; e.target.style.color = "#ffffff"; }}
            >
              My Resume
            </a>
          </div>

          <div style={{ display: "flex", gap: 22, alignItems: "center" }}>
            {socialLinks.map((s) => (
              <a key={s.name} href={s.href} title={s.name} style={{
                color: "rgba(255,255,255,0.5)",
                transition: "color 0.2s",
                display: "flex",
              }}
                onMouseEnter={e => e.currentTarget.style.color = "#00d4a0"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.5)"}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          maxWidth: 420,
        }}>
          <RobotSVG />
        </div>
      </div>

      {/* <div style={{
        position: "absolute", bottom: 28, right: 36,
        display: "flex", alignItems: "center", gap: 10,
        color: "rgba(255,255,255,0.35)", fontSize: 13,
      }}>
        <span style={{ fontStyle: "italic" }}>Wanna play music while scrolling?</span>
        <button style={{
          width: 36, height: 36, borderRadius: "50%",
          background: "#00d4a0", border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg viewBox="0 0 24 24" fill="#040d0b" width="14" height="14">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </button>
      </div> */}

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
    </section>
  );
}