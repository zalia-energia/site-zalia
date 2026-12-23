/* Aviso de cookies Zalia Energía.
   Hoy el sitio no instala cookies de análisis ni de publicidad.
   Para activar el píxel de Meta más adelante: poner su número en META_PIXEL_ID.
   Solo se cargará si el visitante pulsa "Aceptar". */
(function(){
  var META_PIXEL_ID = '';
  var KEY = 'zalia_cookies';

  function get(){ try { return localStorage.getItem(KEY); } catch(e){ return null; } }
  function set(v){ try { localStorage.setItem(KEY, v); } catch(e){} }

  function loadPixel(){
    if (!META_PIXEL_ID || window.fbq) return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', META_PIXEL_ID); fbq('track', 'PageView');
  }

  var css = '#zc{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:760px;margin:auto;background:#14213D;color:#fff;border-radius:14px;padding:18px 20px;box-shadow:0 10px 30px rgba(0,0,0,.3);font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}'+
    '#zc p{margin:0 0 12px}#zc a{color:#fff;text-decoration:underline}'+
    '#zc .b{display:flex;gap:10px;flex-wrap:wrap}'+
    '#zc button{display:block;flex:1;min-width:130px;padding:11px 16px;border-radius:999px;font-weight:700;font-size:15px;cursor:pointer;border:2px solid #fff}'+
    '#zc .zc-si{background:#fff;color:#14213D}#zc .zc-no{background:transparent;color:#fff}';

  function show(){
    if (document.getElementById('zc')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement('div'); d.id = 'zc'; d.setAttribute('role','dialog'); d.setAttribute('aria-label','Aviso de cookies');
    d.innerHTML = '<p>Usamos solo las cookies técnicas necesarias para que la web funcione. Si lo aceptas, podremos usar también cookies de medición publicitaria (Meta) para saber qué anuncios funcionan. Más información en la <a href="cookies.html">Política de cookies</a>.</p>'+
      '<div class="b"><button class="zc-no" type="button">Rechazar</button><button class="zc-si" type="button">Aceptar</button></div>';
    document.body.appendChild(d);
    d.querySelector('.zc-si').onclick = function(){ set('si'); d.remove(); loadPixel(); };
    d.querySelector('.zc-no').onclick = function(){ set('no'); d.remove(); };
  }

  window.zaliaCookies = function(){ show(); };

  function init(){
    var v = get();
    if (v === 'si') loadPixel();
    else if (v !== 'no') show();
    var links = document.querySelectorAll('[data-cookies]');
    for (var i=0;i<links.length;i++) links[i].addEventListener('click', function(e){ e.preventDefault(); show(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
