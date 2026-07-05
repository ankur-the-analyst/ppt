'use client';

import { motion } from 'motion/react';
import { ClipboardList, Laptop, FileSignature } from 'lucide-react';

export default function Slide5Assessment() {
  const assessments = [
    {
      title: 'Quizzes (2)',
      icon: ClipboardList,
      co: [
        { label: 'CO1', marks: 10 },
        { label: 'CO2', marks: 10 }
      ],
      total: 20,
      colorClasses: {
        bg: 'bg-slate-50',
        text: 'text-slate-600',
        progress: 'bg-slate-500'
      }
    },
    {
      title: 'Lab Practical Tests (2)',
      icon: Laptop,
      co: [
        { label: 'CO1', marks: 10 },
        { label: 'CO2', marks: 30 }
      ],
      total: 40,
      colorClasses: {
        bg: 'bg-gray-50',
        text: 'text-gray-600',
        progress: 'bg-gray-500'
      }
    },
    {
      title: 'Final Lab Exam (1)',
      icon: FileSignature,
      co: [
        { label: 'CO1', marks: 10 },
        { label: 'CO2', marks: 10 },
        { label: 'CO3', marks: 20 }
      ],
      total: 40,
      colorClasses: {
        bg: 'bg-zinc-50',
        text: 'text-zinc-600',
        progress: 'bg-zinc-500'
      }
    }
  ];

  return (
    <section className="h-screen w-screen flex flex-col justify-center items-center relative overflow-hidden shrink-0 bg-slate-50 px-8">
      <div className="z-10 w-full max-w-6xl mx-auto flex flex-col gap-12">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 font-poppins mb-4">
            Evaluation Framework
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            A comprehensive continuous assessment model totaling 100 marks.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {assessments.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col h-full relative overflow-hidden"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-12 h-12 rounded-2xl ${item.colorClasses.bg} flex items-center justify-center ${item.colorClasses.text}`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-xl">{item.title}</h3>
              </div>
              
              <div className="space-y-4 mb-8 flex-grow">
                {item.co.map((co, j) => (
                  <div key={j}>
                    <div className="flex justify-between text-sm font-medium mb-1.5 text-slate-600">
                      <span>{co.label}</span>
                      <span>{co.marks} Marks</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(co.marks / item.total) * 100}%` }}
                        transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                        className={`${item.colorClasses.progress} h-2 rounded-full`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className={`pt-6 flex justify-between items-end`}>
                <span className="text-slate-500 font-medium text-sm">Total Contribution</span>
                <span className={`text-3xl font-bold ${item.colorClasses.text}`}>{item.total}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Grand Total Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-4 bg-slate-900 rounded-3xl p-8 flex items-center justify-between text-white shadow-xl"
        >
          <div>
            <h3 className="text-2xl font-bold font-poppins">Grand Total</h3>
            <p className="text-slate-400">Total assessment weightage</p>
          </div>
          <div className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-slate-200 to-slate-400">
            100
          </div>
        </motion.div>

      </div>
    </section>
  );
}
