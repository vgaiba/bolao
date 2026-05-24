/* ============================================================ */
/* FLAG COMPONENT — Bandeira com fallback de iniciais            */
/* ============================================================ */

/**
 * Renderiza uma bandeira usando flag-icons CDN.
 * @param {string} iso - Código ISO 3166-1 alpha-2 (ex: 'br', 'mx')
 * @param {string} size - 'lg' (40px), 'md' (32px), 'sm' (22px)
 * @param {string} nome - Nome do time (usado no fallback)
 * @returns {string} HTML string
 */
function Flag(iso, size = 'md', nome = '') {
  const sizes = { lg: 56, md: 36, sm: 30 };
  const px = sizes[size] || sizes.md;
  const radius = size === 'sm' ? 6 : 8;
  const cssClass = size === 'sm' ? 'flag-mini' : 'flag';

  if (iso) {
    return `<div class="${cssClass}" style="width:${px}px;height:${px}px;border-radius:${radius}px;">
      <span class="fi fi-${iso}"></span>
    </div>`;
  }

  // Fallback: iniciais
  const initials = nome ? nome.substring(0, 2).toUpperCase() : '??';
  return `<div class="${cssClass} flag-placeholder" style="width:${px}px;height:${px}px;border-radius:${radius}px;">
    <span class="flag-placeholder-text">${initials}</span>
  </div>`;
}
