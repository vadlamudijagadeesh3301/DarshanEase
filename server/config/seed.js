const User = require("../models/User");
const bcrypt = require("bcryptjs");

const seedAdminUser = async () => {
  try {
    // 1. Delete old admin users that might match the old email
    await User.deleteMany({ email: "vadlamudijagadeesh3301@gmail.com" });

    // 2. Check if the new admin user already exists
    const adminExists = await User.findOne({ email: "admin@gmail.com" });

    const hashedPassword = await bcrypt.hash("Admin@123", 10);

    if (!adminExists) {
      await User.create({
        name: "Admin User",
        email: "admin@gmail.com",
        password: hashedPassword,
        role: "admin",
      });
    } else {
      // Make sure the existing admin has the correct password and role
      adminExists.password = hashedPassword;
      adminExists.role = "admin";
      await adminExists.save();
    }
  } catch (error) {
    // Fail silently or print error only
    console.error("Error seeding admin user:", error);
  }
};

module.exports = seedAdminUser;
