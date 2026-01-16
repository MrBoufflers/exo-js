let serveurs = ["8.8.8.8", "1.1.1.1", "208.67.222.222", "192.168.1.1", "10.0.0.1"];
let totalServer = 0
for (let i = 0; i < serveurs.length; i++) {
    console.log("ping vers : " + serveurs[i]);
    console.log("Temps de réponse :" + i*15 + "ms")
    totalServer++
}
console.log("Nombre de serveurs testés :" + totalServer);





