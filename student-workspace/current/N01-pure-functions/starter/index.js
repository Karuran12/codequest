/**
 * CodeQuest 2.3 - N01 Pure Functions
 * 
 * Mission: Implémenter 3 fonctions pures sans effets de bord
 * 
 * Règles des fonctions pures:
 * 1. Même entrée → Même sortie (déterministe)
 * 2. Aucun effet de bord (pas de console.log, mutations, etc.)
 */

/**
 * Additionne deux nombres
 * @param {number} a - Premier nombre
 * @param {number} b - Deuxième nombre  
 * @returns {number} - Somme de a et b
 */
function add(a, b) {
  // TODO: Retourner la somme de a et b
  return a + b;
  // Cette commande sert à retourner la somme de a et b
}

/**
 * Vérifie si un nombre est pair
 * @param {number} n - Nombre à tester
 * @returns {boolean} - true si pair, false si impair
 */
function isEven(n) {
  // TODO: Retourner true si n est pair, false sinon
  // Indice: utilisez l'opérateur modulo (%)
  return n % 2 === 0;
  //Cette commande sert à vérifier si n est pair ou impair
}

/**
 * Calcule la somme de tous les éléments d'un tableau
 * @param {number[]} arr - Tableau de nombres
 * @returns {number} - Somme de tous les éléments
 */
function sum(arr) {
  // TODO: Retourner la somme de tous les éléments du tableau
  // Indice: vous pouvez utiliser une boucle ou une méthode tableau
  return arr.reduce((acc, val) => acc + val, 0);
  //Cette commande sert à retourner la somme de tous les éléments du tableau
}

/**
 * ==========================
 * SUPPLÉMENT: 20 Défis Pures
 * ==========================
 * Ajoutez des implémentations SANS effets de bord.
 * Groupés par difficulté: 5 simples, 5 faciles, 5 moyens, 5 complexes.
 * Conservez les fonctions pures: même entrée → même sortie, pas d'I/O.
 */

// Simples (compléter pour atteindre 5 simples avec add/isEven/sum)
/**
 * Retourne l'opposé arithmétique
 */
function negate(n) {
  // TODO: Retourner -n
  return -n;
  //Cette commande sert à retourner l'opposé arithmétique de n
}

/**
 * Retourne le maximum de deux nombres
 */
function maxOfTwo(a, b) {
  // TODO: Retourner a si a >= b sinon b
  return a >= b ? a : b;
  //Cette commande sert à retourner le maximum de deux nombres a et b
}

// Faciles (5)
/**
 * Contraint n dans l'intervalle [min, max]
 */
function clamp(n, min, max) {
  // TODO: Retourner min si n < min, max si n > max, sinon n
  return n < min ? min : n > max ? max : n;
  //Cette commande sert à contraindre n dans l'intervalle [min, max]
}

/**
 * Moyenne arithmétique d'un tableau de nombres
 */
function average(arr) {
  // TODO: Utiliser sum(arr) / arr.length (gérer arr vide → NaN ou 0)
  return arr.length === 0 ? 0 : sum(arr) / arr.length;
  //Cette commande sert à calculer la moyenne arithmétique d'un tableau de nombres
}

/**
 * Compte le nombre d'occurrences de value dans arr
 */
function countOccurrences(arr, value) {
  // TODO: Itérer et compter strictement === value
  return arr.reduce((count, val) => (val === value ? count + 1 : count), 0);
  //Cette commande sert à compter le nombre d'occurrences de value dans arr
}

/**
 * Vérifie si une chaîne est un palindrome (insensible à la casse/espaces)
 */
function isPalindrome(str) {
  // TODO: Normaliser (lowercase, retirer espaces) puis comparer avec renversé
  const normalized = str.toLowerCase().replace(/\s+/g, '');
  const reversed = normalized.split('').reverse().join('');
  return normalized === reversed;
  //Cette commande sert à vérifier si une chaîne est un palindrome
}

/**
 * Somme des valeurs uniques d'un tableau de nombres
 */
function sumUnique(arr) {
  // TODO: Éliminer doublons puis sommer
  const uniqueValues = Array.from(new Set(arr));
  return sum(uniqueValues);
  //Cette commande sert à calculer la somme des valeurs uniques d'un tableau de nombres
}

// Moyens (5)
/**
 * Supprime les doublons en conservant l'ordre initial
 */
