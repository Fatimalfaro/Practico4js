const libro = {
  isbn: "",
  titulo: "",
  autor: "",
  numeroPaginas: 0,

  get getIsbn() {
    return libro.isbn;
  },

  get getTitulo() {
    return libro.titulo;
  },

  get getAutor() {
    return libro.autor;
  },

  get getNumeroPaginas() {
    return libro.numeroPaginas;
  },

  set setIsbn(nuevoIsbn) {
    this.isbn = nuevoIsbn;
  },

  set setTitulo(nuevoTitulo) {
    this.titulo = nuevoTitulo;
  },

  set setAutor(nuevoAutor) {
    this.autor = nuevoAutor;
  },

  set setNumeroPaginas(nuevoNumeroPaginas) {
    this.numeroPaginas = nuevoNumeroPaginas;
  },

  mostrarLibro: function () {
    return `El libro ${this.titulo} con ISBN ${this.isbn} creador por el autor ${this.autor} tiene ${this.numeroPaginas} páginas`;
  },
};

const libro1 = Object.create(libro);
const libro2 = Object.create(libro);

const pantalla = document.getElementById("pantalla");

libro1.setIsbn = "12345";
libro1.setTitulo = "El Principito";
libro1.setAutor = "Antoine de Saint-Exupéry";
libro1.setNumeroPaginas = 96;

libro2.isbn = "24785";
libro2.titulo = "Harry Potter";
libro2.autor = "J.K. Rowling";
libro2.numeroPaginas = 500;

pantalla.innerHTML += `<p>${libro1.mostrarLibro()}</p>`;
pantalla.innerHTML += `<p>${libro2.mostrarLibro()}</p>`;

if(libro1.numeroPaginas > libro2.numeroPaginas){
    pantalla.innerHTML += `<p>El libro con mas páginas es: ${libro1.titulo}</p>`
}else if(libro2.numeroPaginas > libro1.numeroPaginas){
    pantalla.innerHTML += `<p>El libro con mas páginas es: ${libro2.titulo}</p>`
}else{
    pantalla.innerHTML += `<p>Ambos libros tienen la misma cantidad de páginas</p>`
}
