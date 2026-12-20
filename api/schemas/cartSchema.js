const Joi = require("joi");

const id = Joi.string().guid({ version: "uuidv4" });
const title = Joi.string().trim().min(1).max(255);
const price = Joi.number().min(0).max(99999999.99).precision(2);
const image = Joi.string().uri().max(255);

const createCartSchema = Joi.object({
  title: title.required(),
  price: price.required(),
  image: image.required(),
});

const deleteCartSchema = Joi.object({
  id: id.required(),
});

module.exports = { createCartSchema, deleteCartSchema };
