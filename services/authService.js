import Admin from "../models/Admin.js";
import generateToken from "../utils/generateToken.js";

export const loginAdmin = async ({ email, password }) => {
  const admin = await Admin.findOne({ email });

  if (!admin || !(await admin.matchPassword(password))) {
    return { success: false, message: "Incorrect email or password. Please try again." };
  }

  const token = generateToken(admin._id);

  return {
    success: true,
    token,
    admin: { id: admin._id, name: admin.name, email: admin.email },
  };
};