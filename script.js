function calcular() {
  let resultadoSemAtividadeFisica = document.getElementById("Resultado-sem");
  let resultadoComAtividadeFisica = document.getElementById("Resultado-com");
  let peso = document.getElementById("peso");
  let idade = document.getElementById("idade");
  let altura = document.getElementById("altura");
  let genero = document.getElementById("genero");
  let atividadeFisica = document.getElementById("atividade");
  let TMB;
  // Verificação
  if (peso.value <= 0) {
    alert("O valor de peso deve ser maior que zero");
    return;
  }
  if (idade.value < 0) {
    alert("A idade deve ser igual ou maior que zero");
    return;
  }
  if (altura.value <= 0) {
    alert("O valor de altura deve ser maior que zero");
    return;
  }

  if (genero.value === "homem") {
    TMB =
      88.362 + 13.397 * peso.value + 4.799 * altura.value - 5.677 * idade.value;
  } else if (genero.value === "mulher") {
    TMB =
      447.593 + 9.247 * peso.value + 3.098 * altura.value - 4.33 * idade.value;
  }
  resultadoSemAtividadeFisica.textContent = `${TMB.toFixed(
    2
  )} calorias por dia`;

  let NDC;
  if (atividadeFisica.value == "Nenhuma") {
    NDC = TMB + TMB * 0.21;
  } else if (atividadeFisica.value == "Atividade-moderada") {
    NDC = TMB + TMB * 0.35;
  } else if (atividadeFisica.value == "Atividade-intensa") {
    NDC = TMB + TMB * 0.45;
  }
  resultadoComAtividadeFisica.textContent = `${NDC.toFixed(
    2
  )} calorias por dia`;
}

function calculo() {
  let paginaInicial = document.getElementById("pagina-inicial");
  let paginaCalculo = document.getElementById("pagina-calculo");
  let paginaDietas = document.getElementById("Pagina-dietas");

  paginaDietas.classList.remove("ativa");
  paginaInicial.classList.remove("ativa");
  paginaCalculo.classList.add("ativa");
}

function inicio() {
  let paginaInicial = document.getElementById("pagina-inicial");
  let paginaCalculo = document.getElementById("pagina-calculo");
  let paginaDietas = document.getElementById("Pagina-dietas");

  paginaDietas.classList.remove("ativa");
  paginaCalculo.classList.remove("ativa");
  paginaInicial.classList.add("ativa");
}
function tipos() {
  let paginaInicial = document.getElementById("pagina-inicial");
  let paginaCalculo = document.getElementById("pagina-calculo");
  let paginaDietas = document.getElementById("Pagina-dietas");

  paginaDietas.classList.add("ativa");
  paginaInicial.classList.remove("ativa");
  paginaCalculo.classList.remove("ativa");
}

let btnMenu = document.getElementById("btn-menu");
let menu = document.getElementById("menu-mobile");
let overlay = document.getElementById("overlay-menu");

btnMenu.addEventListener("click", () => {
  menu.classList.add("abrir-menu");
});

menu.addEventListener("click", () => {
  menu.classList.remove("abrir-menu");
});
overlay.addEventListener("click", () => {
  menu.classList.remove("abrir-menu");
});
function toggleConteudo(elemento) {
  const conteudo = elemento.nextElementSibling;
  conteudo.style.display =
    conteudo.style.display === "block" ? "none" : "block";
}
document.addEventListener("click", function (event) {
  const todosConteudos = document.querySelectorAll(".conteudo");

  todosConteudos.forEach((conteudo) => {
    const botao = conteudo.previousElementSibling;

    // Verifica se o conteúdo está visível
    const visivel = conteudo.style.display === "block";

    // Se estiver visível e o clique foi fora do botão e do conteúdo
    if (
      visivel &&
      !conteudo.contains(event.target) &&
      !botao.contains(event.target)
    ) {
      conteudo.style.display = "none";
    }
  });
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" || event.key === "Esc") {
    const todosConteudos = document.querySelectorAll(".conteudo");
    todosConteudos.forEach((conteudo) => {
      conteudo.style.display = "none";
    });
  }
});

/*
async function enviar() {
  const msg = document.getElementById("mensagem").value;
  const res = await fetch("http://localhost:8000/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mensagem: msg })
  });
  const data = await res.json();
  document.getElementById("resposta").innerText = data.resposta;
}*/
/*
<h1 class="titulo" id="titulo">Passarinho</h1>
<button onclick="trocarCor()">Trocar cor</button>
.titulo {
  color: red;
}
function trocarCor() {
  let passarinho = document.getElementsByClassName('titulo');
  for(i = 0; i < passarinho.length; i++){
  passarinho[0].style.color = 'blue';}
}*/
