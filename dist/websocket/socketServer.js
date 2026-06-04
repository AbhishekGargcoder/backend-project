import { Server, Socket } from "socket.io";
// import { HttpServer } from "http";
function initializeSocket(server) {
    const io = new Server(server, {
        cors: {
            origin: "*",
        },
    });
    io.on("connection", (socket) => {
        console.log("Client connected:", socket.id);
    });
    return io;
}
export default initializeSocket;
//# sourceMappingURL=socketServer.js.map