// Asset handling: display available PDFs and gracefully handle missing media.
document.querySelectorAll('img[data-profile], img[data-image]').forEach(img => {
  const unavailable = () => {
    img.hidden = true;
    if (img.hasAttribute('data-image')) {
      img.closest('figure').querySelector('[data-image-fallback]').hidden = false;
    }
  };
  img.addEventListener('error', unavailable);
  if (img.complete && img.naturalWidth === 0) unavailable();
});

async function assetExists(path) {
  try {
    const response = await fetch(path, { method: 'HEAD' });
    return response.ok && !(response.headers.get('content-type') || '').includes('text/html');
  } catch {
    return false;
  }
}

async function initializeAssets() {
  // Keep standard hyperlinks usable when opened directly from a file browser.
  // Serve the site over HTTP to preview embedded PDFs.
  if (location.protocol === 'file:') return;
  const paths = new Set([...document.querySelectorAll('[data-asset]')].map(el => el.dataset.asset));
  document.querySelectorAll('[data-pdf]').forEach(el => paths.add(el.dataset.pdf));
  const results = new Map(await Promise.all([...paths].map(async path => [path, await assetExists(path)])));
  document.querySelectorAll('[data-asset]').forEach(link => {
    if (results.get(link.dataset.asset)) return;
    const note = document.createElement('span');
    note.textContent = link.textContent + ' (PDF not included)';
    note.className = 'pdf-note';
    link.replaceWith(note);
  });
  document.querySelectorAll('[data-pdf]').forEach(panel => {
    if (!results.get(panel.dataset.pdf)) {
      panel.querySelector('.asset-message').textContent = 'PDF preview will appear when the corresponding file is added.';
      return;
    }
    const frame = document.createElement('iframe');
    frame.src = panel.dataset.pdf + '#view=FitH';
    frame.title = panel.dataset.title;
    frame.loading = 'lazy';
    panel.replaceChildren(frame);
  });
}
initializeAssets();
