'use client';

import { motion } from 'motion/react';
import { ArrowRight, Activity, Network } from 'lucide-react';

export default function Slide6Conclusion() {
  const tableData = [
    { co: 'CO-1', po1: '1', po2: '', po3: '', po4: '', po5: '', po6: '', po7: '3' },
    { co: 'CO-2', po1: '', po2: '2', po3: '', po4: '', po5: '1', po6: '', po7: '3' },
    { co: 'CO-3', po1: '', po2: '2', po3: '', po4: '', po5: '1', po6: '', po7: '3' },
    { co: 'PO (AVG. SCORE)', po1: '1', po2: '2', po3: '', po4: '', po5: '1', po6: '', po7: '3' },
  ];

  return (
    <section className="h-screen w-screen flex flex-col justify-center items-center relative overflow-hidden shrink-0 bg-slate-50 px-8">
      
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-slate-100/50 to-gray-100/50 rounded-full blur-3xl mix-blend-multiply" />
      </div>

      <div className="z-10 w-full max-w-6xl mx-auto flex flex-col items-center gap-16 text-center">
        
        {/* Mapping Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          <div className="flex items-center justify-center gap-2 text-slate-500 font-medium mb-4">
            <Network className="w-5 h-5" />
            <span className="uppercase tracking-wider text-sm">Outcomes Matrix</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 font-poppins mb-12">
            Program Outcomes Mapping
          </h2>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-4xl mx-auto overflow-hidden bg-white rounded-3xl border border-slate-200 shadow-sm"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-200">
                    <th className="p-4 font-semibold text-slate-900 border-r border-slate-200 text-center bg-white">COs / POs</th>
                    {['PO-1', 'PO-2', 'PO-3', 'PO-4', 'PO-5', 'PO-6', 'PO-7'].map((po) => (
                      <th key={po} className="p-4 font-semibold text-slate-700 text-center text-sm">{po}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, i) => (
                    <tr 
                      key={i}
                      className={`border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors ${row.co.includes('AVG') ? 'bg-slate-50 font-semibold' : ''}`}
                    >
                      <td className="p-4 text-slate-900 border-r border-slate-200 bg-white font-medium">
                        {row.co}
                      </td>
                      <td className="p-4 text-center text-slate-700">{row.po1}</td>
                      <td className="p-4 text-center text-slate-700">{row.po2}</td>
                      <td className="p-4 text-center text-slate-700">{row.po3}</td>
                      <td className="p-4 text-center text-slate-700">{row.po4}</td>
                      <td className="p-4 text-center text-slate-700">{row.po5}</td>
                      <td className="p-4 text-center text-slate-700">{row.po6}</td>
                      <td className="p-4 text-center text-slate-700">{row.po7}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>

        <div className="w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        {/* Final CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col items-center gap-8"
        >
          <h3 className="text-2xl md:text-4xl font-bold text-slate-900 font-poppins">
            Harness Python for Business Analytics & Data-Driven Decision Making
          </h3>
          
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-medium transition-all shadow-lg hover:shadow-slate-500/25 flex items-center gap-2 group">
              Launch Program
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 rounded-full font-medium transition-all shadow-sm">
              View Curriculum
            </button>
            <button className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-medium transition-all shadow-lg flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Start Learning
            </button>
          </div>

          <p className="text-slate-500 font-medium text-sm mt-8 uppercase tracking-widest">
            Designed for Academic Excellence & Experiential Learning
          </p>
        </motion.div>

      </div>
    </section>
  );
}
