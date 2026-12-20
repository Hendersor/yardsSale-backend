"use strict";

const { DataTypes } = require("sequelize");

module.exports = {
  async up(queryInterface) {
    // Not unique: a customer can place many orders.
    await queryInterface.addColumn("orders", "customer_id", {
      allowNull: false,
      type: DataTypes.UUID,
      references: { model: "customers", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn("orders", "customer_id");
  },
};
