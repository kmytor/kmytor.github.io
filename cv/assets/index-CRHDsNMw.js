(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
* @vue/shared v3.5.27
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Id(i){const e=Object.create(null);for(const t of i.split(","))e[t]=1;return t=>t in e}const Ft={},Jo=[],gr=()=>{},K_=()=>!1,Ru=i=>i.charCodeAt(0)===111&&i.charCodeAt(1)===110&&(i.charCodeAt(2)>122||i.charCodeAt(2)<97),Ud=i=>i.startsWith("onUpdate:"),Bn=Object.assign,Nd=(i,e)=>{const t=i.indexOf(e);t>-1&&i.splice(t,1)},fv=Object.prototype.hasOwnProperty,Et=(i,e)=>fv.call(i,e),it=Array.isArray,Qo=i=>Pu(i)==="[object Map]",Z_=i=>Pu(i)==="[object Set]",ot=i=>typeof i=="function",on=i=>typeof i=="string",Ds=i=>typeof i=="symbol",Ht=i=>i!==null&&typeof i=="object",J_=i=>(Ht(i)||ot(i))&&ot(i.then)&&ot(i.catch),Q_=Object.prototype.toString,Pu=i=>Q_.call(i),hv=i=>Pu(i).slice(8,-1),eg=i=>Pu(i)==="[object Object]",Fd=i=>on(i)&&i!=="NaN"&&i[0]!=="-"&&""+parseInt(i,10)===i,Qa=Id(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Du=i=>{const e=Object.create(null);return(t=>e[t]||(e[t]=i(t)))},dv=/-\w/g,Es=Du(i=>i.replace(dv,e=>e.slice(1).toUpperCase())),pv=/\B([A-Z])/g,mo=Du(i=>i.replace(pv,"-$1").toLowerCase()),tg=Du(i=>i.charAt(0).toUpperCase()+i.slice(1)),ju=Du(i=>i?`on${tg(i)}`:""),vs=(i,e)=>!Object.is(i,e),Nc=(i,...e)=>{for(let t=0;t<i.length;t++)i[t](...e)},ng=(i,e,t,n=!1)=>{Object.defineProperty(i,e,{configurable:!0,enumerable:!1,writable:n,value:t})},Od=i=>{const e=parseFloat(i);return isNaN(e)?i:e};let Fp;const Lu=()=>Fp||(Fp=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Ol(i){if(it(i)){const e={};for(let t=0;t<i.length;t++){const n=i[t],r=on(n)?xv(n):Ol(n);if(r)for(const s in r)e[s]=r[s]}return e}else if(on(i)||Ht(i))return i}const mv=/;(?![^(]*\))/g,_v=/:([^]+)/,gv=/\/\*[^]*?\*\//g;function xv(i){const e={};return i.replace(gv,"").split(mv).forEach(t=>{if(t){const n=t.split(_v);n.length>1&&(e[n[0].trim()]=n[1].trim())}}),e}function Wi(i){let e="";if(on(i))e=i;else if(it(i))for(let t=0;t<i.length;t++){const n=Wi(i[t]);n&&(e+=n+" ")}else if(Ht(i))for(const t in i)i[t]&&(e+=t+" ");return e.trim()}const vv="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Sv=Id(vv);function ig(i){return!!i||i===""}const rg=i=>!!(i&&i.__v_isRef===!0),dn=i=>on(i)?i:i==null?"":it(i)||Ht(i)&&(i.toString===Q_||!ot(i.toString))?rg(i)?dn(i.value):JSON.stringify(i,sg,2):String(i),sg=(i,e)=>rg(e)?sg(i,e.value):Qo(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[n,r],s)=>(t[Ku(n,s)+" =>"]=r,t),{})}:Z_(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>Ku(t))}:Ds(e)?Ku(e):Ht(e)&&!it(e)&&!eg(e)?String(e):e,Ku=(i,e="")=>{var t;return Ds(i)?`Symbol(${(t=i.description)!=null?t:e})`:i};/**
* @vue/reactivity v3.5.27
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let ri;class yv{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=ri,!e&&ri&&(this.index=(ri.scopes||(ri.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){const t=ri;try{return ri=this,e()}finally{ri=t}}}on(){++this._on===1&&(this.prevScope=ri,ri=this)}off(){this._on>0&&--this._on===0&&(ri=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}}function Mv(){return ri}let kt;const Zu=new WeakSet;class og{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,ri&&ri.active&&ri.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Zu.has(this)&&(Zu.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||lg(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Op(this),cg(this);const e=kt,t=tr;kt=this,tr=!0;try{return this.fn()}finally{ug(this),kt=e,tr=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)zd(e);this.deps=this.depsTail=void 0,Op(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Zu.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){nh(this)&&this.run()}get dirty(){return nh(this)}}let ag=0,el,tl;function lg(i,e=!1){if(i.flags|=8,e){i.next=tl,tl=i;return}i.next=el,el=i}function Bd(){ag++}function kd(){if(--ag>0)return;if(tl){let e=tl;for(tl=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let i;for(;el;){let e=el;for(el=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(n){i||(i=n)}e=t}}if(i)throw i}function cg(i){for(let e=i.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function ug(i){let e,t=i.depsTail,n=t;for(;n;){const r=n.prevDep;n.version===-1?(n===t&&(t=r),zd(n),bv(n)):e=n,n.dep.activeLink=n.prevActiveLink,n.prevActiveLink=void 0,n=r}i.deps=e,i.depsTail=t}function nh(i){for(let e=i.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(fg(e.dep.computed)||e.dep.version!==e.version))return!0;return!!i._dirty}function fg(i){if(i.flags&4&&!(i.flags&16)||(i.flags&=-17,i.globalVersion===vl)||(i.globalVersion=vl,!i.isSSR&&i.flags&128&&(!i.deps&&!i._dirty||!nh(i))))return;i.flags|=2;const e=i.dep,t=kt,n=tr;kt=i,tr=!0;try{cg(i);const r=i.fn(i._value);(e.version===0||vs(r,i._value))&&(i.flags|=128,i._value=r,e.version++)}catch(r){throw e.version++,r}finally{kt=t,tr=n,ug(i),i.flags&=-3}}function zd(i,e=!1){const{dep:t,prevSub:n,nextSub:r}=i;if(n&&(n.nextSub=r,i.prevSub=void 0),r&&(r.prevSub=n,i.nextSub=void 0),t.subs===i&&(t.subs=n,!n&&t.computed)){t.computed.flags&=-5;for(let s=t.computed.deps;s;s=s.nextDep)zd(s,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function bv(i){const{prevDep:e,nextDep:t}=i;e&&(e.nextDep=t,i.prevDep=void 0),t&&(t.prevDep=e,i.nextDep=void 0)}let tr=!0;const hg=[];function Wr(){hg.push(tr),tr=!1}function Xr(){const i=hg.pop();tr=i===void 0?!0:i}function Op(i){const{cleanup:e}=i;if(i.cleanup=void 0,e){const t=kt;kt=void 0;try{e()}finally{kt=t}}}let vl=0;class Ev{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Vd{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!kt||!tr||kt===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==kt)t=this.activeLink=new Ev(kt,this),kt.deps?(t.prevDep=kt.depsTail,kt.depsTail.nextDep=t,kt.depsTail=t):kt.deps=kt.depsTail=t,dg(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const n=t.nextDep;n.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=n),t.prevDep=kt.depsTail,t.nextDep=void 0,kt.depsTail.nextDep=t,kt.depsTail=t,kt.deps===t&&(kt.deps=n)}return t}trigger(e){this.version++,vl++,this.notify(e)}notify(e){Bd();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{kd()}}}function dg(i){if(i.dep.sc++,i.sub.flags&4){const e=i.dep.computed;if(e&&!i.dep.subs){e.flags|=20;for(let n=e.deps;n;n=n.nextDep)dg(n)}const t=i.dep.subs;t!==i&&(i.prevSub=t,t&&(t.nextSub=i)),i.dep.subs=i}}const ih=new WeakMap,eo=Symbol(""),rh=Symbol(""),Sl=Symbol("");function Pn(i,e,t){if(tr&&kt){let n=ih.get(i);n||ih.set(i,n=new Map);let r=n.get(t);r||(n.set(t,r=new Vd),r.map=n,r.key=t),r.track()}}function Nr(i,e,t,n,r,s){const o=ih.get(i);if(!o){vl++;return}const a=l=>{l&&l.trigger()};if(Bd(),e==="clear")o.forEach(a);else{const l=it(i),c=l&&Fd(t);if(l&&t==="length"){const u=Number(n);o.forEach((f,d)=>{(d==="length"||d===Sl||!Ds(d)&&d>=u)&&a(f)})}else switch((t!==void 0||o.has(void 0))&&a(o.get(t)),c&&a(o.get(Sl)),e){case"add":l?c&&a(o.get("length")):(a(o.get(eo)),Qo(i)&&a(o.get(rh)));break;case"delete":l||(a(o.get(eo)),Qo(i)&&a(o.get(rh)));break;case"set":Qo(i)&&a(o.get(eo));break}}kd()}function yo(i){const e=bt(i);return e===i?e:(Pn(e,"iterate",Sl),Xi(i)?e:e.map(nr))}function Iu(i){return Pn(i=bt(i),"iterate",Sl),i}function as(i,e){return Yr(i)?fa(to(i)?nr(e):e):nr(e)}const Tv={__proto__:null,[Symbol.iterator](){return Ju(this,Symbol.iterator,i=>as(this,i))},concat(...i){return yo(this).concat(...i.map(e=>it(e)?yo(e):e))},entries(){return Ju(this,"entries",i=>(i[1]=as(this,i[1]),i))},every(i,e){return Ar(this,"every",i,e,void 0,arguments)},filter(i,e){return Ar(this,"filter",i,e,t=>t.map(n=>as(this,n)),arguments)},find(i,e){return Ar(this,"find",i,e,t=>as(this,t),arguments)},findIndex(i,e){return Ar(this,"findIndex",i,e,void 0,arguments)},findLast(i,e){return Ar(this,"findLast",i,e,t=>as(this,t),arguments)},findLastIndex(i,e){return Ar(this,"findLastIndex",i,e,void 0,arguments)},forEach(i,e){return Ar(this,"forEach",i,e,void 0,arguments)},includes(...i){return Qu(this,"includes",i)},indexOf(...i){return Qu(this,"indexOf",i)},join(i){return yo(this).join(i)},lastIndexOf(...i){return Qu(this,"lastIndexOf",i)},map(i,e){return Ar(this,"map",i,e,void 0,arguments)},pop(){return wa(this,"pop")},push(...i){return wa(this,"push",i)},reduce(i,...e){return Bp(this,"reduce",i,e)},reduceRight(i,...e){return Bp(this,"reduceRight",i,e)},shift(){return wa(this,"shift")},some(i,e){return Ar(this,"some",i,e,void 0,arguments)},splice(...i){return wa(this,"splice",i)},toReversed(){return yo(this).toReversed()},toSorted(i){return yo(this).toSorted(i)},toSpliced(...i){return yo(this).toSpliced(...i)},unshift(...i){return wa(this,"unshift",i)},values(){return Ju(this,"values",i=>as(this,i))}};function Ju(i,e,t){const n=Iu(i),r=n[e]();return n!==i&&!Xi(i)&&(r._next=r.next,r.next=()=>{const s=r._next();return s.done||(s.value=t(s.value)),s}),r}const Av=Array.prototype;function Ar(i,e,t,n,r,s){const o=Iu(i),a=o!==i&&!Xi(i),l=o[e];if(l!==Av[e]){const f=l.apply(i,s);return a?nr(f):f}let c=t;o!==i&&(a?c=function(f,d){return t.call(this,as(i,f),d,i)}:t.length>2&&(c=function(f,d){return t.call(this,f,d,i)}));const u=l.call(o,c,n);return a&&r?r(u):u}function Bp(i,e,t,n){const r=Iu(i);let s=t;return r!==i&&(Xi(i)?t.length>3&&(s=function(o,a,l){return t.call(this,o,a,l,i)}):s=function(o,a,l){return t.call(this,o,as(i,a),l,i)}),r[e](s,...n)}function Qu(i,e,t){const n=bt(i);Pn(n,"iterate",Sl);const r=n[e](...t);return(r===-1||r===!1)&&Xd(t[0])?(t[0]=bt(t[0]),n[e](...t)):r}function wa(i,e,t=[]){Wr(),Bd();const n=bt(i)[e].apply(i,t);return kd(),Xr(),n}const wv=Id("__proto__,__v_isRef,__isVue"),pg=new Set(Object.getOwnPropertyNames(Symbol).filter(i=>i!=="arguments"&&i!=="caller").map(i=>Symbol[i]).filter(Ds));function Cv(i){Ds(i)||(i=String(i));const e=bt(this);return Pn(e,"has",i),e.hasOwnProperty(i)}class mg{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t==="__v_skip")return e.__v_skip;const r=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!r;if(t==="__v_isReadonly")return r;if(t==="__v_isShallow")return s;if(t==="__v_raw")return n===(r?s?Bv:vg:s?xg:gg).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;const o=it(e);if(!r){let l;if(o&&(l=Tv[t]))return l;if(t==="hasOwnProperty")return Cv}const a=Reflect.get(e,t,Un(e)?e:n);if((Ds(t)?pg.has(t):wv(t))||(r||Pn(e,"get",t),s))return a;if(Un(a)){const l=o&&Fd(t)?a:a.value;return r&&Ht(l)?oh(l):l}return Ht(a)?r?oh(a):Gd(a):a}}class _g extends mg{constructor(e=!1){super(!1,e)}set(e,t,n,r){let s=e[t];const o=it(e)&&Fd(t);if(!this._isShallow){const c=Yr(s);if(!Xi(n)&&!Yr(n)&&(s=bt(s),n=bt(n)),!o&&Un(s)&&!Un(n))return c||(s.value=n),!0}const a=o?Number(t)<e.length:Et(e,t),l=Reflect.set(e,t,n,Un(e)?e:r);return e===bt(r)&&(a?vs(n,s)&&Nr(e,"set",t,n):Nr(e,"add",t,n)),l}deleteProperty(e,t){const n=Et(e,t);e[t];const r=Reflect.deleteProperty(e,t);return r&&n&&Nr(e,"delete",t,void 0),r}has(e,t){const n=Reflect.has(e,t);return(!Ds(t)||!pg.has(t))&&Pn(e,"has",t),n}ownKeys(e){return Pn(e,"iterate",it(e)?"length":eo),Reflect.ownKeys(e)}}class Rv extends mg{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const Pv=new _g,Dv=new Rv,Lv=new _g(!0);const sh=i=>i,Wl=i=>Reflect.getPrototypeOf(i);function Iv(i,e,t){return function(...n){const r=this.__v_raw,s=bt(r),o=Qo(s),a=i==="entries"||i===Symbol.iterator&&o,l=i==="keys"&&o,c=r[i](...n),u=t?sh:e?fa:nr;return!e&&Pn(s,"iterate",l?rh:eo),Bn(Object.create(c),{next(){const{value:f,done:d}=c.next();return d?{value:f,done:d}:{value:a?[u(f[0]),u(f[1])]:u(f),done:d}}})}}function Xl(i){return function(...e){return i==="delete"?!1:i==="clear"?void 0:this}}function Uv(i,e){const t={get(r){const s=this.__v_raw,o=bt(s),a=bt(r);i||(vs(r,a)&&Pn(o,"get",r),Pn(o,"get",a));const{has:l}=Wl(o),c=e?sh:i?fa:nr;if(l.call(o,r))return c(s.get(r));if(l.call(o,a))return c(s.get(a));s!==o&&s.get(r)},get size(){const r=this.__v_raw;return!i&&Pn(bt(r),"iterate",eo),r.size},has(r){const s=this.__v_raw,o=bt(s),a=bt(r);return i||(vs(r,a)&&Pn(o,"has",r),Pn(o,"has",a)),r===a?s.has(r):s.has(r)||s.has(a)},forEach(r,s){const o=this,a=o.__v_raw,l=bt(a),c=e?sh:i?fa:nr;return!i&&Pn(l,"iterate",eo),a.forEach((u,f)=>r.call(s,c(u),c(f),o))}};return Bn(t,i?{add:Xl("add"),set:Xl("set"),delete:Xl("delete"),clear:Xl("clear")}:{add(r){!e&&!Xi(r)&&!Yr(r)&&(r=bt(r));const s=bt(this);return Wl(s).has.call(s,r)||(s.add(r),Nr(s,"add",r,r)),this},set(r,s){!e&&!Xi(s)&&!Yr(s)&&(s=bt(s));const o=bt(this),{has:a,get:l}=Wl(o);let c=a.call(o,r);c||(r=bt(r),c=a.call(o,r));const u=l.call(o,r);return o.set(r,s),c?vs(s,u)&&Nr(o,"set",r,s):Nr(o,"add",r,s),this},delete(r){const s=bt(this),{has:o,get:a}=Wl(s);let l=o.call(s,r);l||(r=bt(r),l=o.call(s,r)),a&&a.call(s,r);const c=s.delete(r);return l&&Nr(s,"delete",r,void 0),c},clear(){const r=bt(this),s=r.size!==0,o=r.clear();return s&&Nr(r,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(r=>{t[r]=Iv(r,i,e)}),t}function Hd(i,e){const t=Uv(i,e);return(n,r,s)=>r==="__v_isReactive"?!i:r==="__v_isReadonly"?i:r==="__v_raw"?n:Reflect.get(Et(t,r)&&r in n?t:n,r,s)}const Nv={get:Hd(!1,!1)},Fv={get:Hd(!1,!0)},Ov={get:Hd(!0,!1)};const gg=new WeakMap,xg=new WeakMap,vg=new WeakMap,Bv=new WeakMap;function kv(i){switch(i){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function zv(i){return i.__v_skip||!Object.isExtensible(i)?0:kv(hv(i))}function Gd(i){return Yr(i)?i:Wd(i,!1,Pv,Nv,gg)}function Vv(i){return Wd(i,!1,Lv,Fv,xg)}function oh(i){return Wd(i,!0,Dv,Ov,vg)}function Wd(i,e,t,n,r){if(!Ht(i)||i.__v_raw&&!(e&&i.__v_isReactive))return i;const s=zv(i);if(s===0)return i;const o=r.get(i);if(o)return o;const a=new Proxy(i,s===2?n:t);return r.set(i,a),a}function to(i){return Yr(i)?to(i.__v_raw):!!(i&&i.__v_isReactive)}function Yr(i){return!!(i&&i.__v_isReadonly)}function Xi(i){return!!(i&&i.__v_isShallow)}function Xd(i){return i?!!i.__v_raw:!1}function bt(i){const e=i&&i.__v_raw;return e?bt(e):i}function Hv(i){return!Et(i,"__v_skip")&&Object.isExtensible(i)&&ng(i,"__v_skip",!0),i}const nr=i=>Ht(i)?Gd(i):i,fa=i=>Ht(i)?oh(i):i;function Un(i){return i?i.__v_isRef===!0:!1}function oi(i){return Gv(i,!1)}function Gv(i,e){return Un(i)?i:new Wv(i,e)}class Wv{constructor(e,t){this.dep=new Vd,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:bt(e),this._value=t?e:nr(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,n=this.__v_isShallow||Xi(e)||Yr(e);e=n?e:bt(e),vs(e,t)&&(this._rawValue=e,this._value=n?e:nr(e),this.dep.trigger())}}function Sg(i){return Un(i)?i.value:i}const Xv={get:(i,e,t)=>e==="__v_raw"?i:Sg(Reflect.get(i,e,t)),set:(i,e,t,n)=>{const r=i[e];return Un(r)&&!Un(t)?(r.value=t,!0):Reflect.set(i,e,t,n)}};function yg(i){return to(i)?i:new Proxy(i,Xv)}class Yv{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Vd(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=vl-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&kt!==this)return lg(this,!0),!0}get value(){const e=this.dep.track();return fg(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function qv(i,e,t=!1){let n,r;return ot(i)?n=i:(n=i.get,r=i.set),new Yv(n,r,t)}const Yl={},nu=new WeakMap;let Ws;function $v(i,e=!1,t=Ws){if(t){let n=nu.get(t);n||nu.set(t,n=[]),n.push(i)}}function jv(i,e,t=Ft){const{immediate:n,deep:r,once:s,scheduler:o,augmentJob:a,call:l}=t,c=S=>r?S:Xi(S)||r===!1||r===0?Fr(S,1):Fr(S);let u,f,d,h,g=!1,_=!1;if(Un(i)?(f=()=>i.value,g=Xi(i)):to(i)?(f=()=>c(i),g=!0):it(i)?(_=!0,g=i.some(S=>to(S)||Xi(S)),f=()=>i.map(S=>{if(Un(S))return S.value;if(to(S))return c(S);if(ot(S))return l?l(S,2):S()})):ot(i)?e?f=l?()=>l(i,2):i:f=()=>{if(d){Wr();try{d()}finally{Xr()}}const S=Ws;Ws=u;try{return l?l(i,3,[h]):i(h)}finally{Ws=S}}:f=gr,e&&r){const S=f,b=r===!0?1/0:r;f=()=>Fr(S(),b)}const m=Mv(),p=()=>{u.stop(),m&&m.active&&Nd(m.effects,u)};if(s&&e){const S=e;e=(...b)=>{S(...b),p()}}let y=_?new Array(i.length).fill(Yl):Yl;const E=S=>{if(!(!(u.flags&1)||!u.dirty&&!S))if(e){const b=u.run();if(r||g||(_?b.some((C,w)=>vs(C,y[w])):vs(b,y))){d&&d();const C=Ws;Ws=u;try{const w=[b,y===Yl?void 0:_&&y[0]===Yl?[]:y,h];y=b,l?l(e,3,w):e(...w)}finally{Ws=C}}}else u.run()};return a&&a(E),u=new og(f),u.scheduler=o?()=>o(E,!1):E,h=S=>$v(S,!1,u),d=u.onStop=()=>{const S=nu.get(u);if(S){if(l)l(S,4);else for(const b of S)b();nu.delete(u)}},e?n?E(!0):y=u.run():o?o(E.bind(null,!0),!0):u.run(),p.pause=u.pause.bind(u),p.resume=u.resume.bind(u),p.stop=p,p}function Fr(i,e=1/0,t){if(e<=0||!Ht(i)||i.__v_skip||(t=t||new Map,(t.get(i)||0)>=e))return i;if(t.set(i,e),e--,Un(i))Fr(i.value,e,t);else if(it(i))for(let n=0;n<i.length;n++)Fr(i[n],e,t);else if(Z_(i)||Qo(i))i.forEach(n=>{Fr(n,e,t)});else if(eg(i)){for(const n in i)Fr(i[n],e,t);for(const n of Object.getOwnPropertySymbols(i))Object.prototype.propertyIsEnumerable.call(i,n)&&Fr(i[n],e,t)}return i}/**
* @vue/runtime-core v3.5.27
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Bl(i,e,t,n){try{return n?i(...n):i()}catch(r){Uu(r,e,t)}}function yr(i,e,t,n){if(ot(i)){const r=Bl(i,e,t,n);return r&&J_(r)&&r.catch(s=>{Uu(s,e,t)}),r}if(it(i)){const r=[];for(let s=0;s<i.length;s++)r.push(yr(i[s],e,t,n));return r}}function Uu(i,e,t,n=!0){const r=e?e.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||Ft;if(e){let a=e.parent;const l=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${t}`;for(;a;){const u=a.ec;if(u){for(let f=0;f<u.length;f++)if(u[f](i,l,c)===!1)return}a=a.parent}if(s){Wr(),Bl(s,null,10,[i,l,c]),Xr();return}}Kv(i,t,r,n,o)}function Kv(i,e,t,n=!0,r=!1){if(r)throw i;console.error(i)}const jn=[];let or=-1;const ea=[];let ls=null,Go=0;const Mg=Promise.resolve();let iu=null;function Zv(i){const e=iu||Mg;return i?e.then(this?i.bind(this):i):e}function Jv(i){let e=or+1,t=jn.length;for(;e<t;){const n=e+t>>>1,r=jn[n],s=yl(r);s<i||s===i&&r.flags&2?e=n+1:t=n}return e}function Yd(i){if(!(i.flags&1)){const e=yl(i),t=jn[jn.length-1];!t||!(i.flags&2)&&e>=yl(t)?jn.push(i):jn.splice(Jv(e),0,i),i.flags|=1,bg()}}function bg(){iu||(iu=Mg.then(Tg))}function Qv(i){it(i)?ea.push(...i):ls&&i.id===-1?ls.splice(Go+1,0,i):i.flags&1||(ea.push(i),i.flags|=1),bg()}function kp(i,e,t=or+1){for(;t<jn.length;t++){const n=jn[t];if(n&&n.flags&2){if(i&&n.id!==i.uid)continue;jn.splice(t,1),t--,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function Eg(i){if(ea.length){const e=[...new Set(ea)].sort((t,n)=>yl(t)-yl(n));if(ea.length=0,ls){ls.push(...e);return}for(ls=e,Go=0;Go<ls.length;Go++){const t=ls[Go];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}ls=null,Go=0}}const yl=i=>i.id==null?i.flags&2?-1:1/0:i.id;function Tg(i){try{for(or=0;or<jn.length;or++){const e=jn[or];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Bl(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;or<jn.length;or++){const e=jn[or];e&&(e.flags&=-2)}or=-1,jn.length=0,Eg(),iu=null,(jn.length||ea.length)&&Tg()}}let Vi=null,Ag=null;function ru(i){const e=Vi;return Vi=i,Ag=i&&i.type.__scopeId||null,e}function eS(i,e=Vi,t){if(!e||i._n)return i;const n=(...r)=>{n._d&&jp(-1);const s=ru(e);let o;try{o=i(...r)}finally{ru(s),n._d&&jp(1)}return o};return n._n=!0,n._c=!0,n._d=!0,n}function ql(i,e){if(Vi===null)return i;const t=Bu(Vi),n=i.dirs||(i.dirs=[]);for(let r=0;r<e.length;r++){let[s,o,a,l=Ft]=e[r];s&&(ot(s)&&(s={mounted:s,updated:s}),s.deep&&Fr(o),n.push({dir:s,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return i}function Us(i,e,t,n){const r=i.dirs,s=e&&e.dirs;for(let o=0;o<r.length;o++){const a=r[o];s&&(a.oldValue=s[o].value);let l=a.dir[n];l&&(Wr(),yr(l,t,8,[i.el,a,i,e]),Xr())}}function tS(i,e){if(Kn){let t=Kn.provides;const n=Kn.parent&&Kn.parent.provides;n===t&&(t=Kn.provides=Object.create(n)),t[i]=e}}function Fc(i,e,t=!1){const n=QS();if(n||ta){let r=ta?ta._context.provides:n?n.parent==null||n.ce?n.vnode.appContext&&n.vnode.appContext.provides:n.parent.provides:void 0;if(r&&i in r)return r[i];if(arguments.length>1)return t&&ot(e)?e.call(n&&n.proxy):e}}const nS=Symbol.for("v-scx"),iS=()=>Fc(nS);function ef(i,e,t){return wg(i,e,t)}function wg(i,e,t=Ft){const{immediate:n,deep:r,flush:s,once:o}=t,a=Bn({},t),l=e&&n||!e&&s!=="post";let c;if(bl){if(s==="sync"){const h=iS();c=h.__watcherHandles||(h.__watcherHandles=[])}else if(!l){const h=()=>{};return h.stop=gr,h.resume=gr,h.pause=gr,h}}const u=Kn;a.call=(h,g,_)=>yr(h,u,g,_);let f=!1;s==="post"?a.scheduler=h=>{xi(h,u&&u.suspense)}:s!=="sync"&&(f=!0,a.scheduler=(h,g)=>{g?h():Yd(h)}),a.augmentJob=h=>{e&&(h.flags|=4),f&&(h.flags|=2,u&&(h.id=u.uid,h.i=u))};const d=jv(i,e,a);return bl&&(c?c.push(d):l&&d()),d}function rS(i,e,t){const n=this.proxy,r=on(i)?i.includes(".")?Cg(n,i):()=>n[i]:i.bind(n,n);let s;ot(e)?s=e:(s=e.handler,t=e);const o=kl(this),a=wg(r,s.bind(n),t);return o(),a}function Cg(i,e){const t=e.split(".");return()=>{let n=i;for(let r=0;r<t.length&&n;r++)n=n[t[r]];return n}}const sS=Symbol("_vte"),oS=i=>i.__isTeleport,aS=Symbol("_leaveCb");function qd(i,e){i.shapeFlag&6&&i.component?(i.transition=e,qd(i.component.subTree,e)):i.shapeFlag&128?(i.ssContent.transition=e.clone(i.ssContent),i.ssFallback.transition=e.clone(i.ssFallback)):i.transition=e}function Rg(i){i.ids=[i.ids[0]+i.ids[2]+++"-",0,0]}const su=new WeakMap;function nl(i,e,t,n,r=!1){if(it(i)){i.forEach((g,_)=>nl(g,e&&(it(e)?e[_]:e),t,n,r));return}if(il(n)&&!r){n.shapeFlag&512&&n.type.__asyncResolved&&n.component.subTree.component&&nl(i,e,t,n.component.subTree);return}const s=n.shapeFlag&4?Bu(n.component):n.el,o=r?null:s,{i:a,r:l}=i,c=e&&e.r,u=a.refs===Ft?a.refs={}:a.refs,f=a.setupState,d=bt(f),h=f===Ft?K_:g=>Et(d,g);if(c!=null&&c!==l){if(zp(e),on(c))u[c]=null,h(c)&&(f[c]=null);else if(Un(c)){c.value=null;const g=e;g.k&&(u[g.k]=null)}}if(ot(l))Bl(l,a,12,[o,u]);else{const g=on(l),_=Un(l);if(g||_){const m=()=>{if(i.f){const p=g?h(l)?f[l]:u[l]:l.value;if(r)it(p)&&Nd(p,s);else if(it(p))p.includes(s)||p.push(s);else if(g)u[l]=[s],h(l)&&(f[l]=u[l]);else{const y=[s];l.value=y,i.k&&(u[i.k]=y)}}else g?(u[l]=o,h(l)&&(f[l]=o)):_&&(l.value=o,i.k&&(u[i.k]=o))};if(o){const p=()=>{m(),su.delete(i)};p.id=-1,su.set(i,p),xi(p,t)}else zp(i),m()}}}function zp(i){const e=su.get(i);e&&(e.flags|=8,su.delete(i))}Lu().requestIdleCallback;Lu().cancelIdleCallback;const il=i=>!!i.type.__asyncLoader,Pg=i=>i.type.__isKeepAlive;function lS(i,e){Dg(i,"a",e)}function cS(i,e){Dg(i,"da",e)}function Dg(i,e,t=Kn){const n=i.__wdc||(i.__wdc=()=>{let r=t;for(;r;){if(r.isDeactivated)return;r=r.parent}return i()});if(Nu(e,n,t),t){let r=t.parent;for(;r&&r.parent;)Pg(r.parent.vnode)&&uS(n,e,t,r),r=r.parent}}function uS(i,e,t,n){const r=Nu(e,i,n,!0);Ig(()=>{Nd(n[e],r)},t)}function Nu(i,e,t=Kn,n=!1){if(t){const r=t[i]||(t[i]=[]),s=e.__weh||(e.__weh=(...o)=>{Wr();const a=kl(t),l=yr(e,t,i,o);return a(),Xr(),l});return n?r.unshift(s):r.push(s),s}}const Qr=i=>(e,t=Kn)=>{(!bl||i==="sp")&&Nu(i,(...n)=>e(...n),t)},fS=Qr("bm"),$i=Qr("m"),hS=Qr("bu"),dS=Qr("u"),Lg=Qr("bum"),Ig=Qr("um"),pS=Qr("sp"),mS=Qr("rtg"),_S=Qr("rtc");function gS(i,e=Kn){Nu("ec",i,e)}const xS=Symbol.for("v-ndc");function qr(i,e,t,n){let r;const s=t,o=it(i);if(o||on(i)){const a=o&&to(i);let l=!1,c=!1;a&&(l=!Xi(i),c=Yr(i),i=Iu(i)),r=new Array(i.length);for(let u=0,f=i.length;u<f;u++)r[u]=e(l?c?fa(nr(i[u])):nr(i[u]):i[u],u,void 0,s)}else if(typeof i=="number"){r=new Array(i);for(let a=0;a<i;a++)r[a]=e(a+1,a,void 0,s)}else if(Ht(i))if(i[Symbol.iterator])r=Array.from(i,(a,l)=>e(a,l,void 0,s));else{const a=Object.keys(i);r=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];r[l]=e(i[u],u,l,s)}}else r=[];return r}const ah=i=>i?Qg(i)?Bu(i):ah(i.parent):null,rl=Bn(Object.create(null),{$:i=>i,$el:i=>i.vnode.el,$data:i=>i.data,$props:i=>i.props,$attrs:i=>i.attrs,$slots:i=>i.slots,$refs:i=>i.refs,$parent:i=>ah(i.parent),$root:i=>ah(i.root),$host:i=>i.ce,$emit:i=>i.emit,$options:i=>Ng(i),$forceUpdate:i=>i.f||(i.f=()=>{Yd(i.update)}),$nextTick:i=>i.n||(i.n=Zv.bind(i.proxy)),$watch:i=>rS.bind(i)}),tf=(i,e)=>i!==Ft&&!i.__isScriptSetup&&Et(i,e),vS={get({_:i},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:n,data:r,props:s,accessCache:o,type:a,appContext:l}=i;if(e[0]!=="$"){const d=o[e];if(d!==void 0)switch(d){case 1:return n[e];case 2:return r[e];case 4:return t[e];case 3:return s[e]}else{if(tf(n,e))return o[e]=1,n[e];if(r!==Ft&&Et(r,e))return o[e]=2,r[e];if(Et(s,e))return o[e]=3,s[e];if(t!==Ft&&Et(t,e))return o[e]=4,t[e];lh&&(o[e]=0)}}const c=rl[e];let u,f;if(c)return e==="$attrs"&&Pn(i.attrs,"get",""),c(i);if((u=a.__cssModules)&&(u=u[e]))return u;if(t!==Ft&&Et(t,e))return o[e]=4,t[e];if(f=l.config.globalProperties,Et(f,e))return f[e]},set({_:i},e,t){const{data:n,setupState:r,ctx:s}=i;return tf(r,e)?(r[e]=t,!0):n!==Ft&&Et(n,e)?(n[e]=t,!0):Et(i.props,e)||e[0]==="$"&&e.slice(1)in i?!1:(s[e]=t,!0)},has({_:{data:i,setupState:e,accessCache:t,ctx:n,appContext:r,props:s,type:o}},a){let l;return!!(t[a]||i!==Ft&&a[0]!=="$"&&Et(i,a)||tf(e,a)||Et(s,a)||Et(n,a)||Et(rl,a)||Et(r.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(i,e,t){return t.get!=null?i._.accessCache[e]=0:Et(t,"value")&&this.set(i,e,t.value,null),Reflect.defineProperty(i,e,t)}};function Vp(i){return it(i)?i.reduce((e,t)=>(e[t]=null,e),{}):i}let lh=!0;function SS(i){const e=Ng(i),t=i.proxy,n=i.ctx;lh=!1,e.beforeCreate&&Hp(e.beforeCreate,i,"bc");const{data:r,computed:s,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:f,mounted:d,beforeUpdate:h,updated:g,activated:_,deactivated:m,beforeDestroy:p,beforeUnmount:y,destroyed:E,unmounted:S,render:b,renderTracked:C,renderTriggered:w,errorCaptured:N,serverPrefetch:v,expose:M,inheritAttrs:F,components:B,directives:V,filters:Z}=e;if(c&&yS(c,n,null),o)for(const k in o){const $=o[k];ot($)&&(n[k]=$.bind(t))}if(r){const k=r.call(t,t);Ht(k)&&(i.data=Gd(k))}if(lh=!0,s)for(const k in s){const $=s[k],fe=ot($)?$.bind(t,t):ot($.get)?$.get.bind(t,t):gr,U=!ot($)&&ot($.set)?$.set.bind(t):gr,pe=sy({get:fe,set:U});Object.defineProperty(n,k,{enumerable:!0,configurable:!0,get:()=>pe.value,set:Ne=>pe.value=Ne})}if(a)for(const k in a)Ug(a[k],n,t,k);if(l){const k=ot(l)?l.call(t):l;Reflect.ownKeys(k).forEach($=>{tS($,k[$])})}u&&Hp(u,i,"c");function G(k,$){it($)?$.forEach(fe=>k(fe.bind(t))):$&&k($.bind(t))}if(G(fS,f),G($i,d),G(hS,h),G(dS,g),G(lS,_),G(cS,m),G(gS,N),G(_S,C),G(mS,w),G(Lg,y),G(Ig,S),G(pS,v),it(M))if(M.length){const k=i.exposed||(i.exposed={});M.forEach($=>{Object.defineProperty(k,$,{get:()=>t[$],set:fe=>t[$]=fe,enumerable:!0})})}else i.exposed||(i.exposed={});b&&i.render===gr&&(i.render=b),F!=null&&(i.inheritAttrs=F),B&&(i.components=B),V&&(i.directives=V),v&&Rg(i)}function yS(i,e,t=gr){it(i)&&(i=ch(i));for(const n in i){const r=i[n];let s;Ht(r)?"default"in r?s=Fc(r.from||n,r.default,!0):s=Fc(r.from||n):s=Fc(r),Un(s)?Object.defineProperty(e,n,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):e[n]=s}}function Hp(i,e,t){yr(it(i)?i.map(n=>n.bind(e.proxy)):i.bind(e.proxy),e,t)}function Ug(i,e,t,n){let r=n.includes(".")?Cg(t,n):()=>t[n];if(on(i)){const s=e[i];ot(s)&&ef(r,s)}else if(ot(i))ef(r,i.bind(t));else if(Ht(i))if(it(i))i.forEach(s=>Ug(s,e,t,n));else{const s=ot(i.handler)?i.handler.bind(t):e[i.handler];ot(s)&&ef(r,s,i)}}function Ng(i){const e=i.type,{mixins:t,extends:n}=e,{mixins:r,optionsCache:s,config:{optionMergeStrategies:o}}=i.appContext,a=s.get(e);let l;return a?l=a:!r.length&&!t&&!n?l=e:(l={},r.length&&r.forEach(c=>ou(l,c,o,!0)),ou(l,e,o)),Ht(e)&&s.set(e,l),l}function ou(i,e,t,n=!1){const{mixins:r,extends:s}=e;s&&ou(i,s,t,!0),r&&r.forEach(o=>ou(i,o,t,!0));for(const o in e)if(!(n&&o==="expose")){const a=MS[o]||t&&t[o];i[o]=a?a(i[o],e[o]):e[o]}return i}const MS={data:Gp,props:Wp,emits:Wp,methods:Ga,computed:Ga,beforeCreate:Hn,created:Hn,beforeMount:Hn,mounted:Hn,beforeUpdate:Hn,updated:Hn,beforeDestroy:Hn,beforeUnmount:Hn,destroyed:Hn,unmounted:Hn,activated:Hn,deactivated:Hn,errorCaptured:Hn,serverPrefetch:Hn,components:Ga,directives:Ga,watch:ES,provide:Gp,inject:bS};function Gp(i,e){return e?i?function(){return Bn(ot(i)?i.call(this,this):i,ot(e)?e.call(this,this):e)}:e:i}function bS(i,e){return Ga(ch(i),ch(e))}function ch(i){if(it(i)){const e={};for(let t=0;t<i.length;t++)e[i[t]]=i[t];return e}return i}function Hn(i,e){return i?[...new Set([].concat(i,e))]:e}function Ga(i,e){return i?Bn(Object.create(null),i,e):e}function Wp(i,e){return i?it(i)&&it(e)?[...new Set([...i,...e])]:Bn(Object.create(null),Vp(i),Vp(e??{})):e}function ES(i,e){if(!i)return e;if(!e)return i;const t=Bn(Object.create(null),i);for(const n in e)t[n]=Hn(i[n],e[n]);return t}function Fg(){return{app:null,config:{isNativeTag:K_,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let TS=0;function AS(i,e){return function(n,r=null){ot(n)||(n=Bn({},n)),r!=null&&!Ht(r)&&(r=null);const s=Fg(),o=new WeakSet,a=[];let l=!1;const c=s.app={_uid:TS++,_component:n,_props:r,_container:null,_context:s,_instance:null,version:oy,get config(){return s.config},set config(u){},use(u,...f){return o.has(u)||(u&&ot(u.install)?(o.add(u),u.install(c,...f)):ot(u)&&(o.add(u),u(c,...f))),c},mixin(u){return s.mixins.includes(u)||s.mixins.push(u),c},component(u,f){return f?(s.components[u]=f,c):s.components[u]},directive(u,f){return f?(s.directives[u]=f,c):s.directives[u]},mount(u,f,d){if(!l){const h=c._ceVNode||jt(n,r);return h.appContext=s,d===!0?d="svg":d===!1&&(d=void 0),i(h,u,d),l=!0,c._container=u,u.__vue_app__=c,Bu(h.component)}},onUnmount(u){a.push(u)},unmount(){l&&(yr(a,c._instance,16),i(null,c._container),delete c._container.__vue_app__)},provide(u,f){return s.provides[u]=f,c},runWithContext(u){const f=ta;ta=c;try{return u()}finally{ta=f}}};return c}}let ta=null;const wS=(i,e)=>e==="modelValue"||e==="model-value"?i.modelModifiers:i[`${e}Modifiers`]||i[`${Es(e)}Modifiers`]||i[`${mo(e)}Modifiers`];function CS(i,e,...t){if(i.isUnmounted)return;const n=i.vnode.props||Ft;let r=t;const s=e.startsWith("update:"),o=s&&wS(n,e.slice(7));o&&(o.trim&&(r=t.map(u=>on(u)?u.trim():u)),o.number&&(r=t.map(Od)));let a,l=n[a=ju(e)]||n[a=ju(Es(e))];!l&&s&&(l=n[a=ju(mo(e))]),l&&yr(l,i,6,r);const c=n[a+"Once"];if(c){if(!i.emitted)i.emitted={};else if(i.emitted[a])return;i.emitted[a]=!0,yr(c,i,6,r)}}const RS=new WeakMap;function Og(i,e,t=!1){const n=t?RS:e.emitsCache,r=n.get(i);if(r!==void 0)return r;const s=i.emits;let o={},a=!1;if(!ot(i)){const l=c=>{const u=Og(c,e,!0);u&&(a=!0,Bn(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),i.extends&&l(i.extends),i.mixins&&i.mixins.forEach(l)}return!s&&!a?(Ht(i)&&n.set(i,null),null):(it(s)?s.forEach(l=>o[l]=null):Bn(o,s),Ht(i)&&n.set(i,o),o)}function Fu(i,e){return!i||!Ru(e)?!1:(e=e.slice(2).replace(/Once$/,""),Et(i,e[0].toLowerCase()+e.slice(1))||Et(i,mo(e))||Et(i,e))}function Xp(i){const{type:e,vnode:t,proxy:n,withProxy:r,propsOptions:[s],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:f,data:d,setupState:h,ctx:g,inheritAttrs:_}=i,m=ru(i);let p,y;try{if(t.shapeFlag&4){const S=r||n,b=S;p=cr(c.call(b,S,u,f,h,d,g)),y=a}else{const S=e;p=cr(S.length>1?S(f,{attrs:a,slots:o,emit:l}):S(f,null)),y=e.props?a:PS(a)}}catch(S){sl.length=0,Uu(S,i,1),p=jt(Ts)}let E=p;if(y&&_!==!1){const S=Object.keys(y),{shapeFlag:b}=E;S.length&&b&7&&(s&&S.some(Ud)&&(y=DS(y,s)),E=ha(E,y,!1,!0))}return t.dirs&&(E=ha(E,null,!1,!0),E.dirs=E.dirs?E.dirs.concat(t.dirs):t.dirs),t.transition&&qd(E,t.transition),p=E,ru(m),p}const PS=i=>{let e;for(const t in i)(t==="class"||t==="style"||Ru(t))&&((e||(e={}))[t]=i[t]);return e},DS=(i,e)=>{const t={};for(const n in i)(!Ud(n)||!(n.slice(9)in e))&&(t[n]=i[n]);return t};function LS(i,e,t){const{props:n,children:r,component:s}=i,{props:o,children:a,patchFlag:l}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return n?Yp(n,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let f=0;f<u.length;f++){const d=u[f];if(o[d]!==n[d]&&!Fu(c,d))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:n===o?!1:n?o?Yp(n,o,c):!0:!!o;return!1}function Yp(i,e,t){const n=Object.keys(e);if(n.length!==Object.keys(i).length)return!0;for(let r=0;r<n.length;r++){const s=n[r];if(e[s]!==i[s]&&!Fu(t,s))return!0}return!1}function IS({vnode:i,parent:e},t){for(;e;){const n=e.subTree;if(n.suspense&&n.suspense.activeBranch===i&&(n.el=i.el),n===i)(i=e.vnode).el=t,e=e.parent;else break}}const Bg={},kg=()=>Object.create(Bg),zg=i=>Object.getPrototypeOf(i)===Bg;function US(i,e,t,n=!1){const r={},s=kg();i.propsDefaults=Object.create(null),Vg(i,e,r,s);for(const o in i.propsOptions[0])o in r||(r[o]=void 0);t?i.props=n?r:Vv(r):i.type.props?i.props=r:i.props=s,i.attrs=s}function NS(i,e,t,n){const{props:r,attrs:s,vnode:{patchFlag:o}}=i,a=bt(r),[l]=i.propsOptions;let c=!1;if((n||o>0)&&!(o&16)){if(o&8){const u=i.vnode.dynamicProps;for(let f=0;f<u.length;f++){let d=u[f];if(Fu(i.emitsOptions,d))continue;const h=e[d];if(l)if(Et(s,d))h!==s[d]&&(s[d]=h,c=!0);else{const g=Es(d);r[g]=uh(l,a,g,h,i,!1)}else h!==s[d]&&(s[d]=h,c=!0)}}}else{Vg(i,e,r,s)&&(c=!0);let u;for(const f in a)(!e||!Et(e,f)&&((u=mo(f))===f||!Et(e,u)))&&(l?t&&(t[f]!==void 0||t[u]!==void 0)&&(r[f]=uh(l,a,f,void 0,i,!0)):delete r[f]);if(s!==a)for(const f in s)(!e||!Et(e,f))&&(delete s[f],c=!0)}c&&Nr(i.attrs,"set","")}function Vg(i,e,t,n){const[r,s]=i.propsOptions;let o=!1,a;if(e)for(let l in e){if(Qa(l))continue;const c=e[l];let u;r&&Et(r,u=Es(l))?!s||!s.includes(u)?t[u]=c:(a||(a={}))[u]=c:Fu(i.emitsOptions,l)||(!(l in n)||c!==n[l])&&(n[l]=c,o=!0)}if(s){const l=bt(t),c=a||Ft;for(let u=0;u<s.length;u++){const f=s[u];t[f]=uh(r,l,f,c[f],i,!Et(c,f))}}return o}function uh(i,e,t,n,r,s){const o=i[t];if(o!=null){const a=Et(o,"default");if(a&&n===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&ot(l)){const{propsDefaults:c}=r;if(t in c)n=c[t];else{const u=kl(r);n=c[t]=l.call(null,e),u()}}else n=l;r.ce&&r.ce._setProp(t,n)}o[0]&&(s&&!a?n=!1:o[1]&&(n===""||n===mo(t))&&(n=!0))}return n}const FS=new WeakMap;function Hg(i,e,t=!1){const n=t?FS:e.propsCache,r=n.get(i);if(r)return r;const s=i.props,o={},a=[];let l=!1;if(!ot(i)){const u=f=>{l=!0;const[d,h]=Hg(f,e,!0);Bn(o,d),h&&a.push(...h)};!t&&e.mixins.length&&e.mixins.forEach(u),i.extends&&u(i.extends),i.mixins&&i.mixins.forEach(u)}if(!s&&!l)return Ht(i)&&n.set(i,Jo),Jo;if(it(s))for(let u=0;u<s.length;u++){const f=Es(s[u]);qp(f)&&(o[f]=Ft)}else if(s)for(const u in s){const f=Es(u);if(qp(f)){const d=s[u],h=o[f]=it(d)||ot(d)?{type:d}:Bn({},d),g=h.type;let _=!1,m=!0;if(it(g))for(let p=0;p<g.length;++p){const y=g[p],E=ot(y)&&y.name;if(E==="Boolean"){_=!0;break}else E==="String"&&(m=!1)}else _=ot(g)&&g.name==="Boolean";h[0]=_,h[1]=m,(_||Et(h,"default"))&&a.push(f)}}const c=[o,a];return Ht(i)&&n.set(i,c),c}function qp(i){return i[0]!=="$"&&!Qa(i)}const $d=i=>i==="_"||i==="_ctx"||i==="$stable",jd=i=>it(i)?i.map(cr):[cr(i)],OS=(i,e,t)=>{if(e._n)return e;const n=eS((...r)=>jd(e(...r)),t);return n._c=!1,n},Gg=(i,e,t)=>{const n=i._ctx;for(const r in i){if($d(r))continue;const s=i[r];if(ot(s))e[r]=OS(r,s,n);else if(s!=null){const o=jd(s);e[r]=()=>o}}},Wg=(i,e)=>{const t=jd(e);i.slots.default=()=>t},Xg=(i,e,t)=>{for(const n in e)(t||!$d(n))&&(i[n]=e[n])},BS=(i,e,t)=>{const n=i.slots=kg();if(i.vnode.shapeFlag&32){const r=e._;r?(Xg(n,e,t),t&&ng(n,"_",r,!0)):Gg(e,n)}else e&&Wg(i,e)},kS=(i,e,t)=>{const{vnode:n,slots:r}=i;let s=!0,o=Ft;if(n.shapeFlag&32){const a=e._;a?t&&a===1?s=!1:Xg(r,e,t):(s=!e.$stable,Gg(e,r)),o=e}else e&&(Wg(i,e),o={default:1});if(s)for(const a in r)!$d(a)&&o[a]==null&&delete r[a]},xi=WS;function zS(i){return VS(i)}function VS(i,e){const t=Lu();t.__VUE__=!0;const{insert:n,remove:r,patchProp:s,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:d,setScopeId:h=gr,insertStaticContent:g}=i,_=(P,L,H,ne=null,J=null,D=null,R=void 0,ce=null,oe=!!L.dynamicChildren)=>{if(P===L)return;P&&!Ca(P,L)&&(ne=se(P),Ne(P,J,D,!0),P=null),L.patchFlag===-2&&(oe=!1,L.dynamicChildren=null);const{type:Q,ref:ae,shapeFlag:A}=L;switch(Q){case Ou:m(P,L,H,ne);break;case Ts:p(P,L,H,ne);break;case Oc:P==null&&y(L,H,ne,R);break;case hn:B(P,L,H,ne,J,D,R,ce,oe);break;default:A&1?b(P,L,H,ne,J,D,R,ce,oe):A&6?V(P,L,H,ne,J,D,R,ce,oe):(A&64||A&128)&&Q.process(P,L,H,ne,J,D,R,ce,oe,Re)}ae!=null&&J?nl(ae,P&&P.ref,D,L||P,!L):ae==null&&P&&P.ref!=null&&nl(P.ref,null,D,P,!0)},m=(P,L,H,ne)=>{if(P==null)n(L.el=a(L.children),H,ne);else{const J=L.el=P.el;L.children!==P.children&&c(J,L.children)}},p=(P,L,H,ne)=>{P==null?n(L.el=l(L.children||""),H,ne):L.el=P.el},y=(P,L,H,ne)=>{[P.el,P.anchor]=g(P.children,L,H,ne,P.el,P.anchor)},E=({el:P,anchor:L},H,ne)=>{let J;for(;P&&P!==L;)J=d(P),n(P,H,ne),P=J;n(L,H,ne)},S=({el:P,anchor:L})=>{let H;for(;P&&P!==L;)H=d(P),r(P),P=H;r(L)},b=(P,L,H,ne,J,D,R,ce,oe)=>{if(L.type==="svg"?R="svg":L.type==="math"&&(R="mathml"),P==null)C(L,H,ne,J,D,R,ce,oe);else{const Q=P.el&&P.el._isVueCE?P.el:null;try{Q&&Q._beginPatch(),v(P,L,J,D,R,ce,oe)}finally{Q&&Q._endPatch()}}},C=(P,L,H,ne,J,D,R,ce)=>{let oe,Q;const{props:ae,shapeFlag:A,transition:x,dirs:I}=P;if(oe=P.el=o(P.type,D,ae&&ae.is,ae),A&8?u(oe,P.children):A&16&&N(P.children,oe,null,ne,J,nf(P,D),R,ce),I&&Us(P,null,ne,"created"),w(oe,P,P.scopeId,R,ne),ae){for(const K in ae)K!=="value"&&!Qa(K)&&s(oe,K,null,ae[K],D,ne);"value"in ae&&s(oe,"value",null,ae.value,D),(Q=ae.onVnodeBeforeMount)&&rr(Q,ne,P)}I&&Us(P,null,ne,"beforeMount");const q=HS(J,x);q&&x.beforeEnter(oe),n(oe,L,H),((Q=ae&&ae.onVnodeMounted)||q||I)&&xi(()=>{Q&&rr(Q,ne,P),q&&x.enter(oe),I&&Us(P,null,ne,"mounted")},J)},w=(P,L,H,ne,J)=>{if(H&&h(P,H),ne)for(let D=0;D<ne.length;D++)h(P,ne[D]);if(J){let D=J.subTree;if(L===D||jg(D.type)&&(D.ssContent===L||D.ssFallback===L)){const R=J.vnode;w(P,R,R.scopeId,R.slotScopeIds,J.parent)}}},N=(P,L,H,ne,J,D,R,ce,oe=0)=>{for(let Q=oe;Q<P.length;Q++){const ae=P[Q]=ce?cs(P[Q]):cr(P[Q]);_(null,ae,L,H,ne,J,D,R,ce)}},v=(P,L,H,ne,J,D,R)=>{const ce=L.el=P.el;let{patchFlag:oe,dynamicChildren:Q,dirs:ae}=L;oe|=P.patchFlag&16;const A=P.props||Ft,x=L.props||Ft;let I;if(H&&Ns(H,!1),(I=x.onVnodeBeforeUpdate)&&rr(I,H,L,P),ae&&Us(L,P,H,"beforeUpdate"),H&&Ns(H,!0),(A.innerHTML&&x.innerHTML==null||A.textContent&&x.textContent==null)&&u(ce,""),Q?M(P.dynamicChildren,Q,ce,H,ne,nf(L,J),D):R||$(P,L,ce,null,H,ne,nf(L,J),D,!1),oe>0){if(oe&16)F(ce,A,x,H,J);else if(oe&2&&A.class!==x.class&&s(ce,"class",null,x.class,J),oe&4&&s(ce,"style",A.style,x.style,J),oe&8){const q=L.dynamicProps;for(let K=0;K<q.length;K++){const W=q[K],ve=A[W],he=x[W];(he!==ve||W==="value")&&s(ce,W,ve,he,J,H)}}oe&1&&P.children!==L.children&&u(ce,L.children)}else!R&&Q==null&&F(ce,A,x,H,J);((I=x.onVnodeUpdated)||ae)&&xi(()=>{I&&rr(I,H,L,P),ae&&Us(L,P,H,"updated")},ne)},M=(P,L,H,ne,J,D,R)=>{for(let ce=0;ce<L.length;ce++){const oe=P[ce],Q=L[ce],ae=oe.el&&(oe.type===hn||!Ca(oe,Q)||oe.shapeFlag&198)?f(oe.el):H;_(oe,Q,ae,null,ne,J,D,R,!0)}},F=(P,L,H,ne,J)=>{if(L!==H){if(L!==Ft)for(const D in L)!Qa(D)&&!(D in H)&&s(P,D,L[D],null,J,ne);for(const D in H){if(Qa(D))continue;const R=H[D],ce=L[D];R!==ce&&D!=="value"&&s(P,D,ce,R,J,ne)}"value"in H&&s(P,"value",L.value,H.value,J)}},B=(P,L,H,ne,J,D,R,ce,oe)=>{const Q=L.el=P?P.el:a(""),ae=L.anchor=P?P.anchor:a("");let{patchFlag:A,dynamicChildren:x,slotScopeIds:I}=L;I&&(ce=ce?ce.concat(I):I),P==null?(n(Q,H,ne),n(ae,H,ne),N(L.children||[],H,ae,J,D,R,ce,oe)):A>0&&A&64&&x&&P.dynamicChildren&&P.dynamicChildren.length===x.length?(M(P.dynamicChildren,x,H,J,D,R,ce),(L.key!=null||J&&L===J.subTree)&&Yg(P,L,!0)):$(P,L,H,ae,J,D,R,ce,oe)},V=(P,L,H,ne,J,D,R,ce,oe)=>{L.slotScopeIds=ce,P==null?L.shapeFlag&512?J.ctx.activate(L,H,ne,R,oe):Z(L,H,ne,J,D,R,oe):j(P,L,oe)},Z=(P,L,H,ne,J,D,R)=>{const ce=P.component=JS(P,ne,J);if(Pg(P)&&(ce.ctx.renderer=Re),ey(ce,!1,R),ce.asyncDep){if(J&&J.registerDep(ce,G,R),!P.el){const oe=ce.subTree=jt(Ts);p(null,oe,L,H),P.placeholder=oe.el}}else G(ce,P,L,H,J,D,R)},j=(P,L,H)=>{const ne=L.component=P.component;if(LS(P,L,H))if(ne.asyncDep&&!ne.asyncResolved){k(ne,L,H);return}else ne.next=L,ne.update();else L.el=P.el,ne.vnode=L},G=(P,L,H,ne,J,D,R)=>{const ce=()=>{if(P.isMounted){let{next:A,bu:x,u:I,parent:q,vnode:K}=P;{const Te=qg(P);if(Te){A&&(A.el=K.el,k(P,A,R)),Te.asyncDep.then(()=>{P.isUnmounted||ce()});return}}let W=A,ve;Ns(P,!1),A?(A.el=K.el,k(P,A,R)):A=K,x&&Nc(x),(ve=A.props&&A.props.onVnodeBeforeUpdate)&&rr(ve,q,A,K),Ns(P,!0);const he=Xp(P),we=P.subTree;P.subTree=he,_(we,he,f(we.el),se(we),P,J,D),A.el=he.el,W===null&&IS(P,he.el),I&&xi(I,J),(ve=A.props&&A.props.onVnodeUpdated)&&xi(()=>rr(ve,q,A,K),J)}else{let A;const{el:x,props:I}=L,{bm:q,m:K,parent:W,root:ve,type:he}=P,we=il(L);Ns(P,!1),q&&Nc(q),!we&&(A=I&&I.onVnodeBeforeMount)&&rr(A,W,L),Ns(P,!0);{ve.ce&&ve.ce._def.shadowRoot!==!1&&ve.ce._injectChildStyle(he);const Te=P.subTree=Xp(P);_(null,Te,H,ne,P,J,D),L.el=Te.el}if(K&&xi(K,J),!we&&(A=I&&I.onVnodeMounted)){const Te=L;xi(()=>rr(A,W,Te),J)}(L.shapeFlag&256||W&&il(W.vnode)&&W.vnode.shapeFlag&256)&&P.a&&xi(P.a,J),P.isMounted=!0,L=H=ne=null}};P.scope.on();const oe=P.effect=new og(ce);P.scope.off();const Q=P.update=oe.run.bind(oe),ae=P.job=oe.runIfDirty.bind(oe);ae.i=P,ae.id=P.uid,oe.scheduler=()=>Yd(ae),Ns(P,!0),Q()},k=(P,L,H)=>{L.component=P;const ne=P.vnode.props;P.vnode=L,P.next=null,NS(P,L.props,ne,H),kS(P,L.children,H),Wr(),kp(P),Xr()},$=(P,L,H,ne,J,D,R,ce,oe=!1)=>{const Q=P&&P.children,ae=P?P.shapeFlag:0,A=L.children,{patchFlag:x,shapeFlag:I}=L;if(x>0){if(x&128){U(Q,A,H,ne,J,D,R,ce,oe);return}else if(x&256){fe(Q,A,H,ne,J,D,R,ce,oe);return}}I&8?(ae&16&&ie(Q,J,D),A!==Q&&u(H,A)):ae&16?I&16?U(Q,A,H,ne,J,D,R,ce,oe):ie(Q,J,D,!0):(ae&8&&u(H,""),I&16&&N(A,H,ne,J,D,R,ce,oe))},fe=(P,L,H,ne,J,D,R,ce,oe)=>{P=P||Jo,L=L||Jo;const Q=P.length,ae=L.length,A=Math.min(Q,ae);let x;for(x=0;x<A;x++){const I=L[x]=oe?cs(L[x]):cr(L[x]);_(P[x],I,H,null,J,D,R,ce,oe)}Q>ae?ie(P,J,D,!0,!1,A):N(L,H,ne,J,D,R,ce,oe,A)},U=(P,L,H,ne,J,D,R,ce,oe)=>{let Q=0;const ae=L.length;let A=P.length-1,x=ae-1;for(;Q<=A&&Q<=x;){const I=P[Q],q=L[Q]=oe?cs(L[Q]):cr(L[Q]);if(Ca(I,q))_(I,q,H,null,J,D,R,ce,oe);else break;Q++}for(;Q<=A&&Q<=x;){const I=P[A],q=L[x]=oe?cs(L[x]):cr(L[x]);if(Ca(I,q))_(I,q,H,null,J,D,R,ce,oe);else break;A--,x--}if(Q>A){if(Q<=x){const I=x+1,q=I<ae?L[I].el:ne;for(;Q<=x;)_(null,L[Q]=oe?cs(L[Q]):cr(L[Q]),H,q,J,D,R,ce,oe),Q++}}else if(Q>x)for(;Q<=A;)Ne(P[Q],J,D,!0),Q++;else{const I=Q,q=Q,K=new Map;for(Q=q;Q<=x;Q++){const Me=L[Q]=oe?cs(L[Q]):cr(L[Q]);Me.key!=null&&K.set(Me.key,Q)}let W,ve=0;const he=x-q+1;let we=!1,Te=0;const de=new Array(he);for(Q=0;Q<he;Q++)de[Q]=0;for(Q=I;Q<=A;Q++){const Me=P[Q];if(ve>=he){Ne(Me,J,D,!0);continue}let Ce;if(Me.key!=null)Ce=K.get(Me.key);else for(W=q;W<=x;W++)if(de[W-q]===0&&Ca(Me,L[W])){Ce=W;break}Ce===void 0?Ne(Me,J,D,!0):(de[Ce-q]=Q+1,Ce>=Te?Te=Ce:we=!0,_(Me,L[Ce],H,null,J,D,R,ce,oe),ve++)}const _e=we?GS(de):Jo;for(W=_e.length-1,Q=he-1;Q>=0;Q--){const Me=q+Q,Ce=L[Me],ge=L[Me+1],Xe=Me+1<ae?ge.el||$g(ge):ne;de[Q]===0?_(null,Ce,H,Xe,J,D,R,ce,oe):we&&(W<0||Q!==_e[W]?pe(Ce,H,Xe,2):W--)}}},pe=(P,L,H,ne,J=null)=>{const{el:D,type:R,transition:ce,children:oe,shapeFlag:Q}=P;if(Q&6){pe(P.component.subTree,L,H,ne);return}if(Q&128){P.suspense.move(L,H,ne);return}if(Q&64){R.move(P,L,H,Re);return}if(R===hn){n(D,L,H);for(let A=0;A<oe.length;A++)pe(oe[A],L,H,ne);n(P.anchor,L,H);return}if(R===Oc){E(P,L,H);return}if(ne!==2&&Q&1&&ce)if(ne===0)ce.beforeEnter(D),n(D,L,H),xi(()=>ce.enter(D),J);else{const{leave:A,delayLeave:x,afterLeave:I}=ce,q=()=>{P.ctx.isUnmounted?r(D):n(D,L,H)},K=()=>{D._isLeaving&&D[aS](!0),A(D,()=>{q(),I&&I()})};x?x(D,q,K):K()}else n(D,L,H)},Ne=(P,L,H,ne=!1,J=!1)=>{const{type:D,props:R,ref:ce,children:oe,dynamicChildren:Q,shapeFlag:ae,patchFlag:A,dirs:x,cacheIndex:I}=P;if(A===-2&&(J=!1),ce!=null&&(Wr(),nl(ce,null,H,P,!0),Xr()),I!=null&&(L.renderCache[I]=void 0),ae&256){L.ctx.deactivate(P);return}const q=ae&1&&x,K=!il(P);let W;if(K&&(W=R&&R.onVnodeBeforeUnmount)&&rr(W,L,P),ae&6)Je(P.component,H,ne);else{if(ae&128){P.suspense.unmount(H,ne);return}q&&Us(P,null,L,"beforeUnmount"),ae&64?P.type.remove(P,L,H,Re,ne):Q&&!Q.hasOnce&&(D!==hn||A>0&&A&64)?ie(Q,L,H,!1,!0):(D===hn&&A&384||!J&&ae&16)&&ie(oe,L,H),ne&&Ve(P)}(K&&(W=R&&R.onVnodeUnmounted)||q)&&xi(()=>{W&&rr(W,L,P),q&&Us(P,null,L,"unmounted")},H)},Ve=P=>{const{type:L,el:H,anchor:ne,transition:J}=P;if(L===hn){qe(H,ne);return}if(L===Oc){S(P);return}const D=()=>{r(H),J&&!J.persisted&&J.afterLeave&&J.afterLeave()};if(P.shapeFlag&1&&J&&!J.persisted){const{leave:R,delayLeave:ce}=J,oe=()=>R(H,D);ce?ce(P.el,D,oe):oe()}else D()},qe=(P,L)=>{let H;for(;P!==L;)H=d(P),r(P),P=H;r(L)},Je=(P,L,H)=>{const{bum:ne,scope:J,job:D,subTree:R,um:ce,m:oe,a:Q}=P;$p(oe),$p(Q),ne&&Nc(ne),J.stop(),D&&(D.flags|=8,Ne(R,P,L,H)),ce&&xi(ce,L),xi(()=>{P.isUnmounted=!0},L)},ie=(P,L,H,ne=!1,J=!1,D=0)=>{for(let R=D;R<P.length;R++)Ne(P[R],L,H,ne,J)},se=P=>{if(P.shapeFlag&6)return se(P.component.subTree);if(P.shapeFlag&128)return P.suspense.next();const L=d(P.anchor||P.el),H=L&&L[sS];return H?d(H):L};let ye=!1;const Oe=(P,L,H)=>{let ne;P==null?L._vnode&&(Ne(L._vnode,null,null,!0),ne=L._vnode.component):_(L._vnode||null,P,L,null,null,null,H),L._vnode=P,ye||(ye=!0,kp(ne),Eg(),ye=!1)},Re={p:_,um:Ne,m:pe,r:Ve,mt:Z,mc:N,pc:$,pbc:M,n:se,o:i};return{render:Oe,hydrate:void 0,createApp:AS(Oe)}}function nf({type:i,props:e},t){return t==="svg"&&i==="foreignObject"||t==="mathml"&&i==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function Ns({effect:i,job:e},t){t?(i.flags|=32,e.flags|=4):(i.flags&=-33,e.flags&=-5)}function HS(i,e){return(!i||i&&!i.pendingBranch)&&e&&!e.persisted}function Yg(i,e,t=!1){const n=i.children,r=e.children;if(it(n)&&it(r))for(let s=0;s<n.length;s++){const o=n[s];let a=r[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[s]=cs(r[s]),a.el=o.el),!t&&a.patchFlag!==-2&&Yg(o,a)),a.type===Ou&&(a.patchFlag!==-1?a.el=o.el:a.__elIndex=s+(i.type===hn?1:0)),a.type===Ts&&!a.el&&(a.el=o.el)}}function GS(i){const e=i.slice(),t=[0];let n,r,s,o,a;const l=i.length;for(n=0;n<l;n++){const c=i[n];if(c!==0){if(r=t[t.length-1],i[r]<c){e[n]=r,t.push(n);continue}for(s=0,o=t.length-1;s<o;)a=s+o>>1,i[t[a]]<c?s=a+1:o=a;c<i[t[s]]&&(s>0&&(e[n]=t[s-1]),t[s]=n)}}for(s=t.length,o=t[s-1];s-- >0;)t[s]=o,o=e[o];return t}function qg(i){const e=i.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:qg(e)}function $p(i){if(i)for(let e=0;e<i.length;e++)i[e].flags|=8}function $g(i){if(i.placeholder)return i.placeholder;const e=i.component;return e?$g(e.subTree):null}const jg=i=>i.__isSuspense;function WS(i,e){e&&e.pendingBranch?it(i)?e.effects.push(...i):e.effects.push(i):Qv(i)}const hn=Symbol.for("v-fgt"),Ou=Symbol.for("v-txt"),Ts=Symbol.for("v-cmt"),Oc=Symbol.for("v-stc"),sl=[];let Ti=null;function tt(i=!1){sl.push(Ti=i?null:[])}function XS(){sl.pop(),Ti=sl[sl.length-1]||null}let Ml=1;function jp(i,e=!1){Ml+=i,i<0&&Ti&&e&&(Ti.hasOnce=!0)}function Kg(i){return i.dynamicChildren=Ml>0?Ti||Jo:null,XS(),Ml>0&&Ti&&Ti.push(i),i}function nt(i,e,t,n,r,s){return Kg(re(i,e,t,n,r,s,!0))}function YS(i,e,t,n,r){return Kg(jt(i,e,t,n,r,!0))}function Zg(i){return i?i.__v_isVNode===!0:!1}function Ca(i,e){return i.type===e.type&&i.key===e.key}const Jg=({key:i})=>i??null,Bc=({ref:i,ref_key:e,ref_for:t})=>(typeof i=="number"&&(i=""+i),i!=null?on(i)||Un(i)||ot(i)?{i:Vi,r:i,k:e,f:!!t}:i:null);function re(i,e=null,t=null,n=0,r=null,s=i===hn?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:i,props:e,key:e&&Jg(e),ref:e&&Bc(e),scopeId:Ag,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:n,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Vi};return a?(Zd(l,t),s&128&&i.normalize(l)):t&&(l.shapeFlag|=on(t)?8:16),Ml>0&&!o&&Ti&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&Ti.push(l),l}const jt=qS;function qS(i,e=null,t=null,n=0,r=null,s=!1){if((!i||i===xS)&&(i=Ts),Zg(i)){const a=ha(i,e,!0);return t&&Zd(a,t),Ml>0&&!s&&Ti&&(a.shapeFlag&6?Ti[Ti.indexOf(i)]=a:Ti.push(a)),a.patchFlag=-2,a}if(ry(i)&&(i=i.__vccOpts),e){e=$S(e);let{class:a,style:l}=e;a&&!on(a)&&(e.class=Wi(a)),Ht(l)&&(Xd(l)&&!it(l)&&(l=Bn({},l)),e.style=Ol(l))}const o=on(i)?1:jg(i)?128:oS(i)?64:Ht(i)?4:ot(i)?2:0;return re(i,e,t,n,r,o,s,!0)}function $S(i){return i?Xd(i)||zg(i)?Bn({},i):i:null}function ha(i,e,t=!1,n=!1){const{props:r,ref:s,patchFlag:o,children:a,transition:l}=i,c=e?jS(r||{},e):r,u={__v_isVNode:!0,__v_skip:!0,type:i.type,props:c,key:c&&Jg(c),ref:e&&e.ref?t&&s?it(s)?s.concat(Bc(e)):[s,Bc(e)]:Bc(e):s,scopeId:i.scopeId,slotScopeIds:i.slotScopeIds,children:a,target:i.target,targetStart:i.targetStart,targetAnchor:i.targetAnchor,staticCount:i.staticCount,shapeFlag:i.shapeFlag,patchFlag:e&&i.type!==hn?o===-1?16:o|16:o,dynamicProps:i.dynamicProps,dynamicChildren:i.dynamicChildren,appContext:i.appContext,dirs:i.dirs,transition:l,component:i.component,suspense:i.suspense,ssContent:i.ssContent&&ha(i.ssContent),ssFallback:i.ssFallback&&ha(i.ssFallback),placeholder:i.placeholder,el:i.el,anchor:i.anchor,ctx:i.ctx,ce:i.ce};return l&&n&&qd(u,l.clone(u)),u}function Kd(i=" ",e=0){return jt(Ou,null,i,e)}function hs(i,e){const t=jt(Oc,null,i);return t.staticCount=e,t}function Yn(i="",e=!1){return e?(tt(),YS(Ts,null,i)):jt(Ts,null,i)}function cr(i){return i==null||typeof i=="boolean"?jt(Ts):it(i)?jt(hn,null,i.slice()):Zg(i)?cs(i):jt(Ou,null,String(i))}function cs(i){return i.el===null&&i.patchFlag!==-1||i.memo?i:ha(i)}function Zd(i,e){let t=0;const{shapeFlag:n}=i;if(e==null)e=null;else if(it(e))t=16;else if(typeof e=="object")if(n&65){const r=e.default;r&&(r._c&&(r._d=!1),Zd(i,r()),r._c&&(r._d=!0));return}else{t=32;const r=e._;!r&&!zg(e)?e._ctx=Vi:r===3&&Vi&&(Vi.slots._===1?e._=1:(e._=2,i.patchFlag|=1024))}else ot(e)?(e={default:e,_ctx:Vi},t=32):(e=String(e),n&64?(t=16,e=[Kd(e)]):t=8);i.children=e,i.shapeFlag|=t}function jS(...i){const e={};for(let t=0;t<i.length;t++){const n=i[t];for(const r in n)if(r==="class")e.class!==n.class&&(e.class=Wi([e.class,n.class]));else if(r==="style")e.style=Ol([e.style,n.style]);else if(Ru(r)){const s=e[r],o=n[r];o&&s!==o&&!(it(s)&&s.includes(o))&&(e[r]=s?[].concat(s,o):o)}else r!==""&&(e[r]=n[r])}return e}function rr(i,e,t,n=null){yr(i,e,7,[t,n])}const KS=Fg();let ZS=0;function JS(i,e,t){const n=i.type,r=(e?e.appContext:i.appContext)||KS,s={uid:ZS++,vnode:i,type:n,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new yv(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Hg(n,r),emitsOptions:Og(n,r),emit:null,emitted:null,propsDefaults:Ft,inheritAttrs:n.inheritAttrs,ctx:Ft,data:Ft,props:Ft,attrs:Ft,slots:Ft,refs:Ft,setupState:Ft,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=CS.bind(null,s),i.ce&&i.ce(s),s}let Kn=null;const QS=()=>Kn||Vi;let au,fh;{const i=Lu(),e=(t,n)=>{let r;return(r=i[t])||(r=i[t]=[]),r.push(n),s=>{r.length>1?r.forEach(o=>o(s)):r[0](s)}};au=e("__VUE_INSTANCE_SETTERS__",t=>Kn=t),fh=e("__VUE_SSR_SETTERS__",t=>bl=t)}const kl=i=>{const e=Kn;return au(i),i.scope.on(),()=>{i.scope.off(),au(e)}},Kp=()=>{Kn&&Kn.scope.off(),au(null)};function Qg(i){return i.vnode.shapeFlag&4}let bl=!1;function ey(i,e=!1,t=!1){e&&fh(e);const{props:n,children:r}=i.vnode,s=Qg(i);US(i,n,s,e),BS(i,r,t||e);const o=s?ty(i,e):void 0;return e&&fh(!1),o}function ty(i,e){const t=i.type;i.accessCache=Object.create(null),i.proxy=new Proxy(i.ctx,vS);const{setup:n}=t;if(n){Wr();const r=i.setupContext=n.length>1?iy(i):null,s=kl(i),o=Bl(n,i,0,[i.props,r]),a=J_(o);if(Xr(),s(),(a||i.sp)&&!il(i)&&Rg(i),a){if(o.then(Kp,Kp),e)return o.then(l=>{Zp(i,l)}).catch(l=>{Uu(l,i,0)});i.asyncDep=o}else Zp(i,o)}else e0(i)}function Zp(i,e,t){ot(e)?i.type.__ssrInlineRender?i.ssrRender=e:i.render=e:Ht(e)&&(i.setupState=yg(e)),e0(i)}function e0(i,e,t){const n=i.type;i.render||(i.render=n.render||gr);{const r=kl(i);Wr();try{SS(i)}finally{Xr(),r()}}}const ny={get(i,e){return Pn(i,"get",""),i[e]}};function iy(i){const e=t=>{i.exposed=t||{}};return{attrs:new Proxy(i.attrs,ny),slots:i.slots,emit:i.emit,expose:e}}function Bu(i){return i.exposed?i.exposeProxy||(i.exposeProxy=new Proxy(yg(Hv(i.exposed)),{get(e,t){if(t in e)return e[t];if(t in rl)return rl[t](i)},has(e,t){return t in e||t in rl}})):i.proxy}function ry(i){return ot(i)&&"__vccOpts"in i}const sy=(i,e)=>qv(i,e,bl),oy="3.5.27";/**
* @vue/runtime-dom v3.5.27
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let hh;const Jp=typeof window<"u"&&window.trustedTypes;if(Jp)try{hh=Jp.createPolicy("vue",{createHTML:i=>i})}catch{}const t0=hh?i=>hh.createHTML(i):i=>i,ay="http://www.w3.org/2000/svg",ly="http://www.w3.org/1998/Math/MathML",Lr=typeof document<"u"?document:null,Qp=Lr&&Lr.createElement("template"),cy={insert:(i,e,t)=>{e.insertBefore(i,t||null)},remove:i=>{const e=i.parentNode;e&&e.removeChild(i)},createElement:(i,e,t,n)=>{const r=e==="svg"?Lr.createElementNS(ay,i):e==="mathml"?Lr.createElementNS(ly,i):t?Lr.createElement(i,{is:t}):Lr.createElement(i);return i==="select"&&n&&n.multiple!=null&&r.setAttribute("multiple",n.multiple),r},createText:i=>Lr.createTextNode(i),createComment:i=>Lr.createComment(i),setText:(i,e)=>{i.nodeValue=e},setElementText:(i,e)=>{i.textContent=e},parentNode:i=>i.parentNode,nextSibling:i=>i.nextSibling,querySelector:i=>Lr.querySelector(i),setScopeId(i,e){i.setAttribute(e,"")},insertStaticContent(i,e,t,n,r,s){const o=t?t.previousSibling:e.lastChild;if(r&&(r===s||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),t),!(r===s||!(r=r.nextSibling)););else{Qp.innerHTML=t0(n==="svg"?`<svg>${i}</svg>`:n==="mathml"?`<math>${i}</math>`:i);const a=Qp.content;if(n==="svg"||n==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},uy=Symbol("_vtc");function fy(i,e,t){const n=i[uy];n&&(e=(e?[e,...n]:[...n]).join(" ")),e==null?i.removeAttribute("class"):t?i.setAttribute("class",e):i.className=e}const lu=Symbol("_vod"),n0=Symbol("_vsh"),hy={name:"show",beforeMount(i,{value:e},{transition:t}){i[lu]=i.style.display==="none"?"":i.style.display,t&&e?t.beforeEnter(i):Ra(i,e)},mounted(i,{value:e},{transition:t}){t&&e&&t.enter(i)},updated(i,{value:e,oldValue:t},{transition:n}){!e!=!t&&(n?e?(n.beforeEnter(i),Ra(i,!0),n.enter(i)):n.leave(i,()=>{Ra(i,!1)}):Ra(i,e))},beforeUnmount(i,{value:e}){Ra(i,e)}};function Ra(i,e){i.style.display=e?i[lu]:"none",i[n0]=!e}const dy=Symbol(""),py=/(?:^|;)\s*display\s*:/;function my(i,e,t){const n=i.style,r=on(t);let s=!1;if(t&&!r){if(e)if(on(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&kc(n,a,"")}else for(const o in e)t[o]==null&&kc(n,o,"");for(const o in t)o==="display"&&(s=!0),kc(n,o,t[o])}else if(r){if(e!==t){const o=n[dy];o&&(t+=";"+o),n.cssText=t,s=py.test(t)}}else e&&i.removeAttribute("style");lu in i&&(i[lu]=s?n.display:"",i[n0]&&(n.display="none"))}const em=/\s*!important$/;function kc(i,e,t){if(it(t))t.forEach(n=>kc(i,e,n));else if(t==null&&(t=""),e.startsWith("--"))i.setProperty(e,t);else{const n=_y(i,e);em.test(t)?i.setProperty(mo(n),t.replace(em,""),"important"):i[n]=t}}const tm=["Webkit","Moz","ms"],rf={};function _y(i,e){const t=rf[e];if(t)return t;let n=Es(e);if(n!=="filter"&&n in i)return rf[e]=n;n=tg(n);for(let r=0;r<tm.length;r++){const s=tm[r]+n;if(s in i)return rf[e]=s}return e}const nm="http://www.w3.org/1999/xlink";function im(i,e,t,n,r,s=Sv(e)){n&&e.startsWith("xlink:")?t==null?i.removeAttributeNS(nm,e.slice(6,e.length)):i.setAttributeNS(nm,e,t):t==null||s&&!ig(t)?i.removeAttribute(e):i.setAttribute(e,s?"":Ds(t)?String(t):t)}function rm(i,e,t,n,r){if(e==="innerHTML"||e==="textContent"){t!=null&&(i[e]=e==="innerHTML"?t0(t):t);return}const s=i.tagName;if(e==="value"&&s!=="PROGRESS"&&!s.includes("-")){const a=s==="OPTION"?i.getAttribute("value")||"":i.value,l=t==null?i.type==="checkbox"?"on":"":String(t);(a!==l||!("_value"in i))&&(i.value=l),t==null&&i.removeAttribute(e),i._value=t;return}let o=!1;if(t===""||t==null){const a=typeof i[e];a==="boolean"?t=ig(t):t==null&&a==="string"?(t="",o=!0):a==="number"&&(t=0,o=!0)}try{i[e]=t}catch{}o&&i.removeAttribute(r||e)}function Wo(i,e,t,n){i.addEventListener(e,t,n)}function gy(i,e,t,n){i.removeEventListener(e,t,n)}const sm=Symbol("_vei");function xy(i,e,t,n,r=null){const s=i[sm]||(i[sm]={}),o=s[e];if(n&&o)o.value=n;else{const[a,l]=vy(e);if(n){const c=s[e]=My(n,r);Wo(i,a,c,l)}else o&&(gy(i,a,o,l),s[e]=void 0)}}const om=/(?:Once|Passive|Capture)$/;function vy(i){let e;if(om.test(i)){e={};let n;for(;n=i.match(om);)i=i.slice(0,i.length-n[0].length),e[n[0].toLowerCase()]=!0}return[i[2]===":"?i.slice(3):mo(i.slice(2)),e]}let sf=0;const Sy=Promise.resolve(),yy=()=>sf||(Sy.then(()=>sf=0),sf=Date.now());function My(i,e){const t=n=>{if(!n._vts)n._vts=Date.now();else if(n._vts<=t.attached)return;yr(by(n,t.value),e,5,[n])};return t.value=i,t.attached=yy(),t}function by(i,e){if(it(e)){const t=i.stopImmediatePropagation;return i.stopImmediatePropagation=()=>{t.call(i),i._stopped=!0},e.map(n=>r=>!r._stopped&&n&&n(r))}else return e}const am=i=>i.charCodeAt(0)===111&&i.charCodeAt(1)===110&&i.charCodeAt(2)>96&&i.charCodeAt(2)<123,Ey=(i,e,t,n,r,s)=>{const o=r==="svg";e==="class"?fy(i,n,o):e==="style"?my(i,t,n):Ru(e)?Ud(e)||xy(i,e,t,n,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Ty(i,e,n,o))?(rm(i,e,n),!i.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&im(i,e,n,o,s,e!=="value")):i._isVueCE&&(/[A-Z]/.test(e)||!on(n))?rm(i,Es(e),n,s,e):(e==="true-value"?i._trueValue=n:e==="false-value"&&(i._falseValue=n),im(i,e,n,o))};function Ty(i,e,t,n){if(n)return!!(e==="innerHTML"||e==="textContent"||e in i&&am(e)&&ot(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&i.tagName==="IFRAME"||e==="form"||e==="list"&&i.tagName==="INPUT"||e==="type"&&i.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=i.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return am(e)&&on(t)?!1:e in i}const lm=i=>{const e=i.props["onUpdate:modelValue"]||!1;return it(e)?t=>Nc(e,t):e};function Ay(i){i.target.composing=!0}function cm(i){const e=i.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const of=Symbol("_assign");function um(i,e,t){return e&&(i=i.trim()),t&&(i=Od(i)),i}const af={created(i,{modifiers:{lazy:e,trim:t,number:n}},r){i[of]=lm(r);const s=n||r.props&&r.props.type==="number";Wo(i,e?"change":"input",o=>{o.target.composing||i[of](um(i.value,t,s))}),(t||s)&&Wo(i,"change",()=>{i.value=um(i.value,t,s)}),e||(Wo(i,"compositionstart",Ay),Wo(i,"compositionend",cm),Wo(i,"change",cm))},mounted(i,{value:e}){i.value=e??""},beforeUpdate(i,{value:e,oldValue:t,modifiers:{lazy:n,trim:r,number:s}},o){if(i[of]=lm(o),i.composing)return;const a=(s||i.type==="number")&&!/^0\d/.test(i.value)?Od(i.value):i.value,l=e??"";a!==l&&(document.activeElement===i&&i.type!=="range"&&(n&&e===t||r&&i.value.trim()===l)||(i.value=l))}},wy=["ctrl","shift","alt","meta"],Cy={stop:i=>i.stopPropagation(),prevent:i=>i.preventDefault(),self:i=>i.target!==i.currentTarget,ctrl:i=>!i.ctrlKey,shift:i=>!i.shiftKey,alt:i=>!i.altKey,meta:i=>!i.metaKey,left:i=>"button"in i&&i.button!==0,middle:i=>"button"in i&&i.button!==1,right:i=>"button"in i&&i.button!==2,exact:(i,e)=>wy.some(t=>i[`${t}Key`]&&!e.includes(t))},Ry=(i,e)=>{const t=i._withMods||(i._withMods={}),n=e.join(".");return t[n]||(t[n]=((r,...s)=>{for(let o=0;o<e.length;o++){const a=Cy[e[o]];if(a&&a(r,e))return}return i(r,...s)}))},Py=Bn({patchProp:Ey},cy);let fm;function Dy(){return fm||(fm=zS(Py))}const Ly=((...i)=>{const e=Dy().createApp(...i),{mount:t}=e;return e.mount=n=>{const r=Uy(n);if(!r)return;const s=e._component;!ot(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const o=t(r,!1,Iy(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e});function Iy(i){if(i instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&i instanceof MathMLElement)return"mathml"}function Uy(i){return on(i)?document.querySelector(i):i}function Ir(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function i0(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}/*!
 * GSAP 3.14.2
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ci={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},da={duration:.5,overwrite:!1,delay:0},Jd,En,Vt,Hi=1e8,Nt=1/Hi,dh=Math.PI*2,Ny=dh/4,Fy=0,r0=Math.sqrt,Oy=Math.cos,By=Math.sin,yn=function(e){return typeof e=="string"},Kt=function(e){return typeof e=="function"},$r=function(e){return typeof e=="number"},Qd=function(e){return typeof e>"u"},Mr=function(e){return typeof e=="object"},ai=function(e){return e!==!1},ep=function(){return typeof window<"u"},$l=function(e){return Kt(e)||yn(e)},s0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Nn=Array.isArray,ky=/random\([^)]+\)/g,zy=/,\s*/g,hm=/(?:-?\.?\d|\.)+/gi,o0=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,qo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,lf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,a0=/[+-]=-?[.\d]+/,Vy=/[^,'"\[\]\s]+/gi,Hy=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Wt,ar,ph,tp,Pi={},cu={},l0,c0=function(e){return(cu=pa(e,Pi))&&hi},np=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},El=function(e,t){return!t&&console.warn(e)},u0=function(e,t){return e&&(Pi[e]=t)&&cu&&(cu[e]=t)||Pi},Tl=function(){return 0},Gy={suppressEvents:!0,isStart:!0,kill:!1},zc={suppressEvents:!0,kill:!1},Wy={suppressEvents:!0},ip={},Ss=[],mh={},f0,yi={},cf={},dm=30,Vc=[],rp="",sp=function(e){var t=e[0],n,r;if(Mr(t)||Kt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Vc.length;r--&&!Vc[r].targetTest(t););n=Vc[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new N0(e[r],n)))||e.splice(r,1);return e},no=function(e){return e._gsap||sp(Gi(e))[0]._gsap},h0=function(e,t,n){return(n=e[t])&&Kt(n)?e[t]():Qd(n)&&e.getAttribute&&e.getAttribute(t)||n},li=function(e,t){return(e=e.split(",")).forEach(t)||e},Jt=function(e){return Math.round(e*1e5)/1e5||0},Gt=function(e){return Math.round(e*1e7)/1e7||0},na=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},Xy=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},uu=function(){var e=Ss.length,t=Ss.slice(0),n,r;for(mh={},Ss.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},op=function(e){return!!(e._initted||e._startAt||e.add)},d0=function(e,t,n,r){Ss.length&&!En&&uu(),e.render(t,n,!!(En&&t<0&&op(e))),Ss.length&&!En&&uu()},p0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Vy).length<2?t:yn(e)?e.trim():e},m0=function(e){return e},Di=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Yy=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},pa=function(e,t){for(var n in t)e[n]=t[n];return e},pm=function i(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Mr(t[n])?i(e[n]||(e[n]={}),t[n]):t[n]);return e},fu=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},ol=function(e){var t=e.parent||Wt,n=e.keyframes?Yy(Nn(e.keyframes)):Di;if(ai(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},qy=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},_0=function(e,t,n,r,s){var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},ku=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},As=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},io=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},$y=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},_h=function(e,t,n,r){return e._startAt&&(En?e._startAt.revert(zc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},jy=function i(e){return!e||e._ts&&i(e.parent)},mm=function(e){return e._repeat?ma(e._tTime,e=e.duration()+e._rDelay)*e:0},ma=function(e,t){var n=Math.floor(e=Gt(e/t));return e&&n===e?n-1:n},hu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},zu=function(e){return e._end=Gt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Nt)||0))},Vu=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Gt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),zu(e),n._dirty||io(n,e)),e},g0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=hu(e.rawTime(),t),(!t._dur||zl(0,t.totalDuration(),n)-t._tTime>Nt)&&t.render(n,!0)),io(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Nt}},fr=function(e,t,n,r){return t.parent&&As(t),t._start=Gt(($r(n)?n:n||e!==Wt?Ui(e,n,t):e._time)+t._delay),t._end=Gt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),_0(e,t,"_first","_last",e._sort?"_start":0),gh(t)||(e._recent=t),r||g0(e,t),e._ts<0&&Vu(e,e._tTime),e},x0=function(e,t){return(Pi.ScrollTrigger||np("scrollTrigger",t))&&Pi.ScrollTrigger.create(t,e)},v0=function(e,t,n,r,s){if(lp(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!En&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&f0!==bi.frame)return Ss.push(e),e._lazy=[s,r],1},Ky=function i(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||i(t))},gh=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Zy=function(e,t,n,r){var s=e.ratio,o=t<0||!t&&(!e._start&&Ky(e)&&!(!e._initted&&gh(e))||(e._ts<0||e._dp._ts<0)&&!gh(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=zl(0,e._tDur,t),u=ma(l,a),e._yoyo&&u&1&&(o=1-o),u!==ma(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||En||r||e._zTime===Nt||!t&&e._zTime){if(!e._initted&&v0(e,t,r,n,l))return;for(f=e._zTime,e._zTime=t||(n?Nt:0),n||(n=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&_h(e,t,n,!0),e._onUpdate&&!n&&Ai(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Ai(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&As(e,1),!n&&!En&&(Ai(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Jy=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},_a=function(e,t,n,r){var s=e._repeat,o=Gt(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Gt(o*(s+1)+e._rDelay*s):o,a>0&&!r&&Vu(e,e._tTime=e._tDur*a),e.parent&&zu(e),n||io(e.parent,e),e},_m=function(e){return e instanceof Zn?io(e):_a(e,e._dur)},Qy={_start:0,endTime:Tl,totalDuration:Tl},Ui=function i(e,t,n){var r=e.labels,s=e._recent||Qy,o=e.duration()>=Hi?s.endTime(!1):e._dur,a,l,c;return yn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Nn(n)?n[0]:n).totalDuration()),a>1?i(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},al=function(e,t,n){var r=$r(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ai(l.vars.inherit)&&l.parent;o.immediateRender=ai(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new sn(t[0],o,t[s+1])},Ls=function(e,t){return e||e===0?t(e):t},zl=function(e,t,n){return n<e?e:n>t?t:n},Dn=function(e,t){return!yn(e)||!(t=Hy.exec(e))?"":t[1]},eM=function(e,t,n){return Ls(n,function(r){return zl(e,t,r)})},xh=[].slice,S0=function(e,t){return e&&Mr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Mr(e[0]))&&!e.nodeType&&e!==ar},tM=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var s;return yn(r)&&!t||S0(r,1)?(s=n).push.apply(s,Gi(r)):n.push(r)})||n},Gi=function(e,t,n){return Vt&&!t&&Vt.selector?Vt.selector(e):yn(e)&&!n&&(ph||!ga())?xh.call((t||tp).querySelectorAll(e),0):Nn(e)?tM(e,n):S0(e)?xh.call(e,0):e?[e]:[]},vh=function(e){return e=Gi(e)[0]||El("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Gi(t,n.querySelectorAll?n:n===e?El("Invalid scope")||tp.createElement("div"):e)}},y0=function(e){return e.sort(function(){return .5-Math.random()})},M0=function(e){if(Kt(e))return e;var t=Mr(e)?e:{each:e},n=ro(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,f=r;return yn(r)?u=f={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],f=r[1]),function(d,h,g){var _=(g||t).length,m=o[_],p,y,E,S,b,C,w,N,v;if(!m){if(v=t.grid==="auto"?0:(t.grid||[1,Hi])[1],!v){for(w=-Hi;w<(w=g[v++].getBoundingClientRect().left)&&v<_;);v<_&&v--}for(m=o[_]=[],p=l?Math.min(v,_)*u-.5:r%v,y=v===Hi?0:l?_*f/v-.5:r/v|0,w=0,N=Hi,C=0;C<_;C++)E=C%v-p,S=y-(C/v|0),m[C]=b=c?Math.abs(c==="y"?S:E):r0(E*E+S*S),b>w&&(w=b),b<N&&(N=b);r==="random"&&y0(m),m.max=w-N,m.min=N,m.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(v>_?_-1:c?c==="y"?_/v:v:Math.max(v,_/v))||0)*(r==="edges"?-1:1),m.b=_<0?s-_:s,m.u=Dn(t.amount||t.each)||0,n=n&&_<0?L0(n):n}return _=(m[d]-m.min)/m.max||0,Gt(m.b+(n?n(_):_)*m.v)+m.u}},Sh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=Gt(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+($r(n)?0:Dn(n))}},b0=function(e,t){var n=Nn(e),r,s;return!n&&Mr(e)&&(r=n=e.radius||Hi,e.values?(e=Gi(e.values),(s=!$r(e[0]))&&(r*=r)):e=Sh(e.increment)),Ls(t,n?Kt(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Hi,u=0,f=e.length,d,h;f--;)s?(d=e[f].x-a,h=e[f].y-l,d=d*d+h*h):d=Math.abs(e[f]-a),d<c&&(c=d,u=f);return u=!r||c<=r?e[u]:o,s||u===o||$r(o)?u:u+Dn(o)}:Sh(e))},E0=function(e,t,n,r){return Ls(Nn(e)?!t:n===!0?!!(n=0):!r,function(){return Nn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},nM=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(s,o){return o(s)},r)}},iM=function(e,t){return function(n){return e(parseFloat(n))+(t||Dn(n))}},rM=function(e,t,n){return A0(e,t,0,1,n)},T0=function(e,t,n){return Ls(n,function(r){return e[~~t(r)]})},sM=function i(e,t,n){var r=t-e;return Nn(e)?T0(e,i(0,e.length),t):Ls(n,function(s){return(r+(s-e)%r)%r+e})},oM=function i(e,t,n){var r=t-e,s=r*2;return Nn(e)?T0(e,i(0,e.length-1),t):Ls(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},Al=function(e){return e.replace(ky,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(zy);return E0(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},A0=function(e,t,n,r,s){var o=t-e,a=r-n;return Ls(s,function(l){return n+((l-e)/o*a||0)})},aM=function i(e,t,n,r){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var o=yn(e),a={},l,c,u,f,d;if(n===!0&&(r=1)&&(n=null),o)e={p:e},t={p:t};else if(Nn(e)&&!Nn(t)){for(u=[],f=e.length,d=f-2,c=1;c<f;c++)u.push(i(e[c-1],e[c]));f--,s=function(g){g*=f;var _=Math.min(d,~~g);return u[_](g-_)},n=t}else r||(e=pa(Nn(e)?[]:{},e));if(!u){for(l in t)ap.call(a,e,l,"get",t[l]);s=function(g){return fp(g,a)||(o?e.p:e)}}}return Ls(n,s)},gm=function(e,t,n){var r=e.labels,s=Hi,o,a,l;for(o in r)a=r[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},Ai=function(e,t,n){var r=e.vars,s=r[t],o=Vt,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,n&&Ss.length&&uu(),a&&(Vt=a),u=l?s.apply(c,l):s.call(c),Vt=o,u},Wa=function(e){return As(e),e.scrollTrigger&&e.scrollTrigger.kill(!!En),e.progress()<1&&Ai(e,"onInterrupt"),e},$o,w0=[],C0=function(e){if(e)if(e=!e.name&&e.default||e,ep()||e.headless){var t=e.name,n=Kt(e),r=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Tl,render:fp,add:ap,kill:bM,modifier:MM,rawVars:0},o={targetTest:0,get:0,getSetter:up,aliases:{},register:0};if(ga(),e!==r){if(yi[t])return;Di(r,Di(fu(e,s),o)),pa(r.prototype,pa(s,fu(e,o))),yi[r.prop=t]=r,e.targetTest&&(Vc.push(r),ip[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}u0(t,r),e.register&&e.register(hi,r,ci)}else w0.push(e)},Ut=255,Xa={aqua:[0,Ut,Ut],lime:[0,Ut,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ut],navy:[0,0,128],white:[Ut,Ut,Ut],olive:[128,128,0],yellow:[Ut,Ut,0],orange:[Ut,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ut,0,0],pink:[Ut,192,203],cyan:[0,Ut,Ut],transparent:[Ut,Ut,Ut,0]},uf=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ut+.5|0},R0=function(e,t,n){var r=e?$r(e)?[e>>16,e>>8&Ut,e&Ut]:0:Xa.black,s,o,a,l,c,u,f,d,h,g;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Xa[e])r=Xa[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Ut,r&Ut,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Ut,e&Ut]}else if(e.substr(0,3)==="hsl"){if(r=g=e.match(hm),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=uf(l+1/3,s,o),r[1]=uf(l,s,o),r[2]=uf(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(o0),n&&r.length<4&&(r[3]=1),r}else r=e.match(hm)||Xa.transparent;r=r.map(Number)}return t&&!g&&(s=r[0]/Ut,o=r[1]/Ut,a=r[2]/Ut,f=Math.max(s,o,a),d=Math.min(s,o,a),u=(f+d)/2,f===d?l=c=0:(h=f-d,c=u>.5?h/(2-f-d):h/(f+d),l=f===s?(o-a)/h+(o<a?6:0):f===o?(a-s)/h+2:(s-o)/h+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},P0=function(e){var t=[],n=[],r=-1;return e.split(ys).forEach(function(s){var o=s.match(qo)||[];t.push.apply(t,o),n.push(r+=o.length+1)}),t.c=n,t},xm=function(e,t,n){var r="",s=(e+r).match(ys),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return e;if(s=s.map(function(d){return(d=R0(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=P0(e),l=n.c,l.join(r)!==u.c.join(r)))for(c=e.replace(ys,"1").split(qo),f=c.length-1;a<f;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(ys),f=c.length-1;a<f;a++)r+=c[a]+s[a];return r+c[f]},ys=(function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Xa)i+="|"+e+"\\b";return new RegExp(i+")","gi")})(),lM=/hsl[a]?\(/,D0=function(e){var t=e.join(" "),n;if(ys.lastIndex=0,ys.test(t))return n=lM.test(t),e[1]=xm(e[1],n),e[0]=xm(e[0],n,P0(e[1])),!0},wl,bi=(function(){var i=Date.now,e=500,t=33,n=i(),r=n,s=1e3/240,o=s,a=[],l,c,u,f,d,h,g=function _(m){var p=i()-r,y=m===!0,E,S,b,C;if((p>e||p<0)&&(n+=p-t),r+=p,b=r-n,E=b-o,(E>0||y)&&(C=++f.frame,d=b-f.time*1e3,f.time=b=b/1e3,o+=E+(E>=s?4:s-E),S=1),y||(l=c(_)),S)for(h=0;h<a.length;h++)a[h](b,d,C,m)};return f={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){l0&&(!ph&&ep()&&(ar=ph=window,tp=ar.document||{},Pi.gsap=hi,(ar.gsapVersions||(ar.gsapVersions=[])).push(hi.version),c0(cu||ar.GreenSockGlobals||!ar.gsap&&ar||{}),w0.forEach(C0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(m){return setTimeout(m,o-f.time*1e3+1|0)},wl=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),wl=0,c=Tl},lagSmoothing:function(m,p){e=m||1/0,t=Math.min(p||33,e)},fps:function(m){s=1e3/(m||240),o=f.time*1e3+s},add:function(m,p,y){var E=p?function(S,b,C,w){m(S,b,C,w),f.remove(E)}:m;return f.remove(m),a[y?"unshift":"push"](E),ga(),E},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&h>=p&&h--},_listeners:a},f})(),ga=function(){return!wl&&bi.wake()},pt={},cM=/^[\d.\-M][\d.\-,\s]/,uM=/["']/g,fM=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(uM,"").trim():+c,r=l.substr(a+1).trim();return t},hM=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},dM=function(e){var t=(e+"").split("("),n=pt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[fM(t[1])]:hM(e).split(",").map(p0)):pt._CE&&cM.test(e)?pt._CE("",e):n},L0=function(e){return function(t){return 1-e(1-t)}},I0=function i(e,t){for(var n=e._first,r;n;)n instanceof Zn?i(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?i(n.timeline,t):(r=n._ease,n._ease=n._yEase,n._yEase=r,n._yoyo=t)),n=n._next},ro=function(e,t){return e&&(Kt(e)?e:pt[e]||dM(e))||t},_o=function(e,t,n,r){n===void 0&&(n=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:r},o;return li(e,function(a){pt[a]=Pi[a]=s,pt[o=a.toLowerCase()]=n;for(var l in s)pt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=pt[a+"."+l]=s[l]}),s},U0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},ff=function i(e,t,n){var r=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/dh*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*By((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:U0(a);return s=dh/s,l.config=function(c,u){return i(e,c,u)},l},hf=function i(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:U0(n);return r.config=function(s){return i(e,s)},r};li("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var t=e<5?e+1:e;_o(i+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});pt.Linear.easeNone=pt.none=pt.Linear.easeIn;_o("Elastic",ff("in"),ff("out"),ff());(function(i,e){var t=1/e,n=2*t,r=2.5*t,s=function(a){return a<t?i*a*a:a<n?i*Math.pow(a-1.5/e,2)+.75:a<r?i*(a-=2.25/e)*a+.9375:i*Math.pow(a-2.625/e,2)+.984375};_o("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);_o("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});_o("Circ",function(i){return-(r0(1-i*i)-1)});_o("Sine",function(i){return i===1?1:-Oy(i*Ny)+1});_o("Back",hf("in"),hf("out"),hf());pt.SteppedEase=pt.steps=Pi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),s=t?1:0,o=1-Nt;return function(a){return((r*zl(0,o,a)|0)+s)*n}}};da.ease=pt["quad.out"];li("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return rp+=i+","+i+"Params,"});var N0=function(e,t){this.id=Fy++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:h0,this.set=t?t.getSetter:up},Cl=(function(){function i(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,_a(this,+t.duration,1,1),this.data=t.data,Vt&&(this._ctx=Vt,Vt.data.push(this)),wl||bi.wake()}var e=i.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,_a(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(ga(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Vu(this,n),!s._dp||s.parent||g0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&fr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===Nt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),d0(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+mm(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+mm(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?ma(this._tTime,s)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-Nt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?hu(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Nt?0:this._rts,this.totalTime(zl(-Math.abs(this._delay),this.totalDuration(),s),r!==!1),zu(this),$y(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(ga(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Nt&&(this._tTime-=Nt)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=Gt(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&fr(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(ai(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?hu(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Wy);var r=En;return En=n,op(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),En=r,this},e.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,_m(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,_m(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(Ui(this,n),ai(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,ai(r)),this._dur||(this._zTime=-Nt),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Nt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Nt,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-Nt)},e.eventCallback=function(n,r,s){var o=this.vars;return arguments.length>1?(r?(o[n]=r,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete o[n],this):o[n]},e.then=function(n){var r=this,s=r._prom;return new Promise(function(o){var a=Kt(n)?n:m0,l=function(){var u=r.then;r.then=null,s&&s(),Kt(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=u),o(a),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){Wa(this)},i})();Di(Cl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Nt,_prom:0,_ps:!1,_rts:1});var Zn=(function(i){i0(e,i);function e(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ai(n.sortChildren),Wt&&fr(n.parent||Wt,Ir(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&x0(Ir(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return al(0,arguments,this),this},t.from=function(r,s,o){return al(1,arguments,this),this},t.fromTo=function(r,s,o,a){return al(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,ol(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new sn(r,s,Ui(this,o),1),this},t.call=function(r,s,o){return fr(this,sn.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new sn(r,o,Ui(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,ol(o).immediateRender=ai(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,f){return a.startAt=o,ol(a).immediateRender=ai(a.immediateRender),this.staggerTo(r,s,a,l,c,u,f)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Gt(r),f=this._zTime<0!=r<0&&(this._initted||!c),d,h,g,_,m,p,y,E,S,b,C,w;if(this!==Wt&&u>l&&r>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),d=u,S=this._start,E=this._ts,p=!E,f&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(C=this._yoyo,m=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(m*100+r,s,o);if(d=Gt(u%m),u===l?(_=this._repeat,d=c):(b=Gt(u/m),_=~~b,_&&_===b&&(d=c,_--),d>c&&(d=c)),b=ma(this._tTime,m),!a&&this._tTime&&b!==_&&this._tTime-b*m-this._dur<=0&&(b=_),C&&_&1&&(d=c-d,w=1),_!==b&&!this._lock){var N=C&&b&1,v=N===(C&&_&1);if(_<b&&(N=!N),a=N?0:u%c?c:u,this._lock=1,this.render(a||(w?0:Gt(_*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Ai(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1,b=_),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,v&&(this._lock=2,a=N?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!p)return this;I0(this,w)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=Jy(this,Gt(a),Gt(d)),y&&(u-=d-(d=y._start))),this._tTime=u,this._time=d,this._act=!E,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&c&&!s&&!b&&(Ai(this,"onStart"),this._tTime!==u))return this;if(d>=a&&r>=0)for(h=this._first;h;){if(g=h._next,(h._act||d>=h._start)&&h._ts&&y!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(d-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(d-h._start)*h._ts,s,o),d!==this._time||!this._ts&&!p){y=0,g&&(u+=this._zTime=-Nt);break}}h=g}else{h=this._last;for(var M=r<0?r:d;h;){if(g=h._prev,(h._act||M<=h._end)&&h._ts&&y!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(M-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(M-h._start)*h._ts,s,o||En&&op(h)),d!==this._time||!this._ts&&!p){y=0,g&&(u+=this._zTime=M?-Nt:Nt);break}}h=g}}if(y&&!s&&(this.pause(),y.render(d>=a?0:-Nt)._zTime=d>=a?1:-1,this._ts))return this._start=S,zu(this),this.render(r,s,o);this._onUpdate&&!s&&Ai(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(S===this._start||Math.abs(E)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&As(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(Ai(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if($r(s)||(s=Ui(this,s,r)),!(r instanceof Cl)){if(Nn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(yn(r))return this.addLabel(r,s);if(Kt(r))r=sn.delayedCall(0,r);else return this}return this!==r?fr(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Hi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof sn?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return yn(r)?this.removeLabel(r):Kt(r)?this.killTweensOf(r):(r.parent===this&&ku(this,r),r===this._recent&&(this._recent=this._last),io(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Gt(bi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=Ui(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=sn.delayedCall(0,s||Tl,o);return a.data="isPause",this._hasPause=1,fr(this,a,Ui(this,r))},t.removePause=function(r){var s=this._first;for(r=Ui(this,r);s;)s._start===r&&s.data==="isPause"&&As(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)ds!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=Gi(r),l=this._first,c=$r(s),u;l;)l instanceof sn?Xy(l._targets,a)&&(c?(!ds||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=Ui(o,r),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,h,g=sn.to(o,Di({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Nt,onStart:function(){if(o.pause(),!h){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==m&&_a(g,m,0,1).render(g._time,!0,!0),h=1}u&&u.apply(g,f||[])}},s));return d?g.render(0):g},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,Di({startAt:{time:Ui(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),gm(this,Ui(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),gm(this,Ui(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+Nt)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(r=Gt(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return io(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),io(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=Hi,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,fr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Gt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;_a(o,o===Wt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(Wt._ts&&(d0(Wt,hu(r,Wt)),f0=bi.frame),bi.frame>=dm){dm+=Ci.autoSleep||120;var s=Wt._first;if((!s||!s._ts)&&Ci.autoSleep&&bi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||bi.sleep()}}},e})(Cl);Di(Zn.prototype,{_lock:0,_hasPause:0,_forcing:0});var pM=function(e,t,n,r,s,o,a){var l=new ci(this._pt,e,t,0,1,V0,null,s),c=0,u=0,f,d,h,g,_,m,p,y;for(l.b=n,l.e=r,n+="",r+="",(p=~r.indexOf("random("))&&(r=Al(r)),o&&(y=[n,r],o(y,e,t),n=y[0],r=y[1]),d=n.match(lf)||[];f=lf.exec(r);)g=f[0],_=r.substring(c,f.index),h?h=(h+1)%5:_.substr(-5)==="rgba("&&(h=1),g!==d[u++]&&(m=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:m,c:g.charAt(1)==="="?na(m,g)-m:parseFloat(g)-m,m:h&&h<4?Math.round:0},c=lf.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(a0.test(r)||p)&&(l.e=0),this._pt=l,l},ap=function(e,t,n,r,s,o,a,l,c,u){Kt(r)&&(r=r(s||0,e,o));var f=e[t],d=n!=="get"?n:Kt(f)?c?e[t.indexOf("set")||!Kt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,h=Kt(f)?c?vM:k0:cp,g;if(yn(r)&&(~r.indexOf("random(")&&(r=Al(r)),r.charAt(1)==="="&&(g=na(d,r)+(Dn(d)||0),(g||g===0)&&(r=g))),!u||d!==r||yh)return!isNaN(d*r)&&r!==""?(g=new ci(this._pt,e,t,+d||0,r-(d||0),typeof f=="boolean"?yM:z0,0,h),c&&(g.fp=c),a&&g.modifier(a,this,e),this._pt=g):(!f&&!(t in e)&&np(t,r),pM.call(this,e,t,d,r,h,l||Ci.stringFilter,c))},mM=function(e,t,n,r,s){if(Kt(e)&&(e=ll(e,s,t,n,r)),!Mr(e)||e.style&&e.nodeType||Nn(e)||s0(e))return yn(e)?ll(e,s,t,n,r):e;var o={},a;for(a in e)o[a]=ll(e[a],s,t,n,r);return o},F0=function(e,t,n,r,s,o){var a,l,c,u;if(yi[e]&&(a=new yi[e]).init(s,a.rawVars?t[e]:mM(t[e],r,s,o,n),n,r,o)!==!1&&(n._pt=l=new ci(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==$o))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},ds,yh,lp=function i(e,t,n){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,f=r.yoyoEase,d=r.keyframes,h=r.autoRevert,g=e._dur,_=e._startAt,m=e._targets,p=e.parent,y=p&&p.data==="nested"?p.vars.targets:m,E=e._overwrite==="auto"&&!Jd,S=e.timeline,b,C,w,N,v,M,F,B,V,Z,j,G,k;if(S&&(!d||!s)&&(s="none"),e._ease=ro(s,da.ease),e._yEase=f?L0(ro(f===!0?s:f,da.ease)):0,f&&e._yoyo&&!e._repeat&&(f=e._yEase,e._yEase=e._ease,e._ease=f),e._from=!S&&!!r.runBackwards,!S||d&&!r.stagger){if(B=m[0]?no(m[0]).harness:0,G=B&&r[B.prop],b=fu(r,ip),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!h?_.render(-1,!0):_.revert(u&&g?zc:Gy),_._lazy=0),o){if(As(e._startAt=sn.set(m,Di({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!_&&ai(l),startAt:null,delay:0,onUpdate:c&&function(){return Ai(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(En||!a&&!h)&&e._startAt.revert(zc),a&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&g&&!_){if(t&&(a=!1),w=Di({overwrite:!1,data:"isFromStart",lazy:a&&!_&&ai(l),immediateRender:a,stagger:0,parent:p},b),G&&(w[B.prop]=G),As(e._startAt=sn.set(m,w)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(En?e._startAt.revert(zc):e._startAt.render(-1,!0)),e._zTime=t,!a)i(e._startAt,Nt,Nt);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&ai(l)||l&&!g,C=0;C<m.length;C++){if(v=m[C],F=v._gsap||sp(m)[C]._gsap,e._ptLookup[C]=Z={},mh[F.id]&&Ss.length&&uu(),j=y===m?C:y.indexOf(v),B&&(V=new B).init(v,G||b,e,j,y)!==!1&&(e._pt=N=new ci(e._pt,v,V.name,0,1,V.render,V,0,V.priority),V._props.forEach(function($){Z[$]=N}),V.priority&&(M=1)),!B||G)for(w in b)yi[w]&&(V=F0(w,b,e,j,v,y))?V.priority&&(M=1):Z[w]=N=ap.call(e,v,w,"get",b[w],j,y,0,r.stringFilter);e._op&&e._op[C]&&e.kill(v,e._op[C]),E&&e._pt&&(ds=e,Wt.killTweensOf(v,Z,e.globalTime(t)),k=!e.parent,ds=0),e._pt&&l&&(mh[F.id]=1)}M&&H0(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!k,d&&t<=0&&S.render(Hi,!0,!0)},_M=function(e,t,n,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,d,h;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,h=e._targets.length;h--;){if(u=d[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return yh=1,e.vars[t]="+=0",lp(e,a),yh=0,l?El(t+" not eligible for reset"):1;c.push(u)}for(h=c.length;h--;)f=c[h],u=f._pt||f,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=Jt(n)+Dn(f.e)),f.b&&(f.b=u.s+Dn(f.b))},gM=function(e,t){var n=e[0]?no(e[0]).harness:0,r=n&&n.aliases,s,o,a,l;if(!r)return t;s=pa({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},xM=function(e,t,n,r){var s=t.ease||r||"power1.inOut",o,a;if(Nn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},ll=function(e,t,n,r,s){return Kt(e)?e.call(t,n,r,s):yn(e)&&~e.indexOf("random(")?Al(e):e},O0=rp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",B0={};li(O0+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return B0[i]=1});var sn=(function(i){i0(e,i);function e(n,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=i.call(this,o?r:ol(r))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,h=l.overwrite,g=l.keyframes,_=l.defaults,m=l.scrollTrigger,p=l.yoyoEase,y=r.parent||Wt,E=(Nn(n)||s0(n)?$r(n[0]):"length"in r)?[n]:Gi(n),S,b,C,w,N,v,M,F;if(a._targets=E.length?sp(E):El("GSAP target "+n+" not found. https://gsap.com",!Ci.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,g||d||$l(c)||$l(u)){if(r=a.vars,S=a.timeline=new Zn({data:"nested",defaults:_||{},targets:y&&y.data==="nested"?y.vars.targets:E}),S.kill(),S.parent=S._dp=Ir(a),S._start=0,d||$l(c)||$l(u)){if(w=E.length,M=d&&M0(d),Mr(d))for(N in d)~O0.indexOf(N)&&(F||(F={}),F[N]=d[N]);for(b=0;b<w;b++)C=fu(r,B0),C.stagger=0,p&&(C.yoyoEase=p),F&&pa(C,F),v=E[b],C.duration=+ll(c,Ir(a),b,v,E),C.delay=(+ll(u,Ir(a),b,v,E)||0)-a._delay,!d&&w===1&&C.delay&&(a._delay=u=C.delay,a._start+=u,C.delay=0),S.to(v,C,M?M(b,v,E):0),S._ease=pt.none;S.duration()?c=u=0:a.timeline=0}else if(g){ol(Di(S.vars.defaults,{ease:"none"})),S._ease=ro(g.ease||r.ease||"none");var B=0,V,Z,j;if(Nn(g))g.forEach(function(G){return S.to(E,G,">")}),S.duration();else{C={};for(N in g)N==="ease"||N==="easeEach"||xM(N,g[N],C,g.easeEach);for(N in C)for(V=C[N].sort(function(G,k){return G.t-k.t}),B=0,b=0;b<V.length;b++)Z=V[b],j={ease:Z.e,duration:(Z.t-(b?V[b-1].t:0))/100*c},j[N]=Z.v,S.to(E,j,B),B+=j.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return h===!0&&!Jd&&(ds=Ir(a),Wt.killTweensOf(E),ds=0),fr(y,Ir(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(f||!c&&!g&&a._start===Gt(y._time)&&ai(f)&&jy(Ir(a))&&y.data!=="nested")&&(a._tTime=-Nt,a.render(Math.max(0,-u)||0)),m&&x0(Ir(a),m),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,f=r>l-Nt&&!u?l:r<Nt?0:r,d,h,g,_,m,p,y,E,S;if(!c)Zy(this,r,s,o);else if(f!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=f,E=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+r,s,o);if(d=Gt(f%_),f===l?(g=this._repeat,d=c):(m=Gt(f/_),g=~~m,g&&g===m?(d=c,g--):d>c&&(d=c)),p=this._yoyo&&g&1,p&&(S=this._yEase,d=c-d),m=ma(this._tTime,_),d===a&&!o&&this._initted&&g===m)return this._tTime=f,this;g!==m&&(E&&this._yEase&&I0(E,p),this.vars.repeatRefresh&&!p&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(Gt(_*g),!0).invalidate()._lock=0))}if(!this._initted){if(v0(this,u?r:d,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=y=(S||this._ease)(d/c),this._from&&(this.ratio=y=1-y),!a&&f&&!s&&!m&&(Ai(this,"onStart"),this._tTime!==f))return this;for(h=this._pt;h;)h.r(y,h.d),h=h._next;E&&E.render(r<0?r:E._dur*E._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&_h(this,r,s,o),Ai(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!s&&this.parent&&Ai(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&_h(this,r,!0,!0),(r||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&As(this,1),!s&&!(u&&!a)&&(f||a||p)&&(Ai(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){wl||bi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||lp(this,c),u=this._ease(c/this._dur),_M(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(Vu(this,0),this.parent||_0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Wa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!En),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,ds&&ds.vars.overwrite!==!0)._first||Wa(this),this.parent&&o!==this.timeline.totalDuration()&&_a(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?Gi(r):a,c=this._ptLookup,u=this._pt,f,d,h,g,_,m,p;if((!s||s==="all")&&qy(a,l))return s==="all"&&(this._pt=0),Wa(this);for(f=this._op=this._op||[],s!=="all"&&(yn(s)&&(_={},li(s,function(y){return _[y]=1}),s=_),s=gM(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],s==="all"?(f[p]=s,g=d,h={}):(h=f[p]=f[p]||{},g=s);for(_ in g)m=d&&d[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&ku(this,m,"_pt"),delete d[_]),h!=="all"&&(h[_]=1)}return this._initted&&!this._pt&&u&&Wa(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return al(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return al(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return Wt.killTweensOf(r,s,o)},e})(Cl);Di(sn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});li("staggerTo,staggerFrom,staggerFromTo",function(i){sn[i]=function(){var e=new Zn,t=xh.call(arguments,0);return t.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,t)}});var cp=function(e,t,n){return e[t]=n},k0=function(e,t,n){return e[t](n)},vM=function(e,t,n,r){return e[t](r.fp,n)},SM=function(e,t,n){return e.setAttribute(t,n)},up=function(e,t){return Kt(e[t])?k0:Qd(e[t])&&e.setAttribute?SM:cp},z0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},yM=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},V0=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},fp=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},MM=function(e,t,n,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,n),s=o},bM=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?ku(this,t,"_pt"):t.dep||(n=1),t=r;return!n},EM=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},H0=function(e){for(var t=e._pt,n,r,s,o;t;){for(n=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=n}e._pt=s},ci=(function(){function i(t,n,r,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=r,this.r=a||z0,this.d=l||this,this.set=c||cp,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=i.prototype;return e.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=EM,this.m=n,this.mt=s,this.tween=r},i})();li(rp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(i){return ip[i]=1});Pi.TweenMax=Pi.TweenLite=sn;Pi.TimelineLite=Pi.TimelineMax=Zn;Wt=new Zn({sortChildren:!1,defaults:da,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ci.stringFilter=D0;var so=[],Hc={},TM=[],vm=0,AM=0,df=function(e){return(Hc[e]||TM).map(function(t){return t()})},Mh=function(){var e=Date.now(),t=[];e-vm>2&&(df("matchMediaInit"),so.forEach(function(n){var r=n.queries,s=n.conditions,o,a,l,c;for(a in r)o=ar.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),df("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),vm=e,df("matchMedia"))},G0=(function(){function i(t,n){this.selector=n&&vh(n),this.data=[],this._r=[],this.isReverted=!1,this.id=AM++,t&&this.add(t)}var e=i.prototype;return e.add=function(n,r,s){Kt(n)&&(s=r,r=n,n=Kt);var o=this,a=function(){var c=Vt,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=vh(s)),Vt=o,f=r.apply(o,arguments),Kt(f)&&o._r.push(f),Vt=c,o.selector=u,o.isReverted=!1,f};return o.last=a,n===Kt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var r=Vt;Vt=null,n(this),Vt=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof sn&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Zn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof sn)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r)for(var o=so.length;o--;)so[o].id===this.id&&so.splice(o,1)},e.revert=function(n){this.kill(n||{})},i})(),wM=(function(){function i(t){this.contexts=[],this.scope=t,Vt&&Vt.data.push(this)}var e=i.prototype;return e.add=function(n,r,s){Mr(n)||(n={matches:n});var o=new G0(0,s||this.scope),a=o.conditions={},l,c,u;Vt&&!o.selector&&(o.selector=Vt.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=n;for(c in n)c==="all"?u=1:(l=ar.matchMedia(n[c]),l&&(so.indexOf(o)<0&&so.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Mh):l.addEventListener("change",Mh)));return u&&r(o,function(f){return o.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i})(),du={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return C0(r)})},timeline:function(e){return new Zn(e)},getTweensOf:function(e,t){return Wt.getTweensOf(e,t)},getProperty:function(e,t,n,r){yn(e)&&(e=Gi(e)[0]);var s=no(e||{}).get,o=n?m0:p0;return n==="native"&&(n=""),e&&(t?o((yi[t]&&yi[t].get||s)(e,t,n,r)):function(a,l,c){return o((yi[a]&&yi[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Gi(e),e.length>1){var r=e.map(function(u){return hi.quickSetter(u,t,n)}),s=r.length;return function(u){for(var f=s;f--;)r[f](u)}}e=e[0]||{};var o=yi[t],a=no(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;$o._pt=0,f.init(e,n?u+n:u,$o,0,[e]),f.render(1,f),$o._pt&&fp(1,$o)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var r,s=hi.to(e,Di((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Wt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ro(e.ease,da.ease)),pm(da,e||{})},config:function(e){return pm(Ci,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!yi[a]&&!Pi[a]&&El(t+" effect requires "+a+" plugin.")}),cf[t]=function(a,l,c){return n(Gi(a),Di(l||{},s),c)},o&&(Zn.prototype[t]=function(a,l,c){return this.add(cf[t](a,Mr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){pt[e]=ro(t)},parseEase:function(e,t){return arguments.length?ro(e,t):pt},getById:function(e){return Wt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Zn(e),r,s;for(n.smoothChildTiming=ai(e.smoothChildTiming),Wt.remove(n),n._dp=0,n._time=n._tTime=Wt._time,r=Wt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof sn&&r.vars.onComplete===r._targets[0]))&&fr(n,r,r._start-r._delay),r=s;return fr(Wt,n,0),n},context:function(e,t){return e?new G0(e,t):Vt},matchMedia:function(e){return new wM(e)},matchMediaRefresh:function(){return so.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Mh()},addEventListener:function(e,t){var n=Hc[e]||(Hc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Hc[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:sM,wrapYoyo:oM,distribute:M0,random:E0,snap:b0,normalize:rM,getUnit:Dn,clamp:eM,splitColor:R0,toArray:Gi,selector:vh,mapRange:A0,pipe:nM,unitize:iM,interpolate:aM,shuffle:y0},install:c0,effects:cf,ticker:bi,updateRoot:Zn.updateRoot,plugins:yi,globalTimeline:Wt,core:{PropTween:ci,globals:u0,Tween:sn,Timeline:Zn,Animation:Cl,getCache:no,_removeLinkedListItem:ku,reverting:function(){return En},context:function(e){return e&&Vt&&(Vt.data.push(e),e._ctx=Vt),Vt},suppressOverwrites:function(e){return Jd=e}}};li("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return du[i]=sn[i]});bi.add(Zn.updateRoot);$o=du.to({},{duration:0});var CM=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},RM=function(e,t){var n=e._targets,r,s,o;for(r in t)for(s=n.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=CM(o,r)),o&&o.modifier&&o.modifier(t[r],e,n[s],r))},pf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(yn(s)&&(l={},li(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}RM(a,s)}}}},hi=du.registerPlugin({name:"attr",init:function(e,t,n,r,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)En?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},pf("roundProps",Sh),pf("modifiers"),pf("snap",b0))||du;sn.version=Zn.version=hi.version="3.14.2";l0=1;ep()&&ga();pt.Power0;pt.Power1;pt.Power2;pt.Power3;pt.Power4;pt.Linear;pt.Quad;pt.Cubic;pt.Quart;pt.Quint;pt.Strong;pt.Elastic;pt.Back;pt.SteppedEase;pt.Bounce;pt.Sine;pt.Expo;pt.Circ;/*!
 * CSSPlugin 3.14.2
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Sm,ps,ia,hp,Ks,ym,dp,PM=function(){return typeof window<"u"},jr={},Xs=180/Math.PI,ra=Math.PI/180,Mo=Math.atan2,Mm=1e8,pp=/([A-Z])/g,DM=/(left|right|width|margin|padding|x)/i,LM=/[\s,\(]\S/,dr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},bh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},IM=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},UM=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},NM=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},FM=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},W0=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},X0=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},OM=function(e,t,n){return e.style[t]=n},BM=function(e,t,n){return e.style.setProperty(t,n)},kM=function(e,t,n){return e._gsap[t]=n},zM=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},VM=function(e,t,n,r,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},HM=function(e,t,n,r,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Xt="transform",ui=Xt+"Origin",GM=function i(e,t){var n=this,r=this.target,s=r.style,o=r._gsap;if(e in jr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=dr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Ur(r,a)}):this.tfm[e]=o.x?o[e]:Ur(r,e),e===ui&&(this.tfm.zOrigin=o.zOrigin);else return dr.transform.split(",").forEach(function(a){return i.call(n,a,t)});if(this.props.indexOf(Xt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(ui,t,"")),e=Xt}(s||t)&&this.props.push(e,t,s[e])},Y0=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},WM=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(pp,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=dp(),(!s||!s.isStart)&&!n[Xt]&&(Y0(n),r.zOrigin&&n[ui]&&(n[ui]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},q0=function(e,t){var n={target:e,props:[],revert:WM,save:GM};return e._gsap||hi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},$0,Eh=function(e,t){var n=ps.createElementNS?ps.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ps.createElement(e);return n&&n.style?n:ps.createElement(e)},wi=function i(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(pp,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&i(e,xa(t)||t,1)||""},bm="O,Moz,ms,Ms,Webkit".split(","),xa=function(e,t,n){var r=t||Ks,s=r.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(bm[o]+e in s););return o<0?null:(o===3?"ms":o>=0?bm[o]:"")+e},Th=function(){PM()&&window.document&&(Sm=window,ps=Sm.document,ia=ps.documentElement,Ks=Eh("div")||{style:{}},Eh("div"),Xt=xa(Xt),ui=Xt+"Origin",Ks.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",$0=!!xa("perspective"),dp=hi.core.reverting,hp=1)},Em=function(e){var t=e.ownerSVGElement,n=Eh("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",n.appendChild(r),ia.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),ia.removeChild(n),s},Tm=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},j0=function(e){var t,n;try{t=e.getBBox()}catch{t=Em(e),n=1}return t&&(t.width||t.height)||n||(t=Em(e)),t&&!t.width&&!t.x&&!t.y?{x:+Tm(e,["x","cx","x1"])||0,y:+Tm(e,["y","cy","y1"])||0,width:0,height:0}:t},K0=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&j0(e))},ws=function(e,t){if(t){var n=e.style,r;t in jr&&t!==ui&&(t=Xt),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(pp,"-$1").toLowerCase())):n.removeAttribute(t)}},ms=function(e,t,n,r,s,o){var a=new ci(e._pt,t,n,0,1,o?X0:W0);return e._pt=a,a.b=r,a.e=s,e._props.push(n),a},Am={deg:1,rad:1,turn:1},XM={grid:1,flex:1},Cs=function i(e,t,n,r){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Ks.style,l=DM.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=r==="px",h=r==="%",g,_,m,p;if(r===o||!s||Am[r]||Am[o])return s;if(o!=="px"&&!d&&(s=i(e,t,n,"px")),p=e.getCTM&&K0(e),(h||o==="%")&&(jr[t]||~t.indexOf("adius")))return g=p?e.getBBox()[l?"width":"height"]:e[u],Jt(h?s/g*f:s/100*g);if(a[l?"width":"height"]=f+(d?o:r),_=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,p&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===ps||!_.appendChild)&&(_=ps.body),m=_._gsap,m&&h&&m.width&&l&&m.time===bi.time&&!m.uncache)return Jt(s/m.width*f);if(h&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=f+r,g=e[u],y?e.style[t]=y:ws(e,t)}else(h||o==="%")&&!XM[wi(_,"display")]&&(a.position=wi(e,"position")),_===e&&(a.position="static"),_.appendChild(Ks),g=Ks[u],_.removeChild(Ks),a.position="absolute";return l&&h&&(m=no(_),m.time=bi.time,m.width=_[u]),Jt(d?g*s/f:g&&s?f/g*s:0)},Ur=function(e,t,n,r){var s;return hp||Th(),t in dr&&t!=="transform"&&(t=dr[t],~t.indexOf(",")&&(t=t.split(",")[0])),jr[t]&&t!=="transform"?(s=Pl(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:mu(wi(e,ui))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=pu[t]&&pu[t](e,t,n)||wi(e,t)||h0(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Cs(e,t,s,n)+n:s},YM=function(e,t,n,r){if(!n||n==="none"){var s=xa(t,e,1),o=s&&wi(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=wi(e,"borderTopColor"))}var a=new ci(this._pt,e.style,t,0,1,V0),l=0,c=0,u,f,d,h,g,_,m,p,y,E,S,b;if(a.b=n,a.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=wi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(_=e.style[t],e.style[t]=r,r=wi(e,t)||r,_?e.style[t]=_:ws(e,t)),u=[n,r],D0(u),n=u[0],r=u[1],d=n.match(qo)||[],b=r.match(qo)||[],b.length){for(;f=qo.exec(r);)m=f[0],y=r.substring(l,f.index),g?g=(g+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(g=1),m!==(_=d[c++]||"")&&(h=parseFloat(_)||0,S=_.substr((h+"").length),m.charAt(1)==="="&&(m=na(h,m)+S),p=parseFloat(m),E=m.substr((p+"").length),l=qo.lastIndex-E.length,E||(E=E||Ci.units[t]||S,l===r.length&&(r+=E,a.e+=E)),S!==E&&(h=Cs(e,t,_,E)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:h,c:p-h,m:g&&g<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?X0:W0;return a0.test(r)&&(a.e=0),this._pt=a,a},wm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},qM=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=wm[n]||n,t[1]=wm[r]||r,t.join(" ")},$M=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],jr[a]&&(l=1,a=a==="transformOrigin"?ui:Xt),ws(n,a);l&&(ws(n,Xt),o&&(o.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Pl(n,1),o.uncache=1,Y0(r)))}},pu={clearProps:function(e,t,n,r,s){if(s.data!=="isFromStart"){var o=e._pt=new ci(e._pt,t,n,0,0,$M);return o.u=r,o.pr=-10,o.tween=s,e._props.push(n),1}}},Rl=[1,0,0,1,0,0],Z0={},J0=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Cm=function(e){var t=wi(e,Xt);return J0(t)?Rl:t.substr(7).match(o0).map(Jt)},mp=function(e,t){var n=e._gsap||no(e),r=e.style,s=Cm(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Rl:s):(s===Rl&&!e.offsetParent&&e!==ia&&!n.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,ia.appendChild(e)),s=Cm(e),l?r.display=l:ws(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):ia.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Ah=function(e,t,n,r,s,o){var a=e._gsap,l=s||mp(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,h=l[0],g=l[1],_=l[2],m=l[3],p=l[4],y=l[5],E=t.split(" "),S=parseFloat(E[0])||0,b=parseFloat(E[1])||0,C,w,N,v;n?l!==Rl&&(w=h*m-g*_)&&(N=S*(m/w)+b*(-_/w)+(_*y-m*p)/w,v=S*(-g/w)+b*(h/w)-(h*y-g*p)/w,S=N,b=v):(C=j0(e),S=C.x+(~E[0].indexOf("%")?S/100*C.width:S),b=C.y+(~(E[1]||E[0]).indexOf("%")?b/100*C.height:b)),r||r!==!1&&a.smooth?(p=S-c,y=b-u,a.xOffset=f+(p*h+y*_)-p,a.yOffset=d+(p*g+y*m)-y):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=b,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!n,e.style[ui]="0px 0px",o&&(ms(o,a,"xOrigin",c,S),ms(o,a,"yOrigin",u,b),ms(o,a,"xOffset",f,a.xOffset),ms(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",S+" "+b)},Pl=function(e,t){var n=e._gsap||new N0(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=wi(e,ui)||"0",u,f,d,h,g,_,m,p,y,E,S,b,C,w,N,v,M,F,B,V,Z,j,G,k,$,fe,U,pe,Ne,Ve,qe,Je;return u=f=d=_=m=p=y=E=S=0,h=g=1,n.svg=!!(e.getCTM&&K0(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Xt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Xt]!=="none"?l[Xt]:"")),r.scale=r.rotate=r.translate="none"),w=mp(e,n.svg),n.svg&&(n.uncache?($=e.getBBox(),c=n.xOrigin-$.x+"px "+(n.yOrigin-$.y)+"px",k=""):k=!t&&e.getAttribute("data-svg-origin"),Ah(e,k||c,!!k||n.originIsAbsolute,n.smooth!==!1,w)),b=n.xOrigin||0,C=n.yOrigin||0,w!==Rl&&(F=w[0],B=w[1],V=w[2],Z=w[3],u=j=w[4],f=G=w[5],w.length===6?(h=Math.sqrt(F*F+B*B),g=Math.sqrt(Z*Z+V*V),_=F||B?Mo(B,F)*Xs:0,y=V||Z?Mo(V,Z)*Xs+_:0,y&&(g*=Math.abs(Math.cos(y*ra))),n.svg&&(u-=b-(b*F+C*V),f-=C-(b*B+C*Z))):(Je=w[6],Ve=w[7],U=w[8],pe=w[9],Ne=w[10],qe=w[11],u=w[12],f=w[13],d=w[14],N=Mo(Je,Ne),m=N*Xs,N&&(v=Math.cos(-N),M=Math.sin(-N),k=j*v+U*M,$=G*v+pe*M,fe=Je*v+Ne*M,U=j*-M+U*v,pe=G*-M+pe*v,Ne=Je*-M+Ne*v,qe=Ve*-M+qe*v,j=k,G=$,Je=fe),N=Mo(-V,Ne),p=N*Xs,N&&(v=Math.cos(-N),M=Math.sin(-N),k=F*v-U*M,$=B*v-pe*M,fe=V*v-Ne*M,qe=Z*M+qe*v,F=k,B=$,V=fe),N=Mo(B,F),_=N*Xs,N&&(v=Math.cos(N),M=Math.sin(N),k=F*v+B*M,$=j*v+G*M,B=B*v-F*M,G=G*v-j*M,F=k,j=$),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,p=180-p),h=Jt(Math.sqrt(F*F+B*B+V*V)),g=Jt(Math.sqrt(G*G+Je*Je)),N=Mo(j,G),y=Math.abs(N)>2e-4?N*Xs:0,S=qe?1/(qe<0?-qe:qe):0),n.svg&&(k=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!J0(wi(e,Xt)),k&&e.setAttribute("transform",k))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(h*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Jt(h),n.scaleY=Jt(g),n.rotation=Jt(_)+a,n.rotationX=Jt(m)+a,n.rotationY=Jt(p)+a,n.skewX=y+a,n.skewY=E+a,n.transformPerspective=S+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(r[ui]=mu(c)),n.xOffset=n.yOffset=0,n.force3D=Ci.force3D,n.renderTransform=n.svg?KM:$0?Q0:jM,n.uncache=0,n},mu=function(e){return(e=e.split(" "))[0]+" "+e[1]},mf=function(e,t,n){var r=Dn(t);return Jt(parseFloat(t)+parseFloat(Cs(e,"x",n+"px",r)))+r},jM=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Q0(e,t)},Fs="0deg",Pa="0px",Os=") ",Q0=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,d=n.skewX,h=n.skewY,g=n.scaleX,_=n.scaleY,m=n.transformPerspective,p=n.force3D,y=n.target,E=n.zOrigin,S="",b=p==="auto"&&e&&e!==1||p===!0;if(E&&(f!==Fs||u!==Fs)){var C=parseFloat(u)*ra,w=Math.sin(C),N=Math.cos(C),v;C=parseFloat(f)*ra,v=Math.cos(C),o=mf(y,o,w*v*-E),a=mf(y,a,-Math.sin(C)*-E),l=mf(y,l,N*v*-E+E)}m!==Pa&&(S+="perspective("+m+Os),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(b||o!==Pa||a!==Pa||l!==Pa)&&(S+=l!==Pa||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Os),c!==Fs&&(S+="rotate("+c+Os),u!==Fs&&(S+="rotateY("+u+Os),f!==Fs&&(S+="rotateX("+f+Os),(d!==Fs||h!==Fs)&&(S+="skew("+d+", "+h+Os),(g!==1||_!==1)&&(S+="scale("+g+", "+_+Os),y.style[Xt]=S||"translate(0, 0)"},KM=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,d=n.scaleY,h=n.target,g=n.xOrigin,_=n.yOrigin,m=n.xOffset,p=n.yOffset,y=n.forceCSS,E=parseFloat(o),S=parseFloat(a),b,C,w,N,v;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ra,c*=ra,b=Math.cos(l)*f,C=Math.sin(l)*f,w=Math.sin(l-c)*-d,N=Math.cos(l-c)*d,c&&(u*=ra,v=Math.tan(c-u),v=Math.sqrt(1+v*v),w*=v,N*=v,u&&(v=Math.tan(u),v=Math.sqrt(1+v*v),b*=v,C*=v)),b=Jt(b),C=Jt(C),w=Jt(w),N=Jt(N)):(b=f,N=d,C=w=0),(E&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(E=Cs(h,"x",o,"px"),S=Cs(h,"y",a,"px")),(g||_||m||p)&&(E=Jt(E+g-(g*b+_*w)+m),S=Jt(S+_-(g*C+_*N)+p)),(r||s)&&(v=h.getBBox(),E=Jt(E+r/100*v.width),S=Jt(S+s/100*v.height)),v="matrix("+b+","+C+","+w+","+N+","+E+","+S+")",h.setAttribute("transform",v),y&&(h.style[Xt]=v)},ZM=function(e,t,n,r,s){var o=360,a=yn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Xs:1),c=l-r,u=r+c+"deg",f,d;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*Mm)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*Mm)%o-~~(c/o)*o)),e._pt=d=new ci(e._pt,t,n,r,c,IM),d.e=u,d.u="deg",e._props.push(n),d},Rm=function(e,t){for(var n in t)e[n]=t[n];return e},JM=function(e,t,n){var r=Rm({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,f,d,h,g;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Xt]=t,a=Pl(n,1),ws(n,Xt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Xt],o[Xt]=t,a=Pl(n,1),o[Xt]=c);for(l in jr)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=Dn(c),g=Dn(u),f=h!==g?Cs(n,l,c,g):parseFloat(c),d=parseFloat(u),e._pt=new ci(e._pt,a,l,f,d-f,bh),e._pt.u=g||0,e._props.push(l));Rm(a,r)};li("padding,margin,Width,Radius",function(i,e){var t="Top",n="Right",r="Bottom",s="Left",o=(e<3?[t,n,r,s]:[t+s,t+n,r+n,r+s]).map(function(a){return e<2?i+a:"border"+a+i});pu[e>1?"border"+i:i]=function(a,l,c,u,f){var d,h;if(arguments.length<4)return d=o.map(function(g){return Ur(a,g,c)}),h=d.join(" "),h.split(d[0]).length===5?d[0]:h;d=(u+"").split(" "),h={},o.forEach(function(g,_){return h[g]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,h,f)}});var ex={name:"css",register:Th,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,f,d,h,g,_,m,p,y,E,S,b,C,w,N,v;hp||Th(),this.styles=this.styles||q0(e),N=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(yi[_]&&F0(_,t,n,r,e,s)))){if(h=typeof u,g=pu[_],h==="function"&&(u=u.call(n,r,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=Al(u)),g)g(this,e,_,u,n)&&(w=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",ys.lastIndex=0,ys.test(c)||(m=Dn(c),p=Dn(u),p?m!==p&&(c=Cs(e,_,c,p)+p):m&&(u+=m)),this.add(a,"setProperty",c,u,r,s,0,0,_),o.push(_),N.push(_,0,a[_]);else if(h!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,r,e,s):l[_],yn(c)&&~c.indexOf("random(")&&(c=Al(c)),Dn(c+"")||c==="auto"||(c+=Ci.units[_]||Dn(Ur(e,_))||""),(c+"").charAt(1)==="="&&(c=Ur(e,_))):c=Ur(e,_),d=parseFloat(c),y=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),f=parseFloat(u),_ in dr&&(_==="autoAlpha"&&(d===1&&Ur(e,"visibility")==="hidden"&&f&&(d=0),N.push("visibility",0,a.visibility),ms(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=dr[_],~_.indexOf(",")&&(_=_.split(",")[0]))),E=_ in jr,E){if(this.styles.save(_),v=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=wi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var M=e.style.perspective;e.style.perspective=u,u=wi(e,"perspective"),M?e.style.perspective=M:ws(e,"perspective")}f=parseFloat(u)}if(S||(b=e._gsap,b.renderTransform&&!t.parseTransform||Pl(e,t.parseTransform),C=t.smoothOrigin!==!1&&b.smooth,S=this._pt=new ci(this._pt,a,Xt,0,1,b.renderTransform,b,0,-1),S.dep=1),_==="scale")this._pt=new ci(this._pt,b,"scaleY",b.scaleY,(y?na(b.scaleY,y+f):f)-b.scaleY||0,bh),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){N.push(ui,0,a[ui]),u=qM(u),b.svg?Ah(e,u,0,C,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==b.zOrigin&&ms(this,b,"zOrigin",b.zOrigin,p),ms(this,a,_,mu(c),mu(u)));continue}else if(_==="svgOrigin"){Ah(e,u,1,C,0,this);continue}else if(_ in Z0){ZM(this,b,_,d,y?na(d,y+u):u);continue}else if(_==="smoothOrigin"){ms(this,b,"smooth",b.smooth,u);continue}else if(_==="force3D"){b[_]=u;continue}else if(_==="transform"){JM(this,u,e);continue}}else _ in a||(_=xa(_)||_);if(E||(f||f===0)&&(d||d===0)&&!LM.test(u)&&_ in a)m=(c+"").substr((d+"").length),f||(f=0),p=Dn(u)||(_ in Ci.units?Ci.units[_]:m),m!==p&&(d=Cs(e,_,c,p)),this._pt=new ci(this._pt,E?b:a,_,d,(y?na(d,y+f):f)-d,!E&&(p==="px"||_==="zIndex")&&t.autoRound!==!1?FM:bh),this._pt.u=p||0,E&&v!==u?(this._pt.b=c,this._pt.e=v,this._pt.r=NM):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=UM);else if(_ in a)YM.call(this,e,_,c,y?y+u:u);else if(_ in e)this.add(e,_,c||e[_],y?y+u:u,r,s);else if(_!=="parseTransform"){np(_,u);continue}E||(_ in a?N.push(_,0,a[_]):typeof e[_]=="function"?N.push(_,2,e[_]()):N.push(_,1,c||e[_])),o.push(_)}}w&&H0(this)},render:function(e,t){if(t.tween._time||!dp())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Ur,aliases:dr,getSetter:function(e,t,n){var r=dr[t];return r&&r.indexOf(",")<0&&(t=r),t in jr&&t!==ui&&(e._gsap.x||Ur(e,"x"))?n&&ym===n?t==="scale"?zM:kM:(ym=n||{})&&(t==="scale"?VM:HM):e.style&&!Qd(e.style[t])?OM:~t.indexOf("-")?BM:up(e,t)},core:{_removeProperty:ws,_getMatrix:mp}};hi.utils.checkPrefix=xa;hi.core.getStyleSaver=q0;(function(i,e,t,n){var r=li(i+","+e+","+t,function(s){jr[s]=1});li(e,function(s){Ci.units[s]="deg",Z0[s]=1}),dr[r[13]]=i+","+e,li(n,function(s){var o=s.split(":");dr[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");li("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){Ci.units[i]="px"});hi.registerPlugin(ex);var gt=hi.registerPlugin(ex)||hi;gt.core.Tween;function QM(i,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}function eb(i,e,t){return e&&QM(i.prototype,e),i}/*!
 * Observer 3.14.2
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Mn,Gc,Ei,_s,gs,sa,tx,Ys,cl,nx,kr,Qi,ix,rx=function(){return Mn||typeof window<"u"&&(Mn=window.gsap)&&Mn.registerPlugin&&Mn},sx=1,jo=[],ht=[],xr=[],ul=Date.now,wh=function(e,t){return t},tb=function(){var e=cl.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,ht),r.push.apply(r,xr),ht=n,xr=r,wh=function(o,a){return t[o](a)}},Ms=function(e,t){return~xr.indexOf(e)&&xr[xr.indexOf(e)+1][t]},fl=function(e){return!!~nx.indexOf(e)},Gn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:r!==!1,capture:!!s})},zn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},jl="scrollLeft",Kl="scrollTop",Ch=function(){return kr&&kr.isPressed||ht.cache++},_u=function(e,t){var n=function r(s){if(s||s===0){sx&&(Ei.history.scrollRestoration="manual");var o=kr&&kr.isPressed;s=r.v=Math.round(s)||(kr&&kr.iOS?1:0),e(s),r.cacheID=ht.cache,o&&wh("ss",s)}else(t||ht.cache!==r.cacheID||wh("ref"))&&(r.cacheID=ht.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},Jn={s:jl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:_u(function(i){return arguments.length?Ei.scrollTo(i,fn.sc()):Ei.pageXOffset||_s[jl]||gs[jl]||sa[jl]||0})},fn={s:Kl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Jn,sc:_u(function(i){return arguments.length?Ei.scrollTo(Jn.sc(),i):Ei.pageYOffset||_s[Kl]||gs[Kl]||sa[Kl]||0})},si=function(e,t){return(t&&t._ctx&&t._ctx.selector||Mn.utils.toArray)(e)[0]||(typeof e=="string"&&Mn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},nb=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Rs=function(e,t){var n=t.s,r=t.sc;fl(e)&&(e=_s.scrollingElement||gs);var s=ht.indexOf(e),o=r===fn.sc?1:2;!~s&&(s=ht.push(e)-1),ht[s+o]||Gn(e,"scroll",Ch);var a=ht[s+o],l=a||(ht[s+o]=_u(Ms(e,n),!0)||(fl(e)?r:_u(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=Mn.getProperty(e,"scrollBehavior")==="smooth"),l},Rh=function(e,t,n){var r=e,s=e,o=ul(),a=o,l=t||50,c=Math.max(500,l*3),u=function(g,_){var m=ul();_||m-o>l?(s=r,r=g,a=o,o=m):n?r+=g:r=s+(g-s)/(m-a)*(o-a)},f=function(){s=r=n?0:r,a=o=0},d=function(g){var _=a,m=s,p=ul();return(g||g===0)&&g!==r&&u(g),o===a||p-a>c?0:(r+(n?m:-m))/((n?p:o)-_)*1e3};return{update:u,reset:f,getVelocity:d}},Da=function(e,t){return t&&!e._gsapAllow&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Pm=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},ox=function(){cl=Mn.core.globals().ScrollTrigger,cl&&cl.core&&tb()},ax=function(e){return Mn=e||rx(),!Gc&&Mn&&typeof document<"u"&&document.body&&(Ei=window,_s=document,gs=_s.documentElement,sa=_s.body,nx=[Ei,_s,gs,sa],Mn.utils.clamp,ix=Mn.core.context||function(){},Ys="onpointerenter"in sa?"pointer":"mouse",tx=en.isTouch=Ei.matchMedia&&Ei.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Ei||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Qi=en.eventTypes=("ontouchstart"in gs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in gs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return sx=0},500),ox(),Gc=1),Gc};Jn.op=fn;ht.cache=0;var en=(function(){function i(t){this.init(t)}var e=i.prototype;return e.init=function(n){Gc||ax(Mn)||console.warn("Please gsap.registerPlugin(Observer)"),cl||ox();var r=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,d=n.onStopDelay,h=n.ignore,g=n.wheelSpeed,_=n.event,m=n.onDragStart,p=n.onDragEnd,y=n.onDrag,E=n.onPress,S=n.onRelease,b=n.onRight,C=n.onLeft,w=n.onUp,N=n.onDown,v=n.onChangeX,M=n.onChangeY,F=n.onChange,B=n.onToggleX,V=n.onToggleY,Z=n.onHover,j=n.onHoverEnd,G=n.onMove,k=n.ignoreCheck,$=n.isNormalizer,fe=n.onGestureStart,U=n.onGestureEnd,pe=n.onWheel,Ne=n.onEnable,Ve=n.onDisable,qe=n.onClick,Je=n.scrollSpeed,ie=n.capture,se=n.allowClicks,ye=n.lockAxis,Oe=n.onLockAxis;this.target=a=si(a)||gs,this.vars=n,h&&(h=Mn.utils.toArray(h)),r=r||1e-9,s=s||0,g=g||1,Je=Je||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Ei.getComputedStyle(sa).lineHeight)||22);var Re,Ye,P,L,H,ne,J,D=this,R=0,ce=0,oe=n.passive||!u&&n.passive!==!1,Q=Rs(a,Jn),ae=Rs(a,fn),A=Q(),x=ae(),I=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Qi[0]==="pointerdown",q=fl(a),K=a.ownerDocument||_s,W=[0,0,0],ve=[0,0,0],he=0,we=function(){return he=ul()},Te=function(Be,rt){return(D.event=Be)&&h&&nb(Be.target,h)||rt&&I&&Be.pointerType!=="touch"||k&&k(Be,rt)},de=function(){D._vx.reset(),D._vy.reset(),Ye.pause(),f&&f(D)},_e=function(){var Be=D.deltaX=Pm(W),rt=D.deltaY=Pm(ve),Pe=Math.abs(Be)>=r,je=Math.abs(rt)>=r;F&&(Pe||je)&&F(D,Be,rt,W,ve),Pe&&(b&&D.deltaX>0&&b(D),C&&D.deltaX<0&&C(D),v&&v(D),B&&D.deltaX<0!=R<0&&B(D),R=D.deltaX,W[0]=W[1]=W[2]=0),je&&(N&&D.deltaY>0&&N(D),w&&D.deltaY<0&&w(D),M&&M(D),V&&D.deltaY<0!=ce<0&&V(D),ce=D.deltaY,ve[0]=ve[1]=ve[2]=0),(L||P)&&(G&&G(D),P&&(m&&P===1&&m(D),y&&y(D),P=0),L=!1),ne&&!(ne=!1)&&Oe&&Oe(D),H&&(pe(D),H=!1),Re=0},Me=function(Be,rt,Pe){W[Pe]+=Be,ve[Pe]+=rt,D._vx.update(Be),D._vy.update(rt),c?Re||(Re=requestAnimationFrame(_e)):_e()},Ce=function(Be,rt){ye&&!J&&(D.axis=J=Math.abs(Be)>Math.abs(rt)?"x":"y",ne=!0),J!=="y"&&(W[2]+=Be,D._vx.update(Be,!0)),J!=="x"&&(ve[2]+=rt,D._vy.update(rt,!0)),c?Re||(Re=requestAnimationFrame(_e)):_e()},ge=function(Be){if(!Te(Be,1)){Be=Da(Be,u);var rt=Be.clientX,Pe=Be.clientY,je=rt-D.x,ze=Pe-D.y,Qe=D.isDragging;D.x=rt,D.y=Pe,(Qe||(je||ze)&&(Math.abs(D.startX-rt)>=s||Math.abs(D.startY-Pe)>=s))&&(P||(P=Qe?2:1),Qe||(D.isDragging=!0),Ce(je,ze))}},Xe=D.onPress=function(Le){Te(Le,1)||Le&&Le.button||(D.axis=J=null,Ye.pause(),D.isPressed=!0,Le=Da(Le),R=ce=0,D.startX=D.x=Le.clientX,D.startY=D.y=Le.clientY,D._vx.reset(),D._vy.reset(),Gn($?a:K,Qi[1],ge,oe,!0),D.deltaX=D.deltaY=0,E&&E(D))},O=D.onRelease=function(Le){if(!Te(Le,1)){zn($?a:K,Qi[1],ge,!0);var Be=!isNaN(D.y-D.startY),rt=D.isDragging,Pe=rt&&(Math.abs(D.x-D.startX)>3||Math.abs(D.y-D.startY)>3),je=Da(Le);!Pe&&Be&&(D._vx.reset(),D._vy.reset(),u&&se&&Mn.delayedCall(.08,function(){if(ul()-he>300&&!Le.defaultPrevented){if(Le.target.click)Le.target.click();else if(K.createEvent){var ze=K.createEvent("MouseEvents");ze.initMouseEvent("click",!0,!0,Ei,1,je.screenX,je.screenY,je.clientX,je.clientY,!1,!1,!1,!1,0,null),Le.target.dispatchEvent(ze)}}})),D.isDragging=D.isGesturing=D.isPressed=!1,f&&rt&&!$&&Ye.restart(!0),P&&_e(),p&&rt&&p(D),S&&S(D,Pe)}},be=function(Be){return Be.touches&&Be.touches.length>1&&(D.isGesturing=!0)&&fe(Be,D.isDragging)},me=function(){return(D.isGesturing=!1)||U(D)},Ee=function(Be){if(!Te(Be)){var rt=Q(),Pe=ae();Me((rt-A)*Je,(Pe-x)*Je,1),A=rt,x=Pe,f&&Ye.restart(!0)}},ue=function(Be){if(!Te(Be)){Be=Da(Be,u),pe&&(H=!0);var rt=(Be.deltaMode===1?l:Be.deltaMode===2?Ei.innerHeight:1)*g;Me(Be.deltaX*rt,Be.deltaY*rt,0),f&&!$&&Ye.restart(!0)}},le=function(Be){if(!Te(Be)){var rt=Be.clientX,Pe=Be.clientY,je=rt-D.x,ze=Pe-D.y;D.x=rt,D.y=Pe,L=!0,f&&Ye.restart(!0),(je||ze)&&Ce(je,ze)}},Se=function(Be){D.event=Be,Z(D)},He=function(Be){D.event=Be,j(D)},xt=function(Be){return Te(Be)||Da(Be,u)&&qe(D)};Ye=D._dc=Mn.delayedCall(d||.25,de).pause(),D.deltaX=D.deltaY=0,D._vx=Rh(0,50,!0),D._vy=Rh(0,50,!0),D.scrollX=Q,D.scrollY=ae,D.isDragging=D.isGesturing=D.isPressed=!1,ix(this),D.enable=function(Le){return D.isEnabled||(Gn(q?K:a,"scroll",Ch),o.indexOf("scroll")>=0&&Gn(q?K:a,"scroll",Ee,oe,ie),o.indexOf("wheel")>=0&&Gn(a,"wheel",ue,oe,ie),(o.indexOf("touch")>=0&&tx||o.indexOf("pointer")>=0)&&(Gn(a,Qi[0],Xe,oe,ie),Gn(K,Qi[2],O),Gn(K,Qi[3],O),se&&Gn(a,"click",we,!0,!0),qe&&Gn(a,"click",xt),fe&&Gn(K,"gesturestart",be),U&&Gn(K,"gestureend",me),Z&&Gn(a,Ys+"enter",Se),j&&Gn(a,Ys+"leave",He),G&&Gn(a,Ys+"move",le)),D.isEnabled=!0,D.isDragging=D.isGesturing=D.isPressed=L=P=!1,D._vx.reset(),D._vy.reset(),A=Q(),x=ae(),Le&&Le.type&&Xe(Le),Ne&&Ne(D)),D},D.disable=function(){D.isEnabled&&(jo.filter(function(Le){return Le!==D&&fl(Le.target)}).length||zn(q?K:a,"scroll",Ch),D.isPressed&&(D._vx.reset(),D._vy.reset(),zn($?a:K,Qi[1],ge,!0)),zn(q?K:a,"scroll",Ee,ie),zn(a,"wheel",ue,ie),zn(a,Qi[0],Xe,ie),zn(K,Qi[2],O),zn(K,Qi[3],O),zn(a,"click",we,!0),zn(a,"click",xt),zn(K,"gesturestart",be),zn(K,"gestureend",me),zn(a,Ys+"enter",Se),zn(a,Ys+"leave",He),zn(a,Ys+"move",le),D.isEnabled=D.isPressed=D.isDragging=!1,Ve&&Ve(D))},D.kill=D.revert=function(){D.disable();var Le=jo.indexOf(D);Le>=0&&jo.splice(Le,1),kr===D&&(kr=0)},jo.push(D),$&&fl(a)&&(kr=D),D.enable(_)},eb(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i})();en.version="3.14.2";en.create=function(i){return new en(i)};en.register=ax;en.getAll=function(){return jo.slice()};en.getById=function(i){return jo.filter(function(e){return e.vars.id===i})[0]};rx()&&Mn.registerPlugin(en);/*!
 * ScrollTrigger 3.14.2
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Fe,Xo,ft,Bt,Mi,Mt,_p,gu,Dl,hl,Ya,Zl,Cn,Hu,Ph,qn,Dm,Lm,Yo,lx,_f,cx,Xn,Dh,ux,fx,os,Lh,gp,oa,xp,dl,Ih,gf,Jl=1,Rn=Date.now,xf=Rn(),Yi=0,qa=0,Im=function(e,t,n){var r=Si(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},Um=function(e,t){return t&&(!Si(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},ib=function i(){return qa&&requestAnimationFrame(i)},Nm=function(){return Hu=1},Fm=function(){return Hu=0},lr=function(e){return e},$a=function(e){return Math.round(e*1e5)/1e5||0},hx=function(){return typeof window<"u"},dx=function(){return Fe||hx()&&(Fe=window.gsap)&&Fe.registerPlugin&&Fe},co=function(e){return!!~_p.indexOf(e)},px=function(e){return(e==="Height"?xp:ft["inner"+e])||Mi["client"+e]||Mt["client"+e]},mx=function(e){return Ms(e,"getBoundingClientRect")||(co(e)?function(){return $c.width=ft.innerWidth,$c.height=xp,$c}:function(){return Or(e)})},rb=function(e,t,n){var r=n.d,s=n.d2,o=n.a;return(o=Ms(e,"getBoundingClientRect"))?function(){return o()[r]}:function(){return(t?px(s):e["client"+s])||0}},sb=function(e,t){return!t||~xr.indexOf(e)?mx(e):function(){return $c}},pr=function(e,t){var n=t.s,r=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+r)&&(o=Ms(e,n))?o()-mx(e)()[s]:co(e)?(Mi[n]||Mt[n])-px(r):e[n]-e["offset"+r])},Ql=function(e,t){for(var n=0;n<Yo.length;n+=3)(!t||~t.indexOf(Yo[n+1]))&&e(Yo[n],Yo[n+1],Yo[n+2])},Si=function(e){return typeof e=="string"},Ln=function(e){return typeof e=="function"},ja=function(e){return typeof e=="number"},qs=function(e){return typeof e=="object"},La=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},vf=function(e,t){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return t(e)}):t(e);n&&n.totalTime&&(e.callbackAnimation=n)}},bo=Math.abs,_x="left",gx="top",vp="right",Sp="bottom",oo="width",ao="height",pl="Right",ml="Left",_l="Top",gl="Bottom",rn="padding",Fi="margin",va="Width",yp="Height",un="px",Oi=function(e){return ft.getComputedStyle(e)},ob=function(e){var t=Oi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Om=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Or=function(e,t){var n=t&&Oi(e)[Ph]!=="matrix(1, 0, 0, 1, 0, 0)"&&Fe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect();return n&&n.progress(0).kill(),r},xu=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},xx=function(e){var t=[],n=e.labels,r=e.duration(),s;for(s in n)t.push(n[s]/r);return t},ab=function(e){return function(t){return Fe.utils.snap(xx(e),t)}},Mp=function(e){var t=Fe.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return n?function(r,s,o){o===void 0&&(o=.001);var a;if(!s)return t(r);if(s>0){for(r-=o,a=0;a<n.length;a++)if(n[a]>=r)return n[a];return n[a-1]}else for(a=n.length,r+=o;a--;)if(n[a]<=r)return n[a];return n[0]}:function(r,s,o){o===void 0&&(o=.001);var a=t(r);return!s||Math.abs(a-r)<o||a-r<0==s<0?a:t(s<0?r-e:r+e)}},lb=function(e){return function(t,n){return Mp(xx(e))(t,n.direction)}},ec=function(e,t,n,r){return n.split(",").forEach(function(s){return e(t,s,r)})},Sn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:!r,capture:!!s})},vn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},tc=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Bm={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},nc={toggleActions:"play",anticipatePin:0},vu={top:0,left:0,center:.5,bottom:1,right:1},Wc=function(e,t){if(Si(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in vu?vu[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},ic=function(e,t,n,r,s,o,a,l){var c=s.startColor,u=s.endColor,f=s.fontSize,d=s.indent,h=s.fontWeight,g=Bt.createElement("div"),_=co(n)||Ms(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,p=_?Mt:n,y=e.indexOf("start")!==-1,E=y?c:u,S="border-color:"+E+";font-size:"+f+";color:"+E+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(S+=(r===fn?vp:Sp)+":"+(o+parseFloat(d))+"px;"),a&&(S+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=y,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=S,g.innerText=t||t===0?e+"-"+t:e,p.children[0]?p.insertBefore(g,p.children[0]):p.appendChild(g),g._offset=g["offset"+r.op.d2],Xc(g,0,r,y),g},Xc=function(e,t,n,r){var s={display:"block"},o=n[r?"os2":"p2"],a=n[r?"p2":"os2"];e._isFlipped=r,s[n.a+"Percent"]=r?-100:0,s[n.a]=r?"1px":0,s["border"+o+va]=1,s["border"+a+va]=0,s[n.p]=t+"px",Fe.set(e,s)},lt=[],Uh={},Ll,km=function(){return Rn()-Yi>34&&(Ll||(Ll=requestAnimationFrame(Vr)))},Eo=function(){(!Xn||!Xn.isPressed||Xn.startX>Mt.clientWidth)&&(ht.cache++,Xn?Ll||(Ll=requestAnimationFrame(Vr)):Vr(),Yi||fo("scrollStart"),Yi=Rn())},Sf=function(){fx=ft.innerWidth,ux=ft.innerHeight},Ka=function(e){ht.cache++,(e===!0||!Cn&&!cx&&!Bt.fullscreenElement&&!Bt.webkitFullscreenElement&&(!Dh||fx!==ft.innerWidth||Math.abs(ft.innerHeight-ux)>ft.innerHeight*.25))&&gu.restart(!0)},uo={},cb=[],vx=function i(){return vn(et,"scrollEnd",i)||Zs(!0)},fo=function(e){return uo[e]&&uo[e].map(function(t){return t()})||cb},vi=[],Sx=function(e){for(var t=0;t<vi.length;t+=5)(!e||vi[t+4]&&vi[t+4].query===e)&&(vi[t].style.cssText=vi[t+1],vi[t].getBBox&&vi[t].setAttribute("transform",vi[t+2]||""),vi[t+3].uncache=1)},yx=function(){return ht.forEach(function(e){return Ln(e)&&++e.cacheID&&(e.rec=e())})},bp=function(e,t){var n;for(qn=0;qn<lt.length;qn++)n=lt[qn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));dl=!0,t&&Sx(t),t||fo("revert")},Mx=function(e,t){ht.cache++,(t||!$n)&&ht.forEach(function(n){return Ln(n)&&n.cacheID++&&(n.rec=0)}),Si(e)&&(ft.history.scrollRestoration=gp=e)},$n,lo=0,zm,ub=function(){if(zm!==lo){var e=zm=lo;requestAnimationFrame(function(){return e===lo&&Zs(!0)})}},bx=function(){Mt.appendChild(oa),xp=!Xn&&oa.offsetHeight||ft.innerHeight,Mt.removeChild(oa)},Vm=function(e){return Dl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Zs=function(e,t){if(Mi=Bt.documentElement,Mt=Bt.body,_p=[ft,Bt,Mi,Mt],Yi&&!e&&!dl){Sn(et,"scrollEnd",vx);return}bx(),$n=et.isRefreshing=!0,dl||yx();var n=fo("refreshInit");lx&&et.sort(),t||bp(),ht.forEach(function(r){Ln(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),lt.slice(0).forEach(function(r){return r.refresh()}),dl=!1,lt.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",o=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-o),r.refresh()}}),Ih=1,Vm(!0),lt.forEach(function(r){var s=pr(r.scroller,r._dir),o=r.vars.end==="max"||r._endClamp&&r.end>s,a=r._startClamp&&r.start>=s;(o||a)&&r.setPositions(a?s-1:r.start,o?Math.max(a?s:r.start+1,s):r.end,!0)}),Vm(!1),Ih=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),ht.forEach(function(r){Ln(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),Mx(gp,1),gu.pause(),lo++,$n=2,Vr(2),lt.forEach(function(r){return Ln(r.vars.onRefresh)&&r.vars.onRefresh(r)}),$n=et.isRefreshing=!1,fo("refresh")},Nh=0,Yc=1,xl,Vr=function(e){if(e===2||!$n&&!dl){et.isUpdating=!0,xl&&xl.update(0);var t=lt.length,n=Rn(),r=n-xf>=50,s=t&&lt[0].scroll();if(Yc=Nh>s?-1:1,$n||(Nh=s),r&&(Yi&&!Hu&&n-Yi>200&&(Yi=0,fo("scrollEnd")),Ya=xf,xf=n),Yc<0){for(qn=t;qn-- >0;)lt[qn]&&lt[qn].update(0,r);Yc=1}else for(qn=0;qn<t;qn++)lt[qn]&&lt[qn].update(0,r);et.isUpdating=!1}Ll=0},Fh=[_x,gx,Sp,vp,Fi+gl,Fi+pl,Fi+_l,Fi+ml,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],qc=Fh.concat([oo,ao,"boxSizing","max"+va,"max"+yp,"position",Fi,rn,rn+_l,rn+pl,rn+gl,rn+ml]),fb=function(e,t,n){aa(n);var r=e._gsap;if(r.spacerIsNative)aa(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},yf=function(e,t,n,r){if(!e._gsap.swappedIn){for(var s=Fh.length,o=t.style,a=e.style,l;s--;)l=Fh[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Sp]=a[vp]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[oo]=xu(e,Jn)+un,o[ao]=xu(e,fn)+un,o[rn]=a[Fi]=a[gx]=a[_x]="0",aa(r),a[oo]=a["max"+va]=n[oo],a[ao]=a["max"+yp]=n[ao],a[rn]=n[rn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},hb=/([A-Z])/g,aa=function(e){if(e){var t=e.t.style,n=e.length,r=0,s,o;for((e.t._gsap||Fe.core.getCache(e.t)).uncache=1;r<n;r+=2)o=e[r+1],s=e[r],o?t[s]=o:t[s]&&t.removeProperty(s.replace(hb,"-$1").toLowerCase())}},rc=function(e){for(var t=qc.length,n=e.style,r=[],s=0;s<t;s++)r.push(qc[s],n[qc[s]]);return r.t=e,r},db=function(e,t,n){for(var r=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],r.push(a,a in t?t[a]:e[o+1]);return r.t=e.t,r},$c={left:0,top:0},Hm=function(e,t,n,r,s,o,a,l,c,u,f,d,h,g){Ln(e)&&(e=e(l)),Si(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?Wc("0"+e.substr(3),n):0));var _=h?h.time():0,m,p,y;if(h&&h.seek(0),isNaN(e)||(e=+e),ja(e))h&&(e=Fe.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,d,e)),a&&Xc(a,n,r,!0);else{Ln(t)&&(t=t(l));var E=(e||"0").split(" "),S,b,C,w;y=si(t,l)||Mt,S=Or(y)||{},(!S||!S.left&&!S.top)&&Oi(y).display==="none"&&(w=y.style.display,y.style.display="block",S=Or(y),w?y.style.display=w:y.style.removeProperty("display")),b=Wc(E[0],S[r.d]),C=Wc(E[1]||"0",n),e=S[r.p]-c[r.p]-u+b+s-C,a&&Xc(a,C,r,n-C<20||a._isStart&&C>20),n-=n-C}if(g&&(l[g]=e||-.001,e<0&&(e=0)),o){var N=e+n,v=o._isStart;m="scroll"+r.d2,Xc(o,N,r,v&&N>20||!v&&(f?Math.max(Mt[m],Mi[m]):o.parentNode[m])<=N+1),f&&(c=Or(a),f&&(o.style[r.op.p]=c[r.op.p]-r.op.m-o._offset+un))}return h&&y&&(m=Or(y),h.seek(d),p=Or(y),h._caScrollDist=m[r.p]-p[r.p],e=e/h._caScrollDist*d),h&&h.seek(_),h?e:Math.round(e)},pb=/(webkit|moz|length|cssText|inset)/i,Gm=function(e,t,n,r){if(e.parentNode!==t){var s=e.style,o,a;if(t===Mt){e._stOrig=s.cssText,a=Oi(e);for(o in a)!+o&&!pb.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=r}else s.cssText=e._stOrig;Fe.core.getCache(e).uncache=1,t.appendChild(e)}},Ex=function(e,t,n){var r=t,s=r;return function(o){var a=Math.round(e());return a!==r&&a!==s&&Math.abs(a-r)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=r,r=Math.round(o),r}},sc=function(e,t,n){var r={};r[t.p]="+="+n,Fe.set(e,r)},Wm=function(e,t){var n=Rs(e,t),r="_scroll"+t.p2,s=function o(a,l,c,u,f){var d=o.tween,h=l.onComplete,g={};c=c||n();var _=Ex(n,c,function(){d.kill(),o.tween=0});return f=u&&f||0,u=u||a-c,d&&d.kill(),l[r]=a,l.inherit=!1,l.modifiers=g,g[r]=function(){return _(c+u*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){ht.cache++,o.tween&&Vr()},l.onComplete=function(){o.tween=0,h&&h.call(d)},d=o.tween=Fe.to(e,l),d};return e[r]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Sn(e,"wheel",n.wheelHandler),et.isTouch&&Sn(e,"touchmove",n.wheelHandler),s},et=(function(){function i(t,n){Xo||i.register(Fe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Lh(this),this.init(t,n)}var e=i.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!qa){this.update=this.refresh=this.kill=lr;return}n=Om(Si(n)||ja(n)||n.nodeType?{trigger:n}:n,nc);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,d=s.trigger,h=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,m=s.anticipatePin,p=s.onScrubComplete,y=s.onSnapComplete,E=s.once,S=s.snap,b=s.pinReparent,C=s.pinSpacer,w=s.containerAnimation,N=s.fastScrollEnd,v=s.preventOverlaps,M=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Jn:fn,F=!f&&f!==0,B=si(n.scroller||ft),V=Fe.core.getCache(B),Z=co(B),j=("pinType"in n?n.pinType:Ms(B,"pinType")||Z&&"fixed")==="fixed",G=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],k=F&&n.toggleActions.split(" "),$="markers"in n?n.markers:nc.markers,fe=Z?0:parseFloat(Oi(B)["border"+M.p2+va])||0,U=this,pe=n.onRefreshInit&&function(){return n.onRefreshInit(U)},Ne=rb(B,Z,M),Ve=sb(B,Z),qe=0,Je=0,ie=0,se=Rs(B,M),ye,Oe,Re,Ye,P,L,H,ne,J,D,R,ce,oe,Q,ae,A,x,I,q,K,W,ve,he,we,Te,de,_e,Me,Ce,ge,Xe,O,be,me,Ee,ue,le,Se,He;if(U._startClamp=U._endClamp=!1,U._dir=M,m*=45,U.scroller=B,U.scroll=w?w.time.bind(w):se,Ye=se(),U.vars=n,r=r||n.animation,"refreshPriority"in n&&(lx=1,n.refreshPriority===-9999&&(xl=U)),V.tweenScroll=V.tweenScroll||{top:Wm(B,fn),left:Wm(B,Jn)},U.tweenTo=ye=V.tweenScroll[M.p],U.scrubDuration=function(Pe){be=ja(Pe)&&Pe,be?O?O.duration(Pe):O=Fe.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:be,paused:!0,onComplete:function(){return p&&p(U)}}):(O&&O.progress(1).kill(),O=0)},r&&(r.vars.lazy=!1,r._initted&&!U.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),U.animation=r.pause(),r.scrollTrigger=U,U.scrubDuration(f),ge=0,l||(l=r.vars.id)),S&&((!qs(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in Mt.style&&Fe.set(Z?[Mt,Mi]:B,{scrollBehavior:"auto"}),ht.forEach(function(Pe){return Ln(Pe)&&Pe.target===(Z?Bt.scrollingElement||Mi:B)&&(Pe.smooth=!1)}),Re=Ln(S.snapTo)?S.snapTo:S.snapTo==="labels"?ab(r):S.snapTo==="labelsDirectional"?lb(r):S.directional!==!1?function(Pe,je){return Mp(S.snapTo)(Pe,Rn()-Je<500?0:je.direction)}:Fe.utils.snap(S.snapTo),me=S.duration||{min:.1,max:2},me=qs(me)?hl(me.min,me.max):hl(me,me),Ee=Fe.delayedCall(S.delay||be/2||.1,function(){var Pe=se(),je=Rn()-Je<500,ze=ye.tween;if((je||Math.abs(U.getVelocity())<10)&&!ze&&!Hu&&qe!==Pe){var Qe=(Pe-L)/Q,Zt=r&&!F?r.totalProgress():Qe,ct=je?0:(Zt-Xe)/(Rn()-Ya)*1e3||0,Tt=Fe.utils.clamp(-Qe,1-Qe,bo(ct/2)*ct/.185),tn=Qe+(S.inertia===!1?0:Tt),zt,Lt,vt=S,ei=vt.onStart,Ct=vt.onInterrupt,Tn=vt.onComplete;if(zt=Re(tn,U),ja(zt)||(zt=tn),Lt=Math.max(0,Math.round(L+zt*Q)),Pe<=H&&Pe>=L&&Lt!==Pe){if(ze&&!ze._initted&&ze.data<=bo(Lt-Pe))return;S.inertia===!1&&(Tt=zt-Qe),ye(Lt,{duration:me(bo(Math.max(bo(tn-Zt),bo(zt-Zt))*.185/ct/.05||0)),ease:S.ease||"power3",data:bo(Lt-Pe),onInterrupt:function(){return Ee.restart(!0)&&Ct&&Ct(U)},onComplete:function(){U.update(),qe=se(),r&&!F&&(O?O.resetTo("totalProgress",zt,r._tTime/r._tDur):r.progress(zt)),ge=Xe=r&&!F?r.totalProgress():U.progress,y&&y(U),Tn&&Tn(U)}},Pe,Tt*Q,Lt-Pe-Tt*Q),ei&&ei(U,ye.tween)}}else U.isActive&&qe!==Pe&&Ee.restart(!0)}).pause()),l&&(Uh[l]=U),d=U.trigger=si(d||h!==!0&&h),He=d&&d._gsap&&d._gsap.stRevert,He&&(He=He(U)),h=h===!0?d:si(h),Si(a)&&(a={targets:d,className:a}),h&&(g===!1||g===Fi||(g=!g&&h.parentNode&&h.parentNode.style&&Oi(h.parentNode).display==="flex"?!1:rn),U.pin=h,Oe=Fe.core.getCache(h),Oe.spacer?ae=Oe.pinState:(C&&(C=si(C),C&&!C.nodeType&&(C=C.current||C.nativeElement),Oe.spacerIsNative=!!C,C&&(Oe.spacerState=rc(C))),Oe.spacer=I=C||Bt.createElement("div"),I.classList.add("pin-spacer"),l&&I.classList.add("pin-spacer-"+l),Oe.pinState=ae=rc(h)),n.force3D!==!1&&Fe.set(h,{force3D:!0}),U.spacer=I=Oe.spacer,Ce=Oi(h),we=Ce[g+M.os2],K=Fe.getProperty(h),W=Fe.quickSetter(h,M.a,un),yf(h,I,Ce),x=rc(h)),$){ce=qs($)?Om($,Bm):Bm,D=ic("scroller-start",l,B,M,ce,0),R=ic("scroller-end",l,B,M,ce,0,D),q=D["offset"+M.op.d2];var xt=si(Ms(B,"content")||B);ne=this.markerStart=ic("start",l,xt,M,ce,q,0,w),J=this.markerEnd=ic("end",l,xt,M,ce,q,0,w),w&&(Se=Fe.quickSetter([ne,J],M.a,un)),!j&&!(xr.length&&Ms(B,"fixedMarkers")===!0)&&(ob(Z?Mt:B),Fe.set([D,R],{force3D:!0}),de=Fe.quickSetter(D,M.a,un),Me=Fe.quickSetter(R,M.a,un))}if(w){var Le=w.vars.onUpdate,Be=w.vars.onUpdateParams;w.eventCallback("onUpdate",function(){U.update(0,0,1),Le&&Le.apply(w,Be||[])})}if(U.previous=function(){return lt[lt.indexOf(U)-1]},U.next=function(){return lt[lt.indexOf(U)+1]},U.revert=function(Pe,je){if(!je)return U.kill(!0);var ze=Pe!==!1||!U.enabled,Qe=Cn;ze!==U.isReverted&&(ze&&(ue=Math.max(se(),U.scroll.rec||0),ie=U.progress,le=r&&r.progress()),ne&&[ne,J,D,R].forEach(function(Zt){return Zt.style.display=ze?"none":"block"}),ze&&(Cn=U,U.update(ze)),h&&(!b||!U.isActive)&&(ze?fb(h,I,ae):yf(h,I,Oi(h),Te)),ze||U.update(ze),Cn=Qe,U.isReverted=ze)},U.refresh=function(Pe,je,ze,Qe){if(!((Cn||!U.enabled)&&!je)){if(h&&Pe&&Yi){Sn(i,"scrollEnd",vx);return}!$n&&pe&&pe(U),Cn=U,ye.tween&&!ze&&(ye.tween.kill(),ye.tween=0),O&&O.pause(),_&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(Ue){return Ue.vars.immediateRender&&Ue.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),U.isReverted||U.revert(!0,!0),U._subPinOffset=!1;var Zt=Ne(),ct=Ve(),Tt=w?w.duration():pr(B,M),tn=Q<=.01||!Q,zt=0,Lt=Qe||0,vt=qs(ze)?ze.end:n.end,ei=n.endTrigger||d,Ct=qs(ze)?ze.start:n.start||(n.start===0||!d?0:h?"0 0":"0 100%"),Tn=U.pinnedContainer=n.pinnedContainer&&si(n.pinnedContainer,U),di=d&&Math.max(0,lt.indexOf(U))||0,an=di,ln,_n,Tr,vo,gn,T,z,te,ee,Y,xe,Ie,Ae;for($&&qs(ze)&&(Ie=Fe.getProperty(D,M.p),Ae=Fe.getProperty(R,M.p));an-- >0;)T=lt[an],T.end||T.refresh(0,1)||(Cn=U),z=T.pin,z&&(z===d||z===h||z===Tn)&&!T.isReverted&&(Y||(Y=[]),Y.unshift(T),T.revert(!0,!0)),T!==lt[an]&&(di--,an--);for(Ln(Ct)&&(Ct=Ct(U)),Ct=Im(Ct,"start",U),L=Hm(Ct,d,Zt,M,se(),ne,D,U,ct,fe,j,Tt,w,U._startClamp&&"_startClamp")||(h?-.001:0),Ln(vt)&&(vt=vt(U)),Si(vt)&&!vt.indexOf("+=")&&(~vt.indexOf(" ")?vt=(Si(Ct)?Ct.split(" ")[0]:"")+vt:(zt=Wc(vt.substr(2),Zt),vt=Si(Ct)?Ct:(w?Fe.utils.mapRange(0,w.duration(),w.scrollTrigger.start,w.scrollTrigger.end,L):L)+zt,ei=d)),vt=Im(vt,"end",U),H=Math.max(L,Hm(vt||(ei?"100% 0":Tt),ei,Zt,M,se()+zt,J,R,U,ct,fe,j,Tt,w,U._endClamp&&"_endClamp"))||-.001,zt=0,an=di;an--;)T=lt[an]||{},z=T.pin,z&&T.start-T._pinPush<=L&&!w&&T.end>0&&(ln=T.end-(U._startClamp?Math.max(0,T.start):T.start),(z===d&&T.start-T._pinPush<L||z===Tn)&&isNaN(Ct)&&(zt+=ln*(1-T.progress)),z===h&&(Lt+=ln));if(L+=zt,H+=zt,U._startClamp&&(U._startClamp+=zt),U._endClamp&&!$n&&(U._endClamp=H||-.001,H=Math.min(H,pr(B,M))),Q=H-L||(L-=.01)&&.001,tn&&(ie=Fe.utils.clamp(0,1,Fe.utils.normalize(L,H,ue))),U._pinPush=Lt,ne&&zt&&(ln={},ln[M.a]="+="+zt,Tn&&(ln[M.p]="-="+se()),Fe.set([ne,J],ln)),h&&!(Ih&&U.end>=pr(B,M)))ln=Oi(h),vo=M===fn,Tr=se(),ve=parseFloat(K(M.a))+Lt,!Tt&&H>1&&(xe=(Z?Bt.scrollingElement||Mi:B).style,xe={style:xe,value:xe["overflow"+M.a.toUpperCase()]},Z&&Oi(Mt)["overflow"+M.a.toUpperCase()]!=="scroll"&&(xe.style["overflow"+M.a.toUpperCase()]="scroll")),yf(h,I,ln),x=rc(h),_n=Or(h,!0),te=j&&Rs(B,vo?Jn:fn)(),g?(Te=[g+M.os2,Q+Lt+un],Te.t=I,an=g===rn?xu(h,M)+Q+Lt:0,an&&(Te.push(M.d,an+un),I.style.flexBasis!=="auto"&&(I.style.flexBasis=an+un)),aa(Te),Tn&&lt.forEach(function(Ue){Ue.pin===Tn&&Ue.vars.pinSpacing!==!1&&(Ue._subPinOffset=!0)}),j&&se(ue)):(an=xu(h,M),an&&I.style.flexBasis!=="auto"&&(I.style.flexBasis=an+un)),j&&(gn={top:_n.top+(vo?Tr-L:te)+un,left:_n.left+(vo?te:Tr-L)+un,boxSizing:"border-box",position:"fixed"},gn[oo]=gn["max"+va]=Math.ceil(_n.width)+un,gn[ao]=gn["max"+yp]=Math.ceil(_n.height)+un,gn[Fi]=gn[Fi+_l]=gn[Fi+pl]=gn[Fi+gl]=gn[Fi+ml]="0",gn[rn]=ln[rn],gn[rn+_l]=ln[rn+_l],gn[rn+pl]=ln[rn+pl],gn[rn+gl]=ln[rn+gl],gn[rn+ml]=ln[rn+ml],A=db(ae,gn,b),$n&&se(0)),r?(ee=r._initted,_f(1),r.render(r.duration(),!0,!0),he=K(M.a)-ve+Q+Lt,_e=Math.abs(Q-he)>1,j&&_e&&A.splice(A.length-2,2),r.render(0,!0,!0),ee||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),_f(0)):he=Q,xe&&(xe.value?xe.style["overflow"+M.a.toUpperCase()]=xe.value:xe.style.removeProperty("overflow-"+M.a));else if(d&&se()&&!w)for(_n=d.parentNode;_n&&_n!==Mt;)_n._pinOffset&&(L-=_n._pinOffset,H-=_n._pinOffset),_n=_n.parentNode;Y&&Y.forEach(function(Ue){return Ue.revert(!1,!0)}),U.start=L,U.end=H,Ye=P=$n?ue:se(),!w&&!$n&&(Ye<ue&&se(ue),U.scroll.rec=0),U.revert(!1,!0),Je=Rn(),Ee&&(qe=-1,Ee.restart(!0)),Cn=0,r&&F&&(r._initted||le)&&r.progress()!==le&&r.progress(le||0,!0).render(r.time(),!0,!0),(tn||ie!==U.progress||w||_||r&&!r._initted)&&(r&&!F&&(r._initted||ie||r.vars.immediateRender!==!1)&&r.totalProgress(w&&L<-.001&&!ie?Fe.utils.normalize(L,H,0):ie,!0),U.progress=tn||(Ye-L)/Q===ie?0:ie),h&&g&&(I._pinOffset=Math.round(U.progress*he)),O&&O.invalidate(),isNaN(Ie)||(Ie-=Fe.getProperty(D,M.p),Ae-=Fe.getProperty(R,M.p),sc(D,M,Ie),sc(ne,M,Ie-(Qe||0)),sc(R,M,Ae),sc(J,M,Ae-(Qe||0))),tn&&!$n&&U.update(),u&&!$n&&!oe&&(oe=!0,u(U),oe=!1)}},U.getVelocity=function(){return(se()-P)/(Rn()-Ya)*1e3||0},U.endAnimation=function(){La(U.callbackAnimation),r&&(O?O.progress(1):r.paused()?F||La(r,U.direction<0,1):La(r,r.reversed()))},U.labelToScroll=function(Pe){return r&&r.labels&&(L||U.refresh()||L)+r.labels[Pe]/r.duration()*Q||0},U.getTrailing=function(Pe){var je=lt.indexOf(U),ze=U.direction>0?lt.slice(0,je).reverse():lt.slice(je+1);return(Si(Pe)?ze.filter(function(Qe){return Qe.vars.preventOverlaps===Pe}):ze).filter(function(Qe){return U.direction>0?Qe.end<=L:Qe.start>=H})},U.update=function(Pe,je,ze){if(!(w&&!ze&&!Pe)){var Qe=$n===!0?ue:U.scroll(),Zt=Pe?0:(Qe-L)/Q,ct=Zt<0?0:Zt>1?1:Zt||0,Tt=U.progress,tn,zt,Lt,vt,ei,Ct,Tn,di;if(je&&(P=Ye,Ye=w?se():Qe,S&&(Xe=ge,ge=r&&!F?r.totalProgress():ct)),m&&h&&!Cn&&!Jl&&Yi&&(!ct&&L<Qe+(Qe-P)/(Rn()-Ya)*m?ct=1e-4:ct===1&&H>Qe+(Qe-P)/(Rn()-Ya)*m&&(ct=.9999)),ct!==Tt&&U.enabled){if(tn=U.isActive=!!ct&&ct<1,zt=!!Tt&&Tt<1,Ct=tn!==zt,ei=Ct||!!ct!=!!Tt,U.direction=ct>Tt?1:-1,U.progress=ct,ei&&!Cn&&(Lt=ct&&!Tt?0:ct===1?1:Tt===1?2:3,F&&(vt=!Ct&&k[Lt+1]!=="none"&&k[Lt+1]||k[Lt],di=r&&(vt==="complete"||vt==="reset"||vt in r))),v&&(Ct||di)&&(di||f||!r)&&(Ln(v)?v(U):U.getTrailing(v).forEach(function(Tr){return Tr.endAnimation()})),F||(O&&!Cn&&!Jl?(O._dp._time-O._start!==O._time&&O.render(O._dp._time-O._start),O.resetTo?O.resetTo("totalProgress",ct,r._tTime/r._tDur):(O.vars.totalProgress=ct,O.invalidate().restart())):r&&r.totalProgress(ct,!!(Cn&&(Je||Pe)))),h){if(Pe&&g&&(I.style[g+M.os2]=we),!j)W($a(ve+he*ct));else if(ei){if(Tn=!Pe&&ct>Tt&&H+1>Qe&&Qe+1>=pr(B,M),b)if(!Pe&&(tn||Tn)){var an=Or(h,!0),ln=Qe-L;Gm(h,Mt,an.top+(M===fn?ln:0)+un,an.left+(M===fn?0:ln)+un)}else Gm(h,I);aa(tn||Tn?A:x),_e&&ct<1&&tn||W(ve+(ct===1&&!Tn?he:0))}}S&&!ye.tween&&!Cn&&!Jl&&Ee.restart(!0),a&&(Ct||E&&ct&&(ct<1||!gf))&&Dl(a.targets).forEach(function(Tr){return Tr.classList[tn||E?"add":"remove"](a.className)}),o&&!F&&!Pe&&o(U),ei&&!Cn?(F&&(di&&(vt==="complete"?r.pause().totalProgress(1):vt==="reset"?r.restart(!0).pause():vt==="restart"?r.restart(!0):r[vt]()),o&&o(U)),(Ct||!gf)&&(c&&Ct&&vf(U,c),G[Lt]&&vf(U,G[Lt]),E&&(ct===1?U.kill(!1,1):G[Lt]=0),Ct||(Lt=ct===1?1:3,G[Lt]&&vf(U,G[Lt]))),N&&!tn&&Math.abs(U.getVelocity())>(ja(N)?N:2500)&&(La(U.callbackAnimation),O?O.progress(1):La(r,vt==="reverse"?1:!ct,1))):F&&o&&!Cn&&o(U)}if(Me){var _n=w?Qe/w.duration()*(w._caScrollDist||0):Qe;de(_n+(D._isFlipped?1:0)),Me(_n)}Se&&Se(-Qe/w.duration()*(w._caScrollDist||0))}},U.enable=function(Pe,je){U.enabled||(U.enabled=!0,Sn(B,"resize",Ka),Z||Sn(B,"scroll",Eo),pe&&Sn(i,"refreshInit",pe),Pe!==!1&&(U.progress=ie=0,Ye=P=qe=se()),je!==!1&&U.refresh())},U.getTween=function(Pe){return Pe&&ye?ye.tween:O},U.setPositions=function(Pe,je,ze,Qe){if(w){var Zt=w.scrollTrigger,ct=w.duration(),Tt=Zt.end-Zt.start;Pe=Zt.start+Tt*Pe/ct,je=Zt.start+Tt*je/ct}U.refresh(!1,!1,{start:Um(Pe,ze&&!!U._startClamp),end:Um(je,ze&&!!U._endClamp)},Qe),U.update()},U.adjustPinSpacing=function(Pe){if(Te&&Pe){var je=Te.indexOf(M.d)+1;Te[je]=parseFloat(Te[je])+Pe+un,Te[1]=parseFloat(Te[1])+Pe+un,aa(Te)}},U.disable=function(Pe,je){if(Pe!==!1&&U.revert(!0,!0),U.enabled&&(U.enabled=U.isActive=!1,je||O&&O.pause(),ue=0,Oe&&(Oe.uncache=1),pe&&vn(i,"refreshInit",pe),Ee&&(Ee.pause(),ye.tween&&ye.tween.kill()&&(ye.tween=0)),!Z)){for(var ze=lt.length;ze--;)if(lt[ze].scroller===B&&lt[ze]!==U)return;vn(B,"resize",Ka),Z||vn(B,"scroll",Eo)}},U.kill=function(Pe,je){U.disable(Pe,je),O&&!je&&O.kill(),l&&delete Uh[l];var ze=lt.indexOf(U);ze>=0&&lt.splice(ze,1),ze===qn&&Yc>0&&qn--,ze=0,lt.forEach(function(Qe){return Qe.scroller===U.scroller&&(ze=1)}),ze||$n||(U.scroll.rec=0),r&&(r.scrollTrigger=null,Pe&&r.revert({kill:!1}),je||r.kill()),ne&&[ne,J,D,R].forEach(function(Qe){return Qe.parentNode&&Qe.parentNode.removeChild(Qe)}),xl===U&&(xl=0),h&&(Oe&&(Oe.uncache=1),ze=0,lt.forEach(function(Qe){return Qe.pin===h&&ze++}),ze||(Oe.spacer=0)),n.onKill&&n.onKill(U)},lt.push(U),U.enable(!1,!1),He&&He(U),r&&r.add&&!Q){var rt=U.update;U.update=function(){U.update=rt,ht.cache++,L||H||U.refresh()},Fe.delayedCall(.01,U.update),Q=.01,L=H=0}else U.refresh();h&&ub()},i.register=function(n){return Xo||(Fe=n||dx(),hx()&&window.document&&i.enable(),Xo=qa),Xo},i.defaults=function(n){if(n)for(var r in n)nc[r]=n[r];return nc},i.disable=function(n,r){qa=0,lt.forEach(function(o){return o[r?"kill":"disable"](n)}),vn(ft,"wheel",Eo),vn(Bt,"scroll",Eo),clearInterval(Zl),vn(Bt,"touchcancel",lr),vn(Mt,"touchstart",lr),ec(vn,Bt,"pointerdown,touchstart,mousedown",Nm),ec(vn,Bt,"pointerup,touchend,mouseup",Fm),gu.kill(),Ql(vn);for(var s=0;s<ht.length;s+=3)tc(vn,ht[s],ht[s+1]),tc(vn,ht[s],ht[s+2])},i.enable=function(){if(ft=window,Bt=document,Mi=Bt.documentElement,Mt=Bt.body,Fe&&(Dl=Fe.utils.toArray,hl=Fe.utils.clamp,Lh=Fe.core.context||lr,_f=Fe.core.suppressOverwrites||lr,gp=ft.history.scrollRestoration||"auto",Nh=ft.pageYOffset||0,Fe.core.globals("ScrollTrigger",i),Mt)){qa=1,oa=document.createElement("div"),oa.style.height="100vh",oa.style.position="absolute",bx(),ib(),en.register(Fe),i.isTouch=en.isTouch,os=en.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Dh=en.isTouch===1,Sn(ft,"wheel",Eo),_p=[ft,Bt,Mi,Mt],Fe.matchMedia?(i.matchMedia=function(c){var u=Fe.matchMedia(),f;for(f in c)u.add(f,c[f]);return u},Fe.addEventListener("matchMediaInit",function(){yx(),bp()}),Fe.addEventListener("matchMediaRevert",function(){return Sx()}),Fe.addEventListener("matchMedia",function(){Zs(0,1),fo("matchMedia")}),Fe.matchMedia().add("(orientation: portrait)",function(){return Sf(),Sf})):console.warn("Requires GSAP 3.11.0 or later"),Sf(),Sn(Bt,"scroll",Eo);var n=Mt.hasAttribute("style"),r=Mt.style,s=r.borderTopStyle,o=Fe.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",a=Or(Mt),fn.m=Math.round(a.top+fn.sc())||0,Jn.m=Math.round(a.left+Jn.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),n||(Mt.setAttribute("style",""),Mt.removeAttribute("style")),Zl=setInterval(km,250),Fe.delayedCall(.5,function(){return Jl=0}),Sn(Bt,"touchcancel",lr),Sn(Mt,"touchstart",lr),ec(Sn,Bt,"pointerdown,touchstart,mousedown",Nm),ec(Sn,Bt,"pointerup,touchend,mouseup",Fm),Ph=Fe.utils.checkPrefix("transform"),qc.push(Ph),Xo=Rn(),gu=Fe.delayedCall(.2,Zs).pause(),Yo=[Bt,"visibilitychange",function(){var c=ft.innerWidth,u=ft.innerHeight;Bt.hidden?(Dm=c,Lm=u):(Dm!==c||Lm!==u)&&Ka()},Bt,"DOMContentLoaded",Zs,ft,"load",Zs,ft,"resize",Ka],Ql(Sn),lt.forEach(function(c){return c.enable(0,1)}),l=0;l<ht.length;l+=3)tc(vn,ht[l],ht[l+1]),tc(vn,ht[l],ht[l+2])}},i.config=function(n){"limitCallbacks"in n&&(gf=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(Zl)||(Zl=r)&&setInterval(km,r),"ignoreMobileResize"in n&&(Dh=i.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Ql(vn)||Ql(Sn,n.autoRefreshEvents||"none"),cx=(n.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(n,r){var s=si(n),o=ht.indexOf(s),a=co(s);~o&&ht.splice(o,a?6:2),r&&(a?xr.unshift(ft,r,Mt,r,Mi,r):xr.unshift(s,r))},i.clearMatchMedia=function(n){lt.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},i.isInViewport=function(n,r,s){var o=(Si(n)?si(n):n).getBoundingClientRect(),a=o[s?oo:ao]*r||0;return s?o.right-a>0&&o.left+a<ft.innerWidth:o.bottom-a>0&&o.top+a<ft.innerHeight},i.positionInViewport=function(n,r,s){Si(n)&&(n=si(n));var o=n.getBoundingClientRect(),a=o[s?oo:ao],l=r==null?a/2:r in vu?vu[r]*a:~r.indexOf("%")?parseFloat(r)*a/100:parseFloat(r)||0;return s?(o.left+l)/ft.innerWidth:(o.top+l)/ft.innerHeight},i.killAll=function(n){if(lt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var r=uo.killAll||[];uo={},r.forEach(function(s){return s()})}},i})();et.version="3.14.2";et.saveStyles=function(i){return i?Dl(i).forEach(function(e){if(e&&e.style){var t=vi.indexOf(e);t>=0&&vi.splice(t,5),vi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Fe.core.getCache(e),Lh())}}):vi};et.revert=function(i,e){return bp(!i,e)};et.create=function(i,e){return new et(i,e)};et.refresh=function(i){return i?Ka(!0):(Xo||et.register())&&Zs(!0)};et.update=function(i){return++ht.cache&&Vr(i===!0?2:0)};et.clearScrollMemory=Mx;et.maxScroll=function(i,e){return pr(i,e?Jn:fn)};et.getScrollFunc=function(i,e){return Rs(si(i),e?Jn:fn)};et.getById=function(i){return Uh[i]};et.getAll=function(){return lt.filter(function(i){return i.vars.id!=="ScrollSmoother"})};et.isScrolling=function(){return!!Yi};et.snapDirectional=Mp;et.addEventListener=function(i,e){var t=uo[i]||(uo[i]=[]);~t.indexOf(e)||t.push(e)};et.removeEventListener=function(i,e){var t=uo[i],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};et.batch=function(i,e){var t=[],n={},r=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var f=[],d=[],h=Fe.delayedCall(r,function(){u(f,d),f=[],d=[]}).pause();return function(g){f.length||h.restart(!0),f.push(g.trigger),d.push(g),s<=f.length&&h.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&Ln(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Ln(s)&&(s=s(),Sn(et,"refresh",function(){return s=e.batchMax()})),Dl(i).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(et.create(c))}),t};var Xm=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},Mf=function i(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(en.isTouch?" pinch-zoom":""):"none",e===Mi&&i(Mt,t)},oc={auto:1,scroll:1},mb=function(e){var t=e.event,n=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Fe.core.getCache(s),a=Rn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Mt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(oc[(l=Oi(s)).overflowY]||oc[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!co(s)&&(oc[(l=Oi(s)).overflowY]||oc[l.overflowX]),o._isScrollT=a}(o._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Tx=function(e,t,n,r){return en.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&mb,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&Sn(Bt,en.eventTypes[0],qm,!1,!0)},onDisable:function(){return vn(Bt,en.eventTypes[0],qm,!0)}})},_b=/(input|label|select|textarea)/i,Ym,qm=function(e){var t=_b.test(e.target.tagName);(t||Ym)&&(e._gsapAllow=!0,Ym=t)},gb=function(e){qs(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=si(e.target)||Mi,u=Fe.core.globals().ScrollSmoother,f=u&&u.get(),d=os&&(e.content&&si(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),h=Rs(c,fn),g=Rs(c,Jn),_=1,m=(en.isTouch&&ft.visualViewport?ft.visualViewport.scale*ft.visualViewport.width:ft.outerWidth)/ft.innerWidth,p=0,y=Ln(r)?function(){return r(a)}:function(){return r||2.8},E,S,b=Tx(c,e.type,!0,s),C=function(){return S=!1},w=lr,N=lr,v=function(){l=pr(c,fn),N=hl(os?1:0,l),n&&(w=hl(0,pr(c,Jn))),E=lo},M=function(){d._gsap.y=$a(parseFloat(d._gsap.y)+h.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},F=function(){if(S){requestAnimationFrame(C);var $=$a(a.deltaY/2),fe=N(h.v-$);if(d&&fe!==h.v+h.offset){h.offset=fe-h.v;var U=$a((parseFloat(d&&d._gsap.y)||0)-h.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+U+", 0, 1)",d._gsap.y=U+"px",h.cacheID=ht.cache,Vr()}return!0}h.offset&&M(),S=!0},B,V,Z,j,G=function(){v(),B.isActive()&&B.vars.scrollY>l&&(h()>l?B.progress(1)&&h(l):B.resetTo("scrollY",l))};return d&&Fe.set(d,{y:"+=0"}),e.ignoreCheck=function(k){return os&&k.type==="touchmove"&&F()||_>1.05&&k.type!=="touchstart"||a.isGesturing||k.touches&&k.touches.length>1},e.onPress=function(){S=!1;var k=_;_=$a((ft.visualViewport&&ft.visualViewport.scale||1)/m),B.pause(),k!==_&&Mf(c,_>1.01?!0:n?!1:"x"),V=g(),Z=h(),v(),E=lo},e.onRelease=e.onGestureStart=function(k,$){if(h.offset&&M(),!$)j.restart(!0);else{ht.cache++;var fe=y(),U,pe;n&&(U=g(),pe=U+fe*.05*-k.velocityX/.227,fe*=Xm(g,U,pe,pr(c,Jn)),B.vars.scrollX=w(pe)),U=h(),pe=U+fe*.05*-k.velocityY/.227,fe*=Xm(h,U,pe,pr(c,fn)),B.vars.scrollY=N(pe),B.invalidate().duration(fe).play(.01),(os&&B.vars.scrollY>=l||U>=l-1)&&Fe.to({},{onUpdate:G,duration:fe})}o&&o(k)},e.onWheel=function(){B._ts&&B.pause(),Rn()-p>1e3&&(E=0,p=Rn())},e.onChange=function(k,$,fe,U,pe){if(lo!==E&&v(),$&&n&&g(w(U[2]===$?V+(k.startX-k.x):g()+$-U[1])),fe){h.offset&&M();var Ne=pe[2]===fe,Ve=Ne?Z+k.startY-k.y:h()+fe-pe[1],qe=N(Ve);Ne&&Ve!==qe&&(Z+=qe-Ve),h(qe)}(fe||$)&&Vr()},e.onEnable=function(){Mf(c,n?!1:"x"),et.addEventListener("refresh",G),Sn(ft,"resize",G),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=g.smooth=!1),b.enable()},e.onDisable=function(){Mf(c,!0),vn(ft,"resize",G),et.removeEventListener("refresh",G),b.kill()},e.lockAxis=e.lockAxis!==!1,a=new en(e),a.iOS=os,os&&!h()&&h(1),os&&Fe.ticker.add(lr),j=a._dc,B=Fe.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Ex(h,h(),function(){return B.pause()})},onUpdate:Vr,onComplete:j.vars.onComplete}),a};et.sort=function(i){if(Ln(i))return lt.sort(i);var e=ft.pageYOffset||0;return et.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+ft.innerHeight}),lt.sort(i||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};et.observe=function(i){return new en(i)};et.normalizeScroll=function(i){if(typeof i>"u")return Xn;if(i===!0&&Xn)return Xn.enable();if(i===!1){Xn&&Xn.kill(),Xn=i;return}var e=i instanceof en?i:gb(i);return Xn&&Xn.target===e.target&&Xn.kill(),co(e.target)&&(Xn=e),e};et.core={_getVelocityProp:Rh,_inputObserver:Tx,_scrollers:ht,_proxies:xr,bridge:{ss:function(){Yi||fo("scrollStart"),Yi=Rn()},ref:function(){return Cn}}};dx()&&Fe.registerPlugin(et);const ji=(i,e)=>{const t=i.__vccOpts||i;for(const[n,r]of e)t[n]=r;return t},xb={class:"hero-section"},vb={class:"container hero-content"},Sb={__name:"Hero",setup(i){const e=oi(null),t=oi(null),n=oi(null);return $i(()=>{gt.timeline().from(t.value,{scale:.5,opacity:0,duration:1.2,ease:"back.out(1.7)"}).from(e.value,{y:80,opacity:0,duration:1.2,ease:"power4.out",skewY:5},"-=0.8").from(n.value,{y:50,opacity:0,duration:1,ease:"power3.out"},"-=1")}),(r,s)=>(tt(),nt("section",xb,[re("div",{class:"hero-bg-container",ref_key:"photoRef",ref:t},[...s[0]||(s[0]=[re("div",{class:"overlay-tones"},null,-1),re("img",{src:"https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1920&auto=format&fit=crop",class:"hero-image",alt:"Background"},null,-1)])],512),re("div",vb,[re("h1",{ref_key:"titleRef",ref:e,class:"main-title"},[...s[1]||(s[1]=[Kd(" CAMILO ANDRÉS ",-1),re("br",null,null,-1),re("span",{class:"highlight"},"TORRES LOZADA",-1)])],512),re("div",{ref_key:"subtitleRef",ref:n,class:"subtitle"}," Diseñador Web, Multimedia y 3D ",512)]),s[2]||(s[2]=re("div",{class:"glow-bg"},null,-1)),s[3]||(s[3]=re("div",{class:"scroll-hint"},[re("div",{class:"mouse"})],-1))]))}},yb=ji(Sb,[["__scopeId","data-v-221bbef9"]]),Mb={class:"portfolio-banner-section"},bb={class:"container"},Eb={__name:"PortfolioBanner",setup(i){gt.registerPlugin(et);const e=oi(null);return $i(()=>{gt.from(e.value,{scrollTrigger:{trigger:e.value,start:"top 90%"},y:50,opacity:0,duration:1.2,ease:"power4.out"}),gt.set(".banner-btn",{opacity:1}),gt.from(".banner-btn",{scrollTrigger:{trigger:e.value,start:"top 80%"},scale:.8,y:20,duration:.8,stagger:.15,delay:.3,ease:"back.out(1.7)"})}),(t,n)=>(tt(),nt("section",Mb,[n[1]||(n[1]=re("div",{class:"banner-decoration"},[re("div",{class:"glow-1"}),re("div",{class:"glow-2"})],-1)),re("div",bb,[re("div",{class:"banner-glass",ref_key:"bannerRef",ref:e},[...n[0]||(n[0]=[hs('<div class="banner-content" data-v-6a91f719><p data-v-6a91f719>Explora mi trabajo</p><h2 data-v-6a91f719>Portafolio de Proyectos</h2></div><div class="banner-actions" data-v-6a91f719><a href="https://www.behance.net/kmytort" target="_blank" class="banner-btn behance" data-v-6a91f719><i class="fa-brands fa-behance" data-v-6a91f719></i><span data-v-6a91f719>Behance</span></a><a href="https://kmytor.github.io" target="_blank" class="banner-btn custom-link" data-v-6a91f719><i class="fa-solid fa-rocket" data-v-6a91f719></i><span data-v-6a91f719>Ver Proyecto</span></a></div>',2)])],512)])]))}},Tb=ji(Eb,[["__scopeId","data-v-6a91f719"]]),Ab={class:"section polymath-section"},wb={class:"polymath-complex-grid"},Cb={class:"pillar-inner"},Rb={class:"pillar-icon-wrapper"},Pb={class:"pillar-content"},Db={class:"pillar-title"},Lb={class:"pillar-text"},Ib={__name:"PolymathProfile",setup(i){gt.registerPlugin(et);const e=oi(null),t=[{title:"Polímata del Diseño",content:"Soy un polímata del Diseño gráfico y lo multimedia, me apasionan estos proyectos donde las convergencias de técnicas son importantes para el desarrollo de una historia gráfica con un estilo propio.",icon:"fa-solid fa-user-ninja",color:"purple"},{title:"Habilidades & Conceptos",content:"Con habilidades, conocimientos y conceptos como: Web design, conocimientos básicos de UX, app design, motion graphics, animación, ilustración y 3D VISUAL design.",icon:"fa-solid fa-bezier-curve",color:"cyan"},{title:"Desarrollo & CMS",content:"Estructuración de páginas web desarrollo de código Html, css y JS. Responsable de la maquetación en forma responsive, manejo de cms estructural desde el frontend como wordpress.",icon:"fa-brands fa-wordpress-simple",color:"lime"},{title:"Capacidades Creativas",content:"Cuento con capacidades en desarrollo de técnicas de ilustración, animación, diseño 3d visual y habilidades en postproducción.",icon:"fa-solid fa-cubes",color:"pink"},{title:"Experiencia Digital",content:"Alta comprensión en diseño de experiencias en plataformas digitales, lo que me ha llevado a conocer las diferentes tendencias en la industria digital y tecnológica.",icon:"fa-solid fa-laptop-code",color:"cyan"},{title:"Estética Funcional",content:"En cuanto el equilibrio entre la solución del negocio, la estética funcional del proyecto es la satisfacción del usuario. Sin perder oportunidades de innovación técnica, artística y tecnológica, me enfoco en el buen proceso de un buen proyecto.",icon:"fa-solid fa-gem",color:"purple"},{title:"Transmedia Storytelling",content:"Transmedia (storytelling): Me gusta la creación de narrativas transmedia para medios y marcas. Aportando en procesos de conceptualización, arte, comunicación y experiencia.",icon:"fa-solid fa-tower-broadcast",color:"lime"}];return $i(()=>{gt.utils.toArray(".pillar-item").forEach(r=>{gt.from(r,{scrollTrigger:{trigger:r,start:"top 90%",toggleActions:"play none none none"},y:50,scale:.9,opacity:0,duration:1,ease:"power3.out"})}),et.refresh()}),(n,r)=>(tt(),nt("section",Ab,[re("div",{class:"container",ref_key:"polymathRef",ref:e},[r[0]||(r[0]=re("div",{class:"text-center mb-16"},[re("h2",{class:"section-title !border-none !mb-2 uppercase !text-5xl"},"PERFIL PROFESIONAL"),re("p",{class:"subtitle-text"},"DIAGRAMA DE CAPACIDADES Y ESTRATEGIA Creativa")],-1)),re("div",wb,[(tt(),nt(hn,null,qr(t,(s,o)=>re("div",{key:o,class:Wi(["glass-card pillar-item",["pillar-"+s.color,o===t.length-1?"full-width":""]])},[re("div",Cb,[re("div",Rb,[re("i",{class:Wi(s.icon)},null,2)]),re("div",Pb,[re("h3",Db,dn(s.title),1),re("p",Lb,dn(s.content),1)])])],2)),64))])],512)]))}},Ub=ji(Ib,[["__scopeId","data-v-c87fe3e3"]]),Nb={class:"section soft-skills-section"},Fb={class:"soft-skills-grid"},Ob={class:"skill-title"},Bb={class:"skill-desc"},kb={__name:"SoftSkills",setup(i){gt.registerPlugin(et);const e=oi(null),t=[{title:"Comunicación Asertiva",desc:"Capacidad para transmitir ideas complejas de forma clara y efectiva en entornos multidisciplinarios.",icon:"fa-solid fa-comments-dollar",color:"cyan"},{title:"Liderazgo Creativo",desc:"Guía y motivación de equipos hacia soluciones innovadoras, manteniendo una visión estética y funcional.",icon:"fa-solid fa-crown",color:"purple"},{title:"Resolución de Problemas",desc:"Enfoque analítico para superar desafíos técnicos y conceptuales en proyectos de alta complejidad.",icon:"fa-solid fa-microchip",color:"lime"},{title:"Adaptabilidad",desc:"Flexibilidad para integrar nuevas tecnologías y tendencias en un entorno digital en constante evolución.",icon:"fa-solid fa-shuttle-space",color:"pink"},{title:"Trabajo Colaborativo",desc:"Sinergia con otros profesionales para potenciar los resultados del negocio y del proyecto artístico.",icon:"fa-solid fa-handshake-angle",color:"cyan"},{title:"Pensamiento Estratégico",desc:"Visión a largo plazo que equilibra la innovación técnica con los objetivos comerciales del cliente.",icon:"fa-solid fa-route",color:"purple"}];return $i(()=>{gt.utils.toArray(".soft-skill-card").forEach(r=>{gt.from(r,{scrollTrigger:{trigger:r,start:"top 90%",toggleActions:"play none none none"},y:30,opacity:0,duration:.8,ease:"power2.out"})})}),(n,r)=>(tt(),nt("section",Nb,[re("div",{class:"container",ref_key:"softSkillsRef",ref:e},[r[0]||(r[0]=re("div",{class:"text-center mb-16"},[re("h2",{class:"section-title !border-none !mb-2 uppercase !text-5xl"},"VALORES HUMANOS"),re("p",{class:"subtitle-text"},"GESTIÓN PROFESIONAL Y HABILIDADES BLANDAS")],-1)),re("div",Fb,[(tt(),nt(hn,null,qr(t,(s,o)=>re("div",{key:o,class:Wi(["glass-card soft-skill-card","border-"+s.color])},[re("div",{class:Wi(["skill-icon-circle","bg-"+s.color])},[re("i",{class:Wi(s.icon)},null,2)],2),re("h3",Ob,dn(s.title),1),re("p",Bb,dn(s.desc),1)],2)),64))])],512)]))}},zb=ji(kb,[["__scopeId","data-v-b9035250"]]),Vb={class:"section skills-infographic-section"},Hb={class:"container"},Gb={class:"info-side"},Wb={class:"skill-header"},Xb={class:"icon-circle"},Yb={key:0,class:"fa-solid fa-palette"},qb={key:1,class:"fa-solid fa-laptop-code"},$b={key:2,class:"fa-solid fa-terminal"},jb={key:3,class:"fa-solid fa-film"},Kb={key:4,class:"fa-solid fa-cubes"},Zb={class:"title-box"},Jb={class:"skill-title"},Qb={class:"level-badge"},eE={class:"skill-desc"},tE={class:"tags-container"},nE={class:"visual-side"},iE={class:"stat-container"},rE={class:"circular-progress-wrapper"},sE={viewBox:"0 0 36 36",class:"circular-chart"},oE=["stroke-dasharray"],aE={x:"18",y:"20.35",class:"percentage-num"},lE={class:"progress-track-linear"},cE={__name:"SkillsInfographic",setup(i){gt.registerPlugin(et);const e=oi(null),t=[{icon:"layout",color:"purple",percent:95,level:"Senior",title:"Diseñador Gráfico de Profesión",desc:"Arquitectura visual fundamentada en semiótica, leyes de la Gestalt y psicología del color. Especialista en composición editorial, branding estratégico y retóricas visuales.",tags:["Semiótica","Gestalt","Retícula Editorial","Psicología del Color","Branding"]},{icon:"desktop",color:"cyan",percent:90,level:"Especialista",title:"Web Designer",desc:"Diagramación, Diseño visual, UX (User Experience) y UI (User Interface).",tags:["UX","UI","Figma","Adobe XD","Web Design"]},{icon:"code",color:"lime",percent:85,level:"Avanzado",title:"Frontend (developer)",desc:"Web y móvil, maquetación CSS, HTML, JS, Vue.js y PHP básico, Tailwind, SASS (Responsive), WordPress.",tags:["HTML5","CSS3","JS","Vue.js","PHP","Tailwind","Sass","WordPress"]},{icon:"video",color:"orange",percent:95,level:"Especialista",title:"Motion Graphics",desc:"Creación de contenidos dinámicos, animación 2D/3D, edición de video y efectos visuales de alto impacto.",tags:["After Effects","Premiere Pro","DaVinci Resolve","CapCut","Adobe animate","Blender"]},{icon:"pen",color:"pink",percent:90,level:"Especialista",title:"Designer 3D",desc:"Enfocado a interactividad y animación para web y apps, renders, modelado de objetos publicitarios.",tags:["Blender","Rendering","Animación","Modelado"]}];return $i(()=>{gt.utils.toArray(".progress-fill").forEach(r=>{gt.fromTo(r,{width:0},{width:r.dataset.width+"%",duration:2.5,ease:"power4.out",scrollTrigger:{trigger:r,start:"top 90%"}})}),gt.from(".skill-card",{scrollTrigger:{trigger:e.value,start:"top 85%"},x:-30,opacity:0,duration:.8,stagger:.2,ease:"power2.out"})}),(n,r)=>(tt(),nt("section",Vb,[re("div",Hb,[r[1]||(r[1]=re("div",{class:"header-group text-center mb-16"},[re("h2",{class:"section-title !text-5xl !mb-2 !border-none"},"LO QUE PUEDO HACER"),re("h3",{class:"subtitle-text"},"HABILIDADES TÉCNICAS Y CREATIVAS")],-1)),re("div",{class:"skills-grid",ref_key:"skillsRef",ref:e},[(tt(),nt(hn,null,qr(t,(s,o)=>re("div",{key:o,class:Wi(["glass-card skill-card",["border-"+s.color,{"full-width":o===0}]])},[re("div",Gb,[re("div",Wb,[re("div",Xb,[s.icon==="layout"?(tt(),nt("i",Yb)):Yn("",!0),s.icon==="desktop"?(tt(),nt("i",qb)):Yn("",!0),s.icon==="code"?(tt(),nt("i",$b)):Yn("",!0),s.icon==="video"?(tt(),nt("i",jb)):Yn("",!0),s.icon==="pen"?(tt(),nt("i",Kb)):Yn("",!0)]),re("div",Zb,[re("h3",Jb,dn(s.title),1),re("span",Qb,dn(s.level),1)])]),re("p",eE,dn(s.desc),1),re("div",tE,[(tt(!0),nt(hn,null,qr(s.tags,a=>(tt(),nt("span",{key:a,class:"skill-tag"},dn(a),1))),128))])]),re("div",nE,[re("div",iE,[re("div",rE,[(tt(),nt("svg",sE,[r[0]||(r[0]=re("path",{class:"circle-bg",d:`M18 2.0845\r
                      a 15.9155 15.9155 0 0 1 0 31.831\r
                      a 15.9155 15.9155 0 0 1 0 -31.831`},null,-1)),re("path",{class:"circle progress-fill-circle","stroke-dasharray":s.percent+", 100",d:`M18 2.0845\r
                      a 15.9155 15.9155 0 0 1 0 31.831\r
                      a 15.9155 15.9155 0 0 1 0 -31.831`},null,8,oE),re("text",aE,dn(s.percent)+"%",1)]))]),re("div",lE,[re("div",{class:"progress-fill",style:Ol({width:s.percent+"%"})},null,4)])])])],2)),64))],512)])]))}},uE={class:"section"},fE={class:"container"},hE={class:"timeline"},dE={class:"year"},pE={class:"glass-card job-card"},mE={class:"company-logo-box"},_E={class:"job-info"},gE={__name:"Experience",setup(i){const e=[{company:"Freelance — Skandia México",role:"Diseñador Multimedia / Marketing",year:"2026",logoIcon:"fa-solid fa-chart-line",tasks:["Desarrollo de piezas gráficas y contenido multimedia para comunicación interna y campañas de marketing.","Creación de materiales visuales para redes sociales, presentaciones corporativas e email marketing.","Definición de lineamientos visuales de marca y optimización de recursos gráficos.","Colaboración con equipos de marketing para fortalecer la identidad visual corporativa."]},{company:"Freelance",role:"Diseñador Multidisciplinario",year:"2021",logoIcon:"fa-solid fa-laptop-code",tasks:["Clientes: Bayer, Xtracycle, Skandia, Freelancer.com.","Producción de video, piezas gráficas, 3D y programación.","Diseño de redes sociales, páginas web y otros medios digitales."]},{company:"Publicaciones Semana",role:"Diseñador Multimedia",year:"2019",logoIcon:"fa-solid fa-newspaper",tasks:["Creación de piezas audiovisuales, animaciones, infografías.","Diseño y adaptación de gráficos para video y productos editoriales."]},{company:"TBWA",role:"Diseñador Marketing digital",year:"2017",logoIcon:"fa-solid fa-newspaper",tasks:["Campañas marqueting, conceptos, motajes y pauta.","Clientes como BBVA."]},{company:"DIGIWAY",role:"Diseñador web ui/ux",year:"2016",logoIcon:"fa-solid fa-newspaper",tasks:["Diseño, diagramación, concepto gráfico,UX, usabilidad e-commerce.","Campañas marqueting, conceptos, motajes y pauta.","Sport Life, CCCE, Tugó y kokoriko"]},{company:"Ariadna",role:"Diseño, diagramación,social media gráfico, UX/ui, usabilidad.",year:"2014",logoIcon:"fa-solid fa-newspaper",tasks:["Diseño, diagramación, concepto gráfico,UX, usabilidad e-commerce.","Campañas marqueting, conceptos, motajes y pauta.","Sport Life, CCCE, Tugó y kokoriko"]},{company:"BRM",role:"Diseñador Gráfico y Video",year:"2013",logoIcon:"fa-solid fa-rocket",tasks:["Diseño de gráficos para piezas audiovisuales y contenido corporativo.","Apoyo en edición y animación de recursos visuales."]},{company:"Himedia",role:"Diseñador Multimedia / Games & Apps",year:"2012",logoIcon:"fa-solid fa-gamepad",tasks:["Diseño de interfaces gráficas, animación y assets para juegos móviles.","Creación de piezas animadas y gráficas."]},{company:"Gaming Culture",role:"Diseñador Gráfico",year:"2008",logoIcon:"fa-solid fa-dragon",tasks:["Diseño de montajes, piezas visuales y campañas (Nestlé, Samsung)."]}];return $i(()=>{gt.utils.toArray(".timeline-item").forEach((n,r)=>{const s=r%2!==0;gt.from(n,{scrollTrigger:{trigger:n,start:"top 85%",toggleActions:"play none none none"},x:s?100:-100,opacity:0,duration:1,ease:"power3.out"})})}),(t,n)=>(tt(),nt("section",uE,[re("div",fE,[n[0]||(n[0]=re("h2",{class:"section-title"},[Kd("Experiencia "),re("span",{class:"gradient-text"},"Laboral")],-1)),re("div",hE,[(tt(),nt(hn,null,qr(e,(r,s)=>re("div",{key:s,class:"timeline-item"},[re("div",dE,dn(r.year),1),re("div",pE,[re("div",mE,[re("i",{class:Wi(r.logoIcon)},null,2)]),re("div",_E,[re("h3",null,dn(r.company),1),re("h4",null,dn(r.role),1),re("ul",null,[(tt(!0),nt(hn,null,qr(r.tasks,(o,a)=>(tt(),nt("li",{key:a},dn(o),1))),128))])])])])),64))])])]))}},xE=ji(gE,[["__scopeId","data-v-b1b079d6"]]),vE={class:"container"},SE={class:"edu-timeline-wrapper"},yE={class:"edu-card glass-card2"},ME={class:"degree"},bE={class:"institution"},EE={class:"edu-node-container"},TE={class:"timeline-year"},AE={__name:"Education",setup(i){gt.registerPlugin(et);const e=oi(null),t=oi(null),n=[{degree:"Diseño Gráfico",institution:"CE-ART",year:"2005"},{degree:"Diseño Web / Gráfico",institution:"U.J. Tadeo Lozano",year:"2006–07"},{degree:"Maya 3D",institution:"Naska Digital",year:"2009"},{degree:"Product Design UX",institution:"Platzi",year:"2015"},{degree:"UX & Usabilidad",institution:"Domestika",year:"2016"},{degree:"Dir. Arte C4D",institution:"Domestika",year:"2017"},{degree:"Motion Graphics",institution:"Domestika",year:"2019"},{degree:"ZBrush & C4D",institution:"Domestika",year:"2019"},{degree:"JavaScript",institution:"Platzi",year:"2023–Act."}].sort((r,s)=>{const o=parseInt(r.year.split("–")[0]),a=parseInt(s.year.split("–")[0]);return o-a});return $i(()=>{gt.context(()=>{const r=t.value.querySelectorAll(".edu-item");gt.from(r,{scrollTrigger:{trigger:e.value,start:"top 80%"},x:100,opacity:0,duration:1,stagger:.1,ease:"power4.out"}),gt.to(".edu-node",{scale:1.2,opacity:.8,duration:1.5,repeat:-1,yoyo:!0,stagger:.2,ease:"sine.inOut"})},e.value)}),(r,s)=>(tt(),nt("section",{class:"section education-section",ref_key:"containerRef",ref:e},[re("div",vE,[s[3]||(s[3]=hs('<div class="flex flex-col items-center mb-16" data-v-09982f9b><h2 class="subtitle-text" data-v-09982f9b>Formación</h2><h3 class="section-title" data-v-09982f9b>Educación</h3><div class="scroll-helper" data-v-09982f9b><span class="helper-text" data-v-09982f9b>Desliza horizontalmente</span><div class="helper-arrow" data-v-09982f9b><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-09982f9b><path d="M5 12h14" data-v-09982f9b></path><path d="m12 5 7 7-7 7" data-v-09982f9b></path></svg></div></div></div>',1)),re("div",SE,[re("div",{class:"horizontal-timeline",ref_key:"timelineRef",ref:t},[s[2]||(s[2]=re("div",{class:"main-line"},null,-1)),(tt(!0),nt(hn,null,qr(Sg(n),(o,a)=>(tt(),nt("div",{key:a,class:"edu-item"},[re("div",{class:Wi(["edu-content",a%2===0?"top":"bottom"])},[re("div",yE,[re("h4",ME,dn(o.degree),1),re("p",bE,dn(o.institution),1)])],2),re("div",EE,[re("span",TE,dn(o.year),1),s[0]||(s[0]=re("div",{class:"edu-node"},null,-1)),s[1]||(s[1]=re("div",{class:"node-glow"},null,-1))])]))),128))],512)])])],512))}},wE=ji(AE,[["__scopeId","data-v-09982f9b"]]),CE={class:"section social-horizon-section"},RE={class:"container"},PE=["href"],DE={class:"icon-sphere"},LE=["src","alt"],IE={class:"node-label"},UE={class:"name"},NE={__name:"Contact",setup(i){gt.registerPlugin(et);const e=oi(null),t=[{name:"Facebook",value:"/kmytor",url:"https://facebook.com/kmytor",icon:"facebook",domain:"facebook.com"},{name:"Instagram",value:"/kmytort",url:"https://instagram.com/kmytort",icon:"instagram",domain:"instagram.com"},{name:"Behance",value:"/Kmytort",url:"https://behance.net/kmytort",icon:"behance",domain:"behance.net"},{name:"Email",value:"kmytor@gmail.com",url:"mailto:kmytor@gmail.com",icon:"mail",domain:"gmail.com"},{name:"Phone",value:"3196910433",url:"tel:+573196910433",icon:"phone",domain:"whatsapp.com"},{name:"LinkedIn",value:"/in/Kmytor",url:"https://linkedin.com/in/kmytor",icon:"linkedin",domain:"linkedin.com"}];return $i(()=>{if(!e.value)return;const n=e.value.querySelectorAll(".ribbon-node");gt.from(n,{scrollTrigger:{trigger:e.value,start:"top 90%"},y:50,opacity:0,duration:1,stagger:.1,ease:"expo.out"}),n.forEach(r=>{r.addEventListener("mousemove",s=>{const o=r.getBoundingClientRect(),a=s.clientX-o.left-o.width/2,l=s.clientY-o.top-o.height/2;gt.to(r.querySelector(".icon-sphere"),{x:a*.4,y:l*.4,duration:.3,ease:"power2.out"}),gt.to(r.querySelector(".node-label"),{x:a*.2,y:l*.2,duration:.3,ease:"power2.out"})}),r.addEventListener("mouseleave",()=>{gt.to([r.querySelector(".icon-sphere"),r.querySelector(".node-label")],{x:0,y:0,duration:.6,ease:"elastic.out(1, 0.3)"})})})}),(n,r)=>(tt(),nt("section",CE,[re("div",RE,[r[0]||(r[0]=re("div",{class:"horizon-header"},[re("h2",{class:"tiny-title"},"Redes sociales"),re("div",{class:"horizon-line"})],-1)),re("div",{class:"magnetic-ribbon",ref_key:"ribbonRef",ref:e},[(tt(),nt(hn,null,qr(t,(s,o)=>re("a",{key:o,href:s.url,target:"_blank",class:"ribbon-node"},[re("div",DE,[re("img",{src:`https://www.google.com/s2/favicons?domain=${s.domain}&sz=64`,alt:s.name,class:"favicon-icon"},null,8,LE)]),re("div",IE,[re("span",UE,dn(s.name),1)])],8,PE)),64))],512)])]))}},FE=ji(NE,[["__scopeId","data-v-437554c7"]]);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ep="182",la={ROTATE:0,DOLLY:1,PAN:2},Ko={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},OE=0,$m=1,BE=2,jc=1,kE=2,Za=3,Ps=0,fi=1,Br=2,Hr=0,ca=1,jm=2,Km=3,Zm=4,zE=5,$s=100,VE=101,HE=102,GE=103,WE=104,XE=200,YE=201,qE=202,$E=203,Oh=204,Bh=205,jE=206,KE=207,ZE=208,JE=209,QE=210,eT=211,tT=212,nT=213,iT=214,kh=0,zh=1,Vh=2,Sa=3,Hh=4,Gh=5,Wh=6,Xh=7,Ax=0,rT=1,sT=2,vr=0,wx=1,Cx=2,Rx=3,Px=4,Dx=5,Lx=6,Ix=7,Ux=300,ho=301,ya=302,Yh=303,qh=304,Gu=306,$h=1e3,zr=1001,jh=1002,bn=1003,oT=1004,ac=1005,In=1006,bf=1007,Js=1008,ki=1009,Nx=1010,Fx=1011,Il=1012,Tp=1013,br=1014,mr=1015,Kr=1016,Ap=1017,wp=1018,Ul=1020,Ox=35902,Bx=35899,kx=1021,zx=1022,er=1023,Zr=1026,Qs=1027,Vx=1028,Cp=1029,Ma=1030,Rp=1031,Pp=1033,Kc=33776,Zc=33777,Jc=33778,Qc=33779,Kh=35840,Zh=35841,Jh=35842,Qh=35843,ed=36196,td=37492,nd=37496,id=37488,rd=37489,sd=37490,od=37491,ad=37808,ld=37809,cd=37810,ud=37811,fd=37812,hd=37813,dd=37814,pd=37815,md=37816,_d=37817,gd=37818,xd=37819,vd=37820,Sd=37821,yd=36492,Md=36494,bd=36495,Ed=36283,Td=36284,Ad=36285,wd=36286,aT=3200,lT=0,cT=1,fs="",Ni="srgb",ba="srgb-linear",Su="linear",wt="srgb",To=7680,Jm=519,uT=512,fT=513,hT=514,Dp=515,dT=516,pT=517,Lp=518,mT=519,Cd=35044,Qm="300 es",_r=2e3,yu=2001;function Hx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mu(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _T(){const i=Mu("canvas");return i.style.display="block",i}const e_={};function bu(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ke(...i){const e="THREE."+i.shift();console.warn(e,...i)}function mt(...i){const e="THREE."+i.shift();console.error(e,...i)}function Nl(...i){const e=i.join(" ");e in e_||(e_[e]=!0,Ke(...i))}function gT(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}class go{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=Math.PI/180,Rd=180/Math.PI;function bs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function xT(i,e){return(i%e+e)%e}function Ef(i,e,t){return(1-t)*i+t*e}function hr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const vT={DEG2RAD:eu};class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class po{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],d=s[o+0],h=s[o+1],g=s[o+2],_=s[o+3];if(a<=0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a>=1){e[t+0]=d,e[t+1]=h,e[t+2]=g,e[t+3]=_;return}if(f!==_||l!==d||c!==h||u!==g){let m=l*d+c*h+u*g+f*_;m<0&&(d=-d,h=-h,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){const y=Math.acos(m),E=Math.sin(y);p=Math.sin(p*y)/E,a=Math.sin(a*y)/E,l=l*p+d*a,c=c*p+h*a,u=u*p+g*a,f=f*p+_*a}else{l=l*p+d*a,c=c*p+h*a,u=u*p+g*a,f=f*p+_*a;const y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],d=s[o+1],h=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*h-c*d,e[t+1]=l*g+u*d+c*f-a*h,e[t+2]=c*g+u*h+a*d-l*f,e[t+3]=u*g-a*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),d=l(n/2),h=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"YZX":this._x=d*u*f+c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f-d*h*g;break;case"XZY":this._x=d*u*f-c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f+d*h*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(n>a&&n>f){const h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-n-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-n-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,n=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(t_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(t_.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tf.copy(this).projectOnVector(e),this.sub(Tf)}reflect(e){return this.sub(Tf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tf=new X,t_=new po;class st{constructor(e,t,n,r,s,o,a,l,c){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],g=n[8],_=r[0],m=r[3],p=r[6],y=r[1],E=r[4],S=r[7],b=r[2],C=r[5],w=r[8];return s[0]=o*_+a*y+l*b,s[3]=o*m+a*E+l*C,s[6]=o*p+a*S+l*w,s[1]=c*_+u*y+f*b,s[4]=c*m+u*E+f*C,s[7]=c*p+u*S+f*w,s[2]=d*_+h*y+g*b,s[5]=d*m+h*E+g*C,s[8]=d*p+h*S+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,g=t*f+n*d+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(r*c-u*n)*_,e[2]=(a*n-r*o)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Af.makeScale(e,t)),this}rotate(e){return this.premultiply(Af.makeRotation(-e)),this}translate(e,t){return this.premultiply(Af.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Af=new st,n_=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),i_=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ST(){const i={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=Gr(r.r),r.g=Gr(r.g),r.b=Gr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=ua(r.r),r.g=ua(r.g),r.b=ua(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===fs?Su:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Nl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Nl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ba]:{primaries:e,whitePoint:n,transfer:Su,toXYZ:n_,fromXYZ:i_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ni},outputColorSpaceConfig:{drawingBufferColorSpace:Ni}},[Ni]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:n_,fromXYZ:i_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ni}}}),i}const _t=ST();function Gr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ua(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ao;class yT{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ao===void 0&&(Ao=Mu("canvas")),Ao.width=e.width,Ao.height=e.height;const r=Ao.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ao}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Mu("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Gr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gr(t[n]/255)*255):t[n]=Gr(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let MT=0;class Ip{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:MT++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(wf(r[o].image)):s.push(wf(r[o]))}else s=wf(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function wf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yT.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let bT=0;const Cf=new X;class Fn extends go{constructor(e=Fn.DEFAULT_IMAGE,t=Fn.DEFAULT_MAPPING,n=zr,r=zr,s=In,o=Js,a=er,l=ki,c=Fn.DEFAULT_ANISOTROPY,u=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bT++}),this.uuid=bs(),this.name="",this.source=new Ip(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cf).x}get height(){return this.source.getSize(Cf).y}get depth(){return this.source.getSize(Cf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ux)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $h:e.x=e.x-Math.floor(e.x);break;case zr:e.x=e.x<0?0:1;break;case jh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $h:e.y=e.y-Math.floor(e.y);break;case zr:e.y=e.y<0?0:1;break;case jh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Ux;Fn.DEFAULT_ANISOTROPY=1;class Qt{constructor(e=0,t=0,n=0,r=1){Qt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,S=(h+1)/2,b=(p+1)/2,C=(u+d)/4,w=(f+_)/4,N=(g+m)/4;return E>S&&E>b?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=C/n,s=w/n):S>b?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=C/r,s=N/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=w/s,r=N/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-_)/y,this.z=(d-u)/y,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ET extends go{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Fn(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ip(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sr extends ET{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Gx extends Fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class TT extends Fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vl{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ki):Ki.fromBufferAttribute(s,o),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lc.copy(n.boundingBox)),lc.applyMatrix4(e.matrixWorld),this.union(lc)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ia),cc.subVectors(this.max,Ia),wo.subVectors(e.a,Ia),Co.subVectors(e.b,Ia),Ro.subVectors(e.c,Ia),es.subVectors(Co,wo),ts.subVectors(Ro,Co),Bs.subVectors(wo,Ro);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Bs.z,Bs.y,es.z,0,-es.x,ts.z,0,-ts.x,Bs.z,0,-Bs.x,-es.y,es.x,0,-ts.y,ts.x,0,-Bs.y,Bs.x,0];return!Rf(t,wo,Co,Ro,cc)||(t=[1,0,0,0,1,0,0,0,1],!Rf(t,wo,Co,Ro,cc))?!1:(uc.crossVectors(es,ts),t=[uc.x,uc.y,uc.z],Rf(t,wo,Co,Ro,cc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const wr=[new X,new X,new X,new X,new X,new X,new X,new X],Ki=new X,lc=new Vl,wo=new X,Co=new X,Ro=new X,es=new X,ts=new X,Bs=new X,Ia=new X,cc=new X,uc=new X,ks=new X;function Rf(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ks.fromArray(i,s);const a=r.x*Math.abs(ks.x)+r.y*Math.abs(ks.y)+r.z*Math.abs(ks.z),l=e.dot(ks),c=t.dot(ks),u=n.dot(ks);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const AT=new Vl,Ua=new X,Pf=new X;class Hl{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):AT.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ua.subVectors(e,this.center);const t=Ua.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ua,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ua.copy(e.center).add(Pf)),this.expandByPoint(Ua.copy(e.center).sub(Pf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Cr=new X,Df=new X,fc=new X,ns=new X,Lf=new X,hc=new X,If=new X;class Wu{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cr.copy(this.origin).addScaledVector(this.direction,t),Cr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Df.copy(e).add(t).multiplyScalar(.5),fc.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(Df);const s=e.distanceTo(t)*.5,o=-this.direction.dot(fc),a=ns.dot(this.direction),l=-ns.dot(fc),c=ns.lengthSq(),u=Math.abs(1-o*o);let f,d,h,g;if(u>0)if(f=o*l-a,d=o*a-l,g=s*u,f>=0)if(d>=-g)if(d<=g){const _=1/u;f*=_,d*=_,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Df).addScaledVector(fc,d),h}intersectSphere(e,t){Cr.subVectors(e.center,this.origin);const n=Cr.dot(this.direction),r=Cr.dot(Cr)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Cr)!==null}intersectTriangle(e,t,n,r,s){Lf.subVectors(t,e),hc.subVectors(n,e),If.crossVectors(Lf,hc);let o=this.direction.dot(If),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);const l=a*this.direction.dot(hc.crossVectors(ns,hc));if(l<0)return null;const c=a*this.direction.dot(Lf.cross(ns));if(c<0||l+c>o)return null;const u=-a*ns.dot(If);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yt{constructor(e,t,n,r,s,o,a,l,c,u,f,d,h,g,_,m){Yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,d,h,g,_,m)}set(e,t,n,r,s,o,a,l,c,u,f,d,h,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Po.setFromMatrixColumn(e,0).length(),s=1/Po.setFromMatrixColumn(e,1).length(),o=1/Po.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,h=o*f,g=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+h*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,h=l*f,g=c*u,_=c*f;t[0]=d+_*a,t[4]=g*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,h=l*f,g=c*u,_=c*f;t[0]=d-_*a,t[4]=-o*f,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,h=o*f,g=a*u,_=a*f;t[0]=l*u,t[4]=g*c-h,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=h*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,h=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-d*f,t[8]=g*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+g,t[10]=d-_*f}else if(e.order==="XZY"){const d=o*l,h=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+_,t[5]=o*u,t[9]=h*f-g,t[2]=g*f-h,t[6]=a*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wT,e,CT)}lookAt(e,t,n){const r=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),is.crossVectors(n,_i),is.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),is.crossVectors(n,_i)),is.normalize(),dc.crossVectors(_i,is),r[0]=is.x,r[4]=dc.x,r[8]=_i.x,r[1]=is.y,r[5]=dc.y,r[9]=_i.y,r[2]=is.z,r[6]=dc.z,r[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],E=n[7],S=n[11],b=n[15],C=r[0],w=r[4],N=r[8],v=r[12],M=r[1],F=r[5],B=r[9],V=r[13],Z=r[2],j=r[6],G=r[10],k=r[14],$=r[3],fe=r[7],U=r[11],pe=r[15];return s[0]=o*C+a*M+l*Z+c*$,s[4]=o*w+a*F+l*j+c*fe,s[8]=o*N+a*B+l*G+c*U,s[12]=o*v+a*V+l*k+c*pe,s[1]=u*C+f*M+d*Z+h*$,s[5]=u*w+f*F+d*j+h*fe,s[9]=u*N+f*B+d*G+h*U,s[13]=u*v+f*V+d*k+h*pe,s[2]=g*C+_*M+m*Z+p*$,s[6]=g*w+_*F+m*j+p*fe,s[10]=g*N+_*B+m*G+p*U,s[14]=g*v+_*V+m*k+p*pe,s[3]=y*C+E*M+S*Z+b*$,s[7]=y*w+E*F+S*j+b*fe,s[11]=y*N+E*B+S*G+b*U,s[15]=y*v+E*V+S*k+b*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],g=e[3],_=e[7],m=e[11],p=e[15],y=l*h-c*d,E=a*h-c*f,S=a*d-l*f,b=o*h-c*u,C=o*d-l*u,w=o*f-a*u;return t*(_*y-m*E+p*S)-n*(g*y-m*b+p*C)+r*(g*E-_*b+p*w)-s*(g*S-_*C+m*w)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=f*m*c-_*d*c+_*l*h-a*m*h-f*l*p+a*d*p,E=g*d*c-u*m*c-g*l*h+o*m*h+u*l*p-o*d*p,S=u*_*c-g*f*c+g*a*h-o*_*h-u*a*p+o*f*p,b=g*f*l-u*_*l-g*a*d+o*_*d+u*a*m-o*f*m,C=t*y+n*E+r*S+s*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/C;return e[0]=y*w,e[1]=(_*d*s-f*m*s-_*r*h+n*m*h+f*r*p-n*d*p)*w,e[2]=(a*m*s-_*l*s+_*r*c-n*m*c-a*r*p+n*l*p)*w,e[3]=(f*l*s-a*d*s-f*r*c+n*d*c+a*r*h-n*l*h)*w,e[4]=E*w,e[5]=(u*m*s-g*d*s+g*r*h-t*m*h-u*r*p+t*d*p)*w,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*w,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*h+t*l*h)*w,e[8]=S*w,e[9]=(g*f*s-u*_*s-g*n*h+t*_*h+u*n*p-t*f*p)*w,e[10]=(o*_*s-g*a*s+g*n*c-t*_*c-o*n*p+t*a*p)*w,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*h-t*a*h)*w,e[12]=b*w,e[13]=(u*_*r-g*f*r+g*n*d-t*_*d-u*n*m+t*f*m)*w,e[14]=(g*a*r-o*_*r-g*n*l+t*_*l+o*n*m-t*a*m)*w,e[15]=(o*f*r-u*a*r+u*n*l-t*f*l-o*n*d+t*a*d)*w,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,g=s*f,_=o*u,m=o*f,p=a*f,y=l*c,E=l*u,S=l*f,b=n.x,C=n.y,w=n.z;return r[0]=(1-(_+p))*b,r[1]=(h+S)*b,r[2]=(g-E)*b,r[3]=0,r[4]=(h-S)*C,r[5]=(1-(d+p))*C,r[6]=(m+y)*C,r[7]=0,r[8]=(g+E)*w,r[9]=(m-y)*w,r[10]=(1-(d+_))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;if(e.x=r[12],e.y=r[13],e.z=r[14],this.determinant()===0)return n.set(1,1,1),t.identity(),this;let s=Po.set(r[0],r[1],r[2]).length();const o=Po.set(r[4],r[5],r[6]).length(),a=Po.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),Zi.copy(this);const c=1/s,u=1/o,f=1/a;return Zi.elements[0]*=c,Zi.elements[1]*=c,Zi.elements[2]*=c,Zi.elements[4]*=u,Zi.elements[5]*=u,Zi.elements[6]*=u,Zi.elements[8]*=f,Zi.elements[9]*=f,Zi.elements[10]*=f,t.setFromRotationMatrix(Zi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=_r,l=!1){const c=this.elements,u=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r);let g,_;if(l)g=s/(o-s),_=o*s/(o-s);else if(a===_r)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===yu)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=_r,l=!1){const c=this.elements,u=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),h=-(n+r)/(n-r);let g,_;if(l)g=1/(o-s),_=o/(o-s);else if(a===_r)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===yu)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Po=new X,Zi=new Yt,wT=new X(0,0,0),CT=new X(1,1,1),is=new X,dc=new X,_i=new X,r_=new Yt,s_=new po;class Jr{constructor(e=0,t=0,n=0,r=Jr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return r_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(r_,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return s_.setFromEuler(this),this.setFromQuaternion(s_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jr.DEFAULT_ORDER="XYZ";class Wx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let RT=0;const o_=new X,Do=new po,Rr=new Yt,pc=new X,Na=new X,PT=new X,DT=new po,a_=new X(1,0,0),l_=new X(0,1,0),c_=new X(0,0,1),u_={type:"added"},LT={type:"removed"},Lo={type:"childadded",child:null},Uf={type:"childremoved",child:null};class On extends go{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:RT++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=On.DEFAULT_UP.clone();const e=new X,t=new Jr,n=new po,r=new X(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Yt},normalMatrix:{value:new st}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=On.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Do.setFromAxisAngle(e,t),this.quaternion.multiply(Do),this}rotateOnWorldAxis(e,t){return Do.setFromAxisAngle(e,t),this.quaternion.premultiply(Do),this}rotateX(e){return this.rotateOnAxis(a_,e)}rotateY(e){return this.rotateOnAxis(l_,e)}rotateZ(e){return this.rotateOnAxis(c_,e)}translateOnAxis(e,t){return o_.copy(e).applyQuaternion(this.quaternion),this.position.add(o_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(a_,e)}translateY(e){return this.translateOnAxis(l_,e)}translateZ(e){return this.translateOnAxis(c_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pc.copy(e):pc.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rr.lookAt(Na,pc,this.up):Rr.lookAt(pc,Na,this.up),this.quaternion.setFromRotationMatrix(Rr),r&&(Rr.extractRotation(r.matrixWorld),Do.setFromRotationMatrix(Rr),this.quaternion.premultiply(Do.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(u_),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(LT),Uf.child=e,this.dispatchEvent(Uf),Uf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(u_),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,e,PT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,DT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}On.DEFAULT_UP=new X(0,1,0);On.DEFAULT_MATRIX_AUTO_UPDATE=!0;On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ji=new X,Pr=new X,Nf=new X,Dr=new X,Io=new X,Uo=new X,f_=new X,Ff=new X,Of=new X,Bf=new X,kf=new Qt,zf=new Qt,Vf=new Qt;class zi{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ji.subVectors(e,t),r.cross(Ji);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ji.subVectors(r,t),Pr.subVectors(n,t),Nf.subVectors(e,t);const o=Ji.dot(Ji),a=Ji.dot(Pr),l=Ji.dot(Nf),c=Pr.dot(Pr),u=Pr.dot(Nf),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,h=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Dr)===null?!1:Dr.x>=0&&Dr.y>=0&&Dr.x+Dr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Dr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Dr.x),l.addScaledVector(o,Dr.y),l.addScaledVector(a,Dr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return kf.setScalar(0),zf.setScalar(0),Vf.setScalar(0),kf.fromBufferAttribute(e,t),zf.fromBufferAttribute(e,n),Vf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(kf,s.x),o.addScaledVector(zf,s.y),o.addScaledVector(Vf,s.z),o}static isFrontFacing(e,t,n,r){return Ji.subVectors(n,t),Pr.subVectors(e,t),Ji.cross(Pr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ji.subVectors(this.c,this.b),Pr.subVectors(this.a,this.b),Ji.cross(Pr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return zi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return zi.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Io.subVectors(r,n),Uo.subVectors(s,n),Ff.subVectors(e,n);const l=Io.dot(Ff),c=Uo.dot(Ff);if(l<=0&&c<=0)return t.copy(n);Of.subVectors(e,r);const u=Io.dot(Of),f=Uo.dot(Of);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Io,o);Bf.subVectors(e,s);const h=Io.dot(Bf),g=Uo.dot(Bf);if(g>=0&&h<=g)return t.copy(s);const _=h*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Uo,a);const m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return f_.subVectors(s,r),a=(f-u)/(f-u+(h-g)),t.copy(r).addScaledVector(f_,a);const p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Io,o).addScaledVector(Uo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Xx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},mc={h:0,s:0,l:0};function Hf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class yt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_t.workingColorSpace){if(e=xT(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Hf(o,s,e+1/3),this.g=Hf(o,s,e),this.b=Hf(o,s,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,t=Ni){function n(s){s!==void 0&&parseFloat(s)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ni){const n=Xx[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}copyLinearToSRGB(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ni){return _t.workingToColorSpace(wn.copy(this),e),Math.round(dt(wn.r*255,0,255))*65536+Math.round(dt(wn.g*255,0,255))*256+Math.round(dt(wn.b*255,0,255))}getHexString(e=Ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(wn.copy(this),t);const n=wn.r,r=wn.g,s=wn.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Ni){_t.workingToColorSpace(wn.copy(this),e);const t=wn.r,n=wn.g,r=wn.b;return e!==Ni?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(mc);const n=Ef(rs.h,mc.h,t),r=Ef(rs.s,mc.s,t),s=Ef(rs.l,mc.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new yt;yt.NAMES=Xx;let IT=0;class xo extends go{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:IT++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=ca,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=Bh,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ca&&(n.blending=this.blending),this.side!==Ps&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oh&&(n.blendSrc=this.blendSrc),this.blendDst!==Bh&&(n.blendDst=this.blendDst),this.blendEquation!==$s&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Sa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jm&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==To&&(n.stencilFail=this.stencilFail),this.stencilZFail!==To&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==To&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Eu extends xo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jr,this.combine=Ax,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const nn=new X,_c=new Ze;let UT=0;class qi{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:UT++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cd,this.updateRanges=[],this.gpuType=mr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_c.fromBufferAttribute(this,t),_c.applyMatrix3(e),this.setXY(t,_c.x,_c.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),r=Pt(r,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cd&&(e.usage=this.usage),e}}class Yx extends qi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class qx extends qi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ri extends qi{constructor(e,t,n){super(new Float32Array(e),t,n)}}let NT=0;const Ii=new Yt,Gf=new On,No=new X,gi=new Vl,Fa=new Vl,xn=new X;class Qn extends go{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:NT++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hx(e)?qx:Yx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,n){return Ii.makeTranslation(e,t,n),this.applyMatrix4(Ii),this}scale(e,t,n){return Ii.makeScale(e,t,n),this.applyMatrix4(Ii),this}lookAt(e){return Gf.lookAt(e),Gf.updateMatrix(),this.applyMatrix4(Gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ri(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];gi.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const n=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Fa.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(gi.min,Fa.min),gi.expandByPoint(xn),xn.addVectors(gi.max,Fa.max),gi.expandByPoint(xn)):(gi.expandByPoint(Fa.min),gi.expandByPoint(Fa.max))}gi.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)xn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(xn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)xn.fromBufferAttribute(a,c),l&&(No.fromBufferAttribute(e,c),xn.add(No)),r=Math.max(r,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qi(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new X,l[N]=new X;const c=new X,u=new X,f=new X,d=new Ze,h=new Ze,g=new Ze,_=new X,m=new X;function p(N,v,M){c.fromBufferAttribute(n,N),u.fromBufferAttribute(n,v),f.fromBufferAttribute(n,M),d.fromBufferAttribute(s,N),h.fromBufferAttribute(s,v),g.fromBufferAttribute(s,M),u.sub(c),f.sub(c),h.sub(d),g.sub(d);const F=1/(h.x*g.y-g.x*h.y);isFinite(F)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(F),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(F),a[N].add(_),a[v].add(_),a[M].add(_),l[N].add(m),l[v].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,v=y.length;N<v;++N){const M=y[N],F=M.start,B=M.count;for(let V=F,Z=F+B;V<Z;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const E=new X,S=new X,b=new X,C=new X;function w(N){b.fromBufferAttribute(r,N),C.copy(b);const v=a[N];E.copy(v),E.sub(b.multiplyScalar(b.dot(v))).normalize(),S.crossVectors(C,v);const F=S.dot(l[N])<0?-1:1;o.setXYZW(N,E.x,E.y,E.z,F)}for(let N=0,v=y.length;N<v;++N){const M=y[N],F=M.start,B=M.count;for(let V=F,Z=F+B;V<Z;V+=3)w(e.getX(V+0)),w(e.getX(V+1)),w(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const r=new X,s=new X,o=new X,a=new X,l=new X,c=new X,u=new X,f=new X;if(e)for(let d=0,h=e.count;d<h;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let h=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[h++]}return new qi(d,u,f)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qn,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const h_=new Yt,zs=new Wu,gc=new Hl,d_=new X,xc=new X,vc=new X,Sc=new X,Wf=new X,yc=new X,p_=new X,Mc=new X;class ir extends On{constructor(e=new Qn,t=new Eu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){yc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Wf.fromBufferAttribute(f,e),o?yc.addScaledVector(Wf,u):yc.addScaledVector(Wf.sub(t),u))}t.add(yc)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(s),zs.copy(e.ray).recast(e.near),!(gc.containsPoint(zs.origin)===!1&&(zs.intersectSphere(gc,d_)===null||zs.origin.distanceToSquared(d_)>(e.far-e.near)**2))&&(h_.copy(s).invert(),zs.copy(e.ray).applyMatrix4(h_),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,h.start),E=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let S=y,b=E;S<b;S+=3){const C=a.getX(S),w=a.getX(S+1),N=a.getX(S+2);r=bc(this,p,e,n,c,u,f,C,w,N),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){const y=a.getX(m),E=a.getX(m+1),S=a.getX(m+2);r=bc(this,o,e,n,c,u,f,y,E,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,h.start),E=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let S=y,b=E;S<b;S+=3){const C=S,w=S+1,N=S+2;r=bc(this,p,e,n,c,u,f,C,w,N),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){const y=m,E=m+1,S=m+2;r=bc(this,o,e,n,c,u,f,y,E,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function FT(i,e,t,n,r,s,o,a){let l;if(e.side===fi?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Ps,a),l===null)return null;Mc.copy(a),Mc.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Mc);return c<t.near||c>t.far?null:{distance:c,point:Mc.clone(),object:i}}function bc(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,xc),i.getVertexPosition(l,vc),i.getVertexPosition(c,Sc);const u=FT(i,e,t,n,xc,vc,Sc,p_);if(u){const f=new X;zi.getBarycoord(p_,xc,vc,Sc,f),r&&(u.uv=zi.getInterpolatedAttribute(r,a,l,c,f,new Ze)),s&&(u.uv1=zi.getInterpolatedAttribute(s,a,l,c,f,new Ze)),o&&(u.normal=zi.getInterpolatedAttribute(o,a,l,c,f,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new X,materialIndex:0};zi.getNormal(xc,vc,Sc,d.normal),u.face=d,u.barycoord=f}return u}class Gl extends Qn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,h=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ri(c,3)),this.setAttribute("normal",new Ri(u,3)),this.setAttribute("uv",new Ri(f,2));function g(_,m,p,y,E,S,b,C,w,N,v){const M=S/w,F=b/N,B=S/2,V=b/2,Z=C/2,j=w+1,G=N+1;let k=0,$=0;const fe=new X;for(let U=0;U<G;U++){const pe=U*F-V;for(let Ne=0;Ne<j;Ne++){const Ve=Ne*M-B;fe[_]=Ve*y,fe[m]=pe*E,fe[p]=Z,c.push(fe.x,fe.y,fe.z),fe[_]=0,fe[m]=0,fe[p]=C>0?1:-1,u.push(fe.x,fe.y,fe.z),f.push(Ne/w),f.push(1-U/N),k+=1}}for(let U=0;U<N;U++)for(let pe=0;pe<w;pe++){const Ne=d+pe+j*U,Ve=d+pe+j*(U+1),qe=d+(pe+1)+j*(U+1),Je=d+(pe+1)+j*U;l.push(Ne,Ve,Je),l.push(Ve,qe,Je),$+=6}a.addGroup(h,$,v),h+=$,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ea(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Wn(i){const e={};for(let t=0;t<i.length;t++){const n=Ea(i[t]);for(const r in n)e[r]=n[r]}return e}function OT(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $x(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const BT={clone:Ea,merge:Wn};var kT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Er extends xo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kT,this.fragmentShader=zT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ea(e.uniforms),this.uniformsGroups=OT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class jx extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=_r,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ss=new X,m_=new Ze,__=new Ze;class Bi extends jx{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Rd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(eu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rd*2*Math.atan(Math.tan(eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,m_,__),t.subVectors(__,m_)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(eu*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Fo=-90,Oo=1;class VT extends On{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Bi(Fo,Oo,e,t);r.layers=this.layers,this.add(r);const s=new Bi(Fo,Oo,e,t);s.layers=this.layers,this.add(s);const o=new Bi(Fo,Oo,e,t);o.layers=this.layers,this.add(o);const a=new Bi(Fo,Oo,e,t);a.layers=this.layers,this.add(a);const l=new Bi(Fo,Oo,e,t);l.layers=this.layers,this.add(l);const c=new Bi(Fo,Oo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===_r)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yu)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Kx extends Fn{constructor(e=[],t=ho,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zx extends Sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Kx(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Gl(5,5,5),s=new Er({name:"CubemapFromEquirect",uniforms:Ea(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fi,blending:Hr});s.uniforms.tEquirect.value=t;const o=new ir(r,s),a=t.minFilter;return t.minFilter===Js&&(t.minFilter=In),new VT(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class Zo extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}}const HT={type:"move"};class Xf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(HT)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Zo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Up{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new yt(e),this.density=t}clone(){return new Up(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class GT extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jr,this.environmentIntensity=1,this.environmentRotation=new Jr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class WT{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cd,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Vn=new X;class Tu{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hr(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),r=Pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),r=Pt(r,this.array),s=Pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){bu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new qi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Tu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Jx extends xo{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Bo;const Oa=new X,ko=new X,zo=new X,Vo=new Ze,Ba=new Ze,Qx=new Yt,Ec=new X,ka=new X,Tc=new X,g_=new Ze,Yf=new Ze,x_=new Ze;class XT extends On{constructor(e=new Jx){if(super(),this.isSprite=!0,this.type="Sprite",Bo===void 0){Bo=new Qn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new WT(t,5);Bo.setIndex([0,1,2,0,2,3]),Bo.setAttribute("position",new Tu(n,3,0,!1)),Bo.setAttribute("uv",new Tu(n,2,3,!1))}this.geometry=Bo,this.material=e,this.center=new Ze(.5,.5),this.count=1}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ko.setFromMatrixScale(this.matrixWorld),Qx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ko.multiplyScalar(-zo.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;Ac(Ec.set(-.5,-.5,0),zo,o,ko,r,s),Ac(ka.set(.5,-.5,0),zo,o,ko,r,s),Ac(Tc.set(.5,.5,0),zo,o,ko,r,s),g_.set(0,0),Yf.set(1,0),x_.set(1,1);let a=e.ray.intersectTriangle(Ec,ka,Tc,!1,Oa);if(a===null&&(Ac(ka.set(-.5,.5,0),zo,o,ko,r,s),Yf.set(0,1),a=e.ray.intersectTriangle(Ec,Tc,ka,!1,Oa),a===null))return;const l=e.ray.origin.distanceTo(Oa);l<e.near||l>e.far||t.push({distance:l,point:Oa.clone(),uv:zi.getInterpolation(Oa,Ec,ka,Tc,g_,Yf,x_,new Ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ac(i,e,t,n,r,s){Vo.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ba.x=s*Vo.x-r*Vo.y,Ba.y=r*Vo.x+s*Vo.y):Ba.copy(Vo),i.copy(e),i.x+=Ba.x,i.y+=Ba.y,i.applyMatrix4(Qx)}class YT extends Fn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=bn,u=bn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const qf=new X,qT=new X,$T=new st;class us{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=qf.subVectors(n,t).cross(qT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(qf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||$T.getNormalMatrix(e),r=this.coplanarPoint(qf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vs=new Hl,jT=new Ze(.5,.5),wc=new X;class ev{constructor(e=new us,t=new us,n=new us,r=new us,s=new us,o=new us){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_r,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],g=s[8],_=s[9],m=s[10],p=s[11],y=s[12],E=s[13],S=s[14],b=s[15];if(r[0].setComponents(c-o,h-u,p-g,b-y).normalize(),r[1].setComponents(c+o,h+u,p+g,b+y).normalize(),r[2].setComponents(c+a,h+f,p+_,b+E).normalize(),r[3].setComponents(c-a,h-f,p-_,b-E).normalize(),n)r[4].setComponents(l,d,m,S).normalize(),r[5].setComponents(c-l,h-d,p-m,b-S).normalize();else if(r[4].setComponents(c-l,h-d,p-m,b-S).normalize(),t===_r)r[5].setComponents(c+l,h+d,p+m,b+S).normalize();else if(t===yu)r[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);const t=jT.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(wc.x=r.normal.x>0?e.max.x:e.min.x,wc.y=r.normal.y>0?e.max.y:e.min.y,wc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class tv extends xo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Au=new X,wu=new X,v_=new Yt,za=new Wu,Cc=new Hl,$f=new X,S_=new X;class KT extends On{constructor(e=new Qn,t=new tv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Au.fromBufferAttribute(t,r-1),wu.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Au.distanceTo(wu);e.setAttribute("lineDistance",new Ri(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cc.copy(n.boundingSphere),Cc.applyMatrix4(r),Cc.radius+=s,e.ray.intersectsSphere(Cc)===!1)return;v_.copy(r).invert(),za.copy(e.ray).applyMatrix4(v_);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const h=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=h,m=g-1;_<m;_+=c){const p=u.getX(_),y=u.getX(_+1),E=Rc(this,e,za,l,p,y,_);E&&t.push(E)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(h),p=Rc(this,e,za,l,_,m,g-1);p&&t.push(p)}}else{const h=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=h,m=g-1;_<m;_+=c){const p=Rc(this,e,za,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Rc(this,e,za,l,g-1,h,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Rc(i,e,t,n,r,s,o){const a=i.geometry.attributes.position;if(Au.fromBufferAttribute(a,r),wu.fromBufferAttribute(a,s),t.distanceSqToSegment(Au,wu,$f,S_)>n)return;$f.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo($f);if(!(c<e.near||c>e.far))return{distance:c,point:S_.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class nv extends xo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const y_=new Yt,Pd=new Wu,Pc=new Hl,Dc=new X;class ZT extends On{constructor(e=new Qn,t=new nv){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pc.copy(n.boundingSphere),Pc.applyMatrix4(r),Pc.radius+=s,e.ray.intersectsSphere(Pc)===!1)return;y_.copy(r).invert(),Pd.copy(e.ray).applyMatrix4(y_);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=d,_=h;g<_;g++){const m=c.getX(g);Dc.fromBufferAttribute(f,m),M_(Dc,m,l,r,e,t,this)}}else{const d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let g=d,_=h;g<_;g++)Dc.fromBufferAttribute(f,g),M_(Dc,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function M_(i,e,t,n,r,s,o){const a=Pd.distanceSqToPoint(i);if(a<t){const l=new X;Pd.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class JT extends Fn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fl extends Fn{constructor(e,t,n=br,r,s,o,a=bn,l=bn,c,u=Zr,f=1){if(u!==Zr&&u!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ip(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class QT extends Fl{constructor(e,t=br,n=ho,r,s,o=bn,a=bn,l,c=Zr){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class iv extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xu extends Qn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,h=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const y=p*d-o;for(let E=0;E<c;E++){const S=E*f-s;g.push(S,-y,0),_.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const E=y+c*p,S=y+c*(p+1),b=y+1+c*(p+1),C=y+1+c*p;h.push(E,S,C),h.push(S,b,C)}this.setIndex(h),this.setAttribute("position",new Ri(g,3)),this.setAttribute("normal",new Ri(_,3)),this.setAttribute("uv",new Ri(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xu(e.width,e.height,e.widthSegments,e.heightSegments)}}class Cu extends Qn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new X,d=new X,h=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const y=[],E=p/n;let S=0;p===0&&o===0?S=.5/t:p===n&&l===Math.PI&&(S=-.5/t);for(let b=0;b<=t;b++){const C=b/t;f.x=-e*Math.cos(r+C*s)*Math.sin(o+E*a),f.y=e*Math.cos(o+E*a),f.z=e*Math.sin(r+C*s)*Math.sin(o+E*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(C+S,1-E),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const E=u[p][y+1],S=u[p][y],b=u[p+1][y],C=u[p+1][y+1];(p!==0||o>0)&&h.push(E,S,C),(p!==n-1||l<Math.PI)&&h.push(S,b,C)}this.setIndex(h),this.setAttribute("position",new Ri(g,3)),this.setAttribute("normal",new Ri(_,3)),this.setAttribute("uv",new Ri(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class e1 extends Er{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class t1 extends xo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=aT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class n1 extends xo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class rv extends jx{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class i1 extends Bi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class b_{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class r1 extends go{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ke("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function E_(i,e,t,n){const r=s1(n);switch(t){case kx:return i*e;case Vx:return i*e/r.components*r.byteLength;case Cp:return i*e/r.components*r.byteLength;case Ma:return i*e*2/r.components*r.byteLength;case Rp:return i*e*2/r.components*r.byteLength;case zx:return i*e*3/r.components*r.byteLength;case er:return i*e*4/r.components*r.byteLength;case Pp:return i*e*4/r.components*r.byteLength;case Kc:case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jc:case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zh:case Qh:return Math.max(i,16)*Math.max(e,8)/4;case Kh:case Jh:return Math.max(i,8)*Math.max(e,8)/2;case ed:case td:case id:case rd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nd:case sd:case od:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ad:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ld:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case cd:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ud:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hd:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pd:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case md:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _d:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yd:case Md:case bd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ed:case Td:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ad:case wd:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s1(i){switch(i){case ki:case Nx:return{byteLength:1,components:1};case Il:case Fx:case Kr:return{byteLength:2,components:1};case Ap:case wp:return{byteLength:2,components:4};case br:case Tp:case mr:return{byteLength:4,components:1};case Ox:case Bx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ep}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ep);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sv(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function o1(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){const g=f[d],_=f[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){const _=f[h];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var a1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,c1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,p1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,S1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,y1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,P1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,D1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,L1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,I1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O1="gl_FragColor = linearToOutputTexel( gl_FragColor );",B1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,z1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,V1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,H1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,W1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,j1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Q1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,eA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tA=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iA=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rA=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sA=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,oA=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,aA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_A=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,SA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MA=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,bA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,EA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,TA=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,AA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,RA=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,PA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,DA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,LA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,IA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,NA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,FA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,OA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,BA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,VA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,HA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,GA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,WA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,XA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,YA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$A=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,KA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ZA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,JA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,QA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ew=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tw=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,nw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,iw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,sw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ow=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,aw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cw=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,dw=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,pw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,mw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,_w=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xw=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,yw=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mw=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ew=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Tw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Aw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ww=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Dw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Iw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Nw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ow=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Bw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:a1,alphahash_pars_fragment:l1,alphamap_fragment:c1,alphamap_pars_fragment:u1,alphatest_fragment:f1,alphatest_pars_fragment:h1,aomap_fragment:d1,aomap_pars_fragment:p1,batching_pars_vertex:m1,batching_vertex:_1,begin_vertex:g1,beginnormal_vertex:x1,bsdfs:v1,iridescence_fragment:S1,bumpmap_pars_fragment:y1,clipping_planes_fragment:M1,clipping_planes_pars_fragment:b1,clipping_planes_pars_vertex:E1,clipping_planes_vertex:T1,color_fragment:A1,color_pars_fragment:w1,color_pars_vertex:C1,color_vertex:R1,common:P1,cube_uv_reflection_fragment:D1,defaultnormal_vertex:L1,displacementmap_pars_vertex:I1,displacementmap_vertex:U1,emissivemap_fragment:N1,emissivemap_pars_fragment:F1,colorspace_fragment:O1,colorspace_pars_fragment:B1,envmap_fragment:k1,envmap_common_pars_fragment:z1,envmap_pars_fragment:V1,envmap_pars_vertex:H1,envmap_physical_pars_fragment:Q1,envmap_vertex:G1,fog_vertex:W1,fog_pars_vertex:X1,fog_fragment:Y1,fog_pars_fragment:q1,gradientmap_pars_fragment:$1,lightmap_pars_fragment:j1,lights_lambert_fragment:K1,lights_lambert_pars_fragment:Z1,lights_pars_begin:J1,lights_toon_fragment:eA,lights_toon_pars_fragment:tA,lights_phong_fragment:nA,lights_phong_pars_fragment:iA,lights_physical_fragment:rA,lights_physical_pars_fragment:sA,lights_fragment_begin:oA,lights_fragment_maps:aA,lights_fragment_end:lA,logdepthbuf_fragment:cA,logdepthbuf_pars_fragment:uA,logdepthbuf_pars_vertex:fA,logdepthbuf_vertex:hA,map_fragment:dA,map_pars_fragment:pA,map_particle_fragment:mA,map_particle_pars_fragment:_A,metalnessmap_fragment:gA,metalnessmap_pars_fragment:xA,morphinstance_vertex:vA,morphcolor_vertex:SA,morphnormal_vertex:yA,morphtarget_pars_vertex:MA,morphtarget_vertex:bA,normal_fragment_begin:EA,normal_fragment_maps:TA,normal_pars_fragment:AA,normal_pars_vertex:wA,normal_vertex:CA,normalmap_pars_fragment:RA,clearcoat_normal_fragment_begin:PA,clearcoat_normal_fragment_maps:DA,clearcoat_pars_fragment:LA,iridescence_pars_fragment:IA,opaque_fragment:UA,packing:NA,premultiplied_alpha_fragment:FA,project_vertex:OA,dithering_fragment:BA,dithering_pars_fragment:kA,roughnessmap_fragment:zA,roughnessmap_pars_fragment:VA,shadowmap_pars_fragment:HA,shadowmap_pars_vertex:GA,shadowmap_vertex:WA,shadowmask_pars_fragment:XA,skinbase_vertex:YA,skinning_pars_vertex:qA,skinning_vertex:$A,skinnormal_vertex:jA,specularmap_fragment:KA,specularmap_pars_fragment:ZA,tonemapping_fragment:JA,tonemapping_pars_fragment:QA,transmission_fragment:ew,transmission_pars_fragment:tw,uv_pars_fragment:nw,uv_pars_vertex:iw,uv_vertex:rw,worldpos_vertex:sw,background_vert:ow,background_frag:aw,backgroundCube_vert:lw,backgroundCube_frag:cw,cube_vert:uw,cube_frag:fw,depth_vert:hw,depth_frag:dw,distance_vert:pw,distance_frag:mw,equirect_vert:_w,equirect_frag:gw,linedashed_vert:xw,linedashed_frag:vw,meshbasic_vert:Sw,meshbasic_frag:yw,meshlambert_vert:Mw,meshlambert_frag:bw,meshmatcap_vert:Ew,meshmatcap_frag:Tw,meshnormal_vert:Aw,meshnormal_frag:ww,meshphong_vert:Cw,meshphong_frag:Rw,meshphysical_vert:Pw,meshphysical_frag:Dw,meshtoon_vert:Lw,meshtoon_frag:Iw,points_vert:Uw,points_frag:Nw,shadow_vert:Fw,shadow_frag:Ow,sprite_vert:Bw,sprite_frag:kw},De={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ur={basic:{uniforms:Wn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Wn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new yt(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Wn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Wn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Wn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new yt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Wn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Wn([De.points,De.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Wn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Wn([De.common,De.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Wn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Wn([De.sprite,De.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Wn([De.common,De.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Wn([De.lights,De.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};ur.physical={uniforms:Wn([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Lc={r:0,b:0,g:0},Hs=new Jr,zw=new Yt;function Vw(i,e,t,n,r,s,o){const a=new yt(0);let l=s===!0?0:1,c,u,f=null,d=0,h=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function _(E){let S=!1;const b=g(E);b===null?p(a,l):b&&b.isColor&&(p(b,1),S=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,S){const b=g(S);b&&(b.isCubeTexture||b.mapping===Gu)?(u===void 0&&(u=new ir(new Gl(1,1,1),new Er({name:"BackgroundCubeMaterial",uniforms:Ea(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,w,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Hs.copy(S.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zw.makeRotationFromEuler(Hs)),u.material.toneMapped=_t.getTransfer(b.colorSpace)!==wt,(f!==b||d!==b.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=b,d=b.version,h=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ir(new Xu(2,2),new Er({name:"BackgroundMaterial",uniforms:Ea(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=_t.getTransfer(b.colorSpace)!==wt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,d=b.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,S){E.getRGB(Lc,$x(i)),n.buffers.color.setClear(Lc.r,Lc.g,Lc.b,S,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),l=S,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:_,addToRenderList:m,dispose:y}}function Hw(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(M,F,B,V,Z){let j=!1;const G=f(V,B,F);s!==G&&(s=G,c(s.object)),j=h(M,V,B,Z),j&&g(M,V,B,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,S(M,F,B,V),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,F,B){const V=B.wireframe===!0;let Z=n[M.id];Z===void 0&&(Z={},n[M.id]=Z);let j=Z[F.id];j===void 0&&(j={},Z[F.id]=j);let G=j[V];return G===void 0&&(G=d(l()),j[V]=G),G}function d(M){const F=[],B=[],V=[];for(let Z=0;Z<t;Z++)F[Z]=0,B[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:V,object:M,attributes:{},index:null}}function h(M,F,B,V){const Z=s.attributes,j=F.attributes;let G=0;const k=B.getAttributes();for(const $ in k)if(k[$].location>=0){const U=Z[$];let pe=j[$];if(pe===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),U===void 0||U.attribute!==pe||pe&&U.data!==pe.data)return!0;G++}return s.attributesNum!==G||s.index!==V}function g(M,F,B,V){const Z={},j=F.attributes;let G=0;const k=B.getAttributes();for(const $ in k)if(k[$].location>=0){let U=j[$];U===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(U=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(U=M.instanceColor));const pe={};pe.attribute=U,U&&U.data&&(pe.data=U.data),Z[$]=pe,G++}s.attributes=Z,s.attributesNum=G,s.index=V}function _(){const M=s.newAttributes;for(let F=0,B=M.length;F<B;F++)M[F]=0}function m(M){p(M,0)}function p(M,F){const B=s.newAttributes,V=s.enabledAttributes,Z=s.attributeDivisors;B[M]=1,V[M]===0&&(i.enableVertexAttribArray(M),V[M]=1),Z[M]!==F&&(i.vertexAttribDivisor(M,F),Z[M]=F)}function y(){const M=s.newAttributes,F=s.enabledAttributes;for(let B=0,V=F.length;B<V;B++)F[B]!==M[B]&&(i.disableVertexAttribArray(B),F[B]=0)}function E(M,F,B,V,Z,j,G){G===!0?i.vertexAttribIPointer(M,F,B,Z,j):i.vertexAttribPointer(M,F,B,V,Z,j)}function S(M,F,B,V){_();const Z=V.attributes,j=B.getAttributes(),G=F.defaultAttributeValues;for(const k in j){const $=j[k];if($.location>=0){let fe=Z[k];if(fe===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),fe!==void 0){const U=fe.normalized,pe=fe.itemSize,Ne=e.get(fe);if(Ne===void 0)continue;const Ve=Ne.buffer,qe=Ne.type,Je=Ne.bytesPerElement,ie=qe===i.INT||qe===i.UNSIGNED_INT||fe.gpuType===Tp;if(fe.isInterleavedBufferAttribute){const se=fe.data,ye=se.stride,Oe=fe.offset;if(se.isInstancedInterleavedBuffer){for(let Re=0;Re<$.locationSize;Re++)p($.location+Re,se.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Re=0;Re<$.locationSize;Re++)m($.location+Re);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let Re=0;Re<$.locationSize;Re++)E($.location+Re,pe/$.locationSize,qe,U,ye*Je,(Oe+pe/$.locationSize*Re)*Je,ie)}else{if(fe.isInstancedBufferAttribute){for(let se=0;se<$.locationSize;se++)p($.location+se,fe.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let se=0;se<$.locationSize;se++)m($.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let se=0;se<$.locationSize;se++)E($.location+se,pe/$.locationSize,qe,U,pe*Je,pe/$.locationSize*se*Je,ie)}}else if(G!==void 0){const U=G[k];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv($.location,U);break;case 3:i.vertexAttrib3fv($.location,U);break;case 4:i.vertexAttrib4fv($.location,U);break;default:i.vertexAttrib1fv($.location,U)}}}}y()}function b(){N();for(const M in n){const F=n[M];for(const B in F){const V=F[B];for(const Z in V)u(V[Z].object),delete V[Z];delete F[B]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;const F=n[M.id];for(const B in F){const V=F[B];for(const Z in V)u(V[Z].object),delete V[Z];delete F[B]}delete n[M.id]}function w(M){for(const F in n){const B=n[F];if(B[M.id]===void 0)continue;const V=B[M.id];for(const Z in V)u(V[Z].object),delete V[Z];delete B[M.id]}}function N(){v(),o=!0,s!==r&&(s=r,c(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:N,resetDefaultState:v,dispose:b,releaseStatesOfGeometry:C,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Gw(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];t.update(h,n,1)}function l(c,u,f,d){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*d[_];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ww(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==er&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const N=w===Kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ki&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==mr&&!N)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:S,maxSamples:b,samples:C}}function Xw(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new us,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||n!==0||r;return r=d,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const y=s?0:n,E=y*4;let S=p.clippingState||null;l.value=S,S=u(g,d,E,h);for(let b=0;b!==E;++b)S[b]=t[b];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,g){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=h+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,S=h;E!==_;++E,S+=4)o.copy(f[E]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Yw(i){let e=new WeakMap;function t(o,a){return a===Yh?o.mapping=ho:a===qh&&(o.mapping=ya),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Yh||a===qh)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Zx(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const xs=4,T_=[.125,.215,.35,.446,.526,.582],js=20,qw=256,Va=new rv,A_=new yt;let jf=null,Kf=0,Zf=0,Jf=!1;const $w=new X;class w_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=$w}=s;jf=this._renderer.getRenderTarget(),Kf=this._renderer.getActiveCubeFace(),Zf=this._renderer.getActiveMipmapLevel(),Jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=P_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(jf,Kf,Zf),this._renderer.xr.enabled=Jf,e.scissorTest=!1,Ho(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ho||e.mapping===ya?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jf=this._renderer.getRenderTarget(),Kf=this._renderer.getActiveCubeFace(),Zf=this._renderer.getActiveMipmapLevel(),Jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:Kr,format:er,colorSpace:ba,depthBuffer:!1},r=C_(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=C_(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=jw(s)),this._blurMaterial=Zw(s,e,t),this._ggxMaterial=Kw(s,e,t)}return r}_compileMaterial(e){const t=new ir(new Qn,e);this._renderer.compile(t,Va)}_sceneToCubeUV(e,t,n,r,s){const l=new Bi(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(A_),f.toneMapping=vr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ir(new Gl,new Eu({name:"PMREM.Background",side:fi,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let p=!1;const y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,p=!0):(m.color.copy(A_),p=!0);for(let E=0;E<6;E++){const S=E%3;S===0?(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[E],s.y,s.z)):S===1?(l.up.set(0,0,c[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[E],s.z)):(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[E]));const b=this._cubeSize;Ho(r,S*b,E>2?b:0,b,b),f.setRenderTarget(r),p&&f.render(_,l),f.render(e,l)}f.toneMapping=h,f.autoClear=d,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===ho||e.mapping===ya;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=P_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=R_());const s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;const a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Ho(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Va)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const l=o.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),d=0+c*1.25,h=f*d,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-xs?n-g+xs:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=g-t,Ho(s,m,p,3*_,2*_),r.setRenderTarget(s),r.render(a,Va),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,Ho(e,m,p,3*_,2*_),r.setRenderTarget(e),r.render(a,Va)}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&mt("blur direction must be either latitudinal or longitudinal!");const u=3,f=this._lodMeshes[r];f.material=c;const d=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*js-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):js;m>js&&Ke(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${js}`);const p=[];let y=0;for(let w=0;w<js;++w){const N=w/_,v=Math.exp(-N*N/2);p.push(v),w===0?y+=v:w<m&&(y+=2*v)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-n;const S=this._sizeLods[r],b=3*S*(r>E-xs?r-E+xs:0),C=4*(this._cubeSize-S);Ho(t,b,C,3*S,2*S),l.setRenderTarget(t),l.render(f,Va)}}function jw(i){const e=[],t=[],n=[];let r=i;const s=i-xs+1+T_.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>i-xs?l=T_[o-i+xs-1]:o===0&&(l=0),t.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*h),E=new Float32Array(m*g*h),S=new Float32Array(p*g*h);for(let C=0;C<h;C++){const w=C%3*2/3-1,N=C>2?0:-1,v=[w,N,0,w+2/3,N,0,w+2/3,N+1,0,w,N,0,w+2/3,N+1,0,w,N+1,0];y.set(v,_*g*C),E.set(d,m*g*C);const M=[C,C,C,C,C,C];S.set(M,p*g*C)}const b=new Qn;b.setAttribute("position",new qi(y,_)),b.setAttribute("uv",new qi(E,m)),b.setAttribute("faceIndex",new qi(S,p)),n.push(new ir(b,null)),r>xs&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function C_(i,e,t){const n=new Sr(i,e,t);return n.texture.mapping=Gu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ho(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Kw(i,e,t){return new Er({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:qw,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Yu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Hr,depthTest:!1,depthWrite:!1})}function Zw(i,e,t){const n=new Float32Array(js),r=new X(0,1,0);return new Er({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Hr,depthTest:!1,depthWrite:!1})}function R_(){return new Er({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Hr,depthTest:!1,depthWrite:!1})}function P_(){return new Er({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hr,depthTest:!1,depthWrite:!1})}function Yu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Jw(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Yh||l===qh,u=l===ho||l===ya;if(c||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new w_(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new w_(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Qw(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Nl("WebGLRenderer: "+n+" extension not supported."),r}}}function eC(i,e,t,n){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const h=s.get(d);h&&(e.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const h in d)e.update(d[h],i.ARRAY_BUFFER)}function c(f){const d=[],h=f.index,g=f.attributes.position;let _=0;if(h!==null){const y=h.array;_=h.version;for(let E=0,S=y.length;E<S;E+=3){const b=y[E+0],C=y[E+1],w=y[E+2];d.push(b,C,C,w,w,b)}}else if(g!==void 0){const y=g.array;_=g.version;for(let E=0,S=y.length/3-1;E<S;E+=3){const b=E+0,C=E+1,w=E+2;d.push(b,C,C,w,w,b)}}else return;const m=new(Hx(d)?qx:Yx)(d,1);m.version=_;const p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){const d=s.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function tC(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,s,d*o),t.update(h,n,1)}function c(d,h,g){g!==0&&(i.drawElementsInstanced(n,h,s,d*o,g),t.update(h,n,g))}function u(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,n,1)}function f(d,h,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,h[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=h[y]*_[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function nC(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:mt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function iC(i,e,t){const n=new WeakMap,r=new Qt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let M=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var h=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let S=0;g===!0&&(S=1),_===!0&&(S=2),m===!0&&(S=3);let b=a.attributes.position.count*S,C=1;b>e.maxTextureSize&&(C=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const w=new Float32Array(b*C*4*f),N=new Gx(w,b,C,f);N.type=mr,N.needsUpdate=!0;const v=S*4;for(let F=0;F<f;F++){const B=p[F],V=y[F],Z=E[F],j=b*C*4*F;for(let G=0;G<B.count;G++){const k=G*v;g===!0&&(r.fromBufferAttribute(B,G),w[j+k+0]=r.x,w[j+k+1]=r.y,w[j+k+2]=r.z,w[j+k+3]=0),_===!0&&(r.fromBufferAttribute(V,G),w[j+k+4]=r.x,w[j+k+5]=r.y,w[j+k+6]=r.z,w[j+k+7]=0),m===!0&&(r.fromBufferAttribute(Z,G),w[j+k+8]=r.x,w[j+k+9]=r.y,w[j+k+10]=r.z,w[j+k+11]=Z.itemSize===4?r.w:1)}}d={count:f,texture:N,size:new Ze(b,C)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function rC(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const sC={[wx]:"LINEAR_TONE_MAPPING",[Cx]:"REINHARD_TONE_MAPPING",[Rx]:"CINEON_TONE_MAPPING",[Px]:"ACES_FILMIC_TONE_MAPPING",[Lx]:"AGX_TONE_MAPPING",[Ix]:"NEUTRAL_TONE_MAPPING",[Dx]:"CUSTOM_TONE_MAPPING"};function oC(i,e,t,n,r){const s=new Sr(e,t,{type:i,depthBuffer:n,stencilBuffer:r}),o=new Sr(e,t,{type:Kr,depthBuffer:!1,stencilBuffer:!1}),a=new Qn;a.setAttribute("position",new Ri([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Ri([0,2,0,0,2,0],2));const l=new e1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new ir(a,l),u=new rv(-1,1,1,-1,0,1);let f=null,d=null,h=!1,g,_=null,m=[],p=!1;this.setSize=function(y,E){s.setSize(y,E),o.setSize(y,E);for(let S=0;S<m.length;S++){const b=m[S];b.setSize&&b.setSize(y,E)}},this.setEffects=function(y){m=y,p=m.length>0&&m[0].isRenderPass===!0;const E=s.width,S=s.height;for(let b=0;b<m.length;b++){const C=m[b];C.setSize&&C.setSize(E,S)}},this.begin=function(y,E){if(h||y.toneMapping===vr&&m.length===0)return!1;if(_=E,E!==null){const S=E.width,b=E.height;(s.width!==S||s.height!==b)&&this.setSize(S,b)}return p===!1&&y.setRenderTarget(s),g=y.toneMapping,y.toneMapping=vr,!0},this.hasRenderPass=function(){return p},this.end=function(y,E){y.toneMapping=g,h=!0;let S=s,b=o;for(let C=0;C<m.length;C++){const w=m[C];if(w.enabled!==!1&&(w.render(y,b,S,E),w.needsSwap!==!1)){const N=S;S=b,b=N}}if(f!==y.outputColorSpace||d!==y.toneMapping){f=y.outputColorSpace,d=y.toneMapping,l.defines={},_t.getTransfer(f)===wt&&(l.defines.SRGB_TRANSFER="");const C=sC[d];C&&(l.defines[C]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(_),y.render(c,u),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){s.dispose(),o.dispose(),a.dispose(),l.dispose()}}const ov=new Fn,Dd=new Fl(1,1),av=new Gx,lv=new TT,cv=new Kx,D_=[],L_=[],I_=new Float32Array(16),U_=new Float32Array(9),N_=new Float32Array(4);function Ta(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=D_[r];if(s===void 0&&(s=new Float32Array(r),D_[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qu(i,e){let t=L_[e];t===void 0&&(t=new Int32Array(e),L_[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function aC(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lC(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function cC(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function uC(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function fC(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;N_.set(n),i.uniformMatrix2fv(this.addr,!1,N_),mn(t,n)}}function hC(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;U_.set(n),i.uniformMatrix3fv(this.addr,!1,U_),mn(t,n)}}function dC(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;I_.set(n),i.uniformMatrix4fv(this.addr,!1,I_),mn(t,n)}}function pC(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mC(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function _C(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function gC(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function xC(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vC(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function SC(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function yC(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function MC(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Dd.compareFunction=t.isReversedDepthBuffer()?Lp:Dp,s=Dd):s=ov,t.setTexture2D(e||s,r)}function bC(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||lv,r)}function EC(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||cv,r)}function TC(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||av,r)}function AC(i){switch(i){case 5126:return aC;case 35664:return lC;case 35665:return cC;case 35666:return uC;case 35674:return fC;case 35675:return hC;case 35676:return dC;case 5124:case 35670:return pC;case 35667:case 35671:return mC;case 35668:case 35672:return _C;case 35669:case 35673:return gC;case 5125:return xC;case 36294:return vC;case 36295:return SC;case 36296:return yC;case 35678:case 36198:case 36298:case 36306:case 35682:return MC;case 35679:case 36299:case 36307:return bC;case 35680:case 36300:case 36308:case 36293:return EC;case 36289:case 36303:case 36311:case 36292:return TC}}function wC(i,e){i.uniform1fv(this.addr,e)}function CC(i,e){const t=Ta(e,this.size,2);i.uniform2fv(this.addr,t)}function RC(i,e){const t=Ta(e,this.size,3);i.uniform3fv(this.addr,t)}function PC(i,e){const t=Ta(e,this.size,4);i.uniform4fv(this.addr,t)}function DC(i,e){const t=Ta(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function LC(i,e){const t=Ta(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function IC(i,e){const t=Ta(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function UC(i,e){i.uniform1iv(this.addr,e)}function NC(i,e){i.uniform2iv(this.addr,e)}function FC(i,e){i.uniform3iv(this.addr,e)}function OC(i,e){i.uniform4iv(this.addr,e)}function BC(i,e){i.uniform1uiv(this.addr,e)}function kC(i,e){i.uniform2uiv(this.addr,e)}function zC(i,e){i.uniform3uiv(this.addr,e)}function VC(i,e){i.uniform4uiv(this.addr,e)}function HC(i,e,t){const n=this.cache,r=e.length,s=qu(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Dd:o=ov;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function GC(i,e,t){const n=this.cache,r=e.length,s=qu(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||lv,s[o])}function WC(i,e,t){const n=this.cache,r=e.length,s=qu(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||cv,s[o])}function XC(i,e,t){const n=this.cache,r=e.length,s=qu(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||av,s[o])}function YC(i){switch(i){case 5126:return wC;case 35664:return CC;case 35665:return RC;case 35666:return PC;case 35674:return DC;case 35675:return LC;case 35676:return IC;case 5124:case 35670:return UC;case 35667:case 35671:return NC;case 35668:case 35672:return FC;case 35669:case 35673:return OC;case 5125:return BC;case 36294:return kC;case 36295:return zC;case 36296:return VC;case 35678:case 36198:case 36298:case 36306:case 35682:return HC;case 35679:case 36299:case 36307:return GC;case 35680:case 36300:case 36308:case 36293:return WC;case 36289:case 36303:case 36311:case 36292:return XC}}class qC{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=AC(t.type)}}class $C{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=YC(t.type)}}class jC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Qf=/(\w+)(\])?(\[|\.)?/g;function F_(i,e){i.seq.push(e),i.map[e.id]=e}function KC(i,e,t){const n=i.name,r=n.length;for(Qf.lastIndex=0;;){const s=Qf.exec(n),o=Qf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){F_(t,c===void 0?new qC(a,i,e):new $C(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new jC(a),F_(t,f)),t=f}}}class tu{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);KC(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function O_(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ZC=37297;let JC=0;function QC(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const B_=new st;function eR(i){_t._getMatrix(B_,_t.workingColorSpace,i);const e=`mat3( ${B_.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case Su:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function k_(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+QC(i.getShaderSource(e),a)}else return s}function tR(i,e){const t=eR(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const nR={[wx]:"Linear",[Cx]:"Reinhard",[Rx]:"Cineon",[Px]:"ACESFilmic",[Lx]:"AgX",[Ix]:"Neutral",[Dx]:"Custom"};function iR(i,e){const t=nR[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ic=new X;function rR(){_t.getLuminanceCoefficients(Ic);const i=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sR(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function oR(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function aR(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ja(i){return i!==""}function z_(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function V_(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const lR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ld(i){return i.replace(lR,uR)}const cR=new Map;function uR(i,e){let t=at[e];if(t===void 0){const n=cR.get(e);if(n!==void 0)t=at[n],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ld(t)}const fR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function H_(i){return i.replace(fR,hR)}function hR(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function G_(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const dR={[jc]:"SHADOWMAP_TYPE_PCF",[Za]:"SHADOWMAP_TYPE_VSM"};function pR(i){return dR[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const mR={[ho]:"ENVMAP_TYPE_CUBE",[ya]:"ENVMAP_TYPE_CUBE",[Gu]:"ENVMAP_TYPE_CUBE_UV"};function _R(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":mR[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const gR={[ya]:"ENVMAP_MODE_REFRACTION"};function xR(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gR[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const vR={[Ax]:"ENVMAP_BLENDING_MULTIPLY",[rT]:"ENVMAP_BLENDING_MIX",[sT]:"ENVMAP_BLENDING_ADD"};function SR(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vR[i.combine]||"ENVMAP_BLENDING_NONE"}function yR(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function MR(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=pR(t),c=_R(t),u=xR(t),f=SR(t),d=yR(t),h=sR(t),g=oR(s),_=r.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ja).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ja).join(`
`),p.length>0&&(p+=`
`)):(m=[G_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),p=[G_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vr?"#define TONE_MAPPING":"",t.toneMapping!==vr?at.tonemapping_pars_fragment:"",t.toneMapping!==vr?iR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,tR("linearToOutputTexel",t.outputColorSpace),rR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ja).join(`
`)),o=Ld(o),o=z_(o,t),o=V_(o,t),a=Ld(a),a=z_(a,t),a=V_(a,t),o=H_(o),a=H_(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Qm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=y+m+o,S=y+p+a,b=O_(r,r.VERTEX_SHADER,E),C=O_(r,r.FRAGMENT_SHADER,S);r.attachShader(_,b),r.attachShader(_,C),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function w(F){if(i.debug.checkShaderErrors){const B=r.getProgramInfoLog(_)||"",V=r.getShaderInfoLog(b)||"",Z=r.getShaderInfoLog(C)||"",j=B.trim(),G=V.trim(),k=Z.trim();let $=!0,fe=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,b,C);else{const U=k_(r,b,"vertex"),pe=k_(r,C,"fragment");mt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+j+`
`+U+`
`+pe)}else j!==""?Ke("WebGLProgram: Program Info Log:",j):(G===""||k==="")&&(fe=!1);fe&&(F.diagnostics={runnable:$,programLog:j,vertexShader:{log:G,prefix:m},fragmentShader:{log:k,prefix:p}})}r.deleteShader(b),r.deleteShader(C),N=new tu(r,_),v=aR(r,_)}let N;this.getUniforms=function(){return N===void 0&&w(this),N};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,ZC)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=JC++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=C,this}let bR=0;class ER{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new TR(e),t.set(e,n)),n}}class TR{constructor(e){this.id=bR++,this.code=e,this.usedTimes=0}}function AR(i,e,t,n,r,s,o){const a=new Wx,l=new ER,c=new Set,u=[],f=new Map,d=r.logarithmicDepthBuffer;let h=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,M,F,B,V){const Z=B.fog,j=V.geometry,G=v.isMeshStandardMaterial?B.environment:null,k=(v.isMeshStandardMaterial?t:e).get(v.envMap||G),$=k&&k.mapping===Gu?k.image.height:null,fe=g[v.type];v.precision!==null&&(h=r.getMaxPrecision(v.precision),h!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));const U=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,pe=U!==void 0?U.length:0;let Ne=0;j.morphAttributes.position!==void 0&&(Ne=1),j.morphAttributes.normal!==void 0&&(Ne=2),j.morphAttributes.color!==void 0&&(Ne=3);let Ve,qe,Je,ie;if(fe){const Le=ur[fe];Ve=Le.vertexShader,qe=Le.fragmentShader}else Ve=v.vertexShader,qe=v.fragmentShader,l.update(v),Je=l.getVertexShaderID(v),ie=l.getFragmentShaderID(v);const se=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),Oe=V.isInstancedMesh===!0,Re=V.isBatchedMesh===!0,Ye=!!v.map,P=!!v.matcap,L=!!k,H=!!v.aoMap,ne=!!v.lightMap,J=!!v.bumpMap,D=!!v.normalMap,R=!!v.displacementMap,ce=!!v.emissiveMap,oe=!!v.metalnessMap,Q=!!v.roughnessMap,ae=v.anisotropy>0,A=v.clearcoat>0,x=v.dispersion>0,I=v.iridescence>0,q=v.sheen>0,K=v.transmission>0,W=ae&&!!v.anisotropyMap,ve=A&&!!v.clearcoatMap,he=A&&!!v.clearcoatNormalMap,we=A&&!!v.clearcoatRoughnessMap,Te=I&&!!v.iridescenceMap,de=I&&!!v.iridescenceThicknessMap,_e=q&&!!v.sheenColorMap,Me=q&&!!v.sheenRoughnessMap,Ce=!!v.specularMap,ge=!!v.specularColorMap,Xe=!!v.specularIntensityMap,O=K&&!!v.transmissionMap,be=K&&!!v.thicknessMap,me=!!v.gradientMap,Ee=!!v.alphaMap,ue=v.alphaTest>0,le=!!v.alphaHash,Se=!!v.extensions;let He=vr;v.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(He=i.toneMapping);const xt={shaderID:fe,shaderType:v.type,shaderName:v.name,vertexShader:Ve,fragmentShader:qe,defines:v.defines,customVertexShaderID:Je,customFragmentShaderID:ie,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:Re,batchingColor:Re&&V._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&V.instanceColor!==null,instancingMorph:Oe&&V.morphTexture!==null,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ba,alphaToCoverage:!!v.alphaToCoverage,map:Ye,matcap:P,envMap:L,envMapMode:L&&k.mapping,envMapCubeUVHeight:$,aoMap:H,lightMap:ne,bumpMap:J,normalMap:D,displacementMap:R,emissiveMap:ce,normalMapObjectSpace:D&&v.normalMapType===cT,normalMapTangentSpace:D&&v.normalMapType===lT,metalnessMap:oe,roughnessMap:Q,anisotropy:ae,anisotropyMap:W,clearcoat:A,clearcoatMap:ve,clearcoatNormalMap:he,clearcoatRoughnessMap:we,dispersion:x,iridescence:I,iridescenceMap:Te,iridescenceThicknessMap:de,sheen:q,sheenColorMap:_e,sheenRoughnessMap:Me,specularMap:Ce,specularColorMap:ge,specularIntensityMap:Xe,transmission:K,transmissionMap:O,thicknessMap:be,gradientMap:me,opaque:v.transparent===!1&&v.blending===ca&&v.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ue,alphaHash:le,combine:v.combine,mapUv:Ye&&_(v.map.channel),aoMapUv:H&&_(v.aoMap.channel),lightMapUv:ne&&_(v.lightMap.channel),bumpMapUv:J&&_(v.bumpMap.channel),normalMapUv:D&&_(v.normalMap.channel),displacementMapUv:R&&_(v.displacementMap.channel),emissiveMapUv:ce&&_(v.emissiveMap.channel),metalnessMapUv:oe&&_(v.metalnessMap.channel),roughnessMapUv:Q&&_(v.roughnessMap.channel),anisotropyMapUv:W&&_(v.anisotropyMap.channel),clearcoatMapUv:ve&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:he&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:de&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(v.sheenRoughnessMap.channel),specularMapUv:Ce&&_(v.specularMap.channel),specularColorMapUv:ge&&_(v.specularColorMap.channel),specularIntensityMapUv:Xe&&_(v.specularIntensityMap.channel),transmissionMapUv:O&&_(v.transmissionMap.channel),thicknessMapUv:be&&_(v.thicknessMap.channel),alphaMapUv:Ee&&_(v.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(D||ae),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!j.attributes.uv&&(Ye||Ee),fog:!!Z,useFog:v.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ye,skinning:V.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ne,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:Ye&&v.map.isVideoTexture===!0&&_t.getTransfer(v.map.colorSpace)===wt,decodeVideoTextureEmissive:ce&&v.emissiveMap.isVideoTexture===!0&&_t.getTransfer(v.emissiveMap.colorSpace)===wt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Br,flipSided:v.side===fi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Se&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&v.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return xt.vertexUv1s=c.has(1),xt.vertexUv2s=c.has(2),xt.vertexUv3s=c.has(3),c.clear(),xt}function p(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const F in v.defines)M.push(F),M.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(y(M,v),E(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function y(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function E(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function S(v){const M=g[v.type];let F;if(M){const B=ur[M];F=BT.clone(B.uniforms)}else F=v.uniforms;return F}function b(v,M){let F=f.get(M);return F!==void 0?++F.usedTimes:(F=new MR(i,M,v,s),u.push(F),f.set(M,F)),F}function C(v){if(--v.usedTimes===0){const M=u.indexOf(v);u[M]=u[u.length-1],u.pop(),f.delete(v.cacheKey),v.destroy()}}function w(v){l.remove(v)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:b,releaseProgram:C,releaseShaderCache:w,programs:u,dispose:N}}function wR(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function CR(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function W_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function X_(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,d,h,g,_,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=_,p.group=m),e++,p}function a(f,d,h,g,_,m){const p=o(f,d,h,g,_,m);h.transmission>0?n.push(p):h.transparent===!0?r.push(p):t.push(p)}function l(f,d,h,g,_,m){const p=o(f,d,h,g,_,m);h.transmission>0?n.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function c(f,d){t.length>1&&t.sort(f||CR),n.length>1&&n.sort(d||W_),r.length>1&&r.sort(d||W_)}function u(){for(let f=e,d=i.length;f<d;f++){const h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function RR(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new X_,i.set(n,[o])):r>=s.length?(o=new X_,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function PR(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new yt};break;case"SpotLight":t={position:new X,direction:new X,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function DR(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let LR=0;function IR(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function UR(i){const e=new PR,t=DR(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);const r=new X,s=new Yt,o=new Yt;function a(c){let u=0,f=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let h=0,g=0,_=0,m=0,p=0,y=0,E=0,S=0,b=0,C=0,w=0;c.sort(IR);for(let v=0,M=c.length;v<M;v++){const F=c[v],B=F.color,V=F.intensity,Z=F.distance;let j=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ma?j=F.shadow.map.texture:j=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=B.r*V,f+=B.g*V,d+=B.b*V;else if(F.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(F.sh.coefficients[G],V);w++}else if(F.isDirectionalLight){const G=e.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const k=F.shadow,$=t.get(F);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,n.directionalShadow[h]=$,n.directionalShadowMap[h]=j,n.directionalShadowMatrix[h]=F.shadow.matrix,y++}n.directional[h]=G,h++}else if(F.isSpotLight){const G=e.get(F);G.position.setFromMatrixPosition(F.matrixWorld),G.color.copy(B).multiplyScalar(V),G.distance=Z,G.coneCos=Math.cos(F.angle),G.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),G.decay=F.decay,n.spot[_]=G;const k=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,k.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[_]=k.matrix,F.castShadow){const $=t.get(F);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=j,S++}_++}else if(F.isRectAreaLight){const G=e.get(F);G.color.copy(B).multiplyScalar(V),G.halfWidth.set(F.width*.5,0,0),G.halfHeight.set(0,F.height*.5,0),n.rectArea[m]=G,m++}else if(F.isPointLight){const G=e.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),G.distance=F.distance,G.decay=F.decay,F.castShadow){const k=F.shadow,$=t.get(F);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,$.shadowCameraNear=k.camera.near,$.shadowCameraFar=k.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=F.shadow.matrix,E++}n.point[g]=G,g++}else if(F.isHemisphereLight){const G=e.get(F);G.skyColor.copy(F.color).multiplyScalar(V),G.groundColor.copy(F.groundColor).multiplyScalar(V),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const N=n.hash;(N.directionalLength!==h||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==y||N.numPointShadows!==E||N.numSpotShadows!==S||N.numSpotMaps!==b||N.numLightProbes!==w)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=S+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=w,N.directionalLength=h,N.pointLength=g,N.spotLength=_,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=y,N.numPointShadows=E,N.numSpotShadows=S,N.numSpotMaps=b,N.numLightProbes=w,n.version=LR++)}function l(c,u){let f=0,d=0,h=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const E=c[p];if(E.isDirectionalLight){const S=n.directional[f];S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),f++}else if(E.isSpotLight){const S=n.spot[h];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),h++}else if(E.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),o.identity(),s.copy(E.matrixWorld),s.premultiply(m),o.extractRotation(s),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const S=n.point[d];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){const S=n.hemi[_];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Y_(i){const e=new UR(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function NR(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Y_(i),e.set(r,[a])):s>=o.length?(a=new Y_(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const FR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,BR=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],kR=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],q_=new Yt,Ha=new X,eh=new X;function zR(i,e,t){let n=new ev;const r=new Ze,s=new Ze,o=new Qt,a=new t1,l=new n1,c={},u=t.maxTextureSize,f={[Ps]:fi,[fi]:Ps,[Br]:Br},d=new Er({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:FR,fragmentShader:OR}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const g=new Qn;g.setAttribute("position",new qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ir(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jc;let p=this.type;this.render=function(C,w,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;C.type===kE&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),C.type=jc);const v=i.getRenderTarget(),M=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Hr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const V=p!==this.type;V&&w.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(j=>j.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,j=C.length;Z<j;Z++){const G=C[Z],k=G.shadow;if(k===void 0){Ke("WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const $=k.getFrameExtents();if(r.multiply($),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/$.x),r.x=s.x*$.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/$.y),r.y=s.y*$.y,k.mapSize.y=s.y)),k.map===null||V===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Za){if(G.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Sr(r.x,r.y,{format:Ma,type:Kr,minFilter:In,magFilter:In,generateMipmaps:!1}),k.map.texture.name=G.name+".shadowMap",k.map.depthTexture=new Fl(r.x,r.y,mr),k.map.depthTexture.name=G.name+".shadowMapDepth",k.map.depthTexture.format=Zr,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=bn,k.map.depthTexture.magFilter=bn}else{G.isPointLight?(k.map=new Zx(r.x),k.map.depthTexture=new QT(r.x,br)):(k.map=new Sr(r.x,r.y),k.map.depthTexture=new Fl(r.x,r.y,br)),k.map.depthTexture.name=G.name+".shadowMap",k.map.depthTexture.format=Zr;const U=i.state.buffers.depth.getReversed();this.type===jc?(k.map.depthTexture.compareFunction=U?Lp:Dp,k.map.depthTexture.minFilter=In,k.map.depthTexture.magFilter=In):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=bn,k.map.depthTexture.magFilter=bn)}k.camera.updateProjectionMatrix()}const fe=k.map.isWebGLCubeRenderTarget?6:1;for(let U=0;U<fe;U++){if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,U),i.clear();else{U===0&&(i.setRenderTarget(k.map),i.clear());const pe=k.getViewport(U);o.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),B.viewport(o)}if(G.isPointLight){const pe=k.camera,Ne=k.matrix,Ve=G.distance||pe.far;Ve!==pe.far&&(pe.far=Ve,pe.updateProjectionMatrix()),Ha.setFromMatrixPosition(G.matrixWorld),pe.position.copy(Ha),eh.copy(pe.position),eh.add(BR[U]),pe.up.copy(kR[U]),pe.lookAt(eh),pe.updateMatrixWorld(),Ne.makeTranslation(-Ha.x,-Ha.y,-Ha.z),q_.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),k._frustum.setFromProjectionMatrix(q_,pe.coordinateSystem,pe.reversedDepth)}else k.updateMatrices(G);n=k.getFrustum(),S(w,N,k.camera,G,this.type)}k.isPointLightShadow!==!0&&this.type===Za&&y(k,N),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,M,F)};function y(C,w){const N=e.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Sr(r.x,r.y,{format:Ma,type:Kr})),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(w,null,N,d,_,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(w,null,N,h,_,null)}function E(C,w,N,v){let M=null;const F=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(F!==void 0)M=F;else if(M=N.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const B=M.uuid,V=w.uuid;let Z=c[B];Z===void 0&&(Z={},c[B]=Z);let j=Z[V];j===void 0&&(j=M.clone(),Z[V]=j,w.addEventListener("dispose",b)),M=j}if(M.visible=w.visible,M.wireframe=w.wireframe,v===Za?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:f[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const B=i.properties.get(M);B.light=N}return M}function S(C,w,N,v,M){if(C.visible===!1)return;if(C.layers.test(w.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===Za)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);const V=e.update(C),Z=C.material;if(Array.isArray(Z)){const j=V.groups;for(let G=0,k=j.length;G<k;G++){const $=j[G],fe=Z[$.materialIndex];if(fe&&fe.visible){const U=E(C,fe,v,M);C.onBeforeShadow(i,C,w,N,V,U,$),i.renderBufferDirect(N,null,V,U,C,$),C.onAfterShadow(i,C,w,N,V,U,$)}}}else if(Z.visible){const j=E(C,Z,v,M);C.onBeforeShadow(i,C,w,N,V,j,null),i.renderBufferDirect(N,null,V,j,C,null),C.onAfterShadow(i,C,w,N,V,j,null)}}const B=C.children;for(let V=0,Z=B.length;V<Z;V++)S(B[V],w,N,v,M)}function b(C){C.target.removeEventListener("dispose",b);for(const N in c){const v=c[N],M=C.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}const VR={[kh]:zh,[Vh]:Wh,[Hh]:Xh,[Sa]:Gh,[zh]:kh,[Wh]:Vh,[Xh]:Hh,[Gh]:Sa};function HR(i,e){function t(){let O=!1;const be=new Qt;let me=null;const Ee=new Qt(0,0,0,0);return{setMask:function(ue){me!==ue&&!O&&(i.colorMask(ue,ue,ue,ue),me=ue)},setLocked:function(ue){O=ue},setClear:function(ue,le,Se,He,xt){xt===!0&&(ue*=He,le*=He,Se*=He),be.set(ue,le,Se,He),Ee.equals(be)===!1&&(i.clearColor(ue,le,Se,He),Ee.copy(be))},reset:function(){O=!1,me=null,Ee.set(-1,0,0,0)}}}function n(){let O=!1,be=!1,me=null,Ee=null,ue=null;return{setReversed:function(le){if(be!==le){const Se=e.get("EXT_clip_control");le?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),be=le;const He=ue;ue=null,this.setClear(He)}},getReversed:function(){return be},setTest:function(le){le?se(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(le){me!==le&&!O&&(i.depthMask(le),me=le)},setFunc:function(le){if(be&&(le=VR[le]),Ee!==le){switch(le){case kh:i.depthFunc(i.NEVER);break;case zh:i.depthFunc(i.ALWAYS);break;case Vh:i.depthFunc(i.LESS);break;case Sa:i.depthFunc(i.LEQUAL);break;case Hh:i.depthFunc(i.EQUAL);break;case Gh:i.depthFunc(i.GEQUAL);break;case Wh:i.depthFunc(i.GREATER);break;case Xh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=le}},setLocked:function(le){O=le},setClear:function(le){ue!==le&&(be&&(le=1-le),i.clearDepth(le),ue=le)},reset:function(){O=!1,me=null,Ee=null,ue=null,be=!1}}}function r(){let O=!1,be=null,me=null,Ee=null,ue=null,le=null,Se=null,He=null,xt=null;return{setTest:function(Le){O||(Le?se(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(Le){be!==Le&&!O&&(i.stencilMask(Le),be=Le)},setFunc:function(Le,Be,rt){(me!==Le||Ee!==Be||ue!==rt)&&(i.stencilFunc(Le,Be,rt),me=Le,Ee=Be,ue=rt)},setOp:function(Le,Be,rt){(le!==Le||Se!==Be||He!==rt)&&(i.stencilOp(Le,Be,rt),le=Le,Se=Be,He=rt)},setLocked:function(Le){O=Le},setClear:function(Le){xt!==Le&&(i.clearStencil(Le),xt=Le)},reset:function(){O=!1,be=null,me=null,Ee=null,ue=null,le=null,Se=null,He=null,xt=null}}}const s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},d=new WeakMap,h=[],g=null,_=!1,m=null,p=null,y=null,E=null,S=null,b=null,C=null,w=new yt(0,0,0),N=0,v=!1,M=null,F=null,B=null,V=null,Z=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,k=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec($)[1]),G=k>=1):$.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=k>=2);let fe=null,U={};const pe=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),Ve=new Qt().fromArray(pe),qe=new Qt().fromArray(Ne);function Je(O,be,me,Ee){const ue=new Uint8Array(4),le=i.createTexture();i.bindTexture(O,le),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<me;Se++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(be,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(be+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return le}const ie={};ie[i.TEXTURE_2D]=Je(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=Je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=Je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=Je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(Sa),J(!1),D($m),se(i.CULL_FACE),H(Hr);function se(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function ye(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Oe(O,be){return f[O]!==be?(i.bindFramebuffer(O,be),f[O]=be,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=be),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=be),!0):!1}function Re(O,be){let me=h,Ee=!1;if(O){me=d.get(be),me===void 0&&(me=[],d.set(be,me));const ue=O.textures;if(me.length!==ue.length||me[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Se=ue.length;le<Se;le++)me[le]=i.COLOR_ATTACHMENT0+le;me.length=ue.length,Ee=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(me)}function Ye(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const P={[$s]:i.FUNC_ADD,[VE]:i.FUNC_SUBTRACT,[HE]:i.FUNC_REVERSE_SUBTRACT};P[GE]=i.MIN,P[WE]=i.MAX;const L={[XE]:i.ZERO,[YE]:i.ONE,[qE]:i.SRC_COLOR,[Oh]:i.SRC_ALPHA,[QE]:i.SRC_ALPHA_SATURATE,[ZE]:i.DST_COLOR,[jE]:i.DST_ALPHA,[$E]:i.ONE_MINUS_SRC_COLOR,[Bh]:i.ONE_MINUS_SRC_ALPHA,[JE]:i.ONE_MINUS_DST_COLOR,[KE]:i.ONE_MINUS_DST_ALPHA,[eT]:i.CONSTANT_COLOR,[tT]:i.ONE_MINUS_CONSTANT_COLOR,[nT]:i.CONSTANT_ALPHA,[iT]:i.ONE_MINUS_CONSTANT_ALPHA};function H(O,be,me,Ee,ue,le,Se,He,xt,Le){if(O===Hr){_===!0&&(ye(i.BLEND),_=!1);return}if(_===!1&&(se(i.BLEND),_=!0),O!==zE){if(O!==m||Le!==v){if((p!==$s||S!==$s)&&(i.blendEquation(i.FUNC_ADD),p=$s,S=$s),Le)switch(O){case ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jm:i.blendFunc(i.ONE,i.ONE);break;case Km:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zm:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",O);break}else switch(O){case ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jm:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Km:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zm:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",O);break}y=null,E=null,b=null,C=null,w.set(0,0,0),N=0,m=O,v=Le}return}ue=ue||be,le=le||me,Se=Se||Ee,(be!==p||ue!==S)&&(i.blendEquationSeparate(P[be],P[ue]),p=be,S=ue),(me!==y||Ee!==E||le!==b||Se!==C)&&(i.blendFuncSeparate(L[me],L[Ee],L[le],L[Se]),y=me,E=Ee,b=le,C=Se),(He.equals(w)===!1||xt!==N)&&(i.blendColor(He.r,He.g,He.b,xt),w.copy(He),N=xt),m=O,v=!1}function ne(O,be){O.side===Br?ye(i.CULL_FACE):se(i.CULL_FACE);let me=O.side===fi;be&&(me=!me),J(me),O.blending===ca&&O.transparent===!1?H(Hr):H(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const Ee=O.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ce(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function D(O){O!==OE?(se(i.CULL_FACE),O!==F&&(O===$m?i.cullFace(i.BACK):O===BE?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),F=O}function R(O){O!==B&&(G&&i.lineWidth(O),B=O)}function ce(O,be,me){O?(se(i.POLYGON_OFFSET_FILL),(V!==be||Z!==me)&&(i.polygonOffset(be,me),V=be,Z=me)):ye(i.POLYGON_OFFSET_FILL)}function oe(O){O?se(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function Q(O){O===void 0&&(O=i.TEXTURE0+j-1),fe!==O&&(i.activeTexture(O),fe=O)}function ae(O,be,me){me===void 0&&(fe===null?me=i.TEXTURE0+j-1:me=fe);let Ee=U[me];Ee===void 0&&(Ee={type:void 0,texture:void 0},U[me]=Ee),(Ee.type!==O||Ee.texture!==be)&&(fe!==me&&(i.activeTexture(me),fe=me),i.bindTexture(O,be||ie[O]),Ee.type=O,Ee.texture=be)}function A(){const O=U[fe];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function I(){try{i.compressedTexImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function q(){try{i.texSubImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function K(){try{i.texSubImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function he(){try{i.texStorage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function we(){try{i.texStorage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function Te(){try{i.texImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function de(){try{i.texImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function _e(O){Ve.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ve.copy(O))}function Me(O){qe.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),qe.copy(O))}function Ce(O,be){let me=c.get(be);me===void 0&&(me=new WeakMap,c.set(be,me));let Ee=me.get(O);Ee===void 0&&(Ee=i.getUniformBlockIndex(be,O.name),me.set(O,Ee))}function ge(O,be){const Ee=c.get(be).get(O);l.get(be)!==Ee&&(i.uniformBlockBinding(be,Ee,O.__bindingPointIndex),l.set(be,Ee))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},fe=null,U={},f={},d=new WeakMap,h=[],g=null,_=!1,m=null,p=null,y=null,E=null,S=null,b=null,C=null,w=new yt(0,0,0),N=0,v=!1,M=null,F=null,B=null,V=null,Z=null,Ve.set(0,0,i.canvas.width,i.canvas.height),qe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:se,disable:ye,bindFramebuffer:Oe,drawBuffers:Re,useProgram:Ye,setBlending:H,setMaterial:ne,setFlipSided:J,setCullFace:D,setLineWidth:R,setPolygonOffset:ce,setScissorTest:oe,activeTexture:Q,bindTexture:ae,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:I,texImage2D:Te,texImage3D:de,updateUBOMapping:Ce,uniformBlockBinding:ge,texStorage2D:he,texStorage3D:we,texSubImage2D:q,texSubImage3D:K,compressedTexSubImage2D:W,compressedTexSubImage3D:ve,scissor:_e,viewport:Me,reset:Xe}}function GR(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap;let f;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return h?new OffscreenCanvas(A,x):Mu("canvas")}function _(A,x,I){let q=1;const K=ae(A);if((K.width>I||K.height>I)&&(q=I/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const W=Math.floor(q*K.width),ve=Math.floor(q*K.height);f===void 0&&(f=g(W,ve));const he=x?g(W,ve):f;return he.width=W,he.height=ve,he.getContext("2d").drawImage(A,0,0,W,ve),Ke("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+W+"x"+ve+")."),he}else return"data"in A&&Ke("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,x,I,q,K=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let W=x;if(x===i.RED&&(I===i.FLOAT&&(W=i.R32F),I===i.HALF_FLOAT&&(W=i.R16F),I===i.UNSIGNED_BYTE&&(W=i.R8)),x===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(W=i.R8UI),I===i.UNSIGNED_SHORT&&(W=i.R16UI),I===i.UNSIGNED_INT&&(W=i.R32UI),I===i.BYTE&&(W=i.R8I),I===i.SHORT&&(W=i.R16I),I===i.INT&&(W=i.R32I)),x===i.RG&&(I===i.FLOAT&&(W=i.RG32F),I===i.HALF_FLOAT&&(W=i.RG16F),I===i.UNSIGNED_BYTE&&(W=i.RG8)),x===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(W=i.RG8UI),I===i.UNSIGNED_SHORT&&(W=i.RG16UI),I===i.UNSIGNED_INT&&(W=i.RG32UI),I===i.BYTE&&(W=i.RG8I),I===i.SHORT&&(W=i.RG16I),I===i.INT&&(W=i.RG32I)),x===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(W=i.RGB8UI),I===i.UNSIGNED_SHORT&&(W=i.RGB16UI),I===i.UNSIGNED_INT&&(W=i.RGB32UI),I===i.BYTE&&(W=i.RGB8I),I===i.SHORT&&(W=i.RGB16I),I===i.INT&&(W=i.RGB32I)),x===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),I===i.UNSIGNED_INT&&(W=i.RGBA32UI),I===i.BYTE&&(W=i.RGBA8I),I===i.SHORT&&(W=i.RGBA16I),I===i.INT&&(W=i.RGBA32I)),x===i.RGB&&(I===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),x===i.RGBA){const ve=K?Su:_t.getTransfer(q);I===i.FLOAT&&(W=i.RGBA32F),I===i.HALF_FLOAT&&(W=i.RGBA16F),I===i.UNSIGNED_BYTE&&(W=ve===wt?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function S(A,x){let I;return A?x===null||x===br||x===Ul?I=i.DEPTH24_STENCIL8:x===mr?I=i.DEPTH32F_STENCIL8:x===Il&&(I=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===br||x===Ul?I=i.DEPTH_COMPONENT24:x===mr?I=i.DEPTH_COMPONENT32F:x===Il&&(I=i.DEPTH_COMPONENT16),I}function b(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==bn&&A.minFilter!==In?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function C(A){const x=A.target;x.removeEventListener("dispose",C),N(x),x.isVideoTexture&&u.delete(x)}function w(A){const x=A.target;x.removeEventListener("dispose",w),M(x)}function N(A){const x=n.get(A);if(x.__webglInit===void 0)return;const I=A.source,q=d.get(I);if(q){const K=q[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&v(A),Object.keys(q).length===0&&d.delete(I)}n.remove(A)}function v(A){const x=n.get(A);i.deleteTexture(x.__webglTexture);const I=A.source,q=d.get(I);delete q[x.__cacheKey],o.memory.textures--}function M(A){const x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(x.__webglFramebuffer[q]))for(let K=0;K<x.__webglFramebuffer[q].length;K++)i.deleteFramebuffer(x.__webglFramebuffer[q][K]);else i.deleteFramebuffer(x.__webglFramebuffer[q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[q])}else{if(Array.isArray(x.__webglFramebuffer))for(let q=0;q<x.__webglFramebuffer.length;q++)i.deleteFramebuffer(x.__webglFramebuffer[q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let q=0;q<x.__webglColorRenderbuffer.length;q++)x.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const I=A.textures;for(let q=0,K=I.length;q<K;q++){const W=n.get(I[q]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(I[q])}n.remove(A)}let F=0;function B(){F=0}function V(){const A=F;return A>=r.maxTextures&&Ke("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),F+=1,A}function Z(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function j(A,x){const I=n.get(A);if(A.isVideoTexture&&oe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&I.__version!==A.version){const q=A.image;if(q===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(I,A,x);return}}else A.isExternalTexture&&(I.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+x)}function G(A,x){const I=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&I.__version!==A.version){ie(I,A,x);return}else A.isExternalTexture&&(I.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+x)}function k(A,x){const I=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&I.__version!==A.version){ie(I,A,x);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+x)}function $(A,x){const I=n.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&I.__version!==A.version){se(I,A,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+x)}const fe={[$h]:i.REPEAT,[zr]:i.CLAMP_TO_EDGE,[jh]:i.MIRRORED_REPEAT},U={[bn]:i.NEAREST,[oT]:i.NEAREST_MIPMAP_NEAREST,[ac]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[bf]:i.LINEAR_MIPMAP_NEAREST,[Js]:i.LINEAR_MIPMAP_LINEAR},pe={[uT]:i.NEVER,[mT]:i.ALWAYS,[fT]:i.LESS,[Dp]:i.LEQUAL,[hT]:i.EQUAL,[Lp]:i.GEQUAL,[dT]:i.GREATER,[pT]:i.NOTEQUAL};function Ne(A,x){if(x.type===mr&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===In||x.magFilter===bf||x.magFilter===ac||x.magFilter===Js||x.minFilter===In||x.minFilter===bf||x.minFilter===ac||x.minFilter===Js)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,fe[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,fe[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,fe[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,U[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,U[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,pe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===bn||x.minFilter!==ac&&x.minFilter!==Js||x.type===mr&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const I=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ve(A,x){let I=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",C));const q=x.source;let K=d.get(q);K===void 0&&(K={},d.set(q,K));const W=Z(x);if(W!==A.__cacheKey){K[W]===void 0&&(K[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,I=!0),K[W].usedTimes++;const ve=K[A.__cacheKey];ve!==void 0&&(K[A.__cacheKey].usedTimes--,ve.usedTimes===0&&v(x)),A.__cacheKey=W,A.__webglTexture=K[W].texture}return I}function qe(A,x,I){return Math.floor(Math.floor(A/I)/x)}function Je(A,x,I,q){const W=A.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,I,q,x.data);else{W.sort((de,_e)=>de.start-_e.start);let ve=0;for(let de=1;de<W.length;de++){const _e=W[ve],Me=W[de],Ce=_e.start+_e.count,ge=qe(Me.start,x.width,4),Xe=qe(_e.start,x.width,4);Me.start<=Ce+1&&ge===Xe&&qe(Me.start+Me.count-1,x.width,4)===ge?_e.count=Math.max(_e.count,Me.start+Me.count-_e.start):(++ve,W[ve]=Me)}W.length=ve+1;const he=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Te=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let de=0,_e=W.length;de<_e;de++){const Me=W[de],Ce=Math.floor(Me.start/4),ge=Math.ceil(Me.count/4),Xe=Ce%x.width,O=Math.floor(Ce/x.width),be=ge,me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Xe,O,be,me,I,q,x.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,he),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function ie(A,x,I){let q=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=i.TEXTURE_3D);const K=Ve(A,x),W=x.source;t.bindTexture(q,A.__webglTexture,i.TEXTURE0+I);const ve=n.get(W);if(W.version!==ve.__version||K===!0){t.activeTexture(i.TEXTURE0+I);const he=_t.getPrimaries(_t.workingColorSpace),we=x.colorSpace===fs?null:_t.getPrimaries(x.colorSpace),Te=x.colorSpace===fs||he===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let de=_(x.image,!1,r.maxTextureSize);de=Q(x,de);const _e=s.convert(x.format,x.colorSpace),Me=s.convert(x.type);let Ce=E(x.internalFormat,_e,Me,x.colorSpace,x.isVideoTexture);Ne(q,x);let ge;const Xe=x.mipmaps,O=x.isVideoTexture!==!0,be=ve.__version===void 0||K===!0,me=W.dataReady,Ee=b(x,de);if(x.isDepthTexture)Ce=S(x.format===Qs,x.type),be&&(O?t.texStorage2D(i.TEXTURE_2D,1,Ce,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Ce,de.width,de.height,0,_e,Me,null));else if(x.isDataTexture)if(Xe.length>0){O&&be&&t.texStorage2D(i.TEXTURE_2D,Ee,Ce,Xe[0].width,Xe[0].height);for(let ue=0,le=Xe.length;ue<le;ue++)ge=Xe[ue],O?me&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ge.width,ge.height,_e,Me,ge.data):t.texImage2D(i.TEXTURE_2D,ue,Ce,ge.width,ge.height,0,_e,Me,ge.data);x.generateMipmaps=!1}else O?(be&&t.texStorage2D(i.TEXTURE_2D,Ee,Ce,de.width,de.height),me&&Je(x,de,_e,Me)):t.texImage2D(i.TEXTURE_2D,0,Ce,de.width,de.height,0,_e,Me,de.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){O&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Ce,Xe[0].width,Xe[0].height,de.depth);for(let ue=0,le=Xe.length;ue<le;ue++)if(ge=Xe[ue],x.format!==er)if(_e!==null)if(O){if(me)if(x.layerUpdates.size>0){const Se=E_(ge.width,ge.height,x.format,x.type);for(const He of x.layerUpdates){const xt=ge.data.subarray(He*Se/ge.data.BYTES_PER_ELEMENT,(He+1)*Se/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,He,ge.width,ge.height,1,_e,xt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ge.width,ge.height,de.depth,_e,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,Ce,ge.width,ge.height,de.depth,0,ge.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ge.width,ge.height,de.depth,_e,Me,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,Ce,ge.width,ge.height,de.depth,0,_e,Me,ge.data)}else{O&&be&&t.texStorage2D(i.TEXTURE_2D,Ee,Ce,Xe[0].width,Xe[0].height);for(let ue=0,le=Xe.length;ue<le;ue++)ge=Xe[ue],x.format!==er?_e!==null?O?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,ge.width,ge.height,_e,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,Ce,ge.width,ge.height,0,ge.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?me&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ge.width,ge.height,_e,Me,ge.data):t.texImage2D(i.TEXTURE_2D,ue,Ce,ge.width,ge.height,0,_e,Me,ge.data)}else if(x.isDataArrayTexture)if(O){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Ce,de.width,de.height,de.depth),me)if(x.layerUpdates.size>0){const ue=E_(de.width,de.height,x.format,x.type);for(const le of x.layerUpdates){const Se=de.data.subarray(le*ue/de.data.BYTES_PER_ELEMENT,(le+1)*ue/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,de.width,de.height,1,_e,Me,Se)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,_e,Me,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,de.width,de.height,de.depth,0,_e,Me,de.data);else if(x.isData3DTexture)O?(be&&t.texStorage3D(i.TEXTURE_3D,Ee,Ce,de.width,de.height,de.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,_e,Me,de.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,de.width,de.height,de.depth,0,_e,Me,de.data);else if(x.isFramebufferTexture){if(be)if(O)t.texStorage2D(i.TEXTURE_2D,Ee,Ce,de.width,de.height);else{let ue=de.width,le=de.height;for(let Se=0;Se<Ee;Se++)t.texImage2D(i.TEXTURE_2D,Se,Ce,ue,le,0,_e,Me,null),ue>>=1,le>>=1}}else if(Xe.length>0){if(O&&be){const ue=ae(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Ee,Ce,ue.width,ue.height)}for(let ue=0,le=Xe.length;ue<le;ue++)ge=Xe[ue],O?me&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,_e,Me,ge):t.texImage2D(i.TEXTURE_2D,ue,Ce,_e,Me,ge);x.generateMipmaps=!1}else if(O){if(be){const ue=ae(de);t.texStorage2D(i.TEXTURE_2D,Ee,Ce,ue.width,ue.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Me,de)}else t.texImage2D(i.TEXTURE_2D,0,Ce,_e,Me,de);m(x)&&p(q),ve.__version=W.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function se(A,x,I){if(x.image.length!==6)return;const q=Ve(A,x),K=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+I);const W=n.get(K);if(K.version!==W.__version||q===!0){t.activeTexture(i.TEXTURE0+I);const ve=_t.getPrimaries(_t.workingColorSpace),he=x.colorSpace===fs?null:_t.getPrimaries(x.colorSpace),we=x.colorSpace===fs||ve===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Te=x.isCompressedTexture||x.image[0].isCompressedTexture,de=x.image[0]&&x.image[0].isDataTexture,_e=[];for(let le=0;le<6;le++)!Te&&!de?_e[le]=_(x.image[le],!0,r.maxCubemapSize):_e[le]=de?x.image[le].image:x.image[le],_e[le]=Q(x,_e[le]);const Me=_e[0],Ce=s.convert(x.format,x.colorSpace),ge=s.convert(x.type),Xe=E(x.internalFormat,Ce,ge,x.colorSpace),O=x.isVideoTexture!==!0,be=W.__version===void 0||q===!0,me=K.dataReady;let Ee=b(x,Me);Ne(i.TEXTURE_CUBE_MAP,x);let ue;if(Te){O&&be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Xe,Me.width,Me.height);for(let le=0;le<6;le++){ue=_e[le].mipmaps;for(let Se=0;Se<ue.length;Se++){const He=ue[Se];x.format!==er?Ce!==null?O?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se,0,0,He.width,He.height,Ce,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se,Xe,He.width,He.height,0,He.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se,0,0,He.width,He.height,Ce,ge,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se,Xe,He.width,He.height,0,Ce,ge,He.data)}}}else{if(ue=x.mipmaps,O&&be){ue.length>0&&Ee++;const le=ae(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Xe,le.width,le.height)}for(let le=0;le<6;le++)if(de){O?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,_e[le].width,_e[le].height,Ce,ge,_e[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Xe,_e[le].width,_e[le].height,0,Ce,ge,_e[le].data);for(let Se=0;Se<ue.length;Se++){const xt=ue[Se].image[le].image;O?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se+1,0,0,xt.width,xt.height,Ce,ge,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se+1,Xe,xt.width,xt.height,0,Ce,ge,xt.data)}}else{O?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ce,ge,_e[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Xe,Ce,ge,_e[le]);for(let Se=0;Se<ue.length;Se++){const He=ue[Se];O?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se+1,0,0,Ce,ge,He.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se+1,Xe,Ce,ge,He.image[le])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),W.__version=K.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ye(A,x,I,q,K,W){const ve=s.convert(I.format,I.colorSpace),he=s.convert(I.type),we=E(I.internalFormat,ve,he,I.colorSpace),Te=n.get(x),de=n.get(I);if(de.__renderTarget=x,!Te.__hasExternalTextures){const _e=Math.max(1,x.width>>W),Me=Math.max(1,x.height>>W);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,W,we,_e,Me,x.depth,0,ve,he,null):t.texImage2D(K,W,we,_e,Me,0,ve,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ce(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,K,de.__webglTexture,0,R(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,K,de.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(A,x,I){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){const q=x.depthTexture,K=q&&q.isDepthTexture?q.type:null,W=S(x.stencilBuffer,K),ve=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,R(x),W,x.width,x.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,R(x),W,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,W,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,A)}else{const q=x.textures;for(let K=0;K<q.length;K++){const W=q[K],ve=s.convert(W.format,W.colorSpace),he=s.convert(W.type),we=E(W.internalFormat,ve,he,W.colorSpace);ce(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,R(x),we,x.width,x.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,R(x),we,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,we,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(A,x,I){const q=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(x.depthTexture);if(K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q){if(K.__webglInit===void 0&&(K.__webglInit=!0,x.depthTexture.addEventListener("dispose",C)),K.__webglTexture===void 0){K.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,x.depthTexture);const Te=s.convert(x.depthTexture.format),de=s.convert(x.depthTexture.type);let _e;x.depthTexture.format===Zr?_e=i.DEPTH_COMPONENT24:x.depthTexture.format===Qs&&(_e=i.DEPTH24_STENCIL8);for(let Me=0;Me<6;Me++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,_e,x.width,x.height,0,Te,de,null)}}else j(x.depthTexture,0);const W=K.__webglTexture,ve=R(x),he=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,we=x.depthTexture.format===Qs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Zr)ce(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,he,W,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,we,he,W,0);else if(x.depthTexture.format===Qs)ce(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,he,W,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,we,he,W,0);else throw new Error("Unknown depthTexture format")}function Ye(A){const x=n.get(A),I=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const q=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){const K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=q}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(I)for(let q=0;q<6;q++)Re(x.__webglFramebuffer[q],A,q);else{const q=A.texture.mipmaps;q&&q.length>0?Re(x.__webglFramebuffer[0],A,0):Re(x.__webglFramebuffer,A,0)}else if(I){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=i.createRenderbuffer(),Oe(x.__webglDepthbuffer[q],A,!1);else{const K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,W)}}else{const q=A.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Oe(x.__webglDepthbuffer,A,!1);else{const K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function P(A,x,I){const q=n.get(A);x!==void 0&&ye(q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&Ye(A)}function L(A){const x=A.texture,I=n.get(A),q=n.get(x);A.addEventListener("dispose",w);const K=A.textures,W=A.isWebGLCubeRenderTarget===!0,ve=K.length>1;if(ve||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=x.version,o.memory.textures++),W){I.__webglFramebuffer=[];for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0){I.__webglFramebuffer[he]=[];for(let we=0;we<x.mipmaps.length;we++)I.__webglFramebuffer[he][we]=i.createFramebuffer()}else I.__webglFramebuffer[he]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){I.__webglFramebuffer=[];for(let he=0;he<x.mipmaps.length;he++)I.__webglFramebuffer[he]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(ve)for(let he=0,we=K.length;he<we;he++){const Te=n.get(K[he]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ce(A)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let he=0;he<K.length;he++){const we=K[he];I.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[he]);const Te=s.convert(we.format,we.colorSpace),de=s.convert(we.type),_e=E(we.internalFormat,Te,de,we.colorSpace,A.isXRRenderTarget===!0),Me=R(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,_e,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,I.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(I.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,x);for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0)for(let we=0;we<x.mipmaps.length;we++)ye(I.__webglFramebuffer[he][we],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,we);else ye(I.__webglFramebuffer[he],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(x)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let he=0,we=K.length;he<we;he++){const Te=K[he],de=n.get(Te);let _e=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_e=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,de.__webglTexture),Ne(_e,Te),ye(I.__webglFramebuffer,A,Te,i.COLOR_ATTACHMENT0+he,_e,0),m(Te)&&p(_e)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(he=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,q.__webglTexture),Ne(he,x),x.mipmaps&&x.mipmaps.length>0)for(let we=0;we<x.mipmaps.length;we++)ye(I.__webglFramebuffer[we],A,x,i.COLOR_ATTACHMENT0,he,we);else ye(I.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,he,0);m(x)&&p(he),t.unbindTexture()}A.depthBuffer&&Ye(A)}function H(A){const x=A.textures;for(let I=0,q=x.length;I<q;I++){const K=x[I];if(m(K)){const W=y(A),ve=n.get(K).__webglTexture;t.bindTexture(W,ve),p(W),t.unbindTexture()}}}const ne=[],J=[];function D(A){if(A.samples>0){if(ce(A)===!1){const x=A.textures,I=A.width,q=A.height;let K=i.COLOR_BUFFER_BIT;const W=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(A),he=x.length>1;if(he)for(let Te=0;Te<x.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);const we=A.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Te=0;Te<x.length;Te++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Te]);const de=n.get(x[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,I,q,0,0,I,q,K,i.NEAREST),l===!0&&(ne.length=0,J.length=0,ne.push(i.COLOR_ATTACHMENT0+Te),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ne.push(W),J.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Te=0;Te<x.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Te]);const de=n.get(x[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function R(A){return Math.min(r.maxSamples,A.samples)}function ce(A){const x=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function oe(A){const x=o.render.frame;u.get(A)!==x&&(u.set(A,x),A.update())}function Q(A,x){const I=A.colorSpace,q=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||I!==ba&&I!==fs&&(_t.getTransfer(I)===wt?(q!==er||K!==ki)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",I)),x}function ae(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=B,this.setTexture2D=j,this.setTexture2DArray=G,this.setTexture3D=k,this.setTextureCube=$,this.rebindTextures=P,this.setupRenderTarget=L,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=D,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ce,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function WR(i,e){function t(n,r=fs){let s;const o=_t.getTransfer(r);if(n===ki)return i.UNSIGNED_BYTE;if(n===Ap)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wp)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ox)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bx)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nx)return i.BYTE;if(n===Fx)return i.SHORT;if(n===Il)return i.UNSIGNED_SHORT;if(n===Tp)return i.INT;if(n===br)return i.UNSIGNED_INT;if(n===mr)return i.FLOAT;if(n===Kr)return i.HALF_FLOAT;if(n===kx)return i.ALPHA;if(n===zx)return i.RGB;if(n===er)return i.RGBA;if(n===Zr)return i.DEPTH_COMPONENT;if(n===Qs)return i.DEPTH_STENCIL;if(n===Vx)return i.RED;if(n===Cp)return i.RED_INTEGER;if(n===Ma)return i.RG;if(n===Rp)return i.RG_INTEGER;if(n===Pp)return i.RGBA_INTEGER;if(n===Kc||n===Zc||n===Jc||n===Qc)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Kc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Kc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kh||n===Zh||n===Jh||n===Qh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Kh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ed||n===td||n===nd||n===id||n===rd||n===sd||n===od)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ed||n===td)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===nd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===id)return s.COMPRESSED_R11_EAC;if(n===rd)return s.COMPRESSED_SIGNED_R11_EAC;if(n===sd)return s.COMPRESSED_RG11_EAC;if(n===od)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ad||n===ld||n===cd||n===ud||n===fd||n===hd||n===dd||n===pd||n===md||n===_d||n===gd||n===xd||n===vd||n===Sd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ad)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ld)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ud)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===md)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_d)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yd||n===Md||n===bd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===yd)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Md)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ed||n===Td||n===Ad||n===wd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ed)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Td)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ad)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ul?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const XR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class qR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new iv(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Er({vertexShader:XR,fragmentShader:YR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ir(new Xu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $R extends go{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,g=null;const _=typeof XRWebGLBinding<"u",m=new qR,p={},y=t.getContextAttributes();let E=null,S=null;const b=[],C=[],w=new Ze;let N=null;const v=new Bi;v.viewport=new Qt;const M=new Bi;M.viewport=new Qt;const F=[v,M],B=new i1;let V=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let se=b[ie];return se===void 0&&(se=new Xf,b[ie]=se),se.getTargetRaySpace()},this.getControllerGrip=function(ie){let se=b[ie];return se===void 0&&(se=new Xf,b[ie]=se),se.getGripSpace()},this.getHand=function(ie){let se=b[ie];return se===void 0&&(se=new Xf,b[ie]=se),se.getHandSpace()};function j(ie){const se=C.indexOf(ie.inputSource);if(se===-1)return;const ye=b[se];ye!==void 0&&(ye.update(ie.inputSource,ie.frame,c||o),ye.dispatchEvent({type:ie.type,data:ie.inputSource}))}function G(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",k);for(let ie=0;ie<b.length;ie++){const se=C[ie];se!==null&&(C[ie]=null,b[ie].disconnect(se))}V=null,Z=null,m.reset();for(const ie in p)delete p[ie];e.setRenderTarget(E),h=null,d=null,f=null,r=null,S=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){s=ie,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",G),r.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Oe=null,Re=null;y.depth&&(Re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=y.stencil?Qs:Zr,Oe=y.stencil?Ul:br);const Ye={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Ye),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Sr(d.textureWidth,d.textureHeight,{format:er,type:ki,depthTexture:new Fl(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new Sr(h.framebufferWidth,h.framebufferHeight,{format:er,type:ki,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Je.setContext(r),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(ie){for(let se=0;se<ie.removed.length;se++){const ye=ie.removed[se],Oe=C.indexOf(ye);Oe>=0&&(C[Oe]=null,b[Oe].disconnect(ye))}for(let se=0;se<ie.added.length;se++){const ye=ie.added[se];let Oe=C.indexOf(ye);if(Oe===-1){for(let Ye=0;Ye<b.length;Ye++)if(Ye>=C.length){C.push(ye),Oe=Ye;break}else if(C[Ye]===null){C[Ye]=ye,Oe=Ye;break}if(Oe===-1)break}const Re=b[Oe];Re&&Re.connect(ye)}}const $=new X,fe=new X;function U(ie,se,ye){$.setFromMatrixPosition(se.matrixWorld),fe.setFromMatrixPosition(ye.matrixWorld);const Oe=$.distanceTo(fe),Re=se.projectionMatrix.elements,Ye=ye.projectionMatrix.elements,P=Re[14]/(Re[10]-1),L=Re[14]/(Re[10]+1),H=(Re[9]+1)/Re[5],ne=(Re[9]-1)/Re[5],J=(Re[8]-1)/Re[0],D=(Ye[8]+1)/Ye[0],R=P*J,ce=P*D,oe=Oe/(-J+D),Q=oe*-J;if(se.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Q),ie.translateZ(oe),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Re[10]===-1)ie.projectionMatrix.copy(se.projectionMatrix),ie.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const ae=P+oe,A=L+oe,x=R-Q,I=ce+(Oe-Q),q=H*L/A*ae,K=ne*L/A*ae;ie.projectionMatrix.makePerspective(x,I,q,K,ae,A),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function pe(ie,se){se===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(se.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let se=ie.near,ye=ie.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),B.near=M.near=v.near=se,B.far=M.far=v.far=ye,(V!==B.near||Z!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),V=B.near,Z=B.far),B.layers.mask=ie.layers.mask|6,v.layers.mask=B.layers.mask&3,M.layers.mask=B.layers.mask&5;const Oe=ie.parent,Re=B.cameras;pe(B,Oe);for(let Ye=0;Ye<Re.length;Ye++)pe(Re[Ye],Oe);Re.length===2?U(B,v,M):B.projectionMatrix.copy(v.projectionMatrix),Ne(ie,B,Oe)};function Ne(ie,se,ye){ye===null?ie.matrix.copy(se.matrixWorld):(ie.matrix.copy(ye.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(se.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(se.projectionMatrix),ie.projectionMatrixInverse.copy(se.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Rd*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(ie){l=ie,d!==null&&(d.fixedFoveation=ie),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(ie){return p[ie]};let Ve=null;function qe(ie,se){if(u=se.getViewerPose(c||o),g=se,u!==null){const ye=u.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let Oe=!1;ye.length!==B.cameras.length&&(B.cameras.length=0,Oe=!0);for(let L=0;L<ye.length;L++){const H=ye[L];let ne=null;if(h!==null)ne=h.getViewport(H);else{const D=f.getViewSubImage(d,H);ne=D.viewport,L===0&&(e.setRenderTargetTextures(S,D.colorTexture,D.depthStencilTexture),e.setRenderTarget(S))}let J=F[L];J===void 0&&(J=new Bi,J.layers.enable(L),J.viewport=new Qt,F[L]=J),J.matrix.fromArray(H.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(H.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ne.x,ne.y,ne.width,ne.height),L===0&&(B.matrix.copy(J.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Oe===!0&&B.cameras.push(J)}const Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const L=f.getDepthInformation(ye[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(Re&&Re.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let L=0;L<ye.length;L++){const H=ye[L].camera;if(H){let ne=p[H];ne||(ne=new iv,p[H]=ne);const J=f.getCameraImage(H);ne.sourceTexture=J}}}}for(let ye=0;ye<b.length;ye++){const Oe=C[ye],Re=b[ye];Oe!==null&&Re!==void 0&&Re.update(Oe,se,c||o)}Ve&&Ve(ie,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}const Je=new sv;Je.setAnimationLoop(qe),this.setAnimationLoop=function(ie){Ve=ie},this.dispose=function(){}}}const Gs=new Jr,jR=new Yt;function KR(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,$x(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,E,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,S)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===fi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===fi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),E=y.envMap,S=y.envMapRotation;E&&(m.envMap.value=E,Gs.copy(S),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),m.envMapRotation.value.setFromMatrix4(jR.makeRotationFromEuler(Gs)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ZR(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,E){const S=E.program;n.uniformBlockBinding(y,S)}function c(y,E){let S=r[y.id];S===void 0&&(g(y),S=u(y),r[y.id]=S,y.addEventListener("dispose",m));const b=E.program;n.updateUBOMapping(y,b);const C=e.render.frame;s[y.id]!==C&&(d(y),s[y.id]=C)}function u(y){const E=f();y.__bindingPointIndex=E;const S=i.createBuffer(),b=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return mt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const E=r[y.id],S=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let C=0,w=S.length;C<w;C++){const N=Array.isArray(S[C])?S[C]:[S[C]];for(let v=0,M=N.length;v<M;v++){const F=N[v];if(h(F,C,v,b)===!0){const B=F.__offset,V=Array.isArray(F.value)?F.value:[F.value];let Z=0;for(let j=0;j<V.length;j++){const G=V[j],k=_(G);typeof G=="number"||typeof G=="boolean"?(F.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,B+Z,F.__data)):G.isMatrix3?(F.__data[0]=G.elements[0],F.__data[1]=G.elements[1],F.__data[2]=G.elements[2],F.__data[3]=0,F.__data[4]=G.elements[3],F.__data[5]=G.elements[4],F.__data[6]=G.elements[5],F.__data[7]=0,F.__data[8]=G.elements[6],F.__data[9]=G.elements[7],F.__data[10]=G.elements[8],F.__data[11]=0):(G.toArray(F.__data,Z),Z+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,S,b){const C=y.value,w=E+"_"+S;if(b[w]===void 0)return typeof C=="number"||typeof C=="boolean"?b[w]=C:b[w]=C.clone(),!0;{const N=b[w];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return b[w]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function g(y){const E=y.uniforms;let S=0;const b=16;for(let w=0,N=E.length;w<N;w++){const v=Array.isArray(E[w])?E[w]:[E[w]];for(let M=0,F=v.length;M<F;M++){const B=v[M],V=Array.isArray(B.value)?B.value:[B.value];for(let Z=0,j=V.length;Z<j;Z++){const G=V[Z],k=_(G),$=S%b,fe=$%k.boundary,U=$+fe;S+=fe,U!==0&&b-U<k.storage&&(S+=b-U),B.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=S,S+=k.storage}}}const C=S%b;return C>0&&(S+=b-C),y.__size=S,y.__cache={},this}function _(y){const E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ke("WebGLRenderer: Unsupported uniform value type.",y),E}function m(y){const E=y.target;E.removeEventListener("dispose",m);const S=o.indexOf(E.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function p(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}const JR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let sr=null;function QR(){return sr===null&&(sr=new YT(JR,16,16,Ma,Kr),sr.name="DFG_LUT",sr.minFilter=In,sr.magFilter=In,sr.wrapS=zr,sr.wrapT=zr,sr.generateMipmaps=!1,sr.needsUpdate=!0),sr}class eP{constructor(e={}){const{canvas:t=_T(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=ki}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const _=h,m=new Set([Pp,Rp,Cp]),p=new Set([ki,br,Il,Ul,Ap,wp]),y=new Uint32Array(4),E=new Int32Array(4);let S=null,b=null;const C=[],w=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let M=!1;this._outputColorSpace=Ni;let F=0,B=0,V=null,Z=-1,j=null;const G=new Qt,k=new Qt;let $=null;const fe=new yt(0);let U=0,pe=t.width,Ne=t.height,Ve=1,qe=null,Je=null;const ie=new Qt(0,0,pe,Ne),se=new Qt(0,0,pe,Ne);let ye=!1;const Oe=new ev;let Re=!1,Ye=!1;const P=new Yt,L=new X,H=new Qt,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function D(){return V===null?Ve:1}let R=n;function ce(T,z){return t.getContext(T,z)}try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ep}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",xt,!1),t.addEventListener("webglcontextcreationerror",Le,!1),R===null){const z="webgl2";if(R=ce(z,T),R===null)throw ce(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw mt("WebGLRenderer: "+T.message),T}let oe,Q,ae,A,x,I,q,K,W,ve,he,we,Te,de,_e,Me,Ce,ge,Xe,O,be,me,Ee,ue;function le(){oe=new Qw(R),oe.init(),me=new WR(R,oe),Q=new Ww(R,oe,e,me),ae=new HR(R,oe),Q.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),A=new nC(R),x=new wR,I=new GR(R,oe,ae,x,Q,me,A),q=new Yw(v),K=new Jw(v),W=new o1(R),Ee=new Hw(R,W),ve=new eC(R,W,A,Ee),he=new rC(R,ve,W,A),Xe=new iC(R,Q,I),Me=new Xw(x),we=new AR(v,q,K,oe,Q,Ee,Me),Te=new KR(v,x),de=new RR,_e=new NR(oe),ge=new Vw(v,q,K,ae,he,g,l),Ce=new zR(v,he,Q),ue=new ZR(R,A,Q,ae),O=new Gw(R,oe,A),be=new tC(R,oe,A),A.programs=we.programs,v.capabilities=Q,v.extensions=oe,v.properties=x,v.renderLists=de,v.shadowMap=Ce,v.state=ae,v.info=A}le(),_!==ki&&(N=new oC(_,t.width,t.height,r,s));const Se=new $R(v,R);this.xr=Se,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const T=oe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=oe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Ve},this.setPixelRatio=function(T){T!==void 0&&(Ve=T,this.setSize(pe,Ne,!1))},this.getSize=function(T){return T.set(pe,Ne)},this.setSize=function(T,z,te=!0){if(Se.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=T,Ne=z,t.width=Math.floor(T*Ve),t.height=Math.floor(z*Ve),te===!0&&(t.style.width=T+"px",t.style.height=z+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(pe*Ve,Ne*Ve).floor()},this.setDrawingBufferSize=function(T,z,te){pe=T,Ne=z,Ve=te,t.width=Math.floor(T*te),t.height=Math.floor(z*te),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(_===ki){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(G)},this.getViewport=function(T){return T.copy(ie)},this.setViewport=function(T,z,te,ee){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,z,te,ee),ae.viewport(G.copy(ie).multiplyScalar(Ve).round())},this.getScissor=function(T){return T.copy(se)},this.setScissor=function(T,z,te,ee){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,z,te,ee),ae.scissor(k.copy(se).multiplyScalar(Ve).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(T){ae.setScissorTest(ye=T)},this.setOpaqueSort=function(T){qe=T},this.setTransparentSort=function(T){Je=T},this.getClearColor=function(T){return T.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,te=!0){let ee=0;if(T){let Y=!1;if(V!==null){const xe=V.texture.format;Y=m.has(xe)}if(Y){const xe=V.texture.type,Ie=p.has(xe),Ae=ge.getClearColor(),Ue=ge.getClearAlpha(),ke=Ae.r,$e=Ae.g,Ge=Ae.b;Ie?(y[0]=ke,y[1]=$e,y[2]=Ge,y[3]=Ue,R.clearBufferuiv(R.COLOR,0,y)):(E[0]=ke,E[1]=$e,E[2]=Ge,E[3]=Ue,R.clearBufferiv(R.COLOR,0,E))}else ee|=R.COLOR_BUFFER_BIT}z&&(ee|=R.DEPTH_BUFFER_BIT),te&&(ee|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ge.dispose(),de.dispose(),_e.dispose(),x.dispose(),q.dispose(),K.dispose(),he.dispose(),Ee.dispose(),ue.dispose(),we.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Zt),Se.removeEventListener("sessionend",ct),Tt.stop()};function He(T){T.preventDefault(),bu("WebGLRenderer: Context Lost."),M=!0}function xt(){bu("WebGLRenderer: Context Restored."),M=!1;const T=A.autoReset,z=Ce.enabled,te=Ce.autoUpdate,ee=Ce.needsUpdate,Y=Ce.type;le(),A.autoReset=T,Ce.enabled=z,Ce.autoUpdate=te,Ce.needsUpdate=ee,Ce.type=Y}function Le(T){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Be(T){const z=T.target;z.removeEventListener("dispose",Be),rt(z)}function rt(T){Pe(T),x.remove(T)}function Pe(T){const z=x.get(T).programs;z!==void 0&&(z.forEach(function(te){we.releaseProgram(te)}),T.isShaderMaterial&&we.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,te,ee,Y,xe){z===null&&(z=ne);const Ie=Y.isMesh&&Y.matrixWorld.determinant()<0,Ae=an(T,z,te,ee,Y);ae.setMaterial(ee,Ie);let Ue=te.index,ke=1;if(ee.wireframe===!0){if(Ue=ve.getWireframeAttribute(te),Ue===void 0)return;ke=2}const $e=te.drawRange,Ge=te.attributes.position;let ut=$e.start*ke,Rt=($e.start+$e.count)*ke;xe!==null&&(ut=Math.max(ut,xe.start*ke),Rt=Math.min(Rt,(xe.start+xe.count)*ke)),Ue!==null?(ut=Math.max(ut,0),Rt=Math.min(Rt,Ue.count)):Ge!=null&&(ut=Math.max(ut,0),Rt=Math.min(Rt,Ge.count));const qt=Rt-ut;if(qt<0||qt===1/0)return;Ee.setup(Y,ee,Ae,te,Ue);let $t,It=O;if(Ue!==null&&($t=W.get(Ue),It=be,It.setIndex($t)),Y.isMesh)ee.wireframe===!0?(ae.setLineWidth(ee.wireframeLinewidth*D()),It.setMode(R.LINES)):It.setMode(R.TRIANGLES);else if(Y.isLine){let We=ee.linewidth;We===void 0&&(We=1),ae.setLineWidth(We*D()),Y.isLineSegments?It.setMode(R.LINES):Y.isLineLoop?It.setMode(R.LINE_LOOP):It.setMode(R.LINE_STRIP)}else Y.isPoints?It.setMode(R.POINTS):Y.isSprite&&It.setMode(R.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Nl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))It.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const We=Y._multiDrawStarts,At=Y._multiDrawCounts,St=Y._multiDrawCount,pi=Ue?W.get(Ue).bytesPerElement:1,So=x.get(ee).currentProgram.getUniforms();for(let mi=0;mi<St;mi++)So.setValue(R,"_gl_DrawID",mi),It.render(We[mi]/pi,At[mi])}else if(Y.isInstancedMesh)It.renderInstances(ut,qt,Y.count);else if(te.isInstancedBufferGeometry){const We=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,At=Math.min(te.instanceCount,We);It.renderInstances(ut,qt,At)}else It.render(ut,qt)};function je(T,z,te){T.transparent===!0&&T.side===Br&&T.forceSinglePass===!1?(T.side=fi,T.needsUpdate=!0,Ct(T,z,te),T.side=Ps,T.needsUpdate=!0,Ct(T,z,te),T.side=Br):Ct(T,z,te)}this.compile=function(T,z,te=null){te===null&&(te=T),b=_e.get(te),b.init(z),w.push(b),te.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),T!==te&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights();const ee=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const xe=Y.material;if(xe)if(Array.isArray(xe))for(let Ie=0;Ie<xe.length;Ie++){const Ae=xe[Ie];je(Ae,te,Y),ee.add(Ae)}else je(xe,te,Y),ee.add(xe)}),b=w.pop(),ee},this.compileAsync=function(T,z,te=null){const ee=this.compile(T,z,te);return new Promise(Y=>{function xe(){if(ee.forEach(function(Ie){x.get(Ie).currentProgram.isReady()&&ee.delete(Ie)}),ee.size===0){Y(T);return}setTimeout(xe,10)}oe.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let ze=null;function Qe(T){ze&&ze(T)}function Zt(){Tt.stop()}function ct(){Tt.start()}const Tt=new sv;Tt.setAnimationLoop(Qe),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(T){ze=T,Se.setAnimationLoop(T),T===null?Tt.stop():Tt.start()},Se.addEventListener("sessionstart",Zt),Se.addEventListener("sessionend",ct),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;const te=Se.enabled===!0&&Se.isPresenting===!0,ee=N!==null&&(V===null||te)&&N.begin(v,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(z),z=Se.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,z,V),b=_e.get(T,w.length),b.init(z),w.push(b),P.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Oe.setFromProjectionMatrix(P,_r,z.reversedDepth),Ye=this.localClippingEnabled,Re=Me.init(this.clippingPlanes,Ye),S=de.get(T,C.length),S.init(),C.push(S),Se.enabled===!0&&Se.isPresenting===!0){const Ie=v.xr.getDepthSensingMesh();Ie!==null&&tn(Ie,z,-1/0,v.sortObjects)}tn(T,z,0,v.sortObjects),S.finish(),v.sortObjects===!0&&S.sort(qe,Je),J=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,J&&ge.addToRenderList(S,T),this.info.render.frame++,Re===!0&&Me.beginShadows();const Y=b.state.shadowsArray;if(Ce.render(Y,T,z),Re===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ee&&N.hasRenderPass())===!1){const Ie=S.opaque,Ae=S.transmissive;if(b.setupLights(),z.isArrayCamera){const Ue=z.cameras;if(Ae.length>0)for(let ke=0,$e=Ue.length;ke<$e;ke++){const Ge=Ue[ke];Lt(Ie,Ae,T,Ge)}J&&ge.render(T);for(let ke=0,$e=Ue.length;ke<$e;ke++){const Ge=Ue[ke];zt(S,T,Ge,Ge.viewport)}}else Ae.length>0&&Lt(Ie,Ae,T,z),J&&ge.render(T),zt(S,T,z)}V!==null&&B===0&&(I.updateMultisampleRenderTarget(V),I.updateRenderTargetMipmap(V)),ee&&N.end(v),T.isScene===!0&&T.onAfterRender(v,T,z),Ee.resetDefaultState(),Z=-1,j=null,w.pop(),w.length>0?(b=w[w.length-1],Re===!0&&Me.setGlobalState(v.clippingPlanes,b.state.camera)):b=null,C.pop(),C.length>0?S=C[C.length-1]:S=null};function tn(T,z,te,ee){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)te=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Oe.intersectsSprite(T)){ee&&H.setFromMatrixPosition(T.matrixWorld).applyMatrix4(P);const Ie=he.update(T),Ae=T.material;Ae.visible&&S.push(T,Ie,Ae,te,H.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Oe.intersectsObject(T))){const Ie=he.update(T),Ae=T.material;if(ee&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),H.copy(T.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),H.copy(Ie.boundingSphere.center)),H.applyMatrix4(T.matrixWorld).applyMatrix4(P)),Array.isArray(Ae)){const Ue=Ie.groups;for(let ke=0,$e=Ue.length;ke<$e;ke++){const Ge=Ue[ke],ut=Ae[Ge.materialIndex];ut&&ut.visible&&S.push(T,Ie,ut,te,H.z,Ge)}}else Ae.visible&&S.push(T,Ie,Ae,te,H.z,null)}}const xe=T.children;for(let Ie=0,Ae=xe.length;Ie<Ae;Ie++)tn(xe[Ie],z,te,ee)}function zt(T,z,te,ee){const{opaque:Y,transmissive:xe,transparent:Ie}=T;b.setupLightsView(te),Re===!0&&Me.setGlobalState(v.clippingPlanes,te),ee&&ae.viewport(G.copy(ee)),Y.length>0&&vt(Y,z,te),xe.length>0&&vt(xe,z,te),Ie.length>0&&vt(Ie,z,te),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Lt(T,z,te,ee){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ee.id]===void 0){const ut=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ee.id]=new Sr(1,1,{generateMipmaps:!0,type:ut?Kr:ki,minFilter:Js,samples:Q.samples,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace})}const xe=b.state.transmissionRenderTarget[ee.id],Ie=ee.viewport||G;xe.setSize(Ie.z*v.transmissionResolutionScale,Ie.w*v.transmissionResolutionScale);const Ae=v.getRenderTarget(),Ue=v.getActiveCubeFace(),ke=v.getActiveMipmapLevel();v.setRenderTarget(xe),v.getClearColor(fe),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),J&&ge.render(te);const $e=v.toneMapping;v.toneMapping=vr;const Ge=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),b.setupLightsView(ee),Re===!0&&Me.setGlobalState(v.clippingPlanes,ee),vt(T,te,ee),I.updateMultisampleRenderTarget(xe),I.updateRenderTargetMipmap(xe),oe.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Rt=0,qt=z.length;Rt<qt;Rt++){const $t=z[Rt],{object:It,geometry:We,material:At,group:St}=$t;if(At.side===Br&&It.layers.test(ee.layers)){const pi=At.side;At.side=fi,At.needsUpdate=!0,ei(It,te,ee,We,At,St),At.side=pi,At.needsUpdate=!0,ut=!0}}ut===!0&&(I.updateMultisampleRenderTarget(xe),I.updateRenderTargetMipmap(xe))}v.setRenderTarget(Ae,Ue,ke),v.setClearColor(fe,U),Ge!==void 0&&(ee.viewport=Ge),v.toneMapping=$e}function vt(T,z,te){const ee=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,xe=T.length;Y<xe;Y++){const Ie=T[Y],{object:Ae,geometry:Ue,group:ke}=Ie;let $e=Ie.material;$e.allowOverride===!0&&ee!==null&&($e=ee),Ae.layers.test(te.layers)&&ei(Ae,z,te,Ue,$e,ke)}}function ei(T,z,te,ee,Y,xe){T.onBeforeRender(v,z,te,ee,Y,xe),T.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(v,z,te,ee,T,xe),Y.transparent===!0&&Y.side===Br&&Y.forceSinglePass===!1?(Y.side=fi,Y.needsUpdate=!0,v.renderBufferDirect(te,z,ee,Y,T,xe),Y.side=Ps,Y.needsUpdate=!0,v.renderBufferDirect(te,z,ee,Y,T,xe),Y.side=Br):v.renderBufferDirect(te,z,ee,Y,T,xe),T.onAfterRender(v,z,te,ee,Y,xe)}function Ct(T,z,te){z.isScene!==!0&&(z=ne);const ee=x.get(T),Y=b.state.lights,xe=b.state.shadowsArray,Ie=Y.state.version,Ae=we.getParameters(T,Y.state,xe,z,te),Ue=we.getProgramCacheKey(Ae);let ke=ee.programs;ee.environment=T.isMeshStandardMaterial?z.environment:null,ee.fog=z.fog,ee.envMap=(T.isMeshStandardMaterial?K:q).get(T.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,ke===void 0&&(T.addEventListener("dispose",Be),ke=new Map,ee.programs=ke);let $e=ke.get(Ue);if($e!==void 0){if(ee.currentProgram===$e&&ee.lightsStateVersion===Ie)return di(T,Ae),$e}else Ae.uniforms=we.getUniforms(T),T.onBeforeCompile(Ae,v),$e=we.acquireProgram(Ae,Ue),ke.set(Ue,$e),ee.uniforms=Ae.uniforms;const Ge=ee.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ge.clippingPlanes=Me.uniform),di(T,Ae),ee.needsLights=_n(T),ee.lightsStateVersion=Ie,ee.needsLights&&(Ge.ambientLightColor.value=Y.state.ambient,Ge.lightProbe.value=Y.state.probe,Ge.directionalLights.value=Y.state.directional,Ge.directionalLightShadows.value=Y.state.directionalShadow,Ge.spotLights.value=Y.state.spot,Ge.spotLightShadows.value=Y.state.spotShadow,Ge.rectAreaLights.value=Y.state.rectArea,Ge.ltc_1.value=Y.state.rectAreaLTC1,Ge.ltc_2.value=Y.state.rectAreaLTC2,Ge.pointLights.value=Y.state.point,Ge.pointLightShadows.value=Y.state.pointShadow,Ge.hemisphereLights.value=Y.state.hemi,Ge.directionalShadowMap.value=Y.state.directionalShadowMap,Ge.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ge.spotShadowMap.value=Y.state.spotShadowMap,Ge.spotLightMatrix.value=Y.state.spotLightMatrix,Ge.spotLightMap.value=Y.state.spotLightMap,Ge.pointShadowMap.value=Y.state.pointShadowMap,Ge.pointShadowMatrix.value=Y.state.pointShadowMatrix),ee.currentProgram=$e,ee.uniformsList=null,$e}function Tn(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=tu.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function di(T,z){const te=x.get(T);te.outputColorSpace=z.outputColorSpace,te.batching=z.batching,te.batchingColor=z.batchingColor,te.instancing=z.instancing,te.instancingColor=z.instancingColor,te.instancingMorph=z.instancingMorph,te.skinning=z.skinning,te.morphTargets=z.morphTargets,te.morphNormals=z.morphNormals,te.morphColors=z.morphColors,te.morphTargetsCount=z.morphTargetsCount,te.numClippingPlanes=z.numClippingPlanes,te.numIntersection=z.numClipIntersection,te.vertexAlphas=z.vertexAlphas,te.vertexTangents=z.vertexTangents,te.toneMapping=z.toneMapping}function an(T,z,te,ee,Y){z.isScene!==!0&&(z=ne),I.resetTextureUnits();const xe=z.fog,Ie=ee.isMeshStandardMaterial?z.environment:null,Ae=V===null?v.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ba,Ue=(ee.isMeshStandardMaterial?K:q).get(ee.envMap||Ie),ke=ee.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,$e=!!te.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ge=!!te.morphAttributes.position,ut=!!te.morphAttributes.normal,Rt=!!te.morphAttributes.color;let qt=vr;ee.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(qt=v.toneMapping);const $t=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,It=$t!==void 0?$t.length:0,We=x.get(ee),At=b.state.lights;if(Re===!0&&(Ye===!0||T!==j)){const kn=T===j&&ee.id===Z;Me.setState(ee,T,kn)}let St=!1;ee.version===We.__version?(We.needsLights&&We.lightsStateVersion!==At.state.version||We.outputColorSpace!==Ae||Y.isBatchedMesh&&We.batching===!1||!Y.isBatchedMesh&&We.batching===!0||Y.isBatchedMesh&&We.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&We.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&We.instancing===!1||!Y.isInstancedMesh&&We.instancing===!0||Y.isSkinnedMesh&&We.skinning===!1||!Y.isSkinnedMesh&&We.skinning===!0||Y.isInstancedMesh&&We.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&We.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&We.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&We.instancingMorph===!1&&Y.morphTexture!==null||We.envMap!==Ue||ee.fog===!0&&We.fog!==xe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Me.numPlanes||We.numIntersection!==Me.numIntersection)||We.vertexAlphas!==ke||We.vertexTangents!==$e||We.morphTargets!==Ge||We.morphNormals!==ut||We.morphColors!==Rt||We.toneMapping!==qt||We.morphTargetsCount!==It)&&(St=!0):(St=!0,We.__version=ee.version);let pi=We.currentProgram;St===!0&&(pi=Ct(ee,z,Y));let So=!1,mi=!1,Aa=!1;const Ot=pi.getUniforms(),ti=We.uniforms;if(ae.useProgram(pi.program)&&(So=!0,mi=!0,Aa=!0),ee.id!==Z&&(Z=ee.id,mi=!0),So||j!==T){ae.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ot.setValue(R,"projectionMatrix",T.projectionMatrix),Ot.setValue(R,"viewMatrix",T.matrixWorldInverse);const ni=Ot.map.cameraPosition;ni!==void 0&&ni.setValue(R,L.setFromMatrixPosition(T.matrixWorld)),Q.logarithmicDepthBuffer&&Ot.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ot.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,mi=!0,Aa=!0)}if(We.needsLights&&(At.state.directionalShadowMap.length>0&&Ot.setValue(R,"directionalShadowMap",At.state.directionalShadowMap,I),At.state.spotShadowMap.length>0&&Ot.setValue(R,"spotShadowMap",At.state.spotShadowMap,I),At.state.pointShadowMap.length>0&&Ot.setValue(R,"pointShadowMap",At.state.pointShadowMap,I)),Y.isSkinnedMesh){Ot.setOptional(R,Y,"bindMatrix"),Ot.setOptional(R,Y,"bindMatrixInverse");const kn=Y.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),Ot.setValue(R,"boneTexture",kn.boneTexture,I))}Y.isBatchedMesh&&(Ot.setOptional(R,Y,"batchingTexture"),Ot.setValue(R,"batchingTexture",Y._matricesTexture,I),Ot.setOptional(R,Y,"batchingIdTexture"),Ot.setValue(R,"batchingIdTexture",Y._indirectTexture,I),Ot.setOptional(R,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ot.setValue(R,"batchingColorTexture",Y._colorsTexture,I));const Li=te.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&Xe.update(Y,te,pi),(mi||We.receiveShadow!==Y.receiveShadow)&&(We.receiveShadow=Y.receiveShadow,Ot.setValue(R,"receiveShadow",Y.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(ti.envMap.value=Ue,ti.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&z.environment!==null&&(ti.envMapIntensity.value=z.environmentIntensity),ti.dfgLUT!==void 0&&(ti.dfgLUT.value=QR()),mi&&(Ot.setValue(R,"toneMappingExposure",v.toneMappingExposure),We.needsLights&&ln(ti,Aa),xe&&ee.fog===!0&&Te.refreshFogUniforms(ti,xe),Te.refreshMaterialUniforms(ti,ee,Ve,Ne,b.state.transmissionRenderTarget[T.id]),tu.upload(R,Tn(We),ti,I)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(tu.upload(R,Tn(We),ti,I),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ot.setValue(R,"center",Y.center),Ot.setValue(R,"modelViewMatrix",Y.modelViewMatrix),Ot.setValue(R,"normalMatrix",Y.normalMatrix),Ot.setValue(R,"modelMatrix",Y.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const kn=ee.uniformsGroups;for(let ni=0,$u=kn.length;ni<$u;ni++){const Is=kn[ni];ue.update(Is,pi),ue.bind(Is,pi)}}return pi}function ln(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function _n(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,z,te){const ee=x.get(T);ee.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),x.get(T.texture).__webglTexture=z,x.get(T.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:te,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){const te=x.get(T);te.__webglFramebuffer=z,te.__useDefaultFramebuffer=z===void 0};const Tr=R.createFramebuffer();this.setRenderTarget=function(T,z=0,te=0){V=T,F=z,B=te;let ee=null,Y=!1,xe=!1;if(T){const Ae=x.get(T);if(Ae.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(R.FRAMEBUFFER,Ae.__webglFramebuffer),G.copy(T.viewport),k.copy(T.scissor),$=T.scissorTest,ae.viewport(G),ae.scissor(k),ae.setScissorTest($),Z=-1;return}else if(Ae.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(Ae.__hasExternalTextures)I.rebindTextures(T,x.get(T.texture).__webglTexture,x.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const $e=T.depthTexture;if(Ae.__boundDepthTexture!==$e){if($e!==null&&x.has($e)&&(T.width!==$e.image.width||T.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}const Ue=T.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(xe=!0);const ke=x.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ke[z])?ee=ke[z][te]:ee=ke[z],Y=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?ee=x.get(T).__webglMultisampledFramebuffer:Array.isArray(ke)?ee=ke[te]:ee=ke,G.copy(T.viewport),k.copy(T.scissor),$=T.scissorTest}else G.copy(ie).multiplyScalar(Ve).floor(),k.copy(se).multiplyScalar(Ve).floor(),$=ye;if(te!==0&&(ee=Tr),ae.bindFramebuffer(R.FRAMEBUFFER,ee)&&ae.drawBuffers(T,ee),ae.viewport(G),ae.scissor(k),ae.setScissorTest($),Y){const Ae=x.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae.__webglTexture,te)}else if(xe){const Ae=z;for(let Ue=0;Ue<T.textures.length;Ue++){const ke=x.get(T.textures[Ue]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ue,ke.__webglTexture,te,Ae)}}else if(T!==null&&te!==0){const Ae=x.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ae.__webglTexture,te)}Z=-1},this.readRenderTargetPixels=function(T,z,te,ee,Y,xe,Ie,Ae=0){if(!(T&&T.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=x.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ue=Ue[Ie]),Ue){ae.bindFramebuffer(R.FRAMEBUFFER,Ue);try{const ke=T.textures[Ae],$e=ke.format,Ge=ke.type;if(!Q.textureFormatReadable($e)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Ge)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-ee&&te>=0&&te<=T.height-Y&&(T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ae),R.readPixels(z,te,ee,Y,me.convert($e),me.convert(Ge),xe))}finally{const ke=V!==null?x.get(V).__webglFramebuffer:null;ae.bindFramebuffer(R.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(T,z,te,ee,Y,xe,Ie,Ae=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=x.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ue=Ue[Ie]),Ue)if(z>=0&&z<=T.width-ee&&te>=0&&te<=T.height-Y){ae.bindFramebuffer(R.FRAMEBUFFER,Ue);const ke=T.textures[Ae],$e=ke.format,Ge=ke.type;if(!Q.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ut),R.bufferData(R.PIXEL_PACK_BUFFER,xe.byteLength,R.STREAM_READ),T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ae),R.readPixels(z,te,ee,Y,me.convert($e),me.convert(Ge),0);const Rt=V!==null?x.get(V).__webglFramebuffer:null;ae.bindFramebuffer(R.FRAMEBUFFER,Rt);const qt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await gT(R,qt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ut),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,xe),R.deleteBuffer(ut),R.deleteSync(qt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,te=0){const ee=Math.pow(2,-te),Y=Math.floor(T.image.width*ee),xe=Math.floor(T.image.height*ee),Ie=z!==null?z.x:0,Ae=z!==null?z.y:0;I.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,te,0,0,Ie,Ae,Y,xe),ae.unbindTexture()};const vo=R.createFramebuffer(),gn=R.createFramebuffer();this.copyTextureToTexture=function(T,z,te=null,ee=null,Y=0,xe=null){xe===null&&(Y!==0?(Nl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=Y,Y=0):xe=0);let Ie,Ae,Ue,ke,$e,Ge,ut,Rt,qt;const $t=T.isCompressedTexture?T.mipmaps[xe]:T.image;if(te!==null)Ie=te.max.x-te.min.x,Ae=te.max.y-te.min.y,Ue=te.isBox3?te.max.z-te.min.z:1,ke=te.min.x,$e=te.min.y,Ge=te.isBox3?te.min.z:0;else{const Li=Math.pow(2,-Y);Ie=Math.floor($t.width*Li),Ae=Math.floor($t.height*Li),T.isDataArrayTexture?Ue=$t.depth:T.isData3DTexture?Ue=Math.floor($t.depth*Li):Ue=1,ke=0,$e=0,Ge=0}ee!==null?(ut=ee.x,Rt=ee.y,qt=ee.z):(ut=0,Rt=0,qt=0);const It=me.convert(z.format),We=me.convert(z.type);let At;z.isData3DTexture?(I.setTexture3D(z,0),At=R.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(I.setTexture2DArray(z,0),At=R.TEXTURE_2D_ARRAY):(I.setTexture2D(z,0),At=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,z.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,z.unpackAlignment);const St=R.getParameter(R.UNPACK_ROW_LENGTH),pi=R.getParameter(R.UNPACK_IMAGE_HEIGHT),So=R.getParameter(R.UNPACK_SKIP_PIXELS),mi=R.getParameter(R.UNPACK_SKIP_ROWS),Aa=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,$t.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,$t.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ke),R.pixelStorei(R.UNPACK_SKIP_ROWS,$e),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ge);const Ot=T.isDataArrayTexture||T.isData3DTexture,ti=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){const Li=x.get(T),kn=x.get(z),ni=x.get(Li.__renderTarget),$u=x.get(kn.__renderTarget);ae.bindFramebuffer(R.READ_FRAMEBUFFER,ni.__webglFramebuffer),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,$u.__webglFramebuffer);for(let Is=0;Is<Ue;Is++)Ot&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,x.get(T).__webglTexture,Y,Ge+Is),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,x.get(z).__webglTexture,xe,qt+Is)),R.blitFramebuffer(ke,$e,Ie,Ae,ut,Rt,Ie,Ae,R.DEPTH_BUFFER_BIT,R.NEAREST);ae.bindFramebuffer(R.READ_FRAMEBUFFER,null),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||x.has(T)){const Li=x.get(T),kn=x.get(z);ae.bindFramebuffer(R.READ_FRAMEBUFFER,vo),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,gn);for(let ni=0;ni<Ue;ni++)Ot?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Li.__webglTexture,Y,Ge+ni):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Li.__webglTexture,Y),ti?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,kn.__webglTexture,xe,qt+ni):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,kn.__webglTexture,xe),Y!==0?R.blitFramebuffer(ke,$e,Ie,Ae,ut,Rt,Ie,Ae,R.COLOR_BUFFER_BIT,R.NEAREST):ti?R.copyTexSubImage3D(At,xe,ut,Rt,qt+ni,ke,$e,Ie,Ae):R.copyTexSubImage2D(At,xe,ut,Rt,ke,$e,Ie,Ae);ae.bindFramebuffer(R.READ_FRAMEBUFFER,null),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ti?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(At,xe,ut,Rt,qt,Ie,Ae,Ue,It,We,$t.data):z.isCompressedArrayTexture?R.compressedTexSubImage3D(At,xe,ut,Rt,qt,Ie,Ae,Ue,It,$t.data):R.texSubImage3D(At,xe,ut,Rt,qt,Ie,Ae,Ue,It,We,$t):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,xe,ut,Rt,Ie,Ae,It,We,$t.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,xe,ut,Rt,$t.width,$t.height,It,$t.data):R.texSubImage2D(R.TEXTURE_2D,xe,ut,Rt,Ie,Ae,It,We,$t);R.pixelStorei(R.UNPACK_ROW_LENGTH,St),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pi),R.pixelStorei(R.UNPACK_SKIP_PIXELS,So),R.pixelStorei(R.UNPACK_SKIP_ROWS,mi),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Aa),xe===0&&z.generateMipmaps&&R.generateMipmap(At),ae.unbindTexture()},this.initRenderTarget=function(T){x.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),ae.unbindTexture()},this.resetState=function(){F=0,B=0,V=null,ae.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _r}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}}const $_={type:"change"},Np={type:"start"},uv={type:"end"},Uc=new Wu,j_=new us,tP=Math.cos(70*vT.DEG2RAD),cn=new X,ii=2*Math.PI,Dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},th=1e-6;class nP extends r1{constructor(e,t=null){super(e,t),this.state=Dt.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:la.ROTATE,MIDDLE:la.DOLLY,RIGHT:la.PAN},this.touches={ONE:Ko.ROTATE,TWO:Ko.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new po,this._lastTargetPosition=new X,this._quat=new po().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new b_,this._sphericalDelta=new b_,this._scale=1,this._panOffset=new X,this._rotateStart=new Ze,this._rotateEnd=new Ze,this._rotateDelta=new Ze,this._panStart=new Ze,this._panEnd=new Ze,this._panDelta=new Ze,this._dollyStart=new Ze,this._dollyEnd=new Ze,this._dollyDelta=new Ze,this._dollyDirection=new X,this._mouse=new Ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=rP.bind(this),this._onPointerDown=iP.bind(this),this._onPointerUp=sP.bind(this),this._onContextMenu=hP.bind(this),this._onMouseWheel=lP.bind(this),this._onKeyDown=cP.bind(this),this._onTouchStart=uP.bind(this),this._onTouchMove=fP.bind(this),this._onMouseDown=oP.bind(this),this._onMouseMove=aP.bind(this),this._interceptControlDown=dP.bind(this),this._interceptControlUp=pP.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($_),this.update(),this.state=Dt.NONE}update(e=null){const t=this.object.position;cn.copy(t).sub(this.target),cn.applyQuaternion(this._quat),this._spherical.setFromVector3(cn),this.autoRotate&&this.state===Dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=ii:n>Math.PI&&(n-=ii),r<-Math.PI?r+=ii:r>Math.PI&&(r-=ii),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(cn.setFromSpherical(this._spherical),cn.applyQuaternion(this._quatInverse),t.copy(this.target).add(cn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=cn.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new X(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new X(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=cn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Uc.origin.copy(this.object.position),Uc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Uc.direction))<tP?this.object.lookAt(this.target):(j_.setFromNormalAndCoplanarPoint(this.object.up,this.target),Uc.intersectPlane(j_,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>th||8*(1-this._lastQuaternion.dot(this.object.quaternion))>th||this._lastTargetPosition.distanceToSquared(this.target)>th?(this.dispatchEvent($_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ii/60*this.autoRotateSpeed*e:ii/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){cn.setFromMatrixColumn(t,0),cn.multiplyScalar(-e),this._panOffset.add(cn)}_panUp(e,t){this.screenSpacePanning===!0?cn.setFromMatrixColumn(t,1):(cn.setFromMatrixColumn(t,0),cn.crossVectors(this.object.up,cn)),cn.multiplyScalar(e),this._panOffset.add(cn)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;cn.copy(r).sub(this.target);let s=cn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ii*this._rotateDelta.x/t.clientHeight),this._rotateUp(ii*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ii*this._rotateDelta.x/t.clientHeight),this._rotateUp(ii*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function iP(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function rP(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function sP(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(uv),this.state=Dt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function oP(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case la.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Dt.DOLLY;break;case la.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Dt.ROTATE}break;case la.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Dt.PAN}break;default:this.state=Dt.NONE}this.state!==Dt.NONE&&this.dispatchEvent(Np)}function aP(i){switch(this.state){case Dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function lP(i){this.enabled===!1||this.enableZoom===!1||this.state!==Dt.NONE||(i.preventDefault(),this.dispatchEvent(Np),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(uv))}function cP(i){this.enabled!==!1&&this._handleKeyDown(i)}function uP(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ko.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Dt.TOUCH_ROTATE;break;case Ko.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Dt.TOUCH_PAN;break;default:this.state=Dt.NONE}break;case 2:switch(this.touches.TWO){case Ko.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Dt.TOUCH_DOLLY_PAN;break;case Ko.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Dt.TOUCH_DOLLY_ROTATE;break;default:this.state=Dt.NONE}break;default:this.state=Dt.NONE}this.state!==Dt.NONE&&this.dispatchEvent(Np)}function fP(i){switch(this._trackPointer(i),this.state){case Dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Dt.NONE}}function hP(i){this.enabled!==!1&&i.preventDefault()}function dP(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function pP(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const mP={class:"skills-viz-section"},_P={__name:"SkillsViz",setup(i){const e=oi(null);let t,n,r,s,o,a;const l=[{name:"HTML5",type:"tech",x:-12,y:0,z:-5},{name:"CSS3/SASS",type:"tech",x:-14,y:5,z:2},{name:"JAVASCRIPT",type:"tech",x:-9,y:-6,z:8},{name:"VUE.JS",type:"tech",x:-7,y:3,z:-4},{name:"PHP/MYSQL",type:"tech",x:-15,y:-3,z:-6},{name:"WORDPRESS",type:"tech",x:-13,y:8,z:5},{name:"UX/UI DESIGN",type:"design",x:0,y:12,z:0},{name:"FIGMA",type:"design",x:4,y:15,z:4},{name:"ADOBE SUITE",type:"design",x:-4,y:10,z:-3},{name:"BRANDING",type:"design",x:5,y:11,z:7},{name:"DIAGRAMACIÓN",type:"design",x:1,y:7,z:-6},{name:"THREE.JS",type:"tech",x:12,y:0,z:0},{name:"AFTER EFFECTS",type:"motion",x:15,y:6,z:3},{name:"BLENDER 3D",type:"motion",x:10,y:-7,z:6},{name:"DAVINCI RESOLVE",type:"motion",x:16,y:-3,z:-4},{name:"ANIMACIÓN",type:"motion",x:13,y:4,z:-7},{name:"MOTION GRAPHICS",type:"motion",x:14,y:-5,z:2}],c={tech:13434624,design:12386559,motion:62463};function u(h,g){const _=document.createElement("canvas"),m=_.getContext("2d");_.width=512,_.height=120;const p="#"+g.toString(16).padStart(6,"0");m.font='bold 54px "Yanone Kaffeesatz", sans-serif',m.fillStyle=p,m.textAlign="center",m.textBaseline="middle",m.shadowColor="rgba(0,0,0,0.8)",m.shadowBlur=5,m.fillText(h,256,60);const y=new JT(_);return y.needsUpdate=!0,y}$i(()=>{if(!e.value)return;t=new GT,t.fog=new Up(16749181,.015);const h=window.innerWidth<768?75:55;n=new Bi(h,e.value.clientWidth/e.value.clientHeight,.1,1e3),n.position.set(0,0,45),r=new eP({antialias:!0,alpha:!0}),r.setSize(e.value.clientWidth,e.value.clientHeight),r.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.value.appendChild(r.domElement),s=new nP(n,r.domElement),s.enableDamping=!0,s.dampingFactor=.05,s.autoRotate=!0,s.autoRotateSpeed=.5,s.enableZoom=!1,a=new Zo,t.add(a);const g=5e3,_=new Float32Array(g*3);for(let b=0;b<g*3;b++)_[b]=(Math.random()-.5)*100;const m=new Qn;m.setAttribute("position",new qi(_,3));const p=new nv({color:9147550,size:.09,transparent:!0,opacity:.4}),y=new ZT(m,p);t.add(y),l.forEach((b,C)=>{const w=new Zo;w.position.set(b.x,b.y,b.z);const N=new Cu(.3,16,16),v=new Eu({color:c[b.type]}),M=new ir(N,v);w.add(M);const F=new Cu(.8,16,16),B=new Eu({color:c[b.type],transparent:!0,opacity:.2}),V=new ir(F,B);w.add(V);const Z=new Jx({map:u(b.name,c[b.type]),transparent:!0,opacity:.95}),j=new XT(Z);j.position.y=1.8,j.scale.set(10,2.4,1),w.add(j),w.userData={originalPos:w.position.clone(),phase:Math.random()*Math.PI*2,speed:.001+Math.random()*.002},a.add(w)});const E=new tv({color:16777215,transparent:!0,opacity:.01});(()=>{for(let b=0;b<a.children.length;b++)for(let C=b+1;C<a.children.length;C++){const w=a.children[b].position.distanceTo(a.children[C].position);if(w<15){const N=[a.children[b].position,a.children[C].position],v=new Qn().setFromPoints(N),M=new KT(v,E.clone());M.material.opacity=1-w/15,t.add(M)}}})(),window.addEventListener("resize",f),d()});function f(){e.value&&(n.aspect=e.value.clientWidth/e.value.clientHeight,n.fov=window.innerWidth<768?75:55,n.updateProjectionMatrix(),r.setSize(e.value.clientWidth,e.value.clientHeight))}function d(){o=requestAnimationFrame(d);const h=Date.now()*.001;a.children.forEach(g=>{const _=g.userData;g.position.y=_.originalPos.y+Math.sin(h+_.phase)*.5,g.position.x=_.originalPos.x+Math.cos(h+_.phase)*.5}),s&&s.update(),r.render(t,n)}return Lg(()=>{o&&cancelAnimationFrame(o),window.removeEventListener("resize",f)}),(h,g)=>(tt(),nt("section",mP,[g[0]||(g[0]=hs('<div class="info-overlay" data-v-285ddd87><h2 data-v-285ddd87>Universo de Habilidades</h2><p data-v-285ddd87>Intersección entre Código, Diseño y Movimiento</p><div class="legend" data-v-285ddd87><div class="legend-item" data-v-285ddd87><span class="dot tech" data-v-285ddd87></span> Tech Architecture </div><div class="legend-item" data-v-285ddd87><span class="dot design" data-v-285ddd87></span> Visual Design </div><div class="legend-item" data-v-285ddd87><span class="dot motion" data-v-285ddd87></span> Motion &amp; 3D </div></div></div>',1)),re("div",{ref_key:"container",ref:e,class:"canvas-container"},null,512)]))}},gP=ji(_P,[["__scopeId","data-v-285ddd87"]]),xP={class:"container"},vP={class:"interests-grid"},SP={class:"icon-box"},yP={key:0,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round"},MP={key:1,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round"},bP={key:2,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round"},EP={key:3,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round"},TP={key:4,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round"},AP={key:5,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round"},wP={key:6,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round"},CP={key:7,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round"},RP={key:8,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round"},PP={class:"interest-name"},DP={__name:"Interests",setup(i){gt.registerPlugin(et);const e=oi(null),t=[{name:"Natación",icon:"pool",color:"#00f3ff"},{name:"Ciencia y Astronomía",icon:"astronomy",color:"#bd00ff"},{name:"Viajar",icon:"travel",color:"#ccff00"},{name:"Pasión por el Diseño",icon:"design",color:"#ff0055"},{name:"Animación",icon:"animation",color:"#ff6b00"},{name:"Cine y Cultura",icon:"culture",color:"#00f3ff"},{name:"Investigación",icon:"search",color:"#ccff00"},{name:"Curiosidad Tech",icon:"cpu",color:"#bd00ff"},{name:"Animalista",icon:"paw",color:"#ff6b00"}];return $i(()=>{const n=e.value.querySelectorAll(".interest-item");gt.from(n,{scrollTrigger:{trigger:e.value,start:"top 85%"},y:30,opacity:0,duration:.8,stagger:.08,ease:"power3.out"})}),(n,r)=>(tt(),nt("section",{class:"section interests-section",ref_key:"interestsRef",ref:e},[re("div",xP,[r[10]||(r[10]=re("div",{class:"section-header"},[re("h2",{class:"subtitle-text"},"Pasiones"),re("h3",{class:"section-title"},"Intereses personales")],-1)),re("div",vP,[(tt(),nt(hn,null,qr(t,(s,o)=>re("div",{key:o,class:"interest-item",style:Ol({"--accent":s.color})},[re("div",SP,[s.icon==="pool"?(tt(),nt("svg",yP,[...r[0]||(r[0]=[re("path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"},null,-1),re("path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"},null,-1),re("path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"},null,-1)])])):Yn("",!0),s.icon==="astronomy"?(tt(),nt("svg",MP,[...r[1]||(r[1]=[re("circle",{cx:"12",cy:"12",r:"10"},null,-1),re("path",{d:"m16 10-4 4-2-2"},null,-1),re("circle",{cx:"12",cy:"12",r:"2"},null,-1)])])):Yn("",!0),s.icon==="travel"?(tt(),nt("svg",bP,[...r[2]||(r[2]=[re("path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"},null,-1)])])):Yn("",!0),s.icon==="design"?(tt(),nt("svg",EP,[...r[3]||(r[3]=[re("path",{d:"m12 19 7-7 3 3-7 7-3-3z"},null,-1),re("path",{d:"m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"},null,-1),re("path",{d:"m2 2 5 5"},null,-1)])])):Yn("",!0),s.icon==="animation"?(tt(),nt("svg",TP,[...r[4]||(r[4]=[hs('<rect width="18" height="18" x="3" y="3" rx="2" data-v-26fb84c5></rect><path d="M7 3v18" data-v-26fb84c5></path><path d="M17 3v18" data-v-26fb84c5></path><path d="M3 7h4" data-v-26fb84c5></path><path d="M3 12h18" data-v-26fb84c5></path><path d="M3 17h4" data-v-26fb84c5></path><path d="M17 12h4" data-v-26fb84c5></path><path d="M17 17h4" data-v-26fb84c5></path><path d="M17 7h4" data-v-26fb84c5></path>',9)])])):Yn("",!0),s.icon==="culture"?(tt(),nt("svg",AP,[...r[5]||(r[5]=[hs('<path d="M22 20s-2 2-2 2H4s-2-2-2-2" data-v-26fb84c5></path><path d="M4 11V3a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v8" data-v-26fb84c5></path><path d="M2 11h20" data-v-26fb84c5></path><path d="M5 11v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" data-v-26fb84c5></path><path d="M10 6h4" data-v-26fb84c5></path>',5)])])):Yn("",!0),s.icon==="search"?(tt(),nt("svg",wP,[...r[6]||(r[6]=[re("circle",{cx:"11",cy:"11",r:"8"},null,-1),re("path",{d:"m21 21-4.3-4.3"},null,-1)])])):Yn("",!0),s.icon==="cpu"?(tt(),nt("svg",CP,[...r[7]||(r[7]=[hs('<rect width="16" height="16" x="4" y="4" rx="2" data-v-26fb84c5></rect><rect width="6" height="6" x="9" y="9" rx="1" data-v-26fb84c5></rect><path d="M15 2v2" data-v-26fb84c5></path><path d="M15 20v2" data-v-26fb84c5></path><path d="M2 15h2" data-v-26fb84c5></path><path d="M2 9h2" data-v-26fb84c5></path><path d="M20 15h2" data-v-26fb84c5></path><path d="M20 9h2" data-v-26fb84c5></path><path d="M9 2v2" data-v-26fb84c5></path><path d="M9 20v2" data-v-26fb84c5></path>',10)])])):Yn("",!0),s.icon==="paw"?(tt(),nt("svg",RP,[...r[8]||(r[8]=[hs('<path d="M11 5a2 2 0 1 1 4 0 2 2 0 1 1-4 0Z" data-v-26fb84c5></path><path d="M7 9a2 2 0 1 1 4 0 2 2 0 1 1-4 0Z" data-v-26fb84c5></path><path d="M2 13a2 2 0 1 1 4 0 2 2 0 1 1-4 0Z" data-v-26fb84c5></path><path d="M18 13a2 2 0 1 1 4 0 2 2 0 1 1-4 0Z" data-v-26fb84c5></path><path d="M7 20c1-1 2.5-2 4.5-2s3.5 1 4.5 2c.5.5.5 1.5-.5 2H8c-1 0-1.5-1.5-.5-2Z" data-v-26fb84c5></path>',5)])])):Yn("",!0),r[9]||(r[9]=re("div",{class:"hover-glow"},null,-1))]),re("span",PP,dn(s.name),1)],4)),64))])])],512))}},LP=ji(DP,[["__scopeId","data-v-26fb84c5"]]),IP={},UP={class:"footer-section"};function NP(i,e){return tt(),nt("footer",UP,[...e[0]||(e[0]=[re("div",{class:"container grid-footer"},null,-1),re("div",{class:"copyright"}," © 2025 Camilo Andrés Torres Lozada. Creado con Vue + Three.js ",-1)])])}const FP=ji(IP,[["render",NP],["__scopeId","data-v-73410723"]]),OP={class:"floating-form-wrapper"},BP={class:"form-card glass-card"},kP={class:"input-group"},zP={class:"input-group"},VP={class:"input-group"},HP={class:"fab-icon"},GP={key:0,xmlns:"http://www.w3.org/2000/svg",width:"28",height:"28",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},WP={key:1,xmlns:"http://www.w3.org/2000/svg",width:"28",height:"28",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},XP={__name:"FloatingForm",setup(i){const e=oi(!1),t=oi({name:"",email:"",message:""}),n=()=>{e.value=!e.value,e.value?(gt.fromTo(".form-card",{opacity:0,scale:.8,y:50},{opacity:1,scale:1,y:0,duration:.5,ease:"back.out(1.7)"}),gt.to(".fab-icon",{rotate:135,duration:.3})):gt.to(".fab-icon",{rotate:0,duration:.3})},r=()=>{const s=`Contacto Portafolio - ${t.value.name}`,o=`Nombre: ${t.value.name}
Email: ${t.value.email}

Mensaje:
${t.value.message}`,a=`mailto:kmytor@gmail.com?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(o)}`;window.location.href=a,t.value={name:"",email:"",message:""},e.value=!1};return(s,o)=>(tt(),nt("div",OP,[e.value?(tt(),nt("div",{key:0,class:"form-overlay",onClick:n})):Yn("",!0),ql(re("div",BP,[o[4]||(o[4]=hs('<div class="form-header" data-v-7bc00e4f><h3 data-v-7bc00e4f>¿Hablemos?</h3><p data-v-7bc00e4f>Llámame o envíame un mensaje directo.</p></div><div class="quick-contacts" data-v-7bc00e4f><a href="tel:+573196910433" class="contact-action phone" data-v-7bc00e4f><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-7bc00e4f><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.05 12.05 0 0 0 .57 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.03 12.03 0 0 0 2.81.57A2 2 0 0 1 22 16.92z" data-v-7bc00e4f></path></svg><span data-v-7bc00e4f>319 691 0433</span></a><a href="https://wa.me/573196910433" target="_blank" class="contact-action whatsapp" data-v-7bc00e4f><img src="https://www.google.com/s2/favicons?domain=whatsapp.com&amp;sz=64" alt="WhatsApp" class="favicon-icon" data-v-7bc00e4f><span data-v-7bc00e4f>WhatsApp</span></a></div>',2)),re("form",{onSubmit:Ry(r,["prevent"]),class:"contact-form"},[re("div",kP,[ql(re("input",{"onUpdate:modelValue":o[0]||(o[0]=a=>t.value.name=a),type:"text",placeholder:"Tu nombre",required:""},null,512),[[af,t.value.name]])]),re("div",zP,[ql(re("input",{"onUpdate:modelValue":o[1]||(o[1]=a=>t.value.email=a),type:"email",placeholder:"Tu email",required:""},null,512),[[af,t.value.email]])]),re("div",VP,[ql(re("textarea",{"onUpdate:modelValue":o[2]||(o[2]=a=>t.value.message=a),placeholder:"¿En qué puedo ayudarte?",rows:"4",required:""},null,512),[[af,t.value.message]])]),o[3]||(o[3]=re("button",{type:"submit",class:"submit-btn highlight-btn"},"Enviar Mensaje",-1))],32)],512),[[hy,e.value]]),re("button",{onClick:n,class:Wi(["fab-main",{active:e.value}])},[re("div",HP,[e.value?(tt(),nt("svg",WP,[...o[6]||(o[6]=[re("line",{x1:"18",y1:"6",x2:"6",y2:"18"},null,-1),re("line",{x1:"6",y1:"6",x2:"18",y2:"18"},null,-1)])])):(tt(),nt("svg",GP,[...o[5]||(o[5]=[re("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"},null,-1)])]))])],2)]))}},YP=ji(XP,[["__scopeId","data-v-7bc00e4f"]]),qP={class:"app-container"},$P={__name:"App",setup(i){return gt.registerPlugin(et),$i(()=>{}),(e,t)=>(tt(),nt("div",qP,[jt(yb),jt(Tb),jt(Ub),jt(zb),jt(cE),jt(gP),jt(xE),jt(wE),jt(LP),jt(FE),jt(FP),jt(YP)]))}},jP=ji($P,[["__scopeId","data-v-dcaa423f"]]);Ly(jP).mount("#app");console.log("🚀 Version deployed at: "+new Date().toLocaleString());
