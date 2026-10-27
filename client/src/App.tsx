import { useEffect, useRef } from 'react';
import { Terminal } from '@xterm/xterm';
import { wsUrl } from './ws';
import '@xterm/xterm/css/xterm.css';
import './App.css';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const termRef = useRef<Terminal | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const term = new Terminal({
      cursorBlink: true,
      fontFamily: 'Consolas, monospace',
      fontSize: 14,
      theme: { background: '#0c0c0c', foreground: '#cccccc' },
    });
    termRef.current = term;
    term.open(el);

    const ws = new WebSocket(wsUrl());

    ws.onmessage = (ev) => term.write(ev.data as string);

    term.onData((data) => {
      if (ws.readyState === WebSocket.OPEN) ws.send(data);
    });

    return () => {
      ws.close();
      term.dispose();
    };
  }, []);

  return (
    <div className="page">
      <header>
        <h1>web-terminal</h1>
        <span>PTY stub — try <code>help</code></span>
      </header>
      <div ref={containerRef} className="terminal" />
    </div>
  );
}
