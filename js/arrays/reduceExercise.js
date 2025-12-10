//3. array.reduce(acumulador, valor actual)
/*
en un arreglo, .reduce toma todos los valores de un arreglo y los va 
relacionando uno a uno, reduciendolos hasta un unico resultado
*/

let numericalArray = [1, 2, 3, 4];

export function reduceExercise() {
   
    const sumResult = numericalArray.reduce(
        (accumulator, initialValue) => accumulator + initialValue
    );

    const multiplicationResult = numericalArray.reduce(
        (accumulator, initialValue) => accumulator * initialValue
    );

  
    return `
Original Array: [${numericalArray.join(", ")}]
Sum with reduce(): ${sumResult}
Multiplication with reduce(): ${multiplicationResult}
    `;
}