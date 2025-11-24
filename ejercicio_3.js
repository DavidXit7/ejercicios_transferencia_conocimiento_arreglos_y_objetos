let notas = [5, 3, 4, 3, 2, 5]

let suma = 0;

let promedio = 0;

for(let i = 0; i < notas.length; i++){
    suma += notas[i]
}

promedio = suma / notas.length

console.log(promedio);