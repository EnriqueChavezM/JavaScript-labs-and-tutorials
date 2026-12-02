/**************************************************************************************************
 * 
 * Ejemplo:
 * ├─ Crea una función llamada swapEnds que reciba dos argumentos:
 * │    ├─ Un array de números
 * │    └─ Un número a buscar
 * ├─ La función intercambia el primer y el último elemento del array.
 * ├─ Comprueba si el array incluye el número utilizando el método includes.
 * ├─ Si se encuentra el número, devuelve el índice de su primera aparición utilizando el método indexOf.
 * └─ Si no se encuentra el número, devuelve -1.
 * 
**************************************************************************************************/
// 0. Importar modulo nativo de Node.js readline para poder leer
const readline = require('readline');

// 1. Crear la interfaz para leer la consola
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 1.1  Funcion de Modificacion
function swapEnds(arr, elemento) {
  // Escribe el código aquí
  let home = arr.shift(); 
  let end = arr.pop();
  arr.push(home);
  arr.unshift(end);
  console.log("Array modificado:", arr);
  console.log("El indice del elemento es:",arr.indexOf(elemento));
}
// 2. Pedir un dato al usuario
rl.question("Ingresa los elementos del array separados por comas: ", (entrada) => {
  // 2. Pedir un dato al usuario
  rl.question("Ingresa el elemento a buscar: ", (x) => {
    
    // Convertir a array y limpiar espacios
    let arrayUsuario = entrada.split(",").map(e => e.trim());
      
    // Imprimir array Original
    console.log("Array ingresado:", arrayUsuario);

    // Llamar funcion
    swapEnds(arrayUsuario, x);
      
    // 3. Cerrar la consola
    rl.close();
  });
});
