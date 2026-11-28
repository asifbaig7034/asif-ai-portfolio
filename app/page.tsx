"use client";

import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, BrainCircuit, Github, Linkedin, Mail, Menu,
  Code2, Cpu, Eye, Workflow, Database, Rocket, ExternalLink, Download,
  Layers3, Sparkles, Globe2, ChevronUp
} from "lucide-react";
import { useState } from "react";

const projects = [
  {
    number: "01",
    title: "ShopSync AI",
    type: "Multi-agent AI platform",
    description:
      "Building a multi-agent e-commerce platform with LangGraph and CrewAI for social content, customer conversations, market research, inventory, shipping, and finance workflows, with RAG-grounded responses.",
    tags: ["LangGraph", "AI Agents", "React", "Node.js", "MongoDB"],
    icon: Workflow,
    accent: "violet",
    status: "Final-year project",
    link: "https://github.com/asifbaig7034/ShopSyncAI",
  },
  {
    number: "02",
    title: "Enterprise AI Assistant",
    type: "RAG & enterprise knowledge assistant",
    description:
      "A tool-calling RAG assistant using intent routing, Gemini embeddings, Qdrant semantic retrieval, and FastAPI. Includes prompt-injection protection, guardrails, structured outputs, authorization, and abstention handling.",
    tags: ["Python", "RAG", "Qdrant", "FastAPI", "LLMs"],
    icon: BrainCircuit,
    accent: "green",
    status: "AI project",
    link: "https://github.com/asifbaig7034/Enterprise-AI-Assistant",
  },
  {
    number: "03",
    title: "RAG-Based Chatbot",
    type: "Generative AI",
    description:
      "A retrieval-augmented chatbot repository exploring question answering grounded in retrieved context.",
    tags: ["Python", "RAG", "LLMs", "Chatbot"],
    icon: Sparkles,
    accent: "cyan",
    status: "GenAI project",
    link: "https://github.com/asifbaig7034/RAG_BASED_CHATBOT",
  },
  {
    number: "04",
    title: "Customer Churn Prediction",
    type: "Predictive machine learning",
    description:
      "An end-to-end churn prediction pipeline covering data profiling, feature engineering, anomaly detection, and model evaluation with F1, ROC-AUC, precision, and recall.",
    tags: ["Python", "Pandas", "Scikit-learn", "Classification"],
    icon: Database,
    accent: "pink",
    status: "ML project",
    link: "https://github.com/asifbaig7034/Customer-Churn-prediction-system",
  },
  {
    number: "05",
    title: "Politician Face Classifier CNN",
    type: "Computer vision",
    description:
      "A CNN-based image-classification repository focused on classifying politician face images.",
    tags: ["CNN", "Deep Learning", "Computer Vision", "Python"],
    icon: Eye,
    accent: "cyan",
    status: "CV project",
    link: "https://github.com/Dahi-7/politican-face-classifier-cnn",
  },
  {
    number: "06",
    title: "Real-Time Market Predictor",
    type: "Prediction & data analysis",
    description:
      "A market-prediction project exploring data-driven analysis and predictive modelling for market-related signals.",
    tags: ["Python", "Prediction", "Data Analysis"],
    icon: Database,
    accent: "green",
    status: "ML project",
    link: "https://github.com/Dahi-7/realtime-market-predictor",
  },
  {
    number: "07",
    title: "Review Analysis",
    type: "Natural language processing",
    description:
      "A text-analysis repository focused on extracting useful insights from written customer or product reviews.",
    tags: ["NLP", "Text Analysis", "Python"],
    icon: Layers3,
    accent: "pink",
    status: "NLP project",
    link: "https://github.com/asifbaig7034/Review_Analysis",
  },
  {
    number: "08",
    title: "Emotion from Speech",
    type: "Audio AI",
    description:
      "A speech-based emotion-recognition project exploring audio features and machine-learning approaches for emotion classification.",
    tags: ["Speech Processing", "Audio", "Classification", "AI"],
    icon: Cpu,
    accent: "orange",
    status: "AI project",
    link: "https://github.com/asifbaig7034/EMOTION-FROM-SPEECH",
  },
  {
    number: "09",
    title: "EnergyCast AI",
    type: "AI & forecasting",
    description:
      "An AI project repository in the energy domain. See the source repository for its exact forecasting scope and implementation.",
    tags: ["AI", "Python", "Energy"],
    icon: Sparkles,
    accent: "orange",
    status: "AI project",
    link: "https://github.com/asifbaig7034/EnergyCast-AI",
  },
  {
    number: "10",
    title: "Placental Vessel Segmentation",
    type: "Medical computer vision",
    description:
      "Deep-learning segmentation of placental vessels in fetoscopic images. The U-Net + ResNet34 experiment achieved 0.7922 best validation Dice and 0.7713 Dice on the official test set.",
    tags: ["PyTorch", "U-Net", "ResNet34", "OpenCV", "Segmentation"],
    icon: Eye,
    accent: "cyan",
    status: "Research project",
    link: "https://github.com/asifbaig7034",
  },
  {
    number: "11",
    title: "EdgeVib",
    type: "Edge AI & IoT",
    description:
      "A low-cost on-device machine-fault detection project using a 1D-CNN and ESP32, designed for real-time classification of machine operating conditions.",
    tags: ["1D-CNN", "ESP32", "MPU6050", "TinyML", "Edge AI"],
    icon: Cpu,
    accent: "orange",
    status: "Engineering project",
    link: "https://github.com/asifbaig7034",
  },
];

