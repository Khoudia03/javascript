function inverserChaine(chaine) {
    return chaine.split('').reverse().join('');
}
//Exemple
console.log(inverserChaine("salut"));


function compterCaracteres(str) {
    return str.length;
}
//Exemple
console.log(compterCaracteres("recharger"));


function majusculeMots(phrase) {
    return phrase.split(' ').map(mot => {
        if (mot.length === 0) return '';
        return mot.charAt(0).toUpperCase() + mot.slice(1).toLowerCase();
    }).join(' ');
}
//Exemple
console.log(majusculeMots("bonjour tout le monde"));


function trouverMinMax(arr) {
    let min = Math.min(...arr);
    let max = Math.max(...arr);
    return [min, max];
}
//Exemple
console.log (trouverMinMax([1, 5, 2, 8, 3]));



function sommeTableau(tableau) {
    return tableau.reduce((accumulateur, valeurCourante) => accumulateur + valeurCourante, 0);
}
//Exemple
console.log(sommeTableau([1, 2, 3, 4, 5, 6]));



function filtrerTableau(tableau, condition) {
    return tableau.filter(condition);
}
//Exemple (filtrer les nombres pairs) :
console.log(filtrerTableau([1, 2, 3, 4, 5, 6, 7], nombre => nombre % 2 === 0));



function factorielle(n) {
    if (n < 0) {
      return undefined; // La factorielle n'est pas définie pour les nombres négatifs
      }

    if (n === 0 || n === 1) { 
       return 1;
    }
    let resultat = 1;
    for (let i = 2; i <= n; i++) {
        resultat *= i;
    }
    return resultat;
}
//Exemple
console.log(factorielle(5));



