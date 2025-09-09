#!/usr/bin/env node
const { program } = require("commander");

program
  .name("broadcast-server")
  .description("Simple WebSocket broadcast server and client");

program
  .command("start")
  .description("Start the broadcast server")
  .option("-p, --port <port>", "Port to run the server on", "8080")
  .action((options) => {
    require("./server")(options.port);
  });

program
  .command("connect")
  .description("Connect a client to the server")
  .option("-h, --host <host>", "Server host", "ws://localhost:8080")
  .action((options) => {
    require("./client")(options.host);
  });

program.parse(process.argv);
