(function(){
  var LANGS = window.LANGS, UI = window.UI, MANUALS = (window.TEAM_IDS || ['cnc','press','prod']).map(function(id){return window.MANUALS.filter(function(x){return x.id===id;})[0];});
  var TABN = {cnc:['CNC','CNC','CNC','CNC'], press:['프레스','Press','Máy ép','压机'], prod:['ERP','ERP','ERP','ERP']};
  var app = document.getElementById('app');
  var lang = 0; // index into LANGS
  try { var saved = localStorage.getItem('mlang'); if (saved !== null && LANGS[+saved]) lang = +saved; } catch(e){}

  var current = null;      // { btn, kind, audio }
  var observers = [];

  function t(arr){ return arr[lang] != null ? arr[lang] : arr[0]; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  function audioUrl(manual, i){
    var start = manual.audioStart != null ? manual.audioStart : 1;
    return lang === 0 ? 'audio/' + manual.audioPrefix + (i + start) + '.mp3' : 'audio2/' + LANGS[lang].code + '_' + manual.id + i + '.mp3';
  }
  var allPlay = null;
  function stopAll(){ if (allPlay) { allPlay.stop = true; try { allPlay.a.pause(); } catch(e){} allPlay = null; } var b = document.getElementById('listenAll'); if (b) { b.setAttribute('aria-pressed','false'); b.textContent = '🔊 ' + t(UI.listen); } }
  function playAll(m){
    var b = document.getElementById('listenAll');
    if (allPlay) { stopAll(); return; }
    stopSpeech();
    var st = { stop:false, a:null }; allPlay = st; var i = 0;
    b.setAttribute('aria-pressed','true'); b.textContent = '⏹ ' + t(UI.stop);
    (function next(){
      if (st.stop || i >= m.steps.length) { if (!st.stop) stopAll(); return; }
      var a = new Audio(audioUrl(m, i)); st.a = a; i++;
      a.addEventListener('ended', next); a.addEventListener('error', function(){ stopAll(); });
      var p = a.play(); if (p && p.catch) p.catch(function(){ stopAll(); });
    })();
  }
  function stopSpeech(){
    if (!current) return;
    try { if (current.audio) { current.audio.pause(); current.audio = null; } } catch(e){}
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch(e){}
    if (current.btn) { current.btn.setAttribute('aria-pressed','false'); current.btn.textContent = '🔊 ' + t(UI.listen); }
    current = null;
  }

  function speak(btn, manual, i, step, msgEl){
    var was = current && current.btn === btn;
    stopAll(); stopSpeech();
    if (was) return;
    msgEl.classList.remove('on');
    var start = manual.audioStart != null ? manual.audioStart : 1;
    var setPlaying = function(c){ current = c; btn.setAttribute('aria-pressed','true'); btn.textContent = '⏹ ' + t(UI.stop); };
    var done = function(){ if (current && current.btn === btn) stopSpeech(); };
    if (true) {
      var a = new Audio(audioUrl(manual, i));
      a.addEventListener('ended', function(){
        var wasCur = current && current.btn === btn; done();
        if (wasCur && i + 1 < manual.steps.length && window.__showStep) {
          window.__showStep(i + 1);
          var nb = app.querySelector('.say[data-i="' + (i + 1) + '"]');
          if (nb) { var t0 = document.getElementById('st' + (i+1)); if (t0) window.scrollTo({ top: t0.getBoundingClientRect().top + window.scrollY - (document.querySelector('.top').offsetHeight + 70), behavior: 'smooth' }); speak(nb, manual, i + 1, manual.steps[i + 1], nb.nextElementSibling); }
        }
      });
      a.addEventListener('error', function(){ done(); msgEl.textContent = t(UI.noVoice); msgEl.classList.add('on'); });
      setPlaying({ btn: btn, audio: a });
      var p = a.play(); if (p && p.catch) p.catch(function(){ done(); });
      return;
    }
    var ss = window.speechSynthesis;
    if (!ss || typeof SpeechSynthesisUtterance === 'undefined') { msgEl.textContent = t(UI.noVoice); msgEl.classList.add('on'); return; }
    var code = LANGS[lang].speech;
    var voices = ss.getVoices ? ss.getVoices() : [];
    var has = voices.length === 0 || voices.some(function(v){ return (v.lang || '').toLowerCase().indexOf(code.slice(0,2).toLowerCase()) === 0; });
    if (!has) { msgEl.textContent = t(UI.noVoice); msgEl.classList.add('on'); return; }
    var text = step.l.map(function(x){ return t(x); }).join(' ');
    var u = new SpeechSynthesisUtterance(text);
    u.lang = code; u.rate = 0.95;
    u.onend = done; u.onerror = done;
    setPlaying({ btn: btn });
    ss.speak(u);
  }

  function clearObservers(){ observers.forEach(function(o){ o.disconnect(); }); observers = []; }

  function renderHome(){
    clearObservers(); stopSpeech();
    var h = '<h1 class="home-head">' + esc(t(UI.homeHead)) + '</h1><div class="cards">';
    MANUALS.forEach(function(m){
      var n = m.steps.length;
      h += '<button class="mcard" data-id="' + m.id + '"><img src="' + m.cover + '" alt="" loading="lazy"><div class="mb"><h2>' + esc(t(m.title)) + '</h2><p>' + esc(t(m.desc)) + '</p><span class="cnt">' + n + ' ' + esc(t(UI.steps)) + '</span></div></button>';
    });
    h += '</div><p class="foot">' + esc(t(UI.reviewNote)) + '</p>';
    app.innerHTML = h;
    app.querySelectorAll('.mcard').forEach(function(b){ b.addEventListener('click', function(){ location.hash = b.getAttribute('data-id'); }); });
    document.title = t(UI.siteTitle) + ' - ' + t(UI.siteSub);
  }

  function stepLabel(i){
    var n = i + 1;
    return lang === 3 ? '第' + n + '步' : (t(UI.step) + ' ' + n);
  }

  function renderManual(m){
    clearObservers(); stopSpeech(); stopAll();
    var h = '';
    h += '<h1 class="m-title">' + esc(t(m.title)) + '</h1>';
    if (m.korNote && lang !== 0) h += '<p class="note">' + esc(t(UI.videoNote)) + '</p>';
    h += '<div class="fullvid' + '' + '"><video controls playsinline preload="metadata" poster="video/' + m.id + '_' + LANGS[lang].code + '_card.jpg"><source src="video/' + m.id + '_' + LANGS[lang].code + '.mp4" type="video/mp4"></video></div>';
    
    var fname = m.id + '_manual_' + LANGS[lang].code + '.pdf';
    h += '<div class="attach"><b>📎 ' + esc(t(UI.attach)) + '</b><a href="files/' + m.id + '_' + LANGS[lang].code + '.pdf" target="_blank" rel="noopener">' + esc(t(UI.attachXlsx)) + '</a></div>';
    h += '<button class="say" id="detBtn" aria-expanded="false">▼ ' + esc(t(UI.detail)) + '</button><div id="detail" hidden>';
    h += '<nav class="chips" aria-label="steps">';
    m.steps.forEach(function(s, i){ h += '<a href="#' + m.id + '" data-go="' + i + '">' + (i + 1) + '</a>'; });
    h += '</nav><div class="steps">';
    var ms = m.mediaStart != null ? m.mediaStart : 1;
    m.steps.forEach(function(s, i){
      h += '<section class="step" id="st' + i + '"><div class="step-h"><span class="num">' + (i + 1) + '</span><h3>' + esc(t(s.t)) + '</h3></div>';
      h += '<div class="media"><video muted playsinline controls preload="metadata" poster="' + m.mediaDir + (i + ms) + '.jpg"><source src="' + m.mediaDir + (i + ms) + '.mp4" type="video/mp4"></video></div>';
      h += '<div class="body">';
      if (s.warn) h += '<span class="badge">' + esc(t(UI.confirm)) + '</span>';
      s.l.forEach(function(x){ h += '<p>' + esc(t(x)) + '</p>'; });
      if (s.checklist) {
        h += '<ul class="checks" data-m="' + m.id + '">';
        s.items.forEach(function(it, k){
          h += '<li><label><input type="checkbox" data-k="' + k + '"><div><b>' + esc(t(it[0])) + '</b><span>' + esc(t(it[1])) + '</span></div></label></li>';
        });
        h += '</ul>';
      }
      h += '<div class="stepnav">' + (i > 0 ? '<button class="say" data-go="' + (i-1) + '">' + esc(t(UI.prev)) + '</button>' : '<button class="say" disabled>' + esc(t(UI.prev)) + '</button>') + (i < m.steps.length - 1 ? '<button class="say next" data-go="' + (i+1) + '">' + esc(t(UI.next)) + '</button>' : '<button class="say next" disabled>' + esc(t(UI.next)) + '</button>') + '</div>';
      h += '</div></section>';
    });
    h += '</div><button class="say" id="detClose">▲ ' + esc(t(UI.hide)) + '</button></div><p class="foot">' + esc(t(UI.reviewNote)) + '</p>';
    app.innerHTML = h;
    var curStep = 0;
    function autoPlay(k){
      stopSpeech();
      window.__autoPlay = function(){ autoPlay(curStep); };
      if (window.__mute) { var vs0 = app.querySelectorAll('.step video'); if (vs0[k]) { vs0[k].loop = false; } return; }
      var vs = app.querySelectorAll('.step video');
      vs.forEach(function(v){ v.loop = false; });
      var a = new Audio(audioUrl(m, k)); a.playbackRate = 0.9;
      var sv = vs[k]; if (sv) sv.loop = true;
      var next = function(){
        if (current && current.audio === a) current = null;
        if (sv) sv.loop = false;
        if (k + 1 < m.steps.length && !det.hidden) { setTimeout(function(){ if (curStep === k && !det.hidden && !window.__mute) goStep(k + 1); }, 1000); }
      };
      a.addEventListener('ended', next);
      a.addEventListener('error', function(){ if (current && current.audio === a) current = null; if (sv) sv.loop = false; });
      current = { btn: null, audio: a };
      var pr = a.play(); if (pr && pr.catch) pr.catch(function(){
        if (current && current.audio === a) current = null; if (sv) sv.loop = false;
        var ts = document.getElementById('toast'); ts.textContent = '🔇 ' + t(UI.blocked); ts.hidden = false;
        var once = function(){ ts.hidden = true; document.removeEventListener('click', once, true); if (!det.hidden && !window.__mute) autoPlay(curStep); };
        document.addEventListener('click', once, true);
      });
    }
    function goStep(k){
      curStep = k; showStep(k);
      var nx = document.getElementById('st' + k);
      if (nx) { window.scrollTo({ top: nx.getBoundingClientRect().top + window.scrollY - (document.querySelector('.top').offsetHeight + 70), behavior: 'smooth' }); var nv = nx.querySelector('video'); if (nv) { try { nv.currentTime = 0; var pp = nv.play(); if (pp && pp.catch) pp.catch(function(){}); } catch(e){} } }
      autoPlay(k);
    }
    var detBtn = document.getElementById('detBtn'), det = document.getElementById('detail');
    detBtn.addEventListener('click', function(){
      var open = det.hidden; det.hidden = !open;
      detBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      detBtn.textContent = (open ? '▲ ' + t(UI.hide) : '▼ ' + t(UI.detail));
      if (open) { app.querySelectorAll('#detail video').forEach(function(v){ if (window.__io) window.__io.observe(v); }); autoPlay(curStep); } else { stopSpeech(); }
    });
    document.getElementById('detClose').addEventListener('click', function(){
      stopSpeech(); det.hidden = true; detBtn.setAttribute('aria-expanded','false'); detBtn.textContent = '▼ ' + t(UI.detail);
      detBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    document.title = t(m.title) + ' - ' + t(UI.siteTitle);

    
    function showStep(k, auto){
      app.querySelectorAll('.step').forEach(function(el, idx){ el.classList.toggle('on', idx === k); });
      app.querySelectorAll('.chips a').forEach(function(a, idx){ if (idx === k) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current'); });
      
      var c = app.querySelector('.chips'); if (c) { var ch = c.children[k]; if (ch && ch.scrollIntoView) ch.scrollIntoView({ block: 'nearest', inline: 'center' }); }
    }
    window.__showStep = showStep;
    var hd = document.querySelector('.top'); if (hd) document.documentElement.style.setProperty('--hh', hd.offsetHeight + 'px');
    showStep(0, true);
    app.querySelectorAll('.chips a').forEach(function(a){
      a.addEventListener('click', function(ev){ ev.preventDefault(); goStep(+a.getAttribute('data-go')); });
    });
    app.querySelectorAll('.stepnav [data-go]').forEach(function(b){
      b.addEventListener('click', function(){ goStep(+b.getAttribute('data-go')); });
    });
    app.querySelectorAll('.say[data-i]').forEach(function(b){
      b.addEventListener('click', function(){
        var i = +b.getAttribute('data-i');
        speak(b, m, i, m.steps[i], b.nextElementSibling);
      });
    });
    // 단계 영상이 끝나면 다음 단계로 자동 이동 (소리 재생 중이면 소리가 끝날 때 넘어감)
    app.querySelectorAll('.step').forEach(function(sec, idx){
      var v = sec.querySelector('video');
      if (!v) return;
      v.addEventListener('ended', function(){
        if (!sec.classList.contains('on') || current || allPlay) return;
        if (idx + 1 >= m.steps.length) return;
        goStep(idx + 1);
      });
    });
    // 체크리스트 상태 (이 기기에만 저장)
    app.querySelectorAll('.checks').forEach(function(ul){
      var key = 'chk-' + ul.getAttribute('data-m'), state = {};
      try { state = JSON.parse(localStorage.getItem(key) || '{}'); } catch(e){}
      ul.querySelectorAll('input').forEach(function(cb){
        cb.checked = !!state[cb.getAttribute('data-k')];
        cb.addEventListener('change', function(){
          state[cb.getAttribute('data-k')] = cb.checked;
          try { localStorage.setItem(key, JSON.stringify(state)); } catch(e){}
        });
      });
    });
    // 화면에 보일 때만 영상 재생
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function(es){
        es.forEach(function(e){
          var v = e.target;
          if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function(){}); } else { v.pause(); }
        });
      }, { threshold: 0.5 });
      window.__io = io; app.querySelectorAll('#detail video').forEach(function(v){ io.observe(v); });
      observers.push(io);
    }
    window.scrollTo(0, 0);
  }

  function renderLangs(){
    var box = document.getElementById('langs'); box.innerHTML = '';
    LANGS.forEach(function(L, i){
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = L.label; b.setAttribute('aria-pressed', i === lang ? 'true' : 'false');
      b.addEventListener('click', function(){
        lang = i; try { localStorage.setItem('mlang', String(i)); } catch(e){}
        document.documentElement.lang = L.code;
        renderLangs(); route(true);
      });
      box.appendChild(b);
    });
    var tb = document.getElementById('tools'); tb.innerHTML = '';
    function mk(txt, lbl, fn){ var b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.setAttribute('aria-label', lbl); b.title = lbl; b.addEventListener('click', fn); tb.appendChild(b); return b; }
    var sb = mk(window.__mute ? '🔇 ' + t(UI.soundOff) : '🔊 ' + t(UI.soundOn), t(UI.sound), function(){
      window.__mute = !window.__mute; try { localStorage.setItem('mmute', window.__mute ? '1' : '0'); } catch(e){}
      stopSpeech(); sb.textContent = window.__mute ? '🔇 ' + t(UI.soundOff) : '🔊 ' + t(UI.soundOn);
      if (!window.__mute && window.__autoPlay) window.__autoPlay();
    });
    function fs(d){ var s = Math.max(15, Math.min(26, (window.__fs || 18) + d)); window.__fs = s; document.documentElement.style.setProperty('--z', s / 18); try { localStorage.setItem('mfs', String(s)); } catch(e){} }
    mk('가−', t(UI.smaller), function(){ fs(-2); });
    mk('가＋', t(UI.larger), function(){ fs(2); });
    var dk = mk(document.documentElement.getAttribute('data-theme') === 'dark' ? '☀ ' + t(UI.light) : '🌙 ' + t(UI.dark), t(UI.dark), function(){
      var d = document.documentElement.getAttribute('data-theme') === 'dark';
      if (d) document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme','dark');
      try { localStorage.setItem('mtheme', d ? 'light' : 'dark'); } catch(e){}
      dk.textContent = d ? '🌙 ' + t(UI.dark) : '☀ ' + t(UI.light);
    });
    document.getElementById('brandT').textContent = t(UI.siteTitle);
    document.getElementById('brandS').textContent = t(UI.siteSub);
  }

  function renderTabs(cur){
    var box = document.getElementById('tabs'); box.innerHTML = '';
    MANUALS.forEach(function(m){
      var a = document.createElement('a'); a.href = '#' + m.id; a.textContent = t(TABN[m.id]);
      if (m.id === cur) a.setAttribute('aria-current','page');
      box.appendChild(a);
    });
  }

  function route(keepScroll){
    var id = (location.hash || '').replace('#','');
    var m = MANUALS.filter(function(x){ return x.id === id; })[0];
    var y = window.scrollY;
    if (!m) m = MANUALS[0]; renderTabs(m.id); renderManual(m);
    if (keepScroll === true) window.scrollTo(0, y);
  }

  window.addEventListener('hashchange', function(){ route(); });
  if (window.speechSynthesis && window.speechSynthesis.getVoices) { window.speechSynthesis.getVoices(); }
  document.documentElement.lang = LANGS[lang].code;
  try { if (localStorage.getItem('mmute') === '1') window.__mute = true; var _fs = +localStorage.getItem('mfs'); if (_fs) { window.__fs = _fs; document.documentElement.style.setProperty('--z', _fs / 18); } if (localStorage.getItem('mtheme') === 'dark') document.documentElement.setAttribute('data-theme','dark'); } catch(e){}
  renderLangs(); route();
})();
