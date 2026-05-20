const VALID_TYPES    = ["Fixed Amount", "Percentage", "Free Product"];
const VALID_STATUSES = ["Active", "Inactive", "Expired", "Pending"];

export const validateCoupon = ({ couponCode, campaignName, discountType, startDate, endDate, status }) => {
  if (!couponCode)                        return "Coupon code is required";
  if (!campaignName)                      return "Campaign name is required";
  if (!discountType || !VALID_TYPES.includes(discountType)) return "Valid discount type is required";
  if (!startDate)                         return "Start date is required";
  if (!endDate)                           return "End date is required";
  if (new Date(startDate) > new Date(endDate)) return "Start date must be before end date";
  if (status && !VALID_STATUSES.includes(status)) return "Invalid status";
  return null;
};