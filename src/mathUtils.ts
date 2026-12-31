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


