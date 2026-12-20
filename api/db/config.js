const { databaseUrl } = require("../config/databaseUrl.js");

const connection = { url: databaseUrl, dialect: "postgres" };

module.exports = {
  dev: connection,
  development: connection,
  production: connection,
};
