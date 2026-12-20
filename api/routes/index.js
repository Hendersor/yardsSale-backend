const express = require("express");
const { router: productsRouter } = require("./productsRouter.js");
const { router: cartRouter } = require("./cartRouter.js");
const { router: wishRouter } = require("./wishListRouter.js");
const { router: usersRouter } = require("./usersRouter.js");
const { router: ordersRouter } = require("./ordersRouter.js");
const { router: customersRouter } = require("./customerRouter.js");
const { router: authRouter } = require("./authRouter.js");
const { router: profileRouter } = require("./profileRouter.js");
const { protect } = require("../middlewares/authHandler.js");

const adminOnly = protect({ roles: ["admin"] });
const publicRead = protect({ roles: ["admin"], publicMethods: ["GET"] });
const publicSignUp = protect({ roles: ["admin"], publicMethods: ["POST"] });
const signedIn = protect({ roles: ["admin", "customer"] });

function routerApi(app) {
  const router = express.Router();
  app.use("/api/v1", router);
  router.use("/products", publicRead, productsRouter);
  router.use("/cart", signedIn, cartRouter);
  router.use("/wish", signedIn, wishRouter);
  router.use("/users", publicSignUp, usersRouter);
  router.use("/orders", adminOnly, ordersRouter);
  router.use("/customers", publicSignUp, customersRouter);
  router.use("/auth", authRouter);
  router.use("/profile", profileRouter);
}

module.exports = { routerApi };
