export {};
const age=20;
const result=age>=18 ? "adult":"child";
console.log(result)

//////////////////////////////

const years=20;
let grab;
if(years>=18)
{
    grab="adult"
}
else{
    grab="child"
}
console.log(grab)
//or
grab=years>=18
?"adult":"child";
console.log(grab);

////////////////////////////

let thinker:string|null=null;
if(Math.random()>0.5)
{
    thinker="Yes, it is...";
}
console.log(thinker);

/////////////////////////////////

let physicist=Math.random()>0.5
?"Marie":84;
physicist.toString();
//physicist.toUpper();
//physicist.toFixed();

////////////////////////////

let research=Math.random()>0.5
?"rose":51;
if(typeof research==="string")
{
    console.log(research.toUpperCase());
}
/////////////////////////////////

const phil="Hypatia"; //Literal types
let Mathman="Hypatia";

/////////////////////////////////////

let lifespan:number|"ongoing"|"uncertain";//IT HAS PRIMITIVE AND LITERAL TYPES
lifespan=89;
lifespan="ongoing";
lifespan=true;
//Primitive types -number,string,null,boolean,null,undefined.
//Lietral types -can be a string like Hypatia

///////////////////////////////////////////

let specificallyAda:"Ada";
specificallyAda="Ada";
specificallyAda="Bryon";

let someString= "";
specificallyAda=someString;

someString=":)";

/////////////////////////////////////////////

let Generalist= Math.random()>0.5
    ? "Barbara":undefined;

if(Generalist)
{
    Generalist.toUpperCase();
}

Generalist.toUpperCase();
Generalist && Generalist.toUpperCase();

/////////////////////////////////////

let Mathguy:string;
Mathguy.length;

Mathguy="Mark";
Mathguy.length;

let Mathgirl:string|undefined;
Mathgirl?.length;// Safe: evaluates to number | undefined, no error
Mathgirl.length;// Error: Object is possibly 'undefined'

Mathgirl="jane";
Mathgirl.length;

/////////////////////////////////////////////////////////////Type Aliases

type rawData=boolean|number|string|null|undefined;

let raw1:rawData;
let raw2:rawData;
////////////////////////////////////////

type id=number|string;

type idnew=id|null|undefined;

type you=me|null|undefined;
type me=string|number;









