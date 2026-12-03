/**************************************************************************************************
 * 
 * Ejemplo:
 * ├─ Escribe una función llamada 'countVowels' que reciba
 * │    ├─ Una cadena como argumento
 * │    └─ Devuelva el número de vocales (a, e, i, o, u) que contiene. 
 * └─ Usa un bucle for...of para iterar sobre los caracteres de la cadena.
 * 
**************************************************************************************************/
// 0. Importar modulo nativo de Node.js readline para poder leer
const readline = require('readline');

// 1. Crear la interfaz para leer la consola
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 1.1 Funcion
// Escribe código aquí
function countDigits(arr){
  let num = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
  let sum = 0;
  for(const letra of arr){
    if (num.includes(letra)){ sum += 1; }
  }
  return sum;
}

// 2. Pedir un dato al usuario --los elementos del array separados por comas:
rl.question("Ingresa una palabra o frace: ", (entrada) => {

  //llamar funcion
  console.log(countDigits(entrada));
      
  // 3. Cerrar la consola
  rl.close();

});
