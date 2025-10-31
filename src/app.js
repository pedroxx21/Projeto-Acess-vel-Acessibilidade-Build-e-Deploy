// app.js — toggles de tema e acessibilidade
const html = document.documentElement;
const btnTheme = document.getElementById('toggle-theme');
const btnContrast = document.getElementById('toggle-contrast');
const statusText = document.getElementById('status-text');
const navToggle = document.getElementById('navToggle');
const navList = document.getElementById('nav-list');

const PREFS_KEY = 'project:ui:prefs';

// Carrega preferências do localStorage (safe)
let prefs = {};
try {
  prefs = JSON.parse(localStorage.getItem(PREFS_KEY)) || {};
} catch (e) {
  prefs = {};
}

// Função para atualizar atributo data-theme no html
function updateHtmlTheme() {
  // Remove tema anterior
  html.removeAttribute('data-theme');

  if (prefs.highContrast) {
    html.setAttribute('data-theme', 'high-contrast');
  } else if (prefs.dark) {
    html.setAttribute('data-theme', 'dark');
  } else {
    // nenhum tema -> limpa atributo (usar cores padrão)
    // html.removeAttribute('data-theme'); já feito acima
  }
}

// Atualiza estados ARIA e tooltips dos botões
function updateControlsUI() {
  if (btnTheme) {
    btnTheme.setAttribute('aria-pressed', !!prefs.dark);
    btnTheme.title = prefs.dark ? 'Modo escuro ativado' : 'Ativar modo escuro';
    btnTheme.textContent = prefs.dark ? '🌙 Modo escuro' : '🌙 Modo escuro';
  }
  if (btnContrast) {
    btnContrast.setAttribute('aria-pressed', !!prefs.highContrast);
    btnContrast.title = prefs.highContrast ? 'Alto contraste ativado' : 'Ativar alto contraste';
    btnContrast.textContent = prefs.highContrast ? '⚡ Alto contraste' : '⚡ Alto contraste';
  }
}

// Persiste preferencias
function savePrefs() {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch (e) {
    console.warn('Não foi possível salvar preferências:', e);
  }
}

// Aplica preferências (inicial)
function applyPrefs() {
  updateHtmlTheme();
  updateControlsUI();
}
applyPrefs();

// Toggle dark
function toggleDark() {
  // se highContrast ativo, desligar ele antes de ativar dark (evita conflito)
  if (prefs.highContrast) {
    prefs.highContrast = false;
  }
  prefs.dark = !Boolean(prefs.dark);
  savePrefs();
  applyPrefs();
  if (statusText) statusText.textContent = prefs.dark ? 'Modo escuro ativado' : 'Modo escuro desativado';
}

// Toggle high contrast
function toggleContrast() {
  // se ativar high-contrast, desativa dark
  prefs.highContrast = !Boolean(prefs.highContrast);
  if (prefs.highContrast) prefs.dark = false;
  savePrefs();
  applyPrefs();
  if (statusText) statusText.textContent = prefs.highContrast ? 'Alto contraste ativado' : 'Alto contraste desativado';
}

// Event listeners
if (btnTheme) btnTheme.addEventListener('click', toggleDark);
if (btnContrast) btnContrast.addEventListener('click', toggleContrast);

// mobile nav toggle
if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navList.classList.toggle('show');
  });
  document.addEventListener('click', (ev) => {
    if (!navToggle.contains(ev.target) && !navList.contains(ev.target)) {
      navList.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// Skip link focus feedback
const main = document.getElementById('main');
if (main) {
  main.addEventListener('focus', () => {
    if (statusText) statusText.textContent = 'Conteúdo principal em foco.';
  });
}

// Keyboard shortcut (Ctrl/Meta + S) para foco no main
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault();
    if (main) {
      main.focus();
      statusText && (statusText.textContent = 'Conteúdo principal em foco (atalho).');
    }
  }
});

// Se o usuário ainda não escolheu tema, podemos detectar preferência do sistema e aplicar como padrão (não sobrescreve prefs já salvos)
if (!('dark' in prefs) && !('highContrast' in prefs)) {
  try {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      prefs.dark = true;
      savePrefs();
      applyPrefs();
    }
  } catch (e) {
    // ignore
  }
}
