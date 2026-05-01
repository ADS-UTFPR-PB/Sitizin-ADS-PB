# 🐦‍⬛ CA-ADS — Centro Acadêmico de ADS
### UTFPR — Câmpus Pato Branco

Site oficial do Centro Acadêmico de Análise e Desenvolvimento de Sistemas da UTFPR Pato Branco.

---

## 📂 Topologia de Pastas

```
ca-ads-utfpr/
│
├── index.html              ← Página principal (edite eventos aqui)
│
├── assets/
│   ├── css/
│   │   └── style.css       ← Estilos do site
│   │
│   ├── js/
│   │   └── main.js         ← Lógica: calendário, nav, animações
│   │
│   └── img/
│       └── (coloque imagens aqui futuramente)
│
└── README.md               ← Este arquivo
```

---

## 🚀 Como publicar no GitHub Pages

### 1. Crie o repositório

1. Acesse [github.com](https://github.com) e faça login
2. Clique em **New repository**
3. Nome sugerido: `ca-ads-utfpr` (ou `ca-ads.github.io`)
4. Deixe **Public**
5. **NÃO** marque "Add README" (já temos um)
6. Clique em **Create repository**

### 2. Faça upload dos arquivos

**Opção A — Interface Web (mais fácil):**
1. Dentro do repositório criado, clique em **uploading an existing file**
2. Arraste TODOS os arquivos e pastas (mantenha a estrutura)
3. Clique em **Commit changes**

**Opção B — Git (recomendado):**
```bash
git init
git add .
git commit -m "feat: primeiro commit — CA-ADS UTFPR Pato Branco"
git branch -M main
git remote add origin https://github.com/SEU_USER/ca-ads-utfpr.git
git push -u origin main
```

### 3. Ative o GitHub Pages

1. No repositório → **Settings** → **Pages** (menu lateral)
2. Em **Source**, selecione: `Deploy from a branch`
3. Branch: `main` / Folder: `/ (root)`
4. Clique em **Save**
5. Aguarde ~1 minuto
6. Seu site estará em: `https://SEU_USER.github.io/ca-ads-utfpr`

> **Dica:** Se o repositório se chamar `ca-ads-utfpr.github.io`, o site ficará em `https://ca-ads-utfpr.github.io` (sem subpasta).

---

## ✏️ Como atualizar eventos

### No `index.html`
Localize o comentário `LISTA DE EVENTOS — EDITE AQUI!` e copie/edite os blocos:

```html
<article class="event-card fade-up">
  <div class="event-date">
    <div class="event-day">15</div>   ← dia
    <div class="event-mon">Jun</div>  ← mês abreviado
  </div>
  <div class="event-info">
    <span class="event-tag tag-ac">📚 Workshop</span>  ← tag (veja abaixo)
    <h3 class="event-title">Título do Evento</h3>
    <p class="event-desc">Descrição breve do evento.</p>
  </div>
</article>
```

**Tags disponíveis:**
| Classe     | Cor     | Uso           |
|------------|---------|---------------|
| `tag-ac`   | Azul    | Acadêmico     |
| `tag-so`   | Vermelho| Social        |
| `tag-tc`   | Dourado | Tech/Workshop |
| `tag-re`   | Verde   | Reunião       |

### No `assets/js/main.js`
Localize `EVENT_DAYS` e adicione as datas com eventos para marcar no calendário:

```js
const EVENT_DAYS = {
  '2026-5-15': true,  // formato: 'ANO-MES-DIA' (sem zeros à esquerda no mês/dia)
  '2026-6-3':  true,
};
```

---

## 🔗 Links para atualizar

Antes de publicar, substitua nos arquivos:

| Placeholder           | Substitua por                    |
|-----------------------|----------------------------------|
| `seu_ca_ads`          | @ do Instagram do CA             |
| `seugrupowpp`         | número/link do grupo WhatsApp    |
| `seu_ca_ads` (GitHub) | usuário do GitHub do CA          |
| `ca.ads@utfpr.edu.br` | e-mail real do CA                |
| `Nome do Presidente`  | nome real dos membros            |

---

## 🛠️ Stack

- HTML5 semântico
- CSS3 puro (variáveis, grid, flexbox, animações)
- JavaScript vanilla (sem dependências)
- Fontes: Google Fonts (Gothic, Cinzel, Fira Code)

**Compatibilidade:** Chrome, Firefox, Safari, Edge — desktop e mobile.

---

*Dark Mode Only · CA-ADS · UTFPR Pato Branco*
