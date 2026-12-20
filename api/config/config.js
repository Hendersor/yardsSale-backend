const dotenv = require("dotenv");
dotenv.config();

const REQUIRED = [
  "DB_USER",
  "DB_PASSWORD",
  "DB_HOST",
  "DB_NAME",
  "DB_PORT",
  "JWT_SECRET",
];

const missing = REQUIRED.filter((name) => !process.env[name]);
if (missing.length) {
  throw new Error(`Missing environment variables: ${missing.join(", ")}`);
}

const config = {
  env: process.env.NODE_ENV || "dev",
  port: process.env.PORT || 3000,
  dbUser: process.env.DB_USER,
  dbPassword: process.env.DB_PASSWORD,
  dbHost: process.env.DB_HOST,
  dbName: process.env.DB_NAME,
  dbPort: process.env.DB_PORT,
  jwtSecret: process.env.JWT_SECRET,
};

module.exports = { config };
