let ensemble1 = [3, 1, 7, 9];
let ensemble2 = [2, 4, 1, 9, 3];

let n1 = ensemble1.length;
let n2 = ensemble2.length;
let somme = 0;
let trouve;

for (let i = 0; i < n1; i++) {
    trouve = false;

    for (let j = 0; j < n2; j++) {
        if (ensemble1[i] === ensemble2[j]) {
            trouve = true;
        }
    }

    if (trouve === false) {
        somme = somme + ensemble1[i];
    }
}

for (let i = 0; i < n2; i++) {
    trouve = false;

    for (let j = 0; j < n1; j++) {
        if (ensemble2[i] === ensemble1[j]) {
            trouve = true;
        }
    }

    if (trouve === false) {
        somme = somme + ensemble2[i];
    }
}

console.log("Résultat :", somme);