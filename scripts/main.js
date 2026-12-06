(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var nav=$('.main-nav'),tg=$('.mobile-toggle'),M=function(){return innerWidth<=768};
if(tg)tg.addEventListener('click',function(){var o=nav.classList.toggle('is-open');tg.setAttribute('aria-expanded',o);tg.setAttribute('aria-label',o?'Close menu':'Open menu')});
$$('.product-nav>button').forEach(function(b){b.addEventListener('click',function(e){if(M()||e.detail===0){var m=b.nextElementSibling;var o=m.classList.toggle('is-open');b.setAttribute('aria-expanded',o)}})});
document.addEventListener('click',function(e){if(M()&&nav&&nav.classList.contains('is-open')&&!e.target.closest('.site-header')){nav.classList.remove('is-open');tg.setAttribute('aria-expanded',false)}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var l=$('.lightbox');if(l)l.remove();if(nav)nav.classList.remove('is-open')}});
// reveal on scroll
var rv=$$('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -30px 0px'});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add('in')});
// hero slider
var sl=$$('.slide'),i=0,tm,cnt=$('#hcount');
function show(n){if(!sl.length)return;sl[i].classList.remove('on');i=(n+sl.length)%sl.length;sl[i].classList.add('on');if(cnt)cnt.textContent='0'+(i+1)+' / 0'+sl.length}
function run(){clearInterval(tm);tm=setInterval(function(){show(i+1)},5500)}
if(sl.length>1){$$('.hc').forEach(function(b){b.addEventListener('click',function(){show(i+(+b.dataset.d));run()})});run()}
// back to top
var up=$('.fab.up');if(up)up.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});
// product thumbs
$$('.thumbs button').forEach(function(b,k){if(!k)b.classList.add('on');b.addEventListener('click',function(){var m=$('#mainph');m.style.opacity=0;setTimeout(function(){m.src=b.dataset.src;m.style.opacity=1},200);$$('.thumbs button').forEach(function(x){x.classList.remove('on')});b.classList.add('on')})});
// product search
var ps=$('#psearch');if(ps)ps.addEventListener('input',function(){var q=ps.value.toLowerCase();$$('#pgrid .product-card').forEach(function(c){c.style.display=c.textContent.toLowerCase().indexOf(q)>-1?'':'none'})});
// lightbox
$$('[data-lb]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var l=document.createElement('div');l.className='lightbox';l.innerHTML='<img alt=""><button class="fab up lightbox-close" aria-label="Close"></button>';l.firstChild.src=a.href;l.querySelector('button').innerHTML='&times;';l.addEventListener('click',function(){l.remove()});document.body.appendChild(l)})});
// forms -> WhatsApp
$$('form[data-wa]').forEach(function(f){
 var q=new URLSearchParams(location.search).get('product');if(q&&f.subject)f.subject.value=q;
 f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f),ph=(d.get('phone')||'').replace(/\D/g,''),b=$('.form-msg',f);
  if(!b){b=document.createElement('div');f.insertBefore(b,f.firstChild)}
  if(!String(d.get('name')).trim()||ph.length<7||!String(d.get('message')).trim()){b.className='form-msg err';b.textContent='Please fill your name, a valid phone number and your message.';return}
  var t=f.dataset.wa+' - Name: '+d.get('name')+'. Phone: '+ph+(d.get('subject')?'. '+d.get('subject'):'')+'. '+d.get('message');
  b.className='form-msg';b.textContent='Opening WhatsApp to send your message...';
  window.open('https://wa.me/919870818837?text='+encodeURIComponent(t),'_blank')})});
})();

// ---- bottom nav: highlight current page ----
(function(){
 var f=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
 var map={'index':'index','products':'products','gallery':'gallery','enquiry':'enquiry','contact-us':'contact-us'};
 var key=map[f]; if(!key && /^(ptfe-|silver|nickel|annealed|battery-cable)/.test(f)) key='products';
 document.querySelectorAll('.bottom-nav .bn-item').forEach(function(a){ if(a.dataset.page===key) a.classList.add('on'); });
 // hide bottom nav while typing in a form (keyboard open)
 var bn=document.querySelector('.bottom-nav');
 if(bn){document.addEventListener('focusin',function(e){if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))bn.style.display='none'});
  document.addEventListener('focusout',function(){bn.style.display=''});}
 // gentle 3D tilt on large photos (desktop)
 if(matchMedia('(hover:hover) and (min-width:769px)').matches){
  document.querySelectorAll('.split-img.tilt,.process-photo').forEach(function(el){
   el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform='perspective(900px) rotateY('+(x*6)+'deg) rotateX('+(-y*6)+'deg)'});
   el.addEventListener('mouseleave',function(){el.style.transform=''});
   el.style.transition='transform .4s ease';
  });
 }
})();
