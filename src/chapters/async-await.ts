//Async/Await//
//utf8 is a text encoding, the rule for turning the bytes stored in a file into readable characters.
//without await text will be Promise { <pending> } means the file read is still in progress and the answer hasn't arrived yet.
//readFile doesn't hand back the contents right away, because reading from a disk takes time. It returns a promise, which is a placeholder meaning "the text will arrive later". Your main function carries on without waiting unless you tell it to, and await is how you tell it.
import {readFile,writeFile}from "fs/promises"//writeFile and readFile come from Node and already return promises, so you don't create any.
async function main()
{
    await writeFile("hello.txt","Hello from Node");//pauses main until the file has been written, and only then moves to the next line.
    const text=await readFile("hello.txt","utf8");//pauses until the file is read, and gives you the plain text (a string, not a promise).
    //console.log(text);
};

main();

//what happens when a file doesn't exist
//import {readFile} from "fs/promises";we dont need to import it again 

async function mains()
{
    try
    {
        const tech=await readFile("missing.txt","utf8");
        //console.log(tech);
    }
    catch(error)
    {
        if(error instanceof Error)
        {
            //console.log("could not read file",error.message);
        };
    };
};
mains()
