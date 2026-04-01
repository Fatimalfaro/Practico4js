//1- Crea un objeto llamado auto que tenga algunas características como el color, marca, 
//modelo y si está encendido o apagado. Crea los métodos necesarios para permitir encender
//y apagar el auto.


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
