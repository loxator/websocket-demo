import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 }); // Zombie HTTP server

//0: CONNECTING (initial handshake, cant send data)
//1: OPEN (ready to send data)
//2: CLOSING (sending last packets of data)
//3: CLOSED (closed, does not accept data, ready to reopen)

// Connection event
wss.on("connection", (socket, request) => {
  const ip = request.socket.remoteAddress;
  socket.on("message", (rawData) => {
    const message = rawData.toString();
    console.log({ rawData });
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN)
        client.send(`Server Broadcast: ${message}`);
    });
  });

  socket.on("error", (error) => {
    console.error(`Error: ${err.message} : ${ip}`);
  });

  socket.on("close", () => {
    console.log("Client disconnected");
  });
});

console.log("Websocket server is live on ws://localhost:8080");
