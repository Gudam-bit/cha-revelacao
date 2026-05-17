/* ========================================
   CHÁ REVELAÇÃO — APP.JS
   ======================================== */

/* ── CONFIG DO EVENTO (edite aqui) ──────────── */
const EVENTO = {
  data:       '06 de junho de 2026',
  hora:       '15h00',
  local:      'Rua Pedro Valadadres, 388, Itapevi-SP',
  prazo:      '1° de Junho de 2026',
  mapQuery:   'Rua+Pedro+Valadadres,+388,+Itapevi,+SP,+Brasil',
};

const STORAGE_KEY  = 'cha_revelacao_guests';
const SHEETS_URL   = 'https://script.google.com/macros/s/AKfycbw9yj78qIBXEVfmE4zgIa6nVuXzSQsT3-Vw-4MDg2S00NX9VbWVSmC71MmsdwgVX6x4Qg/exec';
const ADMIN_SENHA = 'bebe2025'; // 🔒 Troque pela sua senha antes de publicar!
const SESSION_KEY = 'cha_admin_ok';

/* ── DADOS DO EVENTO NA TELA ─────────────────── */
function initEvento() {
  setText('data-evento',      EVENTO.data);
  setText('hora-evento',       EVENTO.hora);
  setText('local-evento',      EVENTO.local);
  setText('endereco-display',  EVENTO.local);
  setText('prazo-confirmacao', EVENTO.prazo);

  const iframe = document.getElementById('map-iframe');
  if (iframe) {
    iframe.src = `https://maps.google.com/maps?q=${EVENTO.mapQuery}&output=embed&hl=pt-BR`;
  }
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

/* ── CAPTCHA SIMPLES ─────────────────────────── */
let captchaAnswer = 0;
function gerarCaptcha() {
  const a = Math.floor(Math.random() * 9) + 1;
  const b = Math.floor(Math.random() * 9) + 1;
  captchaAnswer = a + b;
  const label = document.getElementById('captcha-q');
  if (label) label.textContent = `${a} + ${b}`;
}

/* ── FORMULÁRIO ──────────────────────────────── */
function submitForm() {
  const nome     = document.getElementById('nome').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const acomp    = document.getElementById('acompanhante').value.trim();
  const presenca = document.querySelector('input[name="presenca"]:checked');
  const mensagem = document.getElementById('mensagem').value.trim();
  const fralda   = document.querySelector('input[name="fralda"]:checked');
  const captResp = parseInt(document.getElementById('captcha-resp').value);
  const errEl    = document.getElementById('form-error');

  if (!nome)     return showError(errEl, 'Por favor, informe seu nome. 😊');
  if (!presenca) return showError(errEl, 'Informe se irá comparecer. ✅');
  if (isNaN(captResp) || captResp !== captchaAnswer)
    return showError(errEl, 'Resposta do captcha incorreta. Tente novamente. 🤔');

  errEl.classList.add('hidden');

  const convidado = {
    id:           Date.now(),
    nome,
    telefone,
    acompanhante: acomp || '—',
    presenca:     presenca.value,
    fralda:       fralda ? fralda.value : '—',
    mensagem:     mensagem || '—',
    data:         new Date().toLocaleString('pt-BR'),
  };
  saveGuest(convidado);

  document.getElementById('form-body').classList.add('hidden');
  document.getElementById('form-success').classList.remove('hidden');
}

function showError(el, msg) {
  el.textContent = msg;
  el.classList.remove('hidden');
}

function resetForm() {
  ['nome','telefone','acompanhante','mensagem','captcha-resp'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.querySelectorAll('input[name="presenca"]').forEach(r => r.checked = false);
  document.querySelectorAll('input[name="fralda"]').forEach(r => r.checked = false);
  document.getElementById('form-body').classList.remove('hidden');
  document.getElementById('form-success').classList.add('hidden');
  document.getElementById('form-error').classList.add('hidden');
  gerarCaptcha();
}

/* ── ARMAZENAMENTO LOCAL ─────────────────────── */
function loadGuests() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}

function saveGuest(guest) {
  // Salva localmente
  const guests = loadGuests();
  guests.push(guest);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(guests));

  // Envia para o Google Sheets
  fetch(SHEETS_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(guest)
  }).catch(err => console.warn('Sheets sync error:', err));
}

