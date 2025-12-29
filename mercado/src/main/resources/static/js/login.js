document.addEventListener('DOMContentLoaded', () => {
    const formLogin = document.getElementById('formLogin');
    const inputLogin = document.getElementById('login');
    const inputSenha = document.getElementById('senha');
    const mensagemErro = document.getElementById('mensagemErro');

    function exibirErro(mensagem) {
        mensagemErro.textContent = mensagem;
        mensagemErro.style.display = 'block';
    }

    function limparErro() {
        mensagemErro.textContent = '';
        mensagemErro.style.display = 'none';
    }

    formLogin.addEventListener('submit', function(event) {
        event.preventDefault();
        limparErro();
        const login = inputLogin.value.trim();
        const senha = inputSenha.value.trim();

        if (login === '' || senha === '') {
            exibirErro('Por favor, preencha todos os campos.');
            return;
        }

        fetch('/api/funcionarios/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ login, senha })
        })
        .then(async response => {
            // Primeiro pegamos o texto da resposta, seja erro ou sucesso
            const text = await response.text();
            const data = text ? JSON.parse(text) : {};

            if (response.ok) {
                return data; // Sucesso
            } else {
                // Se status for 401, a mensagem está no 'data' (se for JSON) ou no 'text'
                const msg = data.mensagem || text || 'Erro na autenticação';
                exibirErro(msg);
                throw new Error(msg);
            }
        })
        .then(data => {
             // Isso vai mostrar se o nível veio certo

            // SALVAMENTO CORRETO:
            // Certifique-se de que 'data.nivel' é o nome exato que o Java envia
            localStorage.setItem('usuario_logado', data.login || data.nome);
            localStorage.setItem('nivel_usuario', data.nivel);

            alert(`Login realizado com sucesso! Bem-vindo, ${data.login}.`);
            window.location.href = 'principal.html';
        })
        .catch(error => {
            console.error('Erro no processamento do login:', error);
        });
    }); // Fecha o listener do submit
});