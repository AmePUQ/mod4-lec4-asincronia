// Ejercicio 1

function validar_numero(callback) {
    let dato = prompt("Ingrese un número:");
    let numero = Number(dato);

    if (isNaN(numero)) {
        callback(false, dato);
    } else {
        callback(true, numero);
    }
}

function mostrar_validacion(esNumero, valor) {
    if (esNumero) {
        alert("Correcto. Usted ingresó el número " + valor);
        console.log("Correcto. Usted ingresó el número " + valor);
    } else {
        alert("Error. Usted ingresó caracteres incorrectos.");
        console.log("Error. Usted ingresó caracteres incorrectos.");
    }
}


// Ejercicio 2

function calcular_y_avisar_despues(numero, callback) {
    let suma = 0;

    for (let i = 1; i <= numero; i++) {
        if (i % 2 !== 0) {
            suma = suma + i;
        }
    }

    setTimeout(function () {
        callback(suma);
    }, 5000);
}

function mostrar_resultado_impares(resultado) {
    alert("El valor de la sumatoria es " + resultado + ". Este resultado se obtuvo hace 5 segundos");
    console.log("El valor de la sumatoria es " + resultado + ". Este resultado se obtuvo hace 5 segundos");
}

function ejecutar_sumatoria_impares() {
    let dato = prompt("Ingrese un número:");
    let numero = Number(dato);

    if (isNaN(numero)) {
        alert("Debe ingresar un número válido.");
        console.log("Debe ingresar un número válido.");
    } else {
        calcular_y_avisar_despues(numero, mostrar_resultado_impares);
    }
}


// Ejercicio 3

function calcular_y_avisar_dependiendo(numero, callback, callback_error) {
    let resultado = 0;

    for (let i = 1; i <= numero; i++) {
        let sumaParcial = 0;

        for (let j = 1; j <= i; j++) {
            sumaParcial = sumaParcial + j;
        }

        resultado = resultado + sumaParcial;
    }

    if (resultado < 1000) {
        callback(numero, resultado);
    } else {
        callback_error(numero, resultado);
    }
}

function mostrar_sumatorias_sucesivas(numero, resultado) {
    alert("Las sumatorias sucesivas de " + numero + " es " + resultado);
    console.log("Las sumatorias sucesivas de " + numero + " es " + resultado);
}

function mostrar_error_sumatorias(numero, resultado) {
    alert("El número sobrepasa el objetivo de la función. El resultado obtenido es " + resultado);
    console.log("El número " + numero + " sobrepasa el objetivo de la función. Resultado obtenido: " + resultado);
}

function ejecutar_sumatorias_sucesivas() {
    let dato = prompt("Ingrese un número:");
    let numero = Number(dato);

    if (isNaN(numero)) {
        alert("Debe ingresar un número válido.");
        console.log("Debe ingresar un número válido.");
    } else {
        calcular_y_avisar_dependiendo(numero, mostrar_sumatorias_sucesivas, mostrar_error_sumatorias);
    }
}