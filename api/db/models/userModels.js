const { Model, DataTypes, Sequelize } = require("sequelize");

const USER_TABLE = "users";

const UserModel = {
  id: {
    allowNull: false,
    primaryKey: true,
    type: DataTypes.UUID,
    defaultValue: Sequelize.UUIDV4,
    unique: true,
  },

  username: {
    allowNull: false,
    unique: true,
    type: DataTypes.STRING,
  },

  email: {
    allowNull: false,
    type: DataTypes.STRING,
    unique: true,
  },

  password: {
    allowNull: false,
    type: DataTypes.STRING,
  },

  role: {
    allowNull: false,
    type: DataTypes.STRING,
    defaultValue: "customer",
  },

  createdAt: {
    allowNull: false,
    type: DataTypes.DATE,
    field: "created_at",
    defaultValue: Sequelize.NOW,
  },
};

class User extends Model {
  static associate(models) {
    this.hasOne(models.Customer, {
      as: "customer",
      foreignKey: "userId",
    });
  }

  static config(sequelize) {
    return {
      sequelize,
      tableName: USER_TABLE,
      modelName: "User",
      timestamps: false,
      defaultScope: { attributes: { exclude: ["password"] } },
      scopes: { withPassword: {} },
    };
  }

  // Safety net: the hash never reaches a response, even when it was loaded.
  toJSON() {
    const { password, ...publicData } = super.toJSON();
    return publicData;
  }
}

module.exports = { USER_TABLE, UserModel, User };
