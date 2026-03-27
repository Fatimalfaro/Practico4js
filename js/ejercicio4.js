const producto = {
  codigo: "",
  nombre: "",
  precio: 0,

  imprimirDatos: function () {
    return `Código: ${this.codigo} - Nombre: ${this.nombre} - Precio: $${this.precio}`;
  },
};

const producto1 = { ...producto, codigo: "1", nombre: "body", precio: 20.000 };
const producto2 = { ...producto, codigo: "2", nombre: "campera", precio: 60.000,};
const producto3 = { ...producto, codigo: "3", nombre: "jeans", precio: 18.000 };

const productos = [producto1, producto2, producto3];

for (let i = 0; i < productos.length; i++) {
  pantalla.innerHTML += `<p>${productos[i].imprimirDatos()}</p>`;
}
