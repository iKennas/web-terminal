import { describe, expect, it } from 'vitest';
import { createSession, handleInput } from './pty-stub.js';

describe('pty-stub', () => {
  it('runs pwd', () => {
    const s = createSession();
    const out = handleInput(s, 'pwd\r');
    expect(out.stdout).toContain('/home/user');
  });

  it('lists directory', () => {
    const s = createSession();
    const out = handleInput(s, 'ls\r');
    expect(out.stdout).toContain('docs');
  });

  it('echos arguments', () => {
    const s = createSession();
    const out = handleInput(s, 'echo hello world\r');
    expect(out.stdout).toBe('hello world\r\n');
  });

  it('changes directory', () => {
    const s = createSession();
    handleInput(s, 'cd docs\r');
    expect(s.cwd).toBe('/home/user/docs');
  });
});
