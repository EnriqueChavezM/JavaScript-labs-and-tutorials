/**************************************************************************************************
 * 
 * Ejemplo:
 * ├─ Se te proporciona una matriz numbers = [1, 2, 3, 4, 5]. 
 * └─ Realiza los siguientes pasos e imprime los resultados directamente:
 *     ├─ Usa concat() para añadir [6, 7, 8] al final de la matriz e imprime el resultado.
 *     ├─ Usa join() para convertir el resultado de concat() en una cadena separada por comas e imprímela.
 *     ├─ Usa slice() para extraer los tres primeros elementos de la matriz original numbers e imprímelos.
 *     └─ Usa splice() para reemplazar el segundo elemento de numbers por 99 e imprime la matriz numbers modificada.
 * 
**************************************************************************************************/
// Array
let numbers = [1, 2, 3, 4, 5];
let arr = [6, 7, 8];

// Concatenar array
let conc = numbers.concat(arr);
console.log(conc);

// Convertir array 
console.log(conc.join(", "));

// Extraer de array
console.log(numbers.slice(0,3));

// Extraer y Remplasar de array
let removed = numbers.splice(1,1,99);
console.log(numbers);
