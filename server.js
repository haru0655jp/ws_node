const WebSocket = require("ws");

const port = process.env.PORT || 10000;

const wss = new WebSocket.Server({ port });

console.log("Server started");

wss.on("connection", (ws) => {
    console.log("Connected");

    ws.send("Welcome!");

    ws.on("message", (message) => {
        wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message.toString());
            }
        });
    });
});
