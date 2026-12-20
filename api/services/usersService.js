const {
  add,
  find,
  update,
  delet,
  findEmail,
} = require("../helpers/services.js");
const { sequelize } = require("./../libs/sequelize.js");
const bcrypt = require("bcrypt");

const SALT_ROUNDS = 10;

class userService {
  constructor() {
    this.models = sequelize.models.User;
  }

  async allUsers() {
    return await this.models.findAll({ include: ["customer"] });
  }

  async findUser(id) {
    return await find(this.models, id);
  }

  async findByEmail(email) {
    return await findEmail(this.models.scope("withPassword"), email);
  }

  async createUser(data) {
    const password = await bcrypt.hash(data.password, SALT_ROUNDS);
    return await add(this.models, { ...data, password });
  }

  async updateUser(id, body) {
    const changes = { ...body };
    if (changes.password) {
      changes.password = await bcrypt.hash(changes.password, SALT_ROUNDS);
    }
    return await update(this.models, id, changes);
  }

  async deleteUser(id) {
    return await delet(this.models, id);
  }
}

module.exports = { userService };
