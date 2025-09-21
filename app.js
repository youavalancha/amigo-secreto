//Se crea una matriz para guardar los nombres de los amigos
let listaNombres = [];

function agregarAmigo(){
       let nombre = document.getElementById('amigo').value;
       let nombreConMayuscula = nombrePropio(nombre);

// si el campo esta en blanco lanza mensaje
       if(nombre == ''){
        alert('Porfavor inserta un nombre');
        return;
        } 
// Si el nombre se repite aparece mensaje de duplicidad
        else if(listaNombres.includes(nombreConMayuscula)){
            alert("Nombre ya ingresado");
            document.getElementById('amigo').focus();
        }
// si el nombre esta bien se muestra en pantalla
        else{
            listaNombres.push(nombreConMayuscula);
            console.log(listaNombres);
            imprimirListaAmigos();
            document.getElementById('amigo').focus();
        }
    
    limpiarCaja();
}

function imprimirListaAmigos(){
    let listaAmigos = document.getElementById('listaAmigos');

// Evita que se duplique el nombre ya ingresado
    listaAmigos.innerHTML = '';

//recorre matriz para mostrar los nombres
    for(let i=0; i < listaNombres.length; i++){
        listaAmigos.innerHTML += `<li>${listaNombres[i]}<li>`;
    }
}

function limpiarCaja() {
    document.getElementById('amigo').value = '';
    document.getElementById('amigo').focus;
}

function sortearAmigo(){
// Se elige un nombre al azar de la matriz
    let amigoSorteado = listaNombres[Math.floor(Math.random() * listaNombres.length)];

// Mensaje de alerta para ingreso    
    if(listaNombres.length < 2){
        alert("Se necesitan 2 amigos para sorter, favor ingresa");
        return;
    }

    document.getElementById('resultado').innerHTML = `Tu amigo secreto es: ${amigoSorteado}`;

    //Borra la lista de amigos luego de realizar el sorteo
    document.querySelector('ul').innerHTML = '';
    document.getElementById('botonSortear').disabled = true;
    console.log(amigoSorteado);

}
// Funcion para reiniciar el juego
function reiniciar(){
    listaNombres = [];
    document.getElementById('resultado').innerHTML = '';
    document.getElementById('listaAmigos').innerHTML = 'No hay amigos en la lista';
    document.getElementById('botonSortear').disabled = false;
    limpiarCaja();
}

//Permitir que puedan agregar amigos con la tecla 'Enter'
document.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        document.getElementById("botonAñadir").click();
    }
});

// Cambiar a mayuscula primera letra y a minuscula el resto de las letras de cada nombre ingresado

function nombrePropio(str) {
    if (str.length === 0) return str;
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

