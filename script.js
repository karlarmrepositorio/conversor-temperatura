// Función principal para iniciar el conversor
function iniciarConversor() {
    let celsius = solicitarTemperatura();
    
    if (celsius !== null) {
        convertirYMostrar(celsius);
    }
}

// Función para solicitar y validar la temperatura
function solicitarTemperatura() {
    let intentos = 0;
    const maxIntentos = 3;
    
    while (intentos < maxIntentos) {
        let entrada = prompt("Ingresa la temperatura en grados Celsius:");
        
        // Si el usuario cancela
        if (entrada === null) {
            mostrarError("Operación cancelada por el usuario.");
            return null;
        }
        
        // Limpiar espacios
        entrada = entrada.trim();
        
        // Validar que no esté vacío
        if (entrada === "") {
            mostrarError("No puedes dejar el campo vacío. Intenta de nuevo.");
            intentos++;
            continue;
        }
        
        // Validar que SOLO contenga números, punto decimal y signo negativo
        // Verificar si tiene letras
        if (/[a-zA-Z]/.test(entrada)) {
            mostrarError(`"${entrada}" contiene letras. Solo se permiten números.`);
            intentos++;
            continue;
        }
        
        // Convertir a número
        let numero = parseFloat(entrada);
        
        // Validar que la conversión sea correcta
        if (isNaN(numero)) {
            mostrarError(`"${entrada}" no es un número válido. Intenta de nuevo.`);
            intentos++;
            continue;
        }
        
        // Si llegamos aquí, es un número válido
        limpiarErrores();
        return numero;
    }
    
    // Si se agotaron los intentos
    mostrarError("Se agotaron los intentos. Recarga la página para intentar de nuevo.");
    return null;
}

// Función para convertir temperaturas
function convertirYMostrar(celsius) {
    // Fórmulas de conversión
    let fahrenheit = (celsius * 9/5) + 32;
    let kelvin = celsius + 273.15;
    
    // Mostrar resultados en el DOM
    mostrarResultados(celsius, fahrenheit, kelvin);
}

// Función para mostrar los resultados en el DOM
function mostrarResultados(celsius, fahrenheit, kelvin) {
    const resultadosDiv = document.getElementById('resultados');
    
    resultadosDiv.innerHTML = `
        <h2>📊 Resultados de la conversión</h2>
        <div class="conversion-result">
            <p><strong>Temperatura ingresada:</strong> ${celsius}°C</p>
            <p><strong>Grados Kelvin:</strong> ${kelvin}</p>
            <p><strong>Grados Fahrenheit:</strong> ${fahrenheit}</p>
        </div>
        <button onclick="iniciarConversor()" class="btn-again">
            🔄 Convertir otra temperatura
        </button>
    `;
    
    // Hacer scroll hacia los resultados
    resultadosDiv.scrollIntoView({ behavior: 'smooth' });
}

// Función para mostrar errores
function mostrarError(mensaje) {
    const erroresDiv = document.getElementById('errores');
    erroresDiv.innerHTML = `
        <div class="error-message">
            ⚠️ ${mensaje}
        </div>
    `;
}

// Función para limpiar errores
function limpiarErrores() {
    const erroresDiv = document.getElementById('errores');
    erroresDiv.innerHTML = '';
}

// Event listener para cuando carga la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('🌡️ Conversor de temperatura cargado correctamente');
});