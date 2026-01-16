Consigne : Créez un programme qui simule un ping sur plusieurs serveurs.

Créez un tableau avec 5 adresses IP de serveurs :

javascript   let serveurs = ["8.8.8.8", "1.1.1.1", "208.67.222.222", "192.168.1.1", "10.0.0.1"];

Utilisez une boucle for pour afficher pour chaque serveur :

"Ping vers [adresse IP]..."
"Temps de réponse : [numéro]ms" (utilisez i * 15 pour simuler le temps)


Ajoutez un compteur qui affiche à la fin : "Total : X serveurs testés"