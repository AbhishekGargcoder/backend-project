import * as orderService from "../services/orderService.js";
export const createOrder = async (req, res) => {
    const order = await orderService.createOrder(req.body);
    res.json(order);
};
export const getOrders = async (req, res) => {
    const orders = await orderService.getOrders();
    res.json(orders);
};
export const updateOrder = async (req, res) => {
    const order = await orderService.updateOrder(req.params.id, req.body);
    res.json(order);
};
export const deleteOrder = async (req, res) => {
    const order = await orderService.deleteOrder(req.params.id);
    res.json(order);
};
//# sourceMappingURL=orderController.js.map