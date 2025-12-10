//4.1 array.filter((element, index, array) => {
    //return booleanValue;
    //});

/*
en un arreglo, .filter evalua cada elemento del arreglo y los pone aprueba 
a través de una función, si la pasan, se incluyen en un nuevo array (return true), y si no, 
se descartan (return false).
*/

/*
en un arreglo, includes determina si un arreglo incluye cierto valor a declarar entre sus elementos, 
regresando true o false segun sea el caso
*/

let student1Course = ["Math", "English", "Programming"];
let student2Course = ["Geography", "Spanish", "Programming"];

export function filterExercise() {
    
    let commonCourses = student2Course.filter((compareCourses) =>
        student1Course.includes(compareCourses)
    );

    return `
Student 1 Courses: [${student1Course.join(", ")}]
Student 2 Courses: [${student2Course.join(", ")}]
Common Courses (filter + includes): [${commonCourses.join(", ")}]
    `;
}