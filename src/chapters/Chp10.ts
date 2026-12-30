export{}
//TypeScript captures relationships between types using generics.
//generics may be declared using < and > brackets, like someFunction<T> or SomeInterface<T> .

//Generic Functions
//A generic allows you to write a function that can work with different data types 
// without losing TypeScript's type safety.

//What if you want the same function to accept strings, numbers, booleans, etc.?
function identity(input: any): any {
    return input;
};
//Now it accepts anything, but we lose type safety. TypeScript no longer knows what type the function returns.
//This is where generics come in.
//Think of T as a container that will represent whatever type we pass into the function.
//<T> declares a generic type parameter.

function identify<T>(inputs:T)
{
    return inputs;
};
const myString=identify("Me");
const myNum=identify(123);

//Arrow functions can be generic too. 
const identify1=<T>(input:T)=>input;
identify1("Soul");
identify1(123);

//Explicit Generic Call Types//
function logWrapper<inputer>(callback:(input:inputer)=>void)
{
    return (banana:inputer)=>{
        console.log("Input:",banana);
        callback(banana);
    }
};

const falcon=logWrapper((cater:string)=>{
    console.log(cater.length);
});

falcon("Hi");

//Multiple Function Type Parameters//
function makeTuple<First,Second>(first:First,second:Second)
{
    return [first,second] as const;//It puts both values into an array and returns it. 
    // as const tells TypeScript to treat the array as a read-only tuple (fixed length, fixed order) instead of a general array.
};
let adele=makeTuple(true,"abc");
console.log(adele);

//Generic Interfaces//
interface Box<T>
{
    inside:T;
};
let stringBox:Box<string>={
    inside:"Abc"
};

let numBox:Box<number>={
    inside:123
};

//Inferred Generic Interface Types//
interface LinkedNode<Value>
{
    next?:LinkedNode<Value>;
    value:Value
};

function getlast<Value>(node:LinkedNode<Value>):Value
{
    return node.next ? getlast(node.next):node.value;
};

let lastdate=getlast({
    value:new Date(),
});
console.log(lastdate);

let lastFruit=getlast({
    next:{
        value:"banana"
    },
    value:"apple"
});
console.log(lastFruit);

//Generic Type Aliases//
type Nullish<A>=A|null|undefined;


type CreatesValue<input,output>=(input:input)=>output;

let creator:CreatesValue<string,number>;
creator=(text)=>text.length;
console.log(creator("Crier"));

//////////////////////////////////////////////////////////////
type Result<Data>= FailureResult|SuccessfulResult<Data>;

interface FailureResult
{
    error:Error;
    succeeded:false;
};
interface SuccessfulResult<Data>
{
    data:Data;
    succeeded:true;
};

function handleResult(result:Result<String>)
{
    if(result.succeeded==true)
    {
        console.log(`We did it ${result.data}`);
    }
    else
    {
        console.error(`Awwwww,....${result.error}`);
    };
};

handleResult({data:"Hello",succeeded:true});
handleResult({error:Error("Something Broke"),succeeded:false});

////Generic Modifiers////
//Generic Defaults//
// Quote interface takes in a T type parameter that defaults to string if not provided.

interface Quote<U=string>
{
    value:U;
};
let explicit:Quote<number>={value:123};
let implict:Quote={value:"Do you know"};
//let mismatch:Quote={value:123};

/////
interface KeyValuepair<Door,Padlock=Door>
{
    key:Door;
    lock:Padlock;
};

let allEx:KeyValuepair<string,number>={
    key:"Dexter",
    lock:12,
};
let oneDefault:KeyValuepair<string>={
    key:"rating",
    lock:"ten",
};

//Constrained Generic Types///
interface WithLength
{
    length:number;
};

function logwithlength<T extends WithLength>(input:T)
{
    console.log(`Length:${input.length}`);
    return input;
};
logwithlength("No one can know");
logwithlength([false,true]);

////keyof and Constrained Type Parameters//
//Using extends and keyof together allows a type parameter to be constrained to the keys of a previous type parameter.
//It is also the only way to specify the key of a generic type
//extends T means "must look like T//
//extends keyof T means "must be one of T's property names

function get<T,Key extends keyof T>(container:T,key:Key)
{
    return container[key];
};
const roles={favourite:"Fargo",others:["Almost Forgot","Burn Reading"]};

const page=get(roles,"favourite");
const biro=get(roles,"others");

console.log(page);
console.log(biro);

//////
function give<T>(container:T,key:keyof T)
{
    return container[key];
};
const roles1={favourites:"Falcon",otherss:["Almost","When"]};
const bitter=get(roles1,"favourites");
const sweet=get(roles1,"otherss");

console.log(bitter);
console.log(sweet);

//Promises//A Promise is an object that represents a value you don't have yet but expect to receive in the future.
//notice that resolve and reject are passed a function type by the promise constuct.
//setTimeout is a JavaScript function that delays the execution of another function.It accepts two main arguments.
//The call back function and the delay time in mill seconds
//The .then() method allows you to do something with the value after a Promise successfully resolves.
const resolveUnknown=new Promise((resolve)=>{
    setTimeout(()=>resolve("Done"),1000);
});
console.log(resolveUnknown);

const resolveKnown=new Promise<string>((resolve)=>{
    setTimeout(()=>resolve("Done"),1000);
});
console.log(resolveKnown);

//.then(). it returns a new promise
const textEventually=new Promise<string>((resolve)=>{
    setTimeout(()=>resolve("Hello"),2000);
});

const stringEventually=textEventually.then((value)=>console.log(value));
console.log(stringEventually);

//console.log(value.length)	,Prints 5
//return value.length Returns 5, doesn't print.
//return value.length followed by another .then(),lets the next .then() receive 5
const lengthEventually=textEventually.then((value)=>{return value.length});
lengthEventually.then((length)=>console.log(length));

//Async Functions//
//An async function is a function that can perform operations that take some time to complete without blocking the rest of your program.
//Any function declared in JavaScript with the async keyword returns a Promise
//Put the word async in front of a function, and it automatically returns a Promise.
//Whatever you return inside gets wrapped in one for you.
async function lengthAfterSecond(text:string)
{
    await new Promise((resolve)=>{
        setTimeout(resolve,1000);
    });
    return text.length
};
async function lengthImme(text:string)
{
    return text.length;
};

async function givesPromise():Promise<string>
{
    return "Done";
};

async function giveString()
{
    return "Done";
};

