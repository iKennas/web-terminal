# web-terminal

Browser-based terminal using xterm.js on the frontend and a WebSocket bridge to
a PTY stub on the server. Type commands like `help`, `ls`, `pwd`, `echo`, and
`clear` — output streams back over the socket.

## Run

```bash
npm install
npm run dev:server   # port 4400
npm run dev:client   # port 5175
```

## Architecture

- **Client** — xterm.js renders the terminal; keystrokes go to the server
- **Server** — WebSocket session per tab; PTY stub maintains cwd and runs commands
- Swap `pty-stub.ts` for `node-pty` to get a real shell in production

## Test

```bash
npm test
```

## License

MIT
