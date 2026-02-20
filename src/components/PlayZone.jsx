import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Gamepad2, ArrowRight, Play } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const PlayZone = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.33 1"]
  });

  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <section 
      ref={ref} 
      id="play-zone" 
      className="py-16 sm:py-24 px-4 relative overflow-hidden flex flex-col items-center justify-center min-h-[60vh] sm:min-h-[80vh]"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent -z-10" />
      
      <motion.div
        style={{ scale: scaleProgress, opacity: opacityProgress }}
        className="max-w-5xl w-full mx-auto text-center"
      >
        <div className="mb-8 sm:mb-12 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 backdrop-blur-sm"
          >
            <Gamepad2 className="w-4 h-4" />
            <span className="text-sm font-medium">Interactive Gaming Zone</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 pb-2">
            Play Funny Tic Tac Toe
          </h2>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto px-4">
            Take a break and enjoy a funny game of Tic Tac Toe I created. No installation required.
          </p>
        </div>

        <motion.div 
          className="relative group perspective-1000 px-2 sm:px-0"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
          
          <Card className="relative bg-slate-900/90 border-slate-800 overflow-hidden rounded-xl aspect-[4/3] sm:aspect-video w-full max-w-4xl mx-auto shadow-2xl">
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:32px_32px]" />
            
            <CardContent className="flex flex-col items-center justify-center h-full p-0 relative z-10 text-center">
              
              {/* Game Preview Background */}
              <img 
                src="https://dummyimage.com/1600x900/0b0b2a/ffffff&text=Funny+Tic+Tac+Toe" 
                alt="Funny Tic Tac Toe preview"
                className="absolute inset-0 w-full h-full object-cover opacity-90 z-0"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-purple-900/50 to-slate-900/80 z-0" />
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors duration-500 z-20 p-4">
                <Button 
                  size="lg" 
                  className="bg-white text-black hover:bg-purple-500 hover:text-white transition-all transform hover:scale-105 rounded-full px-8 py-3 sm:px-10 sm:py-8 text-base sm:text-lg font-bold shadow-[0_0_20px_rgba(168,85,247,0.4)] border-2 sm:border-4 border-transparent hover:border-white/50 w-auto h-auto min-w-[140px]"
                  asChild
                >
                  <a href="https://play-me2026.netlify.app/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 sm:gap-3">
                     <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current shrink-0" />
                     <span>PLAY NOW</span>
                  </a>
                </Button>
              </div>

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex justify-between items-end text-white/80 pointer-events-none z-20">
                <div className="text-left">
                  <h3 className="text-lg sm:text-2xl font-bold">Funny Tic Tac Toe</h3>
                  <p className="text-xs sm:text-sm text-slate-400">React • Interactive • Fun</p>
                </div>
                <div className="hidden sm:block">
                   <span className="text-[10px] sm:text-xs uppercase tracking-widest border border-white/20 px-3 py-1 rounded-full">3D Experience</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-4xl mx-auto">
           {[
             { title: "Immersive 3D", desc: "Built with cutting-edge WebGL technology." },
             { title: "Zero Lag", desc: "Optimized performance for smooth gameplay." },
             { title: "Interactive", desc: "Responsive controls and dynamic environments." }
           ].map((item, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1, duration: 0.5 }}
               className="p-6 rounded-xl bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm"
             >
               <h4 className="font-bold text-white mb-2">{item.title}</h4>
               <p className="text-sm text-slate-400">{item.desc}</p>
             </motion.div>
           ))}
        </div>
      </motion.div>
    </section>
  );
};

export default PlayZone;
