const express = require("express");
const router = express.Router();

router.get("/cookies", (req, res) => {
  res.cookie("name", "Jas");
  res.cookie("fruit", "Apples", { signed: true });

  let name = req.cookies.name || "No-name";
  res.send(`Hey ${name}`);
});
router.get("/verifyCookies", (req, res) => {
  res.send(req.signedCookies);
});

router.get("/viewCount", (req, res) => {
  req.session.visited = (req.session.visited || 0) + 1;

  res.send(`You have viewed this page ${req.session.visited} times`);
  //   console.log("Request: ",req);
  //   console.log("Session:", req.session);
  //   console.log("Raw:", req.headers.cookie);
  //   console.log("Cookies:", req.cookies);
  //   console.log("Signed Cookies:", req.signedCookies);
  //   console.log("SessionStore:", req.sessionStore.sessions);
});

router.get("/register", (req, res) => {
  const { username = "Anyonomous" } = req.query;
  req.session.username = username;
  res.redirect("/demo/greet");
});
router.get("/greet", (req, res) => {
  res.send(`Hello, ${req.session.username}`);
});

router.get("/flashList", function (req, res) {
  res.render("flashDemo", { message: req.flash("info") });
});

router.get("/flash", function (req, res) {
  req.flash("info", "Hi there!");
  res.redirect("/demo/flashList");
});

router.get("/no-flash", function (req, res) {
  res.redirect("/demo/flashList");
});

router.get("/multiple-flash", function (req, res) {
  req.flash("info", ["Welcome", " Please Enjoy"]);
  res.redirect("/demo/flashList");
});

module.exports = router;
