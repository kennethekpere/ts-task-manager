//A module is a file that shares some of its code (export) so other files can use it (import).
// Without modules, your task manager would have to live in one giant file.
// With them, you can keep the task functions in tasks.ts and the starting code in index.ts, which is how you'll build it.


//The import { add } from "./mathUtils" line brings it in
//./ means "in this same folder", with no .ts at the end

import multiply,{add,PI} from "./mathUtils";//secret has no export, so it stays private to mathUtils.ts
console.log(add(2,3));
console.log(PI);
console.log(multiply(2,4));

import times from "./mathUtils"//// When you import a default export, you choose the name. The braces{ } are what make a name fixed.
console.log(times(2,5));