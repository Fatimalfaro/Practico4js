const agenda = [];


//Existe contacto?
const existeContacto = (nombre) => {
  for (let i = 0; i < agenda.length; i++) {
    if (agenda[i].nombre === nombre) {
      return "ya existe un contacto con este nombre";
    }
  }
  return "no tenes ningpun contacto registrado con este nombre";
};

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

//listar contactos 
const listarContactos = () => {
  console.log("Lista de contactos:");

  const lista = agenda.map((contacto) => {
    return `${contacto.nombre}:${contacto.telefono}`;
  });
  console.log(lista.join(" "));
};

//Buscar contacto
const buscarContacto = (nombre) => {
    const contacto = agenda.find((contacto)=>contacto.nombre === nombre);
    if(contacto){
        console.log(`Teléfono de ${nombre}: ${contacto.telefono}`)
    }else{
      console.log("Contacto no encontrado")
    }
}

const eliminarContacto = (nombre) => {
  const indice = agenda.findIndex((contacto)=>contacto.nombre === nombre);
  if(indice !== -1){
    agenda.slice(indice, 1);
    console.log("Contacto eliminado")
  }else{
    console.log("No se encontro el contacto")
  }
  
}

let opcion;

do {
  opcion = prompt(` Ingresa una opción:
1- Agregar contacto
2- Existe contacto
3- Listar contactos
4- Buscar contacto
5- Eliminar contacto
0- Salir
`);

if (opcion === null) {
    console.log("Menú cancelado");
    break;
  }

  switch (opcion) {
    case "1":
      const nombre = prompt("Ingrese nombre");
      const telefono = prompt("Ingrese telefono");
      agregarContacto({ nombre, telefono });
      break;
    
    case "2":
        const nombreExiste = prompt ("Nombre a buscar");
        console.log(existeContacto(nombreExiste));
        break;

    case "3":
        listarContactos();
        break;

    case "4":
      const nombreBuscar = prompt("Nombre a buscar");
      buscarContacto(nombreBuscar);
      break;

    case "5":
      const nombreEliminar = prompt("Nombre a eliminar");
      eliminarContacto(nombreEliminar);
      break;

    case "0":
        console.log("Saliendo...");
        break;
    default:
      console.log("Opción inválida");
  }
} while (opcion !== "0");
