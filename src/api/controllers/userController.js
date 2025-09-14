const bcrypt = require("bcrypt");
const connectDB = require("../config/db");

const saltRounds = 10;

//Register User

exports.registerUser = async (req, res) => {
  let userId = 1;
  try {
    const db = await connectDB();
    const collection = db.collection("users");

    const maxDoc = await collection.find().sort({ user_id: -1 }).limit(1).toArray();
    if (maxDoc.length > 0) {
      userId = maxDoc[0].user_id + 1;
    }

    const existingUser = await collection.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(403).json({ message: "User already registered" });
    }

    const hashedPassword = await bcrypt.hash(req.body.password, saltRounds);

    const user = {
      user_id: userId,
      name: req.body.name,
      email: req.body.email,
      mobile_no: req.body.mobile_no,
      password: hashedPassword,
    };

    await collection.insertOne(user);

    res.status(201).json({
      message: "User registered successfully",
      user_id: userId,
    });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Login User

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and Password are required." });
  }

  try {
    const db = await connectDB();
    const collection = db.collection("users");

    const user = await collection.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid Email or Password." });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid Email or Password." });

    res.status(200).json({
      message: "Login Successful",
      name: user.name,
      user_id: user.user_id,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};
