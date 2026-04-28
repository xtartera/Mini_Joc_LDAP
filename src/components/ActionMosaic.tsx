import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, AlertCircle, Sparkles, RefreshCcw } from 'lucide-react';
import { InteractiveAction } from '../data/gameData';

interface ActionMosaicProps {
  actions: InteractiveAction[];
  onComplete: (completed: boolean) => void;
}

export default function ActionMosaic({ actions, onComplete }: ActionMosaicProps) {
  const [sequence, setSequence] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ msg: string; type: 'success' | 'error' | 'info' | null }>({ msg: 'Selecciona la primera acció per iniciar la seqüència.', type: 'info' });
  const [isCompleted, setIsCompleted] = useState(false);
  const [isFailed, setIsFailed] = useState(false);

  const correctSequence = [...actions]
    .filter(a => a.isCorrect && a.order !== undefined)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const handleActionClick = (action: InteractiveAction) => {
    if (isCompleted || isFailed) return;

    const nextCorrectAction = correctSequence[sequence.length];

    if (action.isCorrect && action.order === nextCorrectAction.order) {
      // Correct action in correct order
      const newSequence = [...sequence, action.id];
      setSequence(newSequence);
      setFeedback({ msg: action.feedback, type: 'success' });

      if (newSequence.length === correctSequence.length) {
        setIsCompleted(true);
        onComplete(true);
        setFeedback({ msg: "OBJECTIU COMPLETAT. Seqüència de sistema validada.", type: 'success' });
      }
    } else {
      // Wrong action or wrong order
      setIsFailed(true);
      setFeedback({ 
        msg: action.isCorrect ? "Ordre incorrecte! La seqüència de sistema s'ha corromput." : action.feedback, 
        type: 'error' 
      });
    }
  };

  const reset = () => {
    setSequence([]);
    setIsFailed(false);
    setIsCompleted(false);
    onComplete(false);
    setFeedback({ msg: 'Seqüència reiniciada. Selecciona la primera acció.', type: 'info' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Seqüenciador d'Accions</h4>
        <div className="flex items-center space-x-4">
            <div className="text-[10px] font-mono text-gray-500 uppercase">
                PAS: {sequence.length} / {correctSequence.length}
            </div>
            {(isFailed || sequence.length > 0) && !isCompleted && (
                <button onClick={reset} className="text-nexus-amber hover:text-nexus-accent transition-colors">
                    <RefreshCcw size={14} />
                </button>
            )}
        </div>
      </div>

       <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {actions.map((action, index) => {
          const isSelected = sequence.includes(action.id);
          const canClick = !isCompleted && !isFailed && !isSelected;
          
          return (
            <motion.button
              key={action.id}
              whileHover={canClick ? { scale: 1.02, backgroundColor: "rgba(2, 132, 199, 0.05)" } : {}}
              whileTap={canClick ? { scale: 0.98 } : {}}
              onClick={() => canClick && handleActionClick(action)}
              disabled={!canClick}
              className={`p-4 text-left border-2 transition-all duration-300 relative group overflow-hidden h-24 flex flex-col justify-between shadow-sm ${
                isSelected 
                  ? 'bg-nexus-green/5 border-nexus-green text-nexus-green shadow-md shadow-nexus-green/10' 
                  : isFailed && !action.isCorrect && sequence.length === 0 ? 'opacity-50 grayscale' :
                  'bg-white border-nexus-line text-slate-600 hover:border-nexus-accent hover:text-nexus-accent'
              } ${!canClick ? 'cursor-default' : 'cursor-pointer active:scale-95'}`}
            >
              {/* CSI Reticles */}
              {!isSelected && canClick && (
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-slate-300 group-hover:border-nexus-accent" />
              )}

              {/* Index Number Watermark */}
              <span className="absolute -bottom-2 -right-1 text-4xl font-black opacity-[0.03] select-none pointer-events-none group-hover:opacity-[0.08] transition-opacity font-mono">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="flex items-start justify-between relative z-10 w-full">
                <span className="text-[11px] font-black uppercase tracking-tight leading-tight group-hover:tracking-wider transition-all">
                    {action.label}
                </span>
                {isSelected && (
                  <div className="w-5 h-5 flex items-center justify-center bg-nexus-green text-white text-[10px] font-black shadow-sm">
                    {actions.find(a => a.id === action.id)?.order}
                  </div>
                )}
              </div>
              
              <div className="flex items-center justify-between w-full relative z-10 mt-auto">
                {isSelected ? (
                    <motion.div 
                      initial={{ opacity: 0, x: -5 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      className="flex items-center space-x-1"
                    >
                        <Check size={10} className="text-nexus-green" />
                        <span className="text-[9px] uppercase font-black text-nexus-green tracking-widest">EXECUTAT</span>
                    </motion.div>
                ) : (
                    <div className="h-0.5 w-6 bg-nexus-line group-hover:bg-nexus-accent group-hover:w-full transition-all duration-500" />
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
            key={feedback.msg}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className={`p-4 text-xs font-mono border flex items-start space-x-3 min-h-[50px] shadow-sm ${
                feedback.type === 'success' 
                  ? 'bg-nexus-green/5 border-nexus-green/30 text-nexus-green' 
                  : feedback.type === 'error'
                  ? 'bg-nexus-red/5 border-nexus-red/30 text-nexus-red'
                  : 'bg-gray-100 border-nexus-line text-gray-500'
            }`}
          >
            {feedback.type === 'success' ? <Sparkles size={16} className="mt-0.5 shrink-0" /> : 
             feedback.type === 'error' ? <AlertCircle size={16} className="mt-0.5 shrink-0" /> : 
             <RefreshCcw size={16} className="mt-0.5 shrink-0" />}
            <span className="leading-relaxed font-medium">{feedback.msg}</span>
            {isFailed && (
                <button 
                    onClick={reset}
                    className="ml-auto bg-nexus-red text-white px-2 py-1 uppercase font-bold text-[10px] hover:bg-black transition-colors"
                >
                    Reiniciar
                </button>
            )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
