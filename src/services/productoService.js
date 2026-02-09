const { v4: generarUUID } = require("uuid");
const Producto = require("../models/producto");

class ProductoService {
  constructor(repositorioProducto) {
    this.repositorioProducto = repositorioProducto;
  }
  obtenerTodosLosProductos() {
    const listaDeProductos =
      this.repositorioProducto.obtenerTodosLosProductos();
    return listaDeProductos;
  }

  obtenerProductoPorId(id) {
    const productoEncontrado =
      this.repositorioProducto.obtenerProductoPorId(id);
    return productoEncontrado;
  }
  crearProducto(datosDelProducto) {
    const { producto, stockAmount, fechaIngreso } = datosDelProducto;

    if (!producto || typeof producto !== "string" || producto.trim() === "") {
      const error = new Error(
        'El campo "producto" es requerido y no puede estar vacío.',
      );
      error.statusCode = 400;
      throw error;
    }

    if (stockAmount === undefined || stockAmount === null) {
      const error = new Error('El campo "stockAmount" es requerido.');
      error.statusCode = 400;
      throw error;
    }

    if (!Number.isInteger(stockAmount) || stockAmount < 0) {
      const error = new Error(
        'El campo "stockAmount" debe ser un número entero mayor o igual a 0.',
      );
      error.statusCode = 400;
      throw error;
    }

    const nuevoProducto = new Producto({
      id: generarUUID(),
      producto: producto.trim(),
      stockAmount: stockAmount,
      fechaIngreso: fechaIngreso || new Date().toISOString().split("T")[0],
    });

    const productoCreado =
      this.repositorioProducto.crearProducto(nuevoProducto);
    return productoCreado;
  }
  actualizarProducto(id, datosActualizados) {
    const productoExistente = this.repositorioProducto.obtenerProductoPorId(id);

    if (!productoExistente) {
      const error = new Error(`No se encontró el producto con id "${id}".`);
      error.statusCode = 404;
      throw error;
    }

    if (datosActualizados.producto !== undefined) {
      if (
        typeof datosActualizados.producto !== "string" ||
        datosActualizados.producto.trim() === ""
      ) {
        const error = new Error('El campo "producto" no puede estar vacío.');
        error.statusCode = 400;
        throw error;
      }
      datosActualizados.producto = datosActualizados.producto.trim();
    }

    if (datosActualizados.stockAmount !== undefined) {
      if (
        !Number.isInteger(datosActualizados.stockAmount) ||
        datosActualizados.stockAmount < 0
      ) {
        const error = new Error(
          'El campo "stockAmount" debe ser un número entero mayor o igual a 0.',
        );
        error.statusCode = 400;
        throw error;
      }
    }

    if (datosActualizados.incrementoStock !== undefined) {
      if (
        !Number.isInteger(datosActualizados.incrementoStock) ||
        datosActualizados.incrementoStock < 1
      ) {
        const error = new Error(
          "El incremento de stock debe ser un número entero mayor o igual a 1.",
        );
        error.statusCode = 400;
        throw error;
      }
      datosActualizados.stockAmount =
        productoExistente.stockAmount + datosActualizados.incrementoStock;
      delete datosActualizados.incrementoStock;
    }

    const productoActualizado = this.repositorioProducto.actualizarProducto(
      id,
      datosActualizados,
    );
    return productoActualizado;
  }

  eliminarProducto(id) {
    const fueEliminado = this.repositorioProducto.eliminarProducto(id);

    if (!fueEliminado) {
      const error = new Error(`No se encontró el producto con id "${id}".`);
      error.statusCode = 404;
      throw error;
    }

    return true;
  }
}

module.exports = ProductoService;
