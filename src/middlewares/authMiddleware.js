const jsonwebtoken = require("jsonwebtoken");
const configuracion = require("../config");

function authMiddleware(req, res, next) {
  const valorApiKey = req.headers["x-api-key"];
  const valorAutorizacion = req.headers["authorization"];

  if (valorApiKey && valorApiKey === configuracion.apiKey) {
    return next();
  }

  if (valorAutorizacion && valorAutorizacion.startsWith("Bearer ")) {
    const tokenJwt = valorAutorizacion.split(" ")[1];

    try {
      const datosDecodificados = jsonwebtoken.verify(
        tokenJwt,
        configuracion.jwtSecret,
      );
      req.usuarioAutenticado = datosDecodificados;
      return next();
    } catch (errorDeVerificacion) {
      return res.status(401).json({
        statusCode: 401,
        error: "Token JWT inválido o expirado.",
      });
    }
  }

  return res.status(401).json({
    statusCode: 401,
    error:
      'Autenticación requerida. Proporcione un header "x-api-key" válido o un token JWT en "Authorization: Bearer <token>".',
  });
}

module.exports = authMiddleware;
