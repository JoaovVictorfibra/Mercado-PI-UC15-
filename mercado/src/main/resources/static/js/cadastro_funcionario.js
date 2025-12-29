document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formCadastroFuncionario');
    const btnLimpar = document.getElementById('btnLimpar');
    const inputLogin = document.getElementById('login');
    const inputSenha = document.getElementById('senha');
    const selectNivel = document.getElementById('nivel');
    const mensagemFeedback = document.getElementById('mensagemFeedback');

    // --- FUNÇÕES DE UTILIDADE ---
    function exibirFeedback(mensagem, tipo = 'sucesso') {
        mensagemFeedback.textContent = mensagem;
        mensagemFeedback.className = `feedback-${tipo}`;
        mensagemFeedback.style.display = 'block';
        setTimeout(() => { mensagemFeedback.style.display = 'none'; }, 4000);
    }

    function limparErros() {
        document.querySelectorAll('.feedback-erro').forEach(span => span.textContent = '');
    }

    // --- FUNÇÕES DE VALIDAÇÃO ---
    function validarFormulario(login, senha, nivel) {
        limparErros();
        let valido = true;
        if (login.length < 3) {
            document.getElementById('erro-login').textContent = 'O login deve ter no mínimo 3 caracteres.';
            valido = false;
        }
        if (senha.length < 4) {
            document.getElementById('erro-senha').textContent = 'A senha deve ter no mínimo 4 caracteres.';
            valido = false;
        }
        if (nivel === '') {
            document.getElementById('erro-nivel').textContent = 'Selecione o nível de acesso/cargo.';
            valido = false;
        }
        return valido;
    }

    // --- CHAMADA REAL PARA A API (Substituiu a simulação antiga) ---
    function cadastrarFuncionarioNoServidor(novoFuncionario) {
        // ATENÇÃO: Verifique se o seu controller usa /api/funcionarios ou /api/funcionarios/cadastro
        fetch('/api/funcionarios/cadastro', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoFuncionario)
        })
        .then(response => {
            if (response.ok) {
                exibirFeedback(`Funcionário '${novoFuncionario.login}' cadastrado com sucesso!`);
                form.reset();
            } else {
                return response.text().then(errorMessage => {
                    exibirFeedback(errorMessage, 'erro');
                });
            }
        })
        .catch(error => {
            console.error('Erro de rede ou servidor:', error);
            exibirFeedback('Erro: Falha ao conectar com o serviço de cadastro.', 'erro');
        });
    }

    // --- LISTENERS DE EVENTOS ---
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const login = inputLogin.value.trim();
        const senha = inputSenha.value;
        const nivel = selectNivel.value;

        if (!validarFormulario(login, senha, nivel)) {
            return;
        }

        const funcionarioParaEnviar = {
            login: login,
            senha: senha,
            nivel: nivel
        };

        // Chama a função que faz o FETCH
        cadastrarFuncionarioNoServidor(funcionarioParaEnviar);
    });

    btnLimpar.addEventListener('click', () => {
        form.reset();
        limparErros();
        mensagemFeedback.style.display = 'none';
        exibirFeedback('Formulário limpo.', 'sucesso');
    });
});