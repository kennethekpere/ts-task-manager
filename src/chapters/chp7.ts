export{}
///////////Interfaces/////////
//Here is a quick recap of the syntax 
// for how an aliased object type would describe an object with a born: number and name: string :
type poem={born:number;name:string};

//Here is the equivalent syntax for an interface:
interface poet{born:number;name:string}

//Optional Properties
interface Book
{
    author?:string;
    pages:number
};

const ok:Book={author:"Colins",pages:123};
console.log(ok.author);

//Read-Only Properties
interface Page{readonly text:string};

function read(page:Page)
{
    console.log(page.text);

}

/////Functions and Methods///
interface hasBothFunc
{
    property:()=>string,
    method():string
}
const hasBoth:hasBothFunc={
    property:()=>"Pepper",
    method()
    {
        return "Garlic";
    }
}
hasBoth.property();
hasBoth.method();

///Call Signatures///
//A call signature looks similar to a function type, but with a : colon instead of an => arrow.
//=> seperates the input from return type
//: specify the return type 
type FunctionAlias=(input:string)=>number;

interface Callsign
{
    (input:string):number;
}
const typedFuncAl:FunctionAlias=(input)=>{return input.length};
const typedCallsign:Callsign=(input)=>{return input.length};

console.log(typedFuncAl("Hello"));
console.log(typedCallsign("World"));

///////
interface FunctionWithCount
{
    count:number;
    ():void
};
let hascallcount:FunctionWithCount;

function KeepTrack()
{
    KeepTrack.count +=1;
    console.log(`I have been called ${KeepTrack.count} times`);
};
KeepTrack.count=0;// adds a property(not parameter) to the existing function

hascallcount=KeepTrack;

KeepTrack();
KeepTrack();

/////Index Signatures////
//It tells TypeScript An object can have any property name of a particular key type, 
// but the values must follow a particular type
//Syntax
interface Example
    {
        [key: string]: number;//Allows any string property(key) name.Every property's value must always be a number.
    }

interface Wordcount
{
    [i:string]:number;
};
const counts:Wordcount={};//empty object
counts.apple=0;
counts.banana=1;

//Interface Extensions//
interface Writing
{
    titles:string;
};

interface Novella extends Writing
{
    pages:number;
};

let myNovella:Novella={
    pages:356,
    titles:"The River"
};

//Extending Multiple Interfaces//
interface GivesNumber
{
    giveNumber():number;
};
interface GivesString
{
    giveString():string;
};
interface GivesBoth extends GivesNumber,GivesString
{
    giveBoth():number|string;
};

function UseAll(instance:GivesBoth)
{
    instance.giveBoth();
    instance.giveNumber();
    instance.giveString();
};

//Interface Merging//
//Interface merging means if two interfaces are declared in the same scope with the same name,
//they’ll join into one bigger interface under that name with all declared fields.
interface Merged
{
    fromFirst:string;
};

interface Merged
{
    fromSecond:number;
};

let Corner:Merged={
    fromFirst:"Interstella",
    fromSecond:42423
};

