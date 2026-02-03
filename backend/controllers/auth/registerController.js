const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../models/User");

module.exports = async (req, res) => {
  try {
    const { name, email, password, role, dob, gender, phone, address } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: "Missing basic fields" });
    }

    if (!dob || !gender || !phone || !address) {
      return res.status(400).json({ error: "Missing profile fields" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      dob,
      gender,
      phone,
      address,
    });

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        linkedCaregiverId: user.linkedCaregiverId || null,
        linkedElderId: user.linkedElderId || null,
        dob: user.dob,
        gender: user.gender,
        phone: user.phone,
        address: user.address,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Registration failed" });
  }
};
