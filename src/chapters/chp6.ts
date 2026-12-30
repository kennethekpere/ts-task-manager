export{}
/////////////////////////////Arrays////////
const warriors=["Ken","Cane"];
warriors.push("kate");
console.log(warriors);
//////////////////////////////////////////
let arrayofnumbers:number[];
arrayofnumbers=[4,5,6,7,8];

//////////////////Union-Type Arrays/////////////////////
// Type is either a string or an array of numbers
let stringOrArrayOfNumbers: string | number[];

// Type is an array of elements that are each either string or number
let arrayOfStringOrNumbers: (string|number)[];

let values=[];

values.push("jane");
values[1]=0;
console.log(values);

///////////////////Multidimensional Arrays////////////////////
////A 2D array, or an array of arrays, will have two “[]”s:
let arrayofnum:number[][];
arrayofnum=[
    [2,3,4],
    [5,6,7],
    [8,9,6],
];
/////////////////

//function withElements(elements:string[])
{
   // console.log(elements[9001].length);
}
//withElements(["Its","Ok"]);

//////////////////////////Spreads and Rests//////
//////Spreads:Arrays can be joined together using the   spread operator. 
const soldiers=["Harry","Conrad","Billy"];
const soldierages=[12,34,56];
const conjured=[...soldiers,...soldierages];

/////////Spreading Rest Parameters//////////
function logWarriors(greeting:string, ...names:string[])
{
    for(const name of names)
    {
        console.log(`${greeting},${name}`);
    }
}
const warlords=["Luffy","Jack","Goku"];
logWarriors("Hello",...warlords);

////Tuples////////
let yearandwar:[number,string];
yearandwar=[530,"Tommy"];

////////////Tuples as rest parameters/////////////
function logPair(name: string, value: number) 
{ 
    console.log(`${name} has ${value}`);
}
const pairTupleCorrect: [string, number]=["Amage",13];
logPair(...pairTupleCorrect);

////////////////////Tuple Inferences///////////
function firstsir(input:string)
{
    return [input[0],input.length];
}
const [firstchar,size]=firstsir("Gambit");
console.log(firstchar,size);

//////////////////////////////////////Explicit tuple types//
// Return type: [string, number]
function firstCharAndSizeExplicit(input: string): [string, number] {
    return [input[0], input.length];
}

// firstChar type: string
// size type: number
const [firstChar, size1] = firstCharAndSizeExplicit("Hello");

console.log(firstChar); // H
console.log(size1);      // 5
///or without destructuring
const result = firstCharAndSizeExplicit("Hello");
const firstChar = result[0];
const size1 = result[1];

console.log(firstChar); // H
console.log(size1);      // 5


///////////Const asserted tuples//////
///If one is placed after an array literal, 
// it will indicate that the array should be treated as a read- only tuple:
const unionarray=[1155,"Tomoe"];
const readonlytuple=[1155,"Tomoe"] as const;