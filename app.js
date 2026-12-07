/**
 * Vértice Logística — Motor de Roteirização (Algoritmo de Dijkstra)
 * Portado da implementação Python de Fabiana Silva Guimarães
 */

class OtimizadorRotas {
  constructor() {
    this.malha = {};
    this.coords = {};
    this.bloqueios = new Set();
  }

  adicionarNo(nome, x, y) {
    if (!this.malha[nome]) this.malha[nome] = [];
    this.coords[nome] = { x, y };
  }

  chaveTrecho(a, b) {
    return [a, b].sort().join("||");
  }

  adicionarTrecho(origem, destino, distanciaKm, maoDupla = true) {
    if (!this.malha[origem]) this.adicionarNo(origem, 120 + Math.random() * 600, 80 + Math.random() * 300);
    if (!this.malha[destino]) this.adicionarNo(destino, 120 + Math.random() * 600, 80 + Math.random() * 300);

    this.malha[origem].push({ destino, peso: distanciaKm });
    if (maoDupla) {
      this.malha[destino].push({ destino: origem, peso: distanciaKm });
    }
  }

  alternarBloqueio(a, b) {
    const chave = this.chaveTrecho(a, b);
    if (this.bloqueios.has(chave)) {
      this.bloqueios.delete(chave);
    } else {
      this.bloqueios.add(chave);
    }
  }

  calcularMenorRota(origem, destino) {
    if (!this.malha[origem] || !this.malha[destino]) {
      return { rota: null, distancia: Infinity, visitados: [] };
    }

    const distancias = {};
    const anteriores = {};
    const visitados = [];
    const pq = [];

    Object.keys(this.malha).forEach((ponto) => {
      distancias[ponto] = Infinity;
      anteriores[ponto] = null;
    });

    distancias[origem] = 0;
    pq.push({ ponto: origem, dist: 0 });

    while (pq.length > 0) {
      pq.sort((a, b) => a.dist - b.dist);
      const { ponto: atual, dist: distAtual } = pq.shift();

      if (!visitados.includes(atual)) visitados.push(atual);
      if (atual === destino) break;
      if (distAtual > distancias[atual]) continue;

      for (const vizinho of this.malha[atual]) {
        if (this.bloqueios.has(this.chaveTrecho(atual, vizinho.destino))) continue;

        const novaDist = distAtual + vizinho.peso;
        if (novaDist < distancias[vizinho.destino]) {
          distancias[vizinho.destino] = novaDist;
          anteriores[vizinho.destino] = atual;
          pq.push({ ponto: vizinho.destino, dist: novaDist });
        }
      }
    }

    if (distancias[destino] === Infinity) {
      return { rota: null, distancia: Infinity, visitados };
    }

    const rota = [];
    let curr = destino;
    while (curr !== null) {
      rota.unshift(curr);
      curr = anteriores[curr];
    }

    return { rota, distancia: distancias[destino], visitados };
  }
}

// Inicialização da Malha Regional (São Gonçalo / Niterói / Rio)
const sistema = new OtimizadorRotas();

const nosIniciais = [
  ["CD Alcântara", 760, 140],
  ["Mutondo", 650, 95],
  ["Colubandê", 660, 235],
  ["Centro São Gonçalo", 535, 95],
  ["Tribobó", 545, 275],
  ["Neves", 415, 110],
  ["Caramujo", 435, 295],
  ["Barreto", 315, 165],
  ["Fonseca", 335, 275],
  ["Centro Niterói", 220, 315],
  ["Icaraí", 220, 415],
  ["Ponte Rio-Niterói", 195, 140],
  ["Hub Logístico Caju (RJ)", 75, 110],
];

nosIniciais.forEach(([nome, x, y]) => sistema.adicionarNo(nome, x, y));

