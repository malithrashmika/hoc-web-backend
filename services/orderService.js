import Order from "../models/Order.js";

export const getAllOrders = async ({ status, search, page, limit }) => {
  const filter = {};

  if (status && status !== "ALL") filter.status = status;

  if (search) {
    filter.$or = [
      { orderId:          { $regex: search, $options: "i" } },
      { "customer.name":  { $regex: search, $options: "i" } },
      { "customer.email": { $regex: search, $options: "i" } },
    ];
  }

  const total  = await Order.countDocuments(filter);
  const orders = await Order.find(filter)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  return { orders, total, totalPages: Math.ceil(total / limit) };
};

export const getStats = async () => {
  const [total, processing, shipped, delivered, cancelled] = await Promise.all([
    Order.countDocuments(),
    Order.countDocuments({ status: "PROCESSING" }),
    Order.countDocuments({ status: "SHIPPED" }),
    Order.countDocuments({ status: "DELIVERED" }),
    Order.countDocuments({ status: "CANCELLED" }),
  ]);
  return { total, processing, shipped, delivered, cancelled };
};

export const changeOrderStatus = async (id, status) => {
  return Order.findByIdAndUpdate(id, { status }, { new: true });
};