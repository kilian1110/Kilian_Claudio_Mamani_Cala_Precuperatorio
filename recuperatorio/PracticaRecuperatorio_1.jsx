import { useState } from "react";

const preguntas = [
  {
    id: 1,
    pregunta: "¿Qué fue lo que más te gustó de la materia?",
    respuesta:
      "Ver cómo una idea se convierte en algo real en el navegador con pocas líneas de código. Esa inmediatez del resultado es muy motivadora.",
    emoji: "✨",
    color: "#FF6B6B",
    bg: "#FFF0F0",
  },
  {
    id: 2,
    pregunta: "¿Qué tema consideras que fue el más importante que aprendiste?",
    respuesta:
      "React y los componentes. Aprender a dividir una interfaz en piezas reutilizables cambió completamente mi forma de programar.",
    emoji: "⚛️",
    color: "#4ECDC4",
    bg: "#F0FFFE",
  },
  {
    id: 3,
    pregunta: "¿Qué actividad o práctica recuerdas más y por qué?",
    respuesta:
      "La práctica de construir una página responsive desde cero. Fue donde todo encajó: HTML, CSS con flexbox y lógica en JavaScript al mismo tiempo.",
    emoji: "🏗️",
    color: "#A29BFE",
    bg: "#F5F0FF",
  },
  {
    id: 4,
    pregunta:
      "¿Hubo algún tema que al principio te pareció complicado y luego lograste comprender?",
    respuesta:
      "El manejo del DOM con JavaScript. Al principio no entendía cómo el script interactuaba con el HTML, pero con práctica se volvió algo natural.",
    emoji: "🧩",
    color: "#FD9644",
    bg: "#FFF5EE",
  },
  {
    id: 5,
    pregunta:
      "¿Qué fue lo que más te llamó la atención durante el desarrollo de la materia?",
    respuesta:
      "Lo rápido que evoluciona el mundo web. Cada semana había algo nuevo, lo que me enseñó que en esta carrera siempre hay que seguir aprendiendo.",
    emoji: "🚀",
    color: "#26de81",
    bg: "#F0FFF7",
  },
  {
    id: 6,
    pregunta:
      "Menciona tres conocimientos o habilidades que adquiriste este semestre.",
    respuesta:
      "1. Estructurar proyectos web separando HTML, CSS y JS correctamente.\n2. Leer documentación técnica y resolver problemas de forma autónoma.\n3. Usar Git para versionar el código.",
    emoji: "🎯",
    color: "#fc5c65",
    bg: "#FFF0F2",
  },
  {
    id: 7,
    pregunta:
      "Imagina que han pasado 4 años y ya eres Ingeniero(a) de Sistemas. ¿Cómo te ves?",
    respuesta:
      "Trabajando en una empresa tech, con un portfolio sólido, colaborando en equipo y aplicando buenas prácticas de desarrollo en proyectos reales.",
    emoji: "👨‍💻",
    color: "#2d98da",
    bg: "#EFF8FF",
  },
  {
    id: 8,
    pregunta:
      "¿De qué manera utilizarás lo aprendido en tu futuro profesional? Y en una sola palabra, ¿cómo describes esta materia?",
    respuesta:
      "Usaré la base de pensamiento estructurado y construcción de interfaces en cualquier proyecto digital. Una sola palabra: TRANSFORMADORA.",
    emoji: "💡",
    color: "#f7b731",
    bg: "#FFFCEE",
  },
  {
    id: 9,
    pregunta:
      "¿Qué mensaje o recomendación le darías a los futuros estudiantes que cursen esta materia?",
    respuesta:
      "Que practiquen todos los días, que no copien código sin entenderlo, y que construyan cosas que les apasionen. Los errores son parte del proceso.",
    emoji: "📣",
    color: "#a55eea",
    bg: "#F9F0FF",
  },
];

function TarjetaPregunta({ item, index, activa, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        cursor: "pointer",
        borderRadius: "20px",
        border: `2.5px solid ${activa ? item.color : "#e8e8e8"}`,
        background: activa ? item.bg : "#fff",
        padding: "1.5rem",
        transition: "all 0.25s ease",
        transform: activa ? "scale(1.01)" : "scale(1)",
        boxShadow: activa
          ? `0 8px 30px ${item.color}33`
          : "0 2px 8px rgba(0,0,0,0.06)",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
        <div
          style={{
            fontSize: "2rem",
            lineHeight: 1,
            minWidth: "2.5rem",
            textAlign: "center",
          }}
        >
          {item.emoji}
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: item.color,
              marginBottom: "0.35rem",
              textTransform: "uppercase",
            }}
          >
            Pregunta {index + 1}
          </div>
          <p
            style={{
              fontSize: "15px",
              fontWeight: 600,
              color: "#1a1a2e",
              margin: 0,
              lineHeight: 1.5,
            }}
          >
            {item.pregunta}
          </p>
          {activa && (
            <div
              style={{
                marginTop: "1rem",
                padding: "1rem 1.25rem",
                background: "#fff",
                borderRadius: "12px",
                borderLeft: `4px solid ${item.color}`,
              }}
            >
              <p
                style={{
                  fontSize: "15px",
                  color: "#333",
                  lineHeight: 1.75,
                  margin: 0,
                }}
              >
                {item.respuesta}
              </p>
            </div>
          )}
        </div>
        <div
          style={{
            fontSize: "18px",
            color: activa ? item.color : "#ccc",
            transition: "transform 0.2s",
            transform: activa ? "rotate(90deg)" : "rotate(0deg)",
            marginTop: "2px",
          }}
        >
          ›
        </div>
      </div>
    </div>
  );
}

