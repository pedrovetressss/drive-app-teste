// Clone PWA: guia de instalação. Não roda dentro do app instalado.
(function () {
  var instalado = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (instalado) return;
  try { if (localStorage.getItem('drive-instalar-fechado')) return; } catch (e) {}

  var ua = navigator.userAgent;
  var ios = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var promptEvento = null;

  var css = document.createElement('style');
  css.textContent = [
    '#drive-instalar{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:9999;',
    'font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",system-ui,sans-serif;color:#f5f3ff;',
    'background:rgba(24,22,36,.82);-webkit-backdrop-filter:blur(20px) saturate(1.6);backdrop-filter:blur(20px) saturate(1.6);',
    'border:1px solid rgba(255,255,255,.14);border-radius:22px;padding:16px 18px;box-shadow:0 18px 50px rgba(0,0,0,.5);',
    'max-width:480px;margin:0 auto;animation:drive-sobe .45s cubic-bezier(.2,.9,.25,1)}',
    '@keyframes drive-sobe{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}',
    '#drive-instalar h2{font-size:17px;margin:0 28px 4px 0;letter-spacing:-.02em}',
    '#drive-instalar p{font-size:14px;line-height:1.45;margin:0;color:rgba(245,243,255,.78)}',
    '#drive-instalar ol{margin:10px 0 0;padding-left:20px;font-size:14px;line-height:1.65;color:rgba(245,243,255,.92)}',
    '#drive-instalar .fechar{position:absolute;top:10px;right:10px;width:28px;height:28px;border:0;border-radius:50%;',
    'background:rgba(255,255,255,.12);color:#fff;font-size:15px;line-height:1;cursor:pointer}',
    '#drive-instalar .acao{display:block;width:100%;margin-top:14px;padding:13px;border:0;border-radius:14px;',
    'background:#c8f169;color:#14120a;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit}'
  ].join('');
  document.head.appendChild(css);

  var caixa = document.createElement('div');
  caixa.id = 'drive-instalar';
  caixa.setAttribute('role', 'dialog');
  caixa.setAttribute('aria-label', 'Instalar o Drive AI');

  function fechar() {
    caixa.remove();
    try { localStorage.setItem('drive-instalar-fechado', '1'); } catch (e) {}
  }

  function mostrar(html) {
    caixa.innerHTML = '<button class="fechar" aria-label="Fechar">×</button>' + html;
    caixa.querySelector('.fechar').addEventListener('click', fechar);
    document.body.appendChild(caixa);
  }

  if (ios) {
    mostrar(
      '<h2>Instale o Drive AI no seu iPhone</h2>' +
      '<p>Ele fica na tela inicial e abre como aplicativo, sem loja.</p>' +
      '<ol><li>Toque em <strong>Compartilhar</strong> na barra do Safari</li>' +
      '<li>Toque em <strong>Adicionar à Tela de Início</strong></li>' +
      '<li>Toque em <strong>Adicionar</strong></li></ol>'
    );
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    promptEvento = e;
    mostrar(
      '<h2>Instale o Drive AI</h2>' +
      '<p>Ele fica na sua tela e abre como aplicativo, sem loja.</p>' +
      '<button class="acao">Instalar aplicativo</button>'
    );
    caixa.querySelector('.acao').addEventListener('click', function () {
      caixa.remove();
      promptEvento.prompt();
    });
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  }
})();
