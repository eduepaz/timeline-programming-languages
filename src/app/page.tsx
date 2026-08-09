import TimelineItem from '@/src/components/TimelineItem';
import { languages } from '@/src/data/languages';

export default function Home() {
  const sortedData = [...languages].sort((a, b) => a.year - b.year);

  return (
    <main className="min-h-screen bg-surface-dark py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            A Evolução das <span className="text-brand">Linguagens</span>
          </h1>
          <p className="text-lg text-zinc-400">
            Uma linha do tempo pela história das linguagens de programação
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-surface-light shadow-[0_0_15px_rgba(99,102,241,0.3)] rounded" />
          
          {sortedData.map((lang, index) => (
            <TimelineItem key={lang.id} data={lang} index={index} />
          ))}
        </div>
      </div>
    </main>
  );
}
