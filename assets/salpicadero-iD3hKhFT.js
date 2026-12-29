var e=-130,t=(e,t)=>{let n=(t-90)*Math.PI/180;return[(82+Math.cos(n)*e).toFixed(1),(84+Math.sin(n)*e).toFixed(1)]},n=(e,n,r)=>{let[i,a]=t(e,n),[o,s]=t(e,r);return`M${i} ${a}A${e} ${e} 0 ${+(r-n>180)} 1 ${o} ${s}`},r=r=>{let i=document.createElement(`div`);i.className=`salp`,i.hidden=!0;let a=Array.from({length:19},(n,r)=>{let i=e+260*r/18,a=r%3==0,[o,s]=t(66,i),[c,l]=t(a?55:60,i),[u,d]=t(44,i);return`<path d="M${o} ${s}L${c} ${l}" stroke="${r>14?`#ff6a40`:`#efe4c4`}" stroke-width="${a?3:1.5}"/>${a?`<text x="${u}" y="${+d+4}" font-size="11">${r*10}</text>`:``}`}).join(``);i.innerHTML=`<style>
    .salp{position:fixed;right:14px;bottom:14px;width:330px;height:160px;pointer-events:none;background:var(--chapa,#333);image-rendering:pixelated;box-shadow:0 0 0 3px #15110c,inset 0 3px 0 #ffffff35,inset 0 -4px 0 #0009,5px 6px 0 2px #0006;border-radius:26px 26px 6px 6px;color:#efe4c4;font:bold 15px "Courier New",monospace;text-shadow:1px 1px 0 #000}
    .salp svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
    .salp text{fill:#efe4c4;font-family:"Courier New",monospace;font-weight:bold;text-anchor:middle}
    .salp .salp-luz{transition:fill .15s}
    .salp .salp-luz.si{animation:salp-luz .7s steps(2,start) infinite}
    .salp.toque{animation:est-golpe .3s}
    @keyframes salp-luz{to{opacity:.25}}
    .salp #crono{position:absolute;right:0;bottom:168px;white-space:pre;text-align:right;font-size:18px}
    body.al-volante #marcador,body.al-volante #vida{display:none}
    body.al-volante .hud.carro .hud-barras{bottom:14px}
    body.al-volante .hud.carro .hud-gas,body.al-volante .hud.carro .hud-nombre{display:none}
    body.al-volante .hud.carro .hud-rapida{bottom:14px}
    body.al-volante .hud.carro .hud-recogido{bottom:186px}
    body.al-volante #balas{bottom:70px}
    body.al-volante .rad{bottom:186px}
    body.al-volante .carr-t{bottom:184px!important}
  </style>
  <svg viewBox="0 0 330 160">
    <circle cx="82" cy="84" r="72" fill="#0d0f0c" stroke="#15110c" stroke-width="4"/><circle cx="82" cy="84" r="70" fill="none" stroke="#8d9496" stroke-width="1.5" opacity=".6"/>
    <path d="${n(69,e,130)}" fill="none" stroke="#2c2a22" stroke-width="4"/>
    <path class="salp-rpm" d="${n(69,e,130)}" fill="none" stroke="#8fd05a" stroke-width="4" pathLength="100" stroke-dasharray="0 200"/>
    ${a}
    <text class="salp-v" x="82" y="124" font-size="26">0</text><text x="82" y="138" font-size="10" opacity=".7">km/h</text>
    <g class="salp-aguja"><path d="M79 96L81 28H83L85 96Z" fill="#ff4a28" stroke="#000"/></g><circle cx="82" cy="84" r="7" fill="#2a2a28" stroke="#8d9496"/>
    <rect x="168" y="18" width="38" height="46" fill="#0d0f0c" stroke="#15110c" stroke-width="3"/><text class="salp-m" x="187" y="52" font-size="34" style="fill:#ffcf40">N</text>
    <g class="salp-auto" transform="translate(263 60)" fill="#6cc24a" stroke="#15110c" stroke-width="2">
      <path d="M-16-42Q0-50 16-42L19-20V32Q19 42 12 44H-12Q-19 42-19 32V-20Z"/>
      <path d="M-13-16Q0-22 13-16L11-4H-11Z M-11 24H11L13 34H-13Z" fill="#0d0f0c"/><path d="M-11 0H11V20H-11Z" fill="#fff" opacity=".22" stroke="none"/>
      <path class="salp-r" d="M-25-32h6v16h-6zM19-32h6v16h-6zM-25 18h6v16h-6zM19 18h6v16h-6z" fill="#1a1a18"/>
    </g>
    <text class="salp-vida" x="263" y="122" font-size="17">100 %</text>
    <g class="salp-grieta" fill="none" stroke="#dfe8ea" stroke-width="1.6" opacity="0"><path d="M58 60L74 78 70 96 88 110M74 78L96 70 118 82M74 78L52 92M96 70L100 48"/></g>
    <text x="178" y="86" font-size="11">GASOLINA</text>
    <g>${Array.from({length:8},(e,t)=>`<rect class="salp-g" x="${160+t*9}" y="92" width="7" height="14" fill="#222" stroke="#000"/>`).join(``)}</g>
    ${[`MOTOR`,`BATERÍA`,`RUEDA`,`LUCES`].map((e,t)=>`<circle class="salp-luz" cx="${172+t*42}" cy="137" r="6" fill="#241c18" stroke="#000" stroke-width="2"/><text x="${172+t*42}" y="154" font-size="9">${e}</text>`).join(``)}
  </svg>`,document.querySelector(`#interfaz`).append(i);let o=document.querySelector(`#crono`);o&&i.append(o);let s=e=>i.querySelector(e),c=e=>[...i.querySelectorAll(e)],l=s(`.salp-aguja`),u=s(`.salp-rpm`),d=s(`.salp-v`),f=s(`.salp-m`),p=s(`.salp-auto`),m=s(`.salp-r`),h=s(`.salp-vida`),g=s(`.salp-grieta`),_=c(`.salp-g`),v=c(`.salp-luz`),y=0,b=100,x=9,S=0,C=``;return{siempre(t,n){let a=r.fase===`jugando`&&r.jugador.dentroCarro;if(document.body.classList.toggle(`al-volante`,a),i.hidden=!a||!!r.panel&&!r.jugador.muerto,!a){x=0,y=0;return}let o=r.conduccion.motor,s=r.conduccion.combate.estado.vida,c=r.conduccion.caja;x+=t;let w=x<1.1,T=Math.abs(r.conduccion.fisica.estado.velocidad)*3.6,E=w?Math.sin(x/1.1*Math.PI)*180:Math.min(186,T);y+=(E-y)*Math.min(1,t*(w?16:9));let D=o.listo?Math.sin(n*47)*(.5+c.rpm*1.6):0;l.setAttribute(`transform`,`rotate(${(e+260*y/180+D).toFixed(1)} 82 84)`);let O=w?Math.sin(x/1.1*Math.PI):Math.min(1,c.rpm);u.setAttribute(`stroke-dasharray`,`${(O*100).toFixed(1)} 200`),u.setAttribute(`stroke`,O>.85?`#ff4030`:O>.65?`#ffb030`:`#8fd05a`),s<b-.5&&(i.classList.remove(`toque`),i.offsetWidth,i.classList.add(`toque`),S=.35),b=s,S=Math.max(0,S-t);let k=!!r.sistemas.luces?.de(r.conduccion.coches.findIndex(e=>e.motor===o))?.enciende,A=[o.roto||s<35,!o.bateria,o.ruedas<4,k],j=[Math.round(T),c.marcha,Math.ceil(s),Math.ceil(o.gasolina),A.map(Number).join(``),w,S>0].join();if(j===C)return;C=j,d.textContent=String(Math.round(T)),f.textContent=c.marcha<0?`R`:c.marcha?String(c.marcha):`N`,p.setAttribute(`fill`,S>0?`#ffffff`:s>60?`#6cc24a`:s>30?`#f0b828`:`#e8402c`),m.setAttribute(`fill`,o.ruedas<4?`#e8402c`:`#1a1a18`),h.textContent=`${Math.ceil(s)} %`,g.style.opacity=s<35?`.8`:`0`;let M=Math.ceil(o.gasolina/100*8);_.forEach((e,t)=>e.setAttribute(`fill`,t<M?M<2?`#e8402c`:M<4?`#f0b828`:`#e0d2a4`:`#1c1a14`)),v.forEach((e,t)=>{let n=w||A[t];e.setAttribute(`fill`,n?t===3?`#6ab4ff`:`#ff4a28`:`#241c18`),e.classList.toggle(`si`,!w&&A[t]&&t<3)})}}};export{r as default};