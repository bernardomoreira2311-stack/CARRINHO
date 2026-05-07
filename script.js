let carrinho = [];

function adicionarProduto(nome, preco, imagem){
    let produto = {
        nome: nome,
        preco: preco,
        imagem: imagem
    };

    carrinho.push(produto);
    mostrarCarrinho();
}

function removerProduto(indice){
    carrinho.splice(indice, 1);
    mostrarCarrinho();
}

function mostrarCarrinho(){
    let listaCarrinho = document.getElementById("listaCarrinho");
    let total = document.getElementById("total");

    listaCarrinho.innerHTML = "";

    carrinho.forEach(function(produto, indice){
        let item = document.createElement("div");

        item.classList.add("item-carrinho");

        item.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">

            <h3>${produto.nome}</h3>

            <p>R$ ${produto.preco.toFixed(2).replace(".", ",")}</p>

            <button onclick="removerProduto(${indice})">
                Remover
            </button>
        `;

        listaCarrinho.appendChild(item);
    });

    let valorTotal = carrinho.reduce(function(soma, produto){
        return soma + produto.preco;
    }, 0);

    total.textContent = valorTotal.toFixed(2).replace(".", ",");
}