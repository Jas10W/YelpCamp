const Joi = require("joi");

const campgroundSchema = Joi.object({
  title: Joi.string().min(3).trim().required(),
  price: Joi.number().integer().empty("").min(0).required(),
  image: Joi.string().uri().trim().required(),
  description: Joi.string().trim().max(10_000).required(),
  location: Joi.string().trim().required(),
});

const reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().integer().min(1).max(5).required(),
    body: Joi.string().min(3).max(500).trim().required(),
  }).required(),
});

module.exports = { campgroundSchema, reviewSchema };
