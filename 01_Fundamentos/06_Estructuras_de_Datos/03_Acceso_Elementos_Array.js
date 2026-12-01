/**************************************************************************************************
 * 
 * Ejemplo:
 * └─ Crea una función llamada values que reciba un array como argumento e imprima todos los elementos del array uno tras otro.
 * 
**************************************************************************************************/
// Funcion iter en array
function values(arr) {
    // Escribe el código aquí
    for(let i = 0; i < arr.length; i++){
      console.log(arr[i]);
    }
}

// Array
let array = ['test', 3.2, 99];

//Llamar funcion
values(array);
