const schoolName = document.getElementById('schoolName');
const toggleDetailsBtn = document.getElementById('toggleDetailsBtn');
const changeSchoolNameBtn = document.getElementById('changeSchoolNameBtn');
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

let detailsVisible = true;

toggleDetailsBtn.addEventListener('click', () => {
  detailsVisible = !detailsVisible;
  document.querySelectorAll('.accordion, .section-block, .info-card, .links-grid, .hierarchy-grid').forEach((section) => {
    section.style.display = detailsVisible ? '' : 'none';
  });
  toggleDetailsBtn.textContent = detailsVisible ? 'Ocultar Talleres' : 'Mostrar Talleres';
});

changeSchoolNameBtn.addEventListener('click', () => {
  const nuevoNombre = prompt('Ingresa el nuevo nombre del colegio:', schoolName.textContent);
  if (nuevoNombre && nuevoNombre.trim().length > 0) {
    schoolName.textContent = nuevoNombre.trim();
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const role = form.role.value;
  const message = form.message.value.trim();

  if (!name || !email || !role || !message) {
    formMessage.textContent = 'Por favor completa todos los campos para enviar el formulario.';
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formMessage.textContent = 'Introduce un correo electrónico válido.';
    return;
  }
  // Show confirmation modal before finalizing
  const modal = document.getElementById('confirmModal');
  const modalSummary = document.getElementById('modalSummary');
  modalSummary.textContent = `Nombre: ${name} — Correo: ${email} — Rol: ${role} — Taller: ${message}`;
  modal.setAttribute('aria-hidden', 'false');
  // store validated data on modal element for later
  modal.dataset.name = name;
  modal.dataset.email = email;
  modal.dataset.role = role;
  modal.dataset.message = message;
});

// Modal actions
const modal = document.getElementById('confirmModal');
if (modal) {
  const modalConfirm = document.getElementById('modalConfirm');
  const modalCancel = document.getElementById('modalCancel');
  modalCancel.addEventListener('click', () => {
    modal.setAttribute('aria-hidden', 'true');
  });
  modalConfirm.addEventListener('click', () => {
    // store enrollment and show banner
    const enroll = {
      name: modal.dataset.name || '',
      email: modal.dataset.email || '',
      role: modal.dataset.role || '',
      message: modal.dataset.message || '',
      date: new Date().toISOString()
    };
    sessionStorage.setItem('enrollment', JSON.stringify(enroll));
    showEnrollmentBanner(enroll);
    formMessage.textContent = 'Inscripción confirmada. Puedes finalizar el taller para generar tu certificado.';
    form.reset();
    modal.setAttribute('aria-hidden', 'true');
  });
}

// Accordion behavior for workshops
document.querySelectorAll('.accordion-toggle').forEach(toggle => {
  toggle.addEventListener('click', () => {
    const item = toggle.closest('.accordion-item');
    item.classList.toggle('open');
  });
  toggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') toggle.click();
  });
});

// Role filter buttons
const filterBtns = document.querySelectorAll('.filter-btn');
const roleCards = document.querySelectorAll('.role-card');
function updateRoleCards(role) {
  roleCards.forEach(card => {
    if (role === 'all' || card.dataset.role === role) {
      card.classList.add('active');
    } else {
      card.classList.remove('active');
    }
  });
}

const roleNavBtns = document.querySelectorAll('.role-nav-btn');
function updateRoleNavButtons(role) {
  roleNavBtns.forEach(navBtn => {
    if (navBtn.dataset.role === role) {
      navBtn.classList.add('active');
    } else {
      navBtn.classList.remove('active');
    }
  });
}

const roleWorkshopPanels = document.querySelectorAll('.role-workshop-panel');
function showRoleWorkshops(role) {
  roleWorkshopPanels.forEach(panel => {
    if (role === 'all' || panel.dataset.role === role) {
      panel.classList.add('active');
    } else {
      panel.classList.remove('active');
    }
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const role = btn.dataset.role;
    document.querySelectorAll('#workshops .accordion-item').forEach(item => {
      const itemRole = item.dataset.role || 'all';
      if (role === 'all' || itemRole === role || itemRole === 'all') {
        item.style.display = '';
      } else {
        item.style.display = 'none';
      }
    });
    updateRoleCards(role);
    updateRoleNavButtons(role);
    showRoleWorkshops(role);
  });
});

