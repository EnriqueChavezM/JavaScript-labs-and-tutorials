# 6. Estructuras de Datos

---

## Tabla de Contenido

- [6. Estructuras de Datos](#6-estructuras-de-datos)
  - [Tabla de Contenido](#tabla-de-contenido)
  - [Arrays](#arrays)
  - [Ejemplo Practico](#ejemplo-practico)

---

## Arrays

Un array (matriz) es una colección de elementos y puede contener valores de distintos tipos, como números, cadenas o incluso otros arrays. Los arrays se crean usando corchetes `[]`, y los elementos dentro del array se separan con comas.

***Sintaxis***

```js
let Nombre_array= [Elementos]; // Sintaxis Array Estático
```

### Acceder a elementos de un Array

Cada valor en un array se llama elemento, y cada elemento tiene un índice. Los índices comienzan desde 0 hasta la longitud del arreglo menos uno (**n-1**). Para acceder a un elemento de un array, podemos usar su índice dentro de corchetes.

**Ejemplo**

```js
let letters[] = {'a', 'b', 'c', 'd', 'e', 'f', 'g'};
Console.log(letters[0]); // Imprime  a 
Console.log(letters[1]); // Imprime  b 
Console.log(letters[4]); // Imprime  e 
Console.log(letters[6]); // Imprime  g 
```
### Modificar Arrays

Para modificar un elemento específico de un arreglo, puedes asignarle un nuevo valor usando su índice.

**Ejemplo**

```js
let myArray = ["apple", "banana", "cherry"]
myArray[1] = "orange";
console.log(myArray); //Salida: ["apple", "orange", "cherry"]
                      //banana se cambió por una orange
```

### Métodos de Array

| Método | Definición | Ejemplo |
| :---: | :--- | :--- |
| `length` | Comprobar la longitud del array | `let length = myArray.length;` |
| `push(element)` | Añade un elemento al final del array | `myArray.push("Elemento");` |
| `pop()` | Elimina un elemento del final del array y lo devuelve | `let lastElement = myArray.pop();` |
| `shift()` | Elimina un elemento del principio del array y lo devuelve | `let firstElement = myArray.shift();` |
| `unshift(element)` | Añade un elemento al principio del array | `myArray.unshift(0);` |
| `sort()` | Ordena los elementos de un array. | `myArray.sort();` |
| `reverse()` | Invierte el orden de los elementos en un array. | `myArray.reverse();` |
| `indexOf(element)` | Devuelve el índice de la primera aparición de un elemento en el array, o -1 si no se encuentra. | `let index = myArray.indexOf(30);` |
| `lastIndexOf(element)` | Devuelve el índice de la última aparición de un elemento en el array, o -1 si no se encuentra. | `let index = myArray.lastIndexOf(30);` |
| `includes(element)` | Devuelve true si el array contiene el elemento especificado, de lo contrario devuelve false. | `let hasBanana = myArray.includes("banana");` |

### Iterar sobre Arrays

La iteración consiste en recorrer los elementos de una secuencia uno por uno. Con los arreglos, podemos acceder a cada elemento de forma sistemática usando distintos métodos.

La forma más común de recorrer un array es usando un bucle for junto con la propiedad `.length`.

**Ejemplo**

```js
let fruits = ["apple", "banana", "orange"];
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
//Salida:
//apple
//banana
//orange
```

---

## Ejemplo Practico

1. [Arrays](/01_Fundamentos/06_Estructuras_de_Datos/02_Array.js)
   1. [Acceso a elementos de array](/01_Fundamentos/06_Estructuras_de_Datos/03_Acceso_Elementos_Array.js)
   2. [Modificación de elementos](/01_Fundamentos/06_Estructuras_de_Datos/04_Modificar_elementos.js)
   3. [Métodos de Array](/01_Fundamentos/06_Estructuras_de_Datos/05_Métodos_Array.js)
   4. [Iterar sobre Arrays](/01_Fundamentos/06_Estructuras_de_Datos/06_Iterar_Arrays.js)

---

[Inicio](#6-estructuras-de-datos)

---

[Tabla de contenido principal](/Tabla_Contenido.md)

---
