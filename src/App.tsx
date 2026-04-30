import { useState, useMemo } from 'react';
import { generateModes, NOTES_FLAT, NOTES_SHARP } from './utils/musicTheory';

function App() {
  const [selectedNote, setSelectedNote] = useState('F');
  const [useFlats, setUseFlats] = useState(false);
  const [targetNote, setTargetNote] = useState('D');

  const currentNotes = useFlats ? NOTES_FLAT : NOTES_SHARP;
  
  const modes = useMemo(() => {
    return generateModes(selectedNote, useFlats);
  }, [selectedNote, useFlats]);

  const hasTargetNote = (notes: string[]) => {
    if (!targetNote) return false;
    return notes.includes(targetNote);
  };

  const renderTable = (title: string, dataKey: 'triads' | 'tetrads') => (
    <div className="w-full overflow-x-auto mb-12 rounded-xl border border-slate-700/50 shadow-2xl glass-panel">
      <div className="bg-slate-900/60 px-6 py-4 border-b border-slate-700/50">
        <h2 className="text-xl font-bold text-slate-100 text-center">{title}</h2>
      </div>
      <table className="w-full text-sm text-left">
        <thead className="text-xs text-slate-300 uppercase bg-slate-800/80 border-b border-slate-700/50">
          <tr>
            <th className="px-6 py-4 text-center border-r border-slate-700/50 w-56">Grau / Modo</th>
            {['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'].map((degree) => (
              <th key={degree} className="px-4 py-4 text-center border-r border-slate-700/20 last:border-0">{degree}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {modes.map((mode) => (
            <tr key={mode.name} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
              <td className="px-6 py-4 border-r border-slate-700/50 bg-slate-800/20">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-700 text-xs font-bold text-slate-300">
                    {mode.degree}
                  </span>
                  <span className="font-medium text-slate-200">{mode.name}</span>
                </div>
              </td>
              {mode[dataKey].map((chord, i) => {
                const highlighted = hasTargetNote(chord.notes);
                return (
                  <td 
                    key={i} 
                    className={`px-4 py-4 text-center font-bold text-base transition-colors border-r border-slate-700/20 last:border-0 ${
                      highlighted ? 'bg-[#00b894] text-slate-900 shadow-inner' : 'text-slate-200'
                    }`}
                  >
                    {chord.name}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 relative overflow-x-hidden font-sans pb-20">
      {/* Background decorations */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[120px] pointer-events-none" />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-12 relative z-10">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            Calculadora de Acordes
          </h1>
        </header>

        <section className="glass-panel p-6 mb-12 flex flex-wrap items-end justify-center gap-6 max-w-4xl mx-auto">
          <div className="flex flex-col gap-2 flex-1 min-w-[140px]">
            <label className="text-sm font-medium text-slate-400 uppercase tracking-wider">Tom (Key)</label>
            <select 
              value={selectedNote} 
              onChange={(e) => setSelectedNote(e.target.value)}
              className="bg-slate-800/80 border border-slate-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all cursor-pointer w-full"
            >
              {currentNotes.map(note => (
                <option key={note} value={note}>{note}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2 flex-1 min-w-[140px]">
            <label className="text-sm font-medium text-slate-400 uppercase tracking-wider">Nota Alvo</label>
            <select 
              value={targetNote} 
              onChange={(e) => setTargetNote(e.target.value)}
              className="bg-slate-800/80 border border-slate-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all cursor-pointer w-full"
            >
              <option value="">Nenhuma</option>
              {currentNotes.map(note => (
                <option key={note} value={note}>{note}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2 w-full sm:w-auto">
            <label className="text-sm font-medium text-slate-400 uppercase tracking-wider">Acidentes</label>
            <div className="flex items-center gap-2 bg-slate-800/80 border border-slate-700 rounded-lg p-1 w-full h-[50px]">
              <button 
                onClick={() => setUseFlats(false)}
                className={`h-full flex-1 sm:flex-none px-6 rounded-md font-medium transition-colors ${!useFlats ? 'bg-primary text-slate-900 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-700/50'}`}
              >
                Sustenidos (#)
              </button>
              <button 
                onClick={() => setUseFlats(true)}
                className={`h-full flex-1 sm:flex-none px-6 rounded-md font-medium transition-colors ${useFlats ? 'bg-accent text-slate-900 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-700/50'}`}
              >
                Bemóis (b)
              </button>
            </div>
          </div>
        </section>

        {renderTable('Tríades', 'triads')}
        {renderTable('Tétrades', 'tetrads')}

      </main>
    </div>
  );
}

export default App;
