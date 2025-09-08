/**
 * CodeQuest 2.3 - N00 Warmup Tutorial
 * 
 * Mission: Implémenter la fonction ping() qui préfixe un message avec "pong: "
 * 
 * Exemples:
 *   ping("hello") → "pong: hello"
 *   ping("world") → "pong: world"
 *   ping("")      → "pong: "
 */

function ping(message) {
  // TODO: Retourner le message préfixé par "pong: "
  // Indice: Utiliser la concaténation de strings ou template literals
  return `pong: ${message}`;
}

/**
 * Supplément: 20 mini-défis (strings)
 * 5 simples, 5 faciles, 5 moyens, 5 complexes
 */

// Simples
function echoUpper(s) {
  // TODO: Retourner s en majuscules
  return s.toUpperCase(); 
  // Cette commande permet de mettre une chaîne de caractères en majuscules
}

function trimAndPing(s) {
  // TODO: `pong: ${s.trim()}`
  return `pong: ${s.trim()}`;
  // Cette commande permet de préfixer une chaîne de caractères par "pong: " et de supprimer les espaces au début et à la fin
}

function prefix(s, p = '>> ') {
  // TODO: Préfixer s par p
  return p + s; 
  // Cette commande permet de préfixer une chaîne de caractères par une autre chaîne de caractères
}

function suffix(s, suf = ' <<') {
  // TODO: Suffixer s par suf
  return s + suf;
  // Cette commande permet de suffixer une chaîne de caractères par une autre chaîne de caractères
}

function surround(s, left = '[', right = ']') {
  // TODO: Entourer s avec left/right
  return left + s + right;
  // Cette commande permet d'entourer une chaîne de caractères avec deux autres chaînes de caractères
}

// Faciles
function countWords(s) {
  // TODO: Compter mots séparés par espaces multiples
  return s.trim() === '' ? 0 : s.trim().split(/\s+/).length;
  // Cette commande permet de compter le nombre de mots dans une chaîne de caractères en les séparant par des espaces multiples
}

function maskEmail(email) {
  // TODO: 'john.doe@example.com' → 'j***@example.com'
  const [local, domain] = email.split('@');
  if (!local || !domain) return email;
  return local[0] + '***@' + domain;
  // Cette commande permet de masquer une adresse email en ne gardant que la première lettre de la partie locale et en remplaçant le reste par des astérisques
}

function kebab(str) {
  // TODO: Kebab-case
  return str
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-') // Remplace les caractères non alphanumériques par des tirets
    .replace(/^-+|-+$/g, ''); // Supprime les tirets au début et à la fin
    // Utiliser des expressions régulières pour remplacer les séparateurs et nettoyer les bords
}

function snake(str) {
  // TODO: Snake_case
  return str
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_') // Remplace les caractères non alphanumériques par des underscores
    .replace(/^_+|_+$/g, ''); // Supprime les underscores au début et à la fin
    // Utiliser des expressions régulières pour remplacer les séparateurs et nettoyer les bords
}

function capitalizeWords(str) {
  // TODO: Capitaliser chaque mot
  return str
    .toLowerCase()
    .replace(/\b\w/g, char => char.toUpperCase());
    // Utiliser une expression régulière pour trouver le début de chaque mot et le mettre en majuscule
}

