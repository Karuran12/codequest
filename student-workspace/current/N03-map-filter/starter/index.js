/**
 * CodeQuest 2.3 - N03 Map/Filter Pipeline
 */

/**
 * Double tous les nombres d'un tableau
 */
function doubleNumbers(numbers) {
  // TODO: Utiliser .map() pour doubler
  return numbers.map(n => n * 2);
  // Cette commande sert à doubler chaque nombre dans le tableau "numbers"
}

/**
 * Filtre les nombres pairs
 */
function filterEven(numbers) {
  // TODO: Utiliser .filter() avec isEven
  return numbers.filter(n => n % 2 === 0);
  // Cette commande sert à filtrer les nombres pairs du tableau "numbers"
}

/**
 * Pipeline: garde les pairs et les double
 */
function evenDoubled(numbers) {
  // TODO: Chaîner .filter().map()
  return numbers.filter(n => n % 2 === 0).map(n => n * 2);
  // Cette commande sert à filtrer les nombres pairs et à les doubler dans le tableau "numbers"
}

/**
 * Supplément: 20 défis (map/filter pipelines)
 */

// Simples
function squareNumbers(numbers) {
  // TODO: numbers.map(n => n*n)
  return numbers.map(n => n * n);
  // Cette commande sert à élever au carré chaque nombre dans le tableau "numbers"
}

function incrementAll(numbers) {
  // TODO: numbers.map(n => n+1)
  return numbers.map(n => n + 1);
  // Cette commande sert à incrémenter chaque nombre dans le tableau "numbers" de 1
}

function onlyPositive(numbers) {
  // TODO: numbers.filter(n => n > 0)
  return numbers.filter(n => n > 0);
  // Cette commande sert à filtrer les nombres positifs dans le tableau "numbers"
}

function onlyStrings(values) {
  // TODO: values.filter(v => typeof v === 'string')
  return values.filter(v => typeof v === 'string');
  // Cette commande sert à filtrer les chaînes de caractères dans le tableau "values"
}

function lengths(strings) {
  // TODO: strings.map(s => s.length)
  return strings.map(s => s.length);
  // Cette commande sert à obtenir la longueur de chaque chaîne dans le tableau "strings"
}

// Faciles
function squareOdds(numbers) {
  // TODO: numbers.filter(n=>n%2!==0).map(n=>n*n)
  return numbers.filter(n => n % 2 !== 0).map(n => n * n);
  // Cette commande sert à filtrer les nombres impairs et à les élever au carré dans le tableau "numbers"
}

function compact(values) {
  // TODO: Retirer valeurs falsy: v => Boolean(v)
  return values.filter(v => Boolean(v));
  // Cette commande sert à filtrer les valeurs falsy (false, 0, "", null, undefined, NaN) dans le tableau "values"
}

function pluck(list, key) {
  // TODO: list.map(o => o[key])
  return list.map(o => o[key]);
  // Cette commande sert à extraire la valeur associée à "key" de chaque objet dans le tableau "list"
}

function filterByKey(list, key) {
  // TODO: list.filter(o => key in o)
  return list.filter(o => key in o);
  // Cette commande sert à filtrer les objets dans le tableau "list" qui contiennent la clé "key"
}

function tagEvenOdd(numbers) {
  // TODO: numbers.map(n => ({ n, type: n%2===0?'even':'odd' }))
  return numbers.map(n => ({ n, type: n % 2 === 0 ? 'even' : 'odd' }));
  // Cette commande sert à créer un tableau d'objets où chaque objet contient le nombre "n" et son type ("even" ou "odd") dans le tableau "numbers"
}

// Moyens
function normalizeEmails(users) {
  // TODO: users.map(u=>({...u, email:u.email.toLowerCase().trim()}))
  return users.map(u => ({ ...u, email: u.email.toLowerCase().trim() }));
  // Cette commande sert à normaliser les adresses e-mail des utilisateurs dans le tableau "users" en les convertissant en minuscules et en supprimant les espaces inutiles
}

