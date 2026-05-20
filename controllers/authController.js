import asyncHandler from "../utils/asyncHandler.js";
import { validateLogin } from "../validators/authValidator.js";
import { loginAdmin } from "../services/authService.js";

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const error = validateLogin({ email, password });
  if (error) return res.status(400).json({ success: false, message: error });

  const result = await loginAdmin({ email, password });
  if (!result.success) return res.status(401).json(result);

  res.json(result);
});