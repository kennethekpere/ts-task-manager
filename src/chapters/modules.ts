//A module is a file that shares some of its code (export) so other files can use it (import).
// Without modules, your task manager would have to live in one giant file.
// With them, you can keep the task functions in tasks.ts and the starting code in index.ts, which is how you'll build it.


//The import { add } from "./mathUtils" line brings it in
//./ means "in this same folder", with no .ts at the end
//All named export will be in side the braces{ } and the name must be used
//A default export name can be changed when calling it and it is not called in braces{ }like named ones.

import multiply,{add,PI} from "../mathUtils";//secret has no export, so it stays private to mathUtils.ts
//console.log(add(2,3));
//console.log(PI);
//console.log(multiply(2,4));

//A default export name can be changed when calling it and it is not called in braces{ }like named ones.
import times from "../mathUtils"
console.log(times(2,5));

//If you want a different name for a named export, rename it with as:
//import { add as plus } from "./mathUtils";
//console.log(plus(2, 7)); 
import {add as plus} from "../mathUtils";
//console.log(plus(2,7));

import {Task} from "../task"
const first:Task={id:1,title:"Learn Modules",done:false};
//console.log(first);