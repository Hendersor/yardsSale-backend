"use strict";

const { DataTypes } = require("sequelize");

const reference = (table) => ({
  allowNull: false,
  type: DataTypes.UUID,
  references: { model: table, key: "id" },
  onUpdate: "CASCADE",
  onDelete: "CASCADE",
});

module.exports = {
  async up(queryInterface) {
    await queryInterface.createTable("orders_products", {
      id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      created_at: {
        allowNull: false,
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      order_id: reference("orders"),
      product_id: reference("products"),
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("orders_products");
  },
};
