/**************************************************************************************************
 * 
 * Ejemplo:
 * ├─ Se te da un array numbers = [1, 2, 3, 4, 5]. 
 * └─ Realiza los siguientes pasos e imprime los resultados directamente:
 *     ├─ Usa map() para crear un nuevo array en el que cada número se multiplique por 3 e imprime el resultado.
 *     └─ Usa filter() para crear un nuevo array que incluya solo los números mayores que 3 e imprime el resultado.
 * 
**************************************************************************************************/
// Array
let numbers = [1, 2, 3, 4, 5];

// Metodo map
console.log(numbers.map(num => num * 3)); // Salida: [ 3, 6, 9, 12, 15 ]

// Metodo filter
console.log(numbers.filter(num => num > 3)); // Salida: [ 4, 5 ]
