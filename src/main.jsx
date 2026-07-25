import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Code2,
  Database,
  Download,
  ExternalLink,
  FileCheck2,
  FlaskConical,
  GraduationCap,
  Menu,
  Route,
  Target,
  X,
} from "lucide-react";
import { weeks, sources } from "./weeks";
import { WeekLab } from "./WeekLabs";
import "./styles.css";

function CodePanel({ language, code }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <article className="code-panel">
      <header>
        <span><Code2 size={18} />{language}</span>
        <button onClick={copy}>{copied ? "Copiado" : "Copiar"}</button>
      </header>
      <pre><code>{code}</code></pre>
    </article>
  );
}

function WeeklyQuiz({ quiz, week }) {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const score = quiz.reduce(
    (sum, item, index) => sum + (answers[index] === item.answer ? 1 : 0),
    0,
  );

  useEffect(() => {
    setAnswers({});
    setChecked(false);
  }, [week]);

  return (
    <section className="quiz">
      <div className="section-heading compact">
        <div>
          <span className="kicker">Comprobación semanal</span>
          <h3>Decisiones y fundamentos</h3>
        </div>
        {checked && <strong className="score">{score}/{quiz.length}</strong>}
      </div>
      <div className="quiz-grid">
        {quiz.map((item, index) => (
          <article className="quiz-item" key={item.question}>
            <p className="quiz-number">Pregunta {index + 1}</p>
            <h4>{item.question}</h4>
            <div className="options">
              {item.options.map((option, optionIndex) => (
                <label
                  className={
                    checked
                      ? optionIndex === item.answer
                        ? "correct"
                        : answers[index] === optionIndex
                          ? "incorrect"
                          : ""
                      : ""
                  }
                  key={option}
                >
                  <input
                    type="radio"
                    name={`q-${week}-${index}`}
                    checked={answers[index] === optionIndex}
                    onChange={() => {
                      setAnswers({ ...answers, [index]: optionIndex });
                      setChecked(false);
                    }}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            {checked && <p className="feedback">{item.feedback}</p>}
          </article>
        ))}
      </div>
      <button
        className="primary-button"
        onClick={() => setChecked(true)}
        disabled={Object.keys(answers).length !== quiz.length}
      >
        Verificar respuestas
      </button>
    </section>
  );
}

function Challenge({ challenge, index }) {
  const [response, setResponse] = useState("");
  const [feedback, setFeedback] = useState("");

  const review = () => {
    const normalized = response.toLowerCase();
    const covered = challenge.criteria.filter((term) =>
      normalized.includes(term.toLowerCase()),
    );
    if (response.trim().length < 80) {
      setFeedback("Amplía la respuesta: formula el procedimiento, la evidencia esperada y la decisión industrial.");
      return;
    }
    if (covered.length >= Math.ceil(challenge.criteria.length * 0.6)) {
      setFeedback("La respuesta cubre los criterios centrales. Revisa ahora supuestos, trazabilidad y límites antes de entregar.");
      return;
    }
    setFeedback(`La argumentación avanza, pero conviene incorporar: ${challenge.criteria.join(", ")}.`);
  };

  return (
    <article className="challenge-card">
      <span className="challenge-index">Reto {index + 1}</span>
      <h4>{challenge.title}</h4>
      <p>{challenge.prompt}</p>
      <textarea
        value={response}
        onChange={(event) => setResponse(event.target.value)}
        placeholder="Desarrolla aquí tu propuesta técnica y su interpretación profesional"
      />
      <div className="challenge-actions">
        <button onClick={review}>Solicitar retroalimentación</button>
        <span>{response.length} caracteres</span>
      </div>
      {feedback && <p className="feedback">{feedback}</p>}
      <details>
        <summary>Criterios de entrega</summary>
        <ul>{challenge.rubric.map((item) => <li key={item}>{item}</li>)}</ul>
      </details>
    </article>
  );
}

function WeekContent({ week, onPrevious, onNext }) {
  const sourceByWeek = {
    1: [5, 6],
    2: [0, 7],
    3: [0, 1],
    4: [0, 1],
    5: [0, 1],
    6: [0, 1, 2],
    7: [0, 7],
    8: [3, 4],
    9: [0, 1],
    10: [0, 6],
    11: [0, 1],
    12: [5, 6],
  };
  const weeklySources = sourceByWeek[week.number].map((index) => sources[index]);

  return (
    <article className="week-content" id="contenido-semanal">
      <header className="week-header">
        <div>
          <span className="week-label">Semana {week.number}</span>
          <h2>{week.title}</h2>
          <p>{week.summary}</p>
        </div>
        <div className="outcome">
          <Target size={22} />
          <div><span>Resultado de aprendizaje</span><p>{week.outcome}</p></div>
        </div>
      </header>

      <section className="theory">
        <div className="section-heading">
          <div>
            <span className="kicker">Fundamento técnico</span>
            <h3>{week.theoryTitle}</h3>
          </div>
        </div>
        {week.theory.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <div className="concept-grid">
          {week.concepts.map((concept) => (
            <article className="concept-card" key={concept.name}>
              <span>{concept.tag}</span>
              <h4>{concept.name}</h4>
              <p>{concept.explanation}</p>
              <div><strong>Aplicación industrial</strong>{concept.example}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="practice-notes">
        <article>
          <h3>Decisiones metodológicas</h3>
          <ul>{week.decisions.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <article>
          <h3>Errores que invalidan el análisis</h3>
          <ul>{week.errors.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <article>
          <h3>Controles de calidad</h3>
          <ul>{week.controls.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
      </section>

      <section className="lab-section">
        <div className="section-heading">
          <div>
            <span className="kicker">Laboratorio interactivo</span>
            <h3>{week.labTitle}</h3>
            <p>{week.labIntro}</p>
          </div>
          <FlaskConical size={34} />
        </div>
        <WeekLab week={week.number} />
      </section>

      <section>
        <div className="section-heading">
          <div>
            <span className="kicker">Implementación reproducible</span>
            <h3>Código específico de la semana</h3>
            <p>{week.codeIntro}</p>
          </div>
        </div>
        <div className="code-grid">
          <CodePanel language="Python" code={week.python} />
          <CodePanel language="RStudio" code={week.r} />
        </div>
      </section>

      <section className="dataset-section">
        <div>
          <span className="kicker">Archivos de trabajo</span>
          <h3>Datos para reproducir la práctica</h3>
          <p>{week.datasetNote}</p>
        </div>
        <div className="download-grid">
          {week.datasets.map((dataset) => (
            <a href={`/datasets/${dataset.file}`} download key={dataset.file}>
              <Download size={20} />
              <span><strong>{dataset.label}</strong><small>{dataset.description}</small></span>
            </a>
          ))}
        </div>
      </section>

      <section className="weekly-reading">
        <div>
          <span className="kicker">Sustento y profundización</span>
          <h3>Lecturas técnicas de la semana</h3>
          <p>Estas referencias documentan las funciones, formatos o repositorios utilizados en la unidad.</p>
        </div>
        <div>
          {weeklySources.map((source) => (
            <a href={source.url} target="_blank" rel="noreferrer" key={source.name}>
              <span>{source.type}</span>
              <strong>{source.name}</strong>
              <ExternalLink size={16} />
            </a>
          ))}
        </div>
      </section>

      <section>
        <div className="section-heading">
          <div>
            <span className="kicker">Resolución guiada</span>
            <h3>Tres ejercicios completos</h3>
            <p>Cada solución declara el problema, el procedimiento, el cálculo y la decisión que cambia.</p>
          </div>
        </div>
        <div className="solved-list">
          {week.solved.map((exercise, index) => (
            <details key={exercise.title} open={index === 0}>
              <summary><span>{index + 1}</span>{exercise.title}</summary>
              <div className="exercise-body">
                <p><strong>Situación:</strong> {exercise.problem}</p>
                <div className="steps">
                  {exercise.steps.map((step, stepIndex) => (
                    <div key={step}><span>{stepIndex + 1}</span><p>{step}</p></div>
                  ))}
                </div>
                <p className="result"><strong>Resultado:</strong> {exercise.result}</p>
                <p><strong>Interpretación:</strong> {exercise.interpretation}</p>
                <CodePanel language="Fragmento de solución" code={exercise.code} />
              </div>
            </details>
          ))}
        </div>
      </section>

      <section>
        <div className="section-heading">
          <div>
            <span className="kicker">Aplicación autónoma</span>
            <h3>Tres retos con retroalimentación</h3>
            <p>La retroalimentación automática orienta la revisión; la calidad final depende de la evidencia y la argumentación del estudiante.</p>
          </div>
        </div>
        <div className="challenge-grid">
          {week.challenges.map((challenge, index) => (
            <Challenge challenge={challenge} index={index} key={challenge.title} />
          ))}
        </div>
      </section>

      <WeeklyQuiz quiz={week.quiz} week={week.number} />

      <footer className="week-navigation">
        <button onClick={onPrevious} disabled={week.number === 1}><ArrowLeft /> Semana anterior</button>
        <span>{week.number} de 12</span>
        <button onClick={onNext} disabled={week.number === 12}>Siguiente semana <ArrowRight /></button>
      </footer>
    </article>
  );
}

function App() {
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const week = useMemo(() => weeks[selectedWeek - 1], [selectedWeek]);

  const chooseWeek = (number) => {
    setSelectedWeek(number);
    setMenuOpen(false);
    window.setTimeout(() => {
      document.querySelector("#contenido-semanal")?.scrollIntoView({ behavior: "smooth" });
    }, 30);
  };

  return (
    <>
      <header className="topbar">
        <a href="#inicio" className="brand"><Database /> Ciencia de Datos</a>
        <nav>
          <a href="#contexto">Contexto</a>
          <a href="#ruta">Programa</a>
          <a href="#fuentes">Fuentes</a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Abrir programa"><Menu /></button>
      </header>

      <main id="inicio">
        <section className="hero">
          <div>
            <span className="kicker light">Programa de Ingeniería Industrial</span>
            <h1>Ciencia de Datos para decisiones industriales</h1>
            <p>Un recorrido de doce semanas para transformar registros operativos en evidencia reproducible, interpretar resultados con criterio profesional y automatizar análisis en Python y RStudio.</p>
            <div className="hero-actions">
              <a href="#ruta">Explorar semanas <ArrowRight /></a>
              <a href="#contexto" className="secondary">Comprender el enfoque</a>
            </div>
          </div>
          <div className="hero-evidence" aria-label="Características del curso">
            <div><strong>12</strong><span>unidades diferenciadas</span></div>
            <div><strong>36</strong><span>ejercicios resueltos</span></div>
            <div><strong>36</strong><span>retos aplicados</span></div>
            <div><strong>6</strong><span>formatos de datos</span></div>
          </div>
        </section>

        <section className="course-context" id="contexto">
          <div className="section-heading">
            <div>
              <span className="kicker">Sentido profesional</span>
              <h2>Del dato registrado a la decisión defendible</h2>
            </div>
          </div>
          <div className="context-copy">
            <p>La ciencia de datos integra estadística, programación, administración de datos, visualización y conocimiento del dominio para estudiar fenómenos a partir de evidencia. Su producto no es únicamente un código o una gráfica: es una explicación trazable de qué ocurrió, por qué puede haber ocurrido, qué podría suceder y qué decisión conviene evaluar.</p>
            <p>En Ingeniería Industrial, la unidad de análisis puede ser una orden, una máquina, una ruta, un proveedor, un lote, un cliente, una jornada o un territorio. Definirla correctamente evita mezclar niveles de información y permite relacionar tiempos, costos, calidad, capacidad, inventario, servicio y riesgo. La utilidad aparece cuando la evidencia se conecta con restricciones reales del sistema.</p>
            <p>Un análisis profesional conserva el dato original, documenta sus transformaciones, comprueba calidad, declara supuestos y comunica incertidumbre. El criterio humano sigue siendo central: los resultados deben contrastarse con el proceso, la regulación, la experiencia operativa y los efectos sobre personas y organizaciones.</p>
          </div>
          <div className="discipline-grid">
            <article><Database /><h3>Gestión de datos</h3><p>Define fuentes, llaves, formatos, linaje, calidad, seguridad y reglas de actualización.</p></article>
            <article><Code2 /><h3>Computación</h3><p>Convierte procedimientos en código verificable, reutilizable y automatizable.</p></article>
            <article><BookOpen /><h3>Razonamiento analítico</h3><p>Relaciona preguntas, variables, medidas, comparaciones y límites de inferencia.</p></article>
            <article><Route /><h3>Conocimiento industrial</h3><p>Traduce resultados a decisiones sobre flujo, capacidad, costo, calidad y servicio.</p></article>
          </div>
          <div className="lifecycle">
            {["Pregunta", "Adquisición", "Preparación", "Análisis", "Comunicación", "Operación"].map((stage, index) => (
              <div key={stage}><span>{index + 1}</span><strong>{stage}</strong></div>
            ))}
          </div>
          <p className="lifecycle-note">El ciclo no es lineal. Una inconsistencia en el análisis puede obligar a redefinir la pregunta, corregir la captura o cambiar la unidad de análisis. Esta retroalimentación es parte del método, no un fracaso del proyecto.</p>
        </section>

        <section className="roadmap-section" id="ruta">
          <div className="section-heading">
            <div>
              <span className="kicker">Programa académico</span>
              <h2>Doce semanas, doce problemas técnicos</h2>
              <p>Selecciona una semana. El contenido, el laboratorio, los códigos, los ejercicios y la evaluación cambian completamente con la temática.</p>
            </div>
          </div>
          <div className="roadmap">
            {weeks.map((item) => (
              <button
                key={item.number}
                className={item.number === selectedWeek ? "active" : ""}
                onClick={() => chooseWeek(item.number)}
              >
                <span>S{item.number}</span>
                <strong>{item.shortTitle}</strong>
                <small>{item.focus}</small>
              </button>
            ))}
          </div>
        </section>

        <WeekContent
          week={week}
          onPrevious={() => chooseWeek(Math.max(1, selectedWeek - 1))}
          onNext={() => chooseWeek(Math.min(12, selectedWeek + 1))}
        />

        <section className="sources" id="fuentes">
          <div className="section-heading">
            <div>
              <span className="kicker light">Referencias</span>
              <h2>Documentación y repositorios abiertos</h2>
              <p>La base conceptual y los ejemplos técnicos se apoyan en documentación oficial y repositorios de datos abiertos. Los archivos didácticos incluidos conservan una ficha de procedencia y propósito.</p>
            </div>
          </div>
          <div className="source-grid">
            {sources.map((source) => (
              <a href={source.url} target="_blank" rel="noreferrer" key={source.name}>
                <span>{source.type}</span>
                <strong>{source.name}</strong>
                <p>{source.use}</p>
                <ExternalLink size={18} />
              </a>
            ))}
          </div>
        </section>
      </main>

      {menuOpen && (
        <div className="drawer-backdrop" onClick={() => setMenuOpen(false)}>
          <aside className="drawer" onClick={(event) => event.stopPropagation()}>
            <header><strong>Programa semanal</strong><button onClick={() => setMenuOpen(false)}><X /></button></header>
            {weeks.map((item) => (
              <button key={item.number} onClick={() => chooseWeek(item.number)}>
                <span>{item.number}</span><div><strong>{item.shortTitle}</strong><small>{item.focus}</small></div>
              </button>
            ))}
          </aside>
        </div>
      )}

      <footer className="site-footer">
        <GraduationCap />
        <p>Ciencia de Datos para Ingeniería Industrial · aprendizaje aplicado, reproducible y responsable</p>
        <span>12 semanas</span>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
