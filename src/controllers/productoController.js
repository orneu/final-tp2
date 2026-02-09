const { productoService } = require("../contenedor");
const albumsService = require("../services/albumsService");

async function crearProducto(req, res) {
  try {
    const datosDelProducto = req.body;
    const productoCreado = productoService.crearProducto(datosDelProducto);

    return res.status(201).json(productoCreado);
  } catch (error) {
    const codigoDeEstado = error.statusCode || 500;
    return res.status(codigoDeEstado).json({
      statusCode: codigoDeEstado,
      error: error.message,
    });
  }
}

async function listarProductos(req, res) {
  try {
    const listaDeProductos = productoService.obtenerTodosLosProductos();

    return res.status(200).json(listaDeProductos);
  } catch (error) {
    const codigoDeEstado = error.statusCode || 500;
    return res.status(codigoDeEstado).json({
      statusCode: codigoDeEstado,
      error: error.message,
    });
  }
}

async function obtenerProductoPorId(req, res) {
  try {
    const identificadorProducto = req.params.id;
    const productoEncontrado = productoService.obtenerProductoPorId(
      identificadorProducto,
    );

    if (!productoEncontrado) {
      return res.status(404).json({
        statusCode: 404,
        error: `No se encontró el producto con id "${identificadorProducto}".`,
      });
    }

    return respuesta.status(200).json(productoEncontrado);
  } catch (error) {
    const codigoDeEstado = error.statusCode || 500;
    return respuesta.status(codigoDeEstado).json({
      statusCode: codigoDeEstado,
      error: error.message,
    });
  }
}

async function actualizarProducto(req, res) {
  try {
    const identificadorProducto = req.params.id;
    const datosActualizados = req.body;
    const productoActualizado = productoService.actualizarProducto(
      identificadorProducto,
      datosActualizados,
    );

    return res.status(200).json(productoActualizado);
  } catch (error) {
    const codigoDeEstado = error.statusCode || 500;
    return res.status(codigoDeEstado).json({
      statusCode: codigoDeEstado,
      error: error.message,
    });
  }
}

async function eliminarProducto(req, res) {
  try {
    const identificadorProducto = req.params.id;
    productoService.eliminarProducto(identificadorProducto);

    return res.status(200).json({
      mensaje: `Producto con id "${identificadorProducto}" eliminado correctamente.`,
    });
  } catch (error) {
    const codigoDeEstado = error.statusCode || 500;
    return res.status(codigoDeEstado).json({
      statusCode: codigoDeEstado,
      error: error.message,
    });
  }
}

async function obtenerAlbumsCsv(req, res) {
  try {
    const contenidoCsv = await albumsService.obtenerAlbumsYGenerarCsv();

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="albums_15.csv"',
    );
    return res.status(200).send(contenidoCsv);
  } catch (error) {
    const codigoDeEstado = error.statusCode || 500;
    return res.status(codigoDeEstado).json({
      statusCode: codigoDeEstado,
      error: error.message,
    });
  }
}

module.exports = {
  crearProducto,
  listarProductos,
  obtenerProductoPorId,
  actualizarProducto,
  eliminarProducto,
  obtenerAlbumsCsv,
};