/* ── PAINEL ADMIN ────────────────────────────── */
function renderAdmin() {
  const guests = loadGuests();
  const tbody  = document.getElementById('guests-body');
  const noEl   = document.getElementById('no-guests');
  if (!tbody) return;

  tbody.innerHTML = '';

  if (guests.length === 0) {
    noEl.style.display = 'block';
    return;
  }
  noEl.style.display = 'none';

  guests.forEach((g, i) => {
    const presencaEmoji = { sim: '✅ Sim', talvez: '🤔 Talvez', nao: '❌ Não' }[g.presenca] || g.presenca;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td><strong>${esc(g.nome)}</strong></td>
      <td>${esc(g.telefone)}</td>
      <td>${esc(g.acompanhante)}</td>
      <td>${presencaEmoji}</td>
      <td>${esc(g.fralda || '—')}</td>
      <td>${esc(g.mensagem)}</td>
      <td>${esc(g.data)}</td>
    `;
    tbody.appendChild(tr);
  });
}

function esc(str) {
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;');
}

function exportCSV() {
  const guests = loadGuests();
  if (!guests.length) { alert('Nenhum convidado registrado ainda.'); return; }

  const header = ['#','Nome','Telefone','Acompanhante','Presença','Fralda','Mensagem','Data'];
  const rows = guests.map((g, i) => [
    i + 1,
    `"${g.nome}"`,
    `"${g.telefone}"`,
    `"${g.acompanhante}"`,
    g.presenca,
    `"${g.fralda || '—'}"`,
    `"${g.mensagem.replace(/"/g,'""')}"`,
    `"${g.data}"`,
  ]);

  const csv = [header.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'convidados_cha_revelacao.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function clearList() {
  if (confirm('Tem certeza que deseja apagar TODOS os convidados? Esta ação não pode ser desfeita.')) {
    localStorage.removeItem(STORAGE_KEY);
    renderAdmin();
  }
}

/* ── ROTA GOOGLE MAPS ────────────────────────── */
function openRoute() {
  const dest = encodeURIComponent(EVENTO.local);
  window.open(`https://www.google.com/maps/dir/?api=1&destination=${dest}`, '_blank');
}

/* ── ADMIN OCULTO (5 cliques no footer) ─────── */
let footerClicks = 0;
function initAdminTrigger() {
  const footer = document.querySelector('.footer');
  if (!footer) return;
  footer.addEventListener('click', () => {
    footerClicks++;
    if (footerClicks >= 5) {
      footerClicks = 0;
      const adminSection = document.getElementById('admin');

      if (adminSection.style.display === 'block') {
        adminSection.style.display = 'none';
        sessionStorage.removeItem(SESSION_KEY);
        return;
      }

      const tentativa = prompt('🔒 Digite a senha para acessar:');
      if (tentativa === null) return;

      if (tentativa === ADMIN_SENHA) {
        sessionStorage.setItem(SESSION_KEY, '1');
        adminSection.style.display = 'block';
        renderAdmin();
        adminSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        alert('❌ Senha incorreta!');
      }
    }
  });
}

/* ── DECORAÇÃO: bolinhas animadas no fundo ───── */
function createBubbles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const colors = ['rgba(200,168,130,.15)','rgba(212,168,176,.15)','rgba(218,234,245,.15)'];
  for (let i = 0; i < 12; i++) {
    const b = document.createElement('div');
    const size = 20 + Math.random() * 60;
    Object.assign(b.style, {
      position:       'absolute',
      width:          size + 'px',
      height:         size + 'px',
      borderRadius:   '50%',
      background:     colors[Math.floor(Math.random() * colors.length)],
      top:            Math.random() * 100 + '%',
      left:           Math.random() * 100 + '%',
      animation:      `float ${3 + Math.random() * 4}s ease-in-out infinite`,
      animationDelay: Math.random() * 4 + 's',
      pointerEvents:  'none',
      zIndex:         0,
    });
    hero.appendChild(b);
  }
}

/* ── INIT ────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initEvento();
  gerarCaptcha();
  initAdminTrigger();
  createBubbles();
});
