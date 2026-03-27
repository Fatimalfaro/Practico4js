const cuenta = {
    titular: "Alex",
    saldo: 0,

    ingresar: function (cantidad) {
    this.saldo += cantidad;
  },

  extraer: function (cantidad) {
    this.saldo -= cantidad;
  },

  informar: function () {
    return `Titular: ${this.titular} - Saldo: $${this.saldo}`;
  },

};

const pantalla = document.getElementById("pantalla")
pantalla.innerHTML += `<p>${cuenta.informar()}</p>`;

cuenta.ingresar(500)
cuenta.extraer(350)

pantalla.innerHTML += `<p>${cuenta.informar()}</p>`;