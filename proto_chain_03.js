//-------------------------------------------------------------
//LAB03 : Manipulation de la Chaîne de Prototypes en JavaScript
//-------------------------------------------------------------

// 1. Créons un objet simple
let username = "wiener";

console.log("--- PARTIE 1 : ACCÈS AU PROTOTYPE (GETTER) ---");

// Méthode A : Dot Notation (Notation par point)
// C'est la façon classique qu'un développeur utilise.
let protoA = username.__proto__;
console.log("Accès via point :", protoA.constructor.name); // Affiche "String"

// Méthode B : Bracket Notation (Notation par crochets)
// Pourquoi ? Parce qu'on peut remplacer la chaîne '__proto__' par une variable !
let magicKey = "__proto__";
let protoB = username[magicKey];
console.log("Accès via crochets :", protoB.constructor.name); // Affiche "String"

// Vérification : Est-ce bien la même chose ?
console.log("Est-ce le même objet ?", protoA === protoB); // true

console.log("\n--- PARTIE 2 : REMONTER LA CHAÎNE (CHAINING) ---");

// Visualisons l'arbre généalogique de "wiener"

// Niveau 1 : Le prototype immédiat (String)
let level1 = username.__proto__;
console.log("1. username.__proto__             ->", level1.constructor.name); // String

// Niveau 2 : Le parent du String (Object)
// Tout en JS finit par être un Object
let level2 = username.__proto__.__proto__;
console.log("2. username.__proto__.__proto__     ->", level2.constructor.name); // Object

// Niveau 3 : La fin de la chaîne (null)
// Au-dessus de Dieu (Object), il n'y a rien.
let level3 = username.__proto__.__proto__.__proto__;
console.log("3. username.__proto__.__proto__.__proto__ ->", level3); // null

console.log("\n--- PARTIE 3 : LE DANGER (SETTER) ---");
// C'est ici que réside la vulnérabilité "Prototype Pollution".
// Si on peut écrire sur __proto__, on modifie le comportement de TOUTES les chaînes.

console.log(
  "Avant modif, une autre chaîne a-t-elle la propriété 'isHacked' ?",
  "".isHacked
); // undefined

// L'attaque : On utilise __proto__ comme un "Setter" (on écrit dedans)
username.__proto__.isHacked = true;

console.log("J'ai modifié 'username.__proto__', vérifions une autre chaîne...");
let innocentString = "Je n'ai rien demandé";

// PREUVE DU HACK :
console.log("L'autre chaîne est-elle hackée ?", innocentString.isHacked); // true !
