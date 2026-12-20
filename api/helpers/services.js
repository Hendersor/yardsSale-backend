const boom = require("@hapi/boom");

async function add(model, data) {
  const recordToCreate = await model.create(data);
  return recordToCreate;
}

async function find(model, id, options = {}) {
  const recordToFind = await model.findByPk(id, options);

  if (!recordToFind) {
    throw boom.notFound("Not found");
  }
  return recordToFind;
}

async function findEmail(model, email) {
  const recordToFind = await model.findOne({ where: { email } });
  return recordToFind;
}

async function update(model, id, body) {
  const recordToUpdate = await find(model, id);
  return recordToUpdate.update(body);
}

async function delet(model, id) {
  if (id) {
    const recordToDelete = await find(model, id);
    await recordToDelete.destroy();
    return { message: "deleted", id: id };
  } else {
    await model.update({ products: null }, { where: {} });
    return { message: "ALL orders deleted" };
  }
}

module.exports = { add, find, update, delet, findEmail };
