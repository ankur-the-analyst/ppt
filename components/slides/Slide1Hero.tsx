'use client';

import { motion } from 'motion/react';
import { Terminal, Database, LineChart, Code2, GraduationCap } from 'lucide-react';

export default function Slide1Hero() {
  return (
    <section className="h-screen w-screen flex flex-col justify-center items-center relative overflow-hidden shrink-0 bg-slate-50 px-8">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Animated grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="z-10 w-full max-w-6xl mx-auto flex flex-col items-center justify-center text-center gap-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-4"
        >
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-slate-900 font-poppins flex flex-col items-center gap-4">
            <span>
              HANDS-ON <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-600 to-slate-900">
                PYTHON TOOL
              </span>
            </span>
            <span className="text-3xl md:text-4xl text-slate-400 font-normal tracking-normal mt-2">
              (1.5 credits)
            </span>
          </h1>

          <div className="flex flex-col items-center justify-center mt-12 text-center space-y-2">
            <h2 className="text-slate-800 font-bold text-2xl md:text-4xl uppercase tracking-wider">
              TLEP Presentation
            </h2>
            <p className="text-slate-600 text-xl md:text-2xl font-medium">
              By Prof. Ankur Madan
            </p>
            <p className="text-slate-500 text-lg md:text-xl">
              (Course Coordinator)
            </p>
          </div>
        </motion.div>



        {/* Facilitators */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl"
        >
          {[
            { name: 'Dr. Manish Verma', email: 'manish.verma@glbimr.org' },
            { name: 'Prof. Hasan Haider Jafri', email: 'hasanhaider.jafri@glbimr.org' },
            { name: 'Prof. Ankur Madan', email: 'ankur.madan@glbimr.org' },
          ].map((prof, i) => (
            <div key={i} className="flex flex-col items-center p-6 bg-white/40 backdrop-blur-sm rounded-3xl border border-white/60 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mb-3 text-slate-600 font-bold text-lg">
                {prof.name.split(' ').map(n => n[0]).join('').slice(0,2)}
              </div>
              <h3 className="font-semibold text-slate-800">{prof.name}</h3>
              <p className="text-sm text-slate-500 mt-1">{prof.email}</p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
