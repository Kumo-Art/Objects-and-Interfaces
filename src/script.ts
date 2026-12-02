//---------------------------- Objects in TypeScript -------------------------

//An Object is defined by the key value pairs
//Key = name,
//Value = "Agumon"

const agumon: { name: string; level: string} = {
    name: "Agumon",
    level: "Rookie"
}




//------------------- Interfaces -------------------------

// An interface is a named description of an object.
//which properties it has and what types those properties are


type Level = "Fresh" | "In Training" | "Rookie" | "Champion";

interface Digimon {
    name: string,
    img: string,
    level: Level
}


const bakumon: Digimon = {
    name: "Bakumon",
    img: "https://digimon.shadowsmith.com/img/agumon.jpg",
    level: "Rookie"
}

console.log(bakumon.name); // Bakumon


// const gabumon: Digimon = {
//     name: "Gabumon",
//     level: "Champion"
// }
//Property `img` is missing in type `{ name: string; level: "Champion"}



const description = (digimon: Digimon): string => {
    return `${digimon.name} is a ${digimon.level}`;
}

console.log(description(bakumon));



interface tamer {
    name:string,
    partner: string,
    nickname?: string
}


const cal: tamer = {name: "Cal", partner: "Pikachu"} //This works because nickname is optional
const zionn: tamer = { name: "Zionn with two n's", partner: "Showers", nickname: "Zion with one n"}


//Optional Properties in TS can be undefined so it makes you check before altering hem


console.log(cal.nickname?.toUpperCase());
//cal.nickname is possibly undefined


cal.nickname = "CALLLLLLLLLLLLIICal";

if(cal.nickname){
    console.log(cal.nickname?.toUpperCase());
}


// ------------------- Object Arrays ------------------

//Digimon[] <---------------- is a list of digimon objects


const digimonList: Digimon[] = [
  { name: "Koromon", img: "https://digimon.shadowsmith.com/img/koromon.jpg", level: "In Training" },
  { name: "Agumon", img: "https://digimon.shadowsmith.com/img/agumon.jpg", level: "Rookie" },
  { name: "Gabumon", img: "https://digimon.shadowsmith.com/img/gabumon.jpg", level: "Rookie" },
  { name: "Greymon", img: "https://digimon.shadowsmith.com/img/greymon.jpg", level: "Champion" },
  { name: "Garurumon", img: "https://digimon.shadowsmith.com/img/garurumon.jpg", level: "Champion" },
  { name: "WarGreymon", img: "https://digimon.shadowsmith.com/img/wargreymon.jpg", level: "Champion" },
];

//Every Array Method you know knows the type of each item (element)
digimonList.forEach((digimon: Digimon) => console.log(digimon.name));


//map: Digimon[] -> string[]
const names: string[] = digimonList.map((digimon) => digimon.name);


console.log(names);

//filter: Digimon[] --> Digimon[]
const filter:Digimon[] = digimonList.filter((digimon) => digimon.level === "Rookie" );

console.log(filter);



// ------------------------ Find and Undefined --------------------------


// find() might not find anything, so it returns Digimon | undefined
const found = digimonList.find((digimon) => digimon.name === "Agumon" );

//console.log(found.level); found is possibly undefined

if(found){
    console.log(found.level);
} else{
    console.log("Not Found");
}


//---------------------- Types & Interface ----------------------------

//Interface as a shape of an object
//types for Unions