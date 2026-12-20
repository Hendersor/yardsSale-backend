const Joi = require("joi");

const id = Joi.string().guid({ version: "uuidv4" });
const name = Joi.string().min(3).max(30);
const lastName = Joi.string();
const phone = Joi.string();
const username = Joi.string().alphanum();
const email = Joi.string().email();
const password = Joi.string();

const getCustomerSchema = Joi.object({
  id: id.required(),
});

const createCustomerSchema = Joi.object({
  name: name.required(),
  lastName: lastName.required(),
  phone: phone.required(),
  user: Joi.object({
    username: username.required(),
    email: email.required(),
    password: password.required(),
  }).required(),
});

const updateCustomerSchema = Joi.object({
  name,
  lastName,
  phone,
});

module.exports = {
  getCustomerSchema,
  createCustomerSchema,
  updateCustomerSchema,
};