const skillGroups = [
  { title: "AI & Machine Learning", icon: BrainCircuit, items: ["Machine Learning", "Deep Learning", "PyTorch", "TensorFlow / Keras", "Scikit-learn", "Transformers"] },
  { title: "Generative AI", icon: Sparkles, items: ["RAG Pipelines", "LangGraph", "AI Agents", "Prompt Engineering", "LLM Integration", "Vector Search"] },
  { title: "Computer Vision", icon: Eye, items: ["OpenCV", "Image Segmentation", "Object Detection", "EfficientNet", "Image Processing"] },
  { title: "Engineering & Tools", icon: Code2, items: ["Python", "SQL", "FastAPI", "Docker", "MLflow", "Git / GitHub", "Pandas"] },
];

const nav = [
  ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["Contact", "#contact"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home"><span className="brand-mark">A.</span><span>ASIF<span className="brand-muted">BAIG</span></span></a>
          <div className="nav-links">{nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</div>
          <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowRight size={15} /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Menu /></button>
        </nav>
        {menuOpen && <div className="mobile-menu">{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</div>}
      </header>

      <section className="hero container" id="home">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <div className="eyebrow"><span className="pulse" /> OPEN TO OPPORTUNITIES <span className="eyebrow-line" /></div>
          <h1>Building the future<br />with <span className="gradient-text">intelligent AI.</span></h1>
          <p className="hero-sub">I&apos;m <strong>Muhammad Asif</strong>, an AI &amp; Machine Learning Engineer focused on turning complex ideas into useful, deployable products.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17} /></a>
            <a className="button button-ghost" href="/Muhammad_Asif_Resume.pdf" target="_blank" rel="noreferrer"><Download size={16} /> Download resume</a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/asifbaig7034" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href="https://www.linkedin.com/in/muhammad-asif-baig-2492b0381/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <span className="social-divider" /> <span>Pakistan · Available worldwide</span>
          </div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="core-card">
            <div className="core-top"><span className="window-dots"><i /><i /><i /></span><span className="core-label">ASIF_AI.EXE</span><span className="core-live">LIVE</span></div>
            <div className="brain-icon"><BrainCircuit size={72} strokeWidth={1.1} /></div>
            <div className="core-name">AI / ML ENGINEER</div>
            <div className="core-caption">From data to intelligence.</div>
            <div className="core-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            <div className="core-footer"><span>PYTHON</span><span>DEEP LEARNING</span><span>GENAI</span></div>
          </div>
          <div className="float-chip chip-one"><Sparkles size={15} /> Generative AI</div>
          <div className="float-chip chip-two"><Eye size={15} /> Computer Vision</div>
          <div className="float-chip chip-three"><Workflow size={15} /> AI Agents</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
      </section>

      <section className="ticker" aria-label="Areas of focus"><div className="ticker-track"><span>ARTIFICIAL INTELLIGENCE</span><b>✳</b><span>MACHINE LEARNING</span><b>✳</b><span>COMPUTER VISION</span><b>✳</b><span>GENERATIVE AI</span><b>✳</b><span>AI AGENTS</span><b>✳</b><span>ARTIFICIAL INTELLIGENCE</span></div></section>

      <section className="section container" id="about">
        <div className="section-kicker">01 / ABOUT ME</div>
        <div className="about-grid">
          <div><h2>Curious mind.<br /><span className="muted-heading">Builder mindset.</span></h2></div>
          <div className="about-copy"><p className="lead">I&apos;m an AI/ML student and aspiring engineer who enjoys building practical systems at the intersection of machine learning, computer vision, and generative AI.</p><p>My work spans deep-learning research, retrieval-augmented generation, multi-agent workflows, and edge AI. I care about more than model metrics: I aim to build solutions that are understandable, reliable, and ready to be used.</p><p>Currently pursuing my degree at FAST-NUCES, while growing through hands-on projects and an ML internship experience.</p><div className="about-facts"><div><strong>AI / ML</strong><span>Primary focus</span></div><div><strong>Research + Build</strong><span>My approach</span></div><div><strong>Worldwide</strong><span>Collaboration</span></div></div></div>
        </div>
      </section>

      <section className="section section-bordered" id="skills"><div className="container">
        <div className="section-kicker">02 / TECHNICAL TOOLKIT</div><div className="section-heading"><h2>Tools of the trade.</h2><p>A growing toolkit for designing, training, and deploying intelligent systems.</p></div>
        <div className="skills-grid">{skillGroups.map((group) => { const Icon = group.icon; return <article className="skill-card" key={group.title}><div className="skill-icon"><Icon size={21} /></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>; })}</div>
      </div></section>

      <section className="section container" id="projects">
        <div className="section-kicker">03 / SELECTED WORK</div><div className="section-heading projects-heading"><div><h2>Ideas into impact.</h2><p>Selected work across GenAI, machine learning, NLP, computer vision, audio AI, and edge systems. Explore the repositories for implementation details.</p></div><a className="text-link" href="https://github.com/asifbaig7034?tab=repositories" target="_blank" rel="noreferrer">Explore all GitHub repositories <ExternalLink size={15} /></a></div>
        <div className="projects-list">{projects.map((project) => { const Icon = project.icon; return <article className={`project-card accent-${project.accent}`} key={project.number}><div className="project-number">{project.number}</div><div className="project-symbol"><Icon size={27} strokeWidth={1.5} /></div><div className="project-main"><div className="project-type">{project.type} <span>·</span> {project.status}</div><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.title}`}><ArrowUpRightIcon /></a></article>; })}</div>
      </section>

      <section className="section section-bordered" id="experience"><div className="container">
        <div className="section-kicker">04 / EXPERIENCE & EDUCATION</div><div className="section-heading"><h2>Learning by doing.</h2><p>Building a strong foundation through education, internship experience, and independent projects.</p></div>
        <div className="timeline"><div className="timeline-item"><div className="timeline-date">EXPERIENCE</div><div className="timeline-dot" /><div><h3>Machine Learning Intern <span>· Progree</span></h3><p>Sep 2026 – Oct 2026. Implemented a CNN image-classification solution and developed regression and classification models using Python, Pandas, NumPy, scikit-learn, and TensorFlow/Keras.</p></div></div><div className="timeline-item"><div className="timeline-date">EXPERIENCE</div><div className="timeline-dot" /><div><h3>AI Engineer Intern <span>· Pulmonics Plus, USA · Remote</span></h3><p>Apr 2026 – May 2026. Validated 1,000+ medical records, built data-profiling checks, and configured backend components for a Label Studio annotation pipeline.</p></div></div><div className="timeline-item"><div className="timeline-date">EDUCATION</div><div className="timeline-dot" /><div><h3>BS Computer Science <span>· FAST-NUCES</span></h3><p>Expected June 2027. Coursework includes Machine Learning, Deep Learning, NLP, Data Engineering, Databases, Algorithms, and AI Search.</p></div></div></div>
      </div></section>

      <section className="contact-section container" id="contact"><div className="contact-panel"><div className="contact-glow" /><div className="section-kicker">05 / LET&apos;S CONNECT</div><h2>Have a problem<br />worth <span className="gradient-text">solving?</span></h2><p>I&apos;m open to AI/ML opportunities, freelance projects, and collaborations. Let&apos;s build something meaningful.</p><div className="contact-actions"><a className="button button-primary" href="mailto:asifbaig7034@gmail.com"><Mail size={16} /> Email me <ArrowRight size={16} /></a><a className="button button-ghost" href="/Muhammad_Asif_Resume.pdf" target="_blank" rel="noreferrer"><Download size={16} /> Download resume</a><a className="button button-ghost" href="https://www.linkedin.com/in/muhammad-asif-baig-2492b0381/" target="_blank" rel="noreferrer"><Linkedin size={16} /> Connect on LinkedIn</a></div><div className="contact-foot"><span><Globe2 size={14} /> Based in Pakistan · Working globally</span><a href="https://www.fiverr.com/users/asifbaig896/" target="_blank" rel="noreferrer">Fiverr profile <ExternalLink size={13} /></a></div></div></section>

      <footer className="footer container"><a className="brand" href="#home"><span className="brand-mark">A.</span><span>ASIF<span className="brand-muted">BAIG</span></span></a><span>Designed &amp; built with curiosity. © {new Date().getFullYear()} Muhammad Asif.</span><a href="#home" className="back-top">BACK TO TOP <ChevronUp size={14} /></a></footer>
    </main>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight size={19} />;
}
