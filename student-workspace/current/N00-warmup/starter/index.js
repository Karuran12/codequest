/**
 * N00: System Check & Warm-up
 * Your first CodeQuest challenge!
 */

/**
 * Returns environment information
 * @returns {Object} Environment details with node version, platform, and ready status
 */
function getEnvironment() {
  // TODO: Return an object with:
  // - node: process.version (Node.js version)
  // - platform: process.platform (OS platform)
  // - ready: true if node version >= 16
  const parse = v => {
    const m = String(v).match(/^v?(\d+)\.(\d+)\.(\d+)/);
    return m ? { major: +m[1], minor: +m[2], patch: +m[3] } : { major: 0, minor: 0, patch: 0 };
  };
  const cur = parse(process.version);
  const ready = cur.major > 16 || (cur.major === 16 && (cur.minor > 0 || (cur.minor === 0 && cur.patch >= 0)));
  return {
    node: process.version,
    platform: process.platform,
    ready
  };
}

/**
 * Creates a welcome message
 * @param {string} name - The name to welcome
 * @returns {string} Welcome message
 */
function warmUp(name = 'Adventurer') {
  // TODO: Return "Welcome [name] to CodeQuest!"
  return `Welcome ${name} to CodeQuest!`;
}

/**
 * ==============================
 * Extra: 20 Warm-up mini-défis
 * ==============================
 * 5 simples, 5 faciles, 5 moyens, 5 complexes.
 */

// Simples
function greetUpper(name) {
  // TODO: Retourner un message en UPPERCASE: `HELLO, ${name}!`
  return `HELLO, ${name}!`; // Cette commande permet de mettre en majuscule le nom
}

function reverseString(s) {
  // TODO: Retourner la chaîne inversée
  return s.split('').reverse().join(''); // Cette commande permet d'inverser une chaîne de caractères 
}

function repeatString(s, n) {
  // TODO: Répéter s n fois (n>=0) sans effets de bord
  return s.repeat(n); // Cette commande permet de répéter une chaîne de caractères n fois sans effets de bord
}

function parseSemver(version) {
  // TODO: Retourner { major, minor, patch } depuis 'v16.14.2' ou '16.14.2'
  const m = String(version).match(/^v?(\d+)\.(\d+)\.(\d+)$/);
  if (!m) return null;
  return { major: +m[1], minor: +m[2], patch: +m[3] }; 
  // Cette commande permet de vérifier si la version est au format semver et de retourner un objet avec les parties major, minor et patch
}

function isNodeGte(required) {
  // TODO: Retourner true si process.version >= required (ex: '16.0.0') sans effets de bord
  const cur = parseSemver(process.version);
  const req = parseSemver(required);
  if (!cur || !req) return false;
  if (cur.major !== req.major) return cur.major > req.major;
  if (cur.minor !== req.minor) return cur.minor > req.minor;
  return cur.patch >= req.patch;
  // Cette commande permet de vérifier si la version de Node.js est au format semver et de comparer les parties major, minor et patch
}

// Faciles
function sumRange(n) {
  // TODO: Somme 1..n (n>=1)
  return (n * (n + 1)) / 2; // Cette commande permet de calculer la somme de 1 à n en utilisant la formule de la somme des n premiers entiers
}

function factorial(n) {
  // TODO: Factorielle de n (0! = 1)
  if (n < 0) throw new Error('n must be >= 0');
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res; 
  // Initialiser le résultat à 1 (0! = 1) et multiplier de 2 à n
}

function isPrime(n) {
  // TODO: Tester primalité (n entier >= 0)
  if (n !== Math.floor(n) || n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
  // Tester les cas particuliers (n < 2, pair) et tester les diviseurs impairs jusqu'à √n
}

function toKebab(str) {
  // TODO: Convertir 'Hello World_test' → 'hello-world-test'
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2') 
    .replace(/[\s_]+/g, '-') 
    .toLowerCase(); 
  // Remplacer les majuscules précédées de minuscules par un tiret et la majuscule, puis remplacer les espaces et underscores par des tirets, et enfin mettre en minuscules 
}

function formatBytes(bytes) {
  // TODO: Retourner une chaîne formatée (ex: 1024 → '1 KB') sans I/O
  if (bytes === 0) return '0 Bytes';
  const units = ['Bytes','KB','MB','GB','TB','PB'];
  let i = 0;
  let val = bytes;
  while (val >= 1024 && i < units.length - 1) {
    val = val / 1024;
    i++;
  }
  const str = val % 1 === 0 ? String(val) : val.toFixed(2).replace(/\.00$/, '');
  return `${str} ${units[i]}`;
  // Trouver l'unité appropriée en divisant par 1024 jusqu'à ce que la valeur soit < 1024 ou qu'on atteigne l'unité la plus grande
}

// Moyens
function range(start, end, step = 1) {
  // TODO: Retourner un tableau [start, start+step, ..., <= end]
  if (step === 0) throw new Error('step cannot be 0');
  const res = [];
  if (step > 0) {
    for (let x = start; x <= end; x += step) res.push(x);
  } else {
    for (let x = start; x >= end; x += step) res.push(x);
  }
  return res; 
  // Initialiser un tableau vide et ajouter les valeurs de start à end en incrémentant de step ou en décrémentant si step est négatif
}

function uniqueSorted(arr) {
  // TODO: Retourner valeurs uniques triées (asc)
  return Array.from(new Set(arr)).sort((a, b) => a - b); 
  // Utiliser un Set pour obtenir les valeurs uniques, puis trier le tableau résultant en ordre croissant 
}

function chunkArray(arr, size) {
  // TODO: Retourner un tableau de sous-tableaux de taille size
  if (size <= 0) throw new Error('size must be > 0');
  const out = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
  // Itérer sur le tableau par pas de 'size' et utiliser slice pour créer les sous-tableaux 
}

function median(arr) {
  // TODO: Retourner la médiane (tableau non vide)
  if (!arr.length) throw new Error('array must be non-empty');
  const s = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2; 
  // Copier et trier le tableau, puis retourner l'élément du milieu ou la moyenne des deux éléments du milieu si la longueur est paire
}


// Don't forget to export your functions!
module.exports = {
  getEnvironment,
  warmUp,
  // extras
  greetUpper,
  reverseString,
  repeatString,
  parseSemver,
  isNodeGte,
  sumRange,
  factorial,
  isPrime,
  toKebab,
  formatBytes,
  range,
  uniqueSorted,
  chunkArray,
  median
};
