'use strict';

// Cardápio fictício, só pra demonstrar o filtro por categoria.
const cardapio = [
  { nome: 'Frango grelhado com arroz e legumes', descricao: 'Peito de frango, arroz soltinho e legumes da estação.', preco: 32.9, categoria: 'pratos' },
  { nome: 'Feijoada leve (sábado)', descricao: 'Feijão preto com carnes selecionadas, couve e laranja.', preco: 38.5, categoria: 'pratos' },
  { nome: 'Risoto de cogumelos', descricao: 'Arroz arbóreo, cogumelos frescos e parmesão.', preco: 42.0, categoria: 'pratos' },
  { nome: 'Sanduíche de frango desfiado', descricao: 'Pão de fermentação natural, frango e maionese da casa.', preco: 24.9, categoria: 'lanches' },
  { nome: 'Hambúrguer da praça', descricao: 'Blend 160 g, queijo, alface, tomate e molho especial.', preco: 29.9, categoria: 'lanches' },
  { nome: 'Suco de laranja natural', descricao: 'Feito na hora, 400 ml.', preco: 12.0, categoria: 'bebidas' },
  { nome: 'Chá gelado de hibisco', descricao: 'Com limão e hortelã, 400 ml.', preco: 10.5, categoria: 'bebidas' },
  { nome: 'Pudim de leite', descricao: 'Receita clássica, fatia generosa.', preco: 14.0, categoria: 'sobremesas' },
  { nome: 'Brownie com sorvete', descricao: 'Brownie morno e uma bola de sorvete de creme.', preco: 18.5, categoria: 'sobremesas' }
];

const lista = document.getElementById('itens');
const vazio = document.getElementById('vazio');
const formatoPreco = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function render(categoria) {
  const itens = categoria === 'todas'
    ? cardapio
    : cardapio.filter(function (item) { return item.categoria === categoria; });

  lista.innerHTML = '';
  itens.forEach(function (item) {
    const li = document.createElement('li');
    const nome = document.createElement('h3'); nome.textContent = item.nome;
    const desc = document.createElement('p'); desc.textContent = item.descricao;
    const preco = document.createElement('span'); preco.className = 'preco';
    preco.textContent = formatoPreco.format(item.preco);
    li.append(nome, desc, preco);
    lista.appendChild(li);
  });
  vazio.hidden = itens.length > 0;
}

document.querySelectorAll('.filtro').forEach(function (btn) {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filtro').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
    render(btn.dataset.categoria);
  });
});

render('todas');