// Register buttons: prefill form and scroll to contact
document.querySelectorAll('.register-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const workshop = btn.dataset.workshop || '';
    const role = btn.dataset.role || '';
    // prefill role select if possible
    const roleSelect = form.querySelector('#role');
    if (roleSelect) {
      // map role keywords to option values
      const map = { directivo: 'directivo', estudiante: 'estudiante', padre: 'padre', docente: 'docente' };
      roleSelect.value = map[role] || '';
    }
    const messageField = form.querySelector('#message');
    if (messageField) messageField.value = `Inscripción al taller: ${workshop}`;
    // smooth scroll to contact section
    const contact = document.getElementById('contacto');
    if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const nameInput = form.querySelector('#name');
    if (nameInput) nameInput.focus();
  });
});

// Initialize default filter to 'all'
const defaultBtn = document.querySelector('.filter-btn[data-role="all"]');
if (defaultBtn) defaultBtn.click();

// Scroll top button and active nav highlight
const scrollTopBtn = document.getElementById('scrollTopBtn');
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.main-nav a');

function updateScrollUi() {
  if (scrollTopBtn) {
    if (window.scrollY > 320) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }
  }
  const fromTop = window.scrollY + 140;
  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const link = document.querySelector(`.main-nav a[href="#${section.id}"]`);
    if (link) {
      if (fromTop >= top && fromTop < bottom) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
}

window.addEventListener('scroll', updateScrollUi);
window.addEventListener('load', updateScrollUi);

