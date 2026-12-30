//The export word in front of add makes it available to other files.
export function add(a:number,b:number):number//sharing
{
    return a+b;
};

export const PI=3.12;//sharing

function secret()//private
{
    return "hidden";
};

export default function multiply(a:number,b:number):number//default.A file can have only one default export and the rest named export
{
    return a*b;
};
//All named export will be in side the braces{ } and the name must be used
//A default export name can be changed when calling it and it is not called in braces{ }like named ones.
//If you want a different name for a named export, rename it with as:
//import { add as plus } from "./mathUtils";
//console.log(plus(2, 3)); 
