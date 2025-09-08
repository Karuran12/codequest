/**
 * CodeQuest 2.3 - N05 Closures & Modules
 */

/**
 * Compteur via fermeture
 */
function createCounter(start = 0) {
  // TODO: Retourner { next:()=>++count, value:()=>count }
  let count = start;
  return {
    next: () => ++count,
    value: () => count
  };
  //Cette commande sert à créer un compteur qui peut être incrémenté et dont la valeur actuelle peut être récupérée
}

/**
 * Fabrique de logger silencieux (pas d'I/O): accumulate messages
 */
function createLogger() {
  // TODO: Retourner { log:(m)=>..., get:()=>[...], clear:()=>... }
  const messages = [];
  return {
    log: (m) => messages.push(m),
    get: () => [...messages],
    clear: () => { messages.length = 0; }
  };
  //Cette commande sert à créer un logger qui accumule les messages dans une liste, permet de récupérer cette liste et de la vider
}

/**
 * Module de cache en fermeture
 */
function createCache() {
  // TODO: get/set/has/size avec encapsulation
  const cache = new Map();
  return {
    get: (key) => cache.get(key),
    set: (key, value) => cache.set(key, value),
    has: (key) => cache.has(key),
    size: () => cache.size
  };
  //Cette commande sert à créer un cache avec des méthodes pour obtenir, définir, vérifier l'existence d'une clé et obtenir la taille du cache
}

/**
 * Supplément: 20 défis (Closures / Modules)
 */

// Simples
function makeAdder(x) {
  // TODO: Retourner (y)=>x+y
  return (y) => x + y;
  // Cette commande sert à créer une fonction qui ajoute un nombre fixe x à son argument y
}

function once(fn) {
  // TODO: Exécuter fn une seule fois, ensuite retourner dernier résultat
  let called = false;
  let result;
  return function(...args) {
    if (!called) {
      result = fn(...args);
      called = true;
    }
    return result;
  };
  // Cette commande sert à créer une fonction qui exécute la fonction fn une seule fois et retourne le résultat de cette première exécution pour les appels suivants
}

function throttle(fn, wait) {
  // TODO: Version pure simulée: respecter fenêtre via timestamps en argument
  let lastCall = 0;
  let lastResult;
  return function(...args) {
    const now = Date.now();
    if (now - lastCall >= wait) {
      lastResult = fn(...args);
      lastCall = now;
    }
    return lastResult;
  };
  // Cette commande sert à créer une fonction qui limite la fréquence d'exécution de la fonction fn à une fois toutes les wait millisecondes
}

function memoize(fn) {
  // TODO: Cache basé sur JSON.stringify des arguments
  const cache = {};
  return function(...args) {
    const key = JSON.stringify(args);
    if (!(key in cache)) {
      cache[key] = fn(...args);
    }
    return cache[key];
  };
  // Cette commande sert à mémoïser une fonction en utilisant une cache basée sur la représentation JSON des arguments
}

function withDefaults(fn, defaults) {
  // TODO: Retourner wrapper qui applique défauts via closure
  return function(options) {
    return fn({ ...defaults, ...options });
  };
  // Cette commande sert à créer une fonction qui applique des valeurs par défaut aux options passées à la fonction fn
}

// Faciles
function createIdGenerator(prefix = 'id') {
  // TODO: Retourner ()=>`${prefix}-${n++}`
  let n = 0;
  return function() {
    return `${prefix}-${n++}`;
  };
  // Cette commande sert à créer une fonction qui génère des identifiants uniques en utilisant un préfixe donné et un compteur incrémental
}

function tap(value, fn) {
  // TODO: Appeler fn(value) et retourner value (style pipeline)
  fn(value);
  return value;
  // Cette commande sert à exécuter une fonction fn avec une valeur donnée et à retourner cette valeur, utile pour le débogage dans les chaînes de fonctions
}

