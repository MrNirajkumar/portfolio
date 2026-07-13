export default function About() {
  const stats = [
    { label: "Experience", value: "Fresher" },
    { label: "Specialty", value: "Java Developer" },
    { label: "Focus", value: " java Full Stack development" },
  ];

return (
  <section
    id="about"
    style={{
      minHeight: "100vh",
      background: "#040d0b",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "80px 8%",
      position: "relative",
      overflow: "hidden",
      fontFamily: "'Segoe UI', sans-serif",
      color: "#ffffff",
    }}
  >
      
      {/* Background glow */}
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: "50%", height: "100%",
        background: "radial-gradient(ellipse at 85% 50%, rgba(0,180,120,0.13) 0%, transparent 65%)",
      }} />
      <div style={{
        position: "absolute", bottom: 0, left: 0,
        width: "40%", height: "50%",
        background: "radial-gradient(ellipse at 10% 90%, rgba(0,120,80,0.08) 0%, transparent 60%)",
      }} />

      {/* Stars */}
      {[
        { top: "10%", left: "5%", size: 2.5, op: 0.4 },
        { top: "30%", left: "48%", size: 2, op: 0.3 },
        { top: "75%", left: "20%", size: 3, op: 0.45 },
        { top: "60%", left: "60%", size: 2, op: 0.25 },
        { top: "15%", left: "70%", size: 2.5, op: 0.3 },
      ].map((s, i) => (
        <div key={i} style={{
          position: "absolute",
          top: s.top,
          left: s.left,
          width: s.size,
          height: s.size,
          borderRadius: "50%",
          background: "#00d4a0",
          opacity: s.op,
        }} />
      ))}

      <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", zIndex: 1 }}>

        {/* Profile row */}
        <div style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "clamp(24px, 4vw, 60px)",
          marginBottom: 60,
          flexWrap: "wrap",
        }}>

          {/* Avatar */}
          <div style={{
            width: "clamp(180px, 22vw, 260px)",
            aspectRatio: "1 / 1.1",
            borderRadius: 18,
            border: "1.5px solid rgba(0,212,160,0.18)",
            overflow: "hidden",
            position: "relative",
          }}>
            <img
              src="/Niraj.png"
              alt="Niraj Kumar"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />

            {/* Overlay glow */}
            <div style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "35%",
              background: "linear-gradient(to top, rgba(0,212,160,0.12), transparent)",
            }} />
          </div>

          {/* Info */}
          <div style={{ flex: 1, minWidth: 260 }}>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 46px)",
              fontWeight: 800,
              color: "#00d4a0",
              margin: "0 0 6px",
            }}>
              Niraj Kumar
            </h2>

            <p style={{
              fontSize: "clamp(15px, 1.6vw, 19px)",
              fontWeight: 700,
              marginBottom: 18,
            }}>
              Java full Stack Developer
            </p>

            <p style={{
              fontSize: "clamp(13px, 1.3vw, 16px)",
              color: "#8fa89f",
              lineHeight: 1.7,
              marginBottom: 28,
            }}>
              I build scalable full-stack web applications using Java, Spring Boot, React.js,
              and MySQL, with a focus on clean code, responsive UI, and high performance.

            </p>

            {/* Stats */}
            <div style={{
              display: "flex",
              gap: 14,
              flexWrap: "wrap",
              marginBottom: 32,
            }}>
              {stats.map((s) => (
                <div key={s.label} style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 12,
                  padding: "14px 24px",
                  minWidth: 130,
                }}>
                  <p style={{ fontSize: 13, color: "#8fa89f", margin: 0 }}>
                    {s.label}
                  </p>
                  <p style={{ fontWeight: 700, margin: 0 }}>
                    {s.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div style={{ display: "flex", gap: 14 }}>
              <a href="#projects" style={{
                background: "#fff",
                color: "#000",
                padding: "12px 28px",
                borderRadius: 8,
                fontWeight: 700,
                textDecoration: "none",
              }}>
                View Projects
              </a>

              <a href="#contact" style={{
                background: "transparent",
                border: "1px solid #fff",
                padding: "12px 28px",
                borderRadius: 8,
                color: "#fff",
                textDecoration: "none",
              }}>
                Contact
              </a>
            </div>
          </div>
        </div>

        {/* About */}
        <h3 style={{ fontSize: 28, marginBottom: 16 }}>About Me</h3>
        <p style={{ color: "#cdd8d4", lineHeight: 1.7 }}>
          I'm a Computer Science student and Java Full-Stack Developer specializing in
         Spring Boot, React.js, and MySQL.
        </p>
        <p>
          I enjoy building scalable, user-focused web applications with clean code,
          responsive interfaces, and secure backend systems.
          <p>
            I'm continuously improving my skills in software development and modern web technologies.
        </p>
          </p>
      </div>
    </section>
  );
}