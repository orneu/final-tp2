const app = require("./src/app");
const configuracion = require("./src/config");

const PORT = configuracion.port;

app.listen(PORT, () => {
  console.log(`Servidor iniciado correctamente en http://localhost:${PORT}`);
  console.log(`Proveedor de base de datos: ${configuracion.dbProvider}`);
});
