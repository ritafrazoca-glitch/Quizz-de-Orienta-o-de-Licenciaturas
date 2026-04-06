import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  RotateCcw, 
  CheckCircle2, 
  BarChart3, 
  Database, 
  Cpu, 
  Briefcase,
  ArrowRight,
  ArrowLeft,
  GraduationCap
} from 'lucide-react';
import { QUESTIONS, RESULTS } from './constants';
import { Course } from './types';

type QuizzState = 'intro' | 'quizz' | 'result';

export default function App() {
  const [state, setState] = useState<QuizzState>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(Course | null)[]>([]);

  const handleStart = () => {
    setState('quizz');
    setCurrentQuestionIndex(0);
    setAnswers(new Array(QUESTIONS.length).fill(null));
  };

  const handleAnswer = (course: Course) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = course;
    setAnswers(newAnswers);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Check if all questions are answered
      if (newAnswers.every(a => a !== null)) {
        setState('result');
      } else {
        // Find first unanswered question
        const firstUnanswered = newAnswers.findIndex(a => a === null);
        if (firstUnanswered !== -1) {
          setCurrentQuestionIndex(firstUnanswered);
        }
      }
    }
  };

  const handleRestart = () => {
    setState('intro');
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const goToQuestion = (index: number) => {
    setCurrentQuestionIndex(index);
  };

  const finalResults = useMemo(() => {
    if (state !== 'result') return [];

    const counts = answers.filter(a => a !== null).reduce((acc, course) => {
      acc[course!] = (acc[course!] || 0) + 1;
      return acc;
    }, {} as Record<Course, number>);

    let maxCount = 0;
    (Object.values(counts) as number[]).forEach(count => {
      if (count > maxCount) maxCount = count;
    });

    const winners = (Object.entries(counts) as [Course, number][])
      .filter(([_, count]) => count === maxCount)
      .map(([course, _]) => RESULTS[course]);

    return winners;
  }, [state, answers]);

  const progress = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-emerald-100">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
              <GraduationCap size={20} />
            </div>
            <span className="font-bold tracking-tight text-lg">NOVA IMS <span className="text-stone-400 font-normal">| Quizz</span></span>
          </div>
          {state === 'quizz' && (
            <div className="hidden sm:flex items-center gap-4">
              <div className="w-32 h-2 bg-stone-200 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-emerald-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-xs font-mono text-stone-500">{currentQuestionIndex + 1} / {QUESTIONS.length}</span>
            </div>
          )}
        </div>
      </header>

      <main className="pt-32 pb-20 px-6 max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {state === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-8"
            >
              <div className="space-y-4">
                <motion.h1 
                  className="text-4xl sm:text-6xl font-bold tracking-tight text-stone-900 leading-[1.1]"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  Qual é a licenciatura certa para ti?
                </motion.h1>
                <p className="text-lg text-stone-600 max-w-xl mx-auto leading-relaxed">
                  Responde a este quizz rápido e descobre qual das três licenciaturas da NOVA IMS mais combina com o teu perfil.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                {[
                  { icon: <Database className="text-emerald-600" />, title: "Ciência de Dados" },
                  { icon: <Briefcase className="text-emerald-600" />, title: "Gestão de Informação" },
                  { icon: <Cpu className="text-emerald-600" />, title: "Sistemas e Tecnologias de Informação" }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + (i * 0.1) }}
                    className="p-4 bg-white rounded-2xl border border-stone-200 shadow-sm flex flex-col items-center sm:items-start text-center sm:text-left"
                  >
                    {item.icon}
                    <h3 className="font-semibold mt-2 text-sm">{item.title}</h3>
                  </motion.div>
                ))}
              </div>

              <motion.button
                onClick={handleStart}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-stone-900 text-white rounded-full font-semibold transition-all hover:bg-stone-800 shadow-xl shadow-stone-200"
              >
                Começar Quizz
                <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
              </motion.button>

              <p className="text-xs text-stone-400">Demora menos de 2 minutos</p>
            </motion.div>
          )}

          {state === 'quizz' && (
            <motion.div
              key="quizz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                <div className="space-y-2 flex-1">
                  <span className="text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest">Pergunta {currentQuestionIndex + 1}</span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
                    {QUESTIONS[currentQuestionIndex].text}
                  </h2>
                </div>

                {/* Navigation Grid */}
                <div className="grid grid-cols-5 sm:grid-cols-4 lg:grid-cols-5 gap-1.5 p-3 bg-white rounded-2xl border border-stone-200 shadow-sm h-fit">
                  {QUESTIONS.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => goToQuestion(idx)}
                      className={`w-8 h-8 rounded-lg text-[10px] font-bold transition-all flex items-center justify-center
                        ${currentQuestionIndex === idx 
                          ? 'bg-stone-900 text-white shadow-lg scale-110 z-10' 
                          : answers[idx] !== null
                            ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                            : 'bg-stone-100 text-stone-400 hover:bg-stone-200'
                        }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {QUESTIONS[currentQuestionIndex].options.map((option, index) => (
                  <motion.button
                    key={option.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleAnswer(option.course)}
                    whileHover={{ x: 4, backgroundColor: '#f8fafc', borderColor: '#10b981' }}
                    className={`flex items-center justify-between p-5 text-left border rounded-2xl transition-all group hover:shadow-md
                      ${answers[currentQuestionIndex] === option.course 
                        ? 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500' 
                        : 'bg-white border-stone-200'
                      }`}
                  >
                    <span className={`font-medium ${answers[currentQuestionIndex] === option.course ? 'text-emerald-900' : 'text-stone-700'}`}>
                      {option.text}
                    </span>
                    {answers[currentQuestionIndex] === option.course ? (
                      <CheckCircle2 size={18} className="text-emerald-500" />
                    ) : (
                      <ChevronRight size={18} className="text-stone-300 group-hover:text-emerald-500 transition-colors" />
                    )}
                  </motion.button>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4">
                <button
                  onClick={handleBack}
                  disabled={currentQuestionIndex === 0}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all
                    ${currentQuestionIndex === 0 
                      ? 'text-stone-300 cursor-not-allowed' 
                      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                    }`}
                >
                  <ArrowLeft size={18} />
                  Anterior
                </button>

                {currentQuestionIndex === QUESTIONS.length - 1 && answers.every(a => a !== null) && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={() => setState('result')}
                    className="px-8 py-3 bg-emerald-600 text-white rounded-full font-bold shadow-lg hover:bg-emerald-700 transition-all flex items-center gap-2"
                  >
                    Ver Resultado
                    <ArrowRight size={18} />
                  </motion.button>
                )}
              </div>

              <div className="sm:hidden pt-4">
                <div className="w-full h-1 bg-stone-200 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-emerald-600"
                    animate={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {state === 'result' && finalResults.length > 0 && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-12 text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full mb-4">
                <CheckCircle2 size={32} />
              </div>
              
              <div className="space-y-8">
                {finalResults.map((result, idx) => (
                  <motion.div 
                    key={result.course}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.2 }}
                    className="p-8 bg-white rounded-3xl shadow-xl border border-stone-200 text-left space-y-6"
                  >
                    <div className="space-y-4">
                      <p className="text-stone-700 text-lg leading-relaxed whitespace-pre-wrap">
                        {result.description}
                      </p>
                    </div>
                    
                    <motion.a
                      href={result.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-stone-900 text-white rounded-full font-bold shadow-lg text-sm"
                    >
                      Saber mais sobre o curso
                      <ArrowRight size={18} />
                    </motion.a>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.button
                  onClick={handleRestart}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto px-10 py-4 bg-stone-900 text-white rounded-full font-semibold shadow-xl shadow-stone-200 flex items-center justify-center gap-2"
                >
                  <RotateCcw size={18} />
                  Repetir Quizz
                </motion.button>
              </div>

              <div className="pt-12 border-t border-stone-200 text-left space-y-4">
                <div className="p-6 bg-stone-100 rounded-2xl border border-stone-200">
                  <h4 className="font-bold text-stone-900 mb-2">Nota Final:</h4>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    Este quizz é apenas uma ferramenta de orientação para te ajudar a explorar as tuas opções. A escolha final deve ser baseada nos teus objetivos e numa análise detalhada de cada curso. Se tiveres dúvidas, fala connosco!
                  </p>
                </div>

                <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100 text-left">
                  <h4 className="font-bold text-emerald-900 mb-3">Se ainda tiveres dúvidas, podes:</h4>
                  <ul className="space-y-3 text-sm text-emerald-800">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                      <span>falar diretamente com a equipa de Admissions: <a href="mailto:admissions@novaims.unl.pt" className="font-bold underline decoration-emerald-300 hover:text-emerald-600 transition-colors">admissions@novaims.unl.pt</a></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                      <span>falar com alunos da NOVA IMS através da <a href="https://novaims.unl.pt/pt/ensino/alunos/unibuddy-nova-ims/?popcardRedirectData=P2RlZ3JlZT02OTg1Y2QyYzliYzNkZDE5MGFlZjM2MmEmbGFiZWw9QlNjJTIwaW4lMjBEYXRhJTIwU2NpZW5jZQ%3D%3D&ub_medium=product&ub_source=University%20Popcard&ub_campaign=&ub_content=" target="_blank" rel="noopener noreferrer" className="font-bold underline decoration-emerald-300 hover:text-emerald-600 transition-colors">app Unibuddy</a></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                      <span>ou visitar a página de cada licenciatura e falar com um estudante diretamente</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Explora outras opções na NOVA IMS:</p>
                  <div className="flex flex-wrap gap-2">
                    {Object.values(RESULTS).filter(r => !finalResults.some(fr => fr.course === r.course)).map(r => (
                      <a 
                        key={r.course} 
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-white rounded-full text-xs font-medium text-stone-500 border border-stone-200 hover:border-emerald-500 hover:text-emerald-600 transition-all"
                      >
                        {r.title}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-stone-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-4">
          <p className="text-sm text-stone-400">© 2026 NOVA Information Management School. Todos os direitos reservados.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="text-stone-400 hover:text-emerald-600 transition-colors"><BarChart3 size={20} /></a>
            <a href="#" className="text-stone-400 hover:text-emerald-600 transition-colors"><Database size={20} /></a>
            <a href="#" className="text-stone-400 hover:text-emerald-600 transition-colors"><Cpu size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
