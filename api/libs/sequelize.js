const { Sequelize } = require("sequelize");
const { config } = require("../config/config.js");
const { databaseUrl } = require("../config/databaseUrl.js");
const { setupModels } = require("../db/models/index.js");

// This part represents a successful connection to the BD
const sequelize = new Sequelize(databaseUrl, {
  dialect: "postgres",
  logging: config.env === "dev" ? console.log : false,
});
setupModels(sequelize);

sequelize
  .authenticate()
  // This is the model function. And it's going to execute
  // right before the connection to create the models of the tables only if they are not already created.
  .then(() => {
    console.log("Connection done!");
  })
  .catch((err) => {
    console.error("Connection failed!", err);
  });

module.exports = { sequelize };
