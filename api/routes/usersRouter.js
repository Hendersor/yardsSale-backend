const express = require("express");
const { userService } = require("../services/usersService.js");
const { asyncHandler } = require("../middlewares/asyncHandler.js");
const { schemaValidator } = require("../middlewares/schemaValidator.js");
const {
  createUserSchema,
  findUserSchema,
  editUserSchema,
} = require("../schemas/userSchema.js");
const router = express.Router();
const service = new userService();

router.get("/", asyncHandler(async (req, res) => {
  const users = await service.allUsers();
  res.json(users);
}));

router.get(
  "/:id",
  schemaValidator(findUserSchema, "params"),
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const user = await service.findUser(id);
    res.json(user);
  })
);

router.post(
  "/",
  schemaValidator(createUserSchema, "body"),
  asyncHandler(async (req, res) => {
    const body = req.body;
    const user = await service.createUser(body);
    res.json(user);
  })
);

router.patch(
  "/:id",
  schemaValidator(findUserSchema, "params"),
  schemaValidator(editUserSchema, "body"),
  asyncHandler(async (req, res) => {
    const body = req.body;
    const { id } = req.params;
    const user = await service.updateUser(id, body);
    res.json(user);
  })
);

router.delete(
  "/:id",
  schemaValidator(findUserSchema, "params"),
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const rta = await service.deleteUser(id);
    res.json(rta);
  })
);

module.exports = { router };