function uniqueById(list) {
  // TODO: Filtrer doublons par id en conservant le premier
  const seen = new Set();
  return list.filter(item => {
    if (seen.has(item.id)) {
      return false;
    } else {
      seen.add(item.id);
      return true;
    }
  });
  // Cette commande sert à filtrer les objets dans le tableau "list" pour ne conserver que les premiers objets avec des identifiants uniques
}

function topNByScore(list, n) {
  // TODO: Trier copie par score desc puis prendre n premiers (utiliser map/filter uniquement si possible)
  return list
    .slice() // Crée une copie pour ne pas muter l'original
    .sort((a, b) => b.score - a.score) // Trie par score décroissant
    .slice(0, n); // Prend les n premiers
  // Cette commande sert à obtenir les "n" objets avec les scores les plus élevés dans le tableau "list"
}

function pipelineNormalize(numbers) {
  // TODO: Retirer NaN/undefined, convertir strings → number, puis doubler
  return numbers
    .filter(n => n !== undefined && n !== null && !isNaN(n)) // Retire NaN et undefined
    .map(n => (typeof n === 'string' ? parseFloat(n) : n)) // Convertit les strings en nombres
    .map(n => n * 2); // Double les nombres
  // Cette commande sert à normaliser un tableau de nombres en retirant les valeurs invalides, en convertissant les chaînes en nombres, puis en doublant chaque nombre
}

function annotateRank(list) {
  // TODO: Mappper vers { ...item, rank: index+1 } après pré-tri par score desc
  return list
    .slice() // Crée une copie pour ne pas muter l'original
    .sort((a, b) => b.score - a.score) // Trie par score décroissant
    .map((item, index) => ({ ...item, rank: index + 1 })); // Ajoute le rang
  // Cette commande sert à annoter chaque objet dans le tableau "list" avec son rang basé sur le score, après avoir trié les objets par score décroissant
}

// Complexes
function wordFrequencies(words) {
  // TODO: Compter fréquences via map/filter (sans reduce) en combinant structures
  const freqMap = new Map();
  words.forEach(word => {
    freqMap.set(word, (freqMap.get(word) || 0) + 1);
  });
  return Array.from(freqMap, ([word, count]) => ({ word, count }));
  // Cette commande sert à compter la fréquence de chaque mot dans le tableau "words" et à retourner un tableau d'objets contenant chaque mot et son nombre d'occurrences
}

function windowedMax(numbers, k) {
  // TODO: Pour chaque i, max de numbers[i..i+k-1] (ébauche avec map)
  return numbers.map((_, i) => {
    const window = numbers.slice(i, i + k);
    return Math.max(...window);
  });
  // Cette commande sert à calculer le maximum dans chaque fenêtre glissante de taille "k" dans le tableau "numbers"
}

function zipMap(a, b) {
  // TODO: Associer éléments par index → [{ a:a0, b:b0 }, ...]
  const length = Math.min(a.length, b.length);
  return Array.from({ length }, (_, i) => ({ a: a[i], b: b[i] }));
  // Cette commande sert à associer les éléments des tableaux "a" et "b" par index dans un tableau d'objets
}

function difference(a, b) {
  // TODO: Eléments de a non présents dans b
  const setB = new Set(b);
  return a.filter(item => !setB.has(item));
  // Cette commande sert à obtenir les éléments du tableau "a" qui ne sont pas présents dans le tableau "b"
}

function intersection(a, b) {
  // TODO: Eléments communs entre a et b
  const setB = new Set(b);
  return a.filter(item => setB.has(item));
  // Cette commande sert à obtenir les éléments communs entre les tableaux "a" et "b"
}

module.exports = {
  doubleNumbers,
  filterEven,
  evenDoubled,
  squareNumbers,
  incrementAll,
  onlyPositive,
  onlyStrings,
  lengths,
  squareOdds,
  compact,
  pluck,
  filterByKey,
  tagEvenOdd,
  normalizeEmails,
  uniqueById,
  topNByScore,
  pipelineNormalize,
  annotateRank,
  wordFrequencies,
  windowedMax,
  zipMap,
  difference,
  intersection
};


