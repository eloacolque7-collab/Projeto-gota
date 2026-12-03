# Projeto Gota

Site de página única para um projeto acadêmico de front-end.

## Como abrir
1. Extraia a pasta `projeto-gota`.
2. Abra a pasta no Visual Studio Code.
3. Abra `index.html` com Live Server (ou abra o arquivo diretamente no navegador).

## Estrutura
- `index.html`: estrutura da página.
- `css/style.css`: estilos e responsividade.
- `js/script.js`: interações, calendário, meta, lembretes e animações.
- `assets/`: ilustrações SVG do personagem Gota.

## Observações
- O calendário, a meta de consumo e os horários de lembrete usam `localStorage` do navegador.
- Os lembretes são visuais dentro do site; não enviam notificações do sistema.
- O formulário de contato é demonstrativo e não envia dados para um servidor.
- As animações GSAP usam CDN e precisam de internet; o conteúdo permanece visível caso a biblioteca não carregue.
- O campo de idade não é armazenado. A meta de hidratação deve ser ajustada individualmente; o site não fornece prescrição médica.
