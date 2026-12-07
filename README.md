# 🚚 Vértice Logística — Otimizador de Rotas de Entrega (Algoritmo de Dijkstra)

Implementação em **Python 3** e **Interface Web Interativa (Control Tower)** de um motor de roteirização logística baseado em Teoria dos Grafos e no Algoritmo de Dijkstra, desenvolvido para calcular o trajeto de menor distância, tempo estimado e custo operacional entre centros de distribuição e pontos de entrega.

🔗 **[Acessar Demonstração Interativa ao Vivo (GitHub Pages)](https://fabisgb.github.io/otimizador-rotas-dijkstra/)**

---

## 🎯 Problema & Contexto Logístico

Na operação de transporte e distribuição urbana (*last-mile*), a escolha intuitiva de trajetos sem análise de malha viária gera aumento no consumo de combustível, desgaste de frota e atrasos nas janelas de entrega.

Inspirado na experiência prática de planejamento de cobertura territorial em campo, este projeto modela bairros e hubs logísticos como vértices de um grafo ponderado, garantindo matematicamente o caminho mais curto entre qualquer origem e destino.

---

## 🖥️ Funcionalidades da Torre de Controle (Frontend)

* **Grafo Regional Interativo (SVG):** Visualização da malha logística entre São Gonçalo, Niterói e Rio de Janeiro com animação passo a passo da varredura do Algoritmo de Dijkstra.
* **Simulador de Ocorrências Viárias:** Clique em qualquer trecho ou etiqueta de distância no mapa para simular interdições e observar o algoritmo recalcular o desvio em tempo real.
* **Parâmetros Operacionais Dinâmicos:** Ajuste de velocidade média ($\text{km/h}$), rendimento do veículo ($\text{km/L}$) e preço do combustível ($\text{R\$}$) com atualização instantânea dos KPIs executivos.
* **Expansão de Malha:** Cadastro dinâmico de novos bairros e conexões diretamente pela interface.
* **Modo Editorial & Modo Noturno:** Alternância de tema responsivo para desktop e dispositivos móveis.

---

## ⚙️ Como Funciona o Motor

* **Estrutura de Grafo Ponderado:** Cada ponto de entrega ou hub é representado como um nó, e as vias de ligação são arestas com peso equivalente à quilometragem real.
* **Algoritmo de Dijkstra com Fila de Prioridade (`heapq`):** Garante complexidade eficiente $O((V + E) \log V)$ para encontrar o menor percurso acumulado.
* **Indicadores Operacionais:** Calcula automaticamente:
  1. Distância total em quilômetros ($\text{km}$);
  2. Tempo estimado de percurso com base na velocidade média da via;
  3. Consumo previsto de combustível ($\text{L}$) e custo financeiro da viagem ($\text{R\$}$).

---

## 📁 Estrutura do Repositório

```text
otimizador-rotas-dijkstra/
├── index.html              # Estrutura da Torre de Controle, Favicon e Logomarca
├── style.css               # Estilização responsiva e temas Claro/Noturno
├── app.js                  # Motor Dijkstra em JavaScript + Grafo SVG interativo
├── otimizador_rotas.py     # Implementação original do motor em Python 3
└── README.md               # Documentação do projeto
```

---

## 🚀 Como Executar

### 1. Versão Web (Frontend)
Acesse diretamente pelo navegador em **[fabisgb.github.io/otimizador-rotas-dijkstra](https://fabisgb.github.io/otimizador-rotas-dijkstra/)** ou abra o arquivo `index.html` localmente.

### 2. Versão Terminal (Python 3)
O script utiliza apenas a biblioteca padrão do Python 3 (sem dependências externas):

```bash
# Clone o repositório
git clone https://github.com/Fabisgb/otimizador-rotas-dijkstra.git

# Acesse a pasta e execute o script
cd otimizador-rotas-dijkstra
python otimizador_rotas.py
```

---

## 🛠️ Tecnologias Utilizadas

* **Back-end / Algoritmo:** Python 3 (`heapq`, `typing`)
* **Front-end:** HTML5, CSS3 (Grid/Flexbox, Variáveis CSS, Animações SVG) e JavaScript (ES6+)

---

## 👩‍💻 Autora

Desenvolvido por **Fabiana Silva Guimarães** — Estudante de Ciência da Computação e Técnica em Logística.

🔗 **[Portfólio Completo](https://fabisgb.github.io/meu-portfolio/)** | **[Instagram](https://instagram.com/fabianasgb)**