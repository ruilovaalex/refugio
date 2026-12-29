const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./sonidos-BsDGWfIY.js","./sonidos-6e58LJ-R.js","./sonidos-DV9ivPTV.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-DVGy2Y_0.js";function t(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=7;return n(r.getContext(`2d`),()=>(i=i*16807%0x7fffffff)/0x7fffffff),`url(${r.toDataURL()})`}var n=(e,t,n,r,i,a,o)=>{e.globalAlpha=o;for(let o=0;o<i;o++)e.fillStyle=a[t()*a.length|0],e.fillRect(t()*n|0,t()*r|0,1+(t()*2|0),1);e.globalAlpha=1},r=`
:root{--chapa:${t(96,96,(e,t)=>{e.fillStyle=`#34383a`,e.fillRect(0,0,96,96),n(e,t,96,96,1500,[`#272a2c`,`#42474a`,`#2e3234`,`#4a4f50`],.6);for(let n=0;n<9;n++){let n=t()*96,r=t()*96;for(let i=0;i<40;i++)e.globalAlpha=.35,e.fillStyle=[`#7a4422`,`#5c3018`,`#94582c`][t()*3|0],e.fillRect(n+(t()+t()-1)*9|0,r+(t()+t()-1)*6|0,2,1)}e.globalAlpha=.3,e.strokeStyle=`#8d9496`;for(let n=0;n<10;n++){let n=t()*96,r=t()*96;e.beginPath(),e.moveTo(n,r),e.lineTo(n+8+t()*18,r-3+t()*6),e.stroke()}})};--papel:${t(128,128,(e,t)=>{e.fillStyle=`#d9c9a0`,e.fillRect(0,0,128,128),n(e,t,128,128,1800,[`#cbb98c`,`#e6d8b4`,`#c2ae80`,`#dccda6`],.7);for(let n=0;n<3;n++){let n=t()*128,r=t()*128,i=10+t()*14;e.globalAlpha=.13,e.strokeStyle=`#6a4418`,e.lineWidth=3,e.beginPath(),e.arc(n,r,i,0,7),e.stroke()}e.globalAlpha=.16,e.fillStyle=`#5a4020`,e.fillRect(0,63,128,1),e.fillRect(84,0,1,128)})};--cinta:${t(64,24,(e,t)=>{e.fillStyle=`#c9ad62`,e.fillRect(0,0,64,24),n(e,t,64,24,320,[`#b99b50`,`#d8bf78`,`#a98a42`],.6)})}}
/* Barras: marco de chapa atornillada */
.hud .hud-barra span{border:0;padding:3px;background:var(--chapa);image-rendering:pixelated;box-shadow:0 0 0 2px #15110c,inset 0 1px 0 #ffffff40,inset 0 -1px 0 #0009}
.hud .hud-barra i{box-shadow:inset 0 3px 0 #ffffff40,inset 0 -4px 0 #0004;transition:width .25s}
.hud .hud-barra.vida span{padding:5px;height:30px;box-shadow:0 0 0 2px #15110c,inset 0 2px 0 #ffffff40,inset 0 -2px 0 #0009,3px 4px 0 2px #0006}
.hud .hud-barra.vida span{position:relative}
.hud .hud-barra.vida span::before,.hud .hud-barra.vida span::after{content:"";position:absolute;top:-6px;width:30px;height:15px;background:var(--cinta);opacity:.94;box-shadow:1px 1px 0 #0005}
.hud .hud-barra.vida span::before{left:-11px;transform:rotate(-38deg)}
.hud .hud-barra.vida span::after{right:-11px;transform:rotate(34deg)}
.hud .hud-barra.vida.mal img{animation:est-late .62s infinite}
.hud .hud-barra.vida.toque{animation:est-golpe .32s}
@keyframes est-late{0%,45%,100%{transform:scale(1)}15%{transform:scale(1.32)}30%{transform:scale(1.05)}38%{transform:scale(1.2)}}
@keyframes est-golpe{0%{transform:translate(9px,-3px) rotate(1.4deg)}25%{transform:translate(-8px,3px) rotate(-1.2deg)}50%{transform:translate(5px,-2px)}75%{transform:translate(-3px,1px)}100%{transform:none}}
/* Casillas: placas de chapa; la elegida, sujeta con cinta */
.hud .hud-casilla{border:2px solid #15110c;background:var(--chapa);image-rendering:pixelated;box-shadow:inset 0 2px 0 #ffffff30,inset 0 -3px 0 #0008,2px 3px 0 #0006;transition:transform .12s}
.hud .hud-casilla.activa{border-color:#e8c860;background:linear-gradient(#e8c86038,#e8c86012),var(--chapa);transform:translateY(-7px);box-shadow:inset 0 2px 0 #fff6,0 0 0 2px #15110c,3px 7px 0 #0006}
.hud .hud-casilla .num{color:#e6d8b4}
.hud .hud-reloj{padding:3px 14px 3px 6px;background:var(--chapa);image-rendering:pixelated;box-shadow:0 0 0 2px #15110c,inset 0 2px 0 #ffffff30,inset 0 -2px 0 #0008,3px 4px 0 1px #0006;top:10px}
.hud .hud-brujula{background:var(--chapa);border-color:#15110c}
.hud .hud-recogido div{display:table;margin:0 0 4px auto;padding:1px 10px;background:var(--papel);color:#2a1e10;text-shadow:none;animation:est-pega .2s}
@keyframes est-pega{from{transform:translateX(60px) rotate(4deg);opacity:0}}
/* Avisos: notas de papel; el peligro, chapa con cinta de obra */
#interfaz .hud-avisos{top:62px;color:#2a1e10;text-shadow:none;gap:7px}
#interfaz .hud-avisos div{border:0;padding:6px 12px 7px 14px;background:var(--papel);image-rendering:pixelated;clip-path:polygon(0 3px,4% 0,11% 3px,19% 1px,28% 4px,37% 0,46% 3px,55% 1px,64% 4px,73% 1px,82% 3px,91% 0,100% 3px,100% calc(100% - 4px),94% 100%,86% calc(100% - 3px),77% 100%,67% calc(100% - 4px),58% calc(100% - 1px),48% calc(100% - 4px),39% 100%,29% calc(100% - 3px),20% 100%,10% calc(100% - 4px),3% calc(100% - 1px),0 calc(100% - 4px));animation:est-cae .22s}
#interfaz .hud-avisos div:nth-child(odd){transform:rotate(-.7deg)}
#interfaz .hud-avisos div:nth-child(even){transform:rotate(.6deg)}
@keyframes est-cae{from{transform:translateX(-70px) rotate(-6deg);opacity:0}}
#interfaz .hud-peligro div{border:0;padding:15px 20px;background:repeating-linear-gradient(-45deg,#e8b820 0 13px,#17130c 13px 26px) top/100% 8px no-repeat,repeating-linear-gradient(-45deg,#e8b820 0 13px,#17130c 13px 26px) bottom/100% 8px no-repeat,linear-gradient(#5c0f08c0,#5c0f08c0),var(--chapa);box-shadow:0 0 0 2px #15110c,4px 5px 0 #0006}
/* Misión: una hoja pegada con cinta */
#interfaz .mis{background:var(--papel);image-rendering:pixelated;border:0;color:#2a1e10;text-shadow:none;padding:16px 14px 12px;box-shadow:4px 5px 0 #0006;transform:rotate(.6deg);transform-origin:100% 0}
#interfaz .mis::before{content:"";position:absolute;left:50%;top:-8px;width:78px;height:20px;margin-left:-39px;background:var(--cinta);transform:rotate(-2deg);opacity:.95;box-shadow:1px 1px 0 #0004}
#interfaz .mis.corta{border:0;padding:14px 14px 9px;text-align:left}
#interfaz .mis.pelea{padding:12px 14px 6px}
#interfaz .mis b{color:#7c1f12}
#interfaz .mis .ahora{background:#7c1f1218;border-color:#a83020}
#interfaz .mis .donde{color:#7c1f12;font-size:16px}
#interfaz .mis .no,#interfaz .mis .riesgo{color:#a02a10}
#interfaz .mis .riesgo.r3{color:#b01208}
#interfaz .mis .ok{color:#2f6a1c}
#interfaz .mis small,#interfaz .mis .otras{color:#5c4a30}
#interfaz .mis .otras{border-color:#5c4a3060}
#interfaz .mis .tecla{color:#2a1e10;border-color:#2a1e10}
#aviso{border:0!important;background:var(--chapa)!important;image-rendering:pixelated;box-shadow:0 0 0 2px #15110c,0 0 0 4px #e8c860,inset 0 2px 0 #ffffff30,5px 7px 0 #0006;text-shadow:2px 2px 0 #000}
.jefe-barra>div{background:var(--chapa)!important;outline-color:#15110c!important;height:20px!important;padding:3px;box-shadow:0 0 0 5px #15110c}
/* Sello de misión cumplida */
.sello{position:fixed;z-index:42;left:50%;top:17%;width:min(380px,40vw);margin-left:calc(min(380px,40vw)/-2);padding:24px 22px 26px;box-sizing:border-box;background:var(--papel);image-rendering:pixelated;color:#2a1e10;text-align:center;font-size:22px;line-height:1.2;pointer-events:none;box-shadow:7px 9px 0 #0007;animation:sel-cae .28s cubic-bezier(.2,.9,.3,1.25) both}
.sello small{display:block;font-size:15px;color:#6a5434;letter-spacing:3px;margin-bottom:4px}
.sello::before{content:"";position:absolute;left:50%;top:-11px;width:104px;height:24px;margin-left:-52px;background:var(--cinta);transform:rotate(2deg)}
.sello em{position:absolute;right:-26px;bottom:-26px;padding:1px 14px;border:6px double #b81c10;color:#b81c10;font:bold 40px "Courier New",monospace;letter-spacing:4px;transform:rotate(-13deg);background:#d9c9a0b0;animation:sel-marca .2s .55s cubic-bezier(.5,0,1,.6) both}
.sello.fuera{animation:sel-vuela .45s ease-in both}
@keyframes sel-cae{from{transform:translateY(-60vh) rotate(-16deg)}to{transform:rotate(-1.5deg)}}
@keyframes sel-marca{from{transform:rotate(-30deg) scale(4.2);opacity:0}to{transform:rotate(-13deg);opacity:1}}
@keyframes sel-vuela{from{transform:rotate(-1.5deg)}to{transform:translate(48vw,-42vh) rotate(38deg) scale(.25);opacity:0}}
/* Ventanas */
.ventana{background:var(--papel);image-rendering:pixelated;color:#2a1e10;border:3px solid #15110c;border-radius:0;box-shadow:6px 8px 0 #0008}
.ventana h1{background:linear-gradient(#ffffff18,#0000 40%,#0005),var(--chapa);border-radius:0;border-bottom:3px solid #15110c;color:#f0e2bc;text-shadow:2px 2px 0 #000}
.ventana h1::after{background:#8c2414;border-color:#15110c;border-radius:0}
.ventana h1:hover::after{background:#c03820}
.ventana button,.men-b{background-color:#cbb684;border:2px solid #4a3a22;box-shadow:inset 0 2px 0 #fff5,inset 0 -3px 0 #0002}
.ventana button:hover:not(:disabled){background-color:#e2cf9c}
.ventana button.activo,.men-b.activo,.rad button.si{background-color:#e8b840;border-style:solid}
.ventana input{background:#efe4c4;border:2px solid #4a3a22}
.moch-win>.moch-cuerpo{background:none}
.moch-celda,.moch-detalle,.moch-lista,.moch-cola,.rad-lista{background:#efe4c4;border:2px solid #8a7650}
.moch-celda.rapida{background:#ead28c}
.moch-puesto .moch-celda{background:#d2c49c}
.moch-celda.sel{outline-color:#a83020}
.moch-receta{border-color:#c2ae80}.moch-receta.no{background:#dccda6}
.moch-progreso i,.rad-barra i{background:#a83020}
`,i=t=>{let n=document.createElement(`style`);n.textContent=r,document.body.append(n);let i=[],a=null,o=0,s=!1,c=()=>{a?.remove(),a=null},l=()=>{i.length=0,c()};return t.on(`termina`,l),{sello(e){return i.length>1?!1:(i.push(e),!0)},siempre(n){if(t.fase!==`jugando`)return l();let r=!!t.panel||!!t.sistemas.escenas?.activa||t.jugador.muerto||!!document.querySelector(`.hud-peligro > div, .jefe-barra:not([hidden])`)||!!t.sistemas.infectados?.acosan(14);if(a){if(r)return c();o+=n,!s&&o>.73&&(s=!0,t.sacudir(.16),e(async()=>{let{sonar:e}=await import(`./sonidos-BsDGWfIY.js`);return{sonar:e}},__vite__mapDeps([0,1,2]),import.meta.url).then(({sonar:e})=>{e.madera(1.4),e.metal(.5)})),o>2.7&&a.classList.add(`fuera`),o>3.15&&c()}else{if(!i.length||r)return;a=document.createElement(`div`),a.className=`sello`;let e=document.createElement(`small`),t=document.createElement(`em`);e.textContent=`MISIÓN`,t.textContent=`HECHO`,a.append(e,i.shift(),t),document.querySelector(`#interfaz`).append(a),o=0,s=!1}},reiniciar:l}};export{i as default};