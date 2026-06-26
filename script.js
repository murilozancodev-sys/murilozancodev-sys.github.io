/* =============================================
   PORTFÓLIO PESSOAL – script.js
   Funcionalidades:
     1. Alternância de tema claro/escuro
     2. Menu hambúrguer para mobile
     3. Link de navegação ativo conforme scroll
     4. Filtro de projetos por categoria
     5. Validação e simulação de envio do formulário
     6. Animação das barras de idioma com IntersectionObserver
============================================= */

// -----------------------------------------------
// 1. ALTERNÂNCIA DE TEMA CLARO / ESCURO
// -----------------------------------------------

const html     = document.documentElement;  // Elemento <html> onde o atributo data-theme é trocado
const btnTheme = document.getElementById('btnTheme');

/**
 * Alterna entre 'dark' e 'light' no atributo [data-theme] do <html>.
 * Salva a preferência no localStorage para persistir entre visitas.
 */
function toggleTheme() {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}

// Carrega a preferência salva ao iniciar a página
(function loadTheme() {
  const saved = localStorage.getItem('theme');
  if (saved) {
    html.setAttribute('data-theme', saved);
  }
})();

// Associa o clique ao botão de tema
btnTheme.addEventListener('click', toggleTheme);


// -----------------------------------------------
// 2. MENU HAMBÚRGUER (MOBILE)
// -----------------------------------------------

const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

/**
 * Abre/fecha o menu de navegação em dispositivos móveis.
 * Adiciona/remove a classe 'open' tanto no botão quanto na lista de links.
 * Atualiza o atributo aria-expanded para acessibilidade.
 */
function toggleMenu() {
  const isOpen = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
}

hamburger.addEventListener('click', toggleMenu);

// Fecha o menu ao clicar em qualquer link de navegação
navLinks.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});


// -----------------------------------------------
// 3. LINK ATIVO NA NAVEGAÇÃO (SCROLL SPY)
// -----------------------------------------------

const sections = document.querySelectorAll('section[id]');
const allLinks = document.querySelectorAll('.nav__link');

/**
 * Observa quais seções estão visíveis na viewport.
 * Marca o link correspondente como 'active' no menu.
 * Usa IntersectionObserver para melhor desempenho.
 */
const scrollSpy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Remove 'active' de todos os links
      allLinks.forEach(l => l.classList.remove('active'));
      // Adiciona 'active' no link que corresponde à seção visível
      const activeLink = document.querySelector(`.nav__link[href="#${entry.target.id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
}, {
  rootMargin: '-40% 0px -55% 0px'  // Dispara quando a seção está no centro da tela
});

sections.forEach(sec => scrollSpy.observe(sec));


// -----------------------------------------------
// 4. FILTRO DE PROJETOS POR CATEGORIA
// -----------------------------------------------

const filterBtns   = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

/**
 * Ao clicar em um botão de filtro:
 *  – Marca o botão como ativo
 *  – Exibe apenas os cards da categoria selecionada
 *  – 'todos' exibe tudo
 */
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Atualiza o botão ativo
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      // Mostra o card se o filtro é 'todos' ou se a categoria coincide
      if (filter === 'todos' || category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});


// -----------------------------------------------
// 5. VALIDAÇÃO E SIMULAÇÃO DE ENVIO DO FORMULÁRIO
// -----------------------------------------------

const form       = document.getElementById('contactForm');
const campoNome  = document.getElementById('nome');
const campoEmail = document.getElementById('email');
const campoMsg   = document.getElementById('mensagem');
const erroNome   = document.getElementById('erroNome');
const erroEmail  = document.getElementById('erroEmail');
const erroMsg    = document.getElementById('erroMensagem');
const sucesso    = document.getElementById('formSuccess');

/**
 * Valida o formato de um endereço de e-mail usando regex simples.
 * Verifica a presença de: nome@dominio.extensao
 * @param {string} email - string a validar
 * @returns {boolean}
 */
function emailValido(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
}

/**
 * Exibe ou remove mensagem de erro em um campo.
 * Também adiciona/remove a classe CSS 'error' no input.
 * @param {HTMLElement} campo  - o <input> ou <textarea>
 * @param {HTMLElement} spanErro - o <span> que exibe a mensagem
 * @param {string}      mensagem - texto do erro (vazio = sem erro)
 */
function setErro(campo, spanErro, mensagem) {
  spanErro.textContent = mensagem;
  if (mensagem) {
    campo.classList.add('error');
  } else {
    campo.classList.remove('error');
  }
}

// Limpa o erro ao começar a digitar no campo
[campoNome, campoEmail, campoMsg].forEach((campo, i) => {
  const spans = [erroNome, erroEmail, erroMsg];
  campo.addEventListener('input', () => setErro(campo, spans[i], ''));
});

/**
 * Handler do submit do formulário.
 * Realiza todas as validações antes de "enviar":
 *  1. Nome preenchido
 *  2. E-mail preenchido e no formato correto
 *  3. Mensagem preenchida
 * Se tudo estiver ok: limpa os campos e exibe mensagem de sucesso.
 */
form.addEventListener('submit', function(evento) {
  evento.preventDefault();  // Impede o recarregamento da página

  let valido = true;

  // Validação do nome
  if (campoNome.value.trim() === '') {
    setErro(campoNome, erroNome, 'Por favor, informe seu nome.');
    valido = false;
  } else {
    setErro(campoNome, erroNome, '');
  }

  // Validação do e-mail: deve estar preenchido E no formato correto
  if (campoEmail.value.trim() === '') {
    setErro(campoEmail, erroEmail, 'Por favor, informe seu e-mail.');
    valido = false;
  } else if (!emailValido(campoEmail.value)) {
    setErro(campoEmail, erroEmail, 'E-mail inválido. Use o formato: usuario@dominio.com');
    valido = false;
  } else {
    setErro(campoEmail, erroEmail, '');
  }

  // Validação da mensagem
  if (campoMsg.value.trim() === '') {
    setErro(campoMsg, erroMsg, 'Por favor, escreva sua mensagem.');
    valido = false;
  } else {
    setErro(campoMsg, erroMsg, '');
  }

  // Se todas as validações passaram, simula o envio
  if (valido) {
    // Limpa todos os campos do formulário
    form.reset();

    // Exibe a mensagem de confirmação com animação
    sucesso.classList.add('visible');

    // Oculta a mensagem após 6 segundos
    setTimeout(() => {
      sucesso.classList.remove('visible');
    }, 6000);
  }
});


// -----------------------------------------------
// 6. ANIMAÇÃO DAS BARRAS DE IDIOMA
// -----------------------------------------------

const langBars = document.querySelectorAll('.lang-bar__fill');

/**
 * Dispara a animação de entrada das barras de idioma
 * apenas quando a seção entra na área visível da tela.
 * Usa IntersectionObserver para performance e acessibilidade.
 */
const langObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
      // Para de observar após animar (evita re-trigger)
      langObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

langBars.forEach(bar => langObserver.observe(bar));
