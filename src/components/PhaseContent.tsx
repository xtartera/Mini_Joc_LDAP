import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, ChevronRight, FileCode, Lightbulb, PlayCircle, Terminal as TerminalIcon, Lock, Unlock, Info } from 'lucide-react';
import { GamePhase } from '../data/gameData';
import CodeBlock from './CodeBlock';
import ActionMosaic from './ActionMosaic';
import { useState, useEffect } from 'react';

interface PhaseContentProps {
  phase: GamePhase;
  onComplete: () => void;
}

export default function PhaseContent({ phase, onComplete }: PhaseContentProps) {
  const [showSolution, setShowSolution] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  // Reset unlock state when phase changes
  useEffect(() => {
    setIsUnlocked(false);
    setShowSolution(false);
  }, [phase.id]);

  const handleComplete = () => {
    setIsUnlocked(true);
    onComplete();
  };

  return (
    <motion.div
      key={phase.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-6 space-y-8 max-w-5xl relative"
    >
      {/* Decorative Forensic Data Overlay */}
      <div className="absolute top-0 right-0 p-4 cyberspace-text text-right opacity-10 select-none hidden lg:block">
        0x50 0x72 0x6F 0x6A 0x65 0x63 0x74 0x65 0x5F 0x4E 0x65 0x78 0x75 0x73<br/>
        [SCANNING_PORT_389_...]<br/>
        [LDAP_PROTOCOL_V3_READY]<br/>
        AUTH_VECTOR: SH256_SECURE
      </div>

      {/* Intro Box */}
      <div className="bg-white p-8 tech-border relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-2 opacity-5 pointer-events-none">
            <TerminalIcon size={120} />
        </div>
        <div className="flex items-start justify-between mb-6">
            <div>
                <div className="tech-label mb-2 text-nexus-accent">Node_Contextualització // Forensic_ID_{phase.id}</div>
                <h3 className="text-slate-900 text-3xl font-black uppercase tracking-tight leading-none">
                    {phase.title}
                </h3>
            </div>
            <div className="bg-slate-900 text-white p-3 font-mono text-[10px] hidden md:block">
                TIMESTAMP: {new Date().toISOString().split('T')[1].split('.')[0]}
            </div>
        </div>
        <p className="text-sm text-slate-500 leading-relaxed font-mono border-l-2 border-nexus-line pl-4 italic">
           {phase.mission}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Tasks Section */}
        <div className="bg-white tech-border p-6 flex flex-col h-full">
          <div className="flex items-center justify-between mb-6">
            <h4 className="tech-label flex items-center">
                <ChevronRight size={12} className="mr-1 text-nexus-accent" />
                Objectius_Seqüencials
            </h4>
            <div className="text-[9px] font-mono text-slate-300 font-bold uppercase">Ready_for_sync</div>
          </div>
          <ul className="space-y-4 flex-1">
            {phase.tasks.map((task) => (
              <li key={task.id} className="flex items-start group p-3 hover:bg-slate-50 transition-colors border border-transparent hover:border-nexus-line">
                <div className="mt-1 mr-4 shrink-0">
                  <div className="w-5 h-5 bg-slate-100 border border-nexus-line rounded-none flex items-center justify-center text-[10px] font-bold text-nexus-accent group-hover:bg-nexus-accent group-hover:text-white transition-colors">
                    {task.id.split('.')[1]}
                  </div>
                </div>
                <div>
                  <span className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-1">{task.title}</span>
                  <p className="text-[11px] text-slate-500 leading-normal">{task.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Info/Reference Section */}
        <div className="bg-white tech-border p-6">
           <div className="flex items-center justify-between mb-6">
             <h4 className="tech-label flex items-center">
                <FileCode size={12} className="mr-2 text-nexus-amber" />
                Dades_de_Referència
             </h4>
             <div className="w-2 h-2 rounded-full bg-nexus-amber animate-pulse" />
           </div>
           
           <div className="space-y-6">
              <p className="text-[11px] text-slate-400 italic leading-relaxed">
                 Aquests paràmetres són crítics per la sincronització de dades. Els valors han de ser exactes per evitar col·lisions en el bus de dades LDAP.
              </p>
              <div className="bg-slate-50 p-4 border border-nexus-line shadow-inner">
                  <table className="w-full text-[11px] font-mono">
                      <tbody>
                      <tr className="border-b border-nexus-line/50">
                          <td className="py-2 text-slate-400 uppercase">Domini Base</td>
                          <td className="py-2 text-right text-nexus-accent font-bold">dc=nexus,dc=com</td>
                      </tr>
                      <tr className="border-b border-nexus-line/50">
                          <td className="py-2 text-slate-400 uppercase">IP Autenticació</td>
                          <td className="py-2 text-right text-slate-800 font-bold">10.0.0.1</td>
                      </tr>
                      <tr className="border-b border-nexus-line/50">
                          <td className="py-2 text-slate-400 uppercase">IP Client Final</td>
                          <td className="py-2 text-right text-slate-800 font-bold">10.0.0.2</td>
                      </tr>
                      <tr>
                          <td className="py-2 text-slate-400 uppercase">Administrador</td>
                          <td className="py-2 text-right text-nexus-amber font-bold">cn=admin</td>
                      </tr>
                      </tbody>
                  </table>
              </div>
              <div className="flex items-center justify-center p-3 border border-nexus-line border-dashed rounded-sm">
                  <div className="text-[8px] font-mono text-slate-400 uppercase tracking-widest text-center">
                    Crypted_Payload_Sync: 0x4F9232AB
                  </div>
              </div>
           </div>
        </div>
      </div>

      {/* Interactive Action Mosaic */}
      <section className="p-8 bg-white tech-border">
        <div className="mb-6 flex items-center space-x-2">
            <div className="w-1 h-4 bg-nexus-accent" />
            <h4 className="tech-label">Terminal_Interactiva</h4>
        </div>
        <ActionMosaic 
          actions={phase.interactiveActions} 
          onComplete={(completed) => completed && handleComplete()} 
        />
      </section>

      {/* Progress & Solution */}
      <div className="space-y-8">
        <AnimatePresence>
          {isUnlocked && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-10 bg-emerald-50 border-2 border-nexus-green space-y-8 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-nexus-green animate-[width_2s_ease-out]" />
              
              <div className="flex flex-col items-center justify-center space-y-6 relative z-10">
                <motion.div 
                  initial={{ rotate: -10, scale: 0.8 }}
                  animate={{ rotate: 0, scale: 1 }}
                  className="w-20 h-20 bg-white border-2 border-nexus-green flex items-center justify-center shadow-lg"
                >
                  <Unlock size={40} className="text-nexus-green" />
                </motion.div>
                <div className="text-center">
                   <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Sincronització Completada</h3>
                   <p className="text-slate-500 text-[11px] mt-2 font-mono uppercase tracking-widest bg-white/50 px-3 py-1 inline-block">
                     Node_Status: {phase.id}.0_VERIFIED_SUCCESS
                   </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                 <button
                   onClick={() => setShowSolution(!showSolution)}
                   className="group px-6 py-3 border border-nexus-line bg-white text-[10px] font-bold uppercase tracking-widest text-slate-600 hover:text-nexus-amber hover:border-nexus-amber transition-all flex items-center space-x-2 shadow-sm"
                 >
                   <Info size={14} className="group-hover:rotate-12 transition-transform" />
                   <span>{showSolution ? "Amagar Solució" : "Explorar Log Tècnic"}</span>
                 </button>
                 
                 {phase.id < 4 && (
                    <button
                      onClick={() => onComplete()}
                      className="px-8 py-3 bg-nexus-accent text-white text-[11px] font-black uppercase tracking-widest hover:bg-[#0275b0] hover:shadow-lg transition-all flex items-center group"
                    >
                      Següent Node Operacional <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                 )}
              </div>

              <AnimatePresence>
                {showSolution && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 p-6 bg-white tech-border text-xs text-slate-600 flex items-start space-x-4 text-left shadow-inner">
                      <div className="w-8 h-8 rounded-full bg-nexus-amber/10 flex items-center justify-center shrink-0">
                        <Lightbulb size={18} className="text-nexus-amber" />
                      </div>
                      <div>
                        <div className="tech-label text-nexus-amber mb-1">Informe_de_Sincronització</div>
                        <p className="leading-relaxed font-mono text-[11px]">{phase.solution}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {!isUnlocked && (
           <div className="p-12 border-2 border-nexus-line border-dashed flex flex-col items-center justify-center text-slate-400 bg-white/50 backdrop-blur-sm grayscale opacity-70">
              <div className="w-12 h-12 border border-nexus-line flex items-center justify-center mb-4">
                <Lock size={20} />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold">Monitoritzant Flux de Dades...</span>
           </div>
        )}
      </div>
    </motion.div>
  );
}

