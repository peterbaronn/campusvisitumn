// Start the browser configuration request while the Firebase modules download.
export const workspaceConfig = fetch('./api/workspace-config', {
  cache: 'no-store',
  signal: AbortSignal.timeout(8000)
}).then(response => {
  if (!response.ok) throw new Error('Konfigurasi Camvis belum tersedia.');
  return response.json();
});

// The Firebase module consumes the original promise once its SDK downloads.
workspaceConfig.catch(() => {
  const alert = document.getElementById('global-alert');
  const message = document.getElementById('global-alert-text');
  if (alert && message) {
    message.textContent = 'Camvis belum bisa terhubung. Periksa koneksi Anda, lalu muat ulang halaman.';
    alert.classList.remove('d-none');
  }
});
