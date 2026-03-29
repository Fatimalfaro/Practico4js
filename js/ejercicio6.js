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

const pantalla = document.getElementById("pantalla");

libro.setIsbn = "12345";
libro.setTitulo = "El Principito";
libro.setAutor = "Antoine de Saint-Exupéry";
libro.setNumeroPaginas = 96;

pantalla.innerHTML += `<p>${libro.mostrarLibro()}</p>`;
