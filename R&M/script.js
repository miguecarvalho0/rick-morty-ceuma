let page = 1;
let searchQuery = "";
const container = document.getElementById("character-list");
const searchInput = document.getElementById("search");
const loadMoreBtn = document.getElementById("load-more");
async function carregarPersonagens(reset = false) {
    if (reset) {
        container.innerHTML = "";
        page = 1;
    }
    const url = `https://rickandmortyapi.com/api/character?page=${page}${searchQuery ? `&name=${searchQuery}` : ""}`;
    try {
        const res = await fetch(url);

        const data = await res.json();
        // Lógica para esconder/mostrar o botão
        if (!data.info || !data.info.next) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'block';
        }
        if (data.error) {
            container.innerHTML = "<p>Nenhum personagem encontrado.</p>";
            loadMoreBtn.style.display = 'none';
            return;
        }
        container.innerHTML += data.results
            .map(p => `
<div class="character-card"
onclick="location.href='ch.html?id=${p.id}'">
<img src="${p.image}" alt="${p.name}">
<h3>${p.name}</h3>
<p class="species-text">${p.species}</p>
</div>
`).join("");
    } catch {
        container.innerHTML = "<p>Erro ao carregar personagens.</p>";
        loadMoreBtn.style.display = 'none';
    }
}
// Incrementa a página e carrega mais
loadMoreBtn.onclick = () => {
    page++;
    carregarPersonagens();
};
// Gerencia a busca
searchInput.oninput = e => {
    searchQuery = e.target.value.trim();
    carregarPersonagens(true);
};
// Carrega a primeira página ao iniciar

carregarPersonagens();