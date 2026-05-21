import { useState, useEffect, useRef } from "react";

const SKILLS_DICE = [
  { face: 1, label: "Java", icon: "☕", dots: [[50, 50]] },
  { face: 2, label: "React JS", icon: "⚛", dots: [[25, 25], [75, 75]] },
  { face: 3, label: "Spring Boot", icon: "🍃", dots: [[25, 25], [50, 50], [75, 75]] },
  { face: 4, label: "MongoDB", icon: "🍃", dots: [[25, 25], [75, 25], [25, 75], [75, 75]] },
  { face: 5, label: "SQL", icon: "🗄", dots: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]] },
  { face: 6, label: "Docker", icon: "🐳", dots: [[25, 20], [75, 20], [25, 50], [75, 50], [25, 80], [75, 80]] },
];

const ALL_SKILLS = [
  { category: "Front-End", items: ["HTML", "CSS", "JavaScript"] },
  { category: "Frameworks", items: ["React JS", "SpringBoot"] },
  { category: "Back-End", items: ["Java", "C"] },
  { category: "Database", items: ["SQL", "MongoDB"] },
  { category: "Tools", items: ["Git & GitHub", "Docker", "Postman", "IntelliJ IDEA", "VS Code"] },
  { category: "Core CS", items: ["DSA (Java)", "OOPs"] },
];

const PROJECTS = [
  {
    title: "Nuts Purchasing Website",
    tech: ["HTML", "CSS", "JavaScript"],
    desc: "An online nuts purchasing platform enabling users to browse products, manage carts, and place orders securely with streamlined product management and order processing.",
    icon: "🌰",
  },
  {
    title: "Calculator App",
    tech: ["Kotlin", "XML", "Android"],
    desc: "An Android calculator application with basic arithmetic operations, a clean intuitive UI, accurate calculations, smooth user interaction, and efficient input handling.",
    icon: "🧮",
  },
];

function DiceFace({ skill }) {
  const [rolling, setRolling] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleClick = () => {
    setRolling(true);
    setTimeout(() => setRolling(false), 600);
  };

  return (
    <div
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 90,
        height: 90,
        background: hovered ? "#111" : "#fff",
        border: "2px solid #111",
        borderRadius: 14,
        position: "relative",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        transition: "all 0.25s cubic-bezier(.4,2,.6,1)",
        transform: rolling
          ? "rotate(360deg) scale(1.15)"
          : hovered
          ? "translateY(-6px) scale(1.07)"
          : "none",
        boxShadow: hovered
          ? "6px 6px 0 #111"
          : "3px 3px 0 #aaa",
        userSelect: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0, bottom: 0,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gridTemplateRows: "1fr 1fr 1fr",
          padding: 8,
          gap: 2,
        }}
      >
        {skill.dots.map((dot, i) => (
          <div
            key={i}
            style={{
              gridColumn: Math.ceil(dot[0] / 33.4),
              gridRow: Math.ceil(dot[1] / 33.4),
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: hovered ? "#fff" : "#111",
              justifySelf: "center",
              alignSelf: "center",
              transition: "background 0.25s",
            }}
          />
        ))}
      </div>
      <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: 0.5, color: hovered ? "#fff" : "#111", position: "absolute", bottom: 7, transition: "color 0.25s", fontFamily: "monospace" }}>
        {skill.label}
      </span>
    </div>
  );
}

function Navbar({ active, setActive }) {
  const [scrolled, setScrolled] = useState(false);
  const navItems = ["Home", "Skills", "Projects", "Workshop", "Contact"];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled
          ? "rgba(10,10,10,0.96)"
          : "linear-gradient(180deg,#0a0a0a 0%,rgba(10,10,10,0.85) 70%,transparent 100%)",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none",
        padding: "14px 5%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        transition: "all 0.4s ease",
        fontFamily: "'Courier New', Courier, monospace",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 36, height: 36, border: "2px solid #fff",
          borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 900, fontSize: 16, color: "#fff", letterSpacing: -1,
          background: "transparent",
        }}>DK</div>
        <span style={{ color: "#fff", fontWeight: 700, fontSize: 15, letterSpacing: 1 }}>
          DHANEESH
        </span>
      </div>

      <div style={{ display: "flex", gap: 6 }}>
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setActive(item)}
            style={{
              color: active === item ? "#000" : "#ccc",
              background: active === item ? "#fff" : "transparent",
              textDecoration: "none",
              padding: "6px 14px",
              borderRadius: 6,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: 1,
              transition: "all 0.2s ease",
              border: "1px solid",
              borderColor: active === item ? "#fff" : "transparent",
            }}
          >
            {item.toUpperCase()}
          </a>
        ))}
      </div>
    </nav>
  );
}

