const express = require("express");
const router = express.Router();

const Campground = require("../models/campground");
const {
  validateCampgroundId,
  loadCampground,
  validateCampgroundBody,
} = require("../middleware/campground");
const AppError = require("../errors/AppError");

router.get("/", async (req, res, next) => {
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

router.get("/new", (req, res) => {
  res.render("campgrounds/newCampground", { pageTitle: "New Campground" });
});
router.post("/", validateCampgroundBody, async (req, res, next) => {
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
    req.flash("success", "Campground created successfully");
    res.status(303).redirect(`/campgrounds/${campground._id}`);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", validateCampgroundId, async (req, res, next) => {
  try {
    const { id } = req.params;
    const campground = await Campground.findById(id).populate("reviews");
    if (!campground) {
      req.flash("error", "Campground not found.");
      return res.redirect("/campgrounds");
    }
    res.render("campgrounds/details", {
      pageTitle: `Campground: ${campground.title}`,
      campground,
    });
  } catch (err) {
    console.error(err);
    next(new AppError("Database Operation failed.", 500, { cause: err }));
  }
});

router.get("/:id/edit", validateCampgroundId, loadCampground, (req, res) => {
  res.render("campgrounds/edit", {
    pageTitle: "Edit Page",
    campground: req.campground,
  });
});
router.put(
  "/:id",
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
      req.flash("success", "Updated Campground Successfully.");
      res.status(303).redirect(`/campgrounds/${req.params.id}`);
    } catch (err) {
      next(err);
    }
  },
);

router.delete("/:id", validateCampgroundId, async (req, res, next) => {
  try {
    const { id } = req.params;
    const campground = await Campground.findByIdAndDelete(id);
    if (!campground) {
      return next(new AppError("Campground not found", 404));
    }
    req.flash("success", "Campground deleted Successfully.");
    res.status(303).redirect("/campgrounds");
  } catch (err) {
    next(err);
  }
});

module.exports = router;
