# Maré Fresca

**[Abrir a demonstração](https://orliquel.github.io/mare-fresca/)** · [Explorar o cardápio](https://orliquel.github.io/mare-fresca/#menu)

Projeto de front-end para um restaurante fictício de peixes e frutos do mar. O cliente escolhe pratos e bebidas, ajusta quantidades e confere o valor antes de abrir o WhatsApp com o pedido já escrito.

[![Página inicial da Maré Fresca com salmão grelhado e acesso ao cardápio](preview.jpg)](https://orliquel.github.io/mare-fresca/)

## Experimente em um minuto

1. Abra o cardápio e adicione um **Salmão ao molho**.
2. Filtre por **Bebidas** e adicione uma **Limonada com hortelã**.
3. Recarregue a página. Os dois itens continuam no carrinho se o armazenamento local estiver disponível.
4. Abra o carrinho e aumente a quantidade de salmão para duas unidades. O total passa para **R$ 120,00**.
5. Escreva uma observação e confira o pedido. O botão de WhatsApp usa um número fictício, por isso o aplicativo pode indicar um destinatário inválido.

## Funcionalidades

- A página inicial destaca três pratos. O cardápio completo reúne nove opções em quatro categorias.
- O contador soma as unidades de todos os produtos, inclusive os ocultos pelo filtro atual.
- Os controles de quantidade recalculam subtotais e total em reais. Reduzir a quantidade a zero remove o item.
- O carrinho vazio oculta a finalização. Com itens, o cliente pode acrescentar até 300 caracteres de observações.
- O resumo inclui quantidades, nomes, subtotais, total e observações. A mensagem é preparada no navegador e o envio depende do usuário.

## Implementação

| Arquivo | Responsabilidade |
| --- | --- |
| [index.html](index.html) | Estrutura da página, estilos da apresentação, ícones SVG e janela de carrinho com dialog nativo |
| [pedido.css](pedido.css) | Filtros, grade de produtos, controles e adaptação para telas menores |
| [pedido.js](pedido.js) | Catálogo, navegação por hash, estado em Map, persistência em localStorage e codificação do link wa.me |
| Arquivos JPG | Fotografias do [Unsplash](https://unsplash.com/) e captura da tela inicial |

O projeto usa HTML, CSS e JavaScript puro. A publicação pelo GitHub Pages usa a raiz da branch main. Para executar localmente, baixe o [ZIP](https://github.com/Orliquel/mare-fresca/archive/refs/heads/main.zip), extraia a pasta e abra index.html em um navegador moderno.

## Escopo e validação

Demonstração de portfólio com marca, preços e telefone fictícios. Não há backend, processamento de pagamentos ou registro de pedidos. O navegador salva os itens e as quantidades localmente. As observações não são persistidas.

O fluxo foi testado em Chromium com larguras de 320, 390, 768 e 1440 pixels. A verificação cobre as imagens do catálogo, o filtro de bebidas, a persistência após recarregar, a alteração e remoção de itens, o total e o texto gerado para o WhatsApp. Nenhuma mensagem foi enviada.
