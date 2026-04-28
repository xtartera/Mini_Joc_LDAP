import { motion } from 'motion/react';
import { GamePhase } from '../data/gameData';
import { Info, LayoutGrid, Database, Network, HardDrive, Cpu, Lock } from 'lucide-react';

interface SidebarProps {
  phases: GamePhase[];
  currentPhaseId: number;
  unlockedPhases: number[];
  onSelectPhase: (id: number) => void;
  showIntro: boolean;
  onSelectIntro: () => void;
  isFinished: boolean;
}

const mapIcon = (id: number) => {
  switch (id) {
    case 1: return Database;
    case 2: return LayoutGrid;
    case 3: return Network;
    case 4: return HardDrive;
    default: return Cpu;
  }
};

export default function Sidebar({ phases, currentPhaseId, unlockedPhases, onSelectPhase, showIntro, onSelectIntro, isFinished }: SidebarProps) {
  return (
    <aside className="w-72 bg-nexus-sidebar border-r border-nexus-line flex flex-col h-full shrink-0">
      <div className="p-4 flex flex-col space-y-6 flex-1 overflow-y-auto">
        
        {/* Intro/Mission Section */}
        <section>
          <h2 className="tech-label mb-3 pl-1 inline-flex items-center">
            <Info size={10} className="mr-1.5 text-nexus-accent" />
            Core_Module
          </h2>
          <button
            onClick={onSelectIntro}
            className={`w-full flex items-center p-3 transition-all duration-200 border-l-4 group shadow-sm ${
              showIntro 
                ? 'bg-white border-nexus-accent text-nexus-accent' 
                : 'bg-white/40 border-transparent text-gray-500 hover:text-gray-700 hover:bg-white/60'
            }`}
          >
            <div className={`w-6 h-6 rounded-none flex items-center justify-center mr-3 shrink-0 ${
              showIntro ? 'bg-nexus-accent text-white' : 'bg-gray-200 text-gray-500 font-bold text-[10px]'
            }`}>
              {showIntro ? <LayoutGrid size={14} /> : <Info size={14} />}
            </div>
            <div className="flex flex-col items-start overflow-hidden">
              <span className="text-sm font-bold tracking-tight uppercase">Dashboard</span>
              <span className="text-[9px] font-mono text-gray-400">STATUS: INITIALIZED</span>
            </div>
          </button>
        </section>

        {/* Phase List */}
        <section>
          <h2 className="tech-label mb-3 pl-1 inline-flex items-center">
             <Cpu size={10} className="mr-1.5 text-nexus-accent" />
             Nodes_Operacionals
          </h2>
          <div className="space-y-2">
            {phases.map((phase) => {
              const Icon = mapIcon(phase.id);
              const isActive = !showIntro && currentPhaseId === phase.id;
              const isUnlocked = unlockedPhases.includes(phase.id);

              return (
                <button
                  key={phase.id}
                  onClick={() => isUnlocked && onSelectPhase(phase.id)}
                  disabled={!isUnlocked}
                  className={`w-full flex items-center p-3 transition-all duration-200 border-l-4 group shadow-sm relative overflow-hidden ${
                    isActive 
                      ? 'bg-white border-nexus-accent text-nexus-accent' 
                      : isUnlocked
                      ? 'bg-white/40 border-transparent text-gray-600 hover:text-nexus-accent hover:bg-white/80'
                      : 'border-transparent opacity-40 cursor-not-allowed bg-gray-100'
                  }`}
                >
                  {isActive && (
                    <>
                      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-nexus-accent" />
                      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-nexus-accent" />
                    </>
                  )}
                  <div className={`w-6 h-6 rounded-none flex items-center justify-center text-[10px] font-bold mr-3 shrink-0 transition-colors ${
                    isActive ? 'bg-nexus-accent text-white' : isUnlocked ? 'bg-gray-200 text-gray-700' : 'bg-gray-300 text-gray-500'
                  }`}>
                    {isUnlocked ? `0${phase.id}` : <Lock size={10} />}
                  </div>
                  <div className="flex flex-col items-start overflow-hidden">
                    <span className={`text-[11px] font-bold uppercase tracking-tight truncate ${isUnlocked ? '' : 'italic'}`}>
                        {isUnlocked ? phase.title.split(': ')[1] : 'Node_Bloquejat'}
                    </span>
                    {isActive ? (
                      <span className="text-[9px] text-nexus-accent uppercase font-mono font-bold animate-pulse">
                        SISTEMA_ACTIU
                      </span>
                    ) : isUnlocked ? (
                      <span className="text-[9px] text-nexus-green uppercase font-mono font-bold opacity-80">
                        SYNC_OK
                      </span>
                    ) : (
                      <span className="text-[9px] text-gray-400 uppercase font-mono font-bold">
                        LOCKED
                      </span>
                    )}
                  </div>
                  {isUnlocked && !isActive && (
                     <Icon size={12} className="ml-auto opacity-30 group-hover:opacity-100 transition-opacity" />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Node Connectivity status */}
        <section className="pt-4 border-t border-nexus-line">
           <h2 className="tech-label mb-3 pl-1 inline-flex items-center">
              <Network size={10} className="mr-1.5 text-nexus-accent" />
              Xarxa_Real_Time
           </h2>
           <div className="space-y-4 px-1">
              <div className="space-y-1.5">
                <div className="flex justify-between text-[9px] font-mono text-gray-500 font-bold">
                  <span>nexus-auth.lan</span>
                  <span className="text-nexus-green">STABLE</span>
                </div>
                <div className="h-1 bg-gray-200 overflow-hidden rounded-full">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "85%" }}
                    className="h-full bg-nexus-green" 
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-[9px] font-mono text-gray-500 font-bold">
                  <span>nexus-client.lan</span>
                  <span className={currentPhaseId >= 3 ? "text-nexus-accent" : "text-nexus-amber"}>
                    {currentPhaseId >= 3 ? "STABLE" : "SYNCING"}
                  </span>
                </div>
                <div className="h-1 bg-gray-200 overflow-hidden rounded-full">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: currentPhaseId >= 3 ? "100%" : "30%" }}
                    className={`h-full ${currentPhaseId >= 3 ? 'bg-nexus-accent' : 'bg-nexus-amber'}`} 
                  />
                </div>
              </div>
           </div>
        </section>

        {/* Resource usage decorative widget */}
        <section className="pt-4 border-t border-nexus-line">
          <h2 className="tech-label mb-2 pl-1">Memory_Buffer</h2>
          <div className="flex items-end space-x-1 h-6">
            {[...Array(12)].map((_, i) => (
              <motion.div 
                key={i}
                initial={{ height: "20%" }}
                animate={{ height: [`${Math.random() * 80 + 20}%`, `${Math.random() * 80 + 20}%`, `${Math.random() * 80 + 20}%`] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className={`w-full ${i > 8 ? 'bg-nexus-amber' : i > 10 ? 'bg-nexus-red' : 'bg-nexus-accent'} opacity-40`}
              />
            ))}
          </div>
        </section>
      </div>

      <div className="p-4 bg-gray-200/50 border-t border-nexus-line">
        <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
                <div className="status-dot bg-nexus-green pulsing" />
                <span className="text-[10px] font-mono text-nexus-green font-bold uppercase tracking-widest">SISTEMA OK</span>
            </div>
            <span className="text-[10px] font-mono text-gray-500">v4.2.0</span>
        </div>
      </div>
    </aside>
  );
}
