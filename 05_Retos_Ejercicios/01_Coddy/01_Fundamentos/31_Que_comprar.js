/**************************************************************************************************
 * 
 * Desafío 1:
 * ├─ Crea una funcion llamada analyzeBudget que reciba tres argumentos: 
 * │   ├─ Una lista de precios
 * │   ├─ Una lista de nombres de artículos
 * │   └─ n presupuesto por artículo.
 * └─ Imprima la siguiente información exactamente como se muestra a continuación:
 *     ├─ Affordable items: [items]
 *     ├─ Total budget needed: [total]
 *     └─ Items out of budget: [count]
 
**************************************************************************************************/
function analyzeBudget(prices, items, budget) {
    // Escribe el código aquí
    let arr = [];
    let cont = 0;
    let total = 0;
    let long = prices.length
    prices.forEach((precio, index) => {
      if (precio <= budget){
        cont += 1;
        arr.push(items[index]);
        total += precio
      }
    });
    console.log("Affordable items: "+ arr);
    console.log("Total budget needed:", total);
    console.log("Items out of budget:", long - cont);
}

// Valores de entrada
let arrPrecios = [10, 20, 5, 15];
let arrItems = ["Notebook",  " Pen",  " Eraser",  " Bag"];
let budget = 10;

//Llamar funcion
analyzeBudget(arrPrecios, arrItems, budget);
