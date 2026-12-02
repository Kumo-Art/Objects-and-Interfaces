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

console.log(description)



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