const fs = require("fs");
const path = require("path");

const URL_API_ALBUMS = "https://jsonplaceholder.typicode.com/albums";
const CANTIDAD_MAXIMA_ALBUMS = 15;
const RUTA_ARCHIVO_CSV = path.join(
  __dirname,
  "..",
  "database",
  "albums_15.csv",
);

async function obtenerAlbumsYGenerarCsv() {
  const respuestaFetch = await fetch(URL_API_ALBUMS);

  if (!respuestaFetch.ok) {
    const error = new Error(
      `Error al consumir la API externa: ${respuestaFetch.status} ${respuestaFetch.statusText}`,
    );
    error.statusCode = 502;
    throw error;
  }

  const todosLosAlbums = await respuestaFetch.json();
  const primeros15Albums = todosLosAlbums.slice(0, CANTIDAD_MAXIMA_ALBUMS);

  const encabezadoCsv = "userId,id,title";
  const filasCsv = primeros15Albums.map((album) => {
    const tituloEscapado = `"${album.title.replace(/"/g, '""')}"`;
    return `${album.userId},${album.id},${tituloEscapado}`;
  });

  const contenidoCsvCompleto = [encabezadoCsv, ...filasCsv].join("\n");

  fs.writeFileSync(RUTA_ARCHIVO_CSV, contenidoCsvCompleto, "utf-8");

  return contenidoCsvCompleto;
}

module.exports = {
  obtenerAlbumsYGenerarCsv,
};
