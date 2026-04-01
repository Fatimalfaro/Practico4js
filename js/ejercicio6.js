const libro = {
  isbn: "",
  titulo: "",
  autor: "",
  numeroPaginas: 0,

  mostrarLibro: function () {
    return `El libro ${this.titulo} con ISBN ${this.isbn} creado por el autor ${this.autor} tiene ${this.numeroPaginas} páginas`;
  },
};

const libro1 = Object.create(libro);
const libro2 = Object.create(libro);

const pantalla = document.getElementById("pantalla");

libro1.isbn = prompt("Ingrese el ISBN del libro 1")
libro1.titulo = prompt("Ingrese el titulo del libro 1")
libro1.autor = prompt("Ingrese el autor del libro 1")
libro1.numeroPaginas = prompt("Ingrese el número de páginas del libro 1")

libro2.isbn = prompt("Ingrese el ISBN del libro 2")
libro2.titulo = prompt("Ingrese el titulo del libro 2")
libro2.autor = prompt("Ingrese el autor del libro 2")
libro2.numeroPaginas = prompt("Ingrese el número de páginas del libro 2")

pantalla.innerHTML += `<p>${libro1.mostrarLibro()}</p>`;
pantalla.innerHTML += `<p>${libro2.mostrarLibro()}</p>`;

if(libro1.numeroPaginas > libro2.numeroPaginas){
    pantalla.innerHTML += `<p>El libro con mas páginas es: ${libro1.titulo}</p>`
}else if(libro2.numeroPaginas > libro1.numeroPaginas){
    pantalla.innerHTML += `<p>El libro con mas páginas es: ${libro2.titulo}</p>`
}else{
    pantalla.innerHTML += `<p>Ambos libros tienen la misma cantidad de páginas</p>`
}
