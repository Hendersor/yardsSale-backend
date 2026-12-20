const express = require("express");
const { CustomerService } = require("../services/customerService.js");
const { asyncHandler } = require("../middlewares/asyncHandler.js");
const { schemaValidator } = require("../middlewares/schemaValidator.js");
const {
  getCustomerSchema,
  createCustomerSchema,
  updateCustomerSchema,
} = require("../schemas/customerSchema.js");

const router = express.Router();
const service = new CustomerService();

router.get("/", asyncHandler(async (req, res) => {
  res.json(await service.find());
}));

router.post(
  "/",
  schemaValidator(createCustomerSchema, "body"),
  asyncHandler(async (req, res) => {
    const body = req.body;
    res.status(201).json(await service.create(body));
  })
);

router.patch(
  "/:id",
  schemaValidator(getCustomerSchema, "params"),
  schemaValidator(updateCustomerSchema, "body"),
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const body = req.body;
    res.status(201).json(await service.update(id, body));
  })
);

router.delete(
  "/:id",
  schemaValidator(getCustomerSchema, "params"),
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    res.status(200).json(await service.delete(id));
  })
);

module.exports = { router };
