const WebSocket = require("ws");

module.exports = function startServer(port) {
  const wss = new WebSocket.Server({ port }, () => {
    console.log(`✅ Broadcast server running on ws://localhost:${port}`);
  });

  const clients = new Set();

  wss.on("connection", (ws) => {
    clients.add(ws);
    console.log("🔗 New client connected. Total:", clients.size);

    ws.on("message", (message) => {
      console.log(`📩 Received: ${message}`);
      // Broadcast to all clients
      for (let client of clients) {
        if (client.readyState === WebSocket.OPEN) {
          client.send(message.toString());
        }
      }
    });

    ws.on("close", () => {
      clients.delete(ws);
      console.log("❌ Client disconnected. Total:", clients.size);
    });

    ws.on("error", (err) => {
      console.error("⚠️ Client error:", err);
    });
  });

  process.on("SIGINT", () => {
    console.log("\n🛑 Shutting down server...");
    wss.close();
    process.exit(0);
  });
};