function ns(namespace) {
  // TODO: Module simple: ns('app').set('k','v').get('k')
  const store = {};
  return {
    set: (key, value) => { store[key] = value; },
    get: (key) => store[key]
  };
  // Cette commande sert à créer un espace de noms avec des méthodes pour définir et obtenir des valeurs associées à des clés
}

function counterModule(start = 0) {
  // TODO: { inc, dec, value }
  let count = start;
  return {
    inc: () => ++count,
    dec: () => --count,
    value: () => count
  };
  // Cette commande sert à créer un module de compteur avec des méthodes pour incrémenter, décrémenter et obtenir la valeur actuelle du compteur
}

function composeMiddleware(...middlewares) {
  // TODO: Retourner (ctx)=>middlewares chainés (inspiré Koa) (pure)
  return function(ctx) {
    return middlewares.reduceRight((next, mw) => () => mw(ctx, next), () => {} )();
  };
  // Cette commande sert à composer plusieurs middlewares en une seule fonction qui les exécute en chaîne avec un contexte donné
}

// Moyens
function eventBus() {
  // TODO: on/off/emit (callbacks stockés en closure, sans I/O)
  const events = {};
  return {
    on: (event, listener) => {
      if (!events[event]) {
        events[event] = [];
      }
      events[event].push(listener);
    },
    off: (event, listener) => {
      if (events[event]) {
        events[event] = events[event].filter(l => l !== listener);
      }
    },
    emit: (event, ...args) => {
      if (events[event]) {
        events[event].forEach(listener => listener(...args));
      }
    }
  };
  // Cette commande sert à créer un bus d'événements avec des méthodes pour s'abonner, se désabonner et émettre des événements
}

function scheduler() {
  // TODO: planifier tâches par tick virtuel (appel explicite tick())
  const queue = [];
  return {
    add: (task) => { queue.push(task); },
    tick: () => {
      const tasksToRun = [...queue];
      queue.length = 0;
      tasksToRun.forEach(task => task());
    }
  };
  // Cette commande sert à créer un planificateur de tâches qui permet d'ajouter des tâches à une file d'attente et de les exécuter lors d'un appel explicite à la méthode tick
}

function retry(fn, maxRetries = 3) {
  // TODO: Retourner wrapper qui tente jusqu'à maxRetries (synchrone)
  return function(...args) {
    let attempts = 0;
    while (attempts < maxRetries) {
      try {
        return fn(...args);
      } catch (e) {
        attempts++;
        if (attempts === maxRetries) {
          throw e;
        }
      }
    }
  };
  // Cette commande sert à créer une fonction qui réessaie d'exécuter la fonction fn jusqu'à un nombre maximum de tentatives en cas d'échec
}

function circuitBreaker(fn, failureThreshold = 3) {
  // TODO: HALF_OPEN/Open/Closed états simulés en closure
  let state = 'CLOSED';
  let failureCount = 0;
  return function(...args) {
    if (state === 'OPEN') {
      throw new Error('Circuit is open');
    }
    try {
      const result = fn(...args);
      failureCount = 0;
      if (state === 'HALF_OPEN') {
        state = 'CLOSED';
      }
      return result;
    } catch (e) {
      failureCount++;
      if (failureCount >= failureThreshold) {
        state = 'OPEN';
      } else if (state === 'CLOSED') {
        state = 'HALF_OPEN';
      }
      throw e;
    }
  };
  // Cette commande sert à créer un circuit breaker qui gère les états de fonctionnement d'une fonction en fonction du nombre d'échecs consécutifs 
}

function createStore(initialState) {
  // TODO: Store minimal (getState, dispatch, subscribe) sans effets
  let state = initialState;
  const listeners = [];
  return {
    getState: () => state,
    dispatch: (action) => {
      state = { ...state, ...action };
      listeners.forEach(listener => listener());
    },
    subscribe: (listener) => {
      listeners.push(listener);
      return () => {
        const index = listeners.indexOf(listener);
        if (index > -1) {
          listeners.splice(index, 1);
        }
      };
    }
  };
  // Cette commande sert à créer un magasin d'état avec des méthodes pour obtenir l'état actuel, dispatcher des actions pour mettre à jour l'état et s'abonner aux changements d'état
}

