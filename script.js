alert("Bienvenue dans le jeu !");

// const firstName = prompt("Comment t'appelles-tu ?");

// alert(`Bonjour ${firstName} !`);


// const answer = prompt("Quel âge as-tu ?");
// console.log(typeof answer); 

// const age = Number(answer);
// console.log(typeof age);

// const age = Number(prompt("Quel âge as-tu ?"));


console.log("Juste prix prêt !");


// Partie B : préparer la partie

let playerName;
let proposedPrice;

playerName =prompt("Ton prénom ?");

alert(`Bienvenue ${playerName} ! Trouve le prix entre 1 et 100.`);

const rightPrice = Math.ceil(Math.random() * 100);
console.log(rightPrice);

// proposedPrice = Number(prompt("Ton prix ? (entre 1 et 100)"));
// console.log(typeof(proposedPrice));


//  Partie C : comparer
// if (proposedPrice < rightPrice) {
//     alert("C'est plus !")
// } else if (rightPrice < proposedPrice) {
//     alert("C'est moins !")
// } else {
//     alert("Trouvé !")
// }

// Partie D : jouer jusqu'à trouver 
proposedPrice = 0;

// Pour aller plus loin
let tryCount = 0;

while (proposedPrice !== rightPrice) {
    proposedPrice = Number(prompt("Ton prix ? (entre 1 et 100)"));
    tryCount++
    if (proposedPrice < rightPrice) {
    alert("C'est plus !")
} else if (rightPrice < proposedPrice) {
    alert("C'est moins !")
} 
}

alert(`Bravo ${playerName}, tu as trouvé ${rightPrice} en ${tryCount} essais !`)

