/* Gilgo · Designed by slipfanps · https://github.com/slipfanps/gilgo-redesign */
(()=>{
const focus={
 Alter:[119,39],Ash:[109,31],Axle:[83,33],Ballistic:[135,26],
 Bangalore:[110,34],Bloodhound:[107,34],Catalyst:[104,32],Caustic:[113,32],
 Conduit:[110,36],Crypto:[105,40],Fuse:[98,22],Gibraltar:[104,34],
 Horizon:[96,29],Lifeline:[105,62],Loba:[110,26],MadMaggie:[114,26],
 Mirage:[112,32],Newcastle:[101,29],Octane:[115,30],Pathfinder:[111,42],
 Rampart:[83,31],Revenant:[104,27],Seer:[113,36],Sparrow:[94,30],
 Valkyrie:[116,35],Vantage:[110,32],Wattson:[119,30],Wraith:[119,36]
}
const image=n=>'assets/hd/'+n+'.png'
function thumb(el,n){
 const [x,y]=focus[n]
 el.style.setProperty('--face-x',(50-x/42*100)+'%')
 el.style.setProperty('--face-y',(47-y/42*100)+'%')
 el.src=image(n)
 el.classList.add('portrait')
}
const voice='<path fill="white" d="M0 5H4L9 1V17L4 13H0Z"/><path fill="none" stroke="white" stroke-width="1.7" d="M12 5Q15 9 12 13M15 2Q21 9 15 16"/>'
function member(n,j){
 const big=j===2,[x,y]=focus[n],w=big?354:247,h=big?69:46,left=big?107:83
 const accent=['#14cedb','#ffad31','#99cd19'][j]
 const edge='M0 2H'+(w-25)+'L'+w+' '+(h-13)+'L'+(w-6)+' '+h+'H'+(big?34:22)+'Z'
 const clip='mask-'+n+'-'+j
 const size=big?91:62
 return `<button class="unit" aria-label="${n}" aria-pressed="${big}" data-unit="${n}">
 <svg viewBox="-20 -12 ${w+22} ${h+15}" aria-hidden="true">
 <defs><clipPath id="${clip}"><path d="${edge}"/></clipPath>
 <linearGradient id="${clip}a"><stop stop-color="${accent}"/><stop offset=".36" stop-color="#171921"/><stop offset=".83" stop-color="#141519"/><stop offset="1" stop-color="${accent}"/></linearGradient></defs>
 <path d="${edge}" fill="#090a12" fill-opacity=".83" stroke="#efefef" stroke-opacity=".7" stroke-width="1.3"/>
 <g clip-path="url(#${clip})">
 <path d="M0 0H${left}L${left-16} ${h}H0Z" fill="url(#${clip}a)" opacity=".6"/>
 <svg x="0" y="0" width="${left-2}" height="${h}" overflow="hidden"><image href="${image(n)}" x="${(big?66:43)-size*x/35}" y="${h*.45-size*y/35}" width="${size*224/35}" height="${size*126/35}"/></svg>
 <path d="M-4 1L${big?34:22} ${h}H${w}L${w} ${h-14}" fill="none" stroke="url(#${clip}a)" stroke-width="${big?16:11}"/>
 </g>
 <g transform="translate(${left},${big?28:20})"><text font-size="${big?20:15}" font-weight="500" textLength="${n.length*(big?10:7.6)}" lengthAdjust="spacingAndGlyphs">${n}</text><g transform="translate(${n.length*(big?10:7.6)+6},${big?-16:-13}) scale(${big?1:.76})">${voice}</g></g>
 <g transform="translate(${left},${big?37:26})">
 <g class="armor">${Array.from({length:j===0?4:3},(_,k)=>'<path transform="translate('+k*(big?45:29)+' 0)" d="'+(big?'M0 0H42L46 8H4Z':'M0 0H27L30 5H3Z')+'" fill="'+(big&&k===2?'#097965':'#46baff')+'"/>').join('')}</g>
 <path fill="white" d="${big?'M1 11H222L226 17L222 23H1Z':'M0 7H146L150 11L147 15H0Z'}"/></g>
 ${big?'<path d="M79 43L95 37L110 43L107 57L95 68L82 58Z" fill="#252627" stroke="#aaa"/><path d="M87 45L95 42L103 45L102 54L95 61L88 54Z" fill="white"/><path d="M95 46V56M90 51H100" stroke="#363637" stroke-width="3"/>':'<path fill="#0d1727" stroke="#29aaf9" stroke-width="2" d="M-17 -8H11L0 13H-9Z"/><text x="-9" y="7" font-size="16">2</text><path stroke="#eee" stroke-width="2" fill="none" d="M-10 32H4V42H-10ZM-3 43V46M-7 46H1"/>'}
 </svg></button>`
}
const evo=`<svg class="evo" viewBox="0 0 370 64" aria-hidden="true">
<path fill="#121319dd" stroke="#ccc9" stroke-width="1.6" d="M16 10H213L217 4H345L367 44H37Z"/>
<path fill="#1566a3" stroke="#00abff" stroke-width="2" d="M10 12H210L216 5H253L272 42H39Z"/>
<path fill="#0b101fcc" d="M52 14H254L268 40H39Z"/>
<path fill="#101926" stroke="#21adff" stroke-width="3" d="M5 11H54L57 16L32 58H24L1 17Z"/>
<text x="20" y="41" font-size="30">2</text>
<text x="66" y="34" font-size="15" textLength="191" lengthAdjust="spacingAndGlyphs">СЛЕДУЮЩИЙ УРОВЕНЬ: 1283 EVO</text>
<path stroke="#fff9" stroke-width="2" d="M300 5L321 44"/><path stroke="#fff4" stroke-width="3" d="M279 15L298 35M297 15L280 35M327 15L346 35M345 15L328 35"/>
</svg>`
const gear=`<svg class="gear" viewBox="0 0 205 66" aria-hidden="true">
<g fill="#0b0b10bb" stroke="#eee" stroke-width="1.5"><path d="M3 5H72L104 57H35Z M9 5L41 57M15 5L47 57M107 5H166L198 57H139Z"/></g>
<path fill="#204d9c" stroke="white" stroke-width="2" d="M41 18L46 13H60L65 18V44L60 47H45L41 43Z"/><path fill="white" d="M46 21H60V32L53 39L46 32Z"/><path fill="#204d9c" d="M54 22L49 30H53L51 36L57 27H54Z"/>
<text x="73" y="50" font-size="16">12</text><circle cx="152" cy="30" r="14" fill="none" stroke="white" stroke-width="2"/><path fill="white" d="M153 18L144 32H152L149 43L161 27H154L158 18Z"/>
</svg>`
function render(el,active,choose,animate=true){
 const group=[active,'Crypto','Wraith','Lifeline'].filter((n,i,a)=>a.indexOf(n)===i).slice(0,3)
 const order=[group[1],group[2],active]
 const keyboard=el.contains(document.activeElement)
 el.innerHTML=order.map(member).join('')+evo+gear
 el.querySelectorAll('button').forEach(b=>b.onclick=()=>choose(b.dataset.unit))
 if(keyboard)el.querySelector('[aria-pressed=true]').focus({preventScroll:true})
 if(!animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 el.querySelectorAll('.unit').forEach((b,j)=>b.animate([{transform:'translateX(-18px)',opacity:0},{transform:'none',opacity:1}],{duration:180,delay:35*j,fill:'backwards',easing:'ease-out'}))
 el.querySelector('.evo').animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:290,easing:'ease-out'})
 el.querySelector('.unit:nth-child(3) .armor').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:360,delay:80,fill:'backwards'})
}
window.GilgoSquad={render,thumb,image}
})()

