const mongoose = require("mongoose");
const AppError = require("../errors/AppError");

const translateError = (err, req, res, next) => {
  if (err instanceof AppError) {
    return next(err);
  }
  if (err instanceof mongoose.Error.CastError) {
    return next(new AppError("Invalid product data", 400, { cause: err }));
  }
  if (err instanceof mongoose.Error.ValidationError) {
    return next(new AppError("Invalid product data", 400, { cause: err }));
  }
  next(err);
};

const errorResponseHandler = (err, req, res, next) => {
  const status = err.status || 500;

  res.status(status).render("campgrounds/errors", {
    pageTitle: "Error!",
    msg: err.message,
    status,
  });
};

module.exports = { translateError, errorResponseHandler };
