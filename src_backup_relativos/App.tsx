import { useState, useMemo } from 'react';
import { generateModes, NOTES_FLAT, NOTES_SHARP } from './utils/musicTheory';

function App() {
  const [selectedNote, setSelectedNote] = useState('F');
  const [useFlats, setUseFlats] = useState(false);

  const currentNotes = useFlats ? NOTES_FLAT : NOTES_SHARP;
  
  const modes = useMemo(() => {
    return generateModes(selectedNote, useFlats);
  }, [selectedNote, useFlats]);

  // Make sure the selected note exists in the current alphabet, 
  // otherwise we might want to swap it or just keep it (musicTheory handles fallbacks).
  
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 relative overflow-hidden font-sans pb-20">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/20 blur-[120px] pointer-events-none" />

      <main className="max-w-7xl mx-auto px-6 pt-12 relative z-10">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            Calculadora de Acordes
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Descubra as escalas, tríades e tétrades para qualquer tom usando a teoria dos modos gregos.
          </p>
        </header>

        <section className="glass-panel p-6 mb-12 flex flex-col md:flex-row items-center justify-center gap-8 max-w-3xl mx-auto">
          <div className="flex flex-col gap-2 w-full md:w-auto">
            <label className="text-sm font-medium text-slate-400 uppercase tracking-wider">Tom (Key)</label>
            <select 
              value={selectedNote} 
              onChange={(e) => setSelectedNote(e.target.value)}
              className="bg-slate-800/80 border border-slate-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all cursor-pointer min-w-[150px]"
            >
              {currentNotes.map(note => (
                <option key={note} value={note}>{note}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2 w-full md:w-auto">
            <label className="text-sm font-medium text-slate-400 uppercase tracking-wider">Acidentes</label>
            <div className="flex items-center gap-4 bg-slate-800/80 border border-slate-700 rounded-lg p-1">
              <button 
                onClick={() => setUseFlats(false)}
                className={`flex-1 px-6 py-2 rounded-md font-medium transition-colors ${!useFlats ? 'bg-primary text-slate-900 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-700/50'}`}
              >
                Sustenidos (#)
              </button>
              <button 
                onClick={() => setUseFlats(true)}
                className={`flex-1 px-6 py-2 rounded-md font-medium transition-colors ${useFlats ? 'bg-accent text-slate-900 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-700/50'}`}
              >
                Bemóis (b)
              </button>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {modes.map((mode) => (
            <div key={mode.name} className="glass-card p-6 flex flex-col h-full group">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-700/50">
                <h2 className="text-2xl font-bold text-slate-100 flex items-baseline gap-2">
                  <span className="text-primary/80 text-xl font-mono">{mode.degree}</span> 
                  {mode.name}
                </h2>
              </div>
              
              <div className="flex-grow flex flex-col gap-5">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">Escala Completa</h3>
                  <div className="flex flex-wrap gap-2">
                    {mode.notes.map((note, i) => (
                      <span key={i} className="bg-slate-800/80 text-slate-300 px-3 py-1 rounded border border-slate-700 text-sm font-medium">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/30 group-hover:border-primary/30 transition-colors">
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-1">Tríade</h3>
                    <div className="text-2xl font-bold text-primary mb-2">{mode.triadName}</div>
                    <div className="text-sm text-slate-400">{mode.triadNotes.join(' - ')}</div>
                  </div>
                  
                  <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/30 group-hover:border-accent/30 transition-colors">
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-1">Tétrade</h3>
                    <div className="text-2xl font-bold text-accent mb-2">{mode.tetradName}</div>
                    <div className="text-sm text-slate-400">{mode.tetradNotes.join(' - ')}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
