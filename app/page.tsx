'use client';

import { useMemo, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Command, Code2, Cpu, Sparkles, Terminal, ExternalLink, Layers3, Zap } from 'lucide-react';

const projects = [
  { id:'01', name:'PrepOS', type:'AI · EdTech', status:'Public repository', description:'An AI operating system for JEE and NEET aspirants. Analyze tests, generate AI-powered study plans, build mistake notebooks and track preparation from one platform.', stack:['TypeScript','AI','Next.js'], repo:'PrepOS', accent:'violet', mark:'P', featured:true },
  { id:'02', name:'ScamScan', type:'Cybersecurity · Digital forensics', status:'Public repository', description:'Digital media forensics and AI-generated media detection. Exploring practical ways to help people assess the authenticity and trustworthiness of digital content.', stack:['Python','FastAPI','Computer Vision'], repo:'ScamScan', accent:'cyan', mark:'S', featured:true },
  { id:'03', name:'MANAV AI', type:'AI · Personal assistant', status:'Public repository', description:'A voice-first autonomous AI assistant with a local computer agent — bringing natural interaction and useful desktop capabilities together.', stack:['CSS','AI Agents','Automation'], repo:'manav-ai', accent:'orange', mark:'M', featured:true },
  { id:'04', name:'ScamScan Next', type:'Cybersecurity · Platform', status:'Public repository', description:'An AI-powered digital trust and document forensics platform. A complementary web-platform direction within the ScamScan ecosystem.', stack:['Python','AI','Forensics'], repo:'SCAMSCAN-NEXT', accent:'green', mark:'S', featured:false },
  { id:'05', name:'REMOTIX', type:'Systems · Remote desktop', status:'Public repository', description:'High-performance cross-platform remote desktop control, designed to connect devices with a focus on responsiveness and a smooth user experience.', stack:['Rust','Windows','Linux'], repo:'REMOTIX', accent:'blue', mark:'R', featured:true },
  { id:'06', name:'VYRA', type:'Desktop · Windows', status:'Public repository', description:'A premium Dynamic Island-inspired desktop companion for Windows 11, bringing media, notifications and system interactions into one focused interface.', stack:['TypeScript','Electron','React'], repo:'VYRA', accent:'pink', mark:'V', featured:true },
];
const experiments = [
  { name:'BITEFLOW', tag:'Campus commerce', description:'A smart campus canteen ordering experience with scheduled orders, live availability, QR pickup and feedback.' },
  { name:'LocalVendor', tag:'Marketplace prototype', description:'A campus-focused marketplace concept connecting students with nearby independent vendors.' },
  { name:'VYRA ID', tag:'Private experiment · Not published', description:'An experimental face-authentication interface. Kept out of the public project list until it is ready to be shared.' },
];
const skills = ['TypeScript','JavaScript','Python','Rust','React','Next.js','FastAPI','Tailwind CSS','Electron','Git','Computer Vision','AI Integration'];

function Reveal({children, delay=0}:{children:React.ReactNode;delay?:number}) { return <motion.div initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.65,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>; }

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

