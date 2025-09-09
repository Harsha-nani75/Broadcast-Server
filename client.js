const WebSocket = require("ws");
const readline = require("readline");

module.exports = function connectClient(host) {
  const ws = new WebSocket(host);

  ws.on("open", () => {
    console.log(`✅ Connected to server at ${host}`);
    console.log("💬 Type your messages below:");

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    rl.on("line", (input) => {
      ws.send(input);
    });
  });

  ws.on("message", (data) => {
    console.log(`📢 Broadcast: ${data}`);
  });

  ws.on("close", () => {
    console.log("❌ Disconnected from server");
    process.exit(0);
  });

  ws.on("error", (err) => {
    console.error("⚠️ Connection error:", err.message);
  });
};
