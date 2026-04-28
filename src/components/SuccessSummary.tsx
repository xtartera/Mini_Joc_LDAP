import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Server, Users, HardDrive, Network, ChevronRight, Award, RotateCcw, FolderTree, FileText } from 'lucide-react';

interface SuccessSummaryProps {
  onReset: () => void;
}

const LDAPTreeExplorer = () => {
  const [expanded, setExpanded] = React.useState<string[]>(['root', 'people']);

  const toggle = (id: string) => {
    if (expanded.includes(id)) setExpanded(expanded.filter(i => i !== id));
    else setExpanded([...expanded, id]);
  };

  return (
    <div className="bg-slate-50 border border-nexus-line p-6 font-mono text-[11px]">
      <div className="flex items-center space-x-2 mb-4 border-b border-nexus-line pb-2">
        <FolderTree size={16} className="text-nexus-accent" />
        <span className="font-bold uppercase">Explorador de l'Arbre DIT</span>
      </div>
      
      <div className="space-y-1">
        {/* Root */}
        <div className="flex items-center space-x-2 py-1 cursor-pointer" onClick={() => toggle('root')}>
          <ChevronRight size={14} className={`transition-transform ${expanded.includes('root') ? 'rotate-90' : ''}`} />
          <span className="text-nexus-accent font-bold">dc=nexus,dc=com</span>
        </div>

        {expanded.includes('root') && (
          <div className="ml-6 space-y-1 border-l border-nexus-line pl-4">
             {/* People OU */}
             <div className="flex items-center space-x-2 py-1 cursor-pointer" onClick={() => toggle('people')}>
                <ChevronRight size={14} className={`transition-transform ${expanded.includes('people') ? 'rotate-90' : ''}`} />
                <span className="text-slate-700 font-bold">ou=People</span>
             </div>
             {expanded.includes('people') && (
               <div className="ml-6 space-y-1 border-l border-nexus-line/50 pl-4">
                  <div className="flex items-center space-x-2 py-1 opacity-80 decoration-nexus-green">
                    <FileText size={12} className="text-nexus-green" />
                    <span>cn=operador1,ou=People,dc=nexus,dc=com</span>
                  </div>
                  <div className="flex items-center space-x-2 py-1 opacity-80">
                    <FileText size={12} className="text-slate-400" />
                    <span>cn=admin,ou=People,dc=nexus,dc=com</span>
                  </div>
               </div>
             )}

             {/* Groups OU */}
             <div className="flex items-center space-x-2 py-1 cursor-pointer" onClick={() => toggle('groups')}>
                <ChevronRight size={14} className={`transition-transform ${expanded.includes('groups') ? 'rotate-90' : ''}`} />
                <span className="text-slate-700 font-bold">ou=Groups</span>
             </div>
             {expanded.includes('groups') && (
               <div className="ml-6 space-y-1 border-l border-nexus-line/50 pl-4">
                  <div className="flex items-center space-x-2 py-1 opacity-80">
                    <FileText size={12} className="text-slate-400" />
                    <span>cn=tecnics,ou=Groups,dc=nexus,dc=com</span>
                  </div>
               </div>
             )}
          </div>
        )}
      </div>

      <div className="mt-8 p-3 bg-white border border-nexus-line italic text-slate-400 text-[10px]">
        Monitoritzant LDAP_SEARCH: filter=(objectClass=*) base=dc=nexus,dc=com scope=sub ... [SUCCESS]
      </div>
    </div>
  );
};

