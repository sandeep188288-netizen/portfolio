import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, MeshDistortMaterial, OrbitControls, Stars } from '@react-three/drei';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Database,
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import './style.css';

/* ════════════════════════════════════════════════════════════════
   CONFIG — Real links & data preserved from original project
   ════════════════════════════════════════════════════════════════ */
const GITHUB = 'https://github.com/sandeep188288-netizen';
const LINKEDIN = 'https://www.linkedin.com/in/sandeep-kushwaha-266447379/';
const EMAIL = 'sandeep188288@gmail.com';
const LOCATION = 'Bhopal, India';

const ORBIT_TECHS = [
  // Inner Ring — Core Languages & DSA
  { name: 'Java', radius: 2.15, speed: 0.56, y: 0.25, color: '#38bdf8' },
  { name: 'Python', radius: 2.15, speed: 0.56, y: -0.25, color: '#22d3ee' },
  { name: 'SQL', radius: 2.15, speed: 0.56, y: 0.5, color: '#38bdf8' },
  { name: 'DSA', radius: 2.15, speed: 0.56, y: -0.5, color: '#22d3ee' },
  // Second Ring — AI / ML / GenAI
  { name: 'ML', radius: 2.85, speed: -0.42, y: 0.55, color: '#a78bfa' },
  { name: 'DL', radius: 2.85, speed: -0.42, y: -0.55, color: '#c084fc' },
  { name: 'NLP', radius: 2.85, speed: -0.42, y: 0.15, color: '#a78bfa' },
  { name: 'Generative AI', radius: 2.85, speed: -0.42, y: -0.15, color: '#c084fc' },
  { name: 'LangGraph', radius: 2.85, speed: -0.42, y: 0.85, color: '#8b5cf6' },
  { name: 'LangChain', radius: 2.85, speed: -0.42, y: -0.85, color: '#8b5cf6' },
  { name: 'Scikit-learn', radius: 2.85, speed: -0.42, y: 0.35, color: '#c084fc' },
  { name: 'XGBoost', radius: 2.85, speed: -0.42, y: -0.35, color: '#a78bfa' },
  // Third Ring — Data Science & Databases
  { name: 'NumPy', radius: 3.55, speed: 0.3, y: 0.45, color: '#22d3ee' },
  { name: 'Pandas', radius: 3.55, speed: 0.3, y: -0.45, color: '#38bdf8' },
  { name: 'Matplotlib', radius: 3.55, speed: 0.3, y: 0.1, color: '#22d3ee' },
  { name: 'Seaborn', radius: 3.55, speed: 0.3, y: -0.1, color: '#38bdf8' },
  { name: 'PostgreSQL', radius: 3.55, speed: 0.3, y: 0.78, color: '#38bdf8' },
  { name: 'Pinecone', radius: 3.55, speed: 0.3, y: -0.78, color: '#22d3ee' },
  { name: 'ChromaDB', radius: 3.55, speed: 0.3, y: 0.3, color: '#22d3ee' },
  { name: 'Neo4j', radius: 3.55, speed: 0.3, y: -0.3, color: '#38bdf8' },
  // Outer Ring — Backend, RAG & Tools
  { name: 'FastAPI', radius: 4.15, speed: -0.24, y: 0.35, color: '#a78bfa' },
  { name: 'Streamlit', radius: 4.15, speed: -0.24, y: -0.35, color: '#c084fc' },
  { name: 'Docker', radius: 4.15, speed: -0.24, y: 0.7, color: '#a78bfa' },
  { name: 'Git', radius: 4.15, speed: -0.24, y: -0.7, color: '#c084fc' },
  { name: 'GitHub', radius: 4.15, speed: -0.24, y: 0.0, color: '#8b5cf6' },
];

const HERO_ORBIT_LABELS = ORBIT_TECHS.map((t) => t.name);

