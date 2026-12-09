/**************************************************************************************************
 * 
 * Desafío 1:
 * ├─ Cada caso de prueba tiene una entrada: un número entero impar. (dado)
 * ├─ Tu tarea es imprimir una n - pirámide usando *
 * └─ Ejemplos:
 *     ├─ 1 - pirámide
 *     │    └─ *
 *     └─ 5 - pirámide
 *          ├─ *
 *          ├─ ***
 *          └─ *****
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
rl.question("Ingrese el tamaño de la pirámide: ", (n) => {
  
  // Convertir a entero
  let num = parseInt(n);
      
  /* Bucle exterior repetir n veces */
    for (let i = 0 ; i <= num; i++){
      /* Si i es impar */
      if (i % 2 !== 0){
        let repit = "*".repeat(i)
        console.log(repit);
      }
    }
  // 3. Cerrar la consola
  rl.close();

});
