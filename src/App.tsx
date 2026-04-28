/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Sidebar from './components/Sidebar';
import PhaseContent from './components/PhaseContent';
import SuccessSummary from './components/SuccessSummary';
import { gameData } from './data/gameData';
import { Terminal, Shield, Cpu, Activity, Info, Network, Server, ChevronRight } from 'lucide-react';

export default function App() {
  const [currentPhaseId, setCurrentPhaseId] = useState(1);
  const [showIntro, setShowIntro] = useState(true);
  const [isFinished, setIsFinished] = useState(false);
  const [unlockedPhases, setUnlockedPhases] = useState<number[]>([1]);

  const currentPhase = gameData.find(p => p.id === currentPhaseId)!;
  
  const handlePhaseComplete = () => {
    const nextPhaseId = currentPhaseId + 1;
    if (nextPhaseId <= gameData.length && !unlockedPhases.includes(nextPhaseId)) {
      setUnlockedPhases(prev => [...prev, nextPhaseId]);
    }
    // Automatically go to next phase if available
    if (currentPhaseId < gameData.length) {
      setCurrentPhaseId(currentPhaseId + 1);
      setShowIntro(false);
    } else if (currentPhaseId === gameData.length) {
      setIsFinished(true);
      setShowIntro(false);
    }
  };

  const handleReset = () => {
    setCurrentPhaseId(1);
    setUnlockedPhases([1]);
    setIsFinished(false);
    setShowIntro(true);
  };

  const actualProgress = Math.round(((unlockedPhases.length - 1) / gameData.length) * 100);

  return (
    <div className="flex flex-col h-screen bg-slate-50 text-[#1E293B] border-8 border-nexus-header overflow-hidden selection:bg-nexus-accent selection:text-white relative grid-bg">
      {/* Visual Overlays */}
      <div className="scanline" />
      <div className="absolute inset-0 pointer-events-none border border-black/5 z-50 rounded-lg shadow-[inset_0_0_100px_rgba(0,0,0,0.01)]" />
      
      {/* Forensic Data Watermarks */}
      <div className="absolute top-20 right-10 cyberspace-text writing-vertical opacity-20 hidden lg:block">
        HEX_STREAM: 4F 62 6A 65 63 74 43 6C 61 73 73 3A 20 70 65 72 73 6F 6E
      </div>
      <div className="absolute bottom-20 left-10 cyberspace-text opacity-20 hidden lg:block">
        [DECRYPT_BUFFER_ACTIVE] ::: SESSION_ID: {Math.random().toString(36).substring(7).toUpperCase()}
      </div>
      
      {/* Header */}
      <header className="bg-nexus-header px-4 py-3 flex justify-between items-center border-b border-nexus-line shrink-0 shadow-sm relative z-10">
        <div className="flex items-center space-x-4">
          <div className="flex flex-col">
            <div className="bg-nexus-accent text-white px-2 py-0.5 font-mono font-bold text-[10px] tracking-widest inline-flex self-start rounded-sm mb-1">
              SYSTEM_CORE_4.2
            </div>
            <div className="flex items-center space-x-3">
              <h1 className="text-lg font-black tracking-tight uppercase hidden sm:block text-slate-800">
                Nexus <span className="text-nexus-accent">LDAP</span> Simulator
              </h1>
              <h1 className="text-lg font-black tracking-tight uppercase sm:hidden text-slate-800">Nexus</h1>
              <div className="hidden lg:flex items-center space-x-1">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-1 h-3 bg-nexus-line-bright rounded-full" />
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="text-right leading-none border-l border-nexus-line pl-6">
            <div className="tech-label mb-1">Status Operatiu</div>
            <div className="flex items-center justify-end space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-nexus-green animate-pulse" />
              <span className="text-nexus-green font-mono font-bold text-xs">EN LÍNIA</span>
            </div>
          </div>
          <div className="text-right leading-none border-l border-nexus-line pl-6 hidden md:block">
            <div className="tech-label mb-1">Càrrega Sistema</div>
            <div className="text-xs font-mono font-bold text-slate-500">0.02ms / 1.4%</div>
          </div>
          <div className="text-right leading-none border-l border-nexus-line pl-6">
            <div className="tech-label mb-1">Progrés Missió</div>
            <div className="text-nexus-amber font-mono font-bold text-xs">{actualProgress}%</div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <Sidebar 
          phases={gameData} 
          currentPhaseId={currentPhaseId} 
          unlockedPhases={unlockedPhases}
          onSelectPhase={(id) => {
            if (unlockedPhases.includes(id)) {
              setCurrentPhaseId(id);
              setShowIntro(false);
              setIsFinished(false);
            }
          }}
          showIntro={showIntro}
          onSelectIntro={() => {
            setShowIntro(true);
            setIsFinished(false);
          }}
          isFinished={isFinished}
        />

        {/* Main Content Area */}
        <main className="flex-1 relative overflow-y-auto bg-nexus-bg flex flex-col">
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {showIntro ? (
                <motion.div
                  key="intro"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-8 space-y-12 max-w-5xl mx-auto"
                >
                  <div className="bg-white p-10 tech-border relative overflow-hidden shadow-xl">
                     {/* Decorative background element */}
                     <div className="absolute -top-24 -right-24 w-96 h-96 bg-nexus-accent/5 rounded-full blur-3xl pointer-events-none" />
                     
                     <div className="relative z-10">
                        <div className="flex items-center space-x-6 mb-10">
                           <div className="w-16 h-16 bg-nexus-accent flex items-center justify-center shadow-lg shadow-nexus-accent/20">
                              <Shield size={40} className="text-white" />
                           </div>
                           <div>
                              <div className="tech-label text-nexus-accent mb-1">Inici_Protocol_Emergència</div>
                              <h2 className="text-4xl font-black uppercase tracking-tighter text-slate-900 leading-none">Restauració Nexus LDAP</h2>
                           </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                           <div className="md:col-span-2 space-y-8">
                              <div className="relative">
                                 <div className="absolute -left-4 top-0 bottom-0 w-1 bg-nexus-accent/20" />
                                 <p className="text-xl text-slate-600 leading-relaxed font-serif italic pl-4">
                                    "La infraestructura de Nexus Corp ha estat compromesa. El directori central LDAP ha estat esborrat. Ets l'únic expert capaç de restaurar el teixit d'autenticació de la corporació."
                                 </p>
                              </div>
                              
                              <div className="space-y-6">
                                 <div className="flex items-center space-x-3">
                                    <div className="h-px flex-1 bg-nexus-line" />
                                    <h4 className="tech-label text-slate-400">Objectius_Prioritaris</h4>
                                    <div className="h-px flex-1 bg-nexus-line" />
                                 </div>
                                 <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                      "Configuració root-dn i bases de dades",
                                      "Poblat de l'Arbre d'Informació (DIT)",
                                      "Sincronització de clients nexus-lan",
                                      "Auditoria de logs d'autenticació"
                                    ].map((obj, i) => (
                                       <li key={i} className="flex items-start space-x-3 bg-slate-50 p-3 tech-border">
                                          <ChevronRight size={14} className="mt-0.5 text-nexus-accent shrink-0" />
                                          <span className="text-xs font-bold uppercase tracking-tight text-slate-700">{obj}</span>
                                       </li>
                                    ))}
                                 </ul>
                              </div>
                           </div>

                           <div className="space-y-6">
                              <div className="bg-slate-900 p-6 tech-border shadow-lg space-y-4">
                                 <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
                                    <Activity size={14} className="text-nexus-red" />
                                    <span className="tech-label text-white/60">Anàlisi_Entorn</span>
                                 </div>
                                 <div className="space-y-3 font-mono text-[10px]">
                                    <div className="flex justify-between">
                                       <span className="text-slate-500">LATENCY_MS</span>
                                       <span className="text-nexus-green">0.42 OK</span>
                                    </div>
                                    <div className="flex justify-between">
                                       <span className="text-slate-500">ENCRYPTION</span>
                                       <span className="text-nexus-accent">AES-256</span>
                                    </div>
                                    <div className="flex justify-between">
                                       <span className="text-slate-500">THREAT_LVL</span>
                                       <span className="text-nexus-amber">CRITICAL</span>
                                    </div>
                                 </div>
                                 <div className="pt-2">
                                    <div className="h-1 bg-white/5 w-full">
                                       <motion.div 
                                          initial={{ width: 0 }}
                                          animate={{ width: "100%" }}
                                          transition={{ duration: 1.5 }}
                                          className="h-full bg-nexus-red"
                                       />
                                    </div>
                                 </div>
                              </div>

                              <button
                                onClick={() => {
                                    setShowIntro(false);
                                    setIsFinished(false);
                                    if (currentPhaseId === 0) setCurrentPhaseId(1);
                                }}
                                className="w-full py-5 bg-nexus-accent text-white font-black uppercase text-sm tracking-[0.2em] hover:bg-[#0275b0] hover:shadow-2xl hover:shadow-nexus-accent/40 transition-all flex items-center justify-center group"
                              >
                                Decriptar i Començar
                                <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                              </button>
                           </div>
                        </div>
                     </div>
                  </div>
                </motion.div>
              ) : isFinished ? (
                <SuccessSummary onReset={handleReset} />
              ) : (
                <PhaseContent 
                  phase={currentPhase} 
                  onComplete={handlePhaseComplete}
                />
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-nexus-sidebar px-4 py-2 flex justify-between items-center border-t border-nexus-line shrink-0">
        <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">
          Projecte Nexus Simulation System &copy; 2026 // AUTH_LEVEL_5
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex space-x-1">
            {gameData.map((phase) => (
              <div 
                key={phase.id}
                className={`w-2 h-2 rounded-full ${
                  unlockedPhases.includes(phase.id + 1) ? 'bg-nexus-green' : 
                  (currentPhaseId === phase.id && !showIntro) ? 'bg-nexus-accent' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-tighter text-gray-600">
            {actualProgress}% COMPLETAT
          </span>
        </div>
      </footer>
    </div>
  );
}
