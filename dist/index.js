import express from "express";
import cors from "cors";
import orderRouter from "./routes/orderRoutes.js";
const app = express();
app.use(cors());
app.use(express.json());
app.use("/orders", orderRouter);
export default app;
//# sourceMappingURL=index.js.map