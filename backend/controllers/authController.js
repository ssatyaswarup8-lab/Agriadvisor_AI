import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// @desc Register new farmer
// @route POST /api/auth/register
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ name, email, password, phone });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Login farmer
// @route POST /api/auth/login
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get logged-in farmer profile
// @route GET /api/auth/profile
export const getProfile = async (req, res) => {
  res.json(req.user);
};

// Add new export at the end of the file:

// @desc Update preferred language
// @route PUT /api/auth/language
export const updatePreferredLanguage = async (req, res) => {
  try {
    const { language } = req.body;
    req.user.preferredLanguage = language;
    await req.user.save();
    res.json({ preferredLanguage: req.user.preferredLanguage });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};