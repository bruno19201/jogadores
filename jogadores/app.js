async function fetchData() {
    const data = await fetch("https://69604deee7aa517cb795b5c1.mockapi.io/jogador/jogadores")
    const characters = await data.json()
    let tbody = document.querySelector("tbody")
    characters.map((character) => {
        console.log(character);

        let tr = document.createElement("tr")
        tr.innerHTML = `
            <td>${character.nome}</td>
            <td>${character.nacionaliade}</td>
            <td>${character.clube}</td>
            <td>${character.apelido}</td>
            <td>${character.gols}</td>
            <td>${character.idade}</td>
            <td><img src="${character.imagem}"></td>
        `

        tbody.appendChild(tr)
    })



}
fetchData()