export default function Home() {
  const [filter,setFilter] = useState('All');
  const [menu,setMenu] = useState(false);
  const filters = ['All','AI','Cybersecurity','Systems','Desktop'];
  const visible = useMemo(()=>projects.filter(p=>filter==='All'||p.type.toLowerCase().includes(filter.toLowerCase())),[filter]);
  return <main>
    <div className="grain" />
    <nav className="nav wrap">
      <a className="brand" href="#top"><span className="brand-mark">ak<span>.</span></span><span>ARYAN KODE</span></a>
      <div className="nav-links"><a href="#work">Work</a><a href="#about">About</a><a href="#stack">Stack</a><a href="#contact">Contact</a></div>
      <a className="nav-cta" href="https://github.com/MrAryanKode" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a>
      <button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
    </nav>
    {menu&&<div className="mobile-panel"><a onClick={()=>setMenu(false)} href="#work">Work</a><a onClick={()=>setMenu(false)} href="#about">About</a><a onClick={()=>setMenu(false)} href="#stack">Stack</a><a onClick={()=>setMenu(false)} href="#contact">Contact</a></div>}

    <section className="hero wrap" id="top">
      <div className="hero-grid"><div className="hero-copy">
        <motion.div className="eyebrow" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.2}}><span className="live-dot"/> DEVELOPER & PRODUCT BUILDER <span className="eyebrow-line"/></motion.div>
        <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.8,ease:[.22,1,.36,1]}}>Ideas are<br/> <span className="gradient-text">just the start.</span></motion.h1>
        <motion.p className="hero-lead" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.25,duration:.7}}>I’m Aryan — I build software at the intersection of AI, systems and thoughtful design. I like turning ambitious ideas into things people can actually use.</motion.p>
        <motion.div className="hero-actions" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.45}}><a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={16}/></a><a className="text-link" href="#about">A little about me <ArrowDown size={15}/></a></motion.div>
      </div><motion.div className="hero-art" initial={{opacity:0,scale:.92,rotate:4}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1.1,delay:.15,ease:[.22,1,.36,1]}}>
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><div className="core-card core-card-animated"><div className="core-top"><span className="terminal-dots"><i/><i/><i/></span><span>BUILD / CREATE / REPEAT</span></div><div className="core-symbol">ak<span>.</span></div><div className="core-bottom"><span>CREATIVE ENGINEERING</span><span>21° N · IN</span></div></div>
        <div className="float-chip chip-code"><Code2 size={15}/> <span>Code with intent</span></div><div className="float-chip chip-ai"><Sparkles size={15}/> <span>AI curious</span></div><div className="float-chip chip-build"><Zap size={15}/> <span>Always building</span></div>
      </motion.div></div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"/><span className="hero-index">PORTFOLIO / 2026</span></div>
    </section>

    <section className="intro-strip"><div className="wrap strip-inner"><span className="strip-label">MY APPROACH</span><p>Curiosity first. <em>Craft always.</em> Ship, learn, repeat.</p><span className="strip-symbol">✳</span></div></section>

    <section className="section wrap" id="work">
      <Reveal><div className="section-heading"><div><div className="eyebrow">SELECTED WORK / 01—06</div><h2>Things I’ve <span className="muted">built.</span></h2></div><p className="section-aside">A collection of experiments, products and problems I’ve enjoyed working on.</p></div></Reveal>
      <div className="filters">{filters.map(f=><button key={f} className={filter===f?'filter active':'filter'} onClick={()=>setFilter(f)}>{f}</button>)}</div>
      <div className="project-grid">{visible.map((p,i)=><Reveal key={p.id} delay={i%2*.08}><motion.article className={`project-card accent-${p.accent}`} whileHover={{ y: -9, scale: 1.012 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}><div className="project-card-top"><span className="project-number">/{p.id}</span><span className="project-status"><i/> {p.status}</span></div><div className="project-visual"><div className="visual-orb"/><span className="project-monogram">{p.mark}<b>.</b></span><span className="visual-type">{p.type.toUpperCase()}</span><div className="visual-grid"/></div><div className="project-info"><div className="project-title-row"><div><span className="project-type">{p.type}</span><h3>{p.name}</h3></div><a className="circle-link" href={`https://github.com/MrAryanKode/${p.repo}`} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} on GitHub`}><ArrowUpRight size={19}/></a></div><p>{p.description}</p><div className="tag-row">{p.stack.map(s=><span key={s}>{s}</span>)}</div><a className="repo-link" href={`https://github.com/MrAryanKode/${p.repo}`} target="_blank" rel="noreferrer">VIEW REPOSITORY <ArrowUpRight size={13}/></a></div></motion.article></Reveal>)}</div>
      <div className="github-callout"><div className="github-icon"><Github size={23}/></div><div><strong>More code, more experiments.</strong><span>Explore the repositories and follow what I’m building next.</span></div><a href="https://github.com/MrAryanKode" target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={15}/></a></div>
    </section>

    <section className="about-section" id="about"><div className="wrap about-grid"><Reveal><div className="about-heading"><div className="eyebrow">THE PERSON BEHIND THE BUILDS / 02</div><h2>Curious by nature.<br/><span className="muted">A builder by choice.</span></h2><div className="about-orbit-card"><div className="about-avatar">A<span>.</span></div><div><strong>ARYAN GUPTA</strong><span>Developer · Product builder · Learner</span></div><span className="about-card-spark">✳</span></div></div></Reveal><Reveal delay={.12}><div className="about-copy"><p className="about-big">Hey, I’m Aryan — a Computer Science undergraduate at IIIT Naya Raipur who loves turning ambitious ideas into useful software.</p><p>I enjoy working across the full journey: understanding a problem, shaping the product, writing the code and refining the experience until the pieces feel connected. I’m especially interested in AI-powered products, cybersecurity, developer tools, desktop experiences and systems software.</p><p>My projects are where I learn by doing. Some are public repositories, some are prototypes, and some are experiments still taking shape. I believe in being honest about the stage of a project, staying curious and improving with every iteration.</p><p>Outside the code itself, I care about thoughtful UI, smooth interactions and making technology feel approachable rather than complicated.</p><div className="about-signature">Aryan Gupta <span>— learning, building and shipping one idea at a time.</span></div></div></Reveal><div className="about-facts"><div className="about-fact"><span>01 / CURRENTLY</span><strong>Computer Science</strong><small>Undergraduate · IIIT Naya Raipur</small></div><div className="about-fact"><span>02 / EXPLORING</span><strong>AI · Security · Systems</strong><small>From intelligent apps to desktop software</small></div><div className="about-fact"><span>03 / MINDSET</span><strong>Build. Learn. Improve.</strong><small>Curiosity over comfort, always</small></div></div></div></section>

    <section className="section wrap" id="stack"><Reveal><div className="section-heading"><div><div className="eyebrow">TOOLS OF THE TRADE / 03</div><h2>My <span className="muted">toolkit.</span></h2></div><p className="section-aside">The technologies I’ve explored while bringing ideas to life. Always room for one more.</p></div></Reveal><div className="stack-panel"><div className="stack-intro"><Layers3 size={21}/><span>TECHNOLOGIES & TOOLS</span><span className="stack-count">{String(skills.length).padStart(2,'0')} SKILLS</span></div><div className="skill-grid">{skills.map((s,i)=><div className="skill" key={s}><span className="skill-index">{String(i+1).padStart(2,'0')}</span><span>{s}</span><ArrowUpRight size={13}/></div>)}</div></div></section>

    <section className="section wrap experiments"><Reveal><div className="section-heading"><div><div className="eyebrow">IN THE WORKSHOP / 04</div><h2>Work in <span className="muted">progress.</span></h2></div><p className="section-aside">Some ideas are still taking shape. These are experiments, not finished or launched products.</p></div></Reveal><div className="experiment-grid">{experiments.map((e,i)=><Reveal key={e.name} delay={i*.07}><article className="experiment-card"><div className="experiment-top"><span>0{i+1} / LAB</span><Command size={17}/></div><span className="experiment-tag">{e.tag}</span><h3>{e.name}</h3><p>{e.description}</p></article></Reveal>)}</div></section>

    <section className="contact-section" id="contact"><div className="wrap contact-wrap"><Reveal><div className="eyebrow">HAVE A GOOD ONE IN MIND? / 05</div><h2>Let’s make<br/><span className="gradient-text">something real.</span></h2><p>Have an idea, an opportunity or just want to talk tech? My inbox is open.</p><a className="button button-primary contact-button" href="mailto:guptaryan675@gmail.com?subject=Portfolio%20Inquiry%20%E2%80%94%20Aryan%20Gupta&body=Hi%20Aryan%2C%0A%0AI%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.">Email me <Mail size={17}/></a><div className="contact-note">Your email app will open with a pre-filled subject. Add the recipient address to send.</div></Reveal></div></section>

    <footer className="footer wrap"><a className="brand" href="#top"><span className="brand-mark">ak<span>.</span></span><span>ARYAN KODE</span></a><span className="footer-center">DESIGNED & BUILT WITH INTENTION.</span><div className="footer-links"><a href="https://github.com/MrAryanKode" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="mailto:guptaryan675@gmail.com?subject=Portfolio%20Inquiry%20%E2%80%94%20Aryan%20Gupta&body=Hi%20Aryan%2C%0A%0AI%20visited%20your%20portfolio%20and%20would%20like%20to%20connect." aria-label="Email Aryan"><Mail size={17}/></a><a href="#top" aria-label="Back to top"><ArrowUpRight size={17}/></a></div><span className="copyright">© 2026 ARYAN GUPTA</span></footer>
  </main>;
}
