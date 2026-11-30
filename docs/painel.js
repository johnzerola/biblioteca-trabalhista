"use strict";

const clt = "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm";
const notas = [
  { artigo: "3º", ancora: "art3", tema: "Relação de emprego", termos: "vínculo empregado salário subordinação pessoalidade trabalho não eventual", resumo: "O artigo define empregado e identifica elementos como prestação não eventual, dependência e salário." },
  { artigo: "29", ancora: "art29", tema: "Anotação da CTPS", termos: "carteira de trabalho admissão registro prazo", resumo: "A CLT atribui ao empregador o dever de anotar a admissão, a remuneração e as condições especiais em até cinco dias úteis." },
  { artigo: "58-A", ancora: "art58a", tema: "Tempo parcial", termos: "contrato regime jornada semanal trinta vinte e seis horas suplementares", resumo: "O dispositivo prevê jornada de até 30 horas semanais sem horas suplementares ou de até 26 horas com até seis horas suplementares por semana." },
  { artigo: "71", ancora: "art71", tema: "Intervalo intrajornada", termos: "repouso alimentação pausa duração descanso", resumo: "O intervalo depende da duração do trabalho. O § 4º trata do pagamento do período suprimido quando o mínimo é concedido apenas em parte ou deixa de ser concedido." },
  { artigo: "73", ancora: "art73", tema: "Hora noturna", termos: "adicional noturno redução noturna 22h 52 minutos trabalho", resumo: "Para o trabalho urbano, a regra estabelece adicional mínimo de 20% e hora noturna computada como 52 minutos e 30 segundos. Confira as condições e exceções do artigo." },
  { artigo: "484-A", ancora: "art484a", tema: "Extinção por acordo", termos: "rescisão mútuo consentimento aviso indenizado fgts", resumo: "Na extinção por acordo, o aviso indenizado e a indenização sobre o FGTS são devidos pela metade. As demais verbas trabalhistas são pagas integralmente." }
];

const porId = (id) => document.getElementById(id);
const normalizar = (valor) => valor.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const ignorar = new Set(["como", "para", "qual", "quais", "das", "dos", "com", "uma", "que", "art", "artigo", "clt"]);

function buscar(consulta) {
  const palavras = normalizar(consulta).match(/[a-z0-9]+/g) ?? [];
  const termos = [...new Set(palavras.filter((p) => (p.length > 1 || /^[0-9]$/.test(p)) && !ignorar.has(p)))];
  return notas.map((nota) => {
    const titulo = normalizar(`${nota.artigo} ${nota.tema}`);
    const conteudo = normalizar(`${nota.termos} ${nota.resumo}`);
    const inclui = (texto, termo) => texto.split(/[^a-z0-9]+/).includes(termo);
    const pontos = termos.reduce((total, termo) => total + (inclui(titulo, termo) ? 3 : inclui(conteudo, termo) ? 1 : 0), 0);
    return { nota, pontos };
  }).filter(({ pontos }) => pontos > 0).sort((a, b) => b.pontos - a.pontos).slice(0, 5).map(({ nota }) => nota);
}

function fonte(nota) {
  const a = document.createElement("a");
  a.href = clt + "#" + nota.ancora;
  a.textContent = `Abrir art. ${nota.artigo} na CLT oficial ↗`;
  return a;
}

function mostrar(destino, itens) {
  destino.replaceChildren();
  if (!itens.length) {
    const vazio = document.createElement("p");
    vazio.textContent = "Nenhuma nota encontrada. Tente um tema ou número de artigo.";
    destino.append(vazio);
    return;
  }
  for (const nota of itens) {
    const artigo = document.createElement("article");
    const rotulo = document.createElement("p");
    rotulo.className = "artigo";
    rotulo.textContent = `CLT · Art. ${nota.artigo}`;
    const titulo = document.createElement("h2");
    titulo.textContent = nota.tema;
    const resumo = document.createElement("p");
    resumo.textContent = nota.resumo;
    artigo.append(rotulo, titulo, resumo, fonte(nota));
    destino.append(artigo);
  }
}

for (const [form, campo, resultado] of [
  ["form-busca", "termo", "resultados"],
  ["form-minuta", "trecho", "referencias"],
  ["form-rag", "pergunta", "contexto"]
]) {
  porId(form).addEventListener("submit", (evento) => {
    evento.preventDefault();
    mostrar(porId(resultado), buscar(porId(campo).value));
  });
}

for (const botao of document.querySelectorAll("[data-query]")) {
  botao.addEventListener("click", () => {
    porId("termo").value = botao.dataset.query;
    porId("form-busca").requestSubmit();
  });
}

function navegar() {
  const alvo = document.querySelector('nav a[href="#consulta"]');
  const selecionado = [...document.querySelectorAll("nav a")].find((a) => a.hash === location.hash) ?? alvo;
  for (const a of document.querySelectorAll("nav a")) {
    if (a === selecionado) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
    porId(a.hash.slice(1)).hidden = a !== selecionado;
  }
}
addEventListener("hashchange", navegar);
navegar();
mostrar(porId("resultados"), buscar(porId("termo").value));
mostrar(porId("contexto"), buscar(porId("pergunta").value));
mostrar(porId("notas"), notas);
for (const nota of notas) {
  const item = document.createElement("li");
  item.append(`${nota.tema} · `, fonte(nota));
  porId("catalogo").append(item);
}
