(function(){
  var img=document.getElementById('portrait');
  if (img && window.p1 && window.p2 && window.p3 && window.p4) {
    img.src = 'data:image/jpeg;base64,' + window.p1 + window.p2 + window.p3 + window.p4;
    img.onload = function(){ img.classList.add('loaded'); };
    if (img.complete && img.naturalWidth > 0) img.classList.add('loaded');
  }
})();
(function(){
  var trees=document.querySelectorAll('.tree'); if(!trees.length) return;
  var tx=0, txp=0;
  addEventListener('mousemove',function(e){ tx=(e.clientX/window.innerWidth-.5); },{passive:true});
  function apply(){ var sy=window.scrollY;
    trees.forEach(function(t){ var d=+t.dataset.depth||.3;
      t.style.transform='translateX('+(-txp*34*d).toFixed(1)+'px) translateY('+(sy*d*0.28).toFixed(1)+'px)'; });
  }
  addEventListener('scroll',apply,{passive:true});
  (function loop(){ txp+=(tx-txp)*.06; apply(); requestAnimationFrame(loop); })();
})();

/* ---------- reveal ---------- */
(function(){
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target);} });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
})();

/* ---------- progress + nav ---------- */
(function(){
  var bar=document.getElementById('progress'), nav=document.getElementById('nav'), top=document.getElementById('totop');
  function upd(){
    var h=document.documentElement, sc=h.scrollTop||document.body.scrollTop;
    var max=h.scrollHeight-h.clientHeight;
    bar.style.width=(max>0?(sc/max*100):0)+'%';
    nav.classList.toggle('solid', sc>40);
    top.classList.toggle('show', sc>600);
  }
  addEventListener('scroll',upd,{passive:true}); upd();
  top.addEventListener('click',function(){ scrollTo({top:0,behavior:'smooth'}); });
})();

/* ---------- counters ---------- */
(function(){
  var els=document.querySelectorAll('[data-target]');
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting) return;
      var el=e.target, target=+el.getAttribute('data-target'), cur=0;
      var step=Math.max(1,Math.round(target/28));
      var t=setInterval(function(){
        cur+=step; if(cur>=target){cur=target; clearInterval(t);}
        el.textContent=cur;
      },34);
      io.unobserve(el);
    });
  },{threshold:.4});
  els.forEach(function(el){ io.observe(el); });
})();

/* ---------- rings ---------- */
(function(){
  var svg=document.getElementById('rings'); if(!svg) return;
  var NS='http://www.w3.org/2000/svg';
  var DATA=[
    {yr:'2023', title:'Начало',
     text:'Форум «Дни студенческой науки» в октябре. Первая серьёзная НИР и решение всерьёз заниматься исследовательской работой. Дальше стало только быстрее.'},
    {yr:'2024', title:'Признание на конкурсах',
     text:'МНПК «Технологические инновации и научные открытия»: дипломы I и II степени и публикация о просвещении в Тобольской губернии. Курс финансовой грамотности и проектного управления. Первое лето в «Берёзке» вожатой.'},
    {yr:'2025', title:'Стипендия и первое место',
     text:'Стипендия Правительства РФ. Первое место международного конкурса «Родное слово» в номинации «Стихи». «Лучший вожатый» 3 степени Омска. Работа старшим воспитателем.'},
    {yr:'2026', title:'Стратегия и Система',
     text:'Вторая стипендия Правительства РФ подряд. «Лучшая научная статья» 1 степени. Дипломы МНПК за стратегию выхода на международные рынки. И работа, которую вы читаете: производительность труда на лесопереработке.'}
  ];
  var cx=220, cy=220, base=52;
  var set=document.getElementById('ringset');
  var legend={y:document.getElementById('r-year'), t:document.getElementById('r-title'), p:document.getElementById('r-text')};
  DATA.forEach(function(d,i){
    var r=base+ (i+1)*36;
    var el=document.createElementNS(NS,'circle');
    el.setAttribute('class','ring');
    el.setAttribute('cx',cx); el.setAttribute('cy',cy); el.setAttribute('r',r);
    el.setAttribute('stroke', i%2? '#c98a1e':'#2f6b4a');
    el.setAttribute('stroke-width',6);
    el.dataset.i=i;
    set.appendChild(el);
    var len=2*Math.PI*r;
    el.style.strokeDasharray=len; el.style.strokeDashoffset=len;
    el.style.transition='stroke-dashoffset 1.4s ease '+(i*0.18)+'s, stroke .3s, opacity .3s, stroke-width .3s';
    var lab=document.createElementNS(NS,'text');
    lab.setAttribute('class','ring-label');
    lab.setAttribute('x',cx); lab.setAttribute('y',cy-r-8);
    lab.setAttribute('text-anchor','middle'); lab.textContent=d.yr;
    set.appendChild(lab);
  });
  var core=document.createElementNS(NS,'g');
  core.setAttribute('class','ring-core');
  core.innerHTML='<circle cx="'+cx+'" cy="'+cy+'" r="'+(base-14)+'"/><text x="'+cx+'" y="'+(cy+2)+'" text-anchor="middle" font-size="17">А.Б.</text><text x="'+cx+'" y="'+(cy+20)+'" text-anchor="middle" font-size="9" letter-spacing="2">2026</text>';
  set.appendChild(core);

  function activate(i){
    set.querySelectorAll('.ring').forEach(function(r,j){ r.classList.toggle('hot', j===i); });
    set.querySelectorAll('.ring-label').forEach(function(r,j){ r.classList.toggle('hot', j===i); });
    legend.y.classList.add('fade-out'); legend.t.classList.add('fade-out'); legend.p.classList.add('fade-out');
    setTimeout(function(){
      legend.y.textContent='Кольцо '+DATA[i].yr;
      legend.t.textContent=DATA[i].title;
      legend.p.textContent=DATA[i].text;
      legend.y.classList.remove('fade-out'); legend.t.classList.remove('fade-out'); legend.p.classList.remove('fade-out');
    },240);
  }
  set.addEventListener('mouseover',function(ev){
    var t=ev.target; if(t.classList&&t.classList.contains('ring')) activate(+t.dataset.i);
  });
  set.addEventListener('touchstart',function(ev){
    var t=ev.target; if(t.classList&&t.classList.contains('ring')){ ev.preventDefault(); activate(+t.dataset.i); }
  },{passive:false});
  set.addEventListener('click',function(ev){
    var t=ev.target; if(t.classList&&t.classList.contains('ring')) activate(+t.dataset.i);
  });

  var drawn=false;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting && !drawn){
        drawn=true;
        set.querySelectorAll('.ring').forEach(function(r){ r.style.strokeDashoffset=0; });
      }
    });
  },{threshold:.25});
  io.observe(svg);
  activate(0);
})();
