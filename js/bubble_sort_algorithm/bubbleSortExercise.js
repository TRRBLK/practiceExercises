let bubbleArray = [3, 6, 12, 5, 100, 1];

export function bubbleSortExercise() {
    let localArray = [...bubbleArray]; 
    let checker;

    do {
        checker = false;

        for (let indexOf = 0; indexOf < localArray.length - 1; indexOf++) {
            if (localArray[indexOf] > localArray[indexOf + 1]) {
                localArray.splice(indexOf + 1, 0, localArray.splice(indexOf, 1)[0]);
                checker = true;
            }
        }

    } while (checker);

    return `
Original Array: [${bubbleArray.join(", ")}]
Sorted Array (Bubble Sort): [${localArray.join(", ")}]
    `;
}