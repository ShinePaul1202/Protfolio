import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Github, Linkedin, Mail, MapPin, ExternalLink, 
  Code2, Database, Cpu, Menu, X, Terminal, Globe, ChevronDown 
} from 'lucide-react';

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

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-500 selection:text-white overflow-hidden">
      
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600 origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* FLOATING NAVBAR */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <nav className="glass-card rounded-full px-6 py-3 shadow-xl shadow-slate-200/50 flex items-center justify-between gap-8 md:gap-12 min-w-[320px] md:min-w-[500px]">
          <a href="#" className="text-lg font-bold tracking-tighter hover:scale-105 transition-transform">
            SP<span className="text-blue-600">.</span>
          </a>
          
          <div className="hidden md:flex items-center gap-6">
            {['About', 'Skills', 'Projects', 'Education'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <Button size="sm" className="rounded-full bg-slate-400 text-xs md:text-sm hover:bg-slate-500 hover:scale-105 transition-all" asChild>
            <a href={`mailto:${portfolioData.contact.email}`}>Hire Me</a>
          </Button>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl pt-28 px-8 md:hidden"
        >
          <div className="flex flex-col gap-6 text-center">
            {['About', 'Skills', 'Projects', 'Education'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-bold text-slate-800"
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      )}

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-300/30 rounded-full blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-300/30 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-6 text-center md:text-left order-2 md:order-1"
          >
            <motion.div variants={fadeInUp} className="inline-block">
              <Badge variant="outline" className="px-4 py-1.5 border-blue-200 bg-blue-50 text-blue-700 text-xs uppercase tracking-wider font-semibold rounded-full">
                Available for work
              </Badge>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
              Backend <span className="text-slate-300">Logic.</span> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                Frontend Magic.
              </span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg text-slate-600 max-w-lg mx-auto md:mx-0 leading-relaxed">
              Hi, I'm <strong>{portfolioData.name}</strong>. A passionate {portfolioData.title} crafting seamless digital experiences with clean code and modern tools.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <Button size="lg" className="rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/30 px-8">
                <a href="#projects">View Projects</a>
              </Button>
              <div className="flex gap-3 justify-center">
                <a href={portfolioData.contact.github} className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-500 hover:scale-110 transition-all shadow-sm">
                  <Github size={20} />
                </a>
                <a href={portfolioData.contact.linkedin} className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-500 hover:scale-110 transition-all shadow-sm">
                  <Linkedin size={20} />
                </a>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center relative order-1 md:order-2"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Spinning Ring */}
              <div className="absolute inset-0 border-2 border-dashed border-slate-200 rounded-full animate-[spin_10s_linear_infinite]"></div>
              
              <div className="absolute inset-4 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-2xl opacity-60"></div>
              
              {/* Avatar */}
              <Avatar className="w-full h-full border-[6px] border-white shadow-2xl relative z-10">
                <AvatarImage src="/profile.jpg" alt="Shine Paul" className="object-cover" />
                <AvatarFallback className="text-6xl bg-slate-50 text-slate-300">SP</AvatarFallback>
              </Avatar>

              {/* Floating Tech Badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }} 
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -left-4 top-20 bg-white p-3 rounded-xl shadow-lg border border-slate-100 z-20"
              >
                <Code2 className="text-blue-500 w-6 h-6" />
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }} 
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -right-4 bottom-20 bg-white p-3 rounded-xl shadow-lg border border-slate-100 z-20"
              >
                <Database className="text-purple-500 w-6 h-6" />
              </motion.div>
            </div>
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
      <section id="skills" className="py-24 relative bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Technical Expertise</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SkillCard icon={<Code2 className="text-blue-600" />} title="Languages" skills={portfolioData.skills.languages} delay={0.1} />
            <SkillCard icon={<Globe className="text-indigo-600" />} title="Web Tech" skills={portfolioData.skills.web} delay={0.2} />
            <SkillCard icon={<Terminal className="text-emerald-600" />} title="Tools" skills={portfolioData.skills.tools} delay={0.3} />
            <SkillCard icon={<Database className="text-orange-600" />} title="Databases" skills={portfolioData.skills.database} delay={0.4} />
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold text-slate-900 mb-12 text-center"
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
                <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 bg-white h-full flex flex-col hover:-translate-y-2">
                  <div className={`h-2 w-full bg-gradient-to-r ${project.gradient}`}></div>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-xl font-bold group-hover:text-blue-600 transition-colors">{project.title}</CardTitle>
                      <ExternalLink className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors" />
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col justify-between">
                    <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <Badge key={t} variant="secondary" className="bg-slate-50 text-slate-700 border border-slate-100">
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
      <section id="education" className="py-24 bg-white relative overflow-hidden">
        {/* Decorative BG */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl -z-10 opacity-50"></div>

         <div className="max-w-4xl mx-auto px-6">
           <motion.h2 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             className="text-3xl font-bold text-slate-900 mb-16 text-center"
           >
             Education Journey
           </motion.h2>
           
           <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-100 before:via-blue-200 before:to-transparent">
             {portfolioData.education.map((edu, idx) => (
               <motion.div 
                 key={idx} 
                 initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: idx * 0.2 }}
                 className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
               >
                 <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-blue-100 group-hover:bg-blue-600 group-hover:scale-110 shadow-md z-10 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-all duration-300">
                   <div className="w-2.5 h-2.5 bg-blue-500 rounded-full group-hover:bg-white"></div>
                 </div>
                 
                 <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all">
                   <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-slate-900 text-lg">{edu.degree}</h3>
                      <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">{edu.year}</span>
                   </div>
                   <div className="text-slate-500 font-medium">{edu.school}</div>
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
          <div className="flex gap-4">
             <Button variant="outline" className="border-slate-700 bg-transparent text-white hover:bg-white hover:text-black rounded-full" asChild>
               <a href={`mailto:${portfolioData.contact.email}`}><Mail className="mr-2 w-4 h-4" /> Email Me</a>
             </Button>
          </div>
        </div>
        <Separator className="bg-slate-800 my-8 max-w-6xl mx-auto" />
        <div className="text-center text-slate-600 text-sm">
          © {new Date().getFullYear()} Shine Paul. Built with React, Tailwind & Framer Motion.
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
      whileHover={{ y: -5 }}
      className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300"
    >
      <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-4 text-slate-700">
        {React.cloneElement(icon, { size: 24 })}
      </div>
      <h3 className="font-bold text-lg text-slate-900 mb-3">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <span key={idx} className="px-2.5 py-1 bg-slate-50 text-slate-600 text-xs rounded-md font-medium border border-slate-100">
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}