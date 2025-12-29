document.addEventListener('DOMContentLoaded', () => {
    const inputBuscar = document.getElementById('inputBuscar');
    const btnBuscar = document.getElementById('btnBuscar');
    const btnLimparFiltro = document.getElementById('btnLimparFiltro');
    const tabelaRegistrosBody = document.querySelector('#tabelaRegistros tbody');

    // 1. Função para carregar dados da API (Substitui o Mock)
    function carregarVendas(filtro = "") {
        const url = filtro
            ? `/api/registros/buscar?nome=${encodeURIComponent(filtro)}`
            : '/api/registros';

        fetch(url)
            .then(response => response.json())
            .then(vendas => {
                renderizarTabela(vendas);
            })
            .catch(err => {
                console.error("Erro ao carregar registros:", err);
                alert("Erro ao conectar com o servidor.");
            });
    }

    // 2. Função para renderizar os dados na tabela
    function renderizarTabela(listaVendas) {
        tabelaRegistrosBody.innerHTML = '';

        if (listaVendas.length === 0) {
            tabelaRegistrosBody.innerHTML = '<tr><td colspan="5" style="text-align:center">Nenhum registro encontrado.</td></tr>';
            return;
        }

        listaVendas.forEach(venda => {
            const row = tabelaRegistrosBody.insertRow();

            // Formatação da Data (Opcional: deixa mais bonito que o formato ISO)
            const dataFormatada = venda.hora ? new Date(venda.hora).toLocaleString('pt-BR') : '---';

            row.insertCell(0).textContent = venda.id;
            row.insertCell(1).textContent = `R$ ${venda.total.toFixed(2)}`;
            row.insertCell(2).textContent = venda.nome;
            // IMPORTANTE: Verifique se no seu JSON o campo é 'formaPagamento' ou 'pagamento'
            row.insertCell(3).textContent = venda.formaPagamento || venda.pagamento || '---';
            row.insertCell(4).textContent = dataFormatada;
        });
    }

    // --- LISTENERS DE EVENTOS ---

    btnBuscar.addEventListener('click', () => {
        carregarVendas(inputBuscar.value.trim());
    });

    btnLimparFiltro.addEventListener('click', () => {
        inputBuscar.value = '';
        carregarVendas();
    });

    inputBuscar.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            carregarVendas(inputBuscar.value.trim());
        }
    });

    // Inicialização real buscando do Banco
    carregarVendas();
});