//A module is a file that shares some of its code (export) so other files can use it (import).
// Without modules, your task manager would have to live in one giant file.
// With them, you can keep the task functions in tasks.ts and the starting code in index.ts, which is how you'll build it.


//The import { add } from "./mathUtils" line brings it in
//./ means "in this same folder", with no .ts at the end
//All named export will be in side the braces{ } and the name must be used
//A default export name can be changed when calling it and it is not called in braces{ }like named ones.

import { title } from "process";
import multiply,{add,PI} from "./mathUtils";//secret has no export, so it stays private to mathUtils.ts
console.log(add(2,3));
console.log(PI);
console.log(multiply(2,4));

//A default export name can be changed when calling it and it is not called in braces{ }like named ones.
import times from "./mathUtils"
console.log(times(2,5));

//If you want a different name for a named export, rename it with as:
//import { add as plus } from "./mathUtils";
//console.log(plus(2, 7)); 
import {add as plus} from "./mathUtils";
console.log(plus(2,7));

import {Task} from "./task"
const first:Task={id:1,title:"Learn Modules",done:false};
console.log(first);


//Async/Await//
//utf8 is a text encoding, the rule for turning the bytes stored in a file into readable characters.
//without await text will be Promise { <pending> } means the file read is still in progress and the answer hasn't arrived yet.
//readFile doesn't hand back the contents right away, because reading from a disk takes time. It returns a promise, which is a placeholder meaning "the text will arrive later". Your main function carries on without waiting unless you tell it to, and await is how you tell it.
import {readFile,writeFile}from "fs/promises"//writeFile and readFile come from Node and already return promises, so you don't create any.
async function main()
{
    await writeFile("hello.txt","Hello from Node");//pauses main until the file has been written, and only then moves to the next line.
    const text=await readFile("hello.txt","utf8");//pauses until the file is read, and gives you the plain text (a string, not a promise).
    console.log(text);
};

main();

//what happens when a file doesn't exist
//import {readFile} from "fs/promises";we dont need to import it again 

async function mains()
{
    try
    {
        const tech=await readFile("missing.txt","utf8");
        console.log(tech);
    }
    catch(error)
    {
        if(error instanceof Error)
        {
            console.log("could not read file",error.message);
        };
    };
};
mains();