const trechosIniciais = [
  ["CD Alcântara", "Mutondo", 3.2],
  ["CD Alcântara", "Colubandê", 4.5],
  ["Mutondo", "Centro São Gonçalo", 2.8],
  ["Colubandê", "Tribobó", 3.6],
  ["Centro São Gonçalo", "Neves", 5.4],
  ["Tribobó", "Caramujo", 4.1],
  ["Neves", "Barreto", 3.0],
  ["Caramujo", "Fonseca", 3.8],
  ["Barreto", "Fonseca", 2.5],
  ["Fonseca", "Centro Niterói", 4.2],
  ["Barreto", "Ponte Rio-Niterói", 3.5],
  ["Centro Niterói", "Icaraí", 3.4],
  ["Ponte Rio-Niterói", "Hub Logístico Caju (RJ)", 13.8],
];

trechosIniciais.forEach(([o, d, km]) => sistema.adicionarTrecho(o, d, km));

// Elementos da Interface
const originSelect = document.getElementById("originSelect");
const destSelect = document.getElementById("destSelect");
const graphSvg = document.getElementById("graphSvg");
const speedRange = document.getElementById("speedRange");
const consumoRange = document.getElementById("consumoRange");
const precoRange = document.getElementById("precoRange");

let rotaAtual = [];
let clickToggle = true;

function popularSelects() {
  const origemVal = originSelect.value || "CD Alcântara";
  const destVal = destSelect.value || "Hub Logístico Caju (RJ)";
  const pontos = Object.keys(sistema.malha);

  originSelect.innerHTML = pontos.map((p) => `<option value="${p}">${p}</option>`).join("");
  destSelect.innerHTML = pontos.map((p) => `<option value="${p}">${p}</option>`).join("");

  originSelect.value = pontos.includes(origemVal) ? origemVal : pontos[0];
  destSelect.value = pontos.includes(destVal) ? destVal : pontos[pontos.length - 1];
}

function atualizarKPIs(rota, distancia) {
  const velocidade = parseFloat(speedRange.value);
  const consumo = parseFloat(consumoRange.value);
  const preco = parseFloat(precoRange.value);

  document.getElementById("speedVal").textContent = `${velocidade} km/h`;
  document.getElementById("consumoVal").textContent = `${consumo.toFixed(1)} km/L`;
  document.getElementById("precoVal").textContent = `R$ ${preco.toFixed(2).replace(".", ",")}`;

  const stepsBox = document.getElementById("itinerarySteps");
  const statusPill = document.getElementById("routeStatus");

  if (!rota) {
    document.getElementById("kpiDist").textContent = "Sem Rota";
    document.getElementById("kpiStops").textContent = "Via bloqueada ou desconectada";
    document.getElementById("kpiTime").textContent = "--";
    document.getElementById("kpiFuel").textContent = "--";
    document.getElementById("kpiCost").textContent = "--";
    statusPill.textContent = "Bloqueado";
    stepsBox.innerHTML = `<span class="empty-msg">Nenhuma conexão disponível entre os pontos selecionados.</span>`;
    return;
  }

  const tempoMin = (distancia / velocidade) * 60;
  const litros = distancia / consumo;
  const custo = litros * preco;

  document.getElementById("kpiDist").textContent = `${distancia.toFixed(2)} km`;
  document.getElementById("kpiStops").textContent = `${rota.length - 1} trecho(s) otimizado(s)`;
  document.getElementById("kpiTime").textContent = `${Math.round(tempoMin)} min`;
  document.getElementById("kpiSpeed").textContent = `Média de ${velocidade} km/h`;
  document.getElementById("kpiFuel").textContent = `${litros.toFixed(2)} L`;
  document.getElementById("kpiEfficiency").textContent = `Rendimento ${consumo.toFixed(1)} km/L`;
  document.getElementById("kpiCost").textContent = `R$ ${custo.toFixed(2).replace(".", ",")}`;
  document.getElementById("kpiPrice").textContent = `Combustível R$ ${preco.toFixed(2).replace(".", ",")}/L`;

  statusPill.textContent = "Rota Ótima Ativa";
  stepsBox.innerHTML = rota
    .map((ponto, idx) => {
      const cls = idx === 0 ? "start" : idx === rota.length - 1 ? "end" : "";
      const arrow = idx < rota.length - 1 ? `<span class="step-arrow">→</span>` : "";
      return `<span class="step-chip ${cls}">${ponto}</span>${arrow}`;
    })
    .join("");
}

