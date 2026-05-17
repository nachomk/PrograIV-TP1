import{a as ge}from"./chunk-HC5GCWNU.js";import{a as Y}from"./chunk-2ONRE6W7.js";import"./chunk-LUOQCLLS.js";import{a as re,b as ne,c as te,d as ae,f as ie,g as oe,h as se}from"./chunk-J3THHIBD.js";import{A as me,B as de,C as le,D as pe,w as ce}from"./chunk-5ZF5H6HT.js";import{$a as F,$b as y,Ba as $,Bc as ee,Da as i,Db as M,Eb as L,Fb as Z,Gb as m,Hb as T,Ia as N,Ib as v,Jb as E,Pa as f,Qa as V,V as z,W as I,Y as j,_ as c,a as O,ab as p,b as k,bc as A,ca as w,cb as g,d as S,da as R,fb as q,gb as U,hb as _,ib as o,jb as s,ka as B,kb as P,la as X,lb as b,lc as J,mb as h,nb as u,pb as G,rb as H,rc as K,s as C,sb as l,ua as D,vc as Q,wc as W}from"./chunk-YBFKAYTE.js";function Ce(r,n){r&1&&u(0,"div",2)}var Pe=new j("MAT_PROGRESS_BAR_DEFAULT_OPTIONS");var _e=(()=>{class r{_elementRef=c(D);_ngZone=c(X);_changeDetectorRef=c(y);_renderer=c(N);_cleanupTransitionEnd;constructor(){let e=ce(),t=c(Pe,{optional:!0});this._isNoopAnimation=e==="di-disabled",e==="reduced-motion"&&this._elementRef.nativeElement.classList.add("mat-progress-bar-reduced-motion"),t&&(t.color&&(this.color=this._defaultColor=t.color),this.mode=t.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor="primary";get value(){return this._value}set value(e){this._value=ue(e||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(e){this._bufferValue=ue(e||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new B;get mode(){return this._mode}set mode(e){this._mode=e,this._changeDetectorRef.markForCheck()}_mode="determinate";ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,"transitionend",this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode==="buffer"?this.bufferValue:100}%`}_isIndeterminate(){return this.mode==="indeterminate"||this.mode==="query"}_transitionendHandler=e=>{this.animationEnd.observers.length===0||!e.target||!e.target.classList.contains("mdc-linear-progress__primary-bar")||(this.mode==="determinate"||this.mode==="buffer")&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static \u0275fac=function(t){return new(t||r)};static \u0275cmp=f({type:r,selectors:[["mat-progress-bar"]],hostAttrs:["role","progressbar","aria-valuemin","0","aria-valuemax","100","tabindex","-1",1,"mat-mdc-progress-bar","mdc-linear-progress"],hostVars:10,hostBindings:function(t,a){t&2&&(F("aria-valuenow",a._isIndeterminate()?null:a.value)("mode",a.mode),Z("mat-"+a.color),L("_mat-animation-noopable",a._isNoopAnimation)("mdc-linear-progress--animation-ready",!a._isNoopAnimation)("mdc-linear-progress--indeterminate",a._isIndeterminate()))},inputs:{color:"color",value:[2,"value","value",A],bufferValue:[2,"bufferValue","bufferValue",A],mode:"mode"},outputs:{animationEnd:"animationEnd"},exportAs:["matProgressBar"],decls:7,vars:5,consts:[["aria-hidden","true",1,"mdc-linear-progress__buffer"],[1,"mdc-linear-progress__buffer-bar"],[1,"mdc-linear-progress__buffer-dots"],["aria-hidden","true",1,"mdc-linear-progress__bar","mdc-linear-progress__primary-bar"],[1,"mdc-linear-progress__bar-inner"],["aria-hidden","true",1,"mdc-linear-progress__bar","mdc-linear-progress__secondary-bar"]],template:function(t,a){t&1&&(b(0,"div",0),u(1,"div",1),p(2,Ce,1,0,"div",2),h(),b(3,"div",3),u(4,"span",4),h(),b(5,"div",5),u(6,"span",4),h()),t&2&&(i(),M("flex-basis",a._getBufferBarFlexBasis()),i(),g(a.mode==="buffer"?2:-1),i(),M("transform",a._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
  --mat-progress-bar-animation-multiplier: 1;
  display: block;
  text-align: start;
}
.mat-mdc-progress-bar[mode=query] {
  transform: scaleX(-1);
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-dots,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__secondary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__bar-inner.mdc-linear-progress__bar-inner {
  animation: none;
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-bar {
  transition: transform 1ms;
}

.mat-progress-bar-reduced-motion {
  --mat-progress-bar-animation-multiplier: 2;
}

.mdc-linear-progress {
  position: relative;
  width: 100%;
  transform: translateZ(0);
  outline: 1px solid transparent;
  overflow-x: hidden;
  transition: opacity 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: max(var(--mat-progress-bar-track-height, 4px), var(--mat-progress-bar-active-indicator-height, 4px));
}
@media (forced-colors: active) {
  .mdc-linear-progress {
    outline-color: CanvasText;
  }
}

.mdc-linear-progress__bar {
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  animation: none;
  transform-origin: top left;
  transition: transform 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: var(--mat-progress-bar-active-indicator-height, 4px);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__bar {
  transition: none;
}
[dir=rtl] .mdc-linear-progress__bar {
  right: 0;
  transform-origin: center right;
}

.mdc-linear-progress__bar-inner {
  display: inline-block;
  position: absolute;
  width: 100%;
  animation: none;
  border-top-style: solid;
  border-color: var(--mat-progress-bar-active-indicator-color, var(--mat-sys-primary));
  border-top-width: var(--mat-progress-bar-active-indicator-height, 4px);
}

.mdc-linear-progress__buffer {
  display: flex;
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  overflow: hidden;
  height: var(--mat-progress-bar-track-height, 4px);
  border-radius: var(--mat-progress-bar-track-shape, var(--mat-sys-corner-none));
}

.mdc-linear-progress__buffer-dots {
  background-image: radial-gradient(circle, var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant)) calc(var(--mat-progress-bar-track-height, 4px) / 2), transparent 0);
  background-repeat: repeat-x;
  background-size: calc(calc(var(--mat-progress-bar-track-height, 4px) / 2) * 5);
  background-position: left;
  flex: auto;
  transform: rotate(180deg);
  animation: mdc-linear-progress-buffering calc(250ms * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
@media (forced-colors: active) {
  .mdc-linear-progress__buffer-dots {
    background-color: ButtonBorder;
  }
}
[dir=rtl] .mdc-linear-progress__buffer-dots {
  animation: mdc-linear-progress-buffering-reverse calc(250ms * var(--mat-progress-bar-animation-multiplier)) infinite linear;
  transform: rotate(0);
}

.mdc-linear-progress__buffer-bar {
  flex: 0 1 100%;
  transition: flex-basis 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  background-color: var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant));
}

.mdc-linear-progress__primary-bar {
  transform: scaleX(0);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  left: -145.166611%;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation: mdc-linear-progress-primary-indeterminate-translate calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-primary-indeterminate-scale calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation-name: mdc-linear-progress-primary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  right: -145.166611%;
  left: auto;
}

.mdc-linear-progress__secondary-bar {
  display: none;
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  left: -54.888891%;
  display: block;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation: mdc-linear-progress-secondary-indeterminate-translate calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-secondary-indeterminate-scale calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation-name: mdc-linear-progress-secondary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  right: -54.888891%;
  left: auto;
}

@keyframes mdc-linear-progress-buffering {
  from {
    transform: rotate(180deg) translateX(calc(var(--mat-progress-bar-track-height, 4px) * -2.5));
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(83.67142%);
  }
  100% {
    transform: translateX(200.611057%);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-scale {
  0% {
    transform: scaleX(0.08);
  }
  36.65% {
    animation-timing-function: cubic-bezier(0.334731, 0.12482, 0.785844, 1);
    transform: scaleX(0.08);
  }
  69.15% {
    animation-timing-function: cubic-bezier(0.06, 0.11, 0.6, 1);
    transform: scaleX(0.661479);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(84.386165%);
  }
  100% {
    transform: translateX(160.277782%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-scale {
  0% {
    animation-timing-function: cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);
    transform: scaleX(0.08);
  }
  19.15% {
    animation-timing-function: cubic-bezier(0.152313, 0.196432, 0.648374, 1.004315);
    transform: scaleX(0.457104);
  }
  44.15% {
    animation-timing-function: cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);
    transform: scaleX(0.72796);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate-reverse {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(-83.67142%);
  }
  100% {
    transform: translateX(-200.611057%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate-reverse {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(-37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(-84.386165%);
  }
  100% {
    transform: translateX(-160.277782%);
  }
}
@keyframes mdc-linear-progress-buffering-reverse {
  from {
    transform: translateX(-10px);
  }
}
`],encapsulation:2,changeDetection:0})}return r})();function ue(r,n=0,e=100){return Math.max(n,Math.min(e,r))}var be=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=V({type:r});static \u0275inj=I({imports:[ee]})}return r})();var he={quizContestApiKey:"$2b$12$aEcdOmSdsj/BSQb4gBqSiOnocas8pglxnJROFeiwwixgmBXhSTzUG"};var d="/assets/trivia-imgs",ve={"00bdb3b9-4f43-44cd-9c72-2f516934bb0b":`${d}/mlkjr.jpg`,"01ef14a8-98a0-4132-ad69-a65aa96f3ce9":`${d}/stranger_things.jpg`,"02466c23-0570-4615-b376-bc601f2fdc96":`${d}/ajedrez.jpg`,"02fbce78-2f74-4b3b-a279-240f3709658c":`${d}/cristobal-colon.jpg`,"030cd32d-b661-4635-b3be-d821a19e916b":`${d}/mundial.jpg`,"05203c22-cb4f-4c0f-9a9b-62480176a968":`${d}/mosquito.jpg`,"0816b30f-7c9d-424a-bd6c-0f2da1546280":`${d}/lewis-hamilton.jpg`,"0962218d-fbc6-46f4-a55e-a1b155cf2739":`${d}/sahara.jpg`,"096eb562-b5df-40d3-b528-f4d283483e7d":`${d}/libro.jpg`,"09f2dfeb-e015-4732-b7d7-525bcad1a8b5":`${d}/aeropuerto.jpg`};var x=class r{http=c(W);baseUrl="https://api.quiz-contest.xyz/questions";headers=new Q({Authorization:he.quizContestApiKey});obtenerPreguntas(n=10,e=1){let t=`${this.baseUrl}?limit=${n}&page=${e}`;return this.http.get(t,{headers:this.headers}).pipe(C(a=>a.questions),C(a=>this.agregarImagenes(a)))}agregarImagenes(n){return n.map(e=>k(O({},e),{imageUrl:ve[e.id]}))}static \u0275fac=function(e){return new(e||r)};static \u0275prov=z({token:r,factory:r.\u0275fac,providedIn:"root"})};var Te=(r,n)=>n.texto;function Ee(r,n){r&1&&(o(0,"p"),m(1,"Cargando preguntas..."),s())}function Ae(r,n){if(r&1&&(o(0,"p",4),m(1),s()),r&2){let e=l();i(),T(e.error)}}function Oe(r,n){if(r&1&&(o(0,"p",5),m(1),s(),o(2,"p",6),m(3),s()),r&2){let e=l();i(),T(e.mensaje),i(2),E(" Puntaje: ",e.aciertos," / ",e.preguntas.length," ")}}function ke(r,n){if(r&1&&P(0,"img",10),r&2){let e=l(2);_("src",e.preguntaActual.imageUrl,$)("alt",e.preguntaActual.question)}}function Se(r,n){if(r&1){let e=G();o(0,"button",14),H("click",function(){let a=w(e).$implicit,xe=l(2);return R(xe.elegirOpcion(a))}),m(1),s()}if(r&2){let e=n.$implicit,t=l(2);_("ngClass",t.claseOpcion(e))("disabled",t.respondio),i(),v(" ",e.texto," ")}}function ze(r,n){if(r&1&&(o(0,"span",7),m(1),s(),P(2,"mat-progress-bar",8),o(3,"p",9),m(4),s(),p(5,ke,1,2,"img",10),o(6,"h2",11),m(7),s(),o(8,"div",12),q(9,Se,2,3,"button",13,Te),s()),r&2){let e=l();i(),v(" ",e.traducirCategoria(e.preguntaActual.category)," "),i(),_("value",e.progreso),i(2),E(" Pregunta ",e.indiceActual+1," de ",e.preguntas.length," "),i(),g(e.preguntaActual.imageUrl?5:-1),i(2),v(" ",e.preguntaActual.question," "),i(2),U(e.opciones)}}var Ie=10,ye=class r{trivia=c(x);puntajes=c(ge);supabase=c(Y);cdr=c(y);cargando=!0;error="";preguntas=[];indiceActual=0;opciones=[];aciertos=0;partidaTerminada=!1;respondio=!1;mensaje="";opcionSeleccionada=null;categoriasEs={history:"Historia",entertainment:"Entretenimiento","sports&leisure":"Deportes y ocio","science&nature":"Ciencia y naturaleza",geography:"Geograf\xEDa","arts&literature":"Arte y literatura"};ngOnInit(){this.cargarPreguntas()}partidaActiva(){return!this.partidaTerminada&&this.preguntas.length>0}get preguntaActual(){return this.preguntas[this.indiceActual]??null}get progreso(){return this.preguntas.length===0?0:this.indiceActual/this.preguntas.length*100}traducirCategoria(n){return this.categoriasEs[n]??n}cargarPreguntas(){this.cargando=!0,this.error="",this.trivia.obtenerPreguntas(Ie).subscribe({next:n=>{this.preguntas=n,this.indiceActual=0,this.aciertos=0,this.partidaTerminada=!1,this.armarOpciones(),this.cargando=!1,this.cdr.detectChanges()},error:()=>{this.error="No se pudieron cargar las preguntas. Revis\xE1 la API key o tu conexi\xF3n.",this.cargando=!1,this.cdr.detectChanges()}})}armarOpciones(){let n=this.preguntaActual;if(!n)return;let e=[{texto:n.correctAnswers,esCorrecta:!0},...n.incorrectAnswers.map(t=>({texto:t,esCorrecta:!1}))];this.opciones=this.mezclar(e),this.respondio=!1,this.opcionSeleccionada=null}elegirOpcion(n){this.partidaTerminada||this.respondio||(this.respondio=!0,this.opcionSeleccionada=n,n.esCorrecta&&this.aciertos++,setTimeout(()=>{this.indiceActual>=this.preguntas.length-1?this.finalizarPartida():(this.indiceActual++,this.armarOpciones(),this.cdr.detectChanges())},1800))}finalizarPartida(){return S(this,null,function*(){this.partidaTerminada=!0,this.mensaje=`Partida terminada. Acertaste ${this.aciertos} de ${this.preguntas.length}.`;let n=this.supabase.obtenerUsuarioActual();if(!n?.email){this.cdr.detectChanges();return}yield this.puntajes.guardar({email_usuario:n.email,juego:"preguntados",puntos:this.aciertos,tiempo_segundos:null}),this.cdr.detectChanges()})}mezclar(n){let e=[...n];for(let t=e.length-1;t>0;t--){let a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}claseOpcion(n){return this.respondio?n.esCorrecta?"preguntados__boton--correcta":this.opcionSeleccionada?.texto===n.texto?"preguntados__boton--incorrecta":"":""}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=f({type:r,selectors:[["app-preguntados"]],decls:14,vars:1,consts:[[1,"preguntados"],[1,"preguntados__card"],["mat-card-avatar",""],[1,"preguntados__content"],[1,"preguntados__error"],[1,"preguntados__mensaje"],[1,"preguntados__puntaje"],[1,"preguntados__categoria"],["mode","determinate",1,"preguntados__barra",3,"value"],[1,"preguntados__numero"],[1,"preguntados__imagen",3,"src","alt"],[1,"preguntados__pregunta"],[1,"preguntados__opciones"],["mat-stroked-button","",1,"preguntados__boton",3,"ngClass","disabled"],["mat-stroked-button","",1,"preguntados__boton",3,"click","ngClass","disabled"]],template:function(e,t){e&1&&(o(0,"section",0)(1,"mat-card",1)(2,"mat-card-header")(3,"mat-icon",2),m(4,"quiz"),s(),o(5,"mat-card-title"),m(6,"Preguntados"),s(),o(7,"mat-card-subtitle"),m(8,"Respond\xE9 y sum\xE1 aciertos"),s()(),o(9,"mat-card-content",3),p(10,Ee,2,0,"p")(11,Ae,2,1,"p",4)(12,Oe,4,3)(13,ze,11,6),s()()()),e&2&&(i(10),g(t.cargando?10:t.error?11:t.partidaTerminada?12:t.preguntaActual?13:-1))},dependencies:[K,J,se,re,oe,te,ie,ae,ne,de,me,pe,le,be,_e],styles:[".preguntados[_ngcontent-%COMP%]{max-width:720px;margin:0 auto;padding:1.5rem 1rem}.preguntados__card[_ngcontent-%COMP%]{border-radius:16px;box-shadow:0 8px 24px #00000026}.preguntados__content[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1.25rem;padding-top:.5rem}.preguntados__categoria[_ngcontent-%COMP%]{display:inline-block;align-self:flex-start;padding:.35rem .85rem;border-radius:999px;font-size:.8rem;font-weight:600;text-transform:uppercase;letter-spacing:.04em;background:#f0eef9;color:var(--color-primario)}.preguntados__barra[_ngcontent-%COMP%]{border-radius:4px;height:8px}.preguntados__numero[_ngcontent-%COMP%]{margin:0;font-size:.9rem;color:#00000080}.preguntados__pregunta[_ngcontent-%COMP%]{margin:0;font-size:1.35rem;line-height:1.45;color:var(--color-texto-oscuro)}.preguntados__opciones[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.75rem}.preguntados__boton[_ngcontent-%COMP%]{justify-content:flex-start;text-align:left;white-space:normal;height:auto;min-height:48px;padding:.85rem 1rem;border-radius:10px;font-size:.95rem;transition:background-color .2s ease,border-color .2s ease,color .2s ease}.preguntados__boton--correcta[_ngcontent-%COMP%]{background-color:#e8f5e9!important;border-color:#43a047!important;color:#2e7d32!important}.preguntados__boton--incorrecta[_ngcontent-%COMP%]{background-color:#ffebee!important;border-color:#e53935!important;color:#c62828!important}.preguntados__error[_ngcontent-%COMP%]{color:#c62828;text-align:center}.preguntados__mensaje[_ngcontent-%COMP%]{font-size:1.1rem;text-align:center;margin:0}.preguntados__puntaje[_ngcontent-%COMP%]{font-size:1.5rem;font-weight:700;text-align:center;color:var(--color-primario);margin:0}.preguntados__imagen[_ngcontent-%COMP%]{width:100%;max-height:240px;object-fit:contain;border-radius:12px;background:#f0f0f0;display:block;margin:0 auto}.preguntados__sin-imagen[_ngcontent-%COMP%]{font-size:.85rem;color:#00000073;text-align:center;margin:0}"]})};export{ye as Preguntados};
