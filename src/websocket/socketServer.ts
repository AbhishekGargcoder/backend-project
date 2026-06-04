import { Server, Socket } from "socket.io";
// import { HttpServer } from "http";

function initializeSocket(server: any): Server {
    const io = new Server(server, {
        cors: {
            origin: "*",
        },
    });

    io.on("connection", (socket: Socket) => {
        console.log("Client connected:", socket.id);
        socket.on("disconnect", () => {
            console.log("Client disconnected");
        });
    });

    return io;
}

export default initializeSocket;