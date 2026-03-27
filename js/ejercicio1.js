const auto = {
  color: "rojo",
  marca: "Toyota",
  modelo: "Corolla",
  encendido: false,

  encender: function () {
    this.encendido = true;
    console.log("Auto encendido");
  },

  apagar: function () {
    this.encendido = false;
    console.log("Auto apagado");
  },
};

auto.encender();
auto.apagar();
