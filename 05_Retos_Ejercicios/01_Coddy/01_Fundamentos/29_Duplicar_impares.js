/**************************************************************************************************
 * 
 * Desafío 1:
 * └─ Escribe una programa que duplica solo los números impares en el arreglo.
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
  let numbers = entrada.split(",").map(e => e.trim());

  // Nuevo array
  let nArr =[];

  for (let num of numbers) {
    if(num % 2 !== 0){
      let num2 = num * 2;
      nArr.push(num2)
    }
    else {
      nArr.push(num)
    }
  }
  console.log(nArr)
    
  // 3. Cerrar la consola
  rl.close();

});