function renderizarGrafo(visitadosAnim = []) {
  const ns = "http://www.w3.org/2000/svg";
  graphSvg.innerHTML = "";

  const origem = originSelect.value;
  const destino = destSelect.value;

  const arestasUnicas = new Map();
  Object.entries(sistema.malha).forEach(([u, lista]) => {
    lista.forEach(({ destino: v, peso }) => {
      const chave = sistema.chaveTrecho(u, v);
      if (!arestasUnicas.has(chave)) {
        arestasUnicas.set(chave, { u, v, peso, chave });
      }
    });
  });

  const paresRota = new Set();
  for (let i = 0; i < rotaAtual.length - 1; i++) {
    paresRota.add(sistema.chaveTrecho(rotaAtual[i], rotaAtual[i + 1]));
  }

  // Desenhar Arestas
  arestasUnicas.forEach(({ u, v, peso, chave }) => {
    const p1 = sistema.coords[u];
    const p2 = sistema.coords[v];
    const bloqueada = sistema.bloqueios.has(chave);
    const naRota = paresRota.has(chave);

    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", p1.x);
    line.setAttribute("y1", p1.y);
    line.setAttribute("x2", p2.x);
    line.setAttribute("y2", p2.y);
    line.classList.add("edge-line");
    if (bloqueada) line.classList.add("blocked");
    else if (naRota) line.classList.add("active-route");

    line.addEventListener("click", () => {
      sistema.alternarBloqueio(u, v);
      atualizarBloqueiosUI();
      executarSimulacao(false);
    });
    graphSvg.appendChild(line);

    // Etiqueta de Distância
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;

    const gBadge = document.createElementNS(ns, "g");
    gBadge.classList.add("edge-badge");
    gBadge.addEventListener("click", () => {
      sistema.alternarBloqueio(u, v);
      atualizarBloqueiosUI();
      executarSimulacao(false);
    });

    const rect = document.createElementNS(ns, "rect");
    rect.setAttribute("x", mx - 21);
    rect.setAttribute("y", my - 10);
    rect.setAttribute("width", 42);
    rect.setAttribute("height", 20);
    rect.setAttribute("rx", 6);
    rect.setAttribute("fill", bloqueada ? "#dc2626" : naRota ? "#581c87" : "#1e1630");
    rect.setAttribute("stroke", naRota ? "#f59e0b" : "#6b21a8");
    rect.setAttribute("stroke-width", "1");

    const text = document.createElementNS(ns, "text");
    text.setAttribute("x", mx);
    text.setAttribute("y", my + 4);
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("font-size", "10");
    text.setAttribute("font-family", "JetBrains Mono, monospace");
    text.setAttribute("font-weight", "600");
    text.setAttribute("fill", "#fef3c7");
    text.textContent = bloqueada ? "✕" : `${peso}km`;

    gBadge.appendChild(rect);
    gBadge.appendChild(text);
    graphSvg.appendChild(gBadge);
  });

  // Desenhar Nós (Vértices)
  Object.entries(sistema.coords).forEach(([nome, { x, y }]) => {
    const gNode = document.createElementNS(ns, "g");

    const circle = document.createElementNS(ns, "circle");
    circle.setAttribute("cx", x);
    circle.setAttribute("cy", y);
    circle.setAttribute("r", nome === origem || nome === destino ? 11 : 8.5);
    circle.classList.add("node-circle");

    if (visitadosAnim.includes(nome)) circle.classList.add("visiting");
    if (rotaAtual.includes(nome)) circle.classList.add("in-route");
    if (nome === origem) circle.classList.add("is-origin");
    if (nome === destino) circle.classList.add("is-dest");

    circle.addEventListener("click", () => {
      if (clickToggle) {
        originSelect.value = nome;
      } else {
        destSelect.value = nome;
      }
      clickToggle = !clickToggle;
      executarSimulacao(false);
    });

    const label = document.createElementNS(ns, "text");
    label.setAttribute("x", x);
    label.setAttribute("y", y - 16);
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("font-size", "11.5");
    label.setAttribute("font-weight", rotaAtual.includes(nome) ? "700" : "500");
    label.setAttribute("fill", "currentColor");
    label.textContent = nome;

    gNode.appendChild(circle);
    gNode.appendChild(label);
    graphSvg.appendChild(gNode);
  });
}

