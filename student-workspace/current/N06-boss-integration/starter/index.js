/**
 * CodeQuest 2.3 - N06 Boss Integration
 */

/**
 * Transforme données brutes en scoreboard trié
 * Input: [{ name: 'Alice', score: 100, bonus: 20 }, ...]
 * Output: [{ rank: 1, name: 'Alice', total: 120 }, ...]
 */
function generateScoreboard(players) {
  // TODO: Intégrer tous les concepts
  // 1. Calculer total = score + bonus
  // 2. Trier par total décroissant  
  // 3. Ajouter rank (1, 2, 3...)
  // 4. Format final { rank, name, total }
  return players
    .map(player => ({
      name: player.name,
      total: (player.score || 0) + (player.bonus || 0)
    }))
    .sort((a, b) => b.total - a.total)
    .map((player, index) => ({
      rank: index + 1,
      name: player.name,
      total: player.total
    }));
  // Cette commande sert à générer un tableau de classement à partir des données des joueurs
}

/**
 * Supplément: 20 défis d'intégration
 * Couvrent tri, formatage, validation, agrégation.
 */

// Simples
function computeTotals(players) {
  // TODO: Retourner [{ name, total: score+bonus }]
  return players.map(player => ({
    name: player.name,
    total: (player.score || 0) + (player.bonus || 0)
  }));
  // Cette commande sert à calculer le total des scores et bonus pour chaque joueur
}

function sortByTotalDesc(entries) {
  // TODO: Retourner copie triée par total desc
  return [...entries].sort((a, b) => b.total - a.total);
  // Cette commande sert à trier les entrées par total décroissant
}

function addRanks(sorted) {
  // TODO: Retourner [{ rank:index+1, ...item }]
  return sorted.map((item, index) => ({
    rank: index + 1,
    ...item
  }));
  // Cette commande sert à ajouter un rang à chaque entrée basée sur son index dans le tableau trié
}

function top3(sorted) {
  // TODO: Retourner 3 premiers
  return sorted.slice(0, 3);
  // Cette commande sert à obtenir les trois premières entrées du tableau trié
}

function formatScoreboard(entries) {
  // TODO: Formater { rank, name, total }
  return entries.map(
    entry => `${entry.rank}. ${entry.name} - ${entry.total} pts`
  );
  // Cette commande sert à formater chaque entrée du tableau de classement en une chaîne lisible
}

// Faciles
function validatePlayers(players) {
  // TODO: Filtrer entrées invalides (score/bonus non-numériques)
  return players.filter(
    player =>
      typeof player.name === 'string' &&
      player.name.trim() !== '' &&
      typeof player.score === 'number' &&
      !isNaN(player.score) &&
      typeof player.bonus === 'number' &&
      !isNaN(player.bonus)
  );
  // Cette commande sert à valider les données des joueurs en filtrant les entrées invalides
}

function normalizeNames(players) {
  // TODO: Trim + propre casse sur name
  return players.map(player => ({
    ...player,
    name: player.name
      .trim()
      .toLowerCase()
      .replace(/\b\w/g, char => char.toUpperCase())
  }));
  // Cette commande sert à normaliser les noms des joueurs en supprimant les espaces inutiles et en capitalisant la première lettre de chaque mot
}

function mergeDuplicatesByName(players) {
  // TODO: Regrouper même name et sommer scores/bonus
  const merged = {};
  players.forEach(player => {
    const name = player.name;
    if (!merged[name]) {
      merged[name] = { ...player };
    } else {
      merged[name].score += player.score || 0;
      merged[name].bonus += player.bonus || 0;
    }
  });
  return Object.values(merged);
  // Cette commande sert à fusionner les entrées des joueurs ayant le même nom en sommant leurs scores et bonus
}

function withAverage(players) {
  // TODO: Ajouter avg = total / 2 (exemple)
  return players.map(player => ({
    ...player,
    avg: ((player.score || 0) + (player.bonus || 0)) / 2
  }));
  // Cette commande sert à ajouter une moyenne des scores et bonus pour chaque joueur
}

function annotateTier(entries) {
  // TODO: Ajouter tier selon total (>=200: 'S', >=150:'A', >=100:'B', sinon 'C')
  return entries.map(entry => {
    let tier = 'C';
    if (entry.total >= 200) {
      tier = 'S';
    } else if (entry.total >= 150) {
      tier = 'A';
    } else if (entry.total >= 100) {
      tier = 'B';
    }
    return { ...entry, tier };
  });
  // Cette commande sert à annoter chaque entrée avec un niveau (tier) basé sur son total
}

