let peopleList = ["Maria", "Dani", "Luis", "Juan", "Camila"];

export function peopleExercise() {

    // 1. Original list
    let step1 = `1️. Original List:\n[${peopleList.join(", ")}]`;

    // 2. Remove "Dani"
    peopleList.splice(1, 1);
    let step2 = `2️. Remove "Dani":\n[${peopleList.join(", ")}]`;

    // 3. Remove "Juan"
    peopleList.splice(2, 1);
    let step3 = `3️. Remove "Juan":\n[${peopleList.join(", ")}]`;

    // 4. Move "Luis" to the front
    peopleList.unshift(peopleList.splice(1, 1)[0]);
    let step4 = `4️. Move "Luis" to the front:\n[${peopleList.join(", ")}]`;

    // 5. Add your name (Jorge)
    peopleList.push("Jorge");
    let step5 = `5️. Add your name ("Jorge"):\n[${peopleList.join(", ")}]`;

    // 6. Loop until Maria (usar break)
    let indexOf = 0;
    let loopOutput = "";
    while (true) {
        loopOutput += peopleList[indexOf] + "\n";
        if (peopleList[indexOf] === "Maria") break;
        indexOf++;
    }
    let step6 = `6️. Loop until "Maria" (break):\n${loopOutput}`;

    // 7. indexOf Maria
    let step7 = `7️. Maria is currently at index ${indexOf}`;

    // Final output combined
    return `
${step1}

${step2}

${step3}

${step4}

${step5}

${step6}

${step7}
    `;
}