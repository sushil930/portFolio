import { useEffect, useRef, useState } from 'react';
import {
  PORTFOLIO_CONFIG,
  type AsciiRenderMode,
  type AsciiSceneId,
  type ProjectCaseStudy,
} from '../data/portfolio';
import { ACTIVE_PROJECTS } from '../data/projects';
import type { ColorSchemePreference } from '../utils/theme';
import { CloseIcon } from './Icons';

interface TerminalModalProps {
  open: boolean;
  onClose: () => void;
  onChangeMode: (mode: AsciiRenderMode) => void;
  onChangeScene: (scene: AsciiSceneId) => void;
  onChangeTheme: (pref: ColorSchemePreference) => void;
  onInspectProject: (project: ProjectCaseStudy) => void;
}

interface LogEntry {
  id: number;
  kind: 'cmd' | 'out' | 'err';
  text: string;
}

const WELCOME_BANNER =
  'Kai Vance interactive shell — type "help" or select a quick command below.';

const QUICK_COMMANDS = [
  'help',
  'whoami',
  'projects',
  'mode bayer',
  'scene davidBust',
  'theme light',
  'ask inference latency',
];

function answerDeveloperQuestion(query: string): string {
  const q = query.toLowerCase();
  if (!q.trim()) {
    return 'Usage: ask <question>. Example: "ask projects", "ask availability", or "ask ascii".';
  }
  if (q.includes('availab') || q.includes('hire') || q.includes('role') || q.includes('contact')) {
    return `${PORTFOLIO_CONFIG.brand.fullName} is currently open for ${PORTFOLIO_CONFIG.brand.availability}. Reach out via ${PORTFOLIO_CONFIG.brand.email} or the Contact section.`;
  }
  if (q.includes('ascii') || q.includes('bayer') || q.includes('dither') || q.includes('shader')) {
    return 'Canvases on this site render interactive ASCII typography and 8x8 Bayer dithering on Canvas 2D.';
  }
  const matched = ACTIVE_PROJECTS.filter((p) =>
    `${p.id} ${p.title} ${p.summary} ${p.stack.join(' ')}`.toLowerCase().includes(q.trim())
  );
  if (matched.length > 0) {
    return matched
      .slice(0, 4)
      .map((p) => `[${p.id}] ${p.title} — ${p.summary}`)
      .join('\n\n');
  }
  const sampleId = ACTIVE_PROJECTS[0]?.id || 'ai-career-forge';
  return `No exact match for "${query}". Run "projects" to list all ${ACTIVE_PROJECTS.length} synced repositories, or "inspect ${sampleId}".`;
}

