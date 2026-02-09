const express = require("express");
const productoController = require("../controllers/productoController");

const albumRoutes = express.Router();

// GET /api/v1/albums/csv
albumRoutes.get("/csv", productoController.obtenerAlbumsCsv);

module.exports = albumRoutes;
