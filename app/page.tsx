
"use client";

import { motion, useScroll, useTransform } from "motion/react";

import HoverPopText from "./components/HoverPopText";

import ParticleBackground from "./components/ParticleBackground";

import CertificationsSection from "./components/CertificationsSection";

import { certifications } from "./data/certifications";

import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Certifications", href: "#certifications", id: "certifications" },
  { label: "Achievements", href: "#achievements", id: "achievements" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

const ACHIEVEMENTS = [
  {
    category: "National Competition",
    title: "Smart India Hackathon 2025 Grand Finalist",
    meta: "2025",
    description:
      "Selected for the national finale through collaborative teamwork, innovative solution design, and full-cycle prototyping.",
    highlight: true,
  },
  {
    category: "Featured Build",
    title: "CredLearn Skill Exchange",
    meta: "Full Stack",
    description:
      "Designed and developed a credit-based peer learning platform connecting learners and mentors with Django, Node.js, and MySQL.",
    highlight: false,
  },
  {
    category: "Academic Milestone",
    title: "B.Tech in Computer Science",
    meta: "IIST Indore",
    description:
      "Advancing into the third year of Computer Science Engineering with focused hands-on work in web development and databases.",
    highlight: false,
  },
] as const;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom <= 40) {
        setActiveSection("contact");
        return;
      }

      if (window.scrollY < 120) {
        setActiveSection("home");
        return;
      }

      let bestId = "";
      let bestScore = -1;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        const ratio = visibleRatios.get(section.id) ?? 0;
        if (ratio <= 0 && (rect.bottom < 120 || rect.top > window.innerHeight * 0.6)) {
          continue;
        }
        const distanceFromAnchor = Math.abs(rect.top - window.innerHeight * 0.25);
        const score = ratio * 1000 - distanceFromAnchor;
        if (score > bestScore) {
          bestScore = score;
          bestId = section.id;
        }
      }

      if (bestId) {
        setActiveSection(bestId);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(entry.target.id, entry.intersectionRatio);
        }
        updateActive();
      },
      {
        rootMargin: "-15% 0px -35% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActive);
    };
  }, []);

    // About section scroll animations
  const aboutRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"],
  });

  // Portrait movement
  const imageY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [100, 0, -70]
  );

  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.35, 0.7, 1],
    [0.85, 1, 1, 0.9]
  );

  const imageRotate = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [-5, 0, 4]
  );
  // Cinematic image reveal
const imageClip = useTransform(
  scrollYProgress,
  [0, 0.35, 0.65, 1],
  [
    "inset(35% 25% 35% 25% round 40px)",
    "inset(0% 0% 0% 0% round 32px)",
    "inset(0% 0% 0% 0% round 32px)",
    "inset(12% 8% 12% 8% round 40px)",
  ]
);

const innerImageScale = useTransform(
  scrollYProgress,
  [0, 0.4, 0.7, 1],
  [1.35, 1, 1, 1.15]
);
// Floating geometric elements
const orbitRotate = useTransform(
  scrollYProgress,
  [0, 1],
  [-35, 35]
);

const orbitY = useTransform(
  scrollYProgress,
  [0, 1],
  [60, -60]
);

