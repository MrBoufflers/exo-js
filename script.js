console.log("Hello world")
let nomEquipement = "Switch Cisco 2960";
let nombrePorts = 24;
let estActif = true;
let adresseIP = "192.168.1.254";
let debit = 1000.5;


console.log("Nom : " + nomEquipement)
console.log("Nombre de ports : " + nombrePorts);
console.log("Statut actif : " + estActif);
console.log("Adresse IP : " + adresseIP);
console.log("Débit : " + debit + " Mbps");

console.log("============ IF ELSE ============")

let motDePasse = "Cyber2024!"
let longeur = motDePasse.length

console.log("Mot de passe : " + motDePasse)
console.log("Longeur : "+ longeur + " caractères")

if (longeur < 6) {
    console.log("Sécurité faible")
    console.log("Recommandation : utilisez au moins 6 caractères")
} else if (longeur < 10) {
    console.log("Sécurité moyenne")
    console.log("Recommandation : utilisez au moins 10 caractères")
} else {
    console.log("Sécurité forte")
}


let vitesse = 100

if (vitesse === 0) {
    console.log("ERROR : pas de connexion")
} else {
    if (vitesse < 10) {
        console.log("Connexion LENTE - Vérifier les câbles")
    } else if (vitesse < 100) {
        console.log( "Connexion CORRECTE - Débit standard")
    } else if ( vitesse < 1000) {
        console.log("Connexion rapide")
    } else if (vitesse >= 1000) {
        console.log("Connexion très rapide")
    }
}


console.log("====== Boucle FOR ======")

let decompte = 10

for (let i = 0; decompte > 0;  i++) {
    console.log("Décompte : ", decompte)
    decompte --
}

let ports = [20, 80, 443, 3306, 8080];
console.log(ports[2])

for (let i = 0; i < ports.length; i++) {
    console.log("Port :" + ports[i])
}




let serveurs = ["8.8.8.8", "1.1.1.1", "208.67.222.222", "192.168.1.1", "10.0.0.1"];
let TotalServeurs = 0

for (let i = 0; i < serveurs.length; i++) {
    console.log("Serveur :" + serveurs[i])
    console.log("Temps de réponse :" + i*15 + "ms") 
    TotalServeurs ++
}

console.log("Total :" + TotalServeurs)
