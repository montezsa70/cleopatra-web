(function(){
  var nav=document.querySelector('nav.top');
  function onS(){nav.classList.toggle('stuck',window.scrollY>12)}
  onS();addEventListener('scroll',onS,{passive:true});
  // download buttons from config.js
  document.querySelectorAll('.dl').forEach(function(h){
    if(typeof cleoDownloadButton==='function'){
      var b=cleoDownloadButton(h.dataset.size||'');h.appendChild(b);
      var note=document.querySelector('.dlnote');
      if(note&&b.textContent.indexOf('Coming')===0)note.textContent='Free. Android first. We\u2019ll open the doors soon.';
    }
  });
  // reveal
  var els=[].slice.call(document.querySelectorAll('.rv'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(e){io.observe(e)});
  }else els.forEach(function(e){e.classList.add('in')});
  // parallax on hero floats
  var st=document.querySelector('.stage');
  if(st&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    addEventListener('mousemove',function(e){
      var x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);
      st.querySelectorAll('.float').forEach(function(f,i){f.style.translate=(x*(14+i*8))+'px '+(y*(10+i*6))+'px'});
    },{passive:true});
  }
  // duplicate marquee tracks for seamless loop
  document.querySelectorAll('.track').forEach(function(t){t.innerHTML+=t.innerHTML});
  document.getElementById('yr').textContent=new Date().getFullYear();
})();
