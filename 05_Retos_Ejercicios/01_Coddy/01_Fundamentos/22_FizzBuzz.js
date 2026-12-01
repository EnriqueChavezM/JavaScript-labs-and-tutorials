/**************************************************************************************************
 * 
 * Desafío 1:
 * ├─ FizzBuzz es un juego de programación sencillo y clásico que se usa a menudo para enseñar lógica básica y flujo de control. 
 * ├─ El juego consiste en iterar a través de números desde 1 hasta un límite especificado.
 * ├─ Para cada número:
 * │    ├─ Si el número es divisible por 3, el programa muestra "Fizz".
 * │    ├─ Si el número es divisible por 7, muestra "Buzz".
 * │    ├─ Si el número es divisible por 3 y por 7, muestra "FizzBuzz".
 * │    └─ En caso contrario, simplemente muestra el número.
 * ├─ Recorre los números del 1 al número que ingresó el usuario y, en cada iteración, usa la función que creaste para calcular el resultado
 * └─ REGLA EXTRA:
 *      └─ Si el número contiene el dígito '3' pero no es divisible ni por 3 ni por 7, muestra "Almost Fizz".
 * 
**************************************************************************************************/
// 0. Importar modulo nativo de Node.js readline para poder leer
const readline = require('readline');

// 1. Crear la interfaz para leer la consola
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 1.1 Funcion FizzBuzz
function fizzbuzz(num){
  let strNum = num.toString();
  if (strNum.includes(3) && num % 3 != 0 && num % 7 != 0){return "Almost Fizz";}
  else if (num % 3 == 0 && num % 7 == 0){ return "FizzBuzz"; }
  else if(num % 7 == 0){ return "Buzz";}
  else if(num % 3 == 0){ return "Fizz";}
  else { return num; }
}
// Mensaje de inicio
console.log("Welcome to FizzBuzz!");

// 2. Pedir un dato al usuario
rl.question('Ingresa un número n: ', (inp) => {

  // Convertir entrada en entero
  let num = parseInt(inp); 
    
  // llamar funcion N veces
  for (let i = 1; i <= num; i++){
    console.log(fizzbuzz(i));
  }

// 3. Cerrar la consola
rl.close();
});
