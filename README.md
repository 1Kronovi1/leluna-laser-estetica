# Le Luna · Laser e Estética

Site estático (HTML + CSS + JS) — pronto para abrir no VSCode e editar.

## Estrutura

```
leluna/
├── index.html      → Marcação completa do site
├── styles.css      → Design system + estilos
├── script.js       → Loader, cursor, reveals, slider, dados
└── assets/         → Imagens (.jpg)
```

## Como rodar

Abra `index.html` direto no navegador, ou rode um servidor local:

```bash
# Python
python3 -m http.server 8000

# Node (qualquer um destes)
npx serve .
```

Acesse http://localhost:8000

## Editar

- **Cores e tipografia:** topo do `styles.css` (variáveis `:root`).
- **Conteúdo dos cards (Procedimentos, Tecnologias, Depoimentos, Diferenciais):** arrays no início do `script.js`.
- **Textos do Hero, Sobre, CTA, Footer:** diretamente no `index.html`.
- **Imagens:** substitua os arquivos em `assets/` mantendo os mesmos nomes.

## Fontes

Carregadas via Google Fonts:
- Cormorant Garamond (display)
- Inter (sans)
- JetBrains Mono (mono)
