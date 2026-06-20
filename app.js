/* ============================================================
   MEDICAL PARK ANTALYA — ORGAN NAKLİ MERKEZİ — interactions
   ============================================================ */
(function(){
  'use strict';

  /* ---- sticky header shadow ---- */
  var nav = document.querySelector('header.nav');
  if(nav){
    var onScroll=function(){ nav.classList.toggle('scrolled', window.scrollY>10); };
    window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  }

  /* ---- mobile drawer ---- */
  var drawer=document.getElementById('drawer');
  document.querySelectorAll('[data-open-menu]').forEach(function(b){
    b.addEventListener('click',function(){ drawer&&drawer.classList.add('open'); });
  });
  if(drawer){
    drawer.querySelectorAll('[data-close-menu],.scrim,.panel>a').forEach(function(el){
      el.addEventListener('click',function(){ drawer.classList.remove('open'); });
    });
  }

  /* ---- EN / RU / AR language toggle ---- */
  var LANGS=['en','ru','ar'];
  function setLang(lang){
    if(LANGS.indexOf(lang)===-1) lang='en';
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang==='ar') ? 'rtl' : 'ltr';

    LANGS.forEach(function(l){
      document.querySelectorAll('[data-'+l+']').forEach(function(el){
        if(!el.hasAttribute('data-src-html')) el.setAttribute('data-src-html', el.innerHTML);
      });
    });

    document.querySelectorAll('[data-'+lang+']').forEach(function(el){
      el.innerHTML = el.getAttribute('data-'+lang);
    });
    // fallback: elements without current lang attr -> keep src
    document.querySelectorAll('[data-src-html]').forEach(function(el){
      if(!el.hasAttribute('data-'+lang)){
        // keep English as fallback
        if(el.hasAttribute('data-en')) el.innerHTML = el.getAttribute('data-en');
      }
    });

    document.querySelectorAll('[data-'+lang+'-ph]').forEach(function(el){
      el.setAttribute('placeholder', el.getAttribute('data-'+lang+'-ph'));
    });

    document.querySelectorAll('.langs button,.d-langs button').forEach(function(b){
      b.classList.toggle('on', b.dataset.lang===lang);
    });
    try{ localStorage.setItem('on_lang', lang); }catch(e){}
  }

  document.querySelectorAll('.langs button,.d-langs button').forEach(function(b){
    b.addEventListener('click',function(){ setLang(b.dataset.lang); });
  });

  var savedLang='en';
  try{ savedLang = localStorage.getItem('on_lang') || 'en'; }catch(e){}
  if(savedLang!=='en') setLang(savedLang);

  /* ---- reveal on scroll ---- */
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  /* ---- FAQ accordion ---- */
  document.querySelectorAll('.faq-item').forEach(function(item){
    var q=item.querySelector('.faq-q'), a=item.querySelector('.faq-a');
    if(!q||!a) return;
    q.addEventListener('click',function(){
      var open=item.classList.toggle('open');
      a.style.maxHeight=open?(a.scrollHeight+'px'):'0';
    });
  });

  /* ---- count-up stats ---- */
  var counted=false, band=document.querySelector('.band, .stats-v2');
  if(band){
    var cio=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting&&!counted){ counted=true;
          band.querySelectorAll('[data-count]').forEach(function(el){
            var end=parseFloat(el.dataset.count), suf=el.dataset.suffix||'', t0=null;
            function step(ts){ if(!t0)t0=ts; var p=Math.min((ts-t0)/1400,1);
              var v=Math.floor((1-Math.pow(1-p,3))*end);
              el.textContent=v.toLocaleString('en')+suf;
              if(p<1) requestAnimationFrame(step);
              else el.textContent=end.toLocaleString('en')+suf;
            }
            requestAnimationFrame(step);
          });
        }
      });
    },{threshold:.4});
    cio.observe(band);
  }

  /* ---- consultation form validation ---- */
  document.querySelectorAll('.cform').forEach(function(card){
    var form=card.querySelector('form'); if(!form)return;
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var ok=true;
      form.querySelectorAll('[required]').forEach(function(inp){
        var fg=inp.closest('.fg'), val=inp.value.trim();
        var bad=!val || (inp.type==='tel'&&val.replace(/\D/g,'').length<7) ||
                (inp.type==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val));
        fg.classList.toggle('invalid',bad);
        if(bad) ok=false;
      });
      if(ok) card.classList.add('sent');
    });
    form.querySelectorAll('[required]').forEach(function(inp){
      inp.addEventListener('input',function(){ inp.closest('.fg').classList.remove('invalid'); });
    });
  });

})();
