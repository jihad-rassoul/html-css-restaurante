# Landing page — restaurante fictício

Modelo de página pra restaurante pequeno: apresentação, cardápio com filtro por categoria e botão de WhatsApp. O restaurante "Sabor da Praça" não existe; inventei nome, pratos, preços e endereço pra poder mostrar o layout sem usar dados de ninguém. O número do WhatsApp também é fictício (`5500000000000`) — ao adaptar pra um cliente real, é só trocar esse número nos dois links.

Pra ver funcionando, abre o `index.html` no navegador.

O cardápio mora num array no `app.js` e os cards são montados via JavaScript. Escolhi assim porque filtrar fica trivial (um `filter` por categoria) e adicionar um prato novo é uma linha no array, sem mexer no HTML. O preço é formatado com `Intl.NumberFormat`, então escrevo `32.9` no código e aparece "R$ 32,90" na tela.

Pensando em quem acessa pelo celular — que é de onde viria a maioria dos pedidos — a grade de pratos usa `auto-fill` com largura mínima, então ela se reorganiza sozinha sem media query pra cada tamanho. Os botões de filtro têm foco visível pra quem navega por teclado.

O que não tem, de propósito: carrinho, pedido online, reserva. A ideia desse modelo é a página levar a pessoa pro WhatsApp, que é onde restaurante pequeno já atende. Se o cliente quisesse pedido pelo site, aí seria outro projeto.
