import http from "http";
import app from "./index.js";
import initializeSocket from "./websocket/socketServer.js";
const server = http.createServer(app);
const io = initializeSocket(server);
server.listen(3000, () => {
    console.log("Server running on port 3000");
});
//# sourceMappingURL=server.js.map