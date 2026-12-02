/**************************************************************************************************
 * 
 * Desafío 1:
 * ├─ Escribe una función llamada "processArray" que tome un array de números como argumento. 
 * └─ La función debe hacer lo siguiente:
 *      ├─ Eliminar el último elemento del array.
 *      ├─ Añadir el número 10 al final del array.
 *      ├─ Comprobar si el array incluye el número 5. Si es así, reemplazarlo con el número 50.
 *      ├─ Invertir el orden de los elementos en el array.
 *      └─ Devolver el array modificado.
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
function processArray(arr) {
  // Escribe el código aquí
  arr.pop();
  arr.push('10');
  if (arr.includes('5')){
    let x = arr.indexOf('5');
    arr[x] ='50';
  }
  arr.reverse();
  return arr
  
}
// 2. Pedir un dato al usuario
rl.question("Ingresa los elementos del array separados por comas: ", (entrada) => {
  // Convertir a array y limpiar espacios
  let arrayUsuario = entrada.split(",").map(e => e.trim());
      
  // Imprimir array Original
  console.log("Array ingresado:", arrayUsuario);

  // Llamar funcion
  console.log("Array Modificado:", processArray(arrayUsuario));
      
  // 3. Cerrar la consola
  rl.close();

});
