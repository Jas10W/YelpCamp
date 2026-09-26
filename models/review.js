const mongoose = require("mongoose");
const { Schema } = mongoose;

const reviewSchema = new Schema({
  rating: {
    type: Number,
    min: 1,
    max: 5,
    required: [true, "Rating is required"],
  },
  body: {
    type: String,
    trim: true,
    minLength: 3,
    maxLength: 500,
    required: [true, "Review body is required"],
  },
});

const Review = mongoose.model("Review", reviewSchema);

module.exports = Review;
