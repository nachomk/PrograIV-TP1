import{q as at}from"./chunk-GB46GLPV.js";import{a as u}from"./chunk-2ONRE6W7.js";import{a as G,b as J,c as K,d as W,e as X}from"./chunk-LUOQCLLS.js";import{A as tt,B as et,C as ot,D as nt,c as Z}from"./chunk-5ZF5H6HT.js";import{$b as Q,Bc as Y,Da as h,Eb as O,Fb as j,Gb as a,Ib as F,Pa as c,Pb as z,Qa as k,Qb as U,Ra as A,W as y,_ as s,ab as T,bb as S,ca as _,cb as R,d as m,da as w,ha as C,ib as i,jb as n,kb as d,nc as V,oa as M,pb as D,rb as L,rc as H,sb as g,tb as I,ua as E,ub as v,uc as $,vb as N,xb as B,xc as q,yb as P}from"./chunk-YBFKAYTE.js";var p=(t,l)=>m(null,null,function*(){let e=s(u),o=s(J);return(yield e.obtenerSesionActual())?.user?!0:(o.navigate(["/login"]),!1)});var rt=[{path:"",loadComponent:()=>import("./chunk-UEK6QZ3T.js").then(t=>t.Home),pathMatch:"full"},{path:"login",loadComponent:()=>import("./chunk-RUNR4MK2.js").then(t=>t.Login)},{path:"registro",loadComponent:()=>import("./chunk-J6ZA2POI.js").then(t=>t.Registro)},{path:"quien-soy",loadComponent:()=>import("./chunk-R3O6G5ZR.js").then(t=>t.QuienSoy),canActivate:[p]},{path:"juegos",loadChildren:()=>import("./chunk-GTS4XSSP.js").then(t=>t.JuegosModule),canActivate:[p]},{path:"chat",loadComponent:()=>import("./chunk-UACO2G6Q.js").then(t=>t.Chat),canActivate:[p]},{path:"resultados",canActivate:[p],loadComponent:()=>import("./chunk-QU3KBUGR.js").then(t=>t.Resultados)},{path:"**",loadComponent:()=>import("./chunk-R4VEKEC7.js").then(t=>t.Error)}];var it={providers:[M(),X(rt),q()]};var pt=["*",[["mat-toolbar-row"]]],dt=["*","mat-toolbar-row"],ut=(()=>{class t{static \u0275fac=function(o){return new(o||t)};static \u0275dir=A({type:t,selectors:[["mat-toolbar-row"]],hostAttrs:[1,"mat-toolbar-row"],exportAs:["matToolbarRow"]})}return t})(),st=(()=>{class t{_elementRef=s(E);_platform=s(Z);_document=s(C);color;_toolbarRows;constructor(){}ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static \u0275fac=function(o){return new(o||t)};static \u0275cmp=c({type:t,selectors:[["mat-toolbar"]],contentQueries:function(o,r,ct){if(o&1&&N(ct,ut,5),o&2){let x;B(x=P())&&(r._toolbarRows=x)}},hostAttrs:[1,"mat-toolbar"],hostVars:6,hostBindings:function(o,r){o&2&&(j(r.color?"mat-"+r.color:""),O("mat-toolbar-multiple-rows",r._toolbarRows.length>0)("mat-toolbar-single-row",r._toolbarRows.length===0))},inputs:{color:"color"},exportAs:["matToolbar"],ngContentSelectors:dt,decls:2,vars:0,template:function(o,r){o&1&&(I(pt),v(0),v(1,1))},styles:[`.mat-toolbar {
  background: var(--mat-toolbar-container-background-color, var(--mat-sys-surface));
  color: var(--mat-toolbar-container-text-color, var(--mat-sys-on-surface));
}
.mat-toolbar, .mat-toolbar h1, .mat-toolbar h2, .mat-toolbar h3, .mat-toolbar h4, .mat-toolbar h5, .mat-toolbar h6 {
  font-family: var(--mat-toolbar-title-text-font, var(--mat-sys-title-large-font));
  font-size: var(--mat-toolbar-title-text-size, var(--mat-sys-title-large-size));
  line-height: var(--mat-toolbar-title-text-line-height, var(--mat-sys-title-large-line-height));
  font-weight: var(--mat-toolbar-title-text-weight, var(--mat-sys-title-large-weight));
  letter-spacing: var(--mat-toolbar-title-text-tracking, var(--mat-sys-title-large-tracking));
  margin: 0;
}
@media (forced-colors: active) {
  .mat-toolbar {
    outline: solid 1px;
  }
}
.mat-toolbar .mat-form-field-underline,
.mat-toolbar .mat-form-field-ripple,
.mat-toolbar .mat-focused .mat-form-field-ripple {
  background-color: currentColor;
}
.mat-toolbar .mat-form-field-label,
.mat-toolbar .mat-focused .mat-form-field-label,
.mat-toolbar .mat-select-value,
.mat-toolbar .mat-select-arrow,
.mat-toolbar .mat-form-field.mat-focused .mat-select-arrow {
  color: inherit;
}
.mat-toolbar .mat-input-element {
  caret-color: currentColor;
}
.mat-toolbar .mat-mdc-button-base.mat-mdc-button-base.mat-unthemed {
  --mat-button-text-label-text-color: var(--mat-toolbar-container-text-color, var(--mat-sys-on-surface));
  --mat-button-outlined-label-text-color: var(--mat-toolbar-container-text-color, var(--mat-sys-on-surface));
}

.mat-toolbar-row, .mat-toolbar-single-row {
  display: flex;
  box-sizing: border-box;
  padding: 0 16px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  white-space: nowrap;
  height: var(--mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-row, .mat-toolbar-single-row {
    height: var(--mat-toolbar-mobile-height, 56px);
  }
}

.mat-toolbar-multiple-rows {
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  width: 100%;
  min-height: var(--mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-multiple-rows {
    min-height: var(--mat-toolbar-mobile-height, 56px);
  }
}
`],encapsulation:2,changeDetection:0})}return t})();var mt=(()=>{class t{static \u0275fac=function(o){return new(o||t)};static \u0275mod=k({type:t});static \u0275inj=y({imports:[Y]})}return t})();function ht(t,l){if(t&1){let e=D();i(0,"a",5)(1,"mat-icon"),a(2,"chat"),n(),a(3," Chat "),n(),i(4,"a",6)(5,"mat-icon"),a(6,"leaderboard"),n(),a(7," Puntajes "),n(),i(8,"span",7)(9,"mat-icon"),a(10,"account_circle"),n(),a(11),n(),i(12,"button",8),L("click",function(){_(e);let r=g();return w(r.cerrarSesion())}),i(13,"mat-icon"),a(14,"logout"),n(),a(15," Cerrar sesi\xF3n "),n()}if(t&2){let e=g();h(11),F(" ",(e.usuarioInfo==null?null:e.usuarioInfo.nombre)||l.user.email," ")}}function gt(t,l){t&1&&(i(0,"a",9),a(1," Iniciar Sesi\xF3n "),n(),i(2,"a",10),a(3," Registrarse "),n())}var f=class t{supabase=s(u);cdr=s(Q);sesion$=this.supabase.sesion$;usuarioInfo=null;ngOnInit(){return m(this,null,function*(){this.sesion$.subscribe(l=>m(this,null,function*(){if(l?.user?.email){let{data:e}=yield this.supabase.obtenerUsuarioPorEmail(l.user.email);this.usuarioInfo=e}else this.usuarioInfo=null;this.cdr.detectChanges()}))})}cerrarSesion(){return m(this,null,function*(){yield this.supabase.cerrarSesion()})}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=c({type:t,selectors:[["app-nav-bar"]],decls:14,vars:3,consts:[["color","primary",1,"nav-bar"],["routerLink","/",1,"nav-bar__brand"],[1,"nav-bar__spacer"],["mat-button","","routerLink","/"],["mat-button","","routerLink","/quien-soy","routerLinkActive","active"],["mat-button","","routerLink","/chat","routerLinkActive","active"],["mat-button","","routerLink","/resultados","routerLinkActive","active"],[1,"nav-bar__user"],["mat-stroked-button","",3,"click"],["mat-button","","routerLink","/login","routerLinkActive","active"],["mat-flat-button","","color","accent","routerLink","/registro","routerLinkActive","active"]],template:function(e,o){if(e&1&&(i(0,"mat-toolbar",0)(1,"a",1)(2,"mat-icon"),a(3,"sports_esports"),n(),i(4,"span"),a(5,"Sala de Juegos"),n()(),d(6,"span",2),i(7,"a",3),a(8,"Home"),n(),i(9,"a",4),a(10," Qui\xE9n Soy "),n(),T(11,ht,16,1),z(12,"async"),S(13,gt,4,0),n()),e&2){let r;h(11),R((r=U(12,1,o.sesion$))?11:13,r)}},dependencies:[H,K,W,mt,st,et,tt,nt,ot,V],styles:[".nav-bar[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;position:sticky;top:0;z-index:1000;box-shadow:0 2px 8px #0000004d}.nav-bar__brand[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;color:inherit;font-weight:600;font-size:1.25rem}.nav-bar__spacer[_ngcontent-%COMP%]{flex:1 1 auto}.active[_ngcontent-%COMP%]{background-color:#ffffff2e;font-weight:600}.nav-bar__user[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;margin-right:.5rem;font-size:.9rem;opacity:.9}"]})};var b=class t{title="Sala de Juegos";static \u0275fac=function(e){return new(e||t)};static \u0275cmp=c({type:t,selectors:[["app-root"]],decls:2,vars:0,template:function(e,o){e&1&&d(0,"app-nav-bar")(1,"router-outlet")},dependencies:[G,at,f],styles:[".main-content[_ngcontent-%COMP%]{min-height:calc(100vh - 70px);padding:0}"]})};$(b,it).catch(t=>console.error(t));
