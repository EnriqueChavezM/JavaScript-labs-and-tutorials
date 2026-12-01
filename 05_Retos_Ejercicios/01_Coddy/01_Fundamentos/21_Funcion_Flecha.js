/**************************************************************************************************
 * 
 * Ejemplo 1.
 * └─ Crea una función flecha llamada 'sumOfEvens' que:
 *      ├─ Acepta un parámetro: n (un entero positivo).
 *      ├─ Calcula la suma de todos los números pares desde 1 hasta n (inclusive).
 *      └─ Devuelve el resultado.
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
rl.question('Ingresa in numero n: ', (x) => {
  // Variable
  let n = parseInt(x);

  // Funcion Flecha
  let sumOfEvens = (n) => {
    let sum = 0;
    for (let i = 1; i <= n; i++){
      if (i % 2 == 0) { 
        sum += i;
        }
    }
    return sum;
};
  console.log (`La suma de los pares de 1 hasta ${n} es ${sumOfEvens(n)}`);

    // 3. Cerrar la consola
    rl.close();
});
