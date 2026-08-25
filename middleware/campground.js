const mongoose = require("mongoose");
const Campground = require("../models/campground");

const validateCampgroundId = (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    const invalidID = new Error("Invalid Campground ID");
    return next(invalidID);
  }
  next();
};

const loadCampground = async (req, res, next) => {
  try {
    const { id } = req.params;
    const campground = await Campground.findById(id);
    if (!campground) {
      const err = new Error("Campground not found.");
      return next(err);
    }
    req.campground = campground;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { validateCampgroundId, loadCampground };
