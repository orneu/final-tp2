const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "..", "..", ".env") });

const configuracion = {
  port: process.env.PORT || 3000,
  dbProvider: process.env.DB_PROVIDER || "json",
  apiKey: process.env.API_KEY || "clave-por-defecto",
  jwtSecret: process.env.JWT_SECRET || "secreto-por-defecto",
};

module.exports = configuracion;
