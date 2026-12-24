// İnternetsiz çalışma ve kalıcı kayıt (yalnızca kendi adresinde açıldığında)
if (!window.claude) {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
}
