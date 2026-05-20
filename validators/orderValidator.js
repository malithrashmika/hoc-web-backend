const VALID_STATUSES = ["PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

export const validateStatusUpdate = (status) => {
  if (!status) return "Status is required";
  if (!VALID_STATUSES.includes(status)) return `Status must be one of: ${VALID_STATUSES.join(", ")}`;
  return null;
};