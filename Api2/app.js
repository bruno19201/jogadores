async function fetchData() {
    const data = await fetch("https://dattebayo-api.onrender.com/characters")
    const characters = await data.json()
    const array = characters.characters
    let tbody = document.querySelector("tbody")
    array.map((character) => {
        console.log(character.debut);

        let tr = document.createElement("tr")
        tr.innerHTML = `
            <td>${character.name}</td>
            <td>${character.id}</td>
            <td>${character.family.father}</td>
            <td>${character.debut.anime}</td>
            <td><img src="${character.images[0]}"></td>
        `

        tbody.appendChild(tr)
    })



}
fetchData()