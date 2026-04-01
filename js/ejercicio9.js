//9- Crea un objeto llamad0 "Animal" que tenga las propiedades "nombre" y "edad", y el método
// "emitirSonido". Luego, crea "Perro" y "Gato" que hereden de "Animal" y tengan su propio 
// método "emitirSonido". Finalmente, crea dos objetos, uno de la clase "Perro" y otro de la
// clase "Gato", y llama a sus métodos "emitirSonido" para verificar que cada animal emite 
// el sonido adecuado.

const animal = {
  nombre: "",
  edad: 0,

  emitirSonido: function () {
    console.log("El animal hace un sonido");
  }
};

const perro = Object.create(animal);
perro.emitirSonido = function () {
  console.log("Guau 🐕");
};

const gato = Object.create(animal);
gato.emitirSonido = function () {
  console.log("Miau 😻");
};

const perro1 = Object.create(perro);
perro1.nombre = "Roco";
perro1.edad = 5;

const gato1 = Object.create(gato);
gato1.nombre = "Azul";
gato1.edad = 3;

perro1.emitirSonido();
gato1.emitirSonido();

// class Animal {
//   constructor(nombre, edad) {
//     this.nombre = nombre;
//     this.edad = edad;
//   }

//   emitirSonido() {
//     console.log("El animal hace un sonido");
//   }
// }

// class perro extends Animal {
//   emitirSonido() {
//     console.log("Guau 🐶");
//   }
// }

// class gato extends Animal {
//   emitirSonido() {
//     console.log("Miau 😾");
//   }
// }

// const perro1 = new perro("Milo", 3);
// const gato1 = new gato("Negrito", 1);

// perro1.emitirSonido();
// gato1.emitirSonido();
