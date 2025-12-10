import { printToHTML } from "./ui/printToHTML.js";

import { printOutString } from "./arrays/joinSentence.js";
import { mapExercise } from "./arrays/mapExercise.js";
import { reduceExercise } from "./arrays/reduceExercise.js";
import { filterExercise } from "./arrays/filterExercise.js";
import { peopleExercise } from "./arrays/peopleExercise.js";
import { bubbleSortExercise } from "./bubble_sort_algorithm/bubbleSortExercise.js";

printToHTML("Join Sentence", printOutString());
printToHTML("Map Exercise", mapExercise());
printToHTML("Reduce Exercise", reduceExercise());
printToHTML("Filter & Include Exercise", filterExercise());
printToHTML("People Exercise", peopleExercise());
printToHTML("Bubble Sort Exercise", bubbleSortExercise());