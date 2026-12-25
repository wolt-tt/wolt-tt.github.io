(function(){
  var d=document,R=d.documentElement,RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
  R.classList.add("js");
  var pages=["accueil","e5","e6","entreprise","veille","contact"];
  var titles={accueil:"Accueil",e5:"Épreuve E5",e6:"Épreuve E6",entreprise:"Entreprise",veille:"Veille technologique",contact:"Contact"};
  var menu=d.getElementById("menu"),burger=d.getElementById("burger"),I=menu.querySelector(".ind"),main=d.getElementById("main"),first=true;
  var io="IntersectionObserver" in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1}):null;
  function ind(){var a=menu.querySelector("a[aria-current]");if(!a||!a.offsetWidth){I.style.opacity=0;return}I.style.opacity=1;I.style.width=a.offsetWidth+"px";I.style.transform="translateX("+a.offsetLeft+"px)"}
  function show(){
    var h=(location.hash||"").replace("#","");if(pages.indexOf(h)<0)h="accueil";
    pages.forEach(function(p){var el=d.getElementById(p),on=p===h;el.classList.toggle("on",on);if(on)el.querySelectorAll(".rv:not(.in)").forEach(function(n){io?io.observe(n):n.classList.add("in")})});
    d.querySelectorAll("#menu a").forEach(function(a){a.getAttribute("href")==="#"+h?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});
    d.title=(h==="accueil"?"Delva Dany – Portfolio BTS SIO":titles[h]+" – Delva Dany");
    menu.classList.remove("open");burger.setAttribute("aria-expanded","false");
    ind();scrollTo({top:0,behavior:"instant"});
    if(!first)main.focus({preventScroll:true});first=false;
  }
  addEventListener("hashchange",show);addEventListener("resize",ind);
  if(d.fonts&&d.fonts.ready)d.fonts.ready.then(ind);
  burger.addEventListener("click",function(){var o=menu.classList.toggle("open");burger.setAttribute("aria-expanded",o)});
  d.getElementById("skip").addEventListener("click",function(e){e.preventDefault();main.focus()});
  d.getElementById("top").addEventListener("click",function(){scrollTo({top:0,behavior:RM?"auto":"smooth"})});

  /* Thème */
  try{var s=localStorage.getItem("th");if(s)R.dataset.theme=s}catch(e){}
  d.getElementById("theme").addEventListener("click",function(){
    var n=(R.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"))==="dark"?"light":"dark";
    R.dataset.theme=n;try{localStorage.setItem("th",n)}catch(e){}
  });

  /* Lueur au survol des cartes */
  d.addEventListener("pointermove",function(e){var c=e.target.closest&&e.target.closest(".card,.explore a");if(c){var r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}},{passive:true});

  /* Parallaxe discrète du héros */
  var hero=d.querySelector(".hero"),raf=0;
  if(!RM&&matchMedia("(hover:hover) and (pointer:fine)").matches)hero.addEventListener("pointermove",function(e){if(raf)return;raf=requestAnimationFrame(function(){raf=0;var r=hero.getBoundingClientRect();hero.style.setProperty("--px",((e.clientX-r.left)/r.width-.5).toFixed(2));hero.style.setProperty("--py",((e.clientY-r.top)/r.height-.5).toFixed(2))})});

  /* Barre de progression */
  var pr=d.getElementById("prog"),sr=0;
  addEventListener("scroll",function(){if(sr)return;sr=requestAnimationFrame(function(){sr=0;var h=R.scrollHeight-innerHeight;pr.style.transform="scaleX("+(h>0?scrollY/h:0)+")"})},{passive:true});

  /* Texte rotatif */
  var roles=["production de services informatiques","cybersécurité des services","veille technologique"],ri=0,rot=d.getElementById("rot");
  if(!RM)setInterval(function(){rot.classList.add("out");setTimeout(function(){ri=(ri+1)%roles.length;rot.textContent=roles[ri];rot.classList.remove("out")},350)},3400);

  /* Formulaire : envoi via php/contact.php (nécessite un serveur PHP) */
  var form=d.getElementById("form"),st=d.getElementById("st");
  form.addEventListener("submit",function(e){
    e.preventDefault();
    st.textContent="Envoi en cours…";
    fetch("php/contact.php",{method:"POST",body:new FormData(form)})
      .then(function(r){return r.json()})
      .then(function(j){st.textContent=j.message;if(j.ok)form.reset()})
      .catch(function(){st.textContent="L’envoi n’a pas pu aboutir : le formulaire fonctionne uniquement sur un serveur PHP."});
  });
  show();
})();
