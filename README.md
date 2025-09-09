
---

````markdown
# 📡 Broadcast Server

A simple **WebSocket-based broadcast server** built with Node.js.  
This project demonstrates real-time communication between multiple clients and a server.  

👉 Project idea reference: [Broadcast Server - roadmap.sh](https://roadmap.sh/projects/broadcast-server)

---

## ✨ Features
- Start a WebSocket broadcast server
- Connect multiple clients to the server
- Send a message from one client → all connected clients receive it
- Graceful handling of client connections/disconnections
- CLI-based usage (`start` and `connect` commands)

---

## 📦 Installation

Clone this repo and install dependencies:

```bash
git clone https://github.com/your-username/broadcast-server.git
cd broadcast-server
npm install
````

---

## 🚀 Usage

### Start the server

```bash
npx ./cli.js start --port 8080
```

✅ Output:

```
🚀 Broadcast server running on ws://localhost:8080
```

### Connect as a client

Open another terminal and run:

```bash
npx ./cli.js connect --host ws://localhost:8080
```

✅ Output:

```
🔗 Connected to ws://localhost:8080
```

Now type messages in the client terminal → all other connected clients will receive them.

---

## 🧪 Example Test

1. **Terminal 1**: Start server

   ```bash
   npx ./cli.js start --port 8080
   ```

2. **Terminal 2**: Connect client A

   ```bash
   npx ./cli.js connect --host ws://localhost:8080
   ```

3. **Terminal 3**: Connect client B

   ```bash
   npx ./cli.js connect --host ws://localhost:8080
   ```

4. Type a message in client A → it should appear in client B, and vice versa 🎉

---

## 🛠 Tech Stack

* [Node.js](https://nodejs.org/)
* [ws](https://www.npmjs.com/package/ws) (WebSocket library)
* [commander](https://www.npmjs.com/package/commander) (CLI parser)

---

## 📚 Future Improvements

* Add authentication for clients
* Store & replay message history
* Add rooms/channels for scoped communication
* Add health check endpoint (`/health`)

---

## 📄 License

MIT License

```
