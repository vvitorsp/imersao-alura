let dados = [];
let cardContainer = document.querySelector(".card-container");
let campoBusca = document.querySelector("input");

async function carregarDados() {
    let resposta = await fetch("data.json"); //fetch - conexão com coisas externas ao codigo, neste caso o arquivo JSON.
    // await espera eu abrir meu arquivo antes de passar para proxima linha
    dados = await resposta.json(); // converte o arquivo de resposta que esta uma json de texto para objeto/array para guardar na minha variavel dados. 
    renderizaCards(dados);
}

function iniciarBusca() {
    const termoBusca = campoBusca.value.toLowerCase();

    if (!termoBusca) {
        renderizaCards(dados);
        return;
    }

    const dadosFiltrados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizaCards(dadosFiltrados);
}

function renderizaCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome} </h2>
        <p>${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

carregarDados(); // Carrega os dados assim que o script é executado