const navToggle = document.getElementById('navToggle');
const mainNav = document.querySelector('.main-nav');
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    mainNav.classList.toggle('open');
  });
  document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
  document.querySelectorAll('.role-nav-btn').forEach(button => {
    button.addEventListener('click', () => {
      const role = button.dataset.role;
      const targetBtn = document.querySelector(`.filter-btn[data-role="${role}"]`);
      if (targetBtn) targetBtn.click();
      const roleWorkshops = document.getElementById('roleWorkshops');
      if (roleWorkshops) roleWorkshops.scrollIntoView({ behavior: 'smooth', block: 'start' });
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
  document.querySelectorAll('.role-action-btn').forEach(button => {
    button.addEventListener('click', () => {
      const role = button.dataset.role;
      const targetBtn = document.querySelector(`.filter-btn[data-role="${role}"]`);
      if (targetBtn) targetBtn.click();
      const roleWorkshops = document.getElementById('roleWorkshops');
      if (roleWorkshops) roleWorkshops.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Generate PDF summary
const generatePdfBtn = document.getElementById('generatePdfBtn');
if (generatePdfBtn) {
  generatePdfBtn.addEventListener('click', () => {
    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      let y = 18;
      doc.setFontSize(14);
      doc.text('Proyecto Web Educativo - Mentes Brillantes', 14, y);
      y += 8;
      doc.setFontSize(11);
      doc.text(`Fecha: Arequipa - Perú, 2026`, 14, y);
      y += 10;

      // School name
      const sName = document.getElementById('schoolName').textContent || '';
      doc.text(`Institución: ${sName}`, 14, y);
      y += 8;

      // Workshops list
      doc.text('Talleres destacados:', 14, y);
      y += 8;
      document.querySelectorAll('#workshops .accordion-item').forEach(item => {
        const title = item.querySelector('.accordion-toggle').textContent.trim();
        const panel = item.querySelector('.accordion-panel');
        const summary = panel ? panel.innerText.trim().replace(/\s+/g, ' ').slice(0, 240) : '';
        doc.text(`- ${title}`, 16, y);
        y += 6;
        if (y > 270) { doc.addPage(); y = 18; }
        doc.setFontSize(10);
        doc.text(summary, 18, y);
        y += 10;
        doc.setFontSize(11);
        if (y > 270) { doc.addPage(); y = 18; }
      });

      doc.save('Resumen-ProyectoWebEdu.pdf');
    } catch (err) {
      alert('Error al generar PDF: ' + err.message);
    }
  });
}

const downloadCertificateBtn = document.getElementById('downloadCertificateBtn');
function getCertificateInfo() {
  const stored = sessionStorage.getItem('enrollment');
  if (stored) {
    try {
      const enroll = JSON.parse(stored);
      return {
        role: enroll.role || 'estudiante',
        name: enroll.name || 'Participante',
        workshop: enroll.message || 'English Innovation Lab • 4-Skills Integrated Experience'
      };
    } catch {
      // invalid session data
    }
  }
  return {
    role: 'estudiante',
    name: 'Juan Pérez',
    workshop: 'English Innovation Lab • 4-Skills Integrated Experience'
  };
}
if (downloadCertificateBtn) {
  downloadCertificateBtn.addEventListener('click', () => {
    const info = getCertificateInfo();
    generateCertificate(info.role, info.name, info.workshop);
  });
}

const themeToggle = document.getElementById('themeToggle');
const uploadJsonBtn = document.getElementById('uploadJsonBtn');
const downloadReportBtn = document.getElementById('downloadReportBtn');
const simulateResponsesBtn = document.getElementById('simulateResponsesBtn');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const dark = document.body.classList.toggle('theme-dark');
    themeToggle.textContent = dark ? '☀️' : '🌙';
  });
}

if (uploadJsonBtn) {
  uploadJsonBtn.addEventListener('click', () => {
    alert('Función de carga de JSON activa: simula el envío de actividades offline.');
  });
}

if (downloadReportBtn) {
  downloadReportBtn.addEventListener('click', () => {
    alert('Descargando consolidado para Google Sheets...');
  });
}

if (simulateResponsesBtn) {
  simulateResponsesBtn.addEventListener('click', () => {
    alert('Simulación iniciada: nuevos resultados están listos para revisión.');
  });
}

// QR click: open form and prefill a message indicating QR flow
const qr = document.getElementById('qrCode');
if (qr) {
  qr.addEventListener('click', () => {
    const contact = document.getElementById('contacto');
    if (contact) contact.scrollIntoView({ behavior: 'smooth' });
    const msg = document.getElementById('message');
    const roleSelect = document.getElementById('role');
    if (msg) msg.value = 'Inscripción vía QR: solicito registro y envío de comprobante.';
    if (roleSelect) roleSelect.focus();
  });
}

// Show enrollment banner with finalize button
function showEnrollmentBanner(enroll) {
  const container = document.getElementById('enrollBanner');
  if (!container) return;
  container.innerHTML = `
    <strong>Inscrito:</strong> ${enroll.name} — <em>${enroll.role}</em> — <br>
    <small>${enroll.message}</small>
    <div style="margin-top:0.75rem">
      <button class="complete-btn" id="completeWorkshopBtn">Finalizar taller y generar certificado</button>
    </div>
  `;
  const btn = document.getElementById('completeWorkshopBtn');
  btn.addEventListener('click', () => {
    generateCertificate(enroll.role, enroll.name, enroll.message);
  });
}

// If already enrolled in session, show banner on load
const existing = sessionStorage.getItem('enrollment');
if (existing) {
  try { showEnrollmentBanner(JSON.parse(existing)); } catch(e){}
}

// Certificate generation: role-specific wording
function generateCertificate(role, name, workshop) {
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'landscape' });
    doc.setFontSize(22);
    doc.text('Certificado de Participación', 105, 30, { align: 'center' });
    doc.setFontSize(14);
    const school = document.getElementById('schoolName')?.textContent || 'Colegio';
    const subtitle = (role === 'estudiante') ? 'Se certifica que el/la estudiante' : 'Se certifica que el/la participante (personal docente/directivo)';
    doc.text(subtitle, 105, 50, { align: 'center' });
    doc.setFontSize(18);
    doc.text(name || '---', 105, 70, { align: 'center' });
    doc.setFontSize(12);
    doc.text(`Ha completado satisfactoriamente: ${workshop}`, 105, 90, { align: 'center' });
    doc.text(`Institución: ${school}`, 105, 105, { align: 'center' });
    doc.text('Validez institucional: Certificado emitido por la institución.', 105, 120, { align: 'center' });
    // signature line
    doc.setLineWidth(0.6);
    doc.line(60, 150, 150, 150);
    doc.text('Firma - Dirección', 105, 158, { align: 'center' });
    // save
    const filename = `Certificado-${name.replace(/\s+/g,'_') || 'participante'}.pdf`;
    doc.save(filename);
  } catch (err) {
    alert('No se pudo generar el certificado: ' + err.message);
  }
}