// Moyens
function paginate(entries, page = 1, perPage = 10) {
  // TODO: Retourner tranche correspondant à la page
  const start = (page - 1) * perPage;
  return entries.slice(start, start + perPage);
  // Cette commande sert à paginer les entrées en retournant une tranche correspondant à la page spécifiée
}

function searchByName(entries, q) {
  // TODO: Filtrer par name qui contient q (case-insensitive)
  const lowerQ = q.toLowerCase();
  return entries.filter(entry => entry.name.toLowerCase().includes(lowerQ));
  // Cette commande sert à rechercher des entrées dont le nom contient la chaîne spécifiée, de manière insensible à la casse
}

function computeStats(entries) {
  // TODO: Retourner { count, min, max, avg }
  const count = entries.length;
  const totals = entries.map(e => e.total);
  const min = Math.min(...totals);
  const max = Math.max(...totals);
  const avg = count === 0 ? 0 : totals.reduce((a, b) => a + b, 0) / count;
  return { count, min, max, avg };
  // Cette commande sert à calculer des statistiques de base (nombre, minimum, maximum, moyenne) sur les totaux des entrées
}

function rankWithTies(sorted) {
  // TODO: Gérer ex æquo: mêmes totals → même rank, suivant saute
  let lastTotal = null;
  let lastRank = 0;
  return sorted.map((item, index) => {
    if (item.total !== lastTotal) {
      lastRank = index + 1;
      lastTotal = item.total;
    }
    return { rank: lastRank, ...item };
  });
  // Cette commande sert à attribuer des rangs aux entrées en gérant les ex æquo
}

function formatTable(entries) {
  // TODO: Retourner lignes texte alignées (sans console.log)
  const header = `Rank | Name | Total\n---`;
  const rows = entries.map(
    entry =>
      `${String(entry.rank).padEnd(4)} | ${entry.name.padEnd(14)} | ${String(
        entry.total
      ).padStart(5)}`
  );
  return [header, ...rows].join('\n');
  // Cette commande sert à formater les entrées en une table texte alignée
}

// Complexes
function pipeline(players) {
  // TODO: Chaîner validate → normalize → merge → computeTotals → sort → rank → annotate
  return annotateTier(
    rankWithTies(
      sortByTotalDesc(
        computeTotals(
          mergeDuplicatesByName(normalizeNames(validatePlayers(players)))
        )
      )
    )
  );
  // Cette commande sert à transformer les données des joueurs en un classement final en appliquant une série d'étapes de traitement
}

function leaderboardDiff(oldBoard, newBoard) {
  // TODO: Retourner mouvements: { name, from, to, delta }
  const oldRanks = {};
  oldBoard.forEach(entry => {
    oldRanks[entry.name] = entry.rank;
  });
  return newBoard.map(entry => {
    const from = oldRanks[entry.name] || null;
    const to = entry.rank;
    const delta = from !== null ? from - to : null;
    return { name: entry.name, from, to, delta };
  });
  // Cette commande sert à comparer deux classements et à retourner les mouvements de chaque joueur entre les deux classements
}

function bucketize(entries) {
  // TODO: Regrouper par tier → { S:[...], A:[...], B:[...], C:[...] }
  return entries.reduce((acc, entry) => {
    if (!acc[entry.tier]) {
      acc[entry.tier] = [];
    }
    acc[entry.tier].push(entry);
    return acc;
  }, {});
  // Cette commande sert à regrouper les entrées par niveau (tier) dans un objet
}

function topNPerTier(entries, n = 3) {
  // TODO: Garder top n par tier
  const buckets = bucketize(entries);
  const result = {};
  for (const tier in buckets) {
    result[tier] = buckets[tier]
      .sort((a, b) => b.total - a.total)
      .slice(0, n);
  }
  return result;
  // Cette commande sert à obtenir les n meilleures entrées pour chaque niveau (tier)
}

function serializeCSV(entries) {
  // TODO: Retourner CSV sans I/O
  const header = 'rank,name,total';
  const rows = entries.map(entry => `${entry.rank},${entry.name},${entry.total}`);
  return [header, ...rows].join('\n');
  // Cette commande sert à convertir les entrées en une chaîne CSV
}

module.exports = {
  generateScoreboard,
  computeTotals,
  sortByTotalDesc,
  addRanks,
  top3,
  formatScoreboard,
  validatePlayers,
  normalizeNames,
  mergeDuplicatesByName,
  withAverage,
  annotateTier,
  paginate,
  searchByName,
  computeStats,
  rankWithTies,
  formatTable,
  pipeline,
  leaderboardDiff,
  bucketize,
  topNPerTier,
  serializeCSV
};


