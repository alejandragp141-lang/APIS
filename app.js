const boton = document.getElementById('btnCargar');
const contenedor = document.getElementById('contenedor');

async function obtenerPersonaje() {
    try {
        // Generamos un ID aleatorio entre 1 y 826 (límite de la API)
        const idAleatorio = Math.floor(Math.random() * 826) + 1;
        const respuesta = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio}`);
        const datos = await respuesta.json();

        // Insertamos los datos en el HTML
        contenedor.innerHTML = `
            <h2>${datos.name}</h2>
            <img src="${datos.image}" alt="${datos.name}">
            <p><strong>Estado:</strong> ${datos.status}</p>
            <p><strong>Especie:</strong> ${datos.species}</p>
        `;
    } catch (error) {
        console.error("Error al consumir la API:", error);
        contenedor.innerHTML = "<p>Error al cargar los datos.</p>";
    }
}

boton.addEventListener('click', obtenerPersonaje);
// Cargar uno al iniciar
obtenerPersonaje();