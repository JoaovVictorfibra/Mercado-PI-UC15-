document.addEventListener('DOMContentLoaded', () => {
    // 1. MAPEAMENTO CORRETO DOS IDS DO SEU HTML
    const inputPesquisar = document.getElementById('inputPesquisar');
    const btnBuscar = document.getElementById('btnBuscar');
    const tabelaProdutosEncontrados = document.querySelector('#tabelaProdutos tbody');
    const inputNomeCliente = document.getElementById('inputNomeCliente');

    const inputQuantidade = document.getElementById('inputQuantidade');
    const btnAdicionarItem = document.getElementById('btnAdicionarItem');

    const tabelaItensVenda = document.querySelector('#tabelaItensVenda tbody');
    const btnRemoverItem = document.getElementById('btnRemoverItem');

    const lblTotalCompra = document.getElementById('lblTotalCompra');
    const selectFormaPagamento = document.getElementById('selectFormaPagamento');
    const btnPagar = document.getElementById('btnPagar');

    let carrinho = [];
    let produtoSelecionado = null;
    let itemSelecionadoParaRemover = null;

    // --- 2. BUSCAR PRODUTO NO BANCO ---
    btnBuscar.addEventListener('click', () => {
        const termo = inputPesquisar.value.trim();
        if (!termo) return;

        fetch(`/api/produtos/buscar?nome=${encodeURIComponent(termo)}`)
            .then(response => response.json())
            .then(produtos => {
                tabelaProdutosEncontrados.innerHTML = ""; // Limpa busca anterior

                if (produtos.length > 0) {
                    produtos.forEach(p => {
                        const row = `
                            <tr style="cursor:pointer" onclick="selecionarProduto(${p.codigo}, '${p.nome}', ${p.preco})">
                                <td>${p.codigo}</td>
                                <td>${p.nome}</td>
                                <td>R$ ${p.preco.toFixed(2)}</td>
                            </tr>
                        `;
                        tabelaProdutosEncontrados.innerHTML += row;
                    });
                    // Para fins de teste, selecionamos o primeiro automaticamente
                    produtoSelecionado = produtos[0];
                } else {
                    alert("Produto não encontrado!");
                    produtoSelecionado = null;
                }
            })
            .catch(err => console.error("Erro na busca:", err));
    });

    // --- 3. ADICIONAR AO CARRINHO ---
    btnAdicionarItem.addEventListener('click', () => {
        if (!produtoSelecionado) {
            alert("Selecione um produto na lista primeiro!");
            return;
        }

        const qtd = parseInt(inputQuantidade.value);
        const item = {
            nome: produtoSelecionado.nome,
            quantidade: qtd,
            precoUnitario: produtoSelecionado.preco,
            subtotal: produtoSelecionado.preco * qtd
        };

        carrinho.push(item);
        atualizarCarrinho();

        // Limpa seleção para o próximo
        produtoSelecionado = null;
        inputPesquisar.value = "";
        tabelaProdutosEncontrados.innerHTML = "";
    });

    function atualizarCarrinho() {
        tabelaItensVenda.innerHTML = "";
        let total = 0;

        carrinho.forEach((item, index) => {
            total += item.subtotal;
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.nome}</td>
                <td>${item.quantidade}</td>
                <td>R$ ${item.precoUnitario.toFixed(2)}</td>
                <td>R$ ${item.subtotal.toFixed(2)}</td>
            `;

            // Evento de clique para selecionar o item da venda
            row.addEventListener('click', () => {
                // Remove destaque de todas as linhas
                document.querySelectorAll('#tabelaItensVenda tr').forEach(tr => tr.classList.remove('linha-selecionada'));
                // Adiciona destaque na linha clicada
                row.classList.add('linha-selecionada');
                // Salva o índice
                itemSelecionadoParaRemover = index;
            });

            tabelaItensVenda.appendChild(row);
        });

        lblTotalCompra.textContent = `R$ ${total.toFixed(2)}`;
    }

    // --- 4. FINALIZAR VENDA (SALVAR NO MYSQL) ---
        btnPagar.addEventListener('click', () => {
            const nomeCliente = inputNomeCliente.value.trim();
            const formaPagamento = selectFormaPagamento.value;

            if (carrinho.length === 0) {
                alert("Adicione itens à venda!");
                return;
            }
            if (!formaPagamento) {
                alert("Selecione uma forma de pagamento!");
                return;
            }

            const totalFinal = carrinho.reduce((acc, i) => acc + i.subtotal, 0);

            const payload = {
                registroVenda: {
                    // Se nomeCliente for vazio, o Java Service tratará, mas enviamos aqui também
                    nome: nomeCliente || "Consumidor Final",
                    formaPagamento: formaPagamento,
                    total: Number(totalFinal.toFixed(2))
                },
                itens: carrinho.map(item => ({
                    nome: item.nome,
                    quantidade: item.quantidade,
                    precoUnitario: item.precoUnitario,
                    subtotal: item.subtotal
                }))
            };

            fetch('/api/registros', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })
            .then(response => {
                if (response.ok) {
                    alert("Venda realizada com sucesso!");
                    carrinho = [];
                    atualizarCarrinho();
                    selectFormaPagamento.value = "";
                    inputNomeCliente.value = ""; // Limpa o nome do cliente após a venda
                } else {
                    alert("Erro ao salvar venda no banco.");
                }
            })
            .catch(err => console.error("Erro:", err));
        }); // <--- AQUI FECHA O EVENTO DO BOTÃO PAGAR

        // --- 5. REMOVER ITEM SELECIONADO ---
        btnRemoverItem.addEventListener('click', () => {
            if (itemSelecionadoParaRemover === null) {
                alert("Selecione um item na tabela de compras clicando sobre ele.");
                return;
            }

            // Remove do array
            carrinho.splice(itemSelecionadoParaRemover, 1);

            // Reseta a variável de controle
            itemSelecionadoParaRemover = null;

            // Renderiza a tabela novamente
            atualizarCarrinho();
        });

        // Função global de seleção de produto da busca
        window.selecionarProduto = (codigo, nome, preco) => {
            produtoSelecionado = { codigo, nome, preco };
            inputPesquisar.value = nome;
            inputPesquisar.style.backgroundColor = "#e8f0fe";
        };
    }); // FIM DO DOMCONTENTLOADED