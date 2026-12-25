/* Gilgo · Designed by slipfanps · https://github.com/slipfanps/gilgo-redesign */
(()=>{
'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const click=(s,fn)=>$(s)?.addEventListener('click',fn)
const icon=k=>'<svg aria-hidden="true"><use href="#i-'+k+'"/></svg>'
const squad=window.GilgoSquad
const popup=$('#popup'),inside=$('#inside'),mobile=$('#mobile'),mega=$('#mega')
for(const [id,title] of Object.entries({burger:'Меню',login:'Войти',dismiss:'Закрыть',shut:'Закрыть',all:'Все 28 легенд',prev:'Предыдущий отзыв',next:'Следующий отзыв'}))$('#'+id)?.setAttribute('aria-label',title)
function modal(html,type=''){
 popup.className=type
 inside.innerHTML=html
 popup.setAttribute('aria-label',inside.querySelector('h2')?.textContent||'Ваш заказ');popup.showModal()
}
for(const d of [popup,mobile])d.addEventListener('click',e=>{
 if(e.target.closest('.dismiss')||e.target===d&& (e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY<d.getBoundingClientRect().top||e.clientY>d.getBoundingClientRect().bottom))d.close()
})
popup.addEventListener('close',()=>{if(popup.open)return;if($('#inside .summary'))$('#dock').append($('.summary'));inside.replaceChildren()})
const menu=open=>{mega.hidden=!open;$('#catalog').setAttribute('aria-expanded',open)}
menu(false)
$('#catalog').setAttribute('aria-controls','mega')
click('#catalog',()=>{menu(mega.hidden);if(!mega.hidden)$('#mega a').focus({preventScroll:true})})
click('#burger',()=>mobile.showModal())
document.addEventListener('click',e=>{if(!e.target.closest('#catalog,#mega'))menu(false)})
document.addEventListener('focusin',e=>{if(!e.target.closest('#catalog,#mega'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mega.hidden){menu(false);$('#catalog').focus()}})
addEventListener('scroll',()=>$('header').classList.toggle('solid',scrollY>80),{passive:true})
for(const a of all('header a'))if(a.href===location.href)a.setAttribute('aria-current','page')
if($('.catalog,.product-ranked'))$('#catalog').setAttribute('aria-current','page')
let signed=false
function login(bonus=false){
 if(signed&&bonus)return mark()
 if(signed)return modal('<h2>Профиль</h2><p>Демо. При переходе на другую страницу потребуется войти заново.</p><button class="btn" id="exit">Выйти</button>'),click('#exit',()=>{signed=false;$('#login span').textContent='Войти';$('#login').setAttribute('aria-label','Войти');if($('#bonus')&&!$('#bonus').disabled)$('#bonus').textContent='Войти и отметиться';popup.close()})
 modal('<h2>Вход</h2><p>Демо. Вход действует только на этой странице.</p><form><label>E-mail<input type="email" value="player@example.com" readonly></label><label>Пароль<input type="password" value="demo1234" readonly></label><button class="btn">Войти '+icon('arrow')+'</button></form><p><a href="https://gilgo.ru/support" target="_blank" rel="noopener">Помощь со входом</a></p>')
 $('#inside form').onsubmit=e=>{e.preventDefault();signed=true;$('#login span').textContent='Профиль';$('#login').setAttribute('aria-label','Профиль');if($('#bonus')&&!$('#bonus').disabled)$('#bonus').textContent='Отметиться';popup.close();if(bonus)mark()}
}
click('#login',()=>login())
addEventListener('resize',()=>{if(innerWidth<=1150)menu(false);else if(mobile.open)mobile.close();if(innerWidth>980&&popup.open&&popup.classList.contains('sheet'))popup.close()})
click('#join',()=>modal('<small>Yampix FAST CUP #2</small><h2>Регистрация</h2><p>Проверь свободные места и зарегистрируйся на сайте Gilgo.</p><a class="btn" href="https://gilgo.ru/tournaments" target="_blank" rel="noopener">Перейти на Gilgo '+icon('out')+'</a>'))
const names='Alter Ash Axle Ballistic Bangalore Bloodhound Catalyst Caustic Conduit Crypto Fuse Gibraltar Horizon Lifeline Loba MadMaggie Mirage Newcastle Octane Pathfinder Rampart Revenant Seer Sparrow Valkyrie Vantage Wattson Wraith'.split(' ')
const ru='Альтер Эш Аксель Баллистик Бангалор Бладхаунд Каталист Каустик Кондуит Крипто Фьюз Гибралтар Хорайзон Лайфлайн Лоба Безумная_Мэгги Мираж Ньюкасл Октейн Патфайндер Рампарт Ревенант Сиар Спэрроу Валькирия Вэнтадж Ваттсон Рэйф'.split(' ')
const getHero=()=>new URLSearchParams(location.search).get('legend')
let hero=names.includes(getHero())?getHero():'Crypto'
function roster(el,fn){
 el.innerHTML='<div class="findHero"><input type="search" aria-label="Поиск легенды" placeholder="Имя легенды" autocomplete="off"><span aria-live="polite">28 / 28</span></div><p class="empty" hidden>Такой легенды нет. Проверь имя или очисти поиск.</p><div class="roster">'+names.map(n=>'<button data-char="'+n+'" aria-pressed="'+(hero===n)+'"><span class="mug"><img alt=""></span>'+n.replace('MadMaggie','Mad Maggie')+'</button>').join('')+'</div>'
 el.querySelectorAll('[data-char]').forEach(b=>squad.thumb(b.querySelector('img'),b.dataset.char))
 const input=el.querySelector('input')
 const normalize=t=>t.toLowerCase().replace(/[^а-яa-zё]/gi,'').replaceAll('ё','е')
 input.oninput=()=>{
  const q=normalize(input.value)
  let count=0
  el.querySelectorAll('[data-char]').forEach((b,j)=>{
   b.hidden=![names[j],ru[j],names[j]==='Wraith'?'рейф':''].some(n=>normalize(n).includes(q))
   if(!b.hidden)count++
  })
  el.querySelector('.findHero span').textContent=count+' / '+names.length
  el.querySelector('.empty').hidden=!!count
  el.querySelector('.roster').scrollTop=0
 }
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();el.querySelector('[data-char]:not([hidden])')?.click()}}
 el.onclick=e=>{const b=e.target.closest('[data-char]');if(b){el.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',b===x));fn(b.dataset.char)}}
}
function chooseLegend(onApply,ordering=false){
  modal('<h2>Выбор легенды</h2><div class="hanger-grid"><div class="stageView"><div class="model"></div><div class="title"><small>Твоя легенда</small><span></span></div><div class="team"></div></div><div id="list"></div></div><div class="confirm"><p>Смена обложки бесплатна. Игра на выбранной легенде стоит на 15 % дороже.</p><button class="btn" id="apply">Выбрать</button></div>','hangar')
  if(ordering)$('#popup .confirm p').textContent='Доплата 15 % уже учтена. Смена легенды не влияет на цену.'
  let draft=hero
  function preview(name){
   draft=name
   const model=$('.model')
   model.style.backgroundImage='url('+squad.image(name)+')'
   $('#apply').textContent='Выбрать '+name.replace('MadMaggie','Mad Maggie');$('.title span').textContent=name.replace('MadMaggie','Mad Maggie');$('.title span').style.fontSize=name.length>8?'0.63em':name.length>6?'0.82em':''
   all('#list button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.char===name))
   squad.render($('.team'),name,preview)
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    model.getAnimations().forEach(a=>a.cancel())
    model.animate([{transform:'translateX(7%)',opacity:0},{transform:'none',opacity:1}],{duration:320,easing:'ease-out'})
   }
  }
  roster($('#list'),preview);preview(hero)
  click('#apply',()=>{hero=draft;onApply();popup.close()})
}
function updateLinks(){
 for(const a of all('a[href^="catalog.html"],a[href^="product-ranked.html"],a[href^="index.html"]')){
 const u=new URL(a.href);u.searchParams.set('legend',hero);a.setAttribute("href",u.pathname.split("/").pop()+u.search+u.hash)
 }
}
function face(){
 $('.scene').classList.toggle('alt',hero!=='Crypto')
 $('.actor').style.backgroundImage=hero==='Crypto'?'':'url('+squad.image(hero)+')'
 $('#name').textContent=ru[names.indexOf(hero)].replace('_',' ')
 const list=all('[data-face]')
 if(!list.some(x=>x.dataset.face===hero)){
 const last=list.at(-1);last.dataset.face=hero;last.setAttribute('aria-label',hero);last.firstElementChild.src='assets/legends/'+hero+'.jpg'
 }
 list.forEach(b=>{b.setAttribute('aria-pressed',b.dataset.face===hero);squad.thumb(b.firstElementChild,b.dataset.face)})
 updateLinks()
}
if($('.hero')){
 face()
 click('.faces',e=>{const b=e.target.closest('[data-face]');if(b){hero=b.dataset.face;face()}})
 click('#chooseHero',()=>$('#all').click())
 click('#all',()=>chooseLegend(face))
 const date=new Date(),today=(date.getDay()+6)%7
 $('#week').innerHTML=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map((t,j)=>'<div class="'+(j===today?'today':'')+'">'+t+'<b>'+new Date(date.getFullYear(),date.getMonth(),date.getDate()+j-today).getDate()+'</b></div>').join('')
 click('#bonus',()=>login(true))
 for(const id of ['prev','next'])click('#'+id,()=>{
 const r=$('.rail')
 if(r.scrollWidth>r.clientWidth){
 const dir=id==='next'?1:-1
 let x=r.scrollLeft+dir*(r.firstElementChild.offsetWidth+18)
 if(x< -2)x=r.scrollWidth
 else if(dir===1&&r.scrollLeft>=r.scrollWidth-r.clientWidth-2)x=0
 r.scrollTo({left:x,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }else if(id==='next')r.append(r.firstElementChild);else r.prepend(r.lastElementChild)
 })
}
function mark(){
 $('#bonus').disabled=true;$('#bonus').textContent='Сегодня отмечено';$('#count').textContent='1 / 7'
 const d=$('.today');d.classList.add('done');d.lastElementChild.innerHTML=icon('check')
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)for(let j=0;j<14;j++){
 const x=document.createElement('i');d.append(x);x.style.cssText='position:absolute;width:5px;height:9px;background:'+(j%2?'#f2b33d':'#d12f22')
 x.animate([{transform:'translateY(-30px)'},{transform:'translate('+(j-7)*12+'px,-'+(55+Math.random()*90)+'px) rotate(180deg)',opacity:0}],600).onfinish=()=>x.remove()
 }
}
if($('.tabs')){
 const catalog=!!$('.catalog'),keys=catalog?['all','boost','achievements','training','play','review']:['active','finished','all']
 const tabs=all('[role=tab]')
 function filter(j){
 tabs.forEach((b,k)=>{b.setAttribute('aria-selected',k===j);b.tabIndex=j===k?0:-1})
 all('#results>*').forEach((card,k)=>card.hidden=catalog?j!==0&&card.querySelector('small').textContent!==tabs[j].textContent:j!==2&&Number(k>0)!==j)
 }
 function initial(){filter(Math.max(0,keys.indexOf(location.hash.slice(1))))}
 tabs.forEach((t,j)=>{
 t.onclick=()=>{location.hash=keys[j];filter(j)}
 t.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();const next=tabs[(j+(e.key==='ArrowLeft'?-1:1)+tabs.length)%tabs.length];next.focus();next.click()}}
 })
 addEventListener('hashchange',initial);initial();if(getHero())updateLinks()
}
if($('#report')){
 const form=$('#report')
 form.oninput=e=>{e.target.setCustomValidity('');form.elements.link.setCustomValidity('');$('form [role=status]').textContent=''}
 form.onsubmit=e=>{
 e.preventDefault()
 const link=form.elements.link
 for(const input of form.querySelectorAll('textarea,input:not([type=checkbox])')){if(!input.value.trim()){input.setCustomValidity('Заполни поле');input.reportValidity();return}}
 if(new URL(link.value).pathname==='/'||!/(^|\.)(youtube\.com|youtu\.be|rutube\.ru|twitch\.tv)$/i.test(new URL(link.value).hostname)){link.setCustomValidity('Укажи ссылку на YouTube, Rutube или Twitch');link.reportValidity();return}
 $('form [role=status]').textContent='Поля заполнены. В демо запись не отправляется.'
 }
}
if(!$('#settings'))return
if(getHero())updateLinks(); const rankNames=['Новичок','Бронза','Серебро','Золото','Платина','Алмаз','Мастер','Хищник'],files=['rookie','bronze','silver','gold','platinum','diamond','master','predator'],div=['IV','III','II','I']
const current={tier:1,d:1},target={tier:5,d:0}
const level=r=>r.tier<6?r.tier*4+r.d:24+r.tier-6
const label=r=>rankNames[r.tier]+(r.tier<6?' '+div[r.d]:'')
const emblem=r=>'<img alt="" src="assets/ranks/'+files[r.tier]+(r.tier<6?4-r.d:'')+'.png">'
function picker(el,r,title){
 function draw(){
 el.innerHTML='<small>'+title+'</small><div class="tiers">'+rankNames.map((n,k)=>'<button data-tier="'+k+'" aria-pressed="'+(k===r.tier)+'">'+emblem({tier:k,d:k===r.tier?r.d:0})+n+'</button>').join('')+'</div><div class="divs">'+(r.tier<6?div.map((d,k)=>'<button data-d="'+k+'" aria-pressed="'+(k===r.d)+'">'+d+'</button>').join(''):'')+'</div><h3>'+emblem(r)+label(r)+'</h3>'
 }
 el.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const k=b.hasAttribute('data-tier')?'tier':'d'
 r[k]=+b.dataset[k];draw();el.querySelector('[data-'+k+'="'+r[k]+'"]').focus({preventScroll:true});refresh()
 }
 draw()
}
picker($('#from'),current,'Текущий ранг');picker($('#to'),target,'Желаемый ранг')
function selectedLegend(){
 const el=$('#legends')
 el.innerHTML='<button type="button" id="changeLegend" aria-haspopup="dialog"><img alt="" src="'+squad.image(hero)+'"><span><small>Легенда для заказа</small><strong>'+hero.replace('MadMaggie','Mad Maggie')+'</strong></span><b>Сменить '+icon('right')+'</b></button>'
 click('#changeLegend',()=>chooseLegend(()=>{selectedLegend();updateLinks();refresh();$('#changeLegend').focus({preventScroll:true})},true))
}
selectedLegend()
const platforms=['steam','ea','playstation','xbox']
all('.platform button').forEach((b,i)=>b.insertAdjacentHTML('afterbegin','<img alt="" src="assets/platforms/'+platforms[i]+'.svg">'))
click('.platform',e=>{const selected=e.target.closest('button');if(selected){all('.platform button').forEach(b=>b.setAttribute('aria-pressed',b===selected));refresh()}})
all('[data-cost]').forEach(b=>b.onclick=()=>{const add=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',add);b.textContent=add?'Убрать':'Добавить';refresh()})
$('#settings').oninput=refresh
const money=n=>n.toLocaleString('ru-RU')+' ₽'
const line=(k,v)=>'<div class="line"><span>'+k+'</span><b>'+v+'</b></div>'
function invalidProfile(){
 const value=$('#profile').value.trim()
 if(!value)return false
 try{
  const url=new URL(value)
  return !/^https?:$/.test(url.protocol)||!/(^|\.)apexlegendsstatus\.com$/i.test(url.hostname)||!/^\/stats\/.+/.test(url.pathname)
 }catch{return true}
}
function basePrice(a,b){return Math.round(5300*Math.pow(1.12,level(b)-level(a)-15))}
function refresh(){
 const valid=level(target)>level(current),bad=invalidProfile()
 $('#invalid').textContent=valid?'':'Желаемый ранг должен быть выше текущего'
 $('#urlError').textContent=bad?'Укажи полный адрес профиля, например https://apexlegendsstatus.com/stats/…':''
 $('#profile').setAttribute('aria-invalid',!!bad)
 const legend=$('#legend').checked,stream=$('[name=stream]:checked'),opts=all('.choice input[type=checkbox]:checked'),extras=all('[data-cost][aria-pressed=true]')
 $('#legends').hidden=!legend
 const base=valid?basePrice(current,target):0
 const addon=Math.round(base*[stream,...opts].reduce((v,x)=>v+Number(x.value),0)/100)
 const total=base+addon+extras.reduce((v,x)=>v+Number(x.dataset.cost),0)
 const title=x=>x.parentElement.querySelector('strong').textContent
 $('#receipt').innerHTML=line('Услуга','Буст рейтинга')+line('Диапазон',label(current)+' → '+label(target))+line('Трансляция',title(stream)+' · '+stream.parentElement.querySelector('b').textContent)+line('Опции',opts.map(x=>title(x)+(x.id==='legend'?' · '+hero:'')+(x.value==='0'?' · Без доплаты':' +'+x.value+' %')).join('<br>')||'—')+line('Платформа','<span class="chosenPlatform">'+$('.platform [aria-pressed=true]').innerHTML+'</span>')+line('Вы получите',emblem(target)+label(target))
 $('#sum').innerHTML=line('Буст',valid?money(base):'—')+line('Опции',addon?money(addon):'—')+extras.map(x=>line(x.parentElement.firstElementChild.textContent,money(+x.dataset.cost))).join('')
 const value=valid?money(total):'—'
 if($('#total').textContent!==value&&!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#total').animate([{color:'#ff5948'},{color:'white'}],180)
 $('#mobileSum').textContent=$('#total').textContent=value
 $('#notice').textContent=!valid?$('#invalid').textContent:bad?'Проверь ссылку в разделе «Отслеживание».':'Демо · Примерная стоимость'
 $('#order').disabled=!valid||!!bad;$('#notice').classList.toggle('error',$('#order').disabled)
 $('#sheet').textContent=!valid?'Исправить ранг':bad?'Исправить ссылку':'К заказу';$('#sheet').setAttribute('aria-haspopup','dialog')
}
// A tall order follows page scrolling until its bottom reaches the viewport.
const summary=$('.summary')
function fitSummary(){
 if(!$('#dock').contains(summary))return
 summary.style.top=Math.min(90,innerHeight-summary.offsetHeight-16)+'px'
}
new ResizeObserver(fitSummary).observe(summary)
addEventListener('resize',fitSummary)
click('#sheet',()=>{
 if($('#order').disabled){const field=$('#invalid').textContent?$('#to [aria-pressed=true]'):$('#profile');field.focus({preventScroll:true});field.scrollIntoView({block:'center'});return}
 modal('','sheet');inside.append($('.summary'))
})
click('#order',()=>{
 if($('#inside .summary'))$('#dock').append($('.summary'))
 modal('<h2>Заявка собрана</h2><p>'+label(current)+' → '+label(target)+' · '+$('#total').textContent+'</p><p>Демо. Заказ не отправлен, оплата не требуется.</p><button class="btn dismissOrder">Вернуться к настройкам</button>')
 click('.dismissOrder',()=>popup.close())
})
refresh()
})()



