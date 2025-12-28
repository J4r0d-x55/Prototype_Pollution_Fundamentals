//-----------------------------------------------------------
//LAB01 : Objet Littéral en JavaScript (key:value + méthodes)
//-----------------------------------------------------------

// 1. Création de l'Objet Littéral key:value
const user = {
  // Propriétés (Données)
  username: "wiener",
  userId: "1234",
  role: "admin",

  // Méthode (Fonction exécutable)
  // C'est une fonction attachée à une clé
  hello: function () {
    // Le mot-clé 'this' fait référence à l'objet lui-même (user)
    console.log("Bonjour, je suis " + this.username);
    console.log("Mon ID est : " + this.role);
    console.log("Mon UserID est : " + this.userId);
  },

  // Une autre méthode pour vérifier les droits
  checkAccess: function () {
    if (this.role === "admin") {
      return "Accès AUTORISÉ";
    } else {
      return "Accès REFUSÉ";
    }
  },
};

// 2. Utilisation de l'objet
console.log("--- Accès aux données ---");
console.log(user.username); // Affiche "wiener"

console.log("\n--- Exécution des méthodes ---");
// On utilise les parenthèses () pour EXÉCUTER la fonction
user.hello();

// On récupère le résultat de la fonction
let resultat = user.checkAccess();
console.log(resultat);

// 3. LA VISION "HACKER" : Détournement de méthode
console.log("\n--- Modification dynamique (Hacking) ---");

// En JS, on peut redéfinir une méthode à la volée !
// Imagine que c'est ce que fait une pollution de prototype à grande échelle
user.hello = function () {
  return "HACKED";
};
console.log(user.hello());
// La méthode originale est perdue, remplacée par une version malveillante
