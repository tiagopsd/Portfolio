// Alterna menu
document.getElementById('menuToggle').addEventListener('click', function() {
  document.getElementById('menu').classList.toggle('active');
});

// Fecha menu ao clicar em um link
document.querySelectorAll('#menu a').forEach(link => {
  link.addEventListener('click', function() {
    document.getElementById('menu').classList.remove('active');
  });
});

// Valida o formulário de contato
function validarForm() {
  let nome = document.getElementById('nome').value.trim();
  let email = document.getElementById('email').value.trim();
  let mensagem = document.getElementById('mensagem').value.trim();

  // Verifica se os campos estão preenchidos
  if (!nome || !email || !mensagem) {
    alert('Por favor, preencha todos os campos!');
    return false;
  }

  // Valida formato do email
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    alert('Email inválido! Use o formato: usuario@dominio.com');
    return false;
  }

  // Valida tamanho mínimo da mensagem
  if (mensagem.length < 10) {
    alert('Mensagem muito curta. Digite pelo menos 10 caracteres.');
    return false;
  }

  alert('Mensagem enviada com sucesso!');

  // Limpa os campos
  document.getElementById('nome').value = '';
  document.getElementById('email').value = '';
  document.getElementById('mensagem').value = '';

  return false;
}

// Alterna entre tema
function alterarTema() {
  const body = document.body;
  body.classList.toggle('dark');
  
  // Salva preferência no localStorage
  if (body.classList.contains('dark')) {
    localStorage.setItem('tema', 'escuro');
  } else {
    localStorage.setItem('tema', 'claro');
  }
}

// Carrega tema salvo ao abrir a página
window.addEventListener('DOMContentLoaded', function() {
  const temaSalvo = localStorage.getItem('tema');
  if (temaSalvo === 'escuro') {
    document.body.classList.add('dark');
  }
});