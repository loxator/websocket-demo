## WebSocket Broadcast Console

A tiny WebSocket playground that lets you spin up a local WebSocket server in Node.js and interact with it from a simple HTML client. Messages sent from any connected client are **broadcast** to all connected clients in real time.

### Features

- **Node WebSocket server** using the `ws` library on `ws://localhost:8080`
- **Broadcast messaging**: every message from one client is sent to all clients
- **Browser test rig** (`index.html`) with:
  - Connection status indicator
  - Simple input form to send messages
  - Live log stream of sent/received/system events

### Prerequisites

- **Node.js** 18+ recommended
- **npm** (comes with Node)

### Installation

```bash
git clone <this-repo-url>
cd websockets
npm install
```

### Running the server

Start the WebSocket server with:

```bash
npm run dev
```

This runs `server.js` with Node's `--watch` flag so the server restarts on file changes. By default it listens on:

- **WebSocket URL**: `ws://localhost:8080`

You should see a log similar to:

```text
Websocket server is live on ws://localhost:8080
```

### Using the HTML client

1. Open `index.html` directly in your browser (no build step required).
2. Ensure the server is running via `npm run dev`.
3. Watch the **status text**:
   - `CONNECTED: ws://localhost:8080` when the WebSocket handshake succeeds
   - `DISCONNECTED` if the socket closes
4. Type a message in the "Send cargo..." input and click **Deploy Message**.
5. Observe:
   - `[SENT]` entries when you send messages
   - `[RECEIVED]` entries for broadcast messages from the server
   - `[SYSTEM]` entries for connection lifecycle events

Open multiple browser windows or tabs with `index.html` to see the **broadcast** behavior: a message sent from one tab appears as `[RECEIVED]` in all others.

### How it works (high level)

- `server.js`:
  - Creates a `WebSocketServer` on port `8080`.
  - Listens for `connection` events.
  - On `message`, converts raw data to a string and loops over `wss.clients`, sending `"Server Broadcast: <message>"` to every client whose `readyState` is `WebSocket.OPEN`.
- `index.html`:
  - Creates a `WebSocket` client pointing at `ws://localhost:8080`.
  - Updates UI on `open` and `close` events.
  - Logs incoming messages and sends form input over the WebSocket connection.

### Notes / Next steps

- This project is meant as a **learning/demo tool** for WebSocket basics.
- Possible extensions:
  - Add basic rooms/channels instead of global broadcast.
  - Add a minimal HTTP server to serve `index.html` instead of opening it from the filesystem.
  - Add message history or persistence.