const SKILLS = [
  {
    title: 'PROGRAMMING',
    icon: Code2,
    items: ['Java', 'Python', 'SQL', 'Data Structures & Algorithms'],
  },
  {
    title: 'AI & MACHINE LEARNING',
    icon: BrainCircuit,
    items: ['Machine Learning', 'Deep Learning', 'NLP', 'Generative AI', 'Scikit-learn', 'XGBoost'],
  },
  {
    title: 'DATA SCIENCE',
    icon: Database,
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
  },
  {
    title: 'BACKEND & TOOLS',
    icon: Terminal,
    items: ['FastAPI', 'Streamlit', 'PostgreSQL', 'Git', 'GitHub', 'Docker'],
  },
];

const PROJECTS = [
  {
    n: '01',
    title: 'TimeTrace AI',
    type: 'HYBRID RAG · GRAPHRAG',
    desc: 'A temporal research assistant combining semantic retrieval and knowledge graphs to explore historical Federal Reserve communications, compare policy periods and return traceable evidence.',
    stack: ['React', 'FastAPI', 'LangGraph', 'Pinecone', 'Neo4j', 'Qwen'],
    url: `${GITHUB}/TimeTraceAI`,
    featured: true,
  },
  {
    n: '02',
    title: 'Union Budget 2026–27 Research Desk',
    type: 'DOCUMENT RAG · VOICE AI',
    desc: 'A table-aware, voice-enabled RAG assistant for exploring 206 pages of official Union Budget documents with citation-grounded answers.',
    stack: ['LangGraph', 'ChromaDB', 'Groq', 'FastAPI', 'React'],
    url: `${GITHUB}/union_budget_rag`,
    featured: true,
  },
  {
    n: '03',
    title: 'Generative AI Chatbot',
    type: 'LLM · TOOL CALLING',
    desc: 'A conversational AI assistant with tool calling and web search for dynamic, context-aware responses.',
    stack: ['Python', 'LangChain', 'Groq', 'Tavily', 'Streamlit'],
    url: `${GITHUB}/chatbot1-genAI`,
    live: 'https://chatbot1-genai-x49e6xyrwosfyyhacsxeb6.streamlit.app/',
  },
  {
    n: '04',
    title: 'Fake Job Post Detector',
    type: 'NLP · MACHINE LEARNING',
    desc: 'Classifies job postings as genuine or potentially fraudulent using a trained ML pipeline, text features and structured job attributes.',
    stack: ['Python', 'XGBoost', 'Scikit-learn', 'FastAPI', 'Docker'],
    url: `${GITHUB}/Fake_job_predictor`,
    live: 'https://fake-job-predictor-qr31.onrender.com/',
  },
  {
    n: '05',
    title: 'Placement Prediction System',
    type: 'PREDICTIVE ML · WEB APP',
    desc: 'A machine-learning web application that predicts student placement outcomes from student-related information.',
    stack: ['Python', 'FastAPI', 'Pandas', 'NumPy', 'Joblib'],
    url: `${GITHUB}/ML_model-Placement_prediction-`,
    live: 'https://ml-model-placement-prediction-4.onrender.com/',
  },
  {
    n: '06',
    title: 'Quora Duplicate Question Detection',
    type: 'NLP · TEXT SIMILARITY',
    desc: 'An NLP project that identifies semantically similar questions through text preprocessing and feature engineering.',
    stack: ['Python', 'NLP', 'Scikit-learn', 'CountVectorizer'],
    url: `${GITHUB}/nlp_proj01`,
  },
];

const PROFILES = [
  { name: 'GitHub', handle: 'sandeep188288-netizen', url: GITHUB, icon: Github },
  { name: 'LinkedIn', handle: 'Sandeep Kushwaha', url: LINKEDIN, icon: Linkedin },
  { name: 'LeetCode', handle: 'Sandeep_kushwaha1107', url: 'https://leetcode.com/u/Sandeep_kushwaha1107/', icon: Code2 },
  { name: 'GeeksforGeeks', handle: 'sandeep1107', url: 'https://www.geeksforgeeks.org/profile/sandeep1107', icon: Globe },
  { name: 'Kaggle', handle: 'sandeepkushwaha11', url: 'https://www.kaggle.com/sandeepkushwaha11', icon: Sparkles },
  { name: 'HackerRank', handle: 'sandeep188288', url: 'https://www.hackerrank.com/profile/sandeep188288', icon: Terminal },
];

