//8- Crea un objeto llamado "Persona" que tenga las propiedades "nombre", "edad" y 
// "profesión", y los métodos "saludar" y "despedirse". Luego, crea dos objetos de la clase
// "Persona" con diferentes valores para sus propiedades y llama a sus métodos "saludar" 
// y "despedirse".

const persona = {
    nombre: "",
    edad: 0,
    profesion: "",

    saludar: function(){
         return `Hola! me llamo ${this.nombre} tengo ${this.edad} años y soy ${this.profesion}`;
        },
    
    despedirse: function(){
        return `Adiós! Nos vemos pronto.`
    }

}

 const persona1 = Object.create(persona);
 const persona2 = Object.create(persona);


const pantalla = document.getElementById("pantalla");

persona1.nombre = "Felipe";
persona1.edad = 29;
persona1.profesion ="Ingeniero"

persona2.nombre = "Victoria"
persona2.edad = 25;
persona2.profesion = "Psicologa"


pantalla.innerHTML += `<p>${persona1.saludar()}</p>`;
pantalla.innerHTML += `<p>${persona1.despedirse()}</p>`;

pantalla.innerHTML += `<p>${persona2.saludar()}</p>`;
pantalla.innerHTML += `<p>${persona2.despedirse()}</p>`;

