/**
 * app.js — Práctica de refuerzo: tipos de datos básicos en JavaScript
 *
 * En este archivo se practica:
 *   1. Declarar constantes con `const`.
 *   2. Los tipos de datos primitivos: string, number y boolean.
 *   3. Los tipos de datos compuestos: arreglo (array) y objeto (object).
 *   4. Mostrar valores en la consola con `console.log()`.
 *   5. Acceder a un elemento de un arreglo por su índice y a una
 *      propiedad de un objeto con la notación de punto.
 *
 * Cómo ejecutarlo:  node app.js
 */

// ─────────────────────────────────────────────────────────────
// 1. Variables con tipos de datos primitivos
//    `const` declara un valor que no se puede volver a asignar.
// ─────────────────────────────────────────────────────────────

const nombre = "Bony Alberto"; // string (texto): va entre comillas
const edad = 47;               // number (número): sin comillas
const casado = true;           // boolean (lógico): solo puede ser true o false
// comentario de prueba

// ─────────────────────────────────────────────────────────────
// 2. Tipos de datos compuestos
// ─────────────────────────────────────────────────────────────

// Arreglo (array): lista ordenada de valores entre corchetes [].
// Puede mezclar tipos: aquí hay 3 strings y 2 números.
// Cada elemento tiene una posición (índice) que empieza en 0:
//   [0] "Español", [1] "Matematica", [2] "Ingles", [3] 4, [4] 5
const matriz   = ["Español", "Matematica", "Ingles", 4, 5];

// Objeto (object): conjunto de pares clave: valor entre llaves {}.
// Agrupa los datos de una persona en una sola variable.
//   nombre  -> string
//   edad    -> number
//   casado  -> boolean
//   trabajo -> string
const objeto = { nombre: "Bony", edad: 47, casado: true, trabajo: "Programador" }  ;

// ─────────────────────────────────────────────────────────────
// 3. Mostrar los valores en la consola
// ─────────────────────────────────────────────────────────────

console.log(nombre);          // Muestra: Bony Alberto
console.log(edad);            // Muestra: 47
console.log(casado);          // Muestra: true
console.log(matriz[2]);       // Acceso por índice -> posición 2. Muestra: Ingles
console.log (objeto.nombre);  // Notación de punto -> propiedad "nombre". Muestra: Bony
console.log (objeto.trabajo); // Notación de punto -> propiedad "trabajo". Muestra: Programador
