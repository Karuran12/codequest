/**
 * CodeQuest 2.3 - N04 Reduce & Immutability
 */

/**
 * Somme via reduce
 */
function sum(numbers) {
  // TODO: numbers.reduce((acc,n)=>acc+n, 0)
  return numbers.reduce((acc, n) => acc + n, 0);
  // Cette commande sert à retourner la somme de tous les éléments du tableau "numbers"
}

/**
 * Produit via reduce
 */
function product(numbers) {
  // TODO: numbers.reduce((acc,n)=>acc*n, 1)
  return numbers.reduce((acc, n) => acc * n, 1);
  // Cette commande sert à retourner le produit de tous les éléments du tableau "numbers"
}

/**
 * Compte occurrences d'éléments (immutabilité)
 */
function frequencyMap(values) {
  // TODO: Construire { valeur: compteur } sans muter l'accumulateur original
  return values.reduce((acc, val) => {
    return { ...acc, [val]: (acc[val] || 0) + 1 };
  }, {});
  // Cette commande sert à construire un objet où chaque clé est une valeur du tableau "values" et chaque valeur est le nombre d'occurrences de cette clé dans le tableau
}

/**
 * Concatène chaînes avec séparateur via reduce
 */
function joinWith(values, sep = ',') {
  // TODO: Implémenter join via reduce
  return values.reduce((acc, val, index) => {
    return index === 0 ? val : acc + sep + val;
  }, '');
  // Cette commande sert à concaténer toutes les chaînes du tableau "values" en une seule chaîne, séparée par le séparateur "sep"
}

/**
 * Supplément: 20 défis (Reduce / Immutabilité)
 */

// Simples
function minValue(numbers) {
  // TODO: Accumuler le minimum
  return numbers.reduce((min, n) => (n < min ? n : min), Infinity);
  // Cette commande sert à retourner la valeur minimale du tableau "numbers"
}

function maxValue(numbers) {
  // TODO: Accumuler le maximum
  return numbers.reduce((max, n) => (n > max ? n : max), -Infinity);
  // Cette commande sert à retourner la valeur maximale du tableau "numbers"
}

function countTruthy(values) {
  // TODO: Compter valeurs truthy
  return values.reduce((count, val) => (val ? count + 1 : count), 0);
  // Cette commande sert à compter le nombre de valeurs "truthy" dans le tableau "values"
}

function flattenOnce(arrays) {
  // TODO: [[1],[2,3]] → [1,2,3]
  return arrays.reduce((flat, arr) => [...flat, ...arr], []);
  // Cette commande sert à aplatir un tableau de tableaux en un seul tableau contenant tous les éléments
}

function sumBy(list, key) {
  // TODO: Somme des list[i][key]
  return list.reduce((total, item) => total + (item[key] || 0), 0);
  // Cette commande sert à retourner la somme des valeurs associées à la clé "key" dans chaque objet du tableau "list"
}

// Faciles
function groupBy(list, key) {
  // TODO: { [value]: [items] }
  return list.reduce((acc, item) => {
    const groupKey = item[key];
    return {
      ...acc,
      [groupKey]: [...(acc[groupKey] || []), item]
    };
  }, {});
  // Cette commande sert à regrouper les objets du tableau "list" en un objet où chaque clé est une valeur unique de la propriété "key" et chaque valeur est un tableau des objets correspondants
}

function unique(numbers) {
  // TODO: Retourner uniques (Set ou reduce pur)
  return Array.from(numbers.reduce((acc, n) => acc.add(n), new Set()));
  // Cette commande sert à retourner un tableau contenant uniquement les valeurs uniques du tableau "numbers"
}

function mapWithReduce(list, fn) {
  // TODO: Reproduire map via reduce (immutabilité)
  return list.reduce((acc, item) => [...acc, fn(item)], []);
  // Cette commande sert à appliquer la fonction "fn" à chaque élément du tableau "list" et à retourner un nouveau tableau contenant les résultats
}

function filterWithReduce(list, predicate) {
  // TODO: Reproduire filter via reduce
  return list.reduce((acc, item) => (predicate(item) ? [...acc, item] : acc), []);
  // Cette commande sert à filtrer les éléments du tableau "list" en utilisant la fonction "predicate" et à retourner un nouveau tableau contenant uniquement les éléments qui satisfont la condition
}

function partition(list, predicate) {
  // TODO: Retourner { pass:[], fail:[] }
  return list.reduce(
    (acc, item) => {
      if (predicate(item)) {
        return { ...acc, pass: [...acc.pass, item] };
      } else {
        return { ...acc, fail: [...acc.fail, item] };
      }
    },
    { pass: [], fail: [] }
  );
  // Cette commande sert à diviser les éléments du tableau "list" en deux groupes: ceux qui satisfont la condition définie par la fonction "predicate" et ceux qui ne la satisfont pas, et à retourner un objet contenant ces deux groupes
}

