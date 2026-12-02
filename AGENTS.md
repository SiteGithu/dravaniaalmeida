# AGENTS.md

## Visão geral
Site estático de uma página para a clínica Vânia Almeida (estética avançada, João Pessoa – PB). Sem framework e sem build: o Netlify publica a pasta `public/` diretamente (ver `netlify.toml`).

## Arquivos
- `public/index.html` – marcação de todas as seções, na mesma estrutura do site de referência https://draacsavitoria.netlify.app/ (topo com logo vetorial + foto em moldura oval ao lado, resultados, procedimentos, frase, pilares, faixa de chamada, links, rodapé, botão flutuante). Ícones ficam em um sprite SVG inline no início do `<body>` (`<symbol id="...">`, usados com `<use href="#id">`).
- `public/styles.css` – tokens de cor/fonte em `:root` (paleta creme/espresso/dourado da referência); variações por classes no `<body>` (`frame-oval`, `motion-editorial` etc.); `.rv` anima na entrada quando o `<body>` recebe a classe `js`.
- `public/main.js` – comportamento: comparador antes/depois (`.compare` usa a variável CSS `--pos` controlada por um `<input type=range>` invisível), carrossel com troca por opacidade, botão flutuante, vCard (dados em `CFG` no topo) e compartilhamento.
- `public/img/` – imagens originais; sempre referenciar via Netlify Image CDN: `/.netlify/images?url=/img/<arquivo>&w=<largura>&fm=webp`.

## Decisões e regras de conteúdo
- Conteúdo baseado exclusivamente no site antigo (https://sitegithu.github.io/VaniaAlmeida/). **Não exibir preços nem quantidade de sessões/fios** nos procedimentos — pedido explícito da cliente.
- Imagens de antes/depois são posicionadas pelo nome do arquivo enviado (Harmonização facial, Preenchimento labial, Rinomodelação). A foto principal é `doutora.jpeg` ("Nova foto da doutora").
- Estrutura e visual devem seguir a referência https://draacsavitoria.netlify.app/ (pedido da cliente); não adicionar seções que a referência não tem (galeria da clínica e mapa foram removidos).
- Todos os botões de agendamento abrem o WhatsApp `https://wa.me/558381825128` com mensagem pronta; o telefone exibido é (83) 8182-5128. Não usar Calendly.
- Textos em português do Brasil.
