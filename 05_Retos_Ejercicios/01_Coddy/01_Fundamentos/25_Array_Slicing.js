/**************************************************************************************************
 * 
 * Desafío 1:
 * └─ Crea un programa que reciba un array como entrada e imprima los siguientes arrays segmentados:
 *     ├─ Para arrays de longitud impar: 
 *     │   └─Toma el elemento central y un elemento a cada lado (3 elementos en total)
 *     └─ Para arrays de longitud par: T
 *         └─ Toma los dos elementos centrales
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

  // Variable
  let len = arrayUsuario.length;
  let x = len/2;
  let med = Math.floor(x);

  // Condicional
  if (len % 2 == 0){ console.log(arrayUsuario.slice(med-1,med+1)); }
    
  else{ console.log(arrayUsuario.slice(med-1,med+2)); }
      
  // 3. Cerrar la consola
  rl.close();

});
