const express = require("express");
const { CartService } = require("../services/cartService.js");
const {
  createCartSchema,
  deleteCartSchema,
} = require("../schemas/cartSchema.js");
const { asyncHandler } = require("../middlewares/asyncHandler.js");
const { schemaValidator } = require("../middlewares/schemaValidator.js");

const router = express.Router();
const service = new CartService();

router.get("/", asyncHandler(async (req, res) => {
  const products = await service.find();
  res.json(products);
}));

router.post(
  "/",
  schemaValidator(createCartSchema, "body"),
  asyncHandler(async (req, res) => {
    const body = req.body;
    const newProduct = await service.addProduct(body);
    res.json(newProduct);
  })
);

router.delete(
  "/:id",
  schemaValidator(deleteCartSchema, "params"),
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const rta = await service.deleteProduct(id);
    res.json(rta);
  })
);

module.exports = { router };