const SuccessSummary: React.FC<SuccessSummaryProps> = ({ onReset }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 max-w-5xl mx-auto space-y-8"
    >
      <div className="bg-slate-900 p-10 tech-border text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <Award size={240} />
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none grid-bg grayscale" />
        
        <div className="relative z-10 text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-24 h-24 bg-white/5 backdrop-blur-md rounded-none flex items-center justify-center border border-white/20 shadow-2xl relative">
              <ShieldCheck size={56} className="text-nexus-green" />
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-nexus-green rounded-full animate-ping" />
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-5xl font-black uppercase tracking-tighter leading-none">Causa Tancada</h2>
            <div className="flex items-center justify-center space-x-3">
                <div className="h-px w-8 bg-nexus-accent" />
                <p className="text-nexus-accent font-mono text-xs uppercase tracking-[0.4em] font-black">
                    LDAP_INTEGRITY: 100%_SECURE
                </p>
                <div className="h-px w-8 bg-nexus-accent" />
            </div>
          </div>
          <div className="flex justify-center space-x-6 pt-4">
             <div className="flex flex-col items-center">
                <span className="tech-label text-white/40 mb-1">Time_to_Fix</span>
                <span className="font-mono text-xl font-bold">12:04:42</span>
             </div>
             <div className="h-10 w-px bg-white/10" />
             <div className="flex flex-col items-center">
                <span className="tech-label text-white/40 mb-1">Threat_Level</span>
                <span className="font-mono text-xl font-bold text-nexus-green">ZERO</span>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
            <div className="bg-white tech-border p-6 space-y-4 shadow-sm">
              <div className="flex items-center space-x-3 text-nexus-accent">
                <Server size={20} />
                <h4 className="tech-label">Infraestructura</h4>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] font-mono border-b border-slate-100 pb-2">
                   <span className="text-slate-400">LDAP_ROOT</span>
                   <span className="text-slate-800 font-bold">VERIFIED</span>
                </div>
                <div className="flex justify-between text-[11px] font-mono border-b border-slate-100 pb-2">
                   <span className="text-slate-400">SLAPD_ENGINE</span>
                   <span className="text-slate-800 font-bold">OPTIMIZED</span>
                </div>
                <div className="flex justify-between text-[11px] font-mono">
                   <span className="text-slate-400">DATABASE_IO</span>
                   <span className="text-nexus-green font-bold">FAST</span>
                </div>
              </div>
            </div>

            <div className="bg-white tech-border p-6 space-y-4 shadow-sm">
              <div className="flex items-center space-x-3 text-nexus-amber">
                <Users size={20} />
                <h4 className="tech-label">Directori Actius</h4>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] font-mono border-b border-slate-100 pb-2">
                   <span className="text-slate-400">OU_PEOPLE</span>
                   <span className="text-slate-800 font-bold">128 REGISTRES</span>
                </div>
                <div className="flex justify-between text-[11px] font-mono border-b border-slate-100 pb-2">
                   <span className="text-slate-400">OU_GROUPS</span>
                   <span className="text-slate-800 font-bold">16 DEFINITS</span>
                </div>
                <div className="flex justify-between text-[11px] font-mono">
                   <span className="text-slate-400">OPERADOR_SYNC</span>
                   <span className="text-nexus-green font-bold">OK</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <LDAPTreeExplorer />
      </div>

      <div className="bg-slate-900 tech-border p-8 text-slate-300 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-nexus-accent to-transparent opacity-50" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center space-x-2 justify-center md:justify-start">
              <Network size={16} className="text-nexus-accent" />
              <h4 className="tech-label text-white">Log de Finalització</h4>
            </div>
            <p className="text-sm font-mono leading-relaxed max-w-2xl text-slate-400">
               Directori central restaurat a les 10:00:15 UTC. Tots els serveis PAM/NSS s'han sincronitzat amb èxit. Els accessos biomètrics i de terminal estan de nou operatius sota el protocol dc=nexus,dc=com. Felicitats, Administrador.
            </p>
          </div>
          <button 
            onClick={onReset}
            className="px-8 py-4 bg-white text-slate-900 font-black uppercase text-xs tracking-widest hover:bg-nexus-accent hover:text-white transition-all flex items-center group whitespace-nowrap"
          >
            <RotateCcw size={16} className="mr-2 group-hover:rotate-180 transition-transform duration-500" />
            Reiniciar Simulació
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default SuccessSummary;
