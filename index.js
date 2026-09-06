const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();
const port = Number(process.env.PORT) || 3000;
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

const AppError = require("./errors/AppError");
const Campground = require("./models/campground");
const {
  validateCampgroundId,
  loadCampground,
  validateCampgroundBody,
} = require("./middleware/campground");
const { translateError, errorResponseHandler } = require("./middleware/error");

// Express Config
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.engine("ejs", ejsMate);

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(methodOverride("_method"));
app.use((req, res, next) => {
  res.locals.transparent = false;
  next();
});

// routes
app.get("/", (req, res) => {
  res.status(304).redirect("/campgrounds");
});

app.get("/campgrounds", async (req, res, next) => {
  try {
    const campgrounds = await Campground.find({});
    res.render("campgrounds/index", {
      pageTitle: "Home page",
      transparent: true,
      campgrounds,
    });
  } catch (err) {
    next(err);
  }
});

app.get("/campgrounds/new", (req, res) => {
  res.render("campgrounds/newCampground", { pageTitle: "New Campground" });
});
app.post("/campgrounds", validateCampgroundBody, async (req, res, next) => {
  try {
    const { title, price, image, description, location } = req.body;
    const campground = new Campground({
      title,
      price,
      image,
      description,
      location,
    });
    await campground.save();
    res.status(303).redirect(`/campgrounds/${campground._id}`);
  } catch (err) {
    next(err);
  }
});

app.get(
  "/campgrounds/:id",
  validateCampgroundId,
  loadCampground,
  (req, res) => {
    res.render("campgrounds/details", {
      pageTitle: `Campground: ${req.campground.displayTitle}`,
      campground: req.campground,
    });
  },
);

app.get(
  "/campgrounds/:id/edit",
  validateCampgroundId,
  loadCampground,
  (req, res) => {
    res.render("campgrounds/edit", {
      pageTitle: "Edit Page",
      campground: req.campground,
    });
  },
);
app.put(
  "/campgrounds/:id",
  validateCampgroundId,
  validateCampgroundBody,
  async (req, res, next) => {
    try {
      const { title, price, image, description, location } = req.body;
      const campground = await Campground.findByIdAndUpdate(
        req.params.id,
        {
          title,
          price,
          image,
          description,
          location,
        },
        {
          runValidators: true,
          returnDocument: "after",
        },
      );
      if (!campground) {
        return next(new AppError("Campground not found", 404));
      }
      res.status(303).redirect(`/campgrounds/${req.params.id}`);
    } catch (err) {
      next(err);
    }
  },
);

app.delete("/campgrounds/:id", validateCampgroundId, async (req, res, next) => {
  try {
    const { id } = req.params;
    const campground = await Campground.findByIdAndDelete(id);
    if (!campground) {
      return next(new AppError("Campground not found", 404));
    }
    res.status(303).redirect("/campgrounds");
  } catch (err) {
    next(err);
  }
});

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
