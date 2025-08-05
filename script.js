let frutas = ["manzana", "pera", "piña"]

// 1. Agregar una fruta
frutas.push("mandarina")
console.log(frutas, "Se agregó una nueva fruta")

// 2. Elimina la ultima fruta
frutas.pop()
console.log(frutas, "Se eliminó la ultima fruta")

// 3. Agrega una fruta al inicio del arreglo
frutas.unshift('Maracuyá')
console.log(frutas)

// 4. Elimines el primero del arreglo
frutas.shift()
console.log(frutas)

// Agregar C
// Obtener R
// Editar U ?
// Eliminar Dt

// agregar
let numeros = [1, 2, 3, 4, 5, 6, 7, 8]
numeros.splice(0, 0, 10)
console.log(numeros, "primero")

// agregando más de uno
numeros.splice(numeros.length, 0, 100, 200, 300)
console.log(numeros, "push especial")

// editar (eliminar)
numeros.splice(9, 1, 500)
console.log(numeros, "edit (eliminar)")

// eliminar
numeros.splice(2, 3) // 1, 10, 3
console.log(numeros, "segundo")

// 



// mostrando las frutas