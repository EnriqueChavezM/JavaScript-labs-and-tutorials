/**************************************************************************************************
 * 
 * Ejemplo 1.
 * ├─ Crea una función de flecha llamada calculateBMI que tome dos parámetros:
 * │    ├─ weight (en kilogramos)
 * │    └─ height (en metros)
 * ├─ Devuelve el Índice de Masa Corporal (IMC). 
 * └─ La fórmula para el IMC es: weight / (height * height).
 * 
**************************************************************************************************/
// Funcion Flecha
let calculateBMI = (weight, height) => {return weight / (height * height)};

// Imprimir Resultado
console.log(calculateBMI(70, 1.75));
console.log(calculateBMI(80, 1.8));
