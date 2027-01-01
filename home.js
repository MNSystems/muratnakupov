(function(){
var last=null,cur=null,pics=document.querySelectorAll('img[data-me]'),me=document.querySelector('.me img');for(var q=0;q<pics.length;q++)pics[q].src=me.src;
function pick(r,i){var c=r.getAttribute('data-c'),bs=r.querySelectorAll('[data-i]'),ds=r.querySelectorAll('[data-d]'),k;for(k=0;k<bs.length;k++){var on=k==i,b=bs[k].querySelector('b');bs[k].className=on?'on':'';bs[k].style.background=on?c:'';bs[k].style.borderColor=on?c:'';if(b){var big=b.className=='big';b.style.background=big?'none':c;b.style.color=on||big?c:'#fff'}ds[k].className=on?'deep on':'deep';ds[k].style.borderColor=c;ds[k].firstChild.style.color=c}
if(r.querySelector('.lst')||window.innerWidth<=1000)bs[i].parentNode.insertBefore(ds[i],bs[i].nextSibling)}
function shut(){if(cur){cur.className='room';cur=null;document.body.style.overflow='';if(last)last.focus()}}
function route(){var r=document.getElementById('r-'+location.hash.slice(1));if(r){if(cur)cur.className='room';cur=r;r.className='room on';r.scrollTop=0;document.body.style.overflow='hidden';pick(r,0);r.querySelector('.bk').focus()}else shut()}
document.addEventListener('click',function(e){var t=e.target;while(t&&t.getAttribute){if(t.getAttribute('data-i')!==null){var r=t;while(r.className.indexOf('room')<0)r=r.parentNode;pick(r,+t.getAttribute('data-i'));return}if(t.getAttribute('data-r')){if(!cur)last=t;location.hash=t.getAttribute('data-r');return}if(t.getAttribute('data-x')){location.hash='main';return}t=t.parentNode}});
document.addEventListener('keydown',function(e){if(e.keyCode==27&&cur)location.hash='main'});window.addEventListener('hashchange',route);route();
var dn=new Date().getTime(),D0=Date.UTC(2027,0,13,19),mt=document.getElementById('vstrecha'),rb=document.getElementById('bolid');if(dn>Date.UTC(2027,0,14,7)){mt.parentNode.removeChild(mt);rb.parentNode.removeChild(rb)}else{var dd=Math.ceil((D0-dn)/864e5),w=dd%10==1&&dd%100!=11?'день':dd%10>1&&dd%10<5&&(dd%100<10||dd%100>20)?'дня':'дней';document.getElementById('cnt').innerHTML=dd<1?'Сегодня!':dd==1?'Уже завтра!':'Осталось '+dd+' '+w}

var hero=document.getElementById('bolid');if(hero&&hero.parentNode){var bg=document.getElementById('bg'),film=document.getElementById('film'),pb=document.getElementById('play'),calm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches,run=function(v){var p=v.play();if(p&&p['catch'])p['catch'](function(){})};bg.muted=true;if(!calm)run(bg);
pb.onclick=function(){hero.className='hero play';bg.pause();run(film);film.focus()};
film.onended=function(){if(document.fullscreenElement||document.mozFullScreenElement||document.webkitFullscreenElement)return;var y=mt.getBoundingClientRect().top+(window.pageYOffset||0)-90;try{window.scrollTo({top:y,behavior:'smooth'})}catch(e){window.scrollTo(0,y)}}}
})();
