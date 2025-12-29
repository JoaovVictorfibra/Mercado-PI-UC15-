document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formCadastroProduto');
    const btnLimpar = document.getElementById('btnLimpar');
    const inputNome = document.getElementById('nome');
    const inputCodigo = document.getElementById('codigo');
    const inputPreco = document.getElementById('preco');
    const mensagemFeedback = document.getElementById('mensagemFeedback');

    // --- FUNÇÕES DE UTILIDADE ---
    function exibirFeedback(mensagem, tipo = 'sucesso') {
        mensagemFeedback.textContent = mensagem;
        mensagemFeedback.className = `feedback-${tipo}`;
        mensagemFeedback.style.display = 'block';
        setTimeout(() => {
            mensagemFeedback.style.display = 'none';
        }, 4000);
    }

    function limparErros() {
        document.querySelectorAll('.feedback-erro').forEach(span => span.textContent = '');
    }

    // --- VALIDAÇÃO ---
    function validarFormulario(nome, codigo, preco) {
        limparErros();
        let valido = true;

        if (nome.trim() === '') {
            document.getElementById('erro-nome').textContent = 'O nome do produto é obrigatório.';
            valido = false;
        }

        const codigoInt = parseInt(codigo);
        if (isNaN(codigoInt) || codigoInt <= 0) {
            document.getElementById('erro-codigo').textContent = 'Código inválido.';
            valido = false;
        }

        const precoFloat = parseFloat(preco);
        if (isNaN(precoFloat) || precoFloat <= 0) {
            document.getElementById('erro-preco').textContent = 'Preço inválido.';
            valido = false;
        }

        return valido;
    }

    // --- CHAMADA REAL PARA A API (AQUI ESTÁ A CORREÇÃO) ---
    function enviarParaServidor(novoProduto) {
        fetch('/api/produtos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(novoProduto)
        })
        .then(response => {
            if (response.ok) {
                exibirFeedback(`Produto '${novoProduto.nome}' cadastrado com sucesso!`);
                form.reset();
            } else {
                response.text().then(errorMessage => {
                    if (errorMessage.toLowerCase().includes("código") || errorMessage.toLowerCase().includes("existe")) {
                         document.getElementById('erro-codigo').textContent = errorMessage;
                    }
                    exibirFeedback(errorMessage, 'erro');
                });
            }
        })
        .catch(error => {
            console.error('Erro na requisição:', error);
            exibirFeedback('Erro ao conectar com o servidor.', 'erro');
        });
    }

    // --- LISTENERS ---
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const nome = inputNome.value.trim();
        const codigo = inputCodigo.value.trim();
        const preco = inputPreco.value;

        if (!validarFormulario(nome, codigo, preco)) {
            exibirFeedback('Corrija os erros do formulário.', 'erro');
            return;
        }

        const novoProduto = {
            nome: nome,
            codigo: parseInt(codigo),
            preco: parseFloat(preco)
        };

        // Chama a função que faz o FETCH
        enviarParaServidor(novoProduto);
    });

    btnLimpar.addEventListener('click', () => {
        form.reset();
        limparErros();
        mensagemFeedback.style.display = 'none';
        exibirFeedback('Formulário limpo.', 'sucesso');
    });
});