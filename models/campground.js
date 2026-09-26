const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review");

const campgroundSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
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
    reviews: [
      {
        type: Schema.Types.ObjectId,
        ref: "Review",
      },
    ],
  },
  { timestamps: true },
);

campgroundSchema.virtual("displayLocation").get(function () {
  return this.location.charAt(0).toUpperCase() + this.location.slice(1);
});

campgroundSchema.post("findOneAndDelete", async (campground) => {
  console.log(campground);
  if (campground) {
    await Review.deleteMany({
      _id: {
        $in: campground.reviews,
      },
    });
  }
});

const Campground = mongoose.model("Campground", campgroundSchema);

module.exports = Campground;
