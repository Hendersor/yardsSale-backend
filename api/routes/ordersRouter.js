const express = require("express");
const { ordersService } = require("../services/ordersService.js");
const { asyncHandler } = require("../middlewares/asyncHandler.js");
const { schemaValidator } = require("../middlewares/schemaValidator.js");
const {
  createOrderSchema,
  findOrderSchema,
  addItemSchema,
} = require("../schemas/ordersSchemas.js");

const router = express.Router();
const service = new ordersService();

router.get("/", asyncHandler(async (req, res) => {
  const orders = await service.allOrders();
  res.json(orders);
}));

router.get(
  "/:id",
  schemaValidator(findOrderSchema, "params"),
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const order = await service.findOrder(id);
    res.json(order);
  })
);

router.post(
  "/",
  schemaValidator(createOrderSchema, "body"),
  asyncHandler(async (req, res) => {
    const body = req.body;
    const order = await service.createOrder(body);
    res.json(order);
  })
);

router.delete("/", asyncHandler(async (req, res) => {
  const rta = await service.deleteOrders();
  res.json(rta);
}));

router.post(
  "/add-item",
  schemaValidator(addItemSchema, "body"),
  asyncHandler(async (req, res) => {
    const body = req.body;
    const newItem = await service.addItem(body);
    res.json(newItem);
  })
);

module.exports = { router };
