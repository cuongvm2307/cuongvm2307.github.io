import { useEffect, useState } from 'react';
import { TERMINAL_SCRIPT } from './content';

const colors = {
  cmd: 'text-white',
  ai: 'text-violet-300',
  out: 'text-sky-300',
  ok: 'text-emerald-300'
};

const prefix = { cmd: '❯ ', ai: '◆ ', out: '  ', ok: '  ' };

// Types the scripted agent session line by line, then loops.
export default function AgentTerminal() {
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLine(TERMINAL_SCRIPT.length);
      return;
    }
    if (line >= TERMINAL_SCRIPT.length) {
      const id = window.setTimeout(() => {
        setLine(0);
        setChars(0);
      }, 4000);
      return () => window.clearTimeout(id);
    }
    const current = TERMINAL_SCRIPT[line];
    const typing = current.kind === 'cmd';
    if (typing && chars < current.text.length) {
      const id = window.setTimeout(() => setChars((c) => c + 1), 28);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => {
      setLine((l) => l + 1);
      setChars(0);
    }, typing ? 500 : 380);
    return () => window.clearTimeout(id);
  }, [line, chars]);

  return (
    <div className="glass overflow-hidden rounded-2xl shadow-2xl shadow-violet-950/40">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[11px] text-slate-400">~/UnityProjects/ActionRPG — agent session</span>
      </div>
      <div className="min-h-[248px] space-y-1.5 p-5 font-mono text-[12px] leading-relaxed sm:text-[13px]">
        {TERMINAL_SCRIPT.slice(0, line + 1).map((l, i) => {
          if (i > line || i >= TERMINAL_SCRIPT.length) return null;
          const shown = i === line && l.kind === 'cmd' ? l.text.slice(0, chars) : l.text;
          const active = i === line;
          return (
            <div key={i} className={`${colors[l.kind]} break-words`}>
              <span className={l.kind === 'cmd' ? 'text-emerald-400' : 'text-violet-400'}>{prefix[l.kind]}</span>
              {shown}
              {active && <span className="ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[2px] animate-pulse bg-white/80" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