function HeroTag({ text, color }) {
  return (
    <span
      style={{
        display: "inline-block",
        background: color + "22",
        color: color,
        fontFamily: "monospace",
        fontSize: "13px",
        fontWeight: 700,
        padding: "4px 12px",
        borderRadius: "6px",
        margin: "4px",
      }}
    >
      {text}
    </span>
  );
}

export default function App() {
  const [activa, setActiva] = useState(0);

  const togglePregunta = (i) => {
    setActiva(activa === i ? null : i);
  };

  const completadas = preguntas.length;
  const colors = preguntas.map((p) => p.color);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8f9ff 0%, #fff0fb 50%, #f0fff8 100%)",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}
    >
      {/* Hero */}
      <header
        style={{
          padding: "4rem 1.5rem 3rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circles */}
        {[
          { top: "-40px", left: "-40px", size: 180, color: "#FF6B6B22" },
          { top: "20px", right: "-60px", size: 220, color: "#4ECDC422" },
          { bottom: "-60px", left: "30%", size: 160, color: "#A29BFE22" },
        ].map((c, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: c.size,
              height: c.size,
              borderRadius: "50%",
              background: c.color,
              top: c.top,
              left: c.left,
              right: c.right,
              bottom: c.bottom,
              pointerEvents: "none",
            }}
          />
        ))}

        <div style={{ position: "relative", maxWidth: "700px", margin: "0 auto" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "#fff",
              border: "1.5px solid #e0e0f0",
              borderRadius: "100px",
              padding: "6px 18px",
              fontSize: "13px",
              color: "#666",
              fontWeight: 500,
              marginBottom: "1.5rem",
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            }}
          >
            <span style={{ fontSize: "16px" }}>🎓</span>
            Práctica N — Recuperatorio
          </div>

          <h1
            style={{
              fontSize: "clamp(2rem, 6vw, 3.2rem)",
              fontWeight: 800,
              color: "#1a1a2e",
              lineHeight: 1.15,
              margin: "0 0 1rem",
              letterSpacing: "-0.02em",
            }}
          >
            Mi semestre en{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #FF6B6B, #A29BFE, #4ECDC4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Diseño y Programación Gráfica
            </span>
          </h1>

          <p
            style={{
              fontSize: "17px",
              color: "#555",
              maxWidth: "520px",
              margin: "0 auto 2rem",
              lineHeight: 1.7,
            }}
          >
            Una reflexión honesta sobre lo que aprendí, lo que me sorprendió y
            cómo esta materia cambió mi manera de ver la tecnología.
          </p>

          <div style={{ marginBottom: "1.5rem" }}>
            {["HTML", "CSS", "JavaScript", "React", "Git", "DOM", "APIs"].map((t, i) => (
              <HeroTag key={t} text={t} color={colors[i % colors.length]} />
            ))}
          </div>

          {/* Stats row */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "2rem",
              flexWrap: "wrap",
            }}
          >
            {[
              { val: completadas, label: "preguntas respondidas", color: "#FF6B6B" },
              { val: "3er semestre", label: "de aprendizaje intensivo", color: "#4ECDC4" },
              { val: "∞", label: "líneas de código escritas", color: "#A29BFE" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: "2rem",
                    fontWeight: 800,
                    color: s.color,
                    lineHeight: 1,
                  }}
                >
                  {s.val}
                </div>
                <div style={{ fontSize: "12px", color: "#888", marginTop: "4px" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Questions */}
      <main
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          padding: "0 1.25rem 5rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "1.75rem",
          }}
        >
          <div
            style={{
              height: "3px",
              flex: 1,
              background: "linear-gradient(90deg, #FF6B6B, #A29BFE, #4ECDC4)",
              borderRadius: "2px",
            }}
          />
          <span style={{ fontSize: "13px", color: "#888", fontWeight: 600, whiteSpace: "nowrap" }}>
            Toca cada pregunta para leer la respuesta
          </span>
          <div
            style={{
              height: "3px",
              flex: 1,
              background: "linear-gradient(90deg, #4ECDC4, #A29BFE, #FF6B6B)",
              borderRadius: "2px",
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {preguntas.map((item, i) => (
            <TarjetaPregunta
              key={item.id}
              item={item}
              index={i}
              activa={activa === i}
              onClick={() => togglePregunta(i)}
            />
          ))}
        </div>

        {/* Footer message */}
        <div
          style={{
            marginTop: "3rem",
            padding: "2rem",
            background: "linear-gradient(135deg, #1a1a2e, #2d2d5e)",
            borderRadius: "24px",
            textAlign: "center",
            color: "#fff",
          }}
        >
          <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🌐</div>
          <h2 style={{ fontSize: "1.4rem", fontWeight: 700, margin: "0 0 0.5rem" }}>
            El mejor código es el que aún no has escrito
          </h2>
          <p style={{ fontSize: "14px", color: "#aab4d4", lineHeight: 1.7, margin: 0 }}>
            Esta materia fue el punto de partida. El camino hacia adelante es infinito
            y emocionante. Gracias por enseñarme a construir el web del futuro.
          </p>
          <div style={{ marginTop: "1.25rem", display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap" }}>
            {["#seguiraprendiendo", "#programacionweb", "#futurodesarrollador"].map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: "12px",
                  background: "rgba(255,255,255,0.1)",
                  color: "#c8d4ff",
                  padding: "4px 12px",
                  borderRadius: "100px",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
