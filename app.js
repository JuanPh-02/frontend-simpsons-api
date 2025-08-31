const API_BASE_URL = "https://thesimpsonsapi.com/api";
const API_IMAGE_URL = "https://cdn.thesimpsonsapi.com/500";

let paginaActual = 1;

// COMPONENTES DE HTML
const grid = document.getElementById("grid");
const tarjetaPersonaje = document.getElementById("tarjetaPersonaje");
const botonAnterior = document.getElementById("btnAnterior");
const etiquetaPagina = document.getElementById("etiquetaPagina");
const botonSiguiente = document.getElementById("btnSiguiente");

function renderizarPersonajes(listaPersonajes = []) {
    console.log(listaPersonajes);
    grid.innerHTML = "";

    if (listaPersonajes.length === 0) {
        grid.innerHTML = "<div class='col-12 text-center'>Sin resultados</div>";
        return;
    }

    listaPersonajes.forEach(personaje => {
        const nuevaTarjetaNodo = tarjetaPersonaje.content.cloneNode(true);

        const imagen = nuevaTarjetaNodo.getElementById("imagenPersonaje");
        const nombre = nuevaTarjetaNodo.getElementById("nombrePersonaje");
        const ocupacion = nuevaTarjetaNodo.getElementById("ocupacionPersonaje");
        const edad = nuevaTarjetaNodo.getElementById("edadPersonaje");
        const frase = nuevaTarjetaNodo.getElementById("frasePersonaje");

        imagen.src = `${API_IMAGE_URL}${personaje.portrait_path}`;
        imagen.alt = `Foto${personaje.name}`;
        nombre.textContent = personaje.name;
        ocupacion.textContent = personaje.occupation;
        edad.textContent = personaje.age;

        if (personaje.phrases.length > 0) {
            frase.textContent = personaje.phrases[0].substring(0, 120);
        } else {
            frase.textContent = "No definido";
        }


        grid.appendChild(nuevaTarjetaNodo);
    });
}

function obtenerPersonajes() {
    fetch(`${API_BASE_URL}/characters?page=${paginaActual}`)
        .then(response => response.json())
        .then(data => {
            renderizarPersonajes(data.results);
            etiquetaPagina.textContent = `Página ${paginaActual}`
        })
        .catch(error => console.error("Ocurrió un error consultando los personajes ", error))
}

botonAnterior.addEventListener("click", () => {
    if (paginaActual > 1) {
        paginaActual -= 1;
        obtenerPersonajes();
    }
})

botonSiguiente.addEventListener("click", () => {
    paginaActual += 1;
    obtenerPersonajes();
})

obtenerPersonajes();