function HeroSection() {
  const [typed, setTyped] = useState("");
  const text = "Aspiring Software Developer";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        background: "#0a0a0a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Courier New', Courier, monospace",
      }}
    >
      {/* grid lines bg */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        pointerEvents: "none",
      }} />

      {/* big decorative letter */}
      <div style={{
        position: "absolute", right: "5%", top: "50%",
        transform: "translateY(-50%)",
        fontSize: 320, fontWeight: 900, color: "rgba(255,255,255,0.03)",
        lineHeight: 1, userSelect: "none", pointerEvents: "none",
        letterSpacing: -20,
      }}>DK</div>

      <div style={{ textAlign: "center", position: "relative", zIndex: 2, padding: "0 20px" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
          <div style={{
            width: 100, height: 100, borderRadius: "50%",
            border: "3px solid #fff",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 40, fontWeight: 900, color: "#fff",
            letterSpacing: -2,
            background: "rgba(255,255,255,0.05)",
          }}>DM</div>
        </div>
        <h1 style={{
          color: "#fff", fontSize: "clamp(2.5rem, 6vw, 5rem)",
          fontWeight: 900, margin: 0, letterSpacing: -2,
          textTransform: "uppercase",
        }}>
          DHANEESHKUMAR M
        </h1>
        <p style={{
          color: "#888", fontSize: "clamp(0.85rem, 2vw, 1.1rem)",
          marginTop: 12, letterSpacing: 4, textTransform: "uppercase",
          minHeight: "1.5em",
        }}>
          {typed}<span style={{ animation: "blink 1s step-end infinite" }}>|</span>
        </p>
        <div style={{ marginTop: 32, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          {["MCA Pursuing", "Java Developer", "React Learner"].map((tag) => (
            <span key={tag} style={{
              border: "1px solid rgba(255,255,255,0.25)", color: "#ddd",
              padding: "6px 18px", borderRadius: 4,
              fontSize: 11, letterSpacing: 2, textTransform: "uppercase",
            }}>{tag}</span>
          ))}
        </div>
        <div style={{ marginTop: 40 }}>
          <a href="#skills" style={{
            display: "inline-block", padding: "12px 36px",
            background: "#fff", color: "#000",
            fontWeight: 700, fontSize: 12, letterSpacing: 2, textDecoration: "none",
            textTransform: "uppercase", borderRadius: 6,
            transition: "all 0.2s",
          }}>
            EXPLORE ↓
          </a>
        </div>
      </div>
      <style>{`@keyframes blink { 50% { opacity: 0; } }`}</style>
    </section>
  );
}

function SkillsSection() {
  return (
    <section
      id="skills"
      style={{
        background: "#f5f5f0",
        padding: "100px 5%",
        fontFamily: "'Courier New', Courier, monospace",
      }}
    >
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ marginBottom: 60, borderLeft: "4px solid #111", paddingLeft: 20 }}>
          <p style={{ color: "#888", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", margin: 0 }}>02 / SKILLS</p>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, color: "#111", margin: "8px 0 0", letterSpacing: -2 }}>
            TECH STACK
          </h2>
        </div>

        {/* Dice Section */}
        <div style={{ marginBottom: 60 }}>
          <p style={{ fontSize: 11, letterSpacing: 3, color: "#888", textTransform: "uppercase", marginBottom: 24 }}>
            — ROLL TO EXPLORE (click the dice!)
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {SKILLS_DICE.map((skill) => (
              <DiceFace key={skill.label} skill={skill} />
            ))}
          </div>
        </div>

        {/* Skill Categories Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 24,
        }}>
          {ALL_SKILLS.map((group) => (
            <div key={group.category} style={{
              background: "#fff",
              border: "1px solid #ddd",
              borderRadius: 12,
              padding: "20px 22px",
            }}>
              <p style={{
                fontSize: 10, letterSpacing: 3, color: "#888",
                textTransform: "uppercase", margin: "0 0 14px",
                borderBottom: "1px solid #eee", paddingBottom: 10,
              }}>{group.category}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {group.items.map((item) => (
                  <div key={item} style={{
                    display: "flex", alignItems: "center", gap: 8,
                  }}>
                    <div style={{ width: 6, height: 6, background: "#111", borderRadius: "50%", flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: "#222", fontWeight: 600 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills */}
        <div style={{ marginTop: 48 }}>
          <p style={{ fontSize: 11, letterSpacing: 3, color: "#888", textTransform: "uppercase", marginBottom: 20 }}>
            — SOFT SKILLS
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {["Analytical Thinking", "Problem Solving", "Attention to Detail", "Communication", "Critical Thinking", "Teamwork", "Time Management", "Adaptability"].map((s) => (
              <span key={s} style={{
                padding: "8px 18px", border: "1.5px solid #111",
                borderRadius: 30, fontSize: 12, color: "#111", fontWeight: 600,
                letterSpacing: 0.5, transition: "all 0.2s",
                cursor: "default",
              }}
                onMouseEnter={e => { e.target.style.background = "#111"; e.target.style.color = "#fff"; }}
                onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "#111"; }}
              >{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section
      id="projects"
      style={{
        background: "#111",
        padding: "100px 5%",
        fontFamily: "'Courier New', Courier, monospace",
      }}
    >
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ marginBottom: 60, borderLeft: "4px solid #fff", paddingLeft: 20 }}>
          <p style={{ color: "#555", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", margin: 0 }}>03 / PROJECTS</p>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, color: "#fff", margin: "8px 0 0", letterSpacing: -2 }}>
            BUILT THINGS
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 28 }}>
          {PROJECTS.map((p, i) => (
            <div
              key={p.title}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 16, padding: "32px 28px",
                position: "relative", overflow: "hidden",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
              }}
            >
              <div style={{ position: "absolute", top: 20, right: 20, fontSize: 32, opacity: 0.15 }}>{p.icon}</div>
              <div style={{
                width: 36, height: 36, border: "2px solid rgba(255,255,255,0.3)",
                borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, marginBottom: 20,
              }}>{p.icon}</div>
              <p style={{ color: "#555", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", margin: "0 0 8px" }}>
                PROJECT 0{i + 1}
              </p>
              <h3 style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 14px", letterSpacing: -0.5 }}>
                {p.title}
              </h3>
              <p style={{ color: "#888", fontSize: 13, lineHeight: 1.7, margin: "0 0 20px" }}>{p.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {p.tech.map((t) => (
                  <span key={t} style={{
                    background: "rgba(255,255,255,0.08)", color: "#ccc",
                    padding: "4px 12px", borderRadius: 4, fontSize: 11, letterSpacing: 1,
                  }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkshopSection() {
  return (
    <section
      id="workshop"
      style={{
        background: "#f5f5f0",
        padding: "100px 5%",
        fontFamily: "'Courier New', Courier, monospace",
      }}
    >
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ marginBottom: 60, borderLeft: "4px solid #111", paddingLeft: 20 }}>
          <p style={{ color: "#888", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", margin: 0 }}>04 / TRAINING</p>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, color: "#111", margin: "8px 0 0", letterSpacing: -2 }}>
            WORKSHOPS
          </h2>
        </div>
        <div style={{
          background: "#fff", border: "1px solid #ddd", borderRadius: 16,
          padding: "40px", display: "grid",
          gridTemplateColumns: "1fr 2fr", gap: 40,
        }}>
          <div>
            <div style={{
              width: 64, height: 64, background: "#111",
              borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 28, marginBottom: 20,
            }}>🔧</div>
            <p style={{ fontSize: 10, letterSpacing: 3, color: "#888", textTransform: "uppercase", margin: 0 }}>
              CONDUCTED AT
            </p>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111", margin: "6px 0 0" }}>
              Rathinam Technical Campus
            </h3>
          </div>
          <div>
            <p style={{ fontSize: 10, letterSpacing: 3, color: "#888", textTransform: "uppercase", margin: "0 0 20px" }}>
              MERN STACK WORKSHOP
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { label: "Stack", value: "MongoDB, Express.js, React.js, Node.js" },
                { label: "Built", value: "Basic full-stack web application" },
                { label: "Experience", value: "Frontend, backend, and database integration" },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 10, color: "#888", letterSpacing: 2, textTransform: "uppercase", minWidth: 80, paddingTop: 2 }}>{item.label}</span>
                  <span style={{ fontSize: 14, color: "#222", fontWeight: 600, flex: 1 }}>{item.value}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["MongoDB", "Express.js", "React.js", "Node.js"].map((t) => (
                <span key={t} style={{
                  background: "#f0f0f0", color: "#333", padding: "5px 14px",
                  borderRadius: 4, fontSize: 11, fontWeight: 700, letterSpacing: 1,
                }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Education */}
        <div style={{ marginTop: 48 }}>
          <p style={{ fontSize: 11, letterSpacing: 3, color: "#888", textTransform: "uppercase", marginBottom: 20 }}>
            — EDUCATION
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { degree: "Master of Computer Application", school: "Rathinam Technical Campus", cgpa: "8.2", status: "Pursuing" },
              { degree: "B.Sc. Mathematics", school: "APA College of Arts and Culture", cgpa: "7.52", status: "Completed" },
            ].map((edu) => (
              <div key={edu.degree} style={{
                background: "#fff", border: "1px solid #ddd", borderRadius: 12,
                padding: "22px 28px", display: "flex", justifyContent: "space-between", alignItems: "center",
                flexWrap: "wrap", gap: 12,
              }}>
                <div>
                  <h4 style={{ margin: 0, color: "#111", fontSize: 16, fontWeight: 700 }}>{edu.degree}</h4>
                  <p style={{ margin: "4px 0 0", color: "#666", fontSize: 12, letterSpacing: 1 }}>{edu.school}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 24, fontWeight: 900, color: "#111" }}>
                    {edu.cgpa} <span style={{ fontSize: 12, color: "#888", fontWeight: 400 }}>CGPA</span>
                  </div>
                  <span style={{
                    fontSize: 10, letterSpacing: 2, textTransform: "uppercase",
                    color: edu.status === "Pursuing" ? "#111" : "#888",
                    background: edu.status === "Pursuing" ? "#f0f0f0" : "transparent",
                    padding: edu.status === "Pursuing" ? "3px 10px" : 0,
                    borderRadius: 4,
                  }}>{edu.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section
      id="contact"
      style={{
        background: "#0a0a0a",
        padding: "100px 5% 60px",
        fontFamily: "'Courier New', Courier, monospace",
      }}
    >
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ marginBottom: 60, borderLeft: "4px solid #fff", paddingLeft: 20 }}>
          <p style={{ color: "#555", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", margin: 0 }}>05 / CONTACT</p>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, color: "#fff", margin: "8px 0 0", letterSpacing: -2 }}>
            GET IN TOUCH
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          {[
            { icon: "✉", label: "EMAIL", value: "kumardhaneesh53@gmail.com", href: "mailto:kumardhaneesh53@gmail.com" },
            { icon: "📞", label: "PHONE", value: "+91 9384228879", href: "tel:+919384228879" },
            { icon: "📍", label: "LOCATION", value: "Palani, Dindigul", href: null },
            { icon: "💼", label: "STATUS", value: "Open to Opportunities", href: null },
          ].map((c) => (
            <div key={c.label}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12, padding: "24px",
                transition: "all 0.3s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
              }}
            >
              <div style={{ fontSize: 22, marginBottom: 12 }}>{c.icon}</div>
              <p style={{ color: "#555", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", margin: "0 0 6px" }}>{c.label}</p>
              {c.href ? (
                <a href={c.href} style={{ color: "#ddd", fontSize: 14, fontWeight: 600, textDecoration: "none" }}
                  onMouseEnter={e => e.target.style.color = "#fff"}
                  onMouseLeave={e => e.target.style.color = "#ddd"}
                >{c.value}</a>
              ) : (
                <p style={{ color: "#ddd", fontSize: 14, fontWeight: 600, margin: 0 }}>{c.value}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VisitorCounter() {
  const [count, setCount] = useState(null);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    const incrementVisitor = async () => {
      try {
        const stored = await window.storage.get("portfolio_visitors");
        const current = stored ? parseInt(stored.value, 10) : 0;
        const newCount = current + 1;
        await window.storage.set("portfolio_visitors", String(newCount));
        setCount(newCount);
      } catch {
        setCount(1);
      }
    };
    incrementVisitor();
  }, []);

  return (
    <div
      style={{
        background: "#0a0a0a",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        padding: "40px 5%",
        fontFamily: "'Courier New', Courier, monospace",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 16,
      }}
    >
      <p style={{ color: "#444", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", margin: 0 }}>
        © 2025 DHANEESHKUMAR M — ALL RIGHTS RESERVED
      </p>
      <div style={{
        display: "flex", alignItems: "center", gap: 14,
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 8, padding: "10px 20px",
      }}>
        <div style={{
          width: 8, height: 8, borderRadius: "50%", background: "#4ade80",
          boxShadow: "0 0 6px #4ade80",
          animation: "pulse 2s infinite",
        }} />
        <span style={{ color: "#666", fontSize: 10, letterSpacing: 3, textTransform: "uppercase" }}>
          TOTAL VISITORS
        </span>
        <span style={{ color: "#fff", fontSize: 22, fontWeight: 900, letterSpacing: -1 }}>
          {count !== null ? count.toLocaleString() : "—"}
        </span>
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.4} }`}</style>
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("Home");

  return (
    <div style={{ fontFamily: "'Courier New', Courier, monospace" }}>
      <Navbar active={active} setActive={setActive} />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <WorkshopSection />
      <ContactSection />
      <VisitorCounter />
    </div>
  );
}
