const galeria = document.getElementById("galeria");
const botoesFiltro = document.querySelectorAll(".filtros button");

function exibirAnimais(categoria = "Todos") {
  galeria.innerHTML = "";

  const animaisFiltrados =
    categoria === "Todos"
      ? animais
      : animais.filter((animal) => animal.categoria === categoria);

  animaisFiltrados.forEach((animal) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
            <img src="${animal.imagem}" alt="${animal.nome}">
            <div class="card-content">
                <h3>${animal.nome}</h3>
                <p class="categoria">${animal.categoria}</p>
            </div>
        `;

    galeria.appendChild(card);
  });
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    exibirAnimais(botao.dataset.categoria);
  });
});

exibirAnimais();
