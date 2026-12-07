/**************************************************************************************************
 * 
 * Desafío:
 * ├─ Crea un programa que reciba dos matrices de números como entrada
 * └─ Imprima una nueva matriz con todos los elementos que están en la primera matriz, pero NO en la segunda.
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
rl.question("Ingresa los elementos del array separados por comas: ", (entrada1) => {
  rl.question("Ingresa los elementos del array separados por comas: ", (entrada2) => {
    
    // Convertir a array y limpiar espacios
    let arr1 = entrada1.split(",").map(e => e.trim());
    let arr2 = entrada2.split(",").map(e => e.trim());

    // Imprimir arrays Originales
    console.log("Array 1 ingresado:", arr1);
    console.log("Array 2 ingresado:", arr2);

    //Array nuevo
    let arr3 = [];

    //Revisar Pertenencia
    for(let num of arr1){
      if (arr2.indexOf(num) === -1){ arr3.push(num); }
    }

    // Imprimir Resultado
    console.log("elementos que están en la primera matriz, pero NO en la segunda: ", arr3)
    
    // 3. Cerrar la consola
    rl.close();
  
  });
});
