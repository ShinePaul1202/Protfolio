import React, { useState, useEffect, Suspense } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Github, Linkedin, Mail, MapPin, ExternalLink, 
  Code2, Database, Cpu, Menu, X, Terminal, Globe, ChevronDown, Gamepad2 
} from 'lucide-react';

import Background3D from '@/components/3d/Background';
import PlayZone from '@/components/PlayZone';

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const portfolioData = {
  name: "Shine Paul",
  roles: ["MCA Student", "Software Developer", "Problem Solver"],
  about: "I bridge the gap between complex backend logic and smooth user experiences. Currently pursuing my MCA, I specialize in building scalable applications using Python, Java, and modern web technologies.",
  contact: {
    email: "shinepaul2002@gmail.com",
    location: "Thrissur, Kerala",
    linkedin: "https://www.linkedin.com/feed/?skipRedirect=true",
    github: "https://github.com/ShinePaul1202"
  },
  skills: {
    languages: ["Python", "Java", "C", "SQL"],
    web: ["HTML5", "CSS3", "Django", "React", "Tailwind"],
    tools: ["GitHub", "VS Code", "Jupyter", "Postman"],
    database: ["MySQL", "Redis", "PostgreSQL"]
  },
  projects: [
    {
      title: "AluLink: Alumni Connect",
      description: "A secure networking platform connecting alumni and students. Features AI-based recommendations and real-time chat sockets.",
      tech: ["Django", "Redis", "AI Integration", "WebSockets"],
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      title: "Dark Sensor Circuit",
      description: "IoT solution using LDR sensors to detect darkness and automate power usage efficiency.",
      tech: ["IoT", "Circuit Design", "C++", "Hardware"],
      gradient: "from-amber-500 to-orange-400"
    }
  ],
  education: [
    { degree: "Master of Computer Applications", school: "Rajiv Gandhi Institute of Technology", year: "2024 - 2026" },
    { degree: "B.Sc Physics", school: "SNGC College", year: "2020 - 2024" },
    { degree: "Higher Secondary", school: "GHSS Kattilapoovam", year: "2018 - 2020" }
  ]
};

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const handleEmailClick = (e) => {
    e.preventDefault();
    const email = portfolioData.contact.email;
    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;
    const isAndroid = /android/i.test(navigator.userAgent);
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

    if (isAndroid) {
      // Open Gmail app directly on Android, falls back to Gmail web compose if app not installed
      window.location.href = `intent:#Intent;action=android.intent.action.SENDTO;data=${encodeURIComponent('mailto:' + email)};package=com.google.android.gm;S.browser_fallback_url=${encodeURIComponent(gmailComposeUrl)};end`;
    } else if (isIOS) {
      // Try Gmail app on iOS, fallback to mailto
      window.location.href = `googlegmail:///co?to=${email}`;
      setTimeout(() => { window.location.href = `mailto:${email}`; }, 500);
    } else {
      // Desktop - open Gmail web compose
      window.open(gmailComposeUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-100 selection:bg-purple-500 selection:text-white overflow-hidden relative">
      
      <Background3D />
      
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 origin-left z-[100]"
        style={{ scaleX }}
      />


      {/* FLOATING NAVBAR */}
      <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 w-full pointer-events-none">
        <nav className={`pointer-events-auto transition-all duration-300 flex items-center justify-between gap-4 w-full max-w-[95vw] md:max-w-fit 
          ${isMenuOpen ? 'bg-transparent shadow-none border-none' : 'md:bg-slate-900/60 md:backdrop-blur-xl md:border md:border-white/10 md:shadow-2xl md:shadow-purple-500/10 md:px-6 md:py-3 md:rounded-full'}
        `}>
          {/* Logo Island (Mobile) / Logo (Desktop) */}
          <div className={`${!isMenuOpen ? "bg-slate-900/60 backdrop-blur-xl border border-white/10 shadow-lg px-4 py-2 rounded-full md:bg-transparent md:border-none md:shadow-none md:p-0" : ""} transition-all duration-300`}>
              <a href="#" className="text-lg font-bold tracking-tighter hover:scale-105 transition-transform text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 shrink-0 block">
                SP<span className="text-white">.</span>
              </a>
          </div>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {['About', 'Skills', 'Projects', 'Game', 'Education'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group whitespace-nowrap"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-500 transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle Island */}
          <div className={`${!isMenuOpen ? "bg-slate-900/60 backdrop-blur-xl border border-white/10 shadow-lg p-2 rounded-full md:bg-transparent md:border-none md:shadow-none md:p-0" : ""} md:hidden transition-all duration-300`}>
            <button className="text-white flex items-center justify-center w-8 h-8" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Sidebar */}
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm md:hidden"
          />
          
          {/* Sidebar */}
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 z-[70] w-64 bg-slate-900 border-l border-slate-800 shadow-2xl p-6 md:hidden flex flex-col"
          >
            <div className="flex justify-end mb-8">
               <button onClick={() => setIsMenuOpen(false)} className="text-slate-400 hover:text-white">
                 <X size={24} />
               </button>
            </div>

            <div className="flex flex-col gap-6">
              {['About', 'Skills', 'Projects', 'Game', 'Education'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-xl font-medium text-slate-300 hover:text-white hover:translate-x-2 transition-all flex items-center gap-3"
                >
                  <span className="w-1 h-8 bg-purple-500 rounded-full opacity-0 hover:opacity-100 transition-opacity"></span>
                  {item}
                </a>
              ))}
            </div>

            <div className="mt-auto pt-8 border-t border-slate-800">
              <p className="text-xs text-slate-500 text-center">
                © {new Date().getFullYear()} Starzz. All rights reserved.
              </p>
            </div>
          </motion.div>
        </>
      )}

      {/* HERO SECTION */}
      <section id="about" className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden">
        {/* Abstract Background Shapes - REMOVED for 3D BG */}
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-6 text-center lg:text-left order-2 lg:order-1"
          >
            
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] tracking-tight drop-shadow-2xl">
              Backend <span className="text-slate-500">Logic.</span> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                Frontend Magic.
              </span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-base sm:text-lg md:text-xl text-slate-300 max-w-lg mx-auto lg:mx-0 leading-relaxed font-light">
              Hi, I'm <strong className="text-white">{portfolioData.name}</strong>. A {portfolioData.roles[1]} crafting immersive digital experiences in 3D & Web.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button size="lg" className="rounded-full bg-white text-slate-900 hover:bg-slate-200 px-8 py-6 text-lg font-bold w-full sm:w-auto">
                <a href="#projects">View Projects</a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full border-slate-700 text-white hover:bg-white/10 px-8 py-6 text-lg w-full sm:w-auto" asChild>
                 <a href="#game">Play Game <Gamepad2 className="ml-2 w-4 h-4"/></a>
              </Button>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex gap-4 justify-center lg:justify-start pt-4">
                <a href={portfolioData.contact.github} className="p-3 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 hover:scale-110 transition-all backdrop-blur-sm">
                  <Github size={22} />
                </a>
                <a href={portfolioData.contact.linkedin} className="p-3 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 hover:scale-110 transition-all backdrop-blur-sm">
                  <Linkedin size={22} />
                </a>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center relative order-1 lg:order-2 perspective-1000 my-8 lg:my-0"
          >
            <motion.div 
               animate={{ rotateY: [0, 10, 0, -10, 0], rotateX: [0, 5, 0, -5, 0] }}
               transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
               className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] preserve-3d"
            >
              {/* Spinning Ring */}
              <div className="absolute inset-0 border border-slate-700/50 rounded-full animate-[spin_20s_linear_infinite]"></div>
              <div className="absolute inset-8 border border-slate-700/30 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
              
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-[100px] opacity-60"></div>
              
              {/* Avatar */}
              <div className="absolute inset-10 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl backdrop-blur-sm bg-slate-900/50">
                 <img src="/profile.jpg" alt="Shine Paul" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity" />
              </div>

              {/* Floating Tech Badges */}
              <motion.div 
                animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} 
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -left-0 top-1/4 bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/10 z-20"
              >
                <Code2 className="text-blue-400 w-8 h-8" />
              </motion.div>
              <motion.div 
                animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }} 
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute -right-0 bottom-1/4 bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/10 z-20"
              >
                <Database className="text-purple-400 w-8 h-8" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400"
        >
          <ChevronDown size={24} />
        </motion.div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24 relative bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Technical Expertise</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SkillCard icon={<Code2 className="text-blue-400" />} title="Languages" skills={portfolioData.skills.languages} delay={0.1} />
            <SkillCard icon={<Globe className="text-indigo-400" />} title="Web Tech" skills={portfolioData.skills.web} delay={0.2} />
            <SkillCard icon={<Terminal className="text-emerald-400" />} title="Tools" skills={portfolioData.skills.tools} delay={0.3} />
            <SkillCard icon={<Database className="text-orange-400" />} title="Databases" skills={portfolioData.skills.database} delay={0.4} />
          </div>
        </div>
      </section>

      {/* GAME SECTION - NEW */}
      <div id="game">
         <PlayZone />
      </div>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 bg-transparent">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-bold text-white mb-12 text-center"
          >
            Featured Projects
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {portfolioData.projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="group overflow-hidden border border-slate-700/50 shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 bg-slate-800/40 backdrop-blur-md h-full flex flex-col hover:-translate-y-2">
                  <div className={`h-1 w-full bg-gradient-to-r ${project.gradient}`}></div>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-2xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors">{project.title}</CardTitle>
                      <ExternalLink className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transition-colors" />
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col justify-between">
                    <p className="text-slate-300 mb-6 text-base leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <Badge key={t} variant="secondary" className="bg-slate-700/50 text-slate-300 border border-slate-600/50 hover:bg-slate-700">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* EDUCATION SECTION */}
      <section id="education" className="py-24 bg-slate-900/50 backdrop-blur-sm relative overflow-hidden">
        {/* Decorative BG */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10 opacity-50"></div>

         <div className="max-w-4xl mx-auto px-6">
           <motion.h2 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             className="text-4xl font-bold text-white mb-16 text-center"
           >
             Education Journey
           </motion.h2>
           
           <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-500/20 before:via-purple-500/50 before:to-transparent">
             {portfolioData.education.map((edu, idx) => (
               <motion.div 
                 key={idx} 
                 initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: idx * 0.2 }}
                 className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
               >
                 <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-900 bg-slate-800 shadow-md z-10 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-all duration-300">
                   <div className="w-2.5 h-2.5 bg-blue-500 rounded-full group-hover:bg-purple-400 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
                 </div>
                 
                 <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-slate-800/40 backdrop-blur-md rounded-2xl border border-slate-700/50 shadow-sm hover:shadow-lg hover:border-purple-500/30 transition-all">
                   <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-slate-100 text-lg">{edu.degree}</h3>
                      <span className="text-xs font-bold text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2 py-1 rounded-full">{edu.year}</span>
                   </div>
                   <div className="text-slate-400 font-medium">{edu.school}</div>
                 </div>
               </motion.div>
             ))}
           </div>
         </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 bg-slate-950 text-white border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Let's build something great.</h2>
            <p className="text-slate-400 mt-2 text-sm">Open for Full-time & Internship opportunities.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
             <Button variant="outline" className="border-slate-700 bg-transparent text-white hover:bg-white hover:text-black rounded-full h-auto py-2 sm:py-3" onClick={handleEmailClick}>
                 <Mail className="mr-2 w-4 h-4" /> 
                 <span className="hidden sm:inline">Email:</span> {portfolioData.contact.email}
             </Button>
             <Button variant="outline" className="border-slate-700 bg-transparent text-white hover:bg-white hover:text-black rounded-full h-auto py-2 sm:py-3" asChild>
               <a href="tel:+917306764280"><span className="mr-2">📞</span> +91 7306764280</a>
             </Button>
          </div>
        </div>
        <Separator className="bg-slate-800 my-8 max-w-6xl mx-auto" />
        <div className="text-center text-slate-600 text-sm">
          © {new Date().getFullYear()} Starzz. Engineered for the future with precision & code.
        </div>
      </footer>
    </div>
  );
}

// Helper for Skills Section with Hover Animation
function SkillCard({ icon, title, skills, delay }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: delay, duration: 0.5 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="p-6 rounded-2xl bg-slate-800/40 backdrop-blur-md border border-slate-700/50 shadow-xl hover:shadow-2xl hover:border-purple-500/30 transition-all duration-300 group"
    >
      <div className="w-12 h-12 bg-slate-700/50 rounded-xl flex items-center justify-center mb-4 text-slate-300 ring-1 ring-white/5 group-hover:bg-blue-500/10 group-hover:text-blue-400 transition-colors">
        {React.cloneElement(icon, { size: 24 })}
      </div>
      <h3 className="font-bold text-lg text-slate-100 mb-3">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <span key={idx} className="px-2.5 py-1 bg-slate-700/30 text-slate-300 text-xs rounded-md font-medium border border-slate-600/30 hover:bg-slate-700/60 hover:text-white transition-colors">
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}