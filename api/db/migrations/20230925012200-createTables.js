"use strict";

const { DataTypes } = require("sequelize");

// A migration is a picture of the past: the columns are written here instead of
// imported from the models, which keep changing after the migration has run.
const id = {
  allowNull: false,
  primaryKey: true,
  type: DataTypes.UUID,
  defaultValue: DataTypes.UUIDV4,
};

const listedProduct = {
  id,
  title: { allowNull: false, type: DataTypes.STRING },
  price: { allowNull: false, type: DataTypes.DECIMAL(10, 2) },
  image: { allowNull: false, type: DataTypes.STRING },
};

const users = {
  id,
  username: { allowNull: false, unique: true, type: DataTypes.STRING },
  email: { allowNull: false, unique: true, type: DataTypes.STRING },
  password: { allowNull: false, type: DataTypes.STRING },
  role: {
    allowNull: false,
    type: DataTypes.STRING,
    defaultValue: "customer",
  },
  created_at: {
    allowNull: false,
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
};

const products = {
  ...listedProduct,
  category: { allowNull: false, type: DataTypes.STRING },
  description: { allowNull: false, type: DataTypes.STRING },
};

// customer_id arrives in 20231015012512-orderRelation, once customers exists.
const orders = {
  id,
  date: { allowNull: false, type: DataTypes.DATE },
  products: { allowNull: false, type: DataTypes.JSON },
};

module.exports = {
  async up(queryInterface) {
    await queryInterface.createTable("users", users);
    await queryInterface.createTable("cart", listedProduct);
    await queryInterface.createTable("orders", orders);
    await queryInterface.createTable("products", products);
    await queryInterface.createTable("wish", listedProduct);
  },

  async down(queryInterface) {
    await queryInterface.dropTable("wish");
    await queryInterface.dropTable("products");
    await queryInterface.dropTable("orders");
    await queryInterface.dropTable("cart");
    await queryInterface.dropTable("users");
  },
};