export function TerminalModal({
  open,
  onClose,
  onChangeMode,
  onChangeScene,
  onChangeTheme,
  onInspectProject,
}: TerminalModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const [entries, setEntries] = useState<LogEntry[]>([
    { id: 1, kind: 'out', text: WELCOME_BANNER },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const nextId = useRef(2);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) {
        dialog.showModal();
        requestAnimationFrame(() => inputRef.current?.focus());
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    let pressedOutside = false;
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, [onClose]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  const append = (kind: LogEntry['kind'], text: string) => {
    const id = nextId.current++;
    setEntries((prev) => [...prev, { id, kind, text }]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    append('cmd', `visitor@kai-vance:~$ ${trimmed}`);
    setHistory((prev) => [trimmed, ...prev.slice(0, 30)]);
    setHistoryIdx(-1);

    const [cmdRaw, ...rest] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = rest.join(' ');

    switch (cmd) {
      case 'help':
        append(
          'out',
          [
            'Commands:',
            '  whoami               Developer profile & availability',
            '  projects             List production AI systems',
            `  inspect <id>         Open project README (${ACTIVE_PROJECTS.slice(0, 3).map((p) => p.id).join(', ')}, ...)`,
            '  stack                Core ML & systems engineering areas',
            '  mode <type>          Shader engine: density | bayer | contour',
            '  scene <name>         Hero canvas: creationHands | davidBust | peonyCV | soaringWing | reachingHands',
            '  theme <mode>         Theme: dark | light | system',
            '  ask <question>       Ask about technical experience',
            '  clear | exit         Clear buffer or close shell',
          ].join('\n')
        );
        break;

      case 'whoami':
        append(
          'out',
          [
            `${PORTFOLIO_CONFIG.brand.fullName} — ${PORTFOLIO_CONFIG.brand.role}`,
            `Location: ${PORTFOLIO_CONFIG.brand.location}`,
            `Status:   ${PORTFOLIO_CONFIG.brand.availability}`,
            `Email:    ${PORTFOLIO_CONFIG.brand.email}`,
            '',
            PORTFOLIO_CONFIG.brand.tagline,
          ].join('\n')
        );
        break;

      case 'projects':
        append(
          'out',
          ACTIVE_PROJECTS
            .map(
              (p) =>
                `[${p.id}] ${p.title}\n    ${p.subtitle} (${p.metrics
                  .slice(0, 2)
                  .map((m) => `${m.label}: ${m.value}`)
                  .join(' | ')})`
            )
            .join('\n\n')
        );
        break;

      case 'inspect': {
        const target = ACTIVE_PROJECTS.find(
          (p) => p.id.toLowerCase() === arg.toLowerCase()
        );
        if (!target) {
          append(
            'err',
            `Unknown project "${arg}". Try: ${ACTIVE_PROJECTS
              .map((p) => p.id)
              .join(', ')}`
          );
          break;
        }
        append('out', `Opening case study for ${target.title}...`);
        onClose();
        onInspectProject(target);
        break;
      }

      case 'stack':
        append(
          'out',
          PORTFOLIO_CONFIG.capabilities
            .map(
              (c) =>
                `${c.code} ${c.title} [${c.latencyTarget}]\n  -> ${c.tools.join(', ')}`
            )
            .join('\n')
        );
        break;

      case 'mode': {
        const val = arg.toLowerCase();
        if (val === 'density' || val === 'bayer' || val === 'contour') {
          onChangeMode(val);
          append('out', `Global ASCII shader set to "${val}".`);
        } else {
          append('err', 'Invalid mode. Choose: density | bayer | contour');
        }
        break;
      }

      case 'scene': {
        const valid: AsciiSceneId[] = [
          'creationHands',
          'davidBust',
          'peonyCV',
          'soaringWing',
          'reachingHands',
        ];
        const match = valid.find(
          (s) => s.toLowerCase() === arg.toLowerCase()
        );
        if (match) {
          onChangeScene(match);
          append('out', `Hero procedural sculpture switched to "${match}".`);
        } else {
          append('err', `Unknown scene. Valid: ${valid.join(', ')}`);
        }
        break;
      }

      case 'theme': {
        const val = arg.toLowerCase();
        if (val === 'dark' || val === 'light' || val === 'system') {
          onChangeTheme(val);
          append('out', `Color scheme set to "${val}".`);
        } else {
          append('err', 'Invalid theme. Choose: dark | light | system');
        }
        break;
      }

      case 'ask':
        append('out', answerDeveloperQuestion(arg));
        break;

      case 'clear':
        setEntries([]);
        break;

      case 'exit':
      case 'quit':
        onClose();
        break;

      default:
        append(
          'err',
          `Command not found: "${cmd}". Type "help" for available commands.`
        );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="terminal-title"
      closedby="any"
      className="ascii-dialog"
    >
      <div className="flex max-h-[84dvh] flex-col overflow-hidden bg-void">
        {/* Title Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-hairline bg-charcoal px-5 py-3.5">
          <div className="flex items-center gap-2.5 text-sm">
            <span
              className="inline-block h-2 w-2 rounded-full bg-telemetry"
              aria-hidden="true"
            />
            <h1 id="terminal-title" className="font-medium text-ink">
              Interactive shell
            </h1>
          </div>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Close terminal shell"
              className="inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-[8px] border border-hairline bg-void text-silver hover:border-hud hover:text-ink transition-colors cursor-pointer"
            >
              <CloseIcon className="h-[18px] w-[18px]" />
            </button>
          </form>
        </div>

        {/* Quick Command Pills */}
        <div className="flex flex-wrap gap-2 border-b border-hairline bg-charcoal px-5 py-3">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="h-9 sm:h-8 rounded-[6px] border border-hairline bg-void px-3 font-mono text-xs text-silver hover:border-hud hover:text-ink transition-colors cursor-pointer"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Output Buffer */}
        <div
          ref={scrollRef}
          role="log"
          aria-live="polite"
          className="ascii-scroll flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-3 font-mono text-xs sm:text-[13px] leading-relaxed"
        >
          {entries.map((item) => (
            <pre
              key={item.id}
              className={`whitespace-pre-wrap wrap-anywhere ${
                item.kind === 'cmd'
                  ? 'text-ink font-semibold'
                  : item.kind === 'err'
                  ? 'text-silver'
                  : 'text-silver'
              }`}
              style={
                item.kind === 'err'
                  ? { color: 'var(--accent-danger)' }
                  : undefined
              }
            >
              {item.text}
            </pre>
          ))}
        </div>

        {/* Input Line */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-hairline bg-charcoal p-3 sm:px-4"
        >
          <label htmlFor="cli-command-input" className="sr-only">
            Terminal command input
          </label>
          <span
            aria-hidden="true"
            className="hidden sm:inline font-mono text-xs text-telemetry"
          >
            visitor@kai-vance:~$
          </span>
          <input
            ref={inputRef}
            id="cli-command-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            spellCheck={false}
            placeholder={`Type a command (help, inspect ${ACTIVE_PROJECTS[0]?.id || 'ai-career-forge'})...`}
            className="h-11 flex-1 rounded-[8px] border border-hairline bg-void px-3.5 font-mono text-base sm:text-sm text-ink placeholder:text-ash focus:border-accent"
          />
          <button
            type="submit"
            className="h-11 rounded-[8px] bg-ink px-4 text-sm font-medium text-void hover:opacity-90 transition-opacity cursor-pointer"
          >
            Run
          </button>
        </form>
      </div>
    </dialog>
  );
}
