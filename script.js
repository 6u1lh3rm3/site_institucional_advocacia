document.addEventListener('DOMContentLoaded', () => {
    // Menu Mobile
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Alternar ícone de menu hambúrguer / fechar
        const icon = mobileToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Fechar menu ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Manipulação do Formulário de Contato
    const formContato = document.getElementById('form-contato');

    formContato.addEventListener('submit', (e) => {
        e.preventDefault();

        // Coleta de dados simples (simulação)
        const nome = document.getElementById('nome').value;

        // Feedback ao usuário
        alert(`Obrigado pelo contato, ${nome}! Sua mensagem foi enviada com sucesso. Retornaremos em breve.`);

        // Limpar o formulário
        formContato.reset();
    });
});