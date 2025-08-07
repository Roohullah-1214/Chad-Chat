const express = require("express");
const Post = require("../models/Post");
const jwt = require("jsonwebtoken");

const router = express.Router();
const JWT_SECRET = "blog-web-app";

router.get("/", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  const message = req.session.message || null; // get message if available
  req.session.message = null; // clear it after using
  username = req.session.username;
  res.render("home", { posts, message, username });
});

router.post("/new", async (req, res) => {
  const { title, description } = req.body;

  const token = req.cookies.token;
  const decoded = jwt.verify(token, JWT_SECRET);

  const newPost = new Post({
    name: req.session.username,
    title: title,
    description: description,
    owner: req.session.userId,
  });

  try {
    await newPost.save();
    req.session.message = { type: "done", text: "Post created successfully" };
    res.redirect("/home");
  } catch (err) {
    console.error(err);
    req.session.message = { type: "error", text: "error occured" };
    res.redirect("/home");
  }
});

router.put("/update/:id", async (req, res) => {
  const { id } = req.params;
  const { name, title, description } = req.body;

  try {
    await Post.findByIdAndUpdate(id, {
      name,
      title,
      description,
      createdAt: new Date(),
    });
    req.session.message = { type: "done", text: "Post updated successfully" };
    res.redirect("/home");
  } catch (err) {
    console.error(err);
    req.session.message = { type: "error", text: "error occured" };
    res.redirect("/home");
  }
});

router.delete("/delete/:id", async (req, res) => {
  const { id } = req.params;

  try {
    await Post.findByIdAndDelete(id);
    req.session.message = { type: "done", text: "Post deleted successfully" };
    res.redirect("/home");
  } catch (error) {
    console.log(error);
    req.session.message = { type: "error", text: "error occured" };
    res.redirect("/home");
  }
});

module.exports = router;
