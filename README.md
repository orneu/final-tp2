# FINAL Sistema de Stock CRUD
API basica para gestionar productos con express.

## Para levantar el proyecto
 Primero instalar las dependencias:


npm install

Crear un archivo ⁠ .env ⁠ en la raiz del proyecto con la informacion adjuntada en el aula con la entrega del final:

el contenido deberia ser algo asi

PORT=
DB_PROVIDER=
API_KEY=mi-
JWT_SECRET=

para arrancar el servidor:


npm start


o si queres probar con cambios:


npm run dev


el server arranca en ⁠ http://localhost:3000 ⁠ por el puerto definido en .env, modifcarlo si se necesita usar otro puerto en .env

## Endpoints


 GET  /api/v1/productos  Trae todos los productos  ( auth - No) 
 
GET  /api/v1/productos/:id  Trae un producto por id  ( auth - No) 

 POST  /api/v1/productos  Crea un producto nuevo  ( auth - No) 

 PUT  /api/v1/productos/:id  Actualiza un producto  ( auth - Si) 

 DELETE  /api/v1/productos/:id  Borra un producto ( auth - Si)  

 GET  /api/v1/albums/csv  Devuelve los primeros 15 albums en CSV  ( auth - No)  

## Autenticacion

para los endpoints que piden auth (PUT y DELETE) tenes que mandar alguna de las 2 opciones
el header`x-api-key` con la clave que pusiste en el ⁠ .env ⁠ es el que yo utilice por que se me fue mas facil y rapido que generar jwt para probar

si se requiere porbar conel Header ⁠ Authorization: Bearer <token_jwt> ⁠ con un token firmado con el secret del ⁠ .env ⁠

## Probar los endpoints

en la carpeta ⁠ src/tests/ ⁠ hay un archivo ⁠ test.endpoints.http ⁠ que se puede usar con la extension REST Client de VS Code