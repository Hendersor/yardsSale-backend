const express = require("express");
const { ProductService } = require("../services/productService.js");
const {
  createProductSchema,
  updateProductSchema,
  getProductSchema,
} = require("../schemas/productsSchema.js");
const { asyncHandler } = require("../middlewares/asyncHandler.js");
const { schemaValidator } = require("../middlewares/schemaValidator.js");

const router = express.Router();
const service = new ProductService();

router.get("/", asyncHandler(async (req, res) => {
  const products = await service.find();
  res.json(products);
}));

router.get(
  "/:id",
  schemaValidator(getProductSchema, "params"),
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const product = await service.findOne(id);
    res.json(product);
  })
);

router.post(
  "/",
  schemaValidator(createProductSchema, "body"),
  asyncHandler(async (req, res) => {
    const body = req.body;
    const newProduct = await service.create(body);
    res.json(newProduct);
  })
);

router.patch(
  "/:id",
  schemaValidator(getProductSchema, "params"),
  schemaValidator(updateProductSchema, "body"),
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const body = req.body;
    const product = await service.update(id, body);
    res.json(product);
  })
);

router.delete(
  "/:id",
  schemaValidator(getProductSchema, "params"),
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const rta = await service.delete(id);
    res.json(rta);
  })
);

module.exports = { router };
