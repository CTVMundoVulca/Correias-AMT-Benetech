/* Portal AMT desativado em 03/12/2026. Páginas antigas ainda guardadas no aparelho
   carregam este arquivo: ele remove o app guardado e recarrega, mostrando a página
   "desativado". Não apaga dados (localStorage/IndexedDB). */
(function () {
  var base = location.origin + '/' + location.pathname.split('/')[1] + '/';
  var PREF = ['amt-', 'portal-amt-', 'vulcaescala-amt-', 'emenda-amt-'];
  var tarefas = [];
  if ('serviceWorker' in navigator) {
    tarefas.push(navigator.serviceWorker.getRegistrations().then(function (rs) {
      return Promise.all(rs.filter(function (r) { return r.scope.indexOf(base) === 0; }).map(function (r) { return r.unregister(); }));
    }).catch(function () {}));
  }
  if (window.caches) {
    tarefas.push(caches.keys().then(function (ks) {
      return Promise.all(ks.filter(function (k) { return PREF.some(function (p) { return k.indexOf(p) === 0; }); }).map(function (k) { return caches.delete(k); }));
    }).catch(function () {}));
  }
  Promise.all(tarefas).then(function () { if (navigator.onLine) location.reload(); });
})();
