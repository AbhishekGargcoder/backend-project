import pg from "pg";
import { io } from "../server.js";

const { Client } = pg;

const client = new Client({
    connectionString: process.env.DATABASE_URL
});

export async function startDbListener() {

    await client.connect();

    console.log(
        "Connected to PostgreSQL"
    );

    await client.query(
        "LISTEN orders_channel"
    );

    console.log(
        "Listening on orders_channel"
    );

    client.on(
        "notification",
        async (msg) => {

            const payload =
                JSON.parse(msg.payload!);

            console.log(
                "DB Change:",
                payload
            );

            io.emit(
                "order_changed",  // name of the update event
                payload
            );
        }
    );
}