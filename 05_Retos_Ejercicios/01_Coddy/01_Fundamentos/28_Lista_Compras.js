/**************************************************************************************************
 * 
 * Desafío 1:
 * ├─ Vamos a crear el Rastreador de lista de compras, que te ayuda a gestionar una lista de compras mediante un array. 
 * ├─ Puedes:
 * │    ├─ Añadir artículos a la lista.
 * │    ├─Eliminar artículos específicos.
 * │    └─ Ver la lista completa con números de artículo.
 * ├─ Para empezar, crea una lista vacía que contenga los ingredientes
 * ├─ Ahora, añade una función llamada addItem que recibe una cadena de texto (el elemento) y la inserta en la lista de ingredientes.
 * ├─ Al final, la función mostrará:
 * │    └─ Milk added to the grocery list, Para la entrada "Milk".
 * ├─ Añade una función llamada removeItem que reciba una cadena (el artículo) y lo elimine de la lista.
 * ├─ Al final, la función mostrará:
 * │    ├─ Milk removed from the grocery list. Para la entrada "Milk".
 * │    └─ Y si el artículo no existe en la lista:
 * │        └─Milk is not in the grocery list.
 * └─ Ahora, añade una función llamada viewList que no reciba argumentos e imprima la lista de la compra.
 *      ├─ La función mostrará:
 *      ├─ Para una lista con los siguientes elementos ["Milk", "Eggs", "Butter"]
 *      │    ├─ Grocery List:
 *      │    ├─ 1. Milk
 *      │    ├─ 2. Eggs
 *      │    └─ 3. Butter
 *      └─ Si la lista está vacía, muestra:
 *          └─ The grocery list is empty.
 * 
**************************************************************************************************/
// Variables
let lista =  [];

// Funciones añadir a lista
function addItem (elemento){
  lista.push(elemento);
  console.log(elemento, "added to the grocery list.");
}

// Remover de lista
function removeItem (elemento){
  if (lista.indexOf(elemento) !== -1){ 
    lista.splice(lista.indexOf(elemento),1);
    console.log(elemento, "removed from the grocery list.")
  }
  else{ console.log(elemento, "is not in the grocery list.")}
}

// Mostrar Lista
function viewList(){
  if (lista.length !== 0){
    console.log("Grocery List:");
    lista.forEach((elemento, index) => { 
      console.log(`${index+1}. ${elemento}`);
    });
  }
  else { console.log("The grocery list is empty."); }
                  
}

viewList();
addItem("Milk");
addItem("Bread");
addItem("Eggs");
viewList();
removeItem("Bread");
viewList();
removeItem("Cheese");
