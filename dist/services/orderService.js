const prisma = require("../config/prisma");
export const createOrder = async (data) => {
    return prisma.order.create({
        data
    });
};
export const getOrders = async () => {
    return prisma.order.findMany();
};
export const updateOrder = async (id, data) => {
    return prisma.order.update({
        where: {
            id: Number(id)
        },
        data
    });
};
export const deleteOrder = async (id) => {
    return prisma.order.delete({
        where: {
            id: Number(id)
        }
    });
};
//# sourceMappingURL=orderService.js.map