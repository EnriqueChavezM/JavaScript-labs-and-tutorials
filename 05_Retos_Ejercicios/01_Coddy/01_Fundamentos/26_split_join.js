/**************************************************************************************************
 * 
 * Desafío 1:
 * └─ Crea una función llamada formatSentence que:
 *     ├─ Toma un argumento: sentence (una cadena).
 *     ├─ Divide la sentence en palabras usando espacios (" ") como delimitador.
 *     ├─ Une las palabras de nuevo en una sola cadena, separadas por guiones ("-").
 *     └─ Devuelve la cadena formateada.
 *  
**************************************************************************************************/
// 0. Importar modulo nativo de Node.js readline para poder leer
const readline = require('readline');

// 1. Crear la interfaz para leer la consola
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 1.1 Función
function formatSentence(sentence){
    let arr = sentence.split(" ");
    let texto = arr.join("-");
    return texto;
}

// 2. Pedir un dato al usuario
rl.question("Ingresa una palabra o frace: ", (text) => {

  //Llamar funcion e imprimir Resultado
  console.log(formatSentence(text));
      
  // 3. Cerrar la consola
  rl.close();

});
