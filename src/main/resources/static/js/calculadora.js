// Función que agrega dígitos al display
function setDigito(digito) {
    let display = document.getElementById('display');
    // Si el valor es '0' o hay un 'Error', reemplazamos el contenido
    if (display.value === "0" || display.value === "Error") {
        display.value = digito;
    } else {
        display.value += digito;
    }
}

// Función para operadores
function setOperador(operador) {
    let display = document.getElementById('display');
    // Evitamos poner operadores si hay un error en pantalla
    if (display.value !== "Error") {
        display.value += operador;
    }
}

// Limpiar pantalla
function borrar() {
    let display = document.getElementById('display');
    display.value = '0';
}

// Calcular el resultado final
function obtenerResultado() {
    let display = document.getElementById('display');
    try {
        // eval() procesa la cadena (ej: "5+5*2")
        // nota: ** en JS es potencia (X^Y)
        let resultado = eval(display.value);
        display.value = resultado;
    } catch (e) {
        display.value = "Error";
    }
}

// Función para raíz cuadrada
function raiz() {
    let display = document.getElementById('display');
    try {
        let valor = eval(display.value);
        display.value = Math.sqrt(valor);
    } catch (e) {
        display.value = "Error";
    }
}

// Función para logaritmo (Base 10)
function logaritmo() {
    let display = document.getElementById('display');
    try {
        let valor = eval(display.value);
        display.value = Math.log10(valor);
    } catch (e) {
        display.value = "Error";
    }
}