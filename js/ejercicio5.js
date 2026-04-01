//5- Crea un objeto “persona” que siga las siguientes condiciones:
// Sus propiedades son: nombre, edad, DNI, sexo (H hombre, M mujer), peso y altura, 
// año de nacimiento. Si quieres añadir alguna propiedad extra puedes hacerlo.
// Los métodos que se debe poder utilizar  son:
// mostrarGeneracion: este método debe mostrar un mensaje indicando a qué generación 
// pertenece la persona creada y cual es el rasgo característico de esta generación.
// esMayorDeEdad: indica si es mayor de edad, devuelve un mensaje indicando que la persona es mayor de edad.
// mostrarDatos: devuelve toda la información del objeto.
// generaDNI(): genera un número aleatorio de 8 cifras.



function generarDni() {
  const ingreso = prompt("DNI");

  if (ingreso === "" || ingreso === null) {
    return Math.floor(Math.random() * 90000000) + 10000000;
  } else {
    return ingreso;
  }
}

const persona = {
  nombre: prompt("Nombre"),
  edad: parseInt(prompt("Edad")),
  dni: generarDni(),
  sexo: prompt("Sexo"),
  peso: parseFloat(prompt("Peso")),
  altura: parseFloat(prompt("Altura")),
  anioNacimiento: parseInt(prompt("AñoNacimiento")),

  mostrarDatos: function () {
    return `<h1>Datos de la persona</h1>
    Nombre: ${this.nombre} <br>
    Edad: ${this.edad} <br>
    DNI: ${this.dni} <br>
    Sexo: ${this.sexo} <br>
    Peso: ${this.peso} <br>
    Altura (Si es bebé ingrese la altura en cm): ${this.altura} <br>
    Año de Nacimiento: ${this.anioNacimiento}`;
  },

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
      { 
        min: 1994, 
        max: 2010, 
        nombre: "Generación Z", 
        rasgo: "Irreverencia" 
      },
      { 
        min: 2011, 
        max: 2024, 
        nombre: "Generación Alfa", 
        rasgo: "Hiperconectividad" 
      },
      { 
        min: 2025, 
        max: 2039, 
        nombre: "Generación Beta", 
        rasgo: "Adaptabilidad" 
      },
    ];
    for (let i = 0; i < generaciones.length; i++) {
      const gen = generaciones[i];

      if (this.anioNacimiento >= gen.min && this.anioNacimiento <= gen.max) {
        return `${gen.nombre} - Rasgo caracteristico: ${gen.rasgo}`;
      }
    }
    return "No pertenece a ninguna de las generaciones definidas";
  },

  mayorDeEdad: function () {
    if (this.edad >= 18) {
      return `${this.nombre} es mayor de edad`;
    } else {
      return `${this.nombre} es menor de edad`;
    }
  },

};

const pantalla = document.getElementById("pantalla");

pantalla.innerHTML += `<p>${persona.mostrarDatos()}</p>`;
pantalla.innerHTML += `<p>${persona.mostrarGeneracion()}</p>`;
pantalla.innerHTML += `<p>${persona.mayorDeEdad()}</p>`;
