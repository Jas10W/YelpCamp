const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const campgroundSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      minLength: 3,
      maxLength: 20,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
      index: true,
    },
    image: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      trim: true,
      maxLength: 10_000,
    },
    location: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },
  },
  { timestamps: true },
);

campgroundSchema.virtual("displayTitle").get(function () {
  return this.title.charAt(0).toUpperCase() + this.title.slice(1);
});

campgroundSchema.virtual("displayLocation").get(function () {
  return this.location.charAt(0).toUpperCase() + this.location.slice(1);
});

const Campground = mongoose.model("Campground", campgroundSchema);

module.exports = Campground;
