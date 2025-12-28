//-------------------------------------------------
//LAB04 : Modification des Prototypes en JavaScript
//-------------------------------------------------

// 1. L'approche des développeurs (Adding features) ---
// Les devs ajoutaient parfois des fonctions manquantes.
// Ici, on ajoute 'removeWhitespace' au prototype de String.

console.log("--- 1. Adding a custom method ---");

// On attache une nouvelle fonction au "Plan de fabrication" des Strings
String.prototype.removeWhitespace = function () {
  // 'this' représente la chaîne de caractères sur laquelle on travaille
  // Ici, on utilise une Regex pour nettoyer les espaces (simulation d'une vieille méthode)
  return this.replace(/^\s+|\s+$/g, "");
};

let rawInput = "   admin_user   ";
let cleanInput = rawInput.removeWhitespace(); // La méthode n'existait pas avant, mais maintenant oui !

console.log(`Original: '${rawInput}'`);
console.log(`Cleaned : '${cleanInput}'`);

// 2. L'héritage universel ---
// La puissance du prototype : même une chaîne créée littéralement possède la méthode.

console.log("\n--- 2. Checking inheritance ---");
console.log("   trash data   ".removeWhitespace()); // Ça marche direct !

// 3. L'approche de l'attaquant (Overriding) ---
// C'est là que la pollution devient une arme.
// Imaginons qu'on modifie une fonction standard comme toUpperCase().

console.log("\n--- 3. Overriding built-in methods (DANGER) ---");

// Sauvegardons la vraie fonction pour comparer
const originalToUpper = String.prototype.toUpperCase;

// LE HACK : On écrase la méthode officielle par la nôtre
String.prototype.toUpperCase = function () {
  return "HACKED!";
};

let innocentString = "hello world";

// L'utilisateur pense appeler la fonction normale...
console.log("Normal call:", innocentString.toUpperCase());

// Résultat : "HACKED!" au lieu de "HELLO WORLD"
// On a cassé le langage pour tout le monde.

// Remettre la fonction normale à la fin
String.prototype.toUpperCase = originalToUpper;
