//--------------------------------------------------
//LAB05 : Gadget JavaScript pour Prototype Pollution
//--------------------------------------------------

// 1. Le code légitime (Le Gadget) ---

// Imagine que c'est une librairie tierce incluse dans le site.
// Elle ne sait pas qu'elle est vulnérable.

function renderPage(userOptions) {
  console.log("Rendu de la page en cours...");

  // VOICI LE GADGET :
  // Le code vérifie si une propriété "htmlContent" existe.
  // Si oui, il l'insère directement dans le "DOM" (ici simulé par un console.log dangereux)

  if (userOptions.htmlContent) {
    console.log("DANGER : Insertion HTML détectée !");
    console.log("EXECUTION DU SINK : " + userOptions.htmlContent);
  } else {
    console.log("Affichage standard sécurisé.");
  }
}

// 2. L'utilisation normale ---

let userOptions = { showSidebar: true };
renderPage(userOptions);
// Résultat : "Affichage standard sécurisé."
// Le gadget "htmlContent" n'a pas été déclenché.

// 3. L'attaque (Pollution + Activation du Gadget) ---

console.log("\n--- ATTAQUE LANCÉE ---");

// A. La Source : On pollue le prototype via une faille de merge
// On injecte la propriété EXACTE que le gadget attend.
Object.prototype.htmlContent = "<img src=x onerror=alert(1)>";

// B. Le Déclencheur : On relance la fonction légitime avec un objet vide
let newUser = {};

// C. La Magie :
// renderPage lit newUser.htmlContent -> Il trouve notre payload dans le prototype -> Il active le Sink.
renderPage(newUser);
// Résultat : Le gadget exécute le code malveillant injecté !
