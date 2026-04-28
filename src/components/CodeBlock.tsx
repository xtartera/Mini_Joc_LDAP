import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

interface CodeBlockProps {
  code: string;
  filename?: string;
  language?: string;
  key?: string | number;
}

export default function CodeBlock({ code, filename, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group my-0 overflow-hidden rounded-none tech-border bg-slate-900 shadow-xl">
      {filename && (
        <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1">
              <div className="w-1.5 h-1.5 rounded-full bg-slate-600" />
              <div className="w-1.5 h-1.5 rounded-full bg-slate-600" />
            </div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest leading-none">
              {filename}
            </span>
          </div>
          <button
            onClick={copyToClipboard}
            className="text-slate-500 hover:text-nexus-accent transition-colors flex items-center space-x-1"
            title="Copiar"
          >
            <span className="text-[9px] font-bold uppercase tracking-tight mr-1">{copied ? "COPIAT" : "COPY"}</span>
            {copied ? <Check size={12} className="text-nexus-green" /> : <Copy size={12} />}
          </button>
        </div>
      )}
      {!filename && (
        <button
          onClick={copyToClipboard}
          className="absolute top-3 right-3 z-10 text-slate-500 hover:text-white transition-all opacity-0 group-hover:opacity-100 bg-slate-950/40 p-1 rounded-sm"
          title="Copiar"
        >
          {copied ? <Check size={14} className="text-nexus-green" /> : <Copy size={14} />}
        </button>
      )}
      <div className="p-4 overflow-x-auto max-h-96 relative">
        <pre className="font-mono text-[12px] leading-relaxed text-slate-300 selection:bg-nexus-accent selection:text-white">
          <code className="flex">
            {!filename && <span className="text-nexus-accent mr-3 select-none opacity-50">$</span>}
            <span className="text-emerald-400">{code}</span>
          </code>
        </pre>
      </div>
      {language && (
        <div className="absolute bottom-1 right-2 text-[8px] font-mono text-slate-600 uppercase pointer-events-none select-none tracking-widest">
          {language}_SYNTAX
        </div>
      )}
    </div>
  );
}
