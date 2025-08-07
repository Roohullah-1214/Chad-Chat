const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const methodOverride = require("method-override");
const cookieParser = require("cookie-parser");
const path = require("path");

const crudRoutes = require("./routes/crudRoutes");
const authRoutes = require("./routes/authRoutes");
const verifyUser = require("./middlewares/authentication");

const app = express();
const port = 8080;

// database connection
main()
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/blog");
}

// basic setup
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.use(methodOverride("_method"));
app.use(cookieParser());

// session
app.use(
  session({
    secret: "blog-web-app",
    resave: false,
    saveUninitialized: true,
  })
);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

// routes
app.use("/home", verifyUser, crudRoutes);
app.use("/", authRoutes);

// Error-handling middleware
app.use((err, req, res, next) => {
  console.error("GLOBAL ERROR:", err.stack);
  req.session.message = "error";
  res.redirect("/");
});
