const rectangulo = {
  alto: 10,
  ancho: 8,

  mostrarPropiedades: function () {
    return `Alto: ${this.alto} - Ancho: ${this.ancho}`;
  },

  modificarPropiedades: function (nuevoAlto, nuevoAncho) {
    this.alto = nuevoAlto;
    this.ancho = nuevoAncho;
  },

  calcularPerimetro: function () {
    return 2 * (this.alto + this.ancho);
  },

  calcularArea: function () {
    return this.alto * this.ancho;
  },
};

const pantalla = document.getElementById("pantalla");

pantalla.innerHTML += `<p>${rectangulo.mostrarPropiedades()}</p>`;

rectangulo.modificarPropiedades(20, 10);

pantalla.innerHTML += `<p>${rectangulo.mostrarPropiedades()}</p>`;
pantalla.innerHTML += `<p>Área: ${rectangulo.calcularArea()}</p>`;
pantalla.innerHTML += `<p>Perímetro: ${rectangulo.calcularPerimetro()}</p>`;