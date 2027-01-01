//Task manager Project
import {Task} from "./task"

//1a. Printing every task title
//1b. Add the checkbox
//1c. addTask()
export function listTasks(tasks:Task[])
{
    tasks.forEach(task=>console.log(`${task.done?"[x]":"[ ]"} ${task.title}`));
};

export function addTask(existingTasks:Task[],newTitle:string)
{
    const newID=existingTasks.length > 0
    ? Math.max(...existingTasks.map(task => task.id)) + 1
    : 1;
    const newObj:Task={
        id:newID,
        title:newTitle,
        done:false
    };
    const updatedTasks=[...existingTasks,newObj];
    return updatedTasks;
};

//2a. completeTask()
export function completeTask(tasks:Task[],id:number)
{
   const complete=tasks.map(task=>{
    if(task.id===id)
    {
        return {...task,done:true};
    }
    else
    {
        return task;
    };
   });
   return complete;
};

//3a deleteTask()
export function deleteTask(tasks:Task[],id:number)
{
    const filter=tasks.filter(task=>task.id !==id);//keep the one that the task.id is not id
    return filter;
};