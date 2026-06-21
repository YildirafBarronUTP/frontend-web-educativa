// === RUTAS ACTUALIZADAS PARA APUNTAR A LA CARPETA ASSETS ===
const animales = [
    { id: 'vaca', nombre: 'Vaca', img: 'assets/img/vaca.png', audio: 'assets/audio/vaca.mp3' },
    { id: 'caballo', nombre: 'Caballo', img: 'assets/img/caballo.png', audio: 'assets/audio/caballo.mp3' },
    { id: 'cerdo', nombre: 'Cerdo', img: 'assets/img/cerdo.png', audio: 'assets/audio/cerdo.mp3' },
    { id: 'pato', nombre: 'Pato', img: 'assets/img/pato.png', audio: 'assets/audio/pato.mp3' },
    { id: 'gato', nombre: 'Gato', img: 'assets/img/gato.png', audio: 'assets/audio/gato.mp3' },
    { id: 'perro', nombre: 'Perro', img: 'assets/img/perro.png', audio: 'assets/audio/perro.mp3' }
];

let animalCorrecto;
let puntuacion = 0;
let audioActual = new Audio();

const btnReproducir = document.getElementById('btn-reproducir');
const contenedorOpciones = document.getElementById('opciones-animales');
const mensajeFeedback = document.getElementById('mensaje-feedback');
const scoreDisplay = document.getElementById('score');
const btnGuardar = document.getElementById('btn-guardar');
const inputNombre = document.getElementById('nombre-nino');

function iniciarRonda() {
    mensajeFeedback.textContent = "";
    contenedorOpciones.innerHTML = "";
    contenedorOpciones.classList.add('oculto');
    
    const animalesMezclados = animales.sort(() => 0.5 - Math.random());
    const opcionesRonda = animalesMezclados.slice(0, 3);
    animalCorrecto = opcionesRonda[Math.floor(Math.random() * opcionesRonda.length)];
    audioActual.src = animalCorrecto.audio;

    opcionesRonda.forEach(animal => {
        const div = document.createElement('div');
        div.classList.add('tarjeta-animal');
        div.style.backgroundImage = `url(${animal.img})`;
        div.addEventListener('click', () => verificarRespuesta(animal.id, div));
        contenedorOpciones.appendChild(div);
    });
}

function verificarRespuesta(idSeleccionado, elementoDiv) {
    if (idSeleccionado === animalCorrecto.id) {
        elementoDiv.classList.add('acierto-anim');
        mensajeFeedback.textContent = "¡Muy bien! 🎉";
        mensajeFeedback.style.color = "#32CD32";
        puntuacion++;
        scoreDisplay.textContent = puntuacion;
        
        setTimeout(() => {
            iniciarRonda();
            btnReproducir.textContent = "🔊 ¡Siguiente Animal!";
        }, 1500);

    } else {
        elementoDiv.classList.add('error-anim');
        mensajeFeedback.textContent = "¡Intenta otra vez! ❌";
        mensajeFeedback.style.color = "#FF4500";
        
        setTimeout(() => {
            elementoDiv.classList.remove('error-anim');
        }, 400);
    }
}

btnReproducir.addEventListener('click', () => {
    audioActual.play();
    contenedorOpciones.classList.remove('oculto');
});

btnGuardar.addEventListener('click', async () => {
    const nombre = inputNombre.value.trim();
    
    if (!nombre) {
        alert("¡Por favor, escribe el nombre del jugador primero!");
        return;
    }

    btnGuardar.disabled = true;
    btnGuardar.textContent = "⏳ Guardando...";

    const datos = {
        nombreNino: nombre,
        estrellas: puntuacion
    };

    try {
        const respuesta = await fetch('https://api-web-educativa.onrender.com', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        if (respuesta.ok) {
            alert(`¡Excelente! Las ${puntuacion} estrellas de ${nombre} se guardaron en la base de datos.`);
            puntuacion = 0;
            scoreDisplay.textContent = puntuacion;
            inputNombre.value = "";
            iniciarRonda();
        } else {
            alert("Hubo un problema al guardar. Revisa la consola.");
        }
    } catch (error) {
        console.error("Error de conexión:", error);
        alert("No se pudo conectar con el servidor. ¿Está IntelliJ corriendo?");
    } finally {
        btnGuardar.disabled = false;
        btnGuardar.textContent = "💾 Guardar Puntuación";
    }
});

iniciarRonda();