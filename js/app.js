/* ==========================================================
   CONECTA EMPLEO · Lógica de interacción
   - Datos de ejemplo (sin backend)
   - Funcionalidades de IA SIMULADAS y claramente identificadas
   - Principios HCI aplicados: visibilidad del estado, prevención
     de errores, retroalimentación inmediata, control del usuario
   ========================================================== */
(() => {
  'use strict';

  /* ---------- Utilidades ---------- */
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const page = document.body.dataset.page;
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const money = (n) => 'S/ ' + n.toLocaleString('es-PE');

  // Persistencia ligera (por navegador). Si falla, se usa memoria.
  const mem = {};
  const store = {
    get(k, def) {
      try { const v = localStorage.getItem('ce_' + k); return v !== null ? JSON.parse(v) : def; }
      catch { return k in mem ? mem[k] : def; }
    },
    set(k, v) {
      mem[k] = v;
      try { localStorage.setItem('ce_' + k, JSON.stringify(v)); } catch { /* sin almacenamiento */ }
    }
  };

  /* ---------- Datos de ejemplo ---------- */
  const OFFERS = {
    'practicante-sistemas': {
      seg: 1, title: 'Practicante de sistemas', company: 'Empresa Nova', mode: 'Híbrido', exp: 'sin',
      req: 'Estudiante', close: '20 dic', salary: 1200, location: 'Lima',
      must: ['Estudiante de Ingeniería de Sistemas, Software o afines (desde 6.º ciclo)', 'Disponibilidad de 30 horas semanales'],
      nice: ['SQL básico', 'Inglés intermedio'], skills: ['SQL básico', 'Excel', 'Trabajo en equipo']
    },
    'soporte-ti': {
      seg: 1, title: 'Asistente de soporte TI', company: 'Andina Tech', mode: 'Presencial', exp: 'sin',
      req: 'Egresado técnico', close: '28 dic', salary: 1500, location: 'Arequipa',
      must: ['Egresado de carrera técnica o universitaria en TI', 'Disponibilidad de lunes a viernes'],
      nice: ['Conocimientos de redes', 'Atención al usuario'], skills: ['Redes básicas', 'Atención al cliente']
    },
    'analista-datos-jr': {
      seg: 1, title: 'Analista de datos junior', company: 'Datum Perú', mode: 'Remoto', exp: 'menos1',
      req: 'Bachiller', close: '5 ene', salary: 2200, location: 'Perú',
      must: ['Bachiller en Ingeniería, Economía o Estadística', 'Excel intermedio'],
      nice: ['Power BI', 'Python básico'], skills: ['Excel intermedio', 'Power BI']
    },
    'analista-senior': {
      seg: 2, title: 'Analista senior', company: 'Grupo Andes', mode: 'Híbrida', location: 'Lima',
      salary: 3500, benefit: 'Capacitación', growth: 'Línea de carrera a jefe de área', close: '22 dic',
      must: ['5 años de experiencia en análisis de procesos', 'Título profesional'], nice: ['Certificación Scrum']
    },
    'lider-proyectos': {
      seg: 2, title: 'Líder de proyectos', company: 'Innova Cloud', mode: 'Remota', location: 'Perú',
      salary: 4800, benefit: 'Horario flexible', growth: 'Gestión de equipo regional', close: '30 dic',
      must: ['4 años liderando proyectos de TI', 'Inglés avanzado'], nice: ['Certificación PMP']
    },
    'jefe-ti': {
      seg: 2, title: 'Jefe de TI', company: 'Retail Sur', mode: 'Presencial', location: 'Trujillo',
      salary: 5200, benefit: 'Bono anual', growth: 'Reporte directo a gerencia', close: '10 ene',
      must: ['6 años en gestión de TI', 'Experiencia en retail'], nice: ['ITIL']
    },
    'asistente-logistica': {
      seg: 3, sector: 'logística', title: 'Asistente de logística', company: 'Distribuidora Lima', mode: 'Presencial',
      req: 'Excel básico', close: '18 dic', salary: 1800, location: 'Callao',
      must: ['Excel básico', 'Disponibilidad para turnos rotativos'], nice: ['Manejo de inventarios']
    },
    'coordinador-almacen': {
      seg: 3, sector: 'logística', title: 'Coordinador de almacén', company: 'TransAndes', mode: 'Presencial',
      req: 'Organización', close: '27 dic', salary: 2300, location: 'Lima',
      must: ['Capacidad de organización y planificación', 'Excel intermedio'], nice: ['Experiencia liderando equipos']
    },
    'ejecutivo-ventas': {
      seg: 3, sector: 'ventas', title: 'Ejecutivo de ventas', company: 'Conecta Retail', mode: 'Híbrido',
      req: 'Atención al cliente', close: '24 dic', salary: 2000, location: 'Lima',
      must: ['Atención al cliente', 'Comunicación efectiva'], nice: ['Negociación']
    },
    'redactor-contenidos': {
      seg: 3, sector: 'comunicación', title: 'Redactor de contenidos', company: 'Medios Digitales', mode: 'Remoto',
      req: 'Redacción', close: '29 dic', salary: 1900, location: 'Perú',
      must: ['Buena redacción y ortografía'], nice: ['Manejo de redes sociales']
    },
    'asistente-datos': {
      seg: 3, sector: 'análisis de datos', title: 'Asistente de análisis de datos', company: 'Datum Perú', mode: 'Remoto',
      req: 'Excel', close: '3 ene', salary: 2100, location: 'Perú',
      must: ['Excel intermedio', 'Orden y atención al detalle'], nice: ['Power BI']
    }
  };

  const GLOSSARY = {
    'Híbrido': 'Combina días de trabajo en la oficina con días de trabajo remoto desde casa.',
    'Híbrida': 'Combina días de trabajo en la oficina con días de trabajo remoto desde casa.',
    'Remoto': 'Trabajas desde casa u otro lugar, sin ir a la oficina.',
    'Remota': 'Trabajas desde casa u otro lugar, sin ir a la oficina.',
    'Presencial': 'Trabajas todos los días en el local de la empresa.',
    'Habilidad transferible': 'Algo que ya sabes hacer y que sirve en otros trabajos. Ejemplo: organizar eventos te ayuda a planificar rutas en logística.'
  };

  /* ---------- Toast: retroalimentación inmediata ---------- */
  function toast(msg, { type = 'ok', undo } = {}) {
    const region = $('#toasts');
    if (!region) return;
    const t = document.createElement('div');
    t.className = 'toast' + (type === 'warn' ? ' warn' : '');
    t.innerHTML = `<span>${type === 'warn' ? '⚠' : '✓'} ${esc(msg)}</span>`;
    if (undo) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = 'Deshacer';
      b.addEventListener('click', () => { undo(); t.remove(); });
      t.appendChild(b);
    }
    region.appendChild(t);
    setTimeout(() => t.remove(), undo ? 6000 : 3500);
  }

  /* ---------- Diálogo accesible reutilizable ---------- */
  let lastFocus = null;
  function openDialog({ title, body, actions = [] }) {
    lastFocus = document.activeElement;
    const d = document.createElement('dialog');
    d.setAttribute('aria-labelledby', 'dlg-title');
    d.innerHTML = `
      <div class="dlg-head"><h2 id="dlg-title">${esc(title)}</h2>
        <button type="button" class="dlg-close" aria-label="Cerrar">×</button></div>
      <div class="dlg-body">${body}</div>
      <div class="dlg-foot"></div>`;
    const foot = $('.dlg-foot', d);
    const close = () => d.close();
    actions.forEach((a) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn ' + (a.primary ? 'btn-primary' : '');
      b.textContent = a.label;
      if (a.disabled) b.disabled = true;
      b.addEventListener('click', () => { const keep = a.onClick && a.onClick(d); if (keep !== false) close(); });
      foot.appendChild(b);
    });
    if (!actions.length) foot.remove();
    $('.dlg-close', d).addEventListener('click', close);
    d.addEventListener('click', (e) => { if (e.target === d) close(); });
    d.addEventListener('close', () => { d.remove(); if (lastFocus) lastFocus.focus(); });
    document.body.appendChild(d);
    d.showModal();
    return d;
  }

  function term(word) {
    return GLOSSARY[word] ? `<button type="button" class="term" data-term="${esc(word)}">${esc(word)}</button>` : esc(word);
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('.term');
    if (!t) return;
    const w = t.dataset.term;
    openDialog({ title: '¿Qué significa "' + w + '"?', body: `<p>${esc(GLOSSARY[w])}</p>`, actions: [{ label: 'Entendido', primary: true }] });
  });

  /* ---------- Accesibilidad: texto grande / alto contraste ---------- */
  $$('[data-a11y]').forEach((btn) => {
    const cls = btn.dataset.a11y;
    const on = store.get('a11y_' + cls, false);
    document.documentElement.classList.toggle(cls, on);
    btn.setAttribute('aria-pressed', String(on));
    btn.addEventListener('click', () => {
      const now = !document.documentElement.classList.contains(cls);
      document.documentElement.classList.toggle(cls, now);
      btn.setAttribute('aria-pressed', String(now));
      store.set('a11y_' + cls, now);
      toast(cls === 'text-lg' ? (now ? 'Texto grande activado' : 'Texto normal') : (now ? 'Alto contraste activado' : 'Contraste normal'));
    });
  });

  /* ---------- Guardados (compartido entre pantallas) ---------- */
  const getSaved = () => store.get('saved', []);
  const isSaved = (id) => getSaved().includes(id);
  function toggleSave(id, silent) {
    let s = getSaved();
    const was = s.includes(id);
    s = was ? s.filter((x) => x !== id) : [...s, id];
    store.set('saved', s);
    refreshSaved();
    if (!silent) {
      const o = OFFERS[id];
      if (was) toast('Oferta quitada de Guardados', { undo: () => toggleSave(id, true) });
      else toast(`Oferta guardada · Te recordaremos el cierre (${o.close})`);
    }
  }
  function refreshSaved() {
    const s = getSaved();
    $$('[data-saved-count]').forEach((el) => { el.textContent = s.length; el.setAttribute('aria-label', s.length + ' ofertas guardadas'); });
    $$('[data-save]').forEach((b) => {
      const on = s.includes(b.dataset.save);
      b.classList.toggle('is-saved', on);
      b.setAttribute('aria-pressed', String(on));
      b.textContent = on ? '✓ Guardado' : 'Guardar';
    });
    $$('[data-saved-list]').forEach((ul) => { ul.innerHTML = savedListHTML(s); });
  }
  function savedListHTML(s) {
    if (!s.length) return '<li class="empty">Aún no guardas ofertas. Usa "Guardar" en cualquier oferta.</li>';
    return s.map((id) => {
      const o = OFFERS[id];
      return `<li><span><strong>${esc(o.title)}</strong> · ${esc(o.company)}</span>
        <span class="tag tag-warn">⏰ Cierre: ${esc(o.close)}</span>
        <button type="button" class="btn btn-sm btn-ghost btn-danger-text" data-unsave="${id}">Quitar</button></li>`;
    }).join('');
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-save]');
    if (b) toggleSave(b.dataset.save);
    const u = e.target.closest('[data-unsave]');
    if (u) toggleSave(u.dataset.unsave);
    const r = e.target.closest('[data-req]');
    if (r) showRequirements(r.dataset.req);
  });

  /* ---------- Postulaciones (seguimiento) ---------- */
  const STEPS = ['Registrada', 'En revisión', 'Entrevista', 'Resultado'];
  const getApps = () => store.get('apps', { 'analista-senior': { step: 1, date: '2 dic' } });
  function apply(id) {
    const apps = getApps();
    if (apps[id]) { toast('Ya postulaste a esta oferta. No es necesario volver a enviar tu CV.', { type: 'warn' }); return; }
    const d = new Date();
    apps[id] = { step: 0, date: d.toLocaleDateString('es-PE', { day: 'numeric', month: 'short' }) };
    store.set('apps', apps);
    toast('Postulación registrada · Te avisaremos cada cambio de estado');
    renderApps();
    renderCompare();
  }

  /* ---------- Requisitos (prevención de errores) ---------- */
  function showRequirements(id) {
    const o = OFFERS[id];
    const applied = !!getApps()[id];
    const body = `
      <p class="meta"><strong>${esc(o.company)}</strong> · ${term(o.mode)} · ${esc(o.location || '')}</p>
      <div class="req-box req-must"><h3>⚠ Requisitos indispensables</h3>
        <ul>${o.must.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></div>
      <div class="req-box req-nice"><h3>Deseables (no obligatorios)</h3>
        <ul>${o.nice.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></div>
      <p class="ai-why">Revisa los indispensables antes de postular: así evitas completar un proceso para el que no calificas.</p>
      ${applied ? '<div class="alert alert-ok">✓ Ya postulaste a esta oferta. Puedes ver su estado en "Mis postulaciones".</div>' : ''}
      <p class="deadline">⏰ Cierre de postulación: ${esc(o.close)}</p>`;
    const actions = [{ label: 'Cerrar' }];
    actions.push({ label: isSaved(id) ? '✓ Guardado' : 'Guardar', onClick: () => { if (!isSaved(id)) toggleSave(id); } });
    actions.push({
      label: applied ? 'Ya postulaste' : 'Postular', primary: true, disabled: applied,
      onClick: () => { confirmApply(id); }
    });
    openDialog({ title: o.title, body, actions });
  }
  function confirmApply(id) {
    const o = OFFERS[id];
    setTimeout(() => openDialog({
      title: 'Confirma tu postulación',
      body: `<p>Vas a postular a <strong>${esc(o.title)}</strong> en ${esc(o.company)}.</p>
        <div class="check-row"><input type="checkbox" id="cf-req" checked><label for="cf-req">Cumplo los requisitos indispensables</label></div>
        <p class="ai-why">Se usará tu CV guardado (actualizado el 2 dic). Solo ${esc(o.company)} podrá verlo.</p>`,
      actions: [
        { label: 'Cancelar' },
        {
          label: 'Confirmar postulación', primary: true, onClick: (d) => {
            if (!$('#cf-req', d).checked) { toast('Revisa los requisitos indispensables antes de postular', { type: 'warn' }); return false; }
            apply(id);
          }
        }
      ]
    }), 50);
  }

  /* ---------- Asistente IA: activar / desactivar ---------- */
  function setupAIToggle() {
    $$('[data-ai]').forEach((card) => {
      const key = 'ai_' + card.dataset.ai;
      const onBox = $('[data-ai-on]', card);
      const btn = $('[data-ai-toggle]', card);
      let off = null;
      const apply = (enabled) => {
        onBox.hidden = !enabled;
        btn.textContent = enabled ? 'Desactivar IA' : 'Activar IA';
        btn.setAttribute('aria-pressed', String(!enabled));
        if (!enabled && !off) {
          off = document.createElement('div');
          off.className = 'ai-off';
          off.innerHTML = '<span>Asistente desactivado. Verás las ofertas sin recomendaciones automáticas.</span>';
          onBox.after(off);
        }
        if (off) off.hidden = enabled;
        $$('.ai-controls > :not([data-ai-toggle]):not(.sep)', card).forEach((el) => { if (el.id === 'ai3-discard') el.hidden = !enabled; });
        const sep = $('#ai3-discard-sep', card); if (sep) sep.hidden = !enabled;
      };
      apply(store.get(key, true));
      btn.addEventListener('click', () => {
        const enabled = onBox.hidden;
        store.set(key, enabled);
        apply(enabled);
        toast(enabled ? 'Asistente IA activado' : 'Asistente IA desactivado. Puedes reactivarlo cuando quieras.');
      });
    });
  }

  /* ---------- Diálogos globales: Guardados y Perfil ---------- */
  const getProfile = () => store.get('profile', { name: 'Ana Torres', skills: ['Excel', 'Trabajo en equipo'], career: 'Ingeniería de Sistemas' });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-open]');
    if (!b) return;
    const what = b.dataset.open;
    if (what === 'saved') {
      openDialog({ title: 'Guardados', body: `<p class="ai-why">Ofertas guardadas desde cualquier pantalla, con su fecha de cierre.</p><ul class="saved-list" data-saved-list>${savedListHTML(getSaved())}</ul>`, actions: [{ label: 'Cerrar', primary: true }] });
    }
    if (what === 'profile') {
      const p = getProfile();
      openDialog({
        title: 'Mi perfil',
        body: `<p><strong>${esc(p.name)}</strong> · ${esc(p.career)}</p>
          <p class="ai-why">Habilidades registradas:</p>
          <div class="skills">${p.skills.map((s) => `<span class="skill">${esc(s)}</span>`).join('')}</div>
          <p class="ai-why">Completas tu perfil una sola vez y se reutiliza en todas tus postulaciones.</p>`,
        actions: [{ label: 'Privacidad', onClick: () => { setTimeout(openPrivacy, 50); } }, { label: 'Editar perfil', primary: true, onClick: () => { setTimeout(openEditProfile, 50); } }]
      });
    }
    if (what === 'edit-profile') openEditProfile();
    if (what === 'privacy') openPrivacy();
    if (what === 'criteria') openCriteria();
    if (what === 'sector-prefs') openSectorPrefs();
  });

  const ALL_SKILLS = ['Excel', 'Trabajo en equipo', 'SQL básico', 'Inglés intermedio', 'Power BI', 'Redes básicas', 'Atención al cliente', 'Excel intermedio'];
  function openEditProfile() {
    const p = getProfile();
    openDialog({
      title: 'Editar perfil',
      body: `<p class="ai-why">Marca lo que ya sabes. El asistente usa esta información para sugerirte qué aprender.</p>
        <fieldset style="border:0;padding:0;margin:0;display:grid;gap:.5rem"><legend class="sr-only">Habilidades</legend>
        ${ALL_SKILLS.map((s, i) => `<div class="check-row"><input type="checkbox" id="sk${i}" value="${esc(s)}" ${p.skills.includes(s) ? 'checked' : ''}><label for="sk${i}">${esc(s)}</label></div>`).join('')}
        </fieldset>`,
      actions: [{ label: 'Cancelar' }, {
        label: 'Guardar cambios', primary: true, onClick: (d) => {
          p.skills = $$('input:checked', d).map((i) => i.value);
          store.set('profile', p);
          toast('Perfil actualizado');
          if (page === 'estudiantes' && $('#ai1-result').innerHTML) runAI1();
        }
      }]
    });
  }

  function openPrivacy() {
    const pr = store.get('privacy', { cv: true, visible: false, ai: true, docs: false });
    const row = (k, t, d) => `<div class="switch-row"><label for="pv-${k}">${t}<small>${d}</small></label>
      <span class="switch"><input type="checkbox" role="switch" id="pv-${k}" ${pr[k] ? 'checked' : ''}><span></span></span></div>`;
    openDialog({
      title: 'Privacidad: controla tus datos',
      body: `<p class="ai-why">Decide quién puede ver tu información. Puedes cambiarlo en cualquier momento.</p>
        ${row('cv', 'Compartir mi CV solo con empresas a las que postulo', 'Nadie más puede verlo.')}
        ${row('visible', 'Perfil visible para reclutadores', 'Pueden encontrarte y contactarte.')}
        ${row('docs', 'Mostrar documentos académicos', 'Certificados y constancias adjuntas.')}
        ${row('ai', 'Usar mis datos para recomendaciones de IA', 'Si lo desactivas, no recibirás sugerencias personalizadas.')}`,
      actions: [{ label: 'Cancelar' }, {
        label: 'Guardar preferencias', primary: true, onClick: (d) => {
          Object.keys(pr).forEach((k) => { pr[k] = $('#pv-' + k, d).checked; });
          store.set('privacy', pr);
          toast('Preferencias de privacidad guardadas');
        }
      }]
    });
  }

  /* ==========================================================
     PANTALLA 1 · Estudiantes y recién egresados
     ========================================================== */
  function offerCardHTML(id) {
    const o = OFFERS[id];
    return `<article class="card offer-card" data-id="${id}" data-exp="${o.exp || ''}" data-mode="${esc(o.mode)}">
      <div class="offer-head"><div>
        <h3>${esc(o.title)}</h3>
        <p class="meta"><span>${esc(o.company)}</span><span aria-hidden="true">|</span><span>${term(o.mode)}</span></p>
      </div>${o.exp === 'sin' ? '<span class="tag tag-green">Sin experiencia</span>' : (o.exp === 'menos1' ? '<span class="tag">Menos de 1 año</span>' : '')}</div>
      <p class="meta" style="margin-top:.35rem"><span>Requisito: <strong>${esc(o.req)}</strong></span><span aria-hidden="true">|</span><span class="deadline">Cierre: ${esc(o.close)}</span></p>
      <div class="actions">
        <button type="button" class="btn" data-req="${id}">Ver requisitos</button>
        <button type="button" class="btn" data-save="${id}" aria-pressed="false">Guardar</button>
      </div></article>`;
  }

  function initEstudiantes() {
    const list = $('#offer-list');
    const ids = Object.keys(OFFERS).filter((k) => OFFERS[k].seg === 1);
    list.innerHTML = ids.map(offerCardHTML).join('');
    const filter = () => {
      const exp = $('#f-exp').value, mod = $('#f-mod').value;
      let n = 0;
      $$('.offer-card', list).forEach((c) => {
        const okExp = exp === 'todas' || c.dataset.exp === exp || (exp === 'menos1' && c.dataset.exp === 'sin');
        const okMod = mod === 'todas' || c.dataset.mode === mod;
        c.hidden = !(okExp && okMod);
        if (!c.hidden) n++;
      });
      $('#result-count').textContent = n ? `${n} ${n === 1 ? 'oferta encontrada' : 'ofertas encontradas'} para tu perfil` : 'No hay ofertas con esos filtros. Prueba con "Modalidad: Todas".';
    };
    $('#filtros').addEventListener('submit', (e) => { e.preventDefault(); filter(); toast('Búsqueda actualizada'); });
    filter();

    // Cursos sugeridos
    const courses = [
      ['SQL desde cero', '8 h · Gratis · Certificado'],
      ['Excel para el trabajo', '6 h · Gratis · Certificado'],
      ['Inglés para entrevistas', '10 h · Gratis']
    ];
    $('#lista-cursos').innerHTML = courses.map(([n, d]) => `<div class="course"><span><strong>${n}</strong><br><span class="ai-why">${d}</span></span><button type="button" class="btn btn-sm" data-course="${esc(n)}">Inscribirme</button></div>`).join('');
    $('#toggle-cursos').addEventListener('click', (e) => {
      const box = $('#lista-cursos');
      box.hidden = !box.hidden;
      e.currentTarget.setAttribute('aria-expanded', String(!box.hidden));
      e.currentTarget.textContent = box.hidden ? 'Explorar cursos' : 'Ocultar cursos';
    });
    document.addEventListener('click', (e) => {
      const c = e.target.closest('[data-course]');
      if (!c) return;
      c.disabled = true; c.textContent = '✓ Inscrito';
      toast('Inscripción registrada en "' + c.dataset.course + '"');
    });

    $('#ai1-run').addEventListener('click', runAI1);
  }

  // IA simulada: compara requisitos de ofertas vs. perfil
  let dismissed1 = [];
  function runAI1() {
    const box = $('#ai1-result');
    const have = getProfile().skills;
    const needs = {};
    Object.keys(OFFERS).filter((k) => OFFERS[k].seg === 1).forEach((k) => {
      (OFFERS[k].skills || []).forEach((s) => {
        if (!have.includes(s)) (needs[s] = needs[s] || []).push(OFFERS[k].title);
      });
    });
    const courseFor = { 'SQL básico': 'SQL desde cero (8 h)', 'Power BI': 'Power BI esencial (6 h)', 'Excel intermedio': 'Excel para el trabajo (6 h)', 'Redes básicas': 'Fundamentos de redes (5 h)', 'Atención al cliente': 'Servicio al cliente (4 h)', 'Excel': 'Excel para el trabajo (6 h)', 'Trabajo en equipo': 'Habilidades blandas (3 h)' };
    const items = Object.entries(needs).filter(([s]) => !dismissed1.includes(s)).sort((a, b) => b[1].length - a[1].length).slice(0, 3);
    box.innerHTML = items.length ? items.map(([s, offers]) => `
      <div class="ai-item">
        <div class="ai-item-head"><strong>Aprender: ${esc(s)}</strong><span class="tag">Pedido en ${offers.length} ${offers.length === 1 ? 'oferta' : 'ofertas'}</span></div>
        <p class="ai-why">¿Por qué? Aparece en: ${offers.map(esc).join(', ')}.</p>
        <p class="ai-why">Curso sugerido: <strong>${esc(courseFor[s] || 'Curso introductorio')}</strong></p>
        <div><button type="button" class="btn btn-sm btn-ghost" data-dismiss1="${esc(s)}">No me interesa</button></div>
      </div>`).join('') + `<p class="ai-source">Basado en los requisitos publicados por las empresas y en las habilidades de tu perfil. Puedes revisar la oferta original con "Ver requisitos".</p>`
      : '<div class="alert alert-ok">✓ Tu perfil cubre las habilidades más pedidas en tus ofertas. ¡Buen momento para postular!</div>';
  }
  document.addEventListener('click', (e) => {
    const d = e.target.closest('[data-dismiss1]');
    if (!d) return;
    const s = d.dataset.dismiss1;
    dismissed1.push(s);
    runAI1();
    toast('Sugerencia descartada', { undo: () => { dismissed1 = dismissed1.filter((x) => x !== s); runAI1(); } });
  });

  /* ==========================================================
     PANTALLA 2 · Profesionales con experiencia
     ========================================================== */
  const compareIds = ['analista-senior', 'lider-proyectos'];
  function renderCompare() {
    const box = $('#compare');
    if (!box) return;
    const maxSal = Math.max(...compareIds.map((id) => OFFERS[id].salary));
    const apps = getApps();
    box.innerHTML = compareIds.map((id) => {
      const o = OFFERS[id];
      return `<article class="card compare-card">
        <h3>${esc(o.title)}</h3>
        <p class="meta">${esc(o.company)}${apps[id] ? ' · <span class="tag tag-green">✓ Postulaste</span>' : ''}</p>
        <dl>
          <div class="row"><dt>Sueldo</dt><dd>${money(o.salary)}${o.salary === maxSal ? '<span class="best">▲ Mayor</span>' : ''}</dd></div>
          <div class="row"><dt>Modalidad</dt><dd>${term(o.mode)}</dd></div>
          <div class="row"><dt>Ubicación</dt><dd>${esc(o.location)}</dd></div>
          <div class="row"><dt>Beneficio</dt><dd>${esc(o.benefit)}</dd></div>
          <div class="row"><dt>Crecimiento</dt><dd>${esc(o.growth)}</dd></div>
          <div class="row"><dt>Cierre</dt><dd class="deadline">${esc(o.close)}</dd></div>
        </dl>
        <div class="actions">
          <button type="button" class="btn" data-req="${id}">Ver requisitos</button>
          <button type="button" class="btn" data-save="${id}" aria-pressed="false">Guardar</button>
        </div></article>`;
    }).join('');
    refreshSaved();
  }

  function renderApps() {
    const box = $('#app-list');
    if (!box) return;
    const apps = getApps();
    const next = ['La empresa revisará tu CV en los próximos días.', 'Te avisaremos si pasas a entrevista.', 'Prepárate: revisa la descripción del puesto.', 'Recibirás el resultado final aquí.'];
    const cls = ['status-registrada', 'status-revision', 'status-entrevista', 'status-entrevista'];
    const ids = Object.keys(apps);
    box.innerHTML = ids.length ? ids.map((id) => {
      const a = apps[id], o = OFFERS[id];
      return `<article class="card app-item">
        <div class="app-top"><h3 style="font-size:1.05rem">${esc(o.title)} <span class="ai-why">· ${esc(o.company)}</span></h3>
          <span class="status ${cls[a.step]}">${a.step === 0 ? '✓ Postulación registrada' : '● ' + STEPS[a.step]}</span></div>
        <ol class="stepper" aria-label="Etapas del proceso">
          ${STEPS.map((s, i) => `<li class="${i < a.step ? 'done' : ''} ${i === a.step ? 'current' : ''}" ${i === a.step ? 'aria-current="step"' : ''}>${s}</li>`).join('')}
        </ol>
        <p class="next-step">Postulaste el ${esc(a.date)} · Próximo paso: ${next[a.step]}</p>
      </article>`;
    }).join('') : '<p class="empty">Aún no tienes postulaciones.</p>';
  }

  const getCriteria = () => store.get('criteria', { sueldo: true, modalidad: false, minSal: 3000, mode: 'Remota', location: 'Cualquiera' });
  function openCriteria() {
    const c = getCriteria();
    openDialog({
      title: 'Ajustar criterios de la IA',
      body: `<p class="ai-why">Estos son los criterios que usa el asistente para ordenar ofertas. Cámbialos cuando quieras.</p>
        <div class="field"><label for="cr-min">Sueldo mínimo deseado (S/)</label>
          <input type="number" id="cr-min" min="0" step="100" value="${c.minSal}"></div>
        <div class="field"><label for="cr-mode">Modalidad preferida</label>
          <select id="cr-mode">${['Remota', 'Híbrida', 'Presencial'].map((m) => `<option ${m === c.mode ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
        <div class="field"><label for="cr-loc">Ubicación</label>
          <select id="cr-loc">${['Cualquiera', 'Lima', 'Perú', 'Trujillo'].map((m) => `<option ${m === c.location ? 'selected' : ''}>${m}</option>`).join('')}</select></div>`,
      actions: [{ label: 'Cancelar' }, {
        label: 'Aplicar criterios', primary: true, onClick: (d) => {
          c.minSal = Math.max(0, parseInt($('#cr-min', d).value, 10) || 0);
          c.mode = $('#cr-mode', d).value;
          c.location = $('#cr-loc', d).value;
          store.set('criteria', c);
          toast('Criterios actualizados');
          if ($('#ai2-result').innerHTML) runAI2();
        }
      }]
    });
  }

  let hidden2 = [];
  function runAI2() {
    const c = getCriteria();
    const ids = Object.keys(OFFERS).filter((k) => OFFERS[k].seg === 2 && !hidden2.includes(k));
    const scored = ids.map((id) => {
      const o = OFFERS[id];
      let score = 40; const why = [];
      if (c.sueldo) { if (o.salary >= c.minSal) { score += 25; why.push(`sueldo ${money(o.salary)} ≥ tu mínimo ${money(c.minSal)}`); } else why.push(`sueldo por debajo de tu mínimo`); }
      if (c.modalidad) { if (o.mode === c.mode) { score += 25; why.push(`modalidad ${o.mode.toLowerCase()}, como prefieres`); } else why.push(`modalidad ${o.mode.toLowerCase()} (prefieres ${c.mode.toLowerCase()})`); }
      if (c.location !== 'Cualquiera') { if (o.location === c.location) { score += 10; why.push('en tu ubicación'); } }
      score += Math.round(o.salary / 1000);
      return { id, o, score: Math.min(98, score), why };
    }).sort((a, b) => b.score - a.score);
    const crit = [c.sueldo && 'sueldo', c.modalidad && 'modalidad'].filter(Boolean).join(' y ') || 'ningún criterio (orden por fecha)';
    $('#ai2-result').innerHTML = scored.map((s, i) => `
      <div class="ai-item">
        <div class="ai-item-head"><strong>${i + 1}. ${esc(s.o.title)} · ${esc(s.o.company)}</strong><span class="score">${s.score}% de coincidencia</span></div>
        <div class="meter" aria-hidden="true"><span style="width:${s.score}%"></span></div>
        <p class="ai-why">¿Por qué se recomienda? ${s.why.length ? esc(s.why.join('; ')) : 'No hay criterios activos.'}</p>
        <div class="actions" style="margin-top:.3rem">
          <button type="button" class="btn btn-sm" data-req="${s.id}">Ver requisitos</button>
          <button type="button" class="btn btn-sm btn-ghost" data-hide2="${s.id}">No me interesa</button>
        </div>
      </div>`).join('') + `<p class="ai-source">Ordenado por: ${esc(crit)}. La IA no postula automáticamente: tú revisas y decides.</p>`;
  }

  function initProfesionales() {
    renderCompare();
    renderApps();
    const c = getCriteria();
    $$('[data-criterion]').forEach((b) => {
      b.setAttribute('aria-pressed', String(!!c[b.dataset.criterion]));
      b.addEventListener('click', () => {
        const cc = getCriteria();
        const k = b.dataset.criterion;
        cc[k] = !cc[k];
        store.set('criteria', cc);
        b.setAttribute('aria-pressed', String(cc[k]));
        if ($('#ai2-result').innerHTML) runAI2();
      });
    });
    $('#ai2-run').addEventListener('click', runAI2);
    document.addEventListener('click', (e) => {
      const h = e.target.closest('[data-hide2]');
      if (!h) return;
      const id = h.dataset.hide2;
      hidden2.push(id);
      runAI2();
      toast('Recomendación ocultada', { undo: () => { hidden2 = hidden2.filter((x) => x !== id); runAI2(); } });
    });
  }

  /* ==========================================================
     PANTALLA 3 · Personas que desean cambiar de sector
     ========================================================== */
  const SECTOR_RULES = {
    'logística': { skills: ['organización', 'excel', 'planificación', 'análisis de datos'], course: 'Introducción a logística', uses: 'control de inventarios, planificación de rutas y reportes de despacho' },
    'ventas': { skills: ['atención al cliente', 'negociación', 'ventas', 'comunicación'], course: 'Técnicas de venta consultiva', uses: 'atención a clientes, seguimiento de metas y negociación' },
    'comunicación': { skills: ['redacción', 'comunicación', 'redes sociales'], course: 'Redacción para medios digitales', uses: 'redacción de contenidos, campañas y manejo de redes' },
    'análisis de datos': { skills: ['excel', 'análisis de datos', 'power bi', 'organización'], course: 'Excel y Power BI para análisis', uses: 'reportes, tableros e indicadores' }
  };
  const getSkills3 = () => store.get('skills3', ['Organización', 'Excel']);
  const getPrefs3 = () => store.get('prefs3', { excluded: [] });
  let discarded3 = [];

  function computeSector() {
    const sk = getSkills3().map((s) => s.toLowerCase());
    const prefs = getPrefs3();
    const ranked = Object.entries(SECTOR_RULES)
      .filter(([name]) => !prefs.excluded.includes(name) && !discarded3.includes(name))
      .map(([name, r]) => {
        const match = r.skills.filter((s) => sk.includes(s));
        return { name, r, match, score: match.length / Math.min(r.skills.length, 3) };
      })
      .sort((a, b) => b.score - a.score);
    return ranked[0] && ranked[0].match.length ? ranked[0] : null;
  }

  function renderSkills() {
    const view = $('#skills-view');
    const sk = getSkills3();
    view.innerHTML = sk.length ? sk.map((s) => `<span class="skill">${esc(s)}</span>`).join('') : '<span class="empty">Aún no registras habilidades.</span>';
  }

  function renderSector() {
    const best = computeSector();
    const label = $('#sector-label');
    const list = $('#offer-list');
    if (!best) {
      $('#ai3-sector').textContent = 'sin coincidencias';
      $('#ai3-why').textContent = 'Añade más habilidades o cambia tus preferencias para recibir sugerencias.';
      $('#ai3-meter').style.width = '5%';
      $('#ai3-conf').textContent = '';
      label.textContent = 'tu búsqueda';
      list.innerHTML = '<p class="empty">Sin sugerencias por ahora. Edita tus habilidades para empezar.</p>';
      return;
    }
    const pct = Math.round(Math.min(1, best.score) * 85 + 10);
    $('#ai3-sector').textContent = best.name;
    $('#ai3-why').textContent = best.match.map((m) => m[0].toUpperCase() + m.slice(1)).join(' y ');
    $('#ai3-meter').style.width = pct + '%';
    $('#ai3-conf').textContent = `Compatibilidad estimada: ${pct}% (${pct >= 70 ? 'alta' : pct >= 45 ? 'media' : 'baja'}).`;
    label.textContent = best.name;
    $('#curso3-name').textContent = best.r.course;

    const ids = Object.keys(OFFERS).filter((k) => OFFERS[k].seg === 3 && OFFERS[k].sector === best.name);
    list.innerHTML = ids.map((id) => {
      const o = OFFERS[id];
      return `<article class="card offer-card">
        <div class="offer-head"><div><h3>${esc(o.title)}</h3>
          <p class="meta"><span>${esc(o.company)}</span><span aria-hidden="true">|</span><span>${term(o.mode)}</span><span aria-hidden="true">|</span><span class="deadline">Cierre: ${esc(o.close)}</span></p></div>
          <span class="tag tag-green">Compatible</span></div>
        <p class="meta" style="margin-top:.35rem">Requisito: <strong>${esc(o.req)}</strong></p>
        <div class="actions">
          <button type="button" class="btn" data-req="${id}">Ver requisitos</button>
          <button type="button" class="btn" data-save="${id}" aria-pressed="false">Guardar</button>
        </div></article>`;
    }).join('');
    refreshSaved();

    const detail = $('#ai3-detail');
    detail.innerHTML = `
      <div class="ai-item">
        <strong>Cómo llegamos a esta sugerencia</strong>
        <p class="ai-why">Tus habilidades <strong>${best.match.map(esc).join(', ')}</strong> se usan en ${esc(best.name)} para ${esc(best.r.uses)}.</p>
        <p class="ai-why">Una ${term('Habilidad transferible')} es algo que ya sabes hacer y que sirve en otro trabajo.</p>
      </div>
      <p class="ai-source">Basado solo en las habilidades que tú registraste. No es una decisión: puedes descartar la sugerencia, editar tus habilidades o cambiar tus preferencias.</p>`;
    $('#curso3-detail').innerHTML = `<div class="course"><span><strong>${esc(best.r.course)}</strong><br><span class="ai-why">6 h · Gratis · Certificado digital · A tu ritmo</span></span>
      <button type="button" class="btn btn-primary btn-sm" id="curso3-enroll">Inscribirme</button></div>`;
  }

  function initCambio() {
    let draft = [];
    renderSkills();
    renderSector();

    const editBox = $('#skills-edit'), view = $('#skills-view'), editLink = $('#skills-edit-link');
    const drawDraft = () => {
      view.innerHTML = draft.length ? draft.map((s, i) => `<span class="skill">${esc(s)} <button type="button" aria-label="Quitar ${esc(s)}" data-rm="${i}">×</button></span>`).join('') : '<span class="empty">Sin habilidades. Añade al menos una.</span>';
    };
    $('#skills-edit-btn').addEventListener('click', () => {
      draft = [...getSkills3()];
      editBox.hidden = false; editLink.hidden = true;
      drawDraft();
      $('#skill-input').focus();
    });
    view.addEventListener('click', (e) => {
      const b = e.target.closest('[data-rm]');
      if (!b) return;
      draft.splice(+b.dataset.rm, 1);
      drawDraft();
    });
    const add = () => {
      const inp = $('#skill-input');
      const v = inp.value.trim();
      if (!v) { toast('Escribe una habilidad para añadirla', { type: 'warn' }); return; }
      if (draft.some((s) => s.toLowerCase() === v.toLowerCase())) { toast('Esa habilidad ya está en tu lista', { type: 'warn' }); return; }
      draft.push(v[0].toUpperCase() + v.slice(1));
      inp.value = '';
      drawDraft();
    };
    $('#skill-add-btn').addEventListener('click', add);
    $('#skill-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } });
    $('#skills-save').addEventListener('click', () => {
      store.set('skills3', draft);
      editBox.hidden = true; editLink.hidden = false;
      renderSkills(); renderSector();
      toast('Habilidades actualizadas · Sugerencias recalculadas');
    });
    $('#skills-cancel').addEventListener('click', () => { editBox.hidden = true; editLink.hidden = false; renderSkills(); });

    $('#ai3-explain').addEventListener('click', (e) => {
      const d = $('#ai3-detail');
      d.hidden = !d.hidden;
      e.currentTarget.setAttribute('aria-expanded', String(!d.hidden));
      e.currentTarget.textContent = d.hidden ? 'Ver explicación' : 'Ocultar explicación';
    });
    $('#ai3-discard').addEventListener('click', () => {
      const best = computeSector();
      if (!best) return;
      discarded3.push(best.name);
      renderSector();
      toast(`Sugerencia "${best.name}" descartada`, { undo: () => { discarded3 = discarded3.filter((x) => x !== best.name); renderSector(); } });
    });
    $('#curso3-toggle').addEventListener('click', (e) => {
      const d = $('#curso3-detail');
      d.hidden = !d.hidden;
      e.currentTarget.setAttribute('aria-expanded', String(!d.hidden));
      e.currentTarget.textContent = d.hidden ? 'Ver curso' : 'Ocultar curso';
    });
    document.addEventListener('click', (e) => {
      const b = e.target.closest('#curso3-enroll');
      if (!b) return;
      b.disabled = true; b.textContent = '✓ Inscrito';
      toast('Inscripción registrada');
    });
  }

  function openSectorPrefs() {
    const p = getPrefs3();
    openDialog({
      title: 'Cambiar preferencias',
      body: `<p class="ai-why">Desmarca los sectores que no te interesan. El asistente no los sugerirá.</p>
        ${Object.keys(SECTOR_RULES).map((s, i) => `<div class="check-row"><input type="checkbox" id="sp${i}" value="${esc(s)}" ${p.excluded.includes(s) ? '' : 'checked'}><label for="sp${i}">${esc(s[0].toUpperCase() + s.slice(1))}</label></div>`).join('')}`,
      actions: [{ label: 'Cancelar' }, {
        label: 'Guardar preferencias', primary: true, onClick: (d) => {
          p.excluded = $$('input', d).filter((i) => !i.checked).map((i) => i.value);
          store.set('prefs3', p);
          renderSector();
          toast('Preferencias actualizadas');
        }
      }]
    });
  }

  /* ---------- Arranque ---------- */
  setupAIToggle();
  if (page === 'estudiantes') initEstudiantes();
  if (page === 'profesionales') initProfesionales();
  if (page === 'cambio') initCambio();
  refreshSaved();
})();
