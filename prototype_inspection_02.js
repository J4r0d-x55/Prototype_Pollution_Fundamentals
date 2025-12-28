//-----------------------------------------------
//LAB02 : Inspection des Prototypes en JavaScript
//-----------------------------------------------

let myObject = {};
let myArray = [];
let myString = "Hacker";
let myNumber = 42;

// 1. Afficher les prototypes ---

let prototypeOfString = Object.getPrototypeOf(myString);
console.log(myString.constructor.name);

let prototypeOfArray = Object.getPrototypeOf(myArray);
console.log(myArray.constructor.name);

let prototypeOfObject = Object.getPrototypeOf(myObject);
console.log(myObject.constructor.name);

let prototypeOfNumber = Object.getPrototypeOf(myNumber);
console.log(myNumber.constructor.name);

console.log("--- Qui est le parent (Prototype) ? ---");

// Est-ce que le parent de {} est bien Object.prototype ?
console.log(
  "Objet vide -> Object.prototype ?",
  Object.getPrototypeOf(myObject) === Object.prototype
);

// Est-ce que le parent de [] est bien Array.prototype ?
console.log(
  "Tableau    -> Array.prototype  ?",
  Object.getPrototypeOf(myArray) === Array.prototype
);

// Est-ce que le parent de "" est bien String.prototype ?
console.log(
  "String     -> String.prototype ?",
  Object.getPrototypeOf(myString) === String.prototype
);

// 2. L'HÉRITAGE (Pourquoi toLowerCase fonctionne ?) ---
console.log("\n--- La Magie de l'Héritage ---");

// 'myString' est juste le texte "Hacker". Il ne contient pas de fonction.
// Pourtant, ceci fonctionne :
console.log("Appel de toLowerCase() :", myString.toLowerCase());

// PREUVE que la méthode n'est pas SUR l'objet, mais DANS le prototype :
console.log(
  "La méthode est-elle sur myString ?",
  myString.hasOwnProperty("toLowerCase")
); // false
console.log(
  "La méthode est-elle sur le Prototype ?",
  String.prototype.hasOwnProperty("toLowerCase")
); // true

// C'est ça la chaîne :
// JS cherche 'toLowerCase' sur "Hacker" -> Trouve pas.
// JS remonte au prototype (String.prototype) -> Trouve ! -> Exécute.

// 3. MANIPULATION (Ce qui mène à la pollution) ---
console.log("\n--- Modification du Prototype (Démo) ---");

// Puisque Array.prototype est un objet comme les autres...
// On peut lui ajouter une méthode qui n'existait pas !

Array.prototype.hello = function () {
  return "Je suis un tableau !";
};

let tab1 = [1, 2, 3];
let tab2 = ["a", "b"];

// Les deux tableaux ont accès à la nouvelle méthode instantanément
console.log("Tab1 :", tab1.hello());
console.log("Tab2 :", tab2.hello());

// C'est ça le danger. Si un hacker ajoute une propriété malveillante ici,
// TOUS les tableaux de l'application l'auront.
