# Vânia Almeida · Clínica de Estética Avançada

Site de uma página da clínica de estética Vânia Almeida (João Pessoa – PB), no estilo "link na bio": apresentação, resultados de antes e depois, procedimentos, galeria da clínica, localização e atalhos de contato/agendamento.

## Tecnologias

- HTML, CSS e JavaScript puros, sem etapa de build
- Netlify (hospedagem estática) e Netlify Image CDN (`/.netlify/images`) para entregar as fotos redimensionadas em WebP
- Fontes Cormorant Garamond e Jost (Google Fonts)

## Rodar localmente

```bash
netlify dev
```

ou sirva a pasta `public/` com qualquer servidor estático (as imagens via `/.netlify/images` só funcionam com `netlify dev` ou no deploy).

## Estrutura

- `public/index.html` – todo o conteúdo da página
- `public/styles.css` – estilos e cores (variáveis em `:root`)
- `public/main.js` – comparador antes/depois, carrossel, galeria ampliada, salvar contato e compartilhar
- `public/img/` – fotos (os nomes indicam onde cada uma é usada)