function atualizarBloqueiosUI() {
  const list = document.getElementById("blockedList");
  if (sistema.bloqueios.size === 0) {
    list.innerHTML = `<li class="empty-msg">Nenhuma via interditada no momento.</li>`;
    return;
  }
  list.innerHTML = Array.from(sistema.bloqueios)
    .map((chave) => {
      const [a, b] = chave.split("||");
      return `<li class="blocked-item"><span>🚧 ${a} ↔ ${b}</span></li>`;
    })
    .join("");
}

function executarSimulacao(animar = true) {
  const origem = originSelect.value;
  const destino = destSelect.value;
  const { rota, distancia, visitados } = sistema.calcularMenorRota(origem, destino);

  if (!animar) {
    rotaAtual = rota || [];
    atualizarKPIs(rota, distancia);
    renderizarGrafo();
    return;
  }

  rotaAtual = [];
  let i = 0;
  const interval = setInterval(() => {
    i++;
    renderizarGrafo(visitados.slice(0, i));
    if (i >= visitados.length) {
      clearInterval(interval);
      rotaAtual = rota || [];
      atualizarKPIs(rota, distancia);
      renderizarGrafo();
    }
  }, 65);
}

// Eventos
document.getElementById("runDijkstraBtn").addEventListener("click", () => executarSimulacao(true));
originSelect.addEventListener("change", () => executarSimulacao(false));
destSelect.addEventListener("change", () => executarSimulacao(false));

document.getElementById("swapBtn").addEventListener("click", () => {
  const temp = originSelect.value;
  originSelect.value = destSelect.value;
  destSelect.value = temp;
  executarSimulacao(false);
});

[speedRange, consumoRange, precoRange].forEach((el) => {
  el.addEventListener("input", () => executarSimulacao(false));
});

document.getElementById("clearBlocksBtn").addEventListener("click", () => {
  sistema.bloqueios.clear();
  atualizarBloqueiosUI();
  executarSimulacao(false);
});

document.getElementById("presetHub").addEventListener("click", (e) => {
  document.querySelectorAll(".btn-chip").forEach((b) => b.classList.remove("active"));
  e.target.classList.add("active");
  originSelect.value = "CD Alcântara";
  destSelect.value = "Hub Logístico Caju (RJ)";
  speedRange.value = 35;
  executarSimulacao(true);
});

document.getElementById("presetLastMile").addEventListener("click", (e) => {
  document.querySelectorAll(".btn-chip").forEach((b) => b.classList.remove("active"));
  e.target.classList.add("active");
  originSelect.value = "CD Alcântara";
  destSelect.value = "Icaraí";
  speedRange.value = 28;
  executarSimulacao(true);
});

document.getElementById("addEdgeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const o = document.getElementById("newOrigin").value.trim();
  const d = document.getElementById("newDest").value.trim();
  const km = parseFloat(document.getElementById("newDist").value);

  if (o && d && km > 0) {
    sistema.adicionarTrecho(o, d, km);
    popularSelects();
    originSelect.value = o;
    destSelect.value = d;
    executarSimulacao(true);
    e.target.reset();
  }
});

// Alternância de Tema
document.getElementById("themeToggle").addEventListener("click", () => {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";
  html.setAttribute("data-theme", isDark ? "light" : "dark");
  document.getElementById("themeIcon").textContent = isDark ? "🌙" : "☀️";
  document.getElementById("themeLabel").textContent = isDark ? "Modo Noturno" : "Modo Editorial";
});

// Inicialização
popularSelects();
executarSimulacao(false);