//0- crear un objeto aeropuerto con las propiedades nombreAeropuerto y lista de aviones, 
// este objeto deberá contener el método agregarAvion, el cual recibirá un objeto de tipo 
// Avión, además de un método buscarAvion el cual recibirá el nombre de un avión y devolverá 
// información en caso de encontrarlo, si no lo encontró indicar con un mensaje. Por su parte
//  los aviones tendrán las propiedades: nombre, capacidad, destino, lista de pasajeros. 
// Los aviones tienen el método abordar el cual permite que un pasajero suba al avión solo 
// si hay capacidad disponible en el mismo, caso contrario mostrar un mensaje que indique 
// que el avión está lleno. Crear un objeto de tipo aeropuerto llamado "Aeropuerto 
// Internacional", crear 3 objetos aviones con diferentes destinos. Agregar los 3 aviones 
// al aeropuerto, buscar un avión y usar el método abordar.



const pantalla = document.getElementById("pantalla");

const aeropuerto = {
  nombreAeropuerto: "Aeropuerto Internacional",
  listaAviones: [],

  agregarAvion: function (avion) {
    this.listaAviones.push(avion);
    console.log("Avión agregado");
    pantalla.innerHTML += `<p>Avión agregado: ${avion.nombre}</p>`;
  },

  buscarAvion: function (nombre) {
    for (let i = 0; i < this.listaAviones.length; i++) {
      if (this.listaAviones[i].nombre === nombre) {
        return this.listaAviones[i];
      }
    }
    console.log("No se encontro el avión");
    pantalla.innerHTML += `<p>No se encontro el avión</p>`;
  },
};

const crearAvion = (nombre, capacidad, destino) => {
  return {
    nombre,
    capacidad,
    destino,
    pasajeros: [],

    abordar: function (pasajero) {
      if (this.pasajeros.length < this.capacidad) {
        this.pasajeros.push(pasajero);
        console.log(`${pasajero} abordó el avión`);
        pantalla.innerHTML += `<p>${pasajero} abordó ${this.nombre}</p>`;
      } else {
        console.log("El avión está lleno");
        pantalla.innerHTML += `<p>El avión ${this.nombre} está lleno</p>`;
      }
    },
  };
};

const avion1 = crearAvion("Avión 1", 2, "Madrid");
const avion2 = crearAvion("Avión 2", 3, "Roma");
const avion3 = crearAvion("Avión 3", 1, "Paris");

aeropuerto.agregarAvion(avion1);
aeropuerto.agregarAvion(avion2);
aeropuerto.agregarAvion(avion3);

const nombreAvion = prompt("Ingrese el nombre del avion que esta buscando ")
if(nombreAvion!==null){
    const avionEncontrado = aeropuerto.buscarAvion(nombreAvion)
    if(avionEncontrado){
        console.log("Avión encontrado")
        pantalla.innerHTML += `<p>Avión encontrado: ${avionEncontrado.nombre} - Destino: ${avionEncontrado.destino}</p>`;
        let seguir = true;

    while (seguir) {
      const pasajero = prompt("Ingrese nombre del pasajero");

      if (pasajero === null) break;

      avionEncontrado.abordar(pasajero);

      seguir = confirm("¿Desea agregar otro pasajero?");
    }
  } else {
    console.log("Avión no encontrado");
    pantalla.innerHTML += `<p>Avión no encontrado</p>`;
  }
}

// const pantalla = document.getElementById("pantalla");

// class Avion {
//   constructor(nombre, capacidad, destino) {
//     this.nombre = nombre;
//     this.capacidad = capacidad;
//     this.destino = destino;
//     this.pasajeros = [];
//   }

//   abordar(pasajero) {
//     if (this.pasajeros.length < this.capacidad) {
//       this.pasajeros.push(pasajero);
//       console.log(`${pasajero} abordó el avión`);
//       pantalla.innerHTML += `<p>${pasajero} abordó ${this.nombre}</p>`;
//     } else {
//       console.log("El avión está lleno");
//       pantalla.innerHTML += `<p>El avión ${this.nombre} está lleno</p>`;
//     }
//   }
// }

// class Aeropuerto {
//   constructor(nombreAeropuerto) {
//     this.nombreAeropuerto = nombreAeropuerto;
//     this.listaAviones = [];
//   }

//   agregarAvion(avion) {
//     this.listaAviones.push(avion);
//     console.log("Avión agregado");
//     pantalla.innerHTML += `<p>Avión agregado: ${avion.nombre}</p>`;
//   }

//   buscarAvion(nombre) {
//     for (let i = 0; i < this.listaAviones.length; i++) {
//       if (this.listaAviones[i].nombre === nombre) {
//         return this.listaAviones[i];
//       }
//     }
//     console.log("No se encontró el avión");
//     pantalla.innerHTML += `<p>No se encontró el avión</p>`;
//     return null;
//   }
// }

// const aeropuerto = new Aeropuerto("Aeropuerto Internacional");

// const avion1 = new Avion("Avión 1", 2, "Madrid");
// const avion2 = new Avion("Avión 2", 3, "Roma");
// const avion3 = new Avion("Avión 3", 1, "París");

// aeropuerto.agregarAvion(avion1);
// aeropuerto.agregarAvion(avion2);
// aeropuerto.agregarAvion(avion3);

// const nombreAvion = prompt("Ingrese el nombre del avión");

// if (nombreAvion !== null) {
//   const avionEncontrado = aeropuerto.buscarAvion(nombreAvion);

//   if (avionEncontrado) {
//     pantalla.innerHTML += `<p>Avión encontrado: ${avionEncontrado.nombre} - Destino: ${avionEncontrado.destino}</p>`;

//     let seguir = true;

//     while (seguir) {
//       const pasajero = prompt("Ingrese nombre del pasajero");
//       if (pasajero === null) break;

//       avionEncontrado.abordar(pasajero);

//       seguir = confirm("¿Desea agregar otro pasajero?");
//     }
//   } else {
//     pantalla.innerHTML += `<p>Avión no encontrado</p>`;
//   }
// }