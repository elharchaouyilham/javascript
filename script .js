const nom = "ilham";
const age = 21;
const estEtudiant = true;
const note1 = 18;
const note2 = 16;

console.log(typeof nom);
console.log(typeof age);
console.log(typeof estEtudiant);
console.log(typeof note1);
console.log(typeof note2);

if (age < 18) {
    console.log("Mineur");
} else {
    console.log("Majeur");
}


const note3 = 13
let moyen = (note1 + note2 + note3) / 3
if (moyen >= 10) {
    console.log("admis");
} else {
    console.log("ajourne");
}

for (let i = 1; i <= 50; i++) {
    console.log(i);
}

function sum() {
    let a = 5
    let b = 5
    let s = a + b
    console.log(s);
}
sum();
const a = 2
const b = 1
const sumflech = () => {
    return a + b
}
console.log(sumflech())

function boucle() {
    let somme = 0
    let tab = [1, 2, 3, 4, 5, 6]
    let max = tab[0]
    for (let i = 0; i < tab.length; i++) {
        somme += tab[i];
        if (max < tab[i]) {
            max = tab[i];

        }
    }

    let moyenne = somme / tab.length;
    console.log(moyenne)
    console.log(max)

    console.log(somme)
}
boucle();

const obj = [
    { id: 1, nom: "Ilham", age: 21 },
    { id: 2, nom: "mouna", age: 20 },
    { id: 3, nom: "manal", age: 11 }
];

console.log(obj)



let filtred = obj.filter((ob) => {
    return ob.age > 18;

});
console.log(filtred)

let maped = obj.map(ob => ob.nom)

console.log(maped)

let somme =obj.reduce((acc ,ob)=>
    acc+ob.age,0);
let M=somme/obj.length
console.log(M)


const user = {
    namee: "Ilham",
    email: "ilham@gmail.com",
    agee: 21
};

const { namee, email, agee } = user;

console.log(`Name: ${namee} , Email: ${email}, Age: ${agee}`);

