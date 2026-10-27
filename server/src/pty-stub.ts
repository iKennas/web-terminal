export interface PtySession {
  cwd: string;
  buffer: string;
  history: string[];
}

export function createSession(): PtySession {
  return { cwd: '/home/user', buffer: '', history: [] };
}

const FAKE_FS: Record<string, string[]> = {
  '/home/user': ['docs', 'projects', 'readme.txt'],
  '/home/user/docs': ['notes.md'],
  '/home/user/projects': ['web-terminal', 'portfolio'],
};

export interface PtyOutput {
  stdout: string;
  cwd: string;
}

/** PTY stub — simulates a minimal shell without spawning a real process. */
export function handleInput(session: PtySession, data: string): PtyOutput {
  session.buffer += data;

  if (!data.includes('\r') && !data.includes('\n')) {
    return { stdout: '', cwd: session.cwd };
  }

  const line = session.buffer.replace(/[\r\n]+$/, '').trim();
  session.buffer = '';
  if (!line) return { stdout: '\r\n', cwd: session.cwd };

  session.history.push(line);
  const parts = line.split(/\s+/);
  const cmd = parts[0];
  const args = parts.slice(1);

  let stdout = '';

  switch (cmd) {
    case 'help':
      stdout = 'Commands: help, ls, pwd, cd, echo, clear, history\r\n';
      break;
    case 'pwd':
      stdout = `${session.cwd}\r\n`;
      break;
    case 'ls': {
      const entries = FAKE_FS[session.cwd] ?? [];
      stdout = entries.length ? `${entries.join('  ')}\r\n` : '\r\n';
      break;
    }
    case 'cd': {
      const target = args[0] ?? '/home/user';
      const next = target.startsWith('/') ? target : `${session.cwd}/${target}`.replace(/\/+/g, '/');
      if (FAKE_FS[next] !== undefined || next === '/home/user') {
        session.cwd = next;
      } else {
        stdout = `cd: no such directory: ${target}\r\n`;
      }
      break;
    }
    case 'echo':
      stdout = `${args.join(' ')}\r\n`;
      break;
    case 'clear':
      stdout = '\x1b[2J\x1b[H';
      break;
    case 'history':
      stdout = session.history.map((h, i) => `${i + 1}  ${h}`).join('\r\n') + '\r\n';
      break;
    default:
      stdout = `${cmd}: command not found\r\n`;
  }

  return { stdout, cwd: session.cwd };
}
