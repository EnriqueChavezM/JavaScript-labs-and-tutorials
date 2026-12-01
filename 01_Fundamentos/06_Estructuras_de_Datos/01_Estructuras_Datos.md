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

### Propiedades de Arrays

| Propiedad | Definición | Ejemplo |
| :---: | :--- | :--- |
| `.length` | Comprobar la longitud del array | `let length = myArray.length;` |

---

## Ejemplo Practico

1. [Arrays](/01_Fundamentos/06_Estructuras_de_Datos/02_Array.js)
   1. [Acceso a elementos de array](/01_Fundamentos/06_Estructuras_de_Datos/03_Acceso_Elementos_Array.js)
   2. [Modificación de elementos](/01_Fundamentos/06_Estructuras_de_Datos/04_Modificar_elementos.js)

---

[Inicio](#6-estructuras-de-datos)

---

[Tabla de contenido principal](/Tabla_Contenido.md)

---
