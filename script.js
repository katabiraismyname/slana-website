var m=document.getElementById('menu'),n=document.getElementById('nav');
m.onclick=function(){var o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)};
n.onclick=function(e){if(e.target.tagName==='A'){n.classList.remove('open');m.setAttribute('aria-expanded',false)}};
document.getElementById('f').onsubmit=function(e){e.preventDefault();document.getElementById('thanks').style.display='block';this.reset()};
