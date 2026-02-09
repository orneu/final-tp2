const fs = require("fs");
const path = require("path");

const RUTA_ARCHIVO_BASE_DE_DATOS = path.join(
  __dirname,
  "..",
  "database",
  "database.json",
);

function leerBaseDeDatos() {
  const contenidoArchivo = fs.readFileSync(RUTA_ARCHIVO_BASE_DE_DATOS, "utf-8");
  const baseDeDatos = JSON.parse(contenidoArchivo);
  return baseDeDatos;
}

function escribirBaseDeDatos(baseDeDatos) {
  const contenidoFormateado = JSON.stringify(baseDeDatos, null, 2);
  fs.writeFileSync(RUTA_ARCHIVO_BASE_DE_DATOS, contenidoFormateado, "utf-8");
}

function obtenerTodosLosProductos() {
  const baseDeDatos = leerBaseDeDatos();
  return baseDeDatos.productos;
}

function obtenerProductoPorId(identificadorProducto) {
  const baseDeDatos = leerBaseDeDatos();
  const productoEncontrado = baseDeDatos.productos.find(
    (producto) => producto.id === identificadorProducto,
  );
  return productoEncontrado || null;
}

function crearProducto(nuevoProducto) {
  const baseDeDatos = leerBaseDeDatos();
  baseDeDatos.productos.push(nuevoProducto);
  escribirBaseDeDatos(baseDeDatos);
  return nuevoProducto;
}

function actualizarProducto(identificadorProducto, datosActualizados) {
  const baseDeDatos = leerBaseDeDatos();
  const indiceProducto = baseDeDatos.productos.findIndex(
    (producto) => producto.id === identificadorProducto,
  );

  if (indiceProducto === -1) {
    return null;
  }

  baseDeDatos.productos[indiceProducto] = {
    ...baseDeDatos.productos[indiceProducto],
    ...datosActualizados,
    id: identificadorProducto,
  };

  escribirBaseDeDatos(baseDeDatos);
  return baseDeDatos.productos[indiceProducto];
}

function eliminarProducto(identificadorProducto) {
  const baseDeDatos = leerBaseDeDatos();
  const indiceProducto = baseDeDatos.productos.findIndex(
    (producto) => producto.id === identificadorProducto,
  );

  if (indiceProducto === -1) {
    return false;
  }

  baseDeDatos.productos.splice(indiceProducto, 1);
  escribirBaseDeDatos(baseDeDatos);
  return true;
}

module.exports = {
  obtenerTodosLosProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
};
