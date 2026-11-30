# Marco Andrade — Portfólio

> **Transformando dados de comportamento em decisões de negócio.**
> Consumer Insights · Pesquisa de Mercado · Business Intelligence · Marketing Analytics

🔗 **[marcoaeaandrade.github.io/portfolio-marco-andrade](https://marcoaeaandrade.github.io/portfolio-marco-andrade/)**

---

## O que tem aqui

Um site estático, de página única, publicado no GitHub Pages. Nenhum framework, nenhuma etapa de build: HTML, CSS e um JavaScript pequeno.

| Seção | Conteúdo |
| :-- | :-- |
| 00 · Hero | Quem sou, o que faço, números dos projetos |
| 01 · Método | Dados → Padrões → Comportamento → Hipóteses → Insights → Decisões |
| 02 · Sobre | Trajetória, os três eixos (negócio, dados, comportamento) e dados rápidos |
| 03 · Projetos | 5 cases em 8 etapas, com gráficos dos resultados reais |
| 04 · Competências | Pesquisa, Analytics, Estratégia + matriz ferramenta × onde foi usada |
| 05 · Trajetória | Linha do tempo (Gantt) e experiências no Banco BV e na Rumo |
| 06 · Escritos | Textos publicados no Substack |
| 07 · Contato | E-mail, LinkedIn, WhatsApp, currículo e redes |

### Cases

| Case | Base | Repositório |
| :-- | :-- | :-- |
| Diagnóstico de Churn | 80.000 clientes | [Consumer-Insights-Churn-Banc-rio](https://github.com/MArcoAEAandrade/Consumer-Insights-Churn-Banc-rio) |
| Performance Comercial | 1.048.567 transações | [Customer-Commercial---Analytics](https://github.com/MArcoAEAandrade/Customer-Commercial---Analytics) |
| Inclusão Financeira de Jovens Periféricos | PNADC + survey | [ic-inclusao-financeira](https://github.com/MArcoAEAandrade/ic-inclusao-financeira) |
| Nubank além das fronteiras | 18 indicadores · 3 países | [nubank-international-expansion](https://github.com/MArcoAEAandrade/nubank-international-expansion) |
| Jardim Botânico Gin — Plano de Marketing 2027 | Pesquisa secundária + plano | [PDF](docs/plano-marketing-jardim-botanico-gin-2027.pdf) |

---

## Estrutura

```text
portfolio-marco-andrade/
├── index.html          # conteúdo e estrutura
├── css/
│   ├── tokens.css      # design system: cores, tipo, espaço, movimento
│   └── custom.css      # componentes
├── js/
│   └── app.js          # menu, scroll-spy, animações, glifos do método
├── fonts/              # Archivo (variável) e IBM Plex Mono, hospedadas aqui
├── img/                # retratos (WebP + JPG), capas dos cases, og-image, favicon
├── robots.txt
└── sitemap.xml
```

## Design system

**Conceito:** Editorial Brutalism + Swiss Design + Contemporary Data Design.

| Token | Valor | Uso |
| :-- | :-- | :-- |
| `--coral` | `#F44343` | Marca. Destaque de dados, nome, CTAs. Nunca como fundo de tudo. |
| `--coral-ink` | `#B3261E` | Coral para texto pequeno sobre claro (contraste AA) |
| `--ink` | `#242424` | Texto, seções escuras, série de referência nos gráficos |
| `--paper` | `#F2F0ED` | Fundo principal |
| `--white` | `#FFFFFF` | Superfícies de imagem |

- **Tipografia:** Archivo variável — a 62% de largura e peso 850–900 é a fonte display (headlines); a 100% é o texto. IBM Plex Mono para rótulos, metadados e números.
- **Grid:** largura máxima 1440 px, margens fluidas, colunas assimétricas.
- **Forma:** cantos retos, fios de 1–2 px em vez de sombras. A única "sombra" é o deslocamento duro no hover dos botões.
- **Gráficos:** HTML/CSS puro, sem biblioteca. Coral = série que conta a história; preto = referência; cinza = contexto. Todo gráfico tem `aria-label` com os valores.
- **Movimento:** revelação e crescimento das barras ao entrar na tela. Tudo desligado com `prefers-reduced-motion`.

## Como editar

- **Textos e cases:** `index.html`. Cada case é um `<details class="case">` com 8 blocos `.step`.
- **Gráfico de barras:** `style="--v:68.8"` define a largura (0–100) da barra.
- **Cores e tamanhos:** só em `css/tokens.css`.

Para ver localmente: abra a pasta no VS Code e use o Live Server, ou rode `python -m http.server` e acesse `localhost:8000`.

---

## Contato

[LinkedIn](https://linkedin.com/in/marcoaeandrade) · [Substack](https://marcolaandrade.substack.com) · marco.andrade.ds@gmail.com
