// const prisma = require("../config/prisma");
import { prisma } from "../config/prisma.js";
export const createOrder = async (data: any) => {
    console.log("data", data);
    return prisma.order.create({
        data
    });
};

export const getOrders = async () => {
    return prisma.order.findMany();
};

export const updateOrder = async (id: any, data: any) => {
    return prisma.order.update({
        where: {
            id: Number(id)
        },
        data
    });
};

export const deleteOrder = async (id: any) => {
    return prisma.order.delete({
        where: {
            id: Number(id)
        }
    });
};