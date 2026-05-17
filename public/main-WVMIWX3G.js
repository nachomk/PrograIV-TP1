import{q as at}from"./chunk-USM4G2HY.js";import{a as d}from"./chunk-BN6KZ3HD.js";import{a as G,b as J,c as K,d as W,e as X}from"./chunk-ZLD3ZQIO.js";import{$b as V,Ac as et,Bc as ot,Cb as z,Cc as nt,Db as U,Ea as c,Fa as k,Ga as A,Ob as Q,Q as y,Qa as T,Ra as S,Sa as D,U as s,Y as _,Ya as i,Z as w,Za as n,_a as p,ba as M,bc as H,d as m,db as R,dc as $,fb as I,fc as q,gb as g,ha as C,hb as N,ib as v,ic as Y,jb as B,kc as Z,lb as L,mb as P,na as E,sa as h,sb as O,tb as j,ub as r,wb as F,zc as tt}from"./chunk-OBV75G7V.js";var u=(t,l)=>m(null,null,function*(){let e=s(d),o=s(J);return(yield e.obtenerSesionActual())?.user?!0:(o.navigate(["/login"]),!1)});var rt=[{path:"",loadComponent:()=>import("./chunk-QRBY3635.js").then(t=>t.Home),pathMatch:"full"},{path:"login",loadComponent:()=>import("./chunk-HPRTY6BF.js").then(t=>t.Login)},{path:"registro",loadComponent:()=>import("./chunk-PE4CXAQ5.js").then(t=>t.Registro)},{path:"quien-soy",loadComponent:()=>import("./chunk-FYRXQAO6.js").then(t=>t.QuienSoy),canActivate:[u]},{path:"juegos",loadChildren:()=>import("./chunk-UD6GFGAF.js").then(t=>t.JuegosModule),canActivate:[u]},{path:"chat",loadComponent:()=>import("./chunk-D4SEL2QW.js").then(t=>t.Chat),canActivate:[u]},{path:"**",loadComponent:()=>import("./chunk-RIMHOLVT.js").then(t=>t.Error)}];var it={providers:[C(),X(rt),q()]};var pt=["*",[["mat-toolbar-row"]]],dt=["*","mat-toolbar-row"],ut=(()=>{class t{static \u0275fac=function(o){return new(o||t)};static \u0275dir=A({type:t,selectors:[["mat-toolbar-row"]],hostAttrs:[1,"mat-toolbar-row"],exportAs:["matToolbarRow"]})}return t})(),st=(()=>{class t{_elementRef=s(E);_platform=s(Z);_document=s(M);color;_toolbarRows;constructor(){}ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static \u0275fac=function(o){return new(o||t)};static \u0275cmp=c({type:t,selectors:[["mat-toolbar"]],contentQueries:function(o,a,ct){if(o&1&&B(ct,ut,5),o&2){let x;L(x=P())&&(a._toolbarRows=x)}},hostAttrs:[1,"mat-toolbar"],hostVars:6,hostBindings:function(o,a){o&2&&(j(a.color?"mat-"+a.color:""),O("mat-toolbar-multiple-rows",a._toolbarRows.length>0)("mat-toolbar-single-row",a._toolbarRows.length===0))},inputs:{color:"color"},exportAs:["matToolbar"],ngContentSelectors:dt,decls:2,vars:0,template:function(o,a){o&1&&(N(pt),v(0),v(1,1))},styles:[`.mat-toolbar {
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
`],encapsulation:2,changeDetection:0})}return t})();var mt=(()=>{class t{static \u0275fac=function(o){return new(o||t)};static \u0275mod=k({type:t});static \u0275inj=y({imports:[Y]})}return t})();function ht(t,l){if(t&1){let e=R();i(0,"a",5)(1,"mat-icon"),r(2,"chat"),n(),r(3," Chat "),n(),i(4,"span",6)(5,"mat-icon"),r(6,"account_circle"),n(),r(7),n(),i(8,"button",7),I("click",function(){_(e);let a=g();return w(a.cerrarSesion())}),i(9,"mat-icon"),r(10,"logout"),n(),r(11," Cerrar sesi\xF3n "),n()}if(t&2){let e=g();h(7),F(" ",(e.usuarioInfo==null?null:e.usuarioInfo.nombre)||l.user.email," ")}}function gt(t,l){t&1&&(i(0,"a",8),r(1," Iniciar Sesi\xF3n "),n(),i(2,"a",9),r(3," Registrarse "),n())}var f=class t{supabase=s(d);cdr=s(Q);sesion$=this.supabase.sesion$;usuarioInfo=null;ngOnInit(){return m(this,null,function*(){this.sesion$.subscribe(l=>m(this,null,function*(){if(l?.user?.email){let{data:e}=yield this.supabase.obtenerUsuarioPorEmail(l.user.email);this.usuarioInfo=e}else this.usuarioInfo=null;this.cdr.detectChanges()}))})}cerrarSesion(){return m(this,null,function*(){yield this.supabase.cerrarSesion()})}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=c({type:t,selectors:[["app-nav-bar"]],decls:14,vars:3,consts:[["color","primary",1,"nav-bar"],["routerLink","/",1,"nav-bar__brand"],[1,"nav-bar__spacer"],["mat-button","","routerLink","/"],["mat-button","","routerLink","/quien-soy","routerLinkActive","active"],["mat-button","","routerLink","/chat","routerLinkActive","active"],[1,"nav-bar__user"],["mat-stroked-button","",3,"click"],["mat-button","","routerLink","/login","routerLinkActive","active"],["mat-flat-button","","color","accent","routerLink","/registro","routerLinkActive","active"]],template:function(e,o){if(e&1&&(i(0,"mat-toolbar",0)(1,"a",1)(2,"mat-icon"),r(3,"sports_esports"),n(),i(4,"span"),r(5,"Sala de Juegos"),n()(),p(6,"span",2),i(7,"a",3),r(8,"Home"),n(),i(9,"a",4),r(10," Qui\xE9n Soy "),n(),T(11,ht,12,1),z(12,"async"),S(13,gt,4,0),n()),e&2){let a;h(11),D((a=U(12,1,o.sesion$))?11:13,a)}},dependencies:[H,K,W,mt,st,et,tt,nt,ot,V],styles:[".nav-bar[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;position:sticky;top:0;z-index:1000;box-shadow:0 2px 8px #0000004d}.nav-bar__brand[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;color:inherit;font-weight:600;font-size:1.25rem}.nav-bar__spacer[_ngcontent-%COMP%]{flex:1 1 auto}.active[_ngcontent-%COMP%]{background-color:#ffffff2e;font-weight:600}.nav-bar__user[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;margin-right:.5rem;font-size:.9rem;opacity:.9}"]})};var b=class t{title="Sala de Juegos";static \u0275fac=function(e){return new(e||t)};static \u0275cmp=c({type:t,selectors:[["app-root"]],decls:2,vars:0,template:function(e,o){e&1&&p(0,"app-nav-bar")(1,"router-outlet")},dependencies:[G,at,f],styles:[".main-content[_ngcontent-%COMP%]{min-height:calc(100vh - 70px);padding:0}"]})};$(b,it).catch(t=>console.error(t));
