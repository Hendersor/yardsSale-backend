const express = require("express");
const { wishService } = require("../services/wishService.js");
const { asyncHandler } = require("../middlewares/asyncHandler.js");
const { schemaValidator } = require("../middlewares/schemaValidator.js");
const {
  createProductSchema,
  getProductSchema,
} = require("../schemas/productsSchema.js");
const router = express.Router();
const service = new wishService();

router.get("/", asyncHandler(async (req, res) => {
  const products = await service.find();
  res.json(products);
}));

router.delete(
  "/:id",
  schemaValidator(getProductSchema, "params"),
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const rta = await service.deleteProduct(id);
    res.json(rta);
  })
);

router.post(
  "/",
  schemaValidator(createProductSchema, "body"),
  asyncHandler(async (req, res) => {
    const body = req.body;
    const product = await service.addProduct(body);
    res.json(product);
  })
);

module.exports = { router };
