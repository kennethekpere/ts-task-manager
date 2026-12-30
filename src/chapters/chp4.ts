export{}
//////////////////////OBJECTS/////////////////////////////////
const poet={born:1935,name:"Mary"};
poet.born;
//or
poet['born'];
console.log(poet.born);

////////////////////////////////////////////

let poetlater:{born:number;name:string};
poetlater={born:1935,name:"Mary"};

////////////////////Aliased object types//////////
type writer={born:number;name:string};

let poetwriter:writer;
poetwriter={born:1976,name:"Mark"};

////////////////////////////////////////////////

type firstname={first:string};
type secondname={second:string};

const hasboth={first:"kelly",second:"Jane"};

let Firstname:firstname=hasboth;
let Secondname:secondname=hasboth;

///////////////////////////////////////////////

type FirstandLastnames={one:string;two:string};

const getThem:FirstandLastnames={one:"pat",two:"Cane"};////////note getThem is a variable

//const getone:FirstandLastnames={one:"gerald"};

///////////////Nested Object Types//////////////////////////////

type poem={
    author: {
        firstname:string;
        secondname:string
    };
    name:string;
}

const poemMatch:poem={
    author:{firstname:"Ken",secondname:"Ada"},
    name:"Walda"
}

//const poemMismatch:poem={
   // author:{name:"Kenji",},
    //name:"kate"}

////An easier way to do this////
type Author={firstname:string;secondname:string};

type poem1={
    author:Author;
    name:string
};
const poemMan:poem1={
    author:{firstname:"steven",secondname:"Gala"},
    name:"Killua"
}

////////////////////////optional properties////////////////////////////
type Book={author?:string;pages:number};

const ok:Book={
    author:"Jack griff",
    pages:309
}

const checker:Book={
    pages:409
}

/////////////////////////Unions of object types//////////////
type poemWithpages={name:string;pages:number};
type poemWithrhymes={name:string;rhymes:boolean};

type poems=poemWithpages|poemWithrhymes;

const poems1:poems=Math.random()>0.5
    ?{name:"The double sword",pages:12}
    :{name:"The old house",rhymes:true};

poems1.name;
//poems1.pages;
//poems1.rhymes;

if("pages" in poems1)
{
    poems1.pages;
}
else
{
    poems1.rhymes;
}

//////////////////////Discriminated Unions/////////////
type POEMWITHPAGES={name:string;pages:number;type:'pages'};
type POEMWITHRHYMES={name:string;rhymes:boolean;type:'rhymes'};

type POEM=POEMWITHPAGES|POEMWITHRHYMES;

const POEMS:POEM=Math.random()>0.5
    ?{name:"The Double Image",pages:7,type:'pages'}
    :{name:"Her Kind",rhymes:true,type:'rhymes'};

if(POEMS.type=='pages')
{
    console.log(`It got pages:${POEMS.pages}`);
}
else
{
    console.log(`It got rhymes: ${POEMS.rhymes}`);
}
POEMS.type;

///////////////Intersection types
type Artwork = {genre: string;name: string};
type Writing = {pages: number;name: string};

type WrtittenArt=Artwork & Writing;




type ShortPoem = { author: string } & 
({ kigo: string; type: "haiku"; }|{ meter: number; type: "villanelle"; });

const morningGlory: ShortPoem = 
    { author: "Fukuda Chiyo-ni",
    kigo: "Morning Glory",
    type: "haiku"
    };


    