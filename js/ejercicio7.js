//7- Nos piden realizar una agenda telefónica de contactos.
// Un contacto está definido por un nombre y un teléfono. Se considera que un contacto es 
// igual a otro cuando sus nombres son iguales.
// Una agenda de contactos está formada por un conjunto de contactos. Se podrá crear de dos 
// formas, indicando nosotros el tamaño o con un tamaño por defecto (10).
// Las acciones que se pueden realizar con la agenda serán los siguientes:
// aniadirContacto(Contacto): Añade un contacto a la agenda, sino la agenda no puede 
// almacenar más contactos indicar por pantalla.
// existeContacto(Contacto): indica si el contacto pasado existe o no.
// listarContactos(): Lista toda la agenda
// buscarContacto(nombre): busca un contacto por su nombre y muestra su teléfono.
// eliminarContacto(Contacto c): elimina el contacto de la agenda, indica si se ha eliminado 
// o no por pantalla
// agendaLlena(): indica si la agenda está llena.
// huecosLibres(): indica cuántos contactos más podemos ingresar.
// Crea un menú con opciones que serán seleccionadas por el usuario usando un prompt, 
// las salidas de las operaciones seleccionadas por el usuario se pueden mostrar en 
// pantalla y/o  por consola.


const agenda = [];
const pantalla = document.getElementById("pantalla");


//Existe contacto?
const existeContacto = (nombre) => {
  for (let i = 0; i < agenda.length; i++) {
    if (agenda[i].nombre.toLowerCase() === nombre.toLowerCase()) {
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
    console.log(`El contacto ${contacto.nombre} ya existe`);
    pantalla.innerHTML += `<p>El contacto ya existe</p>`;
    return;
  }

  agenda.push(contacto);
  console.log(`El contacto ${contacto.nombre} fue agregado con éxito`);
  pantalla.innerHTML += `<p>El contacto ${contacto.nombre} fue agregado con éxito</p>`;
};

//listar contactos 
const listarContactos = () => {
  if (agenda.length === 0) {
    console.log("No hay contactos");
    pantalla.innerHTML += `<p>No hay contactos</p>`;
    return;
  }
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

const agendaLLena = () =>{
  return agenda.length >= 10;
};

const huecosLibres = () =>{
  return 10-agenda.length; 
}

let opcion;

do{
  opcion = prompt(` Ingresa una opción:
1- Agregar contacto
2- Existe contacto
3- Listar contactos
4- Buscar contacto
5- Eliminar contacto
6- Ver si la agenda esta llena
7- Ver huecos libres en la agenda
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

    case "6":
      if(agendaLLena()){
        console.log("La agenda esta llena")
        pantalla.innerHTML += `<p>La agenda está llena</p>`;
      } else{
        console.log("La agenda aun no esta llena")
        pantalla.innerHTML += `<p>La agenda aun no está llena</p>`;
      }
      break;

    case "7":
      console.log(`Quedan ${huecosLibres()} espacios libres`);
      pantalla.innerHTML += `<p>Quedan ${huecosLibres()} espacios libres</p>`;
      break;

    default:
      console.log("Opción inválida");
      pantalla.innerHTML += `<p>Ingresaste una opción invalida</p>`;
  }  
}while(confirm("¿Querés realizar otra operación?"));

console.log("Programa finalizado");
pantalla.innerHTML += `<p>Programa finalizado</p>`;