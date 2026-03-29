const agenda = [];

//Agregar un contacto

const agregarContacto = (contacto) => {
  if (agenda.length >= 10) {
    console.log("La agenda esta llena");
    return;
  }

  if (existeContacto(contacto.nombre)) {
    console.log("El contacto ya existe");
    return;
  }

  agenda.push(contacto);
  console.log("Contacto agregado");
};

const existeContacto = (nombre) => {
  for (let i = 0; i < agenda.length; i++) {
    if (agenda[i].nombre === nombre) {
      return true;
    } else {
      return false;
    }
  }
};

let opcion;

do {
  opcion = prompt(`
1- Agregar contacto`);

  switch (opcion) {
    case "1":
      const nombre = prompt("Ingrese nombre");
      const telefono = prompt("Ingrese telefono");
      agregarContacto({ nombre, telefono });
      break;
  }
} while (opcion !== "0");
