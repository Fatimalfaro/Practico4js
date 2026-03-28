const persona = {
  nombre: prompt("Nombre"),
  edad: parseInt(prompt("Edad")),
  dni: parseInt(prompt("DNI")),
  sexo: prompt("Sexo"),
  peso: parseFloat(prompt("Peso")),
  altura: parseFloat(prompt("Altura")),
  anioNacimiento: parseInt(prompt("AñoNacimiento")),

  mostrarGeneracion: function () {
    const generaciones = [
      {
        min: 1930,
        max: 1948,
        nombre: "Generación Silent",
        rasgo: "Austeridad",
      },
      {
        min: 1949,
        max: 1968,
        nombre: "Generación Baby Boom",
        rasgo: "Ambición",
      },
      {
        min: 1969,
        max: 1980,
        nombre: "Generación X",
        rasgo: "Obsesión por el éxito",
      },
      {
        min: 1981,
        max: 1993,
        nombre: "Generación Y (Millennials)",
        rasgo: "Frustación",
      },
      { min: 1994, max: 2010, nombre: "Generación Z", rasgo: "Irreverencia" },
    ];
    for (let i = 0; i < generaciones.length; i++) {
      const gen = generaciones[i];

      if (this.anioNacimiento >= gen.min && this.anioNacimiento <= gen.max) {
        return `${gen.nombre} - Rasgo caracteristico: ${gen.rasgo}`;
      }
    }
    return "No pertenece a ninguna de las generaciones definidas";
  },
};

const pantalla = document.getElementById("pantalla");

pantalla.innerHTML += `<h3>Datos de la persona</h3>`;
pantalla.innerHTML += `<p>Nombre: ${persona.nombre}</p>`;
pantalla.innerHTML += `<p>Edad: ${persona.edad}</p>`;
pantalla.innerHTML += `<p>DNI: ${persona.dni}</p>`;
pantalla.innerHTML += `<p>Sexo: ${persona.sexo}</p>`;
pantalla.innerHTML += `<p>Peso: ${persona.peso}</p>`;
pantalla.innerHTML += `<p>Altura: ${persona.altura}</p>`;
pantalla.innerHTML += `<p>Año de nacimiento: ${persona.anioNacimiento}</p>`;

pantalla.innerHTML += `<hr>`;
pantalla.innerHTML += `<p>${persona.mostrarGeneracion()}</p>`;
