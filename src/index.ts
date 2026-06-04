// const pg = require("pg");
import type { Application } from "express";
import express from "express";
import cors from "cors";
import orderRouter from "./routes/orderRoutes.js";

const app: Application = express();

app.use(cors());
app.use(express.json());
console.log("bahar");
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});
app.get("/", (req, res) => {
    console.log("inder");
    res.json({ msg: "server working fine" });
})
app.use("/orders", orderRouter);

export default app;