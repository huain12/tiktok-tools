
(function(){var t=localStorage.getItem('ttp-theme');if(t)document.documentElement.dataset.theme=t;
else if(matchMedia('(prefers-color-scheme: light)').matches)document.documentElement.dataset.theme='light';
document.addEventListener('DOMContentLoaded',function(){
 var b=document.getElementById('themeBtn');if(b)b.onclick=function(){var n=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=n;localStorage.setItem('ttp-theme',n)};
 var bg=document.getElementById('burger'),m=document.getElementById('menu');
 if(bg)bg.onclick=function(){var o=m.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
 var s=document.getElementById('toolSearch');
 if(s)s.addEventListener('input',function(){var q=s.value.toLowerCase();document.querySelectorAll('[data-search]').forEach(function(c){c.style.display=c.dataset.search.toLowerCase().includes(q)?'':'none'})});
});})();