function unique(arr) {
  // TODO: Retourner un nouveau tableau sans doublons
  return Array.from(new Set(arr));
  //Cette commande sert à supprimer les doublons en conservant l'ordre initial
}

/**
 * Retourne un nouvel objet avec uniquement les clés listées
 */
function pick(object, keys) {
  // TODO: Construire un nouvel objet { k: object[k] } pour chaque k présent
  const result = {};
  keys.forEach(key => {
    if (key in object) {
      result[key] = object[key];
    }
  });
  return result;
  //Cette commande sert à retourner un nouvel objet avec uniquement les clés listées
}

/**
 * Retourne un nouvel objet sans les clés listées
 */
function omit(object, keys) {
  // TODO: Construire un nouvel objet en excluant keys
  const result = {};
  Object.keys(object).forEach(key => {
    if (!keys.includes(key)) {
      result[key] = object[key];
    }
  });
  return result;
  //Cette commande sert à retourner un nouvel objet sans les clés listées
}

/**
 * Compose deux fonctions f∘g: x → f(g(x))
 */
function compose2(f, g) {
  // TODO: Retourner une fonction (x) => f(g(x))
  return function(x) {
    return f(g(x));
  };
  //Cette commande sert à composer deux fonctions f et g
}

/**
 * Normalise une chaîne en kebab-case (lettres minuscules, mots séparés par '-')
 */
function toKebabCase(str) {
  // TODO: Remplacer espaces/underscores par '-', baisser la casse, compacter multiples '-'
  return str
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-');
  //Cette commande sert à normaliser une chaîne en kebab-case
}

// Complexes (5)
/**
 * Tri rapide (quicksort) pur: retourne un nouveau tableau trié (ascendant)
 */
function quickSort(arr) {
  // TODO: Implémenter quicksort sans muter arr
  if (arr.length <= 1) return arr;
    const pivot = arr[0];
    const less = arr.slice(1).filter(x => x <= pivot);
    const greater = arr.slice(1).filter(x => x > pivot);
    return [...quickSort(less), pivot, ...quickSort(greater)];
  //Cette commande sert à implémenter le tri rapide (quicksort) sans muter arr
}

/**
 * Mémoïse une fonction unaire (clé = argument JSON.stringify)
 */
function memoizeUnary(fn) {
  // TODO: Retourner une fonction avec cache interne basé sur l'argument
  const cache = {};
  return function(arg) {
    const key = JSON.stringify(arg);
    if (!(key in cache)) {
      cache[key] = fn(arg);
    }
    return cache[key];
  };
  //Cette commande sert à mémoïser une fonction unaire
}

/**
 * Test d'égalité profonde (objets/arrays primitifs)
 */
function deepEqual(a, b) {
  // TODO: Comparer récursivement types, longueurs, clés et valeurs
  if (a === b) return true;
    if (typeof a !== 'object' || typeof b !== 'object' || a == null || b == null) return false;
      const keysA = Object.keys(a);
      const keysB = Object.keys(b);
      if (keysA.length !== keysB.length) return false;
        for (let key of keysA) {
          if (!keysB.includes(key) || !deepEqual(a[key], b[key])) return false;
        }
        return true;
  //Cette commande sert à tester l'égalité profonde entre a et b
}

/**
 * Pipe de gauche à droite: pipe(f,g,h)(x) = h(g(f(x)))
 */
function pipe(...fns) {
  // TODO: Retourner une fonction qui applique successivement toutes les fns
  return function(x) {
    return fns.reduce((acc, fn) => fn(acc), x);
  };
  //Cette commande sert à créer un pipe de fonctions
}

/**
 * Découpe un tableau en morceaux de taille size
 */
function chunk(arr, size) {
  // TODO: Retourner un nouveau tableau de sous-tableaux (dernière tranche courte possible)
  const result = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));
    }
    return result;
  //Cette commande sert à découper un tableau en morceaux de taille size
}

// Export pour les tests
module.exports = {
  // existants
  add,
  isEven,
  sum,
  // simples
  negate,
  maxOfTwo,
  // faciles
  clamp,
  average,
  countOccurrences,
  isPalindrome,
  sumUnique,
  // moyens
  unique,
  pick,
  omit,
  compose2,
  toKebabCase,
  // complexes
  quickSort,
  memoizeUnary,
  deepEqual,
  pipe,
  chunk
};


