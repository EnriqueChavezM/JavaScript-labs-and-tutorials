/**************************************************************************************************
 * 
 * Ejemplo:
 * └─ Crea un programa que reciba como entrada un array de cadenas e imprima un nuevo array que contenga solo las palabras de más de 5 caracteres
 * 
**************************************************************************************************/
// 0. Importar modulo nativo de Node.js readline para poder leer
const readline = require('readline');

// 1. Crear la interfaz para leer la consola
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 2. Pedir un dato al usuario
rl.question("Ingresa los elementos del array separados por comas: ", (entrada) => {
  // Convertir a array y limpiar espacios
  let arrayUsuario = entrada.split(",").map(e => e.trim());

  // Variables
  let arr2 = [];

  //Iterar en Array
  for (let i = 0; i < arrayUsuario.length; i++){
  let palabra = arrayUsuario[i];
  if (palabra.length > 5){
    arr2.push(palabra);
  }
}
console.log(arr2);
      
  // 3. Cerrar la consola
  rl.close();

});
