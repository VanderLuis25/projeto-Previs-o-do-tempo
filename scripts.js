const chave = "288edfbbfb30e246287ca33cfdd3d1b1";

function colocaNaTela(dados) {
  console.log(dados);

  document.querySelector(".cidade").innerHTML = "Tempo em " + dados.name;
  document.querySelector(".temp").innerHTML =
    Math.floor(dados.main.temp) + "°C";
  document.querySelector(".descricao").innerHTML = dados.weather[0].description;
  document.querySelector(".Umidade").innerHTML =
    Math.floor(dados.main.humidity) + "%";
  document.querySelector(".temp_max").innerHTML =
    Math.floor(dados.main.temp_max) + "°C";
  document.querySelector(".temp_min").innerHTML =
    Math.floor(dados.main.temp_min) + "°C";
  document.querySelector(".icone").src =
    "https://openweathermap.org/img/wn/" + dados.weather[0].icon + ".png";
}

async function buscarCidade(cidade) {
  try {
    let dados = await fetch(
      "https://api.openweathermap.org/data/2.5/weather?q=" +
        cidade +
        "&appid=" +
        chave +
        "&lang=pt_br" +
        "&units=metric"
    ).then((resposta) => resposta.json());
    colocaNaTela(dados);

    let dadosPrevisao = await fetch(
      "https://api.openweathermap.org/data/2.5/forecast?q=" +
        cidade +
        "&appid=" +
        chave +
        "&lang=pt_br&units=metric"
    ).then((resposta) => resposta.json());

    colocarPrevisaoNosCards(dadosPrevisao);
  } catch (erro) {
    console.error("Erro ao buscar dados:", erro);

  }
}

function cliqueiNoBotao() {
  let cidade = document.querySelector(".input-cidade").value;
  buscarCidade(cidade);
}

function colocarPrevisaoNosCards(dadosPrevisao) {
  console.log("Dados da previsão (5 dias):", dadosPrevisao);

  // Filtra a lista para pegar apenas uma previsão por dia (ao meio-dia)
  const previsoesDiarias = dadosPrevisao.list.filter((previsao) =>
    previsao.dt_txt.includes("12:00:00")
  );

  const cards = document.querySelectorAll(".card");

  previsoesDiarias.forEach((previsao, index) => {
    if (index < cards.length) {
      const card = cards[index];
      const data = new Date(previsao.dt_txt);
      const diaSemana = data.toLocaleDateString("pt-BR", { weekday: "short" });

      card.querySelector("h3").innerHTML =
        diaSemana.charAt(0).toUpperCase() + diaSemana.slice(1);
      card.querySelector(
        ".icone-card"
      ).src = `https://openweathermap.org/img/wn/${previsao.weather[0].icon}.png`;
      card.querySelector(".temp-card").innerHTML =
        Math.floor(previsao.main.temp) + "°C";
    }
  });
}

function adicionarCards() {
  let container = document.querySelector(".container-cards");// Seleciona o campo de input e o botão de busca do seu HTML
  const input = document.querySelector(".input-cidade");
  const button = document.querySelector(".caixa-busca button");
  
  // Adiciona um "escutador" para o evento de "tecla pressionada" no campo de input
  input.addEventListener("keyup", function(event) {
      // Verifica se a tecla pressionada foi a "Enter"
      if (event.key === "Enter") {
          // Se foi, simula um clique no botão de busca
          button.click();
      }
  });
  
  for (let i = 0; i < 5; i++) {
    let card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
            <h3>Dia</h3>
            <img src="" class="icone-card">
            <p class="temp-card">0°C</p>`;
    container.appendChild(card);
  }
}
adicionarCards();
