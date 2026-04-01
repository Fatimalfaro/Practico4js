//2-Escribe un programa que cree un objeto "cuenta" con las siguientes propiedades:
// Una propiedad titular con el valor "Alex".
// Una propiedad saldo, teniendo como valor inicial 0.
// Un método ingresar() que permita añadir dinero a la cuenta, pasando la cantidad como 
// parámetro
// Un método extraer() que permita retirar la cantidad pasada como parámetro.
// Un método informar() que retorne la información del estado de la cuenta. 
// Utiliza este objeto para mostrar la descripción, ingresar y extraer dinero y volver a
// mostrar la descripción del estado de la cuenta.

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
    return `Saldo: $${this.saldo}`;
  },
};

const pantalla = document.getElementById("pantalla");
let opcion;

do {
  opcion = prompt(`Elige una opción:
1- Consultar saldo
2- Ingresar dinero
3- Extraer dinero`);

  switch (opcion) {
    //mostrar saldo
    case "1":
      pantalla.innerHTML += `<p>Hola ${cuenta.titular}! Tu saldo actual es: ${cuenta.informar()}</p>`;
      break;

    //ingresar dinero
    case "2":
      const ingreso = prompt("¿Cuánto dinero deseas ingresar?");
      if (ingreso !== null) {
        cuenta.ingresar(Number(ingreso));
        pantalla.innerHTML += `<p>Ingresaste $${ingreso}</p>`;
      }
      break;
    //extraer dinero
    case "3":
      const extraccion = prompt("¿Cuánto dinero deseas extraer?");
      if (extraccion !== null) {
        cuenta.extraer(Number(extraccion));
        pantalla.innerHTML += `<p>Retiraste $${extraccion}</p>`;
      }
      break;
    default:
      pantalla.innerHTML += `<p>Opción inválida</p>`;
  }
} while (confirm("¿Queres realizar otra operación?"));