const TICKER_ITEMS = [
  'GENERATIVE AI',
  'MACHINE LEARNING',
  'DEEP LEARNING',
  'RAG SYSTEMS',
  'NLP',
  'JAVA & DSA',
  'REACT & FASTAPI',
];

/* ════════════════════════════════════════════════════════════════
   HELPERS — Interactive 3D Tilt Card
   ════════════════════════════════════════════════════════════════ */
function TiltCard({ className = '', children, ...props }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -8;
    const ry = ((x / rect.width) - 0.5) * 8;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = '';
  };

  return (
    <motion.div
      ref={ref}
      className={`tilt-card ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════════════
   PRELOADER
   ════════════════════════════════════════════════════════════════ */
function Preloader({ onDone }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 650;
    let raf;
    const tick = (now) => {
      const p = Math.min(100, Math.round(((now - start) / duration) * 100));
      setPct(p);
      if (p < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(onDone, 120);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  const r = 64;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;

  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
    >
      <div className="preloader-inner">
        <div className="preloader-ring-wrap">
          <svg className="preloader-svg" viewBox="0 0 150 150">
            <defs>
              <linearGradient id="preloaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            <circle className="preloader-track" cx="75" cy="75" r={r} />
            <circle
              className="preloader-progress"
              cx="75"
              cy="75"
              r={r}
              strokeDasharray={circ}
              strokeDashoffset={offset}
            />
          </svg>
          <span className="preloader-initials">SK</span>
        </div>
        <div className="preloader-meta">
          <span>INITIALIZING EXPERIENCE</span>
          <span className="preloader-pct">{pct}%</span>
        </div>
      </div>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════════════
   3D SCENE — Neural Core + Orbiting Tech Rings (properly inside Canvas)
   ════════════════════════════════════════════════════════════════ */
function NeuralCore() {
  const coreRef = useRef();
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();
  const ring4 = useRef();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.25;
      coreRef.current.rotation.x = Math.sin(t * 0.35) * 0.2;
    }
    if (ring1.current) ring1.current.rotation.z = t * 0.32;
    if (ring2.current) ring2.current.rotation.z = -t * 0.24;
    if (ring3.current) ring3.current.rotation.z = t * 0.18;
    if (ring4.current) ring4.current.rotation.z = -t * 0.14;
  });

  return (
    <group>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.5}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.1, 5]} />
          <MeshDistortMaterial
            color="#8b5cf6"
            emissive="#4c1d95"
            emissiveIntensity={0.65}
            roughness={0.18}
            metalness={0.78}
            distort={0.32}
            speed={2}
          />
        </mesh>
        <mesh scale={1.32}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.28} />
        </mesh>
      </Float>

      <mesh ref={ring1} rotation={[Math.PI / 2.2, 0.2, 0]}>
        <torusGeometry args={[2.15, 0.012, 16, 120]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.45} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 1.85, -0.35, 0]}>
        <torusGeometry args={[2.85, 0.012, 16, 120]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.45} />
      </mesh>
      <mesh ref={ring3} rotation={[Math.PI / 2.35, 0.42, 0]}>
        <torusGeometry args={[3.55, 0.01, 16, 120]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.38} />
      </mesh>
      <mesh ref={ring4} rotation={[Math.PI / 1.95, -0.2, 0]}>
        <torusGeometry args={[4.15, 0.01, 16, 120]} />
        <meshBasicMaterial color="#c084fc" transparent opacity={0.32} />
      </mesh>
    </group>
  );
}

function OrbitingTechNode({ tech, index, ringIndex, ringCount, isMobile }) {
  const ref = useRef();
  const baseAngle = useMemo(
    () => (ringIndex / Math.max(1, ringCount)) * Math.PI * 2,
    [ringIndex, ringCount],
  );

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime * tech.speed + baseAngle;
    ref.current.position.x = Math.cos(t) * tech.radius;
    ref.current.position.z = Math.sin(t) * tech.radius;
    ref.current.position.y = tech.y + Math.sin(clock.elapsedTime * 1.1 + index) * 0.14;
  });

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color={tech.color} />
      </mesh>
      <Html center distanceFactor={isMobile ? 14 : 10.5} style={{ pointerEvents: 'none' }}>
        <div
          className="orbit-3d-pill"
          style={{
            borderColor: tech.color,
            boxShadow: `0 0 12px ${tech.color}55`,
          }}
        >
          {tech.name}
        </div>
      </Html>
    </group>
  );
}

function TechOrbitScene({ isMobile }) {
  const positioned = useMemo(() => {
    const groups = new Map();
    ORBIT_TECHS.forEach((tech) => {
      const list = groups.get(tech.radius) || [];
      list.push(tech);
      groups.set(tech.radius, list);
    });
    const out = [];
    groups.forEach((list) => {
      list.forEach((tech, ringIndex) => {
        out.push({ tech, ringIndex, ringCount: list.length });
      });
    });
    return out;
  }, []);

  const cameraPos = isMobile ? [0, 2.4, 14.2] : [0, 1.8, 9.2];
  const fov = isMobile ? 48 : 44;

  return (
    <Canvas
      key={isMobile ? 'mobile-orbit' : 'desktop-orbit'}
      camera={{ position: cameraPos, fov }}
      dpr={[1, 1.5]}
      style={{ touchAction: 'pan-y' }}
    >
      <ambientLight intensity={1.1} />
      <pointLight position={[5, 5, 5]} intensity={35} color="#a78bfa" />
      <pointLight position={[-5, -3, 3]} intensity={25} color="#22d3ee" />
      <Suspense fallback={null}>
        <Stars radius={70} depth={35} count={isMobile ? 450 : 900} factor={2.8} saturation={0} fade />
        <NeuralCore />
        {positioned.map(({ tech, ringIndex, ringCount }, i) => (
          <OrbitingTechNode
            key={tech.name}
            tech={tech}
            index={i}
            ringIndex={ringIndex}
            ringCount={ringCount}
            isMobile={isMobile}
          />
        ))}
      </Suspense>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={isMobile ? 0.45 : 0.32}
      />
    </Canvas>
  );
}

/* ════════════════════════════════════════════════════════════════
   PORTRAIT WITH FALLBACK (loads /profile.jpg if user drops one in public/)
   ════════════════════════════════════════════════════════════════ */
function PortraitImage({ fallbackClass, children }) {
  const [hasPhoto, setHasPhoto] = useState(true);
  if (!hasPhoto) return <div className={fallbackClass}>{children}</div>;
  return (
    <img
      src="/profile.jpg"
      alt="Sandeep Kushwaha"
      className="portrait-img"
      onError={() => setHasPhoto(false)}
    />
  );
}

function FullscreenParticleHero({ ready }) {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  const [heroSrc, setHeroSrc] = useState('/profile-hero.jpg');
  const [phase, setPhase] = useState('forming'); // 'forming' -> 'revealed'
  const [cycleKey, setCycleKey] = useState(0);

  // Automatic repeating cycle: form photo + write name -> hold clear -> replay smoothly
  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => {
      setCycleKey((k) => k + 1);
    }, 9500);
    return () => clearTimeout(timer);
  }, [ready, cycleKey]);

  useEffect(() => {
    if (!ready) return;
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId;
    let alive = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = section.clientWidth || window.innerWidth;
    let H = section.clientHeight || window.innerHeight;
    const mouse = { x: -9999, y: -9999 };

    const img = new Image();
    img.src = heroSrc;

    let particles = [];
    let startTime = 0;

    const buildParticles = () => {
      W = section.clientWidth || window.innerWidth;
      H = section.clientHeight || window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!img.naturalWidth || !img.naturalHeight) return;

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const viewAspect = W / H;
      let drawW;
      let drawH;
      let offsetX;
      let offsetY;
      if (viewAspect > imgAspect) {
        drawW = W;
        drawH = W / imgAspect;
        offsetX = 0;
        offsetY = (H - drawH) * 0.18;
      } else {
        drawH = H;
        drawW = H * imgAspect;
        offsetX = (W - drawW) * 0.5;
        offsetY = 0;
      }

      const off = document.createElement('canvas');
      off.width = Math.max(1, Math.floor(W));
      off.height = Math.max(1, Math.floor(H));
      const offCtx = off.getContext('2d');
      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
      const data = offCtx.getImageData(0, 0, off.width, off.height).data;

      const step = Math.max(11, Math.round(Math.sqrt((W * H) / 3600)));
      const cx = W * 0.5;
      const cy = H * 0.42;
      const next = [];

      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          const i = (y * off.width + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          const angle = Math.atan2(y - cy, x - cx) + (Math.random() - 0.5) * 1.4;
          const radius = Math.max(W, H) * (0.42 + Math.random() * 0.65);
          const sx = cx + Math.cos(angle) * radius;
          const sy = cy + Math.sin(angle) * radius;
          const distRatio = Math.min(1, Math.hypot(x - cx, y - cy) / (Math.max(W, H) * 0.65));

          next.push({
            x: sx,
            y: sy,
            tx: x,
            ty: y,
            r,
            g,
            b,
            size: Math.max(1.8, Math.min(step * 0.46, 2 + luma * 3.6)),
            delay: distRatio * 0.55 + Math.random() * 0.35,
            swirl: (Math.random() - 0.5) * 1.0,
            spark: Math.random() < 0.055,
            phaseOffset: Math.random() * Math.PI * 2,
          });
        }
      }

      particles = next;
      startTime = performance.now();
      setPhase('forming');
    };

    const render = (now) => {
      if (!alive) return;
      const elapsed = (now - startTime) / 1000;
      ctx.clearRect(0, 0, W, H);

      if (elapsed > 2.0) {
        setPhase((prev) => (prev === 'revealed' ? prev : 'revealed'));
      }

      const globalFade = elapsed < 2.2 ? 1 : Math.max(0, 1 - (elapsed - 2.2) / 1.2);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const localT = Math.max(0, elapsed - p.delay);
        const progress = Math.min(1, localT / 1.55);
        const ease = 1 - Math.pow(1 - progress, 4);

        const swirlAmt = (1 - ease) * 140 * p.swirl;
        let px = p.x + (p.tx - p.x) * ease - Math.sin(ease * Math.PI) * swirlAmt;
        let py = p.y + (p.ty - p.y) * ease + Math.cos(ease * Math.PI) * swirlAmt * 0.5;

        const mdx = px - mouse.x;
        const mdy = py - mouse.y;
        const mDist = Math.hypot(mdx, mdy);
        if (mDist < 110 && mDist > 0.1) {
          const push = ((110 - mDist) / 110) * 28;
          px += (mdx / mDist) * push;
          py += (mdy / mDist) * push;
        }

        if (globalFade > 0.02) {
          const isCyan = i % 2 === 0;
          const nr = isCyan ? 34 : 167;
          const ng = isCyan ? 211 : 139;
          const nb = isCyan ? 238 : 250;
          const cr = Math.round(nr + (p.r - nr) * ease);
          const cg = Math.round(ng + (p.g - ng) * ease);
          const cb = Math.round(nb + (p.b - nb) * ease);
          const radius = p.size * (0.45 + 0.55 * ease);

          ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${Math.min(1, ease * 1.15) * globalFade})`;
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.spark) {
          const driftX = p.tx + Math.sin(elapsed * 0.8 + p.phaseOffset) * 22;
          const driftY = p.ty + Math.cos(elapsed * 0.65 + p.phaseOffset) * 22;
          const pulse = 0.3 + 0.45 * (0.5 + 0.5 * Math.sin(elapsed * 2.2 + p.phaseOffset));
          ctx.fillStyle =
            i % 3 === 0
              ? `rgba(34, 211, 238, ${pulse})`
              : `rgba(192, 132, 252, ${pulse})`;
          ctx.beginPath();
          ctx.arc(driftX, driftY, 2.0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    img.onload = () => {
      if (!alive) return;
      buildParticles();
      rafId = requestAnimationFrame(render);
    };
    img.onerror = () => {
      if (heroSrc !== '/profile.jpg') {
        setHeroSrc('/profile.jpg');
      }
    };

    const onMove = (e) => {
      const rect = section.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onResize = () => buildParticles();

    section.addEventListener('mousemove', onMove, { passive: true });
    section.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', onResize);

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      section.removeEventListener('mousemove', onMove);
      section.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', onResize);
    };
  }, [ready, heroSrc, cycleKey]);

  return (
    <section ref={sectionRef} className="hero-puzzle" id="home">
      <motion.div
        key={`photo-${cycleKey}`}
        className="hero-full-photo-wrap"
        initial={{ opacity: 0, scale: 1.07 }}
        animate={
          phase === 'revealed'
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 1.07 }
        }
        transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
      >
        <img
          src={heroSrc}
          alt="Sandeep Kushwaha"
          className="hero-full-photo"
        />
      </motion.div>

      <canvas ref={canvasRef} className="hero-particle-canvas" aria-hidden="true" />

      {ready && (
        <motion.div
          key={`scan-${cycleKey}`}
          className="hero-scanline"
          initial={{ top: '-4%', opacity: 0 }}
          animate={{ top: ['0%', '104%'], opacity: [0, 1, 1, 0] }}
          transition={{ delay: 1.8, duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      <div className="hero-light-sweep" />
      <div className="puzzle-seam-overlay" />

      <div className="hero-name-only">
        <AnimatedName ready={ready} cycleKey={cycleKey} />
      </div>
    </section>
  );
}

function AnimatedName({ ready, cycleKey = 0 }) {
  const fullText = 'SANDEEP KUSHWAHA';
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    if (!ready) return;
    setTypedCount(0);
    let idx = 0;
    const startTimer = setTimeout(() => {
      const iv = setInterval(() => {
        idx += 1;
        setTypedCount(idx);
        if (idx >= fullText.length) {
          clearInterval(iv);
        }
      }, 95);
      // Save interval id for cleanup
      cleanupIv = iv;
    }, 350);
    let cleanupIv = null;
    return () => {
      clearTimeout(startTimer);
      if (cleanupIv) clearInterval(cleanupIv);
    };
  }, [ready, cycleKey]);

  const visibleText = fullText.slice(0, typedCount);
  const doneWriting = typedCount >= fullText.length;

  return (
    <div className="name-write-wrap">
      <h1 className="animated-name" aria-label={fullText}>
        <span className="name-written">{visibleText}</span>
        {!doneWriting && <span className="name-cursor" aria-hidden="true" />}
      </h1>
      <motion.div
        key={cycleKey}
        className="name-underline"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={ready ? { scaleX: typedCount / fullText.length, opacity: typedCount > 0 ? 1 : 0 } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      />
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════
   MAIN APP
   ════════════════════════════════════════════════════════════════ */
function App() {
  const [loading, setLoading] = useState(true);
  const [cursor, setCursor] = useState({ x: -500, y: -500 });
  const [showNav, setShowNav] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 720 : false,
  );
  const ready = !loading;

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 720);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onMove = (e) => setCursor({ x: e.clientX, y: e.clientY });
    const onScroll = () => setShowNav(window.scrollY > 80);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Preloader onDone={() => setLoading(false)} />}</AnimatePresence>

      <div className="bg-grid" />
      <div className="cursor-glow" style={{ left: cursor.x, top: cursor.y }} />

      <div className="app">
        {/* NAVBAR — appears smoothly after scrolling so the front page is photo + name only */}
        <header className={`nav ${showNav ? 'nav-visible' : ''}`}>
          <div className="nav-inner">
            <a className="brand" href="#home">
              <span className="brand-mark">SK</span>
              <span>
                SANDEEP <span className="brand-muted">/ PORTFOLIO</span>
              </span>
            </a>
            <nav className="navlinks">
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#orbit">Tech Orbit</a>
              <a href="#profiles">Profiles</a>
              <a href="#contact">Contact</a>
            </nav>
            <a className="nav-cta" href={`mailto:${EMAIL}`}>
              Let&apos;s talk <ArrowUpRight size={14} />
            </a>
          </div>
        </header>

        <main>
          {/* FULL-SCREEN PARTICLE-TO-PORTRAIT HERO — PHOTO + NAME ONLY */}
          <FullscreenParticleHero ready={ready} />

          {/* TICKER */}
          <div className="ticker">
            <div className="ticker-track">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                <span className="ticker-item" key={i}>
                  {item}
                  <i>✳</i>
                </span>
              ))}
            </div>
          </div>

          {/* ABOUT SECTION */}
          <section className="section wrap" id="about">
            <div className="section-kicker">01 / ABOUT ME</div>
            <div className="about-grid">
              <motion.div
                className="about-copy"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55 }}
              >
                <h2>
                  Beyond Code.
                  <br />
                  <span className="gradient">Beyond Limits.</span>
                </h2>
                <p className="about-lead">
                  I am Sandeep Kushwaha, a Computer Science Engineering student specializing in
                  Artificial Intelligence and Machine Learning at LNCT Main, Bhopal (2024–2028).
                </p>
                <p className="about-body">
                  I am passionate about building intelligent applications and exploring Machine
                  Learning, Deep Learning, NLP, Generative AI, Java, and Data Structures &amp;
                  Algorithms. From RAG assistants over real-world documents to predictive ML web
                  apps, I love turning ideas into working systems.
                </p>
                <a className="text-link" href={GITHUB} target="_blank" rel="noreferrer">
                  Explore my GitHub <ArrowUpRight size={16} />
                </a>
              </motion.div>

              <motion.div
                className="about-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: 0.1 }}
              >
                <div className="about-card-header">
                  <div className="about-avatar">
                    <PortraitImage fallbackClass="mono">SK</PortraitImage>
                  </div>
                  <div>
                    <h3>Sandeep Kushwaha</h3>
                    <p>AI &amp; ML Developer · Bhopal</p>
                  </div>
                </div>
                <div className="about-stats">
                  <div className="stat-box">
                    <strong>AI + ML</strong>
                    <span>CORE FOCUS</span>
                  </div>
                  <div className="stat-box">
                    <strong>RAG / LLMs</strong>
                    <span>BUILDING WITH</span>
                  </div>
                  <div className="stat-box">
                    <strong>Java &amp; DSA</strong>
                    <span>PROBLEM SOLVING</span>
                  </div>
                  <div className="stat-box">
                    <strong>2024–2028</strong>
                    <span>B.TECH CSE · AIML</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* SKILLS SECTION */}
          <section className="section section-alt" id="skills">
            <div className="wrap">
              <div className="section-kicker">02 / SKILLS</div>
              <div className="section-head">
                <h2>
                  Technologies <span className="gradient">I Work With.</span>
                </h2>
                <p>Core languages, AI/ML frameworks, data tools, and backend technologies.</p>
              </div>
              <div className="skills-grid">
                {SKILLS.map((cat, idx) => {
                  const Icon = cat.icon;
                  return (
                    <TiltCard
                      key={cat.title}
                      className="skill-card"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ delay: idx * 0.08, duration: 0.45 }}
                    >
                      <div className="skill-icon">
                        <Icon size={20} />
                      </div>
                      <h3>{cat.title}</h3>
                      <div className="skill-tags">
                        {cat.items.map((item) => (
                          <span className="skill-tag" key={item}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </TiltCard>
                  );
                })}
              </div>
            </div>
          </section>

          {/* PROJECTS SECTION */}
          <section className="section wrap" id="projects">
            <div className="section-kicker">03 / SELECTED WORK</div>
            <div className="section-head">
              <h2>
                Building Ideas <span className="gradient">Into Reality.</span>
              </h2>
              <a
                className="text-link"
                href={`${GITHUB}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
              >
                All repositories <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="projects-grid">
              {PROJECTS.map((p, idx) => (
                <TiltCard
                  key={p.n}
                  className={`project-card ${p.featured ? 'featured' : ''}`}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: (idx % 2) * 0.08, duration: 0.45 }}
                >
                  <div className="project-top">
                    <span>{p.n} / 06</span>
                    <span className="project-type">{p.type}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p className="project-desc">{p.desc}</p>
                  <div className="chips">
                    {p.stack.map((s) => (
                      <span className="chip" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={p.url} target="_blank" rel="noreferrer">
                      <Github size={14} /> GitHub <ArrowUpRight size={14} />
                    </a>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer">
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                  </div>
                </TiltCard>
              ))}
            </div>
          </section>

          {/* INTERACTIVE 3D TECH ORBIT SECTION */}
          <section className="section section-alt" id="orbit">
            <div className="wrap">
              <div className="section-kicker">04 / INTERACTIVE 3D CORE</div>
              <div className="section-head">
                <h2>
                  Neural <span className="gradient">Tech Orbit.</span>
                </h2>
                <p>Drag to rotate the 3D neural core and orbiting technology rings.</p>
              </div>
              <div className="orbit-canvas-shell">
                <TechOrbitScene isMobile={isMobile} />
                <div className="orbit-hint-badge">
                  {isMobile ? 'SWIPE TO ROTATE · 3D ORBIT' : 'DRAG TO INTERACT · REAL-TIME THREE.JS'}
                </div>
              </div>
              <div className="orbit-legend-bar">
                {HERO_ORBIT_LABELS.map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>
            </div>
          </section>

          {/* CODING PROFILES SECTION */}
          <section className="section wrap" id="profiles">
            <div className="section-kicker">05 / PROFILES</div>
            <div className="section-head">
              <h2>
                Coding <span className="gradient">Profiles.</span>
              </h2>
              <p>Connect with me across code, problem-solving, and AI platforms.</p>
            </div>
            <div className="profiles-grid">
              {PROFILES.map((prof, idx) => {
                const Icon = prof.icon;
                return (
                  <motion.a
                    key={prof.name}
                    href={prof.url}
                    target="_blank"
                    rel="noreferrer"
                    className="tilt-card profile-link-card"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: idx * 0.06, duration: 0.4 }}
                  >
                    <div className="profile-left">
                      <div className="profile-icon-box">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3>{prof.name}</h3>
                        <p>{prof.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="profile-arrow" size={18} />
                  </motion.a>
                );
              })}
            </div>
          </section>

          {/* CONTACT SECTION */}
          <section className="contact-section" id="contact">
            <div className="wrap contact-inner">
              <div className="section-kicker">06 / WHAT&apos;S NEXT?</div>
              <h2>
                Have an Idea?
                <br />
                <span className="gradient">Let&apos;s Build It.</span>
              </h2>
              <p>
                I&apos;m always open to internships, collaborations, interesting AI projects, and
                great engineering conversations.
              </p>
              <div className="contact-actions">
                <a className="btn btn-primary" href={`mailto:${EMAIL}`}>
                  <Mail size={16} /> {EMAIL}
                </a>
                <a className="btn btn-ghost" href={GITHUB} target="_blank" rel="noreferrer">
                  <Github size={16} /> GitHub
                </a>
                <a className="btn btn-ghost" href={LINKEDIN} target="_blank" rel="noreferrer">
                  <Linkedin size={16} /> LinkedIn
                </a>
              </div>
              <div className="contact-socials">
                <a href={GITHUB} target="_blank" rel="noreferrer">
                  <Github size={16} /> GitHub
                </a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer">
                  <Linkedin size={16} /> LinkedIn
                </a>
                <a href={`mailto:${EMAIL}`}>
                  <Mail size={16} /> Email
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="wrap footer-inner">
            <span>© 2026 SANDEEP KUSHWAHA</span>
            <span>BUILT WITH REACT · THREE.JS · FRAMER MOTION</span>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </footer>
      </div>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
