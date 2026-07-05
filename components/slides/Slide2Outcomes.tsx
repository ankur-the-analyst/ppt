'use client';

import { motion } from 'motion/react';
import { BookOpen, TableProperties, BarChart3, Target } from 'lucide-react';

export default function Slide2Outcomes() {
  const outcomes = [
    {
      co: 'CO-1',
      desc: 'Learn fundamental Python concepts and syntax, including data types, control structures, and functions.',
      bloom: 'L1',
      icon: BookOpen,
      color: 'from-slate-400 to-slate-600',
      bg: 'bg-slate-50'
    },
    {
      co: 'CO-2',
      desc: 'Utilize Pandas library to manipulate and explore data, including reading, filtering, and aggregating datasets in DataFrames and data files.',
      bloom: 'L3',
      icon: TableProperties,
      color: 'from-gray-400 to-gray-600',
      bg: 'bg-gray-50'
    },
    {
      co: 'CO-3',
      desc: 'Create basic visualizations to represent and analyze business data effectively.',
      bloom: 'L4',
      icon: BarChart3,
      color: 'from-slate-500 to-slate-700',
      bg: 'bg-slate-50'
    }
  ];

  return (
    <section className="h-screen w-screen flex flex-col justify-center items-center relative overflow-hidden shrink-0 bg-slate-50 px-8">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-slate-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="z-10 w-full max-w-7xl mx-auto flex flex-col gap-16">
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-2 text-slate-600 font-medium mb-4">
            <Target className="w-5 h-5" />
            <span className="uppercase tracking-wider text-sm">Course Outcomes</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 font-poppins leading-tight">
            Mapping Knowledge to <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-600 to-slate-900">
              Measurable Results
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {outcomes.map((outcome, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-16 h-16 rounded-2xl ${outcome.bg} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300`}>
                <outcome.icon className="w-8 h-8 text-slate-700" />
              </div>
              
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-slate-900">{outcome.co}</h3>
                <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-semibold text-slate-600">
                  Bloom's: {outcome.bloom}
                </span>
              </div>
              
              <p className="text-slate-600 leading-relaxed mb-8">
                {outcome.desc}
              </p>

              {/* Progress/Skill meter representation */}
              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-slate-100 rounded-b-3xl overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ duration: 1, delay: 0.5 + (i * 0.2) }}
                  className={`h-full bg-gradient-to-r ${outcome.color}`}
                />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
