const express = require("express");
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const router = express.Router();
const JWT_SECRET = "blog-web-app";

router.get("/", (req, res) => {
  const message = req.session.message;
  req.session.message = null;
  res.render("auth", { message });
});

router.get("/signup", (req, res) => {
  return res.redirect("/");
});

router.get("/login", (req, res) => {
  return res.redirect("/");
});

router.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    req.session.message = { type: "error", text: "All fields are required" };
    return res.redirect("/");
  }

  try {
    const exist = await User.findOne({ email });
    if (exist) {
      req.session.message = { type: "error", text: "Email already exists" };
      return res.redirect("/");
    }

    const hashed_password = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      email,
      password: hashed_password,
    });

    await newUser.save();

    const token = jwt.sign({ id: newUser._id }, JWT_SECRET, {
      expiresIn: "1d",
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Use secure cookies in production
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    req.session.username = newUser.username;
    req.session.message = { type: "done", text: "Signup successfull" };
    return res.redirect("/home");
  } catch (error) {
    console.log(error);
    req.session.message = { type: "error", text: "error occured" };
    return res.redirect("/");
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    req.session.message = { type: "error", text: "All fields are required" };
    return res.redirect("/");
  }

  try {
    const userExist = await User.findOne({ email });

    if (!userExist) {
      req.session.message = { type: "error", text: "Invalid credentials" };
      return res.redirect("/");
    }

    const match = await bcrypt.compare(password, userExist.password);
    if (!match) {
      req.session.message = { type: "error", text: "Invalid credentials" };
      return res.redirect("/");
    }

    const token = jwt.sign({ id: userExist._id }, JWT_SECRET, {
      expiresIn: "1d",
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Use secure cookies in production
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    req.session.username = userExist.username;
    req.session.message = { type: "done", text: "Login successfull" };
    return res.redirect("/home");
  } catch (error) {
    console.log(error);
    req.session.message = { type: "error", text: "error occured" };
    return res.redirect("/");
  }
});

router.get("/logout", (req, res) => {
  res.clearCookie("token");
  req.session.destroy(() => {
    res.redirect("/");
  });
});

module.exports = router;
