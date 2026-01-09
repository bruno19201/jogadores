async function fetchData() {
    const data = await fetch('https://rickandmortyapi.com/api/character')
    const characters = await data.json()
    const array = characters.results
    let tbody = document.querySelector("tbody")
    array.map((character) => {
        let tr = document.createElement("tr")
        tr.innerHTML = `
            <td>${character.name}</td>
            <td>${character.status}</td>
            <td>${character.species}</td>
            <td>${character.gender}</td>
            <td>${character.location.name}</td>
            <td><img src="${character.image}"></td>
        `   

        tbody.appendChild(tr)
    })



}
fetchData()