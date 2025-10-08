function sumar(e){
    let numero1 = document.getElementById('numero1').value;
    let numero2 = document.getElementById('numero2').value;
    let operacion = document.getElementById('operacion').value.trim();

    numero1 = parseFloat(numero1);
    numero2 = parseFloat(numero2);

    if(isNaN(numero1) || isNaN(numero2)) {
        alert("Por favor, ingresa números válidos");
        return;
    }

    document.open(); // Para limpiar la página y empezar a escribir de nuevo
    
    document.writeln("<h1>Resultado de la operación</h1>");
    document.writeln("<br> Primer número: " + numero1);
    document.writeln("<br> Segundo número: " + numero2);
    document.writeln("<br> Operación: " + operacion);

    let resultado;
   if(operacion === '+') {
    resultado = numero1 + numero2;
    document.writeln("<br> La suma es: " + numero1 + " + " + numero2 + " = " + resultado);
} else if(operacion === '-') {
    resultado = numero1 - numero2;
    document.writeln("<br> La resta es: " + numero1 + " - " + numero2 + " = " + resultado);
} else if(operacion === '*') {
    resultado = numero1 * numero2;
    document.writeln("<br> La multiplicación es: " + numero1 + " * " + numero2 + " = " + resultado);
} else if(operacion === '/') {
    if(numero2 === 0){
        document.writeln("<br> Error: División por cero no es válida.");
        return;
    }
    resultado = numero1 / numero2;
    document.writeln("<br> La división es: " + numero1 + " / " + numero2 + " = " + resultado);
} else {
    document.writeln("<br> Operación no válida. Usa +, -, * o /");
    return;
}
}
