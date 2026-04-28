import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  RotateCcw, 
  Play, 
  CheckCircle2, 
  XCircle, 
  BookOpen, 
  ChevronRight,
  Ear,
  Headphones,
  Info,
  MessageCircle
} from 'lucide-react';
import { VERB_THEORY, PEDRO_QUESTIONS, PEDRO_IMAGE } from './constants';

export default function App() {
  const [gameState, setGameState] = useState<'start' | 'theory' | 'playing' | 'end'>('start');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const shuffledQuestions = useMemo(() => {
    return [...PEDRO_QUESTIONS].sort(() => Math.random() - 0.5);
  }, [gameState === 'playing']);

  const currentQuestion = shuffledQuestions[currentIndex];

  const handleChoice = (choice: string) => {
    if (feedback) return;

    if (choice === currentQuestion.target) {
      setFeedback('correct');
      setScore(s => s + 1);
    } else {
      setFeedback('incorrect');
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentIndex < shuffledQuestions.length - 1) {
        setCurrentIndex(i => i + 1);
      } else {
        setGameState('end');
      }
    }, 1500);
  };

  const restart = () => {
    setGameState('start');
    setCurrentIndex(0);
    setScore(0);
    setFeedback(null);
  };

  return (
    <div className="min-h-screen bg-[#050510] text-slate-100 font-sans overflow-x-hidden flex flex-col items-center justify-center p-4">
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_50%_40%,#1e1b4b_0%,#020617_100%)]" />
      <div className="fixed inset-0 pointer-events-none -z-10 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

      <AnimatePresence mode="wait">
        {gameState === 'start' && (
          <motion.div
            key="start"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="w-full max-w-2xl bg-slate-900/40 backdrop-blur-3xl p-12 md:p-16 rounded-[4rem] border border-white/5 shadow-2xl text-center"
          >
            <div className="mb-10 flex justify-center">
              <div className="relative">
                <motion.div 
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-40 h-40 rounded-[3rem] overflow-hidden border-4 border-white/10 shadow-2xl"
                >
                  <img src={PEDRO_IMAGE} alt="Pedro" className="w-full h-full object-cover" />
                </motion.div>
                <div className="absolute -bottom-4 -right-4 bg-yellow-500 p-4 rounded-2xl shadow-xl border-4 border-slate-900">
                  <Ear className="w-8 h-8 text-black" />
                </div>
              </div>
            </div>

            <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter italic uppercase text-transparent bg-clip-text bg-gradient-to-br from-white via-indigo-200 to-indigo-900 leading-none">
              OÍR vs<br/>ESCUCHAR
            </h1>
            <p className="text-slate-500 font-bold uppercase tracking-[0.5em] mb-12 text-xs">Aprende con Pedro</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button 
                onClick={() => setGameState('theory')}
                className="py-6 bg-slate-800 hover:bg-slate-700 text-white rounded-[2.5rem] font-black text-xl flex items-center justify-center gap-3 border-b-6 border-black"
              >
                <BookOpen className="w-6 h-6" />
                TEORÍA
              </button>
              <button 
                onClick={() => setGameState('playing')}
                className="py-6 bg-white text-slate-900 rounded-[2.5rem] font-black text-xl hover:scale-105 transition-all flex items-center justify-center gap-3 border-b-6 border-slate-300 shadow-xl"
              >
                <Play className="w-6 h-6 fill-slate-900" />
                JUGAR
              </button>
            </div>
          </motion.div>
        )}

        {gameState === 'theory' && (
          <motion.div
            key="theory"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="w-full max-w-5xl bg-slate-900/40 backdrop-blur-3xl p-8 md:p-14 rounded-[3.5rem] border border-white/5 shadow-2xl overflow-y-auto max-h-[90vh]"
          >
            <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-8">
              <div className="flex items-center gap-6">
                 <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center">
                   <BookOpen className="w-8 h-8 text-slate-900" />
                 </div>
                 <div>
                   <h2 className="text-3xl font-black italic uppercase tracking-tight text-white">Gramática</h2>
                   <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Conjugación de Verbos</p>
                 </div>
              </div>
              <button 
                onClick={() => setGameState('start')}
                className="p-4 hover:bg-white/10 rounded-full transition-all"
              >
                <RotateCcw className="w-8 h-8" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
              {VERB_THEORY.map((v, idx) => (
                <div key={idx} className="bg-indigo-950/20 p-8 rounded-[3rem] border border-white/5">
                  <div className="flex items-center gap-4 mb-4">
                    {v.verb === 'Oír' ? <Ear className="w-8 h-8 text-amber-500" /> : <Headphones className="w-8 h-8 text-blue-500" />}
                    <h3 className="text-4xl font-black italic text-white uppercase">{v.verb}</h3>
                  </div>
                  <p className="text-slate-400 font-bold text-sm mb-8 uppercase tracking-widest leading-loose bg-white/5 p-4 rounded-2xl">{v.meaning}</p>
                  
                  <div className="space-y-2">
                    {v.conjugations.map((c, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-black/30 rounded-2xl border border-white/5">
                        <span className="text-slate-500 font-black uppercase text-xs">{c.subject}</span>
                        <span className="text-2xl font-black italic text-indigo-200">{c.form}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-amber-500/10 p-8 rounded-[3rem] border border-amber-500/20 flex items-start gap-6 mb-10">
               <Info className="w-10 h-10 text-amber-500 flex-shrink-0" />
               <div>
                 <h4 className="font-black text-amber-500 uppercase text-xs tracking-widest mb-2">Nota Importante</h4>
                 <p className="text-slate-300 text-sm md:text-base leading-relaxed font-medium">
                   <b className="text-white uppercase italic">OÍR</b> es para el sentido del oído (percepción física). <br/>
                   <b className="text-white uppercase italic">ESCUCHAR</b> es para prestar atención (acción voluntaria).
                 </p>
               </div>
            </div>

            <button 
              onClick={() => setGameState('playing')}
              className="w-full py-8 bg-white text-slate-900 rounded-[2.5rem] font-black text-2xl hover:scale-[1.02] shadow-2xl flex items-center justify-center gap-4"
            >
              EMPEZAR EL JUEGO <ChevronRight className="w-8 h-8" />
            </button>
          </motion.div>
        )}

        {gameState === 'playing' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full max-w-5xl flex flex-col items-center"
          >
            {/* Header HUD */}
            <div className="w-full flex justify-between items-center mb-10 px-4 max-w-4xl">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-[-5deg]">
                  <span className="text-2xl font-black italic">{currentIndex + 1}</span>
                </div>
                <div className="hidden sm:block">
                   <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">PROGRESO</div>
                   <div className="text-xl font-black italic">{currentIndex + 1} / {shuffledQuestions.length}</div>
                </div>
              </div>

              <div className="bg-slate-900/80 px-8 py-3 rounded-full border border-indigo-500/20 shadow-2xl flex items-center gap-4">
                 <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                 <span className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Score</span>
                 <span className="text-2xl font-black italic">{score}</span>
              </div>
            </div>

            <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-6 gap-8 items-center">
              
              {/* Pedro Column */}
              <div className="lg:col-span-2 flex flex-col items-center">
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  className="relative"
                >
                  <div className="w-48 h-48 md:w-64 md:h-64 rounded-[3.5rem] overflow-hidden border-8 border-slate-900 shadow-2xl relative z-10">
                    <img src={PEDRO_IMAGE} alt="Pedro" className="w-full h-full object-cover" />
                  </div>
                  
                  {/* Speech Bubble */}
                  <div className="absolute -top-12 -right-12 z-20">
                    <motion.div 
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="bg-white text-slate-900 p-4 rounded-3xl rounded-bl-none shadow-2xl flex items-center gap-2"
                    >
                      <MessageCircle className="w-6 h-6 fill-slate-200" />
                      <span className="font-black italic uppercase text-xs">¿Cuál es?</span>
                    </motion.div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-indigo-600 rounded-full blur-2xl opacity-50" />
                  <div className="absolute top-1/2 -left-12 w-24 h-24 bg-indigo-400/10 rounded-full blur-3xl" />
                </motion.div>
              </div>

              {/* Question Column */}
              <div className="lg:col-span-4 relative">
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={currentIndex}
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 1.05, opacity: 0 }}
                    className="bg-slate-900/50 backdrop-blur-2xl border border-white/10 p-10 md:p-16 rounded-[4rem] w-full text-center relative overflow-hidden shadow-2xl"
                  >
                    <h2 className="text-3xl md:text-5xl font-black mb-6 italic tracking-tighter uppercase leading-tight text-white underline decoration-indigo-500/50 decoration-4 underline-offset-8">
                       "{currentQuestion.prompt}"
                    </h2>
                    <p className="text-slate-400 font-bold mb-12 text-sm md:text-xl italic uppercase tracking-wider">
                       ({currentQuestion.translation})
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {currentQuestion.choices.map(choice => (
                        <button
                          key={choice}
                          disabled={!!feedback}
                          onClick={() => handleChoice(choice)}
                          className={`py-6 rounded-3xl font-black text-2xl transition-all border-b-8 shadow-xl ${
                            feedback === 'correct' && choice === currentQuestion.target
                              ? 'bg-emerald-500 border-emerald-800 text-white scale-105'
                              : feedback === 'incorrect' && choice === currentQuestion.target
                              ? 'bg-rose-500 border-rose-800 text-white'
                              : 'bg-slate-800 border-slate-950 text-slate-100 hover:bg-slate-700 hover:-translate-y-1'
                          }`}
                        >
                          {choice}
                        </button>
                      ))}
                    </div>

                    {/* In-Question Feedback */}
                    <AnimatePresence>
                      {feedback && (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className={`absolute inset-0 z-30 flex flex-col items-center justify-center backdrop-blur-xl rounded-[4rem] ${feedback === 'correct' ? 'bg-emerald-500/10' : 'bg-rose-500/10'}`}
                        >
                           {feedback === 'correct' ? (
                             <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center">
                                <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(16,185,129,0.5)]">
                                   <CheckCircle2 className="w-14 h-14 text-white" />
                                </div>
                                <div className="text-5xl font-black uppercase italic text-white tracking-widest">¡BIEN!</div>
                             </motion.div>
                           ) : (
                             <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center p-8">
                                <div className="w-24 h-24 bg-rose-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(244,63,94,0.5)]">
                                   <XCircle className="w-14 h-14 text-white" />
                                </div>
                                <div className="text-5xl font-black uppercase italic text-rose-500 mb-4 tracking-tighter">ERROR</div>
                                <div className="px-8 py-3 bg-white/10 rounded-2xl text-white font-black uppercase text-xl italic border border-white/10">
                                   {currentQuestion.target}
                                </div>
                             </motion.div>
                           )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </motion.div>
        )}

        {gameState === 'end' && (
          <motion.div
            key="end"
            initial={{ opacity: 0, translateY: 40 }}
            animate={{ opacity: 1, translateY: 0 }}
            className="w-full max-w-xl bg-slate-900/60 backdrop-blur-3xl p-16 md:p-24 rounded-[5rem] border border-white/5 shadow-2xl text-center relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-r from-indigo-500 via-rose-500 to-indigo-500" />
            
            <div className="relative mb-12">
              <Trophy className="w-40 h-40 text-yellow-400 mx-auto drop-shadow-[0_0_40px_rgba(250,204,21,0.5)]" />
              <motion.div 
                animate={{ scale: [1, 1.3, 1], rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-8 border-dashed border-white/5 rounded-full scale-125"
              />
            </div>
            
            <h1 className="text-6xl font-black mb-6 italic tracking-tighter uppercase leading-none text-white">
              ¡EXCELENTE!
            </h1>
            <p className="text-slate-500 font-bold mb-14 uppercase tracking-[0.4em] text-xs leading-relaxed">
              Puntuación Final Obtenida
            </p>
            
            <div className="flex justify-center items-center mb-16 px-10">
               <div className="text-9xl font-black text-white italic tracking-tighter relative">
                 {score}
                 <span className="text-4xl text-slate-700 absolute -bottom-6 -right-10 italic">/ {shuffledQuestions.length}</span>
               </div>
            </div>

            <button 
              onClick={restart}
              className="w-full py-8 bg-white text-slate-900 rounded-[3rem] font-black text-3xl hover:scale-105 transition-all shadow-2xl flex items-center justify-center gap-4 border-b-8 border-slate-300"
            >
              <RotateCcw className="w-10 h-10" />
              REINICIAR
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Elements */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
         <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-indigo-500/10 blur-[150px] rounded-full animate-pulse" />
         <div className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] bg-rose-500/10 blur-[150px] rounded-full animate-pulse [animation-delay:2.5s]" />
      </div>
    </div>
  );
}
