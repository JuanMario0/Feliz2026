// --- Configuración de la Cuenta Regresiva ---
// FECHA OBJETIVO: 1 de Enero de 2026, 00:00:00
const targetDate = new Date("Jan 1, 2026 00:00:00").getTime();

// Función auxiliar para agregar un cero adelante si el número es menor a 10 (ej: "9" -> "09")
function padZero(num) {
    return num < 10 ? `0${num}` : num;
}

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // Elementos del DOM
    const countdownContainer = document.getElementById("countdown-container");
    const messageContainer = document.getElementById("new-year-message");

    // Si ya pasó la fecha objetivo (¡Es Año Nuevo!)
    if (distance < 0) {
        countdownContainer.style.display = "none";
        messageContainer.classList.remove("hidden");
        // Lanzar confeti automáticamente si justo llega a 0 mientras lo ves
        if (distance > -2000) { lanzarConfeti(); } 
        return;
    }

    // Cálculos matemáticos de tiempo
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Actualizar el HTML
    document.getElementById("hours").innerText = padZero(hours);
    document.getElementById("minutes").innerText = padZero(minutes);
    document.getElementById("seconds").innerText = padZero(seconds);
}


// --- Configuración del Confeti ---
function lanzarConfeti() {
    var count = 200;
    var defaults = { origin: { y: 0.7 } };

    function fire(particleRatio, opts) {
        confetti(Object.assign({}, defaults, opts, {
            particleCount: Math.floor(count * particleRatio)
        }));
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
}


// --- Inicialización ---
window.onload = function() {
    // Iniciar el reloj
    updateCountdown(); // Ejecutar una vez al inicio para que no tarde 1s en aparecer
    setInterval(updateCountdown, 1000); // Actualizar cada segundo

    // Lanzar un poco de confeti al cargar la página como bienvenida
    setTimeout(lanzarConfeti, 1500); // Esperar a que terminen las animaciones de entrada
};