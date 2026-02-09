const express = require("express");
const productoController = require("../controllers/productoController");
const authMiddleware = require("../middlewares/authMiddleware");

const productRoutes = express.Router();

// POST /api/v1/productos
productRoutes.post("/", productoController.crearProducto);

// GET /api/v1/productos
productRoutes.get("/", productoController.listarProductos);

// GET /api/v1/productos/:id
productRoutes.get("/:id", productoController.obtenerProductoPorId);

// PUT /api/v1/productos/:id

productRoutes.put(
  "/:id",
  authMiddleware,
  productoController.actualizarProducto,
);

/// DELETE /api/v1/productos/:id
productRoutes.delete(
  "/:id",
  authMiddleware,
  productoController.eliminarProducto,
);

module.exports = productRoutes;
