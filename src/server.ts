import http from "http";
import app from "./index.js";
import initializeSocket from "./websocket/socketServer.js";
import { startDbListener } from "./websocket/dbListener.js";
const server = http.createServer(app);
export const io = initializeSocket(server);

server.listen(3001, async () => {
    console.log("Server running on port 3001");
    await startDbListener(); // connect to db and alwats listens for the update event
});