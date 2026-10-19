const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const port = Number(process.env.PORT) || 3000;

require("dotenv").config();
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const flash = require("connect-flash");

const AppError = require("./errors/AppError");
const { translateError, errorResponseHandler } = require("./middleware/error");

const campgroundRoutes = require("./routes/campgrounds");
const reviewRoutes = require("./routes/reviews");
const demoRoutes = require("./routes/demo");

// Express Config
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.engine("ejs", ejsMate);

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(methodOverride("_method"));
app.use(cookieParser(process.env.COOKIE_SECRET));
app.use(
  session({
    secret: process.env.COOKIE_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 7 * 24 * 60 * 60 * 1000,
    },
  }),
);
app.use(flash());
app.use((req, res, next) => {
  res.locals.transparent = false;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

// routes
app.get("/", (req, res) => {
  res.status(301).redirect("/campgrounds");
});

app.use("/campgrounds", campgroundRoutes);
app.use("/campgrounds/:id/reviews", reviewRoutes);
app.use("/demo", demoRoutes);

// Error handling
app.all("/{*path}", (req, res, next) => {
  next(new AppError("Page not found", 404));
});

app.use(translateError);
app.use(errorResponseHandler);

// Server listening
const db = mongoose.connection;
db.on("disconnected", () => {
  console.log("MongoDB disconnected.");
});
db.on("error", (err) => {
  console.log("MongoDB error:", err);
});

async function main() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected.");
    app.listen(port, () => {
      console.log(`Listening on port ${port}`);
    });
  } catch (err) {
    console.log("Startup Failed: ", err);
    process.exit(1);
  }
}

main();
