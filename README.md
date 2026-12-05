# Pacheco Modas

## Aluno

Jakson Pacheco Pereira - ADS 2º período

## Tema

E-commerce simplificado de moda feminina (catálogo de produtos, sem back-end real), desenvolvido como projeto da disciplina de Programação Web I (UNIALFA).

## Sobre o projeto

A Pacheco Modas é uma loja de roupas femininas desenvolvida para uso acadêmico e também como projeto inicial de um site para a loja da minha família. O site apresenta a coleção de produtos, informações sobre a loja, uma sacola de compras simulada e um formulário de contato com validação client-side.

## Tecnologias, bibliotecas e plug-ins

| Tecnologia | Uso no projeto |
|---|---|
| HTML5 semântico | `header`, `nav`, `main`, `section`, `article`, `footer` |
| CSS3 próprio | Variáveis, Flexbox, Grid, animações e media queries (`css/style.css`) |
| Bootstrap 5.3.3 | Navbar responsiva, grid (`container`/`row`/`col`), cards, modais, botões e utilitários |
| JavaScript | Sacola de compras, modal de produto, validação do formulário, rolagem suave |
| jQuery 3.7.1 | Filtro de produtos por categoria com efeito de transição (fade) |
| jQuery Mask Plugin 1.14.16 (plug-in) | Máscara do campo de telefone: `(00) 00000-0000` |
| Bootstrap Icons 1.11.3 (biblioteca) | Ícones da sacola, menu, benefícios e valores |
| Google Fonts | Fontes DM Sans e Playfair Display |

Todas as bibliotecas são carregadas por CDN.

## Funcionalidades

- 4 páginas: Início, Produtos, Sobre nós e Contato, com navegação entre elas;
- Filtro de produtos por categoria (jQuery);
- Modal com detalhes do produto (Bootstrap);
- Sacola de compras com contador, total, remoção de itens e finalização fictícia. A sacola é salva no navegador e continua ao trocar de página;
- Formulário de contato com validação de nome, e-mail, telefone (opcional) e mensagem, com máscara no telefone;
- Rolagem suave e destaque da seção ao navegar pelos links internos;
- Layout responsivo para desktop, tablet e celular (Bootstrap + media queries).

## Como executar

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` em um navegador **com acesso à internet**, pois Bootstrap, jQuery, ícones e fontes são carregados por CDN.
3. Navegue pelo menu, use os filtros em *Produtos*, adicione itens à sacola e teste o formulário em *Contato*.

Não é necessário servidor: o projeto roda direto no navegador.

## Telas do projeto

- **Início (`index.html`)**: banner da coleção, benefícios da loja, 3 produtos em destaque, resumo sobre a loja e chamada para contato.
- **Produtos (`pages/produtos.html`)**: catálogo com 6 produtos em cards, filtros por categoria (Todos, Vestidos, Blusas, Calças, Saias, Calçados, Conjuntos) e botões "Ver detalhes" e "Adicionar".
- **Sobre nós (`pages/sobre.html`)**: história da loja e cards com os valores.
- **Contato (`pages/contato.html`)**: formulário com mensagens de erro em tempo real e confirmação de envio.
- **Modais (todas as páginas)**: detalhes do produto e sacola de compras.

## Evidências visuais

### Página inicial — desktop

![Página inicial da Pacheco Modas no computador](img/prints/tela-inicial.png)

### Filtros do catálogo

![Página de produtos com filtros por categoria](img/prints/filtros.png)

### Sacola de compras

![Modal da sacola de compras](img/prints/sacola.png)

### Responsividade — celular

![Página inicial no celular](img/prints/tela-inicial-celular.jpeg)

![Página Sobre nós no celular](img/prints/sobre-celular.jpeg)

![Sacola de compras no celular](img/prints/sacola-celular.jpeg)

## Estrutura de pastas

```text
site-pacheco-modas/
├── css/
│   └── style.css
├── img/
│   ├── blusa-bella.jpg
│   ├── calca-sofia.jpg
│   ├── conjunto-luna.jpg
│   ├── prints/
│   │   ├── filtros.png
│   │   ├── sacola.png
│   │   ├── tela-inicial.png
│   │   └── ...
│   ├── saia-liz.jpg
│   ├── salto-jade.jpg
│   ├── sobre-pacheco-modas.jpg
│   └── vestido-aurora.jpg
├── js/
│   └── script.js
├── pages/
│   ├── contato.html
│   ├── produtos.html
│   └── sobre.html
├── index.html
└── README.md
```

## Navegadores testados

- Brave
- Google Chrome 
- Edge
