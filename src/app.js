const express = require("express");
const productRoutes = require("./routes/productoRoutes");
const albumRoutes = require("./routes/albumsRoutes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    mensaje: "API de gestión de productos (stock) activa.",
    version: "v1",
    endpoints: {
      productos: "/api/v1/productos",
      albumsCsv: "/api/v1/albums/csv",
    },
  });
});

app.use("/api/v1/productos", productRoutes);
app.use("/api/v1/albums", albumRoutes);

// para devolver 404 en caso que no exista la ruta en la request
app.use((req, res) => {
  res.status(404).json({
    statusCode: 404,
    error: `La ruta ${req.method} ${req.originalUrl} no existe.`,
  });
});

module.exports = app;
