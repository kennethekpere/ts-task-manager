export{}
//Type Modifiers//

//TOP TYPES//
//any, Again
let anyValue:any;
anyValue="Genes";
anyValue=123;
console.log(anyValue);

//unknown//
//unknown is safer then any
//typescript will allow access to members on the name of type unknown is if the value type is narrowed such as using typeof
function greetComedian(name:unknown)
{
    if(typeof name==="string")
    {
        console.log(`Announcing ${name.toUpperCase()}`);
    }
    else
    {
        console.log("Well am off");
    };
};
greetComedian("Randall");

//Type Predicates//
function isNumberorString(value:unknown)
{
    return ["number","string"].includes(typeof value);//it returns true if the type of value is same as one of the guys in the array
};

function logValue(value:number|string|null|undefined)
{
    if(isNumberorString(value))
    {
       return value?.toString();
    }
    else
    {
       return "value does not exist";
    };
};

console.log(logValue("Kite"));


////The type predicate///
//WideType is the broad type the parameter accepts, such as unknown
//input is NarrowType is the special return type. It uses the parameter's own name, then the word is, then the narrower type.
//The input is NarrowType part is a promise to TypeScript: "when I return true, input really is a NarrowType
//function typepredicate(input:Widetype):input is Narrowtype
{

};

///
function isNumorStr(value:unknown):value is number|string
{
    return ["string","number"].includes(typeof value);
};

function logValues(value:number|string|null|undefined)
{
    if(isNumorStr(value))
    {
        console.log(value.toString());
    }
    else
    {
        console.log("value does not exist",value);
    };
}
logValues("Brains");
/////
interface Comedian
{
    funny:boolean;
};
interface standupComedian extends Comedian
{
    routine:string;
};

function isStandup(value:Comedian):value is standupComedian
{
    return 'routine' in value;
};

function workwithComedian(values:Comedian)
{
    if(isStandup(values))
    {
        console.log(values.routine);
    };
};

const joker:standupComedian={funny:true,routine:"Knock Knock"};
workwithComedian(joker);

//Type Operators
//keyof
interface Ratings
{
    audience:number;
    critic:number;
};

function getcount(rating:Ratings,key:keyof Ratings)
{
    return rating[key];
};
const rate:Ratings={audience:66,critic:84};
console.log(getcount(rate,"audience"));

//typeof
const original={medium:"movie",title:"Hulk"};

let adaptation:typeof original

if(Math.random()>0.5)
{
    adaptation={...original,medium:"play"};//...original creates a new object by coping the object from original with same members and assign it to adaptation while also changing one of its member value
}
else
{
    adaptation={...original,medium:"pause"};
};
console.log(adaptation);

//keyof typeof//
//typeof retrieves the type of a value, and keyof retrieves the allowed keys on a type
const ratings={imdb:2.3,meta:3.4};

function logRating(key:keyof typeof ratings)
{
    console.log(ratings[key]);
};

logRating("imdb");

//Type Assertions
//const rawData=`["grace","Frank]`;
//const onet=JSON.parse(rawData);

//const two=JSON.parse(rawData) as string[];
//const three=JSON.parse(rawData) as [string,string];
//const four=JSON.parse(rawData) as ["grace","Frank"];

//Asserting Caught Error Types
//try
{
    // (code that may throw an error)
}
//catch(error)
{
    //console.warn("Oh no!",(error as Error).message);
};

//Non-Null Assertions//
//the ! non-null assertion asserts that the type is not null or undefined 
let maybedate=Math.random()>0.5 ?undefined:new Date();

const gun=maybedate as Date;
const fire=maybedate!
//
const seasoncount=new Map([["Love",6],["Kill",5]]);
const maybevalue=seasoncount.get("Love")!;
console.log(maybevalue.toPrecision());

//Const Assertions//
//Literals to Primitives//
interface Joke
{
    quote:string;
    style:"story"|"one-liner";
};

function tellJoke(joke:Joke)
{
    if(joke.style==="one-liner")
    {
        console.log(joke.quote);
    }
    else
    {
        console.log(joke.quote.split("\n"));
    };
}

const narrowJoke={quote:"no time to Die",style:"one-liner" as const};//infer the exact literal type "one-liner" instead of the broader primitive type string.
tellJoke(narrowJoke);

//Read-Only Objects//
function descripePreference(preference:"maybe"|"no"|"yes"):string
{
    switch(preference)
    {
        case "maybe":
            return "I suppose";
        case "no":
            return "No thanks";
        case "yes":
            return "Yes please";
    };
};
const preferenceReadonly={movie:"maybe",standup:"yes"}as const;
descripePreference(preferenceReadonly.movie);
// its member values are literals and not allowed to be modified//
//as const makes the values become literal types.
//The properties become readonly meaning they can not be modified