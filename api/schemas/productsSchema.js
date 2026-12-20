const Joi = require("joi");

const id = Joi.string().guid({ version: "uuidv4" });
const title = Joi.string().trim().min(1).max(255);
const category = Joi.string().trim().min(1).max(255);
// The column is a VARCHAR(255): a longer text is rejected by the database.
const description = Joi.string().trim().min(1).max(255);
const price = Joi.number().min(0).max(99999999.99).precision(2);
const image = Joi.string().uri().max(255);

const createProductSchema = Joi.object({
  title: title.required(),
  category: category.required(),
  description: description.required(),
  price: price.required(),
  image: image.required(),
});

const updateProductSchema = Joi.object({
  title: title,
  category: category,
  description: description,
  price: price,
  image: image,
});

const getProductSchema = Joi.object({
  id: id.required(),
});

module.exports = { createProductSchema, updateProductSchema, getProductSchema };