const orbitScale = useTransform(
  scrollYProgress,
  [0, 0.5, 1],
  [0.7, 1, 0.8]
);

  return (
    <main
      onMouseMove={(e) =>
        setMouse({ x: e.clientX, y: e.clientY })
      }
      className="relative min-h-screen overflow-x-clip bg-[#080610] text-white"
    >
      <ParticleBackground />
      {/* Interactive fixed background */}
      <div className="pointer-events-none fixed inset-0 z-0">

        {/* Cursor following purple spotlight */}
        <div
          className="absolute inset-0 transition-all duration-300 ease-out"
          style={{
            background: `radial-gradient(300px circle at ${mouse.x}px ${mouse.y}px, rgba(139,92,246,0.22), transparent 75%)`,
          }} 
        />

        {/* Ambient background glows */}
        <div className="absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-purple-700/20 blur-[130px]" />

        <div className="absolute top-80 -right-40 h-96 w-96 rounded-full bg-violet-600/20 blur-[130px]" />

      </div>

      {/* Main content */}
      <div className="relative z-10">

        
{/* Liquid Glass Navbar */}
<nav className="sticky top-4 z-50 mx-auto flex w-[calc(100%-2rem)] max-w-7xl items-center justify-between px-2 py-3">

  {/* Logo */}
  <a
    href="#home"
    className="text-2xl font-bold tracking-wider text-white transition-transform duration-300 hover:scale-105"
  >
    RM<span className="text-purple-400">.</span>
  </a>

  {/* Navigation Glass Capsule */}
  <div className="hidden md:flex items-center gap-0.5 rounded-full p-1.5 transition-all duration-700 ease-out lg:gap-1 lg:p-2"
  style={{
    background: "linear-gradient(135deg, rgba(255,255,255,0.075), rgba(255,255,255,0.015) 45%, rgba(168,85,247,0.025))",
    backdropFilter: "blur(7px) saturate(190%)",
    WebkitBackdropFilter: "blur(12px) saturate(190%)",
    border: "1px solid rgba(255,255,255,0.22)",
    boxShadow: `
      0 8px 32px rgba(0,0,0,0.10),
      inset 0 1px 1px rgba(255,255,255,0.30),
      inset 0 -1px 1px rgba(255,255,255,0.08)
    `,
  }}
  >
    {NAV_ITEMS.map((item) => {
      const isActive = activeSection === item.id;
      const isContact = item.id === "contact";

      return (
        <a
          key={item.id}
          href={item.href}
          onClick={() => setActiveSection(item.id)}
          aria-current={isActive ? "page" : undefined}
          className={
            isContact
              ? `whitespace-nowrap rounded-full px-2.5 py-2 text-xs transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:px-4 lg:text-sm ${
                  isActive
                    ? "bg-purple-500/30 text-white shadow-[0_0_20px_rgba(168,85,247,0.35),inset_0_1px_1px_rgba(255,255,255,0.22)]"
                    : "bg-purple-500/[0.12] text-purple-200 hover:bg-purple-400/[0.22] hover:shadow-[0_0_20px_rgba(168,85,247,0.20)]"
                }`
              : `whitespace-nowrap rounded-full px-2.5 py-2 text-xs transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:px-4 lg:text-sm ${
                  isActive
                    ? "bg-purple-500/20 text-white shadow-[0_0_18px_rgba(168,85,247,0.22),inset_0_1px_1px_rgba(255,255,255,0.2)]"
                    : "text-gray-300 hover:bg-white/[0.10] hover:text-white hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.18)]"
                }`
          }
        >
          {isContact ? "Contact ↗" : item.label}
        </a>
      );
    })}
  </div>

{/* Mobile Menu Button */}
<button
  onClick={() => setMenuOpen(!menuOpen)}
  className="md:hidden rounded-full border border-purple-400/30 bg-white/5 px-4 py-2 text-xl text-white backdrop-blur-xl"
  aria-label="Toggle navigation menu"
  aria-expanded={menuOpen}
  aria-controls="mobile-nav-menu"
>
  {menuOpen ? "✕" : "☰"}
</button>

{/* Mobile Dropdown */}
{menuOpen && (
  <div
    id="mobile-nav-menu"
    className="absolute right-0 top-16 z-50 flex w-56 flex-col gap-1.5 rounded-2xl border border-purple-400/30 bg-[#110b1d]/95 p-4 shadow-[0_10px_40px_rgba(168,85,247,0.2)] backdrop-blur-xl md:hidden"
  >
    {NAV_ITEMS.map((item) => {
      const isActive = activeSection === item.id;
      return (
        <a
          key={item.id}
          href={item.href}
          aria-current={isActive ? "page" : undefined}
          onClick={() => {
            setActiveSection(item.id);
            setMenuOpen(false);
          }}
          className={`rounded-xl px-4 py-3 text-sm transition ${
            isActive
              ? "border border-purple-400/30 bg-purple-500/20 text-purple-200"
              : "text-gray-200 hover:bg-purple-500/20 hover:text-purple-300"
          }`}
        >
          {item.label}
        </a>
      );
    })}
  </div>
)}

</nav>


        {/* Hero */}
        <section
          id="home"
          className="mx-auto flex min-h-[80vh] max-w-7xl scroll-mt-24 flex-col items-center justify-center px-6 py-20 text-center"
        >

          <div className="mb-8 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-xs text-purple-300 backdrop-blur-xl sm:px-5 sm:text-sm">
            ✦ Full Stack Developer · Computer Science Student
          </div>

          <p className="mb-5 text-sm uppercase tracking-[0.35em] text-gray-400">
            <HoverPopText text="Hello, I'm Rishabh Mathane" />
          </p>

          <h1 className="max-w-5xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl md:text-8xl">
            <HoverPopText text="Building ideas" />
            <br />
            <HoverPopText text="into" />{" "}
            <span className="bg-gradient-to-r from-purple-400 via-violet-300 to-purple-500 bg-clip-text text-transparent">
              <HoverPopText text="Digital Reality." />
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            I&apos;m a Full Stack Developer and Computer Science student
            passionate about building scalable web applications,
            solving real-world problems, and turning ideas into digital products.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <a
              href="#projects"
              className="rounded-full bg-purple-600 px-8 py-4 font-medium shadow-lg shadow-purple-600/25 transition hover:-translate-y-1 hover:bg-purple-500"
            >
              Explore My Work ↗
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/15 bg-white/5 px-8 py-4 font-medium backdrop-blur-xl transition hover:border-purple-400/50 hover:bg-purple-500/10"
            >
              Contact Me
            </a>

          </div>

          {/* Glass cards */}
          <div className="mt-24 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition hover:-translate-y-2 hover:border-purple-400/40">
              <h2 className="text-3xl font-bold text-purple-400">Full Stack</h2>
              <p className="mt-2 text-sm text-gray-400">Web Development</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition hover:-translate-y-2 hover:border-purple-400/40">
              <h2 className="text-3xl font-bold text-purple-400">Cred Learn</h2>
              <p className="mt-2 text-sm text-gray-400">Featured Project</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition hover:-translate-y-2 hover:border-purple-400/40">
              <h2 className="text-3xl font-bold text-purple-400">III Year</h2>
              <p className="mt-2 text-sm text-gray-400">Computer Science</p>
            </div>

          </div>

          <div className="mt-20 animate-bounce text-gray-500">
            ↓ Scroll to explore
          </div>

        </section>

{/* ABOUT SECTION */}
<section
  ref={aboutRef}
  id="about"
  className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-32 overflow-hidden"
>
  <div className="grid items-center gap-16 md:grid-cols-2">

    {/* Portrait */}
    <motion.div
      className="relative group"
        style={{
        y: imageY,
          scale: imageScale,
          rotate: imageRotate,
  }}
>
      <div className="absolute -inset-3 rounded-[2rem] bg-purple-600/20 blur-2xl transition duration-700 group-hover:bg-purple-500/30" />

      <motion.div
        className="relative overflow-hidden rounded-[2rem] border border-purple-400/30"
        style={{
          clipPath: imageClip,}}
>
        <motion.img
            src="/rishabh-portrait.webp.jpg"
            alt="Rishabh Mathane"
            style={{
              scale: innerImageScale,
          }}
          className="w-full h-[400px] sm:h-[480px] md:h-[550px] object-cover object-center"
/>
    </motion.div>
    {/* Floating purple geometry */}
<div className="absolute -inset-8 pointer-events-none z-10">

  {/* Main orbital ring */}
  
{/* Main glowing orbital frame */}
<motion.div
  className="absolute inset-0 rounded-[3rem] border border-purple-400/60 shadow-[0_0_30px_rgba(168,85,247,0.22)]"
  style={{
    rotate: orbitRotate,
    y: orbitY,
    scale: orbitScale,
  }}
/>

{/* Secondary orbital frame */}
<motion.div
  className="absolute inset-5 rounded-[2.5rem] border border-violet-400/40"
  style={{
    rotate: orbitRotate,
    scale: orbitScale,
  }}
/>

{/* Floating neon diamond */}
<motion.div
  className="absolute -top-5 right-12 w-14 h-14 rotate-45 border-2 border-purple-400/80 bg-purple-500/10 shadow-[0_0_25px_rgba(168,85,247,0.5)]"
  style={{
    y: orbitY,
    rotate: orbitRotate,
  }}
/>

{/* Floating geometric triangle */}
<motion.div
  className="absolute -bottom-6 left-10 w-16 h-16 bg-gradient-to-br from-purple-500/50 to-violet-400/10"
  style={{
    clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
    y: orbitY,
    rotate: orbitRotate,
  }}
/>

{/* Neon purple sphere */}
<motion.div
  className="absolute top-8 -right-5 w-5 h-5 rounded-full bg-purple-400 shadow-[0_0_30px_rgba(168,85,247,1)]"
  style={{ y: orbitY }}
/>

{/* Floating glass square */}
<motion.div
  className="absolute bottom-16 -right-7 w-10 h-10 rotate-12 border border-violet-300/70 bg-purple-500/15 backdrop-blur-sm shadow-[0_0_20px_rgba(168,85,247,0.35)]"
  style={{
    y: orbitY,
    rotate: orbitRotate,
  }}
/>

{/* Small glowing accent */}
<motion.div
  className="absolute -left-4 top-1/3 w-3 h-3 rounded-full bg-violet-300 shadow-[0_0_18px_rgba(196,132,252,1)]"
  style={{ y: orbitY }}
/>

    </div>
    </motion.div>

    {/* About content */}
    <div>
      <p className="mb-4 text-sm uppercase tracking-[0.4em] text-purple-400">
        Get to know me
      </p>

      <h2 className="mb-8 text-5xl font-bold tracking-tight md:text-7xl">
        About <span className="text-purple-400">Me.</span>
      </h2>

      <p className="text-lg leading-9 text-gray-300">
        I&apos;m Rishabh Mathane, a Computer Science student and Full Stack
        Developer passionate about building meaningful digital experiences.
      </p>

      <p className="mt-5 text-lg leading-9 text-gray-400">
        I enjoy turning ideas into functional products, exploring
        modern technologies, and solving real-world problems
        through code.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-4">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
          <h3 className="text-2xl font-bold text-purple-400">03+</h3>
          <p className="mt-2 text-sm text-gray-400">Years of learning</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
          <h3 className="text-2xl font-bold text-purple-400">IIST</h3>
          <p className="mt-2 text-sm text-gray-400">B.Tech Computer Science</p>
        </div>
      </div>
    </div>

  </div>
</section>

{/* SKILLS SECTION */}
<section id="skills" className="relative z-10 scroll-mt-24 px-6 py-32 md:px-12">
  <div className="mx-auto max-w-6xl">

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mb-14"
    >
      <p className="mb-4 text-sm uppercase tracking-[0.3em] text-purple-400">
        What I work with
      </p>

      <h2 className="text-4xl font-bold text-white md:text-6xl">
        My <span className="text-purple-400">Tech Stack.</span>
      </h2>

      <p className="mt-5 max-w-2xl text-gray-400">
        The technologies and tools I use to turn ideas into reality.
      </p>
    </motion.div>

    {/* Bento Grid */}
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.13 }
        }
      }}
      className="grid grid-cols-1 gap-5 md:grid-cols-6"
      style={{ perspective: 1200 }}
    >
      {[
        {
          title: "Programming",
          subtitle: "Core foundations",
          skills: ["C", "C++"],
          symbol: "</>",
          decoration: ["#include", "0101", "while(true)", "{ }"],
          size: "md:col-span-3 md:row-span-2",
          height: "min-h-[250px]",
          accent: "from-purple-600/25"
        },
        {
          title: "Frontend",
          subtitle: "Crafting interfaces",
          skills: ["HTML", "CSS"],
          symbol: "◈",
          decoration: ["<html>", "CSS", "</div>", "UI"],
          size: "md:col-span-3",
          height: "min-h-[170px]",
          accent: "from-fuchsia-600/20"
        },
        {
          title: "Backend",
          subtitle: "Building functionality",
          skills: ["Django", "Node.js"],
          symbol: "⌘",
          decoration: ["API()", "GET /", "POST()", "server"],
          size: "md:col-span-3",
          height: "min-h-[170px]",
          accent: "from-violet-600/20"
        },
        {
          title: "Databases",
          subtitle: "Managing data",
          skills: ["MySQL", "MongoDB"],
          symbol: "▤",
          decoration: ["SELECT *", "JOIN", "INSERT", "QUERY"],
          size: "md:col-span-3",
          height: "min-h-[190px]",
          accent: "from-indigo-600/20"
        },
        {
          title: "Developer Tools",
          subtitle: "My everyday toolkit",
          skills: ["Git", "GitHub", "VS Code"],
          symbol: "⌁",
          decoration: ["$ git push", "commit", "branch", ">_"],
          size: "md:col-span-3",
          height: "min-h-[190px]",
          accent: "from-purple-600/20"
        }
      ].map((group) => (
        <motion.div
          key={group.title}
          variants={{
            hidden: { opacity: 0, y: 45, scale: 0.94 },
            visible: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.65, ease: "easeOut" }
            }
          }}
          whileHover={{
             y: -10,
             rotateX: 3,
             rotateY: -3,
             scale: 1.015
          }}   
          transition={{
            type: "spring",
            stiffness: 180,
            damping: 16
          }}
          onMouseMove={(event) => {
  const rect = event.currentTarget.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateY = ((x - centerX) / centerX) * 7;
  const rotateX = ((centerY - y) / centerY) * 7;

  event.currentTarget.style.setProperty("--mouse-x", `${x}px`);
  event.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  event.currentTarget.style.setProperty("--rotate-x", `${rotateX}deg`);
  event.currentTarget.style.setProperty("--rotate-y", `${rotateY}deg`);
}}
          className={`group relative ${group.size} ${group.height} overflow-hidden rounded-3xl border border-purple-400/20 bg-[#110d1c]/90 p-7 backdrop-blur-xl transition-colors duration-300 hover:border-purple-300/80 hover:shadow-[0_0_25px_rgba(168,85,247,0.25)]`}
          style={{
  transformStyle: "preserve-3d",
  transform:
    "perspective(1000px) rotateX(var(--rotate-x, 0deg)) rotateY(var(--rotate-y, 0deg))",
  transition: "transform 150ms ease-out",
}}
        >
          {/* Cursor-following glow */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), rgba(168,85,247,0.20), transparent 75%)"
            }}
          />

          {/* Ambient glow */}
          <div className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${group.accent} to-transparent blur-3xl opacity-70 transition-transform duration-700 group-hover:scale-150`} />



{/* Floating code decorations */}
<div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
  {group.decoration.map((item, index) => (
    <motion.span
      key={item}
      animate={{
        y: [0, -12, 0],
        rotate: [0, 2, 0],
        opacity: [0.07, 0.15, 0.07],
      }}
      transition={{
        duration: 4 + index,
        repeat: Infinity,
        ease: "easeInOut",
        delay: index * 0.4,
      }}
      className="absolute font-mono font-bold text-purple-300 drop-shadow-[0_0_12px_rgba(168,85,247,0.35)]"
      style={{
        right: `${8 + (index % 2) * 15}%`,
        top: `${15 + index * 17}%`,
        fontSize: index === 0 ? "30px" : "18px",
      }}
    >
      {item}
    </motion.span>
  ))}
</div>


          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <p className="mb-2 text-sm text-purple-300/70">
                  {group.subtitle}
                </p>
                <h3 className="text-2xl font-semibold text-white md:text-3xl">
                  {group.title}
                </h3>
              </div>

              <motion.span
                whileHover={{ rotate: 15, scale: 1.2 }}
                className="text-4xl font-bold text-purple-400/70"
              >
                {group.symbol}
              </motion.span>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {group.skills.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{
  y: -7,
  scale: 1.12,
  rotate: 2,
  backgroundColor: "rgba(168,85,247,0.3)",
  boxShadow: "0 8px 25px rgba(168,85,247,0.25)"
}}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="cursor-default rounded-full border border-purple-400/25 bg-purple-500/10 px-5 py-2.5 text-sm font-medium text-purple-100"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  </div>
</section>


{/* EDUCATION SECTION */}
<section id="education" className="relative z-10 scroll-mt-24 px-6 py-32 md:px-12">
  <div className="mx-auto max-w-6xl">

    {/* Section Heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mb-16"
    >
      <p className="mb-4 text-sm uppercase tracking-[0.3em] text-purple-400">
        My Journey
      </p>

      <h2 className="text-4xl font-bold text-white md:text-6xl">
        Education<span className="text-purple-400">.</span>
      </h2>

      <p className="mt-5 max-w-2xl text-gray-400">
        My academic journey and the foundation behind my technical skills.
      </p>
    </motion.div>

    {/* Education Timeline */}
    <div className="relative ml-3 border-l border-purple-400/30 pl-8 md:ml-6 md:pl-12">

      <motion.div
        initial={{ opacity: 0, x: 35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative"
      >
        {/* Timeline Dot */}
        <div className="absolute -left-[39px] top-2 h-4 w-4 rounded-full border-4 border-[#0b0712] bg-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.8)] md:-left-[55px]" />

        {/* Education Card */}
        <div className="group relative overflow-hidden rounded-3xl border border-purple-400/20 bg-white/[0.035] p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-purple-400/60 hover:shadow-[0_15px_50px_rgba(168,85,247,0.12)] md:p-10">

          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-600/10 blur-[90px] transition-all duration-500 group-hover:bg-purple-600/20" />

          <div className="relative z-10">

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full border border-purple-400/25 bg-purple-500/10 px-4 py-2 text-xs font-medium text-purple-300">
                Currently Pursuing
              </span>

              <span className="text-sm text-gray-400">
                3rd Year
              </span>
            </div>

            <h3 className="mb-3 text-2xl font-bold text-white md:text-3xl">
              B.Tech in Computer Science
            </h3>

            <p className="mb-5 text-lg font-medium text-purple-300">
              Indore Institute of Science and Technology
            </p>

            <p className="max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
              Pursuing a Bachelor&apos;s degree in Computer Science Engineering,
              building a strong foundation in programming, software
              development, databases and problem-solving.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Computer Science", "RGPV University", "Engineering"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-gray-300"
                >
                  {item}
                </span>
              ))}
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  </div>
</section>

{/* PROJECTS SECTION */}
<section
  id="projects"
  className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-32 overflow-hidden"
>
  {/* Section heading */}
  <div className="mb-16">
    <p className="mb-4 text-sm uppercase tracking-[0.4em] text-purple-400">
      My Work
    </p>

    <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
      Featured <span className="text-purple-400">Projects.</span>
    </h2>

    <p className="mt-5 max-w-2xl text-lg text-gray-400">
      Things I&apos;ve built, ideas I&apos;ve explored, and problems I&apos;ve
      tried to solve through technology.
    </p>
  </div>

  {/* Featured CredLearn Project */}
<motion.div
  className="group relative rounded-[2rem] border border-purple-400/20 bg-white/[0.035] p-5 md:p-8 backdrop-blur-xl"
 
whileHover={{
  y: -16,
  scale: 1.025,
  boxShadow: "0px 25px 70px rgba(168, 85, 247, 0.22)",
}}
whileTap={{ scale: 0.985 }}
transition={{
  type: "spring",
  stiffness: 160,
  damping: 16,
}}

>
    <div className="grid items-center gap-10 md:grid-cols-2">

      {/* Project Preview */}
      
<motion.div
  className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-purple-950 via-[#11091f] to-black group"
  whileHover={{ scale: 1.015 }}
  transition={{ type: "spring", stiffness: 180, damping: 20 }}
>
  {/* Ambient purple glow */}
  <motion.div
    className="absolute h-64 w-64 rounded-full bg-purple-600/30 blur-[100px]"
    animate={{
      scale: [1, 1.25, 1],
      opacity: [0.4, 0.8, 0.4],
    }}
    transition={{ duration: 5, repeat: Infinity }}
  />

  {/* Floating CredLearn logo */}
  <motion.div
    className="relative z-10 text-center"
    animate={{ y: [0, -10, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
  >
    <motion.div
      className="mb-4 text-6xl"
      whileHover={{ rotate: 12, scale: 1.2 }}
    >
      ✦
    </motion.div>

    <h3 className="text-4xl font-bold text-white">
      Cred<span className="text-purple-400">Learn.</span>
    </h3>

    <p className="mt-3 text-sm tracking-widest text-gray-400">
      LEARN • SHARE • GROW
    </p>
  </motion.div>

  {/* Featured badge */}
  <motion.div
    className="absolute bottom-4 right-4 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-xs text-purple-300 backdrop-blur-xl"
    whileHover={{ scale: 1.1, y: -3 }}
  >
    Featured Project
  </motion.div>
</motion.div>


      {/* Project Details */}
      <div className="py-4">

        <p className="mb-3 text-sm font-medium tracking-widest text-purple-400">
          01 / FEATURED PROJECT
        </p>

        <h3 className="text-4xl font-bold md:text-5xl">
          CredLearn
        </h3>

        <p className="mt-6 text-base leading-8 text-gray-400">
          A credit-based skill exchange platform that connects
          people who want to learn with those willing to teach.
          Exchange knowledge, develop skills, and grow together
          without expensive courses.
        </p>

        {/* Technologies */}
        <div className="mt-7 flex flex-wrap gap-2">
          {["HTML", "CSS", "Django", "MySQL", "Node.js"].map((tech) => (
            
<motion.span
  key={tech}
  whileHover={{
    y: -6,
    scale: 1.1,
    backgroundColor: "rgba(168, 85, 247, 0.2)",
    boxShadow: "0 5px 20px rgba(168, 85, 247, 0.2)",
  }}
  transition={{ type: "spring", stiffness: 300, damping: 15 }}
  className="rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-200 cursor-pointer"
>
  {tech}
</motion.span>

          ))}
        </div>
        </div>
      </div>
    </motion.div>
</section>

{/* CERTIFICATIONS SECTION */}
<CertificationsSection items={certifications} />

{/* ACHIEVEMENTS SECTION */}
<section id="achievements" className="relative z-10 scroll-mt-24 px-6 py-32 md:px-12">
  <div className="mx-auto max-w-6xl">

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mb-14"
    >
      <p className="mb-4 text-sm uppercase tracking-[0.3em] text-purple-400">
        Milestones &amp; Recognition
      </p>

      <h2 className="text-4xl font-bold text-white md:text-6xl">
        Achievements<span className="text-purple-400">.</span>
      </h2>

      <p className="mt-5 max-w-2xl text-gray-400">
        Selected accomplishments across engineering projects, academics,
        and competitive problem-solving.
      </p>
    </motion.div>

    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {ACHIEVEMENTS.map((item, index) => (
        <motion.article
          key={item.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: index * 0.08 }}
          whileHover={{ y: -8 }}
          className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_18px_55px_rgba(168,85,247,0.16)] ${
            item.highlight
              ? "border-purple-400/30 bg-gradient-to-br from-purple-950/45 via-[#110d1c] to-[#090610] hover:border-purple-400/60"
              : "border-purple-400/20 bg-white/[0.035] hover:border-purple-400/50"
          }`}
        >
          <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-purple-600/15 blur-[75px] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

          <div className="relative z-10 flex flex-1 flex-col">
            <div className="mb-5 flex items-center justify-between gap-3">
              <span className="rounded-full border border-purple-400/25 bg-purple-500/10 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-purple-300">
                {item.category}
              </span>
              <span className="text-xs font-medium text-gray-400">
                {item.meta}
              </span>
            </div>

            <h3 className="text-xl font-bold leading-snug text-white md:text-2xl">
              {item.title}
            </h3>

            <p className="mt-4 text-sm leading-7 text-gray-400">
              {item.description}
            </p>
          </div>
        </motion.article>
      ))}
    </div>
  </div>
