const Joi = require("joi");

const campgroundSchema = Joi.object({
  title: Joi.string().min(3).required(),
  price: Joi.number().integer().empty("").min(0).required(),
  image: Joi.string().required(),
  description: Joi.string().max(10_000),
  location: Joi.string().required(),
});

module.exports = { campgroundSchema };
