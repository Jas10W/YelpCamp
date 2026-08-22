const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");

// Express Config
app.set("views", path.join(__dirname + "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

// routes
app.get("/", (req, res) => {
  res.send("It's working.");
});

// Server listening
async function main() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/YelpCamp");

    app.listen(3000, () => {
      console.log("Listening on port 3000");
    });
  } catch (err) {
    console.log(err);
  }
}

main();
