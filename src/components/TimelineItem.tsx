'use client';

import { motion } from 'framer-motion';
import { Language } from '../data/languages';

interface Props {
  data: Language;
  index: number;
}

export default function TimelineItem({ data, index }: Props) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
      className={`flex flex-col md:flex-row items-center justify-between w-full mb-16 ${
        isEven ? 'md:flex-row-reverse' : ''
      }`}
    >
      {/* Card da Linguagem */}
      <div className="w-full md:w-5/12 p-8 bg-surface-light/50 backdrop-blur-sm rounded-2xl shadow-xl border border-white/5 hover:border-brand/30 transition-colors duration-300">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-3xl font-black text-brand">{data.year}</span>
          <h3 className="text-2xl font-bold text-white tracking-wide">{data.name}</h3>
        </div>
        <div className="space-y-4">
          <p className="text-zinc-300 leading-relaxed text-sm md:text-base">
            <strong className="text-white block mb-1 text-xs uppercase tracking-wider">Evolução</strong>
            {data.evolution}
          </p>
          <p className="text-zinc-300 leading-relaxed text-sm md:text-base">
            <strong className="text-white block mb-1 text-xs uppercase tracking-wider">Inovações</strong>
            {data.innovations}
          </p>
        </div>
      </div>
      
      {/* Marcador central */}
      <div className="hidden md:flex w-2/12 justify-center relative">
        <motion.div 
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, type: "spring" }}
          className="w-5 h-5 bg-surface-dark rounded-full border-4 border-brand shadow-[0_0_10px_rgba(99,102,241,0.6)] z-10" 
        />
      </div>
      
      <div className="hidden md:block w-5/12" />
    </motion.div>
  );
}
