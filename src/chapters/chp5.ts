export{}
/////////////sing is the function,song is the parameter.//////////////////
///number of parameter must be = number of argument passed
/////Parameter refers to a function’s declaration of what it expects to receive as an argument.
////Argument refers to a value provided to a parameter in a function call.

function sing(song:string)
{
    console.log(`Singing: ${song}`);
}
sing("Your Love");

function singtwo(first:string,second:string)
{
    console.log(`${first}/${second}`);
}
singtwo("Passion","SOS");

/////Optional Parameters//////
function announceSong(song:string,singer?:string)
{
    console.log(`Song:${song}`);
    if(singer)
    {
        console.log(`Singer: ${singer}`);
    }
}
announceSong("Sinful Passion");
announceSong("Greenleaves",undefined);
announceSong("Screaming","Dimash");
//////////////////////////////////////////////

function announceSongBy(song:string,singer:string|undefined)
{

}

announceSongBy("Greenleaves",undefined);
announceSongBy("SOS","Dimash");

///////////////////Default Parameters//////

function rateSong(song:string,rating=0)
{
    console.log(`${song} gets ${rating}/5 stars!`);
}
rateSong("Photograph");
rateSong("fire to the rain",5);
rateSong("fire to the rain",undefined);

////////Rest Parameters///////. It allows a function to accept an indefinite number of arguments 
// and group them into a single typed array
function singAllTheSongs(singer:string, ...songs:string[])
{
    for(const song of songs)
    {
        console.log(`${song}, by ${singer}`);
    }
}

singAllTheSongs("Alicia keys");
singAllTheSongs("Dimash","SOS","Love is like a dream");

//////////Return Types/////////////////////////
function singSongs(songs:string[])
{
    for(const song of songs)
    {
        console.log(`${song}`);
    }
    return songs.length;

}
singSongs(["SOS","Fire","Love is a Dream"]);///must pass an array its not like rest parameters


function getSongAt(songs:string[],index:number)
{
    return index<songs.length
    ?songs[index]
    :undefined;
}
const myplaylists=["SongA","SongB","SongC"];

console.log(getSongAt(myplaylists,1));
console.log(getSongAt(myplaylists,5));

///////Explicit Return Types/////////
///////////////Function can be written in different ways////////
function add(a:number,b:number):number
{
    return a+b;
}

console.log(add(1,2));

/////////or////////////////

const adder=(a:number,b:number):number => a+b;
console.log(adder(2,6));
//const multiply = creates a variable named multiply that holds the function. Because it’s const, the name can’t be reassigned.
//(a: number, b: number) is the parameter list. The function takes two inputs, a and b, and each must be a number.
//: number right after the ) is the return type. It says “this function gives back a number.”
//=> is the arrow, which separates the inputs from the body. You can read it as “produces.”
//a * b is the body. With an arrow function written this way, whatever the body evaluates to is returned automatically, with no return keyword needed.

function getSongDate(song:string):Date|undefined
{
    switch(song)
    {
        case "Strange fruit":
            return new Date();

        case "Green Leaves":
            return undefined;

        default:
            return undefined;
        
    }
}
console.log(getSongDate("Strange fruit"));
//A switch checks one value against a list of possible matches and runs the code for the first one that fits.
//  It’s an alternative to a long chain of if/else if.


////////////Function Types////////////////////
////JavaScript allows us to pass functions around as values./////
/////Function type syntax looks similar to an arrow function, but with a type instead of the body.///
let nothingingiveString:()=>string;

let inputandoutput: (songs:string[],count?:number)=> number;

/////////////////////////////////
///In plain words, runOnSongs says: “Give me a function that turns a number into a string. 
//I’ll count 0, 1, 2, call your function with each number, and print what it returns.”
const songs=["Juice","Shake it off","What is up"];

function runOnSongs(picker:(index:number)=>string)
{
    for(let i=0;i<songs.length;i+=1)
    {
        console.log(picker(i));
    }
}

function getsongat(index:number)//the function is this guy and its the argument given to runOnsongs
{
    return `${songs[index]}`;
}

runOnSongs(getsongat);


//////////////
const songsfr = ["Call Me", "Jolene", "The Chain"];

songs.forEach((song,index)=>{console.log(`${song} is at ${index}`)});

/////////Function Type Aliases/////////
type StringToNumber=(input:string)=>number;
let stringTonumber:StringToNumber;
stringTonumber=(input)=>input.length;

////////////Void Returns////////////
let songLogger:(song:string)=>void;
songLogger=(song)=>{console.log(`${song}`)};
songLogger("Heart of glass");

/////////////////////////////
const records:string[]=[];

function saveRecords(newRecords:string[])
{
    newRecords.forEach(record=>records.push(record));
}
saveRecords(["21","Come over","The bodyguard"]);