// Complexes
function iocContainer() {
  // TODO: register(name, factory), resolve(name) avec cache singleton
  const services = {};
  const instances = {};
  return {
    register: (name, factory) => { services[name] = factory; },
    resolve: (name) => {
      if (!instances[name]) {
        if (!services[name]) {
          throw new Error(`Service ${name} not registered`);
        }
        instances[name] = services[name]();
      }
      return instances[name];
    }
  };
  // Cette commande sert à créer un conteneur d'inversion de contrôle (IoC) qui permet d'enregistrer des services avec des usines et de résoudre ces services en retournant des instances singleton
}

function moduleLoader(modules) {
  // TODO: Résolution de dépendances DAG, retour objets initialisés
  const cache = {};
  function load(name) {
    if (cache[name]) {
      return cache[name];
    }
    if (!modules[name]) {
      throw new Error(`Module ${name} not found`);
    }
    const { dependencies, factory } = modules[name];
    const deps = dependencies.map(load);
    const module = factory(...deps);
    cache[name] = module;
    return module;
  }
  return {
    load
  };
  // Cette commande sert à créer un chargeur de modules qui résout les dépendances entre les modules et retourne les objets initialisés
}

function taskQueue(concurrency = 2) {
  // TODO: file d'attente virtuelle: add(task), tick() pour exécuter jusqu'à concurrency
  const queue = [];
  let running = 0;
  return {
    add: (task) => { queue.push(task); },
    tick: () => {
      while (running < concurrency && queue.length > 0) {
        const task = queue.shift();
        running++;
        Promise.resolve(task()).finally(() => {
          running--;
        });
      }
    }
  };
  // Cette commande sert à créer une file d'attente de tâches avec une limite de concurrence, permettant d'ajouter des tâches et de les exécuter jusqu'à la limite de concurrence lors d'un appel à la méthode tick
}

function lruCache(maxSize = 3) {
  // TODO: get/set avec éviction LRU (pure, structure mise à jour retournée)
  const cache = new Map();
  return {
    get: (key) => {
      if (!cache.has(key)) return undefined;
      const value = cache.get(key);
      cache.delete(key);
      cache.set(key, value);
      return value;
    },
    set: (key, value) => {
      if (cache.has(key)) {
        cache.delete(key);
      } else if (cache.size >= maxSize) {
        const firstKey = cache.keys().next().value;
        cache.delete(firstKey);
      }
      cache.set(key, value);
    },
    size: () => cache.size
  };
  // Cette commande sert à créer un cache LRU (Least Recently Used) avec des méthodes pour obtenir, définir et vérifier la taille du cache, en évitant les dépassements de capacité en supprimant les éléments les moins récemment utilisés
}

function sandbox(env = {}) {
  // TODO: évaluer expressions limitées via fonctions whitelisted passées en env (pure)
  return function(code) {
    const func = new Function(...Object.keys(env), `"use strict"; return (${code});`);
    return func(...Object.values(env));
  };
  // Cette commande sert à créer un environnement sécurisé pour évaluer des expressions JavaScript limitées en utilisant uniquement les fonctions et variables fournies dans l'objet env
}

module.exports = {
  createCounter,
  createLogger,
  createCache,
  makeAdder,
  once,
  throttle,
  memoize,
  withDefaults,
  createIdGenerator,
  tap,
  ns,
  counterModule,
  composeMiddleware,
  eventBus,
  scheduler,
  retry,
  circuitBreaker,
  createStore,
  iocContainer,
  moduleLoader,
  taskQueue,
  lruCache,
  sandbox
};


