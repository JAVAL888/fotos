document.addEventListener('DOMContentLoaded', () => {
  // Año dinámico (no esencial)
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Ejemplo de activación visual de filtros (sin lógica de datos)
  document.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
    });
  });

  // Búsqueda por texto (filtrado simple por título)
    
    const input = document.getElementById('q');
    const albums = Array.from(document.querySelectorAll('.album'));

    if (!input) return;

    
    input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();

        albums.forEach(details => {
        const titleText = (details.querySelector('.album-title')?.textContent || '').toLowerCase();
        const itemLinks = Array.from(details.querySelectorAll('.folder-list li a'));
        const matchInTitle = titleText.includes(q);
        const matchInItems = itemLinks.some(a => a.textContent.toLowerCase().includes(q));
        const matches = q === '' ? true : (matchInTitle || matchInItems);

        if (q === '') {
            // Estado inicial: mostrar todos y colapsados (sin open)
            details.style.display = '';
            details.removeAttribute('open');
            clearHighlights(details);
        } else if (matches) {
            // Mostrar y desplegar usando atributo 'open'
            details.style.display = '';
            details.setAttribute('open', '');
            // (Opcional) resaltar coincidencias:
            clearHighlights(details);
            highlightMatches(details, q);
        } else {
            // Ocultar y colapsar
            details.style.display = 'none';
            details.removeAttribute('open');
            clearHighlights(details);
        }
        });
    });

    
    // --- Opcional: resaltado simple de coincidencias ---
    function highlightMatches(details, q) {
        if (!q) return;
        const nodes = [
        details.querySelector('.album-title'),
        ...details.querySelectorAll('.folder-list li a')
        ].filter(Boolean);

        nodes.forEach(node => {
        const text = node.textContent;
        if (!text) return;
        const i = text.toLowerCase().indexOf(q);
        if (i === -1) return;

        const before = text.slice(0, i);
        const hit = text.slice(i, i + q.length);
        const after = text.slice(i + q.length);
        node.innerHTML = `${escapeHtml(before)}<mark>${escapeHtml(hit)}</mark>${escapeHtml(after)}`;
        });
    }

    function clearHighlights(details) {
        const nodes = [
        details.querySelector('.album-title'),
        ...details.querySelectorAll('.folder-list li a')
        ].filter(Boolean);

        nodes.forEach(node => {
        if (node.querySelector('mark')) {
            node.textContent = node.textContent; // quita HTML y deja texto plano
        }
        });
    }

    // Utilidad para evitar inyección al resaltar
    function escapeHtml(str) {
        return str
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
    }


});
