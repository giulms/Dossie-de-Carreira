// ============================================
// LOAD dados.json — updates sidebar + page elements
// ============================================

(async function loadData() {
  try {
    const res  = await fetch('info/dados.json');
    const data = await res.json();

    const fallback = 'https://ui-avatars.com/api/?name=' +
      encodeURIComponent(data.nome || 'GM') + '&background=4f46e5&color=fff&size=120';

    function set(id, val) {
      const el = document.getElementById(id);
      if (el && val) el.textContent = val;
    }

    function setHref(id, val) {
      const el = document.getElementById(id);
      if (el && val) el.href = val;
    }

    function setImg(id, src) {
      const el = document.getElementById(id);
      if (el && src) { el.src = src; el.onerror = () => { el.src = fallback; }; }
    }

    // Sidebar (all pages)
    set('nav-nome',  data.nome);
    set('nav-curso', data.curso);
    setImg('nav-foto', data.foto);

    // Home (index.html)
    set('hero-nome',    data.nome);
    set('hero-curso',   data.curso);
    set('hero-periodo', data.periodo);
    setImg('hero-foto', data.foto);
    setHref('link-linkedin', data.linkedin);
    setHref('link-github',   data.github);
    setHref('link-curriculo', data.curriculo);
    set('obj-curto', data.objetivo_curto_prazo);
    set('obj-medio', data.objetivo_medio_prazo);
    set('obj-longo', data.objetivo_longo_prazo);

    // Sintese (sintese.html)
    set('letter-nome', data.nome);
    if (data.linkedin) { setHref('letter-linkedin', data.linkedin); set('letter-linkedin', 'LinkedIn'); }
    if (data.github)   { setHref('letter-github',   data.github);   set('letter-github',   'GitHub'); }
    if (data.email)    { setHref('letter-email', 'mailto:' + data.email); set('letter-email', data.email); }

  } catch (e) {
    console.info('dados.json: preencha com seus dados pessoais.');
  }
})();
