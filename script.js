document.addEventListener('DOMContentLoaded', () => {
    // 1. CONFIGURAÇÃO BASE
    const API_BASE_URL = 'http://localhost:3000/api';

    // 2. FUNÇÃO GENÉRICA PARA ENVIO DE FORMULÁRIOS
    const handleFormSubmit = async (event, endpoint, successMsg) => {
        event.preventDefault();
        const form = event.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                alert(successMsg);
                form.reset();
                // Redireciona para o login ou dashboard após sucesso, se necessário
                if (endpoint === '/pacientes') window.location.href = 'login.html';
            } else {
                const error = await response.json().catch(() => ({}));
                alert(`Erro: ${error.message || 'Falha na operação'}`);
            }
        } catch (err) {
            console.error('Erro de conexão:', err);
            alert('Não foi possível conectar ao servidor. O Backend está ligado?');
        }
    };

    // 3. MAPEAMENTO DE FORMULÁRIOS POR PÁGINA
    // O script verifica se o formulário existe na página atual antes de agir
    
    // Cadastro de Paciente
    const formPaciente = document.getElementById('formPaciente');
    if (formPaciente) {
        formPaciente.addEventListener('submit', (e) => 
            handleFormSubmit(e, '/pacientes', 'Cadastro de paciente realizado com sucesso!')
        );
    }

    // Cadastro de Médico (Painel Admin)
    const formMedico = document.getElementById('formMedico');
    if (formMedico) {
        formMedico.addEventListener('submit', (e) => 
            handleFormSubmit(e, '/medicos', 'Novo médico registrado no sistema!')
        );
    }

    // Login de Usuário
    const formLogin = document.getElementById('formLogin');
    if (formLogin) {
        formLogin.addEventListener('submit', (e) => 
            handleFormSubmit(e, '/login', 'Login realizado! Redirecionando...')
        );
    }

    // 4. LÓGICA DE INTERATIVIDADE DO DESIGN (FIGMA)

    // Seleção de Horários (Página de Perfil)
    const slots = document.querySelectorAll('.slot, .btn-outline');
    slots.forEach(slot => {
        slot.addEventListener('click', function() {
            // Remove seleção dos outros
            slots.forEach(s => s.classList.remove('selected', 'btn-primary'));
            slots.forEach(s => s.classList.add('btn-outline'));
            
            // Adiciona seleção ao clicado
            this.classList.remove('btn-outline');
            this.classList.add('selected', 'btn-primary');
            
            console.log("Horário selecionado:", this.innerText);
        });
    });

    // Filtros da Página de Resultados
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(check => {
        check.addEventListener('change', () => {
            console.log(`Filtro ${check.parentElement.innerText.trim()} alterado para: ${check.checked}`);
            // Aqui você poderia disparar uma nova busca no backend
        });
    });
});