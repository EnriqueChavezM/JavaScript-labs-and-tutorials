/**************************************************************************************************
 * 
 * Ejemplo:
 * ├─ Crea un programa que reciba una cadena como entrada e imprima cuántas veces aparece el carácter 'p' en la cadena.
 * 
**************************************************************************************************/
// 0. Importar modulo nativo de Node.js readline para poder leer
const readline = require('readline');

// 1. Crear la interfaz para leer la consola
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


// 2. Pedir un dato al usuario --los elementos del array separados por comas:
rl.question("Ingresa una palabra o frace: ", (text) => {

  // Variable
  let sum = 0;

  // Ciclo
  for (let letra of text.toLowerCase()){  
    if (letra.includes('p')){  sum += 1;  }
  }

  //Imprimir Resultado
  console.log("Letra p se repite:", sum);
      
  // 3. Cerrar la consola
  rl.close();

});
