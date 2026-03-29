const agenda = [];
const pantalla = document.getElementById("pantalla");


//Existe contacto?
const existeContacto = (nombre) => {
  for (let i = 0; i < agenda.length; i++) {
    if (agenda[i].nombre === nombre) {
      return true;
        } 
    }
    
    return false;
  };

//Agregar un contacto
const agregarContacto = (contacto) => {
  if (agenda.length >= 10) {
    console.log("La agenda esta llena");
    pantalla.innerHTML += `<p>La agenda esta llena</p>`;
    return;
  }

  if (existeContacto(contacto.nombre)) {
    console.log("El contacto ya existe");
    pantalla.innerHTML += `<p>El contacto ya existe</p>`;
    return;
  }

  agenda.push(contacto);
  console.log("Contacto agregado");
  pantalla.innerHTML += `<p>Contacto agregado con éxito</p>`;
};

//listar contactos 
const listarContactos = () => {
  console.log("Lista de contactos:");
  pantalla.innerHTML += `<h3>Lista de contactos</h3>`;

  const lista = agenda.map((contacto) => {
    return `<li>${contacto.nombre}:${contacto.telefono}</li>`;
  });
  console.log(lista.join(" "));
  pantalla.innerHTML += `<ul>${lista.join("")}</ul>`;
};

//Buscar contacto
const buscarContacto = (nombre) => {
    const contacto = agenda.find((contacto)=>contacto.nombre === nombre);
    if(contacto){
        console.log(`Teléfono de ${nombre}: ${contacto.telefono}`)
        pantalla.innerHTML += `<p>Teléfono de ${nombre}: ${contacto.telefono}</p>`;
    }else{
      console.log("Contacto no encontrado")
      pantalla.innerHTML += `<p>Contacto no encontrado</p>`;
    }
}

//Eliminar contacto
const eliminarContacto = (nombre) => {
  const indice = agenda.findIndex((contacto)=>contacto.nombre === nombre);
  if(indice !== -1){ //si el contanco existe o sea es distinto de -1 que es no existe
    agenda.splice(indice, 1);
    console.log("Contacto eliminado")
    pantalla.innerHTML += `<p>Contacto eliminado</p>`;
  }else{
    console.log("No se encontro el contacto")
    pantalla.innerHTML += `<p>No se encontró el contacto</p>`;
  }
  
}

let opcion;
let continuar=true;

while(continuar) {
  opcion = prompt(` Ingresa una opción:
1- Agregar contacto
2- Existe contacto
3- Listar contactos
4- Buscar contacto
5- Eliminar contacto
0- Salir
`);

if (opcion === null || opcion === "0") {
    console.log("Saliendo...");
    pantalla.innerHTML += `<p>Saliendo...</p>`;
    break;
  }

  switch (opcion) {
    case "1":
      const nombre = prompt("Ingrese nombre");
      if (nombre === null) break;

      const telefono = prompt("Ingrese telefono");
      if (telefono === null) break;

      agregarContacto({ nombre, telefono });
      break;
    
    case "2":
        const nombreExiste = prompt("Nombre a buscar");
      if (nombreExiste === null) break;

      if (existeContacto(nombreExiste)) {
        console.log("El contacto existe");
        pantalla.innerHTML += `<p>El contacto existe</p>`;
      } else {
        console.log("El contacto NO existe");
        pantalla.innerHTML += `<p>El contacto NO existe</p>`;
      }
      break;

    case "3":
        listarContactos();
        break;

    case "4":
      const nombreBuscar = prompt("Nombre a buscar");
      if (nombreBuscar === null) break;
      buscarContacto(nombreBuscar);
      break;

    case "5":
      const nombreEliminar = prompt("Nombre a eliminar");
      if (nombreEliminar === null) break;
      eliminarContacto(nombreEliminar);
      break;

    default:
      console.log("Opción inválida");
      pantalla.innerHTML += `<p>Ingresaste una opción invalida</p>`;
  }
   continuar = confirm("¿Querés realizar otra operación?");
} 

console.log("Programa finalizado");
pantalla.innerHTML += `<p>Programa finalizado</p>`;