// Moyens
function wrapAt(s, width) {
  // TODO: Couper en lignes <= width sans casser mots si possible
  const words = s.split(' ');
  const lines = [];
  let currentLine = '';
  for (const word of words) {
    if ((currentLine + word).length <= width) {
      currentLine += (currentLine ? ' ' : '') + word;
    } else {
      if (currentLine) lines.push(currentLine);
      if (word.length > width) {
        // Couper le mot s'il est trop long
        for (let i = 0; i < word.length; i += width) {
          lines.push(word.slice(i, i + width));
        }
        currentLine = '';
      } else {
        currentLine = word;
      }
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines.join('\n');
  // Construire les lignes en ajoutant des mots jusqu'à atteindre la largeur maximale, puis passer à la ligne suivante
}

function parseQuery(query) {
  // TODO: '?a=1&b=2' → { a:'1', b:'2' }
  if (query.startsWith('?')) query = query.slice(1);
  const params = new URLSearchParams(query);
  const result = {};
  for (const [key, value] of params.entries()) {
    result[key] = value;
  }
  return result;
  // Utiliser URLSearchParams pour analyser la chaîne de requête et construire l'objet résultat
}

function serializeQuery(obj) {
  // TODO: { a:1, b:'x y' } → '?a=1&b=x%20y'
  const params = new URLSearchParams();
  for (const key in obj) {
    params.append(key, obj[key]);
  }
  const queryString = params.toString();
  return queryString ? '?' + queryString : '';
  // Utiliser URLSearchParams pour construire la chaîne de requête à partir de l'objet
}

function stripAnsi(s) {
  // TODO: Retirer séquences ANSI
  return s.replace(/\x1B\[[0-9;]*[mK]/g, '');
  // Utiliser une expression régulière pour trouver et supprimer les séquences ANSI
}

function isAnagram(a, b) {
  // TODO: Tester anagrammes (ignorer espaces/casse)
  const normalize = str => str.toLowerCase().replace(/\s+/g, '').split('').sort().join('');
  return normalize(a) === normalize(b);
  // Normaliser les chaînes en les mettant en minuscules, en supprimant les espaces, en triant les caractères et en les joignant, puis comparer les résultats
}

// Complexes
function wrapMarkdownCodeBlocks(md) {
  // TODO: Détecter ```blocs``` et les entourer de balises <pre><code>
  return md.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
  // Utiliser une expression régulière pour trouver les blocs de code délimités par ``` et les entourer de balises <pre><code>
}

function highlightKeyword(s, kw) {
  // TODO: Retourner string avec [kw] entouré de ** (markdown)
  const escapedKw = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // Échapper les caractères spéciaux
  const regex = new RegExp(`(${escapedKw})`, 'gi');
  return s.replace(regex, '**$1**');
  // Utiliser une expression régulière pour trouver toutes les occurrences de kw (insensible à la casse) et les entourer de ** pour le markdown
}

function justifyText(s, width) {
  // TODO: Justifier lignes à width (espaces redistribués)
  const lines = s.split('\n');
  const justifiedLines = lines.map(line => {
    const words = line.trim().split(/\s+/);
    if (words.length === 1) return words[0].padEnd(width);
    const totalSpaces = width - words.reduce((acc, w) => acc + w.length, 0);
    const spaceBetweenWords = Math.floor(totalSpaces / (words.length - 1));
    let extraSpaces = totalSpaces % (words.length - 1);
    let justifiedLine = '';
    for (let i = 0; i < words.length; i++) {
      justifiedLine += words[i];
      if (i < words.length - 1) {
        justifiedLine += ' '.repeat(spaceBetweenWords + (extraSpaces > 0 ? 1 : 0));
        if (extraSpaces > 0) extraSpaces--;
      }
    }
    return justifiedLine;
  });
  return justifiedLines.join('\n');
  // Diviser le texte en lignes, puis chaque ligne en mots, calculer les espaces nécessaires et redistribuer les espaces entre les mots pour atteindre la largeur souhaitée
}

function diffStrings(a, b) {
  // TODO: Retourner liste minimale d'opérations (insert/delete/keep)
  const dp = Array(a.length + 1).fill(null).map(() => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1);
      }
    }
  }
  const result = [];
  let i = a.length, j = b.length;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && a[i - 1] === b[j - 1]) {
      result.push({ op: 'keep', char: a[i - 1] });
      i--; j--;
    } else if (j > 0 && (i === 0 || dp[i][j] === dp[i][j - 1] + 1)) {
      result.push({ op: 'insert', char: b[j - 1] });
      j--;
    } else if (i > 0 && (j === 0 || dp[i][j] === dp[i - 1][j] + 1)) {
      result.push({ op: 'delete', char: a[i - 1] });
      i--;
    }
  }
  return result.reverse();
  // Utiliser la programmation dynamique pour calculer la distance d'édition et reconstruire la liste des opérations
}

function slugifyWithStopwords(s, stopwords = ['the','a','of']) {
  // TODO: Slugifier en supprimant stopwords
  const words = s
    .toLowerCase()
    .split(/\W+/)
    .filter(word => word && !stopwords.includes(word));
  return words.join('-');
  // Convertir en minuscules, diviser en mots, filtrer les stopwords et joindre avec des tirets
}

// Export pour les tests
module.exports = {
  ping,
  echoUpper,
  trimAndPing,
  prefix,
  suffix,
  surround,
  countWords,
  maskEmail,
  kebab,
  snake,
  capitalizeWords,
  wrapAt,
  parseQuery,
  serializeQuery,
  stripAnsi,
  isAnagram,
  wrapMarkdownCodeBlocks,
  highlightKeyword,
  justifyText,
  diffStrings,
  slugifyWithStopwords
};


