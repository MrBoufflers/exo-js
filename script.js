
// const mainTitle2 = document.querySelector("#main-title")
// console.log(mainTitle)


// const textes2 = document.querySelectorAll(".texte")

// console.log(textes)

// const allLi = document.querySelectorAll("li")
// console.log(allLi)


////////////////////////////////////

// const btnClick = document.querySelector("#btnClick")
// const inputTxt = document.querySelector("#inputTxt")
// const resultat = document.querySelector("#resultat")

// btnClick.addEventListener('click', () => {
//     console.log("Bouton cliqué !")
// })

// inputTxt.addEventListener('input', (e) => {
//     resultat.textContent = e.target.value
// })

// btnClick.addEventListener('mouseenter', () => {
//     btnClick.style.backgroundColor = '#28a745'
// })
// btnClick.addEventListener('mouseleave', () => {
//     btnClick.style.backgroundColor = '#fff'
// })

const titre = document.querySelector("#title")
const zone = document.querySelector("#zone")
const btnAjouter = document.querySelector("#add")
const btnSupprimer = document.querySelector("#remove")

titre.textContent = "Nouveau titre !"
zone.innerHTML = 
`
<ul>
    <li>Premier element</li>
    <li>Deuxième element</li>
    <li>Troisième element</li>
</ul>
`

btnAjouter.addEventListener('click', () => {
    const p = document.createElement('p')
    p.textContent = "Nouveau paragraphe"
    zone.appendChild(p)
})

btnSupprimer.addEventListener('click', () => {
    const paragraphes = zone.querySelectorAll('p')
    if (paragraphes.length > 0) {
        paragraphes[paragraphes.length -1].remove()
    }
})






