import asyncHandler from "../utils/asyncHandler.js";
import { validateNotification } from "../validators/Notificationvalidator .js";
import {
  getNotificationStats,
  getNotifications,
  createNotification,
} from "../services/Notificationservice.js";

export const getStats = asyncHandler(async (req, res) => {
  const stats = await getNotificationStats();
  res.json({ success: true, stats });
});

export const listNotifications = asyncHandler(async (req, res) => {
  const { search, channel, startDate, endDate, page = 1, limit = 5 } = req.query;
  const result = await getNotifications({
    search, channel, startDate, endDate,
    page: Number(page), limit: Number(limit),
  });
  res.json({ success: true, ...result, page: Number(page) });
});

export const sendNotification = asyncHandler(async (req, res) => {
  const error = validateNotification(req.body);
  if (error) return res.status(400).json({ success: false, message: error });

  const notification = await createNotification(req.body);
  res.status(201).json({ success: true, notification });
});