//3-Escribe un programa para que permita crear objetos “rectángulos”, con las propiedades 
//de alto y ancho, mas los métodos necesarios para modificar y mostrar sus propiedades, 
//calcular el perímetro y el área


const rectangulo = {
  alto: 0,
  ancho: 0,

  mostrarPropiedades: function () {
    return `Alto: ${this.alto} - Ancho: ${this.ancho}`;
  },

  modificarPropiedades: function (nuevoAlto, nuevoAncho) {
    this.alto = nuevoAlto;
    this.ancho = nuevoAncho;
  },

  calcularPerimetro: function () {
    return 2 * (this.alto + this.ancho);
  },

  calcularArea: function () {
    return this.alto * this.ancho;
  },
};

const pantalla = document.getElementById("pantalla");

const altoInicial = prompt("Ingrese el alto del rectangulo")
const anchoInicial = prompt("Ingrese el ancho del rectangulo")

if(altoInicial !== null && anchoInicial !== null){
  rectangulo.modificarPropiedades(Number(altoInicial), Number(anchoInicial));
}

let opcion;
do{
  opcion = prompt(`Elige una opción:
1- Ver propiedades del rectangulo
2- Modificar alto y ancho
3- Calcular área
4- Calcular perímetro`)

switch (opcion) {
  case "1":
    pantalla.innerHTML += `<p>${rectangulo.mostrarPropiedades()}</p>`;    
    break;

  case "2":
    const nuevoAlto = prompt("Ingrese un nuevo valor para el alto del rectangulo")
    const nuevoAncho = prompt("Ingrese un nuevo valor para el ancho del rectangulo")

    if(nuevoAlto!==null && nuevoAncho!==null){
      rectangulo.modificarPropiedades(Number(nuevoAlto), Number(nuevoAncho))
    }
    pantalla.innerHTML += `<p>Se modificaron las propiedades del rectangulo: Alto: ${nuevoAlto} - Ancho: ${nuevoAncho}</p>`;    
    break;

  case "3":
    pantalla.innerHTML += `<p>Área: ${rectangulo.calcularArea()}</p>`;    
    break;
  
  case "4":
    pantalla.innerHTML += `<p>Perimetro: ${rectangulo.calcularPerimetro()}</p>`;    
    break;

  default:
    pantalla.innerHTML += `<p>Opción Inválida</p>`; 
    break;
}

}while (confirm("Quieres realizar otra operación"))