/**************************************************************************************************
 * 
 * Ejemplo:
 * ├─ Escribe un programa que reciba un array de números como entrada e imprima un array con los números que sean menores de 50 o divisibles por 5. 
 * └─ Utiliza el método forEach.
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

  // Iterar Array forEach
  arrayUsuario.forEach((n, i) =>{
    if (n < 50 || n % 5 == 0){  arr2.push(n);  }
  });

  //Imprimir Array
  console.log(arr2)
      
  // 3. Cerrar la consola
  rl.close();

});
