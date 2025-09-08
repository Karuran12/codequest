/**
 * CodeQuest 2.3 - N02 Destructuring & Rest/Spread
 */

/**
 * Extrait la propriété name d'un objet user
 */
function extractName(user) {
  // TODO: Utiliser destructuring pour extraire name
  const { name } = user;
  return name;
  // Cette commande sert à extraire la propriété "name" d'un objet "user"
  
}

/**
 * Fusionne deux objets, obj2 écrase obj1
 */
function mergeObjects(obj1, obj2) {
  // TODO: Utiliser spread pour fusionner
  // return { ...obj1, ...obj2 };
  return Object.assign({}, obj1, obj2);
  // Cette commande sert à fusionner deux objets, où les propriétés de obj2 écrasent celles de obj1 en cas de conflit
}

/**
 * Ajoute des valeurs par défaut à config
 * Défauts: { lang: 'en', debug: false }
 */
function setDefault(config) {
  // TODO: Fusionner avec défauts
  // const defaults = { lang: 'en', debug: false };
  return { lang: 'en', debug: false, ...config };
  // Cette commande sert à ajouter des valeurs par défaut à un objet de configuration, en utilisant les valeurs fournies dans config pour écraser les défauts si elles existent
}

/**
 * Supplément: 20 défis (Destructuring / Rest / Spread)
 * 5 simples, 5 faciles, 5 moyens, 5 complexes
 */

// Simples
function firstAndSecond([first, second]) {
  // TODO: Retourner { first, second }
  return { first, second };
  // Cette commande sert à retourner un objet contenant les deux premiers éléments du tableau
}

function swapPair([a, b]) {
  // TODO: Retourner [b, a]
  return [b, a];
  // Cette commande sert à retourner un tableau avec les deux éléments échangés
}

function defaultsParams({ mode = 'light', size = 'md' } = {}) {
  // TODO: Retourner { mode, size }
  return { mode, size };
  // Cette commande sert à retourner un objet avec les paramètres par défaut
}

function renameProps({ id: userId, name: fullName }) {
  // TODO: Retourner { userId, fullName }
  return { userId, fullName };
  // Cette commande sert à retourner un objet avec les propriétés renommées
}

function restArray([head, ...tail]) {
  // TODO: Retourner { head, tail }
  return { head, tail };
  // Cette commande sert à retourner un objet avec la tête et le reste du tableau
}

// Faciles
function mergeArrays(a, b) {
  // TODO: Retourner [...a, ...b]
  return [...a, ...b];
  // Cette commande sert à retourner un nouveau tableau contenant les éléments des deux tableaux fusionnés
}

function removeProp(obj, key) {
  // TODO: Retourner nouvel objet sans la propriété key (rest)
  const { [key]: _, ...rest } = obj;
  return rest;
  // Cette commande sert à retourner un nouvel objet sans la propriété spécifiée
}

function pickProps(obj, keys) {
  // TODO: Extraire sous-objet contenant keys
  return keys.reduce((acc, key) => {
    if (key in obj) {
      acc[key] = obj[key];
    }
    return acc;
  }, {});
  // Cette commande sert à retourner un nouvel objet contenant uniquement les propriétés spécifiées
}

function splitFullName({ firstName, lastName, ...rest }) {
  // TODO: Retourner { firstName, lastName, rest }
  return { firstName, lastName, rest };
  // Cette commande sert à retourner un objet contenant le prénom, le nom et le reste des propriétés
}

function cloneDeepShallow(obj) {
  // TODO: Retourner une copie superficielle via spread ({...obj})
  return { ...obj };
  // Cette commande sert à retourner une copie superficielle de l'objet donné
}

// Moyens
function nestedDestructure(user) {
  // TODO: Extraire user.address.city en { city }
  const { address: { city } } = user;
  return { city };
  // Cette commande sert à extraire la ville de l'adresse d'un utilisateur
}

function withIndexMap(arr) {
  // TODO: Retourner arr.map((value, index) => ({ index, value }))
  return arr.map((value, index) => ({ index, value }));
  // Cette commande sert à retourner un tableau d'objets contenant l'index et la valeur de chaque élément du tableau
}

function mergeMany(...objects) {
  // TODO: Fusionner tous les objets (spread)
  return Object.assign({}, ...objects);
  // Cette commande sert à fusionner plusieurs objets en un seul
}

function arrayToObject(pairs) {
  // TODO: [['a',1],['b',2]] → { a:1, b:2 }
  return Object.fromEntries(pairs);
  // Cette commande sert à convertir un tableau de paires clé-valeur en un objet
}

function objectToPairs(obj) {
  // TODO: { a:1, b:2 } → [['a',1],['b',2]]
  return Object.entries(obj);
  // Cette commande sert à convertir un objet en un tableau de paires clé-valeur
}

// Complexes
function deepMerge(a, b) {
  // TODO: Fusionner récursivement objets/arrays sans mutation (prims de b écrasent a)
  if (Array.isArray(a) && Array.isArray(b)) {
    return [...a, ...b];
  } else if (isObject(a) && isObject(b)) {
    const result = { ...a };
    for (const key in b) {
      if (key in a) {
        result[key] = deepMerge(a[key], b[key]);
      } else {
        result[key] = b[key];
      }
    }
    return result;
  } else {
    return b;
  }
  // Cette commande sert à fusionner profondément deux objets ou tableaux
}

function pluck(list, path) {
  // TODO: Extraire valeurs par chemin 'a.b.c' via destructuring
  const keys = path.split('.');
  return list.map(item => {
    let value = item;
    for (const key of keys) {
      if (value && key in value) {
        value = value[key];
      } else {
        value = undefined;
        break;
      }
    }
    return value;
  });
  // Cette commande sert à extraire des valeurs spécifiques de chaque objet dans une liste en suivant un chemin donné
}

function partitionByKeys(obj, keys) {
  // TODO: Retourner { picked, omitted }
  const picked = {};
  const omitted = {};
  for (const key in obj) {
    if (keys.includes(key)) {
      picked[key] = obj[key];
    } else {
      omitted[key] = obj[key];
    }
  }
  return { picked, omitted };
  // Cette commande sert à diviser un objet en deux objets basés sur un ensemble de clés spécifiées
}

function spreadCall(fn, argsArray) {
  // TODO: Appeler fn(...argsArray)
  return fn(...argsArray);
  // Cette commande sert à appeler une fonction avec un tableau d'arguments en les étalant
}

function unzip(pairs) {
  // TODO: [['a',1],['b',2]] → { keys:['a','b'], values:[1,2] }
  const keys = [];
  const values = [];
  pairs.forEach(([key, value]) => {
    keys.push(key);
    values.push(value);
  });
  return { keys, values };
  // Cette commande sert à séparer un tableau de paires clé-valeur en deux tableaux distincts pour les clés et les valeurs
}

module.exports = {
  extractName,
  mergeObjects,
  setDefault,
  firstAndSecond,
  swapPair,
  defaultsParams,
  renameProps,
  restArray,
  mergeArrays,
  removeProp,
  pickProps,
  splitFullName,
  cloneDeepShallow,
  nestedDestructure,
  withIndexMap,
  mergeMany,
  arrayToObject,
  objectToPairs,
  deepMerge,
  pluck,
  partitionByKeys,
  spreadCall,
  unzip
};


