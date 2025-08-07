const jwt = require("jsonwebtoken");

const JWT_SECRET = "blog-web-app";

const verifyUser = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    req.session.message = {
      type: "error",
      text: "Unauthorized. Please login first",
    };
    return res.redirect("/");
  }

  try {
    const decode = jwt.verify(token, JWT_SECRET);
    req.session.userId = decode.id;
    next();
  } catch (error) {
    console.log(error);
    req.session.message = {
      type: "error",
      text: "Invalid or expire token",
    };
    return res.redirect("/");
  }
};

module.exports = verifyUser;
