//2. array.map(funcion callback, argumento)
/*
en un arreglo, .map aplica una función callback a cada elemento del 
arreglo y te construye un nuevo arreglo con el resultado de cada elemento bajo la función aplicada
*/

let numericalArray = [1, 2, 4, 5];

export function mapExercise() {
    let mappedArray = numericalArray.map((initialArrayElement) => initialArrayElement * 2);
    
    return `Original: [${numericalArray.join(", ")}]\nMapped: [${mappedArray.join(", ")}]`;
}