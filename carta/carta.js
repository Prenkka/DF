/* Página Carta de Floriana: textos propios de esta página (no hace falta tocarlo) */
(() => {
  const L = () => document.documentElement.lang || 'es';
  const TXT = { es: { volverInicio: '← Volver al inicio' }, en: { volverInicio: '← Back to home' } };
  const pintar = () => document.querySelectorAll('[data-ui="volverInicio"]').forEach((n) => { n.textContent = (TXT[L()] || TXT.es).volverInicio; });
  window.addEventListener('DOMContentLoaded', () => setTimeout(pintar, 0));
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.idioma')) setTimeout(pintar, 0); });
})();
