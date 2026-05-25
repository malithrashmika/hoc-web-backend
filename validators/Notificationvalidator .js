const VALID_AUDIENCES = ["All Customers", "Specific Customers", "Customer Segment"];
const VALID_CHANNELS  = ["Push", "Email", "SMS", "In-App"];
const VALID_SCHEDULES = ["Send Now", "Schedule for Later"];

export const validateNotification = ({ title, message, audience, channels, schedule, scheduledAt }) => {
  if (!title)                                       return "Title is required";
  if (title.length > 100)                           return "Title must be under 100 characters";
  if (!message)                                     return "Message is required";
  if (message.length > 500)                         return "Message must be under 500 characters";
  if (!audience || !VALID_AUDIENCES.includes(audience)) return "Valid audience is required";
  if (!channels || channels.length === 0)           return "At least one channel is required";
  if (!channels.every((c) => VALID_CHANNELS.includes(c))) return "Invalid channel selected";
  if (!schedule || !VALID_SCHEDULES.includes(schedule))   return "Valid schedule is required";
  if (schedule === "Schedule for Later" && !scheduledAt)  return "Scheduled date/time is required";
  return null;
};