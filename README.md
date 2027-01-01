# Lar de idosos

Site de doações para um lar de idosos fictício, desenvolvido como projeto durante a faculdade.

## Sobre o projeto

O site apresenta a instituição, os cuidados oferecidos e a rotina dos residentes, e mostra como ajudar: com uma doação via Pix, com itens ou com trabalho voluntário.

> Projeto acadêmico e demonstrativo. A instituição, os endereços, os contatos e a chave Pix são fictícios.

## Funcionalidades

- Página inicial com quem somos, cuidados, rotina, impacto das doações e dúvidas frequentes
- Doação via Pix de R$ 20, R$ 30 ou outro valor, com geração de QR Code
- Botão para copiar o código Pix
- Lista de itens e serviços aceitos e pontos de coleta
- Layout adaptado para celular

## Tecnologias

- HTML, CSS e JavaScript
- [jQuery](https://jquery.com/)
- [SweetAlert2](https://sweetalert2.github.io/) para as notificações
- [QRCode.js](https://github.com/davidshimjs/qrcodejs) para o QR Code

## Como executar

Não precisa de servidor: abra o arquivo `index.html` no navegador. É necessário ter internet para carregar o jQuery, o SweetAlert2 e as fontes.

## Estrutura

```
├── index.html          Página inicial
├── Doacao.html         Página de doação
├── Css/estilo.css      Estilos
├── imagem/             Logo e fotos
└── Scripts/
    ├── Javascript.js   Doação e dados do Pix
    ├── montapix.js     Montagem do código Pix
    ├── qrcode.min.js   Geração do QR Code
    └── ui.js           Menu e botão de copiar
```

## Sobre o Pix

O QR Code segue o formato do Pix, mas usa uma chave inexistente, então nenhum pagamento é concluído.