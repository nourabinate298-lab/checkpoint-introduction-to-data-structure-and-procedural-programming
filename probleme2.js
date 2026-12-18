// Procédure dot_product : le résultat est mis dans un objet (par référence)
function dot_product_procedure(v1, v2, resultat) {
    resultat.ps = 0;
    for (let i = 0; i < v1.length; i++) {
        resultat.ps = resultat.ps + v1[i] * v2[i];
    }
}

// Fonction dot_product : elle retourne le résultat
function dot_product(v1, v2) {
    let ps = 0;
    for (let i = 0; i < v1.length; i++) {
        ps = ps + v1[i] * v2[i];
    }
    return ps;
}

// Plusieurs couples de vecteurs à tester
let couples = [
    [[1, 0], [0, 1]],
    [[1, 2], [3, 4]],
    [[2, -1], [1, 2]]
];

for (let k = 0; k < couples.length; k++) {
    let v1 = couples[k][0];
    let v2 = couples[k][1];

    let resultat = { ps: 0 };
    dot_product_procedure(v1, v2, resultat);

    // Version fonction : let ps = dot_product(v1, v2);

    if (resultat.ps === 0) {
        console.log("Couple " + (k + 1) + " : orthogonaux");
    } else {
        console.log("Couple " + (k + 1) + " : non orthogonaux");
    }
}