import{a as ie,b as ne,c as ae,d as oe,e as se,f as ce,g as me,h as le}from"./chunk-J3THHIBD.js";import{A as pe,B as ue,C as ge,D as _e,w as de,z as P}from"./chunk-5ZF5H6HT.js";import{$a as m,Ba as w,Bc as S,C as A,Cb as V,Da as s,Db as v,Eb as y,Fb as $,Gb as r,Hb as k,Ib as b,Ja as F,Jb as L,Pa as u,Pb as D,Qa as _,Qb as K,Rb as Z,Sb as J,Ua as G,V as q,W as g,Y as T,Z as B,_ as M,ab as N,bb as R,bc as x,cb as H,ea as C,fa as j,hb as l,ib as i,jb as t,kb as d,mc as X,nc as Y,o as I,ob as f,pc as ee,rc as te,sb as h,ua as W,wb as U,wc as re,xb as z,yb as Q}from"./chunk-YBFKAYTE.js";var Se=["determinateSpinner"];function Ee(n,c){if(n&1&&(C(),i(0,"svg",11),d(1,"circle",12),t()),n&2){let e=h();m("viewBox",e._viewBox()),s(),v("stroke-dasharray",e._strokeCircumference(),"px")("stroke-dashoffset",e._strokeCircumference()/2,"px")("stroke-width",e._circleStrokeWidth(),"%"),m("r",e._circleRadius())}}var Me=new T("mat-progress-spinner-default-options",{providedIn:"root",factory:()=>({diameter:fe})}),fe=100,Ce=10,he=(()=>{class n{_elementRef=M(W);_noopAnimations;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor="primary";_determinateCircle;constructor(){let e=M(Me),o=de(),a=this._elementRef.nativeElement;this._noopAnimations=o==="di-disabled"&&!!e&&!e._forceAnimations,this.mode=a.nodeName.toLowerCase()==="mat-spinner"?"indeterminate":"determinate",!this._noopAnimations&&o==="reduced-motion"&&a.classList.add("mat-progress-spinner-reduced-motion"),e&&(e.color&&(this.color=this._defaultColor=e.color),e.diameter&&(this.diameter=e.diameter),e.strokeWidth&&(this.strokeWidth=e.strokeWidth))}mode;get value(){return this.mode==="determinate"?this._value:0}set value(e){this._value=Math.max(0,Math.min(100,e||0))}_value=0;get diameter(){return this._diameter}set diameter(e){this._diameter=e||0}_diameter=fe;get strokeWidth(){return this._strokeWidth??this.diameter/10}set strokeWidth(e){this._strokeWidth=e||0}_strokeWidth;_circleRadius(){return(this.diameter-Ce)/2}_viewBox(){let e=this._circleRadius()*2+this.strokeWidth;return`0 0 ${e} ${e}`}_strokeCircumference(){return 2*Math.PI*this._circleRadius()}_strokeDashOffset(){return this.mode==="determinate"?this._strokeCircumference()*(100-this._value)/100:null}_circleStrokeWidth(){return this.strokeWidth/this.diameter*100}static \u0275fac=function(o){return new(o||n)};static \u0275cmp=u({type:n,selectors:[["mat-progress-spinner"],["mat-spinner"]],viewQuery:function(o,a){if(o&1&&U(Se,5),o&2){let p;z(p=Q())&&(a._determinateCircle=p.first)}},hostAttrs:["role","progressbar","tabindex","-1",1,"mat-mdc-progress-spinner","mdc-circular-progress"],hostVars:18,hostBindings:function(o,a){o&2&&(m("aria-valuemin",0)("aria-valuemax",100)("aria-valuenow",a.mode==="determinate"?a.value:null)("mode",a.mode),$("mat-"+a.color),v("width",a.diameter,"px")("height",a.diameter,"px")("--mat-progress-spinner-size",a.diameter+"px")("--mat-progress-spinner-active-indicator-width",a.diameter+"px"),y("_mat-animation-noopable",a._noopAnimations)("mdc-circular-progress--indeterminate",a.mode==="indeterminate"))},inputs:{color:"color",mode:"mode",value:[2,"value","value",x],diameter:[2,"diameter","diameter",x],strokeWidth:[2,"strokeWidth","strokeWidth",x]},exportAs:["matProgressSpinner"],decls:14,vars:11,consts:[["circle",""],["determinateSpinner",""],["aria-hidden","true",1,"mdc-circular-progress__determinate-container"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__determinate-circle-graphic"],["cx","50%","cy","50%",1,"mdc-circular-progress__determinate-circle"],["aria-hidden","true",1,"mdc-circular-progress__indeterminate-container"],[1,"mdc-circular-progress__spinner-layer"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-left"],[3,"ngTemplateOutlet"],[1,"mdc-circular-progress__gap-patch"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-right"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__indeterminate-circle-graphic"],["cx","50%","cy","50%"]],template:function(o,a){if(o&1&&(G(0,Ee,2,8,"ng-template",null,0,J),i(2,"div",2,1),C(),i(4,"svg",3),d(5,"circle",4),t()(),j(),i(6,"div",5)(7,"div",6)(8,"div",7),f(9,8),t(),i(10,"div",9),f(11,8),t(),i(12,"div",10),f(13,8),t()()()),o&2){let p=V(1);s(4),m("viewBox",a._viewBox()),s(),v("stroke-dasharray",a._strokeCircumference(),"px")("stroke-dashoffset",a._strokeDashOffset(),"px")("stroke-width",a._circleStrokeWidth(),"%"),m("r",a._circleRadius()),s(4),l("ngTemplateOutlet",p),s(2),l("ngTemplateOutlet",p),s(2),l("ngTemplateOutlet",p)}},dependencies:[X],styles:[`.mat-mdc-progress-spinner {
  --mat-progress-spinner-animation-multiplier: 1;
  display: block;
  overflow: hidden;
  line-height: 0;
  position: relative;
  direction: ltr;
  transition: opacity 250ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-progress-spinner circle {
  stroke-width: var(--mat-progress-spinner-active-indicator-width, 4px);
}
.mat-mdc-progress-spinner._mat-animation-noopable, .mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__determinate-circle {
  transition: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-circle-graphic,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__spinner-layer,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container {
  animation: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container circle {
  stroke-dasharray: 0 !important;
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic,
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle {
    stroke: currentColor;
    stroke: CanvasText;
  }
}

.mat-progress-spinner-reduced-motion {
  --mat-progress-spinner-animation-multiplier: 1.25;
}

.mdc-circular-progress__determinate-container,
.mdc-circular-progress__indeterminate-circle-graphic,
.mdc-circular-progress__indeterminate-container,
.mdc-circular-progress__spinner-layer {
  position: absolute;
  width: 100%;
  height: 100%;
}

.mdc-circular-progress__determinate-container {
  transform: rotate(-90deg);
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__determinate-container {
  opacity: 0;
}

.mdc-circular-progress__indeterminate-container {
  font-size: 0;
  letter-spacing: 0;
  white-space: nowrap;
  opacity: 0;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__indeterminate-container {
  opacity: 1;
  animation: mdc-circular-progress-container-rotate calc(1568.2352941176ms * var(--mat-progress-spinner-animation-multiplier)) linear infinite;
}

.mdc-circular-progress__determinate-circle-graphic,
.mdc-circular-progress__indeterminate-circle-graphic {
  fill: transparent;
}

.mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
.mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
  stroke: var(--mat-progress-spinner-active-indicator-color, var(--mat-sys-primary));
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
    stroke: CanvasText;
  }
}

.mdc-circular-progress__determinate-circle {
  transition: stroke-dashoffset 500ms cubic-bezier(0, 0, 0.2, 1);
}

.mdc-circular-progress__gap-patch {
  position: absolute;
  top: 0;
  left: 47.5%;
  box-sizing: border-box;
  width: 5%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress__gap-patch .mdc-circular-progress__indeterminate-circle-graphic {
  left: -900%;
  width: 2000%;
  transform: rotate(180deg);
}
.mdc-circular-progress__circle-clipper .mdc-circular-progress__indeterminate-circle-graphic {
  width: 200%;
}
.mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  left: -100%;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-left .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-left-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-right-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

.mdc-circular-progress__circle-clipper {
  display: inline-flex;
  position: relative;
  width: 50%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress--indeterminate .mdc-circular-progress__spinner-layer {
  animation: mdc-circular-progress-spinner-layer-rotate calc(5332ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

@keyframes mdc-circular-progress-container-rotate {
  to {
    transform: rotate(360deg);
  }
}
@keyframes mdc-circular-progress-spinner-layer-rotate {
  12.5% {
    transform: rotate(135deg);
  }
  25% {
    transform: rotate(270deg);
  }
  37.5% {
    transform: rotate(405deg);
  }
  50% {
    transform: rotate(540deg);
  }
  62.5% {
    transform: rotate(675deg);
  }
  75% {
    transform: rotate(810deg);
  }
  87.5% {
    transform: rotate(945deg);
  }
  100% {
    transform: rotate(1080deg);
  }
}
@keyframes mdc-circular-progress-left-spin {
  from {
    transform: rotate(265deg);
  }
  50% {
    transform: rotate(130deg);
  }
  to {
    transform: rotate(265deg);
  }
}
@keyframes mdc-circular-progress-right-spin {
  from {
    transform: rotate(-265deg);
  }
  50% {
    transform: rotate(-130deg);
  }
  to {
    transform: rotate(-265deg);
  }
}
`],encapsulation:2,changeDetection:0})}return n})();var ve=(()=>{class n{static \u0275fac=function(o){return new(o||n)};static \u0275mod=_({type:n});static \u0275inj=g({imports:[S]})}return n})();var ye=(()=>{class n{get vertical(){return this._vertical}set vertical(e){this._vertical=P(e)}_vertical=!1;get inset(){return this._inset}set inset(e){this._inset=P(e)}_inset=!1;static \u0275fac=function(o){return new(o||n)};static \u0275cmp=u({type:n,selectors:[["mat-divider"]],hostAttrs:["role","separator",1,"mat-divider"],hostVars:7,hostBindings:function(o,a){o&2&&(m("aria-orientation",a.vertical?"vertical":"horizontal"),y("mat-divider-vertical",a.vertical)("mat-divider-horizontal",!a.vertical)("mat-divider-inset",a.inset))},inputs:{vertical:"vertical",inset:"inset"},decls:0,vars:0,template:function(o,a){},styles:[`.mat-divider {
  display: block;
  margin: 0;
  border-top-style: solid;
  border-top-color: var(--mat-divider-color, var(--mat-sys-outline-variant));
  border-top-width: var(--mat-divider-width, 1px);
}
.mat-divider.mat-divider-vertical {
  border-top: 0;
  border-right-style: solid;
  border-right-color: var(--mat-divider-color, var(--mat-sys-outline-variant));
  border-right-width: var(--mat-divider-width, 1px);
}
.mat-divider.mat-divider-inset {
  margin-left: 80px;
}
[dir=rtl] .mat-divider.mat-divider-inset {
  margin-left: auto;
  margin-right: 80px;
}
`],encapsulation:2,changeDetection:0})}return n})(),be=(()=>{class n{static \u0275fac=function(o){return new(o||n)};static \u0275mod=_({type:n});static \u0275inj=g({imports:[S]})}return n})();var E=class n{constructor(c){this.http=c}apiUrl="https://api.github.com/users";getUser(c){return this.http.get(`${this.apiUrl}/${c}`)}static \u0275fac=function(e){return new(e||n)(B(re))};static \u0275prov=q({token:n,factory:n.\u0275fac,providedIn:"root"})};function Pe(n,c){if(n&1&&(i(0,"mat-card",3)(1,"mat-card-header"),d(2,"img",4),i(3,"mat-card-title"),r(4),t(),i(5,"mat-card-subtitle"),r(6),t()(),i(7,"mat-card-content")(8,"p",5),r(9,"Desarrollador de Software en Accusys Technology"),t(),d(10,"mat-divider"),i(11,"ul",6)(12,"li")(13,"mat-icon"),r(14,"folder"),t(),r(15),t(),i(16,"li")(17,"mat-icon"),r(18,"group"),t(),r(19),t(),i(20,"li")(21,"mat-icon"),r(22,"calendar_today"),t(),r(23),D(24,"date"),t()()(),i(25,"mat-card-actions")(26,"a",7)(27,"mat-icon"),r(28,"open_in_new"),t(),r(29," Ver perfil en GitHub "),t()()(),i(30,"mat-card",8)(31,"mat-card-header")(32,"mat-icon",9),r(33,"extension"),t(),i(34,"mat-card-title"),r(35,"Mi juego propio: Numberdle"),t(),i(36,"mat-card-subtitle"),r(37,"Un Wordle, pero con n\xFAmeros"),t()(),i(38,"mat-card-content")(39,"p")(40,"strong"),r(41,"Numberdle"),t(),r(42," es una variante del cl\xE1sico "),i(43,"em"),r(44,"Wordle"),t(),r(45," en la que el objetivo no es adivinar una palabra, sino una secuencia de "),i(46,"strong"),r(47,"4 d\xEDgitos"),t(),r(48,". "),t(),i(49,"h3"),r(50,"C\xF3mo se juega"),t(),i(51,"ol")(52,"li"),r(53,"Ten\xE9s "),i(54,"strong"),r(55,"6 intentos"),t(),r(56," para adivinar la combinaci\xF3n secreta."),t(),i(57,"li"),r(58,"Cada intento consiste en ingresar 4 d\xEDgitos del 0 al 9."),t(),i(59,"li"),r(60," Al confirmar, cada celda se pinta seg\xFAn el resultado: "),i(61,"ul")(62,"li")(63,"strong"),r(64,"Verde"),t(),r(65,": el d\xEDgito es correcto y est\xE1 en la posici\xF3n correcta."),t(),i(66,"li")(67,"strong"),r(68,"Amarillo"),t(),r(69,": el d\xEDgito est\xE1 en el n\xFAmero, pero en otra posici\xF3n."),t(),i(70,"li")(71,"strong"),r(72,"Gris"),t(),r(73,": el d\xEDgito no est\xE1 en el n\xFAmero."),t()()(),i(74,"li"),r(75,"Gan\xE1s si acert\xE1s los 4 d\xEDgitos antes de quedarte sin intentos."),t()(),i(76,"h3"),r(77,"\xBFPor qu\xE9 este juego?"),t(),i(78,"p"),r(79," Quer\xEDa un desaf\xEDo que combine "),i(80,"strong"),r(81,"l\xF3gica matem\xE1tica"),t(),r(82," con la mec\xE1nica adictiva de Wordle. Los n\xFAmeros agregan un nivel extra: al ser solo 10 posibilidades por celda, hay que pensar combinatoria y descartar de forma estrat\xE9gica. "),t()()()),n&2){let e=c;s(2),l("src",e.avatar_url,w)("alt",e.login),s(2),k(e.name||e.login),s(2),b("@",e.login),s(9),b(" ",e.public_repos," repositorios p\xFAblicos "),s(4),L(" ",e.followers," seguidores \xB7 ",e.following," siguiendo "),s(4),b(" En GitHub desde ",Z(24,9,e.created_at,"longDate")," "),s(3),l("href",e.html_url,w)}}function Oe(n,c){if(n&1&&(i(0,"mat-card",1)(1,"mat-card-content")(2,"mat-icon"),r(3,"error_outline"),t(),i(4,"p"),r(5),t()()()),n&2){let e=h();s(5),k(e.errorMensaje)}}function Ie(n,c){n&1&&(i(0,"div",2),d(1,"mat-progress-spinner",10),i(2,"p"),r(3,"Cargando datos desde GitHub..."),t()())}var xe=class n{constructor(c){this.githubService=c}user$;errorMensaje="";username="nachomk";ngOnInit(){this.user$=this.githubService.getUser(this.username).pipe(A(c=>(console.error("Error al traer usuario de GitHub:",c),this.errorMensaje="No se pudo cargar la informaci\xF3n desde GitHub.",I(null))))}static \u0275fac=function(e){return new(e||n)(F(E))};static \u0275cmp=u({type:n,selectors:[["app-quien-soy"]],decls:5,vars:3,consts:[[1,"quien-soy"],[1,"quien-soy__error"],[1,"quien-soy__loader"],[1,"quien-soy__card"],["mat-card-avatar","",3,"src","alt"],[1,"quien-soy__bio"],[1,"quien-soy__info"],["mat-flat-button","","color","primary","target","_blank",3,"href"],[1,"quien-soy__juego"],["mat-card-avatar",""],["mode","indeterminate","diameter","60"]],template:function(e,o){if(e&1&&(i(0,"section",0),N(1,Pe,83,12),D(2,"async"),R(3,Oe,6,1,"mat-card",1)(4,Ie,4,0,"div",2),t()),e&2){let a;s(),H((a=K(2,1,o.user$))?1:o.errorMensaje?3:4,a)}},dependencies:[te,le,ie,se,me,ae,ce,oe,ne,ve,he,_e,ge,ue,pe,be,ye,Y,ee],styles:[".quien-soy[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;gap:2rem;padding:2rem 1rem;max-width:800px;margin:0 auto}.quien-soy__loader[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;gap:1rem;padding:3rem}.quien-soy__error[_ngcontent-%COMP%]{background-color:#ffebee}.quien-soy__card[_ngcontent-%COMP%], .quien-soy__juego[_ngcontent-%COMP%]{width:100%}.quien-soy__bio[_ngcontent-%COMP%]{font-style:italic;color:#000000b3;margin:1rem 0}.quien-soy__info[_ngcontent-%COMP%]{list-style:none;padding:0;margin:1rem 0 0;display:flex;flex-direction:column;gap:.75rem}.quien-soy__info[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem}.quien-soy__info[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:#0000008a}"]})};export{xe as QuienSoy};
