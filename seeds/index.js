const mongoose = require("mongoose");
const Campground = require("../models/campground");
const campgroundDummy = require("./campgroundDummy");
require("dotenv").config();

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

    await Campground.deleteMany({});
    await Campground.insertMany(campgroundDummy);

    await mongoose.disconnect();
  } catch (err) {
    console.log("Startup Failed: ", err);
    process.exit(1);
  }
}

main();
