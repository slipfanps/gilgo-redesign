/* Gilgo · Designed by slipfanps · https://github.com/slipfanps/gilgo-redesign */
(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const ease=getComputedStyle(document.documentElement).getPropertyValue('--ease').trim()
const stop=()=>document.querySelector('main').getAnimations({subtree:true}).forEach(a=>a.cancel())
function play(el,frames,duration,delay=0,easing=ease){
 if(!reduced.matches)el.animate(frames,{duration,delay,easing,fill:'backwards'})
}
const tabs=$$('.tabs button'),pins=$$('.pin')
const comments=['У входа игрок виден со стороны коридора. Слева есть укрытие.','Из дверного проёма видно обоих игроков в комнате.','Справа от перегородки игрок остаётся на открытом месте.']
function scan(){
 stop()
 $('#hint').textContent='У каждой метки есть комментарий к позиции игрока.'
 play($('.sweep'),[{transform:'translateX(0) skew(-16deg)'},{transform:'translateX(510%) skew(-16deg)'}],1080,0,'linear')
 play($('.pulse'),[{opacity:0},{opacity:.65},{opacity:0}],280)
 play($('.battery'),[{scale:'0 1'},{scale:'1 1'}],950)
 play($('.readout'),[{opacity:0},{opacity:1}],160,920)
 pins.forEach((p,j)=>{
 p.setAttribute('aria-pressed','false')
 play(p,[{opacity:0,scale:1.7},{opacity:1,scale:1}],200,[525,620,790][j])
 })
}
pins.forEach((p,j)=>p.onclick=()=>{
 pins.forEach(x=>x.setAttribute('aria-pressed',x===p))
 $('#hint').textContent=comments[j]
 play(p,[{scale:1.24},{scale:1}],160)
})
$('#run').onclick=scan
const agents=[['Crypto','Recon','Разведка'],['Wraith','Skirmisher','Застрельщик'],['Lifeline','Support','Поддержка']]
let index=0

function select(k){
 stop()
 index=k
 const [name,cls,ru]=agents[k]
 $('.agent').style.backgroundImage='url(assets/hd/'+name+'.png)'
 $('.identity strong').textContent=name
 $('.identity small').textContent='Отряд　 /　 0'+(k+1)
 $('.identity span').innerHTML='<img src="assets/classes/'+cls+'.svg" alt="">'+ru
 $('#pick').href='index.html?legend='+name
 window.GilgoSquad.render($('.team'),name,n=>select(agents.findIndex(a=>a[0]===n)))
 $$('.ribbons div').forEach((r,j)=>play(r,[{transform:'translateY(-100%)'},{transform:'none'}],320,j*55))
 play($('.agent'),[{transform:'translateX(12%)',opacity:0},{transform:'none',opacity:1}],360,70)
 play($('.identity'),[{transform:'translateX(-36px)',opacity:0},{transform:'none',opacity:1}],260,140)
 play($('.wipe'),[{opacity:0},{opacity:.24},{opacity:0}],180)

}

$('#again').onclick=()=>select(index)
tabs.forEach((t,j)=>t.onclick=()=>{
 tabs.forEach(x=>x.setAttribute('aria-pressed',x===t))
 $('#scan').hidden=!!j
 $('#squad').hidden=j!==1;$('#promotion').hidden=j!==2
 if(j===2)promote();else if(j===1)select(index);else scan()
})
const ranks=[['Алмаз IV','Платина I','diamond4','#79bcff'],['Мастер','Алмаз I','master','#c796ff'],['Серебро IV','Бронза I','silver4','#cedcf0'],['Золото IV','Серебро I','gold4','#ffbd43'],['Платина IV','Золото I','platinum4','#59e8e1']]
let rank=0
function promote(){
 stop()
 const [title,prev,file,tint]=ranks[rank]
 $('.rankScene').style.setProperty('--tint',tint)
 $('.rankArt img').src='assets/ranks/'+file+'.png'
 $('.rankTitle h2').textContent=title
 $('.rankProgress b').textContent=prev
 $('.rankProgress b:last-child').textContent=title
 play($('.rankProgress i'),[{transform:'scaleX(.12)'},{transform:'scaleX(1)'}],420)
 $$('.rankStripes i').forEach((el,j)=>play(el,[{transform:'translateY(-110%)'},{transform:'none'}],340,180+j*65))
 play($('.orbit'),[{transform:'scale(.4)',opacity:0},{transform:'scale(1.35)',opacity:1},{transform:'scale(1)',opacity:.45}],620,300)
 play($('.ticks'),[{transform:'rotate(-75deg) scale(1.25)',opacity:0},{transform:'none',opacity:.8}],550,330)
 play($('.rankArt'),[{transform:'scale(1.55)',opacity:0},{transform:'scale(1)',opacity:1}],300,390)
 play($('.rankTitle'),[{transform:'translateY(16px)',opacity:0},{transform:'none',opacity:1}],250,610)
}
$('#nextRank').onclick=()=>{rank=(rank+1)%ranks.length;promote()}
$('#replay').onclick=promote
if(location.hash==='#squad')tabs[1].click()
if(location.hash==='#rank')tabs[2].click()
reduced.onchange=stop
})()
