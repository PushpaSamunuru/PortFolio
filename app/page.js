'use client';

import { useEffect, useState } from 'react';
import Certificates from './certificates';
import { documents, professionalTitle } from './profile';

const skillGroups = [
  { category: 'Languages & Development', skills: ['Python', 'SQL', 'TypeScript / JavaScript', 'C# / .NET', 'React / Angular'] },
  { category: 'AI & Machine Learning', skills: ['PyTorch / TensorFlow', 'Scikit-learn', 'NLP & Transformers', 'LLM Applications', 'FAISS / RAG'] },
  { category: 'Backend & Data', skills: ['FastAPI', 'REST APIs', 'MySQL / SQLite', 'Pandas', 'Supabase'] },
  { category: 'Cloud, Tools & Automation', skills: ['AWS', 'Docker', 'Git / GitHub', 'Streamlit', 'Workflow Automation'] },
];

const projects = [
  {
    title: 'CareGuard AI',
    description: 'Healthcare call-summary verification prototype combining deterministic rules and offline MiniLM retrieval with DeBERTa NLI. Batch review dashboards, evidence inspection, Docker and monitoring. On a 240-case developer-authored synthetic benchmark, hybrid verification achieved 81.25% accuracy, 94.17% recall and 0.834 F1; 138 automated tests passed. Not clinically validated.',
    stack: 'Python · FastAPI · PyTorch · Transformers · Docker · Prometheus · GitHub Actions',
    github: 'https://github.com/PushpaSamunuru/careguard-ai',
    release: 'https://github.com/PushpaSamunuru/careguard-ai/releases/tag/v1.0.0',
    demo: 'https://careguard-ai-3ibv.onrender.com/dashboard',
  },
  {
    title: 'PredictOps AI',
    description: 'Predictive maintenance and MLOps portfolio system with engineered sensor features, tuned model selection, MLflow experiment tracking, FastAPI inference, delayed-label feedback and feature/concept drift monitoring. On 1,200 held-out synthetic records, the selected model achieved 0.874 ROC-AUC and 0.611 average precision; 28 automated tests passed. Not validated for industrial decisions.',
    stack: 'Python · Scikit-learn · Pandas · MLflow · FastAPI · SQLite · Docker · GitHub Actions',
    github: 'https://github.com/PushpaSamunuru/PredictOps-AI',
    demo: 'https://predictops-ai-hyiv.onrender.com',
  },
  {
    title: 'DocuMind AI',

    description: 'Local-first PDF intelligence with FAISS or PostgreSQL/pgvector hybrid retrieval, MiniLM reranking, Redis caching and page citations. The hosted lightweight demo supports document retrieval; the full Gemma 3 / Ollama generation stack runs locally. Use non-sensitive demo documents.',
    stack: 'Python · Streamlit · Ollama · FAISS · pgvector · Redis',
    github: 'https://github.com/PushpaSamunuru/DocuMind-AI',
    demo: 'https://documind-ai-pc8o.onrender.com',
  },
  {
    title: 'ModelForge AI',
    description: 'Reproducible fine-tuning and inference optimization lab for a 135M-parameter language model. CPU LoRA improved accuracy from 16% to 34% on 100 held-out synthetic support tickets; dynamic INT8 reduced serialized model-state size by 53.9% with a quality trade-off. GPU QLoRA is implemented but not yet verified.',
    stack: 'Python · PyTorch · Hugging Face Transformers · PEFT · LoRA / QLoRA · ONNX · Docker',
    github: 'https://github.com/PushpaSamunuru/modelforge-ai',
    demo: 'https://modelforge-ai-y4wu.onrender.com',
  },
  {
    title: 'CarePilot AI',

    description: 'Healthcare operations demo for patient intake, AI-style summaries, follow-up workflows, PDF reports, and KPI dashboards.',
    stack: 'React · TypeScript · Tailwind CSS · jsPDF',
    github: 'https://github.com/PushpaSamunuru/carepilot-ai',
    demo: 'https://ai-carepilot.netlify.app/',
  },
  {
    title: 'AI Support Ticket Triage',

    description: 'NLP system that categorizes support tickets, predicts urgency, flags risky language, and displays confidence scores for human review.',
    stack: 'FastAPI · Transformers · SQLite · SQLAlchemy',
    github: 'https://github.com/PushpaSamunuru/ai-support-ticket-triage',
  },
  {
    title: 'Health Insights Agent',

    description: 'AI-powered app for extracting lab values from blood report PDFs and presenting easy-to-understand health summaries.',
    stack: 'Python · Streamlit · Groq · Supabase · FAISS',
    github: 'https://github.com/PushpaSamunuru/Health_Insights_Agent',
  },
];

