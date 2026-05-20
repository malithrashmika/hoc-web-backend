import Admin from "../models/Admin.js";

const seedAdmin = async () => {
  try {
    const exists = await Admin.findOne({ email: "admin@hoc.com" });
    if (!exists) {
      await Admin.create({
        email:    "admin@hoc.com",
        password: "admin123",
        name:     "Admin",
      });
    }
  } catch (error) {
    console.error("Seed error:", error.message);
  }
};

export default seedAdmin;