</section>


{/* CONTACT SECTION */}
<section id="contact" className="relative z-10 scroll-mt-24 px-6 py-32 md:px-12">
  <div className="mx-auto max-w-6xl">

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mb-14"
    >
      <p className="mb-4 text-sm uppercase tracking-[0.3em] text-purple-400">
        Get in touch
      </p>

      <h2 className="text-4xl font-bold text-white md:text-6xl">
        Let&apos;s Connect<span className="text-purple-400">.</span>
      </h2>

      <p className="mt-5 max-w-2xl text-gray-400">
        Have an opportunity, an idea, or just want to talk tech?
        My inbox is open.
      </p>
    </motion.div>

    <div className="grid gap-8 md:grid-cols-2">

      {/* Contact information */}
      <div className="rounded-3xl border border-purple-400/20 bg-white/[0.035] p-8 backdrop-blur-xl">
        <h3 className="mb-6 text-2xl font-semibold text-white">
          Let&apos;s talk.
        </h3>

        <p className="mb-8 leading-7 text-gray-400">
          I&apos;m open to internships, collaborations, hackathons
          and interesting opportunities.
        </p>

        <div className="space-y-5">
          <a
            href="https://www.linkedin.com/in/rishabh-mathane-94ba0734b"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 text-gray-300 transition hover:text-purple-300"
          >
            <span className="text-2xl">in</span>
            LinkedIn
          </a>

          <a
            href="https://github.com/rishabhhh18"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 text-gray-300 transition hover:text-purple-300"
          >
            <span className="text-2xl">⌘</span>
            GitHub
          </a>
        </div>
      </div>

      {/* Contact form */}
      <form
         action="https://formspree.io/f/mdegyydn"
         method="POST"
        className="space-y-5 rounded-3xl border border-purple-400/20 bg-white/[0.035] p-8 backdrop-blur-xl"
      >
        <h3 className="mb-2 text-2xl font-semibold text-white">
          Send a message
        </h3>

        <input
          type="text"
          name="Name"
          placeholder="Your name"
          required
          className="w-full rounded-xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none transition focus:border-purple-400"
        />

        <input
          type="email"
          name="Email"
          placeholder="Your email"
          required
          className="w-full rounded-xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none transition focus:border-purple-400"
        />

        <textarea
          name="Message"
          placeholder="Your message..."
          rows={4}
          required
          className="w-full resize-none rounded-xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none transition focus:border-purple-400"
        />

        <button
          type="submit"
          className="w-full rounded-xl bg-purple-600 px-6 py-4 font-semibold text-white transition hover:bg-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]"
        >
          Send Message ↗
        </button>
      </form>

    </div>
  </div>
