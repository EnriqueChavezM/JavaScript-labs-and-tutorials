/**************************************************************************************************
 * 
 * Ejemplo:
 * ├─ Crea un programa que:
 * │    ├─ Reciba tres entradas en este orden:
 * │    │   ├─ El primer argumento es un arreglo
 * │    │   ├─ El segundo argumento es un índice
 * │    │   └─ El tercer argumento es un elemento nuevo
 * ├─ La función devolverá el arreglo modificado al cambiar el elemento en el índice almacenado en el segundo argumento por el valor del tercer argumento.
 * └─ Por ejemplo, con los siguientes argumentos: changeElement([1, 2, 3], 0, 9), la función devolverá [9, 2, 3]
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
function changeElement(arr, index, newElement) {
    // Escribe el código aquí
    arr[index] = newElement;
    return arr
}
// 2. Pedir un dato al usuario
rl.question("Ingresa los elementos del array separados por comas: ", (entrada) => {
  //Pedir indice
  rl.question("Ingresa el Indice a Modificar: ", (i) => {
    //Pedir nuevo elemento
    rl.question("Ingresa el Nuevo elemento: ", (newElement) => {

      // Convertir a array y limpiar espacios
      let arrayUsuario = entrada.split(",").map(e => e.trim());
      // Convertir entrada en entero
      let index = parseInt(i);
      
      // Imprimir array Original
      console.log("Array ingresado:", arrayUsuario);

      // Llamar funcion
      console.log("Array modificado", changeElement(arrayUsuario, index, newElement))
      
      // 3. Cerrar la consola
      rl.close();
      });
    });
});
