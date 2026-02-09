const configuracion = require("./config");
const ProductoService = require("./services/productoService");

// se crea este archivo para controlar el provider de persistencia que se usara en el programa
let repositorioProducto;

if (configuracion.dbProvider === "mongo") {
  repositorioProducto = require("./repository/productoRepositoryMongo");
} else {
  repositorioProducto = require("./repository/productoRepositoryJson");
}

const productoService = new ProductoService(repositorioProducto);

module.exports = {
  productoService,
};