</section>



       
{/* FOOTER */}
<footer className="relative z-10 border-t border-purple-400/15 px-6 py-10 md:px-12">
  <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">

    {/* Branding */}
    <div className="text-center md:text-left">
      <h3 className="text-3xl font-black tracking-tight text-white">
        RM<span className="text-purple-400">.</span>
      </h3>
      <p className="mt-2 text-sm text-gray-500">
        Building ideas into reality.
      </p>
    </div>

    {/* Social links */}
    <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
      <a
        href="https://www.linkedin.com/in/rishabh-mathane-94ba0734b"
        target="_blank"
        rel="noreferrer"
        className="transition hover:text-purple-400"
      >
        LinkedIn ↗
      </a>

      <a
        href="https://github.com/rishabhhh18"
        target="_blank"
        rel="noreferrer"
        className="transition hover:text-purple-400"
      >
        GitHub ↗
      </a>

      <a
        href="#contact"
        className="transition hover:text-purple-400"
      >
        Contact ↗
      </a>
    </div>

  </div>

  <div className="mx-auto mt-8 max-w-6xl border-t border-white/10 pt-6 text-center text-xs text-gray-500">
    © 2026 Rishabh Mathane. All rights reserved.
    <span className="mt-2 block text-purple-400/60">
      Designed & built with passion.
    </span>
  </div>
</footer>


      </div>
    </main>
  );
}
