const pantalla = document.getElementById("pantalla");

const aeropuerto ={
    nombreAeropuerto: "Aeropuerto Internacional",
    listaAviones: [],

    agregarAvion: function(avion){
        this.listaAviones.push(avion);
        console.log("Avión agregado");
        pantalla.innerHTML += `<p>Avión agregado: ${avion.nombre}</p>`;
    },

    buscarAvion: function(nombre){
        for(let i=0; i<this.listaAviones.length; i++){
            if(this.listaAviones[i].nombre === nombre){
                return this.listaAviones [i];
            }
        }
        console.log("No se encontro el avión")
        pantalla.innerHTML += `<p>No se encontro el avión</p>`;
    },

}

const crearAvion = function(nombre, capacidad, destino) => {
        return{
            nombre,
            capacidad,
            destino,
            pasajeros: [],

            abordar: function(pasajero){
                if(this.pasajeros.length < this.capacidad){
                    this.pasajeros.push(pasajero)
                    console.log(`${pasajero} abordó el avión`);
                    pantalla.innerHTML += `<p>${pasajero} abordó ${this.nombre}</p>`;
                }else{
                    console.log("El avión está lleno");
                    pantalla.innerHTML += `<p>El avión ${this.nombre} está lleno</p>`;
                }
            }
        }
    }