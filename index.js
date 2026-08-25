const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Campground = require("./models/campground");

// Express Config
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// routes
app.get("/", (req, res) => {
  res.send("It's working.");
});
app.get("/home", async (req, res, next) => {
  try {
    const campgrounds = await Campground.find({});
    res.render("campgrounds/index", { pageTitle: "Home page", campgrounds });
  } catch (err) {
    next(err);
  }
});

app.get("/campgrounds/new", (req, res) => {
  res.render("campgrounds/newCampground", { pageTitle: "New Campground" });
});
app.post("/campgrounds", async (req, res, next) => {
  try {
    const { title, price, description, location } = req.body;
    const camp = new Campground({
      title,
      price,
      description,
      location,
    });
    await camp.save();
    res.status(300).redirect("/home");
  } catch (err) {
    next(err);
  }
});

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
    await mongoose.connect("mongodb://127.0.0.1:27017/YelpCamp");
    console.log("MongoDB connected.");
    app.listen(3000, () => {
      console.log("Listening on port 3000");
    });
  } catch (err) {
    console.log("Startup Failed: ", err);
    process.exit(1);
  }
}

main();
