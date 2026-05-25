import Notification from "../models/Notification.js";

export const getNotificationStats = async () => {
  const [totalSent, delivered, scheduled, failed] = await Promise.all([
    Notification.countDocuments(),
    Notification.countDocuments({ status: "Sent" }),
    Notification.countDocuments({ status: "Scheduled" }),
    Notification.countDocuments({ status: "Failed" }),
  ]);
  return { totalSent, delivered, scheduled, failed };
};

export const getNotifications = async ({ search, channel, startDate, endDate, page, limit }) => {
  const filter = {};

  if (search) {
    filter.$or = [
      { title:   { $regex: search, $options: "i" } },
      { message: { $regex: search, $options: "i" } },
    ];
  }

  if (channel && channel !== "All Channel") {
    filter.channels = channel;
  }

  if (startDate && endDate) {
    filter.createdAt = {
      $gte: new Date(startDate),
      $lte: new Date(endDate),
    };
  }

  const total         = await Notification.countDocuments(filter);
  const notifications = await Notification.find(filter)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  return { notifications, total, totalPages: Math.ceil(total / limit) };
};

export const createNotification = async (data) => {
  const status = data.schedule === "Schedule for Later" ? "Scheduled" : "Sent";
  return Notification.create({ ...data, status });
};