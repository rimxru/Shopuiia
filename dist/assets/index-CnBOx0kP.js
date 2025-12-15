(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))s(m);new MutationObserver(m=>{for(const g of m)if(g.type==="childList")for(const x of g.addedNodes)x.tagName==="LINK"&&x.rel==="modulepreload"&&s(x)}).observe(document,{childList:!0,subtree:!0});function d(m){const g={};return m.integrity&&(g.integrity=m.integrity),m.referrerPolicy&&(g.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?g.credentials="include":m.crossOrigin==="anonymous"?g.credentials="omit":g.credentials="same-origin",g}function s(m){if(m.ep)return;m.ep=!0;const g=d(m);fetch(m.href,g)}})();var Lu={exports:{}},kn={};var rm;function og(){if(rm)return kn;rm=1;var c=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function d(s,m,g){var x=null;if(g!==void 0&&(x=""+g),m.key!==void 0&&(x=""+m.key),"key"in m){g={};for(var T in m)T!=="key"&&(g[T]=m[T])}else g=m;return m=g.ref,{$$typeof:c,type:s,key:x,ref:m!==void 0?m:null,props:g}}return kn.Fragment=o,kn.jsx=d,kn.jsxs=d,kn}var cm;function dg(){return cm||(cm=1,Lu.exports=og()),Lu.exports}var r=dg(),Yu={exports:{}},I={};var um;function fg(){if(um)return I;um=1;var c=Symbol.for("react.transitional.element"),o=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),g=Symbol.for("react.consumer"),x=Symbol.for("react.context"),T=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),E=Symbol.for("react.lazy"),j=Symbol.for("react.activity"),B=Symbol.iterator;function _(b){return b===null||typeof b!="object"?null:(b=B&&b[B]||b["@@iterator"],typeof b=="function"?b:null)}var q={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},G=Object.assign,L={};function Z(b,U,X){this.props=b,this.context=U,this.refs=L,this.updater=X||q}Z.prototype.isReactComponent={},Z.prototype.setState=function(b,U){if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,b,U,"setState")},Z.prototype.forceUpdate=function(b){this.updater.enqueueForceUpdate(this,b,"forceUpdate")};function H(){}H.prototype=Z.prototype;function W(b,U,X){this.props=b,this.context=U,this.refs=L,this.updater=X||q}var be=W.prototype=new H;be.constructor=W,G(be,Z.prototype),be.isPureReactComponent=!0;var Te=Array.isArray;function Oe(){}var F={H:null,A:null,T:null,S:null},Ye=Object.prototype.hasOwnProperty;function ke(b,U,X){var k=X.ref;return{$$typeof:c,type:b,key:U,ref:k!==void 0?k:null,props:X}}function Fe(b,U){return ke(b.type,U,b.props)}function Pe(b){return typeof b=="object"&&b!==null&&b.$$typeof===c}function Ze(b){var U={"=":"=0",":":"=2"};return"$"+b.replace(/[=:]/g,function(X){return U[X]})}var Ya=/\/+/g;function Zt(b,U){return typeof b=="object"&&b!==null&&b.key!=null?Ze(""+b.key):U.toString(36)}function Mt(b){switch(b.status){case"fulfilled":return b.value;case"rejected":throw b.reason;default:switch(typeof b.status=="string"?b.then(Oe,Oe):(b.status="pending",b.then(function(U){b.status==="pending"&&(b.status="fulfilled",b.value=U)},function(U){b.status==="pending"&&(b.status="rejected",b.reason=U)})),b.status){case"fulfilled":return b.value;case"rejected":throw b.reason}}throw b}function O(b,U,X,k,P){var le=typeof b;(le==="undefined"||le==="boolean")&&(b=null);var fe=!1;if(b===null)fe=!0;else switch(le){case"bigint":case"string":case"number":fe=!0;break;case"object":switch(b.$$typeof){case c:case o:fe=!0;break;case E:return fe=b._init,O(fe(b._payload),U,X,k,P)}}if(fe)return P=P(b),fe=k===""?"."+Zt(b,0):k,Te(P)?(X="",fe!=null&&(X=fe.replace(Ya,"$&/")+"/"),O(P,U,X,"",function($l){return $l})):P!=null&&(Pe(P)&&(P=Fe(P,X+(P.key==null||b&&b.key===P.key?"":(""+P.key).replace(Ya,"$&/")+"/")+fe)),U.push(P)),1;fe=0;var et=k===""?".":k+":";if(Te(b))for(var Me=0;Me<b.length;Me++)k=b[Me],le=et+Zt(k,Me),fe+=O(k,U,X,le,P);else if(Me=_(b),typeof Me=="function")for(b=Me.call(b),Me=0;!(k=b.next()).done;)k=k.value,le=et+Zt(k,Me++),fe+=O(k,U,X,le,P);else if(le==="object"){if(typeof b.then=="function")return O(Mt(b),U,X,k,P);throw U=String(b),Error("Objects are not valid as a React child (found: "+(U==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":U)+"). If you meant to render a collection of children, use an array instead.")}return fe}function Y(b,U,X){if(b==null)return b;var k=[],P=0;return O(b,k,"","",function(le){return U.call(X,le,P++)}),k}function $(b){if(b._status===-1){var U=b._result;U=U(),U.then(function(X){(b._status===0||b._status===-1)&&(b._status=1,b._result=X)},function(X){(b._status===0||b._status===-1)&&(b._status=2,b._result=X)}),b._status===-1&&(b._status=0,b._result=U)}if(b._status===1)return b._result.default;throw b._result}var pe=typeof reportError=="function"?reportError:function(b){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var U=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof b=="object"&&b!==null&&typeof b.message=="string"?String(b.message):String(b),error:b});if(!window.dispatchEvent(U))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",b);return}console.error(b)},xe={map:Y,forEach:function(b,U,X){Y(b,function(){U.apply(this,arguments)},X)},count:function(b){var U=0;return Y(b,function(){U++}),U},toArray:function(b){return Y(b,function(U){return U})||[]},only:function(b){if(!Pe(b))throw Error("React.Children.only expected to receive a single React element child.");return b}};return I.Activity=j,I.Children=xe,I.Component=Z,I.Fragment=d,I.Profiler=m,I.PureComponent=W,I.StrictMode=s,I.Suspense=p,I.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,I.__COMPILER_RUNTIME={__proto__:null,c:function(b){return F.H.useMemoCache(b)}},I.cache=function(b){return function(){return b.apply(null,arguments)}},I.cacheSignal=function(){return null},I.cloneElement=function(b,U,X){if(b==null)throw Error("The argument must be a React element, but you passed "+b+".");var k=G({},b.props),P=b.key;if(U!=null)for(le in U.key!==void 0&&(P=""+U.key),U)!Ye.call(U,le)||le==="key"||le==="__self"||le==="__source"||le==="ref"&&U.ref===void 0||(k[le]=U[le]);var le=arguments.length-2;if(le===1)k.children=X;else if(1<le){for(var fe=Array(le),et=0;et<le;et++)fe[et]=arguments[et+2];k.children=fe}return ke(b.type,P,k)},I.createContext=function(b){return b={$$typeof:x,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null},b.Provider=b,b.Consumer={$$typeof:g,_context:b},b},I.createElement=function(b,U,X){var k,P={},le=null;if(U!=null)for(k in U.key!==void 0&&(le=""+U.key),U)Ye.call(U,k)&&k!=="key"&&k!=="__self"&&k!=="__source"&&(P[k]=U[k]);var fe=arguments.length-2;if(fe===1)P.children=X;else if(1<fe){for(var et=Array(fe),Me=0;Me<fe;Me++)et[Me]=arguments[Me+2];P.children=et}if(b&&b.defaultProps)for(k in fe=b.defaultProps,fe)P[k]===void 0&&(P[k]=fe[k]);return ke(b,le,P)},I.createRef=function(){return{current:null}},I.forwardRef=function(b){return{$$typeof:T,render:b}},I.isValidElement=Pe,I.lazy=function(b){return{$$typeof:E,_payload:{_status:-1,_result:b},_init:$}},I.memo=function(b,U){return{$$typeof:h,type:b,compare:U===void 0?null:U}},I.startTransition=function(b){var U=F.T,X={};F.T=X;try{var k=b(),P=F.S;P!==null&&P(X,k),typeof k=="object"&&k!==null&&typeof k.then=="function"&&k.then(Oe,pe)}catch(le){pe(le)}finally{U!==null&&X.types!==null&&(U.types=X.types),F.T=U}},I.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},I.use=function(b){return F.H.use(b)},I.useActionState=function(b,U,X){return F.H.useActionState(b,U,X)},I.useCallback=function(b,U){return F.H.useCallback(b,U)},I.useContext=function(b){return F.H.useContext(b)},I.useDebugValue=function(){},I.useDeferredValue=function(b,U){return F.H.useDeferredValue(b,U)},I.useEffect=function(b,U){return F.H.useEffect(b,U)},I.useEffectEvent=function(b){return F.H.useEffectEvent(b)},I.useId=function(){return F.H.useId()},I.useImperativeHandle=function(b,U,X){return F.H.useImperativeHandle(b,U,X)},I.useInsertionEffect=function(b,U){return F.H.useInsertionEffect(b,U)},I.useLayoutEffect=function(b,U){return F.H.useLayoutEffect(b,U)},I.useMemo=function(b,U){return F.H.useMemo(b,U)},I.useOptimistic=function(b,U){return F.H.useOptimistic(b,U)},I.useReducer=function(b,U,X){return F.H.useReducer(b,U,X)},I.useRef=function(b){return F.H.useRef(b)},I.useState=function(b){return F.H.useState(b)},I.useSyncExternalStore=function(b,U,X){return F.H.useSyncExternalStore(b,U,X)},I.useTransition=function(){return F.H.useTransition()},I.version="19.2.3",I}var sm;function Fu(){return sm||(sm=1,Yu.exports=fg()),Yu.exports}var N=Fu(),Xu={exports:{}},Zn={},Qu={exports:{}},ku={};var om;function mg(){return om||(om=1,(function(c){function o(O,Y){var $=O.length;O.push(Y);e:for(;0<$;){var pe=$-1>>>1,xe=O[pe];if(0<m(xe,Y))O[pe]=Y,O[$]=xe,$=pe;else break e}}function d(O){return O.length===0?null:O[0]}function s(O){if(O.length===0)return null;var Y=O[0],$=O.pop();if($!==Y){O[0]=$;e:for(var pe=0,xe=O.length,b=xe>>>1;pe<b;){var U=2*(pe+1)-1,X=O[U],k=U+1,P=O[k];if(0>m(X,$))k<xe&&0>m(P,X)?(O[pe]=P,O[k]=$,pe=k):(O[pe]=X,O[U]=$,pe=U);else if(k<xe&&0>m(P,$))O[pe]=P,O[k]=$,pe=k;else break e}}return Y}function m(O,Y){var $=O.sortIndex-Y.sortIndex;return $!==0?$:O.id-Y.id}if(c.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var g=performance;c.unstable_now=function(){return g.now()}}else{var x=Date,T=x.now();c.unstable_now=function(){return x.now()-T}}var p=[],h=[],E=1,j=null,B=3,_=!1,q=!1,G=!1,L=!1,Z=typeof setTimeout=="function"?setTimeout:null,H=typeof clearTimeout=="function"?clearTimeout:null,W=typeof setImmediate<"u"?setImmediate:null;function be(O){for(var Y=d(h);Y!==null;){if(Y.callback===null)s(h);else if(Y.startTime<=O)s(h),Y.sortIndex=Y.expirationTime,o(p,Y);else break;Y=d(h)}}function Te(O){if(G=!1,be(O),!q)if(d(p)!==null)q=!0,Oe||(Oe=!0,Ze());else{var Y=d(h);Y!==null&&Mt(Te,Y.startTime-O)}}var Oe=!1,F=-1,Ye=5,ke=-1;function Fe(){return L?!0:!(c.unstable_now()-ke<Ye)}function Pe(){if(L=!1,Oe){var O=c.unstable_now();ke=O;var Y=!0;try{e:{q=!1,G&&(G=!1,H(F),F=-1),_=!0;var $=B;try{t:{for(be(O),j=d(p);j!==null&&!(j.expirationTime>O&&Fe());){var pe=j.callback;if(typeof pe=="function"){j.callback=null,B=j.priorityLevel;var xe=pe(j.expirationTime<=O);if(O=c.unstable_now(),typeof xe=="function"){j.callback=xe,be(O),Y=!0;break t}j===d(p)&&s(p),be(O)}else s(p);j=d(p)}if(j!==null)Y=!0;else{var b=d(h);b!==null&&Mt(Te,b.startTime-O),Y=!1}}break e}finally{j=null,B=$,_=!1}Y=void 0}}finally{Y?Ze():Oe=!1}}}var Ze;if(typeof W=="function")Ze=function(){W(Pe)};else if(typeof MessageChannel<"u"){var Ya=new MessageChannel,Zt=Ya.port2;Ya.port1.onmessage=Pe,Ze=function(){Zt.postMessage(null)}}else Ze=function(){Z(Pe,0)};function Mt(O,Y){F=Z(function(){O(c.unstable_now())},Y)}c.unstable_IdlePriority=5,c.unstable_ImmediatePriority=1,c.unstable_LowPriority=4,c.unstable_NormalPriority=3,c.unstable_Profiling=null,c.unstable_UserBlockingPriority=2,c.unstable_cancelCallback=function(O){O.callback=null},c.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ye=0<O?Math.floor(1e3/O):5},c.unstable_getCurrentPriorityLevel=function(){return B},c.unstable_next=function(O){switch(B){case 1:case 2:case 3:var Y=3;break;default:Y=B}var $=B;B=Y;try{return O()}finally{B=$}},c.unstable_requestPaint=function(){L=!0},c.unstable_runWithPriority=function(O,Y){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var $=B;B=O;try{return Y()}finally{B=$}},c.unstable_scheduleCallback=function(O,Y,$){var pe=c.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?pe+$:pe):$=pe,O){case 1:var xe=-1;break;case 2:xe=250;break;case 5:xe=1073741823;break;case 4:xe=1e4;break;default:xe=5e3}return xe=$+xe,O={id:E++,callback:Y,priorityLevel:O,startTime:$,expirationTime:xe,sortIndex:-1},$>pe?(O.sortIndex=$,o(h,O),d(p)===null&&O===d(h)&&(G?(H(F),F=-1):G=!0,Mt(Te,$-pe))):(O.sortIndex=xe,o(p,O),q||_||(q=!0,Oe||(Oe=!0,Ze()))),O},c.unstable_shouldYield=Fe,c.unstable_wrapCallback=function(O){var Y=B;return function(){var $=B;B=Y;try{return O.apply(this,arguments)}finally{B=$}}}})(ku)),ku}var dm;function hg(){return dm||(dm=1,Qu.exports=mg()),Qu.exports}var Zu={exports:{}},Ie={};var fm;function pg(){if(fm)return Ie;fm=1;var c=Fu();function o(p){var h="https://react.dev/errors/"+p;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var E=2;E<arguments.length;E++)h+="&args[]="+encodeURIComponent(arguments[E])}return"Minified React error #"+p+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(){}var s={d:{f:d,r:function(){throw Error(o(522))},D:d,C:d,L:d,m:d,X:d,S:d,M:d},p:0,findDOMNode:null},m=Symbol.for("react.portal");function g(p,h,E){var j=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:m,key:j==null?null:""+j,children:p,containerInfo:h,implementation:E}}var x=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function T(p,h){if(p==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Ie.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Ie.createPortal=function(p,h){var E=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(o(299));return g(p,h,null,E)},Ie.flushSync=function(p){var h=x.T,E=s.p;try{if(x.T=null,s.p=2,p)return p()}finally{x.T=h,s.p=E,s.d.f()}},Ie.preconnect=function(p,h){typeof p=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,s.d.C(p,h))},Ie.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},Ie.preinit=function(p,h){if(typeof p=="string"&&h&&typeof h.as=="string"){var E=h.as,j=T(E,h.crossOrigin),B=typeof h.integrity=="string"?h.integrity:void 0,_=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;E==="style"?s.d.S(p,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:j,integrity:B,fetchPriority:_}):E==="script"&&s.d.X(p,{crossOrigin:j,integrity:B,fetchPriority:_,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Ie.preinitModule=function(p,h){if(typeof p=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var E=T(h.as,h.crossOrigin);s.d.M(p,{crossOrigin:E,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&s.d.M(p)},Ie.preload=function(p,h){if(typeof p=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var E=h.as,j=T(E,h.crossOrigin);s.d.L(p,E,{crossOrigin:j,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Ie.preloadModule=function(p,h){if(typeof p=="string")if(h){var E=T(h.as,h.crossOrigin);s.d.m(p,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:E,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else s.d.m(p)},Ie.requestFormReset=function(p){s.d.r(p)},Ie.unstable_batchedUpdates=function(p,h){return p(h)},Ie.useFormState=function(p,h,E){return x.H.useFormState(p,h,E)},Ie.useFormStatus=function(){return x.H.useHostTransitionStatus()},Ie.version="19.2.3",Ie}var mm;function gg(){if(mm)return Zu.exports;mm=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(o){console.error(o)}}return c(),Zu.exports=pg(),Zu.exports}var hm;function vg(){if(hm)return Zn;hm=1;var c=hg(),o=Fu(),d=gg();function s(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function m(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function g(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function x(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function T(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function p(e){if(g(e)!==e)throw Error(s(188))}function h(e){var t=e.alternate;if(!t){if(t=g(e),t===null)throw Error(s(188));return t!==e?null:e}for(var a=e,l=t;;){var n=a.return;if(n===null)break;var i=n.alternate;if(i===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===a)return p(n),e;if(i===l)return p(n),t;i=i.sibling}throw Error(s(188))}if(a.return!==l.return)a=n,l=i;else{for(var u=!1,f=n.child;f;){if(f===a){u=!0,a=n,l=i;break}if(f===l){u=!0,l=n,a=i;break}f=f.sibling}if(!u){for(f=i.child;f;){if(f===a){u=!0,a=i,l=n;break}if(f===l){u=!0,l=i,a=n;break}f=f.sibling}if(!u)throw Error(s(189))}}if(a.alternate!==l)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:t}function E(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=E(e),t!==null)return t;e=e.sibling}return null}var j=Object.assign,B=Symbol.for("react.element"),_=Symbol.for("react.transitional.element"),q=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),L=Symbol.for("react.strict_mode"),Z=Symbol.for("react.profiler"),H=Symbol.for("react.consumer"),W=Symbol.for("react.context"),be=Symbol.for("react.forward_ref"),Te=Symbol.for("react.suspense"),Oe=Symbol.for("react.suspense_list"),F=Symbol.for("react.memo"),Ye=Symbol.for("react.lazy"),ke=Symbol.for("react.activity"),Fe=Symbol.for("react.memo_cache_sentinel"),Pe=Symbol.iterator;function Ze(e){return e===null||typeof e!="object"?null:(e=Pe&&e[Pe]||e["@@iterator"],typeof e=="function"?e:null)}var Ya=Symbol.for("react.client.reference");function Zt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ya?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case G:return"Fragment";case Z:return"Profiler";case L:return"StrictMode";case Te:return"Suspense";case Oe:return"SuspenseList";case ke:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case q:return"Portal";case W:return e.displayName||"Context";case H:return(e._context.displayName||"Context")+".Consumer";case be:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case F:return t=e.displayName||null,t!==null?t:Zt(e.type)||"Memo";case Ye:t=e._payload,e=e._init;try{return Zt(e(t))}catch{}}return null}var Mt=Array.isArray,O=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Y=d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$={pending:!1,data:null,method:null,action:null},pe=[],xe=-1;function b(e){return{current:e}}function U(e){0>xe||(e.current=pe[xe],pe[xe]=null,xe--)}function X(e,t){xe++,pe[xe]=e.current,e.current=t}var k=b(null),P=b(null),le=b(null),fe=b(null);function et(e,t){switch(X(le,t),X(P,e),X(k,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Cf(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Cf(t),e=Df(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}U(k),X(k,e)}function Me(){U(k),U(P),U(le)}function $l(e){e.memoizedState!==null&&X(fe,e);var t=k.current,a=Df(t,e.type);t!==a&&(X(P,e),X(k,a))}function In(e){P.current===e&&(U(k),U(P)),fe.current===e&&(U(fe),Ln._currentValue=$)}var Sr,ls;function Xa(e){if(Sr===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Sr=t&&t[1]||"",ls=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Sr+e+ls}var Nr=!1;function Er(e,t){if(!e||Nr)return"";Nr=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var w=function(){throw Error()};if(Object.defineProperty(w.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(w,[])}catch(C){var R=C}Reflect.construct(e,[],w)}else{try{w.call()}catch(C){R=C}e.call(w.prototype)}}else{try{throw Error()}catch(C){R=C}(w=e())&&typeof w.catch=="function"&&w.catch(function(){})}}catch(C){if(C&&R&&typeof C.stack=="string")return[C.stack,R.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),u=i[0],f=i[1];if(u&&f){var v=u.split(`
`),z=f.split(`
`);for(n=l=0;l<v.length&&!v[l].includes("DetermineComponentFrameRoot");)l++;for(;n<z.length&&!z[n].includes("DetermineComponentFrameRoot");)n++;if(l===v.length||n===z.length)for(l=v.length-1,n=z.length-1;1<=l&&0<=n&&v[l]!==z[n];)n--;for(;1<=l&&0<=n;l--,n--)if(v[l]!==z[n]){if(l!==1||n!==1)do if(l--,n--,0>n||v[l]!==z[n]){var D=`
`+v[l].replace(" at new "," at ");return e.displayName&&D.includes("<anonymous>")&&(D=D.replace("<anonymous>",e.displayName)),D}while(1<=l&&0<=n);break}}}finally{Nr=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Xa(a):""}function Ym(e,t){switch(e.tag){case 26:case 27:case 5:return Xa(e.type);case 16:return Xa("Lazy");case 13:return e.child!==t&&t!==null?Xa("Suspense Fallback"):Xa("Suspense");case 19:return Xa("SuspenseList");case 0:case 15:return Er(e.type,!1);case 11:return Er(e.type.render,!1);case 1:return Er(e.type,!0);case 31:return Xa("Activity");default:return""}}function ns(e){try{var t="",a=null;do t+=Ym(e,a),a=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Ar=Object.prototype.hasOwnProperty,zr=c.unstable_scheduleCallback,Tr=c.unstable_cancelCallback,Xm=c.unstable_shouldYield,Qm=c.unstable_requestPaint,dt=c.unstable_now,km=c.unstable_getCurrentPriorityLevel,is=c.unstable_ImmediatePriority,rs=c.unstable_UserBlockingPriority,Pn=c.unstable_NormalPriority,Zm=c.unstable_LowPriority,cs=c.unstable_IdlePriority,Vm=c.log,Km=c.unstable_setDisableYieldValue,Fl=null,ft=null;function ma(e){if(typeof Vm=="function"&&Km(e),ft&&typeof ft.setStrictMode=="function")try{ft.setStrictMode(Fl,e)}catch{}}var mt=Math.clz32?Math.clz32:$m,Jm=Math.log,Wm=Math.LN2;function $m(e){return e>>>=0,e===0?32:31-(Jm(e)/Wm|0)|0}var ei=256,ti=262144,ai=4194304;function Qa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function li(e,t,a){var l=e.pendingLanes;if(l===0)return 0;var n=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var f=l&134217727;return f!==0?(l=f&~i,l!==0?n=Qa(l):(u&=f,u!==0?n=Qa(u):a||(a=f&~e,a!==0&&(n=Qa(a))))):(f=l&~i,f!==0?n=Qa(f):u!==0?n=Qa(u):a||(a=l&~e,a!==0&&(n=Qa(a)))),n===0?0:t!==0&&t!==n&&(t&i)===0&&(i=n&-n,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:n}function Il(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Fm(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function us(){var e=ai;return ai<<=1,(ai&62914560)===0&&(ai=4194304),e}function Rr(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Pl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Im(e,t,a,l,n,i){var u=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var f=e.entanglements,v=e.expirationTimes,z=e.hiddenUpdates;for(a=u&~a;0<a;){var D=31-mt(a),w=1<<D;f[D]=0,v[D]=-1;var R=z[D];if(R!==null)for(z[D]=null,D=0;D<R.length;D++){var C=R[D];C!==null&&(C.lane&=-536870913)}a&=~w}l!==0&&ss(e,l,0),i!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~t))}function ss(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-mt(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|a&261930}function os(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var l=31-mt(a),n=1<<l;n&t|e[l]&t&&(e[l]|=t),a&=~n}}function ds(e,t){var a=t&-t;return a=(a&42)!==0?1:Cr(a),(a&(e.suspendedLanes|t))!==0?0:a}function Cr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Dr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function fs(){var e=Y.p;return e!==0?e:(e=window.event,e===void 0?32:Pf(e.type))}function ms(e,t){var a=Y.p;try{return Y.p=e,t()}finally{Y.p=a}}var ha=Math.random().toString(36).slice(2),Ve="__reactFiber$"+ha,lt="__reactProps$"+ha,cl="__reactContainer$"+ha,Or="__reactEvents$"+ha,Pm="__reactListeners$"+ha,eh="__reactHandles$"+ha,hs="__reactResources$"+ha,en="__reactMarker$"+ha;function Mr(e){delete e[Ve],delete e[lt],delete e[Or],delete e[Pm],delete e[eh]}function ul(e){var t=e[Ve];if(t)return t;for(var a=e.parentNode;a;){if(t=a[cl]||a[Ve]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Hf(e);e!==null;){if(a=e[Ve])return a;e=Hf(e)}return t}e=a,a=e.parentNode}return null}function sl(e){if(e=e[Ve]||e[cl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function tn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function ol(e){var t=e[hs];return t||(t=e[hs]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Xe(e){e[en]=!0}var ps=new Set,gs={};function ka(e,t){dl(e,t),dl(e+"Capture",t)}function dl(e,t){for(gs[e]=t,e=0;e<t.length;e++)ps.add(t[e])}var th=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),vs={},ys={};function ah(e){return Ar.call(ys,e)?!0:Ar.call(vs,e)?!1:th.test(e)?ys[e]=!0:(vs[e]=!0,!1)}function ni(e,t,a){if(ah(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function ii(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function Vt(e,t,a,l){if(l===null)e.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+l)}}function jt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function bs(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function lh(e,t,a){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,i=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(u){a=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function wr(e){if(!e._valueTracker){var t=bs(e)?"checked":"value";e._valueTracker=lh(e,t,""+e[t])}}function xs(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return e&&(l=bs(e)?e.checked?"true":"false":e.value),e=l,e!==a?(t.setValue(e),!0):!1}function ri(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var nh=/[\n"\\]/g;function St(e){return e.replace(nh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ur(e,t,a,l,n,i,u,f){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+jt(t)):e.value!==""+jt(t)&&(e.value=""+jt(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?_r(e,u,jt(t)):a!=null?_r(e,u,jt(a)):l!=null&&e.removeAttribute("value"),n==null&&i!=null&&(e.defaultChecked=!!i),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+jt(f):e.removeAttribute("name")}function js(e,t,a,l,n,i,u,f){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){wr(e);return}a=a!=null?""+jt(a):"",t=t!=null?""+jt(t):a,f||t===e.value||(e.value=t),e.defaultValue=t}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=f?e.checked:!!l,e.defaultChecked=!!l,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),wr(e)}function _r(e,t,a){t==="number"&&ri(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function fl(e,t,a,l){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&l&&(e[a].defaultSelected=!0)}else{for(a=""+jt(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,l&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function Ss(e,t,a){if(t!=null&&(t=""+jt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+jt(a):""}function Ns(e,t,a,l){if(t==null){if(l!=null){if(a!=null)throw Error(s(92));if(Mt(l)){if(1<l.length)throw Error(s(93));l=l[0]}a=l}a==null&&(a=""),t=a}a=jt(t),e.defaultValue=a,l=e.textContent,l===a&&l!==""&&l!==null&&(e.value=l),wr(e)}function ml(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var ih=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Es(e,t,a){var l=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,a):typeof a!="number"||a===0||ih.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function As(e,t,a){if(t!=null&&typeof t!="object")throw Error(s(62));if(e=e.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var n in t)l=t[n],t.hasOwnProperty(n)&&a[n]!==l&&Es(e,n,l)}else for(var i in t)t.hasOwnProperty(i)&&Es(e,i,t[i])}function Br(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var rh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ch=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ci(e){return ch.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Kt(){}var Hr=null;function qr(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var hl=null,pl=null;function zs(e){var t=sl(e);if(t&&(e=t.stateNode)){var a=e[lt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Ur(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+St(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==e&&l.form===e.form){var n=l[lt]||null;if(!n)throw Error(s(90));Ur(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)l=a[t],l.form===e.form&&xs(l)}break e;case"textarea":Ss(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&fl(e,!!a.multiple,t,!1)}}}var Gr=!1;function Ts(e,t,a){if(Gr)return e(t,a);Gr=!0;try{var l=e(t);return l}finally{if(Gr=!1,(hl!==null||pl!==null)&&(Ji(),hl&&(t=hl,e=pl,pl=hl=null,zs(t),e)))for(t=0;t<e.length;t++)zs(e[t])}}function an(e,t){var a=e.stateNode;if(a===null)return null;var l=a[lt]||null;if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,t,typeof a));return a}var Jt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lr=!1;if(Jt)try{var ln={};Object.defineProperty(ln,"passive",{get:function(){Lr=!0}}),window.addEventListener("test",ln,ln),window.removeEventListener("test",ln,ln)}catch{Lr=!1}var pa=null,Yr=null,ui=null;function Rs(){if(ui)return ui;var e,t=Yr,a=t.length,l,n="value"in pa?pa.value:pa.textContent,i=n.length;for(e=0;e<a&&t[e]===n[e];e++);var u=a-e;for(l=1;l<=u&&t[a-l]===n[i-l];l++);return ui=n.slice(e,1<l?1-l:void 0)}function si(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function oi(){return!0}function Cs(){return!1}function nt(e){function t(a,l,n,i,u){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(a=e[f],this[f]=a?a(i):i[f]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?oi:Cs,this.isPropagationStopped=Cs,this}return j(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=oi)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=oi)},persist:function(){},isPersistent:oi}),t}var Za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},di=nt(Za),nn=j({},Za,{view:0,detail:0}),uh=nt(nn),Xr,Qr,rn,fi=j({},nn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==rn&&(rn&&e.type==="mousemove"?(Xr=e.screenX-rn.screenX,Qr=e.screenY-rn.screenY):Qr=Xr=0,rn=e),Xr)},movementY:function(e){return"movementY"in e?e.movementY:Qr}}),Ds=nt(fi),sh=j({},fi,{dataTransfer:0}),oh=nt(sh),dh=j({},nn,{relatedTarget:0}),kr=nt(dh),fh=j({},Za,{animationName:0,elapsedTime:0,pseudoElement:0}),mh=nt(fh),hh=j({},Za,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ph=nt(hh),gh=j({},Za,{data:0}),Os=nt(gh),vh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function xh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=bh[e])?!!t[e]:!1}function Zr(){return xh}var jh=j({},nn,{key:function(e){if(e.key){var t=vh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=si(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?yh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zr,charCode:function(e){return e.type==="keypress"?si(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?si(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Sh=nt(jh),Nh=j({},fi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ms=nt(Nh),Eh=j({},nn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zr}),Ah=nt(Eh),zh=j({},Za,{propertyName:0,elapsedTime:0,pseudoElement:0}),Th=nt(zh),Rh=j({},fi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ch=nt(Rh),Dh=j({},Za,{newState:0,oldState:0}),Oh=nt(Dh),Mh=[9,13,27,32],Vr=Jt&&"CompositionEvent"in window,cn=null;Jt&&"documentMode"in document&&(cn=document.documentMode);var wh=Jt&&"TextEvent"in window&&!cn,ws=Jt&&(!Vr||cn&&8<cn&&11>=cn),Us=" ",_s=!1;function Bs(e,t){switch(e){case"keyup":return Mh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hs(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var gl=!1;function Uh(e,t){switch(e){case"compositionend":return Hs(t);case"keypress":return t.which!==32?null:(_s=!0,Us);case"textInput":return e=t.data,e===Us&&_s?null:e;default:return null}}function _h(e,t){if(gl)return e==="compositionend"||!Vr&&Bs(e,t)?(e=Rs(),ui=Yr=pa=null,gl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ws&&t.locale!=="ko"?null:t.data;default:return null}}var Bh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Bh[e.type]:t==="textarea"}function Gs(e,t,a,l){hl?pl?pl.push(l):pl=[l]:hl=l,t=tr(t,"onChange"),0<t.length&&(a=new di("onChange","change",null,a,l),e.push({event:a,listeners:t}))}var un=null,sn=null;function Hh(e){Nf(e,0)}function mi(e){var t=tn(e);if(xs(t))return e}function Ls(e,t){if(e==="change")return t}var Ys=!1;if(Jt){var Kr;if(Jt){var Jr="oninput"in document;if(!Jr){var Xs=document.createElement("div");Xs.setAttribute("oninput","return;"),Jr=typeof Xs.oninput=="function"}Kr=Jr}else Kr=!1;Ys=Kr&&(!document.documentMode||9<document.documentMode)}function Qs(){un&&(un.detachEvent("onpropertychange",ks),sn=un=null)}function ks(e){if(e.propertyName==="value"&&mi(sn)){var t=[];Gs(t,sn,e,qr(e)),Ts(Hh,t)}}function qh(e,t,a){e==="focusin"?(Qs(),un=t,sn=a,un.attachEvent("onpropertychange",ks)):e==="focusout"&&Qs()}function Gh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return mi(sn)}function Lh(e,t){if(e==="click")return mi(t)}function Yh(e,t){if(e==="input"||e==="change")return mi(t)}function Xh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ht=typeof Object.is=="function"?Object.is:Xh;function on(e,t){if(ht(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!Ar.call(t,n)||!ht(e[n],t[n]))return!1}return!0}function Zs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Vs(e,t){var a=Zs(e);e=0;for(var l;a;){if(a.nodeType===3){if(l=e+a.textContent.length,e<=t&&l>=t)return{node:a,offset:t-e};e=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Zs(a)}}function Ks(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ks(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Js(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ri(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=ri(e.document)}return t}function Wr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Qh=Jt&&"documentMode"in document&&11>=document.documentMode,vl=null,$r=null,dn=null,Fr=!1;function Ws(e,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Fr||vl==null||vl!==ri(l)||(l=vl,"selectionStart"in l&&Wr(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),dn&&on(dn,l)||(dn=l,l=tr($r,"onSelect"),0<l.length&&(t=new di("onSelect","select",null,t,a),e.push({event:t,listeners:l}),t.target=vl)))}function Va(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var yl={animationend:Va("Animation","AnimationEnd"),animationiteration:Va("Animation","AnimationIteration"),animationstart:Va("Animation","AnimationStart"),transitionrun:Va("Transition","TransitionRun"),transitionstart:Va("Transition","TransitionStart"),transitioncancel:Va("Transition","TransitionCancel"),transitionend:Va("Transition","TransitionEnd")},Ir={},$s={};Jt&&($s=document.createElement("div").style,"AnimationEvent"in window||(delete yl.animationend.animation,delete yl.animationiteration.animation,delete yl.animationstart.animation),"TransitionEvent"in window||delete yl.transitionend.transition);function Ka(e){if(Ir[e])return Ir[e];if(!yl[e])return e;var t=yl[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in $s)return Ir[e]=t[a];return e}var Fs=Ka("animationend"),Is=Ka("animationiteration"),Ps=Ka("animationstart"),kh=Ka("transitionrun"),Zh=Ka("transitionstart"),Vh=Ka("transitioncancel"),eo=Ka("transitionend"),to=new Map,Pr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Pr.push("scrollEnd");function wt(e,t){to.set(e,t),ka(t,[e])}var hi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Nt=[],bl=0,ec=0;function pi(){for(var e=bl,t=ec=bl=0;t<e;){var a=Nt[t];Nt[t++]=null;var l=Nt[t];Nt[t++]=null;var n=Nt[t];Nt[t++]=null;var i=Nt[t];if(Nt[t++]=null,l!==null&&n!==null){var u=l.pending;u===null?n.next=n:(n.next=u.next,u.next=n),l.pending=n}i!==0&&ao(a,n,i)}}function gi(e,t,a,l){Nt[bl++]=e,Nt[bl++]=t,Nt[bl++]=a,Nt[bl++]=l,ec|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function tc(e,t,a,l){return gi(e,t,a,l),vi(e)}function Ja(e,t){return gi(e,null,null,t),vi(e)}function ao(e,t,a){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a);for(var n=!1,i=e.return;i!==null;)i.childLanes|=a,l=i.alternate,l!==null&&(l.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(n=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,n&&t!==null&&(n=31-mt(a),e=i.hiddenUpdates,l=e[n],l===null?e[n]=[t]:l.push(t),t.lane=a|536870912),i):null}function vi(e){if(50<wn)throw wn=0,ou=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var xl={};function Kh(e,t,a,l){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pt(e,t,a,l){return new Kh(e,t,a,l)}function ac(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Wt(e,t){var a=e.alternate;return a===null?(a=pt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function lo(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function yi(e,t,a,l,n,i){var u=0;if(l=e,typeof e=="function")ac(e)&&(u=1);else if(typeof e=="string")u=Ip(e,a,k.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case ke:return e=pt(31,a,t,n),e.elementType=ke,e.lanes=i,e;case G:return Wa(a.children,n,i,t);case L:u=8,n|=24;break;case Z:return e=pt(12,a,t,n|2),e.elementType=Z,e.lanes=i,e;case Te:return e=pt(13,a,t,n),e.elementType=Te,e.lanes=i,e;case Oe:return e=pt(19,a,t,n),e.elementType=Oe,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case W:u=10;break e;case H:u=9;break e;case be:u=11;break e;case F:u=14;break e;case Ye:u=16,l=null;break e}u=29,a=Error(s(130,e===null?"null":typeof e,"")),l=null}return t=pt(u,a,t,n),t.elementType=e,t.type=l,t.lanes=i,t}function Wa(e,t,a,l){return e=pt(7,e,l,t),e.lanes=a,e}function lc(e,t,a){return e=pt(6,e,null,t),e.lanes=a,e}function no(e){var t=pt(18,null,null,0);return t.stateNode=e,t}function nc(e,t,a){return t=pt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var io=new WeakMap;function Et(e,t){if(typeof e=="object"&&e!==null){var a=io.get(e);return a!==void 0?a:(t={value:e,source:t,stack:ns(t)},io.set(e,t),t)}return{value:e,source:t,stack:ns(t)}}var jl=[],Sl=0,bi=null,fn=0,At=[],zt=0,ga=null,qt=1,Gt="";function $t(e,t){jl[Sl++]=fn,jl[Sl++]=bi,bi=e,fn=t}function ro(e,t,a){At[zt++]=qt,At[zt++]=Gt,At[zt++]=ga,ga=e;var l=qt;e=Gt;var n=32-mt(l)-1;l&=~(1<<n),a+=1;var i=32-mt(t)+n;if(30<i){var u=n-n%5;i=(l&(1<<u)-1).toString(32),l>>=u,n-=u,qt=1<<32-mt(t)+n|a<<n|l,Gt=i+e}else qt=1<<i|a<<n|l,Gt=e}function ic(e){e.return!==null&&($t(e,1),ro(e,1,0))}function rc(e){for(;e===bi;)bi=jl[--Sl],jl[Sl]=null,fn=jl[--Sl],jl[Sl]=null;for(;e===ga;)ga=At[--zt],At[zt]=null,Gt=At[--zt],At[zt]=null,qt=At[--zt],At[zt]=null}function co(e,t){At[zt++]=qt,At[zt++]=Gt,At[zt++]=ga,qt=t.id,Gt=t.overflow,ga=e}var Ke=null,Se=null,ue=!1,va=null,Tt=!1,cc=Error(s(519));function ya(e){var t=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw mn(Et(t,e)),cc}function uo(e){var t=e.stateNode,a=e.type,l=e.memoizedProps;switch(t[Ve]=e,t[lt]=l,a){case"dialog":ie("cancel",t),ie("close",t);break;case"iframe":case"object":case"embed":ie("load",t);break;case"video":case"audio":for(a=0;a<_n.length;a++)ie(_n[a],t);break;case"source":ie("error",t);break;case"img":case"image":case"link":ie("error",t),ie("load",t);break;case"details":ie("toggle",t);break;case"input":ie("invalid",t),js(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":ie("invalid",t);break;case"textarea":ie("invalid",t),Ns(t,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||l.suppressHydrationWarning===!0||Tf(t.textContent,a)?(l.popover!=null&&(ie("beforetoggle",t),ie("toggle",t)),l.onScroll!=null&&ie("scroll",t),l.onScrollEnd!=null&&ie("scrollend",t),l.onClick!=null&&(t.onclick=Kt),t=!0):t=!1,t||ya(e,!0)}function so(e){for(Ke=e.return;Ke;)switch(Ke.tag){case 5:case 31:case 13:Tt=!1;return;case 27:case 3:Tt=!0;return;default:Ke=Ke.return}}function Nl(e){if(e!==Ke)return!1;if(!ue)return so(e),ue=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Au(e.type,e.memoizedProps)),a=!a),a&&Se&&ya(e),so(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Se=Bf(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Se=Bf(e)}else t===27?(t=Se,Ma(e.type)?(e=Du,Du=null,Se=e):Se=t):Se=Ke?Ct(e.stateNode.nextSibling):null;return!0}function $a(){Se=Ke=null,ue=!1}function uc(){var e=va;return e!==null&&(ut===null?ut=e:ut.push.apply(ut,e),va=null),e}function mn(e){va===null?va=[e]:va.push(e)}var sc=b(null),Fa=null,Ft=null;function ba(e,t,a){X(sc,t._currentValue),t._currentValue=a}function It(e){e._currentValue=sc.current,U(sc)}function oc(e,t,a){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===a)break;e=e.return}}function dc(e,t,a,l){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var i=n.dependencies;if(i!==null){var u=n.child;i=i.firstContext;e:for(;i!==null;){var f=i;i=n;for(var v=0;v<t.length;v++)if(f.context===t[v]){i.lanes|=a,f=i.alternate,f!==null&&(f.lanes|=a),oc(i.return,a,e),l||(u=null);break e}i=f.next}}else if(n.tag===18){if(u=n.return,u===null)throw Error(s(341));u.lanes|=a,i=u.alternate,i!==null&&(i.lanes|=a),oc(u,a,e),u=null}else u=n.child;if(u!==null)u.return=n;else for(u=n;u!==null;){if(u===e){u=null;break}if(n=u.sibling,n!==null){n.return=u.return,u=n;break}u=u.return}n=u}}function El(e,t,a,l){e=null;for(var n=t,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var u=n.alternate;if(u===null)throw Error(s(387));if(u=u.memoizedProps,u!==null){var f=n.type;ht(n.pendingProps.value,u.value)||(e!==null?e.push(f):e=[f])}}else if(n===fe.current){if(u=n.alternate,u===null)throw Error(s(387));u.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(Ln):e=[Ln])}n=n.return}e!==null&&dc(t,e,a,l),t.flags|=262144}function xi(e){for(e=e.firstContext;e!==null;){if(!ht(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ia(e){Fa=e,Ft=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Je(e){return oo(Fa,e)}function ji(e,t){return Fa===null&&Ia(e),oo(e,t)}function oo(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Ft===null){if(e===null)throw Error(s(308));Ft=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ft=Ft.next=t;return a}var Jh=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},Wh=c.unstable_scheduleCallback,$h=c.unstable_NormalPriority,_e={$$typeof:W,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fc(){return{controller:new Jh,data:new Map,refCount:0}}function hn(e){e.refCount--,e.refCount===0&&Wh($h,function(){e.controller.abort()})}var pn=null,mc=0,Al=0,zl=null;function Fh(e,t){if(pn===null){var a=pn=[];mc=0,Al=gu(),zl={status:"pending",value:void 0,then:function(l){a.push(l)}}}return mc++,t.then(fo,fo),t}function fo(){if(--mc===0&&pn!==null){zl!==null&&(zl.status="fulfilled");var e=pn;pn=null,Al=0,zl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ih(e,t){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var mo=O.S;O.S=function(e,t){$d=dt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Fh(e,t),mo!==null&&mo(e,t)};var Pa=b(null);function hc(){var e=Pa.current;return e!==null?e:je.pooledCache}function Si(e,t){t===null?X(Pa,Pa.current):X(Pa,t.pool)}function ho(){var e=hc();return e===null?null:{parent:_e._currentValue,pool:e}}var Tl=Error(s(460)),pc=Error(s(474)),Ni=Error(s(542)),Ei={then:function(){}};function po(e){return e=e.status,e==="fulfilled"||e==="rejected"}function go(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Kt,Kt),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,yo(e),e;default:if(typeof t.status=="string")t.then(Kt,Kt);else{if(e=je,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=l}},function(l){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,yo(e),e}throw tl=t,Tl}}function el(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(tl=a,Tl):a}}var tl=null;function vo(){if(tl===null)throw Error(s(459));var e=tl;return tl=null,e}function yo(e){if(e===Tl||e===Ni)throw Error(s(483))}var Rl=null,gn=0;function Ai(e){var t=gn;return gn+=1,Rl===null&&(Rl=[]),go(Rl,e,t)}function vn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function zi(e,t){throw t.$$typeof===B?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function bo(e){function t(S,y){if(e){var A=S.deletions;A===null?(S.deletions=[y],S.flags|=16):A.push(y)}}function a(S,y){if(!e)return null;for(;y!==null;)t(S,y),y=y.sibling;return null}function l(S){for(var y=new Map;S!==null;)S.key!==null?y.set(S.key,S):y.set(S.index,S),S=S.sibling;return y}function n(S,y){return S=Wt(S,y),S.index=0,S.sibling=null,S}function i(S,y,A){return S.index=A,e?(A=S.alternate,A!==null?(A=A.index,A<y?(S.flags|=67108866,y):A):(S.flags|=67108866,y)):(S.flags|=1048576,y)}function u(S){return e&&S.alternate===null&&(S.flags|=67108866),S}function f(S,y,A,M){return y===null||y.tag!==6?(y=lc(A,S.mode,M),y.return=S,y):(y=n(y,A),y.return=S,y)}function v(S,y,A,M){var K=A.type;return K===G?D(S,y,A.props.children,M,A.key):y!==null&&(y.elementType===K||typeof K=="object"&&K!==null&&K.$$typeof===Ye&&el(K)===y.type)?(y=n(y,A.props),vn(y,A),y.return=S,y):(y=yi(A.type,A.key,A.props,null,S.mode,M),vn(y,A),y.return=S,y)}function z(S,y,A,M){return y===null||y.tag!==4||y.stateNode.containerInfo!==A.containerInfo||y.stateNode.implementation!==A.implementation?(y=nc(A,S.mode,M),y.return=S,y):(y=n(y,A.children||[]),y.return=S,y)}function D(S,y,A,M,K){return y===null||y.tag!==7?(y=Wa(A,S.mode,M,K),y.return=S,y):(y=n(y,A),y.return=S,y)}function w(S,y,A){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return y=lc(""+y,S.mode,A),y.return=S,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case _:return A=yi(y.type,y.key,y.props,null,S.mode,A),vn(A,y),A.return=S,A;case q:return y=nc(y,S.mode,A),y.return=S,y;case Ye:return y=el(y),w(S,y,A)}if(Mt(y)||Ze(y))return y=Wa(y,S.mode,A,null),y.return=S,y;if(typeof y.then=="function")return w(S,Ai(y),A);if(y.$$typeof===W)return w(S,ji(S,y),A);zi(S,y)}return null}function R(S,y,A,M){var K=y!==null?y.key:null;if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return K!==null?null:f(S,y,""+A,M);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case _:return A.key===K?v(S,y,A,M):null;case q:return A.key===K?z(S,y,A,M):null;case Ye:return A=el(A),R(S,y,A,M)}if(Mt(A)||Ze(A))return K!==null?null:D(S,y,A,M,null);if(typeof A.then=="function")return R(S,y,Ai(A),M);if(A.$$typeof===W)return R(S,y,ji(S,A),M);zi(S,A)}return null}function C(S,y,A,M,K){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return S=S.get(A)||null,f(y,S,""+M,K);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case _:return S=S.get(M.key===null?A:M.key)||null,v(y,S,M,K);case q:return S=S.get(M.key===null?A:M.key)||null,z(y,S,M,K);case Ye:return M=el(M),C(S,y,A,M,K)}if(Mt(M)||Ze(M))return S=S.get(A)||null,D(y,S,M,K,null);if(typeof M.then=="function")return C(S,y,A,Ai(M),K);if(M.$$typeof===W)return C(S,y,A,ji(y,M),K);zi(y,M)}return null}function Q(S,y,A,M){for(var K=null,se=null,V=y,te=y=0,ce=null;V!==null&&te<A.length;te++){V.index>te?(ce=V,V=null):ce=V.sibling;var oe=R(S,V,A[te],M);if(oe===null){V===null&&(V=ce);break}e&&V&&oe.alternate===null&&t(S,V),y=i(oe,y,te),se===null?K=oe:se.sibling=oe,se=oe,V=ce}if(te===A.length)return a(S,V),ue&&$t(S,te),K;if(V===null){for(;te<A.length;te++)V=w(S,A[te],M),V!==null&&(y=i(V,y,te),se===null?K=V:se.sibling=V,se=V);return ue&&$t(S,te),K}for(V=l(V);te<A.length;te++)ce=C(V,S,te,A[te],M),ce!==null&&(e&&ce.alternate!==null&&V.delete(ce.key===null?te:ce.key),y=i(ce,y,te),se===null?K=ce:se.sibling=ce,se=ce);return e&&V.forEach(function(Ha){return t(S,Ha)}),ue&&$t(S,te),K}function J(S,y,A,M){if(A==null)throw Error(s(151));for(var K=null,se=null,V=y,te=y=0,ce=null,oe=A.next();V!==null&&!oe.done;te++,oe=A.next()){V.index>te?(ce=V,V=null):ce=V.sibling;var Ha=R(S,V,oe.value,M);if(Ha===null){V===null&&(V=ce);break}e&&V&&Ha.alternate===null&&t(S,V),y=i(Ha,y,te),se===null?K=Ha:se.sibling=Ha,se=Ha,V=ce}if(oe.done)return a(S,V),ue&&$t(S,te),K;if(V===null){for(;!oe.done;te++,oe=A.next())oe=w(S,oe.value,M),oe!==null&&(y=i(oe,y,te),se===null?K=oe:se.sibling=oe,se=oe);return ue&&$t(S,te),K}for(V=l(V);!oe.done;te++,oe=A.next())oe=C(V,S,te,oe.value,M),oe!==null&&(e&&oe.alternate!==null&&V.delete(oe.key===null?te:oe.key),y=i(oe,y,te),se===null?K=oe:se.sibling=oe,se=oe);return e&&V.forEach(function(sg){return t(S,sg)}),ue&&$t(S,te),K}function ye(S,y,A,M){if(typeof A=="object"&&A!==null&&A.type===G&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case _:e:{for(var K=A.key;y!==null;){if(y.key===K){if(K=A.type,K===G){if(y.tag===7){a(S,y.sibling),M=n(y,A.props.children),M.return=S,S=M;break e}}else if(y.elementType===K||typeof K=="object"&&K!==null&&K.$$typeof===Ye&&el(K)===y.type){a(S,y.sibling),M=n(y,A.props),vn(M,A),M.return=S,S=M;break e}a(S,y);break}else t(S,y);y=y.sibling}A.type===G?(M=Wa(A.props.children,S.mode,M,A.key),M.return=S,S=M):(M=yi(A.type,A.key,A.props,null,S.mode,M),vn(M,A),M.return=S,S=M)}return u(S);case q:e:{for(K=A.key;y!==null;){if(y.key===K)if(y.tag===4&&y.stateNode.containerInfo===A.containerInfo&&y.stateNode.implementation===A.implementation){a(S,y.sibling),M=n(y,A.children||[]),M.return=S,S=M;break e}else{a(S,y);break}else t(S,y);y=y.sibling}M=nc(A,S.mode,M),M.return=S,S=M}return u(S);case Ye:return A=el(A),ye(S,y,A,M)}if(Mt(A))return Q(S,y,A,M);if(Ze(A)){if(K=Ze(A),typeof K!="function")throw Error(s(150));return A=K.call(A),J(S,y,A,M)}if(typeof A.then=="function")return ye(S,y,Ai(A),M);if(A.$$typeof===W)return ye(S,y,ji(S,A),M);zi(S,A)}return typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint"?(A=""+A,y!==null&&y.tag===6?(a(S,y.sibling),M=n(y,A),M.return=S,S=M):(a(S,y),M=lc(A,S.mode,M),M.return=S,S=M),u(S)):a(S,y)}return function(S,y,A,M){try{gn=0;var K=ye(S,y,A,M);return Rl=null,K}catch(V){if(V===Tl||V===Ni)throw V;var se=pt(29,V,null,S.mode);return se.lanes=M,se.return=S,se}finally{}}}var al=bo(!0),xo=bo(!1),xa=!1;function gc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ja(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Sa(e,t,a){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(de&2)!==0){var n=l.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),l.pending=t,t=vi(e),ao(e,null,a),t}return gi(e,l,t,a),vi(e)}function yn(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,os(e,a)}}function yc(e,t){var a=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?n=i=u:i=i.next=u,a=a.next}while(a!==null);i===null?n=i=t:i=i.next=t}else n=i=t;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var bc=!1;function bn(){if(bc){var e=zl;if(e!==null)throw e}}function xn(e,t,a,l){bc=!1;var n=e.updateQueue;xa=!1;var i=n.firstBaseUpdate,u=n.lastBaseUpdate,f=n.shared.pending;if(f!==null){n.shared.pending=null;var v=f,z=v.next;v.next=null,u===null?i=z:u.next=z,u=v;var D=e.alternate;D!==null&&(D=D.updateQueue,f=D.lastBaseUpdate,f!==u&&(f===null?D.firstBaseUpdate=z:f.next=z,D.lastBaseUpdate=v))}if(i!==null){var w=n.baseState;u=0,D=z=v=null,f=i;do{var R=f.lane&-536870913,C=R!==f.lane;if(C?(re&R)===R:(l&R)===R){R!==0&&R===Al&&(bc=!0),D!==null&&(D=D.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var Q=e,J=f;R=t;var ye=a;switch(J.tag){case 1:if(Q=J.payload,typeof Q=="function"){w=Q.call(ye,w,R);break e}w=Q;break e;case 3:Q.flags=Q.flags&-65537|128;case 0:if(Q=J.payload,R=typeof Q=="function"?Q.call(ye,w,R):Q,R==null)break e;w=j({},w,R);break e;case 2:xa=!0}}R=f.callback,R!==null&&(e.flags|=64,C&&(e.flags|=8192),C=n.callbacks,C===null?n.callbacks=[R]:C.push(R))}else C={lane:R,tag:f.tag,payload:f.payload,callback:f.callback,next:null},D===null?(z=D=C,v=w):D=D.next=C,u|=R;if(f=f.next,f===null){if(f=n.shared.pending,f===null)break;C=f,f=C.next,C.next=null,n.lastBaseUpdate=C,n.shared.pending=null}}while(!0);D===null&&(v=w),n.baseState=v,n.firstBaseUpdate=z,n.lastBaseUpdate=D,i===null&&(n.shared.lanes=0),Ta|=u,e.lanes=u,e.memoizedState=w}}function jo(e,t){if(typeof e!="function")throw Error(s(191,e));e.call(t)}function So(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)jo(a[e],t)}var Cl=b(null),Ti=b(0);function No(e,t){e=ca,X(Ti,e),X(Cl,t),ca=e|t.baseLanes}function xc(){X(Ti,ca),X(Cl,Cl.current)}function jc(){ca=Ti.current,U(Cl),U(Ti)}var gt=b(null),Rt=null;function Na(e){var t=e.alternate;X(we,we.current&1),X(gt,e),Rt===null&&(t===null||Cl.current!==null||t.memoizedState!==null)&&(Rt=e)}function Sc(e){X(we,we.current),X(gt,e),Rt===null&&(Rt=e)}function Eo(e){e.tag===22?(X(we,we.current),X(gt,e),Rt===null&&(Rt=e)):Ea()}function Ea(){X(we,we.current),X(gt,gt.current)}function vt(e){U(gt),Rt===e&&(Rt=null),U(we)}var we=b(0);function Ri(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Ru(a)||Cu(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Pt=0,ee=null,ge=null,Be=null,Ci=!1,Dl=!1,ll=!1,Di=0,jn=0,Ol=null,Ph=0;function Ce(){throw Error(s(321))}function Nc(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!ht(e[a],t[a]))return!1;return!0}function Ec(e,t,a,l,n,i){return Pt=i,ee=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,O.H=e===null||e.memoizedState===null?cd:Gc,ll=!1,i=a(l,n),ll=!1,Dl&&(i=zo(t,a,l,n)),Ao(e),i}function Ao(e){O.H=En;var t=ge!==null&&ge.next!==null;if(Pt=0,Be=ge=ee=null,Ci=!1,jn=0,Ol=null,t)throw Error(s(300));e===null||He||(e=e.dependencies,e!==null&&xi(e)&&(He=!0))}function zo(e,t,a,l){ee=e;var n=0;do{if(Dl&&(Ol=null),jn=0,Dl=!1,25<=n)throw Error(s(301));if(n+=1,Be=ge=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}O.H=ud,i=t(a,l)}while(Dl);return i}function ep(){var e=O.H,t=e.useState()[0];return t=typeof t.then=="function"?Sn(t):t,e=e.useState()[0],(ge!==null?ge.memoizedState:null)!==e&&(ee.flags|=1024),t}function Ac(){var e=Di!==0;return Di=0,e}function zc(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Tc(e){if(Ci){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ci=!1}Pt=0,Be=ge=ee=null,Dl=!1,jn=Di=0,Ol=null}function tt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Be===null?ee.memoizedState=Be=e:Be=Be.next=e,Be}function Ue(){if(ge===null){var e=ee.alternate;e=e!==null?e.memoizedState:null}else e=ge.next;var t=Be===null?ee.memoizedState:Be.next;if(t!==null)Be=t,ge=e;else{if(e===null)throw ee.alternate===null?Error(s(467)):Error(s(310));ge=e,e={memoizedState:ge.memoizedState,baseState:ge.baseState,baseQueue:ge.baseQueue,queue:ge.queue,next:null},Be===null?ee.memoizedState=Be=e:Be=Be.next=e}return Be}function Oi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Sn(e){var t=jn;return jn+=1,Ol===null&&(Ol=[]),e=go(Ol,e,t),t=ee,(Be===null?t.memoizedState:Be.next)===null&&(t=t.alternate,O.H=t===null||t.memoizedState===null?cd:Gc),e}function Mi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Sn(e);if(e.$$typeof===W)return Je(e)}throw Error(s(438,String(e)))}function Rc(e){var t=null,a=ee.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var l=ee.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Oi(),ee.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),l=0;l<e;l++)a[l]=Fe;return t.index++,a}function ea(e,t){return typeof t=="function"?t(e):t}function wi(e){var t=Ue();return Cc(t,ge,e)}function Cc(e,t,a){var l=e.queue;if(l===null)throw Error(s(311));l.lastRenderedReducer=a;var n=e.baseQueue,i=l.pending;if(i!==null){if(n!==null){var u=n.next;n.next=i.next,i.next=u}t.baseQueue=n=i,l.pending=null}if(i=e.baseState,n===null)e.memoizedState=i;else{t=n.next;var f=u=null,v=null,z=t,D=!1;do{var w=z.lane&-536870913;if(w!==z.lane?(re&w)===w:(Pt&w)===w){var R=z.revertLane;if(R===0)v!==null&&(v=v.next={lane:0,revertLane:0,gesture:null,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null}),w===Al&&(D=!0);else if((Pt&R)===R){z=z.next,R===Al&&(D=!0);continue}else w={lane:0,revertLane:z.revertLane,gesture:null,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null},v===null?(f=v=w,u=i):v=v.next=w,ee.lanes|=R,Ta|=R;w=z.action,ll&&a(i,w),i=z.hasEagerState?z.eagerState:a(i,w)}else R={lane:w,revertLane:z.revertLane,gesture:z.gesture,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null},v===null?(f=v=R,u=i):v=v.next=R,ee.lanes|=w,Ta|=w;z=z.next}while(z!==null&&z!==t);if(v===null?u=i:v.next=f,!ht(i,e.memoizedState)&&(He=!0,D&&(a=zl,a!==null)))throw a;e.memoizedState=i,e.baseState=u,e.baseQueue=v,l.lastRenderedState=i}return n===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Dc(e){var t=Ue(),a=t.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var l=a.dispatch,n=a.pending,i=t.memoizedState;if(n!==null){a.pending=null;var u=n=n.next;do i=e(i,u.action),u=u.next;while(u!==n);ht(i,t.memoizedState)||(He=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,l]}function To(e,t,a){var l=ee,n=Ue(),i=ue;if(i){if(a===void 0)throw Error(s(407));a=a()}else a=t();var u=!ht((ge||n).memoizedState,a);if(u&&(n.memoizedState=a,He=!0),n=n.queue,wc(Do.bind(null,l,n,e),[e]),n.getSnapshot!==t||u||Be!==null&&Be.memoizedState.tag&1){if(l.flags|=2048,Ml(9,{destroy:void 0},Co.bind(null,l,n,a,t),null),je===null)throw Error(s(349));i||(Pt&127)!==0||Ro(l,t,a)}return a}function Ro(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ee.updateQueue,t===null?(t=Oi(),ee.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Co(e,t,a,l){t.value=a,t.getSnapshot=l,Oo(t)&&Mo(e)}function Do(e,t,a){return a(function(){Oo(t)&&Mo(e)})}function Oo(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!ht(e,a)}catch{return!0}}function Mo(e){var t=Ja(e,2);t!==null&&st(t,e,2)}function Oc(e){var t=tt();if(typeof e=="function"){var a=e;if(e=a(),ll){ma(!0);try{a()}finally{ma(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ea,lastRenderedState:e},t}function wo(e,t,a,l){return e.baseState=a,Cc(e,ge,typeof l=="function"?l:ea)}function tp(e,t,a,l,n){if(Bi(e))throw Error(s(485));if(e=t.action,e!==null){var i={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};O.T!==null?a(!0):i.isTransition=!1,l(i),a=t.pending,a===null?(i.next=t.pending=i,Uo(t,i)):(i.next=a.next,t.pending=a.next=i)}}function Uo(e,t){var a=t.action,l=t.payload,n=e.state;if(t.isTransition){var i=O.T,u={};O.T=u;try{var f=a(n,l),v=O.S;v!==null&&v(u,f),_o(e,t,f)}catch(z){Mc(e,t,z)}finally{i!==null&&u.types!==null&&(i.types=u.types),O.T=i}}else try{i=a(n,l),_o(e,t,i)}catch(z){Mc(e,t,z)}}function _o(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){Bo(e,t,l)},function(l){return Mc(e,t,l)}):Bo(e,t,a)}function Bo(e,t,a){t.status="fulfilled",t.value=a,Ho(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Uo(e,a)))}function Mc(e,t,a){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=a,Ho(t),t=t.next;while(t!==l)}e.action=null}function Ho(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function qo(e,t){return t}function Go(e,t){if(ue){var a=je.formState;if(a!==null){e:{var l=ee;if(ue){if(Se){t:{for(var n=Se,i=Tt;n.nodeType!==8;){if(!i){n=null;break t}if(n=Ct(n.nextSibling),n===null){n=null;break t}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){Se=Ct(n.nextSibling),l=n.data==="F!";break e}}ya(l)}l=!1}l&&(t=a[0])}}return a=tt(),a.memoizedState=a.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qo,lastRenderedState:t},a.queue=l,a=nd.bind(null,ee,l),l.dispatch=a,l=Oc(!1),i=qc.bind(null,ee,!1,l.queue),l=tt(),n={state:t,dispatch:null,action:e,pending:null},l.queue=n,a=tp.bind(null,ee,n,i,a),n.dispatch=a,l.memoizedState=e,[t,a,!1]}function Lo(e){var t=Ue();return Yo(t,ge,e)}function Yo(e,t,a){if(t=Cc(e,t,qo)[0],e=wi(ea)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=Sn(t)}catch(u){throw u===Tl?Ni:u}else l=t;t=Ue();var n=t.queue,i=n.dispatch;return a!==t.memoizedState&&(ee.flags|=2048,Ml(9,{destroy:void 0},ap.bind(null,n,a),null)),[l,i,e]}function ap(e,t){e.action=t}function Xo(e){var t=Ue(),a=ge;if(a!==null)return Yo(t,a,e);Ue(),t=t.memoizedState,a=Ue();var l=a.queue.dispatch;return a.memoizedState=e,[t,l,!1]}function Ml(e,t,a,l){return e={tag:e,create:a,deps:l,inst:t,next:null},t=ee.updateQueue,t===null&&(t=Oi(),ee.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(l=a.next,a.next=e,e.next=l,t.lastEffect=e),e}function Qo(){return Ue().memoizedState}function Ui(e,t,a,l){var n=tt();ee.flags|=e,n.memoizedState=Ml(1|t,{destroy:void 0},a,l===void 0?null:l)}function _i(e,t,a,l){var n=Ue();l=l===void 0?null:l;var i=n.memoizedState.inst;ge!==null&&l!==null&&Nc(l,ge.memoizedState.deps)?n.memoizedState=Ml(t,i,a,l):(ee.flags|=e,n.memoizedState=Ml(1|t,i,a,l))}function ko(e,t){Ui(8390656,8,e,t)}function wc(e,t){_i(2048,8,e,t)}function lp(e){ee.flags|=4;var t=ee.updateQueue;if(t===null)t=Oi(),ee.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Zo(e){var t=Ue().memoizedState;return lp({ref:t,nextImpl:e}),function(){if((de&2)!==0)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function Vo(e,t){return _i(4,2,e,t)}function Ko(e,t){return _i(4,4,e,t)}function Jo(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Wo(e,t,a){a=a!=null?a.concat([e]):null,_i(4,4,Jo.bind(null,t,e),a)}function Uc(){}function $o(e,t){var a=Ue();t=t===void 0?null:t;var l=a.memoizedState;return t!==null&&Nc(t,l[1])?l[0]:(a.memoizedState=[e,t],e)}function Fo(e,t){var a=Ue();t=t===void 0?null:t;var l=a.memoizedState;if(t!==null&&Nc(t,l[1]))return l[0];if(l=e(),ll){ma(!0);try{e()}finally{ma(!1)}}return a.memoizedState=[l,t],l}function _c(e,t,a){return a===void 0||(Pt&1073741824)!==0&&(re&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=Id(),ee.lanes|=e,Ta|=e,a)}function Io(e,t,a,l){return ht(a,t)?a:Cl.current!==null?(e=_c(e,a,l),ht(e,t)||(He=!0),e):(Pt&42)===0||(Pt&1073741824)!==0&&(re&261930)===0?(He=!0,e.memoizedState=a):(e=Id(),ee.lanes|=e,Ta|=e,t)}function Po(e,t,a,l,n){var i=Y.p;Y.p=i!==0&&8>i?i:8;var u=O.T,f={};O.T=f,qc(e,!1,t,a);try{var v=n(),z=O.S;if(z!==null&&z(f,v),v!==null&&typeof v=="object"&&typeof v.then=="function"){var D=Ih(v,l);Nn(e,t,D,xt(e))}else Nn(e,t,l,xt(e))}catch(w){Nn(e,t,{then:function(){},status:"rejected",reason:w},xt())}finally{Y.p=i,u!==null&&f.types!==null&&(u.types=f.types),O.T=u}}function np(){}function Bc(e,t,a,l){if(e.tag!==5)throw Error(s(476));var n=ed(e).queue;Po(e,n,t,$,a===null?np:function(){return td(e),a(l)})}function ed(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:$,baseState:$,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ea,lastRenderedState:$},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ea,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function td(e){var t=ed(e);t.next===null&&(t=e.alternate.memoizedState),Nn(e,t.next.queue,{},xt())}function Hc(){return Je(Ln)}function ad(){return Ue().memoizedState}function ld(){return Ue().memoizedState}function ip(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=xt();e=ja(a);var l=Sa(t,e,a);l!==null&&(st(l,t,a),yn(l,t,a)),t={cache:fc()},e.payload=t;return}t=t.return}}function rp(e,t,a){var l=xt();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Bi(e)?id(t,a):(a=tc(e,t,a,l),a!==null&&(st(a,e,l),rd(a,t,l)))}function nd(e,t,a){var l=xt();Nn(e,t,a,l)}function Nn(e,t,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Bi(e))id(t,n);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,f=i(u,a);if(n.hasEagerState=!0,n.eagerState=f,ht(f,u))return gi(e,t,n,0),je===null&&pi(),!1}catch{}finally{}if(a=tc(e,t,n,l),a!==null)return st(a,e,l),rd(a,t,l),!0}return!1}function qc(e,t,a,l){if(l={lane:2,revertLane:gu(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Bi(e)){if(t)throw Error(s(479))}else t=tc(e,a,l,2),t!==null&&st(t,e,2)}function Bi(e){var t=e.alternate;return e===ee||t!==null&&t===ee}function id(e,t){Dl=Ci=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function rd(e,t,a){if((a&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,os(e,a)}}var En={readContext:Je,use:Mi,useCallback:Ce,useContext:Ce,useEffect:Ce,useImperativeHandle:Ce,useLayoutEffect:Ce,useInsertionEffect:Ce,useMemo:Ce,useReducer:Ce,useRef:Ce,useState:Ce,useDebugValue:Ce,useDeferredValue:Ce,useTransition:Ce,useSyncExternalStore:Ce,useId:Ce,useHostTransitionStatus:Ce,useFormState:Ce,useActionState:Ce,useOptimistic:Ce,useMemoCache:Ce,useCacheRefresh:Ce};En.useEffectEvent=Ce;var cd={readContext:Je,use:Mi,useCallback:function(e,t){return tt().memoizedState=[e,t===void 0?null:t],e},useContext:Je,useEffect:ko,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Ui(4194308,4,Jo.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Ui(4194308,4,e,t)},useInsertionEffect:function(e,t){Ui(4,2,e,t)},useMemo:function(e,t){var a=tt();t=t===void 0?null:t;var l=e();if(ll){ma(!0);try{e()}finally{ma(!1)}}return a.memoizedState=[l,t],l},useReducer:function(e,t,a){var l=tt();if(a!==void 0){var n=a(t);if(ll){ma(!0);try{a(t)}finally{ma(!1)}}}else n=t;return l.memoizedState=l.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},l.queue=e,e=e.dispatch=rp.bind(null,ee,e),[l.memoizedState,e]},useRef:function(e){var t=tt();return e={current:e},t.memoizedState=e},useState:function(e){e=Oc(e);var t=e.queue,a=nd.bind(null,ee,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Uc,useDeferredValue:function(e,t){var a=tt();return _c(a,e,t)},useTransition:function(){var e=Oc(!1);return e=Po.bind(null,ee,e.queue,!0,!1),tt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var l=ee,n=tt();if(ue){if(a===void 0)throw Error(s(407));a=a()}else{if(a=t(),je===null)throw Error(s(349));(re&127)!==0||Ro(l,t,a)}n.memoizedState=a;var i={value:a,getSnapshot:t};return n.queue=i,ko(Do.bind(null,l,i,e),[e]),l.flags|=2048,Ml(9,{destroy:void 0},Co.bind(null,l,i,a,t),null),a},useId:function(){var e=tt(),t=je.identifierPrefix;if(ue){var a=Gt,l=qt;a=(l&~(1<<32-mt(l)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Di++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Ph++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Hc,useFormState:Go,useActionState:Go,useOptimistic:function(e){var t=tt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=qc.bind(null,ee,!0,a),a.dispatch=t,[e,t]},useMemoCache:Rc,useCacheRefresh:function(){return tt().memoizedState=ip.bind(null,ee)},useEffectEvent:function(e){var t=tt(),a={impl:e};return t.memoizedState=a,function(){if((de&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Gc={readContext:Je,use:Mi,useCallback:$o,useContext:Je,useEffect:wc,useImperativeHandle:Wo,useInsertionEffect:Vo,useLayoutEffect:Ko,useMemo:Fo,useReducer:wi,useRef:Qo,useState:function(){return wi(ea)},useDebugValue:Uc,useDeferredValue:function(e,t){var a=Ue();return Io(a,ge.memoizedState,e,t)},useTransition:function(){var e=wi(ea)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:Sn(e),t]},useSyncExternalStore:To,useId:ad,useHostTransitionStatus:Hc,useFormState:Lo,useActionState:Lo,useOptimistic:function(e,t){var a=Ue();return wo(a,ge,e,t)},useMemoCache:Rc,useCacheRefresh:ld};Gc.useEffectEvent=Zo;var ud={readContext:Je,use:Mi,useCallback:$o,useContext:Je,useEffect:wc,useImperativeHandle:Wo,useInsertionEffect:Vo,useLayoutEffect:Ko,useMemo:Fo,useReducer:Dc,useRef:Qo,useState:function(){return Dc(ea)},useDebugValue:Uc,useDeferredValue:function(e,t){var a=Ue();return ge===null?_c(a,e,t):Io(a,ge.memoizedState,e,t)},useTransition:function(){var e=Dc(ea)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:Sn(e),t]},useSyncExternalStore:To,useId:ad,useHostTransitionStatus:Hc,useFormState:Xo,useActionState:Xo,useOptimistic:function(e,t){var a=Ue();return ge!==null?wo(a,ge,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Rc,useCacheRefresh:ld};ud.useEffectEvent=Zo;function Lc(e,t,a,l){t=e.memoizedState,a=a(l,t),a=a==null?t:j({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Yc={enqueueSetState:function(e,t,a){e=e._reactInternals;var l=xt(),n=ja(l);n.payload=t,a!=null&&(n.callback=a),t=Sa(e,n,l),t!==null&&(st(t,e,l),yn(t,e,l))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var l=xt(),n=ja(l);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=Sa(e,n,l),t!==null&&(st(t,e,l),yn(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=xt(),l=ja(a);l.tag=2,t!=null&&(l.callback=t),t=Sa(e,l,a),t!==null&&(st(t,e,a),yn(t,e,a))}};function sd(e,t,a,l,n,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,i,u):t.prototype&&t.prototype.isPureReactComponent?!on(a,l)||!on(n,i):!0}function od(e,t,a,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==e&&Yc.enqueueReplaceState(t,t.state,null)}function nl(e,t){var a=t;if("ref"in t){a={};for(var l in t)l!=="ref"&&(a[l]=t[l])}if(e=e.defaultProps){a===t&&(a=j({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}function dd(e){hi(e)}function fd(e){console.error(e)}function md(e){hi(e)}function Hi(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function hd(e,t,a){try{var l=e.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function Xc(e,t,a){return a=ja(a),a.tag=3,a.payload={element:null},a.callback=function(){Hi(e,t)},a}function pd(e){return e=ja(e),e.tag=3,e}function gd(e,t,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var i=l.value;e.payload=function(){return n(i)},e.callback=function(){hd(t,a,l)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){hd(t,a,l),typeof n!="function"&&(Ra===null?Ra=new Set([this]):Ra.add(this));var f=l.stack;this.componentDidCatch(l.value,{componentStack:f!==null?f:""})})}function cp(e,t,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=a.alternate,t!==null&&El(t,a,n,!0),a=gt.current,a!==null){switch(a.tag){case 31:case 13:return Rt===null?Wi():a.alternate===null&&De===0&&(De=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===Ei?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([l]):t.add(l),mu(e,l,n)),!1;case 22:return a.flags|=65536,l===Ei?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([l]):a.add(l)),mu(e,l,n)),!1}throw Error(s(435,a.tag))}return mu(e,l,n),Wi(),!1}if(ue)return t=gt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,l!==cc&&(e=Error(s(422),{cause:l}),mn(Et(e,a)))):(l!==cc&&(t=Error(s(423),{cause:l}),mn(Et(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,l=Et(l,a),n=Xc(e.stateNode,l,n),yc(e,n),De!==4&&(De=2)),!1;var i=Error(s(520),{cause:l});if(i=Et(i,a),Mn===null?Mn=[i]:Mn.push(i),De!==4&&(De=2),t===null)return!0;l=Et(l,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=Xc(a.stateNode,l,e),yc(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Ra===null||!Ra.has(i))))return a.flags|=65536,n&=-n,a.lanes|=n,n=pd(n),gd(n,e,a,l),yc(a,n),!1}a=a.return}while(a!==null);return!1}var Qc=Error(s(461)),He=!1;function We(e,t,a,l){t.child=e===null?xo(t,null,a,l):al(t,e.child,a,l)}function vd(e,t,a,l,n){a=a.render;var i=t.ref;if("ref"in l){var u={};for(var f in l)f!=="ref"&&(u[f]=l[f])}else u=l;return Ia(t),l=Ec(e,t,a,u,i,n),f=Ac(),e!==null&&!He?(zc(e,t,n),ta(e,t,n)):(ue&&f&&ic(t),t.flags|=1,We(e,t,l,n),t.child)}function yd(e,t,a,l,n){if(e===null){var i=a.type;return typeof i=="function"&&!ac(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,bd(e,t,i,l,n)):(e=yi(a.type,null,l,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Fc(e,n)){var u=i.memoizedProps;if(a=a.compare,a=a!==null?a:on,a(u,l)&&e.ref===t.ref)return ta(e,t,n)}return t.flags|=1,e=Wt(i,l),e.ref=t.ref,e.return=t,t.child=e}function bd(e,t,a,l,n){if(e!==null){var i=e.memoizedProps;if(on(i,l)&&e.ref===t.ref)if(He=!1,t.pendingProps=l=i,Fc(e,n))(e.flags&131072)!==0&&(He=!0);else return t.lanes=e.lanes,ta(e,t,n)}return kc(e,t,a,l,n)}function xd(e,t,a,l){var n=l.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,e!==null){for(l=t.child=e.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~i}else l=0,t.child=null;return jd(e,t,i,a,l)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Si(t,i!==null?i.cachePool:null),i!==null?No(t,i):xc(),Eo(t);else return l=t.lanes=536870912,jd(e,t,i!==null?i.baseLanes|a:a,a,l)}else i!==null?(Si(t,i.cachePool),No(t,i),Ea(),t.memoizedState=null):(e!==null&&Si(t,null),xc(),Ea());return We(e,t,n,a),t.child}function An(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function jd(e,t,a,l,n){var i=hc();return i=i===null?null:{parent:_e._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&Si(t,null),xc(),Eo(t),e!==null&&El(e,t,l,!0),t.childLanes=n,null}function qi(e,t){return t=Li({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Sd(e,t,a){return al(t,e.child,null,a),e=qi(t,t.pendingProps),e.flags|=2,vt(t),t.memoizedState=null,e}function up(e,t,a){var l=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ue){if(l.mode==="hidden")return e=qi(t,l),t.lanes=536870912,An(null,e);if(Sc(t),(e=Se)?(e=_f(e,Tt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ga!==null?{id:qt,overflow:Gt}:null,retryLane:536870912,hydrationErrors:null},a=no(e),a.return=t,t.child=a,Ke=t,Se=null)):e=null,e===null)throw ya(t);return t.lanes=536870912,null}return qi(t,l)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(Sc(t),n)if(t.flags&256)t.flags&=-257,t=Sd(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558));else if(He||El(e,t,a,!1),n=(a&e.childLanes)!==0,He||n){if(l=je,l!==null&&(u=ds(l,a),u!==0&&u!==i.retryLane))throw i.retryLane=u,Ja(e,u),st(l,e,u),Qc;Wi(),t=Sd(e,t,a)}else e=i.treeContext,Se=Ct(u.nextSibling),Ke=t,ue=!0,va=null,Tt=!1,e!==null&&co(t,e),t=qi(t,l),t.flags|=4096;return t}return e=Wt(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Gi(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function kc(e,t,a,l,n){return Ia(t),a=Ec(e,t,a,l,void 0,n),l=Ac(),e!==null&&!He?(zc(e,t,n),ta(e,t,n)):(ue&&l&&ic(t),t.flags|=1,We(e,t,a,n),t.child)}function Nd(e,t,a,l,n,i){return Ia(t),t.updateQueue=null,a=zo(t,l,a,n),Ao(e),l=Ac(),e!==null&&!He?(zc(e,t,i),ta(e,t,i)):(ue&&l&&ic(t),t.flags|=1,We(e,t,a,i),t.child)}function Ed(e,t,a,l,n){if(Ia(t),t.stateNode===null){var i=xl,u=a.contextType;typeof u=="object"&&u!==null&&(i=Je(u)),i=new a(l,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Yc,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=l,i.state=t.memoizedState,i.refs={},gc(t),u=a.contextType,i.context=typeof u=="object"&&u!==null?Je(u):xl,i.state=t.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(Lc(t,a,u,l),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&Yc.enqueueReplaceState(i,i.state,null),xn(t,l,i,n),bn(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){i=t.stateNode;var f=t.memoizedProps,v=nl(a,f);i.props=v;var z=i.context,D=a.contextType;u=xl,typeof D=="object"&&D!==null&&(u=Je(D));var w=a.getDerivedStateFromProps;D=typeof w=="function"||typeof i.getSnapshotBeforeUpdate=="function",f=t.pendingProps!==f,D||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(f||z!==u)&&od(t,i,l,u),xa=!1;var R=t.memoizedState;i.state=R,xn(t,l,i,n),bn(),z=t.memoizedState,f||R!==z||xa?(typeof w=="function"&&(Lc(t,a,w,l),z=t.memoizedState),(v=xa||sd(t,a,v,l,R,z,u))?(D||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=z),i.props=l,i.state=z,i.context=u,l=v):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{i=t.stateNode,vc(e,t),u=t.memoizedProps,D=nl(a,u),i.props=D,w=t.pendingProps,R=i.context,z=a.contextType,v=xl,typeof z=="object"&&z!==null&&(v=Je(z)),f=a.getDerivedStateFromProps,(z=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==w||R!==v)&&od(t,i,l,v),xa=!1,R=t.memoizedState,i.state=R,xn(t,l,i,n),bn();var C=t.memoizedState;u!==w||R!==C||xa||e!==null&&e.dependencies!==null&&xi(e.dependencies)?(typeof f=="function"&&(Lc(t,a,f,l),C=t.memoizedState),(D=xa||sd(t,a,D,l,R,C,v)||e!==null&&e.dependencies!==null&&xi(e.dependencies))?(z||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,C,v),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,C,v)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&R===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&R===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=C),i.props=l,i.state=C,i.context=v,l=D):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&R===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&R===e.memoizedState||(t.flags|=1024),l=!1)}return i=l,Gi(e,t),l=(t.flags&128)!==0,i||l?(i=t.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&l?(t.child=al(t,e.child,null,n),t.child=al(t,null,a,n)):We(e,t,a,n),t.memoizedState=i.state,e=t.child):e=ta(e,t,n),e}function Ad(e,t,a,l){return $a(),t.flags|=256,We(e,t,a,l),t.child}var Zc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Vc(e){return{baseLanes:e,cachePool:ho()}}function Kc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=bt),e}function zd(e,t,a){var l=t.pendingProps,n=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(we.current&2)!==0),u&&(n=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(ue){if(n?Na(t):Ea(),(e=Se)?(e=_f(e,Tt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ga!==null?{id:qt,overflow:Gt}:null,retryLane:536870912,hydrationErrors:null},a=no(e),a.return=t,t.child=a,Ke=t,Se=null)):e=null,e===null)throw ya(t);return Cu(e)?t.lanes=32:t.lanes=536870912,null}var f=l.children;return l=l.fallback,n?(Ea(),n=t.mode,f=Li({mode:"hidden",children:f},n),l=Wa(l,n,a,null),f.return=t,l.return=t,f.sibling=l,t.child=f,l=t.child,l.memoizedState=Vc(a),l.childLanes=Kc(e,u,a),t.memoizedState=Zc,An(null,l)):(Na(t),Jc(t,f))}var v=e.memoizedState;if(v!==null&&(f=v.dehydrated,f!==null)){if(i)t.flags&256?(Na(t),t.flags&=-257,t=Wc(e,t,a)):t.memoizedState!==null?(Ea(),t.child=e.child,t.flags|=128,t=null):(Ea(),f=l.fallback,n=t.mode,l=Li({mode:"visible",children:l.children},n),f=Wa(f,n,a,null),f.flags|=2,l.return=t,f.return=t,l.sibling=f,t.child=l,al(t,e.child,null,a),l=t.child,l.memoizedState=Vc(a),l.childLanes=Kc(e,u,a),t.memoizedState=Zc,t=An(null,l));else if(Na(t),Cu(f)){if(u=f.nextSibling&&f.nextSibling.dataset,u)var z=u.dgst;u=z,l=Error(s(419)),l.stack="",l.digest=u,mn({value:l,source:null,stack:null}),t=Wc(e,t,a)}else if(He||El(e,t,a,!1),u=(a&e.childLanes)!==0,He||u){if(u=je,u!==null&&(l=ds(u,a),l!==0&&l!==v.retryLane))throw v.retryLane=l,Ja(e,l),st(u,e,l),Qc;Ru(f)||Wi(),t=Wc(e,t,a)}else Ru(f)?(t.flags|=192,t.child=e.child,t=null):(e=v.treeContext,Se=Ct(f.nextSibling),Ke=t,ue=!0,va=null,Tt=!1,e!==null&&co(t,e),t=Jc(t,l.children),t.flags|=4096);return t}return n?(Ea(),f=l.fallback,n=t.mode,v=e.child,z=v.sibling,l=Wt(v,{mode:"hidden",children:l.children}),l.subtreeFlags=v.subtreeFlags&65011712,z!==null?f=Wt(z,f):(f=Wa(f,n,a,null),f.flags|=2),f.return=t,l.return=t,l.sibling=f,t.child=l,An(null,l),l=t.child,f=e.child.memoizedState,f===null?f=Vc(a):(n=f.cachePool,n!==null?(v=_e._currentValue,n=n.parent!==v?{parent:v,pool:v}:n):n=ho(),f={baseLanes:f.baseLanes|a,cachePool:n}),l.memoizedState=f,l.childLanes=Kc(e,u,a),t.memoizedState=Zc,An(e.child,l)):(Na(t),a=e.child,e=a.sibling,a=Wt(a,{mode:"visible",children:l.children}),a.return=t,a.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=a,t.memoizedState=null,a)}function Jc(e,t){return t=Li({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Li(e,t){return e=pt(22,e,null,t),e.lanes=0,e}function Wc(e,t,a){return al(t,e.child,null,a),e=Jc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Td(e,t,a){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),oc(e.return,t,a)}function $c(e,t,a,l,n,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:i}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=l,u.tail=a,u.tailMode=n,u.treeForkCount=i)}function Rd(e,t,a){var l=t.pendingProps,n=l.revealOrder,i=l.tail;l=l.children;var u=we.current,f=(u&2)!==0;if(f?(u=u&1|2,t.flags|=128):u&=1,X(we,u),We(e,t,l,a),l=ue?fn:0,!f&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Td(e,a,t);else if(e.tag===19)Td(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"forwards":for(a=t.child,n=null;a!==null;)e=a.alternate,e!==null&&Ri(e)===null&&(n=a),a=a.sibling;a=n,a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),$c(t,!1,n,a,i,l);break;case"backwards":case"unstable_legacy-backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Ri(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}$c(t,!0,a,null,i,l);break;case"together":$c(t,!1,null,null,void 0,l);break;default:t.memoizedState=null}return t.child}function ta(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Ta|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(El(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,a=Wt(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Wt(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Fc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&xi(e)))}function sp(e,t,a){switch(t.tag){case 3:et(t,t.stateNode.containerInfo),ba(t,_e,e.memoizedState.cache),$a();break;case 27:case 5:$l(t);break;case 4:et(t,t.stateNode.containerInfo);break;case 10:ba(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Sc(t),null;break;case 13:var l=t.memoizedState;if(l!==null)return l.dehydrated!==null?(Na(t),t.flags|=128,null):(a&t.child.childLanes)!==0?zd(e,t,a):(Na(t),e=ta(e,t,a),e!==null?e.sibling:null);Na(t);break;case 19:var n=(e.flags&128)!==0;if(l=(a&t.childLanes)!==0,l||(El(e,t,a,!1),l=(a&t.childLanes)!==0),n){if(l)return Rd(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),X(we,we.current),l)break;return null;case 22:return t.lanes=0,xd(e,t,a,t.pendingProps);case 24:ba(t,_e,e.memoizedState.cache)}return ta(e,t,a)}function Cd(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)He=!0;else{if(!Fc(e,a)&&(t.flags&128)===0)return He=!1,sp(e,t,a);He=(e.flags&131072)!==0}else He=!1,ue&&(t.flags&1048576)!==0&&ro(t,fn,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=el(t.elementType),t.type=e,typeof e=="function")ac(e)?(l=nl(e,l),t.tag=1,t=Ed(null,t,e,l,a)):(t.tag=0,t=kc(null,t,e,l,a));else{if(e!=null){var n=e.$$typeof;if(n===be){t.tag=11,t=vd(null,t,e,l,a);break e}else if(n===F){t.tag=14,t=yd(null,t,e,l,a);break e}}throw t=Zt(e)||e,Error(s(306,t,""))}}return t;case 0:return kc(e,t,t.type,t.pendingProps,a);case 1:return l=t.type,n=nl(l,t.pendingProps),Ed(e,t,l,n,a);case 3:e:{if(et(t,t.stateNode.containerInfo),e===null)throw Error(s(387));l=t.pendingProps;var i=t.memoizedState;n=i.element,vc(e,t),xn(t,l,null,a);var u=t.memoizedState;if(l=u.cache,ba(t,_e,l),l!==i.cache&&dc(t,[_e],a,!0),bn(),l=u.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Ad(e,t,l,a);break e}else if(l!==n){n=Et(Error(s(424)),t),mn(n),t=Ad(e,t,l,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Se=Ct(e.firstChild),Ke=t,ue=!0,va=null,Tt=!0,a=xo(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if($a(),l===n){t=ta(e,t,a);break e}We(e,t,l,a)}t=t.child}return t;case 26:return Gi(e,t),e===null?(a=Yf(t.type,null,t.pendingProps,null))?t.memoizedState=a:ue||(a=t.type,e=t.pendingProps,l=ar(le.current).createElement(a),l[Ve]=t,l[lt]=e,$e(l,a,e),Xe(l),t.stateNode=l):t.memoizedState=Yf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return $l(t),e===null&&ue&&(l=t.stateNode=qf(t.type,t.pendingProps,le.current),Ke=t,Tt=!0,n=Se,Ma(t.type)?(Du=n,Se=Ct(l.firstChild)):Se=n),We(e,t,t.pendingProps.children,a),Gi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ue&&((n=l=Se)&&(l=Gp(l,t.type,t.pendingProps,Tt),l!==null?(t.stateNode=l,Ke=t,Se=Ct(l.firstChild),Tt=!1,n=!0):n=!1),n||ya(t)),$l(t),n=t.type,i=t.pendingProps,u=e!==null?e.memoizedProps:null,l=i.children,Au(n,i)?l=null:u!==null&&Au(n,u)&&(t.flags|=32),t.memoizedState!==null&&(n=Ec(e,t,ep,null,null,a),Ln._currentValue=n),Gi(e,t),We(e,t,l,a),t.child;case 6:return e===null&&ue&&((e=a=Se)&&(a=Lp(a,t.pendingProps,Tt),a!==null?(t.stateNode=a,Ke=t,Se=null,e=!0):e=!1),e||ya(t)),null;case 13:return zd(e,t,a);case 4:return et(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=al(t,null,l,a):We(e,t,l,a),t.child;case 11:return vd(e,t,t.type,t.pendingProps,a);case 7:return We(e,t,t.pendingProps,a),t.child;case 8:return We(e,t,t.pendingProps.children,a),t.child;case 12:return We(e,t,t.pendingProps.children,a),t.child;case 10:return l=t.pendingProps,ba(t,t.type,l.value),We(e,t,l.children,a),t.child;case 9:return n=t.type._context,l=t.pendingProps.children,Ia(t),n=Je(n),l=l(n),t.flags|=1,We(e,t,l,a),t.child;case 14:return yd(e,t,t.type,t.pendingProps,a);case 15:return bd(e,t,t.type,t.pendingProps,a);case 19:return Rd(e,t,a);case 31:return up(e,t,a);case 22:return xd(e,t,a,t.pendingProps);case 24:return Ia(t),l=Je(_e),e===null?(n=hc(),n===null&&(n=je,i=fc(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=a),n=i),t.memoizedState={parent:l,cache:n},gc(t),ba(t,_e,n)):((e.lanes&a)!==0&&(vc(e,t),xn(t,null,null,a),bn()),n=e.memoizedState,i=t.memoizedState,n.parent!==l?(n={parent:l,cache:l},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),ba(t,_e,l)):(l=i.cache,ba(t,_e,l),l!==n.cache&&dc(t,[_e],a,!0))),We(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function aa(e){e.flags|=4}function Ic(e,t,a,l,n){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(af())e.flags|=8192;else throw tl=Ei,pc}else e.flags&=-16777217}function Dd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Vf(t))if(af())e.flags|=8192;else throw tl=Ei,pc}function Yi(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?us():536870912,e.lanes|=t,Bl|=t)}function zn(e,t){if(!ue)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function Ne(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,l=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&65011712,l|=n.flags&65011712,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=l,e.childLanes=a,t}function op(e,t,a){var l=t.pendingProps;switch(rc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ne(t),null;case 1:return Ne(t),null;case 3:return a=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),It(_e),Me(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Nl(t)?aa(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,uc())),Ne(t),null;case 26:var n=t.type,i=t.memoizedState;return e===null?(aa(t),i!==null?(Ne(t),Dd(t,i)):(Ne(t),Ic(t,n,null,l,a))):i?i!==e.memoizedState?(aa(t),Ne(t),Dd(t,i)):(Ne(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&aa(t),Ne(t),Ic(t,n,e,l,a)),null;case 27:if(In(t),a=le.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&aa(t);else{if(!l){if(t.stateNode===null)throw Error(s(166));return Ne(t),null}e=k.current,Nl(t)?uo(t):(e=qf(n,l,a),t.stateNode=e,aa(t))}return Ne(t),null;case 5:if(In(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&aa(t);else{if(!l){if(t.stateNode===null)throw Error(s(166));return Ne(t),null}if(i=k.current,Nl(t))uo(t);else{var u=ar(le.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?u.createElement("select",{is:l.is}):u.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?u.createElement(n,{is:l.is}):u.createElement(n)}}i[Ve]=t,i[lt]=l;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=i;e:switch($e(i,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&aa(t)}}return Ne(t),Ic(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&aa(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(s(166));if(e=le.current,Nl(t)){if(e=t.stateNode,a=t.memoizedProps,l=null,n=Ke,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}e[Ve]=t,e=!!(e.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||Tf(e.nodeValue,a)),e||ya(t,!0)}else e=ar(e).createTextNode(l),e[Ve]=t,t.stateNode=e}return Ne(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(l=Nl(t),a!==null){if(e===null){if(!l)throw Error(s(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Ve]=t}else $a(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ne(t),e=!1}else a=uc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(vt(t),t):(vt(t),null);if((t.flags&128)!==0)throw Error(s(558))}return Ne(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=Nl(t),l!==null&&l.dehydrated!==null){if(e===null){if(!n)throw Error(s(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(s(317));n[Ve]=t}else $a(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ne(t),n=!1}else n=uc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(vt(t),t):(vt(t),null)}return vt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=l!==null,e=e!==null&&e.memoizedState!==null,a&&(l=t.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==n&&(l.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Yi(t,t.updateQueue),Ne(t),null);case 4:return Me(),e===null&&xu(t.stateNode.containerInfo),Ne(t),null;case 10:return It(t.type),Ne(t),null;case 19:if(U(we),l=t.memoizedState,l===null)return Ne(t),null;if(n=(t.flags&128)!==0,i=l.rendering,i===null)if(n)zn(l,!1);else{if(De!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Ri(e),i!==null){for(t.flags|=128,zn(l,!1),e=i.updateQueue,t.updateQueue=e,Yi(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)lo(a,e),a=a.sibling;return X(we,we.current&1|2),ue&&$t(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&dt()>Vi&&(t.flags|=128,n=!0,zn(l,!1),t.lanes=4194304)}else{if(!n)if(e=Ri(i),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,Yi(t,e),zn(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!ue)return Ne(t),null}else 2*dt()-l.renderingStartTime>Vi&&a!==536870912&&(t.flags|=128,n=!0,zn(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(e=l.tail,l.rendering=e,l.tail=e.sibling,l.renderingStartTime=dt(),e.sibling=null,a=we.current,X(we,n?a&1|2:a&1),ue&&$t(t,l.treeForkCount),e):(Ne(t),null);case 22:case 23:return vt(t),jc(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(a&536870912)!==0&&(t.flags&128)===0&&(Ne(t),t.subtreeFlags&6&&(t.flags|=8192)):Ne(t),a=t.updateQueue,a!==null&&Yi(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(t.flags|=2048),e!==null&&U(Pa),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),It(_e),Ne(t),null;case 25:return null;case 30:return null}throw Error(s(156,t.tag))}function dp(e,t){switch(rc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return It(_e),Me(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return In(t),null;case 31:if(t.memoizedState!==null){if(vt(t),t.alternate===null)throw Error(s(340));$a()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(vt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));$a()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return U(we),null;case 4:return Me(),null;case 10:return It(t.type),null;case 22:case 23:return vt(t),jc(),e!==null&&U(Pa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return It(_e),null;case 25:return null;default:return null}}function Od(e,t){switch(rc(t),t.tag){case 3:It(_e),Me();break;case 26:case 27:case 5:In(t);break;case 4:Me();break;case 31:t.memoizedState!==null&&vt(t);break;case 13:vt(t);break;case 19:U(we);break;case 10:It(t.type);break;case 22:case 23:vt(t),jc(),e!==null&&U(Pa);break;case 24:It(_e)}}function Tn(e,t){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&e)===e){l=void 0;var i=a.create,u=a.inst;l=i(),u.destroy=l}a=a.next}while(a!==n)}}catch(f){he(t,t.return,f)}}function Aa(e,t,a){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var i=n.next;l=i;do{if((l.tag&e)===e){var u=l.inst,f=u.destroy;if(f!==void 0){u.destroy=void 0,n=t;var v=a,z=f;try{z()}catch(D){he(n,v,D)}}}l=l.next}while(l!==i)}}catch(D){he(t,t.return,D)}}function Md(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{So(t,a)}catch(l){he(e,e.return,l)}}}function wd(e,t,a){a.props=nl(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(l){he(e,t,l)}}function Rn(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof a=="function"?e.refCleanup=a(l):a.current=l}}catch(n){he(e,t,n)}}function Lt(e,t){var a=e.ref,l=e.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){he(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){he(e,t,n)}else a.current=null}function Ud(e){var t=e.type,a=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break e;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){he(e,e.return,n)}}function Pc(e,t,a){try{var l=e.stateNode;wp(l,e.type,a,t),l[lt]=t}catch(n){he(e,e.return,n)}}function _d(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ma(e.type)||e.tag===4}function eu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||_d(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ma(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function tu(e,t,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Kt));else if(l!==4&&(l===27&&Ma(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(tu(e,t,a),e=e.sibling;e!==null;)tu(e,t,a),e=e.sibling}function Xi(e,t,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(l!==4&&(l===27&&Ma(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Xi(e,t,a),e=e.sibling;e!==null;)Xi(e,t,a),e=e.sibling}function Bd(e){var t=e.stateNode,a=e.memoizedProps;try{for(var l=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);$e(t,l,a),t[Ve]=e,t[lt]=a}catch(i){he(e,e.return,i)}}var la=!1,qe=!1,au=!1,Hd=typeof WeakSet=="function"?WeakSet:Set,Qe=null;function fp(e,t){if(e=e.containerInfo,Nu=sr,e=Js(e),Wr(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var n=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var u=0,f=-1,v=-1,z=0,D=0,w=e,R=null;t:for(;;){for(var C;w!==a||n!==0&&w.nodeType!==3||(f=u+n),w!==i||l!==0&&w.nodeType!==3||(v=u+l),w.nodeType===3&&(u+=w.nodeValue.length),(C=w.firstChild)!==null;)R=w,w=C;for(;;){if(w===e)break t;if(R===a&&++z===n&&(f=u),R===i&&++D===l&&(v=u),(C=w.nextSibling)!==null)break;w=R,R=w.parentNode}w=C}a=f===-1||v===-1?null:{start:f,end:v}}else a=null}a=a||{start:0,end:0}}else a=null;for(Eu={focusedElem:e,selectionRange:a},sr=!1,Qe=t;Qe!==null;)if(t=Qe,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Qe=e;else for(;Qe!==null;){switch(t=Qe,i=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)n=e[a],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,a=t,n=i.memoizedProps,i=i.memoizedState,l=a.stateNode;try{var Q=nl(a.type,n);e=l.getSnapshotBeforeUpdate(Q,i),l.__reactInternalSnapshotBeforeUpdate=e}catch(J){he(a,a.return,J)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)Tu(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Tu(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=t.sibling,e!==null){e.return=t.return,Qe=e;break}Qe=t.return}}function qd(e,t,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:ia(e,a),l&4&&Tn(5,a);break;case 1:if(ia(e,a),l&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(u){he(a,a.return,u)}else{var n=nl(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){he(a,a.return,u)}}l&64&&Md(a),l&512&&Rn(a,a.return);break;case 3:if(ia(e,a),l&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{So(e,t)}catch(u){he(a,a.return,u)}}break;case 27:t===null&&l&4&&Bd(a);case 26:case 5:ia(e,a),t===null&&l&4&&Ud(a),l&512&&Rn(a,a.return);break;case 12:ia(e,a);break;case 31:ia(e,a),l&4&&Yd(e,a);break;case 13:ia(e,a),l&4&&Xd(e,a),l&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=jp.bind(null,a),Yp(e,a))));break;case 22:if(l=a.memoizedState!==null||la,!l){t=t!==null&&t.memoizedState!==null||qe,n=la;var i=qe;la=l,(qe=t)&&!i?ra(e,a,(a.subtreeFlags&8772)!==0):ia(e,a),la=n,qe=i}break;case 30:break;default:ia(e,a)}}function Gd(e){var t=e.alternate;t!==null&&(e.alternate=null,Gd(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Mr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ze=null,it=!1;function na(e,t,a){for(a=a.child;a!==null;)Ld(e,t,a),a=a.sibling}function Ld(e,t,a){if(ft&&typeof ft.onCommitFiberUnmount=="function")try{ft.onCommitFiberUnmount(Fl,a)}catch{}switch(a.tag){case 26:qe||Lt(a,t),na(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:qe||Lt(a,t);var l=ze,n=it;Ma(a.type)&&(ze=a.stateNode,it=!1),na(e,t,a),Hn(a.stateNode),ze=l,it=n;break;case 5:qe||Lt(a,t);case 6:if(l=ze,n=it,ze=null,na(e,t,a),ze=l,it=n,ze!==null)if(it)try{(ze.nodeType===9?ze.body:ze.nodeName==="HTML"?ze.ownerDocument.body:ze).removeChild(a.stateNode)}catch(i){he(a,t,i)}else try{ze.removeChild(a.stateNode)}catch(i){he(a,t,i)}break;case 18:ze!==null&&(it?(e=ze,wf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),kl(e)):wf(ze,a.stateNode));break;case 4:l=ze,n=it,ze=a.stateNode.containerInfo,it=!0,na(e,t,a),ze=l,it=n;break;case 0:case 11:case 14:case 15:Aa(2,a,t),qe||Aa(4,a,t),na(e,t,a);break;case 1:qe||(Lt(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"&&wd(a,t,l)),na(e,t,a);break;case 21:na(e,t,a);break;case 22:qe=(l=qe)||a.memoizedState!==null,na(e,t,a),qe=l;break;default:na(e,t,a)}}function Yd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{kl(e)}catch(a){he(t,t.return,a)}}}function Xd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{kl(e)}catch(a){he(t,t.return,a)}}function mp(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Hd),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Hd),t;default:throw Error(s(435,e.tag))}}function Qi(e,t){var a=mp(e);t.forEach(function(l){if(!a.has(l)){a.add(l);var n=Sp.bind(null,e,l);l.then(n,n)}})}function rt(e,t){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l],i=e,u=t,f=u;e:for(;f!==null;){switch(f.tag){case 27:if(Ma(f.type)){ze=f.stateNode,it=!1;break e}break;case 5:ze=f.stateNode,it=!1;break e;case 3:case 4:ze=f.stateNode.containerInfo,it=!0;break e}f=f.return}if(ze===null)throw Error(s(160));Ld(i,u,n),ze=null,it=!1,i=n.alternate,i!==null&&(i.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Qd(t,e),t=t.sibling}var Ut=null;function Qd(e,t){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:rt(t,e),ct(e),l&4&&(Aa(3,e,e.return),Tn(3,e),Aa(5,e,e.return));break;case 1:rt(t,e),ct(e),l&512&&(qe||a===null||Lt(a,a.return)),l&64&&la&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?l:a.concat(l))));break;case 26:var n=Ut;if(rt(t,e),ct(e),l&512&&(qe||a===null||Lt(a,a.return)),l&4){var i=a!==null?a.memoizedState:null;if(l=e.memoizedState,a===null)if(l===null)if(e.stateNode===null){e:{l=e.type,a=e.memoizedProps,n=n.ownerDocument||n;t:switch(l){case"title":i=n.getElementsByTagName("title")[0],(!i||i[en]||i[Ve]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=n.createElement(l),n.head.insertBefore(i,n.querySelector("head > title"))),$e(i,l,a),i[Ve]=e,Xe(i),l=i;break e;case"link":var u=kf("link","href",n).get(l+(a.href||""));if(u){for(var f=0;f<u.length;f++)if(i=u[f],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(f,1);break t}}i=n.createElement(l),$e(i,l,a),n.head.appendChild(i);break;case"meta":if(u=kf("meta","content",n).get(l+(a.content||""))){for(f=0;f<u.length;f++)if(i=u[f],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(f,1);break t}}i=n.createElement(l),$e(i,l,a),n.head.appendChild(i);break;default:throw Error(s(468,l))}i[Ve]=e,Xe(i),l=i}e.stateNode=l}else Zf(n,e.type,e.stateNode);else e.stateNode=Qf(n,l,e.memoizedProps);else i!==l?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,l===null?Zf(n,e.type,e.stateNode):Qf(n,l,e.memoizedProps)):l===null&&e.stateNode!==null&&Pc(e,e.memoizedProps,a.memoizedProps)}break;case 27:rt(t,e),ct(e),l&512&&(qe||a===null||Lt(a,a.return)),a!==null&&l&4&&Pc(e,e.memoizedProps,a.memoizedProps);break;case 5:if(rt(t,e),ct(e),l&512&&(qe||a===null||Lt(a,a.return)),e.flags&32){n=e.stateNode;try{ml(n,"")}catch(Q){he(e,e.return,Q)}}l&4&&e.stateNode!=null&&(n=e.memoizedProps,Pc(e,n,a!==null?a.memoizedProps:n)),l&1024&&(au=!0);break;case 6:if(rt(t,e),ct(e),l&4){if(e.stateNode===null)throw Error(s(162));l=e.memoizedProps,a=e.stateNode;try{a.nodeValue=l}catch(Q){he(e,e.return,Q)}}break;case 3:if(ir=null,n=Ut,Ut=lr(t.containerInfo),rt(t,e),Ut=n,ct(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{kl(t.containerInfo)}catch(Q){he(e,e.return,Q)}au&&(au=!1,kd(e));break;case 4:l=Ut,Ut=lr(e.stateNode.containerInfo),rt(t,e),ct(e),Ut=l;break;case 12:rt(t,e),ct(e);break;case 31:rt(t,e),ct(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,Qi(e,l)));break;case 13:rt(t,e),ct(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Zi=dt()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,Qi(e,l)));break;case 22:n=e.memoizedState!==null;var v=a!==null&&a.memoizedState!==null,z=la,D=qe;if(la=z||n,qe=D||v,rt(t,e),qe=D,la=z,ct(e),l&8192)e:for(t=e.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,n&&(a===null||v||la||qe||il(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){v=a=t;try{if(i=v.stateNode,n)u=i.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none";else{f=v.stateNode;var w=v.memoizedProps.style,R=w!=null&&w.hasOwnProperty("display")?w.display:null;f.style.display=R==null||typeof R=="boolean"?"":(""+R).trim()}}catch(Q){he(v,v.return,Q)}}}else if(t.tag===6){if(a===null){v=t;try{v.stateNode.nodeValue=n?"":v.memoizedProps}catch(Q){he(v,v.return,Q)}}}else if(t.tag===18){if(a===null){v=t;try{var C=v.stateNode;n?Uf(C,!0):Uf(v.stateNode,!1)}catch(Q){he(v,v.return,Q)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}l&4&&(l=e.updateQueue,l!==null&&(a=l.retryQueue,a!==null&&(l.retryQueue=null,Qi(e,a))));break;case 19:rt(t,e),ct(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,Qi(e,l)));break;case 30:break;case 21:break;default:rt(t,e),ct(e)}}function ct(e){var t=e.flags;if(t&2){try{for(var a,l=e.return;l!==null;){if(_d(l)){a=l;break}l=l.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var n=a.stateNode,i=eu(e);Xi(e,i,n);break;case 5:var u=a.stateNode;a.flags&32&&(ml(u,""),a.flags&=-33);var f=eu(e);Xi(e,f,u);break;case 3:case 4:var v=a.stateNode.containerInfo,z=eu(e);tu(e,z,v);break;default:throw Error(s(161))}}catch(D){he(e,e.return,D)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function kd(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;kd(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function ia(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)qd(e,t.alternate,t),t=t.sibling}function il(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Aa(4,t,t.return),il(t);break;case 1:Lt(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&wd(t,t.return,a),il(t);break;case 27:Hn(t.stateNode);case 26:case 5:Lt(t,t.return),il(t);break;case 22:t.memoizedState===null&&il(t);break;case 30:il(t);break;default:il(t)}e=e.sibling}}function ra(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var l=t.alternate,n=e,i=t,u=i.flags;switch(i.tag){case 0:case 11:case 15:ra(n,i,a),Tn(4,i);break;case 1:if(ra(n,i,a),l=i,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(z){he(l,l.return,z)}if(l=i,n=l.updateQueue,n!==null){var f=l.stateNode;try{var v=n.shared.hiddenCallbacks;if(v!==null)for(n.shared.hiddenCallbacks=null,n=0;n<v.length;n++)jo(v[n],f)}catch(z){he(l,l.return,z)}}a&&u&64&&Md(i),Rn(i,i.return);break;case 27:Bd(i);case 26:case 5:ra(n,i,a),a&&l===null&&u&4&&Ud(i),Rn(i,i.return);break;case 12:ra(n,i,a);break;case 31:ra(n,i,a),a&&u&4&&Yd(n,i);break;case 13:ra(n,i,a),a&&u&4&&Xd(n,i);break;case 22:i.memoizedState===null&&ra(n,i,a),Rn(i,i.return);break;case 30:break;default:ra(n,i,a)}t=t.sibling}}function lu(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&hn(a))}function nu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&hn(e))}function _t(e,t,a,l){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Zd(e,t,a,l),t=t.sibling}function Zd(e,t,a,l){var n=t.flags;switch(t.tag){case 0:case 11:case 15:_t(e,t,a,l),n&2048&&Tn(9,t);break;case 1:_t(e,t,a,l);break;case 3:_t(e,t,a,l),n&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&hn(e)));break;case 12:if(n&2048){_t(e,t,a,l),e=t.stateNode;try{var i=t.memoizedProps,u=i.id,f=i.onPostCommit;typeof f=="function"&&f(u,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(v){he(t,t.return,v)}}else _t(e,t,a,l);break;case 31:_t(e,t,a,l);break;case 13:_t(e,t,a,l);break;case 23:break;case 22:i=t.stateNode,u=t.alternate,t.memoizedState!==null?i._visibility&2?_t(e,t,a,l):Cn(e,t):i._visibility&2?_t(e,t,a,l):(i._visibility|=2,wl(e,t,a,l,(t.subtreeFlags&10256)!==0||!1)),n&2048&&lu(u,t);break;case 24:_t(e,t,a,l),n&2048&&nu(t.alternate,t);break;default:_t(e,t,a,l)}}function wl(e,t,a,l,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,u=t,f=a,v=l,z=u.flags;switch(u.tag){case 0:case 11:case 15:wl(i,u,f,v,n),Tn(8,u);break;case 23:break;case 22:var D=u.stateNode;u.memoizedState!==null?D._visibility&2?wl(i,u,f,v,n):Cn(i,u):(D._visibility|=2,wl(i,u,f,v,n)),n&&z&2048&&lu(u.alternate,u);break;case 24:wl(i,u,f,v,n),n&&z&2048&&nu(u.alternate,u);break;default:wl(i,u,f,v,n)}t=t.sibling}}function Cn(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,l=t,n=l.flags;switch(l.tag){case 22:Cn(a,l),n&2048&&lu(l.alternate,l);break;case 24:Cn(a,l),n&2048&&nu(l.alternate,l);break;default:Cn(a,l)}t=t.sibling}}var Dn=8192;function Ul(e,t,a){if(e.subtreeFlags&Dn)for(e=e.child;e!==null;)Vd(e,t,a),e=e.sibling}function Vd(e,t,a){switch(e.tag){case 26:Ul(e,t,a),e.flags&Dn&&e.memoizedState!==null&&Pp(a,Ut,e.memoizedState,e.memoizedProps);break;case 5:Ul(e,t,a);break;case 3:case 4:var l=Ut;Ut=lr(e.stateNode.containerInfo),Ul(e,t,a),Ut=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Dn,Dn=16777216,Ul(e,t,a),Dn=l):Ul(e,t,a));break;default:Ul(e,t,a)}}function Kd(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function On(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Qe=l,Wd(l,e)}Kd(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Jd(e),e=e.sibling}function Jd(e){switch(e.tag){case 0:case 11:case 15:On(e),e.flags&2048&&Aa(9,e,e.return);break;case 3:On(e);break;case 12:On(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ki(e)):On(e);break;default:On(e)}}function ki(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Qe=l,Wd(l,e)}Kd(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Aa(8,t,t.return),ki(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,ki(t));break;default:ki(t)}e=e.sibling}}function Wd(e,t){for(;Qe!==null;){var a=Qe;switch(a.tag){case 0:case 11:case 15:Aa(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:hn(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,Qe=l;else e:for(a=e;Qe!==null;){l=Qe;var n=l.sibling,i=l.return;if(Gd(l),l===a){Qe=null;break e}if(n!==null){n.return=i,Qe=n;break e}Qe=i}}}var hp={getCacheForType:function(e){var t=Je(_e),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return Je(_e).controller.signal}},pp=typeof WeakMap=="function"?WeakMap:Map,de=0,je=null,ne=null,re=0,me=0,yt=null,za=!1,_l=!1,iu=!1,ca=0,De=0,Ta=0,rl=0,ru=0,bt=0,Bl=0,Mn=null,ut=null,cu=!1,Zi=0,$d=0,Vi=1/0,Ki=null,Ra=null,Le=0,Ca=null,Hl=null,ua=0,uu=0,su=null,Fd=null,wn=0,ou=null;function xt(){return(de&2)!==0&&re!==0?re&-re:O.T!==null?gu():fs()}function Id(){if(bt===0)if((re&536870912)===0||ue){var e=ti;ti<<=1,(ti&3932160)===0&&(ti=262144),bt=e}else bt=536870912;return e=gt.current,e!==null&&(e.flags|=32),bt}function st(e,t,a){(e===je&&(me===2||me===9)||e.cancelPendingCommit!==null)&&(ql(e,0),Da(e,re,bt,!1)),Pl(e,a),((de&2)===0||e!==je)&&(e===je&&((de&2)===0&&(rl|=a),De===4&&Da(e,re,bt,!1)),Yt(e))}function Pd(e,t,a){if((de&6)!==0)throw Error(s(327));var l=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Il(e,t),n=l?yp(e,t):fu(e,t,!0),i=l;do{if(n===0){_l&&!l&&Da(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!gp(a)){n=fu(e,t,!1),i=!1;continue}if(n===2){if(i=t,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var f=e;n=Mn;var v=f.current.memoizedState.isDehydrated;if(v&&(ql(f,u).flags|=256),u=fu(f,u,!1),u!==2){if(iu&&!v){f.errorRecoveryDisabledLanes|=i,rl|=i,n=4;break e}i=ut,ut=n,i!==null&&(ut===null?ut=i:ut.push.apply(ut,i))}n=u}if(i=!1,n!==2)continue}}if(n===1){ql(e,0),Da(e,t,0,!0);break}e:{switch(l=e,i=n,i){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t)break;case 6:Da(l,t,bt,!za);break e;case 2:ut=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(n=Zi+300-dt(),10<n)){if(Da(l,t,bt,!za),li(l,0,!0)!==0)break e;ua=t,l.timeoutHandle=Of(ef.bind(null,l,a,ut,Ki,cu,t,bt,rl,Bl,za,i,"Throttled",-0,0),n);break e}ef(l,a,ut,Ki,cu,t,bt,rl,Bl,za,i,null,-0,0)}}break}while(!0);Yt(e)}function ef(e,t,a,l,n,i,u,f,v,z,D,w,R,C){if(e.timeoutHandle=-1,w=t.subtreeFlags,w&8192||(w&16785408)===16785408){w={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Kt},Vd(t,i,w);var Q=(i&62914560)===i?Zi-dt():(i&4194048)===i?$d-dt():0;if(Q=eg(w,Q),Q!==null){ua=i,e.cancelPendingCommit=Q(sf.bind(null,e,t,i,a,l,n,u,f,v,D,w,null,R,C)),Da(e,i,u,!z);return}}sf(e,t,i,a,l,n,u,f,v)}function gp(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],i=n.getSnapshot;n=n.value;try{if(!ht(i(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Da(e,t,a,l){t&=~ru,t&=~rl,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var n=t;0<n;){var i=31-mt(n),u=1<<i;l[i]=-1,n&=~u}a!==0&&ss(e,a,t)}function Ji(){return(de&6)===0?(Un(0),!1):!0}function du(){if(ne!==null){if(me===0)var e=ne.return;else e=ne,Ft=Fa=null,Tc(e),Rl=null,gn=0,e=ne;for(;e!==null;)Od(e.alternate,e),e=e.return;ne=null}}function ql(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,Bp(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ua=0,du(),je=e,ne=a=Wt(e.current,null),re=t,me=0,yt=null,za=!1,_l=Il(e,t),iu=!1,Bl=bt=ru=rl=Ta=De=0,ut=Mn=null,cu=!1,(t&8)!==0&&(t|=t&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=t;0<l;){var n=31-mt(l),i=1<<n;t|=e[n],l&=~i}return ca=t,pi(),a}function tf(e,t){ee=null,O.H=En,t===Tl||t===Ni?(t=vo(),me=3):t===pc?(t=vo(),me=4):me=t===Qc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,yt=t,ne===null&&(De=1,Hi(e,Et(t,e.current)))}function af(){var e=gt.current;return e===null?!0:(re&4194048)===re?Rt===null:(re&62914560)===re||(re&536870912)!==0?e===Rt:!1}function lf(){var e=O.H;return O.H=En,e===null?En:e}function nf(){var e=O.A;return O.A=hp,e}function Wi(){De=4,za||(re&4194048)!==re&&gt.current!==null||(_l=!0),(Ta&134217727)===0&&(rl&134217727)===0||je===null||Da(je,re,bt,!1)}function fu(e,t,a){var l=de;de|=2;var n=lf(),i=nf();(je!==e||re!==t)&&(Ki=null,ql(e,t)),t=!1;var u=De;e:do try{if(me!==0&&ne!==null){var f=ne,v=yt;switch(me){case 8:du(),u=6;break e;case 3:case 2:case 9:case 6:gt.current===null&&(t=!0);var z=me;if(me=0,yt=null,Gl(e,f,v,z),a&&_l){u=0;break e}break;default:z=me,me=0,yt=null,Gl(e,f,v,z)}}vp(),u=De;break}catch(D){tf(e,D)}while(!0);return t&&e.shellSuspendCounter++,Ft=Fa=null,de=l,O.H=n,O.A=i,ne===null&&(je=null,re=0,pi()),u}function vp(){for(;ne!==null;)rf(ne)}function yp(e,t){var a=de;de|=2;var l=lf(),n=nf();je!==e||re!==t?(Ki=null,Vi=dt()+500,ql(e,t)):_l=Il(e,t);e:do try{if(me!==0&&ne!==null){t=ne;var i=yt;t:switch(me){case 1:me=0,yt=null,Gl(e,t,i,1);break;case 2:case 9:if(po(i)){me=0,yt=null,cf(t);break}t=function(){me!==2&&me!==9||je!==e||(me=7),Yt(e)},i.then(t,t);break e;case 3:me=7;break e;case 4:me=5;break e;case 7:po(i)?(me=0,yt=null,cf(t)):(me=0,yt=null,Gl(e,t,i,7));break;case 5:var u=null;switch(ne.tag){case 26:u=ne.memoizedState;case 5:case 27:var f=ne;if(u?Vf(u):f.stateNode.complete){me=0,yt=null;var v=f.sibling;if(v!==null)ne=v;else{var z=f.return;z!==null?(ne=z,$i(z)):ne=null}break t}}me=0,yt=null,Gl(e,t,i,5);break;case 6:me=0,yt=null,Gl(e,t,i,6);break;case 8:du(),De=6;break e;default:throw Error(s(462))}}bp();break}catch(D){tf(e,D)}while(!0);return Ft=Fa=null,O.H=l,O.A=n,de=a,ne!==null?0:(je=null,re=0,pi(),De)}function bp(){for(;ne!==null&&!Xm();)rf(ne)}function rf(e){var t=Cd(e.alternate,e,ca);e.memoizedProps=e.pendingProps,t===null?$i(e):ne=t}function cf(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Nd(a,t,t.pendingProps,t.type,void 0,re);break;case 11:t=Nd(a,t,t.pendingProps,t.type.render,t.ref,re);break;case 5:Tc(t);default:Od(a,t),t=ne=lo(t,ca),t=Cd(a,t,ca)}e.memoizedProps=e.pendingProps,t===null?$i(e):ne=t}function Gl(e,t,a,l){Ft=Fa=null,Tc(t),Rl=null,gn=0;var n=t.return;try{if(cp(e,n,t,a,re)){De=1,Hi(e,Et(a,e.current)),ne=null;return}}catch(i){if(n!==null)throw ne=n,i;De=1,Hi(e,Et(a,e.current)),ne=null;return}t.flags&32768?(ue||l===1?e=!0:_l||(re&536870912)!==0?e=!1:(za=e=!0,(l===2||l===9||l===3||l===6)&&(l=gt.current,l!==null&&l.tag===13&&(l.flags|=16384))),uf(t,e)):$i(t)}function $i(e){var t=e;do{if((t.flags&32768)!==0){uf(t,za);return}e=t.return;var a=op(t.alternate,t,ca);if(a!==null){ne=a;return}if(t=t.sibling,t!==null){ne=t;return}ne=t=e}while(t!==null);De===0&&(De=5)}function uf(e,t){do{var a=dp(e.alternate,e);if(a!==null){a.flags&=32767,ne=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){ne=e;return}ne=e=a}while(e!==null);De=6,ne=null}function sf(e,t,a,l,n,i,u,f,v){e.cancelPendingCommit=null;do Fi();while(Le!==0);if((de&6)!==0)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));if(i=t.lanes|t.childLanes,i|=ec,Im(e,a,i,u,f,v),e===je&&(ne=je=null,re=0),Hl=t,Ca=e,ua=a,uu=i,su=n,Fd=l,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Np(Pn,function(){return hf(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=O.T,O.T=null,n=Y.p,Y.p=2,u=de,de|=4;try{fp(e,t,a)}finally{de=u,Y.p=n,O.T=l}}Le=1,of(),df(),ff()}}function of(){if(Le===1){Le=0;var e=Ca,t=Hl,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=O.T,O.T=null;var l=Y.p;Y.p=2;var n=de;de|=4;try{Qd(t,e);var i=Eu,u=Js(e.containerInfo),f=i.focusedElem,v=i.selectionRange;if(u!==f&&f&&f.ownerDocument&&Ks(f.ownerDocument.documentElement,f)){if(v!==null&&Wr(f)){var z=v.start,D=v.end;if(D===void 0&&(D=z),"selectionStart"in f)f.selectionStart=z,f.selectionEnd=Math.min(D,f.value.length);else{var w=f.ownerDocument||document,R=w&&w.defaultView||window;if(R.getSelection){var C=R.getSelection(),Q=f.textContent.length,J=Math.min(v.start,Q),ye=v.end===void 0?J:Math.min(v.end,Q);!C.extend&&J>ye&&(u=ye,ye=J,J=u);var S=Vs(f,J),y=Vs(f,ye);if(S&&y&&(C.rangeCount!==1||C.anchorNode!==S.node||C.anchorOffset!==S.offset||C.focusNode!==y.node||C.focusOffset!==y.offset)){var A=w.createRange();A.setStart(S.node,S.offset),C.removeAllRanges(),J>ye?(C.addRange(A),C.extend(y.node,y.offset)):(A.setEnd(y.node,y.offset),C.addRange(A))}}}}for(w=[],C=f;C=C.parentNode;)C.nodeType===1&&w.push({element:C,left:C.scrollLeft,top:C.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<w.length;f++){var M=w[f];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}sr=!!Nu,Eu=Nu=null}finally{de=n,Y.p=l,O.T=a}}e.current=t,Le=2}}function df(){if(Le===2){Le=0;var e=Ca,t=Hl,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=O.T,O.T=null;var l=Y.p;Y.p=2;var n=de;de|=4;try{qd(e,t.alternate,t)}finally{de=n,Y.p=l,O.T=a}}Le=3}}function ff(){if(Le===4||Le===3){Le=0,Qm();var e=Ca,t=Hl,a=ua,l=Fd;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Le=5:(Le=0,Hl=Ca=null,mf(e,e.pendingLanes));var n=e.pendingLanes;if(n===0&&(Ra=null),Dr(a),t=t.stateNode,ft&&typeof ft.onCommitFiberRoot=="function")try{ft.onCommitFiberRoot(Fl,t,void 0,(t.current.flags&128)===128)}catch{}if(l!==null){t=O.T,n=Y.p,Y.p=2,O.T=null;try{for(var i=e.onRecoverableError,u=0;u<l.length;u++){var f=l[u];i(f.value,{componentStack:f.stack})}}finally{O.T=t,Y.p=n}}(ua&3)!==0&&Fi(),Yt(e),n=e.pendingLanes,(a&261930)!==0&&(n&42)!==0?e===ou?wn++:(wn=0,ou=e):wn=0,Un(0)}}function mf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,hn(t)))}function Fi(){return of(),df(),ff(),hf()}function hf(){if(Le!==5)return!1;var e=Ca,t=uu;uu=0;var a=Dr(ua),l=O.T,n=Y.p;try{Y.p=32>a?32:a,O.T=null,a=su,su=null;var i=Ca,u=ua;if(Le=0,Hl=Ca=null,ua=0,(de&6)!==0)throw Error(s(331));var f=de;if(de|=4,Jd(i.current),Zd(i,i.current,u,a),de=f,Un(0,!1),ft&&typeof ft.onPostCommitFiberRoot=="function")try{ft.onPostCommitFiberRoot(Fl,i)}catch{}return!0}finally{Y.p=n,O.T=l,mf(e,t)}}function pf(e,t,a){t=Et(a,t),t=Xc(e.stateNode,t,2),e=Sa(e,t,2),e!==null&&(Pl(e,2),Yt(e))}function he(e,t,a){if(e.tag===3)pf(e,e,a);else for(;t!==null;){if(t.tag===3){pf(t,e,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Ra===null||!Ra.has(l))){e=Et(a,e),a=pd(2),l=Sa(t,a,2),l!==null&&(gd(a,l,t,e),Pl(l,2),Yt(l));break}}t=t.return}}function mu(e,t,a){var l=e.pingCache;if(l===null){l=e.pingCache=new pp;var n=new Set;l.set(t,n)}else n=l.get(t),n===void 0&&(n=new Set,l.set(t,n));n.has(a)||(iu=!0,n.add(a),e=xp.bind(null,e,t,a),t.then(e,e))}function xp(e,t,a){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,je===e&&(re&a)===a&&(De===4||De===3&&(re&62914560)===re&&300>dt()-Zi?(de&2)===0&&ql(e,0):ru|=a,Bl===re&&(Bl=0)),Yt(e)}function gf(e,t){t===0&&(t=us()),e=Ja(e,t),e!==null&&(Pl(e,t),Yt(e))}function jp(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),gf(e,a)}function Sp(e,t){var a=0;switch(e.tag){case 31:case 13:var l=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(s(314))}l!==null&&l.delete(t),gf(e,a)}function Np(e,t){return zr(e,t)}var Ii=null,Ll=null,hu=!1,Pi=!1,pu=!1,Oa=0;function Yt(e){e!==Ll&&e.next===null&&(Ll===null?Ii=Ll=e:Ll=Ll.next=e),Pi=!0,hu||(hu=!0,Ap())}function Un(e,t){if(!pu&&Pi){pu=!0;do for(var a=!1,l=Ii;l!==null;){if(e!==0){var n=l.pendingLanes;if(n===0)var i=0;else{var u=l.suspendedLanes,f=l.pingedLanes;i=(1<<31-mt(42|e)+1)-1,i&=n&~(u&~f),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,xf(l,i))}else i=re,i=li(l,l===je?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||Il(l,i)||(a=!0,xf(l,i));l=l.next}while(a);pu=!1}}function Ep(){vf()}function vf(){Pi=hu=!1;var e=0;Oa!==0&&_p()&&(e=Oa);for(var t=dt(),a=null,l=Ii;l!==null;){var n=l.next,i=yf(l,t);i===0?(l.next=null,a===null?Ii=n:a.next=n,n===null&&(Ll=a)):(a=l,(e!==0||(i&3)!==0)&&(Pi=!0)),l=n}Le!==0&&Le!==5||Un(e),Oa!==0&&(Oa=0)}function yf(e,t){for(var a=e.suspendedLanes,l=e.pingedLanes,n=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-mt(i),f=1<<u,v=n[u];v===-1?((f&a)===0||(f&l)!==0)&&(n[u]=Fm(f,t)):v<=t&&(e.expiredLanes|=f),i&=~f}if(t=je,a=re,a=li(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,a===0||e===t&&(me===2||me===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Tr(l),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Il(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(l!==null&&Tr(l),Dr(a)){case 2:case 8:a=rs;break;case 32:a=Pn;break;case 268435456:a=cs;break;default:a=Pn}return l=bf.bind(null,e),a=zr(a,l),e.callbackPriority=t,e.callbackNode=a,t}return l!==null&&l!==null&&Tr(l),e.callbackPriority=2,e.callbackNode=null,2}function bf(e,t){if(Le!==0&&Le!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Fi()&&e.callbackNode!==a)return null;var l=re;return l=li(e,e===je?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Pd(e,l,t),yf(e,dt()),e.callbackNode!=null&&e.callbackNode===a?bf.bind(null,e):null)}function xf(e,t){if(Fi())return null;Pd(e,t,!0)}function Ap(){Hp(function(){(de&6)!==0?zr(is,Ep):vf()})}function gu(){if(Oa===0){var e=Al;e===0&&(e=ei,ei<<=1,(ei&261888)===0&&(ei=256)),Oa=e}return Oa}function jf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ci(""+e)}function Sf(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function zp(e,t,a,l,n){if(t==="submit"&&a&&a.stateNode===n){var i=jf((n[lt]||null).action),u=l.submitter;u&&(t=(t=u[lt]||null)?jf(t.formAction):u.getAttribute("formAction"),t!==null&&(i=t,u=null));var f=new di("action","action",null,l,n);e.push({event:f,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Oa!==0){var v=u?Sf(n,u):new FormData(n);Bc(a,{pending:!0,data:v,method:n.method,action:i},null,v)}}else typeof i=="function"&&(f.preventDefault(),v=u?Sf(n,u):new FormData(n),Bc(a,{pending:!0,data:v,method:n.method,action:i},i,v))},currentTarget:n}]})}}for(var vu=0;vu<Pr.length;vu++){var yu=Pr[vu],Tp=yu.toLowerCase(),Rp=yu[0].toUpperCase()+yu.slice(1);wt(Tp,"on"+Rp)}wt(Fs,"onAnimationEnd"),wt(Is,"onAnimationIteration"),wt(Ps,"onAnimationStart"),wt("dblclick","onDoubleClick"),wt("focusin","onFocus"),wt("focusout","onBlur"),wt(kh,"onTransitionRun"),wt(Zh,"onTransitionStart"),wt(Vh,"onTransitionCancel"),wt(eo,"onTransitionEnd"),dl("onMouseEnter",["mouseout","mouseover"]),dl("onMouseLeave",["mouseout","mouseover"]),dl("onPointerEnter",["pointerout","pointerover"]),dl("onPointerLeave",["pointerout","pointerover"]),ka("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ka("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ka("onBeforeInput",["compositionend","keypress","textInput","paste"]),ka("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ka("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ka("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _n="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Cp=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_n));function Nf(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var l=e[a],n=l.event;l=l.listeners;e:{var i=void 0;if(t)for(var u=l.length-1;0<=u;u--){var f=l[u],v=f.instance,z=f.currentTarget;if(f=f.listener,v!==i&&n.isPropagationStopped())break e;i=f,n.currentTarget=z;try{i(n)}catch(D){hi(D)}n.currentTarget=null,i=v}else for(u=0;u<l.length;u++){if(f=l[u],v=f.instance,z=f.currentTarget,f=f.listener,v!==i&&n.isPropagationStopped())break e;i=f,n.currentTarget=z;try{i(n)}catch(D){hi(D)}n.currentTarget=null,i=v}}}}function ie(e,t){var a=t[Or];a===void 0&&(a=t[Or]=new Set);var l=e+"__bubble";a.has(l)||(Ef(t,e,2,!1),a.add(l))}function bu(e,t,a){var l=0;t&&(l|=4),Ef(a,e,l,t)}var er="_reactListening"+Math.random().toString(36).slice(2);function xu(e){if(!e[er]){e[er]=!0,ps.forEach(function(a){a!=="selectionchange"&&(Cp.has(a)||bu(a,!1,e),bu(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[er]||(t[er]=!0,bu("selectionchange",!1,t))}}function Ef(e,t,a,l){switch(Pf(t)){case 2:var n=lg;break;case 8:n=ng;break;default:n=_u}a=n.bind(null,t,a,e),n=void 0,!Lr||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),l?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function ju(e,t,a,l,n){var i=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var u=l.tag;if(u===3||u===4){var f=l.stateNode.containerInfo;if(f===n)break;if(u===4)for(u=l.return;u!==null;){var v=u.tag;if((v===3||v===4)&&u.stateNode.containerInfo===n)return;u=u.return}for(;f!==null;){if(u=ul(f),u===null)return;if(v=u.tag,v===5||v===6||v===26||v===27){l=i=u;continue e}f=f.parentNode}}l=l.return}Ts(function(){var z=i,D=qr(a),w=[];e:{var R=to.get(e);if(R!==void 0){var C=di,Q=e;switch(e){case"keypress":if(si(a)===0)break e;case"keydown":case"keyup":C=Sh;break;case"focusin":Q="focus",C=kr;break;case"focusout":Q="blur",C=kr;break;case"beforeblur":case"afterblur":C=kr;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":C=Ds;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":C=oh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":C=Ah;break;case Fs:case Is:case Ps:C=mh;break;case eo:C=Th;break;case"scroll":case"scrollend":C=uh;break;case"wheel":C=Ch;break;case"copy":case"cut":case"paste":C=ph;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":C=Ms;break;case"toggle":case"beforetoggle":C=Oh}var J=(t&4)!==0,ye=!J&&(e==="scroll"||e==="scrollend"),S=J?R!==null?R+"Capture":null:R;J=[];for(var y=z,A;y!==null;){var M=y;if(A=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||A===null||S===null||(M=an(y,S),M!=null&&J.push(Bn(y,M,A))),ye)break;y=y.return}0<J.length&&(R=new C(R,Q,null,a,D),w.push({event:R,listeners:J}))}}if((t&7)===0){e:{if(R=e==="mouseover"||e==="pointerover",C=e==="mouseout"||e==="pointerout",R&&a!==Hr&&(Q=a.relatedTarget||a.fromElement)&&(ul(Q)||Q[cl]))break e;if((C||R)&&(R=D.window===D?D:(R=D.ownerDocument)?R.defaultView||R.parentWindow:window,C?(Q=a.relatedTarget||a.toElement,C=z,Q=Q?ul(Q):null,Q!==null&&(ye=g(Q),J=Q.tag,Q!==ye||J!==5&&J!==27&&J!==6)&&(Q=null)):(C=null,Q=z),C!==Q)){if(J=Ds,M="onMouseLeave",S="onMouseEnter",y="mouse",(e==="pointerout"||e==="pointerover")&&(J=Ms,M="onPointerLeave",S="onPointerEnter",y="pointer"),ye=C==null?R:tn(C),A=Q==null?R:tn(Q),R=new J(M,y+"leave",C,a,D),R.target=ye,R.relatedTarget=A,M=null,ul(D)===z&&(J=new J(S,y+"enter",Q,a,D),J.target=A,J.relatedTarget=ye,M=J),ye=M,C&&Q)t:{for(J=Dp,S=C,y=Q,A=0,M=S;M;M=J(M))A++;M=0;for(var K=y;K;K=J(K))M++;for(;0<A-M;)S=J(S),A--;for(;0<M-A;)y=J(y),M--;for(;A--;){if(S===y||y!==null&&S===y.alternate){J=S;break t}S=J(S),y=J(y)}J=null}else J=null;C!==null&&Af(w,R,C,J,!1),Q!==null&&ye!==null&&Af(w,ye,Q,J,!0)}}e:{if(R=z?tn(z):window,C=R.nodeName&&R.nodeName.toLowerCase(),C==="select"||C==="input"&&R.type==="file")var se=Ls;else if(qs(R))if(Ys)se=Yh;else{se=Gh;var V=qh}else C=R.nodeName,!C||C.toLowerCase()!=="input"||R.type!=="checkbox"&&R.type!=="radio"?z&&Br(z.elementType)&&(se=Ls):se=Lh;if(se&&(se=se(e,z))){Gs(w,se,a,D);break e}V&&V(e,R,z),e==="focusout"&&z&&R.type==="number"&&z.memoizedProps.value!=null&&_r(R,"number",R.value)}switch(V=z?tn(z):window,e){case"focusin":(qs(V)||V.contentEditable==="true")&&(vl=V,$r=z,dn=null);break;case"focusout":dn=$r=vl=null;break;case"mousedown":Fr=!0;break;case"contextmenu":case"mouseup":case"dragend":Fr=!1,Ws(w,a,D);break;case"selectionchange":if(Qh)break;case"keydown":case"keyup":Ws(w,a,D)}var te;if(Vr)e:{switch(e){case"compositionstart":var ce="onCompositionStart";break e;case"compositionend":ce="onCompositionEnd";break e;case"compositionupdate":ce="onCompositionUpdate";break e}ce=void 0}else gl?Bs(e,a)&&(ce="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ce="onCompositionStart");ce&&(ws&&a.locale!=="ko"&&(gl||ce!=="onCompositionStart"?ce==="onCompositionEnd"&&gl&&(te=Rs()):(pa=D,Yr="value"in pa?pa.value:pa.textContent,gl=!0)),V=tr(z,ce),0<V.length&&(ce=new Os(ce,e,null,a,D),w.push({event:ce,listeners:V}),te?ce.data=te:(te=Hs(a),te!==null&&(ce.data=te)))),(te=wh?Uh(e,a):_h(e,a))&&(ce=tr(z,"onBeforeInput"),0<ce.length&&(V=new Os("onBeforeInput","beforeinput",null,a,D),w.push({event:V,listeners:ce}),V.data=te)),zp(w,e,z,a,D)}Nf(w,t)})}function Bn(e,t,a){return{instance:e,listener:t,currentTarget:a}}function tr(e,t){for(var a=t+"Capture",l=[];e!==null;){var n=e,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=an(e,a),n!=null&&l.unshift(Bn(e,n,i)),n=an(e,t),n!=null&&l.push(Bn(e,n,i))),e.tag===3)return l;e=e.return}return[]}function Dp(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Af(e,t,a,l,n){for(var i=t._reactName,u=[];a!==null&&a!==l;){var f=a,v=f.alternate,z=f.stateNode;if(f=f.tag,v!==null&&v===l)break;f!==5&&f!==26&&f!==27||z===null||(v=z,n?(z=an(a,i),z!=null&&u.unshift(Bn(a,z,v))):n||(z=an(a,i),z!=null&&u.push(Bn(a,z,v)))),a=a.return}u.length!==0&&e.push({event:t,listeners:u})}var Op=/\r\n?/g,Mp=/\u0000|\uFFFD/g;function zf(e){return(typeof e=="string"?e:""+e).replace(Op,`
`).replace(Mp,"")}function Tf(e,t){return t=zf(t),zf(e)===t}function ve(e,t,a,l,n,i){switch(a){case"children":typeof l=="string"?t==="body"||t==="textarea"&&l===""||ml(e,l):(typeof l=="number"||typeof l=="bigint")&&t!=="body"&&ml(e,""+l);break;case"className":ii(e,"class",l);break;case"tabIndex":ii(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":ii(e,a,l);break;case"style":As(e,l,i);break;case"data":if(t!=="object"){ii(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=ci(""+l),e.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&ve(e,t,"name",n.name,n,null),ve(e,t,"formEncType",n.formEncType,n,null),ve(e,t,"formMethod",n.formMethod,n,null),ve(e,t,"formTarget",n.formTarget,n,null)):(ve(e,t,"encType",n.encType,n,null),ve(e,t,"method",n.method,n,null),ve(e,t,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=ci(""+l),e.setAttribute(a,l);break;case"onClick":l!=null&&(e.onclick=Kt);break;case"onScroll":l!=null&&ie("scroll",e);break;case"onScrollEnd":l!=null&&ie("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(s(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}a=ci(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""+l):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":l===!0?e.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(a,l):e.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(a):e.setAttribute(a,l);break;case"popover":ie("beforetoggle",e),ie("toggle",e),ni(e,"popover",l);break;case"xlinkActuate":Vt(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Vt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Vt(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Vt(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Vt(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Vt(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Vt(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Vt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Vt(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":ni(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=rh.get(a)||a,ni(e,a,l))}}function Su(e,t,a,l,n,i){switch(a){case"style":As(e,l,i);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(s(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof l=="string"?ml(e,l):(typeof l=="number"||typeof l=="bigint")&&ml(e,""+l);break;case"onScroll":l!=null&&ie("scroll",e);break;case"onScrollEnd":l!=null&&ie("scrollend",e);break;case"onClick":l!=null&&(e.onclick=Kt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!gs.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),t=a.slice(2,n?a.length-7:void 0),i=e[lt]||null,i=i!=null?i[a]:null,typeof i=="function"&&e.removeEventListener(t,i,n),typeof l=="function")){typeof i!="function"&&i!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,l,n);break e}a in e?e[a]=l:l===!0?e.setAttribute(a,""):ni(e,a,l)}}}function $e(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ie("error",e),ie("load",e);var l=!1,n=!1,i;for(i in a)if(a.hasOwnProperty(i)){var u=a[i];if(u!=null)switch(i){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:ve(e,t,i,u,a,null)}}n&&ve(e,t,"srcSet",a.srcSet,a,null),l&&ve(e,t,"src",a.src,a,null);return;case"input":ie("invalid",e);var f=i=u=n=null,v=null,z=null;for(l in a)if(a.hasOwnProperty(l)){var D=a[l];if(D!=null)switch(l){case"name":n=D;break;case"type":u=D;break;case"checked":v=D;break;case"defaultChecked":z=D;break;case"value":i=D;break;case"defaultValue":f=D;break;case"children":case"dangerouslySetInnerHTML":if(D!=null)throw Error(s(137,t));break;default:ve(e,t,l,D,a,null)}}js(e,i,f,v,z,u,n,!1);return;case"select":ie("invalid",e),l=u=i=null;for(n in a)if(a.hasOwnProperty(n)&&(f=a[n],f!=null))switch(n){case"value":i=f;break;case"defaultValue":u=f;break;case"multiple":l=f;default:ve(e,t,n,f,a,null)}t=i,a=u,e.multiple=!!l,t!=null?fl(e,!!l,t,!1):a!=null&&fl(e,!!l,a,!0);return;case"textarea":ie("invalid",e),i=n=l=null;for(u in a)if(a.hasOwnProperty(u)&&(f=a[u],f!=null))switch(u){case"value":l=f;break;case"defaultValue":n=f;break;case"children":i=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(s(91));break;default:ve(e,t,u,f,a,null)}Ns(e,l,n,i);return;case"option":for(v in a)if(a.hasOwnProperty(v)&&(l=a[v],l!=null))switch(v){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:ve(e,t,v,l,a,null)}return;case"dialog":ie("beforetoggle",e),ie("toggle",e),ie("cancel",e),ie("close",e);break;case"iframe":case"object":ie("load",e);break;case"video":case"audio":for(l=0;l<_n.length;l++)ie(_n[l],e);break;case"image":ie("error",e),ie("load",e);break;case"details":ie("toggle",e);break;case"embed":case"source":case"link":ie("error",e),ie("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(z in a)if(a.hasOwnProperty(z)&&(l=a[z],l!=null))switch(z){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:ve(e,t,z,l,a,null)}return;default:if(Br(t)){for(D in a)a.hasOwnProperty(D)&&(l=a[D],l!==void 0&&Su(e,t,D,l,a,void 0));return}}for(f in a)a.hasOwnProperty(f)&&(l=a[f],l!=null&&ve(e,t,f,l,a,null))}function wp(e,t,a,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,u=null,f=null,v=null,z=null,D=null;for(C in a){var w=a[C];if(a.hasOwnProperty(C)&&w!=null)switch(C){case"checked":break;case"value":break;case"defaultValue":v=w;default:l.hasOwnProperty(C)||ve(e,t,C,null,l,w)}}for(var R in l){var C=l[R];if(w=a[R],l.hasOwnProperty(R)&&(C!=null||w!=null))switch(R){case"type":i=C;break;case"name":n=C;break;case"checked":z=C;break;case"defaultChecked":D=C;break;case"value":u=C;break;case"defaultValue":f=C;break;case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(s(137,t));break;default:C!==w&&ve(e,t,R,C,l,w)}}Ur(e,u,f,v,z,D,i,n);return;case"select":C=u=f=R=null;for(i in a)if(v=a[i],a.hasOwnProperty(i)&&v!=null)switch(i){case"value":break;case"multiple":C=v;default:l.hasOwnProperty(i)||ve(e,t,i,null,l,v)}for(n in l)if(i=l[n],v=a[n],l.hasOwnProperty(n)&&(i!=null||v!=null))switch(n){case"value":R=i;break;case"defaultValue":f=i;break;case"multiple":u=i;default:i!==v&&ve(e,t,n,i,l,v)}t=f,a=u,l=C,R!=null?fl(e,!!a,R,!1):!!l!=!!a&&(t!=null?fl(e,!!a,t,!0):fl(e,!!a,a?[]:"",!1));return;case"textarea":C=R=null;for(f in a)if(n=a[f],a.hasOwnProperty(f)&&n!=null&&!l.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:ve(e,t,f,null,l,n)}for(u in l)if(n=l[u],i=a[u],l.hasOwnProperty(u)&&(n!=null||i!=null))switch(u){case"value":R=n;break;case"defaultValue":C=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(s(91));break;default:n!==i&&ve(e,t,u,n,l,i)}Ss(e,R,C);return;case"option":for(var Q in a)if(R=a[Q],a.hasOwnProperty(Q)&&R!=null&&!l.hasOwnProperty(Q))switch(Q){case"selected":e.selected=!1;break;default:ve(e,t,Q,null,l,R)}for(v in l)if(R=l[v],C=a[v],l.hasOwnProperty(v)&&R!==C&&(R!=null||C!=null))switch(v){case"selected":e.selected=R&&typeof R!="function"&&typeof R!="symbol";break;default:ve(e,t,v,R,l,C)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var J in a)R=a[J],a.hasOwnProperty(J)&&R!=null&&!l.hasOwnProperty(J)&&ve(e,t,J,null,l,R);for(z in l)if(R=l[z],C=a[z],l.hasOwnProperty(z)&&R!==C&&(R!=null||C!=null))switch(z){case"children":case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(137,t));break;default:ve(e,t,z,R,l,C)}return;default:if(Br(t)){for(var ye in a)R=a[ye],a.hasOwnProperty(ye)&&R!==void 0&&!l.hasOwnProperty(ye)&&Su(e,t,ye,void 0,l,R);for(D in l)R=l[D],C=a[D],!l.hasOwnProperty(D)||R===C||R===void 0&&C===void 0||Su(e,t,D,R,l,C);return}}for(var S in a)R=a[S],a.hasOwnProperty(S)&&R!=null&&!l.hasOwnProperty(S)&&ve(e,t,S,null,l,R);for(w in l)R=l[w],C=a[w],!l.hasOwnProperty(w)||R===C||R==null&&C==null||ve(e,t,w,R,l,C)}function Rf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Up(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],i=n.transferSize,u=n.initiatorType,f=n.duration;if(i&&f&&Rf(u)){for(u=0,f=n.responseEnd,l+=1;l<a.length;l++){var v=a[l],z=v.startTime;if(z>f)break;var D=v.transferSize,w=v.initiatorType;D&&Rf(w)&&(v=v.responseEnd,u+=D*(v<f?1:(f-z)/(v-z)))}if(--l,t+=8*(i+u)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Nu=null,Eu=null;function ar(e){return e.nodeType===9?e:e.ownerDocument}function Cf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Df(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Au(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var zu=null;function _p(){var e=window.event;return e&&e.type==="popstate"?e===zu?!1:(zu=e,!0):(zu=null,!1)}var Of=typeof setTimeout=="function"?setTimeout:void 0,Bp=typeof clearTimeout=="function"?clearTimeout:void 0,Mf=typeof Promise=="function"?Promise:void 0,Hp=typeof queueMicrotask=="function"?queueMicrotask:typeof Mf<"u"?function(e){return Mf.resolve(null).then(e).catch(qp)}:Of;function qp(e){setTimeout(function(){throw e})}function Ma(e){return e==="head"}function wf(e,t){var a=t,l=0;do{var n=a.nextSibling;if(e.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){e.removeChild(n),kl(t);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")Hn(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Hn(a);for(var i=a.firstChild;i;){var u=i.nextSibling,f=i.nodeName;i[en]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=u}}else a==="body"&&Hn(e.ownerDocument.body);a=n}while(a);kl(t)}function Uf(e,t){var a=e;e=0;do{var l=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=l}while(a)}function Tu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Tu(a),Mr(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Gp(e,t,a,l){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[en])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Ct(e.nextSibling),e===null)break}return null}function Lp(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ct(e.nextSibling),e===null))return null;return e}function _f(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ct(e.nextSibling),e===null))return null;return e}function Ru(e){return e.data==="$?"||e.data==="$~"}function Cu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Yp(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var l=function(){t(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Ct(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Du=null;function Bf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Ct(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Hf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function qf(e,t,a){switch(t=ar(a),e){case"html":if(e=t.documentElement,!e)throw Error(s(452));return e;case"head":if(e=t.head,!e)throw Error(s(453));return e;case"body":if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Hn(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Mr(e)}var Dt=new Map,Gf=new Set;function lr(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var sa=Y.d;Y.d={f:Xp,r:Qp,D:kp,C:Zp,L:Vp,m:Kp,X:Wp,S:Jp,M:$p};function Xp(){var e=sa.f(),t=Ji();return e||t}function Qp(e){var t=sl(e);t!==null&&t.tag===5&&t.type==="form"?td(t):sa.r(e)}var Yl=typeof document>"u"?null:document;function Lf(e,t,a){var l=Yl;if(l&&typeof t=="string"&&t){var n=St(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),Gf.has(n)||(Gf.add(n),e={rel:e,crossOrigin:a,href:t},l.querySelector(n)===null&&(t=l.createElement("link"),$e(t,"link",e),Xe(t),l.head.appendChild(t)))}}function kp(e){sa.D(e),Lf("dns-prefetch",e,null)}function Zp(e,t){sa.C(e,t),Lf("preconnect",e,t)}function Vp(e,t,a){sa.L(e,t,a);var l=Yl;if(l&&e&&t){var n='link[rel="preload"][as="'+St(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+St(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+St(a.imageSizes)+'"]')):n+='[href="'+St(e)+'"]';var i=n;switch(t){case"style":i=Xl(e);break;case"script":i=Ql(e)}Dt.has(i)||(e=j({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Dt.set(i,e),l.querySelector(n)!==null||t==="style"&&l.querySelector(qn(i))||t==="script"&&l.querySelector(Gn(i))||(t=l.createElement("link"),$e(t,"link",e),Xe(t),l.head.appendChild(t)))}}function Kp(e,t){sa.m(e,t);var a=Yl;if(a&&e){var l=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+St(l)+'"][href="'+St(e)+'"]',i=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Ql(e)}if(!Dt.has(i)&&(e=j({rel:"modulepreload",href:e},t),Dt.set(i,e),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Gn(i)))return}l=a.createElement("link"),$e(l,"link",e),Xe(l),a.head.appendChild(l)}}}function Jp(e,t,a){sa.S(e,t,a);var l=Yl;if(l&&e){var n=ol(l).hoistableStyles,i=Xl(e);t=t||"default";var u=n.get(i);if(!u){var f={loading:0,preload:null};if(u=l.querySelector(qn(i)))f.loading=5;else{e=j({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Dt.get(i))&&Ou(e,a);var v=u=l.createElement("link");Xe(v),$e(v,"link",e),v._p=new Promise(function(z,D){v.onload=z,v.onerror=D}),v.addEventListener("load",function(){f.loading|=1}),v.addEventListener("error",function(){f.loading|=2}),f.loading|=4,nr(u,t,l)}u={type:"stylesheet",instance:u,count:1,state:f},n.set(i,u)}}}function Wp(e,t){sa.X(e,t);var a=Yl;if(a&&e){var l=ol(a).hoistableScripts,n=Ql(e),i=l.get(n);i||(i=a.querySelector(Gn(n)),i||(e=j({src:e,async:!0},t),(t=Dt.get(n))&&Mu(e,t),i=a.createElement("script"),Xe(i),$e(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function $p(e,t){sa.M(e,t);var a=Yl;if(a&&e){var l=ol(a).hoistableScripts,n=Ql(e),i=l.get(n);i||(i=a.querySelector(Gn(n)),i||(e=j({src:e,async:!0,type:"module"},t),(t=Dt.get(n))&&Mu(e,t),i=a.createElement("script"),Xe(i),$e(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function Yf(e,t,a,l){var n=(n=le.current)?lr(n):null;if(!n)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=Xl(a.href),a=ol(n).hoistableStyles,l=a.get(t),l||(l={type:"style",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Xl(a.href);var i=ol(n).hoistableStyles,u=i.get(e);if(u||(n=n.ownerDocument||n,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=n.querySelector(qn(e)))&&!i._p&&(u.instance=i,u.state.loading=5),Dt.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Dt.set(e,a),i||Fp(n,e,a,u.state))),t&&l===null)throw Error(s(528,""));return u}if(t&&l!==null)throw Error(s(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Ql(a),a=ol(n).hoistableScripts,l=a.get(t),l||(l={type:"script",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Xl(e){return'href="'+St(e)+'"'}function qn(e){return'link[rel="stylesheet"]['+e+"]"}function Xf(e){return j({},e,{"data-precedence":e.precedence,precedence:null})}function Fp(e,t,a,l){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?l.loading=1:(t=e.createElement("link"),l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2}),$e(t,"link",a),Xe(t),e.head.appendChild(t))}function Ql(e){return'[src="'+St(e)+'"]'}function Gn(e){return"script[async]"+e}function Qf(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+St(a.href)+'"]');if(l)return t.instance=l,Xe(l),l;var n=j({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Xe(l),$e(l,"style",n),nr(l,a.precedence,e),t.instance=l;case"stylesheet":n=Xl(a.href);var i=e.querySelector(qn(n));if(i)return t.state.loading|=4,t.instance=i,Xe(i),i;l=Xf(a),(n=Dt.get(n))&&Ou(l,n),i=(e.ownerDocument||e).createElement("link"),Xe(i);var u=i;return u._p=new Promise(function(f,v){u.onload=f,u.onerror=v}),$e(i,"link",l),t.state.loading|=4,nr(i,a.precedence,e),t.instance=i;case"script":return i=Ql(a.src),(n=e.querySelector(Gn(i)))?(t.instance=n,Xe(n),n):(l=a,(n=Dt.get(i))&&(l=j({},a),Mu(l,n)),e=e.ownerDocument||e,n=e.createElement("script"),Xe(n),$e(n,"link",l),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(s(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,nr(l,a.precedence,e));return t.instance}function nr(e,t,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,i=n,u=0;u<l.length;u++){var f=l[u];if(f.dataset.precedence===t)i=f;else if(i!==n)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Ou(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Mu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ir=null;function kf(e,t,a){if(ir===null){var l=new Map,n=ir=new Map;n.set(a,l)}else n=ir,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(e))return l;for(l.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var i=a[n];if(!(i[en]||i[Ve]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(t)||"";u=e+u;var f=l.get(u);f?f.push(i):l.set(u,[i])}}return l}function Zf(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Ip(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Vf(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Pp(e,t,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=Xl(l.href),i=t.querySelector(qn(n));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=rr.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=i,Xe(i);return}i=t.ownerDocument||t,l=Xf(l),(n=Dt.get(n))&&Ou(l,n),i=i.createElement("link"),Xe(i);var u=i;u._p=new Promise(function(f,v){u.onload=f,u.onerror=v}),$e(i,"link",l),a.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=rr.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var wu=0;function eg(e,t){return e.stylesheets&&e.count===0&&ur(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var l=setTimeout(function(){if(e.stylesheets&&ur(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&wu===0&&(wu=62500*Up());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ur(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>wu?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function rr(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ur(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var cr=null;function ur(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,cr=new Map,t.forEach(tg,e),cr=null,rr.call(e))}function tg(e,t){if(!(t.state.loading&4)){var a=cr.get(e);if(a)var l=a.get(null);else{a=new Map,cr.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var u=n[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),l=u)}l&&a.set(null,l)}n=t.instance,u=n.getAttribute("data-precedence"),i=a.get(u)||l,i===l&&a.set(null,n),a.set(u,n),this.count++,l=rr.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),i?i.parentNode.insertBefore(n,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var Ln={$$typeof:W,Provider:null,Consumer:null,_currentValue:$,_currentValue2:$,_threadCount:0};function ag(e,t,a,l,n,i,u,f,v){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Rr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Rr(0),this.hiddenUpdates=Rr(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=v,this.incompleteTransitions=new Map}function Kf(e,t,a,l,n,i,u,f,v,z,D,w){return e=new ag(e,t,a,u,v,z,D,w,f),t=1,i===!0&&(t|=24),i=pt(3,null,null,t),e.current=i,i.stateNode=e,t=fc(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:l,isDehydrated:a,cache:t},gc(i),e}function Jf(e){return e?(e=xl,e):xl}function Wf(e,t,a,l,n,i){n=Jf(n),l.context===null?l.context=n:l.pendingContext=n,l=ja(t),l.payload={element:a},i=i===void 0?null:i,i!==null&&(l.callback=i),a=Sa(e,l,t),a!==null&&(st(a,e,t),yn(a,e,t))}function $f(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Uu(e,t){$f(e,t),(e=e.alternate)&&$f(e,t)}function Ff(e){if(e.tag===13||e.tag===31){var t=Ja(e,67108864);t!==null&&st(t,e,67108864),Uu(e,67108864)}}function If(e){if(e.tag===13||e.tag===31){var t=xt();t=Cr(t);var a=Ja(e,t);a!==null&&st(a,e,t),Uu(e,t)}}var sr=!0;function lg(e,t,a,l){var n=O.T;O.T=null;var i=Y.p;try{Y.p=2,_u(e,t,a,l)}finally{Y.p=i,O.T=n}}function ng(e,t,a,l){var n=O.T;O.T=null;var i=Y.p;try{Y.p=8,_u(e,t,a,l)}finally{Y.p=i,O.T=n}}function _u(e,t,a,l){if(sr){var n=Bu(l);if(n===null)ju(e,t,l,or,a),em(e,l);else if(rg(n,e,t,a,l))l.stopPropagation();else if(em(e,l),t&4&&-1<ig.indexOf(e)){for(;n!==null;){var i=sl(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Qa(i.pendingLanes);if(u!==0){var f=i;for(f.pendingLanes|=2,f.entangledLanes|=2;u;){var v=1<<31-mt(u);f.entanglements[1]|=v,u&=~v}Yt(i),(de&6)===0&&(Vi=dt()+500,Un(0))}}break;case 31:case 13:f=Ja(i,2),f!==null&&st(f,i,2),Ji(),Uu(i,2)}if(i=Bu(l),i===null&&ju(e,t,l,or,a),i===n)break;n=i}n!==null&&l.stopPropagation()}else ju(e,t,l,null,a)}}function Bu(e){return e=qr(e),Hu(e)}var or=null;function Hu(e){if(or=null,e=ul(e),e!==null){var t=g(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=x(t),e!==null)return e;e=null}else if(a===31){if(e=T(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return or=e,null}function Pf(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(km()){case is:return 2;case rs:return 8;case Pn:case Zm:return 32;case cs:return 268435456;default:return 32}default:return 32}}var qu=!1,wa=null,Ua=null,_a=null,Yn=new Map,Xn=new Map,Ba=[],ig="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function em(e,t){switch(e){case"focusin":case"focusout":wa=null;break;case"dragenter":case"dragleave":Ua=null;break;case"mouseover":case"mouseout":_a=null;break;case"pointerover":case"pointerout":Yn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xn.delete(t.pointerId)}}function Qn(e,t,a,l,n,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:i,targetContainers:[n]},t!==null&&(t=sl(t),t!==null&&Ff(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function rg(e,t,a,l,n){switch(t){case"focusin":return wa=Qn(wa,e,t,a,l,n),!0;case"dragenter":return Ua=Qn(Ua,e,t,a,l,n),!0;case"mouseover":return _a=Qn(_a,e,t,a,l,n),!0;case"pointerover":var i=n.pointerId;return Yn.set(i,Qn(Yn.get(i)||null,e,t,a,l,n)),!0;case"gotpointercapture":return i=n.pointerId,Xn.set(i,Qn(Xn.get(i)||null,e,t,a,l,n)),!0}return!1}function tm(e){var t=ul(e.target);if(t!==null){var a=g(t);if(a!==null){if(t=a.tag,t===13){if(t=x(a),t!==null){e.blockedOn=t,ms(e.priority,function(){If(a)});return}}else if(t===31){if(t=T(a),t!==null){e.blockedOn=t,ms(e.priority,function(){If(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function dr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Bu(e.nativeEvent);if(a===null){a=e.nativeEvent;var l=new a.constructor(a.type,a);Hr=l,a.target.dispatchEvent(l),Hr=null}else return t=sl(a),t!==null&&Ff(t),e.blockedOn=a,!1;t.shift()}return!0}function am(e,t,a){dr(e)&&a.delete(t)}function cg(){qu=!1,wa!==null&&dr(wa)&&(wa=null),Ua!==null&&dr(Ua)&&(Ua=null),_a!==null&&dr(_a)&&(_a=null),Yn.forEach(am),Xn.forEach(am)}function fr(e,t){e.blockedOn===t&&(e.blockedOn=null,qu||(qu=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,cg)))}var mr=null;function lm(e){mr!==e&&(mr=e,c.unstable_scheduleCallback(c.unstable_NormalPriority,function(){mr===e&&(mr=null);for(var t=0;t<e.length;t+=3){var a=e[t],l=e[t+1],n=e[t+2];if(typeof l!="function"){if(Hu(l||a)===null)continue;break}var i=sl(a);i!==null&&(e.splice(t,3),t-=3,Bc(i,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function kl(e){function t(v){return fr(v,e)}wa!==null&&fr(wa,e),Ua!==null&&fr(Ua,e),_a!==null&&fr(_a,e),Yn.forEach(t),Xn.forEach(t);for(var a=0;a<Ba.length;a++){var l=Ba[a];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Ba.length&&(a=Ba[0],a.blockedOn===null);)tm(a),a.blockedOn===null&&Ba.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],i=a[l+1],u=n[lt]||null;if(typeof i=="function")u||lm(a);else if(u){var f=null;if(i&&i.hasAttribute("formAction")){if(n=i,u=i[lt]||null)f=u.formAction;else if(Hu(n)!==null)continue}else f=u.action;typeof f=="function"?a[l+1]=f:(a.splice(l,3),l-=3),lm(a)}}}function nm(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return n=u})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function Gu(e){this._internalRoot=e}hr.prototype.render=Gu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));var a=t.current,l=xt();Wf(a,l,e,t,null,null)},hr.prototype.unmount=Gu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Wf(e.current,2,null,e,null,null),Ji(),t[cl]=null}};function hr(e){this._internalRoot=e}hr.prototype.unstable_scheduleHydration=function(e){if(e){var t=fs();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Ba.length&&t!==0&&t<Ba[a].priority;a++);Ba.splice(a,0,e),a===0&&tm(e)}};var im=o.version;if(im!=="19.2.3")throw Error(s(527,im,"19.2.3"));Y.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=h(t),e=e!==null?E(e):null,e=e===null?null:e.stateNode,e};var ug={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pr.isDisabled&&pr.supportsFiber)try{Fl=pr.inject(ug),ft=pr}catch{}}return Zn.createRoot=function(e,t){if(!m(e))throw Error(s(299));var a=!1,l="",n=dd,i=fd,u=md;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=Kf(e,1,!1,null,null,a,l,null,n,i,u,nm),e[cl]=t.current,xu(e),new Gu(t)},Zn.hydrateRoot=function(e,t,a){if(!m(e))throw Error(s(299));var l=!1,n="",i=dd,u=fd,f=md,v=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(f=a.onRecoverableError),a.formState!==void 0&&(v=a.formState)),t=Kf(e,1,!0,t,a??null,l,n,v,i,u,f,nm),t.context=Jf(null),a=t.current,l=xt(),l=Cr(l),n=ja(l),n.callback=null,Sa(a,n,l),a=l,t.current.lanes=a,Pl(t,a),Yt(t),e[cl]=t.current,xu(e),new hr(t)},Zn.version="19.2.3",Zn}var pm;function yg(){if(pm)return Xu.exports;pm=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(o){console.error(o)}}return c(),Xu.exports=vg(),Xu.exports}var bg=yg();var gm="popstate";function xg(c={}){function o(s,m){let{pathname:g,search:x,hash:T}=s.location;return Ju("",{pathname:g,search:x,hash:T},m.state&&m.state.usr||null,m.state&&m.state.key||"default")}function d(s,m){return typeof m=="string"?m:Jn(m)}return Sg(o,d,null,c)}function Re(c,o){if(c===!1||c===null||typeof c>"u")throw new Error(o)}function Ot(c,o){if(!c){typeof console<"u"&&console.warn(o);try{throw new Error(o)}catch{}}}function jg(){return Math.random().toString(36).substring(2,10)}function vm(c,o){return{usr:c.state,key:c.key,idx:o}}function Ju(c,o,d=null,s){return{pathname:typeof c=="string"?c:c.pathname,search:"",hash:"",...typeof o=="string"?Jl(o):o,state:d,key:o&&o.key||s||jg()}}function Jn({pathname:c="/",search:o="",hash:d=""}){return o&&o!=="?"&&(c+=o.charAt(0)==="?"?o:"?"+o),d&&d!=="#"&&(c+=d.charAt(0)==="#"?d:"#"+d),c}function Jl(c){let o={};if(c){let d=c.indexOf("#");d>=0&&(o.hash=c.substring(d),c=c.substring(0,d));let s=c.indexOf("?");s>=0&&(o.search=c.substring(s),c=c.substring(0,s)),c&&(o.pathname=c)}return o}function Sg(c,o,d,s={}){let{window:m=document.defaultView,v5Compat:g=!1}=s,x=m.history,T="POP",p=null,h=E();h==null&&(h=0,x.replaceState({...x.state,idx:h},""));function E(){return(x.state||{idx:null}).idx}function j(){T="POP";let L=E(),Z=L==null?null:L-h;h=L,p&&p({action:T,location:G.location,delta:Z})}function B(L,Z){T="PUSH";let H=Ju(G.location,L,Z);h=E()+1;let W=vm(H,h),be=G.createHref(H);try{x.pushState(W,"",be)}catch(Te){if(Te instanceof DOMException&&Te.name==="DataCloneError")throw Te;m.location.assign(be)}g&&p&&p({action:T,location:G.location,delta:1})}function _(L,Z){T="REPLACE";let H=Ju(G.location,L,Z);h=E();let W=vm(H,h),be=G.createHref(H);x.replaceState(W,"",be),g&&p&&p({action:T,location:G.location,delta:0})}function q(L){return Ng(L)}let G={get action(){return T},get location(){return c(m,x)},listen(L){if(p)throw new Error("A history only accepts one active listener");return m.addEventListener(gm,j),p=L,()=>{m.removeEventListener(gm,j),p=null}},createHref(L){return o(m,L)},createURL:q,encodeLocation(L){let Z=q(L);return{pathname:Z.pathname,search:Z.search,hash:Z.hash}},push:B,replace:_,go(L){return x.go(L)}};return G}function Ng(c,o=!1){let d="http://localhost";typeof window<"u"&&(d=window.location.origin!=="null"?window.location.origin:window.location.href),Re(d,"No window.location.(origin|href) available to create URL");let s=typeof c=="string"?c:Jn(c);return s=s.replace(/ $/,"%20"),!o&&s.startsWith("//")&&(s=d+s),new URL(s,d)}function Em(c,o,d="/"){return Eg(c,o,d,!1)}function Eg(c,o,d,s){let m=typeof o=="string"?Jl(o):o,g=fa(m.pathname||"/",d);if(g==null)return null;let x=Am(c);Ag(x);let T=null;for(let p=0;T==null&&p<x.length;++p){let h=Bg(g);T=Ug(x[p],h,s)}return T}function Am(c,o=[],d=[],s="",m=!1){let g=(x,T,p=m,h)=>{let E={relativePath:h===void 0?x.path||"":h,caseSensitive:x.caseSensitive===!0,childrenIndex:T,route:x};if(E.relativePath.startsWith("/")){if(!E.relativePath.startsWith(s)&&p)return;Re(E.relativePath.startsWith(s),`Absolute route path "${E.relativePath}" nested under path "${s}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),E.relativePath=E.relativePath.slice(s.length)}let j=oa([s,E.relativePath]),B=d.concat(E);x.children&&x.children.length>0&&(Re(x.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${j}".`),Am(x.children,o,B,j,p)),!(x.path==null&&!x.index)&&o.push({path:j,score:Mg(j,x.index),routesMeta:B})};return c.forEach((x,T)=>{if(x.path===""||!x.path?.includes("?"))g(x,T);else for(let p of zm(x.path))g(x,T,!0,p)}),o}function zm(c){let o=c.split("/");if(o.length===0)return[];let[d,...s]=o,m=d.endsWith("?"),g=d.replace(/\?$/,"");if(s.length===0)return m?[g,""]:[g];let x=zm(s.join("/")),T=[];return T.push(...x.map(p=>p===""?g:[g,p].join("/"))),m&&T.push(...x),T.map(p=>c.startsWith("/")&&p===""?"/":p)}function Ag(c){c.sort((o,d)=>o.score!==d.score?d.score-o.score:wg(o.routesMeta.map(s=>s.childrenIndex),d.routesMeta.map(s=>s.childrenIndex)))}var zg=/^:[\w-]+$/,Tg=3,Rg=2,Cg=1,Dg=10,Og=-2,ym=c=>c==="*";function Mg(c,o){let d=c.split("/"),s=d.length;return d.some(ym)&&(s+=Og),o&&(s+=Rg),d.filter(m=>!ym(m)).reduce((m,g)=>m+(zg.test(g)?Tg:g===""?Cg:Dg),s)}function wg(c,o){return c.length===o.length&&c.slice(0,-1).every((s,m)=>s===o[m])?c[c.length-1]-o[o.length-1]:0}function Ug(c,o,d=!1){let{routesMeta:s}=c,m={},g="/",x=[];for(let T=0;T<s.length;++T){let p=s[T],h=T===s.length-1,E=g==="/"?o:o.slice(g.length)||"/",j=br({path:p.relativePath,caseSensitive:p.caseSensitive,end:h},E),B=p.route;if(!j&&h&&d&&!s[s.length-1].route.index&&(j=br({path:p.relativePath,caseSensitive:p.caseSensitive,end:!1},E)),!j)return null;Object.assign(m,j.params),x.push({params:m,pathname:oa([g,j.pathname]),pathnameBase:Yg(oa([g,j.pathnameBase])),route:B}),j.pathnameBase!=="/"&&(g=oa([g,j.pathnameBase]))}return x}function br(c,o){typeof c=="string"&&(c={path:c,caseSensitive:!1,end:!0});let[d,s]=_g(c.path,c.caseSensitive,c.end),m=o.match(d);if(!m)return null;let g=m[0],x=g.replace(/(.)\/+$/,"$1"),T=m.slice(1);return{params:s.reduce((h,{paramName:E,isOptional:j},B)=>{if(E==="*"){let q=T[B]||"";x=g.slice(0,g.length-q.length).replace(/(.)\/+$/,"$1")}const _=T[B];return j&&!_?h[E]=void 0:h[E]=(_||"").replace(/%2F/g,"/"),h},{}),pathname:g,pathnameBase:x,pattern:c}}function _g(c,o=!1,d=!0){Ot(c==="*"||!c.endsWith("*")||c.endsWith("/*"),`Route path "${c}" will be treated as if it were "${c.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${c.replace(/\*$/,"/*")}".`);let s=[],m="^"+c.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(x,T,p)=>(s.push({paramName:T,isOptional:p!=null}),p?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return c.endsWith("*")?(s.push({paramName:"*"}),m+=c==="*"||c==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):d?m+="\\/*$":c!==""&&c!=="/"&&(m+="(?:(?=\\/|$))"),[new RegExp(m,o?void 0:"i"),s]}function Bg(c){try{return c.split("/").map(o=>decodeURIComponent(o).replace(/\//g,"%2F")).join("/")}catch(o){return Ot(!1,`The URL path "${c}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${o}).`),c}}function fa(c,o){if(o==="/")return c;if(!c.toLowerCase().startsWith(o.toLowerCase()))return null;let d=o.endsWith("/")?o.length-1:o.length,s=c.charAt(d);return s&&s!=="/"?null:c.slice(d)||"/"}var Hg=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,qg=c=>Hg.test(c);function Gg(c,o="/"){let{pathname:d,search:s="",hash:m=""}=typeof c=="string"?Jl(c):c,g;if(d)if(qg(d))g=d;else{if(d.includes("//")){let x=d;d=d.replace(/\/\/+/g,"/"),Ot(!1,`Pathnames cannot have embedded double slashes - normalizing ${x} -> ${d}`)}d.startsWith("/")?g=bm(d.substring(1),"/"):g=bm(d,o)}else g=o;return{pathname:g,search:Xg(s),hash:Qg(m)}}function bm(c,o){let d=o.replace(/\/+$/,"").split("/");return c.split("/").forEach(m=>{m===".."?d.length>1&&d.pop():m!=="."&&d.push(m)}),d.length>1?d.join("/"):"/"}function Vu(c,o,d,s){return`Cannot include a '${c}' character in a manually specified \`to.${o}\` field [${JSON.stringify(s)}].  Please separate it out to the \`to.${d}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Lg(c){return c.filter((o,d)=>d===0||o.route.path&&o.route.path.length>0)}function Tm(c){let o=Lg(c);return o.map((d,s)=>s===o.length-1?d.pathname:d.pathnameBase)}function Rm(c,o,d,s=!1){let m;typeof c=="string"?m=Jl(c):(m={...c},Re(!m.pathname||!m.pathname.includes("?"),Vu("?","pathname","search",m)),Re(!m.pathname||!m.pathname.includes("#"),Vu("#","pathname","hash",m)),Re(!m.search||!m.search.includes("#"),Vu("#","search","hash",m)));let g=c===""||m.pathname==="",x=g?"/":m.pathname,T;if(x==null)T=d;else{let j=o.length-1;if(!s&&x.startsWith("..")){let B=x.split("/");for(;B[0]==="..";)B.shift(),j-=1;m.pathname=B.join("/")}T=j>=0?o[j]:"/"}let p=Gg(m,T),h=x&&x!=="/"&&x.endsWith("/"),E=(g||x===".")&&d.endsWith("/");return!p.pathname.endsWith("/")&&(h||E)&&(p.pathname+="/"),p}var oa=c=>c.join("/").replace(/\/\/+/g,"/"),Yg=c=>c.replace(/\/+$/,"").replace(/^\/*/,"/"),Xg=c=>!c||c==="?"?"":c.startsWith("?")?c:"?"+c,Qg=c=>!c||c==="#"?"":c.startsWith("#")?c:"#"+c;function kg(c){return c!=null&&typeof c.status=="number"&&typeof c.statusText=="string"&&typeof c.internal=="boolean"&&"data"in c}function Zg(c){return c.map(o=>o.route.path).filter(Boolean).join("/").replace(/\/\/*/g,"/")||"/"}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Cm=["POST","PUT","PATCH","DELETE"];new Set(Cm);var Vg=["GET",...Cm];new Set(Vg);var Wl=N.createContext(null);Wl.displayName="DataRouter";var xr=N.createContext(null);xr.displayName="DataRouterState";N.createContext(!1);var Dm=N.createContext({isTransitioning:!1});Dm.displayName="ViewTransition";var Kg=N.createContext(new Map);Kg.displayName="Fetchers";var Jg=N.createContext(null);Jg.displayName="Await";var Bt=N.createContext(null);Bt.displayName="Navigation";var Wn=N.createContext(null);Wn.displayName="Location";var Ht=N.createContext({outlet:null,matches:[],isDataRoute:!1});Ht.displayName="Route";var Iu=N.createContext(null);Iu.displayName="RouteError";function Wg(c,{relative:o}={}){Re($n(),"useHref() may be used only in the context of a <Router> component.");let{basename:d,navigator:s}=N.useContext(Bt),{hash:m,pathname:g,search:x}=Fn(c,{relative:o}),T=g;return d!=="/"&&(T=g==="/"?d:oa([d,g])),s.createHref({pathname:T,search:x,hash:m})}function $n(){return N.useContext(Wn)!=null}function kt(){return Re($n(),"useLocation() may be used only in the context of a <Router> component."),N.useContext(Wn).location}var Om="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Mm(c){N.useContext(Bt).static||N.useLayoutEffect(c)}function La(){let{isDataRoute:c}=N.useContext(Ht);return c?ov():$g()}function $g(){Re($n(),"useNavigate() may be used only in the context of a <Router> component.");let c=N.useContext(Wl),{basename:o,navigator:d}=N.useContext(Bt),{matches:s}=N.useContext(Ht),{pathname:m}=kt(),g=JSON.stringify(Tm(s)),x=N.useRef(!1);return Mm(()=>{x.current=!0}),N.useCallback((p,h={})=>{if(Ot(x.current,Om),!x.current)return;if(typeof p=="number"){d.go(p);return}let E=Rm(p,JSON.parse(g),m,h.relative==="path");c==null&&o!=="/"&&(E.pathname=E.pathname==="/"?o:oa([o,E.pathname])),(h.replace?d.replace:d.push)(E,h.state,h)},[o,d,g,m,c])}var Fg=N.createContext(null);function Ig(c){let o=N.useContext(Ht).outlet;return N.useMemo(()=>o&&N.createElement(Fg.Provider,{value:c},o),[o,c])}function wm(){let{matches:c}=N.useContext(Ht),o=c[c.length-1];return o?o.params:{}}function Fn(c,{relative:o}={}){let{matches:d}=N.useContext(Ht),{pathname:s}=kt(),m=JSON.stringify(Tm(d));return N.useMemo(()=>Rm(c,JSON.parse(m),s,o==="path"),[c,m,s,o])}function Pg(c,o){return Um(c,o)}function Um(c,o,d,s,m){Re($n(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:g}=N.useContext(Bt),{matches:x}=N.useContext(Ht),T=x[x.length-1],p=T?T.params:{},h=T?T.pathname:"/",E=T?T.pathnameBase:"/",j=T&&T.route;{let H=j&&j.path||"";_m(h,!j||H.endsWith("*")||H.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${H}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${H}"> to <Route path="${H==="/"?"*":`${H}/*`}">.`)}let B=kt(),_;if(o){let H=typeof o=="string"?Jl(o):o;Re(E==="/"||H.pathname?.startsWith(E),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${E}" but pathname "${H.pathname}" was given in the \`location\` prop.`),_=H}else _=B;let q=_.pathname||"/",G=q;if(E!=="/"){let H=E.replace(/^\//,"").split("/");G="/"+q.replace(/^\//,"").split("/").slice(H.length).join("/")}let L=Em(c,{pathname:G});Ot(j||L!=null,`No routes matched location "${_.pathname}${_.search}${_.hash}" `),Ot(L==null||L[L.length-1].route.element!==void 0||L[L.length-1].route.Component!==void 0||L[L.length-1].route.lazy!==void 0,`Matched leaf route at location "${_.pathname}${_.search}${_.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let Z=nv(L&&L.map(H=>Object.assign({},H,{params:Object.assign({},p,H.params),pathname:oa([E,g.encodeLocation?g.encodeLocation(H.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:H.pathname]),pathnameBase:H.pathnameBase==="/"?E:oa([E,g.encodeLocation?g.encodeLocation(H.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:H.pathnameBase])})),x,d,s,m);return o&&Z?N.createElement(Wn.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",..._},navigationType:"POP"}},Z):Z}function ev(){let c=sv(),o=kg(c)?`${c.status} ${c.statusText}`:c instanceof Error?c.message:JSON.stringify(c),d=c instanceof Error?c.stack:null,s="rgba(200,200,200, 0.5)",m={padding:"0.5rem",backgroundColor:s},g={padding:"2px 4px",backgroundColor:s},x=null;return console.error("Error handled by React Router default ErrorBoundary:",c),x=N.createElement(N.Fragment,null,N.createElement("p",null,"💿 Hey developer 👋"),N.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",N.createElement("code",{style:g},"ErrorBoundary")," or"," ",N.createElement("code",{style:g},"errorElement")," prop on your route.")),N.createElement(N.Fragment,null,N.createElement("h2",null,"Unexpected Application Error!"),N.createElement("h3",{style:{fontStyle:"italic"}},o),d?N.createElement("pre",{style:m},d):null,x)}var tv=N.createElement(ev,null),av=class extends N.Component{constructor(c){super(c),this.state={location:c.location,revalidation:c.revalidation,error:c.error}}static getDerivedStateFromError(c){return{error:c}}static getDerivedStateFromProps(c,o){return o.location!==c.location||o.revalidation!=="idle"&&c.revalidation==="idle"?{error:c.error,location:c.location,revalidation:c.revalidation}:{error:c.error!==void 0?c.error:o.error,location:o.location,revalidation:c.revalidation||o.revalidation}}componentDidCatch(c,o){this.props.onError?this.props.onError(c,o):console.error("React Router caught the following error during render",c)}render(){return this.state.error!==void 0?N.createElement(Ht.Provider,{value:this.props.routeContext},N.createElement(Iu.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function lv({routeContext:c,match:o,children:d}){let s=N.useContext(Wl);return s&&s.static&&s.staticContext&&(o.route.errorElement||o.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=o.route.id),N.createElement(Ht.Provider,{value:c},d)}function nv(c,o=[],d=null,s=null,m=null){if(c==null){if(!d)return null;if(d.errors)c=d.matches;else if(o.length===0&&!d.initialized&&d.matches.length>0)c=d.matches;else return null}let g=c,x=d?.errors;if(x!=null){let E=g.findIndex(j=>j.route.id&&x?.[j.route.id]!==void 0);Re(E>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(x).join(",")}`),g=g.slice(0,Math.min(g.length,E+1))}let T=!1,p=-1;if(d)for(let E=0;E<g.length;E++){let j=g[E];if((j.route.HydrateFallback||j.route.hydrateFallbackElement)&&(p=E),j.route.id){let{loaderData:B,errors:_}=d,q=j.route.loader&&!B.hasOwnProperty(j.route.id)&&(!_||_[j.route.id]===void 0);if(j.route.lazy||q){T=!0,p>=0?g=g.slice(0,p+1):g=[g[0]];break}}}let h=d&&s?(E,j)=>{s(E,{location:d.location,params:d.matches?.[0]?.params??{},unstable_pattern:Zg(d.matches),errorInfo:j})}:void 0;return g.reduceRight((E,j,B)=>{let _,q=!1,G=null,L=null;d&&(_=x&&j.route.id?x[j.route.id]:void 0,G=j.route.errorElement||tv,T&&(p<0&&B===0?(_m("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),q=!0,L=null):p===B&&(q=!0,L=j.route.hydrateFallbackElement||null)));let Z=o.concat(g.slice(0,B+1)),H=()=>{let W;return _?W=G:q?W=L:j.route.Component?W=N.createElement(j.route.Component,null):j.route.element?W=j.route.element:W=E,N.createElement(lv,{match:j,routeContext:{outlet:E,matches:Z,isDataRoute:d!=null},children:W})};return d&&(j.route.ErrorBoundary||j.route.errorElement||B===0)?N.createElement(av,{location:d.location,revalidation:d.revalidation,component:G,error:_,children:H(),routeContext:{outlet:null,matches:Z,isDataRoute:!0},onError:h}):H()},null)}function Pu(c){return`${c} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function iv(c){let o=N.useContext(Wl);return Re(o,Pu(c)),o}function rv(c){let o=N.useContext(xr);return Re(o,Pu(c)),o}function cv(c){let o=N.useContext(Ht);return Re(o,Pu(c)),o}function es(c){let o=cv(c),d=o.matches[o.matches.length-1];return Re(d.route.id,`${c} can only be used on routes that contain a unique "id"`),d.route.id}function uv(){return es("useRouteId")}function sv(){let c=N.useContext(Iu),o=rv("useRouteError"),d=es("useRouteError");return c!==void 0?c:o.errors?.[d]}function ov(){let{router:c}=iv("useNavigate"),o=es("useNavigate"),d=N.useRef(!1);return Mm(()=>{d.current=!0}),N.useCallback(async(m,g={})=>{Ot(d.current,Om),d.current&&(typeof m=="number"?await c.navigate(m):await c.navigate(m,{fromRouteId:o,...g}))},[c,o])}var xm={};function _m(c,o,d){!o&&!xm[c]&&(xm[c]=!0,Ot(!1,d))}N.memo(dv);function dv({routes:c,future:o,state:d,unstable_onError:s}){return Um(c,void 0,d,s,o)}function fv(c){return Ig(c.context)}function at(c){Re(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function mv({basename:c="/",children:o=null,location:d,navigationType:s="POP",navigator:m,static:g=!1,unstable_useTransitions:x}){Re(!$n(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let T=c.replace(/^\/*/,"/"),p=N.useMemo(()=>({basename:T,navigator:m,static:g,unstable_useTransitions:x,future:{}}),[T,m,g,x]);typeof d=="string"&&(d=Jl(d));let{pathname:h="/",search:E="",hash:j="",state:B=null,key:_="default"}=d,q=N.useMemo(()=>{let G=fa(h,T);return G==null?null:{location:{pathname:G,search:E,hash:j,state:B,key:_},navigationType:s}},[T,h,E,j,B,_,s]);return Ot(q!=null,`<Router basename="${T}"> is not able to match the URL "${h}${E}${j}" because it does not start with the basename, so the <Router> won't render anything.`),q==null?null:N.createElement(Bt.Provider,{value:p},N.createElement(Wn.Provider,{children:o,value:q}))}function hv({children:c,location:o}){return Pg(Wu(c),o)}function Wu(c,o=[]){let d=[];return N.Children.forEach(c,(s,m)=>{if(!N.isValidElement(s))return;let g=[...o,m];if(s.type===N.Fragment){d.push.apply(d,Wu(s.props.children,g));return}Re(s.type===at,`[${typeof s.type=="string"?s.type:s.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Re(!s.props.index||!s.props.children,"An index route cannot have child routes.");let x={id:s.props.id||g.join("-"),caseSensitive:s.props.caseSensitive,element:s.props.element,Component:s.props.Component,index:s.props.index,path:s.props.path,middleware:s.props.middleware,loader:s.props.loader,action:s.props.action,hydrateFallbackElement:s.props.hydrateFallbackElement,HydrateFallback:s.props.HydrateFallback,errorElement:s.props.errorElement,ErrorBoundary:s.props.ErrorBoundary,hasErrorBoundary:s.props.hasErrorBoundary===!0||s.props.ErrorBoundary!=null||s.props.errorElement!=null,shouldRevalidate:s.props.shouldRevalidate,handle:s.props.handle,lazy:s.props.lazy};s.props.children&&(x.children=Wu(s.props.children,g)),d.push(x)}),d}var vr="get",yr="application/x-www-form-urlencoded";function jr(c){return typeof HTMLElement<"u"&&c instanceof HTMLElement}function pv(c){return jr(c)&&c.tagName.toLowerCase()==="button"}function gv(c){return jr(c)&&c.tagName.toLowerCase()==="form"}function vv(c){return jr(c)&&c.tagName.toLowerCase()==="input"}function yv(c){return!!(c.metaKey||c.altKey||c.ctrlKey||c.shiftKey)}function bv(c,o){return c.button===0&&(!o||o==="_self")&&!yv(c)}function $u(c=""){return new URLSearchParams(typeof c=="string"||Array.isArray(c)||c instanceof URLSearchParams?c:Object.keys(c).reduce((o,d)=>{let s=c[d];return o.concat(Array.isArray(s)?s.map(m=>[d,m]):[[d,s]])},[]))}function xv(c,o){let d=$u(c);return o&&o.forEach((s,m)=>{d.has(m)||o.getAll(m).forEach(g=>{d.append(m,g)})}),d}var gr=null;function jv(){if(gr===null)try{new FormData(document.createElement("form"),0),gr=!1}catch{gr=!0}return gr}var Sv=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Ku(c){return c!=null&&!Sv.has(c)?(Ot(!1,`"${c}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${yr}"`),null):c}function Nv(c,o){let d,s,m,g,x;if(gv(c)){let T=c.getAttribute("action");s=T?fa(T,o):null,d=c.getAttribute("method")||vr,m=Ku(c.getAttribute("enctype"))||yr,g=new FormData(c)}else if(pv(c)||vv(c)&&(c.type==="submit"||c.type==="image")){let T=c.form;if(T==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let p=c.getAttribute("formaction")||T.getAttribute("action");if(s=p?fa(p,o):null,d=c.getAttribute("formmethod")||T.getAttribute("method")||vr,m=Ku(c.getAttribute("formenctype"))||Ku(T.getAttribute("enctype"))||yr,g=new FormData(T,c),!jv()){let{name:h,type:E,value:j}=c;if(E==="image"){let B=h?`${h}.`:"";g.append(`${B}x`,"0"),g.append(`${B}y`,"0")}else h&&g.append(h,j)}}else{if(jr(c))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');d=vr,s=null,m=yr,x=c}return g&&m==="text/plain"&&(x=g,g=void 0),{action:s,method:d.toLowerCase(),encType:m,formData:g,body:x}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function ts(c,o){if(c===!1||c===null||typeof c>"u")throw new Error(o)}function Ev(c,o,d){let s=typeof c=="string"?new URL(c,typeof window>"u"?"server://singlefetch/":window.location.origin):c;return s.pathname==="/"?s.pathname=`_root.${d}`:o&&fa(s.pathname,o)==="/"?s.pathname=`${o.replace(/\/$/,"")}/_root.${d}`:s.pathname=`${s.pathname.replace(/\/$/,"")}.${d}`,s}async function Av(c,o){if(c.id in o)return o[c.id];try{let d=await import(c.module);return o[c.id]=d,d}catch(d){return console.error(`Error loading route module \`${c.module}\`, reloading page...`),console.error(d),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function zv(c){return c==null?!1:c.href==null?c.rel==="preload"&&typeof c.imageSrcSet=="string"&&typeof c.imageSizes=="string":typeof c.rel=="string"&&typeof c.href=="string"}async function Tv(c,o,d){let s=await Promise.all(c.map(async m=>{let g=o.routes[m.route.id];if(g){let x=await Av(g,d);return x.links?x.links():[]}return[]}));return Ov(s.flat(1).filter(zv).filter(m=>m.rel==="stylesheet"||m.rel==="preload").map(m=>m.rel==="stylesheet"?{...m,rel:"prefetch",as:"style"}:{...m,rel:"prefetch"}))}function jm(c,o,d,s,m,g){let x=(p,h)=>d[h]?p.route.id!==d[h].route.id:!0,T=(p,h)=>d[h].pathname!==p.pathname||d[h].route.path?.endsWith("*")&&d[h].params["*"]!==p.params["*"];return g==="assets"?o.filter((p,h)=>x(p,h)||T(p,h)):g==="data"?o.filter((p,h)=>{let E=s.routes[p.route.id];if(!E||!E.hasLoader)return!1;if(x(p,h)||T(p,h))return!0;if(p.route.shouldRevalidate){let j=p.route.shouldRevalidate({currentUrl:new URL(m.pathname+m.search+m.hash,window.origin),currentParams:d[0]?.params||{},nextUrl:new URL(c,window.origin),nextParams:p.params,defaultShouldRevalidate:!0});if(typeof j=="boolean")return j}return!0}):[]}function Rv(c,o,{includeHydrateFallback:d}={}){return Cv(c.map(s=>{let m=o.routes[s.route.id];if(!m)return[];let g=[m.module];return m.clientActionModule&&(g=g.concat(m.clientActionModule)),m.clientLoaderModule&&(g=g.concat(m.clientLoaderModule)),d&&m.hydrateFallbackModule&&(g=g.concat(m.hydrateFallbackModule)),m.imports&&(g=g.concat(m.imports)),g}).flat(1))}function Cv(c){return[...new Set(c)]}function Dv(c){let o={},d=Object.keys(c).sort();for(let s of d)o[s]=c[s];return o}function Ov(c,o){let d=new Set;return new Set(o),c.reduce((s,m)=>{let g=JSON.stringify(Dv(m));return d.has(g)||(d.add(g),s.push({key:g,link:m})),s},[])}function Bm(){let c=N.useContext(Wl);return ts(c,"You must render this element inside a <DataRouterContext.Provider> element"),c}function Mv(){let c=N.useContext(xr);return ts(c,"You must render this element inside a <DataRouterStateContext.Provider> element"),c}var as=N.createContext(void 0);as.displayName="FrameworkContext";function Hm(){let c=N.useContext(as);return ts(c,"You must render this element inside a <HydratedRouter> element"),c}function wv(c,o){let d=N.useContext(as),[s,m]=N.useState(!1),[g,x]=N.useState(!1),{onFocus:T,onBlur:p,onMouseEnter:h,onMouseLeave:E,onTouchStart:j}=o,B=N.useRef(null);N.useEffect(()=>{if(c==="render"&&x(!0),c==="viewport"){let G=Z=>{Z.forEach(H=>{x(H.isIntersecting)})},L=new IntersectionObserver(G,{threshold:.5});return B.current&&L.observe(B.current),()=>{L.disconnect()}}},[c]),N.useEffect(()=>{if(s){let G=setTimeout(()=>{x(!0)},100);return()=>{clearTimeout(G)}}},[s]);let _=()=>{m(!0)},q=()=>{m(!1),x(!1)};return d?c!=="intent"?[g,B,{}]:[g,B,{onFocus:Vn(T,_),onBlur:Vn(p,q),onMouseEnter:Vn(h,_),onMouseLeave:Vn(E,q),onTouchStart:Vn(j,_)}]:[!1,B,{}]}function Vn(c,o){return d=>{c&&c(d),d.defaultPrevented||o(d)}}function Uv({page:c,...o}){let{router:d}=Bm(),s=N.useMemo(()=>Em(d.routes,c,d.basename),[d.routes,c,d.basename]);return s?N.createElement(Bv,{page:c,matches:s,...o}):null}function _v(c){let{manifest:o,routeModules:d}=Hm(),[s,m]=N.useState([]);return N.useEffect(()=>{let g=!1;return Tv(c,o,d).then(x=>{g||m(x)}),()=>{g=!0}},[c,o,d]),s}function Bv({page:c,matches:o,...d}){let s=kt(),{manifest:m,routeModules:g}=Hm(),{basename:x}=Bm(),{loaderData:T,matches:p}=Mv(),h=N.useMemo(()=>jm(c,o,p,m,s,"data"),[c,o,p,m,s]),E=N.useMemo(()=>jm(c,o,p,m,s,"assets"),[c,o,p,m,s]),j=N.useMemo(()=>{if(c===s.pathname+s.search+s.hash)return[];let q=new Set,G=!1;if(o.forEach(Z=>{let H=m.routes[Z.route.id];!H||!H.hasLoader||(!h.some(W=>W.route.id===Z.route.id)&&Z.route.id in T&&g[Z.route.id]?.shouldRevalidate||H.hasClientLoader?G=!0:q.add(Z.route.id))}),q.size===0)return[];let L=Ev(c,x,"data");return G&&q.size>0&&L.searchParams.set("_routes",o.filter(Z=>q.has(Z.route.id)).map(Z=>Z.route.id).join(",")),[L.pathname+L.search]},[x,T,s,m,h,o,c,g]),B=N.useMemo(()=>Rv(E,m),[E,m]),_=_v(E);return N.createElement(N.Fragment,null,j.map(q=>N.createElement("link",{key:q,rel:"prefetch",as:"fetch",href:q,...d})),B.map(q=>N.createElement("link",{key:q,rel:"modulepreload",href:q,...d})),_.map(({key:q,link:G})=>N.createElement("link",{key:q,nonce:d.nonce,...G})))}function Hv(...c){return o=>{c.forEach(d=>{typeof d=="function"?d(o):d!=null&&(d.current=o)})}}var qm=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{qm&&(window.__reactRouterVersion="7.10.1")}catch{}function qv({basename:c,children:o,unstable_useTransitions:d,window:s}){let m=N.useRef();m.current==null&&(m.current=xg({window:s,v5Compat:!0}));let g=m.current,[x,T]=N.useState({action:g.action,location:g.location}),p=N.useCallback(h=>{d===!1?T(h):N.startTransition(()=>T(h))},[d]);return N.useLayoutEffect(()=>g.listen(p),[g,p]),N.createElement(mv,{basename:c,children:o,location:x.location,navigationType:x.action,navigator:g,unstable_useTransitions:d===!0})}var Gm=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,ae=N.forwardRef(function({onClick:o,discover:d="render",prefetch:s="none",relative:m,reloadDocument:g,replace:x,state:T,target:p,to:h,preventScrollReset:E,viewTransition:j,...B},_){let{basename:q,unstable_useTransitions:G}=N.useContext(Bt),L=typeof h=="string"&&Gm.test(h),Z,H=!1;if(typeof h=="string"&&L&&(Z=h,qm))try{let Fe=new URL(window.location.href),Pe=h.startsWith("//")?new URL(Fe.protocol+h):new URL(h),Ze=fa(Pe.pathname,q);Pe.origin===Fe.origin&&Ze!=null?h=Ze+Pe.search+Pe.hash:H=!0}catch{Ot(!1,`<Link to="${h}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let W=Wg(h,{relative:m}),[be,Te,Oe]=wv(s,B),F=Xv(h,{replace:x,state:T,target:p,preventScrollReset:E,relative:m,viewTransition:j,unstable_useTransitions:G});function Ye(Fe){o&&o(Fe),Fe.defaultPrevented||F(Fe)}let ke=N.createElement("a",{...B,...Oe,href:Z||W,onClick:H||g?o:Ye,ref:Hv(_,Te),target:p,"data-discover":!L&&d==="render"?"true":void 0});return be&&!L?N.createElement(N.Fragment,null,ke,N.createElement(Uv,{page:W})):ke});ae.displayName="Link";var Gv=N.forwardRef(function({"aria-current":o="page",caseSensitive:d=!1,className:s="",end:m=!1,style:g,to:x,viewTransition:T,children:p,...h},E){let j=Fn(x,{relative:h.relative}),B=kt(),_=N.useContext(xr),{navigator:q,basename:G}=N.useContext(Bt),L=_!=null&&Jv(j)&&T===!0,Z=q.encodeLocation?q.encodeLocation(j).pathname:j.pathname,H=B.pathname,W=_&&_.navigation&&_.navigation.location?_.navigation.location.pathname:null;d||(H=H.toLowerCase(),W=W?W.toLowerCase():null,Z=Z.toLowerCase()),W&&G&&(W=fa(W,G)||W);const be=Z!=="/"&&Z.endsWith("/")?Z.length-1:Z.length;let Te=H===Z||!m&&H.startsWith(Z)&&H.charAt(be)==="/",Oe=W!=null&&(W===Z||!m&&W.startsWith(Z)&&W.charAt(Z.length)==="/"),F={isActive:Te,isPending:Oe,isTransitioning:L},Ye=Te?o:void 0,ke;typeof s=="function"?ke=s(F):ke=[s,Te?"active":null,Oe?"pending":null,L?"transitioning":null].filter(Boolean).join(" ");let Fe=typeof g=="function"?g(F):g;return N.createElement(ae,{...h,"aria-current":Ye,className:ke,ref:E,style:Fe,to:x,viewTransition:T},typeof p=="function"?p(F):p)});Gv.displayName="NavLink";var Lv=N.forwardRef(({discover:c="render",fetcherKey:o,navigate:d,reloadDocument:s,replace:m,state:g,method:x=vr,action:T,onSubmit:p,relative:h,preventScrollReset:E,viewTransition:j,...B},_)=>{let{unstable_useTransitions:q}=N.useContext(Bt),G=Vv(),L=Kv(T,{relative:h}),Z=x.toLowerCase()==="get"?"get":"post",H=typeof T=="string"&&Gm.test(T),W=be=>{if(p&&p(be),be.defaultPrevented)return;be.preventDefault();let Te=be.nativeEvent.submitter,Oe=Te?.getAttribute("formmethod")||x,F=()=>G(Te||be.currentTarget,{fetcherKey:o,method:Oe,navigate:d,replace:m,state:g,relative:h,preventScrollReset:E,viewTransition:j});q&&d!==!1?N.startTransition(()=>F()):F()};return N.createElement("form",{ref:_,method:Z,action:L,onSubmit:s?p:W,...B,"data-discover":!H&&c==="render"?"true":void 0})});Lv.displayName="Form";function Yv(c){return`${c} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Lm(c){let o=N.useContext(Wl);return Re(o,Yv(c)),o}function Xv(c,{target:o,replace:d,state:s,preventScrollReset:m,relative:g,viewTransition:x,unstable_useTransitions:T}={}){let p=La(),h=kt(),E=Fn(c,{relative:g});return N.useCallback(j=>{if(bv(j,o)){j.preventDefault();let B=d!==void 0?d:Jn(h)===Jn(E),_=()=>p(c,{replace:B,state:s,preventScrollReset:m,relative:g,viewTransition:x});T?N.startTransition(()=>_()):_()}},[h,p,E,d,s,o,c,m,g,x,T])}function Qv(c){Ot(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let o=N.useRef($u(c)),d=N.useRef(!1),s=kt(),m=N.useMemo(()=>xv(s.search,d.current?null:o.current),[s.search]),g=La(),x=N.useCallback((T,p)=>{const h=$u(typeof T=="function"?T(new URLSearchParams(m)):T);d.current=!0,g("?"+h,p)},[g,m]);return[m,x]}var kv=0,Zv=()=>`__${String(++kv)}__`;function Vv(){let{router:c}=Lm("useSubmit"),{basename:o}=N.useContext(Bt),d=uv(),s=c.fetch,m=c.navigate;return N.useCallback(async(g,x={})=>{let{action:T,method:p,encType:h,formData:E,body:j}=Nv(g,o);if(x.navigate===!1){let B=x.fetcherKey||Zv();await s(B,d,x.action||T,{preventScrollReset:x.preventScrollReset,formData:E,body:j,formMethod:x.method||p,formEncType:x.encType||h,flushSync:x.flushSync})}else await m(x.action||T,{preventScrollReset:x.preventScrollReset,formData:E,body:j,formMethod:x.method||p,formEncType:x.encType||h,replace:x.replace,state:x.state,fromRouteId:d,flushSync:x.flushSync,viewTransition:x.viewTransition})},[s,m,o,d])}function Kv(c,{relative:o}={}){let{basename:d}=N.useContext(Bt),s=N.useContext(Ht);Re(s,"useFormAction must be used inside a RouteContext");let[m]=s.matches.slice(-1),g={...Fn(c||".",{relative:o})},x=kt();if(c==null){g.search=x.search;let T=new URLSearchParams(g.search),p=T.getAll("index");if(p.some(E=>E==="")){T.delete("index"),p.filter(j=>j).forEach(j=>T.append("index",j));let E=T.toString();g.search=E?`?${E}`:""}}return(!c||c===".")&&m.route.index&&(g.search=g.search?g.search.replace(/^\?/,"?index&"):"?index"),d!=="/"&&(g.pathname=g.pathname==="/"?d:oa([d,g.pathname])),Jn(g)}function Jv(c,{relative:o}={}){let d=N.useContext(Dm);Re(d!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:s}=Lm("useViewTransitionState"),m=Fn(c,{relative:o});if(!d.isTransitioning)return!1;let g=fa(d.currentLocation.pathname,s)||d.currentLocation.pathname,x=fa(d.nextLocation.pathname,s)||d.nextLocation.pathname;return br(m.pathname,x)!=null||br(m.pathname,g)!=null}const Ga=[{id:1,name:"ROG Strix SCAR 18",category:"laptops",subcategory:"gaming",price:89900,originalPrice:99900,image:"/products/1.png",badge:"NEW",rating:4.9,reviews:156,specs:{processor:"Intel Core i9-14900HX",graphics:"NVIDIA RTX 4090",ram:"32GB DDR5",storage:"2TB NVMe SSD",display:'18" QHD+ 240Hz'},description:"แล็ปท็อปเกมมิ่งระดับสูงสุด พร้อม ROG Nebula HDR Display และระบบระบายความร้อนขั้นเทพ",stock:15},{id:2,name:"ProArt Studiobook 16 OLED",category:"laptops",subcategory:"creator",price:79900,originalPrice:89900,image:"/products/2.png",badge:"BEST SELLER",rating:4.8,reviews:89,specs:{processor:"Intel Core i9-13980HX",graphics:"NVIDIA RTX 4070",ram:"64GB DDR5",storage:"2TB NVMe SSD",display:'16" 4K OLED'},description:"สร้างสรรค์ผลงานระดับมืออาชีพด้วยหน้าจอ OLED 4K และประสิทธิภาพสูงสุด",stock:8},{id:3,name:"ZenBook 14 OLED",category:"laptops",subcategory:"ultrabook",price:42900,originalPrice:49900,image:"/products/3.png",badge:"HOT",rating:4.7,reviews:234,specs:{processor:"Intel Core Ultra 7",graphics:"Intel Arc Graphics",ram:"16GB LPDDR5X",storage:"1TB NVMe SSD",display:'14" 2.8K OLED'},description:"บางเบาสุดพรีเมียม น้ำหนักเพียง 1.2kg พร้อมหน้าจอ OLED สวยคมชัด",stock:25},{id:4,name:"TUF Gaming A15",category:"laptops",subcategory:"gaming",price:34900,originalPrice:39900,image:"/products/4.png",rating:4.6,reviews:456,specs:{processor:"AMD Ryzen 7 7735HS",graphics:"NVIDIA RTX 4060",ram:"16GB DDR5",storage:"512GB NVMe SSD",display:'15.6" FHD 144Hz'},description:"เกมมิ่งแล็ปท็อปทนทานระดับทหาร ราคาคุ้มค่า",stock:30},{id:5,name:"ROG Phone 8 Pro",category:"smartphones",subcategory:"gaming",price:39900,originalPrice:44900,image:"/products/5.png",badge:"NEW",rating:4.9,reviews:78,specs:{processor:"Snapdragon 8 Gen 3",ram:"16GB",storage:"512GB",display:'6.78" AMOLED 165Hz',battery:"5500mAh"},description:"สมาร์ทโฟนเกมมิ่งที่ดีที่สุดในโลก พร้อมระบบระบายความร้อน AeroActive Cooler X",stock:20},{id:6,name:"Zenfone 11 Ultra",category:"smartphones",subcategory:"flagship",price:29900,originalPrice:34900,image:"/products/6.png",badge:"HOT",rating:4.7,reviews:123,specs:{processor:"Snapdragon 8 Gen 3",ram:"12GB",storage:"256GB",display:'6.78" LTPO AMOLED',battery:"5500mAh"},description:"กล้อง Gimbal 3.0 ถ่ายวิดีโอนิ่งสุดๆ พร้อม AI ที่ฉลาดขึ้น",stock:35},{id:7,name:"ROG Strix RTX 4090 OC",category:"components",subcategory:"graphics-cards",price:79900,originalPrice:89900,image:"/products/7.png",badge:"LIMITED",rating:5,reviews:67,specs:{memory:"24GB GDDR6X",boost:"2640 MHz",cooling:"3.5 Slot Design",power:"450W TDP"},description:"การ์ดจอที่แรงที่สุด พร้อมระบบระบายความร้อนขนาดใหญ่ 3.5 สล็อต",stock:5},{id:8,name:"ROG Maximus Z790 Hero",category:"components",subcategory:"motherboards",price:29900,originalPrice:34900,image:"/products/8.png",badge:"BEST",rating:4.9,reviews:89,specs:{socket:"LGA 1700",chipset:"Intel Z790",memory:"DDR5 7800MHz+",pcie:"PCIe 5.0 x16"},description:"เมนบอร์ด Intel Gen 14 ระดับไฮเอนด์ สำหรับเกมเมอร์ตัวจริง",stock:12},{id:9,name:"ROG Thor 1200W Platinum II",category:"components",subcategory:"power-supply",price:14900,originalPrice:17900,image:"/products/9.png",rating:4.8,reviews:156,specs:{wattage:"1200W",efficiency:"80+ Platinum",modular:"Full Modular",display:"OLED Power Display"},description:"พาวเวอร์ซัพพลายพร้อมหน้าจอ OLED แสดงการใช้พลังงานแบบเรียลไทม์",stock:18},{id:10,name:"ROG Swift OLED PG49WCD",category:"monitors",subcategory:"gaming",price:59900,originalPrice:69900,image:"/products/10.png",badge:"NEW",rating:4.9,reviews:34,specs:{size:'49" Curved',resolution:"5120x1440 (32:9)",refresh:"240Hz",panel:"QD-OLED"},description:"จอ Ultrawide OLED สำหรับเกมมิ่งและทำงาน มุมโค้ง 1800R",stock:7},{id:11,name:"ProArt Display PA32UCG-K",category:"monitors",subcategory:"professional",price:89900,originalPrice:99900,image:"/products/11.png",badge:"PRO",rating:5,reviews:23,specs:{size:'32"',resolution:"4K UHD",refresh:"120Hz",panel:"Mini LED"},description:"จอมอนิเตอร์ระดับมืออาชีพ Calman Verified, HDR 1600",stock:4},{id:12,name:"ROG Azoth",category:"peripherals",subcategory:"keyboards",price:8990,originalPrice:9990,image:"/products/12.png",badge:"HOT",rating:4.8,reviews:289,specs:{layout:"75% Wireless",switch:"ROG NX Red",connection:"Tri-mode",battery:"2000 Hours"},description:"คีย์บอร์ดเกมมิ่งไร้สายพร้อมหน้าจอ OLED และ Gasket Mount",stock:40},{id:13,name:"ROG Harpe Ace Aim Lab Edition",category:"peripherals",subcategory:"mice",price:4990,originalPrice:5990,image:"/products/13.png",rating:4.9,reviews:178,specs:{sensor:"ROG AimPoint Pro 36K",weight:"54g",connection:"Tri-mode",battery:"90 Hours"},description:"เมาส์เกมมิ่งน้ำหนักเบาพัฒนาร่วมกับ Aim Lab สำหรับ FPS",stock:55},{id:14,name:"ROG Delta S",category:"peripherals",subcategory:"headsets",price:6990,originalPrice:7990,image:"/products/14.png",rating:4.7,reviews:145,specs:{driver:"50mm ASUS Essence",audio:"Hi-Res Audio",connection:"USB-C / 3.5mm",weight:"310g"},description:"หูฟังเกมมิ่ง Hi-Res Audio พร้อม AI Noise Canceling Mic",stock:28},{id:15,name:"ROG Rapture GT-BE98",category:"networking",subcategory:"routers",price:34900,originalPrice:39900,image:"/products/15.png",badge:"WiFi 7",rating:4.9,reviews:56,specs:{wifi:"WiFi 7 (BE)",speed:"25000 Mbps",ports:"10G + 2.5G",coverage:"6000 sq.ft"},description:"เราเตอร์ WiFi 7 เกมมิ่ง ความเร็วสูงสุด 25Gbps",stock:10},{id:16,name:"ZenWiFi BQ16 Pro",category:"networking",subcategory:"mesh",price:29900,originalPrice:34900,image:"/products/16.png",rating:4.8,reviews:78,specs:{wifi:"WiFi 7 (BE)",speed:"30000 Mbps",units:"2-Pack",coverage:"10000 sq.ft"},description:"ระบบ Mesh WiFi 7 ครอบคลุมทั้งบ้าน การเชื่อมต่อไร้รอยต่อ",stock:12},{id:17,name:"ExpertBook B9",category:"laptops",subcategory:"business",price:54900,originalPrice:59900,image:"/products/ExpertBook B9.png",rating:4.7,reviews:89,specs:{processor:"Intel Core Ultra 7",graphics:"Intel Iris Xe",ram:"32GB",storage:"1TB SSD",display:'14" FHD'},description:"แล็ปท็อปสำหรับนักธุรกิจ น้ำหนักเบาเพียง 880g",stock:15},{id:18,name:"ROG Phone 7",category:"smartphones",subcategory:"gaming",price:29900,originalPrice:34900,image:"/products/ROG Phone 7.png",rating:4.8,reviews:145,specs:{processor:"Snapdragon 8 Gen 2",ram:"12GB",storage:"256GB",display:'6.78" AMOLED 165Hz',battery:"6000mAh"},description:"เกมมิ่งโฟนรุ่นก่อนหน้า ราคาคุ้มค่า",stock:25},{id:19,name:"Zenfone 10",category:"smartphones",subcategory:"flagship",price:24900,originalPrice:29900,image:"/products/Zenfone 10.png",rating:4.6,reviews:234,specs:{processor:"Snapdragon 8 Gen 2",ram:"8GB",storage:"256GB",display:'5.9" AMOLED 144Hz',battery:"4300mAh"},description:"สมาร์ทโฟนขนาดกะทัดรัด สเปคเรือธง",stock:30},{id:20,name:"Zenfone Max Pro",category:"smartphones",subcategory:"mid-range",price:9900,originalPrice:12900,image:"/products/Zenfone Max Pro.png",badge:"VALUE",rating:4.4,reviews:567,specs:{processor:"Snapdragon 680",ram:"6GB",storage:"128GB",display:'6.5" IPS',battery:"5000mAh"},description:"สมาร์ทโฟนแบตอึด ราคาประหยัด",stock:50},{id:21,name:"ROG Ryujin III 360",category:"components",subcategory:"cooling",price:12900,originalPrice:14900,image:"/products/ROG Ryujin III 360.png",badge:"NEW",rating:4.9,reviews:78,specs:{type:"AIO Liquid Cooler",size:"360mm",fans:"3x 120mm",display:'3.5" LCD'},description:"ระบบระบายความร้อนด้วยน้ำพร้อมหน้าจอ LCD",stock:20},{id:22,name:"TUF Gaming RTX 4070 Super",category:"components",subcategory:"graphics-cards",price:24900,originalPrice:27900,image:"/products/TUF Gaming RTX 4070 Super.png",rating:4.8,reviews:123,specs:{memory:"12GB GDDR6X",boost:"2550 MHz",cooling:"Dual Fan",power:"220W"},description:"การ์ดจอสำหรับเกม 1440p ราคาคุ้มค่า",stock:25},{id:23,name:"ROG Strix XG27AQ",category:"monitors",subcategory:"gaming",price:18900,originalPrice:21900,image:"/products/ROG Strix XG27AQ.png",rating:4.7,reviews:189,specs:{size:'27"',resolution:"2560x1440",refresh:"170Hz",panel:"IPS"},description:"จอเกมมิ่ง 1440p 170Hz สำหรับ Competitive Gaming",stock:30},{id:24,name:"ZenScreen MB16ACV",category:"monitors",subcategory:"portable",price:12900,originalPrice:14900,image:"/products/ZenScreen MB16ACV.png",badge:"PORTABLE",rating:4.6,reviews:145,specs:{size:'15.6"',resolution:"1920x1080",type:"USB-C",weight:"0.7kg"},description:"จอพกพา USB-C ใช้งานได้ทุกที่",stock:35},{id:25,name:"ProArt Display PA278QV",category:"monitors",subcategory:"professional",price:14900,originalPrice:17900,image:"/products/ProArt Display PA278QV.png",rating:4.8,reviews:98,specs:{size:'27"',resolution:"2560x1440",color:"sRGB 100%",panel:"IPS"},description:"จอสำหรับงานกราฟิกและตัดต่อ",stock:20},{id:26,name:"ROG Falchion Ace",category:"peripherals",subcategory:"keyboards",price:5990,originalPrice:6990,image:"/products/ROG Falchion Ace.png",rating:4.7,reviews:234,specs:{layout:"65%",switch:"ROG NX Red",connection:"Wired",features:"Touch Panel"},description:"คีย์บอร์ด 65% พร้อม Touch Panel ควบคุม",stock:40},{id:27,name:"ROG Gladius III",category:"peripherals",subcategory:"mice",price:2990,originalPrice:3490,image:"/products/ROG Gladius III.png",rating:4.6,reviews:312,specs:{sensor:"19000 DPI",weight:"89g",connection:"Wired",buttons:"6"},description:"เมาส์เกมมิ่งสำหรับ FPS เซ็นเซอร์แม่นยำ",stock:55},{id:28,name:"RT-AX86U Pro",category:"networking",subcategory:"routers",price:8990,originalPrice:9990,image:"/products/RT-AX86U Pro.png",rating:4.7,reviews:234,specs:{wifi:"WiFi 6",speed:"5700 Mbps",ports:"2.5G",coverage:"3000 sq.ft"},description:"เราเตอร์ WiFi 6 สำหรับบ้านขนาดกลาง",stock:25},{id:29,name:"USB-AX56",category:"networking",subcategory:"adapters",price:1990,originalPrice:2490,image:"/products/USB-AX56.png",rating:4.5,reviews:178,specs:{wifi:"WiFi 6",speed:"1800 Mbps",type:"USB 3.0",antenna:"External"},description:"USB WiFi 6 Adapter อัพเกรด WiFi ให้คอมเก่า",stock:60},{id:30,name:"ZenWiFi AX Mini",category:"networking",subcategory:"mesh",price:6990,originalPrice:7990,image:"/products/ZenWiFi AX Mini.png",badge:"COMPACT",rating:4.6,reviews:145,specs:{wifi:"WiFi 6",speed:"5400 Mbps",units:"2-Pack",coverage:"5000 sq.ft"},description:"Mesh WiFi 6 ขนาดกะทัดรัด",stock:30},{id:31,name:"G.SKILL Trident Z5 RGB DDR5 16GB",category:"components",subcategory:"ram",price:2490,originalPrice:2990,image:"/products/ram-16gb.png",badge:"POPULAR",rating:4.8,reviews:567,specs:{capacity:"16GB (2x8GB)",type:"DDR5",speed:"6400MHz",latency:"CL32"},description:"RAM DDR5 Kit ยอดนิยม สำหรับเกมมิ่งและทำงาน",stock:80},{id:32,name:"G.SKILL Trident Z5 RGB DDR5 32GB",category:"components",subcategory:"ram",price:4990,originalPrice:5990,image:"/products/ram-32gb.png",badge:"HOT",rating:4.9,reviews:345,specs:{capacity:"32GB (2x16GB)",type:"DDR5",speed:"6400MHz",latency:"CL32"},description:"RAM DDR5 Kit สำหรับ Content Creator และ Heavy Multitasking",stock:50},{id:33,name:"G.SKILL Trident Z5 RGB DDR5 64GB",category:"components",subcategory:"ram",price:9990,originalPrice:11990,image:"/products/ram-64gb.png",badge:"PRO",rating:5,reviews:123,specs:{capacity:"64GB (2x32GB)",type:"DDR5",speed:"6000MHz",latency:"CL30"},description:"RAM DDR5 Kit ระดับมืออาชีพ สำหรับ Workstation และ Rendering",stock:25}],Zl=[{id:"laptops",name:"แล็ปท็อป",icon:"💻",subcategories:["gaming","creator","ultrabook","business"]},{id:"smartphones",name:"สมาร์ทโฟน",icon:"📱",subcategories:["gaming","flagship","mid-range"]},{id:"components",name:"อะไหล่คอม",icon:"🔧",subcategories:["graphics-cards","motherboards","ram","power-supply","cooling"]},{id:"monitors",name:"จอมอนิเตอร์",icon:"🖥️",subcategories:["gaming","professional","portable"]},{id:"peripherals",name:"อุปกรณ์เสริม",icon:"🎮",subcategories:["keyboards","mice","headsets","controllers"]},{id:"networking",name:"เครือข่าย",icon:"📡",subcategories:["routers","mesh","adapters"]}],Wv={gaming:"Gaming",creator:"Creator",ultrabook:"Ultrabook",business:"Business",flagship:"Flagship","mid-range":"Mid-Range","graphics-cards":"Graphics Cards",motherboards:"Motherboards","power-supply":"Power Supply",cooling:"Cooling",professional:"Professional",portable:"Portable",keyboards:"Keyboards",mice:"Mice",headsets:"Headsets",controllers:"Controllers",routers:"Routers",mesh:"Mesh WiFi",adapters:"Adapters",ram:"RAM Memory"},Ee={CART:"gadgethub_cart",USER:"gadgethub_user",USERS:"gadgethub_users",ORDERS:"gadgethub_orders",REVIEWS:"gadgethub_reviews",ADMIN:"gadgethub_admin"},Ae={get:c=>{try{const o=localStorage.getItem(c);return o?JSON.parse(o):null}catch{return null}},set:(c,o)=>{try{return localStorage.setItem(c,JSON.stringify(o)),!0}catch{return!1}},remove:c=>{localStorage.removeItem(c)}},ot={get:()=>Ae.get(Ee.CART)||[],add:(c,o=1)=>{const d=ot.get(),s=d.findIndex(m=>m.id===c.id);return s>=0?d[s].quantity+=o:d.push({...c,quantity:o}),Ae.set(Ee.CART,d),d},update:(c,o)=>{const d=ot.get(),s=d.findIndex(m=>m.id===c);return s>=0&&(o<=0?d.splice(s,1):d[s].quantity=o),Ae.set(Ee.CART,d),d},remove:c=>{const o=ot.get().filter(d=>d.id!==c);return Ae.set(Ee.CART,o),o},clear:()=>(Ae.set(Ee.CART,[]),[]),getTotal:()=>ot.get().reduce((o,d)=>o+d.price*d.quantity,0),getCount:()=>ot.get().reduce((o,d)=>o+d.quantity,0)},Xt={getCurrentUser:()=>Ae.get(Ee.USER),login:(c,o)=>{const s=(Ae.get(Ee.USERS)||[]).find(m=>m.email===c&&m.password===o);if(s){const{password:m,...g}=s;return Ae.set(Ee.USER,g),{success:!0,user:g}}return{success:!1,error:"อีเมลหรือรหัสผ่านไม่ถูกต้อง"}},register:c=>{const o=Ae.get(Ee.USERS)||[];if(o.some(g=>g.email===c.email))return{success:!1,error:"อีเมลนี้ถูกใช้งานแล้ว"};const d={id:Date.now(),...c,createdAt:new Date().toISOString()};o.push(d),Ae.set(Ee.USERS,o);const{password:s,...m}=d;return Ae.set(Ee.USER,m),{success:!0,user:m}},logout:()=>{Ae.remove(Ee.USER)},updateProfile:c=>{const o=Xt.getCurrentUser();if(!o)return{success:!1,error:"ไม่พบข้อมูลผู้ใช้"};const d={...o,...c};Ae.set(Ee.USER,d);const s=Ae.get(Ee.USERS)||[],m=s.findIndex(g=>g.id===o.id);return m>=0&&(s[m]={...s[m],...c},Ae.set(Ee.USERS,s)),{success:!0,user:d}}},da={getAll:()=>Ae.get(Ee.ORDERS)||[],getByUser:c=>da.getAll().filter(d=>d.userId===c),create:c=>{const o=da.getAll(),d={id:`ORD${Date.now()}`,...c,status:"pending",createdAt:new Date().toISOString()};return o.push(d),Ae.set(Ee.ORDERS,o),ot.clear(),d},updateStatus:(c,o)=>{const d=da.getAll(),s=d.findIndex(m=>m.id===c);return s>=0?(d[s].status=o,d[s].updatedAt=new Date().toISOString(),Ae.set(Ee.ORDERS,d),d[s]):null}},Sm={getByProduct:c=>(Ae.get(Ee.REVIEWS)||[]).filter(d=>d.productId===c),add:c=>{const o=Ae.get(Ee.REVIEWS)||[],d={id:Date.now(),...c,createdAt:new Date().toISOString()};return o.push(d),Ae.set(Ee.REVIEWS,o),d}},Vl={login:(c,o)=>{if(c==="admin"&&o==="admin123"){const d={id:1,username:"admin",role:"admin"};return Ae.set(Ee.ADMIN,d),{success:!0,admin:d}}return{success:!1,error:"ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง"}},getCurrentAdmin:()=>Ae.get(Ee.ADMIN),logout:()=>{Ae.remove(Ee.ADMIN)},getAllUsers:()=>(Ae.get(Ee.USERS)||[]).map(({password:o,...d})=>d)},Ge=c=>new Intl.NumberFormat("th-TH",{style:"currency",currency:"THB",minimumFractionDigits:0}).format(c),Kl=c=>new Date(c).toLocaleDateString("th-TH",{year:"numeric",month:"long",day:"numeric"}),Qt={pending:{label:"รอชำระเงิน",color:"#ffaa00"},paid:{label:"ชำระเงินแล้ว",color:"#00d4ff"},processing:{label:"กำลังจัดเตรียม",color:"#0099ff"},shipped:{label:"จัดส่งแล้ว",color:"#00ff88"},delivered:{label:"สำเร็จ",color:"#00ff88"},cancelled:{label:"ยกเลิก",color:"#ff4466"}};function $v(){const[c,o]=N.useState(!1),[d,s]=N.useState(!1),[m,g]=N.useState(null),[x,T]=N.useState(0),p=kt();N.useEffect(()=>{const E=()=>{o(window.scrollY>20)};return window.addEventListener("scroll",E),()=>window.removeEventListener("scroll",E)},[]),N.useEffect(()=>{T(ot.getCount());const E=()=>{T(ot.getCount())};return window.addEventListener("storage",E),window.addEventListener("cartUpdate",E),()=>{window.removeEventListener("storage",E),window.removeEventListener("cartUpdate",E)}},[p]);const h=()=>{s(!1),g(null)};return r.jsxs("header",{className:`header ${c?"scrolled":""}`,children:[r.jsxs("div",{className:"header-container container",children:[r.jsxs(ae,{to:"/",className:"logo",onClick:h,children:[r.jsx("span",{className:"logo-icon",children:"🐱"}),r.jsxs("span",{className:"logo-text",children:[r.jsx("span",{className:"text-gradient",children:"MEOW"})," TECH"]})]}),r.jsx("nav",{className:"nav-desktop",children:r.jsx("ul",{className:"nav-list",children:Zl.map(E=>r.jsxs("li",{className:"nav-item",onMouseEnter:()=>g(E.id),onMouseLeave:()=>g(null),children:[r.jsxs(ae,{to:`/products/${E.id}`,className:"nav-link",children:[r.jsx("span",{className:"nav-icon",children:E.icon}),E.name]}),m===E.id&&r.jsx("div",{className:"mega-menu",children:r.jsxs("div",{className:"mega-menu-content",children:[r.jsxs("div",{className:"mega-menu-section",children:[r.jsx("h4",{children:"หมวดหมู่"}),r.jsx("ul",{children:r.jsx("li",{children:r.jsx(ae,{to:`/products/${E.id}`,onClick:()=>g(null),children:"ดูทั้งหมด"})})})]}),r.jsxs("div",{className:"mega-menu-featured",children:[r.jsx("h4",{children:"สินค้าแนะนำ"}),r.jsx("p",{className:"text-muted text-sm",children:"ดูสินค้าใหม่ล่าสุดและขายดี"})]})]})})]},E.id))})}),r.jsxs("div",{className:"header-right",children:[r.jsx(ae,{to:"/search",className:"header-icon-btn",title:"ค้นหา",children:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[r.jsx("circle",{cx:"11",cy:"11",r:"8"}),r.jsx("path",{d:"M21 21l-4.35-4.35"})]})}),r.jsx(ae,{to:"/auth",className:"header-icon-btn",title:"บัญชีผู้ใช้",children:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[r.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]})}),r.jsxs(ae,{to:"/cart",className:"header-icon-btn cart-btn",title:"ตะกร้าสินค้า",children:[r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[r.jsx("circle",{cx:"9",cy:"21",r:"1"}),r.jsx("circle",{cx:"20",cy:"21",r:"1"}),r.jsx("path",{d:"M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"})]}),x>0&&r.jsx("span",{className:"cart-count",children:x})]}),r.jsx("button",{className:"mobile-menu-btn",onClick:()=>s(!d),"aria-label":"เมนู",children:r.jsxs("span",{className:`hamburger ${d?"open":""}`,children:[r.jsx("span",{}),r.jsx("span",{}),r.jsx("span",{})]})})]})]}),r.jsx("div",{className:`mobile-menu ${d?"open":""}`,children:r.jsxs("nav",{className:"mobile-nav",children:[Zl.map(E=>r.jsxs(ae,{to:`/products/${E.id}`,className:"mobile-nav-link",onClick:h,children:[r.jsx("span",{className:"nav-icon",children:E.icon}),E.name]},E.id)),r.jsx("div",{className:"mobile-nav-divider"}),r.jsx(ae,{to:"/auth",className:"mobile-nav-link",onClick:h,children:"👤 เข้าสู่ระบบ"}),r.jsxs(ae,{to:"/cart",className:"mobile-nav-link",onClick:h,children:["🛒 ตะกร้า (",x,")"]})]})}),r.jsx("style",{children:`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: var(--header-height);
          background: rgba(10, 10, 15, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-subtle);
          z-index: 1000;
          transition: var(--transition-normal);
        }

        .header.scrolled {
          background: rgba(10, 10, 15, 0.95);
          box-shadow: var(--shadow-md);
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
          gap: var(--space-lg);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .logo:hover {
          color: var(--text-primary);
        }

        .logo-icon {
          font-size: 1.5rem;
        }

        /* Desktop Nav */
        .nav-desktop {
          flex: 1;
          display: flex;
          justify-content: center;
        }

        .nav-list {
          display: flex;
          gap: var(--space-xs);
        }

        .nav-item {
          position: relative;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
          padding: var(--space-sm) var(--space-md);
          color: var(--text-secondary);
          font-weight: 500;
          border-radius: var(--radius-md);
          transition: var(--transition-fast);
        }

        .nav-link:hover {
          color: var(--text-primary);
          background: var(--bg-glass);
        }

        .nav-icon {
          font-size: 1.1rem;
        }

        /* Mega Menu */
        .mega-menu {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          min-width: 400px;
          padding-top: var(--space-sm);
          animation: fadeIn 0.2s ease;
        }

        .mega-menu-content {
          background: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: var(--space-lg);
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-lg);
          box-shadow: var(--shadow-lg);
        }

        .mega-menu-section h4,
        .mega-menu-featured h4 {
          font-size: 0.875rem;
          color: var(--accent-primary);
          margin-bottom: var(--space-md);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .mega-menu-section ul {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .mega-menu-section a {
          color: var(--text-secondary);
          font-size: 0.9rem;
          transition: var(--transition-fast);
        }

        .mega-menu-section a:hover {
          color: var(--accent-primary);
          padding-left: var(--space-sm);
        }

        /* Header Right */
        .header-right {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
        }

        .header-icon-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          color: var(--text-secondary);
          border-radius: var(--radius-full);
          transition: var(--transition-fast);
        }

        .header-icon-btn:hover {
          color: var(--accent-primary);
          background: var(--bg-glass);
        }

        .cart-btn {
          position: relative;
        }

        .cart-count {
          position: absolute;
          top: 2px;
          right: 2px;
          min-width: 18px;
          height: 18px;
          padding: 0 5px;
          font-size: 0.7rem;
          font-weight: 600;
          background: var(--accent-gradient);
          color: var(--bg-primary);
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Mobile Menu Button */
        .mobile-menu-btn {
          display: none;
          width: 40px;
          height: 40px;
          align-items: center;
          justify-content: center;
        }

        .hamburger {
          display: flex;
          flex-direction: column;
          gap: 5px;
          width: 20px;
        }

        .hamburger span {
          display: block;
          height: 2px;
          background: var(--text-primary);
          border-radius: 2px;
          transition: var(--transition-fast);
        }

        .hamburger.open span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }

        .hamburger.open span:nth-child(2) {
          opacity: 0;
        }

        .hamburger.open span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }

        /* Mobile Menu */
        .mobile-menu {
          display: none;
          position: fixed;
          top: var(--header-height);
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--bg-primary);
          transform: translateX(100%);
          transition: var(--transition-normal);
          overflow-y: auto;
        }

        .mobile-menu.open {
          transform: translateX(0);
        }

        .mobile-nav {
          padding: var(--space-lg);
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .mobile-nav-link {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          padding: var(--space-md);
          color: var(--text-primary);
          font-size: 1.1rem;
          border-radius: var(--radius-md);
          transition: var(--transition-fast);
        }

        .mobile-nav-link:hover {
          background: var(--bg-glass);
          color: var(--accent-primary);
        }

        .mobile-nav-divider {
          height: 1px;
          background: var(--border-subtle);
          margin: var(--space-md) 0;
        }

        @media (max-width: 1024px) {
          .nav-desktop {
            display: none;
          }

          .mobile-menu-btn {
            display: flex;
          }

          .mobile-menu {
            display: block;
          }
        }
      `})]})}function Fv(){return r.jsxs("footer",{className:"footer",children:[r.jsxs("div",{className:"footer-main container",children:[r.jsxs("div",{className:"footer-grid",children:[r.jsxs("div",{className:"footer-brand",children:[r.jsxs(ae,{to:"/",className:"footer-logo",children:[r.jsx("span",{className:"logo-icon",children:"🐱"}),r.jsxs("span",{className:"logo-text",children:[r.jsx("span",{className:"text-gradient",children:"MEOW"})," TECH"]})]}),r.jsx("p",{className:"footer-tagline",children:"ศูนย์รวมอุปกรณ์อิเล็กทรอนิกส์ระดับพรีเมียม สินค้าคุณภาพ บริการชั้นนำ"}),r.jsxs("div",{className:"social-links",children:[r.jsx("a",{href:"#",className:"social-link","aria-label":"Facebook",children:r.jsx("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"currentColor",children:r.jsx("path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"})})}),r.jsx("a",{href:"#",className:"social-link","aria-label":"Instagram",children:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"5",ry:"5"}),r.jsx("path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"}),r.jsx("line",{x1:"17.5",y1:"6.5",x2:"17.51",y2:"6.5"})]})}),r.jsx("a",{href:"#",className:"social-link","aria-label":"Twitter",children:r.jsx("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"currentColor",children:r.jsx("path",{d:"M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"})})}),r.jsx("a",{href:"#",className:"social-link","aria-label":"YouTube",children:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"currentColor",children:[r.jsx("path",{d:"M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"}),r.jsx("polygon",{points:"9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02",fill:"#0a0a0f"})]})})]})]}),r.jsxs("div",{className:"footer-section",children:[r.jsx("h4",{children:"หมวดหมู่สินค้า"}),r.jsx("ul",{children:Zl.map(c=>r.jsx("li",{children:r.jsxs(ae,{to:`/products/${c.id}`,children:[c.icon," ",c.name]})},c.id))})]}),r.jsxs("div",{className:"footer-section",children:[r.jsx("h4",{children:"บริการลูกค้า"}),r.jsxs("ul",{children:[r.jsx("li",{children:r.jsx(ae,{to:"/contact",children:"ติดต่อเรา"})}),r.jsx("li",{children:r.jsx(ae,{to:"/faq",children:"คำถามที่พบบ่อย"})}),r.jsx("li",{children:r.jsx(ae,{to:"/shipping",children:"การจัดส่งสินค้า"})}),r.jsx("li",{children:r.jsx(ae,{to:"/returns",children:"นโยบายคืนสินค้า"})}),r.jsx("li",{children:r.jsx(ae,{to:"/warranty",children:"การรับประกัน"})})]})]}),r.jsxs("div",{className:"footer-section",children:[r.jsx("h4",{children:"ติดต่อเรา"}),r.jsxs("ul",{className:"contact-list",children:[r.jsxs("li",{children:[r.jsx("span",{className:"contact-icon",children:"📍"}),r.jsx("span",{children:"123 ถนน Digital, กรุงเทพฯ 10110"})]}),r.jsxs("li",{children:[r.jsx("span",{className:"contact-icon",children:"📞"}),r.jsx("span",{children:"02-123-4567"})]}),r.jsxs("li",{children:[r.jsx("span",{className:"contact-icon",children:"✉️"}),r.jsx("span",{children:"support@3cgadgethub.com"})]}),r.jsxs("li",{children:[r.jsx("span",{className:"contact-icon",children:"🕐"}),r.jsx("span",{children:"จ-ศ: 9:00 - 18:00"})]})]})]})]}),r.jsxs("div",{className:"newsletter-section",children:[r.jsxs("div",{className:"newsletter-content",children:[r.jsx("h4",{children:"รับข่าวสารและโปรโมชั่น"}),r.jsx("p",{children:"สมัครรับข่าวสารเพื่อไม่พลาดโปรโมชั่นพิเศษ"})]}),r.jsxs("form",{className:"newsletter-form",onSubmit:c=>c.preventDefault(),children:[r.jsx("input",{type:"email",placeholder:"กรอกอีเมลของคุณ",className:"input"}),r.jsx("button",{type:"submit",className:"btn btn-primary",children:"สมัคร"})]})]})]}),r.jsx("div",{className:"footer-bottom",children:r.jsxs("div",{className:"container flex-between",children:[r.jsx("p",{children:"© 2025 MEOW TECH. All rights reserved."}),r.jsxs("div",{className:"footer-links",children:[r.jsx(ae,{to:"/privacy",children:"นโยบายความเป็นส่วนตัว"}),r.jsx(ae,{to:"/terms",children:"ข้อกำหนดการใช้งาน"})]})]})}),r.jsx("style",{children:`
        .footer {
          background: var(--bg-secondary);
          border-top: 1px solid var(--border-subtle);
          margin-top: auto;
        }

        .footer-main {
          padding: var(--space-3xl) var(--space-lg);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
          gap: var(--space-2xl);
          margin-bottom: var(--space-2xl);
        }

        /* Brand */
        .footer-logo {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: var(--space-md);
        }

        .footer-logo .logo-icon {
          font-size: 1.5rem;
        }

        .footer-tagline {
          color: var(--text-secondary);
          font-size: 0.9rem;
          line-height: 1.6;
          margin-bottom: var(--space-lg);
        }

        .social-links {
          display: flex;
          gap: var(--space-sm);
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-full);
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .social-link:hover {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
          color: var(--bg-primary);
          transform: translateY(-2px);
        }

        /* Sections */
        .footer-section h4 {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: var(--space-lg);
        }

        .footer-section ul {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .footer-section a {
          color: var(--text-secondary);
          font-size: 0.9rem;
          transition: var(--transition-fast);
        }

        .footer-section a:hover {
          color: var(--accent-primary);
          padding-left: var(--space-sm);
        }

        /* Contact */
        .contact-list li {
          display: flex;
          gap: var(--space-sm);
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .contact-icon {
          flex-shrink: 0;
        }

        /* Newsletter */
        .newsletter-section {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-2xl);
          padding: var(--space-xl);
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
        }

        .newsletter-content h4 {
          font-size: 1.1rem;
          margin-bottom: var(--space-xs);
        }

        .newsletter-content p {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .newsletter-form {
          display: flex;
          gap: var(--space-sm);
          flex: 1;
          max-width: 400px;
        }

        .newsletter-form .input {
          flex: 1;
        }

        /* Bottom */
        .footer-bottom {
          padding: var(--space-lg);
          border-top: 1px solid var(--border-subtle);
        }

        .footer-bottom p {
          color: var(--text-muted);
          font-size: 0.875rem;
        }

        .footer-links {
          display: flex;
          gap: var(--space-lg);
        }

        .footer-links a {
          color: var(--text-muted);
          font-size: 0.875rem;
        }

        .footer-links a:hover {
          color: var(--accent-primary);
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: var(--space-xl);
          }

          .newsletter-section {
            flex-direction: column;
            text-align: center;
          }

          .newsletter-form {
            width: 100%;
            max-width: none;
            flex-direction: column;
          }

          .footer-bottom .container {
            flex-direction: column;
            gap: var(--space-md);
            text-align: center;
          }
        }
      `})]})}function Kn({product:c}){const o=d=>{d.preventDefault(),d.stopPropagation(),ot.add(c),window.dispatchEvent(new Event("cartUpdate"))};return r.jsxs(ae,{to:`/product/${c.id}`,className:"product-card",children:[c.badge&&r.jsx("span",{className:"product-badge",children:c.badge}),r.jsxs("div",{className:"product-image",children:[r.jsx("img",{src:c.image,alt:c.name,loading:"lazy"}),r.jsx("div",{className:"product-overlay",children:r.jsxs("button",{className:"quick-add-btn",onClick:o,children:[r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[r.jsx("circle",{cx:"9",cy:"21",r:"1"}),r.jsx("circle",{cx:"20",cy:"21",r:"1"}),r.jsx("path",{d:"M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"})]}),"เพิ่มลงตะกร้า"]})})]}),r.jsxs("div",{className:"product-info",children:[r.jsx("span",{className:"product-category",children:c.category}),r.jsx("h3",{className:"product-title",children:c.name}),r.jsxs("div",{className:"product-rating",children:[r.jsx("div",{className:"rating",children:[...Array(5)].map((d,s)=>r.jsx("span",{className:`star ${s<Math.floor(c.rating)?"":"empty"}`,children:"★"},s))}),r.jsxs("span",{className:"review-count",children:["(",c.reviews,")"]})]}),r.jsxs("div",{className:"product-price",children:[r.jsx("span",{className:"price-current",children:Ge(c.price)}),c.originalPrice&&r.jsx("span",{className:"price-original",children:Ge(c.originalPrice)})]})]}),r.jsx("style",{children:`
        .product-card {
          position: relative;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: var(--transition-normal);
          display: block;
        }

        .product-card:hover {
          border-color: var(--accent-primary);
          transform: translateY(-8px);
          box-shadow: var(--shadow-glow);
        }

        .product-badge {
          position: absolute;
          top: var(--space-md);
          left: var(--space-md);
          padding: var(--space-xs) var(--space-sm);
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-size: 0.7rem;
          font-weight: 700;
          border-radius: var(--radius-sm);
          z-index: 2;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .product-image {
          position: relative;
          aspect-ratio: 1;
          background: linear-gradient(135deg, var(--bg-tertiary), var(--bg-secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .product-image img {
          width: 75%;
          height: 75%;
          object-fit: contain;
          transition: var(--transition-normal);
        }

        .product-card:hover .product-image img {
          transform: scale(1.1);
        }

        .product-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: var(--transition-fast);
        }

        .product-card:hover .product-overlay {
          opacity: 1;
        }

        .quick-add-btn {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-sm) var(--space-lg);
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-weight: 600;
          font-size: 0.875rem;
          border-radius: var(--radius-full);
          transform: translateY(10px);
          opacity: 0;
          transition: var(--transition-normal);
        }

        .product-card:hover .quick-add-btn {
          transform: translateY(0);
          opacity: 1;
        }

        .quick-add-btn:hover {
          box-shadow: var(--accent-glow);
        }

        .product-info {
          padding: var(--space-lg);
        }

        .product-category {
          display: block;
          font-size: 0.7rem;
          color: var(--accent-primary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: var(--space-xs);
        }

        .product-title {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: var(--space-sm);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          line-height: 1.4;
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          margin-bottom: var(--space-sm);
        }

        .rating {
          display: flex;
          gap: 1px;
        }

        .star {
          color: #ffc107;
          font-size: 0.875rem;
        }

        .star.empty {
          color: var(--text-muted);
        }

        .review-count {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .product-price {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
        }

        .price-current {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--accent-primary);
        }

        .price-original {
          font-size: 0.85rem;
          color: var(--text-muted);
          text-decoration: line-through;
        }
      `})]})}function Iv(){const c=Ga.filter(s=>s.badge).slice(0,4),o=Ga.filter(s=>s.category==="laptops").slice(0,4),d=Ga.filter(s=>s.subcategory==="gaming").slice(0,4);return r.jsxs("div",{className:"home-page",children:[r.jsxs("section",{className:"hero",children:[r.jsx("div",{className:"hero-bg"}),r.jsxs("div",{className:"container hero-content",children:[r.jsxs("div",{className:"hero-text animate-slideUp",children:[r.jsx("span",{className:"hero-badge",children:"🎮 Gaming & Electronics"}),r.jsxs("h1",{children:["ค้นพบเทคโนโลยี",r.jsx("span",{className:"text-gradient",children:" แห่งอนาคต"})]}),r.jsx("p",{children:"ศูนย์รวมสินค้าไอทีและอุปกรณ์อิเล็กทรอนิกส์ชั้นนำ Gaming Gear, Laptops, Smartphones และอื่นๆ อีกมากมาย"}),r.jsxs("div",{className:"hero-buttons",children:[r.jsx(ae,{to:"/products",className:"btn btn-primary btn-lg",children:"เลือกซื้อสินค้า"}),r.jsx(ae,{to:"/products/laptops",className:"btn btn-secondary btn-lg",children:"ดูแล็ปท็อป"})]})]}),r.jsx("div",{className:"hero-image animate-fadeIn",children:r.jsxs("div",{className:"hero-product-showcase",children:[r.jsx("img",{src:"/products/1.png",alt:"Featured Product"}),r.jsx("div",{className:"hero-glow"})]})})]})]}),r.jsx("section",{className:"section categories-section",children:r.jsxs("div",{className:"container",children:[r.jsxs("div",{className:"section-header",children:[r.jsx("h2",{children:"หมวดหมู่สินค้า"}),r.jsx("p",{className:"text-secondary",children:"เลือกดูสินค้าตามหมวดหมู่ที่คุณสนใจ"})]}),r.jsx("div",{className:"categories-grid",children:Zl.map((s,m)=>r.jsxs(ae,{to:`/products/${s.id}`,className:"category-card",style:{animationDelay:`${m*.1}s`},children:[r.jsx("span",{className:"category-icon",children:s.icon}),r.jsx("span",{className:"category-name",children:s.name}),r.jsx("span",{className:"category-arrow",children:"→"})]},s.id))})]})}),r.jsx("section",{className:"section",children:r.jsxs("div",{className:"container",children:[r.jsxs("div",{className:"section-header flex-between",children:[r.jsxs("div",{children:[r.jsx("h2",{children:"สินค้าแนะนำ"}),r.jsx("p",{className:"text-secondary",children:"สินค้ายอดนิยมและมาใหม่"})]}),r.jsx(ae,{to:"/products",className:"btn btn-outline",children:"ดูทั้งหมด"})]}),r.jsx("div",{className:"products-grid grid grid-4 stagger-animate",children:c.map(s=>r.jsx(Kn,{product:s},s.id))})]})}),r.jsx("section",{className:"section promo-section",children:r.jsx("div",{className:"container",children:r.jsxs("div",{className:"promo-banner",children:[r.jsxs("div",{className:"promo-content",children:[r.jsx("span",{className:"promo-tag",children:"🔥 โปรโมชั่นพิเศษ"}),r.jsxs("h2",{children:["ลดสูงสุด ",r.jsx("span",{className:"text-gradient",children:"30%"})]}),r.jsx("p",{children:"Gaming Gear และ อุปกรณ์เสริม ลดราคาพิเศษ เฉพาะสัปดาห์นี้เท่านั้น!"}),r.jsx(ae,{to:"/products/peripherals",className:"btn btn-primary btn-lg",children:"ช้อปเลย"})]}),r.jsx("div",{className:"promo-image",children:r.jsx("img",{src:"/products/12.png",alt:"Promotion"})})]})})}),r.jsx("section",{className:"section",children:r.jsxs("div",{className:"container",children:[r.jsxs("div",{className:"section-header flex-between",children:[r.jsxs("div",{children:[r.jsx("h2",{children:"💻 แล็ปท็อป"}),r.jsx("p",{className:"text-secondary",children:"แล็ปท็อปสำหรับทุกการใช้งาน"})]}),r.jsx(ae,{to:"/products/laptops",className:"btn btn-outline",children:"ดูทั้งหมด"})]}),r.jsx("div",{className:"products-grid grid grid-4 stagger-animate",children:o.map(s=>r.jsx(Kn,{product:s},s.id))})]})}),r.jsx("section",{className:"section gaming-section",children:r.jsxs("div",{className:"container",children:[r.jsxs("div",{className:"section-header flex-between",children:[r.jsxs("div",{children:[r.jsx("h2",{children:"🎮 Gaming Collection"}),r.jsx("p",{className:"text-secondary",children:"อุปกรณ์สำหรับเกมเมอร์ตัวจริง"})]}),r.jsx(ae,{to:"/products?subcategory=gaming",className:"btn btn-outline",children:"ดูทั้งหมด"})]}),r.jsx("div",{className:"products-grid grid grid-4 stagger-animate",children:d.map(s=>r.jsx(Kn,{product:s},s.id))})]})}),r.jsx("section",{className:"section features-section",children:r.jsx("div",{className:"container",children:r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("span",{className:"feature-icon",children:"🚚"}),r.jsx("h4",{children:"จัดส่งฟรี"}),r.jsx("p",{children:"สั่งซื้อครบ 1,500 บาท จัดส่งฟรีทั่วประเทศ"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("span",{className:"feature-icon",children:"🛡️"}),r.jsx("h4",{children:"รับประกันสินค้า"}),r.jsx("p",{children:"สินค้าทุกชิ้นรับประกันคุณภาพจากผู้ผลิต"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("span",{className:"feature-icon",children:"💳"}),r.jsx("h4",{children:"ชำระเงินปลอดภัย"}),r.jsx("p",{children:"หลากหลายช่องทางการชำระเงินที่ปลอดภัย"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("span",{className:"feature-icon",children:"🎧"}),r.jsx("h4",{children:"บริการลูกค้า 24/7"}),r.jsx("p",{children:"ทีมงานพร้อมให้บริการตลอด 24 ชั่วโมง"})]})]})})}),r.jsx("style",{children:`
        .home-page {
          flex: 1;
        }

        /* Hero Section */
        .hero {
          position: relative;
          min-height: 90vh;
          display: flex;
          align-items: center;
          padding-top: var(--header-height);
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background: 
            radial-gradient(ellipse at top right, rgba(0, 212, 255, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at bottom left, rgba(0, 102, 255, 0.1) 0%, transparent 50%);
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-3xl);
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .hero-badge {
          display: inline-block;
          padding: var(--space-xs) var(--space-md);
          background: var(--bg-glass);
          border: 1px solid var(--border-accent);
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          color: var(--accent-primary);
          margin-bottom: var(--space-lg);
        }

        .hero-text h1 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: var(--space-lg);
        }

        .hero-text p {
          font-size: 1.125rem;
          color: var(--text-secondary);
          max-width: 500px;
          margin-bottom: var(--space-xl);
        }

        .hero-buttons {
          display: flex;
          gap: var(--space-md);
          flex-wrap: wrap;
        }

        .hero-image {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .hero-product-showcase {
          position: relative;
          width: 100%;
          max-width: 500px;
        }

        .hero-product-showcase img {
          width: 100%;
          filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.4));
          animation: float 4s ease-in-out infinite;
        }

        .hero-glow {
          position: absolute;
          bottom: -20%;
          left: 50%;
          transform: translateX(-50%);
          width: 80%;
          height: 100px;
          background: radial-gradient(ellipse, rgba(0, 212, 255, 0.3), transparent);
          filter: blur(40px);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        /* Section Headers */
        .section-header {
          margin-bottom: var(--space-xl);
        }

        .section-header h2 {
          margin-bottom: var(--space-xs);
        }

        /* Categories */
        .categories-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: var(--space-md);
        }

        .category-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-xl) var(--space-md);
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          text-align: center;
          transition: var(--transition-normal);
          animation: slideUp 0.5s ease both;
        }

        .category-card:hover {
          border-color: var(--accent-primary);
          transform: translateY(-8px);
          box-shadow: var(--shadow-glow);
        }

        .category-icon {
          font-size: 2.5rem;
        }

        .category-name {
          font-weight: 500;
          color: var(--text-primary);
        }

        .category-arrow {
          color: var(--accent-primary);
          opacity: 0;
          transform: translateX(-10px);
          transition: var(--transition-fast);
        }

        .category-card:hover .category-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        /* Products Grid */
        .products-grid {
          margin-top: var(--space-lg);
        }

        /* Promo Banner */
        .promo-banner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-2xl);
          align-items: center;
          padding: var(--space-3xl);
          background: linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(0, 102, 255, 0.1));
          border: 1px solid var(--border-accent);
          border-radius: var(--radius-xl);
          overflow: hidden;
        }

        .promo-tag {
          display: inline-block;
          padding: var(--space-xs) var(--space-md);
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-size: 0.875rem;
          font-weight: 600;
          border-radius: var(--radius-full);
          margin-bottom: var(--space-md);
        }

        .promo-content h2 {
          font-size: 2.5rem;
          margin-bottom: var(--space-md);
        }

        .promo-content p {
          color: var(--text-secondary);
          margin-bottom: var(--space-lg);
        }

        .promo-image {
          display: flex;
          justify-content: center;
        }

        .promo-image img {
          max-width: 100%;
          max-height: 300px;
          object-fit: contain;
        }

        /* Features */
        .features-section {
          background: var(--bg-secondary);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-lg);
        }

        .feature-card {
          text-align: center;
          padding: var(--space-xl);
        }

        .feature-icon {
          font-size: 2.5rem;
          display: block;
          margin-bottom: var(--space-md);
        }

        .feature-card h4 {
          margin-bottom: var(--space-sm);
        }

        .feature-card p {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .hero-text p {
            margin: 0 auto var(--space-xl);
          }

          .hero-buttons {
            justify-content: center;
          }

          .hero-image {
            order: -1;
          }

          .categories-grid {
            grid-template-columns: repeat(3, 1fr);
          }

          .promo-banner {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .categories-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `})]})}function Nm(){const{category:c}=wm(),[o,d]=Qv(),[s,m]=N.useState("featured"),[g,x]=N.useState([0,1e5]),T=Zl.find(j=>j.id===c),p=o.get("subcategory"),h=N.useMemo(()=>{let j=[...Ga];switch(c&&(j=j.filter(B=>B.category===c)),p&&(j=j.filter(B=>B.subcategory===p)),j=j.filter(B=>B.price>=g[0]&&B.price<=g[1]),s){case"price-low":j.sort((B,_)=>B.price-_.price);break;case"price-high":j.sort((B,_)=>_.price-B.price);break;case"rating":j.sort((B,_)=>_.rating-B.rating);break;case"newest":j.sort((B,_)=>_.id-B.id);break}return j},[c,p,s,g]),E=j=>{p===j?o.delete("subcategory"):o.set("subcategory",j),d(o)};return r.jsxs("div",{className:"products-page page",children:[r.jsxs("div",{className:"container",children:[r.jsxs("div",{className:"page-header",children:[r.jsxs("div",{className:"breadcrumb",children:[r.jsx("a",{href:"/",children:"หน้าแรก"}),r.jsx("span",{children:"/"}),T?r.jsx("span",{children:T.name}):r.jsx("span",{children:"สินค้าทั้งหมด"})]}),r.jsx("h1",{children:T?r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"category-icon",children:T.icon}),T.name]}):"สินค้าทั้งหมด"}),r.jsxs("p",{className:"text-secondary",children:["พบ ",h.length," รายการ"]})]}),r.jsxs("div",{className:"products-layout",children:[r.jsxs("aside",{className:"filters-sidebar",children:[T&&T.subcategories&&r.jsxs("div",{className:"filter-section",children:[r.jsx("h4",{children:"หมวดหมู่ย่อย"}),r.jsx("div",{className:"filter-options",children:T.subcategories.map(j=>r.jsx("button",{className:`filter-chip ${p===j?"active":""}`,onClick:()=>E(j),children:Wv[j]||j},j))})]}),r.jsxs("div",{className:"filter-section",children:[r.jsx("h4",{children:"ช่วงราคา"}),r.jsxs("div",{className:"price-inputs",children:[r.jsxs("div",{className:"input-group",children:[r.jsx("label",{children:"ต่ำสุด"}),r.jsx("input",{type:"number",className:"input",value:g[0],onChange:j=>x([parseInt(j.target.value)||0,g[1]]),placeholder:"฿0"})]}),r.jsx("span",{className:"price-separator",children:"-"}),r.jsxs("div",{className:"input-group",children:[r.jsx("label",{children:"สูงสุด"}),r.jsx("input",{type:"number",className:"input",value:g[1],onChange:j=>x([g[0],parseInt(j.target.value)||1e5]),placeholder:"฿100,000"})]})]}),r.jsxs("div",{className:"price-presets",children:[r.jsx("button",{onClick:()=>x([0,1e4]),children:"ต่ำกว่า ฿10,000"}),r.jsx("button",{onClick:()=>x([1e4,3e4]),children:"฿10,000 - ฿30,000"}),r.jsx("button",{onClick:()=>x([3e4,5e4]),children:"฿30,000 - ฿50,000"}),r.jsx("button",{onClick:()=>x([5e4,1e5]),children:"฿50,000+"})]})]}),!c&&r.jsxs("div",{className:"filter-section",children:[r.jsx("h4",{children:"หมวดหมู่"}),r.jsx("div",{className:"category-links",children:Zl.map(j=>r.jsxs("a",{href:`/products/${j.id}`,className:"category-link",children:[r.jsx("span",{children:j.icon}),r.jsx("span",{children:j.name})]},j.id))})]})]}),r.jsxs("main",{className:"products-main",children:[r.jsxs("div",{className:"sort-bar",children:[r.jsx("span",{className:"sort-label",children:"เรียงโดย:"}),r.jsx("div",{className:"sort-options",children:[{value:"featured",label:"แนะนำ"},{value:"newest",label:"ใหม่ล่าสุด"},{value:"price-low",label:"ราคา: ต่ำ-สูง"},{value:"price-high",label:"ราคา: สูง-ต่ำ"},{value:"rating",label:"คะแนนสูงสุด"}].map(j=>r.jsx("button",{className:`sort-btn ${s===j.value?"active":""}`,onClick:()=>m(j.value),children:j.label},j.value))})]}),h.length>0?r.jsx("div",{className:"grid grid-4",children:h.map(j=>r.jsx(Kn,{product:j},j.id))}):r.jsxs("div",{className:"no-products",children:[r.jsx("span",{className:"no-products-icon",children:"🔍"}),r.jsx("h3",{children:"ไม่พบสินค้า"}),r.jsx("p",{children:"ลองปรับตัวกรองหรือค้นหาสินค้าอื่น"})]})]})]})]}),r.jsx("style",{children:`
        .products-page {
          padding-top: calc(var(--header-height) + var(--space-xl));
          padding-bottom: var(--space-3xl);
        }

        .page-header {
          margin-bottom: var(--space-xl);
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-size: 0.875rem;
          color: var(--text-muted);
          margin-bottom: var(--space-md);
        }

        .breadcrumb a:hover {
          color: var(--accent-primary);
        }

        .page-header h1 {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          margin-bottom: var(--space-sm);
        }

        .category-icon {
          font-size: 2.5rem;
        }

        /* Layout */
        .products-layout {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: var(--space-xl);
        }

        /* Sidebar */
        .filters-sidebar {
          display: flex;
          flex-direction: column;
          gap: var(--space-xl);
        }

        .filter-section {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: var(--space-lg);
        }

        .filter-section h4 {
          font-size: 0.9rem;
          margin-bottom: var(--space-md);
          color: var(--text-primary);
        }

        .filter-options {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
        }

        .filter-chip {
          padding: var(--space-xs) var(--space-md);
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-full);
          font-size: 0.85rem;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .filter-chip:hover {
          border-color: var(--accent-primary);
          color: var(--accent-primary);
        }

        .filter-chip.active {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
          color: var(--bg-primary);
        }

        /* Price Inputs */
        .price-inputs {
          display: flex;
          align-items: flex-end;
          gap: var(--space-sm);
          margin-bottom: var(--space-md);
        }

        .price-inputs .input-group {
          flex: 1;
        }

        .price-inputs .input {
          padding: var(--space-sm);
          font-size: 0.875rem;
        }

        .price-separator {
          color: var(--text-muted);
          margin-bottom: var(--space-sm);
        }

        .price-presets {
          display: flex;
          flex-direction: column;
          gap: var(--space-xs);
        }

        .price-presets button {
          text-align: left;
          padding: var(--space-sm);
          background: var(--bg-glass);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .price-presets button:hover {
          background: rgba(0, 212, 255, 0.1);
          color: var(--accent-primary);
        }

        /* Category Links */
        .category-links {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .category-link {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-sm);
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .category-link:hover {
          background: var(--bg-glass);
          color: var(--accent-primary);
        }

        /* Sort Bar */
        .sort-bar {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          margin-bottom: var(--space-lg);
          padding: var(--space-md);
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
        }

        .sort-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .sort-options {
          display: flex;
          gap: var(--space-xs);
          flex-wrap: wrap;
        }

        .sort-btn {
          padding: var(--space-xs) var(--space-md);
          background: var(--bg-glass);
          border-radius: var(--radius-full);
          font-size: 0.85rem;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .sort-btn:hover {
          color: var(--text-primary);
        }

        .sort-btn.active {
          background: var(--accent-gradient);
          color: var(--bg-primary);
        }

        /* No Products */
        .no-products {
          text-align: center;
          padding: var(--space-3xl);
        }

        .no-products-icon {
          font-size: 4rem;
          display: block;
          margin-bottom: var(--space-lg);
        }

        .no-products h3 {
          margin-bottom: var(--space-sm);
        }

        .no-products p {
          color: var(--text-secondary);
        }

        @media (max-width: 1024px) {
          .products-layout {
            grid-template-columns: 1fr;
          }

          .filters-sidebar {
            flex-direction: row;
            flex-wrap: wrap;
          }

          .filter-section {
            flex: 1;
            min-width: 200px;
          }
        }

        @media (max-width: 640px) {
          .sort-bar {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `})]})}function Pv({productId:c}){const[o,d]=N.useState(Sm.getByProduct(c)),[s,m]=N.useState(!1),[g,x]=N.useState(5),[T,p]=N.useState(""),[h,E]=N.useState(""),j=Xt.getCurrentUser(),B=q=>{if(q.preventDefault(),!j){alert("กรุณาเข้าสู่ระบบก่อนเขียนรีวิว");return}const G=Sm.add({productId:c,userId:j.id,userName:j.name,rating:g,title:T,content:h});d([G,...o]),m(!1),p(""),E(""),x(5)},_=o.length>0?(o.reduce((q,G)=>q+G.rating,0)/o.length).toFixed(1):0;return r.jsxs("div",{className:"review-system",children:[r.jsxs("div",{className:"review-summary",children:[r.jsx("div",{className:"rating-overview",children:r.jsxs("div",{className:"rating-big",children:[r.jsx("span",{className:"rating-number",children:_}),r.jsx("div",{className:"rating-stars",children:[...Array(5)].map((q,G)=>r.jsx("span",{className:`star ${G<Math.round(_)?"":"empty"}`,children:"★"},G))}),r.jsxs("span",{className:"total-reviews",children:[o.length," รีวิว"]})]})}),r.jsx("button",{className:"btn btn-primary",onClick:()=>m(!s),children:"✍️ เขียนรีวิว"})]}),s&&r.jsxs("form",{onSubmit:B,className:"review-form",children:[r.jsx("h4",{children:"เขียนรีวิวของคุณ"}),r.jsxs("div",{className:"rating-input",children:[r.jsx("label",{children:"คะแนน:"}),r.jsx("div",{className:"star-selector",children:[1,2,3,4,5].map(q=>r.jsx("button",{type:"button",className:`star-btn ${g>=q?"active":""}`,onClick:()=>x(q),children:"★"},q))})]}),r.jsxs("div",{className:"input-group",children:[r.jsx("label",{children:"หัวข้อรีวิว"}),r.jsx("input",{type:"text",className:"input",value:T,onChange:q=>p(q.target.value),placeholder:"สรุปความรู้สึกของคุณ",required:!0})]}),r.jsxs("div",{className:"input-group",children:[r.jsx("label",{children:"รายละเอียด"}),r.jsx("textarea",{className:"input",value:h,onChange:q=>E(q.target.value),placeholder:"บอกเล่าประสบการณ์การใช้งานของคุณ...",rows:4,required:!0})]}),r.jsxs("div",{className:"form-actions",children:[r.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>m(!1),children:"ยกเลิก"}),r.jsx("button",{type:"submit",className:"btn btn-primary",children:"โพสต์รีวิว"})]})]}),r.jsx("div",{className:"reviews-list",children:o.length>0?o.map(q=>r.jsxs("div",{className:"review-item",children:[r.jsxs("div",{className:"review-header",children:[r.jsxs("div",{className:"reviewer-info",children:[r.jsx("div",{className:"reviewer-avatar",children:q.userName?.charAt(0).toUpperCase()||"U"}),r.jsxs("div",{children:[r.jsx("span",{className:"reviewer-name",children:q.userName||"ผู้ใช้"}),r.jsx("span",{className:"review-date",children:Kl(q.createdAt)})]})]}),r.jsx("div",{className:"review-rating",children:[...Array(5)].map((G,L)=>r.jsx("span",{className:`star ${L<q.rating?"":"empty"}`,children:"★"},L))})]}),r.jsx("h5",{className:"review-title",children:q.title}),r.jsx("p",{className:"review-content",children:q.content}),r.jsxs("div",{className:"review-actions",children:[r.jsx("button",{className:"helpful-btn",children:"👍 มีประโยชน์"}),r.jsx("button",{className:"helpful-btn",children:"👎"})]})]},q.id)):r.jsxs("div",{className:"no-reviews",children:[r.jsx("span",{className:"no-reviews-icon",children:"📝"}),r.jsx("p",{children:"ยังไม่มีรีวิวสำหรับสินค้านี้"}),r.jsx("p",{className:"text-muted",children:"เป็นคนแรกที่รีวิวสินค้านี้!"})]})}),r.jsx("style",{children:`
        .review-system {
          display: flex;
          flex-direction: column;
          gap: var(--space-xl);
        }

        .review-summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-lg);
          background: var(--bg-glass);
          border-radius: var(--radius-lg);
        }

        .rating-big {
          display: flex;
          align-items: center;
          gap: var(--space-md);
        }

        .rating-number {
          font-size: 3rem;
          font-weight: 700;
          color: var(--accent-primary);
        }

        .rating-stars {
          display: flex;
        }

        .rating-stars .star {
          font-size: 1.5rem;
          color: #ffc107;
        }

        .rating-stars .star.empty {
          color: var(--text-muted);
        }

        .total-reviews {
          color: var(--text-secondary);
          margin-left: var(--space-md);
        }

        /* Form */
        .review-form {
          padding: var(--space-xl);
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
        }

        .review-form h4 {
          margin-bottom: var(--space-lg);
        }

        .rating-input {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          margin-bottom: var(--space-lg);
        }

        .star-selector {
          display: flex;
          gap: var(--space-xs);
        }

        .star-btn {
          font-size: 1.75rem;
          color: var(--text-muted);
          transition: var(--transition-fast);
        }

        .star-btn.active,
        .star-btn:hover {
          color: #ffc107;
        }

        .review-form .input-group {
          margin-bottom: var(--space-md);
        }

        .review-form textarea.input {
          resize: vertical;
          min-height: 100px;
        }

        .form-actions {
          display: flex;
          gap: var(--space-md);
          justify-content: flex-end;
          margin-top: var(--space-lg);
        }

        /* Reviews List */
        .reviews-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        .review-item {
          padding: var(--space-lg);
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
        }

        .review-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-md);
        }

        .reviewer-info {
          display: flex;
          align-items: center;
          gap: var(--space-md);
        }

        .reviewer-avatar {
          width: 40px;
          height: 40px;
          background: var(--accent-gradient);
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: var(--bg-primary);
        }

        .reviewer-name {
          display: block;
          font-weight: 500;
        }

        .review-date {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .review-rating {
          display: flex;
        }

        .review-rating .star {
          color: #ffc107;
        }

        .review-rating .star.empty {
          color: var(--text-muted);
        }

        .review-title {
          font-size: 1rem;
          margin-bottom: var(--space-sm);
        }

        .review-content {
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: var(--space-md);
        }

        .review-actions {
          display: flex;
          gap: var(--space-sm);
        }

        .helpful-btn {
          padding: var(--space-xs) var(--space-md);
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-full);
          font-size: 0.85rem;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .helpful-btn:hover {
          border-color: var(--accent-primary);
          color: var(--accent-primary);
        }

        /* No Reviews */
        .no-reviews {
          text-align: center;
          padding: var(--space-2xl);
        }

        .no-reviews-icon {
          font-size: 3rem;
          display: block;
          margin-bottom: var(--space-md);
        }
      `})]})}function ey(){const{id:c}=wm(),[o,d]=N.useState(null),[s,m]=N.useState(1),[g,x]=N.useState(0),[T,p]=N.useState("specs"),[h,E]=N.useState(!1);if(N.useEffect(()=>{const G=Ga.find(L=>L.id===parseInt(c));d(G),x(0),m(1),E(!1)},[c]),!o)return r.jsx("div",{className:"page product-not-found",children:r.jsxs("div",{className:"container text-center",children:[r.jsx("h2",{children:"ไม่พบสินค้า"}),r.jsx("p",{className:"text-secondary",children:"สินค้าที่คุณกำลังค้นหาไม่มีอยู่หรือถูกลบแล้ว"}),r.jsx(ae,{to:"/products",className:"btn btn-primary mt-lg",children:"กลับไปหน้าสินค้า"})]})});const j=Ga.filter(G=>G.category===o.category&&G.id!==o.id).slice(0,4),B=()=>{ot.add(o,s),window.dispatchEvent(new Event("cartUpdate")),E(!0),setTimeout(()=>E(!1),2e3)},_=o.originalPrice?Math.round((1-o.price/o.originalPrice)*100):0,q=[o.image,o.image,o.image];return r.jsxs("div",{className:"product-detail-page page",children:[r.jsxs("div",{className:"container",children:[r.jsxs("div",{className:"breadcrumb",children:[r.jsx(ae,{to:"/",children:"หน้าแรก"}),r.jsx("span",{children:"/"}),r.jsx(ae,{to:`/products/${o.category}`,children:o.category}),r.jsx("span",{children:"/"}),r.jsx("span",{children:o.name})]}),r.jsxs("div",{className:"product-main",children:[r.jsxs("div",{className:"product-gallery",children:[r.jsxs("div",{className:"main-image",children:[r.jsx("img",{src:q[g],alt:o.name}),o.badge&&r.jsx("span",{className:"product-badge",children:o.badge})]}),r.jsx("div",{className:"thumbnail-list",children:q.map((G,L)=>r.jsx("button",{className:`thumbnail ${g===L?"active":""}`,onClick:()=>x(L),children:r.jsx("img",{src:G,alt:`${o.name} ${L+1}`})},L))})]}),r.jsxs("div",{className:"product-info-section",children:[r.jsx("span",{className:"product-category-tag",children:o.category}),r.jsx("h1",{children:o.name}),r.jsxs("div",{className:"product-rating",children:[r.jsx("div",{className:"rating",children:[...Array(5)].map((G,L)=>r.jsx("span",{className:`star ${L<Math.floor(o.rating)?"":"empty"}`,children:"★"},L))}),r.jsx("span",{className:"rating-value",children:o.rating}),r.jsxs("span",{className:"review-count",children:["(",o.reviews," รีวิว)"]})]}),r.jsxs("div",{className:"price-section",children:[r.jsx("span",{className:"current-price",children:Ge(o.price)}),o.originalPrice&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"original-price",children:Ge(o.originalPrice)}),r.jsxs("span",{className:"discount-badge",children:["-",_,"%"]})]})]}),r.jsx("p",{className:"product-description",children:o.description}),r.jsx("div",{className:"stock-info",children:o.stock>10?r.jsxs("span",{className:"in-stock",children:["✓ มีสินค้า (",o.stock," ชิ้น)"]}):o.stock>0?r.jsxs("span",{className:"low-stock",children:["⚠ เหลือเพียง ",o.stock," ชิ้น"]}):r.jsx("span",{className:"out-stock",children:"✗ สินค้าหมด"})}),r.jsxs("div",{className:"purchase-section",children:[r.jsxs("div",{className:"quantity-selector",children:[r.jsx("button",{onClick:()=>m(Math.max(1,s-1)),disabled:s<=1,children:"−"}),r.jsx("span",{children:s}),r.jsx("button",{onClick:()=>m(Math.min(o.stock,s+1)),disabled:s>=o.stock,children:"+"})]}),r.jsx("button",{className:`btn btn-primary btn-lg add-to-cart ${h?"added":""}`,onClick:B,disabled:o.stock===0,children:h?r.jsx(r.Fragment,{children:"✓ เพิ่มแล้ว!"}):r.jsxs(r.Fragment,{children:[r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[r.jsx("circle",{cx:"9",cy:"21",r:"1"}),r.jsx("circle",{cx:"20",cy:"21",r:"1"}),r.jsx("path",{d:"M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"})]}),"เพิ่มลงตะกร้า"]})})]}),r.jsxs("div",{className:"quick-features",children:[r.jsxs("div",{className:"feature",children:[r.jsx("span",{className:"feature-icon",children:"🚚"}),r.jsx("span",{children:"จัดส่งฟรี"})]}),r.jsxs("div",{className:"feature",children:[r.jsx("span",{className:"feature-icon",children:"🛡️"}),r.jsx("span",{children:"รับประกัน 2 ปี"})]}),r.jsxs("div",{className:"feature",children:[r.jsx("span",{className:"feature-icon",children:"↩️"}),r.jsx("span",{children:"คืนได้ 30 วัน"})]})]})]})]}),r.jsxs("div",{className:"product-tabs",children:[r.jsxs("div",{className:"tab-nav",children:[r.jsx("button",{className:`tab-btn ${T==="specs"?"active":""}`,onClick:()=>p("specs"),children:"สเปคสินค้า"}),r.jsxs("button",{className:`tab-btn ${T==="reviews"?"active":""}`,onClick:()=>p("reviews"),children:["รีวิว (",o.reviews,")"]}),r.jsx("button",{className:`tab-btn ${T==="qa"?"active":""}`,onClick:()=>p("qa"),children:"ถาม-ตอบ"})]}),r.jsxs("div",{className:"tab-content",children:[T==="specs"&&r.jsx("div",{className:"specs-table",children:o.specs&&Object.entries(o.specs).map(([G,L])=>r.jsxs("div",{className:"spec-row",children:[r.jsx("span",{className:"spec-label",children:G}),r.jsx("span",{className:"spec-value",children:L})]},G))}),T==="reviews"&&r.jsx(Pv,{productId:o.id}),T==="qa"&&r.jsx("div",{className:"qa-section",children:r.jsxs("div",{className:"qa-empty",children:[r.jsx("span",{className:"qa-icon",children:"💬"}),r.jsx("p",{children:"ยังไม่มีคำถามสำหรับสินค้านี้"}),r.jsx("button",{className:"btn btn-outline",children:"ถามคำถาม"})]})})]})]}),j.length>0&&r.jsxs("section",{className:"related-products",children:[r.jsx("h2",{children:"สินค้าที่เกี่ยวข้อง"}),r.jsx("div",{className:"grid grid-4",children:j.map(G=>r.jsx(Kn,{product:G},G.id))})]})]}),r.jsx("style",{children:`
        .product-detail-page {
          padding-top: calc(var(--header-height) + var(--space-xl));
          padding-bottom: var(--space-3xl);
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-size: 0.875rem;
          color: var(--text-muted);
          margin-bottom: var(--space-xl);
        }

        .breadcrumb a:hover {
          color: var(--accent-primary);
        }

        /* Product Main */
        .product-main {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-3xl);
          margin-bottom: var(--space-3xl);
        }

        /* Gallery */
        .product-gallery {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        .main-image {
          position: relative;
          aspect-ratio: 1;
          background: linear-gradient(135deg, var(--bg-tertiary), var(--bg-secondary));
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .main-image img {
          max-width: 80%;
          max-height: 80%;
          object-fit: contain;
        }

        .main-image .product-badge {
          position: absolute;
          top: var(--space-lg);
          left: var(--space-lg);
          padding: var(--space-xs) var(--space-md);
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-weight: 600;
          border-radius: var(--radius-sm);
        }

        .thumbnail-list {
          display: flex;
          gap: var(--space-sm);
        }

        .thumbnail {
          width: 80px;
          height: 80px;
          background: var(--bg-tertiary);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .thumbnail:hover,
        .thumbnail.active {
          border-color: var(--accent-primary);
        }

        .thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: var(--space-xs);
        }

        /* Product Info */
        .product-info-section {
          display: flex;
          flex-direction: column;
        }

        .product-category-tag {
          display: inline-block;
          padding: var(--space-xs) var(--space-md);
          background: var(--bg-glass);
          border: 1px solid var(--border-accent);
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          color: var(--accent-primary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          width: fit-content;
          margin-bottom: var(--space-md);
        }

        .product-info-section h1 {
          font-size: 1.75rem;
          margin-bottom: var(--space-md);
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          margin-bottom: var(--space-lg);
        }

        .rating-value {
          font-weight: 600;
          color: var(--text-primary);
        }

        .review-count {
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        /* Price */
        .price-section {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          margin-bottom: var(--space-lg);
        }

        .current-price {
          font-size: 2rem;
          font-weight: 700;
          color: var(--accent-primary);
        }

        .original-price {
          font-size: 1.25rem;
          color: var(--text-muted);
          text-decoration: line-through;
        }

        .discount-badge {
          padding: var(--space-xs) var(--space-sm);
          background: var(--error);
          color: white;
          font-size: 0.875rem;
          font-weight: 600;
          border-radius: var(--radius-sm);
        }

        .product-description {
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: var(--space-lg);
        }

        .stock-info {
          margin-bottom: var(--space-lg);
        }

        .in-stock {
          color: var(--success);
        }

        .low-stock {
          color: var(--warning);
        }

        .out-stock {
          color: var(--error);
        }

        /* Purchase Section */
        .purchase-section {
          display: flex;
          gap: var(--space-md);
          margin-bottom: var(--space-xl);
        }

        .quantity-selector {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          padding: var(--space-sm) var(--space-md);
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
        }

        .quantity-selector button {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-tertiary);
          border-radius: var(--radius-sm);
          color: var(--text-primary);
          font-size: 1.25rem;
          transition: var(--transition-fast);
        }

        .quantity-selector button:hover:not(:disabled) {
          background: var(--accent-primary);
          color: var(--bg-primary);
        }

        .quantity-selector button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .quantity-selector span {
          min-width: 40px;
          text-align: center;
          font-weight: 600;
        }

        .add-to-cart {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-sm);
        }

        .add-to-cart.added {
          background: var(--success);
        }

        /* Quick Features */
        .quick-features {
          display: flex;
          gap: var(--space-lg);
          padding: var(--space-lg);
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
        }

        .quick-features .feature {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .feature-icon {
          font-size: 1.25rem;
        }

        /* Tabs */
        .product-tabs {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          overflow: hidden;
          margin-bottom: var(--space-3xl);
        }

        .tab-nav {
          display: flex;
          border-bottom: 1px solid var(--border-subtle);
        }

        .tab-btn {
          flex: 1;
          padding: var(--space-lg);
          font-weight: 500;
          color: var(--text-secondary);
          transition: var(--transition-fast);
          position: relative;
        }

        .tab-btn::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--accent-primary);
          transform: scaleX(0);
          transition: var(--transition-fast);
        }

        .tab-btn:hover {
          color: var(--text-primary);
        }

        .tab-btn.active {
          color: var(--accent-primary);
        }

        .tab-btn.active::after {
          transform: scaleX(1);
        }

        .tab-content {
          padding: var(--space-xl);
        }

        /* Specs Table */
        .specs-table {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .spec-row {
          display: flex;
          padding: var(--space-md);
          background: var(--bg-glass);
          border-radius: var(--radius-md);
        }

        .spec-row:nth-child(even) {
          background: transparent;
        }

        .spec-label {
          width: 200px;
          font-weight: 500;
          color: var(--text-secondary);
          text-transform: capitalize;
        }

        .spec-value {
          flex: 1;
          color: var(--text-primary);
        }

        /* Q&A */
        .qa-section {
          padding: var(--space-xl);
        }

        .qa-empty {
          text-align: center;
          color: var(--text-secondary);
        }

        .qa-icon {
          font-size: 3rem;
          display: block;
          margin-bottom: var(--space-md);
        }

        .qa-empty p {
          margin-bottom: var(--space-lg);
        }

        /* Related Products */
        .related-products h2 {
          margin-bottom: var(--space-xl);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .product-main {
            grid-template-columns: 1fr;
          }

          .quick-features {
            flex-wrap: wrap;
          }
        }

        @media (max-width: 640px) {
          .purchase-section {
            flex-direction: column;
          }

          .tab-btn {
            padding: var(--space-md);
            font-size: 0.9rem;
          }
        }
      `})]})}function ty(){const[c,o]=N.useState([]),d=La();N.useEffect(()=>{o(ot.get())},[]);const s=(p,h)=>{const E=ot.update(p,h);o(E),window.dispatchEvent(new Event("cartUpdate"))},m=p=>{const h=ot.remove(p);o(h),window.dispatchEvent(new Event("cartUpdate"))},g=c.reduce((p,h)=>p+h.price*h.quantity,0),x=g>1500?0:100,T=g+x;return c.length===0?r.jsx("div",{className:"cart-page page empty-cart",children:r.jsx("div",{className:"container text-center",children:r.jsxs("div",{className:"empty-cart-content",children:[r.jsx("span",{className:"cart-icon",children:"🛒"}),r.jsx("h2",{children:"ตะกร้าว่างเปล่า"}),r.jsx("p",{className:"text-secondary",children:"คุณยังไม่ได้เพิ่มสินค้าลงตะกร้า"}),r.jsx(ae,{to:"/products",className:"btn btn-primary btn-lg",children:"เลือกซื้อสินค้า"})]})})}):r.jsxs("div",{className:"cart-page page",children:[r.jsxs("div",{className:"container",children:[r.jsx("h1",{children:"🛒 ตะกร้าสินค้า"}),r.jsxs("p",{className:"text-secondary mb-lg",children:[c.length," รายการ"]}),r.jsxs("div",{className:"cart-layout",children:[r.jsx("div",{className:"cart-items",children:c.map(p=>r.jsxs("div",{className:"cart-item",children:[r.jsx("div",{className:"item-image",children:r.jsx("img",{src:p.image,alt:p.name})}),r.jsxs("div",{className:"item-details",children:[r.jsx(ae,{to:`/product/${p.id}`,className:"item-name",children:p.name}),r.jsx("span",{className:"item-category",children:p.category}),r.jsx("span",{className:"item-price-mobile",children:Ge(p.price)})]}),r.jsxs("div",{className:"item-quantity",children:[r.jsx("button",{onClick:()=>s(p.id,p.quantity-1),disabled:p.quantity<=1,children:"−"}),r.jsx("span",{children:p.quantity}),r.jsx("button",{onClick:()=>s(p.id,p.quantity+1),disabled:p.quantity>=p.stock,children:"+"})]}),r.jsxs("div",{className:"item-price",children:[Ge(p.price*p.quantity),p.quantity>1&&r.jsxs("span",{className:"unit-price",children:[Ge(p.price)," x ",p.quantity]})]}),r.jsx("button",{className:"remove-btn",onClick:()=>m(p.id),"aria-label":"ลบสินค้า",children:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[r.jsx("polyline",{points:"3 6 5 6 21 6"}),r.jsx("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"})]})})]},p.id))}),r.jsxs("div",{className:"order-summary",children:[r.jsx("h3",{children:"สรุปคำสั่งซื้อ"}),r.jsxs("div",{className:"summary-rows",children:[r.jsxs("div",{className:"summary-row",children:[r.jsx("span",{children:"ยอดรวมสินค้า"}),r.jsx("span",{children:Ge(g)})]}),r.jsxs("div",{className:"summary-row",children:[r.jsx("span",{children:"ค่าจัดส่ง"}),r.jsx("span",{className:x===0?"free-shipping":"",children:x===0?"ฟรี":Ge(x)})]}),x>0&&r.jsxs("div",{className:"shipping-note",children:["สั่งเพิ่มอีก ",Ge(1500-g)," เพื่อรับส่งฟรี!"]}),r.jsx("div",{className:"summary-divider"}),r.jsxs("div",{className:"summary-row total",children:[r.jsx("span",{children:"ยอดชำระทั้งหมด"}),r.jsx("span",{children:Ge(T)})]})]}),r.jsx("button",{className:"btn btn-primary btn-lg checkout-btn",onClick:()=>d("/checkout"),children:"ดำเนินการชำระเงิน"}),r.jsxs("div",{className:"secure-note",children:[r.jsx("span",{children:"🔒"}),"ชำระเงินปลอดภัย 100%"]}),r.jsxs("div",{className:"promo-section",children:[r.jsx("h4",{children:"โค้ดส่วนลด"}),r.jsxs("div",{className:"promo-input",children:[r.jsx("input",{type:"text",className:"input",placeholder:"ใส่โค้ดส่วนลด"}),r.jsx("button",{className:"btn btn-secondary",children:"ใช้โค้ด"})]})]})]})]})]}),r.jsx("style",{children:`
        .cart-page {
          padding-top: calc(var(--header-height) + var(--space-xl));
          padding-bottom: var(--space-3xl);
        }

        .cart-page h1 {
          margin-bottom: var(--space-xs);
        }

        /* Empty Cart */
        .empty-cart {
          display: flex;
          align-items: center;
          min-height: 70vh;
        }

        .empty-cart-content {
          padding: var(--space-3xl);
        }

        .cart-icon {
          font-size: 5rem;
          display: block;
          margin-bottom: var(--space-lg);
          opacity: 0.5;
        }

        .empty-cart h2 {
          margin-bottom: var(--space-sm);
        }

        .empty-cart p {
          margin-bottom: var(--space-xl);
        }

        /* Cart Layout */
        .cart-layout {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: var(--space-xl);
          align-items: start;
        }

        /* Cart Items */
        .cart-items {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        .cart-item {
          display: grid;
          grid-template-columns: 100px 1fr auto auto auto;
          gap: var(--space-lg);
          align-items: center;
          padding: var(--space-lg);
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          transition: var(--transition-fast);
        }

        .cart-item:hover {
          border-color: var(--border-accent);
        }

        .item-image {
          width: 100px;
          height: 100px;
          background: var(--bg-tertiary);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .item-image img {
          max-width: 80%;
          max-height: 80%;
          object-fit: contain;
        }

        .item-details {
          display: flex;
          flex-direction: column;
          gap: var(--space-xs);
        }

        .item-name {
          font-weight: 500;
          color: var(--text-primary);
        }

        .item-name:hover {
          color: var(--accent-primary);
        }

        .item-category {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .item-price-mobile {
          display: none;
          font-weight: 600;
          color: var(--accent-primary);
        }

        /* Quantity */
        .item-quantity {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-xs);
          background: var(--bg-glass);
          border-radius: var(--radius-md);
        }

        .item-quantity button {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-tertiary);
          border-radius: var(--radius-sm);
          color: var(--text-primary);
          transition: var(--transition-fast);
        }

        .item-quantity button:hover:not(:disabled) {
          background: var(--accent-primary);
          color: var(--bg-primary);
        }

        .item-quantity button:disabled {
          opacity: 0.3;
        }

        .item-quantity span {
          min-width: 32px;
          text-align: center;
          font-weight: 600;
        }

        /* Price */
        .item-price {
          text-align: right;
          min-width: 120px;
        }

        .item-price {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--accent-primary);
        }

        .unit-price {
          display: block;
          font-size: 0.8rem;
          font-weight: 400;
          color: var(--text-muted);
        }

        .remove-btn {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          border-radius: var(--radius-full);
          transition: var(--transition-fast);
        }

        .remove-btn:hover {
          background: rgba(255, 68, 102, 0.1);
          color: var(--error);
        }

        /* Order Summary */
        .order-summary {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          padding: var(--space-xl);
          position: sticky;
          top: calc(var(--header-height) + var(--space-lg));
        }

        .order-summary h3 {
          margin-bottom: var(--space-lg);
        }

        .summary-rows {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
          margin-bottom: var(--space-lg);
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          color: var(--text-secondary);
        }

        .summary-row.total {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .summary-row.total span:last-child {
          color: var(--accent-primary);
        }

        .free-shipping {
          color: var(--success);
          font-weight: 500;
        }

        .shipping-note {
          font-size: 0.85rem;
          color: var(--warning);
          padding: var(--space-sm);
          background: rgba(255, 170, 0, 0.1);
          border-radius: var(--radius-sm);
        }

        .summary-divider {
          height: 1px;
          background: var(--border-subtle);
        }

        .checkout-btn {
          width: 100%;
          margin-bottom: var(--space-md);
        }

        .secure-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-sm);
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: var(--space-xl);
        }

        .promo-section {
          border-top: 1px solid var(--border-subtle);
          padding-top: var(--space-lg);
        }

        .promo-section h4 {
          font-size: 0.9rem;
          margin-bottom: var(--space-md);
        }

        .promo-input {
          display: flex;
          gap: var(--space-sm);
        }

        .promo-input .input {
          flex: 1;
        }

        @media (max-width: 1024px) {
          .cart-layout {
            grid-template-columns: 1fr;
          }

          .order-summary {
            position: static;
          }
        }

        @media (max-width: 768px) {
          .cart-item {
            grid-template-columns: 80px 1fr auto;
            grid-template-rows: auto auto;
          }

          .item-image {
            width: 80px;
            height: 80px;
            grid-row: span 2;
          }

          .item-details {
            grid-column: 2;
          }

          .item-price-mobile {
            display: block;
          }

          .item-quantity {
            grid-column: 2;
            justify-self: start;
          }

          .item-price {
            display: none;
          }

          .remove-btn {
            grid-row: span 2;
          }
        }
      `})]})}function ay(){const[c,o]=N.useState([]),[d,s]=N.useState(1),[m,g]=N.useState(!1),[x,T]=N.useState(null),[p,h]=N.useState({name:"",phone:"",address:"",province:"",postal:""}),[E,j]=N.useState("credit"),B=La(),_=Xt.getCurrentUser();N.useEffect(()=>{const H=ot.get();H.length===0&&!x&&B("/cart"),o(H),_&&h({...p,name:_.name||"",phone:_.phone||""})},[]);const q=c.reduce((H,W)=>H+W.price*W.quantity,0),G=q>1500?0:100,L=q+G,Z=()=>{g(!0),setTimeout(()=>{const H=da.create({userId:_?.id,items:c,shipping:p,payment:E,subtotal:q,shippingCost:G,total:L});T(H),g(!1)},1500)};return x?r.jsx("div",{className:"checkout-page page",children:r.jsxs("div",{className:"container text-center",style:{paddingTop:150},children:[r.jsx("div",{style:{fontSize:80,marginBottom:24},children:"✅"}),r.jsx("h1",{children:"สั่งซื้อสำเร็จ!"}),r.jsxs("p",{className:"text-secondary",children:["หมายเลขคำสั่งซื้อ: ",r.jsx("strong",{style:{color:"var(--accent-primary)"},children:x.id})]}),r.jsx("p",{className:"text-secondary",children:"ขอบคุณที่ใช้บริการ 3C Gadget Hub"}),r.jsxs("div",{style:{marginTop:32,display:"flex",gap:16,justifyContent:"center"},children:[r.jsx(ae,{to:"/profile",className:"btn btn-primary",children:"ดูคำสั่งซื้อ"}),r.jsx(ae,{to:"/",className:"btn btn-secondary",children:"กลับหน้าหลัก"})]})]})}):r.jsx("div",{className:"checkout-page page",children:r.jsxs("div",{className:"container",style:{paddingTop:"calc(var(--header-height) + 24px)",paddingBottom:48},children:[r.jsx("h1",{style:{marginBottom:8},children:"💳 ชำระเงิน"}),r.jsx("p",{className:"text-secondary",style:{marginBottom:32},children:"กรุณากรอกข้อมูลการจัดส่งและชำระเงิน"}),r.jsx("div",{style:{display:"flex",gap:16,marginBottom:32},children:[{n:1,l:"ที่อยู่"},{n:2,l:"ชำระเงิน"},{n:3,l:"ยืนยัน"}].map(H=>r.jsxs("div",{style:{flex:1,padding:16,background:d>=H.n?"rgba(0,212,255,0.1)":"var(--bg-card)",border:`1px solid ${d>=H.n?"var(--accent-primary)":"var(--border-subtle)"}`,borderRadius:12,textAlign:"center"},children:[r.jsx("div",{style:{width:32,height:32,margin:"0 auto 8px",background:d>=H.n?"var(--accent-gradient)":"var(--bg-glass)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:600,color:d>=H.n?"var(--bg-primary)":"var(--text-muted)"},children:H.n}),r.jsx("span",{style:{color:d>=H.n?"var(--text-primary)":"var(--text-muted)"},children:H.l})]},H.n))}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 380px",gap:32,alignItems:"start"},children:[r.jsxs("div",{style:{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:16,padding:24},children:[d===1&&r.jsxs(r.Fragment,{children:[r.jsx("h3",{style:{marginBottom:20},children:"📍 ที่อยู่จัดส่ง"}),r.jsxs("div",{className:"input-group",style:{marginBottom:16},children:[r.jsx("label",{children:"ชื่อผู้รับ"}),r.jsx("input",{className:"input",value:p.name,onChange:H=>h({...p,name:H.target.value}),required:!0})]}),r.jsxs("div",{className:"input-group",style:{marginBottom:16},children:[r.jsx("label",{children:"เบอร์โทร"}),r.jsx("input",{className:"input",value:p.phone,onChange:H=>h({...p,phone:H.target.value}),required:!0})]}),r.jsxs("div",{className:"input-group",style:{marginBottom:16},children:[r.jsx("label",{children:"ที่อยู่"}),r.jsx("textarea",{className:"input",rows:3,value:p.address,onChange:H=>h({...p,address:H.target.value}),required:!0})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16},children:[r.jsxs("div",{className:"input-group",children:[r.jsx("label",{children:"จังหวัด"}),r.jsx("input",{className:"input",value:p.province,onChange:H=>h({...p,province:H.target.value}),required:!0})]}),r.jsxs("div",{className:"input-group",children:[r.jsx("label",{children:"รหัสไปรษณีย์"}),r.jsx("input",{className:"input",value:p.postal,onChange:H=>h({...p,postal:H.target.value}),required:!0})]})]}),r.jsx("button",{className:"btn btn-primary",style:{width:"100%"},onClick:()=>s(2),disabled:!p.name||!p.phone||!p.address,children:"ถัดไป"})]}),d===2&&r.jsxs(r.Fragment,{children:[r.jsx("h3",{style:{marginBottom:20},children:"💳 วิธีชำระเงิน"}),[{v:"credit",l:"💳 บัตรเครดิต/เดบิต"},{v:"bank",l:"🏦 โอนเงิน"},{v:"cod",l:"📦 เก็บเงินปลายทาง (+฿30)"}].map(H=>r.jsxs("label",{style:{display:"flex",alignItems:"center",gap:12,padding:16,background:E===H.v?"rgba(0,212,255,0.1)":"var(--bg-glass)",border:`1px solid ${E===H.v?"var(--accent-primary)":"var(--border-subtle)"}`,borderRadius:12,marginBottom:12,cursor:"pointer"},children:[r.jsx("input",{type:"radio",name:"payment",checked:E===H.v,onChange:()=>j(H.v)}),r.jsx("span",{children:H.l})]},H.v)),E==="credit"&&r.jsxs("div",{style:{padding:16,background:"var(--bg-glass)",borderRadius:12,marginBottom:16},children:[r.jsxs("div",{className:"input-group",style:{marginBottom:12},children:[r.jsx("label",{children:"หมายเลขบัตร"}),r.jsx("input",{className:"input",placeholder:"1234 5678 9012 3456"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12},children:[r.jsxs("div",{className:"input-group",children:[r.jsx("label",{children:"หมดอายุ"}),r.jsx("input",{className:"input",placeholder:"MM/YY"})]}),r.jsxs("div",{className:"input-group",children:[r.jsx("label",{children:"CVV"}),r.jsx("input",{className:"input",placeholder:"123"})]})]})]}),r.jsxs("div",{style:{display:"flex",gap:12},children:[r.jsx("button",{className:"btn btn-secondary",onClick:()=>s(1),children:"ย้อนกลับ"}),r.jsx("button",{className:"btn btn-primary",style:{flex:1},onClick:()=>s(3),children:"ถัดไป"})]})]}),d===3&&r.jsxs(r.Fragment,{children:[r.jsx("h3",{style:{marginBottom:20},children:"✅ ยืนยันคำสั่งซื้อ"}),r.jsxs("div",{style:{padding:16,background:"var(--bg-glass)",borderRadius:12,marginBottom:16},children:[r.jsx("h4",{style:{marginBottom:12},children:"📍 ที่อยู่จัดส่ง"}),r.jsxs("p",{children:[p.name," | ",p.phone]}),r.jsxs("p",{className:"text-secondary",children:[p.address,", ",p.province," ",p.postal]})]}),r.jsxs("div",{style:{padding:16,background:"var(--bg-glass)",borderRadius:12,marginBottom:16},children:[r.jsx("h4",{style:{marginBottom:12},children:"💳 การชำระเงิน"}),r.jsx("p",{children:E==="credit"?"บัตรเครดิต/เดบิต":E==="bank"?"โอนเงินธนาคาร":"เก็บเงินปลายทาง"})]}),r.jsxs("div",{style:{display:"flex",gap:12},children:[r.jsx("button",{className:"btn btn-secondary",onClick:()=>s(2),children:"ย้อนกลับ"}),r.jsx("button",{className:"btn btn-primary",style:{flex:1},onClick:Z,disabled:m,children:m?"กำลังดำเนินการ...":"ยืนยันคำสั่งซื้อ"})]})]})]}),r.jsxs("div",{style:{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:16,padding:24,position:"sticky",top:"calc(var(--header-height) + 24px)"},children:[r.jsx("h3",{style:{marginBottom:16},children:"สรุปคำสั่งซื้อ"}),c.map(H=>r.jsxs("div",{style:{display:"flex",gap:12,marginBottom:12,paddingBottom:12,borderBottom:"1px solid var(--border-subtle)"},children:[r.jsx("div",{style:{width:60,height:60,background:"var(--bg-tertiary)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx("img",{src:H.image,alt:"",style:{maxWidth:"80%",maxHeight:"80%"}})}),r.jsxs("div",{style:{flex:1},children:[r.jsx("p",{style:{fontSize:14,marginBottom:4},children:H.name}),r.jsxs("p",{className:"text-muted",style:{fontSize:12},children:["x",H.quantity]})]}),r.jsx("span",{style:{fontWeight:600,color:"var(--accent-primary)"},children:Ge(H.price*H.quantity)})]},H.id)),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:8},children:[r.jsx("span",{className:"text-secondary",children:"ยอดรวมสินค้า"}),r.jsx("span",{children:Ge(q)})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:16},children:[r.jsx("span",{className:"text-secondary",children:"ค่าจัดส่ง"}),r.jsx("span",{style:{color:G===0?"var(--success)":""},children:G===0?"ฟรี":Ge(G)})]}),r.jsxs("div",{style:{borderTop:"1px solid var(--border-subtle)",paddingTop:16,display:"flex",justifyContent:"space-between",fontSize:18,fontWeight:700},children:[r.jsx("span",{children:"ยอดชำระ"}),r.jsx("span",{style:{color:"var(--accent-primary)"},children:Ge(L)})]})]})]})]})})}function ly(){const[c,o]=N.useState(!0),[d,s]=N.useState({name:"",email:"",password:"",confirmPassword:"",phone:""}),[m,g]=N.useState(""),x=La(),T=Xt.getCurrentUser(),p=h=>{if(h.preventDefault(),c){const E=Xt.login(d.email,d.password);E.success?x("/profile"):g(E.error)}else{if(d.password!==d.confirmPassword){g("รหัสผ่านไม่ตรงกัน");return}const E=Xt.register({name:d.name,email:d.email,password:d.password,phone:d.phone});E.success?x("/profile"):g(E.error)}};return T?r.jsx("div",{className:"auth-page page",children:r.jsxs("div",{className:"container text-center",style:{paddingTop:"150px"},children:[r.jsx("div",{style:{width:80,height:80,margin:"0 auto 20px",background:"var(--accent-gradient)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2rem",color:"var(--bg-primary)"},children:T.name?.charAt(0)||"U"}),r.jsxs("h2",{children:["สวัสดี, ",T.name]}),r.jsx("p",{className:"text-secondary",children:T.email}),r.jsxs("div",{style:{marginTop:20,display:"flex",flexDirection:"column",gap:10,maxWidth:300,margin:"20px auto"},children:[r.jsx(ae,{to:"/profile",className:"btn btn-primary",children:"ไปยังโปรไฟล์"}),r.jsx("button",{className:"btn btn-secondary",onClick:()=>{Xt.logout(),x("/")},children:"ออกจากระบบ"})]})]})}):r.jsx("div",{className:"auth-page page",children:r.jsx("div",{className:"container",style:{paddingTop:"100px",maxWidth:500},children:r.jsxs("div",{style:{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:16,overflow:"hidden"},children:[r.jsxs("div",{style:{display:"flex",borderBottom:"1px solid var(--border-subtle)"},children:[r.jsx("button",{onClick:()=>o(!0),style:{flex:1,padding:16,background:"none",color:c?"var(--accent-primary)":"var(--text-secondary)",fontWeight:500,borderBottom:c?"2px solid var(--accent-primary)":"none"},children:"เข้าสู่ระบบ"}),r.jsx("button",{onClick:()=>o(!1),style:{flex:1,padding:16,background:"none",color:c?"var(--text-secondary)":"var(--accent-primary)",fontWeight:500,borderBottom:c?"none":"2px solid var(--accent-primary)"},children:"สมัครสมาชิก"})]}),r.jsxs("form",{onSubmit:p,style:{padding:24},children:[r.jsx("h2",{style:{marginBottom:8},children:c?"ยินดีต้อนรับกลับ":"สร้างบัญชีใหม่"}),r.jsx("p",{className:"text-secondary",style:{marginBottom:24},children:c?"เข้าสู่ระบบเพื่อดำเนินการต่อ":"สมัครสมาชิกเพื่อรับสิทธิพิเศษ"}),m&&r.jsxs("div",{style:{padding:12,background:"rgba(255,68,102,0.1)",border:"1px solid var(--error)",borderRadius:8,color:"var(--error)",marginBottom:16},children:["⚠️ ",m]}),!c&&r.jsxs("div",{className:"input-group",style:{marginBottom:16},children:[r.jsx("label",{children:"ชื่อ-นามสกุล"}),r.jsx("input",{type:"text",className:"input",value:d.name,onChange:h=>s({...d,name:h.target.value}),required:!0})]}),r.jsxs("div",{className:"input-group",style:{marginBottom:16},children:[r.jsx("label",{children:"อีเมล"}),r.jsx("input",{type:"email",className:"input",value:d.email,onChange:h=>s({...d,email:h.target.value}),required:!0})]}),!c&&r.jsxs("div",{className:"input-group",style:{marginBottom:16},children:[r.jsx("label",{children:"เบอร์โทร"}),r.jsx("input",{type:"tel",className:"input",value:d.phone,onChange:h=>s({...d,phone:h.target.value})})]}),r.jsxs("div",{className:"input-group",style:{marginBottom:16},children:[r.jsx("label",{children:"รหัสผ่าน"}),r.jsx("input",{type:"password",className:"input",value:d.password,onChange:h=>s({...d,password:h.target.value}),required:!0,minLength:6})]}),!c&&r.jsxs("div",{className:"input-group",style:{marginBottom:16},children:[r.jsx("label",{children:"ยืนยันรหัสผ่าน"}),r.jsx("input",{type:"password",className:"input",value:d.confirmPassword,onChange:h=>s({...d,confirmPassword:h.target.value}),required:!0})]}),r.jsx("button",{type:"submit",className:"btn btn-primary btn-lg",style:{width:"100%"},children:c?"เข้าสู่ระบบ":"สมัครสมาชิก"})]}),r.jsx("div",{style:{padding:16,borderTop:"1px solid var(--border-subtle)",textAlign:"center"},children:r.jsx(ae,{to:"/admin",style:{fontSize:14,color:"var(--text-muted)"},children:"เข้าสู่ระบบสำหรับ Admin →"})})]})})})}function ny(){const[c,o]=N.useState(null),[d,s]=N.useState([]),[m,g]=N.useState("orders"),[x,T]=N.useState(!1),[p,h]=N.useState({}),E=La();N.useEffect(()=>{const _=Xt.getCurrentUser();if(!_){E("/auth");return}o(_),h(_),s(da.getByUser(_.id))},[]);const j=()=>{Xt.updateProfile(p),o(p),T(!1)},B=()=>{Xt.logout(),E("/")};return c?r.jsx("div",{className:"profile-page page",children:r.jsx("div",{className:"container",style:{paddingTop:"calc(var(--header-height) + 24px)",paddingBottom:48},children:r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"280px 1fr",gap:32},children:[r.jsxs("div",{children:[r.jsxs("div",{style:{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:16,padding:24,textAlign:"center",marginBottom:16},children:[r.jsx("div",{style:{width:80,height:80,margin:"0 auto 16px",background:"var(--accent-gradient)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2rem",color:"var(--bg-primary)"},children:c.name?.charAt(0)||"U"}),r.jsx("h3",{children:c.name}),r.jsx("p",{className:"text-secondary",style:{fontSize:14},children:c.email})]}),r.jsxs("div",{style:{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:16,overflow:"hidden"},children:[[{k:"orders",l:"📦 คำสั่งซื้อ"},{k:"profile",l:"👤 ข้อมูลส่วนตัว"},{k:"address",l:"📍 ที่อยู่"}].map(_=>r.jsx("button",{onClick:()=>g(_.k),style:{display:"block",width:"100%",padding:16,textAlign:"left",background:m===_.k?"rgba(0,212,255,0.1)":"transparent",color:m===_.k?"var(--accent-primary)":"var(--text-secondary)",borderBottom:"1px solid var(--border-subtle)"},children:_.l},_.k)),r.jsx("button",{onClick:B,style:{display:"block",width:"100%",padding:16,textAlign:"left",color:"var(--error)"},children:"🚪 ออกจากระบบ"})]})]}),r.jsxs("div",{children:[m==="orders"&&r.jsxs("div",{children:[r.jsx("h2",{style:{marginBottom:24},children:"📦 ประวัติคำสั่งซื้อ"}),d.length===0?r.jsxs("div",{style:{textAlign:"center",padding:48,background:"var(--bg-card)",borderRadius:16},children:[r.jsx("p",{style:{fontSize:48,marginBottom:16},children:"🛒"}),r.jsx("p",{className:"text-secondary",children:"ยังไม่มีคำสั่งซื้อ"}),r.jsx(ae,{to:"/products",className:"btn btn-primary",style:{marginTop:16},children:"เลือกซื้อสินค้า"})]}):d.map(_=>r.jsxs("div",{style:{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:16,padding:20,marginBottom:16},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:16},children:[r.jsxs("div",{children:[r.jsx("span",{className:"text-muted",style:{fontSize:14},children:"คำสั่งซื้อ"}),r.jsx("br",{}),r.jsx("strong",{children:_.id})]}),r.jsxs("div",{style:{textAlign:"right"},children:[r.jsx("span",{className:"text-muted",style:{fontSize:14},children:Kl(_.createdAt)}),r.jsx("br",{}),r.jsx("span",{style:{padding:"4px 12px",borderRadius:20,fontSize:12,background:`${Qt[_.status]?.color}20`,color:Qt[_.status]?.color},children:Qt[_.status]?.label})]})]}),r.jsxs("div",{style:{display:"flex",gap:12,borderTop:"1px solid var(--border-subtle)",paddingTop:16},children:[_.items?.slice(0,3).map(q=>r.jsx("div",{style:{width:60,height:60,background:"var(--bg-tertiary)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx("img",{src:q.image,alt:"",style:{maxWidth:"80%",maxHeight:"80%"}})},q.id)),_.items?.length>3&&r.jsxs("div",{style:{width:60,height:60,background:"var(--bg-glass)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",color:"var(--text-muted)"},children:["+",_.items.length-3]}),r.jsxs("div",{style:{marginLeft:"auto",textAlign:"right"},children:[r.jsx("span",{className:"text-muted",style:{fontSize:14},children:"ยอดรวม"}),r.jsx("br",{}),r.jsx("strong",{style:{color:"var(--accent-primary)",fontSize:18},children:Ge(_.total)})]})]})]},_.id))]}),m==="profile"&&r.jsxs("div",{children:[r.jsx("h2",{style:{marginBottom:24},children:"👤 ข้อมูลส่วนตัว"}),r.jsx("div",{style:{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:16,padding:24},children:x?r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"input-group",style:{marginBottom:16},children:[r.jsx("label",{children:"ชื่อ"}),r.jsx("input",{className:"input",value:p.name||"",onChange:_=>h({...p,name:_.target.value})})]}),r.jsxs("div",{className:"input-group",style:{marginBottom:16},children:[r.jsx("label",{children:"อีเมล"}),r.jsx("input",{className:"input",value:p.email||"",disabled:!0})]}),r.jsxs("div",{className:"input-group",style:{marginBottom:16},children:[r.jsx("label",{children:"เบอร์โทร"}),r.jsx("input",{className:"input",value:p.phone||"",onChange:_=>h({...p,phone:_.target.value})})]}),r.jsxs("div",{style:{display:"flex",gap:12},children:[r.jsx("button",{className:"btn btn-secondary",onClick:()=>T(!1),children:"ยกเลิก"}),r.jsx("button",{className:"btn btn-primary",onClick:j,children:"บันทึก"})]})]}):r.jsxs(r.Fragment,{children:[[{l:"ชื่อ",v:c.name},{l:"อีเมล",v:c.email},{l:"เบอร์โทร",v:c.phone||"-"},{l:"สมัครเมื่อ",v:Kl(c.createdAt)}].map(_=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",padding:"16px 0",borderBottom:"1px solid var(--border-subtle)"},children:[r.jsx("span",{className:"text-secondary",children:_.l}),r.jsx("span",{children:_.v})]},_.l)),r.jsx("button",{className:"btn btn-outline",style:{marginTop:16},onClick:()=>T(!0),children:"แก้ไขข้อมูล"})]})})]}),m==="address"&&r.jsxs("div",{children:[r.jsx("h2",{style:{marginBottom:24},children:"📍 ที่อยู่จัดส่ง"}),r.jsxs("div",{style:{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:16,padding:24,textAlign:"center"},children:[r.jsx("p",{style:{fontSize:48,marginBottom:16},children:"📍"}),r.jsx("p",{className:"text-secondary",children:"ยังไม่มีที่อยู่บันทึกไว้"}),r.jsx("button",{className:"btn btn-primary",style:{marginTop:16},children:"เพิ่มที่อยู่"})]})]})]})]})})}):null}function iy(){const[c,o]=N.useState(""),[d,s]=N.useState(""),[m,g]=N.useState(""),x=La();N.useEffect(()=>{Vl.getCurrentAdmin()&&x("/admin/dashboard")},[]);const T=p=>{p.preventDefault();const h=Vl.login(c,d);h.success?x("/admin/dashboard"):g(h.error)};return r.jsx("div",{style:{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--bg-primary)"},children:r.jsxs("div",{style:{width:400,background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:16,padding:32},children:[r.jsxs("div",{style:{textAlign:"center",marginBottom:24},children:[r.jsx("span",{style:{fontSize:48},children:"🔐"}),r.jsx("h2",{style:{marginTop:16},children:"Admin Panel"}),r.jsx("p",{className:"text-secondary",children:"MEOW TECH"})]}),m&&r.jsx("div",{style:{padding:12,background:"rgba(255,68,102,0.1)",border:"1px solid var(--error)",borderRadius:8,color:"var(--error)",marginBottom:16},children:m}),r.jsxs("form",{onSubmit:T,children:[r.jsxs("div",{className:"input-group",style:{marginBottom:16},children:[r.jsx("label",{children:"ชื่อผู้ใช้"}),r.jsx("input",{className:"input",value:c,onChange:p=>o(p.target.value),placeholder:"admin",required:!0})]}),r.jsxs("div",{className:"input-group",style:{marginBottom:16},children:[r.jsx("label",{children:"รหัสผ่าน"}),r.jsx("input",{type:"password",className:"input",value:d,onChange:p=>s(p.target.value),placeholder:"admin123",required:!0})]}),r.jsx("button",{type:"submit",className:"btn btn-primary",style:{width:"100%"},children:"เข้าสู่ระบบ"})]}),r.jsx("p",{style:{textAlign:"center",marginTop:16,fontSize:12,color:"var(--text-muted)"},children:"Default: admin / admin123"}),r.jsx(ae,{to:"/",style:{display:"block",textAlign:"center",marginTop:16,color:"var(--text-muted)",fontSize:14},children:"← กลับหน้าเว็บไซต์"})]})})}function ry(){const c=La(),o=kt(),d=Vl.getCurrentAdmin();if(N.useEffect(()=>{d||c("/admin")},[d]),!d)return null;const s=[{path:"/admin/dashboard",icon:"📊",label:"Dashboard"},{path:"/admin/products",icon:"📦",label:"สินค้า"},{path:"/admin/orders",icon:"🛒",label:"คำสั่งซื้อ"},{path:"/admin/users",icon:"👥",label:"ผู้ใช้"}];return r.jsxs("div",{style:{display:"flex",minHeight:"100vh"},children:[r.jsxs("aside",{style:{width:240,background:"var(--bg-secondary)",borderRight:"1px solid var(--border-subtle)",padding:16},children:[r.jsxs("div",{style:{textAlign:"center",padding:"16px 0",marginBottom:16,borderBottom:"1px solid var(--border-subtle)"},children:[r.jsx("span",{style:{fontSize:24},children:"⚡"}),r.jsx("h3",{style:{fontSize:16},children:"Admin Panel"})]}),s.map(m=>r.jsxs(ae,{to:m.path,style:{display:"flex",alignItems:"center",gap:12,padding:"12px 16px",borderRadius:8,marginBottom:4,background:o.pathname===m.path?"rgba(0,212,255,0.1)":"transparent",color:o.pathname===m.path?"var(--accent-primary)":"var(--text-secondary)"},children:[r.jsx("span",{children:m.icon}),m.label]},m.path)),r.jsx("button",{onClick:()=>{Vl.logout(),c("/admin")},style:{display:"flex",alignItems:"center",gap:12,padding:"12px 16px",width:"100%",color:"var(--error)",marginTop:16},children:"🚪 ออกจากระบบ"})]}),r.jsx("main",{style:{flex:1,padding:24,overflow:"auto"},children:r.jsx(fv,{})})]})}function cy(){const c=da.getAll(),o=Vl.getAllUsers(),d=[{icon:"📦",label:"สินค้าทั้งหมด",value:Ga.length,color:"#00d4ff"},{icon:"🛒",label:"คำสั่งซื้อ",value:c.length,color:"#00ff88"},{icon:"👥",label:"ผู้ใช้งาน",value:o.length,color:"#ffaa00"},{icon:"💰",label:"ยอดขายรวม",value:Ge(c.reduce((s,m)=>s+(m.total||0),0)),color:"#ff4466"}];return r.jsxs("div",{children:[r.jsx("h1",{style:{marginBottom:24},children:"📊 Dashboard"}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:32},children:d.map(s=>r.jsxs("div",{style:{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:12,padding:20},children:[r.jsx("span",{style:{fontSize:32},children:s.icon}),r.jsx("p",{className:"text-secondary",style:{marginTop:8},children:s.label}),r.jsx("p",{style:{fontSize:24,fontWeight:700,color:s.color},children:s.value})]},s.label))}),r.jsx("h3",{style:{marginBottom:16},children:"คำสั่งซื้อล่าสุด"}),r.jsx("div",{style:{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:12,overflow:"hidden"},children:r.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[r.jsx("thead",{children:r.jsxs("tr",{style:{background:"var(--bg-tertiary)"},children:[r.jsx("th",{style:{padding:12,textAlign:"left"},children:"Order ID"}),r.jsx("th",{style:{padding:12,textAlign:"left"},children:"วันที่"}),r.jsx("th",{style:{padding:12,textAlign:"left"},children:"สถานะ"}),r.jsx("th",{style:{padding:12,textAlign:"right"},children:"ยอดรวม"})]})}),r.jsxs("tbody",{children:[c.slice(0,5).map(s=>r.jsxs("tr",{style:{borderTop:"1px solid var(--border-subtle)"},children:[r.jsx("td",{style:{padding:12},children:s.id}),r.jsx("td",{style:{padding:12},children:Kl(s.createdAt)}),r.jsx("td",{style:{padding:12},children:r.jsx("span",{style:{padding:"4px 12px",borderRadius:20,fontSize:12,background:`${Qt[s.status]?.color}20`,color:Qt[s.status]?.color},children:Qt[s.status]?.label})}),r.jsx("td",{style:{padding:12,textAlign:"right",fontWeight:600},children:Ge(s.total)})]},s.id)),c.length===0&&r.jsx("tr",{children:r.jsx("td",{colSpan:4,style:{padding:32,textAlign:"center",color:"var(--text-muted)"},children:"ยังไม่มีคำสั่งซื้อ"})})]})]})})]})}function uy(){return r.jsxs("div",{children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24},children:[r.jsx("h1",{children:"📦 จัดการสินค้า"}),r.jsx("button",{className:"btn btn-primary",children:"+ เพิ่มสินค้า"})]}),r.jsx("div",{style:{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:12,overflow:"hidden"},children:r.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[r.jsx("thead",{children:r.jsxs("tr",{style:{background:"var(--bg-tertiary)"},children:[r.jsx("th",{style:{padding:12,textAlign:"left"},children:"สินค้า"}),r.jsx("th",{style:{padding:12,textAlign:"left"},children:"หมวดหมู่"}),r.jsx("th",{style:{padding:12,textAlign:"right"},children:"ราคา"}),r.jsx("th",{style:{padding:12,textAlign:"center"},children:"สต็อก"}),r.jsx("th",{style:{padding:12,textAlign:"center"},children:"จัดการ"})]})}),r.jsx("tbody",{children:Ga.map(c=>r.jsxs("tr",{style:{borderTop:"1px solid var(--border-subtle)"},children:[r.jsx("td",{style:{padding:12},children:r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[r.jsx("div",{style:{width:50,height:50,background:"var(--bg-tertiary)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx("img",{src:c.image,alt:"",style:{maxWidth:"80%",maxHeight:"80%"}})}),r.jsx("span",{children:c.name})]})}),r.jsx("td",{style:{padding:12},children:r.jsx("span",{className:"tag",children:c.category})}),r.jsx("td",{style:{padding:12,textAlign:"right",fontWeight:600,color:"var(--accent-primary)"},children:Ge(c.price)}),r.jsx("td",{style:{padding:12,textAlign:"center"},children:r.jsx("span",{style:{color:c.stock<10?"var(--warning)":"var(--success)"},children:c.stock})}),r.jsx("td",{style:{padding:12,textAlign:"center"},children:r.jsx("button",{className:"btn btn-sm btn-secondary",children:"แก้ไข"})})]},c.id))})]})})]})}function sy(){const[c,o]=N.useState(da.getAll()),d=(s,m)=>{da.updateStatus(s,m),o(da.getAll())};return r.jsxs("div",{children:[r.jsx("h1",{style:{marginBottom:24},children:"🛒 จัดการคำสั่งซื้อ"}),r.jsx("div",{style:{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:12,overflow:"hidden"},children:r.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[r.jsx("thead",{children:r.jsxs("tr",{style:{background:"var(--bg-tertiary)"},children:[r.jsx("th",{style:{padding:12,textAlign:"left"},children:"Order ID"}),r.jsx("th",{style:{padding:12,textAlign:"left"},children:"ลูกค้า"}),r.jsx("th",{style:{padding:12,textAlign:"left"},children:"วันที่"}),r.jsx("th",{style:{padding:12,textAlign:"right"},children:"ยอดรวม"}),r.jsx("th",{style:{padding:12,textAlign:"center"},children:"สถานะ"}),r.jsx("th",{style:{padding:12,textAlign:"center"},children:"อัพเดต"})]})}),r.jsxs("tbody",{children:[c.map(s=>r.jsxs("tr",{style:{borderTop:"1px solid var(--border-subtle)"},children:[r.jsx("td",{style:{padding:12},children:r.jsx("strong",{children:s.id})}),r.jsx("td",{style:{padding:12},children:s.shipping?.name||"N/A"}),r.jsx("td",{style:{padding:12},children:Kl(s.createdAt)}),r.jsx("td",{style:{padding:12,textAlign:"right",fontWeight:600},children:Ge(s.total)}),r.jsx("td",{style:{padding:12,textAlign:"center"},children:r.jsx("span",{style:{padding:"4px 12px",borderRadius:20,fontSize:12,background:`${Qt[s.status]?.color}20`,color:Qt[s.status]?.color},children:Qt[s.status]?.label})}),r.jsx("td",{style:{padding:12,textAlign:"center"},children:r.jsx("select",{value:s.status,onChange:m=>d(s.id,m.target.value),style:{padding:8,background:"var(--bg-glass)",border:"1px solid var(--border-subtle)",borderRadius:8,color:"var(--text-primary)"},children:Object.entries(Qt).map(([m,g])=>r.jsx("option",{value:m,children:g.label},m))})})]},s.id)),c.length===0&&r.jsx("tr",{children:r.jsx("td",{colSpan:6,style:{padding:32,textAlign:"center",color:"var(--text-muted)"},children:"ยังไม่มีคำสั่งซื้อ"})})]})]})})]})}function oy(){const c=Vl.getAllUsers();return r.jsxs("div",{children:[r.jsx("h1",{style:{marginBottom:24},children:"👥 จัดการผู้ใช้งาน"}),r.jsx("div",{style:{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:12,overflow:"hidden"},children:r.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[r.jsx("thead",{children:r.jsxs("tr",{style:{background:"var(--bg-tertiary)"},children:[r.jsx("th",{style:{padding:12,textAlign:"left"},children:"ผู้ใช้"}),r.jsx("th",{style:{padding:12,textAlign:"left"},children:"อีเมล"}),r.jsx("th",{style:{padding:12,textAlign:"left"},children:"เบอร์โทร"}),r.jsx("th",{style:{padding:12,textAlign:"left"},children:"สมัครเมื่อ"})]})}),r.jsxs("tbody",{children:[c.map(o=>r.jsxs("tr",{style:{borderTop:"1px solid var(--border-subtle)"},children:[r.jsx("td",{style:{padding:12},children:r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[r.jsx("div",{style:{width:40,height:40,background:"var(--accent-gradient)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--bg-primary)",fontWeight:600},children:o.name?.charAt(0)||"U"}),r.jsx("span",{children:o.name})]})}),r.jsx("td",{style:{padding:12},children:o.email}),r.jsx("td",{style:{padding:12},children:o.phone||"-"}),r.jsx("td",{style:{padding:12},children:Kl(o.createdAt)})]},o.id)),c.length===0&&r.jsx("tr",{children:r.jsx("td",{colSpan:4,style:{padding:32,textAlign:"center",color:"var(--text-muted)"},children:"ยังไม่มีผู้ใช้งาน"})})]})]})})]})}function qa({children:c}){return r.jsxs(r.Fragment,{children:[r.jsx($v,{}),c,r.jsx(Fv,{})]})}function dy(){return r.jsx(qv,{children:r.jsxs(hv,{children:[r.jsx(at,{path:"/",element:r.jsx(qa,{children:r.jsx(Iv,{})})}),r.jsx(at,{path:"/products",element:r.jsx(qa,{children:r.jsx(Nm,{})})}),r.jsx(at,{path:"/products/:category",element:r.jsx(qa,{children:r.jsx(Nm,{})})}),r.jsx(at,{path:"/product/:id",element:r.jsx(qa,{children:r.jsx(ey,{})})}),r.jsx(at,{path:"/cart",element:r.jsx(qa,{children:r.jsx(ty,{})})}),r.jsx(at,{path:"/checkout",element:r.jsx(qa,{children:r.jsx(ay,{})})}),r.jsx(at,{path:"/auth",element:r.jsx(qa,{children:r.jsx(ly,{})})}),r.jsx(at,{path:"/profile",element:r.jsx(qa,{children:r.jsx(ny,{})})}),r.jsx(at,{path:"/admin",element:r.jsx(iy,{})}),r.jsxs(at,{path:"/admin",element:r.jsx(ry,{}),children:[r.jsx(at,{path:"dashboard",element:r.jsx(cy,{})}),r.jsx(at,{path:"products",element:r.jsx(uy,{})}),r.jsx(at,{path:"orders",element:r.jsx(sy,{})}),r.jsx(at,{path:"users",element:r.jsx(oy,{})})]})]})})}bg.createRoot(document.getElementById("root")).render(r.jsx(N.StrictMode,{children:r.jsx(dy,{})}));
