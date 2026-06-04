import { Router } from "express";
import * as controller from "../controllers/orderController.js";
const router = Router();
router.post("/", controller.createOrder);
router.get("/", controller.getOrders); // SARE ORDERS FETCH krlo
router.put("/:id", controller.updateOrder); // ek particular order update kro
router.delete("/:id", controller.deleteOrder);
export default router;
//# sourceMappingURL=orderRoutes.js.map