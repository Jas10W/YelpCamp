const mongoose = require("mongoose");
const Campground = require("../models/campground");
const AppError = require("../errors/AppError");
const { campgroundSchema, reviewSchema } = require("../schemas");

const validateCampgroundId = (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return next(new AppError("Invalid Campground ID", 400));
  }
  next();
};

const validateCampgroundBody = (req, res, next) => {
  const { error } = campgroundSchema.validate(req.body);
  if (error) {
    const errorMsg = error.details.map((el) => el.message).join(",");
    return next(new AppError(errorMsg, 400, { cause: error.details }));
  }
  next();
};

const validateCampgroundReview = (req, res, next) => {
  const { error } = reviewSchema.validate(req.body);
  if (error) {
    const errorMsg = error.details.map((el) => el.message).join(",");
    return next(new AppError(errorMsg, 400, { cause: error.details }));
  }
  next();
};

const loadCampground = async (req, res, next) => {
  try {
    const { id } = req.params;
    const campground = await Campground.findById(id);
    if (!campground) {
      return next(new AppError("Campground not found", 404));
    }
    req.campground = campground;
    next();
  } catch (err) {
    console.error(err);
    next(new AppError("Database Operation failed.", 500, { cause: err }));
  }
};

module.exports = {
  validateCampgroundId,
  loadCampground,
  validateCampgroundBody,
  validateCampgroundReview,
};
