///////TASK MANAGER PROJECT/////
import {listTasks,addTask,completeTask,deleteTask} from "./TASKS";
import { saveTasks,loadTasks } from "./storage";

///Building the CLI (Command Line Interface)//
//Node.js provides something called process.argv that allows us to access the arguments typed in the terminal.
const command=process.argv[2];//Command (add)
const title=process.argv[3];//Task title (Read a book)
const id = Number(process.argv[3]);

////Connect add to addTask()///
async function realDeal()
{
    if(command==="add")
        {
            const loader=await loadTasks();
            const updatedTasks=addTask(loader,title);
            await saveTasks(updatedTasks);

            console.log("Task saved");
        }
    else if(command==="list")
    {
        const loader=await loadTasks();
        listTasks(loader);
    }
    else if(command==="done")
    {
        const loader=await loadTasks();
        const completed=completeTask(loader,id);
        await saveTasks(completed);
        listTasks(completed)

        console.log("Task completed");
    }

    else if(command==="delete")
    {
        const loader=await loadTasks();
        const deletedTasks=deleteTask(loader,id);
        await saveTasks(deletedTasks);
        listTasks(deletedTasks);
        console.log("Task completed sucessfully");
    }
    else
    {
        console.log("Use add, list, done, or delete.")
    }       
};
realDeal();
