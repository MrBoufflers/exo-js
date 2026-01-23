CONSIGNES
1.	L'élément ayant l'id "main-title" (méthode : getElementById)
2.	Tous les éléments ayant la classe "texte" (méthode : getElementsByClassName)
3.	Tous les éléments li (méthode : querySelectorAll)
4.  console.log de tout ça !

Méthode	Exemple
getElementById : document.getElementById('monId')
getElementsByClassName : document.getElementsByClassName('maClasse')
querySelector :	document.querySelector('.maClasse')
querySelectorAll : document.querySelectorAll('p')
================================
Objectif
Créer une mini application de liste de tâches.

Consignes
Votre page HTML doit contenir :
•	Un champ de saisie pour entrer une tâche
•	Un bouton "Ajouter"
•	Une liste ul vide avec l'id "listeTaches"

En JavaScript :
1.	Au clic sur le bouton, récupérez le contenu du champ
2.	Créez un élément li contenant ce texte
3.	Ajoutez ce li à la liste ul
4.	Videz le champ de saisie après l'ajout
5.	Bonus : ajoutez un bouton "Supprimer" sur chaque tâche qui la supprime de la liste