const nav = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Certificates', '#certificates'],
  ['Contact', '#contact'],
];

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    if (!resumeOpen) return;
    const handleEscape = (event) => {
      if (event.key === 'Escape') setResumeOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [resumeOpen]);

  return (
    <main className="min-h-screen bg-[#0b0a16] text-slate-100">
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0a16]/95 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#home" className="text-xl font-bold tracking-tight text-white">PUSHPA<span className="text-violet-400">.</span></a>
          <div className="hidden items-center gap-4 text-sm md:flex lg:gap-8">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="text-slate-300 transition hover:text-violet-300">{label}</a>
            ))}
          </div>
          <button type="button" className="rounded-lg border border-white/20 px-3 py-2 text-sm md:hidden" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>Menu</button>
        </div>
        {menuOpen && (
          <div className="flex flex-col gap-4 border-t border-white/10 px-6 py-5 md:hidden">
            {nav.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="text-slate-200">{label}</a>
            ))}
          </div>
        )}
      </nav>

      <section id="home" className="flex min-h-[75vh] scroll-mt-24 items-center px-6 py-24">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_350px]">
          <div>
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.22em] text-violet-300">{professionalTitle}</p>
          <h1 className="mb-7 max-w-4xl text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
            Hi, I'm <span className="text-violet-300">Pushpa Samunuru.</span>
          </h1>
          <p className="mb-5 max-w-2xl text-xl leading-relaxed text-slate-200 sm:text-2xl">Building machine learning systems, generative AI applications, and agent workflows.</p>
          <p className="mb-9 max-w-2xl leading-8 text-slate-400">I use Python, APIs, and automation to turn AI prototypes into reliable applications.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="rounded-lg bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-500">Explore Projects</a>
            <a href="#contact" className="rounded-lg border border-violet-400/50 px-6 py-3 font-semibold text-violet-200 transition hover:bg-white/5">Contact Me</a>
            <div className="flex flex-col items-start gap-1">
              <button type="button" onClick={() => setResumeOpen(true)} className="rounded-lg border border-white/20 bg-white/5 px-6 py-3 font-semibold text-slate-200 transition hover:border-violet-400/50 hover:bg-white/10">
                Preview Resume
              </button>
            </div>
            <a href={documents.coverLetter.href} download={documents.coverLetter.filename} className="rounded-lg border border-white/20 bg-white/5 px-6 py-3 font-semibold text-slate-200 transition hover:border-violet-400/50 hover:bg-white/10">
              Download Cover Letter
            </a>
          </div>
          </div>
          <div className="mx-auto w-full max-w-[350px] lg:mx-0">
            <img src="/portfolio.jpg" alt="Pushpa Samunuru" className="w-full rounded-2xl border border-violet-400/20 object-cover shadow-[0_20px_70px_rgba(79,70,229,0.15)]" />
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 border-t border-white/10 bg-[#100e20] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-300">Introduction</p>
          <h2 className="mb-7 text-3xl font-bold sm:text-4xl">About Me</h2>
          <p className="max-w-3xl text-lg leading-9 text-slate-300">
            I'm an AI and machine learning engineer with a background in enterprise software, IT operations, and workflow automation. My work includes LLM-powered transcription and summarization, document intelligence, and support ticket classification. My current focus is generative AI and agentic AI, including tool integration and checks that flag unreliable AI outputs for human review.
          </p>
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 border-t border-white/10 bg-[#100e20] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-300">Professional Background</p>
          <h2 className="mb-9 text-3xl font-bold sm:text-4xl">Experience</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-white/10 bg-[#17142b] p-6">
              <p className="mb-2 text-sm font-medium text-violet-300">2026 – Present</p>
              <h3 className="text-xl font-semibold">IT Operations Lead</h3>
              <p className="mt-1 text-slate-300">MedBetterHealth</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">Support IT operations, workflow automation, and technology improvements for healthcare services.</p>
            </article>
            <article className="rounded-xl border border-white/10 bg-[#17142b] p-6">
              <p className="mb-2 text-sm font-medium text-violet-300">Dec 2022 – Oct 2024</p>
              <h3 className="text-xl font-semibold">Project Engineer</h3>
              <p className="mt-1 text-slate-300">Wipro</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">Built enterprise software features and automation using .NET, Angular, MySQL, and Python.</p>
            </article>
            <article className="rounded-xl border border-white/10 bg-[#17142b] p-6">
              <p className="mb-2 text-sm font-medium text-violet-300">Oct 2022 – Dec 2022</p>
              <h3 className="text-xl font-semibold">Automation Engineer Intern</h3>
              <p className="mt-1 text-slate-300">BayOne Solutions</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">Developed Python testing workflows and validated machine learning applications with edge-case testing.</p>
            </article>
            <article className="rounded-xl border border-white/10 bg-[#17142b] p-6">
              <p className="mb-2 text-sm font-medium text-violet-300">Mar 2022 – May 2022</p>
              <h3 className="text-xl font-semibold">Project Intern</h3>
              <p className="mt-1 text-slate-300">Wipro</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">Developed an Online VCD application using Java and J2EE.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="skills" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-300">Technologies</p>
          <h2 className="mb-9 text-3xl font-bold sm:text-4xl">Skills</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {skillGroups.map(group => (
              <div key={group.category} className="rounded-xl border border-white/10 bg-white/[0.035] p-6">
                <h3 className="mb-5 text-lg font-semibold text-violet-200">{group.category}</h3>
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map(skill => (
                    <span key={skill} className="rounded-md border border-white/10 bg-[#17142b] px-3 py-2 text-sm text-slate-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 border-y border-white/10 bg-[#100e20] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-300">Selected Work</p>
          <h2 className="mb-9 text-3xl font-bold sm:text-4xl">Projects</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map(project => (
              <article key={project.title} className="flex flex-col rounded-xl border border-white/10 bg-[#17142b] p-7">
                <h3 className="mb-4 text-xl font-semibold text-white">{project.title}</h3>
                <p className="mb-4 leading-7 text-slate-300">{project.description}</p>
                <p className="mb-6 text-sm text-violet-200">{project.stack}</p>
                <div className="mt-auto flex flex-wrap gap-3">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-violet-400/50 px-4 py-2 text-sm font-semibold text-violet-200 hover:bg-white/5">
                    View on GitHub ↗
                  </a>
                  {project.release && (
                    <a href={project.release} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-violet-400/50 px-4 py-2 text-sm font-semibold text-violet-200 hover:bg-white/5">
                      Release v1.0.0 ↗
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-500">
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-300">Academic Background</p>
          <h2 className="mb-9 text-3xl font-bold sm:text-4xl">Education</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-xl border border-white/10 bg-white/[0.035] p-7">
              <p className="mb-2 text-sm font-medium text-violet-300">2024 – 2026</p>
              <h3 className="text-xl font-semibold text-white">Master of Science in Computer Science</h3>
              <p className="mt-2 text-slate-200">Florida Atlantic University</p>
              <p className="mt-4 text-sm text-slate-400">GPA: 3.96 / 4.00 · Graduated 2026</p>
            </article>
            <article className="rounded-xl border border-white/10 bg-white/[0.035] p-7">
              <p className="mb-2 text-sm font-medium text-violet-300">Jun 2018 – Jul 2022</p>
              <h3 className="text-xl font-semibold text-white">Bachelor of Technology in Computer Science &amp; Engineering</h3>
              <p className="mt-2 text-slate-200">Jawaharlal Nehru Technological University, Anantapur (JNTUA)</p>
              <p className="mt-4 text-sm text-slate-400">CGPA: 8.2 / 10 · First Class with Distinction</p>
            </article>
          </div>
        </div>
      </section>

      <Certificates />

      <section id="contact" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-300">Get in Touch</p>
          <h2 className="mb-6 text-3xl font-bold sm:text-4xl">Let's Connect</h2>
          <p className="mb-6 max-w-xl leading-8 text-slate-400">Interested in collaborating or discussing an opportunity? I'd be happy to connect.</p>
          <a href="mailto:pushpasamunuru0901@gmail.com" className="break-all text-violet-300 hover:underline">pushpasamunuru0901@gmail.com</a>
          <div className="mt-7 flex gap-7">
            <a href="https://www.linkedin.com/in/s-pushpa" target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:text-violet-300">LinkedIn</a>
            <a href="https://github.com/PushpaSamunuru" target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:text-violet-300">GitHub</a>
          </div>
        </div>
      </section>

      {resumeOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) setResumeOpen(false); }}>
          <div role="dialog" aria-modal="true" aria-labelledby="resume-dialog-title" className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-violet-400/30 bg-[#100e20] shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
              <h2 id="resume-dialog-title" className="text-lg font-semibold text-white">Resume Preview</h2>
              <div className="flex items-center gap-3">
                <a href={documents.resume.href} download={documents.resume.filename} className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-500">
                  Download Resume
                </a>
                <button type="button" autoFocus onClick={() => setResumeOpen(false)} aria-label="Close resume preview" className="rounded-lg border border-white/20 px-3 py-2 text-sm text-slate-100 transition hover:bg-white/10">
                  Close ✕
                </button>
              </div>
            </div>
            <iframe src={`${documents.resume.href}#toolbar=0`} title="Pushpa Samunuru Resume PDF Preview" className="min-h-0 w-full flex-1 bg-white" />
            <p className="px-4 py-2 text-center text-xs text-slate-400">
              If the preview is unavailable in your browser, <a href={documents.resume.href} target="_blank" rel="noopener noreferrer" className="text-violet-300 underline">open the PDF in a new tab</a>.
            </p>
          </div>
        </div>
      )}

      <footer className="border-t border-white/10 px-6 py-7 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Pushpa Samunuru. All rights reserved.
      </footer>
    </main>
  );
}
