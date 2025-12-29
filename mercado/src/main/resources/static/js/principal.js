document.addEventListener('DOMContentLoaded', () => {
    // 1. Pega os dados do localStorage
    const nivelSalvo = localStorage.getItem('nivel_usuario');
    const usuarioNome = localStorage.getItem('usuario_logado') || 'Usuário';

    // Normaliza para minúsculo e remove espaços
    const nivelUsuario = nivelSalvo ? nivelSalvo.toLowerCase().trim() : '';

    // LOG DE DIAGNÓSTICO - Isso vai te dizer exatamente o que está acontecendo
    console.log("=== SISTEMA DE ACESSO ===");
    console.log("Usuário:", usuarioNome);
    console.log("Nível lido do navegador:", nivelUsuario);

    // 2. Localiza os botões
    const btnProdutos = document.getElementById('BtnProdutos');
    const btnFuncionario = document.getElementById('btnFuncionario');
    const usuarioLogadoSpan = document.getElementById('usuarioLogado');

    if (usuarioLogadoSpan) usuarioLogadoSpan.textContent = `Olá, ${usuarioNome}!`;

    // 3. LÓGICA DE VISIBILIDADE (O Ponto Crítico)
    // Se o nível for diferente de gerente, aí sim nós escondemos.
    // Se for 'gerente', o código ignora esse bloco e os botões ficam visíveis.
    if (nivelUsuario !== 'gerente') {
        console.log("Ação: Escondendo menus (Nível não é gerente)");
        if (btnProdutos) btnProdutos.style.setProperty('display', 'none', 'important');
        if (btnFuncionario) btnFuncionario.style.setProperty('display', 'none', 'important');
    } else {
        console.log("Ação: Mantendo menus visíveis (Gerente detectado)");
        if (btnProdutos) btnProdutos.style.setProperty('display', 'block', 'important');
        if (btnFuncionario) btnFuncionario.style.setProperty('display', 'block', 'important');
    }

    // 4. LOGOUT
    const btnLogout = document.getElementById('btnLogout');
    if (btnLogout) {
        btnLogout.onclick = (event) => {
            event.preventDefault();
            if (confirm('Deseja sair do sistema?')) {
                localStorage.clear();
                window.location.href = '/index.html';
            }
        };
    }
});