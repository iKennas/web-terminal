import { describe, expect, it, beforeEach, afterEach } from 'vitest';
import { wsUrl } from './ws.js';

describe('wsUrl', () => {
  const orig = globalThis.location;

  beforeEach(() => {
    Object.defineProperty(globalThis, 'location', {
      value: { protocol: 'http:', host: 'localhost:5175' },
      configurable: true,
    });
  });

  afterEach(() => {
    Object.defineProperty(globalThis, 'location', {
      value: orig,
      configurable: true,
    });
  });

  it('uses ws protocol on http', () => {
    expect(wsUrl()).toBe('ws://localhost:5175/ws');
  });
});
