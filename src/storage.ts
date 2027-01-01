import {writeFile,readFile} from "fs/promises";
import {Task} from "./task";

export async function saveTasks(task:Task[])
{
    const data=JSON.stringify(task,null,2);//converts your task array into JSON text.
    await writeFile("tasks.json",data);
};

export async function loadTasks():Promise<Task[]>//is reading directly from tasks.json. It doesn't need an existing task array
{
    try
    {   
        //Loading file but what if the file dont exist then we use try and catch to avoid crashing
        const reader=await readFile("tasks.json","utf8");//read file
        const converter=JSON.parse(reader);//converts the JSON text into JavaScript data.
        return converter;
    }
    catch(error)
    {
        if(error instanceof Error && "code" in error && error.code==="ENOENT")
        {
            return []     
        };
        throw error;
    }
}

