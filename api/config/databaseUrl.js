const { config } = require("./config.js");

const user = encodeURIComponent(config.dbUser);
const password = encodeURIComponent(config.dbPassword);

const databaseUrl = `postgres://${user}:${password}@${config.dbHost}:${config.dbPort}/${config.dbName}`;

module.exports = { databaseUrl };
