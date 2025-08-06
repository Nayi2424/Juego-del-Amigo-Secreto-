let listaAmigos = [];

// PASO 2: Función para agregar (la más básica posible)
function agregarAmigo() {
    let nombre = document.getElementById('amigo').value;
    
    if (nombre == '') {
        alert('Escribe un nombre');
        return;
    }
    
    // Agregar al array
    listaAmigos.push(nombre);
    
    // Limpiar input
    document.getElementById('amigo').value = '';
    
    // Mostrar en consola para debug
    console.log('Lista actual:', listaAmigos);
    
    // Mostrar en pantalla
    mostrarAmigos();
}

// PASO 3: Función mostrar
function mostrarAmigos() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    
    for (let i = 0; i < listaAmigos.length; i++) {
        lista.innerHTML += '<li>' + listaAmigos[i] + '</li>';
    }
}

// PASO 4: Función sortear
function sortearAmigo() {
    if (listaAmigos.length == 0) {
        alert('Agrega amigos primero');
        return;
    }
    
    let indice = Math.floor(Math.random() * listaAmigos.length);
    let ganador = listaAmigos[indice];
    
    document.getElementById('resultado').innerHTML = '<li>Ganador: ' + ganador + '</li>';
}

// PASO 5: Función reiniciar
function reiniciarJuego() {
    listaAmigos = [];
    document.getElementById('listaAmigos').innerHTML = '';
    document.getElementById('resultado').innerHTML = '';
    document.getElementById('amigo').value = '';
}