import asyncHandler from "../utils/asyncHandler.js";
import { getAllOrders, getStats, changeOrderStatus } from "../services/orderService.js";
import { validateStatusUpdate } from "../validators/orderValidator.js";

export const getOrders = asyncHandler(async (req, res) => {
  const { status, search, page = 1, limit = 6 } = req.query;

  const result = await getAllOrders({
    status,
    search,
    page: Number(page),
    limit: Number(limit),
  });

  res.json({ success: true, ...result, page: Number(page) });
});

export const getOrderStats = asyncHandler(async (req, res) => {
  const stats = await getStats();
  res.json({ success: true, stats });
});


export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const error = validateStatusUpdate(status);
  if (error) return res.status(400).json({ success: false, message: error });

  const order = await changeOrderStatus(req.params.id, status);
  if (!order) return res.status(404).json({ success: false, message: "Order not found" });

  res.json({ success: true, order });
});