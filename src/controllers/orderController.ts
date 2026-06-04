import type { Request, Response } from "express";
import * as orderService from "../services/orderService.js";
import { io } from "../server.js";

export const createOrder = async (req: Request, res: Response): Promise<void> => {
    console.log("body data", req.body);
    const order = await orderService.createOrder(req.body);
    io.emit("order_created", order);
    res.json(order);
};

export const getOrders = async (req: Request, res: Response): Promise<void> => {
    const orders = await orderService.getOrders();
    res.json(orders);
};

export const updateOrder = async (req: Request, res: Response): Promise<void> => {
    const order = await orderService.updateOrder(req.params.id, req.body);
    res.json(order);
};

export const deleteOrder = async (req: Request, res: Response): Promise<void> => {
    const order = await orderService.deleteOrder(req.params.id);
    res.json(order);
};