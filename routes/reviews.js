const express = require("express");
const router = express.Router({
  mergeParams: true,
});
const mongoose = require("mongoose");

const Campground = require("../models/campground");
const Review = require("../models/review");
const {
  validateCampgroundId,
  loadCampground,
  validateCampgroundReview,
} = require("../middleware/campground");
const AppError = require("../errors/AppError");

router.post(
  "/",
  validateCampgroundId,
  loadCampground,
  validateCampgroundReview,
  async (req, res, next) => {
    const session = await mongoose.startSession();
    try {
      await session.withTransaction(async () => {
        const review = new Review(req.body.review);
        await review.save({ session });

        req.campground.reviews.push(review._id);
        await req.campground.save({ session });
      });
      req.flash("success", "Added Review Successfully.");
      res.redirect(`/campgrounds/${req.campground._id}`);
    } catch (err) {
      next(err);
    } finally {
      await session.endSession();
    }
  },
);

router.delete("/:reviewId", validateCampgroundId, async (req, res, next) => {
  const { id, reviewId } = req.params;
  if (!mongoose.isValidObjectId(reviewId)) {
    return next(new AppError("Invalid Review ID", 400));
  }
  const session = await mongoose.startSession();
  try {
    await session.withTransaction(async () => {
      await Review.findByIdAndDelete(reviewId).session(session);
      await Campground.findByIdAndUpdate(
        id,
        {
          $pull: { reviews: reviewId },
        },
        { session },
      );
    });
    req.flash("success", "Deleted Review Successfully.");
    res.redirect(`/campgrounds/${id}`);
  } catch (err) {
    next(err);
  } finally {
    await session.endSession();
  }
});

module.exports = router;