// Moyens
function compose(...fns) {
  // TODO: Réaliser composition via reduceRight
  return fns.reduceRight((f, g) => (...args) => f(g(...args)));
  // Cette commande sert à composer plusieurs fonctions en une seule fonction qui applique les fonctions de droite à gauche
}

function pipe(...fns) {
  // TODO: Réaliser pipe via reduce
  return fns.reduce((f, g) => (...args) => g(f(...args)));
  // Cette commande sert à composer plusieurs fonctions en une seule fonction qui applique les fonctions de gauche à droite
}

function dedupeStable(list) {
  // TODO: Supprimer doublons en gardant premier index
  const seen = new Set();
  return list.filter(item => {
    if (seen.has(item)) {
      return false;
    } else {
      seen.add(item);
      return true;
    }
  }
  );
  // Cette commande sert à supprimer les doublons dans le tableau "list" tout en conservant l'ordre des premiers éléments rencontrés
}

function runningSum(numbers) {
  // TODO: Retourner cumul progressif: [a,b,c] → [a,a+b,a+b+c]
  let sum = 0;
  return numbers.map(n => (sum += n));
  // Cette commande sert à retourner un tableau contenant la somme cumulative des éléments du tableau "numbers"
}

function histogram(strings) {
  // TODO: { len:count } sur longueur des strings
  return strings.reduce((acc, str) => {
    const len = str.length;
    return { ...acc, [len]: (acc[len] || 0) + 1 };
  }, {});
  // Cette commande sert à construire un objet où chaque clé est une longueur de chaîne et chaque valeur est le nombre de chaînes de cette longueur dans le tableau "strings"
}

// Complexes
function deepFreezeClone(object) {
  // TODO: Retourner une version profondément figée (immuable) sans muter original
  if (object === null || typeof object !== 'object') {
    return object;
  }
  const frozenObj = Array.isArray(object) ? [] : {};
  for (const key in object) {
    frozenObj[key] = deepFreezeClone(object[key]);
  }
  return Object.freeze(frozenObj);
  // Cette commande sert à créer une copie profondément figée (immuable) de l'objet "object" sans modifier l'original
}

function deepMerge(objects) {
  // TODO: Fusionner une liste d'objets récursivement via reduce
  return objects.reduce((acc, obj) => {
    if (Array.isArray(acc) && Array.isArray(obj)) {
      return [...acc, ...obj];
    } else if (isObject(acc) && isObject(obj)) {
      const result = { ...acc };
      for (const key in obj) {
        if (key in acc) {
          result[key] = deepMerge([acc[key], obj[key]]);
        } else {
          result[key] = obj[key];
        }
      }
      return result;
    } else {
      return obj;
    }
  }, Array.isArray(objects[0]) ? [] : {});
  // Cette commande sert à fusionner profondément une liste d'objets ou de tableaux en un seul objet ou tableau
}

function diffArrays(a, b) {
  // TODO: Retourner { added, removed, kept }
  const setA = new Set(a);
  const setB = new Set(b);
  return {
    added: b.filter(item => !setA.has(item)),
    removed: a.filter(item => !setB.has(item)),
    kept: a.filter(item => setB.has(item))
  };
  // Cette commande sert à comparer deux tableaux "a" et "b" et à retourner un objet contenant les éléments ajoutés, supprimés et conservés
}

function toCSV(rows) {
  // TODO: Construire CSV depuis [{...}] via reduce
  if (rows.length === 0) return '';
    const headers = Object.keys(rows[0]);
    const csvRows = rows.reduce(
      (acc, row) => {
        const values = headers.map(header => JSON.stringify(row[header] || ''));
        acc.push(values.join(','));
        return acc;
      },
      [headers.join(',')]
    );
    return csvRows.join('\n');
  // Cette commande sert à convertir un tableau d'objets "rows" en une chaîne CSV
}

function indexBy(list, key) {
  // TODO: { [item[key]]: item }
  return list.reduce((acc, item) => {
    return { ...acc, [item[key]]: item };
  }, {});
  // Cette commande sert à créer un objet où chaque clé est la valeur de la propriété "key" de chaque objet dans le tableau "list" et chaque valeur est l'objet lui-même
}

module.exports = {
  sum,
  product,
  frequencyMap,
  joinWith,
  minValue,
  maxValue,
  countTruthy,
  flattenOnce,
  sumBy,
  groupBy,
  unique,
  mapWithReduce,
  filterWithReduce,
  partition,
  compose,
  pipe,
  dedupeStable,
  runningSum,
  histogram,
  deepFreezeClone,
  deepMerge,
  diffArrays,
  toCSV,
  indexBy
};


