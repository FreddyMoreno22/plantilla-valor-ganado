// --- Lógica JavaScript ---

// 1. Seleccionar los elementos del DOM que necesitamos
const slide = document.querySelector('.carousel-slide');
const images = document.querySelectorAll('.carousel-slide img');
const prevBtn = document.querySelector('#prevBtn');
const nextBtn = document.querySelector('#nextBtn');

// 2. Variables para controlar el estado
let currentIndex = 0; // Contador para saber en qué imagen estamos
const totalImages = images.length;

// 3. Función para mover el carrusel
function updateSlidePosition() {
    // Mueve el contenedor 'carousel-slide' hacia la izquierda
    // El porcentaje se calcula basado en el índice de la imagen actual
    slide.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// 4. Añadir los "escuchadores" de eventos a los botones

// Botón Siguiente
nextBtn.addEventListener('click', () => {
    // Aumentamos el índice
    currentIndex++;
    // Si llegamos al final, volvemos al principio
    if (currentIndex >= totalImages) {
        currentIndex = 0;
    }
    // Actualizamos la posición
    updateSlidePosition();
});

// Botón Anterior
prevBtn.addEventListener('click', () => {
    // Disminuimos el índice
    currentIndex--;
    // Si estamos en la primera y vamos hacia atrás, vamos a la última
    if (currentIndex < 0) {
        currentIndex = totalImages - 1;
    }
    // Actualizamos la posición
    updateSlidePosition();
});