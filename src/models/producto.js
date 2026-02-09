class Producto {
  constructor({ id, producto, stockAmount, fechaIngreso }) {
    this.id = id;
    this.producto = producto;
    this.stockAmount = stockAmount;
    this.fechaIngreso = fechaIngreso || new Date().toISOString().split("T")[0];
  }
}

module.exports = Producto;
