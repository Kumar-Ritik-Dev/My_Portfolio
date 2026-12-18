var eE=Object.defineProperty;var tE=(n,e,t)=>e in n?eE(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ge=(n,e,t)=>tE(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();var Qd={exports:{}},Ea={},Jd={exports:{}},yt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p0;function nE(){if(p0)return yt;p0=1;var n=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),v=Symbol.iterator;function g(F){return F===null||typeof F!="object"?null:(F=v&&F[v]||F["@@iterator"],typeof F=="function"?F:null)}var _={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,w={};function y(F,Q,Ce){this.props=F,this.context=Q,this.refs=w,this.updater=Ce||_}y.prototype.isReactComponent={},y.prototype.setState=function(F,Q){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,Q,"setState")},y.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function S(){}S.prototype=y.prototype;function R(F,Q,Ce){this.props=F,this.context=Q,this.refs=w,this.updater=Ce||_}var D=R.prototype=new S;D.constructor=R,M(D,y.prototype),D.isPureReactComponent=!0;var C=Array.isArray,L=Object.prototype.hasOwnProperty,N={current:null},E={key:!0,ref:!0,__self:!0,__source:!0};function P(F,Q,Ce){var ne,ge={},xe=null,Fe=null;if(Q!=null)for(ne in Q.ref!==void 0&&(Fe=Q.ref),Q.key!==void 0&&(xe=""+Q.key),Q)L.call(Q,ne)&&!E.hasOwnProperty(ne)&&(ge[ne]=Q[ne]);var ve=arguments.length-2;if(ve===1)ge.children=Ce;else if(1<ve){for(var ze=Array(ve),St=0;St<ve;St++)ze[St]=arguments[St+2];ge.children=ze}if(F&&F.defaultProps)for(ne in ve=F.defaultProps,ve)ge[ne]===void 0&&(ge[ne]=ve[ne]);return{$$typeof:n,type:F,key:xe,ref:Fe,props:ge,_owner:N.current}}function q(F,Q){return{$$typeof:n,type:F.type,key:Q,ref:F.ref,props:F.props,_owner:F._owner}}function B(F){return typeof F=="object"&&F!==null&&F.$$typeof===n}function W(F){var Q={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Ce){return Q[Ce]})}var ie=/\/+/g;function ce(F,Q){return typeof F=="object"&&F!==null&&F.key!=null?W(""+F.key):Q.toString(36)}function V(F,Q,Ce,ne,ge){var xe=typeof F;(xe==="undefined"||xe==="boolean")&&(F=null);var Fe=!1;if(F===null)Fe=!0;else switch(xe){case"string":case"number":Fe=!0;break;case"object":switch(F.$$typeof){case n:case e:Fe=!0}}if(Fe)return Fe=F,ge=ge(Fe),F=ne===""?"."+ce(Fe,0):ne,C(ge)?(Ce="",F!=null&&(Ce=F.replace(ie,"$&/")+"/"),V(ge,Q,Ce,"",function(St){return St})):ge!=null&&(B(ge)&&(ge=q(ge,Ce+(!ge.key||Fe&&Fe.key===ge.key?"":(""+ge.key).replace(ie,"$&/")+"/")+F)),Q.push(ge)),1;if(Fe=0,ne=ne===""?".":ne+":",C(F))for(var ve=0;ve<F.length;ve++){xe=F[ve];var ze=ne+ce(xe,ve);Fe+=V(xe,Q,Ce,ze,ge)}else if(ze=g(F),typeof ze=="function")for(F=ze.call(F),ve=0;!(xe=F.next()).done;)xe=xe.value,ze=ne+ce(xe,ve++),Fe+=V(xe,Q,Ce,ze,ge);else if(xe==="object")throw Q=String(F),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.");return Fe}function oe(F,Q,Ce){if(F==null)return F;var ne=[],ge=0;return V(F,ne,"","",function(xe){return Q.call(Ce,xe,ge++)}),ne}function de(F){if(F._status===-1){var Q=F._result;Q=Q(),Q.then(function(Ce){(F._status===0||F._status===-1)&&(F._status=1,F._result=Ce)},function(Ce){(F._status===0||F._status===-1)&&(F._status=2,F._result=Ce)}),F._status===-1&&(F._status=0,F._result=Q)}if(F._status===1)return F._result.default;throw F._result}var X={current:null},$={transition:null},Y={ReactCurrentDispatcher:X,ReactCurrentBatchConfig:$,ReactCurrentOwner:N};function K(){throw Error("act(...) is not supported in production builds of React.")}return yt.Children={map:oe,forEach:function(F,Q,Ce){oe(F,function(){Q.apply(this,arguments)},Ce)},count:function(F){var Q=0;return oe(F,function(){Q++}),Q},toArray:function(F){return oe(F,function(Q){return Q})||[]},only:function(F){if(!B(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},yt.Component=y,yt.Fragment=t,yt.Profiler=o,yt.PureComponent=R,yt.StrictMode=r,yt.Suspense=f,yt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y,yt.act=K,yt.cloneElement=function(F,Q,Ce){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var ne=M({},F.props),ge=F.key,xe=F.ref,Fe=F._owner;if(Q!=null){if(Q.ref!==void 0&&(xe=Q.ref,Fe=N.current),Q.key!==void 0&&(ge=""+Q.key),F.type&&F.type.defaultProps)var ve=F.type.defaultProps;for(ze in Q)L.call(Q,ze)&&!E.hasOwnProperty(ze)&&(ne[ze]=Q[ze]===void 0&&ve!==void 0?ve[ze]:Q[ze])}var ze=arguments.length-2;if(ze===1)ne.children=Ce;else if(1<ze){ve=Array(ze);for(var St=0;St<ze;St++)ve[St]=arguments[St+2];ne.children=ve}return{$$typeof:n,type:F.type,key:ge,ref:xe,props:ne,_owner:Fe}},yt.createContext=function(F){return F={$$typeof:c,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:a,_context:F},F.Consumer=F},yt.createElement=P,yt.createFactory=function(F){var Q=P.bind(null,F);return Q.type=F,Q},yt.createRef=function(){return{current:null}},yt.forwardRef=function(F){return{$$typeof:d,render:F}},yt.isValidElement=B,yt.lazy=function(F){return{$$typeof:m,_payload:{_status:-1,_result:F},_init:de}},yt.memo=function(F,Q){return{$$typeof:h,type:F,compare:Q===void 0?null:Q}},yt.startTransition=function(F){var Q=$.transition;$.transition={};try{F()}finally{$.transition=Q}},yt.unstable_act=K,yt.useCallback=function(F,Q){return X.current.useCallback(F,Q)},yt.useContext=function(F){return X.current.useContext(F)},yt.useDebugValue=function(){},yt.useDeferredValue=function(F){return X.current.useDeferredValue(F)},yt.useEffect=function(F,Q){return X.current.useEffect(F,Q)},yt.useId=function(){return X.current.useId()},yt.useImperativeHandle=function(F,Q,Ce){return X.current.useImperativeHandle(F,Q,Ce)},yt.useInsertionEffect=function(F,Q){return X.current.useInsertionEffect(F,Q)},yt.useLayoutEffect=function(F,Q){return X.current.useLayoutEffect(F,Q)},yt.useMemo=function(F,Q){return X.current.useMemo(F,Q)},yt.useReducer=function(F,Q,Ce){return X.current.useReducer(F,Q,Ce)},yt.useRef=function(F){return X.current.useRef(F)},yt.useState=function(F){return X.current.useState(F)},yt.useSyncExternalStore=function(F,Q,Ce){return X.current.useSyncExternalStore(F,Q,Ce)},yt.useTransition=function(){return X.current.useTransition()},yt.version="18.3.1",yt}var m0;function $h(){return m0||(m0=1,Jd.exports=nE()),Jd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g0;function iE(){if(g0)return Ea;g0=1;var n=$h(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function c(d,f,h){var m,v={},g=null,_=null;h!==void 0&&(g=""+h),f.key!==void 0&&(g=""+f.key),f.ref!==void 0&&(_=f.ref);for(m in f)r.call(f,m)&&!a.hasOwnProperty(m)&&(v[m]=f[m]);if(d&&d.defaultProps)for(m in f=d.defaultProps,f)v[m]===void 0&&(v[m]=f[m]);return{$$typeof:e,type:d,key:g,ref:_,props:v,_owner:o.current}}return Ea.Fragment=t,Ea.jsx=c,Ea.jsxs=c,Ea}var v0;function rE(){return v0||(v0=1,Qd.exports=iE()),Qd.exports}var k=rE(),Oe=$h(),hc={},ef={exports:{}},Zn={},tf={exports:{}},nf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x0;function sE(){return x0||(x0=1,(function(n){function e($,Y){var K=$.length;$.push(Y);e:for(;0<K;){var F=K-1>>>1,Q=$[F];if(0<o(Q,Y))$[F]=Y,$[K]=Q,K=F;else break e}}function t($){return $.length===0?null:$[0]}function r($){if($.length===0)return null;var Y=$[0],K=$.pop();if(K!==Y){$[0]=K;e:for(var F=0,Q=$.length,Ce=Q>>>1;F<Ce;){var ne=2*(F+1)-1,ge=$[ne],xe=ne+1,Fe=$[xe];if(0>o(ge,K))xe<Q&&0>o(Fe,ge)?($[F]=Fe,$[xe]=K,F=xe):($[F]=ge,$[ne]=K,F=ne);else if(xe<Q&&0>o(Fe,K))$[F]=Fe,$[xe]=K,F=xe;else break e}}return Y}function o($,Y){var K=$.sortIndex-Y.sortIndex;return K!==0?K:$.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;n.unstable_now=function(){return a.now()}}else{var c=Date,d=c.now();n.unstable_now=function(){return c.now()-d}}var f=[],h=[],m=1,v=null,g=3,_=!1,M=!1,w=!1,y=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D($){for(var Y=t(h);Y!==null;){if(Y.callback===null)r(h);else if(Y.startTime<=$)r(h),Y.sortIndex=Y.expirationTime,e(f,Y);else break;Y=t(h)}}function C($){if(w=!1,D($),!M)if(t(f)!==null)M=!0,de(L);else{var Y=t(h);Y!==null&&X(C,Y.startTime-$)}}function L($,Y){M=!1,w&&(w=!1,S(P),P=-1),_=!0;var K=g;try{for(D(Y),v=t(f);v!==null&&(!(v.expirationTime>Y)||$&&!W());){var F=v.callback;if(typeof F=="function"){v.callback=null,g=v.priorityLevel;var Q=F(v.expirationTime<=Y);Y=n.unstable_now(),typeof Q=="function"?v.callback=Q:v===t(f)&&r(f),D(Y)}else r(f);v=t(f)}if(v!==null)var Ce=!0;else{var ne=t(h);ne!==null&&X(C,ne.startTime-Y),Ce=!1}return Ce}finally{v=null,g=K,_=!1}}var N=!1,E=null,P=-1,q=5,B=-1;function W(){return!(n.unstable_now()-B<q)}function ie(){if(E!==null){var $=n.unstable_now();B=$;var Y=!0;try{Y=E(!0,$)}finally{Y?ce():(N=!1,E=null)}}else N=!1}var ce;if(typeof R=="function")ce=function(){R(ie)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,oe=V.port2;V.port1.onmessage=ie,ce=function(){oe.postMessage(null)}}else ce=function(){y(ie,0)};function de($){E=$,N||(N=!0,ce())}function X($,Y){P=y(function(){$(n.unstable_now())},Y)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function($){$.callback=null},n.unstable_continueExecution=function(){M||_||(M=!0,de(L))},n.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<$?Math.floor(1e3/$):5},n.unstable_getCurrentPriorityLevel=function(){return g},n.unstable_getFirstCallbackNode=function(){return t(f)},n.unstable_next=function($){switch(g){case 1:case 2:case 3:var Y=3;break;default:Y=g}var K=g;g=Y;try{return $()}finally{g=K}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function($,Y){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var K=g;g=$;try{return Y()}finally{g=K}},n.unstable_scheduleCallback=function($,Y,K){var F=n.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?F+K:F):K=F,$){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=K+Q,$={id:m++,callback:Y,priorityLevel:$,startTime:K,expirationTime:Q,sortIndex:-1},K>F?($.sortIndex=K,e(h,$),t(f)===null&&$===t(h)&&(w?(S(P),P=-1):w=!0,X(C,K-F))):($.sortIndex=Q,e(f,$),M||_||(M=!0,de(L))),$},n.unstable_shouldYield=W,n.unstable_wrapCallback=function($){var Y=g;return function(){var K=g;g=Y;try{return $.apply(this,arguments)}finally{g=K}}}})(nf)),nf}var _0;function oE(){return _0||(_0=1,tf.exports=sE()),tf.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y0;function aE(){if(y0)return Zn;y0=1;var n=$h(),e=oE();function t(i){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+i,l=1;l<arguments.length;l++)s+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+i+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function a(i,s){c(i,s),c(i+"Capture",s)}function c(i,s){for(o[i]=s,i=0;i<s.length;i++)r.add(s[i])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},v={};function g(i){return f.call(v,i)?!0:f.call(m,i)?!1:h.test(i)?v[i]=!0:(m[i]=!0,!1)}function _(i,s,l,u){if(l!==null&&l.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return u?!1:l!==null?!l.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function M(i,s,l,u){if(s===null||typeof s>"u"||_(i,s,l,u))return!0;if(u)return!1;if(l!==null)switch(l.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function w(i,s,l,u,p,x,T){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=u,this.attributeNamespace=p,this.mustUseProperty=l,this.propertyName=i,this.type=s,this.sanitizeURL=x,this.removeEmptyString=T}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){y[i]=new w(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var s=i[0];y[s]=new w(s,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){y[i]=new w(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){y[i]=new w(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){y[i]=new w(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){y[i]=new w(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){y[i]=new w(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){y[i]=new w(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){y[i]=new w(i,5,!1,i.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function R(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var s=i.replace(S,R);y[s]=new w(s,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var s=i.replace(S,R);y[s]=new w(s,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var s=i.replace(S,R);y[s]=new w(s,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){y[i]=new w(i,1,!1,i.toLowerCase(),null,!1,!1)}),y.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){y[i]=new w(i,1,!1,i.toLowerCase(),null,!0,!0)});function D(i,s,l,u){var p=y.hasOwnProperty(s)?y[s]:null;(p!==null?p.type!==0:u||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(M(s,l,p,u)&&(l=null),u||p===null?g(s)&&(l===null?i.removeAttribute(s):i.setAttribute(s,""+l)):p.mustUseProperty?i[p.propertyName]=l===null?p.type===3?!1:"":l:(s=p.attributeName,u=p.attributeNamespace,l===null?i.removeAttribute(s):(p=p.type,l=p===3||p===4&&l===!0?"":""+l,u?i.setAttributeNS(u,s,l):i.setAttribute(s,l))))}var C=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,L=Symbol.for("react.element"),N=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),P=Symbol.for("react.strict_mode"),q=Symbol.for("react.profiler"),B=Symbol.for("react.provider"),W=Symbol.for("react.context"),ie=Symbol.for("react.forward_ref"),ce=Symbol.for("react.suspense"),V=Symbol.for("react.suspense_list"),oe=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),X=Symbol.for("react.offscreen"),$=Symbol.iterator;function Y(i){return i===null||typeof i!="object"?null:(i=$&&i[$]||i["@@iterator"],typeof i=="function"?i:null)}var K=Object.assign,F;function Q(i){if(F===void 0)try{throw Error()}catch(l){var s=l.stack.trim().match(/\n( *(at )?)/);F=s&&s[1]||""}return`
`+F+i}var Ce=!1;function ne(i,s){if(!i||Ce)return"";Ce=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(le){var u=le}Reflect.construct(i,[],s)}else{try{s.call()}catch(le){u=le}i.call(s.prototype)}else{try{throw Error()}catch(le){u=le}i()}}catch(le){if(le&&u&&typeof le.stack=="string"){for(var p=le.stack.split(`
`),x=u.stack.split(`
`),T=p.length-1,U=x.length-1;1<=T&&0<=U&&p[T]!==x[U];)U--;for(;1<=T&&0<=U;T--,U--)if(p[T]!==x[U]){if(T!==1||U!==1)do if(T--,U--,0>U||p[T]!==x[U]){var H=`
`+p[T].replace(" at new "," at ");return i.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",i.displayName)),H}while(1<=T&&0<=U);break}}}finally{Ce=!1,Error.prepareStackTrace=l}return(i=i?i.displayName||i.name:"")?Q(i):""}function ge(i){switch(i.tag){case 5:return Q(i.type);case 16:return Q("Lazy");case 13:return Q("Suspense");case 19:return Q("SuspenseList");case 0:case 2:case 15:return i=ne(i.type,!1),i;case 11:return i=ne(i.type.render,!1),i;case 1:return i=ne(i.type,!0),i;default:return""}}function xe(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case E:return"Fragment";case N:return"Portal";case q:return"Profiler";case P:return"StrictMode";case ce:return"Suspense";case V:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case W:return(i.displayName||"Context")+".Consumer";case B:return(i._context.displayName||"Context")+".Provider";case ie:var s=i.render;return i=i.displayName,i||(i=s.displayName||s.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case oe:return s=i.displayName||null,s!==null?s:xe(i.type)||"Memo";case de:s=i._payload,i=i._init;try{return xe(i(s))}catch{}}return null}function Fe(i){var s=i.type;switch(i.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=s.render,i=i.displayName||i.name||"",s.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xe(s);case 8:return s===P?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function ve(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function ze(i){var s=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function St(i){var s=ze(i)?"checked":"value",l=Object.getOwnPropertyDescriptor(i.constructor.prototype,s),u=""+i[s];if(!i.hasOwnProperty(s)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var p=l.get,x=l.set;return Object.defineProperty(i,s,{configurable:!0,get:function(){return p.call(this)},set:function(T){u=""+T,x.call(this,T)}}),Object.defineProperty(i,s,{enumerable:l.enumerable}),{getValue:function(){return u},setValue:function(T){u=""+T},stopTracking:function(){i._valueTracker=null,delete i[s]}}}}function tt(i){i._valueTracker||(i._valueTracker=St(i))}function wt(i){if(!i)return!1;var s=i._valueTracker;if(!s)return!0;var l=s.getValue(),u="";return i&&(u=ze(i)?i.checked?"true":"false":i.value),i=u,i!==l?(s.setValue(i),!0):!1}function Ct(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function ft(i,s){var l=s.checked;return K({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??i._wrapperState.initialChecked})}function Ve(i,s){var l=s.defaultValue==null?"":s.defaultValue,u=s.checked!=null?s.checked:s.defaultChecked;l=ve(s.value!=null?s.value:l),i._wrapperState={initialChecked:u,initialValue:l,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function gt(i,s){s=s.checked,s!=null&&D(i,"checked",s,!1)}function vt(i,s){gt(i,s);var l=ve(s.value),u=s.type;if(l!=null)u==="number"?(l===0&&i.value===""||i.value!=l)&&(i.value=""+l):i.value!==""+l&&(i.value=""+l);else if(u==="submit"||u==="reset"){i.removeAttribute("value");return}s.hasOwnProperty("value")?kt(i,s.type,l):s.hasOwnProperty("defaultValue")&&kt(i,s.type,ve(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(i.defaultChecked=!!s.defaultChecked)}function Tt(i,s,l){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var u=s.type;if(!(u!=="submit"&&u!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+i._wrapperState.initialValue,l||s===i.value||(i.value=s),i.defaultValue=s}l=i.name,l!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,l!==""&&(i.name=l)}function kt(i,s,l){(s!=="number"||Ct(i.ownerDocument)!==i)&&(l==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+l&&(i.defaultValue=""+l))}var Ft=Array.isArray;function Yt(i,s,l,u){if(i=i.options,s){s={};for(var p=0;p<l.length;p++)s["$"+l[p]]=!0;for(l=0;l<i.length;l++)p=s.hasOwnProperty("$"+i[l].value),i[l].selected!==p&&(i[l].selected=p),p&&u&&(i[l].defaultSelected=!0)}else{for(l=""+ve(l),s=null,p=0;p<i.length;p++){if(i[p].value===l){i[p].selected=!0,u&&(i[p].defaultSelected=!0);return}s!==null||i[p].disabled||(s=i[p])}s!==null&&(s.selected=!0)}}function qt(i,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return K({},s,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function hn(i,s){var l=s.value;if(l==null){if(l=s.children,s=s.defaultValue,l!=null){if(s!=null)throw Error(t(92));if(Ft(l)){if(1<l.length)throw Error(t(93));l=l[0]}s=l}s==null&&(s=""),l=s}i._wrapperState={initialValue:ve(l)}}function G(i,s){var l=ve(s.value),u=ve(s.defaultValue);l!=null&&(l=""+l,l!==i.value&&(i.value=l),s.defaultValue==null&&i.defaultValue!==l&&(i.defaultValue=l)),u!=null&&(i.defaultValue=""+u)}function xt(i){var s=i.textContent;s===i._wrapperState.initialValue&&s!==""&&s!==null&&(i.value=s)}function Dt(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Vt(i,s){return i==null||i==="http://www.w3.org/1999/xhtml"?Dt(s):i==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var Ne,on=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,l,u,p){MSApp.execUnsafeLocalFunction(function(){return i(s,l,u,p)})}:i})(function(i,s){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=s;else{for(Ne=Ne||document.createElement("div"),Ne.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=Ne.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;s.firstChild;)i.appendChild(s.firstChild)}});function nt(i,s){if(s){var l=i.firstChild;if(l&&l===i.lastChild&&l.nodeType===3){l.nodeValue=s;return}}i.textContent=s}var st={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},I=["Webkit","ms","Moz","O"];Object.keys(st).forEach(function(i){I.forEach(function(s){s=s+i.charAt(0).toUpperCase()+i.substring(1),st[s]=st[i]})});function A(i,s,l){return s==null||typeof s=="boolean"||s===""?"":l||typeof s!="number"||s===0||st.hasOwnProperty(i)&&st[i]?(""+s).trim():s+"px"}function ee(i,s){i=i.style;for(var l in s)if(s.hasOwnProperty(l)){var u=l.indexOf("--")===0,p=A(l,s[l],u);l==="float"&&(l="cssFloat"),u?i.setProperty(l,p):i[l]=p}}var Me=K({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function me(i,s){if(s){if(Me[i]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function Re(i,s){if(i.indexOf("-")===-1)return typeof s.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Le=null;function fe(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var he=null,Te=null,O=null;function pe(i){if(i=la(i)){if(typeof he!="function")throw Error(t(280));var s=i.stateNode;s&&(s=bl(s),he(i.stateNode,i.type,s))}}function ue(i){Te?O?O.push(i):O=[i]:Te=i}function Pe(){if(Te){var i=Te,s=O;if(O=Te=null,pe(i),s)for(i=0;i<s.length;i++)pe(s[i])}}function we(i,s){return i(s)}function be(){}var Ze=!1;function ht(i,s,l){if(Ze)return i(s,l);Ze=!0;try{return we(i,s,l)}finally{Ze=!1,(Te!==null||O!==null)&&(be(),Pe())}}function Se(i,s){var l=i.stateNode;if(l===null)return null;var u=bl(l);if(u===null)return null;l=u[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(i=i.type,u=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!u;break e;default:i=!1}if(i)return null;if(l&&typeof l!="function")throw Error(t(231,s,typeof l));return l}var et=!1;if(d)try{var ct={};Object.defineProperty(ct,"passive",{get:function(){et=!0}}),window.addEventListener("test",ct,ct),window.removeEventListener("test",ct,ct)}catch{et=!1}function ke(i,s,l,u,p,x,T,U,H){var le=Array.prototype.slice.call(arguments,3);try{s.apply(l,le)}catch(ye){this.onError(ye)}}var At=!1,Jt=null,ti=!1,Os=null,Ho={onError:function(i){At=!0,Jt=i}};function Mu(i,s,l,u,p,x,T,U,H){At=!1,Jt=null,ke.apply(Ho,arguments)}function cl(i,s,l,u,p,x,T,U,H){if(Mu.apply(this,arguments),At){if(At){var le=Jt;At=!1,Jt=null}else throw Error(t(198));ti||(ti=!0,Os=le)}}function Oi(i){var s=i,l=i;if(i.alternate)for(;s.return;)s=s.return;else{i=s;do s=i,(s.flags&4098)!==0&&(l=s.return),i=s.return;while(i)}return s.tag===3?l:null}function ki(i){if(i.tag===13){var s=i.memoizedState;if(s===null&&(i=i.alternate,i!==null&&(s=i.memoizedState)),s!==null)return s.dehydrated}return null}function ks(i){if(Oi(i)!==i)throw Error(t(188))}function ul(i){var s=i.alternate;if(!s){if(s=Oi(i),s===null)throw Error(t(188));return s!==i?null:i}for(var l=i,u=s;;){var p=l.return;if(p===null)break;var x=p.alternate;if(x===null){if(u=p.return,u!==null){l=u;continue}break}if(p.child===x.child){for(x=p.child;x;){if(x===l)return ks(p),i;if(x===u)return ks(p),s;x=x.sibling}throw Error(t(188))}if(l.return!==u.return)l=p,u=x;else{for(var T=!1,U=p.child;U;){if(U===l){T=!0,l=p,u=x;break}if(U===u){T=!0,u=p,l=x;break}U=U.sibling}if(!T){for(U=x.child;U;){if(U===l){T=!0,l=x,u=p;break}if(U===u){T=!0,u=x,l=p;break}U=U.sibling}if(!T)throw Error(t(189))}}if(l.alternate!==u)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?i:s}function Go(i){return i=ul(i),i!==null?os(i):null}function os(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var s=os(i);if(s!==null)return s;i=i.sibling}return null}var Wo=e.unstable_scheduleCallback,Xo=e.unstable_cancelCallback,as=e.unstable_shouldYield,Eu=e.unstable_requestPaint,Kt=e.unstable_now,dl=e.unstable_getCurrentPriorityLevel,jo=e.unstable_ImmediatePriority,fl=e.unstable_UserBlockingPriority,Bs=e.unstable_NormalPriority,hl=e.unstable_LowPriority,b=e.unstable_IdlePriority,z=null,re=null;function J(i){if(re&&typeof re.onCommitFiberRoot=="function")try{re.onCommitFiberRoot(z,i,void 0,(i.current.flags&128)===128)}catch{}}var Z=Math.clz32?Math.clz32:De,Ie=Math.log,We=Math.LN2;function De(i){return i>>>=0,i===0?32:31-(Ie(i)/We|0)|0}var Ue=64,je=4194304;function ot(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function pt(i,s){var l=i.pendingLanes;if(l===0)return 0;var u=0,p=i.suspendedLanes,x=i.pingedLanes,T=l&268435455;if(T!==0){var U=T&~p;U!==0?u=ot(U):(x&=T,x!==0&&(u=ot(x)))}else T=l&~p,T!==0?u=ot(T):x!==0&&(u=ot(x));if(u===0)return 0;if(s!==0&&s!==u&&(s&p)===0&&(p=u&-u,x=s&-s,p>=x||p===16&&(x&4194240)!==0))return s;if((u&4)!==0&&(u|=l&16),s=i.entangledLanes,s!==0)for(i=i.entanglements,s&=u;0<s;)l=31-Z(s),p=1<<l,u|=i[l],s&=~p;return u}function Ye(i,s){switch(i){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _t(i,s){for(var l=i.suspendedLanes,u=i.pingedLanes,p=i.expirationTimes,x=i.pendingLanes;0<x;){var T=31-Z(x),U=1<<T,H=p[T];H===-1?((U&l)===0||(U&u)!==0)&&(p[T]=Ye(U,s)):H<=s&&(i.expiredLanes|=U),x&=~U}}function $t(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function Bt(){var i=Ue;return Ue<<=1,(Ue&4194240)===0&&(Ue=64),i}function Ut(i){for(var s=[],l=0;31>l;l++)s.push(i);return s}function an(i,s,l){i.pendingLanes|=s,s!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,s=31-Z(s),i[s]=l}function qe(i,s){var l=i.pendingLanes&~s;i.pendingLanes=s,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=s,i.mutableReadLanes&=s,i.entangledLanes&=s,s=i.entanglements;var u=i.eventTimes;for(i=i.expirationTimes;0<l;){var p=31-Z(l),x=1<<p;s[p]=0,u[p]=-1,i[p]=-1,l&=~x}}function gn(i,s){var l=i.entangledLanes|=s;for(i=i.entanglements;l;){var u=31-Z(l),p=1<<u;p&s|i[u]&s&&(i[u]|=s),l&=~p}}var Qe=0;function Bi(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var vn,wr,Ei,zi,Mt,un=!1,Dn=[],Nt=null,Ht=null,Mn=null,Tr=new Map,Yo=new Map,Ar=[],MS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Zp(i,s){switch(i){case"focusin":case"focusout":Nt=null;break;case"dragenter":case"dragleave":Ht=null;break;case"mouseover":case"mouseout":Mn=null;break;case"pointerover":case"pointerout":Tr.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":Yo.delete(s.pointerId)}}function qo(i,s,l,u,p,x){return i===null||i.nativeEvent!==x?(i={blockedOn:s,domEventName:l,eventSystemFlags:u,nativeEvent:x,targetContainers:[p]},s!==null&&(s=la(s),s!==null&&wr(s)),i):(i.eventSystemFlags|=u,s=i.targetContainers,p!==null&&s.indexOf(p)===-1&&s.push(p),i)}function ES(i,s,l,u,p){switch(s){case"focusin":return Nt=qo(Nt,i,s,l,u,p),!0;case"dragenter":return Ht=qo(Ht,i,s,l,u,p),!0;case"mouseover":return Mn=qo(Mn,i,s,l,u,p),!0;case"pointerover":var x=p.pointerId;return Tr.set(x,qo(Tr.get(x)||null,i,s,l,u,p)),!0;case"gotpointercapture":return x=p.pointerId,Yo.set(x,qo(Yo.get(x)||null,i,s,l,u,p)),!0}return!1}function Qp(i){var s=ls(i.target);if(s!==null){var l=Oi(s);if(l!==null){if(s=l.tag,s===13){if(s=ki(l),s!==null){i.blockedOn=s,Mt(i.priority,function(){Ei(l)});return}}else if(s===3&&l.stateNode.current.memoizedState.isDehydrated){i.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}i.blockedOn=null}function pl(i){if(i.blockedOn!==null)return!1;for(var s=i.targetContainers;0<s.length;){var l=Tu(i.domEventName,i.eventSystemFlags,s[0],i.nativeEvent);if(l===null){l=i.nativeEvent;var u=new l.constructor(l.type,l);Le=u,l.target.dispatchEvent(u),Le=null}else return s=la(l),s!==null&&wr(s),i.blockedOn=l,!1;s.shift()}return!0}function Jp(i,s,l){pl(i)&&l.delete(s)}function wS(){un=!1,Nt!==null&&pl(Nt)&&(Nt=null),Ht!==null&&pl(Ht)&&(Ht=null),Mn!==null&&pl(Mn)&&(Mn=null),Tr.forEach(Jp),Yo.forEach(Jp)}function Ko(i,s){i.blockedOn===s&&(i.blockedOn=null,un||(un=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,wS)))}function $o(i){function s(p){return Ko(p,i)}if(0<Dn.length){Ko(Dn[0],i);for(var l=1;l<Dn.length;l++){var u=Dn[l];u.blockedOn===i&&(u.blockedOn=null)}}for(Nt!==null&&Ko(Nt,i),Ht!==null&&Ko(Ht,i),Mn!==null&&Ko(Mn,i),Tr.forEach(s),Yo.forEach(s),l=0;l<Ar.length;l++)u=Ar[l],u.blockedOn===i&&(u.blockedOn=null);for(;0<Ar.length&&(l=Ar[0],l.blockedOn===null);)Qp(l),l.blockedOn===null&&Ar.shift()}var zs=C.ReactCurrentBatchConfig,ml=!0;function TS(i,s,l,u){var p=Qe,x=zs.transition;zs.transition=null;try{Qe=1,wu(i,s,l,u)}finally{Qe=p,zs.transition=x}}function AS(i,s,l,u){var p=Qe,x=zs.transition;zs.transition=null;try{Qe=4,wu(i,s,l,u)}finally{Qe=p,zs.transition=x}}function wu(i,s,l,u){if(ml){var p=Tu(i,s,l,u);if(p===null)Hu(i,s,u,gl,l),Zp(i,u);else if(ES(p,i,s,l,u))u.stopPropagation();else if(Zp(i,u),s&4&&-1<MS.indexOf(i)){for(;p!==null;){var x=la(p);if(x!==null&&vn(x),x=Tu(i,s,l,u),x===null&&Hu(i,s,u,gl,l),x===p)break;p=x}p!==null&&u.stopPropagation()}else Hu(i,s,u,null,l)}}var gl=null;function Tu(i,s,l,u){if(gl=null,i=fe(u),i=ls(i),i!==null)if(s=Oi(i),s===null)i=null;else if(l=s.tag,l===13){if(i=ki(s),i!==null)return i;i=null}else if(l===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;i=null}else s!==i&&(i=null);return gl=i,null}function em(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(dl()){case jo:return 1;case fl:return 4;case Bs:case hl:return 16;case b:return 536870912;default:return 16}default:return 16}}var Rr=null,Au=null,vl=null;function tm(){if(vl)return vl;var i,s=Au,l=s.length,u,p="value"in Rr?Rr.value:Rr.textContent,x=p.length;for(i=0;i<l&&s[i]===p[i];i++);var T=l-i;for(u=1;u<=T&&s[l-u]===p[x-u];u++);return vl=p.slice(i,1<u?1-u:void 0)}function xl(i){var s=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&s===13&&(i=13)):i=s,i===10&&(i=13),32<=i||i===13?i:0}function _l(){return!0}function nm(){return!1}function ni(i){function s(l,u,p,x,T){this._reactName=l,this._targetInst=p,this.type=u,this.nativeEvent=x,this.target=T,this.currentTarget=null;for(var U in i)i.hasOwnProperty(U)&&(l=i[U],this[U]=l?l(x):x[U]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?_l:nm,this.isPropagationStopped=nm,this}return K(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=_l)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=_l)},persist:function(){},isPersistent:_l}),s}var Vs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ru=ni(Vs),Zo=K({},Vs,{view:0,detail:0}),RS=ni(Zo),bu,Cu,Qo,yl=K({},Zo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Lu,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==Qo&&(Qo&&i.type==="mousemove"?(bu=i.screenX-Qo.screenX,Cu=i.screenY-Qo.screenY):Cu=bu=0,Qo=i),bu)},movementY:function(i){return"movementY"in i?i.movementY:Cu}}),im=ni(yl),bS=K({},yl,{dataTransfer:0}),CS=ni(bS),PS=K({},Zo,{relatedTarget:0}),Pu=ni(PS),LS=K({},Vs,{animationName:0,elapsedTime:0,pseudoElement:0}),DS=ni(LS),NS=K({},Vs,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),IS=ni(NS),FS=K({},Vs,{data:0}),rm=ni(FS),US={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},OS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function BS(i){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(i):(i=kS[i])?!!s[i]:!1}function Lu(){return BS}var zS=K({},Zo,{key:function(i){if(i.key){var s=US[i.key]||i.key;if(s!=="Unidentified")return s}return i.type==="keypress"?(i=xl(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?OS[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Lu,charCode:function(i){return i.type==="keypress"?xl(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?xl(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),VS=ni(zS),HS=K({},yl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sm=ni(HS),GS=K({},Zo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Lu}),WS=ni(GS),XS=K({},Vs,{propertyName:0,elapsedTime:0,pseudoElement:0}),jS=ni(XS),YS=K({},yl,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),qS=ni(YS),KS=[9,13,27,32],Du=d&&"CompositionEvent"in window,Jo=null;d&&"documentMode"in document&&(Jo=document.documentMode);var $S=d&&"TextEvent"in window&&!Jo,om=d&&(!Du||Jo&&8<Jo&&11>=Jo),am=" ",lm=!1;function cm(i,s){switch(i){case"keyup":return KS.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function um(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var Hs=!1;function ZS(i,s){switch(i){case"compositionend":return um(s);case"keypress":return s.which!==32?null:(lm=!0,am);case"textInput":return i=s.data,i===am&&lm?null:i;default:return null}}function QS(i,s){if(Hs)return i==="compositionend"||!Du&&cm(i,s)?(i=tm(),vl=Au=Rr=null,Hs=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return om&&s.locale!=="ko"?null:s.data;default:return null}}var JS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function dm(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s==="input"?!!JS[i.type]:s==="textarea"}function fm(i,s,l,u){ue(u),s=Tl(s,"onChange"),0<s.length&&(l=new Ru("onChange","change",null,l,u),i.push({event:l,listeners:s}))}var ea=null,ta=null;function eM(i){Pm(i,0)}function Sl(i){var s=Ys(i);if(wt(s))return i}function tM(i,s){if(i==="change")return s}var hm=!1;if(d){var Nu;if(d){var Iu="oninput"in document;if(!Iu){var pm=document.createElement("div");pm.setAttribute("oninput","return;"),Iu=typeof pm.oninput=="function"}Nu=Iu}else Nu=!1;hm=Nu&&(!document.documentMode||9<document.documentMode)}function mm(){ea&&(ea.detachEvent("onpropertychange",gm),ta=ea=null)}function gm(i){if(i.propertyName==="value"&&Sl(ta)){var s=[];fm(s,ta,i,fe(i)),ht(eM,s)}}function nM(i,s,l){i==="focusin"?(mm(),ea=s,ta=l,ea.attachEvent("onpropertychange",gm)):i==="focusout"&&mm()}function iM(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return Sl(ta)}function rM(i,s){if(i==="click")return Sl(s)}function sM(i,s){if(i==="input"||i==="change")return Sl(s)}function oM(i,s){return i===s&&(i!==0||1/i===1/s)||i!==i&&s!==s}var wi=typeof Object.is=="function"?Object.is:oM;function na(i,s){if(wi(i,s))return!0;if(typeof i!="object"||i===null||typeof s!="object"||s===null)return!1;var l=Object.keys(i),u=Object.keys(s);if(l.length!==u.length)return!1;for(u=0;u<l.length;u++){var p=l[u];if(!f.call(s,p)||!wi(i[p],s[p]))return!1}return!0}function vm(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function xm(i,s){var l=vm(i);i=0;for(var u;l;){if(l.nodeType===3){if(u=i+l.textContent.length,i<=s&&u>=s)return{node:l,offset:s-i};i=u}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=vm(l)}}function _m(i,s){return i&&s?i===s?!0:i&&i.nodeType===3?!1:s&&s.nodeType===3?_m(i,s.parentNode):"contains"in i?i.contains(s):i.compareDocumentPosition?!!(i.compareDocumentPosition(s)&16):!1:!1}function ym(){for(var i=window,s=Ct();s instanceof i.HTMLIFrameElement;){try{var l=typeof s.contentWindow.location.href=="string"}catch{l=!1}if(l)i=s.contentWindow;else break;s=Ct(i.document)}return s}function Fu(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s&&(s==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||s==="textarea"||i.contentEditable==="true")}function aM(i){var s=ym(),l=i.focusedElem,u=i.selectionRange;if(s!==l&&l&&l.ownerDocument&&_m(l.ownerDocument.documentElement,l)){if(u!==null&&Fu(l)){if(s=u.start,i=u.end,i===void 0&&(i=s),"selectionStart"in l)l.selectionStart=s,l.selectionEnd=Math.min(i,l.value.length);else if(i=(s=l.ownerDocument||document)&&s.defaultView||window,i.getSelection){i=i.getSelection();var p=l.textContent.length,x=Math.min(u.start,p);u=u.end===void 0?x:Math.min(u.end,p),!i.extend&&x>u&&(p=u,u=x,x=p),p=xm(l,x);var T=xm(l,u);p&&T&&(i.rangeCount!==1||i.anchorNode!==p.node||i.anchorOffset!==p.offset||i.focusNode!==T.node||i.focusOffset!==T.offset)&&(s=s.createRange(),s.setStart(p.node,p.offset),i.removeAllRanges(),x>u?(i.addRange(s),i.extend(T.node,T.offset)):(s.setEnd(T.node,T.offset),i.addRange(s)))}}for(s=[],i=l;i=i.parentNode;)i.nodeType===1&&s.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<s.length;l++)i=s[l],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var lM=d&&"documentMode"in document&&11>=document.documentMode,Gs=null,Uu=null,ia=null,Ou=!1;function Sm(i,s,l){var u=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Ou||Gs==null||Gs!==Ct(u)||(u=Gs,"selectionStart"in u&&Fu(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),ia&&na(ia,u)||(ia=u,u=Tl(Uu,"onSelect"),0<u.length&&(s=new Ru("onSelect","select",null,s,l),i.push({event:s,listeners:u}),s.target=Gs)))}function Ml(i,s){var l={};return l[i.toLowerCase()]=s.toLowerCase(),l["Webkit"+i]="webkit"+s,l["Moz"+i]="moz"+s,l}var Ws={animationend:Ml("Animation","AnimationEnd"),animationiteration:Ml("Animation","AnimationIteration"),animationstart:Ml("Animation","AnimationStart"),transitionend:Ml("Transition","TransitionEnd")},ku={},Mm={};d&&(Mm=document.createElement("div").style,"AnimationEvent"in window||(delete Ws.animationend.animation,delete Ws.animationiteration.animation,delete Ws.animationstart.animation),"TransitionEvent"in window||delete Ws.transitionend.transition);function El(i){if(ku[i])return ku[i];if(!Ws[i])return i;var s=Ws[i],l;for(l in s)if(s.hasOwnProperty(l)&&l in Mm)return ku[i]=s[l];return i}var Em=El("animationend"),wm=El("animationiteration"),Tm=El("animationstart"),Am=El("transitionend"),Rm=new Map,bm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function br(i,s){Rm.set(i,s),a(s,[i])}for(var Bu=0;Bu<bm.length;Bu++){var zu=bm[Bu],cM=zu.toLowerCase(),uM=zu[0].toUpperCase()+zu.slice(1);br(cM,"on"+uM)}br(Em,"onAnimationEnd"),br(wm,"onAnimationIteration"),br(Tm,"onAnimationStart"),br("dblclick","onDoubleClick"),br("focusin","onFocus"),br("focusout","onBlur"),br(Am,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ra="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),dM=new Set("cancel close invalid load scroll toggle".split(" ").concat(ra));function Cm(i,s,l){var u=i.type||"unknown-event";i.currentTarget=l,cl(u,s,void 0,i),i.currentTarget=null}function Pm(i,s){s=(s&4)!==0;for(var l=0;l<i.length;l++){var u=i[l],p=u.event;u=u.listeners;e:{var x=void 0;if(s)for(var T=u.length-1;0<=T;T--){var U=u[T],H=U.instance,le=U.currentTarget;if(U=U.listener,H!==x&&p.isPropagationStopped())break e;Cm(p,U,le),x=H}else for(T=0;T<u.length;T++){if(U=u[T],H=U.instance,le=U.currentTarget,U=U.listener,H!==x&&p.isPropagationStopped())break e;Cm(p,U,le),x=H}}}if(ti)throw i=Os,ti=!1,Os=null,i}function Wt(i,s){var l=s[qu];l===void 0&&(l=s[qu]=new Set);var u=i+"__bubble";l.has(u)||(Lm(s,i,2,!1),l.add(u))}function Vu(i,s,l){var u=0;s&&(u|=4),Lm(l,i,u,s)}var wl="_reactListening"+Math.random().toString(36).slice(2);function sa(i){if(!i[wl]){i[wl]=!0,r.forEach(function(l){l!=="selectionchange"&&(dM.has(l)||Vu(l,!1,i),Vu(l,!0,i))});var s=i.nodeType===9?i:i.ownerDocument;s===null||s[wl]||(s[wl]=!0,Vu("selectionchange",!1,s))}}function Lm(i,s,l,u){switch(em(s)){case 1:var p=TS;break;case 4:p=AS;break;default:p=wu}l=p.bind(null,s,l,i),p=void 0,!et||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(p=!0),u?p!==void 0?i.addEventListener(s,l,{capture:!0,passive:p}):i.addEventListener(s,l,!0):p!==void 0?i.addEventListener(s,l,{passive:p}):i.addEventListener(s,l,!1)}function Hu(i,s,l,u,p){var x=u;if((s&1)===0&&(s&2)===0&&u!==null)e:for(;;){if(u===null)return;var T=u.tag;if(T===3||T===4){var U=u.stateNode.containerInfo;if(U===p||U.nodeType===8&&U.parentNode===p)break;if(T===4)for(T=u.return;T!==null;){var H=T.tag;if((H===3||H===4)&&(H=T.stateNode.containerInfo,H===p||H.nodeType===8&&H.parentNode===p))return;T=T.return}for(;U!==null;){if(T=ls(U),T===null)return;if(H=T.tag,H===5||H===6){u=x=T;continue e}U=U.parentNode}}u=u.return}ht(function(){var le=x,ye=fe(l),Ee=[];e:{var _e=Rm.get(i);if(_e!==void 0){var He=Ru,Ke=i;switch(i){case"keypress":if(xl(l)===0)break e;case"keydown":case"keyup":He=VS;break;case"focusin":Ke="focus",He=Pu;break;case"focusout":Ke="blur",He=Pu;break;case"beforeblur":case"afterblur":He=Pu;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=im;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=CS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=WS;break;case Em:case wm:case Tm:He=DS;break;case Am:He=jS;break;case"scroll":He=RS;break;case"wheel":He=qS;break;case"copy":case"cut":case"paste":He=IS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=sm}var $e=(s&4)!==0,dn=!$e&&i==="scroll",te=$e?_e!==null?_e+"Capture":null:_e;$e=[];for(var j=le,se;j!==null;){se=j;var Ae=se.stateNode;if(se.tag===5&&Ae!==null&&(se=Ae,te!==null&&(Ae=Se(j,te),Ae!=null&&$e.push(oa(j,Ae,se)))),dn)break;j=j.return}0<$e.length&&(_e=new He(_e,Ke,null,l,ye),Ee.push({event:_e,listeners:$e}))}}if((s&7)===0){e:{if(_e=i==="mouseover"||i==="pointerover",He=i==="mouseout"||i==="pointerout",_e&&l!==Le&&(Ke=l.relatedTarget||l.fromElement)&&(ls(Ke)||Ke[tr]))break e;if((He||_e)&&(_e=ye.window===ye?ye:(_e=ye.ownerDocument)?_e.defaultView||_e.parentWindow:window,He?(Ke=l.relatedTarget||l.toElement,He=le,Ke=Ke?ls(Ke):null,Ke!==null&&(dn=Oi(Ke),Ke!==dn||Ke.tag!==5&&Ke.tag!==6)&&(Ke=null)):(He=null,Ke=le),He!==Ke)){if($e=im,Ae="onMouseLeave",te="onMouseEnter",j="mouse",(i==="pointerout"||i==="pointerover")&&($e=sm,Ae="onPointerLeave",te="onPointerEnter",j="pointer"),dn=He==null?_e:Ys(He),se=Ke==null?_e:Ys(Ke),_e=new $e(Ae,j+"leave",He,l,ye),_e.target=dn,_e.relatedTarget=se,Ae=null,ls(ye)===le&&($e=new $e(te,j+"enter",Ke,l,ye),$e.target=se,$e.relatedTarget=dn,Ae=$e),dn=Ae,He&&Ke)t:{for($e=He,te=Ke,j=0,se=$e;se;se=Xs(se))j++;for(se=0,Ae=te;Ae;Ae=Xs(Ae))se++;for(;0<j-se;)$e=Xs($e),j--;for(;0<se-j;)te=Xs(te),se--;for(;j--;){if($e===te||te!==null&&$e===te.alternate)break t;$e=Xs($e),te=Xs(te)}$e=null}else $e=null;He!==null&&Dm(Ee,_e,He,$e,!1),Ke!==null&&dn!==null&&Dm(Ee,dn,Ke,$e,!0)}}e:{if(_e=le?Ys(le):window,He=_e.nodeName&&_e.nodeName.toLowerCase(),He==="select"||He==="input"&&_e.type==="file")var Je=tM;else if(dm(_e))if(hm)Je=sM;else{Je=iM;var it=nM}else(He=_e.nodeName)&&He.toLowerCase()==="input"&&(_e.type==="checkbox"||_e.type==="radio")&&(Je=rM);if(Je&&(Je=Je(i,le))){fm(Ee,Je,l,ye);break e}it&&it(i,_e,le),i==="focusout"&&(it=_e._wrapperState)&&it.controlled&&_e.type==="number"&&kt(_e,"number",_e.value)}switch(it=le?Ys(le):window,i){case"focusin":(dm(it)||it.contentEditable==="true")&&(Gs=it,Uu=le,ia=null);break;case"focusout":ia=Uu=Gs=null;break;case"mousedown":Ou=!0;break;case"contextmenu":case"mouseup":case"dragend":Ou=!1,Sm(Ee,l,ye);break;case"selectionchange":if(lM)break;case"keydown":case"keyup":Sm(Ee,l,ye)}var rt;if(Du)e:{switch(i){case"compositionstart":var ut="onCompositionStart";break e;case"compositionend":ut="onCompositionEnd";break e;case"compositionupdate":ut="onCompositionUpdate";break e}ut=void 0}else Hs?cm(i,l)&&(ut="onCompositionEnd"):i==="keydown"&&l.keyCode===229&&(ut="onCompositionStart");ut&&(om&&l.locale!=="ko"&&(Hs||ut!=="onCompositionStart"?ut==="onCompositionEnd"&&Hs&&(rt=tm()):(Rr=ye,Au="value"in Rr?Rr.value:Rr.textContent,Hs=!0)),it=Tl(le,ut),0<it.length&&(ut=new rm(ut,i,null,l,ye),Ee.push({event:ut,listeners:it}),rt?ut.data=rt:(rt=um(l),rt!==null&&(ut.data=rt)))),(rt=$S?ZS(i,l):QS(i,l))&&(le=Tl(le,"onBeforeInput"),0<le.length&&(ye=new rm("onBeforeInput","beforeinput",null,l,ye),Ee.push({event:ye,listeners:le}),ye.data=rt))}Pm(Ee,s)})}function oa(i,s,l){return{instance:i,listener:s,currentTarget:l}}function Tl(i,s){for(var l=s+"Capture",u=[];i!==null;){var p=i,x=p.stateNode;p.tag===5&&x!==null&&(p=x,x=Se(i,l),x!=null&&u.unshift(oa(i,x,p)),x=Se(i,s),x!=null&&u.push(oa(i,x,p))),i=i.return}return u}function Xs(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function Dm(i,s,l,u,p){for(var x=s._reactName,T=[];l!==null&&l!==u;){var U=l,H=U.alternate,le=U.stateNode;if(H!==null&&H===u)break;U.tag===5&&le!==null&&(U=le,p?(H=Se(l,x),H!=null&&T.unshift(oa(l,H,U))):p||(H=Se(l,x),H!=null&&T.push(oa(l,H,U)))),l=l.return}T.length!==0&&i.push({event:s,listeners:T})}var fM=/\r\n?/g,hM=/\u0000|\uFFFD/g;function Nm(i){return(typeof i=="string"?i:""+i).replace(fM,`
`).replace(hM,"")}function Al(i,s,l){if(s=Nm(s),Nm(i)!==s&&l)throw Error(t(425))}function Rl(){}var Gu=null,Wu=null;function Xu(i,s){return i==="textarea"||i==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var ju=typeof setTimeout=="function"?setTimeout:void 0,pM=typeof clearTimeout=="function"?clearTimeout:void 0,Im=typeof Promise=="function"?Promise:void 0,mM=typeof queueMicrotask=="function"?queueMicrotask:typeof Im<"u"?function(i){return Im.resolve(null).then(i).catch(gM)}:ju;function gM(i){setTimeout(function(){throw i})}function Yu(i,s){var l=s,u=0;do{var p=l.nextSibling;if(i.removeChild(l),p&&p.nodeType===8)if(l=p.data,l==="/$"){if(u===0){i.removeChild(p),$o(s);return}u--}else l!=="$"&&l!=="$?"&&l!=="$!"||u++;l=p}while(l);$o(s)}function Cr(i){for(;i!=null;i=i.nextSibling){var s=i.nodeType;if(s===1||s===3)break;if(s===8){if(s=i.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return i}function Fm(i){i=i.previousSibling;for(var s=0;i;){if(i.nodeType===8){var l=i.data;if(l==="$"||l==="$!"||l==="$?"){if(s===0)return i;s--}else l==="/$"&&s++}i=i.previousSibling}return null}var js=Math.random().toString(36).slice(2),Vi="__reactFiber$"+js,aa="__reactProps$"+js,tr="__reactContainer$"+js,qu="__reactEvents$"+js,vM="__reactListeners$"+js,xM="__reactHandles$"+js;function ls(i){var s=i[Vi];if(s)return s;for(var l=i.parentNode;l;){if(s=l[tr]||l[Vi]){if(l=s.alternate,s.child!==null||l!==null&&l.child!==null)for(i=Fm(i);i!==null;){if(l=i[Vi])return l;i=Fm(i)}return s}i=l,l=i.parentNode}return null}function la(i){return i=i[Vi]||i[tr],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function Ys(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function bl(i){return i[aa]||null}var Ku=[],qs=-1;function Pr(i){return{current:i}}function Xt(i){0>qs||(i.current=Ku[qs],Ku[qs]=null,qs--)}function Gt(i,s){qs++,Ku[qs]=i.current,i.current=s}var Lr={},Nn=Pr(Lr),jn=Pr(!1),cs=Lr;function Ks(i,s){var l=i.type.contextTypes;if(!l)return Lr;var u=i.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===s)return u.__reactInternalMemoizedMaskedChildContext;var p={},x;for(x in l)p[x]=s[x];return u&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=s,i.__reactInternalMemoizedMaskedChildContext=p),p}function Yn(i){return i=i.childContextTypes,i!=null}function Cl(){Xt(jn),Xt(Nn)}function Um(i,s,l){if(Nn.current!==Lr)throw Error(t(168));Gt(Nn,s),Gt(jn,l)}function Om(i,s,l){var u=i.stateNode;if(s=s.childContextTypes,typeof u.getChildContext!="function")return l;u=u.getChildContext();for(var p in u)if(!(p in s))throw Error(t(108,Fe(i)||"Unknown",p));return K({},l,u)}function Pl(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||Lr,cs=Nn.current,Gt(Nn,i),Gt(jn,jn.current),!0}function km(i,s,l){var u=i.stateNode;if(!u)throw Error(t(169));l?(i=Om(i,s,cs),u.__reactInternalMemoizedMergedChildContext=i,Xt(jn),Xt(Nn),Gt(Nn,i)):Xt(jn),Gt(jn,l)}var nr=null,Ll=!1,$u=!1;function Bm(i){nr===null?nr=[i]:nr.push(i)}function _M(i){Ll=!0,Bm(i)}function Dr(){if(!$u&&nr!==null){$u=!0;var i=0,s=Qe;try{var l=nr;for(Qe=1;i<l.length;i++){var u=l[i];do u=u(!0);while(u!==null)}nr=null,Ll=!1}catch(p){throw nr!==null&&(nr=nr.slice(i+1)),Wo(jo,Dr),p}finally{Qe=s,$u=!1}}return null}var $s=[],Zs=0,Dl=null,Nl=0,di=[],fi=0,us=null,ir=1,rr="";function ds(i,s){$s[Zs++]=Nl,$s[Zs++]=Dl,Dl=i,Nl=s}function zm(i,s,l){di[fi++]=ir,di[fi++]=rr,di[fi++]=us,us=i;var u=ir;i=rr;var p=32-Z(u)-1;u&=~(1<<p),l+=1;var x=32-Z(s)+p;if(30<x){var T=p-p%5;x=(u&(1<<T)-1).toString(32),u>>=T,p-=T,ir=1<<32-Z(s)+p|l<<p|u,rr=x+i}else ir=1<<x|l<<p|u,rr=i}function Zu(i){i.return!==null&&(ds(i,1),zm(i,1,0))}function Qu(i){for(;i===Dl;)Dl=$s[--Zs],$s[Zs]=null,Nl=$s[--Zs],$s[Zs]=null;for(;i===us;)us=di[--fi],di[fi]=null,rr=di[--fi],di[fi]=null,ir=di[--fi],di[fi]=null}var ii=null,ri=null,Zt=!1,Ti=null;function Vm(i,s){var l=gi(5,null,null,0);l.elementType="DELETED",l.stateNode=s,l.return=i,s=i.deletions,s===null?(i.deletions=[l],i.flags|=16):s.push(l)}function Hm(i,s){switch(i.tag){case 5:var l=i.type;return s=s.nodeType!==1||l.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(i.stateNode=s,ii=i,ri=Cr(s.firstChild),!0):!1;case 6:return s=i.pendingProps===""||s.nodeType!==3?null:s,s!==null?(i.stateNode=s,ii=i,ri=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(l=us!==null?{id:ir,overflow:rr}:null,i.memoizedState={dehydrated:s,treeContext:l,retryLane:1073741824},l=gi(18,null,null,0),l.stateNode=s,l.return=i,i.child=l,ii=i,ri=null,!0):!1;default:return!1}}function Ju(i){return(i.mode&1)!==0&&(i.flags&128)===0}function ed(i){if(Zt){var s=ri;if(s){var l=s;if(!Hm(i,s)){if(Ju(i))throw Error(t(418));s=Cr(l.nextSibling);var u=ii;s&&Hm(i,s)?Vm(u,l):(i.flags=i.flags&-4097|2,Zt=!1,ii=i)}}else{if(Ju(i))throw Error(t(418));i.flags=i.flags&-4097|2,Zt=!1,ii=i}}}function Gm(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;ii=i}function Il(i){if(i!==ii)return!1;if(!Zt)return Gm(i),Zt=!0,!1;var s;if((s=i.tag!==3)&&!(s=i.tag!==5)&&(s=i.type,s=s!=="head"&&s!=="body"&&!Xu(i.type,i.memoizedProps)),s&&(s=ri)){if(Ju(i))throw Wm(),Error(t(418));for(;s;)Vm(i,s),s=Cr(s.nextSibling)}if(Gm(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,s=0;i;){if(i.nodeType===8){var l=i.data;if(l==="/$"){if(s===0){ri=Cr(i.nextSibling);break e}s--}else l!=="$"&&l!=="$!"&&l!=="$?"||s++}i=i.nextSibling}ri=null}}else ri=ii?Cr(i.stateNode.nextSibling):null;return!0}function Wm(){for(var i=ri;i;)i=Cr(i.nextSibling)}function Qs(){ri=ii=null,Zt=!1}function td(i){Ti===null?Ti=[i]:Ti.push(i)}var yM=C.ReactCurrentBatchConfig;function ca(i,s,l){if(i=l.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var u=l.stateNode}if(!u)throw Error(t(147,i));var p=u,x=""+i;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===x?s.ref:(s=function(T){var U=p.refs;T===null?delete U[x]:U[x]=T},s._stringRef=x,s)}if(typeof i!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,i))}return i}function Fl(i,s){throw i=Object.prototype.toString.call(s),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":i))}function Xm(i){var s=i._init;return s(i._payload)}function jm(i){function s(te,j){if(i){var se=te.deletions;se===null?(te.deletions=[j],te.flags|=16):se.push(j)}}function l(te,j){if(!i)return null;for(;j!==null;)s(te,j),j=j.sibling;return null}function u(te,j){for(te=new Map;j!==null;)j.key!==null?te.set(j.key,j):te.set(j.index,j),j=j.sibling;return te}function p(te,j){return te=zr(te,j),te.index=0,te.sibling=null,te}function x(te,j,se){return te.index=se,i?(se=te.alternate,se!==null?(se=se.index,se<j?(te.flags|=2,j):se):(te.flags|=2,j)):(te.flags|=1048576,j)}function T(te){return i&&te.alternate===null&&(te.flags|=2),te}function U(te,j,se,Ae){return j===null||j.tag!==6?(j=jd(se,te.mode,Ae),j.return=te,j):(j=p(j,se),j.return=te,j)}function H(te,j,se,Ae){var Je=se.type;return Je===E?ye(te,j,se.props.children,Ae,se.key):j!==null&&(j.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===de&&Xm(Je)===j.type)?(Ae=p(j,se.props),Ae.ref=ca(te,j,se),Ae.return=te,Ae):(Ae=sc(se.type,se.key,se.props,null,te.mode,Ae),Ae.ref=ca(te,j,se),Ae.return=te,Ae)}function le(te,j,se,Ae){return j===null||j.tag!==4||j.stateNode.containerInfo!==se.containerInfo||j.stateNode.implementation!==se.implementation?(j=Yd(se,te.mode,Ae),j.return=te,j):(j=p(j,se.children||[]),j.return=te,j)}function ye(te,j,se,Ae,Je){return j===null||j.tag!==7?(j=_s(se,te.mode,Ae,Je),j.return=te,j):(j=p(j,se),j.return=te,j)}function Ee(te,j,se){if(typeof j=="string"&&j!==""||typeof j=="number")return j=jd(""+j,te.mode,se),j.return=te,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case L:return se=sc(j.type,j.key,j.props,null,te.mode,se),se.ref=ca(te,null,j),se.return=te,se;case N:return j=Yd(j,te.mode,se),j.return=te,j;case de:var Ae=j._init;return Ee(te,Ae(j._payload),se)}if(Ft(j)||Y(j))return j=_s(j,te.mode,se,null),j.return=te,j;Fl(te,j)}return null}function _e(te,j,se,Ae){var Je=j!==null?j.key:null;if(typeof se=="string"&&se!==""||typeof se=="number")return Je!==null?null:U(te,j,""+se,Ae);if(typeof se=="object"&&se!==null){switch(se.$$typeof){case L:return se.key===Je?H(te,j,se,Ae):null;case N:return se.key===Je?le(te,j,se,Ae):null;case de:return Je=se._init,_e(te,j,Je(se._payload),Ae)}if(Ft(se)||Y(se))return Je!==null?null:ye(te,j,se,Ae,null);Fl(te,se)}return null}function He(te,j,se,Ae,Je){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return te=te.get(se)||null,U(j,te,""+Ae,Je);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case L:return te=te.get(Ae.key===null?se:Ae.key)||null,H(j,te,Ae,Je);case N:return te=te.get(Ae.key===null?se:Ae.key)||null,le(j,te,Ae,Je);case de:var it=Ae._init;return He(te,j,se,it(Ae._payload),Je)}if(Ft(Ae)||Y(Ae))return te=te.get(se)||null,ye(j,te,Ae,Je,null);Fl(j,Ae)}return null}function Ke(te,j,se,Ae){for(var Je=null,it=null,rt=j,ut=j=0,Tn=null;rt!==null&&ut<se.length;ut++){rt.index>ut?(Tn=rt,rt=null):Tn=rt.sibling;var It=_e(te,rt,se[ut],Ae);if(It===null){rt===null&&(rt=Tn);break}i&&rt&&It.alternate===null&&s(te,rt),j=x(It,j,ut),it===null?Je=It:it.sibling=It,it=It,rt=Tn}if(ut===se.length)return l(te,rt),Zt&&ds(te,ut),Je;if(rt===null){for(;ut<se.length;ut++)rt=Ee(te,se[ut],Ae),rt!==null&&(j=x(rt,j,ut),it===null?Je=rt:it.sibling=rt,it=rt);return Zt&&ds(te,ut),Je}for(rt=u(te,rt);ut<se.length;ut++)Tn=He(rt,te,ut,se[ut],Ae),Tn!==null&&(i&&Tn.alternate!==null&&rt.delete(Tn.key===null?ut:Tn.key),j=x(Tn,j,ut),it===null?Je=Tn:it.sibling=Tn,it=Tn);return i&&rt.forEach(function(Vr){return s(te,Vr)}),Zt&&ds(te,ut),Je}function $e(te,j,se,Ae){var Je=Y(se);if(typeof Je!="function")throw Error(t(150));if(se=Je.call(se),se==null)throw Error(t(151));for(var it=Je=null,rt=j,ut=j=0,Tn=null,It=se.next();rt!==null&&!It.done;ut++,It=se.next()){rt.index>ut?(Tn=rt,rt=null):Tn=rt.sibling;var Vr=_e(te,rt,It.value,Ae);if(Vr===null){rt===null&&(rt=Tn);break}i&&rt&&Vr.alternate===null&&s(te,rt),j=x(Vr,j,ut),it===null?Je=Vr:it.sibling=Vr,it=Vr,rt=Tn}if(It.done)return l(te,rt),Zt&&ds(te,ut),Je;if(rt===null){for(;!It.done;ut++,It=se.next())It=Ee(te,It.value,Ae),It!==null&&(j=x(It,j,ut),it===null?Je=It:it.sibling=It,it=It);return Zt&&ds(te,ut),Je}for(rt=u(te,rt);!It.done;ut++,It=se.next())It=He(rt,te,ut,It.value,Ae),It!==null&&(i&&It.alternate!==null&&rt.delete(It.key===null?ut:It.key),j=x(It,j,ut),it===null?Je=It:it.sibling=It,it=It);return i&&rt.forEach(function(JM){return s(te,JM)}),Zt&&ds(te,ut),Je}function dn(te,j,se,Ae){if(typeof se=="object"&&se!==null&&se.type===E&&se.key===null&&(se=se.props.children),typeof se=="object"&&se!==null){switch(se.$$typeof){case L:e:{for(var Je=se.key,it=j;it!==null;){if(it.key===Je){if(Je=se.type,Je===E){if(it.tag===7){l(te,it.sibling),j=p(it,se.props.children),j.return=te,te=j;break e}}else if(it.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===de&&Xm(Je)===it.type){l(te,it.sibling),j=p(it,se.props),j.ref=ca(te,it,se),j.return=te,te=j;break e}l(te,it);break}else s(te,it);it=it.sibling}se.type===E?(j=_s(se.props.children,te.mode,Ae,se.key),j.return=te,te=j):(Ae=sc(se.type,se.key,se.props,null,te.mode,Ae),Ae.ref=ca(te,j,se),Ae.return=te,te=Ae)}return T(te);case N:e:{for(it=se.key;j!==null;){if(j.key===it)if(j.tag===4&&j.stateNode.containerInfo===se.containerInfo&&j.stateNode.implementation===se.implementation){l(te,j.sibling),j=p(j,se.children||[]),j.return=te,te=j;break e}else{l(te,j);break}else s(te,j);j=j.sibling}j=Yd(se,te.mode,Ae),j.return=te,te=j}return T(te);case de:return it=se._init,dn(te,j,it(se._payload),Ae)}if(Ft(se))return Ke(te,j,se,Ae);if(Y(se))return $e(te,j,se,Ae);Fl(te,se)}return typeof se=="string"&&se!==""||typeof se=="number"?(se=""+se,j!==null&&j.tag===6?(l(te,j.sibling),j=p(j,se),j.return=te,te=j):(l(te,j),j=jd(se,te.mode,Ae),j.return=te,te=j),T(te)):l(te,j)}return dn}var Js=jm(!0),Ym=jm(!1),Ul=Pr(null),Ol=null,eo=null,nd=null;function id(){nd=eo=Ol=null}function rd(i){var s=Ul.current;Xt(Ul),i._currentValue=s}function sd(i,s,l){for(;i!==null;){var u=i.alternate;if((i.childLanes&s)!==s?(i.childLanes|=s,u!==null&&(u.childLanes|=s)):u!==null&&(u.childLanes&s)!==s&&(u.childLanes|=s),i===l)break;i=i.return}}function to(i,s){Ol=i,nd=eo=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&s)!==0&&(qn=!0),i.firstContext=null)}function hi(i){var s=i._currentValue;if(nd!==i)if(i={context:i,memoizedValue:s,next:null},eo===null){if(Ol===null)throw Error(t(308));eo=i,Ol.dependencies={lanes:0,firstContext:i}}else eo=eo.next=i;return s}var fs=null;function od(i){fs===null?fs=[i]:fs.push(i)}function qm(i,s,l,u){var p=s.interleaved;return p===null?(l.next=l,od(s)):(l.next=p.next,p.next=l),s.interleaved=l,sr(i,u)}function sr(i,s){i.lanes|=s;var l=i.alternate;for(l!==null&&(l.lanes|=s),l=i,i=i.return;i!==null;)i.childLanes|=s,l=i.alternate,l!==null&&(l.childLanes|=s),l=i,i=i.return;return l.tag===3?l.stateNode:null}var Nr=!1;function ad(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Km(i,s){i=i.updateQueue,s.updateQueue===i&&(s.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function or(i,s){return{eventTime:i,lane:s,tag:0,payload:null,callback:null,next:null}}function Ir(i,s,l){var u=i.updateQueue;if(u===null)return null;if(u=u.shared,(Lt&2)!==0){var p=u.pending;return p===null?s.next=s:(s.next=p.next,p.next=s),u.pending=s,sr(i,l)}return p=u.interleaved,p===null?(s.next=s,od(u)):(s.next=p.next,p.next=s),u.interleaved=s,sr(i,l)}function kl(i,s,l){if(s=s.updateQueue,s!==null&&(s=s.shared,(l&4194240)!==0)){var u=s.lanes;u&=i.pendingLanes,l|=u,s.lanes=l,gn(i,l)}}function $m(i,s){var l=i.updateQueue,u=i.alternate;if(u!==null&&(u=u.updateQueue,l===u)){var p=null,x=null;if(l=l.firstBaseUpdate,l!==null){do{var T={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};x===null?p=x=T:x=x.next=T,l=l.next}while(l!==null);x===null?p=x=s:x=x.next=s}else p=x=s;l={baseState:u.baseState,firstBaseUpdate:p,lastBaseUpdate:x,shared:u.shared,effects:u.effects},i.updateQueue=l;return}i=l.lastBaseUpdate,i===null?l.firstBaseUpdate=s:i.next=s,l.lastBaseUpdate=s}function Bl(i,s,l,u){var p=i.updateQueue;Nr=!1;var x=p.firstBaseUpdate,T=p.lastBaseUpdate,U=p.shared.pending;if(U!==null){p.shared.pending=null;var H=U,le=H.next;H.next=null,T===null?x=le:T.next=le,T=H;var ye=i.alternate;ye!==null&&(ye=ye.updateQueue,U=ye.lastBaseUpdate,U!==T&&(U===null?ye.firstBaseUpdate=le:U.next=le,ye.lastBaseUpdate=H))}if(x!==null){var Ee=p.baseState;T=0,ye=le=H=null,U=x;do{var _e=U.lane,He=U.eventTime;if((u&_e)===_e){ye!==null&&(ye=ye.next={eventTime:He,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var Ke=i,$e=U;switch(_e=s,He=l,$e.tag){case 1:if(Ke=$e.payload,typeof Ke=="function"){Ee=Ke.call(He,Ee,_e);break e}Ee=Ke;break e;case 3:Ke.flags=Ke.flags&-65537|128;case 0:if(Ke=$e.payload,_e=typeof Ke=="function"?Ke.call(He,Ee,_e):Ke,_e==null)break e;Ee=K({},Ee,_e);break e;case 2:Nr=!0}}U.callback!==null&&U.lane!==0&&(i.flags|=64,_e=p.effects,_e===null?p.effects=[U]:_e.push(U))}else He={eventTime:He,lane:_e,tag:U.tag,payload:U.payload,callback:U.callback,next:null},ye===null?(le=ye=He,H=Ee):ye=ye.next=He,T|=_e;if(U=U.next,U===null){if(U=p.shared.pending,U===null)break;_e=U,U=_e.next,_e.next=null,p.lastBaseUpdate=_e,p.shared.pending=null}}while(!0);if(ye===null&&(H=Ee),p.baseState=H,p.firstBaseUpdate=le,p.lastBaseUpdate=ye,s=p.shared.interleaved,s!==null){p=s;do T|=p.lane,p=p.next;while(p!==s)}else x===null&&(p.shared.lanes=0);ms|=T,i.lanes=T,i.memoizedState=Ee}}function Zm(i,s,l){if(i=s.effects,s.effects=null,i!==null)for(s=0;s<i.length;s++){var u=i[s],p=u.callback;if(p!==null){if(u.callback=null,u=l,typeof p!="function")throw Error(t(191,p));p.call(u)}}}var ua={},Hi=Pr(ua),da=Pr(ua),fa=Pr(ua);function hs(i){if(i===ua)throw Error(t(174));return i}function ld(i,s){switch(Gt(fa,s),Gt(da,i),Gt(Hi,ua),i=s.nodeType,i){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:Vt(null,"");break;default:i=i===8?s.parentNode:s,s=i.namespaceURI||null,i=i.tagName,s=Vt(s,i)}Xt(Hi),Gt(Hi,s)}function no(){Xt(Hi),Xt(da),Xt(fa)}function Qm(i){hs(fa.current);var s=hs(Hi.current),l=Vt(s,i.type);s!==l&&(Gt(da,i),Gt(Hi,l))}function cd(i){da.current===i&&(Xt(Hi),Xt(da))}var en=Pr(0);function zl(i){for(var s=i;s!==null;){if(s.tag===13){var l=s.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var ud=[];function dd(){for(var i=0;i<ud.length;i++)ud[i]._workInProgressVersionPrimary=null;ud.length=0}var Vl=C.ReactCurrentDispatcher,fd=C.ReactCurrentBatchConfig,ps=0,tn=null,xn=null,En=null,Hl=!1,ha=!1,pa=0,SM=0;function In(){throw Error(t(321))}function hd(i,s){if(s===null)return!1;for(var l=0;l<s.length&&l<i.length;l++)if(!wi(i[l],s[l]))return!1;return!0}function pd(i,s,l,u,p,x){if(ps=x,tn=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,Vl.current=i===null||i.memoizedState===null?TM:AM,i=l(u,p),ha){x=0;do{if(ha=!1,pa=0,25<=x)throw Error(t(301));x+=1,En=xn=null,s.updateQueue=null,Vl.current=RM,i=l(u,p)}while(ha)}if(Vl.current=Xl,s=xn!==null&&xn.next!==null,ps=0,En=xn=tn=null,Hl=!1,s)throw Error(t(300));return i}function md(){var i=pa!==0;return pa=0,i}function Gi(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return En===null?tn.memoizedState=En=i:En=En.next=i,En}function pi(){if(xn===null){var i=tn.alternate;i=i!==null?i.memoizedState:null}else i=xn.next;var s=En===null?tn.memoizedState:En.next;if(s!==null)En=s,xn=i;else{if(i===null)throw Error(t(310));xn=i,i={memoizedState:xn.memoizedState,baseState:xn.baseState,baseQueue:xn.baseQueue,queue:xn.queue,next:null},En===null?tn.memoizedState=En=i:En=En.next=i}return En}function ma(i,s){return typeof s=="function"?s(i):s}function gd(i){var s=pi(),l=s.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=i;var u=xn,p=u.baseQueue,x=l.pending;if(x!==null){if(p!==null){var T=p.next;p.next=x.next,x.next=T}u.baseQueue=p=x,l.pending=null}if(p!==null){x=p.next,u=u.baseState;var U=T=null,H=null,le=x;do{var ye=le.lane;if((ps&ye)===ye)H!==null&&(H=H.next={lane:0,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null}),u=le.hasEagerState?le.eagerState:i(u,le.action);else{var Ee={lane:ye,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null};H===null?(U=H=Ee,T=u):H=H.next=Ee,tn.lanes|=ye,ms|=ye}le=le.next}while(le!==null&&le!==x);H===null?T=u:H.next=U,wi(u,s.memoizedState)||(qn=!0),s.memoizedState=u,s.baseState=T,s.baseQueue=H,l.lastRenderedState=u}if(i=l.interleaved,i!==null){p=i;do x=p.lane,tn.lanes|=x,ms|=x,p=p.next;while(p!==i)}else p===null&&(l.lanes=0);return[s.memoizedState,l.dispatch]}function vd(i){var s=pi(),l=s.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=i;var u=l.dispatch,p=l.pending,x=s.memoizedState;if(p!==null){l.pending=null;var T=p=p.next;do x=i(x,T.action),T=T.next;while(T!==p);wi(x,s.memoizedState)||(qn=!0),s.memoizedState=x,s.baseQueue===null&&(s.baseState=x),l.lastRenderedState=x}return[x,u]}function Jm(){}function eg(i,s){var l=tn,u=pi(),p=s(),x=!wi(u.memoizedState,p);if(x&&(u.memoizedState=p,qn=!0),u=u.queue,xd(ig.bind(null,l,u,i),[i]),u.getSnapshot!==s||x||En!==null&&En.memoizedState.tag&1){if(l.flags|=2048,ga(9,ng.bind(null,l,u,p,s),void 0,null),wn===null)throw Error(t(349));(ps&30)!==0||tg(l,s,p)}return p}function tg(i,s,l){i.flags|=16384,i={getSnapshot:s,value:l},s=tn.updateQueue,s===null?(s={lastEffect:null,stores:null},tn.updateQueue=s,s.stores=[i]):(l=s.stores,l===null?s.stores=[i]:l.push(i))}function ng(i,s,l,u){s.value=l,s.getSnapshot=u,rg(s)&&sg(i)}function ig(i,s,l){return l(function(){rg(s)&&sg(i)})}function rg(i){var s=i.getSnapshot;i=i.value;try{var l=s();return!wi(i,l)}catch{return!0}}function sg(i){var s=sr(i,1);s!==null&&Ci(s,i,1,-1)}function og(i){var s=Gi();return typeof i=="function"&&(i=i()),s.memoizedState=s.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:i},s.queue=i,i=i.dispatch=wM.bind(null,tn,i),[s.memoizedState,i]}function ga(i,s,l,u){return i={tag:i,create:s,destroy:l,deps:u,next:null},s=tn.updateQueue,s===null?(s={lastEffect:null,stores:null},tn.updateQueue=s,s.lastEffect=i.next=i):(l=s.lastEffect,l===null?s.lastEffect=i.next=i:(u=l.next,l.next=i,i.next=u,s.lastEffect=i)),i}function ag(){return pi().memoizedState}function Gl(i,s,l,u){var p=Gi();tn.flags|=i,p.memoizedState=ga(1|s,l,void 0,u===void 0?null:u)}function Wl(i,s,l,u){var p=pi();u=u===void 0?null:u;var x=void 0;if(xn!==null){var T=xn.memoizedState;if(x=T.destroy,u!==null&&hd(u,T.deps)){p.memoizedState=ga(s,l,x,u);return}}tn.flags|=i,p.memoizedState=ga(1|s,l,x,u)}function lg(i,s){return Gl(8390656,8,i,s)}function xd(i,s){return Wl(2048,8,i,s)}function cg(i,s){return Wl(4,2,i,s)}function ug(i,s){return Wl(4,4,i,s)}function dg(i,s){if(typeof s=="function")return i=i(),s(i),function(){s(null)};if(s!=null)return i=i(),s.current=i,function(){s.current=null}}function fg(i,s,l){return l=l!=null?l.concat([i]):null,Wl(4,4,dg.bind(null,s,i),l)}function _d(){}function hg(i,s){var l=pi();s=s===void 0?null:s;var u=l.memoizedState;return u!==null&&s!==null&&hd(s,u[1])?u[0]:(l.memoizedState=[i,s],i)}function pg(i,s){var l=pi();s=s===void 0?null:s;var u=l.memoizedState;return u!==null&&s!==null&&hd(s,u[1])?u[0]:(i=i(),l.memoizedState=[i,s],i)}function mg(i,s,l){return(ps&21)===0?(i.baseState&&(i.baseState=!1,qn=!0),i.memoizedState=l):(wi(l,s)||(l=Bt(),tn.lanes|=l,ms|=l,i.baseState=!0),s)}function MM(i,s){var l=Qe;Qe=l!==0&&4>l?l:4,i(!0);var u=fd.transition;fd.transition={};try{i(!1),s()}finally{Qe=l,fd.transition=u}}function gg(){return pi().memoizedState}function EM(i,s,l){var u=kr(i);if(l={lane:u,action:l,hasEagerState:!1,eagerState:null,next:null},vg(i))xg(s,l);else if(l=qm(i,s,l,u),l!==null){var p=Wn();Ci(l,i,u,p),_g(l,s,u)}}function wM(i,s,l){var u=kr(i),p={lane:u,action:l,hasEagerState:!1,eagerState:null,next:null};if(vg(i))xg(s,p);else{var x=i.alternate;if(i.lanes===0&&(x===null||x.lanes===0)&&(x=s.lastRenderedReducer,x!==null))try{var T=s.lastRenderedState,U=x(T,l);if(p.hasEagerState=!0,p.eagerState=U,wi(U,T)){var H=s.interleaved;H===null?(p.next=p,od(s)):(p.next=H.next,H.next=p),s.interleaved=p;return}}catch{}finally{}l=qm(i,s,p,u),l!==null&&(p=Wn(),Ci(l,i,u,p),_g(l,s,u))}}function vg(i){var s=i.alternate;return i===tn||s!==null&&s===tn}function xg(i,s){ha=Hl=!0;var l=i.pending;l===null?s.next=s:(s.next=l.next,l.next=s),i.pending=s}function _g(i,s,l){if((l&4194240)!==0){var u=s.lanes;u&=i.pendingLanes,l|=u,s.lanes=l,gn(i,l)}}var Xl={readContext:hi,useCallback:In,useContext:In,useEffect:In,useImperativeHandle:In,useInsertionEffect:In,useLayoutEffect:In,useMemo:In,useReducer:In,useRef:In,useState:In,useDebugValue:In,useDeferredValue:In,useTransition:In,useMutableSource:In,useSyncExternalStore:In,useId:In,unstable_isNewReconciler:!1},TM={readContext:hi,useCallback:function(i,s){return Gi().memoizedState=[i,s===void 0?null:s],i},useContext:hi,useEffect:lg,useImperativeHandle:function(i,s,l){return l=l!=null?l.concat([i]):null,Gl(4194308,4,dg.bind(null,s,i),l)},useLayoutEffect:function(i,s){return Gl(4194308,4,i,s)},useInsertionEffect:function(i,s){return Gl(4,2,i,s)},useMemo:function(i,s){var l=Gi();return s=s===void 0?null:s,i=i(),l.memoizedState=[i,s],i},useReducer:function(i,s,l){var u=Gi();return s=l!==void 0?l(s):s,u.memoizedState=u.baseState=s,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:s},u.queue=i,i=i.dispatch=EM.bind(null,tn,i),[u.memoizedState,i]},useRef:function(i){var s=Gi();return i={current:i},s.memoizedState=i},useState:og,useDebugValue:_d,useDeferredValue:function(i){return Gi().memoizedState=i},useTransition:function(){var i=og(!1),s=i[0];return i=MM.bind(null,i[1]),Gi().memoizedState=i,[s,i]},useMutableSource:function(){},useSyncExternalStore:function(i,s,l){var u=tn,p=Gi();if(Zt){if(l===void 0)throw Error(t(407));l=l()}else{if(l=s(),wn===null)throw Error(t(349));(ps&30)!==0||tg(u,s,l)}p.memoizedState=l;var x={value:l,getSnapshot:s};return p.queue=x,lg(ig.bind(null,u,x,i),[i]),u.flags|=2048,ga(9,ng.bind(null,u,x,l,s),void 0,null),l},useId:function(){var i=Gi(),s=wn.identifierPrefix;if(Zt){var l=rr,u=ir;l=(u&~(1<<32-Z(u)-1)).toString(32)+l,s=":"+s+"R"+l,l=pa++,0<l&&(s+="H"+l.toString(32)),s+=":"}else l=SM++,s=":"+s+"r"+l.toString(32)+":";return i.memoizedState=s},unstable_isNewReconciler:!1},AM={readContext:hi,useCallback:hg,useContext:hi,useEffect:xd,useImperativeHandle:fg,useInsertionEffect:cg,useLayoutEffect:ug,useMemo:pg,useReducer:gd,useRef:ag,useState:function(){return gd(ma)},useDebugValue:_d,useDeferredValue:function(i){var s=pi();return mg(s,xn.memoizedState,i)},useTransition:function(){var i=gd(ma)[0],s=pi().memoizedState;return[i,s]},useMutableSource:Jm,useSyncExternalStore:eg,useId:gg,unstable_isNewReconciler:!1},RM={readContext:hi,useCallback:hg,useContext:hi,useEffect:xd,useImperativeHandle:fg,useInsertionEffect:cg,useLayoutEffect:ug,useMemo:pg,useReducer:vd,useRef:ag,useState:function(){return vd(ma)},useDebugValue:_d,useDeferredValue:function(i){var s=pi();return xn===null?s.memoizedState=i:mg(s,xn.memoizedState,i)},useTransition:function(){var i=vd(ma)[0],s=pi().memoizedState;return[i,s]},useMutableSource:Jm,useSyncExternalStore:eg,useId:gg,unstable_isNewReconciler:!1};function Ai(i,s){if(i&&i.defaultProps){s=K({},s),i=i.defaultProps;for(var l in i)s[l]===void 0&&(s[l]=i[l]);return s}return s}function yd(i,s,l,u){s=i.memoizedState,l=l(u,s),l=l==null?s:K({},s,l),i.memoizedState=l,i.lanes===0&&(i.updateQueue.baseState=l)}var jl={isMounted:function(i){return(i=i._reactInternals)?Oi(i)===i:!1},enqueueSetState:function(i,s,l){i=i._reactInternals;var u=Wn(),p=kr(i),x=or(u,p);x.payload=s,l!=null&&(x.callback=l),s=Ir(i,x,p),s!==null&&(Ci(s,i,p,u),kl(s,i,p))},enqueueReplaceState:function(i,s,l){i=i._reactInternals;var u=Wn(),p=kr(i),x=or(u,p);x.tag=1,x.payload=s,l!=null&&(x.callback=l),s=Ir(i,x,p),s!==null&&(Ci(s,i,p,u),kl(s,i,p))},enqueueForceUpdate:function(i,s){i=i._reactInternals;var l=Wn(),u=kr(i),p=or(l,u);p.tag=2,s!=null&&(p.callback=s),s=Ir(i,p,u),s!==null&&(Ci(s,i,u,l),kl(s,i,u))}};function yg(i,s,l,u,p,x,T){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(u,x,T):s.prototype&&s.prototype.isPureReactComponent?!na(l,u)||!na(p,x):!0}function Sg(i,s,l){var u=!1,p=Lr,x=s.contextType;return typeof x=="object"&&x!==null?x=hi(x):(p=Yn(s)?cs:Nn.current,u=s.contextTypes,x=(u=u!=null)?Ks(i,p):Lr),s=new s(l,x),i.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=jl,i.stateNode=s,s._reactInternals=i,u&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=p,i.__reactInternalMemoizedMaskedChildContext=x),s}function Mg(i,s,l,u){i=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(l,u),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(l,u),s.state!==i&&jl.enqueueReplaceState(s,s.state,null)}function Sd(i,s,l,u){var p=i.stateNode;p.props=l,p.state=i.memoizedState,p.refs={},ad(i);var x=s.contextType;typeof x=="object"&&x!==null?p.context=hi(x):(x=Yn(s)?cs:Nn.current,p.context=Ks(i,x)),p.state=i.memoizedState,x=s.getDerivedStateFromProps,typeof x=="function"&&(yd(i,s,x,l),p.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(s=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),s!==p.state&&jl.enqueueReplaceState(p,p.state,null),Bl(i,l,p,u),p.state=i.memoizedState),typeof p.componentDidMount=="function"&&(i.flags|=4194308)}function io(i,s){try{var l="",u=s;do l+=ge(u),u=u.return;while(u);var p=l}catch(x){p=`
Error generating stack: `+x.message+`
`+x.stack}return{value:i,source:s,stack:p,digest:null}}function Md(i,s,l){return{value:i,source:null,stack:l??null,digest:s??null}}function Ed(i,s){try{console.error(s.value)}catch(l){setTimeout(function(){throw l})}}var bM=typeof WeakMap=="function"?WeakMap:Map;function Eg(i,s,l){l=or(-1,l),l.tag=3,l.payload={element:null};var u=s.value;return l.callback=function(){Jl||(Jl=!0,kd=u),Ed(i,s)},l}function wg(i,s,l){l=or(-1,l),l.tag=3;var u=i.type.getDerivedStateFromError;if(typeof u=="function"){var p=s.value;l.payload=function(){return u(p)},l.callback=function(){Ed(i,s)}}var x=i.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(l.callback=function(){Ed(i,s),typeof u!="function"&&(Ur===null?Ur=new Set([this]):Ur.add(this));var T=s.stack;this.componentDidCatch(s.value,{componentStack:T!==null?T:""})}),l}function Tg(i,s,l){var u=i.pingCache;if(u===null){u=i.pingCache=new bM;var p=new Set;u.set(s,p)}else p=u.get(s),p===void 0&&(p=new Set,u.set(s,p));p.has(l)||(p.add(l),i=HM.bind(null,i,s,l),s.then(i,i))}function Ag(i){do{var s;if((s=i.tag===13)&&(s=i.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return i;i=i.return}while(i!==null);return null}function Rg(i,s,l,u,p){return(i.mode&1)===0?(i===s?i.flags|=65536:(i.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(s=or(-1,1),s.tag=2,Ir(l,s,1))),l.lanes|=1),i):(i.flags|=65536,i.lanes=p,i)}var CM=C.ReactCurrentOwner,qn=!1;function Gn(i,s,l,u){s.child=i===null?Ym(s,null,l,u):Js(s,i.child,l,u)}function bg(i,s,l,u,p){l=l.render;var x=s.ref;return to(s,p),u=pd(i,s,l,u,x,p),l=md(),i!==null&&!qn?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~p,ar(i,s,p)):(Zt&&l&&Zu(s),s.flags|=1,Gn(i,s,u,p),s.child)}function Cg(i,s,l,u,p){if(i===null){var x=l.type;return typeof x=="function"&&!Xd(x)&&x.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(s.tag=15,s.type=x,Pg(i,s,x,u,p)):(i=sc(l.type,null,u,s,s.mode,p),i.ref=s.ref,i.return=s,s.child=i)}if(x=i.child,(i.lanes&p)===0){var T=x.memoizedProps;if(l=l.compare,l=l!==null?l:na,l(T,u)&&i.ref===s.ref)return ar(i,s,p)}return s.flags|=1,i=zr(x,u),i.ref=s.ref,i.return=s,s.child=i}function Pg(i,s,l,u,p){if(i!==null){var x=i.memoizedProps;if(na(x,u)&&i.ref===s.ref)if(qn=!1,s.pendingProps=u=x,(i.lanes&p)!==0)(i.flags&131072)!==0&&(qn=!0);else return s.lanes=i.lanes,ar(i,s,p)}return wd(i,s,l,u,p)}function Lg(i,s,l){var u=s.pendingProps,p=u.children,x=i!==null?i.memoizedState:null;if(u.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Gt(so,si),si|=l;else{if((l&1073741824)===0)return i=x!==null?x.baseLanes|l:l,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:i,cachePool:null,transitions:null},s.updateQueue=null,Gt(so,si),si|=i,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=x!==null?x.baseLanes:l,Gt(so,si),si|=u}else x!==null?(u=x.baseLanes|l,s.memoizedState=null):u=l,Gt(so,si),si|=u;return Gn(i,s,p,l),s.child}function Dg(i,s){var l=s.ref;(i===null&&l!==null||i!==null&&i.ref!==l)&&(s.flags|=512,s.flags|=2097152)}function wd(i,s,l,u,p){var x=Yn(l)?cs:Nn.current;return x=Ks(s,x),to(s,p),l=pd(i,s,l,u,x,p),u=md(),i!==null&&!qn?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~p,ar(i,s,p)):(Zt&&u&&Zu(s),s.flags|=1,Gn(i,s,l,p),s.child)}function Ng(i,s,l,u,p){if(Yn(l)){var x=!0;Pl(s)}else x=!1;if(to(s,p),s.stateNode===null)ql(i,s),Sg(s,l,u),Sd(s,l,u,p),u=!0;else if(i===null){var T=s.stateNode,U=s.memoizedProps;T.props=U;var H=T.context,le=l.contextType;typeof le=="object"&&le!==null?le=hi(le):(le=Yn(l)?cs:Nn.current,le=Ks(s,le));var ye=l.getDerivedStateFromProps,Ee=typeof ye=="function"||typeof T.getSnapshotBeforeUpdate=="function";Ee||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(U!==u||H!==le)&&Mg(s,T,u,le),Nr=!1;var _e=s.memoizedState;T.state=_e,Bl(s,u,T,p),H=s.memoizedState,U!==u||_e!==H||jn.current||Nr?(typeof ye=="function"&&(yd(s,l,ye,u),H=s.memoizedState),(U=Nr||yg(s,l,U,u,_e,H,le))?(Ee||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(s.flags|=4194308)):(typeof T.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=u,s.memoizedState=H),T.props=u,T.state=H,T.context=le,u=U):(typeof T.componentDidMount=="function"&&(s.flags|=4194308),u=!1)}else{T=s.stateNode,Km(i,s),U=s.memoizedProps,le=s.type===s.elementType?U:Ai(s.type,U),T.props=le,Ee=s.pendingProps,_e=T.context,H=l.contextType,typeof H=="object"&&H!==null?H=hi(H):(H=Yn(l)?cs:Nn.current,H=Ks(s,H));var He=l.getDerivedStateFromProps;(ye=typeof He=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(U!==Ee||_e!==H)&&Mg(s,T,u,H),Nr=!1,_e=s.memoizedState,T.state=_e,Bl(s,u,T,p);var Ke=s.memoizedState;U!==Ee||_e!==Ke||jn.current||Nr?(typeof He=="function"&&(yd(s,l,He,u),Ke=s.memoizedState),(le=Nr||yg(s,l,le,u,_e,Ke,H)||!1)?(ye||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(u,Ke,H),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(u,Ke,H)),typeof T.componentDidUpdate=="function"&&(s.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof T.componentDidUpdate!="function"||U===i.memoizedProps&&_e===i.memoizedState||(s.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||U===i.memoizedProps&&_e===i.memoizedState||(s.flags|=1024),s.memoizedProps=u,s.memoizedState=Ke),T.props=u,T.state=Ke,T.context=H,u=le):(typeof T.componentDidUpdate!="function"||U===i.memoizedProps&&_e===i.memoizedState||(s.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||U===i.memoizedProps&&_e===i.memoizedState||(s.flags|=1024),u=!1)}return Td(i,s,l,u,x,p)}function Td(i,s,l,u,p,x){Dg(i,s);var T=(s.flags&128)!==0;if(!u&&!T)return p&&km(s,l,!1),ar(i,s,x);u=s.stateNode,CM.current=s;var U=T&&typeof l.getDerivedStateFromError!="function"?null:u.render();return s.flags|=1,i!==null&&T?(s.child=Js(s,i.child,null,x),s.child=Js(s,null,U,x)):Gn(i,s,U,x),s.memoizedState=u.state,p&&km(s,l,!0),s.child}function Ig(i){var s=i.stateNode;s.pendingContext?Um(i,s.pendingContext,s.pendingContext!==s.context):s.context&&Um(i,s.context,!1),ld(i,s.containerInfo)}function Fg(i,s,l,u,p){return Qs(),td(p),s.flags|=256,Gn(i,s,l,u),s.child}var Ad={dehydrated:null,treeContext:null,retryLane:0};function Rd(i){return{baseLanes:i,cachePool:null,transitions:null}}function Ug(i,s,l){var u=s.pendingProps,p=en.current,x=!1,T=(s.flags&128)!==0,U;if((U=T)||(U=i!==null&&i.memoizedState===null?!1:(p&2)!==0),U?(x=!0,s.flags&=-129):(i===null||i.memoizedState!==null)&&(p|=1),Gt(en,p&1),i===null)return ed(s),i=s.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((s.mode&1)===0?s.lanes=1:i.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(T=u.children,i=u.fallback,x?(u=s.mode,x=s.child,T={mode:"hidden",children:T},(u&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=T):x=oc(T,u,0,null),i=_s(i,u,l,null),x.return=s,i.return=s,x.sibling=i,s.child=x,s.child.memoizedState=Rd(l),s.memoizedState=Ad,i):bd(s,T));if(p=i.memoizedState,p!==null&&(U=p.dehydrated,U!==null))return PM(i,s,T,u,U,p,l);if(x){x=u.fallback,T=s.mode,p=i.child,U=p.sibling;var H={mode:"hidden",children:u.children};return(T&1)===0&&s.child!==p?(u=s.child,u.childLanes=0,u.pendingProps=H,s.deletions=null):(u=zr(p,H),u.subtreeFlags=p.subtreeFlags&14680064),U!==null?x=zr(U,x):(x=_s(x,T,l,null),x.flags|=2),x.return=s,u.return=s,u.sibling=x,s.child=u,u=x,x=s.child,T=i.child.memoizedState,T=T===null?Rd(l):{baseLanes:T.baseLanes|l,cachePool:null,transitions:T.transitions},x.memoizedState=T,x.childLanes=i.childLanes&~l,s.memoizedState=Ad,u}return x=i.child,i=x.sibling,u=zr(x,{mode:"visible",children:u.children}),(s.mode&1)===0&&(u.lanes=l),u.return=s,u.sibling=null,i!==null&&(l=s.deletions,l===null?(s.deletions=[i],s.flags|=16):l.push(i)),s.child=u,s.memoizedState=null,u}function bd(i,s){return s=oc({mode:"visible",children:s},i.mode,0,null),s.return=i,i.child=s}function Yl(i,s,l,u){return u!==null&&td(u),Js(s,i.child,null,l),i=bd(s,s.pendingProps.children),i.flags|=2,s.memoizedState=null,i}function PM(i,s,l,u,p,x,T){if(l)return s.flags&256?(s.flags&=-257,u=Md(Error(t(422))),Yl(i,s,T,u)):s.memoizedState!==null?(s.child=i.child,s.flags|=128,null):(x=u.fallback,p=s.mode,u=oc({mode:"visible",children:u.children},p,0,null),x=_s(x,p,T,null),x.flags|=2,u.return=s,x.return=s,u.sibling=x,s.child=u,(s.mode&1)!==0&&Js(s,i.child,null,T),s.child.memoizedState=Rd(T),s.memoizedState=Ad,x);if((s.mode&1)===0)return Yl(i,s,T,null);if(p.data==="$!"){if(u=p.nextSibling&&p.nextSibling.dataset,u)var U=u.dgst;return u=U,x=Error(t(419)),u=Md(x,u,void 0),Yl(i,s,T,u)}if(U=(T&i.childLanes)!==0,qn||U){if(u=wn,u!==null){switch(T&-T){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(u.suspendedLanes|T))!==0?0:p,p!==0&&p!==x.retryLane&&(x.retryLane=p,sr(i,p),Ci(u,i,p,-1))}return Wd(),u=Md(Error(t(421))),Yl(i,s,T,u)}return p.data==="$?"?(s.flags|=128,s.child=i.child,s=GM.bind(null,i),p._reactRetry=s,null):(i=x.treeContext,ri=Cr(p.nextSibling),ii=s,Zt=!0,Ti=null,i!==null&&(di[fi++]=ir,di[fi++]=rr,di[fi++]=us,ir=i.id,rr=i.overflow,us=s),s=bd(s,u.children),s.flags|=4096,s)}function Og(i,s,l){i.lanes|=s;var u=i.alternate;u!==null&&(u.lanes|=s),sd(i.return,s,l)}function Cd(i,s,l,u,p){var x=i.memoizedState;x===null?i.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:u,tail:l,tailMode:p}:(x.isBackwards=s,x.rendering=null,x.renderingStartTime=0,x.last=u,x.tail=l,x.tailMode=p)}function kg(i,s,l){var u=s.pendingProps,p=u.revealOrder,x=u.tail;if(Gn(i,s,u.children,l),u=en.current,(u&2)!==0)u=u&1|2,s.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=s.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&Og(i,l,s);else if(i.tag===19)Og(i,l,s);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===s)break e;for(;i.sibling===null;){if(i.return===null||i.return===s)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}u&=1}if(Gt(en,u),(s.mode&1)===0)s.memoizedState=null;else switch(p){case"forwards":for(l=s.child,p=null;l!==null;)i=l.alternate,i!==null&&zl(i)===null&&(p=l),l=l.sibling;l=p,l===null?(p=s.child,s.child=null):(p=l.sibling,l.sibling=null),Cd(s,!1,p,l,x);break;case"backwards":for(l=null,p=s.child,s.child=null;p!==null;){if(i=p.alternate,i!==null&&zl(i)===null){s.child=p;break}i=p.sibling,p.sibling=l,l=p,p=i}Cd(s,!0,l,null,x);break;case"together":Cd(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function ql(i,s){(s.mode&1)===0&&i!==null&&(i.alternate=null,s.alternate=null,s.flags|=2)}function ar(i,s,l){if(i!==null&&(s.dependencies=i.dependencies),ms|=s.lanes,(l&s.childLanes)===0)return null;if(i!==null&&s.child!==i.child)throw Error(t(153));if(s.child!==null){for(i=s.child,l=zr(i,i.pendingProps),s.child=l,l.return=s;i.sibling!==null;)i=i.sibling,l=l.sibling=zr(i,i.pendingProps),l.return=s;l.sibling=null}return s.child}function LM(i,s,l){switch(s.tag){case 3:Ig(s),Qs();break;case 5:Qm(s);break;case 1:Yn(s.type)&&Pl(s);break;case 4:ld(s,s.stateNode.containerInfo);break;case 10:var u=s.type._context,p=s.memoizedProps.value;Gt(Ul,u._currentValue),u._currentValue=p;break;case 13:if(u=s.memoizedState,u!==null)return u.dehydrated!==null?(Gt(en,en.current&1),s.flags|=128,null):(l&s.child.childLanes)!==0?Ug(i,s,l):(Gt(en,en.current&1),i=ar(i,s,l),i!==null?i.sibling:null);Gt(en,en.current&1);break;case 19:if(u=(l&s.childLanes)!==0,(i.flags&128)!==0){if(u)return kg(i,s,l);s.flags|=128}if(p=s.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Gt(en,en.current),u)break;return null;case 22:case 23:return s.lanes=0,Lg(i,s,l)}return ar(i,s,l)}var Bg,Pd,zg,Vg;Bg=function(i,s){for(var l=s.child;l!==null;){if(l.tag===5||l.tag===6)i.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===s)break;for(;l.sibling===null;){if(l.return===null||l.return===s)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},Pd=function(){},zg=function(i,s,l,u){var p=i.memoizedProps;if(p!==u){i=s.stateNode,hs(Hi.current);var x=null;switch(l){case"input":p=ft(i,p),u=ft(i,u),x=[];break;case"select":p=K({},p,{value:void 0}),u=K({},u,{value:void 0}),x=[];break;case"textarea":p=qt(i,p),u=qt(i,u),x=[];break;default:typeof p.onClick!="function"&&typeof u.onClick=="function"&&(i.onclick=Rl)}me(l,u);var T;l=null;for(le in p)if(!u.hasOwnProperty(le)&&p.hasOwnProperty(le)&&p[le]!=null)if(le==="style"){var U=p[le];for(T in U)U.hasOwnProperty(T)&&(l||(l={}),l[T]="")}else le!=="dangerouslySetInnerHTML"&&le!=="children"&&le!=="suppressContentEditableWarning"&&le!=="suppressHydrationWarning"&&le!=="autoFocus"&&(o.hasOwnProperty(le)?x||(x=[]):(x=x||[]).push(le,null));for(le in u){var H=u[le];if(U=p!=null?p[le]:void 0,u.hasOwnProperty(le)&&H!==U&&(H!=null||U!=null))if(le==="style")if(U){for(T in U)!U.hasOwnProperty(T)||H&&H.hasOwnProperty(T)||(l||(l={}),l[T]="");for(T in H)H.hasOwnProperty(T)&&U[T]!==H[T]&&(l||(l={}),l[T]=H[T])}else l||(x||(x=[]),x.push(le,l)),l=H;else le==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,U=U?U.__html:void 0,H!=null&&U!==H&&(x=x||[]).push(le,H)):le==="children"?typeof H!="string"&&typeof H!="number"||(x=x||[]).push(le,""+H):le!=="suppressContentEditableWarning"&&le!=="suppressHydrationWarning"&&(o.hasOwnProperty(le)?(H!=null&&le==="onScroll"&&Wt("scroll",i),x||U===H||(x=[])):(x=x||[]).push(le,H))}l&&(x=x||[]).push("style",l);var le=x;(s.updateQueue=le)&&(s.flags|=4)}},Vg=function(i,s,l,u){l!==u&&(s.flags|=4)};function va(i,s){if(!Zt)switch(i.tailMode){case"hidden":s=i.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i.tail=null:l.sibling=null;break;case"collapsed":l=i.tail;for(var u=null;l!==null;)l.alternate!==null&&(u=l),l=l.sibling;u===null?s||i.tail===null?i.tail=null:i.tail.sibling=null:u.sibling=null}}function Fn(i){var s=i.alternate!==null&&i.alternate.child===i.child,l=0,u=0;if(s)for(var p=i.child;p!==null;)l|=p.lanes|p.childLanes,u|=p.subtreeFlags&14680064,u|=p.flags&14680064,p.return=i,p=p.sibling;else for(p=i.child;p!==null;)l|=p.lanes|p.childLanes,u|=p.subtreeFlags,u|=p.flags,p.return=i,p=p.sibling;return i.subtreeFlags|=u,i.childLanes=l,s}function DM(i,s,l){var u=s.pendingProps;switch(Qu(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Fn(s),null;case 1:return Yn(s.type)&&Cl(),Fn(s),null;case 3:return u=s.stateNode,no(),Xt(jn),Xt(Nn),dd(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(i===null||i.child===null)&&(Il(s)?s.flags|=4:i===null||i.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,Ti!==null&&(Vd(Ti),Ti=null))),Pd(i,s),Fn(s),null;case 5:cd(s);var p=hs(fa.current);if(l=s.type,i!==null&&s.stateNode!=null)zg(i,s,l,u,p),i.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!u){if(s.stateNode===null)throw Error(t(166));return Fn(s),null}if(i=hs(Hi.current),Il(s)){u=s.stateNode,l=s.type;var x=s.memoizedProps;switch(u[Vi]=s,u[aa]=x,i=(s.mode&1)!==0,l){case"dialog":Wt("cancel",u),Wt("close",u);break;case"iframe":case"object":case"embed":Wt("load",u);break;case"video":case"audio":for(p=0;p<ra.length;p++)Wt(ra[p],u);break;case"source":Wt("error",u);break;case"img":case"image":case"link":Wt("error",u),Wt("load",u);break;case"details":Wt("toggle",u);break;case"input":Ve(u,x),Wt("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!x.multiple},Wt("invalid",u);break;case"textarea":hn(u,x),Wt("invalid",u)}me(l,x),p=null;for(var T in x)if(x.hasOwnProperty(T)){var U=x[T];T==="children"?typeof U=="string"?u.textContent!==U&&(x.suppressHydrationWarning!==!0&&Al(u.textContent,U,i),p=["children",U]):typeof U=="number"&&u.textContent!==""+U&&(x.suppressHydrationWarning!==!0&&Al(u.textContent,U,i),p=["children",""+U]):o.hasOwnProperty(T)&&U!=null&&T==="onScroll"&&Wt("scroll",u)}switch(l){case"input":tt(u),Tt(u,x,!0);break;case"textarea":tt(u),xt(u);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(u.onclick=Rl)}u=p,s.updateQueue=u,u!==null&&(s.flags|=4)}else{T=p.nodeType===9?p:p.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=Dt(l)),i==="http://www.w3.org/1999/xhtml"?l==="script"?(i=T.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof u.is=="string"?i=T.createElement(l,{is:u.is}):(i=T.createElement(l),l==="select"&&(T=i,u.multiple?T.multiple=!0:u.size&&(T.size=u.size))):i=T.createElementNS(i,l),i[Vi]=s,i[aa]=u,Bg(i,s,!1,!1),s.stateNode=i;e:{switch(T=Re(l,u),l){case"dialog":Wt("cancel",i),Wt("close",i),p=u;break;case"iframe":case"object":case"embed":Wt("load",i),p=u;break;case"video":case"audio":for(p=0;p<ra.length;p++)Wt(ra[p],i);p=u;break;case"source":Wt("error",i),p=u;break;case"img":case"image":case"link":Wt("error",i),Wt("load",i),p=u;break;case"details":Wt("toggle",i),p=u;break;case"input":Ve(i,u),p=ft(i,u),Wt("invalid",i);break;case"option":p=u;break;case"select":i._wrapperState={wasMultiple:!!u.multiple},p=K({},u,{value:void 0}),Wt("invalid",i);break;case"textarea":hn(i,u),p=qt(i,u),Wt("invalid",i);break;default:p=u}me(l,p),U=p;for(x in U)if(U.hasOwnProperty(x)){var H=U[x];x==="style"?ee(i,H):x==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&on(i,H)):x==="children"?typeof H=="string"?(l!=="textarea"||H!=="")&&nt(i,H):typeof H=="number"&&nt(i,""+H):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(o.hasOwnProperty(x)?H!=null&&x==="onScroll"&&Wt("scroll",i):H!=null&&D(i,x,H,T))}switch(l){case"input":tt(i),Tt(i,u,!1);break;case"textarea":tt(i),xt(i);break;case"option":u.value!=null&&i.setAttribute("value",""+ve(u.value));break;case"select":i.multiple=!!u.multiple,x=u.value,x!=null?Yt(i,!!u.multiple,x,!1):u.defaultValue!=null&&Yt(i,!!u.multiple,u.defaultValue,!0);break;default:typeof p.onClick=="function"&&(i.onclick=Rl)}switch(l){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return Fn(s),null;case 6:if(i&&s.stateNode!=null)Vg(i,s,i.memoizedProps,u);else{if(typeof u!="string"&&s.stateNode===null)throw Error(t(166));if(l=hs(fa.current),hs(Hi.current),Il(s)){if(u=s.stateNode,l=s.memoizedProps,u[Vi]=s,(x=u.nodeValue!==l)&&(i=ii,i!==null))switch(i.tag){case 3:Al(u.nodeValue,l,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&Al(u.nodeValue,l,(i.mode&1)!==0)}x&&(s.flags|=4)}else u=(l.nodeType===9?l:l.ownerDocument).createTextNode(u),u[Vi]=s,s.stateNode=u}return Fn(s),null;case 13:if(Xt(en),u=s.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(Zt&&ri!==null&&(s.mode&1)!==0&&(s.flags&128)===0)Wm(),Qs(),s.flags|=98560,x=!1;else if(x=Il(s),u!==null&&u.dehydrated!==null){if(i===null){if(!x)throw Error(t(318));if(x=s.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[Vi]=s}else Qs(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;Fn(s),x=!1}else Ti!==null&&(Vd(Ti),Ti=null),x=!0;if(!x)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=l,s):(u=u!==null,u!==(i!==null&&i.memoizedState!==null)&&u&&(s.child.flags|=8192,(s.mode&1)!==0&&(i===null||(en.current&1)!==0?_n===0&&(_n=3):Wd())),s.updateQueue!==null&&(s.flags|=4),Fn(s),null);case 4:return no(),Pd(i,s),i===null&&sa(s.stateNode.containerInfo),Fn(s),null;case 10:return rd(s.type._context),Fn(s),null;case 17:return Yn(s.type)&&Cl(),Fn(s),null;case 19:if(Xt(en),x=s.memoizedState,x===null)return Fn(s),null;if(u=(s.flags&128)!==0,T=x.rendering,T===null)if(u)va(x,!1);else{if(_n!==0||i!==null&&(i.flags&128)!==0)for(i=s.child;i!==null;){if(T=zl(i),T!==null){for(s.flags|=128,va(x,!1),u=T.updateQueue,u!==null&&(s.updateQueue=u,s.flags|=4),s.subtreeFlags=0,u=l,l=s.child;l!==null;)x=l,i=u,x.flags&=14680066,T=x.alternate,T===null?(x.childLanes=0,x.lanes=i,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=T.childLanes,x.lanes=T.lanes,x.child=T.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=T.memoizedProps,x.memoizedState=T.memoizedState,x.updateQueue=T.updateQueue,x.type=T.type,i=T.dependencies,x.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),l=l.sibling;return Gt(en,en.current&1|2),s.child}i=i.sibling}x.tail!==null&&Kt()>oo&&(s.flags|=128,u=!0,va(x,!1),s.lanes=4194304)}else{if(!u)if(i=zl(T),i!==null){if(s.flags|=128,u=!0,l=i.updateQueue,l!==null&&(s.updateQueue=l,s.flags|=4),va(x,!0),x.tail===null&&x.tailMode==="hidden"&&!T.alternate&&!Zt)return Fn(s),null}else 2*Kt()-x.renderingStartTime>oo&&l!==1073741824&&(s.flags|=128,u=!0,va(x,!1),s.lanes=4194304);x.isBackwards?(T.sibling=s.child,s.child=T):(l=x.last,l!==null?l.sibling=T:s.child=T,x.last=T)}return x.tail!==null?(s=x.tail,x.rendering=s,x.tail=s.sibling,x.renderingStartTime=Kt(),s.sibling=null,l=en.current,Gt(en,u?l&1|2:l&1),s):(Fn(s),null);case 22:case 23:return Gd(),u=s.memoizedState!==null,i!==null&&i.memoizedState!==null!==u&&(s.flags|=8192),u&&(s.mode&1)!==0?(si&1073741824)!==0&&(Fn(s),s.subtreeFlags&6&&(s.flags|=8192)):Fn(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function NM(i,s){switch(Qu(s),s.tag){case 1:return Yn(s.type)&&Cl(),i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 3:return no(),Xt(jn),Xt(Nn),dd(),i=s.flags,(i&65536)!==0&&(i&128)===0?(s.flags=i&-65537|128,s):null;case 5:return cd(s),null;case 13:if(Xt(en),i=s.memoizedState,i!==null&&i.dehydrated!==null){if(s.alternate===null)throw Error(t(340));Qs()}return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 19:return Xt(en),null;case 4:return no(),null;case 10:return rd(s.type._context),null;case 22:case 23:return Gd(),null;case 24:return null;default:return null}}var Kl=!1,Un=!1,IM=typeof WeakSet=="function"?WeakSet:Set,Xe=null;function ro(i,s){var l=i.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(u){ln(i,s,u)}else l.current=null}function Ld(i,s,l){try{l()}catch(u){ln(i,s,u)}}var Hg=!1;function FM(i,s){if(Gu=ml,i=ym(),Fu(i)){if("selectionStart"in i)var l={start:i.selectionStart,end:i.selectionEnd};else e:{l=(l=i.ownerDocument)&&l.defaultView||window;var u=l.getSelection&&l.getSelection();if(u&&u.rangeCount!==0){l=u.anchorNode;var p=u.anchorOffset,x=u.focusNode;u=u.focusOffset;try{l.nodeType,x.nodeType}catch{l=null;break e}var T=0,U=-1,H=-1,le=0,ye=0,Ee=i,_e=null;t:for(;;){for(var He;Ee!==l||p!==0&&Ee.nodeType!==3||(U=T+p),Ee!==x||u!==0&&Ee.nodeType!==3||(H=T+u),Ee.nodeType===3&&(T+=Ee.nodeValue.length),(He=Ee.firstChild)!==null;)_e=Ee,Ee=He;for(;;){if(Ee===i)break t;if(_e===l&&++le===p&&(U=T),_e===x&&++ye===u&&(H=T),(He=Ee.nextSibling)!==null)break;Ee=_e,_e=Ee.parentNode}Ee=He}l=U===-1||H===-1?null:{start:U,end:H}}else l=null}l=l||{start:0,end:0}}else l=null;for(Wu={focusedElem:i,selectionRange:l},ml=!1,Xe=s;Xe!==null;)if(s=Xe,i=s.child,(s.subtreeFlags&1028)!==0&&i!==null)i.return=s,Xe=i;else for(;Xe!==null;){s=Xe;try{var Ke=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(Ke!==null){var $e=Ke.memoizedProps,dn=Ke.memoizedState,te=s.stateNode,j=te.getSnapshotBeforeUpdate(s.elementType===s.type?$e:Ai(s.type,$e),dn);te.__reactInternalSnapshotBeforeUpdate=j}break;case 3:var se=s.stateNode.containerInfo;se.nodeType===1?se.textContent="":se.nodeType===9&&se.documentElement&&se.removeChild(se.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){ln(s,s.return,Ae)}if(i=s.sibling,i!==null){i.return=s.return,Xe=i;break}Xe=s.return}return Ke=Hg,Hg=!1,Ke}function xa(i,s,l){var u=s.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var p=u=u.next;do{if((p.tag&i)===i){var x=p.destroy;p.destroy=void 0,x!==void 0&&Ld(s,l,x)}p=p.next}while(p!==u)}}function $l(i,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var l=s=s.next;do{if((l.tag&i)===i){var u=l.create;l.destroy=u()}l=l.next}while(l!==s)}}function Dd(i){var s=i.ref;if(s!==null){var l=i.stateNode;switch(i.tag){case 5:i=l;break;default:i=l}typeof s=="function"?s(i):s.current=i}}function Gg(i){var s=i.alternate;s!==null&&(i.alternate=null,Gg(s)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(s=i.stateNode,s!==null&&(delete s[Vi],delete s[aa],delete s[qu],delete s[vM],delete s[xM])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function Wg(i){return i.tag===5||i.tag===3||i.tag===4}function Xg(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||Wg(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function Nd(i,s,l){var u=i.tag;if(u===5||u===6)i=i.stateNode,s?l.nodeType===8?l.parentNode.insertBefore(i,s):l.insertBefore(i,s):(l.nodeType===8?(s=l.parentNode,s.insertBefore(i,l)):(s=l,s.appendChild(i)),l=l._reactRootContainer,l!=null||s.onclick!==null||(s.onclick=Rl));else if(u!==4&&(i=i.child,i!==null))for(Nd(i,s,l),i=i.sibling;i!==null;)Nd(i,s,l),i=i.sibling}function Id(i,s,l){var u=i.tag;if(u===5||u===6)i=i.stateNode,s?l.insertBefore(i,s):l.appendChild(i);else if(u!==4&&(i=i.child,i!==null))for(Id(i,s,l),i=i.sibling;i!==null;)Id(i,s,l),i=i.sibling}var Rn=null,Ri=!1;function Fr(i,s,l){for(l=l.child;l!==null;)jg(i,s,l),l=l.sibling}function jg(i,s,l){if(re&&typeof re.onCommitFiberUnmount=="function")try{re.onCommitFiberUnmount(z,l)}catch{}switch(l.tag){case 5:Un||ro(l,s);case 6:var u=Rn,p=Ri;Rn=null,Fr(i,s,l),Rn=u,Ri=p,Rn!==null&&(Ri?(i=Rn,l=l.stateNode,i.nodeType===8?i.parentNode.removeChild(l):i.removeChild(l)):Rn.removeChild(l.stateNode));break;case 18:Rn!==null&&(Ri?(i=Rn,l=l.stateNode,i.nodeType===8?Yu(i.parentNode,l):i.nodeType===1&&Yu(i,l),$o(i)):Yu(Rn,l.stateNode));break;case 4:u=Rn,p=Ri,Rn=l.stateNode.containerInfo,Ri=!0,Fr(i,s,l),Rn=u,Ri=p;break;case 0:case 11:case 14:case 15:if(!Un&&(u=l.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){p=u=u.next;do{var x=p,T=x.destroy;x=x.tag,T!==void 0&&((x&2)!==0||(x&4)!==0)&&Ld(l,s,T),p=p.next}while(p!==u)}Fr(i,s,l);break;case 1:if(!Un&&(ro(l,s),u=l.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=l.memoizedProps,u.state=l.memoizedState,u.componentWillUnmount()}catch(U){ln(l,s,U)}Fr(i,s,l);break;case 21:Fr(i,s,l);break;case 22:l.mode&1?(Un=(u=Un)||l.memoizedState!==null,Fr(i,s,l),Un=u):Fr(i,s,l);break;default:Fr(i,s,l)}}function Yg(i){var s=i.updateQueue;if(s!==null){i.updateQueue=null;var l=i.stateNode;l===null&&(l=i.stateNode=new IM),s.forEach(function(u){var p=WM.bind(null,i,u);l.has(u)||(l.add(u),u.then(p,p))})}}function bi(i,s){var l=s.deletions;if(l!==null)for(var u=0;u<l.length;u++){var p=l[u];try{var x=i,T=s,U=T;e:for(;U!==null;){switch(U.tag){case 5:Rn=U.stateNode,Ri=!1;break e;case 3:Rn=U.stateNode.containerInfo,Ri=!0;break e;case 4:Rn=U.stateNode.containerInfo,Ri=!0;break e}U=U.return}if(Rn===null)throw Error(t(160));jg(x,T,p),Rn=null,Ri=!1;var H=p.alternate;H!==null&&(H.return=null),p.return=null}catch(le){ln(p,s,le)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)qg(s,i),s=s.sibling}function qg(i,s){var l=i.alternate,u=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(bi(s,i),Wi(i),u&4){try{xa(3,i,i.return),$l(3,i)}catch($e){ln(i,i.return,$e)}try{xa(5,i,i.return)}catch($e){ln(i,i.return,$e)}}break;case 1:bi(s,i),Wi(i),u&512&&l!==null&&ro(l,l.return);break;case 5:if(bi(s,i),Wi(i),u&512&&l!==null&&ro(l,l.return),i.flags&32){var p=i.stateNode;try{nt(p,"")}catch($e){ln(i,i.return,$e)}}if(u&4&&(p=i.stateNode,p!=null)){var x=i.memoizedProps,T=l!==null?l.memoizedProps:x,U=i.type,H=i.updateQueue;if(i.updateQueue=null,H!==null)try{U==="input"&&x.type==="radio"&&x.name!=null&&gt(p,x),Re(U,T);var le=Re(U,x);for(T=0;T<H.length;T+=2){var ye=H[T],Ee=H[T+1];ye==="style"?ee(p,Ee):ye==="dangerouslySetInnerHTML"?on(p,Ee):ye==="children"?nt(p,Ee):D(p,ye,Ee,le)}switch(U){case"input":vt(p,x);break;case"textarea":G(p,x);break;case"select":var _e=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!x.multiple;var He=x.value;He!=null?Yt(p,!!x.multiple,He,!1):_e!==!!x.multiple&&(x.defaultValue!=null?Yt(p,!!x.multiple,x.defaultValue,!0):Yt(p,!!x.multiple,x.multiple?[]:"",!1))}p[aa]=x}catch($e){ln(i,i.return,$e)}}break;case 6:if(bi(s,i),Wi(i),u&4){if(i.stateNode===null)throw Error(t(162));p=i.stateNode,x=i.memoizedProps;try{p.nodeValue=x}catch($e){ln(i,i.return,$e)}}break;case 3:if(bi(s,i),Wi(i),u&4&&l!==null&&l.memoizedState.isDehydrated)try{$o(s.containerInfo)}catch($e){ln(i,i.return,$e)}break;case 4:bi(s,i),Wi(i);break;case 13:bi(s,i),Wi(i),p=i.child,p.flags&8192&&(x=p.memoizedState!==null,p.stateNode.isHidden=x,!x||p.alternate!==null&&p.alternate.memoizedState!==null||(Od=Kt())),u&4&&Yg(i);break;case 22:if(ye=l!==null&&l.memoizedState!==null,i.mode&1?(Un=(le=Un)||ye,bi(s,i),Un=le):bi(s,i),Wi(i),u&8192){if(le=i.memoizedState!==null,(i.stateNode.isHidden=le)&&!ye&&(i.mode&1)!==0)for(Xe=i,ye=i.child;ye!==null;){for(Ee=Xe=ye;Xe!==null;){switch(_e=Xe,He=_e.child,_e.tag){case 0:case 11:case 14:case 15:xa(4,_e,_e.return);break;case 1:ro(_e,_e.return);var Ke=_e.stateNode;if(typeof Ke.componentWillUnmount=="function"){u=_e,l=_e.return;try{s=u,Ke.props=s.memoizedProps,Ke.state=s.memoizedState,Ke.componentWillUnmount()}catch($e){ln(u,l,$e)}}break;case 5:ro(_e,_e.return);break;case 22:if(_e.memoizedState!==null){Zg(Ee);continue}}He!==null?(He.return=_e,Xe=He):Zg(Ee)}ye=ye.sibling}e:for(ye=null,Ee=i;;){if(Ee.tag===5){if(ye===null){ye=Ee;try{p=Ee.stateNode,le?(x=p.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(U=Ee.stateNode,H=Ee.memoizedProps.style,T=H!=null&&H.hasOwnProperty("display")?H.display:null,U.style.display=A("display",T))}catch($e){ln(i,i.return,$e)}}}else if(Ee.tag===6){if(ye===null)try{Ee.stateNode.nodeValue=le?"":Ee.memoizedProps}catch($e){ln(i,i.return,$e)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===i)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===i)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===i)break e;ye===Ee&&(ye=null),Ee=Ee.return}ye===Ee&&(ye=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:bi(s,i),Wi(i),u&4&&Yg(i);break;case 21:break;default:bi(s,i),Wi(i)}}function Wi(i){var s=i.flags;if(s&2){try{e:{for(var l=i.return;l!==null;){if(Wg(l)){var u=l;break e}l=l.return}throw Error(t(160))}switch(u.tag){case 5:var p=u.stateNode;u.flags&32&&(nt(p,""),u.flags&=-33);var x=Xg(i);Id(i,x,p);break;case 3:case 4:var T=u.stateNode.containerInfo,U=Xg(i);Nd(i,U,T);break;default:throw Error(t(161))}}catch(H){ln(i,i.return,H)}i.flags&=-3}s&4096&&(i.flags&=-4097)}function UM(i,s,l){Xe=i,Kg(i)}function Kg(i,s,l){for(var u=(i.mode&1)!==0;Xe!==null;){var p=Xe,x=p.child;if(p.tag===22&&u){var T=p.memoizedState!==null||Kl;if(!T){var U=p.alternate,H=U!==null&&U.memoizedState!==null||Un;U=Kl;var le=Un;if(Kl=T,(Un=H)&&!le)for(Xe=p;Xe!==null;)T=Xe,H=T.child,T.tag===22&&T.memoizedState!==null?Qg(p):H!==null?(H.return=T,Xe=H):Qg(p);for(;x!==null;)Xe=x,Kg(x),x=x.sibling;Xe=p,Kl=U,Un=le}$g(i)}else(p.subtreeFlags&8772)!==0&&x!==null?(x.return=p,Xe=x):$g(i)}}function $g(i){for(;Xe!==null;){var s=Xe;if((s.flags&8772)!==0){var l=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:Un||$l(5,s);break;case 1:var u=s.stateNode;if(s.flags&4&&!Un)if(l===null)u.componentDidMount();else{var p=s.elementType===s.type?l.memoizedProps:Ai(s.type,l.memoizedProps);u.componentDidUpdate(p,l.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var x=s.updateQueue;x!==null&&Zm(s,x,u);break;case 3:var T=s.updateQueue;if(T!==null){if(l=null,s.child!==null)switch(s.child.tag){case 5:l=s.child.stateNode;break;case 1:l=s.child.stateNode}Zm(s,T,l)}break;case 5:var U=s.stateNode;if(l===null&&s.flags&4){l=U;var H=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&l.focus();break;case"img":H.src&&(l.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var le=s.alternate;if(le!==null){var ye=le.memoizedState;if(ye!==null){var Ee=ye.dehydrated;Ee!==null&&$o(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Un||s.flags&512&&Dd(s)}catch(_e){ln(s,s.return,_e)}}if(s===i){Xe=null;break}if(l=s.sibling,l!==null){l.return=s.return,Xe=l;break}Xe=s.return}}function Zg(i){for(;Xe!==null;){var s=Xe;if(s===i){Xe=null;break}var l=s.sibling;if(l!==null){l.return=s.return,Xe=l;break}Xe=s.return}}function Qg(i){for(;Xe!==null;){var s=Xe;try{switch(s.tag){case 0:case 11:case 15:var l=s.return;try{$l(4,s)}catch(H){ln(s,l,H)}break;case 1:var u=s.stateNode;if(typeof u.componentDidMount=="function"){var p=s.return;try{u.componentDidMount()}catch(H){ln(s,p,H)}}var x=s.return;try{Dd(s)}catch(H){ln(s,x,H)}break;case 5:var T=s.return;try{Dd(s)}catch(H){ln(s,T,H)}}}catch(H){ln(s,s.return,H)}if(s===i){Xe=null;break}var U=s.sibling;if(U!==null){U.return=s.return,Xe=U;break}Xe=s.return}}var OM=Math.ceil,Zl=C.ReactCurrentDispatcher,Fd=C.ReactCurrentOwner,mi=C.ReactCurrentBatchConfig,Lt=0,wn=null,pn=null,bn=0,si=0,so=Pr(0),_n=0,_a=null,ms=0,Ql=0,Ud=0,ya=null,Kn=null,Od=0,oo=1/0,lr=null,Jl=!1,kd=null,Ur=null,ec=!1,Or=null,tc=0,Sa=0,Bd=null,nc=-1,ic=0;function Wn(){return(Lt&6)!==0?Kt():nc!==-1?nc:nc=Kt()}function kr(i){return(i.mode&1)===0?1:(Lt&2)!==0&&bn!==0?bn&-bn:yM.transition!==null?(ic===0&&(ic=Bt()),ic):(i=Qe,i!==0||(i=window.event,i=i===void 0?16:em(i.type)),i)}function Ci(i,s,l,u){if(50<Sa)throw Sa=0,Bd=null,Error(t(185));an(i,l,u),((Lt&2)===0||i!==wn)&&(i===wn&&((Lt&2)===0&&(Ql|=l),_n===4&&Br(i,bn)),$n(i,u),l===1&&Lt===0&&(s.mode&1)===0&&(oo=Kt()+500,Ll&&Dr()))}function $n(i,s){var l=i.callbackNode;_t(i,s);var u=pt(i,i===wn?bn:0);if(u===0)l!==null&&Xo(l),i.callbackNode=null,i.callbackPriority=0;else if(s=u&-u,i.callbackPriority!==s){if(l!=null&&Xo(l),s===1)i.tag===0?_M(e0.bind(null,i)):Bm(e0.bind(null,i)),mM(function(){(Lt&6)===0&&Dr()}),l=null;else{switch(Bi(u)){case 1:l=jo;break;case 4:l=fl;break;case 16:l=Bs;break;case 536870912:l=b;break;default:l=Bs}l=l0(l,Jg.bind(null,i))}i.callbackPriority=s,i.callbackNode=l}}function Jg(i,s){if(nc=-1,ic=0,(Lt&6)!==0)throw Error(t(327));var l=i.callbackNode;if(ao()&&i.callbackNode!==l)return null;var u=pt(i,i===wn?bn:0);if(u===0)return null;if((u&30)!==0||(u&i.expiredLanes)!==0||s)s=rc(i,u);else{s=u;var p=Lt;Lt|=2;var x=n0();(wn!==i||bn!==s)&&(lr=null,oo=Kt()+500,vs(i,s));do try{zM();break}catch(U){t0(i,U)}while(!0);id(),Zl.current=x,Lt=p,pn!==null?s=0:(wn=null,bn=0,s=_n)}if(s!==0){if(s===2&&(p=$t(i),p!==0&&(u=p,s=zd(i,p))),s===1)throw l=_a,vs(i,0),Br(i,u),$n(i,Kt()),l;if(s===6)Br(i,u);else{if(p=i.current.alternate,(u&30)===0&&!kM(p)&&(s=rc(i,u),s===2&&(x=$t(i),x!==0&&(u=x,s=zd(i,x))),s===1))throw l=_a,vs(i,0),Br(i,u),$n(i,Kt()),l;switch(i.finishedWork=p,i.finishedLanes=u,s){case 0:case 1:throw Error(t(345));case 2:xs(i,Kn,lr);break;case 3:if(Br(i,u),(u&130023424)===u&&(s=Od+500-Kt(),10<s)){if(pt(i,0)!==0)break;if(p=i.suspendedLanes,(p&u)!==u){Wn(),i.pingedLanes|=i.suspendedLanes&p;break}i.timeoutHandle=ju(xs.bind(null,i,Kn,lr),s);break}xs(i,Kn,lr);break;case 4:if(Br(i,u),(u&4194240)===u)break;for(s=i.eventTimes,p=-1;0<u;){var T=31-Z(u);x=1<<T,T=s[T],T>p&&(p=T),u&=~x}if(u=p,u=Kt()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*OM(u/1960))-u,10<u){i.timeoutHandle=ju(xs.bind(null,i,Kn,lr),u);break}xs(i,Kn,lr);break;case 5:xs(i,Kn,lr);break;default:throw Error(t(329))}}}return $n(i,Kt()),i.callbackNode===l?Jg.bind(null,i):null}function zd(i,s){var l=ya;return i.current.memoizedState.isDehydrated&&(vs(i,s).flags|=256),i=rc(i,s),i!==2&&(s=Kn,Kn=l,s!==null&&Vd(s)),i}function Vd(i){Kn===null?Kn=i:Kn.push.apply(Kn,i)}function kM(i){for(var s=i;;){if(s.flags&16384){var l=s.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var u=0;u<l.length;u++){var p=l[u],x=p.getSnapshot;p=p.value;try{if(!wi(x(),p))return!1}catch{return!1}}}if(l=s.child,s.subtreeFlags&16384&&l!==null)l.return=s,s=l;else{if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Br(i,s){for(s&=~Ud,s&=~Ql,i.suspendedLanes|=s,i.pingedLanes&=~s,i=i.expirationTimes;0<s;){var l=31-Z(s),u=1<<l;i[l]=-1,s&=~u}}function e0(i){if((Lt&6)!==0)throw Error(t(327));ao();var s=pt(i,0);if((s&1)===0)return $n(i,Kt()),null;var l=rc(i,s);if(i.tag!==0&&l===2){var u=$t(i);u!==0&&(s=u,l=zd(i,u))}if(l===1)throw l=_a,vs(i,0),Br(i,s),$n(i,Kt()),l;if(l===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=s,xs(i,Kn,lr),$n(i,Kt()),null}function Hd(i,s){var l=Lt;Lt|=1;try{return i(s)}finally{Lt=l,Lt===0&&(oo=Kt()+500,Ll&&Dr())}}function gs(i){Or!==null&&Or.tag===0&&(Lt&6)===0&&ao();var s=Lt;Lt|=1;var l=mi.transition,u=Qe;try{if(mi.transition=null,Qe=1,i)return i()}finally{Qe=u,mi.transition=l,Lt=s,(Lt&6)===0&&Dr()}}function Gd(){si=so.current,Xt(so)}function vs(i,s){i.finishedWork=null,i.finishedLanes=0;var l=i.timeoutHandle;if(l!==-1&&(i.timeoutHandle=-1,pM(l)),pn!==null)for(l=pn.return;l!==null;){var u=l;switch(Qu(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&Cl();break;case 3:no(),Xt(jn),Xt(Nn),dd();break;case 5:cd(u);break;case 4:no();break;case 13:Xt(en);break;case 19:Xt(en);break;case 10:rd(u.type._context);break;case 22:case 23:Gd()}l=l.return}if(wn=i,pn=i=zr(i.current,null),bn=si=s,_n=0,_a=null,Ud=Ql=ms=0,Kn=ya=null,fs!==null){for(s=0;s<fs.length;s++)if(l=fs[s],u=l.interleaved,u!==null){l.interleaved=null;var p=u.next,x=l.pending;if(x!==null){var T=x.next;x.next=p,u.next=T}l.pending=u}fs=null}return i}function t0(i,s){do{var l=pn;try{if(id(),Vl.current=Xl,Hl){for(var u=tn.memoizedState;u!==null;){var p=u.queue;p!==null&&(p.pending=null),u=u.next}Hl=!1}if(ps=0,En=xn=tn=null,ha=!1,pa=0,Fd.current=null,l===null||l.return===null){_n=1,_a=s,pn=null;break}e:{var x=i,T=l.return,U=l,H=s;if(s=bn,U.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var le=H,ye=U,Ee=ye.tag;if((ye.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var _e=ye.alternate;_e?(ye.updateQueue=_e.updateQueue,ye.memoizedState=_e.memoizedState,ye.lanes=_e.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var He=Ag(T);if(He!==null){He.flags&=-257,Rg(He,T,U,x,s),He.mode&1&&Tg(x,le,s),s=He,H=le;var Ke=s.updateQueue;if(Ke===null){var $e=new Set;$e.add(H),s.updateQueue=$e}else Ke.add(H);break e}else{if((s&1)===0){Tg(x,le,s),Wd();break e}H=Error(t(426))}}else if(Zt&&U.mode&1){var dn=Ag(T);if(dn!==null){(dn.flags&65536)===0&&(dn.flags|=256),Rg(dn,T,U,x,s),td(io(H,U));break e}}x=H=io(H,U),_n!==4&&(_n=2),ya===null?ya=[x]:ya.push(x),x=T;do{switch(x.tag){case 3:x.flags|=65536,s&=-s,x.lanes|=s;var te=Eg(x,H,s);$m(x,te);break e;case 1:U=H;var j=x.type,se=x.stateNode;if((x.flags&128)===0&&(typeof j.getDerivedStateFromError=="function"||se!==null&&typeof se.componentDidCatch=="function"&&(Ur===null||!Ur.has(se)))){x.flags|=65536,s&=-s,x.lanes|=s;var Ae=wg(x,U,s);$m(x,Ae);break e}}x=x.return}while(x!==null)}r0(l)}catch(Je){s=Je,pn===l&&l!==null&&(pn=l=l.return);continue}break}while(!0)}function n0(){var i=Zl.current;return Zl.current=Xl,i===null?Xl:i}function Wd(){(_n===0||_n===3||_n===2)&&(_n=4),wn===null||(ms&268435455)===0&&(Ql&268435455)===0||Br(wn,bn)}function rc(i,s){var l=Lt;Lt|=2;var u=n0();(wn!==i||bn!==s)&&(lr=null,vs(i,s));do try{BM();break}catch(p){t0(i,p)}while(!0);if(id(),Lt=l,Zl.current=u,pn!==null)throw Error(t(261));return wn=null,bn=0,_n}function BM(){for(;pn!==null;)i0(pn)}function zM(){for(;pn!==null&&!as();)i0(pn)}function i0(i){var s=a0(i.alternate,i,si);i.memoizedProps=i.pendingProps,s===null?r0(i):pn=s,Fd.current=null}function r0(i){var s=i;do{var l=s.alternate;if(i=s.return,(s.flags&32768)===0){if(l=DM(l,s,si),l!==null){pn=l;return}}else{if(l=NM(l,s),l!==null){l.flags&=32767,pn=l;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{_n=6,pn=null;return}}if(s=s.sibling,s!==null){pn=s;return}pn=s=i}while(s!==null);_n===0&&(_n=5)}function xs(i,s,l){var u=Qe,p=mi.transition;try{mi.transition=null,Qe=1,VM(i,s,l,u)}finally{mi.transition=p,Qe=u}return null}function VM(i,s,l,u){do ao();while(Or!==null);if((Lt&6)!==0)throw Error(t(327));l=i.finishedWork;var p=i.finishedLanes;if(l===null)return null;if(i.finishedWork=null,i.finishedLanes=0,l===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var x=l.lanes|l.childLanes;if(qe(i,x),i===wn&&(pn=wn=null,bn=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||ec||(ec=!0,l0(Bs,function(){return ao(),null})),x=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||x){x=mi.transition,mi.transition=null;var T=Qe;Qe=1;var U=Lt;Lt|=4,Fd.current=null,FM(i,l),qg(l,i),aM(Wu),ml=!!Gu,Wu=Gu=null,i.current=l,UM(l),Eu(),Lt=U,Qe=T,mi.transition=x}else i.current=l;if(ec&&(ec=!1,Or=i,tc=p),x=i.pendingLanes,x===0&&(Ur=null),J(l.stateNode),$n(i,Kt()),s!==null)for(u=i.onRecoverableError,l=0;l<s.length;l++)p=s[l],u(p.value,{componentStack:p.stack,digest:p.digest});if(Jl)throw Jl=!1,i=kd,kd=null,i;return(tc&1)!==0&&i.tag!==0&&ao(),x=i.pendingLanes,(x&1)!==0?i===Bd?Sa++:(Sa=0,Bd=i):Sa=0,Dr(),null}function ao(){if(Or!==null){var i=Bi(tc),s=mi.transition,l=Qe;try{if(mi.transition=null,Qe=16>i?16:i,Or===null)var u=!1;else{if(i=Or,Or=null,tc=0,(Lt&6)!==0)throw Error(t(331));var p=Lt;for(Lt|=4,Xe=i.current;Xe!==null;){var x=Xe,T=x.child;if((Xe.flags&16)!==0){var U=x.deletions;if(U!==null){for(var H=0;H<U.length;H++){var le=U[H];for(Xe=le;Xe!==null;){var ye=Xe;switch(ye.tag){case 0:case 11:case 15:xa(8,ye,x)}var Ee=ye.child;if(Ee!==null)Ee.return=ye,Xe=Ee;else for(;Xe!==null;){ye=Xe;var _e=ye.sibling,He=ye.return;if(Gg(ye),ye===le){Xe=null;break}if(_e!==null){_e.return=He,Xe=_e;break}Xe=He}}}var Ke=x.alternate;if(Ke!==null){var $e=Ke.child;if($e!==null){Ke.child=null;do{var dn=$e.sibling;$e.sibling=null,$e=dn}while($e!==null)}}Xe=x}}if((x.subtreeFlags&2064)!==0&&T!==null)T.return=x,Xe=T;else e:for(;Xe!==null;){if(x=Xe,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:xa(9,x,x.return)}var te=x.sibling;if(te!==null){te.return=x.return,Xe=te;break e}Xe=x.return}}var j=i.current;for(Xe=j;Xe!==null;){T=Xe;var se=T.child;if((T.subtreeFlags&2064)!==0&&se!==null)se.return=T,Xe=se;else e:for(T=j;Xe!==null;){if(U=Xe,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:$l(9,U)}}catch(Je){ln(U,U.return,Je)}if(U===T){Xe=null;break e}var Ae=U.sibling;if(Ae!==null){Ae.return=U.return,Xe=Ae;break e}Xe=U.return}}if(Lt=p,Dr(),re&&typeof re.onPostCommitFiberRoot=="function")try{re.onPostCommitFiberRoot(z,i)}catch{}u=!0}return u}finally{Qe=l,mi.transition=s}}return!1}function s0(i,s,l){s=io(l,s),s=Eg(i,s,1),i=Ir(i,s,1),s=Wn(),i!==null&&(an(i,1,s),$n(i,s))}function ln(i,s,l){if(i.tag===3)s0(i,i,l);else for(;s!==null;){if(s.tag===3){s0(s,i,l);break}else if(s.tag===1){var u=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(Ur===null||!Ur.has(u))){i=io(l,i),i=wg(s,i,1),s=Ir(s,i,1),i=Wn(),s!==null&&(an(s,1,i),$n(s,i));break}}s=s.return}}function HM(i,s,l){var u=i.pingCache;u!==null&&u.delete(s),s=Wn(),i.pingedLanes|=i.suspendedLanes&l,wn===i&&(bn&l)===l&&(_n===4||_n===3&&(bn&130023424)===bn&&500>Kt()-Od?vs(i,0):Ud|=l),$n(i,s)}function o0(i,s){s===0&&((i.mode&1)===0?s=1:(s=je,je<<=1,(je&130023424)===0&&(je=4194304)));var l=Wn();i=sr(i,s),i!==null&&(an(i,s,l),$n(i,l))}function GM(i){var s=i.memoizedState,l=0;s!==null&&(l=s.retryLane),o0(i,l)}function WM(i,s){var l=0;switch(i.tag){case 13:var u=i.stateNode,p=i.memoizedState;p!==null&&(l=p.retryLane);break;case 19:u=i.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(s),o0(i,l)}var a0;a0=function(i,s,l){if(i!==null)if(i.memoizedProps!==s.pendingProps||jn.current)qn=!0;else{if((i.lanes&l)===0&&(s.flags&128)===0)return qn=!1,LM(i,s,l);qn=(i.flags&131072)!==0}else qn=!1,Zt&&(s.flags&1048576)!==0&&zm(s,Nl,s.index);switch(s.lanes=0,s.tag){case 2:var u=s.type;ql(i,s),i=s.pendingProps;var p=Ks(s,Nn.current);to(s,l),p=pd(null,s,u,i,p,l);var x=md();return s.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,Yn(u)?(x=!0,Pl(s)):x=!1,s.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,ad(s),p.updater=jl,s.stateNode=p,p._reactInternals=s,Sd(s,u,i,l),s=Td(null,s,u,!0,x,l)):(s.tag=0,Zt&&x&&Zu(s),Gn(null,s,p,l),s=s.child),s;case 16:u=s.elementType;e:{switch(ql(i,s),i=s.pendingProps,p=u._init,u=p(u._payload),s.type=u,p=s.tag=jM(u),i=Ai(u,i),p){case 0:s=wd(null,s,u,i,l);break e;case 1:s=Ng(null,s,u,i,l);break e;case 11:s=bg(null,s,u,i,l);break e;case 14:s=Cg(null,s,u,Ai(u.type,i),l);break e}throw Error(t(306,u,""))}return s;case 0:return u=s.type,p=s.pendingProps,p=s.elementType===u?p:Ai(u,p),wd(i,s,u,p,l);case 1:return u=s.type,p=s.pendingProps,p=s.elementType===u?p:Ai(u,p),Ng(i,s,u,p,l);case 3:e:{if(Ig(s),i===null)throw Error(t(387));u=s.pendingProps,x=s.memoizedState,p=x.element,Km(i,s),Bl(s,u,null,l);var T=s.memoizedState;if(u=T.element,x.isDehydrated)if(x={element:u,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},s.updateQueue.baseState=x,s.memoizedState=x,s.flags&256){p=io(Error(t(423)),s),s=Fg(i,s,u,l,p);break e}else if(u!==p){p=io(Error(t(424)),s),s=Fg(i,s,u,l,p);break e}else for(ri=Cr(s.stateNode.containerInfo.firstChild),ii=s,Zt=!0,Ti=null,l=Ym(s,null,u,l),s.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Qs(),u===p){s=ar(i,s,l);break e}Gn(i,s,u,l)}s=s.child}return s;case 5:return Qm(s),i===null&&ed(s),u=s.type,p=s.pendingProps,x=i!==null?i.memoizedProps:null,T=p.children,Xu(u,p)?T=null:x!==null&&Xu(u,x)&&(s.flags|=32),Dg(i,s),Gn(i,s,T,l),s.child;case 6:return i===null&&ed(s),null;case 13:return Ug(i,s,l);case 4:return ld(s,s.stateNode.containerInfo),u=s.pendingProps,i===null?s.child=Js(s,null,u,l):Gn(i,s,u,l),s.child;case 11:return u=s.type,p=s.pendingProps,p=s.elementType===u?p:Ai(u,p),bg(i,s,u,p,l);case 7:return Gn(i,s,s.pendingProps,l),s.child;case 8:return Gn(i,s,s.pendingProps.children,l),s.child;case 12:return Gn(i,s,s.pendingProps.children,l),s.child;case 10:e:{if(u=s.type._context,p=s.pendingProps,x=s.memoizedProps,T=p.value,Gt(Ul,u._currentValue),u._currentValue=T,x!==null)if(wi(x.value,T)){if(x.children===p.children&&!jn.current){s=ar(i,s,l);break e}}else for(x=s.child,x!==null&&(x.return=s);x!==null;){var U=x.dependencies;if(U!==null){T=x.child;for(var H=U.firstContext;H!==null;){if(H.context===u){if(x.tag===1){H=or(-1,l&-l),H.tag=2;var le=x.updateQueue;if(le!==null){le=le.shared;var ye=le.pending;ye===null?H.next=H:(H.next=ye.next,ye.next=H),le.pending=H}}x.lanes|=l,H=x.alternate,H!==null&&(H.lanes|=l),sd(x.return,l,s),U.lanes|=l;break}H=H.next}}else if(x.tag===10)T=x.type===s.type?null:x.child;else if(x.tag===18){if(T=x.return,T===null)throw Error(t(341));T.lanes|=l,U=T.alternate,U!==null&&(U.lanes|=l),sd(T,l,s),T=x.sibling}else T=x.child;if(T!==null)T.return=x;else for(T=x;T!==null;){if(T===s){T=null;break}if(x=T.sibling,x!==null){x.return=T.return,T=x;break}T=T.return}x=T}Gn(i,s,p.children,l),s=s.child}return s;case 9:return p=s.type,u=s.pendingProps.children,to(s,l),p=hi(p),u=u(p),s.flags|=1,Gn(i,s,u,l),s.child;case 14:return u=s.type,p=Ai(u,s.pendingProps),p=Ai(u.type,p),Cg(i,s,u,p,l);case 15:return Pg(i,s,s.type,s.pendingProps,l);case 17:return u=s.type,p=s.pendingProps,p=s.elementType===u?p:Ai(u,p),ql(i,s),s.tag=1,Yn(u)?(i=!0,Pl(s)):i=!1,to(s,l),Sg(s,u,p),Sd(s,u,p,l),Td(null,s,u,!0,i,l);case 19:return kg(i,s,l);case 22:return Lg(i,s,l)}throw Error(t(156,s.tag))};function l0(i,s){return Wo(i,s)}function XM(i,s,l,u){this.tag=i,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gi(i,s,l,u){return new XM(i,s,l,u)}function Xd(i){return i=i.prototype,!(!i||!i.isReactComponent)}function jM(i){if(typeof i=="function")return Xd(i)?1:0;if(i!=null){if(i=i.$$typeof,i===ie)return 11;if(i===oe)return 14}return 2}function zr(i,s){var l=i.alternate;return l===null?(l=gi(i.tag,s,i.key,i.mode),l.elementType=i.elementType,l.type=i.type,l.stateNode=i.stateNode,l.alternate=i,i.alternate=l):(l.pendingProps=s,l.type=i.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=i.flags&14680064,l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,s=i.dependencies,l.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},l.sibling=i.sibling,l.index=i.index,l.ref=i.ref,l}function sc(i,s,l,u,p,x){var T=2;if(u=i,typeof i=="function")Xd(i)&&(T=1);else if(typeof i=="string")T=5;else e:switch(i){case E:return _s(l.children,p,x,s);case P:T=8,p|=8;break;case q:return i=gi(12,l,s,p|2),i.elementType=q,i.lanes=x,i;case ce:return i=gi(13,l,s,p),i.elementType=ce,i.lanes=x,i;case V:return i=gi(19,l,s,p),i.elementType=V,i.lanes=x,i;case X:return oc(l,p,x,s);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case B:T=10;break e;case W:T=9;break e;case ie:T=11;break e;case oe:T=14;break e;case de:T=16,u=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return s=gi(T,l,s,p),s.elementType=i,s.type=u,s.lanes=x,s}function _s(i,s,l,u){return i=gi(7,i,u,s),i.lanes=l,i}function oc(i,s,l,u){return i=gi(22,i,u,s),i.elementType=X,i.lanes=l,i.stateNode={isHidden:!1},i}function jd(i,s,l){return i=gi(6,i,null,s),i.lanes=l,i}function Yd(i,s,l){return s=gi(4,i.children!==null?i.children:[],i.key,s),s.lanes=l,s.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},s}function YM(i,s,l,u,p){this.tag=s,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ut(0),this.expirationTimes=Ut(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ut(0),this.identifierPrefix=u,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function qd(i,s,l,u,p,x,T,U,H){return i=new YM(i,s,l,U,H),s===1?(s=1,x===!0&&(s|=8)):s=0,x=gi(3,null,null,s),i.current=x,x.stateNode=i,x.memoizedState={element:u,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},ad(x),i}function qM(i,s,l){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:u==null?null:""+u,children:i,containerInfo:s,implementation:l}}function c0(i){if(!i)return Lr;i=i._reactInternals;e:{if(Oi(i)!==i||i.tag!==1)throw Error(t(170));var s=i;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(Yn(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(i.tag===1){var l=i.type;if(Yn(l))return Om(i,l,s)}return s}function u0(i,s,l,u,p,x,T,U,H){return i=qd(l,u,!0,i,p,x,T,U,H),i.context=c0(null),l=i.current,u=Wn(),p=kr(l),x=or(u,p),x.callback=s??null,Ir(l,x,p),i.current.lanes=p,an(i,p,u),$n(i,u),i}function ac(i,s,l,u){var p=s.current,x=Wn(),T=kr(p);return l=c0(l),s.context===null?s.context=l:s.pendingContext=l,s=or(x,T),s.payload={element:i},u=u===void 0?null:u,u!==null&&(s.callback=u),i=Ir(p,s,T),i!==null&&(Ci(i,p,T,x),kl(i,p,T)),T}function lc(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function d0(i,s){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var l=i.retryLane;i.retryLane=l!==0&&l<s?l:s}}function Kd(i,s){d0(i,s),(i=i.alternate)&&d0(i,s)}function KM(){return null}var f0=typeof reportError=="function"?reportError:function(i){console.error(i)};function $d(i){this._internalRoot=i}cc.prototype.render=$d.prototype.render=function(i){var s=this._internalRoot;if(s===null)throw Error(t(409));ac(i,s,null,null)},cc.prototype.unmount=$d.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var s=i.containerInfo;gs(function(){ac(null,i,null,null)}),s[tr]=null}};function cc(i){this._internalRoot=i}cc.prototype.unstable_scheduleHydration=function(i){if(i){var s=zi();i={blockedOn:null,target:i,priority:s};for(var l=0;l<Ar.length&&s!==0&&s<Ar[l].priority;l++);Ar.splice(l,0,i),l===0&&Qp(i)}};function Zd(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function uc(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function h0(){}function $M(i,s,l,u,p){if(p){if(typeof u=="function"){var x=u;u=function(){var le=lc(T);x.call(le)}}var T=u0(s,u,i,0,null,!1,!1,"",h0);return i._reactRootContainer=T,i[tr]=T.current,sa(i.nodeType===8?i.parentNode:i),gs(),T}for(;p=i.lastChild;)i.removeChild(p);if(typeof u=="function"){var U=u;u=function(){var le=lc(H);U.call(le)}}var H=qd(i,0,!1,null,null,!1,!1,"",h0);return i._reactRootContainer=H,i[tr]=H.current,sa(i.nodeType===8?i.parentNode:i),gs(function(){ac(s,H,l,u)}),H}function dc(i,s,l,u,p){var x=l._reactRootContainer;if(x){var T=x;if(typeof p=="function"){var U=p;p=function(){var H=lc(T);U.call(H)}}ac(s,T,i,p)}else T=$M(l,s,i,p,u);return lc(T)}vn=function(i){switch(i.tag){case 3:var s=i.stateNode;if(s.current.memoizedState.isDehydrated){var l=ot(s.pendingLanes);l!==0&&(gn(s,l|1),$n(s,Kt()),(Lt&6)===0&&(oo=Kt()+500,Dr()))}break;case 13:gs(function(){var u=sr(i,1);if(u!==null){var p=Wn();Ci(u,i,1,p)}}),Kd(i,1)}},wr=function(i){if(i.tag===13){var s=sr(i,134217728);if(s!==null){var l=Wn();Ci(s,i,134217728,l)}Kd(i,134217728)}},Ei=function(i){if(i.tag===13){var s=kr(i),l=sr(i,s);if(l!==null){var u=Wn();Ci(l,i,s,u)}Kd(i,s)}},zi=function(){return Qe},Mt=function(i,s){var l=Qe;try{return Qe=i,s()}finally{Qe=l}},he=function(i,s,l){switch(s){case"input":if(vt(i,l),s=l.name,l.type==="radio"&&s!=null){for(l=i;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<l.length;s++){var u=l[s];if(u!==i&&u.form===i.form){var p=bl(u);if(!p)throw Error(t(90));wt(u),vt(u,p)}}}break;case"textarea":G(i,l);break;case"select":s=l.value,s!=null&&Yt(i,!!l.multiple,s,!1)}},we=Hd,be=gs;var ZM={usingClientEntryPoint:!1,Events:[la,Ys,bl,ue,Pe,Hd]},Ma={findFiberByHostInstance:ls,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},QM={bundleType:Ma.bundleType,version:Ma.version,rendererPackageName:Ma.rendererPackageName,rendererConfig:Ma.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=Go(i),i===null?null:i.stateNode},findFiberByHostInstance:Ma.findFiberByHostInstance||KM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fc.isDisabled&&fc.supportsFiber)try{z=fc.inject(QM),re=fc}catch{}}return Zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ZM,Zn.createPortal=function(i,s){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zd(s))throw Error(t(200));return qM(i,s,null,l)},Zn.createRoot=function(i,s){if(!Zd(i))throw Error(t(299));var l=!1,u="",p=f0;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(u=s.identifierPrefix),s.onRecoverableError!==void 0&&(p=s.onRecoverableError)),s=qd(i,1,!1,null,null,l,!1,u,p),i[tr]=s.current,sa(i.nodeType===8?i.parentNode:i),new $d(s)},Zn.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var s=i._reactInternals;if(s===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=Go(s),i=i===null?null:i.stateNode,i},Zn.flushSync=function(i){return gs(i)},Zn.hydrate=function(i,s,l){if(!uc(s))throw Error(t(200));return dc(null,i,s,!0,l)},Zn.hydrateRoot=function(i,s,l){if(!Zd(i))throw Error(t(405));var u=l!=null&&l.hydratedSources||null,p=!1,x="",T=f0;if(l!=null&&(l.unstable_strictMode===!0&&(p=!0),l.identifierPrefix!==void 0&&(x=l.identifierPrefix),l.onRecoverableError!==void 0&&(T=l.onRecoverableError)),s=u0(s,null,i,1,l??null,p,!1,x,T),i[tr]=s.current,sa(i),u)for(i=0;i<u.length;i++)l=u[i],p=l._getVersion,p=p(l._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[l,p]:s.mutableSourceEagerHydrationData.push(l,p);return new cc(s)},Zn.render=function(i,s,l){if(!uc(s))throw Error(t(200));return dc(null,i,s,!1,l)},Zn.unmountComponentAtNode=function(i){if(!uc(i))throw Error(t(40));return i._reactRootContainer?(gs(function(){dc(null,null,i,!1,function(){i._reactRootContainer=null,i[tr]=null})}),!0):!1},Zn.unstable_batchedUpdates=Hd,Zn.unstable_renderSubtreeIntoContainer=function(i,s,l,u){if(!uc(l))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return dc(i,s,l,!1,u)},Zn.version="18.3.1-next-f1338f8080-20240426",Zn}var S0;function lE(){if(S0)return ef.exports;S0=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}return n(),ef.exports=aE(),ef.exports}var M0;function cE(){if(M0)return hc;M0=1;var n=lE();return hc.createRoot=n.createRoot,hc.hydrateRoot=n.hydrateRoot,hc}var uE=cE();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Wx=(...n)=>n.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var fE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hE=Oe.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:a,iconNode:c,...d},f)=>Oe.createElement("svg",{ref:f,...fE,width:e,height:e,stroke:n,strokeWidth:r?Number(t)*24/Number(e):t,className:Wx("lucide",o),...d},[...c.map(([h,m])=>Oe.createElement(h,m)),...Array.isArray(a)?a:[a]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hn=(n,e)=>{const t=Oe.forwardRef(({className:r,...o},a)=>Oe.createElement(hE,{ref:a,iconNode:e,className:Wx(`lucide-${dE(n)}`,r),...o}));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pE=Hn("ArrowDownRight",[["path",{d:"m7 7 10 10",key:"1fmybs"}],["path",{d:"M17 7v10H7",key:"6fjiku"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mE=Hn("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gE=Hn("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vE=Hn("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xE=Hn("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _E=Hn("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zh=Hn("Github",[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yE=Hn("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SE=Hn("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xx=Hn("Linkedin",[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jx=Hn("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ME=Hn("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EE=Hn("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wE=Hn("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TE=Hn("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yx=Hn("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),nn={brandMark:"RITIK.K",firstName:"RITIK",lastName:"KUMAR",fullName:"Ritik Kumar",roleBadge:"WILP Scholar Trainee @ Wipro",headline:"IT Systems · Cloud Fundamentals · Full-Stack Web",tagline:"Building responsive web applications and mastering Linux administration, shell scripting, and cloud infrastructure.",location:"Ranchi, Jharkhand, India",email:"ritik.kumar.dev@example.com",workAffiliation:"Wipro (WILP – WASE)",githubUrl:"https://github.com/",linkedinUrl:"https://www.linkedin.com/",portraitSrc:"/ritik-portrait.png",aboutParagraphs:["Motivated IT Professional and Scholar Trainee (WILP – WASE) at Wipro with hands-on grounding in Linux administration, system troubleshooting, shell scripting, and networking fundamentals.","Backed by a Bachelor of Computer Application (CGPA: 8.79) and full-stack web engineering skills across React, Node.js, Spring Boot, and MySQL—bridging reliable infrastructure with clean user experiences."],snapshotStats:[{label:"Current Role",value:"Wipro (WILP–WASE)",sub:"Scholar Trainee"},{label:"Education",value:"8.79 CGPA",sub:"BCA · 2022–2025"},{label:"Core Focus",value:"Full-Stack + Cloud",sub:"React · Node · Linux · GCP"},{label:"Based In",value:"Ranchi, IN",sub:"Open to Relocation & Remote"}],strengths:["Analytical & System Troubleshooting","Fast Adaptability Across Stacks","Collaborative Engineering Mindset"],languages:["English","Hindi"],interests:["Cricket","Cooking"]},AE=[{id:"ecommerce-platform",index:"01",title:"Full Stack E-Commerce Web Application",category:"Web Application",year:"2025",status:"Featured",summary:"End-to-end storefront featuring user authentication, product catalog management, order workflows, and responsive UI.",problem:"Needed a cohesive shopping flow uniting authentication, product discovery, and order tracking without cluttering the interface.",approach:"Structured modular storefront views, authentication gates, and clean cart/order state handling tailored for mobile and desktop viewports.",highlights:["User authentication & account session flow","Product catalog management & order data handling","Responsive UI built for seamless multi-device browsing"],stack:["HTML5","CSS3","JavaScript"],accentFrom:"#38BDF8",accentTo:"#1D4ED8",repoUrl:"",liveUrl:""},{id:"eduzone-platform",index:"02",title:"EduZone – Educational Platform",category:"Learning Hub",year:"2024",status:"Featured",summary:"Dedicated study-material portal for BCA students focused on structured content organization, accessible navigation, and fast study workflows.",problem:"BCA students often lose time hunting across scattered PDFs and inconsistent links when preparing for semester exams.",approach:"Organized semester-wise study resources behind a clear hierarchy, lightweight responsive cards, and intuitive navigation landmarks.",highlights:["Curated study material hub tailored for BCA coursework","Accessible, distraction-free navigation architecture","Responsive layout optimized for mobile & laptop reading"],stack:["HTML5","CSS3","JavaScript"],accentFrom:"#A78BFA",accentTo:"#4F46E5",repoUrl:"",liveUrl:""},{id:"linux-ops-toolkit",index:"03",title:"Linux Health & Automation Toolkit",category:"Systems & Shell",year:"2025",status:"Blueprint Slot",summary:"Recommended showcase slot for your shell scripting & Linux administration scripts—system resource audits, log checks, and automated backups.",problem:"Demonstrates the Wipro WILP infrastructure side of your profile alongside your web development work.",approach:"Package 2–3 clean Bash scripts with clear README documentation, sample terminal output, and automated cron scheduling.",highlights:["CPU, memory, disk & service health diagnostics","Automated log rotation & summary reporting","Highlights Linux fundamentals & shell scripting mastery"],stack:["Linux","Shell Scripting","Networking"],accentFrom:"#34D399",accentTo:"#059669",repoUrl:"",liveUrl:""},{id:"cloud-fullstack-api",index:"04",title:"React + REST API Cloud Service",category:"Full-Stack & Cloud",year:"2025",status:"Blueprint Slot",summary:"Recommended showcase slot combining your React.js frontend, Node.js/Express or Spring Boot backend, MySQL schema, and cloud deployment.",problem:"Proves end-to-end engineering across the modern frameworks and cloud platforms listed on your resume.",approach:"Deploy a clean CRUD/dashboard app backed by MySQL and hosted on AWS, Azure, or GCP with documented API endpoints.",highlights:["Component-driven React.js UI paired with RESTful API","Relational MySQL persistence & clean schema design","Deployed on cloud infrastructure (AWS / Azure / GCP)"],stack:["React.js","Node.js","Spring Boot","MySQL","GCP"],accentFrom:"#F472B6",accentTo:"#DB2777",repoUrl:"",liveUrl:""}],RE=[{id:"all",label:"All"},{id:"systems",label:"Systems & Cloud"},{id:"frontend",label:"Frontend"},{id:"backend",label:"Backend & DB"},{id:"languages",label:"Languages"}],E0=[{name:"Linux Administration",category:"systems",level:"Core"},{name:"Shell Scripting",category:"systems",level:"Core"},{name:"Virtualization",category:"systems",level:"Infra"},{name:"Networking Fundamentals",category:"systems",level:"Infra"},{name:"AWS",category:"systems",level:"Cloud"},{name:"Microsoft Azure",category:"systems",level:"Cloud"},{name:"Google Cloud Platform (GCP)",category:"systems",level:"Cloud"},{name:"React.js",category:"frontend",level:"UI"},{name:"JavaScript (ES6+)",category:"frontend",level:"Web"},{name:"HTML5",category:"frontend",level:"Web"},{name:"CSS3",category:"frontend",level:"Web"},{name:"Node.js",category:"backend",level:"API"},{name:"Express.js",category:"backend",level:"API"},{name:"Spring Boot",category:"backend",level:"Java"},{name:"MySQL",category:"backend",level:"Database"},{name:"Java",category:"languages",level:"OOP"},{name:"Python",category:"languages",level:"Scripting"},{name:"C++",category:"languages",level:"Core"},{name:"C",category:"languages",level:"Systems"}],bE=[{period:"Present",title:"Scholar Trainee (WILP – WASE)",organization:"Wipro",badge:"Experience",description:"Working across IT infrastructure fundamentals including Linux administration, system troubleshooting, shell scripting, and enterprise networking."},{period:"2022 – 2025",title:"Bachelor of Computer Application (BCA)",organization:"Dr. Shyama Prasad Mukherjee University",badge:"CGPA: 8.79",description:"Built strong foundations in data structures, programming (C, C++, Java, Python), database systems (MySQL), and full-stack web engineering."},{period:"2020 – 2022",title:"Intermediate in Science",organization:"RTC Inter College",badge:"87.2%",description:"Higher secondary science curriculum with analytical and mathematical focus.",compact:!0},{period:"2019 – 2020",title:"Matriculation",organization:"RTC High School",badge:"86.2%",description:"Secondary schooling foundation.",compact:!0}],w0=[{label:"About",href:"#about"},{label:"Work",href:"#work"},{label:"Stack",href:"#stack"},{label:"Journey",href:"#journey"},{label:"Contact",href:"#contact"}];function CE(){const[n,e]=Oe.useState(!1),[t,r]=Oe.useState(!1);return Oe.useEffect(()=>{const o=()=>e(window.scrollY>24);return window.addEventListener("scroll",o,{passive:!0}),()=>window.removeEventListener("scroll",o)},[]),k.jsxs("header",{className:`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${n?"border-b border-hairline bg-[#0A0C10]/85 backdrop-blur-md":"bg-transparent"}`,children:[k.jsxs("div",{className:"mx-auto flex max-w-6xl items-center justify-between px-6 py-4",children:[k.jsx("a",{href:"#top",className:"font-display text-lg font-extrabold tracking-tight text-[#F3F4F6] transition-colors hover:text-accent",children:nn.brandMark}),k.jsx("nav",{className:"hidden items-center gap-8 md:flex","aria-label":"Primary navigation",children:w0.map(o=>k.jsx("a",{href:o.href,className:"text-sm font-medium text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]",children:o.label},o.href))}),k.jsxs("div",{className:"hidden items-center gap-2 rounded-full border border-hairline bg-surface/90 px-3.5 py-1.5 md:flex",children:[k.jsx("span",{className:"h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"}),k.jsx("span",{className:"font-mono text-[11px] uppercase tracking-wider text-[#D1D5DB]",children:nn.roleBadge})]}),k.jsx("button",{type:"button",onClick:()=>r(o=>!o),className:"rounded-lg border border-hairline bg-surface p-2 text-[#F3F4F6] md:hidden","aria-label":t?"Close navigation menu":"Open navigation menu",children:t?k.jsx(Yx,{className:"h-5 w-5"}):k.jsx(EE,{className:"h-5 w-5"})})]}),t&&k.jsx("div",{className:"border-b border-hairline bg-[#0A0C10]/95 px-6 pb-6 pt-2 backdrop-blur-md md:hidden",children:k.jsx("div",{className:"flex flex-col gap-3",children:w0.map(o=>k.jsx("a",{href:o.href,onClick:()=>r(!1),className:"py-1.5 text-base font-medium text-[#D1D5DB] hover:text-accent",children:o.label},o.href))})})]})}const Qh=Oe.createContext({});function Jh(n){const e=Oe.useRef(null);return e.current===null&&(e.current=n()),e.current}const hu=Oe.createContext(null),ep=Oe.createContext({transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"});class PE extends Oe.Component{getSnapshotBeforeUpdate(e){const t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){const r=this.props.sizeRef.current;r.height=t.offsetHeight||0,r.width=t.offsetWidth||0,r.top=t.offsetTop,r.left=t.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function LE({children:n,isPresent:e}){const t=Oe.useId(),r=Oe.useRef(null),o=Oe.useRef({width:0,height:0,top:0,left:0}),{nonce:a}=Oe.useContext(ep);return Oe.useInsertionEffect(()=>{const{width:c,height:d,top:f,left:h}=o.current;if(e||!r.current||!c||!d)return;r.current.dataset.motionPopId=t;const m=document.createElement("style");return a&&(m.nonce=a),document.head.appendChild(m),m.sheet&&m.sheet.insertRule(`
          [data-motion-pop-id="${t}"] {
            position: absolute !important;
            width: ${c}px !important;
            height: ${d}px !important;
            top: ${f}px !important;
            left: ${h}px !important;
          }
        `),()=>{document.head.removeChild(m)}},[e]),k.jsx(PE,{isPresent:e,childRef:r,sizeRef:o,children:Oe.cloneElement(n,{ref:r})})}const DE=({children:n,initial:e,isPresent:t,onExitComplete:r,custom:o,presenceAffectsLayout:a,mode:c})=>{const d=Jh(NE),f=Oe.useId(),h=Oe.useCallback(v=>{d.set(v,!0);for(const g of d.values())if(!g)return;r&&r()},[d,r]),m=Oe.useMemo(()=>({id:f,initial:e,isPresent:t,custom:o,onExitComplete:h,register:v=>(d.set(v,!1),()=>d.delete(v))}),a?[Math.random(),h]:[t,h]);return Oe.useMemo(()=>{d.forEach((v,g)=>d.set(g,!1))},[t]),Oe.useEffect(()=>{!t&&!d.size&&r&&r()},[t]),c==="popLayout"&&(n=k.jsx(LE,{isPresent:t,children:n})),k.jsx(hu.Provider,{value:m,children:n})};function NE(){return new Map}function qx(n=!0){const e=Oe.useContext(hu);if(e===null)return[!0,null];const{isPresent:t,onExitComplete:r,register:o}=e,a=Oe.useId();Oe.useEffect(()=>{n&&o(a)},[n]);const c=Oe.useCallback(()=>n&&r&&r(a),[a,r,n]);return!t&&r?[!1,c]:[!0]}const pc=n=>n.key||"";function T0(n){const e=[];return Oe.Children.forEach(n,t=>{Oe.isValidElement(t)&&e.push(t)}),e}const tp=typeof window<"u",Kx=tp?Oe.useLayoutEffect:Oe.useEffect,IE=({children:n,custom:e,initial:t=!0,onExitComplete:r,presenceAffectsLayout:o=!0,mode:a="sync",propagate:c=!1})=>{const[d,f]=qx(c),h=Oe.useMemo(()=>T0(n),[n]),m=c&&!d?[]:h.map(pc),v=Oe.useRef(!0),g=Oe.useRef(h),_=Jh(()=>new Map),[M,w]=Oe.useState(h),[y,S]=Oe.useState(h);Kx(()=>{v.current=!1,g.current=h;for(let C=0;C<y.length;C++){const L=pc(y[C]);m.includes(L)?_.delete(L):_.get(L)!==!0&&_.set(L,!1)}},[y,m.length,m.join("-")]);const R=[];if(h!==M){let C=[...h];for(let L=0;L<y.length;L++){const N=y[L],E=pc(N);m.includes(E)||(C.splice(L,0,N),R.push(N))}a==="wait"&&R.length&&(C=R),S(T0(C)),w(h);return}const{forceRender:D}=Oe.useContext(Qh);return k.jsx(k.Fragment,{children:y.map(C=>{const L=pc(C),N=c&&!d?!1:h===y||m.includes(L),E=()=>{if(_.has(L))_.set(L,!0);else return;let P=!0;_.forEach(q=>{q||(P=!1)}),P&&(D==null||D(),S(g.current),c&&(f==null||f()),r&&r())};return k.jsx(DE,{isPresent:N,initial:!v.current||t?void 0:!1,custom:N?void 0:e,presenceAffectsLayout:o,mode:a,onExitComplete:N?void 0:E,children:C},L)})})},ci=n=>n;let $x=ci;function np(n){let e;return()=>(e===void 0&&(e=n()),e)}const Co=(n,e,t)=>{const r=e-n;return r===0?1:(t-n)/r},vr=n=>n*1e3,xr=n=>n/1e3,FE={useManualTiming:!1};function UE(n){let e=new Set,t=new Set,r=!1,o=!1;const a=new WeakSet;let c={delta:0,timestamp:0,isProcessing:!1};function d(h){a.has(h)&&(f.schedule(h),n()),h(c)}const f={schedule:(h,m=!1,v=!1)=>{const _=v&&r?e:t;return m&&a.add(h),_.has(h)||_.add(h),h},cancel:h=>{t.delete(h),a.delete(h)},process:h=>{if(c=h,r){o=!0;return}r=!0,[e,t]=[t,e],e.forEach(d),e.clear(),r=!1,o&&(o=!1,f.process(h))}};return f}const mc=["read","resolveKeyframes","update","preRender","render","postRender"],OE=40;function Zx(n,e){let t=!1,r=!0;const o={delta:0,timestamp:0,isProcessing:!1},a=()=>t=!0,c=mc.reduce((S,R)=>(S[R]=UE(a),S),{}),{read:d,resolveKeyframes:f,update:h,preRender:m,render:v,postRender:g}=c,_=()=>{const S=performance.now();t=!1,o.delta=r?1e3/60:Math.max(Math.min(S-o.timestamp,OE),1),o.timestamp=S,o.isProcessing=!0,d.process(o),f.process(o),h.process(o),m.process(o),v.process(o),g.process(o),o.isProcessing=!1,t&&e&&(r=!1,n(_))},M=()=>{t=!0,r=!0,o.isProcessing||n(_)};return{schedule:mc.reduce((S,R)=>{const D=c[R];return S[R]=(C,L=!1,N=!1)=>(t||M(),D.schedule(C,L,N)),S},{}),cancel:S=>{for(let R=0;R<mc.length;R++)c[mc[R]].cancel(S)},state:o,steps:c}}const{schedule:jt,cancel:ts,state:Cn,steps:rf}=Zx(typeof requestAnimationFrame<"u"?requestAnimationFrame:ci,!0),Qx=Oe.createContext({strict:!1}),A0={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},Po={};for(const n in A0)Po[n]={isEnabled:e=>A0[n].some(t=>!!e[t])};function kE(n){for(const e in n)Po[e]={...Po[e],...n[e]}}const BE=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function Jc(n){return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||BE.has(n)}let Jx=n=>!Jc(n);function zE(n){n&&(Jx=e=>e.startsWith("on")?!Jc(e):n(e))}try{zE(require("@emotion/is-prop-valid").default)}catch{}function VE(n,e,t){const r={};for(const o in n)o==="values"&&typeof n.values=="object"||(Jx(o)||t===!0&&Jc(o)||!e&&!Jc(o)||n.draggable&&o.startsWith("onDrag"))&&(r[o]=n[o]);return r}function HE(n){if(typeof Proxy>"u")return n;const e=new Map,t=(...r)=>n(...r);return new Proxy(t,{get:(r,o)=>o==="create"?n:(e.has(o)||e.set(o,n(o)),e.get(o))})}const pu=Oe.createContext({});function Xa(n){return typeof n=="string"||Array.isArray(n)}function mu(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}const ip=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],rp=["initial",...ip];function gu(n){return mu(n.animate)||rp.some(e=>Xa(n[e]))}function e_(n){return!!(gu(n)||n.variants)}function GE(n,e){if(gu(n)){const{initial:t,animate:r}=n;return{initial:t===!1||Xa(t)?t:void 0,animate:Xa(r)?r:void 0}}return n.inherit!==!1?e:{}}function WE(n){const{initial:e,animate:t}=GE(n,Oe.useContext(pu));return Oe.useMemo(()=>({initial:e,animate:t}),[R0(e),R0(t)])}function R0(n){return Array.isArray(n)?n.join(" "):n}const XE=Symbol.for("motionComponentSymbol");function Mo(n){return n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"current")}function jE(n,e,t){return Oe.useCallback(r=>{r&&n.onMount&&n.onMount(r),e&&(r?e.mount(r):e.unmount()),t&&(typeof t=="function"?t(r):Mo(t)&&(t.current=r))},[e])}const sp=n=>n.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase(),YE="framerAppearId",t_="data-"+sp(YE),{schedule:op}=Zx(queueMicrotask,!1),n_=Oe.createContext({});function qE(n,e,t,r,o){var a,c;const{visualElement:d}=Oe.useContext(pu),f=Oe.useContext(Qx),h=Oe.useContext(hu),m=Oe.useContext(ep).reducedMotion,v=Oe.useRef(null);r=r||f.renderer,!v.current&&r&&(v.current=r(n,{visualState:e,parent:d,props:t,presenceContext:h,blockInitialAnimation:h?h.initial===!1:!1,reducedMotionConfig:m}));const g=v.current,_=Oe.useContext(n_);g&&!g.projection&&o&&(g.type==="html"||g.type==="svg")&&KE(v.current,t,o,_);const M=Oe.useRef(!1);Oe.useInsertionEffect(()=>{g&&M.current&&g.update(t,h)});const w=t[t_],y=Oe.useRef(!!w&&!(!((a=window.MotionHandoffIsComplete)===null||a===void 0)&&a.call(window,w))&&((c=window.MotionHasOptimisedAnimation)===null||c===void 0?void 0:c.call(window,w)));return Kx(()=>{g&&(M.current=!0,window.MotionIsMounted=!0,g.updateFeatures(),op.render(g.render),y.current&&g.animationState&&g.animationState.animateChanges())}),Oe.useEffect(()=>{g&&(!y.current&&g.animationState&&g.animationState.animateChanges(),y.current&&(queueMicrotask(()=>{var S;(S=window.MotionHandoffMarkAsComplete)===null||S===void 0||S.call(window,w)}),y.current=!1))}),g}function KE(n,e,t,r){const{layoutId:o,layout:a,drag:c,dragConstraints:d,layoutScroll:f,layoutRoot:h}=e;n.projection=new t(n.latestValues,e["data-framer-portal-id"]?void 0:i_(n.parent)),n.projection.setOptions({layoutId:o,layout:a,alwaysMeasureLayout:!!c||d&&Mo(d),visualElement:n,animationType:typeof a=="string"?a:"both",initialPromotionConfig:r,layoutScroll:f,layoutRoot:h})}function i_(n){if(n)return n.options.allowProjection!==!1?n.projection:i_(n.parent)}function $E({preloadedFeatures:n,createVisualElement:e,useRender:t,useVisualState:r,Component:o}){var a,c;n&&kE(n);function d(h,m){let v;const g={...Oe.useContext(ep),...h,layoutId:ZE(h)},{isStatic:_}=g,M=WE(h),w=r(h,_);if(!_&&tp){QE();const y=JE(g);v=y.MeasureLayout,M.visualElement=qE(o,w,g,e,y.ProjectionNode)}return k.jsxs(pu.Provider,{value:M,children:[v&&M.visualElement?k.jsx(v,{visualElement:M.visualElement,...g}):null,t(o,h,jE(w,M.visualElement,m),w,_,M.visualElement)]})}d.displayName=`motion.${typeof o=="string"?o:`create(${(c=(a=o.displayName)!==null&&a!==void 0?a:o.name)!==null&&c!==void 0?c:""})`}`;const f=Oe.forwardRef(d);return f[XE]=o,f}function ZE({layoutId:n}){const e=Oe.useContext(Qh).id;return e&&n!==void 0?e+"-"+n:n}function QE(n,e){Oe.useContext(Qx).strict}function JE(n){const{drag:e,layout:t}=Po;if(!e&&!t)return{};const r={...e,...t};return{MeasureLayout:e!=null&&e.isEnabled(n)||t!=null&&t.isEnabled(n)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}const ew=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function ap(n){return typeof n!="string"||n.includes("-")?!1:!!(ew.indexOf(n)>-1||/[A-Z]/u.test(n))}function b0(n){const e=[{},{}];return n==null||n.values.forEach((t,r)=>{e[0][r]=t.get(),e[1][r]=t.getVelocity()}),e}function lp(n,e,t,r){if(typeof e=="function"){const[o,a]=b0(r);e=e(t!==void 0?t:n.custom,o,a)}if(typeof e=="string"&&(e=n.variants&&n.variants[e]),typeof e=="function"){const[o,a]=b0(r);e=e(t!==void 0?t:n.custom,o,a)}return e}const Xf=n=>Array.isArray(n),tw=n=>!!(n&&typeof n=="object"&&n.mix&&n.toValue),nw=n=>Xf(n)?n[n.length-1]||0:n,zn=n=>!!(n&&n.getVelocity);function Gc(n){const e=zn(n)?n.get():n;return tw(e)?e.toValue():e}function iw({scrapeMotionValuesFromProps:n,createRenderState:e,onUpdate:t},r,o,a){const c={latestValues:rw(r,o,a,n),renderState:e()};return t&&(c.onMount=d=>t({props:r,current:d,...c}),c.onUpdate=d=>t(d)),c}const r_=n=>(e,t)=>{const r=Oe.useContext(pu),o=Oe.useContext(hu),a=()=>iw(n,e,r,o);return t?a():Jh(a)};function rw(n,e,t,r){const o={},a=r(n,{});for(const g in a)o[g]=Gc(a[g]);let{initial:c,animate:d}=n;const f=gu(n),h=e_(n);e&&h&&!f&&n.inherit!==!1&&(c===void 0&&(c=e.initial),d===void 0&&(d=e.animate));let m=t?t.initial===!1:!1;m=m||c===!1;const v=m?d:c;if(v&&typeof v!="boolean"&&!mu(v)){const g=Array.isArray(v)?v:[v];for(let _=0;_<g.length;_++){const M=lp(n,g[_]);if(M){const{transitionEnd:w,transition:y,...S}=M;for(const R in S){let D=S[R];if(Array.isArray(D)){const C=m?D.length-1:0;D=D[C]}D!==null&&(o[R]=D)}for(const R in w)o[R]=w[R]}}}return o}const Uo=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Is=new Set(Uo),s_=n=>e=>typeof e=="string"&&e.startsWith(n),o_=s_("--"),sw=s_("var(--"),cp=n=>sw(n)?ow.test(n.split("/*")[0].trim()):!1,ow=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,a_=(n,e)=>e&&typeof n=="number"?e.transform(n):n,Mr=(n,e,t)=>t>e?e:t<n?n:t,Oo={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},ja={...Oo,transform:n=>Mr(0,1,n)},gc={...Oo,default:1},nl=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),Kr=nl("deg"),$i=nl("%"),at=nl("px"),aw=nl("vh"),lw=nl("vw"),C0={...$i,parse:n=>$i.parse(n)/100,transform:n=>$i.transform(n*100)},cw={borderWidth:at,borderTopWidth:at,borderRightWidth:at,borderBottomWidth:at,borderLeftWidth:at,borderRadius:at,radius:at,borderTopLeftRadius:at,borderTopRightRadius:at,borderBottomRightRadius:at,borderBottomLeftRadius:at,width:at,maxWidth:at,height:at,maxHeight:at,top:at,right:at,bottom:at,left:at,padding:at,paddingTop:at,paddingRight:at,paddingBottom:at,paddingLeft:at,margin:at,marginTop:at,marginRight:at,marginBottom:at,marginLeft:at,backgroundPositionX:at,backgroundPositionY:at},uw={rotate:Kr,rotateX:Kr,rotateY:Kr,rotateZ:Kr,scale:gc,scaleX:gc,scaleY:gc,scaleZ:gc,skew:Kr,skewX:Kr,skewY:Kr,distance:at,translateX:at,translateY:at,translateZ:at,x:at,y:at,z:at,perspective:at,transformPerspective:at,opacity:ja,originX:C0,originY:C0,originZ:at},P0={...Oo,transform:Math.round},up={...cw,...uw,zIndex:P0,size:at,fillOpacity:ja,strokeOpacity:ja,numOctaves:P0},dw={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},fw=Uo.length;function hw(n,e,t){let r="",o=!0;for(let a=0;a<fw;a++){const c=Uo[a],d=n[c];if(d===void 0)continue;let f=!0;if(typeof d=="number"?f=d===(c.startsWith("scale")?1:0):f=parseFloat(d)===0,!f||t){const h=a_(d,up[c]);if(!f){o=!1;const m=dw[c]||c;r+=`${m}(${h}) `}t&&(e[c]=h)}}return r=r.trim(),t?r=t(e,o?"":r):o&&(r="none"),r}function dp(n,e,t){const{style:r,vars:o,transformOrigin:a}=n;let c=!1,d=!1;for(const f in e){const h=e[f];if(Is.has(f)){c=!0;continue}else if(o_(f)){o[f]=h;continue}else{const m=a_(h,up[f]);f.startsWith("origin")?(d=!0,a[f]=m):r[f]=m}}if(e.transform||(c||t?r.transform=hw(e,n.transform,t):r.transform&&(r.transform="none")),d){const{originX:f="50%",originY:h="50%",originZ:m=0}=a;r.transformOrigin=`${f} ${h} ${m}`}}const pw={offset:"stroke-dashoffset",array:"stroke-dasharray"},mw={offset:"strokeDashoffset",array:"strokeDasharray"};function gw(n,e,t=1,r=0,o=!0){n.pathLength=1;const a=o?pw:mw;n[a.offset]=at.transform(-r);const c=at.transform(e),d=at.transform(t);n[a.array]=`${c} ${d}`}function L0(n,e,t){return typeof n=="string"?n:at.transform(e+t*n)}function vw(n,e,t){const r=L0(e,n.x,n.width),o=L0(t,n.y,n.height);return`${r} ${o}`}function fp(n,{attrX:e,attrY:t,attrScale:r,originX:o,originY:a,pathLength:c,pathSpacing:d=1,pathOffset:f=0,...h},m,v){if(dp(n,h,v),m){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};const{attrs:g,style:_,dimensions:M}=n;g.transform&&(M&&(_.transform=g.transform),delete g.transform),M&&(o!==void 0||a!==void 0||_.transform)&&(_.transformOrigin=vw(M,o!==void 0?o:.5,a!==void 0?a:.5)),e!==void 0&&(g.x=e),t!==void 0&&(g.y=t),r!==void 0&&(g.scale=r),c!==void 0&&gw(g,c,d,f,!1)}const hp=()=>({style:{},transform:{},transformOrigin:{},vars:{}}),l_=()=>({...hp(),attrs:{}}),pp=n=>typeof n=="string"&&n.toLowerCase()==="svg";function c_(n,{style:e,vars:t},r,o){Object.assign(n.style,e,o&&o.getProjectionStyles(r));for(const a in t)n.style.setProperty(a,t[a])}const u_=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function d_(n,e,t,r){c_(n,e,void 0,r);for(const o in e.attrs)n.setAttribute(u_.has(o)?o:sp(o),e.attrs[o])}const eu={};function xw(n){Object.assign(eu,n)}function f_(n,{layout:e,layoutId:t}){return Is.has(n)||n.startsWith("origin")||(e||t!==void 0)&&(!!eu[n]||n==="opacity")}function mp(n,e,t){var r;const{style:o}=n,a={};for(const c in o)(zn(o[c])||e.style&&zn(e.style[c])||f_(c,n)||((r=t==null?void 0:t.getValue(c))===null||r===void 0?void 0:r.liveStyle)!==void 0)&&(a[c]=o[c]);return a}function h_(n,e,t){const r=mp(n,e,t);for(const o in n)if(zn(n[o])||zn(e[o])){const a=Uo.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;r[a]=n[o]}return r}function _w(n,e){try{e.dimensions=typeof n.getBBox=="function"?n.getBBox():n.getBoundingClientRect()}catch{e.dimensions={x:0,y:0,width:0,height:0}}}const D0=["x","y","width","height","cx","cy","r"],yw={useVisualState:r_({scrapeMotionValuesFromProps:h_,createRenderState:l_,onUpdate:({props:n,prevProps:e,current:t,renderState:r,latestValues:o})=>{if(!t)return;let a=!!n.drag;if(!a){for(const d in o)if(Is.has(d)){a=!0;break}}if(!a)return;let c=!e;if(e)for(let d=0;d<D0.length;d++){const f=D0[d];n[f]!==e[f]&&(c=!0)}c&&jt.read(()=>{_w(t,r),jt.render(()=>{fp(r,o,pp(t.tagName),n.transformTemplate),d_(t,r)})})}})},Sw={useVisualState:r_({scrapeMotionValuesFromProps:mp,createRenderState:hp})};function p_(n,e,t){for(const r in e)!zn(e[r])&&!f_(r,t)&&(n[r]=e[r])}function Mw({transformTemplate:n},e){return Oe.useMemo(()=>{const t=hp();return dp(t,e,n),Object.assign({},t.vars,t.style)},[e])}function Ew(n,e){const t=n.style||{},r={};return p_(r,t,n),Object.assign(r,Mw(n,e)),r}function ww(n,e){const t={},r=Ew(n,e);return n.drag&&n.dragListener!==!1&&(t.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=n.drag===!0?"none":`pan-${n.drag==="x"?"y":"x"}`),n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(t.tabIndex=0),t.style=r,t}function Tw(n,e,t,r){const o=Oe.useMemo(()=>{const a=l_();return fp(a,e,pp(r),n.transformTemplate),{...a.attrs,style:{...a.style}}},[e]);if(n.style){const a={};p_(a,n.style,n),o.style={...a,...o.style}}return o}function Aw(n=!1){return(t,r,o,{latestValues:a},c)=>{const f=(ap(t)?Tw:ww)(r,a,c,t),h=VE(r,typeof t=="string",n),m=t!==Oe.Fragment?{...h,...f,ref:o}:{},{children:v}=r,g=Oe.useMemo(()=>zn(v)?v.get():v,[v]);return Oe.createElement(t,{...m,children:g})}}function Rw(n,e){return function(r,{forwardMotionProps:o}={forwardMotionProps:!1}){const c={...ap(r)?yw:Sw,preloadedFeatures:n,useRender:Aw(o),createVisualElement:e,Component:r};return $E(c)}}function m_(n,e){if(!Array.isArray(e))return!1;const t=e.length;if(t!==n.length)return!1;for(let r=0;r<t;r++)if(e[r]!==n[r])return!1;return!0}function vu(n,e,t){const r=n.getProps();return lp(r,e,t!==void 0?t:r.custom,n)}const bw=np(()=>window.ScrollTimeline!==void 0);class Cw{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>"finished"in e?e.finished:e))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let r=0;r<this.animations.length;r++)this.animations[r][e]=t}attachTimeline(e,t){const r=this.animations.map(o=>{if(bw()&&o.attachTimeline)return o.attachTimeline(e);if(typeof t=="function")return t(o)});return()=>{r.forEach((o,a)=>{o&&o(),this.animations[a].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get startTime(){return this.getAll("startTime")}get duration(){let e=0;for(let t=0;t<this.animations.length;t++)e=Math.max(e,this.animations[t].duration);return e}runAll(e){this.animations.forEach(t=>t[e]())}flatten(){this.runAll("flatten")}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}class Pw extends Cw{then(e,t){return Promise.all(this.animations).then(e).catch(t)}}function gp(n,e){return n?n[e]||n.default||n:void 0}const jf=2e4;function g_(n){let e=0;const t=50;let r=n.next(e);for(;!r.done&&e<jf;)e+=t,r=n.next(e);return e>=jf?1/0:e}function vp(n){return typeof n=="function"}function N0(n,e){n.timeline=e,n.onfinish=null}const xp=n=>Array.isArray(n)&&typeof n[0]=="number",Lw={linearEasing:void 0};function Dw(n,e){const t=np(n);return()=>{var r;return(r=Lw[e])!==null&&r!==void 0?r:t()}}const tu=Dw(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),v_=(n,e,t=10)=>{let r="";const o=Math.max(Math.round(e/t),2);for(let a=0;a<o;a++)r+=n(Co(0,o-1,a))+", ";return`linear(${r.substring(0,r.length-2)})`};function x_(n){return!!(typeof n=="function"&&tu()||!n||typeof n=="string"&&(n in Yf||tu())||xp(n)||Array.isArray(n)&&n.every(x_))}const Da=([n,e,t,r])=>`cubic-bezier(${n}, ${e}, ${t}, ${r})`,Yf={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Da([0,.65,.55,1]),circOut:Da([.55,0,1,.45]),backIn:Da([.31,.01,.66,-.59]),backOut:Da([.33,1.53,.69,.99])};function __(n,e){if(n)return typeof n=="function"&&tu()?v_(n,e):xp(n)?Da(n):Array.isArray(n)?n.map(t=>__(t,e)||Yf.easeOut):Yf[n]}const Ni={x:!1,y:!1};function y_(){return Ni.x||Ni.y}function Nw(n,e,t){var r;if(n instanceof Element)return[n];if(typeof n=="string"){let o=document;const a=(r=void 0)!==null&&r!==void 0?r:o.querySelectorAll(n);return a?Array.from(a):[]}return Array.from(n)}function S_(n,e){const t=Nw(n),r=new AbortController,o={passive:!0,...e,signal:r.signal};return[t,o,()=>r.abort()]}function I0(n){return e=>{e.pointerType==="touch"||y_()||n(e)}}function Iw(n,e,t={}){const[r,o,a]=S_(n,t),c=I0(d=>{const{target:f}=d,h=e(d);if(typeof h!="function"||!f)return;const m=I0(v=>{h(v),f.removeEventListener("pointerleave",m)});f.addEventListener("pointerleave",m,o)});return r.forEach(d=>{d.addEventListener("pointerenter",c,o)}),a}const M_=(n,e)=>e?n===e?!0:M_(n,e.parentElement):!1,_p=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1,Fw=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Uw(n){return Fw.has(n.tagName)||n.tabIndex!==-1}const Na=new WeakSet;function F0(n){return e=>{e.key==="Enter"&&n(e)}}function sf(n,e){n.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}const Ow=(n,e)=>{const t=n.currentTarget;if(!t)return;const r=F0(()=>{if(Na.has(t))return;sf(t,"down");const o=F0(()=>{sf(t,"up")}),a=()=>sf(t,"cancel");t.addEventListener("keyup",o,e),t.addEventListener("blur",a,e)});t.addEventListener("keydown",r,e),t.addEventListener("blur",()=>t.removeEventListener("keydown",r),e)};function U0(n){return _p(n)&&!y_()}function kw(n,e,t={}){const[r,o,a]=S_(n,t),c=d=>{const f=d.currentTarget;if(!U0(d)||Na.has(f))return;Na.add(f);const h=e(d),m=(_,M)=>{window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",g),!(!U0(_)||!Na.has(f))&&(Na.delete(f),typeof h=="function"&&h(_,{success:M}))},v=_=>{m(_,t.useGlobalTarget||M_(f,_.target))},g=_=>{m(_,!1)};window.addEventListener("pointerup",v,o),window.addEventListener("pointercancel",g,o)};return r.forEach(d=>{!Uw(d)&&d.getAttribute("tabindex")===null&&(d.tabIndex=0),(t.useGlobalTarget?window:d).addEventListener("pointerdown",c,o),d.addEventListener("focus",h=>Ow(h,o),o)}),a}function Bw(n){return n==="x"||n==="y"?Ni[n]?null:(Ni[n]=!0,()=>{Ni[n]=!1}):Ni.x||Ni.y?null:(Ni.x=Ni.y=!0,()=>{Ni.x=Ni.y=!1})}const E_=new Set(["width","height","top","left","right","bottom",...Uo]);let Wc;function zw(){Wc=void 0}const Zi={now:()=>(Wc===void 0&&Zi.set(Cn.isProcessing||FE.useManualTiming?Cn.timestamp:performance.now()),Wc),set:n=>{Wc=n,queueMicrotask(zw)}};function yp(n,e){n.indexOf(e)===-1&&n.push(e)}function Sp(n,e){const t=n.indexOf(e);t>-1&&n.splice(t,1)}class Mp{constructor(){this.subscriptions=[]}add(e){return yp(this.subscriptions,e),()=>Sp(this.subscriptions,e)}notify(e,t,r){const o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](e,t,r);else for(let a=0;a<o;a++){const c=this.subscriptions[a];c&&c(e,t,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}function w_(n,e){return e?n*(1e3/e):0}const O0=30,Vw=n=>!isNaN(parseFloat(n));class Hw{constructor(e,t={}){this.version="11.18.2",this.canTrackVelocity=null,this.events={},this.updateAndNotify=(r,o=!0)=>{const a=Zi.now();this.updatedAt!==a&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&this.events.change&&this.events.change.notify(this.current),o&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=Zi.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Vw(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){this.events[e]||(this.events[e]=new Mp);const r=this.events[e].add(t);return e==="change"?()=>{r(),jt.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e,t=!0){!t||!this.passiveEffect?this.updateAndNotify(e,t):this.passiveEffect(e,this.updateAndNotify)}setWithVelocity(e,t,r){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-r}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const e=Zi.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>O0)return 0;const t=Math.min(this.updatedAt-this.prevUpdatedAt,O0);return w_(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Ya(n,e){return new Hw(n,e)}function Gw(n,e,t){n.hasValue(e)?n.getValue(e).set(t):n.addValue(e,Ya(t))}function Ww(n,e){const t=vu(n,e);let{transitionEnd:r={},transition:o={},...a}=t||{};a={...a,...r};for(const c in a){const d=nw(a[c]);Gw(n,c,d)}}function Xw(n){return!!(zn(n)&&n.add)}function qf(n,e){const t=n.getValue("willChange");if(Xw(t))return t.add(e)}function T_(n){return n.props[t_]}const A_=(n,e,t)=>(((1-3*t+3*e)*n+(3*t-6*e))*n+3*e)*n,jw=1e-7,Yw=12;function qw(n,e,t,r,o){let a,c,d=0;do c=e+(t-e)/2,a=A_(c,r,o)-n,a>0?t=c:e=c;while(Math.abs(a)>jw&&++d<Yw);return c}function il(n,e,t,r){if(n===e&&t===r)return ci;const o=a=>qw(a,0,1,n,t);return a=>a===0||a===1?a:A_(o(a),e,r)}const R_=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2,b_=n=>e=>1-n(1-e),C_=il(.33,1.53,.69,.99),Ep=b_(C_),P_=R_(Ep),L_=n=>(n*=2)<1?.5*Ep(n):.5*(2-Math.pow(2,-10*(n-1))),wp=n=>1-Math.sin(Math.acos(n)),D_=b_(wp),N_=R_(wp),I_=n=>/^0[^.\s]+$/u.test(n);function Kw(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||I_(n):!0}const Oa=n=>Math.round(n*1e5)/1e5,Tp=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function $w(n){return n==null}const Zw=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Ap=(n,e)=>t=>!!(typeof t=="string"&&Zw.test(t)&&t.startsWith(n)||e&&!$w(t)&&Object.prototype.hasOwnProperty.call(t,e)),F_=(n,e,t)=>r=>{if(typeof r!="string")return r;const[o,a,c,d]=r.match(Tp);return{[n]:parseFloat(o),[e]:parseFloat(a),[t]:parseFloat(c),alpha:d!==void 0?parseFloat(d):1}},Qw=n=>Mr(0,255,n),of={...Oo,transform:n=>Math.round(Qw(n))},bs={test:Ap("rgb","red"),parse:F_("red","green","blue"),transform:({red:n,green:e,blue:t,alpha:r=1})=>"rgba("+of.transform(n)+", "+of.transform(e)+", "+of.transform(t)+", "+Oa(ja.transform(r))+")"};function Jw(n){let e="",t="",r="",o="";return n.length>5?(e=n.substring(1,3),t=n.substring(3,5),r=n.substring(5,7),o=n.substring(7,9)):(e=n.substring(1,2),t=n.substring(2,3),r=n.substring(3,4),o=n.substring(4,5),e+=e,t+=t,r+=r,o+=o),{red:parseInt(e,16),green:parseInt(t,16),blue:parseInt(r,16),alpha:o?parseInt(o,16)/255:1}}const Kf={test:Ap("#"),parse:Jw,transform:bs.transform},Eo={test:Ap("hsl","hue"),parse:F_("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:r=1})=>"hsla("+Math.round(n)+", "+$i.transform(Oa(e))+", "+$i.transform(Oa(t))+", "+Oa(ja.transform(r))+")"},Bn={test:n=>bs.test(n)||Kf.test(n)||Eo.test(n),parse:n=>bs.test(n)?bs.parse(n):Eo.test(n)?Eo.parse(n):Kf.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?bs.transform(n):Eo.transform(n)},eT=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function tT(n){var e,t;return isNaN(n)&&typeof n=="string"&&(((e=n.match(Tp))===null||e===void 0?void 0:e.length)||0)+(((t=n.match(eT))===null||t===void 0?void 0:t.length)||0)>0}const U_="number",O_="color",nT="var",iT="var(",k0="${}",rT=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function qa(n){const e=n.toString(),t=[],r={color:[],number:[],var:[]},o=[];let a=0;const d=e.replace(rT,f=>(Bn.test(f)?(r.color.push(a),o.push(O_),t.push(Bn.parse(f))):f.startsWith(iT)?(r.var.push(a),o.push(nT),t.push(f)):(r.number.push(a),o.push(U_),t.push(parseFloat(f))),++a,k0)).split(k0);return{values:t,split:d,indexes:r,types:o}}function k_(n){return qa(n).values}function B_(n){const{split:e,types:t}=qa(n),r=e.length;return o=>{let a="";for(let c=0;c<r;c++)if(a+=e[c],o[c]!==void 0){const d=t[c];d===U_?a+=Oa(o[c]):d===O_?a+=Bn.transform(o[c]):a+=o[c]}return a}}const sT=n=>typeof n=="number"?0:n;function oT(n){const e=k_(n);return B_(n)(e.map(sT))}const ns={test:tT,parse:k_,createTransformer:B_,getAnimatableNone:oT},aT=new Set(["brightness","contrast","saturate","opacity"]);function lT(n){const[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;const[r]=t.match(Tp)||[];if(!r)return n;const o=t.replace(r,"");let a=aT.has(e)?1:0;return r!==t&&(a*=100),e+"("+a+o+")"}const cT=/\b([a-z-]*)\(.*?\)/gu,$f={...ns,getAnimatableNone:n=>{const e=n.match(cT);return e?e.map(lT).join(" "):n}},uT={...up,color:Bn,backgroundColor:Bn,outlineColor:Bn,fill:Bn,stroke:Bn,borderColor:Bn,borderTopColor:Bn,borderRightColor:Bn,borderBottomColor:Bn,borderLeftColor:Bn,filter:$f,WebkitFilter:$f},Rp=n=>uT[n];function z_(n,e){let t=Rp(n);return t!==$f&&(t=ns),t.getAnimatableNone?t.getAnimatableNone(e):void 0}const dT=new Set(["auto","none","0"]);function fT(n,e,t){let r=0,o;for(;r<n.length&&!o;){const a=n[r];typeof a=="string"&&!dT.has(a)&&qa(a).values.length&&(o=n[r]),r++}if(o&&t)for(const a of e)n[a]=z_(t,o)}const B0=n=>n===Oo||n===at,z0=(n,e)=>parseFloat(n.split(", ")[e]),V0=(n,e)=>(t,{transform:r})=>{if(r==="none"||!r)return 0;const o=r.match(/^matrix3d\((.+)\)$/u);if(o)return z0(o[1],e);{const a=r.match(/^matrix\((.+)\)$/u);return a?z0(a[1],n):0}},hT=new Set(["x","y","z"]),pT=Uo.filter(n=>!hT.has(n));function mT(n){const e=[];return pT.forEach(t=>{const r=n.getValue(t);r!==void 0&&(e.push([t,r.get()]),r.set(t.startsWith("scale")?1:0))}),e}const Lo={width:({x:n},{paddingLeft:e="0",paddingRight:t="0"})=>n.max-n.min-parseFloat(e)-parseFloat(t),height:({y:n},{paddingTop:e="0",paddingBottom:t="0"})=>n.max-n.min-parseFloat(e)-parseFloat(t),top:(n,{top:e})=>parseFloat(e),left:(n,{left:e})=>parseFloat(e),bottom:({y:n},{top:e})=>parseFloat(e)+(n.max-n.min),right:({x:n},{left:e})=>parseFloat(e)+(n.max-n.min),x:V0(4,13),y:V0(5,14)};Lo.translateX=Lo.x;Lo.translateY=Lo.y;const Ps=new Set;let Zf=!1,Qf=!1;function V_(){if(Qf){const n=Array.from(Ps).filter(r=>r.needsMeasurement),e=new Set(n.map(r=>r.element)),t=new Map;e.forEach(r=>{const o=mT(r);o.length&&(t.set(r,o),r.render())}),n.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();const o=t.get(r);o&&o.forEach(([a,c])=>{var d;(d=r.getValue(a))===null||d===void 0||d.set(c)})}),n.forEach(r=>r.measureEndState()),n.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}Qf=!1,Zf=!1,Ps.forEach(n=>n.complete()),Ps.clear()}function H_(){Ps.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(Qf=!0)})}function gT(){H_(),V_()}class bp{constructor(e,t,r,o,a,c=!1){this.isComplete=!1,this.isAsync=!1,this.needsMeasurement=!1,this.isScheduled=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=r,this.motionValue=o,this.element=a,this.isAsync=c}scheduleResolve(){this.isScheduled=!0,this.isAsync?(Ps.add(this),Zf||(Zf=!0,jt.read(H_),jt.resolveKeyframes(V_))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:t,element:r,motionValue:o}=this;for(let a=0;a<e.length;a++)if(e[a]===null)if(a===0){const c=o==null?void 0:o.get(),d=e[e.length-1];if(c!==void 0)e[0]=c;else if(r&&t){const f=r.readValue(t,d);f!=null&&(e[0]=f)}e[0]===void 0&&(e[0]=d),o&&c===void 0&&o.set(e[0])}else e[a]=e[a-1]}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(){this.isComplete=!0,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe),Ps.delete(this)}cancel(){this.isComplete||(this.isScheduled=!1,Ps.delete(this))}resume(){this.isComplete||this.scheduleResolve()}}const G_=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n),vT=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function xT(n){const e=vT.exec(n);if(!e)return[,];const[,t,r,o]=e;return[`--${t??r}`,o]}function W_(n,e,t=1){const[r,o]=xT(n);if(!r)return;const a=window.getComputedStyle(e).getPropertyValue(r);if(a){const c=a.trim();return G_(c)?parseFloat(c):c}return cp(o)?W_(o,e,t+1):o}const X_=n=>e=>e.test(n),_T={test:n=>n==="auto",parse:n=>n},j_=[Oo,at,$i,Kr,lw,aw,_T],H0=n=>j_.find(X_(n));class Y_ extends bp{constructor(e,t,r,o,a){super(e,t,r,o,a,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:t,name:r}=this;if(!t||!t.current)return;super.readKeyframes();for(let f=0;f<e.length;f++){let h=e[f];if(typeof h=="string"&&(h=h.trim(),cp(h))){const m=W_(h,t.current);m!==void 0&&(e[f]=m),f===e.length-1&&(this.finalKeyframe=h)}}if(this.resolveNoneKeyframes(),!E_.has(r)||e.length!==2)return;const[o,a]=e,c=H0(o),d=H0(a);if(c!==d)if(B0(c)&&B0(d))for(let f=0;f<e.length;f++){const h=e[f];typeof h=="string"&&(e[f]=parseFloat(h))}else this.needsMeasurement=!0}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:t}=this,r=[];for(let o=0;o<e.length;o++)Kw(e[o])&&r.push(o);r.length&&fT(e,r,t)}measureInitialState(){const{element:e,unresolvedKeyframes:t,name:r}=this;if(!e||!e.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Lo[r](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;const o=t[t.length-1];o!==void 0&&e.getValue(r,o).jump(o,!1)}measureEndState(){var e;const{element:t,name:r,unresolvedKeyframes:o}=this;if(!t||!t.current)return;const a=t.getValue(r);a&&a.jump(this.measuredOrigin,!1);const c=o.length-1,d=o[c];o[c]=Lo[r](t.measureViewportBox(),window.getComputedStyle(t.current)),d!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=d),!((e=this.removedTransforms)===null||e===void 0)&&e.length&&this.removedTransforms.forEach(([f,h])=>{t.getValue(f).set(h)}),this.resolveNoneKeyframes()}}const G0=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(ns.test(n)||n==="0")&&!n.startsWith("url("));function yT(n){const e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function ST(n,e,t,r){const o=n[0];if(o===null)return!1;if(e==="display"||e==="visibility")return!0;const a=n[n.length-1],c=G0(o,e),d=G0(a,e);return!c||!d?!1:yT(n)||(t==="spring"||vp(t))&&r}const MT=n=>n!==null;function xu(n,{repeat:e,repeatType:t="loop"},r){const o=n.filter(MT),a=e&&t!=="loop"&&e%2===1?0:o.length-1;return!a||r===void 0?o[a]:r}const ET=40;class q_{constructor({autoplay:e=!0,delay:t=0,type:r="keyframes",repeat:o=0,repeatDelay:a=0,repeatType:c="loop",...d}){this.isStopped=!1,this.hasAttemptedResolve=!1,this.createdAt=Zi.now(),this.options={autoplay:e,delay:t,type:r,repeat:o,repeatDelay:a,repeatType:c,...d},this.updateFinishedPromise()}calcStartTime(){return this.resolvedAt?this.resolvedAt-this.createdAt>ET?this.resolvedAt:this.createdAt:this.createdAt}get resolved(){return!this._resolved&&!this.hasAttemptedResolve&&gT(),this._resolved}onKeyframesResolved(e,t){this.resolvedAt=Zi.now(),this.hasAttemptedResolve=!0;const{name:r,type:o,velocity:a,delay:c,onComplete:d,onUpdate:f,isGenerator:h}=this.options;if(!h&&!ST(e,r,o,a))if(c)this.options.duration=0;else{f&&f(xu(e,this.options,t)),d&&d(),this.resolveFinishedPromise();return}const m=this.initPlayback(e,t);m!==!1&&(this._resolved={keyframes:e,finalKeyframe:t,...m},this.onPostResolved())}onPostResolved(){}then(e,t){return this.currentFinishedPromise.then(e,t)}flatten(){this.options.type="keyframes",this.options.ease="linear"}updateFinishedPromise(){this.currentFinishedPromise=new Promise(e=>{this.resolveFinishedPromise=e})}}const rn=(n,e,t)=>n+(e-n)*t;function af(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function wT({hue:n,saturation:e,lightness:t,alpha:r}){n/=360,e/=100,t/=100;let o=0,a=0,c=0;if(!e)o=a=c=t;else{const d=t<.5?t*(1+e):t+e-t*e,f=2*t-d;o=af(f,d,n+1/3),a=af(f,d,n),c=af(f,d,n-1/3)}return{red:Math.round(o*255),green:Math.round(a*255),blue:Math.round(c*255),alpha:r}}function nu(n,e){return t=>t>0?e:n}const lf=(n,e,t)=>{const r=n*n,o=t*(e*e-r)+r;return o<0?0:Math.sqrt(o)},TT=[Kf,bs,Eo],AT=n=>TT.find(e=>e.test(n));function W0(n){const e=AT(n);if(!e)return!1;let t=e.parse(n);return e===Eo&&(t=wT(t)),t}const X0=(n,e)=>{const t=W0(n),r=W0(e);if(!t||!r)return nu(n,e);const o={...t};return a=>(o.red=lf(t.red,r.red,a),o.green=lf(t.green,r.green,a),o.blue=lf(t.blue,r.blue,a),o.alpha=rn(t.alpha,r.alpha,a),bs.transform(o))},RT=(n,e)=>t=>e(n(t)),rl=(...n)=>n.reduce(RT),Jf=new Set(["none","hidden"]);function bT(n,e){return Jf.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function CT(n,e){return t=>rn(n,e,t)}function Cp(n){return typeof n=="number"?CT:typeof n=="string"?cp(n)?nu:Bn.test(n)?X0:DT:Array.isArray(n)?K_:typeof n=="object"?Bn.test(n)?X0:PT:nu}function K_(n,e){const t=[...n],r=t.length,o=n.map((a,c)=>Cp(a)(a,e[c]));return a=>{for(let c=0;c<r;c++)t[c]=o[c](a);return t}}function PT(n,e){const t={...n,...e},r={};for(const o in t)n[o]!==void 0&&e[o]!==void 0&&(r[o]=Cp(n[o])(n[o],e[o]));return o=>{for(const a in r)t[a]=r[a](o);return t}}function LT(n,e){var t;const r=[],o={color:0,var:0,number:0};for(let a=0;a<e.values.length;a++){const c=e.types[a],d=n.indexes[c][o[c]],f=(t=n.values[d])!==null&&t!==void 0?t:0;r[a]=f,o[c]++}return r}const DT=(n,e)=>{const t=ns.createTransformer(e),r=qa(n),o=qa(e);return r.indexes.var.length===o.indexes.var.length&&r.indexes.color.length===o.indexes.color.length&&r.indexes.number.length>=o.indexes.number.length?Jf.has(n)&&!o.values.length||Jf.has(e)&&!r.values.length?bT(n,e):rl(K_(LT(r,o),o.values),t):nu(n,e)};function $_(n,e,t){return typeof n=="number"&&typeof e=="number"&&typeof t=="number"?rn(n,e,t):Cp(n)(n,e)}const NT=5;function Z_(n,e,t){const r=Math.max(e-NT,0);return w_(t-n(r),e-r)}const cn={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1},cf=.001;function IT({duration:n=cn.duration,bounce:e=cn.bounce,velocity:t=cn.velocity,mass:r=cn.mass}){let o,a,c=1-e;c=Mr(cn.minDamping,cn.maxDamping,c),n=Mr(cn.minDuration,cn.maxDuration,xr(n)),c<1?(o=h=>{const m=h*c,v=m*n,g=m-t,_=eh(h,c),M=Math.exp(-v);return cf-g/_*M},a=h=>{const v=h*c*n,g=v*t+t,_=Math.pow(c,2)*Math.pow(h,2)*n,M=Math.exp(-v),w=eh(Math.pow(h,2),c);return(-o(h)+cf>0?-1:1)*((g-_)*M)/w}):(o=h=>{const m=Math.exp(-h*n),v=(h-t)*n+1;return-cf+m*v},a=h=>{const m=Math.exp(-h*n),v=(t-h)*(n*n);return m*v});const d=5/n,f=UT(o,a,d);if(n=vr(n),isNaN(f))return{stiffness:cn.stiffness,damping:cn.damping,duration:n};{const h=Math.pow(f,2)*r;return{stiffness:h,damping:c*2*Math.sqrt(r*h),duration:n}}}const FT=12;function UT(n,e,t){let r=t;for(let o=1;o<FT;o++)r=r-n(r)/e(r);return r}function eh(n,e){return n*Math.sqrt(1-e*e)}const OT=["duration","bounce"],kT=["stiffness","damping","mass"];function j0(n,e){return e.some(t=>n[t]!==void 0)}function BT(n){let e={velocity:cn.velocity,stiffness:cn.stiffness,damping:cn.damping,mass:cn.mass,isResolvedFromDuration:!1,...n};if(!j0(n,kT)&&j0(n,OT))if(n.visualDuration){const t=n.visualDuration,r=2*Math.PI/(t*1.2),o=r*r,a=2*Mr(.05,1,1-(n.bounce||0))*Math.sqrt(o);e={...e,mass:cn.mass,stiffness:o,damping:a}}else{const t=IT(n);e={...e,...t,mass:cn.mass},e.isResolvedFromDuration=!0}return e}function Q_(n=cn.visualDuration,e=cn.bounce){const t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n;let{restSpeed:r,restDelta:o}=t;const a=t.keyframes[0],c=t.keyframes[t.keyframes.length-1],d={done:!1,value:a},{stiffness:f,damping:h,mass:m,duration:v,velocity:g,isResolvedFromDuration:_}=BT({...t,velocity:-xr(t.velocity||0)}),M=g||0,w=h/(2*Math.sqrt(f*m)),y=c-a,S=xr(Math.sqrt(f/m)),R=Math.abs(y)<5;r||(r=R?cn.restSpeed.granular:cn.restSpeed.default),o||(o=R?cn.restDelta.granular:cn.restDelta.default);let D;if(w<1){const L=eh(S,w);D=N=>{const E=Math.exp(-w*S*N);return c-E*((M+w*S*y)/L*Math.sin(L*N)+y*Math.cos(L*N))}}else if(w===1)D=L=>c-Math.exp(-S*L)*(y+(M+S*y)*L);else{const L=S*Math.sqrt(w*w-1);D=N=>{const E=Math.exp(-w*S*N),P=Math.min(L*N,300);return c-E*((M+w*S*y)*Math.sinh(P)+L*y*Math.cosh(P))/L}}const C={calculatedDuration:_&&v||null,next:L=>{const N=D(L);if(_)d.done=L>=v;else{let E=0;w<1&&(E=L===0?vr(M):Z_(D,L,N));const P=Math.abs(E)<=r,q=Math.abs(c-N)<=o;d.done=P&&q}return d.value=d.done?c:N,d},toString:()=>{const L=Math.min(g_(C),jf),N=v_(E=>C.next(L*E).value,L,30);return L+"ms "+N}};return C}function Y0({keyframes:n,velocity:e=0,power:t=.8,timeConstant:r=325,bounceDamping:o=10,bounceStiffness:a=500,modifyTarget:c,min:d,max:f,restDelta:h=.5,restSpeed:m}){const v=n[0],g={done:!1,value:v},_=P=>d!==void 0&&P<d||f!==void 0&&P>f,M=P=>d===void 0?f:f===void 0||Math.abs(d-P)<Math.abs(f-P)?d:f;let w=t*e;const y=v+w,S=c===void 0?y:c(y);S!==y&&(w=S-v);const R=P=>-w*Math.exp(-P/r),D=P=>S+R(P),C=P=>{const q=R(P),B=D(P);g.done=Math.abs(q)<=h,g.value=g.done?S:B};let L,N;const E=P=>{_(g.value)&&(L=P,N=Q_({keyframes:[g.value,M(g.value)],velocity:Z_(D,P,g.value),damping:o,stiffness:a,restDelta:h,restSpeed:m}))};return E(0),{calculatedDuration:null,next:P=>{let q=!1;return!N&&L===void 0&&(q=!0,C(P),E(P)),L!==void 0&&P>=L?N.next(P-L):(!q&&C(P),g)}}}const zT=il(.42,0,1,1),VT=il(0,0,.58,1),J_=il(.42,0,.58,1),HT=n=>Array.isArray(n)&&typeof n[0]!="number",GT={linear:ci,easeIn:zT,easeInOut:J_,easeOut:VT,circIn:wp,circInOut:N_,circOut:D_,backIn:Ep,backInOut:P_,backOut:C_,anticipate:L_},q0=n=>{if(xp(n)){$x(n.length===4);const[e,t,r,o]=n;return il(e,t,r,o)}else if(typeof n=="string")return GT[n];return n};function WT(n,e,t){const r=[],o=t||$_,a=n.length-1;for(let c=0;c<a;c++){let d=o(n[c],n[c+1]);if(e){const f=Array.isArray(e)?e[c]||ci:e;d=rl(f,d)}r.push(d)}return r}function XT(n,e,{clamp:t=!0,ease:r,mixer:o}={}){const a=n.length;if($x(a===e.length),a===1)return()=>e[0];if(a===2&&e[0]===e[1])return()=>e[1];const c=n[0]===n[1];n[0]>n[a-1]&&(n=[...n].reverse(),e=[...e].reverse());const d=WT(e,r,o),f=d.length,h=m=>{if(c&&m<n[0])return e[0];let v=0;if(f>1)for(;v<n.length-2&&!(m<n[v+1]);v++);const g=Co(n[v],n[v+1],m);return d[v](g)};return t?m=>h(Mr(n[0],n[a-1],m)):h}function jT(n,e){const t=n[n.length-1];for(let r=1;r<=e;r++){const o=Co(0,e,r);n.push(rn(t,1,o))}}function YT(n){const e=[0];return jT(e,n.length-1),e}function qT(n,e){return n.map(t=>t*e)}function KT(n,e){return n.map(()=>e||J_).splice(0,n.length-1)}function iu({duration:n=300,keyframes:e,times:t,ease:r="easeInOut"}){const o=HT(r)?r.map(q0):q0(r),a={done:!1,value:e[0]},c=qT(t&&t.length===e.length?t:YT(e),n),d=XT(c,e,{ease:Array.isArray(o)?o:KT(e,o)});return{calculatedDuration:n,next:f=>(a.value=d(f),a.done=f>=n,a)}}const $T=n=>{const e=({timestamp:t})=>n(t);return{start:()=>jt.update(e,!0),stop:()=>ts(e),now:()=>Cn.isProcessing?Cn.timestamp:Zi.now()}},ZT={decay:Y0,inertia:Y0,tween:iu,keyframes:iu,spring:Q_},QT=n=>n/100;class Pp extends q_{constructor(e){super(e),this.holdTime=null,this.cancelTime=null,this.currentTime=0,this.playbackSpeed=1,this.pendingPlayState="running",this.startTime=null,this.state="idle",this.stop=()=>{if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.teardown();const{onStop:f}=this.options;f&&f()};const{name:t,motionValue:r,element:o,keyframes:a}=this.options,c=(o==null?void 0:o.KeyframeResolver)||bp,d=(f,h)=>this.onKeyframesResolved(f,h);this.resolver=new c(a,d,t,r,o),this.resolver.scheduleResolve()}flatten(){super.flatten(),this._resolved&&Object.assign(this._resolved,this.initPlayback(this._resolved.keyframes))}initPlayback(e){const{type:t="keyframes",repeat:r=0,repeatDelay:o=0,repeatType:a,velocity:c=0}=this.options,d=vp(t)?t:ZT[t]||iu;let f,h;d!==iu&&typeof e[0]!="number"&&(f=rl(QT,$_(e[0],e[1])),e=[0,100]);const m=d({...this.options,keyframes:e});a==="mirror"&&(h=d({...this.options,keyframes:[...e].reverse(),velocity:-c})),m.calculatedDuration===null&&(m.calculatedDuration=g_(m));const{calculatedDuration:v}=m,g=v+o,_=g*(r+1)-o;return{generator:m,mirroredGenerator:h,mapPercentToKeyframes:f,calculatedDuration:v,resolvedDuration:g,totalDuration:_}}onPostResolved(){const{autoplay:e=!0}=this.options;this.play(),this.pendingPlayState==="paused"||!e?this.pause():this.state=this.pendingPlayState}tick(e,t=!1){const{resolved:r}=this;if(!r){const{keyframes:P}=this.options;return{done:!0,value:P[P.length-1]}}const{finalKeyframe:o,generator:a,mirroredGenerator:c,mapPercentToKeyframes:d,keyframes:f,calculatedDuration:h,totalDuration:m,resolvedDuration:v}=r;if(this.startTime===null)return a.next(0);const{delay:g,repeat:_,repeatType:M,repeatDelay:w,onUpdate:y}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-m/this.speed,this.startTime)),t?this.currentTime=e:this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=Math.round(e-this.startTime)*this.speed;const S=this.currentTime-g*(this.speed>=0?1:-1),R=this.speed>=0?S<0:S>m;this.currentTime=Math.max(S,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=m);let D=this.currentTime,C=a;if(_){const P=Math.min(this.currentTime,m)/v;let q=Math.floor(P),B=P%1;!B&&P>=1&&(B=1),B===1&&q--,q=Math.min(q,_+1),!!(q%2)&&(M==="reverse"?(B=1-B,w&&(B-=w/v)):M==="mirror"&&(C=c)),D=Mr(0,1,B)*v}const L=R?{done:!1,value:f[0]}:C.next(D);d&&(L.value=d(L.value));let{done:N}=L;!R&&h!==null&&(N=this.speed>=0?this.currentTime>=m:this.currentTime<=0);const E=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&N);return E&&o!==void 0&&(L.value=xu(f,this.options,o)),y&&y(L.value),E&&this.finish(),L}get duration(){const{resolved:e}=this;return e?xr(e.calculatedDuration):0}get time(){return xr(this.currentTime)}set time(e){e=vr(e),this.currentTime=e,this.holdTime!==null||this.speed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.speed)}get speed(){return this.playbackSpeed}set speed(e){const t=this.playbackSpeed!==e;this.playbackSpeed=e,t&&(this.time=xr(this.currentTime))}play(){if(this.resolver.isScheduled||this.resolver.resume(),!this._resolved){this.pendingPlayState="running";return}if(this.isStopped)return;const{driver:e=$T,onPlay:t,startTime:r}=this.options;this.driver||(this.driver=e(a=>this.tick(a))),t&&t();const o=this.driver.now();this.holdTime!==null?this.startTime=o-this.holdTime:this.startTime?this.state==="finished"&&(this.startTime=o):this.startTime=r??this.calcStartTime(),this.state==="finished"&&this.updateFinishedPromise(),this.cancelTime=this.startTime,this.holdTime=null,this.state="running",this.driver.start()}pause(){var e;if(!this._resolved){this.pendingPlayState="paused";return}this.state="paused",this.holdTime=(e=this.currentTime)!==null&&e!==void 0?e:0}complete(){this.state!=="running"&&this.play(),this.pendingPlayState=this.state="finished",this.holdTime=null}finish(){this.teardown(),this.state="finished";const{onComplete:e}=this.options;e&&e()}cancel(){this.cancelTime!==null&&this.tick(this.cancelTime),this.teardown(),this.updateFinishedPromise()}teardown(){this.state="idle",this.stopDriver(),this.resolveFinishedPromise(),this.updateFinishedPromise(),this.startTime=this.cancelTime=null,this.resolver.cancel()}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}}const JT=new Set(["opacity","clipPath","filter","transform"]);function e1(n,e,t,{delay:r=0,duration:o=300,repeat:a=0,repeatType:c="loop",ease:d="easeInOut",times:f}={}){const h={[e]:t};f&&(h.offset=f);const m=__(d,o);return Array.isArray(m)&&(h.easing=m),n.animate(h,{delay:r,duration:o,easing:Array.isArray(m)?"linear":m,fill:"both",iterations:a+1,direction:c==="reverse"?"alternate":"normal"})}const t1=np(()=>Object.hasOwnProperty.call(Element.prototype,"animate")),ru=10,n1=2e4;function i1(n){return vp(n.type)||n.type==="spring"||!x_(n.ease)}function r1(n,e){const t=new Pp({...e,keyframes:n,repeat:0,delay:0,isGenerator:!0});let r={done:!1,value:n[0]};const o=[];let a=0;for(;!r.done&&a<n1;)r=t.sample(a),o.push(r.value),a+=ru;return{times:void 0,keyframes:o,duration:a-ru,ease:"linear"}}const ey={anticipate:L_,backInOut:P_,circInOut:N_};function s1(n){return n in ey}class K0 extends q_{constructor(e){super(e);const{name:t,motionValue:r,element:o,keyframes:a}=this.options;this.resolver=new Y_(a,(c,d)=>this.onKeyframesResolved(c,d),t,r,o),this.resolver.scheduleResolve()}initPlayback(e,t){let{duration:r=300,times:o,ease:a,type:c,motionValue:d,name:f,startTime:h}=this.options;if(!d.owner||!d.owner.current)return!1;if(typeof a=="string"&&tu()&&s1(a)&&(a=ey[a]),i1(this.options)){const{onComplete:v,onUpdate:g,motionValue:_,element:M,...w}=this.options,y=r1(e,w);e=y.keyframes,e.length===1&&(e[1]=e[0]),r=y.duration,o=y.times,a=y.ease,c="keyframes"}const m=e1(d.owner.current,f,e,{...this.options,duration:r,times:o,ease:a});return m.startTime=h??this.calcStartTime(),this.pendingTimeline?(N0(m,this.pendingTimeline),this.pendingTimeline=void 0):m.onfinish=()=>{const{onComplete:v}=this.options;d.set(xu(e,this.options,t)),v&&v(),this.cancel(),this.resolveFinishedPromise()},{animation:m,duration:r,times:o,type:c,ease:a,keyframes:e}}get duration(){const{resolved:e}=this;if(!e)return 0;const{duration:t}=e;return xr(t)}get time(){const{resolved:e}=this;if(!e)return 0;const{animation:t}=e;return xr(t.currentTime||0)}set time(e){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.currentTime=vr(e)}get speed(){const{resolved:e}=this;if(!e)return 1;const{animation:t}=e;return t.playbackRate}set speed(e){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.playbackRate=e}get state(){const{resolved:e}=this;if(!e)return"idle";const{animation:t}=e;return t.playState}get startTime(){const{resolved:e}=this;if(!e)return null;const{animation:t}=e;return t.startTime}attachTimeline(e){if(!this._resolved)this.pendingTimeline=e;else{const{resolved:t}=this;if(!t)return ci;const{animation:r}=t;N0(r,e)}return ci}play(){if(this.isStopped)return;const{resolved:e}=this;if(!e)return;const{animation:t}=e;t.playState==="finished"&&this.updateFinishedPromise(),t.play()}pause(){const{resolved:e}=this;if(!e)return;const{animation:t}=e;t.pause()}stop(){if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.resolveFinishedPromise(),this.updateFinishedPromise();const{resolved:e}=this;if(!e)return;const{animation:t,keyframes:r,duration:o,type:a,ease:c,times:d}=e;if(t.playState==="idle"||t.playState==="finished")return;if(this.time){const{motionValue:h,onUpdate:m,onComplete:v,element:g,..._}=this.options,M=new Pp({..._,keyframes:r,duration:o,type:a,ease:c,times:d,isGenerator:!0}),w=vr(this.time);h.setWithVelocity(M.sample(w-ru).value,M.sample(w).value,ru)}const{onStop:f}=this.options;f&&f(),this.cancel()}complete(){const{resolved:e}=this;e&&e.animation.finish()}cancel(){const{resolved:e}=this;e&&e.animation.cancel()}static supports(e){const{motionValue:t,name:r,repeatDelay:o,repeatType:a,damping:c,type:d}=e;if(!t||!t.owner||!(t.owner.current instanceof HTMLElement))return!1;const{onUpdate:f,transformTemplate:h}=t.owner.getProps();return t1()&&r&&JT.has(r)&&!f&&!h&&!o&&a!=="mirror"&&c!==0&&d!=="inertia"}}const o1={type:"spring",stiffness:500,damping:25,restSpeed:10},a1=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),l1={type:"keyframes",duration:.8},c1={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},u1=(n,{keyframes:e})=>e.length>2?l1:Is.has(n)?n.startsWith("scale")?a1(e[1]):o1:c1;function d1({when:n,delay:e,delayChildren:t,staggerChildren:r,staggerDirection:o,repeat:a,repeatType:c,repeatDelay:d,from:f,elapsed:h,...m}){return!!Object.keys(m).length}const Lp=(n,e,t,r={},o,a)=>c=>{const d=gp(r,n)||{},f=d.delay||r.delay||0;let{elapsed:h=0}=r;h=h-vr(f);let m={keyframes:Array.isArray(t)?t:[null,t],ease:"easeOut",velocity:e.getVelocity(),...d,delay:-h,onUpdate:g=>{e.set(g),d.onUpdate&&d.onUpdate(g)},onComplete:()=>{c(),d.onComplete&&d.onComplete()},name:n,motionValue:e,element:a?void 0:o};d1(d)||(m={...m,...u1(n,m)}),m.duration&&(m.duration=vr(m.duration)),m.repeatDelay&&(m.repeatDelay=vr(m.repeatDelay)),m.from!==void 0&&(m.keyframes[0]=m.from);let v=!1;if((m.type===!1||m.duration===0&&!m.repeatDelay)&&(m.duration=0,m.delay===0&&(v=!0)),v&&!a&&e.get()!==void 0){const g=xu(m.keyframes,d);if(g!==void 0)return jt.update(()=>{m.onUpdate(g),m.onComplete()}),new Pw([])}return!a&&K0.supports(m)?new K0(m):new Pp(m)};function f1({protectedKeys:n,needsAnimating:e},t){const r=n.hasOwnProperty(t)&&e[t]!==!0;return e[t]=!1,r}function ty(n,e,{delay:t=0,transitionOverride:r,type:o}={}){var a;let{transition:c=n.getDefaultTransition(),transitionEnd:d,...f}=e;r&&(c=r);const h=[],m=o&&n.animationState&&n.animationState.getState()[o];for(const v in f){const g=n.getValue(v,(a=n.latestValues[v])!==null&&a!==void 0?a:null),_=f[v];if(_===void 0||m&&f1(m,v))continue;const M={delay:t,...gp(c||{},v)};let w=!1;if(window.MotionHandoffAnimation){const S=T_(n);if(S){const R=window.MotionHandoffAnimation(S,v,jt);R!==null&&(M.startTime=R,w=!0)}}qf(n,v),g.start(Lp(v,g,_,n.shouldReduceMotion&&E_.has(v)?{type:!1}:M,n,w));const y=g.animation;y&&h.push(y)}return d&&Promise.all(h).then(()=>{jt.update(()=>{d&&Ww(n,d)})}),h}function th(n,e,t={}){var r;const o=vu(n,e,t.type==="exit"?(r=n.presenceContext)===null||r===void 0?void 0:r.custom:void 0);let{transition:a=n.getDefaultTransition()||{}}=o||{};t.transitionOverride&&(a=t.transitionOverride);const c=o?()=>Promise.all(ty(n,o,t)):()=>Promise.resolve(),d=n.variantChildren&&n.variantChildren.size?(h=0)=>{const{delayChildren:m=0,staggerChildren:v,staggerDirection:g}=a;return h1(n,e,m+h,v,g,t)}:()=>Promise.resolve(),{when:f}=a;if(f){const[h,m]=f==="beforeChildren"?[c,d]:[d,c];return h().then(()=>m())}else return Promise.all([c(),d(t.delay)])}function h1(n,e,t=0,r=0,o=1,a){const c=[],d=(n.variantChildren.size-1)*r,f=o===1?(h=0)=>h*r:(h=0)=>d-h*r;return Array.from(n.variantChildren).sort(p1).forEach((h,m)=>{h.notify("AnimationStart",e),c.push(th(h,e,{...a,delay:t+f(m)}).then(()=>h.notify("AnimationComplete",e)))}),Promise.all(c)}function p1(n,e){return n.sortNodePosition(e)}function m1(n,e,t={}){n.notify("AnimationStart",e);let r;if(Array.isArray(e)){const o=e.map(a=>th(n,a,t));r=Promise.all(o)}else if(typeof e=="string")r=th(n,e,t);else{const o=typeof e=="function"?vu(n,e,t.custom):e;r=Promise.all(ty(n,o,t))}return r.then(()=>{n.notify("AnimationComplete",e)})}const g1=rp.length;function ny(n){if(!n)return;if(!n.isControllingVariants){const t=n.parent?ny(n.parent)||{}:{};return n.props.initial!==void 0&&(t.initial=n.props.initial),t}const e={};for(let t=0;t<g1;t++){const r=rp[t],o=n.props[r];(Xa(o)||o===!1)&&(e[r]=o)}return e}const v1=[...ip].reverse(),x1=ip.length;function _1(n){return e=>Promise.all(e.map(({animation:t,options:r})=>m1(n,t,r)))}function y1(n){let e=_1(n),t=$0(),r=!0;const o=f=>(h,m)=>{var v;const g=vu(n,m,f==="exit"?(v=n.presenceContext)===null||v===void 0?void 0:v.custom:void 0);if(g){const{transition:_,transitionEnd:M,...w}=g;h={...h,...w,...M}}return h};function a(f){e=f(n)}function c(f){const{props:h}=n,m=ny(n.parent)||{},v=[],g=new Set;let _={},M=1/0;for(let y=0;y<x1;y++){const S=v1[y],R=t[S],D=h[S]!==void 0?h[S]:m[S],C=Xa(D),L=S===f?R.isActive:null;L===!1&&(M=y);let N=D===m[S]&&D!==h[S]&&C;if(N&&r&&n.manuallyAnimateOnMount&&(N=!1),R.protectedKeys={..._},!R.isActive&&L===null||!D&&!R.prevProp||mu(D)||typeof D=="boolean")continue;const E=S1(R.prevProp,D);let P=E||S===f&&R.isActive&&!N&&C||y>M&&C,q=!1;const B=Array.isArray(D)?D:[D];let W=B.reduce(o(S),{});L===!1&&(W={});const{prevResolvedValues:ie={}}=R,ce={...ie,...W},V=X=>{P=!0,g.has(X)&&(q=!0,g.delete(X)),R.needsAnimating[X]=!0;const $=n.getValue(X);$&&($.liveStyle=!1)};for(const X in ce){const $=W[X],Y=ie[X];if(_.hasOwnProperty(X))continue;let K=!1;Xf($)&&Xf(Y)?K=!m_($,Y):K=$!==Y,K?$!=null?V(X):g.add(X):$!==void 0&&g.has(X)?V(X):R.protectedKeys[X]=!0}R.prevProp=D,R.prevResolvedValues=W,R.isActive&&(_={..._,...W}),r&&n.blockInitialAnimation&&(P=!1),P&&(!(N&&E)||q)&&v.push(...B.map(X=>({animation:X,options:{type:S}})))}if(g.size){const y={};g.forEach(S=>{const R=n.getBaseTarget(S),D=n.getValue(S);D&&(D.liveStyle=!0),y[S]=R??null}),v.push({animation:y})}let w=!!v.length;return r&&(h.initial===!1||h.initial===h.animate)&&!n.manuallyAnimateOnMount&&(w=!1),r=!1,w?e(v):Promise.resolve()}function d(f,h){var m;if(t[f].isActive===h)return Promise.resolve();(m=n.variantChildren)===null||m===void 0||m.forEach(g=>{var _;return(_=g.animationState)===null||_===void 0?void 0:_.setActive(f,h)}),t[f].isActive=h;const v=c(f);for(const g in t)t[g].protectedKeys={};return v}return{animateChanges:c,setActive:d,setAnimateFunction:a,getState:()=>t,reset:()=>{t=$0(),r=!0}}}function S1(n,e){return typeof e=="string"?e!==n:Array.isArray(e)?!m_(e,n):!1}function ys(n=!1){return{isActive:n,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function $0(){return{animate:ys(!0),whileInView:ys(),whileHover:ys(),whileTap:ys(),whileDrag:ys(),whileFocus:ys(),exit:ys()}}class ss{constructor(e){this.isMounted=!1,this.node=e}update(){}}class M1 extends ss{constructor(e){super(e),e.animationState||(e.animationState=y1(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();mu(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)===null||e===void 0||e.call(this)}}let E1=0;class w1 extends ss{constructor(){super(...arguments),this.id=E1++}update(){if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===r)return;const o=this.node.animationState.setActive("exit",!e);t&&!e&&o.then(()=>t(this.id))}mount(){const{register:e}=this.node.presenceContext||{};e&&(this.unmount=e(this.id))}unmount(){}}const T1={animation:{Feature:M1},exit:{Feature:w1}};function Ka(n,e,t,r={passive:!0}){return n.addEventListener(e,t,r),()=>n.removeEventListener(e,t)}function sl(n){return{point:{x:n.pageX,y:n.pageY}}}const A1=n=>e=>_p(e)&&n(e,sl(e));function ka(n,e,t,r){return Ka(n,e,A1(t),r)}const Z0=(n,e)=>Math.abs(n-e);function R1(n,e){const t=Z0(n.x,e.x),r=Z0(n.y,e.y);return Math.sqrt(t**2+r**2)}class iy{constructor(e,t,{transformPagePoint:r,contextWindow:o,dragSnapToOrigin:a=!1}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const v=df(this.lastMoveEventInfo,this.history),g=this.startEvent!==null,_=R1(v.offset,{x:0,y:0})>=3;if(!g&&!_)return;const{point:M}=v,{timestamp:w}=Cn;this.history.push({...M,timestamp:w});const{onStart:y,onMove:S}=this.handlers;g||(y&&y(this.lastMoveEvent,v),this.startEvent=this.lastMoveEvent),S&&S(this.lastMoveEvent,v)},this.handlePointerMove=(v,g)=>{this.lastMoveEvent=v,this.lastMoveEventInfo=uf(g,this.transformPagePoint),jt.update(this.updatePoint,!0)},this.handlePointerUp=(v,g)=>{this.end();const{onEnd:_,onSessionEnd:M,resumeAnimation:w}=this.handlers;if(this.dragSnapToOrigin&&w&&w(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const y=df(v.type==="pointercancel"?this.lastMoveEventInfo:uf(g,this.transformPagePoint),this.history);this.startEvent&&_&&_(v,y),M&&M(v,y)},!_p(e))return;this.dragSnapToOrigin=a,this.handlers=t,this.transformPagePoint=r,this.contextWindow=o||window;const c=sl(e),d=uf(c,this.transformPagePoint),{point:f}=d,{timestamp:h}=Cn;this.history=[{...f,timestamp:h}];const{onSessionStart:m}=t;m&&m(e,df(d,this.history)),this.removeListeners=rl(ka(this.contextWindow,"pointermove",this.handlePointerMove),ka(this.contextWindow,"pointerup",this.handlePointerUp),ka(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),ts(this.updatePoint)}}function uf(n,e){return e?{point:e(n.point)}:n}function Q0(n,e){return{x:n.x-e.x,y:n.y-e.y}}function df({point:n},e){return{point:n,delta:Q0(n,ry(e)),offset:Q0(n,b1(e)),velocity:C1(e,.1)}}function b1(n){return n[0]}function ry(n){return n[n.length-1]}function C1(n,e){if(n.length<2)return{x:0,y:0};let t=n.length-1,r=null;const o=ry(n);for(;t>=0&&(r=n[t],!(o.timestamp-r.timestamp>vr(e)));)t--;if(!r)return{x:0,y:0};const a=xr(o.timestamp-r.timestamp);if(a===0)return{x:0,y:0};const c={x:(o.x-r.x)/a,y:(o.y-r.y)/a};return c.x===1/0&&(c.x=0),c.y===1/0&&(c.y=0),c}const sy=1e-4,P1=1-sy,L1=1+sy,oy=.01,D1=0-oy,N1=0+oy;function ui(n){return n.max-n.min}function I1(n,e,t){return Math.abs(n-e)<=t}function J0(n,e,t,r=.5){n.origin=r,n.originPoint=rn(e.min,e.max,n.origin),n.scale=ui(t)/ui(e),n.translate=rn(t.min,t.max,n.origin)-n.originPoint,(n.scale>=P1&&n.scale<=L1||isNaN(n.scale))&&(n.scale=1),(n.translate>=D1&&n.translate<=N1||isNaN(n.translate))&&(n.translate=0)}function Ba(n,e,t,r){J0(n.x,e.x,t.x,r?r.originX:void 0),J0(n.y,e.y,t.y,r?r.originY:void 0)}function ev(n,e,t){n.min=t.min+e.min,n.max=n.min+ui(e)}function F1(n,e,t){ev(n.x,e.x,t.x),ev(n.y,e.y,t.y)}function tv(n,e,t){n.min=e.min-t.min,n.max=n.min+ui(e)}function za(n,e,t){tv(n.x,e.x,t.x),tv(n.y,e.y,t.y)}function U1(n,{min:e,max:t},r){return e!==void 0&&n<e?n=r?rn(e,n,r.min):Math.max(n,e):t!==void 0&&n>t&&(n=r?rn(t,n,r.max):Math.min(n,t)),n}function nv(n,e,t){return{min:e!==void 0?n.min+e:void 0,max:t!==void 0?n.max+t-(n.max-n.min):void 0}}function O1(n,{top:e,left:t,bottom:r,right:o}){return{x:nv(n.x,t,o),y:nv(n.y,e,r)}}function iv(n,e){let t=e.min-n.min,r=e.max-n.max;return e.max-e.min<n.max-n.min&&([t,r]=[r,t]),{min:t,max:r}}function k1(n,e){return{x:iv(n.x,e.x),y:iv(n.y,e.y)}}function B1(n,e){let t=.5;const r=ui(n),o=ui(e);return o>r?t=Co(e.min,e.max-r,n.min):r>o&&(t=Co(n.min,n.max-o,e.min)),Mr(0,1,t)}function z1(n,e){const t={};return e.min!==void 0&&(t.min=e.min-n.min),e.max!==void 0&&(t.max=e.max-n.min),t}const nh=.35;function V1(n=nh){return n===!1?n=0:n===!0&&(n=nh),{x:rv(n,"left","right"),y:rv(n,"top","bottom")}}function rv(n,e,t){return{min:sv(n,e),max:sv(n,t)}}function sv(n,e){return typeof n=="number"?n:n[e]||0}const ov=()=>({translate:0,scale:1,origin:0,originPoint:0}),wo=()=>({x:ov(),y:ov()}),av=()=>({min:0,max:0}),fn=()=>({x:av(),y:av()});function yi(n){return[n("x"),n("y")]}function ay({top:n,left:e,right:t,bottom:r}){return{x:{min:e,max:t},y:{min:n,max:r}}}function H1({x:n,y:e}){return{top:e.min,right:n.max,bottom:e.max,left:n.min}}function G1(n,e){if(!e)return n;const t=e({x:n.left,y:n.top}),r=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:r.y,right:r.x}}function ff(n){return n===void 0||n===1}function ih({scale:n,scaleX:e,scaleY:t}){return!ff(n)||!ff(e)||!ff(t)}function As(n){return ih(n)||ly(n)||n.z||n.rotate||n.rotateX||n.rotateY||n.skewX||n.skewY}function ly(n){return lv(n.x)||lv(n.y)}function lv(n){return n&&n!=="0%"}function su(n,e,t){const r=n-t,o=e*r;return t+o}function cv(n,e,t,r,o){return o!==void 0&&(n=su(n,o,r)),su(n,t,r)+e}function rh(n,e=0,t=1,r,o){n.min=cv(n.min,e,t,r,o),n.max=cv(n.max,e,t,r,o)}function cy(n,{x:e,y:t}){rh(n.x,e.translate,e.scale,e.originPoint),rh(n.y,t.translate,t.scale,t.originPoint)}const uv=.999999999999,dv=1.0000000000001;function W1(n,e,t,r=!1){const o=t.length;if(!o)return;e.x=e.y=1;let a,c;for(let d=0;d<o;d++){a=t[d],c=a.projectionDelta;const{visualElement:f}=a.options;f&&f.props.style&&f.props.style.display==="contents"||(r&&a.options.layoutScroll&&a.scroll&&a!==a.root&&Ao(n,{x:-a.scroll.offset.x,y:-a.scroll.offset.y}),c&&(e.x*=c.x.scale,e.y*=c.y.scale,cy(n,c)),r&&As(a.latestValues)&&Ao(n,a.latestValues))}e.x<dv&&e.x>uv&&(e.x=1),e.y<dv&&e.y>uv&&(e.y=1)}function To(n,e){n.min=n.min+e,n.max=n.max+e}function fv(n,e,t,r,o=.5){const a=rn(n.min,n.max,o);rh(n,e,t,a,r)}function Ao(n,e){fv(n.x,e.x,e.scaleX,e.scale,e.originX),fv(n.y,e.y,e.scaleY,e.scale,e.originY)}function uy(n,e){return ay(G1(n.getBoundingClientRect(),e))}function X1(n,e,t){const r=uy(n,t),{scroll:o}=e;return o&&(To(r.x,o.offset.x),To(r.y,o.offset.y)),r}const dy=({current:n})=>n?n.ownerDocument.defaultView:null,j1=new WeakMap;class Y1{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=fn(),this.visualElement=e}start(e,{snapToCursor:t=!1}={}){const{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;const o=m=>{const{dragSnapToOrigin:v}=this.getProps();v?this.pauseAnimation():this.stopAnimation(),t&&this.snapToCursor(sl(m).point)},a=(m,v)=>{const{drag:g,dragPropagation:_,onDragStart:M}=this.getProps();if(g&&!_&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Bw(g),!this.openDragLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),yi(y=>{let S=this.getAxisMotionValue(y).get()||0;if($i.test(S)){const{projection:R}=this.visualElement;if(R&&R.layout){const D=R.layout.layoutBox[y];D&&(S=ui(D)*(parseFloat(S)/100))}}this.originPoint[y]=S}),M&&jt.postRender(()=>M(m,v)),qf(this.visualElement,"transform");const{animationState:w}=this.visualElement;w&&w.setActive("whileDrag",!0)},c=(m,v)=>{const{dragPropagation:g,dragDirectionLock:_,onDirectionLock:M,onDrag:w}=this.getProps();if(!g&&!this.openDragLock)return;const{offset:y}=v;if(_&&this.currentDirection===null){this.currentDirection=q1(y),this.currentDirection!==null&&M&&M(this.currentDirection);return}this.updateAxis("x",v.point,y),this.updateAxis("y",v.point,y),this.visualElement.render(),w&&w(m,v)},d=(m,v)=>this.stop(m,v),f=()=>yi(m=>{var v;return this.getAnimationState(m)==="paused"&&((v=this.getAxisMotionValue(m).animation)===null||v===void 0?void 0:v.play())}),{dragSnapToOrigin:h}=this.getProps();this.panSession=new iy(e,{onSessionStart:o,onStart:a,onMove:c,onSessionEnd:d,resumeAnimation:f},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:h,contextWindow:dy(this.visualElement)})}stop(e,t){const r=this.isDragging;if(this.cancel(),!r)return;const{velocity:o}=t;this.startAnimation(o);const{onDragEnd:a}=this.getProps();a&&jt.postRender(()=>a(e,t))}cancel(){this.isDragging=!1;const{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive("whileDrag",!1)}updateAxis(e,t,r){const{drag:o}=this.getProps();if(!r||!vc(e,o,this.currentDirection))return;const a=this.getAxisMotionValue(e);let c=this.originPoint[e]+r[e];this.constraints&&this.constraints[e]&&(c=U1(c,this.constraints[e],this.elastic[e])),a.set(c)}resolveConstraints(){var e;const{dragConstraints:t,dragElastic:r}=this.getProps(),o=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(e=this.visualElement.projection)===null||e===void 0?void 0:e.layout,a=this.constraints;t&&Mo(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&o?this.constraints=O1(o.layoutBox,t):this.constraints=!1,this.elastic=V1(r),a!==this.constraints&&o&&this.constraints&&!this.hasMutatedConstraints&&yi(c=>{this.constraints!==!1&&this.getAxisMotionValue(c)&&(this.constraints[c]=z1(o.layoutBox[c],this.constraints[c]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!Mo(e))return!1;const r=e.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;const a=X1(r,o.root,this.visualElement.getTransformPagePoint());let c=k1(o.layout.layoutBox,a);if(t){const d=t(H1(c));this.hasMutatedConstraints=!!d,d&&(c=ay(d))}return c}startAnimation(e){const{drag:t,dragMomentum:r,dragElastic:o,dragTransition:a,dragSnapToOrigin:c,onDragTransitionEnd:d}=this.getProps(),f=this.constraints||{},h=yi(m=>{if(!vc(m,t,this.currentDirection))return;let v=f&&f[m]||{};c&&(v={min:0,max:0});const g=o?200:1e6,_=o?40:1e7,M={type:"inertia",velocity:r?e[m]:0,bounceStiffness:g,bounceDamping:_,timeConstant:750,restDelta:1,restSpeed:10,...a,...v};return this.startAxisValueAnimation(m,M)});return Promise.all(h).then(d)}startAxisValueAnimation(e,t){const r=this.getAxisMotionValue(e);return qf(this.visualElement,e),r.start(Lp(e,r,0,t,this.visualElement,!1))}stopAnimation(){yi(e=>this.getAxisMotionValue(e).stop())}pauseAnimation(){yi(e=>{var t;return(t=this.getAxisMotionValue(e).animation)===null||t===void 0?void 0:t.pause()})}getAnimationState(e){var t;return(t=this.getAxisMotionValue(e).animation)===null||t===void 0?void 0:t.state}getAxisMotionValue(e){const t=`_drag${e.toUpperCase()}`,r=this.visualElement.getProps(),o=r[t];return o||this.visualElement.getValue(e,(r.initial?r.initial[e]:void 0)||0)}snapToCursor(e){yi(t=>{const{drag:r}=this.getProps();if(!vc(t,r,this.currentDirection))return;const{projection:o}=this.visualElement,a=this.getAxisMotionValue(t);if(o&&o.layout){const{min:c,max:d}=o.layout.layoutBox[t];a.set(e[t]-rn(c,d,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:t}=this.getProps(),{projection:r}=this.visualElement;if(!Mo(t)||!r||!this.constraints)return;this.stopAnimation();const o={x:0,y:0};yi(c=>{const d=this.getAxisMotionValue(c);if(d&&this.constraints!==!1){const f=d.get();o[c]=B1({min:f,max:f},this.constraints[c])}});const{transformTemplate:a}=this.visualElement.getProps();this.visualElement.current.style.transform=a?a({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.resolveConstraints(),yi(c=>{if(!vc(c,e,null))return;const d=this.getAxisMotionValue(c),{min:f,max:h}=this.constraints[c];d.set(rn(f,h,o[c]))})}addListeners(){if(!this.visualElement.current)return;j1.set(this.visualElement,this);const e=this.visualElement.current,t=ka(e,"pointerdown",f=>{const{drag:h,dragListener:m=!0}=this.getProps();h&&m&&this.start(f)}),r=()=>{const{dragConstraints:f}=this.getProps();Mo(f)&&f.current&&(this.constraints=this.resolveRefConstraints())},{projection:o}=this.visualElement,a=o.addEventListener("measure",r);o&&!o.layout&&(o.root&&o.root.updateScroll(),o.updateLayout()),jt.read(r);const c=Ka(window,"resize",()=>this.scalePositionWithinConstraints()),d=o.addEventListener("didUpdate",(({delta:f,hasLayoutChanged:h})=>{this.isDragging&&h&&(yi(m=>{const v=this.getAxisMotionValue(m);v&&(this.originPoint[m]+=f[m].translate,v.set(v.get()+f[m].translate))}),this.visualElement.render())}));return()=>{c(),t(),a(),d&&d()}}getProps(){const e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:r=!1,dragPropagation:o=!1,dragConstraints:a=!1,dragElastic:c=nh,dragMomentum:d=!0}=e;return{...e,drag:t,dragDirectionLock:r,dragPropagation:o,dragConstraints:a,dragElastic:c,dragMomentum:d}}}function vc(n,e,t){return(e===!0||e===n)&&(t===null||t===n)}function q1(n,e=10){let t=null;return Math.abs(n.y)>e?t="y":Math.abs(n.x)>e&&(t="x"),t}class K1 extends ss{constructor(e){super(e),this.removeGroupControls=ci,this.removeListeners=ci,this.controls=new Y1(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||ci}unmount(){this.removeGroupControls(),this.removeListeners()}}const hv=n=>(e,t)=>{n&&jt.postRender(()=>n(e,t))};class $1 extends ss{constructor(){super(...arguments),this.removePointerDownListener=ci}onPointerDown(e){this.session=new iy(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:dy(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:t,onPan:r,onPanEnd:o}=this.node.getProps();return{onSessionStart:hv(e),onStart:hv(t),onMove:r,onEnd:(a,c)=>{delete this.session,o&&jt.postRender(()=>o(a,c))}}}mount(){this.removePointerDownListener=ka(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}const Xc={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function pv(n,e){return e.max===e.min?0:n/(e.max-e.min)*100}const wa={correct:(n,e)=>{if(!e.target)return n;if(typeof n=="string")if(at.test(n))n=parseFloat(n);else return n;const t=pv(n,e.target.x),r=pv(n,e.target.y);return`${t}% ${r}%`}},Z1={correct:(n,{treeScale:e,projectionDelta:t})=>{const r=n,o=ns.parse(n);if(o.length>5)return r;const a=ns.createTransformer(n),c=typeof o[0]!="number"?1:0,d=t.x.scale*e.x,f=t.y.scale*e.y;o[0+c]/=d,o[1+c]/=f;const h=rn(d,f,.5);return typeof o[2+c]=="number"&&(o[2+c]/=h),typeof o[3+c]=="number"&&(o[3+c]/=h),a(o)}};class Q1 extends Oe.Component{componentDidMount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r,layoutId:o}=this.props,{projection:a}=e;xw(J1),a&&(t.group&&t.group.add(a),r&&r.register&&o&&r.register(a),a.root.didUpdate(),a.addEventListener("animationComplete",()=>{this.safeToRemove()}),a.setOptions({...a.options,onExitComplete:()=>this.safeToRemove()})),Xc.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:t,visualElement:r,drag:o,isPresent:a}=this.props,c=r.projection;return c&&(c.isPresent=a,o||e.layoutDependency!==t||t===void 0?c.willUpdate():this.safeToRemove(),e.isPresent!==a&&(a?c.promote():c.relegate()||jt.postRender(()=>{const d=c.getStack();(!d||!d.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:e}=this.props.visualElement;e&&(e.root.didUpdate(),op.postRender(()=>{!e.currentAnimation&&e.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r}=this.props,{projection:o}=e;o&&(o.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(o),r&&r.deregister&&r.deregister(o))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function fy(n){const[e,t]=qx(),r=Oe.useContext(Qh);return k.jsx(Q1,{...n,layoutGroup:r,switchLayoutGroup:Oe.useContext(n_),isPresent:e,safeToRemove:t})}const J1={borderRadius:{...wa,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:wa,borderTopRightRadius:wa,borderBottomLeftRadius:wa,borderBottomRightRadius:wa,boxShadow:Z1};function eA(n,e,t){const r=zn(n)?n:Ya(n);return r.start(Lp("",r,e,t)),r.animation}function tA(n){return n instanceof SVGElement&&n.tagName!=="svg"}const nA=(n,e)=>n.depth-e.depth;class iA{constructor(){this.children=[],this.isDirty=!1}add(e){yp(this.children,e),this.isDirty=!0}remove(e){Sp(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(nA),this.isDirty=!1,this.children.forEach(e)}}function rA(n,e){const t=Zi.now(),r=({timestamp:o})=>{const a=o-t;a>=e&&(ts(r),n(a-e))};return jt.read(r,!0),()=>ts(r)}const hy=["TopLeft","TopRight","BottomLeft","BottomRight"],sA=hy.length,mv=n=>typeof n=="string"?parseFloat(n):n,gv=n=>typeof n=="number"||at.test(n);function oA(n,e,t,r,o,a){o?(n.opacity=rn(0,t.opacity!==void 0?t.opacity:1,aA(r)),n.opacityExit=rn(e.opacity!==void 0?e.opacity:1,0,lA(r))):a&&(n.opacity=rn(e.opacity!==void 0?e.opacity:1,t.opacity!==void 0?t.opacity:1,r));for(let c=0;c<sA;c++){const d=`border${hy[c]}Radius`;let f=vv(e,d),h=vv(t,d);if(f===void 0&&h===void 0)continue;f||(f=0),h||(h=0),f===0||h===0||gv(f)===gv(h)?(n[d]=Math.max(rn(mv(f),mv(h),r),0),($i.test(h)||$i.test(f))&&(n[d]+="%")):n[d]=h}(e.rotate||t.rotate)&&(n.rotate=rn(e.rotate||0,t.rotate||0,r))}function vv(n,e){return n[e]!==void 0?n[e]:n.borderRadius}const aA=py(0,.5,D_),lA=py(.5,.95,ci);function py(n,e,t){return r=>r<n?0:r>e?1:t(Co(n,e,r))}function xv(n,e){n.min=e.min,n.max=e.max}function vi(n,e){xv(n.x,e.x),xv(n.y,e.y)}function _v(n,e){n.translate=e.translate,n.scale=e.scale,n.originPoint=e.originPoint,n.origin=e.origin}function yv(n,e,t,r,o){return n-=e,n=su(n,1/t,r),o!==void 0&&(n=su(n,1/o,r)),n}function cA(n,e=0,t=1,r=.5,o,a=n,c=n){if($i.test(e)&&(e=parseFloat(e),e=rn(c.min,c.max,e/100)-c.min),typeof e!="number")return;let d=rn(a.min,a.max,r);n===a&&(d-=e),n.min=yv(n.min,e,t,d,o),n.max=yv(n.max,e,t,d,o)}function Sv(n,e,[t,r,o],a,c){cA(n,e[t],e[r],e[o],e.scale,a,c)}const uA=["x","scaleX","originX"],dA=["y","scaleY","originY"];function Mv(n,e,t,r){Sv(n.x,e,uA,t?t.x:void 0,r?r.x:void 0),Sv(n.y,e,dA,t?t.y:void 0,r?r.y:void 0)}function Ev(n){return n.translate===0&&n.scale===1}function my(n){return Ev(n.x)&&Ev(n.y)}function wv(n,e){return n.min===e.min&&n.max===e.max}function fA(n,e){return wv(n.x,e.x)&&wv(n.y,e.y)}function Tv(n,e){return Math.round(n.min)===Math.round(e.min)&&Math.round(n.max)===Math.round(e.max)}function gy(n,e){return Tv(n.x,e.x)&&Tv(n.y,e.y)}function Av(n){return ui(n.x)/ui(n.y)}function Rv(n,e){return n.translate===e.translate&&n.scale===e.scale&&n.originPoint===e.originPoint}class hA{constructor(){this.members=[]}add(e){yp(this.members,e),e.scheduleRender()}remove(e){if(Sp(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const t=this.members[this.members.length-1];t&&this.promote(t)}}relegate(e){const t=this.members.findIndex(o=>e===o);if(t===0)return!1;let r;for(let o=t;o>=0;o--){const a=this.members[o];if(a.isPresent!==!1){r=a;break}}return r?(this.promote(r),!0):!1}promote(e,t){const r=this.lead;if(e!==r&&(this.prevLead=r,this.lead=e,e.show(),r)){r.instance&&r.scheduleRender(),e.scheduleRender(),e.resumeFrom=r,t&&(e.resumeFrom.preserveOpacity=!0),r.snapshot&&(e.snapshot=r.snapshot,e.snapshot.latestValues=r.animationValues||r.latestValues),e.root&&e.root.isUpdating&&(e.isLayoutDirty=!0);const{crossfade:o}=e.options;o===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(e=>{const{options:t,resumingFrom:r}=e;t.onExitComplete&&t.onExitComplete(),r&&r.options.onExitComplete&&r.options.onExitComplete()})}scheduleRender(){this.members.forEach(e=>{e.instance&&e.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}function pA(n,e,t){let r="";const o=n.x.translate/e.x,a=n.y.translate/e.y,c=(t==null?void 0:t.z)||0;if((o||a||c)&&(r=`translate3d(${o}px, ${a}px, ${c}px) `),(e.x!==1||e.y!==1)&&(r+=`scale(${1/e.x}, ${1/e.y}) `),t){const{transformPerspective:h,rotate:m,rotateX:v,rotateY:g,skewX:_,skewY:M}=t;h&&(r=`perspective(${h}px) ${r}`),m&&(r+=`rotate(${m}deg) `),v&&(r+=`rotateX(${v}deg) `),g&&(r+=`rotateY(${g}deg) `),_&&(r+=`skewX(${_}deg) `),M&&(r+=`skewY(${M}deg) `)}const d=n.x.scale*e.x,f=n.y.scale*e.y;return(d!==1||f!==1)&&(r+=`scale(${d}, ${f})`),r||"none"}const Rs={type:"projectionFrame",totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0},Ia=typeof window<"u"&&window.MotionDebug!==void 0,hf=["","X","Y","Z"],mA={visibility:"hidden"},bv=1e3;let gA=0;function pf(n,e,t,r){const{latestValues:o}=e;o[n]&&(t[n]=o[n],e.setStaticValue(n,0),r&&(r[n]=0))}function vy(n){if(n.hasCheckedOptimisedAppear=!0,n.root===n)return;const{visualElement:e}=n.options;if(!e)return;const t=T_(e);if(window.MotionHasOptimisedAnimation(t,"transform")){const{layout:o,layoutId:a}=n.options;window.MotionCancelOptimisedAnimation(t,"transform",jt,!(o||a))}const{parent:r}=n;r&&!r.hasCheckedOptimisedAppear&&vy(r)}function xy({attachResizeListener:n,defaultParent:e,measureScroll:t,checkIsScrollRoot:r,resetTransform:o}){return class{constructor(c={},d=e==null?void 0:e()){this.id=gA++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,Ia&&(Rs.totalNodes=Rs.resolvedTargetDeltas=Rs.recalculatedProjection=0),this.nodes.forEach(_A),this.nodes.forEach(wA),this.nodes.forEach(TA),this.nodes.forEach(yA),Ia&&window.MotionDebug.record(Rs)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=c,this.root=d?d.root||d:this,this.path=d?[...d.path,d]:[],this.parent=d,this.depth=d?d.depth+1:0;for(let f=0;f<this.path.length;f++)this.path[f].shouldResetTransform=!0;this.root===this&&(this.nodes=new iA)}addEventListener(c,d){return this.eventHandlers.has(c)||this.eventHandlers.set(c,new Mp),this.eventHandlers.get(c).add(d)}notifyListeners(c,...d){const f=this.eventHandlers.get(c);f&&f.notify(...d)}hasListeners(c){return this.eventHandlers.has(c)}mount(c,d=this.root.hasTreeAnimated){if(this.instance)return;this.isSVG=tA(c),this.instance=c;const{layoutId:f,layout:h,visualElement:m}=this.options;if(m&&!m.current&&m.mount(c),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),d&&(h||f)&&(this.isLayoutDirty=!0),n){let v;const g=()=>this.root.updateBlockedByResize=!1;n(c,()=>{this.root.updateBlockedByResize=!0,v&&v(),v=rA(g,250),Xc.hasAnimatedSinceResize&&(Xc.hasAnimatedSinceResize=!1,this.nodes.forEach(Pv))})}f&&this.root.registerSharedNode(f,this),this.options.animate!==!1&&m&&(f||h)&&this.addEventListener("didUpdate",({delta:v,hasLayoutChanged:g,hasRelativeTargetChanged:_,layout:M})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const w=this.options.transition||m.getDefaultTransition()||PA,{onLayoutAnimationStart:y,onLayoutAnimationComplete:S}=m.getProps(),R=!this.targetLayout||!gy(this.targetLayout,M)||_,D=!g&&_;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||D||g&&(R||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(v,D);const C={...gp(w,"layout"),onPlay:y,onComplete:S};(m.shouldReduceMotion||this.options.layoutRoot)&&(C.delay=0,C.type=!1),this.startAnimation(C)}else g||Pv(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=M})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const c=this.getStack();c&&c.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,ts(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(AA),this.animationId++)}getTransformTemplate(){const{visualElement:c}=this.options;return c&&c.getProps().transformTemplate}willUpdate(c=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&vy(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let m=0;m<this.path.length;m++){const v=this.path[m];v.shouldResetTransform=!0,v.updateScroll("snapshot"),v.options.layoutRoot&&v.willUpdate(!1)}const{layoutId:d,layout:f}=this.options;if(d===void 0&&!f)return;const h=this.getTransformTemplate();this.prevTransformTemplateValue=h?h(this.latestValues,""):void 0,this.updateSnapshot(),c&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(Cv);return}this.isUpdating||this.nodes.forEach(MA),this.isUpdating=!1,this.nodes.forEach(EA),this.nodes.forEach(vA),this.nodes.forEach(xA),this.clearAllSnapshots();const d=Zi.now();Cn.delta=Mr(0,1e3/60,d-Cn.timestamp),Cn.timestamp=d,Cn.isProcessing=!0,rf.update.process(Cn),rf.preRender.process(Cn),rf.render.process(Cn),Cn.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,op.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(SA),this.sharedNodes.forEach(RA)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,jt.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){jt.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure())}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let f=0;f<this.path.length;f++)this.path[f].updateScroll();const c=this.layout;this.layout=this.measure(!1),this.layoutCorrected=fn(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:d}=this.options;d&&d.notify("LayoutMeasure",this.layout.layoutBox,c?c.layoutBox:void 0)}updateScroll(c="measure"){let d=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===c&&(d=!1),d){const f=r(this.instance);this.scroll={animationId:this.root.animationId,phase:c,isRoot:f,offset:t(this.instance),wasRoot:this.scroll?this.scroll.isRoot:f}}}resetTransform(){if(!o)return;const c=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,d=this.projectionDelta&&!my(this.projectionDelta),f=this.getTransformTemplate(),h=f?f(this.latestValues,""):void 0,m=h!==this.prevTransformTemplateValue;c&&(d||As(this.latestValues)||m)&&(o(this.instance,h),this.shouldResetTransform=!1,this.scheduleRender())}measure(c=!0){const d=this.measurePageBox();let f=this.removeElementScroll(d);return c&&(f=this.removeTransform(f)),LA(f),{animationId:this.root.animationId,measuredBox:d,layoutBox:f,latestValues:{},source:this.id}}measurePageBox(){var c;const{visualElement:d}=this.options;if(!d)return fn();const f=d.measureViewportBox();if(!(((c=this.scroll)===null||c===void 0?void 0:c.wasRoot)||this.path.some(DA))){const{scroll:m}=this.root;m&&(To(f.x,m.offset.x),To(f.y,m.offset.y))}return f}removeElementScroll(c){var d;const f=fn();if(vi(f,c),!((d=this.scroll)===null||d===void 0)&&d.wasRoot)return f;for(let h=0;h<this.path.length;h++){const m=this.path[h],{scroll:v,options:g}=m;m!==this.root&&v&&g.layoutScroll&&(v.wasRoot&&vi(f,c),To(f.x,v.offset.x),To(f.y,v.offset.y))}return f}applyTransform(c,d=!1){const f=fn();vi(f,c);for(let h=0;h<this.path.length;h++){const m=this.path[h];!d&&m.options.layoutScroll&&m.scroll&&m!==m.root&&Ao(f,{x:-m.scroll.offset.x,y:-m.scroll.offset.y}),As(m.latestValues)&&Ao(f,m.latestValues)}return As(this.latestValues)&&Ao(f,this.latestValues),f}removeTransform(c){const d=fn();vi(d,c);for(let f=0;f<this.path.length;f++){const h=this.path[f];if(!h.instance||!As(h.latestValues))continue;ih(h.latestValues)&&h.updateSnapshot();const m=fn(),v=h.measurePageBox();vi(m,v),Mv(d,h.latestValues,h.snapshot?h.snapshot.layoutBox:void 0,m)}return As(this.latestValues)&&Mv(d,this.latestValues),d}setTargetDelta(c){this.targetDelta=c,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(c){this.options={...this.options,...c,crossfade:c.crossfade!==void 0?c.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Cn.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(c=!1){var d;const f=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=f.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=f.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=f.isSharedProjectionDirty);const h=!!this.resumingFrom||this!==f;if(!(c||h&&this.isSharedProjectionDirty||this.isProjectionDirty||!((d=this.parent)===null||d===void 0)&&d.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:v,layoutId:g}=this.options;if(!(!this.layout||!(v||g))){if(this.resolvedRelativeTargetAt=Cn.timestamp,!this.targetDelta&&!this.relativeTarget){const _=this.getClosestProjectingParent();_&&_.layout&&this.animationProgress!==1?(this.relativeParent=_,this.forceRelativeParentToResolveTarget(),this.relativeTarget=fn(),this.relativeTargetOrigin=fn(),za(this.relativeTargetOrigin,this.layout.layoutBox,_.layout.layoutBox),vi(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(!(!this.relativeTarget&&!this.targetDelta)){if(this.target||(this.target=fn(),this.targetWithTransforms=fn()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),F1(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):vi(this.target,this.layout.layoutBox),cy(this.target,this.targetDelta)):vi(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){this.attemptToResolveRelativeTarget=!1;const _=this.getClosestProjectingParent();_&&!!_.resumingFrom==!!this.resumingFrom&&!_.options.layoutScroll&&_.target&&this.animationProgress!==1?(this.relativeParent=_,this.forceRelativeParentToResolveTarget(),this.relativeTarget=fn(),this.relativeTargetOrigin=fn(),za(this.relativeTargetOrigin,this.target,_.target),vi(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}Ia&&Rs.resolvedTargetDeltas++}}}getClosestProjectingParent(){if(!(!this.parent||ih(this.parent.latestValues)||ly(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){var c;const d=this.getLead(),f=!!this.resumingFrom||this!==d;let h=!0;if((this.isProjectionDirty||!((c=this.parent)===null||c===void 0)&&c.isProjectionDirty)&&(h=!1),f&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(h=!1),this.resolvedRelativeTargetAt===Cn.timestamp&&(h=!1),h)return;const{layout:m,layoutId:v}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(m||v))return;vi(this.layoutCorrected,this.layout.layoutBox);const g=this.treeScale.x,_=this.treeScale.y;W1(this.layoutCorrected,this.treeScale,this.path,f),d.layout&&!d.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(d.target=d.layout.layoutBox,d.targetWithTransforms=fn());const{target:M}=d;if(!M){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(_v(this.prevProjectionDelta.x,this.projectionDelta.x),_v(this.prevProjectionDelta.y,this.projectionDelta.y)),Ba(this.projectionDelta,this.layoutCorrected,M,this.latestValues),(this.treeScale.x!==g||this.treeScale.y!==_||!Rv(this.projectionDelta.x,this.prevProjectionDelta.x)||!Rv(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",M)),Ia&&Rs.recalculatedProjection++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(c=!0){var d;if((d=this.options.visualElement)===null||d===void 0||d.scheduleRender(),c){const f=this.getStack();f&&f.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=wo(),this.projectionDelta=wo(),this.projectionDeltaWithTransform=wo()}setAnimationOrigin(c,d=!1){const f=this.snapshot,h=f?f.latestValues:{},m={...this.latestValues},v=wo();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!d;const g=fn(),_=f?f.source:void 0,M=this.layout?this.layout.source:void 0,w=_!==M,y=this.getStack(),S=!y||y.members.length<=1,R=!!(w&&!S&&this.options.crossfade===!0&&!this.path.some(CA));this.animationProgress=0;let D;this.mixTargetDelta=C=>{const L=C/1e3;Lv(v.x,c.x,L),Lv(v.y,c.y,L),this.setTargetDelta(v),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(za(g,this.layout.layoutBox,this.relativeParent.layout.layoutBox),bA(this.relativeTarget,this.relativeTargetOrigin,g,L),D&&fA(this.relativeTarget,D)&&(this.isProjectionDirty=!1),D||(D=fn()),vi(D,this.relativeTarget)),w&&(this.animationValues=m,oA(m,h,this.latestValues,L,R,S)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=L},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(c){this.notifyListeners("animationStart"),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&(ts(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=jt.update(()=>{Xc.hasAnimatedSinceResize=!0,this.currentAnimation=eA(0,bv,{...c,onUpdate:d=>{this.mixTargetDelta(d),c.onUpdate&&c.onUpdate(d)},onComplete:()=>{c.onComplete&&c.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const c=this.getStack();c&&c.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(bv),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const c=this.getLead();let{targetWithTransforms:d,target:f,layout:h,latestValues:m}=c;if(!(!d||!f||!h)){if(this!==c&&this.layout&&h&&_y(this.options.animationType,this.layout.layoutBox,h.layoutBox)){f=this.target||fn();const v=ui(this.layout.layoutBox.x);f.x.min=c.target.x.min,f.x.max=f.x.min+v;const g=ui(this.layout.layoutBox.y);f.y.min=c.target.y.min,f.y.max=f.y.min+g}vi(d,f),Ao(d,m),Ba(this.projectionDeltaWithTransform,this.layoutCorrected,d,m)}}registerSharedNode(c,d){this.sharedNodes.has(c)||this.sharedNodes.set(c,new hA),this.sharedNodes.get(c).add(d);const h=d.options.initialPromotionConfig;d.promote({transition:h?h.transition:void 0,preserveFollowOpacity:h&&h.shouldPreserveFollowOpacity?h.shouldPreserveFollowOpacity(d):void 0})}isLead(){const c=this.getStack();return c?c.lead===this:!0}getLead(){var c;const{layoutId:d}=this.options;return d?((c=this.getStack())===null||c===void 0?void 0:c.lead)||this:this}getPrevLead(){var c;const{layoutId:d}=this.options;return d?(c=this.getStack())===null||c===void 0?void 0:c.prevLead:void 0}getStack(){const{layoutId:c}=this.options;if(c)return this.root.sharedNodes.get(c)}promote({needsReset:c,transition:d,preserveFollowOpacity:f}={}){const h=this.getStack();h&&h.promote(this,f),c&&(this.projectionDelta=void 0,this.needsReset=!0),d&&this.setOptions({transition:d})}relegate(){const c=this.getStack();return c?c.relegate(this):!1}resetSkewAndRotation(){const{visualElement:c}=this.options;if(!c)return;let d=!1;const{latestValues:f}=c;if((f.z||f.rotate||f.rotateX||f.rotateY||f.rotateZ||f.skewX||f.skewY)&&(d=!0),!d)return;const h={};f.z&&pf("z",c,h,this.animationValues);for(let m=0;m<hf.length;m++)pf(`rotate${hf[m]}`,c,h,this.animationValues),pf(`skew${hf[m]}`,c,h,this.animationValues);c.render();for(const m in h)c.setStaticValue(m,h[m]),this.animationValues&&(this.animationValues[m]=h[m]);c.scheduleRender()}getProjectionStyles(c){var d,f;if(!this.instance||this.isSVG)return;if(!this.isVisible)return mA;const h={visibility:""},m=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,h.opacity="",h.pointerEvents=Gc(c==null?void 0:c.pointerEvents)||"",h.transform=m?m(this.latestValues,""):"none",h;const v=this.getLead();if(!this.projectionDelta||!this.layout||!v.target){const w={};return this.options.layoutId&&(w.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,w.pointerEvents=Gc(c==null?void 0:c.pointerEvents)||""),this.hasProjected&&!As(this.latestValues)&&(w.transform=m?m({},""):"none",this.hasProjected=!1),w}const g=v.animationValues||v.latestValues;this.applyTransformsToTarget(),h.transform=pA(this.projectionDeltaWithTransform,this.treeScale,g),m&&(h.transform=m(g,h.transform));const{x:_,y:M}=this.projectionDelta;h.transformOrigin=`${_.origin*100}% ${M.origin*100}% 0`,v.animationValues?h.opacity=v===this?(f=(d=g.opacity)!==null&&d!==void 0?d:this.latestValues.opacity)!==null&&f!==void 0?f:1:this.preserveOpacity?this.latestValues.opacity:g.opacityExit:h.opacity=v===this?g.opacity!==void 0?g.opacity:"":g.opacityExit!==void 0?g.opacityExit:0;for(const w in eu){if(g[w]===void 0)continue;const{correct:y,applyTo:S}=eu[w],R=h.transform==="none"?g[w]:y(g[w],v);if(S){const D=S.length;for(let C=0;C<D;C++)h[S[C]]=R}else h[w]=R}return this.options.layoutId&&(h.pointerEvents=v===this?Gc(c==null?void 0:c.pointerEvents)||"":"none"),h}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(c=>{var d;return(d=c.currentAnimation)===null||d===void 0?void 0:d.stop()}),this.root.nodes.forEach(Cv),this.root.sharedNodes.clear()}}}function vA(n){n.updateLayout()}function xA(n){var e;const t=((e=n.resumeFrom)===null||e===void 0?void 0:e.snapshot)||n.snapshot;if(n.isLead()&&n.layout&&t&&n.hasListeners("didUpdate")){const{layoutBox:r,measuredBox:o}=n.layout,{animationType:a}=n.options,c=t.source!==n.layout.source;a==="size"?yi(v=>{const g=c?t.measuredBox[v]:t.layoutBox[v],_=ui(g);g.min=r[v].min,g.max=g.min+_}):_y(a,t.layoutBox,r)&&yi(v=>{const g=c?t.measuredBox[v]:t.layoutBox[v],_=ui(r[v]);g.max=g.min+_,n.relativeTarget&&!n.currentAnimation&&(n.isProjectionDirty=!0,n.relativeTarget[v].max=n.relativeTarget[v].min+_)});const d=wo();Ba(d,r,t.layoutBox);const f=wo();c?Ba(f,n.applyTransform(o,!0),t.measuredBox):Ba(f,r,t.layoutBox);const h=!my(d);let m=!1;if(!n.resumeFrom){const v=n.getClosestProjectingParent();if(v&&!v.resumeFrom){const{snapshot:g,layout:_}=v;if(g&&_){const M=fn();za(M,t.layoutBox,g.layoutBox);const w=fn();za(w,r,_.layoutBox),gy(M,w)||(m=!0),v.options.layoutRoot&&(n.relativeTarget=w,n.relativeTargetOrigin=M,n.relativeParent=v)}}}n.notifyListeners("didUpdate",{layout:r,snapshot:t,delta:f,layoutDelta:d,hasLayoutChanged:h,hasRelativeTargetChanged:m})}else if(n.isLead()){const{onExitComplete:r}=n.options;r&&r()}n.options.transition=void 0}function _A(n){Ia&&Rs.totalNodes++,n.parent&&(n.isProjecting()||(n.isProjectionDirty=n.parent.isProjectionDirty),n.isSharedProjectionDirty||(n.isSharedProjectionDirty=!!(n.isProjectionDirty||n.parent.isProjectionDirty||n.parent.isSharedProjectionDirty)),n.isTransformDirty||(n.isTransformDirty=n.parent.isTransformDirty))}function yA(n){n.isProjectionDirty=n.isSharedProjectionDirty=n.isTransformDirty=!1}function SA(n){n.clearSnapshot()}function Cv(n){n.clearMeasurements()}function MA(n){n.isLayoutDirty=!1}function EA(n){const{visualElement:e}=n.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),n.resetTransform()}function Pv(n){n.finishAnimation(),n.targetDelta=n.relativeTarget=n.target=void 0,n.isProjectionDirty=!0}function wA(n){n.resolveTargetDelta()}function TA(n){n.calcProjection()}function AA(n){n.resetSkewAndRotation()}function RA(n){n.removeLeadSnapshot()}function Lv(n,e,t){n.translate=rn(e.translate,0,t),n.scale=rn(e.scale,1,t),n.origin=e.origin,n.originPoint=e.originPoint}function Dv(n,e,t,r){n.min=rn(e.min,t.min,r),n.max=rn(e.max,t.max,r)}function bA(n,e,t,r){Dv(n.x,e.x,t.x,r),Dv(n.y,e.y,t.y,r)}function CA(n){return n.animationValues&&n.animationValues.opacityExit!==void 0}const PA={duration:.45,ease:[.4,0,.1,1]},Nv=n=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(n),Iv=Nv("applewebkit/")&&!Nv("chrome/")?Math.round:ci;function Fv(n){n.min=Iv(n.min),n.max=Iv(n.max)}function LA(n){Fv(n.x),Fv(n.y)}function _y(n,e,t){return n==="position"||n==="preserve-aspect"&&!I1(Av(e),Av(t),.2)}function DA(n){var e;return n!==n.root&&((e=n.scroll)===null||e===void 0?void 0:e.wasRoot)}const NA=xy({attachResizeListener:(n,e)=>Ka(n,"resize",e),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),mf={current:void 0},yy=xy({measureScroll:n=>({x:n.scrollLeft,y:n.scrollTop}),defaultParent:()=>{if(!mf.current){const n=new NA({});n.mount(window),n.setOptions({layoutScroll:!0}),mf.current=n}return mf.current},resetTransform:(n,e)=>{n.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:n=>window.getComputedStyle(n).position==="fixed"}),IA={pan:{Feature:$1},drag:{Feature:K1,ProjectionNode:yy,MeasureLayout:fy}};function Uv(n,e,t){const{props:r}=n;n.animationState&&r.whileHover&&n.animationState.setActive("whileHover",t==="Start");const o="onHover"+t,a=r[o];a&&jt.postRender(()=>a(e,sl(e)))}class FA extends ss{mount(){const{current:e}=this.node;e&&(this.unmount=Iw(e,t=>(Uv(this.node,t,"Start"),r=>Uv(this.node,r,"End"))))}unmount(){}}class UA extends ss{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=rl(Ka(this.node.current,"focus",()=>this.onFocus()),Ka(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Ov(n,e,t){const{props:r}=n;n.animationState&&r.whileTap&&n.animationState.setActive("whileTap",t==="Start");const o="onTap"+(t==="End"?"":t),a=r[o];a&&jt.postRender(()=>a(e,sl(e)))}class OA extends ss{mount(){const{current:e}=this.node;e&&(this.unmount=kw(e,t=>(Ov(this.node,t,"Start"),(r,{success:o})=>Ov(this.node,r,o?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}}const sh=new WeakMap,gf=new WeakMap,kA=n=>{const e=sh.get(n.target);e&&e(n)},BA=n=>{n.forEach(kA)};function zA({root:n,...e}){const t=n||document;gf.has(t)||gf.set(t,{});const r=gf.get(t),o=JSON.stringify(e);return r[o]||(r[o]=new IntersectionObserver(BA,{root:n,...e})),r[o]}function VA(n,e,t){const r=zA(e);return sh.set(n,t),r.observe(n),()=>{sh.delete(n),r.unobserve(n)}}const HA={some:0,all:1};class GA extends ss{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:e={}}=this.node.getProps(),{root:t,margin:r,amount:o="some",once:a}=e,c={root:t?t.current:void 0,rootMargin:r,threshold:typeof o=="number"?o:HA[o]},d=f=>{const{isIntersecting:h}=f;if(this.isInView===h||(this.isInView=h,a&&!h&&this.hasEnteredView))return;h&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",h);const{onViewportEnter:m,onViewportLeave:v}=this.node.getProps(),g=h?m:v;g&&g(f)};return VA(this.node.current,c,d)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:t}=this.node;["amount","margin","root"].some(WA(e,t))&&this.startObserver()}unmount(){}}function WA({viewport:n={}},{viewport:e={}}={}){return t=>n[t]!==e[t]}const XA={inView:{Feature:GA},tap:{Feature:OA},focus:{Feature:UA},hover:{Feature:FA}},jA={layout:{ProjectionNode:yy,MeasureLayout:fy}},oh={current:null},Sy={current:!1};function YA(){if(Sy.current=!0,!!tp)if(window.matchMedia){const n=window.matchMedia("(prefers-reduced-motion)"),e=()=>oh.current=n.matches;n.addListener(e),e()}else oh.current=!1}const qA=[...j_,Bn,ns],KA=n=>qA.find(X_(n)),kv=new WeakMap;function $A(n,e,t){for(const r in e){const o=e[r],a=t[r];if(zn(o))n.addValue(r,o);else if(zn(a))n.addValue(r,Ya(o,{owner:n}));else if(a!==o)if(n.hasValue(r)){const c=n.getValue(r);c.liveStyle===!0?c.jump(o):c.hasAnimated||c.set(o)}else{const c=n.getStaticValue(r);n.addValue(r,Ya(c!==void 0?c:o,{owner:n}))}}for(const r in t)e[r]===void 0&&n.removeValue(r);return e}const Bv=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];class ZA{scrapeMotionValuesFromProps(e,t,r){return{}}constructor({parent:e,props:t,presenceContext:r,reducedMotionConfig:o,blockInitialAnimation:a,visualState:c},d={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=bp,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const _=Zi.now();this.renderScheduledAt<_&&(this.renderScheduledAt=_,jt.render(this.render,!1,!0))};const{latestValues:f,renderState:h,onUpdate:m}=c;this.onUpdate=m,this.latestValues=f,this.baseTarget={...f},this.initialValues=t.initial?{...f}:{},this.renderState=h,this.parent=e,this.props=t,this.presenceContext=r,this.depth=e?e.depth+1:0,this.reducedMotionConfig=o,this.options=d,this.blockInitialAnimation=!!a,this.isControllingVariants=gu(t),this.isVariantNode=e_(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:v,...g}=this.scrapeMotionValuesFromProps(t,{},this);for(const _ in g){const M=g[_];f[_]!==void 0&&zn(M)&&M.set(f[_],!1)}}mount(e){this.current=e,kv.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((t,r)=>this.bindToMotionValue(r,t)),Sy.current||YA(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:oh.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){kv.delete(this.current),this.projection&&this.projection.unmount(),ts(this.notifyUpdate),ts(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(const e in this.events)this.events[e].clear();for(const e in this.features){const t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}bindToMotionValue(e,t){this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)();const r=Is.has(e),o=t.on("change",d=>{this.latestValues[e]=d,this.props.onUpdate&&jt.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0)}),a=t.on("renderRequest",this.scheduleRender);let c;window.MotionCheckAppearSync&&(c=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{o(),a(),c&&c(),t.owner&&t.stop()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in Po){const t=Po[e];if(!t)continue;const{isEnabled:r,Feature:o}=t;if(!this.features[e]&&o&&r(this.props)&&(this.features[e]=new o(this)),this.features[e]){const a=this.features[e];a.isMounted?a.update():(a.mount(),a.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):fn()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let r=0;r<Bv.length;r++){const o=Bv[r];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);const a="on"+o,c=e[a];c&&(this.propEventSubscriptions[o]=this.on(o,c))}this.prevMotionValues=$A(this,this.scrapeMotionValuesFromProps(e,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue(),this.onUpdate&&this.onUpdate(this)}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){const r=this.values.get(e);t!==r&&(r&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);const t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let r=this.values.get(e);return r===void 0&&t!==void 0&&(r=Ya(t===null?void 0:t,{owner:this}),this.addValue(e,r)),r}readValue(e,t){var r;let o=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:(r=this.getBaseTargetFromProps(this.props,e))!==null&&r!==void 0?r:this.readValueFromInstance(this.current,e,this.options);return o!=null&&(typeof o=="string"&&(G_(o)||I_(o))?o=parseFloat(o):!KA(o)&&ns.test(t)&&(o=z_(e,t)),this.setBaseTarget(e,zn(o)?o.get():o)),zn(o)?o.get():o}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){var t;const{initial:r}=this.props;let o;if(typeof r=="string"||typeof r=="object"){const c=lp(this.props,r,(t=this.presenceContext)===null||t===void 0?void 0:t.custom);c&&(o=c[e])}if(r&&o!==void 0)return o;const a=this.getBaseTargetFromProps(this.props,e);return a!==void 0&&!zn(a)?a:this.initialValues[e]!==void 0&&o===void 0?void 0:this.baseTarget[e]}on(e,t){return this.events[e]||(this.events[e]=new Mp),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}}class My extends ZA{constructor(){super(...arguments),this.KeyframeResolver=Y_}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){return e.style?e.style[t]:void 0}removeValueFromRenderState(e,{vars:t,style:r}){delete t[e],delete r[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;zn(e)&&(this.childSubscription=e.on("change",t=>{this.current&&(this.current.textContent=`${t}`)}))}}function QA(n){return window.getComputedStyle(n)}class JA extends My{constructor(){super(...arguments),this.type="html",this.renderInstance=c_}readValueFromInstance(e,t){if(Is.has(t)){const r=Rp(t);return r&&r.default||0}else{const r=QA(e),o=(o_(t)?r.getPropertyValue(t):r[t])||0;return typeof o=="string"?o.trim():o}}measureInstanceViewportBox(e,{transformPagePoint:t}){return uy(e,t)}build(e,t,r){dp(e,t,r.transformTemplate)}scrapeMotionValuesFromProps(e,t,r){return mp(e,t,r)}}class eR extends My{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=fn}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(Is.has(t)){const r=Rp(t);return r&&r.default||0}return t=u_.has(t)?t:sp(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,r){return h_(e,t,r)}build(e,t,r){fp(e,t,this.isSVGTag,r.transformTemplate)}renderInstance(e,t,r,o){d_(e,t,r,o)}mount(e){this.isSVGTag=pp(e.tagName),super.mount(e)}}const tR=(n,e)=>ap(n)?new eR(e):new JA(e,{allowProjection:n!==Oe.Fragment}),nR=Rw({...T1,...XA,...IA,...jA},tR),Ui=HE(nR);function iR(){return k.jsxs("section",{id:"top",className:"relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-hairline/70 pt-24",children:[k.jsx("div",{className:"hero-rim-glow pointer-events-none absolute inset-0","aria-hidden":"true"}),k.jsxs("div",{className:"relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-6 pt-4",children:[k.jsxs("div",{className:"inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#9CA3AF]",children:[k.jsx(TE,{className:"h-3.5 w-3.5 text-accent"}),k.jsx("span",{children:"Portfolio // 2026"}),k.jsx("span",{className:"hidden text-[#4B5563] sm:inline",children:"·"}),k.jsx("span",{className:"hidden text-[11px] text-accent/80 sm:inline",children:"Type or scroll to interact with 3D deck"})]}),k.jsxs("div",{className:"inline-flex items-center gap-1.5 font-mono text-xs text-[#9CA3AF]",children:[k.jsx(ME,{className:"h-3.5 w-3.5 text-accent"}),k.jsx("span",{children:nn.location})]})]}),k.jsxs("div",{className:"relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-end px-6 pt-6 lg:pt-10",children:[k.jsxs(Ui.div,{initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{duration:.7,ease:"easeOut"},className:"pointer-events-none absolute inset-x-0 top-[10%] z-0 flex select-none flex-col items-center text-center sm:top-[8%] lg:top-[6%]","aria-hidden":"true",children:[k.jsx("span",{className:"font-display text-[19vw] font-extrabold leading-[0.84] tracking-tighter text-[#F3F4F6]/[0.07] sm:text-[15vw] lg:text-[11.5rem]",children:nn.firstName}),k.jsx("span",{className:"text-outline-subtle font-display text-[19vw] font-extrabold leading-[0.86] tracking-tighter sm:text-[15vw] lg:text-[11.5rem]",children:nn.lastName})]}),k.jsxs(Ui.div,{initial:{opacity:0,scale:.96,y:20},animate:{opacity:1,scale:1,y:0},transition:{duration:.8,delay:.1,ease:"easeOut"},className:"relative z-10 mt-8 flex w-full max-w-[340px] justify-center sm:max-w-[390px] lg:max-w-[430px]",children:[k.jsx("img",{src:nn.portraitSrc,alt:`${nn.fullName} — IT Systems and Full-Stack Developer`,className:"h-auto w-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"}),k.jsx("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A0C10]/90 via-[#0A0C10]/50 to-transparent","aria-hidden":"true"})]})]}),k.jsx(Ui.div,{initial:{opacity:0,y:18},animate:{opacity:1,y:0},transition:{duration:.65,delay:.25},className:"relative z-20 border-t border-hairline/80 bg-[#0A0C10]/75 backdrop-blur-md",children:k.jsxs("div",{className:"mx-auto flex max-w-6xl flex-col gap-6 px-6 py-7 lg:flex-row lg:items-center lg:justify-between",children:[k.jsxs("div",{className:"max-w-xl",children:[k.jsx("p",{className:"font-mono text-xs uppercase tracking-widest text-accent",children:nn.headline}),k.jsx("h1",{className:"mt-2 font-display text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl",children:nn.fullName}),k.jsx("p",{className:"mt-2 text-sm leading-relaxed text-[#9CA3AF] sm:text-base",children:nn.tagline})]}),k.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[k.jsxs("a",{href:"#work",className:"inline-flex items-center gap-2 rounded-full bg-[#F3F4F6] px-5 py-2.5 text-sm font-semibold text-[#0A0C10] transition-transform hover:-translate-y-0.5 hover:bg-accent",children:[k.jsx("span",{children:"Explore Work"}),k.jsx(pE,{className:"h-4 w-4"})]}),k.jsxs("a",{href:"#contact",className:"inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-5 py-2.5 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-accent/60 hover:text-accent",children:[k.jsx(jx,{className:"h-4 w-4"}),k.jsx("span",{children:"Get in Touch"})]}),k.jsxs("div",{className:"ml-1 flex items-center gap-2",children:[k.jsx("a",{href:nn.githubUrl,target:"_blank",rel:"noreferrer","aria-label":"GitHub profile",className:"rounded-full border border-hairline bg-surface p-2.5 text-[#9CA3AF] transition-colors hover:border-accent/60 hover:text-[#F3F4F6]",children:k.jsx(Zh,{className:"h-4 w-4"})}),k.jsx("a",{href:nn.linkedinUrl,target:"_blank",rel:"noreferrer","aria-label":"LinkedIn profile",className:"rounded-full border border-hairline bg-surface p-2.5 text-[#9CA3AF] transition-colors hover:border-accent/60 hover:text-[#F3F4F6]",children:k.jsx(Xx,{className:"h-4 w-4"})})]})]})]})})]})}function rR(){return k.jsx("section",{id:"about",className:"border-b border-hairline py-20 lg:py-28",children:k.jsx("div",{className:"mx-auto max-w-6xl px-6",children:k.jsxs("div",{className:"grid gap-12 lg:grid-cols-12 lg:items-start",children:[k.jsxs(Ui.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0,margin:"-80px"},transition:{duration:.55},className:"lg:col-span-7",children:[k.jsx("p",{className:"font-mono text-xs uppercase tracking-widest text-accent",children:"01 // Profile & Philosophy"}),k.jsx("h2",{className:"mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] sm:text-4xl",children:"Where reliable IT systems meet modern web craft."}),k.jsx("div",{className:"mt-6 space-y-4 text-base leading-relaxed text-[#9CA3AF]",children:nn.aboutParagraphs.map((n,e)=>k.jsx("p",{children:n},e))}),k.jsx("div",{className:"mt-8 flex flex-wrap gap-3",children:nn.strengths.map(n=>k.jsxs("div",{className:"inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/75 px-3.5 py-1.5 text-xs font-medium text-[#D1D5DB] backdrop-blur-md",children:[k.jsx(vE,{className:"h-3.5 w-3.5 text-accent"}),k.jsx("span",{children:n})]},n))})]}),k.jsx(Ui.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0,margin:"-80px"},transition:{duration:.55,delay:.1},className:"grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5",children:nn.snapshotStats.map(n=>k.jsxs("div",{className:"rounded-2xl border border-hairline bg-surface/75 p-5 backdrop-blur-md transition-colors hover:border-accent/40 hover:bg-surfaceHover/85",children:[k.jsx("p",{className:"font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]",children:n.label}),k.jsx("p",{className:"mt-2 font-display text-xl font-bold text-[#F3F4F6]",children:n.value}),k.jsx("p",{className:"mt-1 text-xs text-[#9CA3AF]",children:n.sub})]},n.label))})]})})})}function sR(){const[n,e]=Oe.useState(null);return Oe.useEffect(()=>{const t=r=>{r.key==="Escape"&&e(null)};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[]),k.jsxs("section",{id:"work",className:"border-b border-hairline py-20 lg:py-28",children:[k.jsxs("div",{className:"mx-auto max-w-6xl px-6",children:[k.jsxs("div",{className:"flex flex-col justify-between gap-4 sm:flex-row sm:items-end",children:[k.jsxs("div",{children:[k.jsx("p",{className:"font-mono text-xs uppercase tracking-widest text-accent",children:"02 // Selected Works"}),k.jsx("h2",{className:"mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] sm:text-4xl",children:"Featured projects & case studies."})]}),k.jsx("p",{className:"max-w-sm text-sm text-[#9CA3AF]",children:"Click any card to inspect the problem, engineering approach, and technical stack."})]}),k.jsx("div",{className:"mt-12 grid gap-6 md:grid-cols-2",children:AE.map((t,r)=>k.jsxs(Ui.article,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0,margin:"-60px"},transition:{duration:.5,delay:r*.08},onClick:()=>e(t),role:"button",tabIndex:0,onKeyDown:o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),e(t))},className:"group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface/75 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-surfaceHover/85 focus:outline-none focus:ring-2 focus:ring-accent",children:[k.jsxs("div",{className:"relative mb-6 flex h-44 items-end justify-between overflow-hidden rounded-xl border border-hairline/80 p-5",style:{background:`linear-gradient(135deg, ${t.accentFrom}22 0%, ${t.accentTo}14 60%, #0A0C10 100%)`},children:[k.jsx("span",{className:"pointer-events-none absolute right-4 top-2 font-display text-6xl font-extrabold text-[#F3F4F6]/[0.07]","aria-hidden":"true",children:t.index}),k.jsxs("div",{className:"flex items-center gap-2",children:[k.jsx("span",{className:"rounded-full border border-[#F3F4F6]/15 bg-[#0A0C10]/70 px-3 py-1 font-mono text-[11px] text-[#E5E7EB] backdrop-blur-sm",children:t.category}),k.jsx("span",{className:`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${t.status==="Featured"?"bg-accent/15 text-accent":"bg-[#F3F4F6]/10 text-[#9CA3AF]"}`,children:t.status})]}),k.jsx("span",{className:"rounded-full border border-[#F3F4F6]/15 bg-[#0A0C10]/75 p-2 text-[#F3F4F6] transition-transform duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:text-accent",children:k.jsx(mE,{className:"h-4 w-4"})})]}),k.jsxs("div",{children:[k.jsxs("div",{className:"flex items-center justify-between gap-2",children:[k.jsx("h3",{className:"font-display text-xl font-bold text-[#F3F4F6] transition-colors group-hover:text-accent",children:t.title}),k.jsx("span",{className:"font-mono text-xs text-[#9CA3AF]",children:t.year})]}),k.jsx("p",{className:"mt-2.5 text-sm leading-relaxed text-[#9CA3AF]",children:t.summary})]}),k.jsx("div",{className:"mt-6 flex flex-wrap gap-2 border-t border-hairline/70 pt-4",children:t.stack.map(o=>k.jsx("span",{className:"rounded-md border border-hairline bg-[#0A0C10] px-2.5 py-1 font-mono text-[11px] text-[#D1D5DB]",children:o},o))})]},t.id))})]}),k.jsx(IE,{children:n&&k.jsx(Ui.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:()=>e(null),className:"fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm",role:"dialog","aria-modal":"true","aria-labelledby":"modal-project-title",children:k.jsxs(Ui.div,{initial:{opacity:0,scale:.96,y:12},animate:{opacity:1,scale:1,y:0},exit:{opacity:0,scale:.96,y:12},transition:{duration:.2},onClick:t=>t.stopPropagation(),className:"relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-hairline bg-[#10141C] p-6 shadow-2xl sm:p-8",children:[k.jsx("button",{type:"button",onClick:()=>e(null),"aria-label":"Close case study",className:"absolute right-5 top-5 rounded-full border border-hairline bg-surface p-2 text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]",children:k.jsx(Yx,{className:"h-4 w-4"})}),k.jsxs("div",{className:"flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent",children:[k.jsx(SE,{className:"h-3.5 w-3.5"}),k.jsxs("span",{children:[n.index," · ",n.category," · ",n.year]})]}),k.jsx("h3",{id:"modal-project-title",className:"mt-3 pr-8 font-display text-2xl font-bold text-[#F3F4F6] sm:text-3xl",children:n.title}),k.jsx("p",{className:"mt-3 text-sm leading-relaxed text-[#D1D5DB]",children:n.summary}),k.jsxs("div",{className:"mt-6 grid gap-4 sm:grid-cols-2",children:[k.jsxs("div",{className:"rounded-xl border border-hairline bg-[#0A0C10] p-4",children:[k.jsx("p",{className:"font-mono text-[11px] uppercase tracking-wider text-accent",children:"Problem"}),k.jsx("p",{className:"mt-2 text-sm leading-relaxed text-[#9CA3AF]",children:n.problem})]}),k.jsxs("div",{className:"rounded-xl border border-hairline bg-[#0A0C10] p-4",children:[k.jsx("p",{className:"font-mono text-[11px] uppercase tracking-wider text-accent",children:"Approach"}),k.jsx("p",{className:"mt-2 text-sm leading-relaxed text-[#9CA3AF]",children:n.approach})]})]}),k.jsxs("div",{className:"mt-6",children:[k.jsx("p",{className:"font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]",children:"Key Deliverables"}),k.jsx("ul",{className:"mt-2.5 space-y-2",children:n.highlights.map(t=>k.jsxs("li",{className:"flex items-start gap-2.5 text-sm text-[#D1D5DB]",children:[k.jsx("span",{className:"mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"}),k.jsx("span",{children:t})]},t))})]}),k.jsx("div",{className:"mt-6 flex flex-wrap gap-2 border-t border-hairline pt-5",children:n.stack.map(t=>k.jsx("span",{className:"rounded-md border border-hairline bg-[#0A0C10] px-3 py-1 font-mono text-xs text-[#D1D5DB]",children:t},t))}),(n.repoUrl||n.liveUrl)&&k.jsxs("div",{className:"mt-6 flex flex-wrap gap-3",children:[n.liveUrl&&k.jsxs("a",{href:n.liveUrl,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-2 rounded-full bg-[#F3F4F6] px-4 py-2 text-xs font-semibold text-[#0A0C10] hover:bg-accent",children:[k.jsx(_E,{className:"h-3.5 w-3.5"}),k.jsx("span",{children:"Live Demo"})]}),n.repoUrl&&k.jsxs("a",{href:n.repoUrl,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2 text-xs font-medium text-[#F3F4F6] hover:border-accent",children:[k.jsx(Zh,{className:"h-3.5 w-3.5"}),k.jsx("span",{children:"Source Code"})]})]})]})})})]})}function oR(){const[n,e]=Oe.useState("all"),t=n==="all"?E0:E0.filter(r=>r.category===n);return k.jsx("section",{id:"stack",className:"border-b border-hairline py-20 lg:py-28",children:k.jsxs("div",{className:"mx-auto max-w-6xl px-6",children:[k.jsxs("div",{className:"flex flex-col justify-between gap-6 lg:flex-row lg:items-end",children:[k.jsxs("div",{children:[k.jsx("p",{className:"font-mono text-xs uppercase tracking-widest text-accent",children:"03 // Technical Arsenal"}),k.jsx("h2",{className:"mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] sm:text-4xl",children:"Systems, cloud & full-stack toolkit."})]}),k.jsx("div",{className:"flex flex-wrap gap-2",role:"tablist","aria-label":"Filter skills by category",children:RE.map(r=>{const o=n===r.id;return k.jsx("button",{type:"button",role:"tab","aria-selected":o,onClick:()=>e(r.id),className:`rounded-full px-4 py-1.5 font-mono text-xs transition-all ${o?"bg-accent font-semibold text-[#0A0C10]":"border border-hairline bg-surface text-[#9CA3AF] hover:border-accent/40 hover:text-[#F3F4F6]"}`,children:r.label},r.id)})})]}),k.jsx(Ui.div,{layout:!0,className:"mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4",children:t.map(r=>k.jsxs(Ui.div,{layout:!0,initial:{opacity:0,scale:.96},animate:{opacity:1,scale:1},transition:{duration:.25},className:"flex items-center justify-between rounded-xl border border-hairline bg-surface/75 px-4 py-3.5 backdrop-blur-md transition-colors hover:border-accent/50 hover:bg-surfaceHover/85",children:[k.jsx("span",{className:"text-sm font-medium text-[#F3F4F6]",children:r.name}),k.jsx("span",{className:"rounded bg-[#0A0C10] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent",children:r.level})]},r.name))})]})})}function aR(){return k.jsx("section",{id:"journey",className:"border-b border-hairline py-20 lg:py-28",children:k.jsxs("div",{className:"mx-auto max-w-6xl px-6",children:[k.jsxs("div",{className:"max-w-2xl",children:[k.jsx("p",{className:"font-mono text-xs uppercase tracking-widest text-accent",children:"04 // Experience & Education"}),k.jsx("h2",{className:"mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] sm:text-4xl",children:"Academic foundation & industry journey."})]}),k.jsx("div",{className:"relative mt-12 border-l border-hairline pl-6 sm:pl-8",children:k.jsx("div",{className:"space-y-8",children:bE.map((n,e)=>k.jsxs(Ui.article,{initial:{opacity:0,x:-12},whileInView:{opacity:1,x:0},viewport:{once:!0,margin:"-60px"},transition:{duration:.45,delay:e*.06},className:`relative rounded-2xl border border-hairline bg-surface/75 backdrop-blur-md transition-colors hover:border-accent/40 ${n.compact?"p-5":"p-6 sm:p-7"}`,children:[k.jsx("span",{className:`absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-[#0A0C10] sm:-left-[39px] ${e===0?"bg-accent shadow-[0_0_10px_rgba(56,189,248,0.85)]":"bg-[#4B5563]"}`,"aria-hidden":"true"}),k.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[k.jsx("span",{className:"font-mono text-xs uppercase tracking-wider text-accent",children:n.period}),k.jsx("span",{className:"rounded-full border border-hairline bg-[#0A0C10] px-3 py-0.5 font-mono text-[11px] text-[#D1D5DB]",children:n.badge})]}),k.jsx("h3",{className:"mt-2 font-display text-xl font-bold text-[#F3F4F6]",children:n.title}),k.jsx("p",{className:"mt-0.5 text-sm font-medium text-[#D1D5DB]",children:n.organization}),k.jsx("p",{className:"mt-3 text-sm leading-relaxed text-[#9CA3AF]",children:n.description})]},n.title))})})]})})}function lR(){const[n,e]=Oe.useState(!1),[t,r]=Oe.useState(!1),o=async()=>{try{await navigator.clipboard.writeText(nn.email),e(!0),setTimeout(()=>e(!1),2200)}catch{e(!1)}},a=c=>{c.preventDefault(),r(!0),setTimeout(()=>r(!1),3500),c.target.reset()};return k.jsx("footer",{id:"contact",className:"bg-[#080A0D]/75 py-20 backdrop-blur-md lg:py-24",children:k.jsxs("div",{className:"mx-auto max-w-6xl px-6",children:[k.jsxs("div",{className:"grid gap-12 lg:grid-cols-12",children:[k.jsxs("div",{className:"lg:col-span-6",children:[k.jsx("p",{className:"font-mono text-xs uppercase tracking-widest text-accent",children:"05 // Connect"}),k.jsx("h2",{className:"mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] sm:text-4xl",children:"Let's build something reliable."}),k.jsx("p",{className:"mt-4 max-w-md text-sm leading-relaxed text-[#9CA3AF] sm:text-base",children:"Open to collaborating on full-stack web applications, Linux/cloud automation, and software engineering opportunities."}),k.jsxs("div",{className:"mt-8 flex flex-wrap items-center gap-3",children:[k.jsxs("button",{type:"button",onClick:o,className:"inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface px-4 py-2.5 text-sm text-[#F3F4F6] transition-colors hover:border-accent/60",children:[k.jsx(jx,{className:"h-4 w-4 text-accent"}),k.jsx("span",{className:"font-mono text-xs sm:text-sm",children:nn.email}),n?k.jsx(gE,{className:"h-4 w-4 text-emerald-400"}):k.jsx(xE,{className:"h-4 w-4 text-[#9CA3AF]"})]}),n&&k.jsx("span",{className:"font-mono text-xs text-emerald-400",children:"Copied to clipboard"})]}),k.jsxs("div",{className:"mt-6 flex flex-wrap items-center gap-3",children:[k.jsxs("a",{href:nn.githubUrl,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2 text-xs font-medium text-[#D1D5DB] transition-colors hover:border-accent/50 hover:text-accent",children:[k.jsx(Zh,{className:"h-3.5 w-3.5"}),k.jsx("span",{children:"GitHub"})]}),k.jsxs("a",{href:nn.linkedinUrl,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2 text-xs font-medium text-[#D1D5DB] transition-colors hover:border-accent/50 hover:text-accent",children:[k.jsx(Xx,{className:"h-3.5 w-3.5"}),k.jsx("span",{children:"LinkedIn"})]}),k.jsxs("span",{className:"inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2 font-mono text-xs text-[#9CA3AF]",children:[k.jsx(yE,{className:"h-3.5 w-3.5 text-accent"}),k.jsx("span",{children:nn.languages.join(" · ")})]})]})]}),k.jsx("div",{className:"lg:col-span-6",children:k.jsxs("form",{onSubmit:a,className:"rounded-2xl border border-hairline bg-surface/80 p-6 backdrop-blur-md sm:p-7",children:[k.jsxs("div",{className:"grid gap-4 sm:grid-cols-2",children:[k.jsxs("div",{children:[k.jsx("label",{htmlFor:"contact-name",className:"block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]",children:"Name"}),k.jsx("input",{id:"contact-name",type:"text",required:!0,placeholder:"Your name",className:"mt-1.5 w-full rounded-xl border border-hairline bg-[#0A0C10] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder-[#6B7280] focus:border-accent focus:outline-none"})]}),k.jsxs("div",{children:[k.jsx("label",{htmlFor:"contact-email",className:"block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]",children:"Email"}),k.jsx("input",{id:"contact-email",type:"email",required:!0,placeholder:"you@domain.com",className:"mt-1.5 w-full rounded-xl border border-hairline bg-[#0A0C10] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder-[#6B7280] focus:border-accent focus:outline-none"})]})]}),k.jsxs("div",{className:"mt-4",children:[k.jsx("label",{htmlFor:"contact-message",className:"block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]",children:"Message"}),k.jsx("textarea",{id:"contact-message",rows:4,required:!0,placeholder:"Tell me about the role, project, or collaboration...",className:"mt-1.5 w-full resize-none rounded-xl border border-hairline bg-[#0A0C10] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder-[#6B7280] focus:border-accent focus:outline-none"})]}),k.jsxs("div",{className:"mt-5 flex items-center justify-between gap-4",children:[k.jsxs("button",{type:"submit",className:"inline-flex items-center gap-2 rounded-full bg-[#F3F4F6] px-5 py-2.5 text-sm font-semibold text-[#0A0C10] transition-colors hover:bg-accent",children:[k.jsx(wE,{className:"h-4 w-4"}),k.jsx("span",{children:"Send Message"})]}),t&&k.jsx("span",{className:"font-mono text-xs text-emerald-400",children:"Message queued (connect Formspree/EmailJS to deliver live)"})]})]})})]}),k.jsxs("div",{className:"mt-16 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 text-xs text-[#6B7280] sm:flex-row sm:items-center",children:[k.jsxs("p",{children:["© ",new Date().getFullYear()," ",nn.fullName,". All rights reserved."]}),k.jsxs("p",{className:"font-mono",children:[nn.workAffiliation," · ",nn.location]})]})]})})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dp="187",cR=0,zv=1,uR=2,jc=1,dR=2,Fa=3,Ls=0,ei=1,mr=2,Ro=0,Va=1,Vv=2,Hv=3,Gv=4,fR=5,So=100,hR=101,pR=102,mR=103,gR=104,vR=200,xR=201,_R=202,yR=203,Ey=204,wy=205,SR=206,MR=207,ER=208,wR=209,TR=210,AR=211,RR=212,bR=213,CR=214,ah=0,lh=1,ch=2,$a=3,uh=4,dh=5,fh=6,hh=7,Ty=0,PR=1,LR=2,_r=0,Ay=1,Ry=2,by=3,Np=4,Cy=5,Py=6,Ly=7,Dy=300,Do=301,Za=302,vf=303,xf=304,ph=1e3,gr=1001,mh=1002,Pn=1003,DR=1004,xc=1005,Jn=1006,_f=1007,Qr=1008,li=1009,Ny=1010,Iy=1011,Qa=1012,Ip=1013,Ji=1014,qi=1015,er=1016,Fp=1017,Up=1018,No=1020,Fy=35902,Uy=35899,Oy=1021,ky=1022,Ki=1023,is=1026,Jr=1027,By=1028,Op=1029,Ds=1030,kp=1031,Bp=1033,Yc=33776,qc=33777,Kc=33778,$c=33779,gh=35840,vh=35841,xh=35842,_h=35843,yh=36196,Sh=37492,Mh=37496,Eh=37488,wh=37489,ou=37490,Th=37491,Ah=37808,Rh=37809,bh=37810,Ch=37811,Ph=37812,Lh=37813,Dh=37814,Nh=37815,Ih=37816,Fh=37817,Uh=37818,Oh=37819,kh=37820,Bh=37821,zh=36492,Vh=36494,Hh=36495,Gh=36283,Wh=36284,au=36285,Xh=36286,NR=3200,jh=0,IR=1,Zr="",Si="srgb",lu="srgb-linear",cu="linear",zt="srgb",yf=7680,FR=519,UR=512,OR=513,kR=514,zy=515,BR=516,zR=517,Vy=518,Hy=519,VR=35044,Wv="300 es",Fi=2e3,Ja=2001;function HR(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function uu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function GR(){const n=uu("canvas");return n.style.display="block",n}const Xv={};function jv(...n){const e="THREE."+n.shift();console.log(e,...n)}function Gy(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function lt(...n){n=Gy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ot(...n){n=Gy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Zc(...n){const e=n.join(" ");e in Xv||(Xv[e]=!0,lt(...n))}function WR(n,e,t){return new Promise(function(r,o){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:r()}}setTimeout(a,t)})}const XR={[ah]:ah,[ch]:fh,[uh]:uh,[$a]:dh,[lh]:lh,[fh]:ch,[hh]:hh,[dh]:$a};class Fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const a=o.indexOf(t);a!==-1&&o.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let a=0,c=o.length;a<c;a++)o[a].call(this,e);e.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yv=1234567;const Ha=Math.PI/180,el=180/Math.PI;function ko(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[r&255]+On[r>>8&255]+On[r>>16&255]+On[r>>24&255]).toLowerCase()}function Et(n,e,t){return Math.max(e,Math.min(t,n))}function zp(n,e){return(n%e+e)%e}function jR(n,e,t,r,o){return r+(n-e)*(o-r)/(t-e)}function YR(n,e,t){return n!==e?(t-n)/(e-n):0}function Ga(n,e,t){return(1-t)*n+t*e}function qR(n,e,t,r){return Ga(n,e,1-Math.exp(-t*r))}function KR(n,e=1){return e-Math.abs(zp(n,e*2)-e)}function $R(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ZR(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function QR(n,e){return n+Math.floor(Math.random()*(e-n+1))}function JR(n,e){return n+Math.random()*(e-n)}function eb(n){return n*(.5-Math.random())}function tb(n){n!==void 0&&(Yv=n);let e=Yv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function nb(n){return n*Ha}function ib(n){return n*el}function rb(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function sb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ob(n,e,t,r,o){const a=Math.cos,c=Math.sin,d=a(t/2),f=c(t/2),h=a((e+r)/2),m=c((e+r)/2),v=a((e-r)/2),g=c((e-r)/2),_=a((r-e)/2),M=c((r-e)/2);switch(o){case"XYX":n.set(d*m,f*v,f*g,d*h);break;case"YZY":n.set(f*g,d*m,f*v,d*h);break;case"ZXZ":n.set(f*v,f*g,d*m,d*h);break;case"XZX":n.set(d*m,f*M,f*_,d*h);break;case"YXY":n.set(f*_,d*m,f*M,d*h);break;case"ZYZ":n.set(f*M,f*_,d*m,d*h);break;default:lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Vp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xy(n,e){if(e.constructor===Float32Array)return n;const t=Vp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function jy(n,e){if(e.constructor===Float32Array)return n;const t=Vp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const cr={DEG2RAD:Ha,RAD2DEG:el,generateUUID:ko,clamp:Et,euclideanModulo:zp,mapLinear:jR,inverseLerp:YR,lerp:Ga,damp:qR,pingpong:KR,smoothstep:$R,smootherstep:ZR,randInt:QR,randFloat:JR,randFloatSpread:eb,seededRandom:tb,degToRad:nb,radToDeg:ib,isPowerOfTwo:rb,ceilPowerOfTwo:sb,floorPowerOfTwo:Wy,setQuaternionFromProperEuler:ob,normalize:jy,denormalize:Xy},Yp=class Yp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Et(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Et(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),a=this.x-e.x,c=this.y-e.y;return this.x=a*r-c*o+e.x,this.y=a*o+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yp.prototype.isVector2=!0;let Pt=Yp;class Bo{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,a,c,d){let f=r[o+0],h=r[o+1],m=r[o+2],v=r[o+3],g=a[c+0],_=a[c+1],M=a[c+2],w=a[c+3];if(v!==w||f!==g||h!==_||m!==M){let y=f*g+h*_+m*M+v*w;y<0&&(g=-g,_=-_,M=-M,w=-w,y=-y);let S=1-d;if(y<.9995){const R=Math.acos(y),D=Math.sin(R);S=Math.sin(S*R)/D,d=Math.sin(d*R)/D,f=f*S+g*d,h=h*S+_*d,m=m*S+M*d,v=v*S+w*d}else{f=f*S+g*d,h=h*S+_*d,m=m*S+M*d,v=v*S+w*d;const R=1/Math.sqrt(f*f+h*h+m*m+v*v);f*=R,h*=R,m*=R,v*=R}}e[t]=f,e[t+1]=h,e[t+2]=m,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,o,a,c){const d=r[o],f=r[o+1],h=r[o+2],m=r[o+3],v=a[c],g=a[c+1],_=a[c+2],M=a[c+3];return e[t]=d*M+m*v+f*_-h*g,e[t+1]=f*M+m*g+h*v-d*_,e[t+2]=h*M+m*_+d*g-f*v,e[t+3]=m*M-d*v-f*g-h*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,a=e._z,c=e._order,d=Math.cos,f=Math.sin,h=d(r/2),m=d(o/2),v=d(a/2),g=f(r/2),_=f(o/2),M=f(a/2);switch(c){case"XYZ":this._x=g*m*v+h*_*M,this._y=h*_*v-g*m*M,this._z=h*m*M+g*_*v,this._w=h*m*v-g*_*M;break;case"YXZ":this._x=g*m*v+h*_*M,this._y=h*_*v-g*m*M,this._z=h*m*M-g*_*v,this._w=h*m*v+g*_*M;break;case"ZXY":this._x=g*m*v-h*_*M,this._y=h*_*v+g*m*M,this._z=h*m*M+g*_*v,this._w=h*m*v-g*_*M;break;case"ZYX":this._x=g*m*v-h*_*M,this._y=h*_*v+g*m*M,this._z=h*m*M-g*_*v,this._w=h*m*v+g*_*M;break;case"YZX":this._x=g*m*v+h*_*M,this._y=h*_*v+g*m*M,this._z=h*m*M-g*_*v,this._w=h*m*v-g*_*M;break;case"XZY":this._x=g*m*v-h*_*M,this._y=h*_*v-g*m*M,this._z=h*m*M+g*_*v,this._w=h*m*v+g*_*M;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],a=t[8],c=t[1],d=t[5],f=t[9],h=t[2],m=t[6],v=t[10],g=r+d+v;if(g>0){const _=.5/Math.sqrt(g+1);this._w=.25/_,this._x=(m-f)*_,this._y=(a-h)*_,this._z=(c-o)*_}else if(r>d&&r>v){const _=2*Math.sqrt(1+r-d-v);this._w=(m-f)/_,this._x=.25*_,this._y=(o+c)/_,this._z=(a+h)/_}else if(d>v){const _=2*Math.sqrt(1+d-r-v);this._w=(a-h)/_,this._x=(o+c)/_,this._y=.25*_,this._z=(f+m)/_}else{const _=2*Math.sqrt(1+v-r-d);this._w=(c-o)/_,this._x=(a+h)/_,this._y=(f+m)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,a=e._z,c=e._w,d=t._x,f=t._y,h=t._z,m=t._w;return this._x=r*m+c*d+o*h-a*f,this._y=o*m+c*f+a*d-r*h,this._z=a*m+c*h+r*f-o*d,this._w=c*m-r*d-o*f-a*h,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,a=e._z,c=e._w,d=this.dot(e);d<0&&(r=-r,o=-o,a=-a,c=-c,d=-d);let f=1-t;if(d<.9995){const h=Math.acos(d),m=Math.sin(h);f=Math.sin(f*h)/m,t=Math.sin(t*h)/m,this._x=this._x*f+r*t,this._y=this._y*f+o*t,this._z=this._z*f+a*t,this._w=this._w*f+c*t,this._onChangeCallback()}else this._x=this._x*f+r*t,this._y=this._y*f+o*t,this._z=this._z*f+a*t,this._w=this._w*f+c*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const qp=class qp{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qv.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6]*o,this.y=a[1]*t+a[4]*r+a[7]*o,this.z=a[2]*t+a[5]*r+a[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,a=e.elements,c=1/(a[3]*t+a[7]*r+a[11]*o+a[15]);return this.x=(a[0]*t+a[4]*r+a[8]*o+a[12])*c,this.y=(a[1]*t+a[5]*r+a[9]*o+a[13])*c,this.z=(a[2]*t+a[6]*r+a[10]*o+a[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,a=e.x,c=e.y,d=e.z,f=e.w,h=2*(c*o-d*r),m=2*(d*t-a*o),v=2*(a*r-c*t);return this.x=t+f*h+c*v-d*m,this.y=r+f*m+d*h-a*v,this.z=o+f*v+a*m-c*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*o,this.y=a[1]*t+a[5]*r+a[9]*o,this.z=a[2]*t+a[6]*r+a[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Et(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,a=e.z,c=t.x,d=t.y,f=t.z;return this.x=o*f-a*d,this.y=a*c-r*f,this.z=r*d-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Sf.copy(this).projectOnVector(e),this.sub(Sf)}reflect(e){return this.sub(Sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Et(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qp.prototype.isVector3=!0;let ae=qp;const Sf=new ae,qv=new Bo,Kp=class Kp{constructor(e,t,r,o,a,c,d,f,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,a,c,d,f,h)}set(e,t,r,o,a,c,d,f,h){const m=this.elements;return m[0]=e,m[1]=o,m[2]=d,m[3]=t,m[4]=a,m[5]=f,m[6]=r,m[7]=c,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,a=this.elements,c=r[0],d=r[3],f=r[6],h=r[1],m=r[4],v=r[7],g=r[2],_=r[5],M=r[8],w=o[0],y=o[3],S=o[6],R=o[1],D=o[4],C=o[7],L=o[2],N=o[5],E=o[8];return a[0]=c*w+d*R+f*L,a[3]=c*y+d*D+f*N,a[6]=c*S+d*C+f*E,a[1]=h*w+m*R+v*L,a[4]=h*y+m*D+v*N,a[7]=h*S+m*C+v*E,a[2]=g*w+_*R+M*L,a[5]=g*y+_*D+M*N,a[8]=g*S+_*C+M*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],c=e[4],d=e[5],f=e[6],h=e[7],m=e[8];return t*c*m-t*d*h-r*a*m+r*d*f+o*a*h-o*c*f}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],c=e[4],d=e[5],f=e[6],h=e[7],m=e[8],v=m*c-d*h,g=d*f-m*a,_=h*a-c*f,M=t*v+r*g+o*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=v*w,e[1]=(o*h-m*r)*w,e[2]=(d*r-o*c)*w,e[3]=g*w,e[4]=(m*t-o*f)*w,e[5]=(o*a-d*t)*w,e[6]=_*w,e[7]=(r*f-h*t)*w,e[8]=(c*t-r*a)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,a,c,d){const f=Math.cos(a),h=Math.sin(a);return this.set(r*f,r*h,-r*(f*c+h*d)+c+e,-o*h,o*f,-o*(-h*c+f*d)+d+t,0,0,1),this}scale(e,t){return Zc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mf.makeScale(e,t)),this}rotate(e){return Zc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mf.makeRotation(-e)),this}translate(e,t){return Zc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kp.prototype.isMatrix3=!0;let dt=Kp;const Mf=new dt,Kv=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$v=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ab(){const n={enabled:!0,workingColorSpace:lu,spaces:{},convert:function(o,a,c){return this.enabled===!1||a===c||!a||!c||(this.spaces[a].transfer===zt&&(o.r=yr(o.r),o.g=yr(o.g),o.b=yr(o.b)),this.spaces[a].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[a].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===zt&&(o.r=bo(o.r),o.g=bo(o.g),o.b=bo(o.b))),o},workingToColorSpace:function(o,a){return this.convert(o,this.workingColorSpace,a)},colorSpaceToWorking:function(o,a){return this.convert(o,a,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Zr?cu:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,a=this.workingColorSpace){return o.fromArray(this.spaces[a].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,a,c){return o.copy(this.spaces[c].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return n.define({[lu]:{primaries:e,whitePoint:r,transfer:cu,toXYZ:Kv,fromXYZ:$v,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:e,whitePoint:r,transfer:zt,toXYZ:Kv,fromXYZ:$v,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}}),n}const Rt=ab();function yr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function bo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let lo;class lb{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{lo===void 0&&(lo=uu("canvas")),lo.width=e.width,lo.height=e.height;const o=lo.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=lo}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=uu("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),a=o.data;for(let c=0;c<a.length;c++)a[c]=yr(a[c]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(yr(t[r]/255)*255):t[r]=yr(t[r]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cb=0;class Hp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cb++}),this.uuid=ko(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let c=0,d=o.length;c<d;c++)o[c].isDataTexture?a.push(Ef(o[c].image)):a.push(Ef(o[c]))}else a=Ef(o);r.url=a}return t||(e.images[this.uuid]=r),r}}function Ef(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lb.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}let ub=0;const wf=new ae;class Vn extends Fs{constructor(e=Vn.DEFAULT_IMAGE,t=Vn.DEFAULT_MAPPING,r=gr,o=gr,a=Jn,c=Qr,d=Ki,f=li,h=Vn.DEFAULT_ANISOTROPY,m=Zr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ub++}),this.uuid=ko(),this.name="",this.source=new Hp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=a,this.minFilter=c,this.anisotropy=h,this.format=d,this.internalFormat=null,this.type=f,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wf).x}get height(){return this.source.getSize(wf).y}get depth(){return this.source.getSize(wf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ph:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case mh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ph:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case mh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Dy;Vn.DEFAULT_ANISOTROPY=1;const $p=class $p{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,a=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o+c[12]*a,this.y=c[1]*t+c[5]*r+c[9]*o+c[13]*a,this.z=c[2]*t+c[6]*r+c[10]*o+c[14]*a,this.w=c[3]*t+c[7]*r+c[11]*o+c[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,a;const f=e.elements,h=f[0],m=f[4],v=f[8],g=f[1],_=f[5],M=f[9],w=f[2],y=f[6],S=f[10];if(Math.abs(m-g)<.01&&Math.abs(v-w)<.01&&Math.abs(M-y)<.01){if(Math.abs(m+g)<.1&&Math.abs(v+w)<.1&&Math.abs(M+y)<.1&&Math.abs(h+_+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(h+1)/2,C=(_+1)/2,L=(S+1)/2,N=(m+g)/4,E=(v+w)/4,P=(M+y)/4;return D>C&&D>L?D<.01?(r=0,o=.707106781,a=.707106781):(r=Math.sqrt(D),o=N/r,a=E/r):C>L?C<.01?(r=.707106781,o=0,a=.707106781):(o=Math.sqrt(C),r=N/o,a=P/o):L<.01?(r=.707106781,o=.707106781,a=0):(a=Math.sqrt(L),r=E/a,o=P/a),this.set(r,o,a,t),this}let R=Math.sqrt((y-M)*(y-M)+(v-w)*(v-w)+(g-m)*(g-m));return Math.abs(R)<.001&&(R=1),this.x=(y-M)/R,this.y=(v-w)/R,this.z=(g-m)/R,this.w=Math.acos((h+_+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Et(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$p.prototype.isVector4=!0;let sn=$p;class db extends Fs{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];const o=r.count;for(let a=0;a<o;a++)this.textures[a]=new Vn({width:e,height:t,depth:r.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Hp(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends db{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Yy extends Vn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fb extends Vn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const fu=class fu{constructor(e,t,r,o,a,c,d,f,h,m,v,g,_,M,w,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,a,c,d,f,h,m,v,g,_,M,w,y)}set(e,t,r,o,a,c,d,f,h,m,v,g,_,M,w,y){const S=this.elements;return S[0]=e,S[4]=t,S[8]=r,S[12]=o,S[1]=a,S[5]=c,S[9]=d,S[13]=f,S[2]=h,S[6]=m,S[10]=v,S[14]=g,S[3]=_,S[7]=M,S[11]=w,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fu().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/co.setFromMatrixColumn(e,0).length(),a=1/co.setFromMatrixColumn(e,1).length(),c=1/co.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*a,t[5]=r[5]*a,t[6]=r[6]*a,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,a=e.z,c=Math.cos(r),d=Math.sin(r),f=Math.cos(o),h=Math.sin(o),m=Math.cos(a),v=Math.sin(a);if(e.order==="XYZ"){const g=c*m,_=c*v,M=d*m,w=d*v;t[0]=f*m,t[4]=-f*v,t[8]=h,t[1]=_+M*h,t[5]=g-w*h,t[9]=-d*f,t[2]=w-g*h,t[6]=M+_*h,t[10]=c*f}else if(e.order==="YXZ"){const g=f*m,_=f*v,M=h*m,w=h*v;t[0]=g+w*d,t[4]=M*d-_,t[8]=c*h,t[1]=c*v,t[5]=c*m,t[9]=-d,t[2]=_*d-M,t[6]=w+g*d,t[10]=c*f}else if(e.order==="ZXY"){const g=f*m,_=f*v,M=h*m,w=h*v;t[0]=g-w*d,t[4]=-c*v,t[8]=M+_*d,t[1]=_+M*d,t[5]=c*m,t[9]=w-g*d,t[2]=-c*h,t[6]=d,t[10]=c*f}else if(e.order==="ZYX"){const g=c*m,_=c*v,M=d*m,w=d*v;t[0]=f*m,t[4]=M*h-_,t[8]=g*h+w,t[1]=f*v,t[5]=w*h+g,t[9]=_*h-M,t[2]=-h,t[6]=d*f,t[10]=c*f}else if(e.order==="YZX"){const g=c*f,_=c*h,M=d*f,w=d*h;t[0]=f*m,t[4]=w-g*v,t[8]=M*v+_,t[1]=v,t[5]=c*m,t[9]=-d*m,t[2]=-h*m,t[6]=_*v+M,t[10]=g-w*v}else if(e.order==="XZY"){const g=c*f,_=c*h,M=d*f,w=d*h;t[0]=f*m,t[4]=-v,t[8]=h*m,t[1]=g*v+w,t[5]=c*m,t[9]=_*v-M,t[2]=M*v-_,t[6]=d*m,t[10]=w*v+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hb,e,pb)}lookAt(e,t,r){const o=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Hr.crossVectors(r,oi),Hr.lengthSq()===0&&(Math.abs(r.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Hr.crossVectors(r,oi)),Hr.normalize(),_c.crossVectors(oi,Hr),o[0]=Hr.x,o[4]=_c.x,o[8]=oi.x,o[1]=Hr.y,o[5]=_c.y,o[9]=oi.y,o[2]=Hr.z,o[6]=_c.z,o[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,a=this.elements,c=r[0],d=r[4],f=r[8],h=r[12],m=r[1],v=r[5],g=r[9],_=r[13],M=r[2],w=r[6],y=r[10],S=r[14],R=r[3],D=r[7],C=r[11],L=r[15],N=o[0],E=o[4],P=o[8],q=o[12],B=o[1],W=o[5],ie=o[9],ce=o[13],V=o[2],oe=o[6],de=o[10],X=o[14],$=o[3],Y=o[7],K=o[11],F=o[15];return a[0]=c*N+d*B+f*V+h*$,a[4]=c*E+d*W+f*oe+h*Y,a[8]=c*P+d*ie+f*de+h*K,a[12]=c*q+d*ce+f*X+h*F,a[1]=m*N+v*B+g*V+_*$,a[5]=m*E+v*W+g*oe+_*Y,a[9]=m*P+v*ie+g*de+_*K,a[13]=m*q+v*ce+g*X+_*F,a[2]=M*N+w*B+y*V+S*$,a[6]=M*E+w*W+y*oe+S*Y,a[10]=M*P+w*ie+y*de+S*K,a[14]=M*q+w*ce+y*X+S*F,a[3]=R*N+D*B+C*V+L*$,a[7]=R*E+D*W+C*oe+L*Y,a[11]=R*P+D*ie+C*de+L*K,a[15]=R*q+D*ce+C*X+L*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],a=e[12],c=e[1],d=e[5],f=e[9],h=e[13],m=e[2],v=e[6],g=e[10],_=e[14],M=e[3],w=e[7],y=e[11],S=e[15],R=f*_-h*g,D=d*_-h*v,C=d*g-f*v,L=c*_-h*m,N=c*g-f*m,E=c*v-d*m;return t*(w*R-y*D+S*C)-r*(M*R-y*L+S*N)+o*(M*D-w*L+S*E)-a*(M*C-w*N+y*E)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],a=e[1],c=e[5],d=e[9],f=e[2],h=e[6],m=e[10];return t*(c*m-d*h)-r*(a*m-d*f)+o*(a*h-c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],c=e[4],d=e[5],f=e[6],h=e[7],m=e[8],v=e[9],g=e[10],_=e[11],M=e[12],w=e[13],y=e[14],S=e[15],R=t*d-r*c,D=t*f-o*c,C=t*h-a*c,L=r*f-o*d,N=r*h-a*d,E=o*h-a*f,P=m*w-v*M,q=m*y-g*M,B=m*S-_*M,W=v*y-g*w,ie=v*S-_*w,ce=g*S-_*y,V=R*ce-D*ie+C*W+L*B-N*q+E*P;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const oe=1/V;return e[0]=(d*ce-f*ie+h*W)*oe,e[1]=(o*ie-r*ce-a*W)*oe,e[2]=(w*E-y*N+S*L)*oe,e[3]=(g*N-v*E-_*L)*oe,e[4]=(f*B-c*ce-h*q)*oe,e[5]=(t*ce-o*B+a*q)*oe,e[6]=(y*C-M*E-S*D)*oe,e[7]=(m*E-g*C+_*D)*oe,e[8]=(c*ie-d*B+h*P)*oe,e[9]=(r*B-t*ie-a*P)*oe,e[10]=(M*N-w*C+S*R)*oe,e[11]=(v*C-m*N-_*R)*oe,e[12]=(d*q-c*W-f*P)*oe,e[13]=(t*W-r*q+o*P)*oe,e[14]=(w*D-M*L-y*R)*oe,e[15]=(m*L-v*D+g*R)*oe,this}scale(e){const t=this.elements,r=e.x,o=e.y,a=e.z;return t[0]*=r,t[4]*=o,t[8]*=a,t[1]*=r,t[5]*=o,t[9]*=a,t[2]*=r,t[6]*=o,t[10]*=a,t[3]*=r,t[7]*=o,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),a=1-r,c=e.x,d=e.y,f=e.z,h=a*c,m=a*d;return this.set(h*c+r,h*d-o*f,h*f+o*d,0,h*d+o*f,m*d+r,m*f-o*c,0,h*f-o*d,m*f+o*c,a*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,a,c){return this.set(1,r,a,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,a=t._x,c=t._y,d=t._z,f=t._w,h=a+a,m=c+c,v=d+d,g=a*h,_=a*m,M=a*v,w=c*m,y=c*v,S=d*v,R=f*h,D=f*m,C=f*v,L=r.x,N=r.y,E=r.z;return o[0]=(1-(w+S))*L,o[1]=(_+C)*L,o[2]=(M-D)*L,o[3]=0,o[4]=(_-C)*N,o[5]=(1-(g+S))*N,o[6]=(y+R)*N,o[7]=0,o[8]=(M+D)*E,o[9]=(y-R)*E,o[10]=(1-(g+w))*E,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const a=this.determinantAffine();if(a===0)return r.set(1,1,1),t.identity(),this;let c=co.set(o[0],o[1],o[2]).length();const d=co.set(o[4],o[5],o[6]).length(),f=co.set(o[8],o[9],o[10]).length();a<0&&(c=-c),Pi.copy(this);const h=1/c,m=1/d,v=1/f;return Pi.elements[0]*=h,Pi.elements[1]*=h,Pi.elements[2]*=h,Pi.elements[4]*=m,Pi.elements[5]*=m,Pi.elements[6]*=m,Pi.elements[8]*=v,Pi.elements[9]*=v,Pi.elements[10]*=v,t.setFromRotationMatrix(Pi),r.x=c,r.y=d,r.z=f,this}makePerspective(e,t,r,o,a,c,d=Fi,f=!1){const h=this.elements,m=2*a/(t-e),v=2*a/(r-o),g=(t+e)/(t-e),_=(r+o)/(r-o);let M,w;if(f)M=a/(c-a),w=c*a/(c-a);else if(d===Fi)M=-(c+a)/(c-a),w=-2*c*a/(c-a);else if(d===Ja)M=-c/(c-a),w=-c*a/(c-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=m,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=v,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,a,c,d=Fi,f=!1){const h=this.elements,m=2/(t-e),v=2/(r-o),g=-(t+e)/(t-e),_=-(r+o)/(r-o);let M,w;if(f)M=1/(c-a),w=c/(c-a);else if(d===Fi)M=-2/(c-a),w=-(c+a)/(c-a);else if(d===Ja)M=-1/(c-a),w=-a/(c-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=m,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=v,h[9]=0,h[13]=_,h[2]=0,h[6]=0,h[10]=M,h[14]=w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};fu.prototype.isMatrix4=!0;let Qt=fu;const co=new ae,Pi=new Qt,hb=new ae(0,0,0),pb=new ae(1,1,1),Hr=new ae,_c=new ae,oi=new ae,Zv=new Qt,Qv=new Bo;class rs{constructor(e=0,t=0,r=0,o=rs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,a=o[0],c=o[4],d=o[8],f=o[1],h=o[5],m=o[9],v=o[2],g=o[6],_=o[10];switch(t){case"XYZ":this._y=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,_),this._z=Math.atan2(-c,a)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(d,_),this._z=Math.atan2(f,h)):(this._y=Math.atan2(-v,a),this._z=0);break;case"ZXY":this._x=Math.asin(Et(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-v,_),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(f,a));break;case"ZYX":this._y=Math.asin(-Et(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(g,_),this._z=Math.atan2(f,a)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-v,a)):(this._x=0,this._y=Math.atan2(d,_));break;case"XZY":this._z=Math.asin(-Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(d,a)):(this._x=Math.atan2(-m,_),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Zv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zv,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qv.setFromEuler(this),this.setFromQuaternion(Qv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rs.DEFAULT_ORDER="XYZ";class qy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mb=0;const Jv=new ae,uo=new Bo,ur=new Qt,yc=new ae,Ta=new ae,gb=new ae,vb=new Bo,ex=new ae(1,0,0),tx=new ae(0,1,0),nx=new ae(0,0,1),ix={type:"added"},xb={type:"removed"},fo={type:"childadded",child:null},Tf={type:"childremoved",child:null};class Ln extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mb++}),this.uuid=ko(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const e=new ae,t=new rs,r=new Bo,o=new ae(1,1,1);function a(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(a),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Qt},normalMatrix:{value:new dt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=Ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.multiply(uo),this}rotateOnWorldAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.premultiply(uo),this}rotateX(e){return this.rotateOnAxis(ex,e)}rotateY(e){return this.rotateOnAxis(tx,e)}rotateZ(e){return this.rotateOnAxis(nx,e)}translateOnAxis(e,t){return Jv.copy(e).applyQuaternion(this.quaternion),this.position.add(Jv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ex,e)}translateY(e){return this.translateOnAxis(tx,e)}translateZ(e){return this.translateOnAxis(nx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ur.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?yc.copy(e):yc.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ur.lookAt(Ta,yc,this.up):ur.lookAt(yc,Ta,this.up),this.quaternion.setFromRotationMatrix(ur),o&&(ur.extractRotation(o.matrixWorld),uo.setFromRotationMatrix(ur),this.quaternion.premultiply(uo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ix),fo.child=e,this.dispatchEvent(fo),fo.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xb),Tf.child=e,this.dispatchEvent(Tf),Tf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ur.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ur.multiply(e.parent.matrixWorld)),e.applyMatrix4(ur),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ix),fo.child=e,this.dispatchEvent(fo),fo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,gb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,vb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*r-a[8]*o,a[13]+=r-a[1]*t-a[5]*r-a[9]*o,a[14]+=o-a[2]*t-a[6]*r-a[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const a=this.children;for(let c=0,d=a.length;c<d;c++)a[c].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function a(d,f){return d[f.uuid]===void 0&&(d[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const f=d.shapes;if(Array.isArray(f))for(let h=0,m=f.length;h<m;h++){const v=f[h];a(e.shapes,v)}else a(e.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let f=0,h=this.material.length;f<h;f++)d.push(a(e.materials,this.material[f]));o.material=d}else o.material=a(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const f=this.animations[d];o.animations.push(a(e.animations,f))}}if(t){const d=c(e.geometries),f=c(e.materials),h=c(e.textures),m=c(e.images),v=c(e.shapes),g=c(e.skeletons),_=c(e.animations),M=c(e.nodes);d.length>0&&(r.geometries=d),f.length>0&&(r.materials=f),h.length>0&&(r.textures=h),m.length>0&&(r.images=m),v.length>0&&(r.shapes=v),g.length>0&&(r.skeletons=g),_.length>0&&(r.animations=_),M.length>0&&(r.nodes=M)}return r.object=o,r;function c(d){const f=[];for(const h in d){const m=d[h];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ln.DEFAULT_UP=new ae(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Cs extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _b={type:"move"};class Af{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,a=null,c=null;const d=this._targetRay,f=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){c=!0;for(const w of e.hand.values()){const y=t.getJointPose(w,r),S=this._getHandJoint(h,w);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const m=h.joints["index-finger-tip"],v=h.joints["thumb-tip"],g=m.position.distanceTo(v.position),_=.02,M=.005;h.inputState.pinching&&g>_+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=_-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(f.matrix.fromArray(a.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,a.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(a.linearVelocity)):f.hasLinearVelocity=!1,a.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(a.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&a!==null&&(o=a),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(_b)))}return d!==null&&(d.visible=o!==null),f!==null&&(f.visible=a!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Cs;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Ky={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gr={h:0,s:0,l:0},Sc={h:0,s:0,l:0};function Rf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class bt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Rt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=Rt.workingColorSpace){if(e=zp(e,1),t=Et(t,0,1),r=Et(r,0,1),t===0)this.r=this.g=this.b=r;else{const a=r<=.5?r*(1+t):r+t-r*t,c=2*r-a;this.r=Rf(c,a,e+1/3),this.g=Rf(c,a,e),this.b=Rf(c,a,e-1/3)}return Rt.colorSpaceToWorking(this,o),this}setStyle(e,t=Si){function r(a){a!==void 0&&parseFloat(a)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const c=o[1],d=o[2];switch(c){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=o[1],c=a.length;if(c===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(a,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Si){const r=Ky[e.toLowerCase()];return r!==void 0?this.setHex(r,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}copyLinearToSRGB(e){return this.r=bo(e.r),this.g=bo(e.g),this.b=bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Si){return Rt.workingToColorSpace(kn.copy(this),e),Math.round(Et(kn.r*255,0,255))*65536+Math.round(Et(kn.g*255,0,255))*256+Math.round(Et(kn.b*255,0,255))}getHexString(e=Si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(kn.copy(this),t);const r=kn.r,o=kn.g,a=kn.b,c=Math.max(r,o,a),d=Math.min(r,o,a);let f,h;const m=(d+c)/2;if(d===c)f=0,h=0;else{const v=c-d;switch(h=m<=.5?v/(c+d):v/(2-c-d),c){case r:f=(o-a)/v+(o<a?6:0);break;case o:f=(a-r)/v+2;break;case a:f=(r-o)/v+4;break}f/=6}return e.h=f,e.s=h,e.l=m,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=Si){Rt.workingToColorSpace(kn.copy(this),e);const t=kn.r,r=kn.g,o=kn.b;return e!==Si?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Gr),this.setHSL(Gr.h+e,Gr.s+t,Gr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Gr),e.getHSL(Sc);const r=Ga(Gr.h,Sc.h,t),o=Ga(Gr.s,Sc.s,t),a=Ga(Gr.l,Sc.l,t);return this.setHSL(r,o,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*o,this.g=a[1]*t+a[4]*r+a[7]*o,this.b=a[2]*t+a[5]*r+a[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new bt;bt.NAMES=Ky;class Gp{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(e),this.density=t}clone(){return new Gp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class yb extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Li=new ae,dr=new ae,bf=new ae,fr=new ae,ho=new ae,po=new ae,rx=new ae,Cf=new ae,Pf=new ae,Lf=new ae,Df=new sn,Nf=new sn,If=new sn;class Ii{constructor(e=new ae,t=new ae,r=new ae){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Li.subVectors(e,t),o.cross(Li);const a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(e,t,r,o,a){Li.subVectors(o,t),dr.subVectors(r,t),bf.subVectors(e,t);const c=Li.dot(Li),d=Li.dot(dr),f=Li.dot(bf),h=dr.dot(dr),m=dr.dot(bf),v=c*h-d*d;if(v===0)return a.set(0,0,0),null;const g=1/v,_=(h*f-d*m)*g,M=(c*m-d*f)*g;return a.set(1-_-M,M,_)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,t,r,o,a,c,d,f){return this.getBarycoord(e,t,r,o,fr)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(a,fr.x),f.addScaledVector(c,fr.y),f.addScaledVector(d,fr.z),f)}static getInterpolatedAttribute(e,t,r,o,a,c){return Df.setScalar(0),Nf.setScalar(0),If.setScalar(0),Df.fromBufferAttribute(e,t),Nf.fromBufferAttribute(e,r),If.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(Df,a.x),c.addScaledVector(Nf,a.y),c.addScaledVector(If,a.z),c}static isFrontFacing(e,t,r,o){return Li.subVectors(r,t),dr.subVectors(e,t),Li.cross(dr).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Li.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,a){return Ii.getInterpolation(e,this.a,this.b,this.c,t,r,o,a)}containsPoint(e){return Ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,a=this.c;let c,d;ho.subVectors(o,r),po.subVectors(a,r),Cf.subVectors(e,r);const f=ho.dot(Cf),h=po.dot(Cf);if(f<=0&&h<=0)return t.copy(r);Pf.subVectors(e,o);const m=ho.dot(Pf),v=po.dot(Pf);if(m>=0&&v<=m)return t.copy(o);const g=f*v-m*h;if(g<=0&&f>=0&&m<=0&&f-m>0)return c=f/(f-m),t.copy(r).addScaledVector(ho,c);Lf.subVectors(e,a);const _=ho.dot(Lf),M=po.dot(Lf);if(M>=0&&_<=M)return t.copy(a);const w=_*h-f*M;if(w<=0&&h>=0&&M<=0)return d=h/(h-M),t.copy(r).addScaledVector(po,d);const y=m*M-_*v;if(y<=0&&v-m>=0&&_-M>=0)return rx.subVectors(a,o),d=(v-m)/(v-m+(_-M)),t.copy(o).addScaledVector(rx,d);const S=1/(y+w+g);return c=w*S,d=g*S,t.copy(r).addScaledVector(ho,c).addScaledVector(po,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ol{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let c=0,d=a.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,Di):Di.fromBufferAttribute(a,c),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Mc.copy(r.boundingBox)),Mc.applyMatrix4(e.matrixWorld),this.union(Mc)}const o=e.children;for(let a=0,c=o.length;a<c;a++)this.expandByObject(o[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Aa),Ec.subVectors(this.max,Aa),mo.subVectors(e.a,Aa),go.subVectors(e.b,Aa),vo.subVectors(e.c,Aa),Wr.subVectors(go,mo),Xr.subVectors(vo,go),Ss.subVectors(mo,vo);let t=[0,-Wr.z,Wr.y,0,-Xr.z,Xr.y,0,-Ss.z,Ss.y,Wr.z,0,-Wr.x,Xr.z,0,-Xr.x,Ss.z,0,-Ss.x,-Wr.y,Wr.x,0,-Xr.y,Xr.x,0,-Ss.y,Ss.x,0];return!Ff(t,mo,go,vo,Ec)||(t=[1,0,0,0,1,0,0,0,1],!Ff(t,mo,go,vo,Ec))?!1:(wc.crossVectors(Wr,Xr),t=[wc.x,wc.y,wc.z],Ff(t,mo,go,vo,Ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hr=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],Di=new ae,Mc=new ol,mo=new ae,go=new ae,vo=new ae,Wr=new ae,Xr=new ae,Ss=new ae,Aa=new ae,Ec=new ae,wc=new ae,Ms=new ae;function Ff(n,e,t,r,o){for(let a=0,c=n.length-3;a<=c;a+=3){Ms.fromArray(n,a);const d=o.x*Math.abs(Ms.x)+o.y*Math.abs(Ms.y)+o.z*Math.abs(Ms.z),f=e.dot(Ms),h=t.dot(Ms),m=r.dot(Ms);if(Math.max(-Math.max(f,h,m),Math.min(f,h,m))>d)return!1}return!0}const mn=new ae,Tc=new Pt;let Sb=0;class es extends Fs{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=VR,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=e!==void 0?Vp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Tc.fromBufferAttribute(this,t),Tc.applyMatrix3(e),this.setXY(t,Tc.x,Tc.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xy(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):jy(e,this.array)}}class $y extends es{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Zy extends es{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Sr extends es{constructor(e,t,r){super(new Float32Array(e),t,r)}}const Mb=new ol,Ra=new ae,Uf=new ae;class _u{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Mb.setFromPoints(e).getCenter(r);let o=0;for(let a=0,c=e.length;a<c;a++)o=Math.max(o,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ra.subVectors(e,this.center);const t=Ra.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Ra,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ra.copy(e.center).add(Uf)),this.expandByPoint(Ra.copy(e.center).sub(Uf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Eb=0;const xi=new Qt,Of=new Ln,xo=new ae,ai=new ol,ba=new ol,An=new ae;class Er extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eb++}),this.uuid=ko(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(HR(e)?Zy:$y)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const a=new dt().getNormalMatrix(e);r.applyNormalMatrix(a),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,r){return xi.makeTranslation(e,t,r),this.applyMatrix4(xi),this}scale(e,t,r){return xi.makeScale(e,t,r),this.applyMatrix4(xi),this}lookAt(e){return Of.lookAt(e),Of.updateMatrix(),this.applyMatrix4(Of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,a=e.length;o<a;o++){const c=e[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Sr(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const a=e[o];t.setXYZ(o,a.x,a.y,a.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ol);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ai.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _u);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){const r=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let a=0,c=t.length;a<c;a++){const d=t[a];ba.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(ai.min,ba.min),ai.expandByPoint(An),An.addVectors(ai.max,ba.max),ai.expandByPoint(An)):(ai.expandByPoint(ba.min),ai.expandByPoint(ba.max))}ai.getCenter(r);let o=0;for(let a=0,c=e.count;a<c;a++)An.fromBufferAttribute(e,a),o=Math.max(o,r.distanceToSquared(An));if(t)for(let a=0,c=t.length;a<c;a++){const d=t[a],f=this.morphTargetsRelative;for(let h=0,m=d.count;h<m;h++)An.fromBufferAttribute(d,h),f&&(xo.fromBufferAttribute(e,h),An.add(xo)),o=Math.max(o,r.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,a=t.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==r.count)&&(c=new es(new Float32Array(4*r.count),4),this.setAttribute("tangent",c));const d=[],f=[],h=new Uint8Array(r.count);for(let q=0;q<r.count;q++)d[q]=new ae,f[q]=new ae;const m=new ae,v=new ae,g=new ae,_=new Pt,M=new Pt,w=new Pt,y=new ae,S=new ae;function R(q,B,W){h[q]=h[B]=h[W]=1,m.fromBufferAttribute(r,q),v.fromBufferAttribute(r,B),g.fromBufferAttribute(r,W),_.fromBufferAttribute(a,q),M.fromBufferAttribute(a,B),w.fromBufferAttribute(a,W),v.sub(m),g.sub(m),M.sub(_),w.sub(_);const ie=1/(M.x*w.y-w.x*M.y);isFinite(ie)&&(y.copy(v).multiplyScalar(w.y).addScaledVector(g,-M.y).multiplyScalar(ie),S.copy(g).multiplyScalar(M.x).addScaledVector(v,-w.x).multiplyScalar(ie),d[q].add(y),d[B].add(y),d[W].add(y),f[q].add(S),f[B].add(S),f[W].add(S))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let q=0,B=D.length;q<B;++q){const W=D[q],ie=W.start,ce=W.count;for(let V=ie,oe=ie+ce;V<oe;V+=3)R(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const C=new ae,L=new ae,N=new ae,E=new ae;function P(q){N.fromBufferAttribute(o,q),E.copy(N);const B=d[q];C.copy(B),C.sub(N.multiplyScalar(N.dot(B))).normalize(),L.crossVectors(E,B);const ie=L.dot(f[q])<0?-1:1;c.setXYZW(q,C.x,C.y,C.z,ie)}for(let q=0,B=r.count;q<B;++q)h[q]&&P(q);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new es(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let g=0,_=r.count;g<_;g++)r.setXYZ(g,0,0,0);const o=new ae,a=new ae,c=new ae,d=new ae,f=new ae,h=new ae,m=new ae,v=new ae;if(e)for(let g=0,_=e.count;g<_;g+=3){const M=e.getX(g+0),w=e.getX(g+1),y=e.getX(g+2);o.fromBufferAttribute(t,M),a.fromBufferAttribute(t,w),c.fromBufferAttribute(t,y),m.subVectors(c,a),v.subVectors(o,a),m.cross(v),d.fromBufferAttribute(r,M),f.fromBufferAttribute(r,w),h.fromBufferAttribute(r,y),d.add(m),f.add(m),h.add(m),r.setXYZ(M,d.x,d.y,d.z),r.setXYZ(w,f.x,f.y,f.z),r.setXYZ(y,h.x,h.y,h.z)}else for(let g=0,_=t.count;g<_;g+=3)o.fromBufferAttribute(t,g+0),a.fromBufferAttribute(t,g+1),c.fromBufferAttribute(t,g+2),m.subVectors(c,a),v.subVectors(o,a),m.cross(v),r.setXYZ(g+0,m.x,m.y,m.z),r.setXYZ(g+1,m.x,m.y,m.z),r.setXYZ(g+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(d,f){const h=d.array,m=d.itemSize,v=d.normalized,g=new h.constructor(f.length*m);let _=0,M=0;for(let w=0,y=f.length;w<y;w++){d.isInterleavedBufferAttribute?_=f[w]*d.data.stride+d.offset:_=f[w]*m;for(let S=0;S<m;S++)g[M++]=h[_++]}return new es(g,m,v)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Er,r=this.index.array,o=this.attributes;for(const d in o){const f=o[d],h=e(f,r);t.setAttribute(d,h)}const a=this.morphAttributes;for(const d in a){const f=[],h=a[d];for(let m=0,v=h.length;m<v;m++){const g=h[m],_=e(g,r);f.push(_)}t.morphAttributes[d]=f}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,f=c.length;d<f;d++){const h=c[d];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const f=this.parameters;for(const h in f)f[h]!==void 0&&(e[h]=f[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const h=r[f];e.data.attributes[f]=h.toJSON(e.data)}const o={};let a=!1;for(const f in this.morphAttributes){const h=this.morphAttributes[f],m=[];for(let v=0,g=h.length;v<g;v++){const _=h[v];m.push(_.toJSON(e.data))}m.length>0&&(o[f]=m,a=!0)}a&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const h in o){const m=o[h];this.setAttribute(h,m.clone(t))}const a=e.morphAttributes;for(const h in a){const m=[],v=a[h];for(let g=0,_=v.length;g<_;g++)m.push(v[g].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let h=0,m=c.length;h<m;h++){const v=c[h];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kf=new ae,wb=new ae,Tb=new dt;class $r{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=kf.subVectors(r,t).cross(wb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(kf),a=this.normal.dot(o);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/a;return r===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(o,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Tb.getNormalMatrix(e),o=this.coplanarPoint(kf).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Ab=0;class zo extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=ko(),this.name="",this.type="Material",this.blending=Va,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ey,this.blendDst=wy,this.blendEquation=So,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=$a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=FR,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yf,this.stencilZFail=yf,this.stencilZPass=yf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(a){const c=[];for(const d in a){const f=a[d];delete f.metadata,c.push(f)}return c}if(t){const a=o(e.textures),c=o(e.images);a.length>0&&(r.textures=a),c.length>0&&(r.images=c)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new $r().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Pt().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let a=0;a!==o;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const pr=new ae,Bf=new ae,Ac=new ae,Rc=new ae;class Qy{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pr.copy(this.origin).addScaledVector(this.direction,t),pr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Bf.copy(e).add(t).multiplyScalar(.5),Ac.copy(t).sub(e).normalize(),Rc.copy(this.origin).sub(Bf);const a=e.distanceTo(t)*.5,c=-this.direction.dot(Ac),d=Rc.dot(this.direction),f=-Rc.dot(Ac),h=Rc.lengthSq(),m=Math.abs(1-c*c);let v,g,_,M;if(m>0)if(v=c*f-d,g=c*d-f,M=a*m,v>=0)if(g>=-M)if(g<=M){const w=1/m;v*=w,g*=w,_=v*(v+c*g+2*d)+g*(c*v+g+2*f)+h}else g=a,v=Math.max(0,-(c*g+d)),_=-v*v+g*(g+2*f)+h;else g=-a,v=Math.max(0,-(c*g+d)),_=-v*v+g*(g+2*f)+h;else g<=-M?(v=Math.max(0,-(-c*a+d)),g=v>0?-a:Math.min(Math.max(-a,-f),a),_=-v*v+g*(g+2*f)+h):g<=M?(v=0,g=Math.min(Math.max(-a,-f),a),_=g*(g+2*f)+h):(v=Math.max(0,-(c*a+d)),g=v>0?a:Math.min(Math.max(-a,-f),a),_=-v*v+g*(g+2*f)+h);else g=c>0?-a:a,v=Math.max(0,-(c*g+d)),_=-v*v+g*(g+2*f)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(Bf).addScaledVector(Ac,g),_}intersectSphere(e,t){if(e.radius<0)return null;pr.subVectors(e.center,this.origin);const r=pr.dot(this.direction),o=pr.dot(pr)-r*r,a=e.radius*e.radius;if(o>a)return null;const c=Math.sqrt(a-o),d=r-c,f=r+c;return f<0?null:d<0?this.at(f,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,a,c,d,f;const h=1/this.direction.x,m=1/this.direction.y,v=1/this.direction.z,g=this.origin;return h>=0?(r=(e.min.x-g.x)*h,o=(e.max.x-g.x)*h):(r=(e.max.x-g.x)*h,o=(e.min.x-g.x)*h),m>=0?(a=(e.min.y-g.y)*m,c=(e.max.y-g.y)*m):(a=(e.max.y-g.y)*m,c=(e.min.y-g.y)*m),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),v>=0?(d=(e.min.z-g.z)*v,f=(e.max.z-g.z)*v):(d=(e.max.z-g.z)*v,f=(e.min.z-g.z)*v),r>f||d>o)||((d>r||r!==r)&&(r=d),(f<o||o!==o)&&(o=f),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,pr)!==null}intersectTriangle(e,t,r,o,a){const c=this.origin,d=this.direction,f=d.x,h=d.y,m=d.z,v=e.x-c.x,g=e.y-c.y,_=e.z-c.z,M=t.x-c.x,w=t.y-c.y,y=t.z-c.z,S=r.x-c.x,R=r.y-c.y,D=r.z-c.z,C=Math.abs(f),L=Math.abs(h),N=Math.abs(m);let E,P,q,B,W,ie,ce,V,oe,de,X,$;if(C>=L&&C>=N?(q=f,ie=v,oe=M,$=S,f>=0?(E=h,P=m,B=g,W=_,ce=w,V=y,de=R,X=D):(E=m,P=h,B=_,W=g,ce=y,V=w,de=D,X=R)):L>=N?(q=h,ie=g,oe=w,$=R,h>=0?(E=m,P=f,B=_,W=v,ce=y,V=M,de=D,X=S):(E=f,P=m,B=v,W=_,ce=M,V=y,de=S,X=D)):(q=m,ie=_,oe=y,$=D,m>=0?(E=f,P=h,B=v,W=g,ce=M,V=w,de=S,X=R):(E=h,P=f,B=g,W=v,ce=w,V=M,de=R,X=S)),q===0)return null;const Y=E/q,K=P/q,F=1/q,Q=B-Y*ie,Ce=W-K*ie,ne=ce-Y*oe,ge=V-K*oe,xe=de-Y*$,Fe=X-K*$,ve=xe*ge-Fe*ne,ze=Q*Fe-Ce*xe,St=ne*Ce-ge*Q;if(o){if(ve<0||ze<0||St<0)return null}else if((ve<0||ze<0||St<0)&&(ve>0||ze>0||St>0))return null;const tt=ve+ze+St;if(tt===0)return null;const wt=F*(ve*ie+ze*oe+St*$);return(tt>0?wt<0:wt>0)?null:this.at(wt/tt,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jy extends zo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=Ty,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sx=new Qt,Es=new Qy,bc=new _u,ox=new ae,Cc=new ae,Pc=new ae,Lc=new ae,zf=new ae,Dc=new ae,ax=new ae,Nc=new ae;class Qn extends Ln{constructor(e=new Er,t=new Jy){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=o.length;a<c;a++){const d=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=a}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,a=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(a&&d){Dc.set(0,0,0);for(let f=0,h=a.length;f<h;f++){const m=d[f],v=a[f];m!==0&&(zf.fromBufferAttribute(v,e),c?Dc.addScaledVector(zf,m):Dc.addScaledVector(zf.sub(t),m))}t.add(Dc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),bc.copy(r.boundingSphere),bc.applyMatrix4(a),Es.copy(e.ray).recast(e.near),!(bc.containsPoint(Es.origin)===!1&&(Es.intersectSphere(bc,ox)===null||Es.origin.distanceToSquared(ox)>(e.far-e.near)**2))&&(sx.copy(a).invert(),Es.copy(e.ray).applyMatrix4(sx),!(r.boundingBox!==null&&Es.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,r){let o;const a=this.geometry,c=this.material,d=a.index,f=a.attributes.position,h=a.attributes.uv,m=a.attributes.uv1,v=a.attributes.normal,g=a.groups,_=a.drawRange;if(d!==null)if(Array.isArray(c))for(let M=0,w=g.length;M<w;M++){const y=g[M],S=c[y.materialIndex],R=Math.max(y.start,_.start),D=Math.min(d.count,Math.min(y.start+y.count,_.start+_.count));for(let C=R,L=D;C<L;C+=3){const N=d.getX(C),E=d.getX(C+1),P=d.getX(C+2);o=Ic(this,S,e,r,h,m,v,N,E,P),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const M=Math.max(0,_.start),w=Math.min(d.count,_.start+_.count);for(let y=M,S=w;y<S;y+=3){const R=d.getX(y),D=d.getX(y+1),C=d.getX(y+2);o=Ic(this,c,e,r,h,m,v,R,D,C),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(f!==void 0)if(Array.isArray(c))for(let M=0,w=g.length;M<w;M++){const y=g[M],S=c[y.materialIndex],R=Math.max(y.start,_.start),D=Math.min(f.count,Math.min(y.start+y.count,_.start+_.count));for(let C=R,L=D;C<L;C+=3){const N=C,E=C+1,P=C+2;o=Ic(this,S,e,r,h,m,v,N,E,P),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const M=Math.max(0,_.start),w=Math.min(f.count,_.start+_.count);for(let y=M,S=w;y<S;y+=3){const R=y,D=y+1,C=y+2;o=Ic(this,c,e,r,h,m,v,R,D,C),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function Rb(n,e,t,r,o,a,c,d){let f;if(e.side===ei?f=r.intersectTriangle(c,a,o,!0,d):f=r.intersectTriangle(o,a,c,e.side===Ls,d),f===null)return null;Nc.copy(d),Nc.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Nc);return h<t.near||h>t.far?null:{distance:h,point:Nc.clone(),object:n}}function Ic(n,e,t,r,o,a,c,d,f,h){n.getVertexPosition(d,Cc),n.getVertexPosition(f,Pc),n.getVertexPosition(h,Lc);const m=Rb(n,e,t,r,Cc,Pc,Lc,ax);if(m){const v=new ae;Ii.getBarycoord(ax,Cc,Pc,Lc,v),o&&(m.uv=Ii.getInterpolatedAttribute(o,d,f,h,v,new Pt)),a&&(m.uv1=Ii.getInterpolatedAttribute(a,d,f,h,v,new Pt)),c&&(m.normal=Ii.getInterpolatedAttribute(c,d,f,h,v,new ae),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const g={a:d,b:f,c:h,normal:new ae,materialIndex:0};Ii.getNormal(Cc,Pc,Lc,g.normal),m.face=g,m.barycoord=v}return m}class bb extends Vn{constructor(e=null,t=1,r=1,o,a,c,d,f,h=Pn,m=Pn,v,g){super(null,c,d,f,h,m,o,a,v,g),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ws=new _u,Cb=new Pt(.5,.5),Fc=new ae;class tl{constructor(e=new $r,t=new $r,r=new $r,o=new $r,a=new $r,c=new $r){this.planes=[e,t,r,o,a,c]}set(e,t,r,o,a,c){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(a),d[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Fi,r=!1){const o=this.planes,a=e.elements,c=a[0],d=a[1],f=a[2],h=a[3],m=a[4],v=a[5],g=a[6],_=a[7],M=a[8],w=a[9],y=a[10],S=a[11],R=a[12],D=a[13],C=a[14],L=a[15];if(o[0].setComponents(h-c,_-m,S-M,L-R).normalize(),o[1].setComponents(h+c,_+m,S+M,L+R).normalize(),o[2].setComponents(h+d,_+v,S+w,L+D).normalize(),o[3].setComponents(h-d,_-v,S-w,L-D).normalize(),r)o[4].setComponents(f,g,y,C).normalize(),o[5].setComponents(h-f,_-g,S-y,L-C).normalize();else if(o[4].setComponents(h-f,_-g,S-y,L-C).normalize(),t===Fi)o[5].setComponents(h+f,_+g,S+y,L+C).normalize();else if(t===Ja)o[5].setComponents(f,g,y,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);const t=Cb.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Fc.x=o.normal.x>0?e.max.x:e.min.x,Fc.y=o.normal.y>0?e.max.y:e.min.y,Fc.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Fc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const lx=new Qt;class Wp{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const a=t[o];lx.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),r[o]===void 0&&(r[o]=new tl),r[o].setFromProjectionMatrix(lx,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new tl),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new Wp().copy(this)}}class eS extends zo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const cx=new Qt,Yh=new Qy,Uc=new _u,Oc=new ae;class Pb extends Ln{constructor(e=new Er,t=new eS){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,a=e.params.Points.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Uc.copy(r.boundingSphere),Uc.applyMatrix4(o),Uc.radius+=a,e.ray.intersectsSphere(Uc)===!1)return;cx.copy(o).invert(),Yh.copy(e.ray).applyMatrix4(cx);const d=a/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,h=r.index,v=r.attributes.position;if(h!==null){const g=Math.max(0,c.start),_=Math.min(h.count,c.start+c.count);for(let M=g,w=_;M<w;M++){const y=h.getX(M);Oc.fromBufferAttribute(v,y),ux(Oc,y,f,o,e,t,this)}}else{const g=Math.max(0,c.start),_=Math.min(v.count,c.start+c.count);for(let M=g,w=_;M<w;M++)Oc.fromBufferAttribute(v,M),ux(Oc,M,f,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=o.length;a<c;a++){const d=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=a}}}}}function ux(n,e,t,r,o,a,c){const d=Yh.distanceSqToPoint(n);if(d<t){const f=new ae;Yh.closestPointToPoint(n,f),f.applyMatrix4(r);const h=o.ray.origin.distanceTo(f);if(h<o.near||h>o.far)return;a.push({distance:h,distanceToRay:Math.sqrt(d),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class tS extends Vn{constructor(e=[],t=Do,r,o,a,c,d,f,h,m){super(e,t,r,o,a,c,d,f,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Lb extends Vn{constructor(e,t,r,o,a,c,d,f,h){super(e,t,r,o,a,c,d,f,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Io extends Vn{constructor(e,t,r=Ji,o,a,c,d=Pn,f=Pn,h,m=is,v=1){if(m!==is&&m!==Jr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:v};super(g,o,a,c,d,f,m,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class nS extends Io{constructor(e,t=Ji,r=Do,o,a,c=Pn,d=Pn,f,h=is){const m={width:e,height:e,depth:1},v=[m,m,m,m,m,m];super(e,e,t,r,o,a,c,d,f,h),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class iS extends Vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Us extends Er{constructor(e=1,t=1,r=1,o=1,a=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:a,depthSegments:c};const d=this;o=Math.floor(o),a=Math.floor(a),c=Math.floor(c);const f=[],h=[],m=[],v=[];let g=0,_=0;M("z","y","x",-1,-1,r,t,e,c,a,0),M("z","y","x",1,-1,r,t,-e,c,a,1),M("x","z","y",1,1,e,r,t,o,c,2),M("x","z","y",1,-1,e,r,-t,o,c,3),M("x","y","z",1,-1,e,t,r,o,a,4),M("x","y","z",-1,-1,e,t,-r,o,a,5),this.setIndex(f),this.setAttribute("position",new Sr(h,3)),this.setAttribute("normal",new Sr(m,3)),this.setAttribute("uv",new Sr(v,2));function M(w,y,S,R,D,C,L,N,E,P,q){const B=C/E,W=L/P,ie=C/2,ce=L/2,V=N/2,oe=E+1,de=P+1;let X=0,$=0;const Y=new ae;for(let K=0;K<de;K++){const F=K*W-ce;for(let Q=0;Q<oe;Q++){const Ce=Q*B-ie;Y[w]=Ce*R,Y[y]=F*D,Y[S]=V,h.push(Y.x,Y.y,Y.z),Y[w]=0,Y[y]=0,Y[S]=N>0?1:-1,m.push(Y.x,Y.y,Y.z),v.push(Q/E),v.push(1-K/P),X+=1}}for(let K=0;K<P;K++)for(let F=0;F<E;F++){const Q=g+F+oe*K,Ce=g+F+oe*(K+1),ne=g+(F+1)+oe*(K+1),ge=g+(F+1)+oe*K;f.push(Q,Ce,ge),f.push(Ce,ne,ge),$+=6}d.addGroup(_,$,q),_+=$,g+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Us(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class al extends Er{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const a=e/2,c=t/2,d=Math.floor(r),f=Math.floor(o),h=d+1,m=f+1,v=e/d,g=t/f,_=[],M=[],w=[],y=[];for(let S=0;S<m;S++){const R=S*g-c;for(let D=0;D<h;D++){const C=D*v-a;M.push(C,-R,0),w.push(0,0,1),y.push(D/d),y.push(1-S/f)}}for(let S=0;S<f;S++)for(let R=0;R<d;R++){const D=R+h*S,C=R+h*(S+1),L=R+1+h*(S+1),N=R+1+h*S;_.push(D,C,N),_.push(C,L,N)}this.setIndex(_),this.setAttribute("position",new Sr(M,3)),this.setAttribute("normal",new Sr(w,3)),this.setAttribute("uv",new Sr(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.width,e.height,e.widthSegments,e.heightSegments)}}function Fo(n){const e={};for(const t in n){e[t]={};for(const r in n[t]){const o=n[t][r];if(dx(o))o.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(dx(o[0])){const a=[];for(let c=0,d=o.length;c<d;c++)a[c]=o[c].clone();e[t][r]=a}else e[t][r]=o.slice();else e[t][r]=o}}return e}function Xn(n){const e={};for(let t=0;t<n.length;t++){const r=Fo(n[t]);for(const o in r)e[o]=r[o]}return e}function dx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Db(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rS(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}const Nb={clone:Fo,merge:Xn};var Ib=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ns extends zo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ib,this.fragmentShader=Fb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fo(e.uniforms),this.uniformsGroups=Db(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new bt().setHex(o.value);break;case"v2":this.uniforms[r].value=new Pt().fromArray(o.value);break;case"v3":this.uniforms[r].value=new ae().fromArray(o.value);break;case"v4":this.uniforms[r].value=new sn().fromArray(o.value);break;case"m3":this.uniforms[r].value=new dt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new Qt().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ub extends Ns{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ts extends zo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ob extends zo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=NR,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kb extends zo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Xp extends Ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Vf=new Qt,fx=new ae,hx=new ae;class sS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tl,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;fx.setFromMatrixPosition(e.matrixWorld),t.position.copy(fx),hx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){Vf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(Vf,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,c=o?o.z/a.x:1,d=o?o.w/a.y:1,f=o?o.x/a.x:0,h=o?o.y/a.y:0;e.coordinateSystem===Ja||e.reversedDepth?t.set(.5*c,0,0,.5*c+f,0,.5*d,0,.5*d+h,0,0,1,0,0,0,0,1):t.set(.5*c,0,0,.5*c+f,0,.5*d,0,.5*d+h,0,0,.5,.5,0,0,0,1),t.multiply(Vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const kc=new ae,Bc=new Bo,Xi=new ae;class oS extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kc,Bc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,Bc,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(kc,Bc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,Bc,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const jr=new ae,px=new Pt,mx=new Pt;class Mi extends oS{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=el*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return el*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jr.x,jr.y).multiplyScalar(-e/jr.z),jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(jr.x,jr.y).multiplyScalar(-e/jr.z)}getViewSize(e,t){return this.getViewBounds(e,px,mx),t.subVectors(mx,px)}setViewOffset(e,t,r,o,a,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ha*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,a=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const f=c.fullWidth,h=c.fullHeight;a+=c.offsetX*o/f,t-=c.offsetY*r/h,o*=c.width/f,r*=c.height/h}const d=this.filmOffset;d!==0&&(a+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Bb extends sS{constructor(){super(new Mi(90,1,.5,500)),this.isPointLightShadow=!0}}class gx extends Xp{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new Bb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class aS extends oS{constructor(e=-1,t=1,r=1,o=-1,a=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=a,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,a,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let a=r-e,c=r+e,d=o+t,f=o-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,c=a+h*this.view.width,d-=m*this.view.offsetY,f=d-m*this.view.height}this.projectionMatrix.makeOrthographic(a,c,d,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class zb extends sS{constructor(){super(new aS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vb extends Xp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new zb}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Hb extends Xp{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const _o=-90,yo=1;class qh extends Ln{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Mi(_o,yo,e,t);o.layers=this.layers,this.add(o);const a=new Mi(_o,yo,e,t);a.layers=this.layers,this.add(a);const c=new Mi(_o,yo,e,t);c.layers=this.layers,this.add(c);const d=new Mi(_o,yo,e,t);d.layers=this.layers,this.add(d);const f=new Mi(_o,yo,e,t);f.layers=this.layers,this.add(f);const h=new Mi(_o,yo,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,a,c,d,f]=t;for(const h of t)this.remove(h);if(e===Fi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Ja)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,c,d,f,h,m]=this.children,v=e.getRenderTarget(),g=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(r,1,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(r,2,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,3,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,4,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),r.texture.mipmapsAutoUpdate=w,e.setRenderTarget(r,5,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(v,g,_),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class Gb extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Wb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,lt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function vx(n,e,t,r){const o=Xb(r);switch(t){case Oy:return n*e;case By:return n*e/o.components*o.byteLength;case Op:return n*e/o.components*o.byteLength;case Ds:return n*e*2/o.components*o.byteLength;case kp:return n*e*2/o.components*o.byteLength;case ky:return n*e*3/o.components*o.byteLength;case Ki:return n*e*4/o.components*o.byteLength;case Bp:return n*e*4/o.components*o.byteLength;case Yc:case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kc:case $c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vh:case _h:return Math.max(n,16)*Math.max(e,8)/4;case gh:case xh:return Math.max(n,8)*Math.max(e,8)/2;case yh:case Sh:case Eh:case wh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mh:case ou:case Th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case kh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zh:case Vh:case Hh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gh:case Wh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case au:case Xh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xb(n){switch(n){case li:case Ny:return{byteLength:1,components:1};case Qa:case Iy:case er:return{byteLength:2,components:1};case Fp:case Up:return{byteLength:2,components:4};case Ji:case Ip:case qi:return{byteLength:4,components:1};case Fy:case Uy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dp}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lS(){let n=null,e=!1,t=null,r=null;function o(a,c){r=n.requestAnimationFrame(o),t(a,c)}return{start:function(){e!==!0&&t!==null&&n!==null&&(r=n.requestAnimationFrame(o),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function jb(n){const e=new WeakMap;function t(d,f){const h=d.array,m=d.usage,v=h.byteLength,g=n.createBuffer();n.bindBuffer(f,g),n.bufferData(f,h,m),d.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=n.HALF_FLOAT;else if(h instanceof Uint16Array)d.isFloat16BufferAttribute?_=n.HALF_FLOAT:_=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:d.version,size:v}}function r(d,f,h){const m=f.array,v=f.updateRanges;if(n.bindBuffer(h,d),v.length===0)n.bufferSubData(h,0,m);else{v.sort((_,M)=>_.start-M.start);let g=0;for(let _=1;_<v.length;_++){const M=v[g],w=v[_];w.start<=M.start+M.count+1?M.count=Math.max(M.count,w.start+w.count-M.start):(++g,v[g]=w)}v.length=g+1;for(let _=0,M=v.length;_<M;_++){const w=v[_];n.bufferSubData(h,w.start*m.BYTES_PER_ELEMENT,m,w.start,w.count)}f.clearUpdateRanges()}f.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function a(d){d.isInterleavedBufferAttribute&&(d=d.data);const f=e.get(d);f&&(n.deleteBuffer(f.buffer),e.delete(d))}function c(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const m=e.get(d);(!m||m.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const h=e.get(d);if(h===void 0)e.set(d,t(d,f));else if(h.version<d.version){if(h.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,d,f),h.version=d.version}}return{get:o,remove:a,update:c}}var Yb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qb=`#ifdef USE_ALPHAHASH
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
#endif`,Kb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$b=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jb=`#ifdef USE_AOMAP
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
#endif`,eC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tC=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,nC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oC=`#ifdef USE_IRIDESCENCE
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
#endif`,aC=`#ifdef USE_BUMPMAP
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
#endif`,lC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,gC=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,vC=`vec3 transformedNormal = objectNormal;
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
#endif`,xC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_C=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,SC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,MC="gl_FragColor = linearToOutputTexel( gl_FragColor );",EC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wC=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,TC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,AC=`#ifdef USE_ENVMAP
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
#endif`,RC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bC=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,CC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,PC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,LC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,NC=`#ifdef USE_GRADIENTMAP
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
}`,IC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,UC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OC=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,kC=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,BC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,HC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,GC=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,WC=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,XC=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jC=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,YC=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qC=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,KC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$C=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,JC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eP=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tP=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nP=`#if defined( USE_POINTS_UV )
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
#endif`,iP=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rP=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sP=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oP=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,aP=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lP=`#ifdef USE_MORPHTARGETS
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
#endif`,cP=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uP=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dP=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pP=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mP=`#ifdef USE_NORMALMAP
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
#endif`,gP=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vP=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xP=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_P=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yP=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SP=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,MP=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,EP=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wP=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TP=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AP=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,RP=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bP=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,CP=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,PP=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,LP=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,DP=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,NP=`#ifdef USE_SKINNING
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
#endif`,IP=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FP=`#ifdef USE_SKINNING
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
#endif`,UP=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,OP=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kP=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BP=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zP=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,VP=`#ifdef USE_TRANSMISSION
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
#endif`,HP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,GP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,WP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,XP=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jP=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YP=`uniform sampler2D t2D;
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
}`,qP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KP=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$P=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZP=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QP=`#include <common>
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
}`,JP=`#if DEPTH_PACKING == 3200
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
}`,eL=`#define DISTANCE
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
}`,tL=`#define DISTANCE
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
void main() {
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
}`,nL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iL=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rL=`uniform float scale;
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
}`,sL=`uniform vec3 diffuse;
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
}`,oL=`#include <common>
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
}`,aL=`uniform vec3 diffuse;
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
}`,lL=`#define LAMBERT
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
}`,cL=`#define LAMBERT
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
#include <envmap_physical_pars_fragment>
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
}`,uL=`#define MATCAP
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
}`,dL=`#define MATCAP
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
}`,fL=`#define NORMAL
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
}`,hL=`#define NORMAL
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
}`,pL=`#define PHONG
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
}`,mL=`#define PHONG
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
#include <envmap_physical_pars_fragment>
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
}`,gL=`#define STANDARD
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
}`,vL=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,xL=`#define TOON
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
}`,_L=`#define TOON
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
}`,yL=`uniform float size;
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
}`,SL=`uniform vec3 diffuse;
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
}`,ML=`#include <common>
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
}`,EL=`uniform vec3 color;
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
	#include <premultiplied_alpha_fragment>
}`,wL=`uniform float rotation;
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
}`,TL=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Yb,alphahash_pars_fragment:qb,alphamap_fragment:Kb,alphamap_pars_fragment:$b,alphatest_fragment:Zb,alphatest_pars_fragment:Qb,aomap_fragment:Jb,aomap_pars_fragment:eC,batching_pars_vertex:tC,batching_vertex:nC,begin_vertex:iC,beginnormal_vertex:rC,bsdfs:sC,iridescence_fragment:oC,bumpmap_pars_fragment:aC,clipping_planes_fragment:lC,clipping_planes_pars_fragment:cC,clipping_planes_pars_vertex:uC,clipping_planes_vertex:dC,color_fragment:fC,color_pars_fragment:hC,color_pars_vertex:pC,color_vertex:mC,common:gC,defaultnormal_vertex:vC,displacementmap_pars_vertex:xC,displacementmap_vertex:_C,emissivemap_fragment:yC,emissivemap_pars_fragment:SC,colorspace_fragment:MC,colorspace_pars_fragment:EC,envmap_fragment:wC,envmap_common_pars_fragment:TC,envmap_pars_fragment:AC,envmap_pars_vertex:RC,envmap_physical_pars_fragment:kC,envmap_vertex:bC,fog_vertex:CC,fog_pars_vertex:PC,fog_fragment:LC,fog_pars_fragment:DC,gradientmap_pars_fragment:NC,lightmap_pars_fragment:IC,lights_lambert_fragment:FC,lights_lambert_pars_fragment:UC,lights_pars_begin:OC,lights_toon_fragment:BC,lights_toon_pars_fragment:zC,lights_phong_fragment:VC,lights_phong_pars_fragment:HC,lights_physical_fragment:GC,lights_physical_pars_fragment:WC,lights_fragment_begin:XC,lights_fragment_maps:jC,lights_fragment_end:YC,lightprobes_pars_fragment:qC,logdepthbuf_fragment:KC,logdepthbuf_pars_fragment:$C,logdepthbuf_pars_vertex:ZC,logdepthbuf_vertex:QC,map_fragment:JC,map_pars_fragment:eP,map_particle_fragment:tP,map_particle_pars_fragment:nP,metalnessmap_fragment:iP,metalnessmap_pars_fragment:rP,morphinstance_vertex:sP,morphcolor_vertex:oP,morphnormal_vertex:aP,morphtarget_pars_vertex:lP,morphtarget_vertex:cP,normal_fragment_begin:uP,normal_fragment_maps:dP,normal_pars_fragment:fP,normal_pars_vertex:hP,normal_vertex:pP,normalmap_pars_fragment:mP,clearcoat_normal_fragment_begin:gP,clearcoat_normal_fragment_maps:vP,clearcoat_pars_fragment:xP,iridescence_pars_fragment:_P,opaque_fragment:yP,packing:SP,premultiplied_alpha_fragment:MP,project_vertex:EP,dithering_fragment:wP,dithering_pars_fragment:TP,roughnessmap_fragment:AP,roughnessmap_pars_fragment:RP,shadowmap_pars_fragment:bP,shadowmap_pars_vertex:CP,shadowmap_vertex:PP,shadowmask_pars_fragment:LP,skinbase_vertex:DP,skinning_pars_vertex:NP,skinning_vertex:IP,skinnormal_vertex:FP,specularmap_fragment:UP,specularmap_pars_fragment:OP,tonemapping_fragment:kP,tonemapping_pars_fragment:BP,transmission_fragment:zP,transmission_pars_fragment:VP,uv_pars_fragment:HP,uv_pars_vertex:GP,uv_vertex:WP,worldpos_vertex:XP,background_vert:jP,background_frag:YP,backgroundCube_vert:qP,backgroundCube_frag:KP,cube_vert:$P,cube_frag:ZP,depth_vert:QP,depth_frag:JP,distance_vert:eL,distance_frag:tL,equirect_vert:nL,equirect_frag:iL,linedashed_vert:rL,linedashed_frag:sL,meshbasic_vert:oL,meshbasic_frag:aL,meshlambert_vert:lL,meshlambert_frag:cL,meshmatcap_vert:uL,meshmatcap_frag:dL,meshnormal_vert:fL,meshnormal_frag:hL,meshphong_vert:pL,meshphong_frag:mL,meshphysical_vert:gL,meshphysical_frag:vL,meshtoon_vert:xL,meshtoon_frag:_L,points_vert:yL,points_frag:SL,shadow_vert:ML,shadow_frag:EL,sprite_vert:wL,sprite_frag:TL},Be={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Yi={basic:{uniforms:Xn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Xn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Xn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Xn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Xn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new bt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Xn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Xn([Be.points,Be.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Xn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Xn([Be.common,Be.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Xn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Xn([Be.sprite,Be.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Xn([Be.common,Be.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Xn([Be.lights,Be.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Yi.physical={uniforms:Xn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const zc={r:0,b:0,g:0},AL=new Qt,cS=new dt;cS.set(-1,0,0,0,1,0,0,0,1);function RL(n,e,t,r,o,a){const c=new bt(0);let d=o===!0?0:1,f,h,m=null,v=0,g=null;function _(R){let D=R.isScene===!0?R.background:null;if(D&&D.isTexture){const C=R.backgroundBlurriness>0;D=e.get(D,C)}return D}function M(R){let D=!1;const C=_(R);C===null?y(c,d):C&&C.isColor&&(y(C,1),D=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(R,D){const C=_(D);C&&C.isCubeTexture?(h===void 0&&(h=new Qn(new Us(1,1,1),new Ns({name:"BackgroundCubeMaterial",uniforms:Fo(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,N,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=C,h.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(AL.makeRotationFromEuler(D.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(cS),h.material.toneMapped=Rt.getTransfer(C.colorSpace)!==zt,(m!==C||v!==C.version||g!==n.toneMapping)&&(h.material.needsUpdate=!0,m=C,v=C.version,g=n.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(f===void 0&&(f=new Qn(new al(2,2),new Ns({name:"BackgroundMaterial",uniforms:Fo(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=C,f.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,f.material.toneMapped=Rt.getTransfer(C.colorSpace)!==zt,C.matrixAutoUpdate===!0&&C.updateMatrix(),f.material.uniforms.uvTransform.value.copy(C.matrix),(m!==C||v!==C.version||g!==n.toneMapping)&&(f.material.needsUpdate=!0,m=C,v=C.version,g=n.toneMapping),f.layers.enableAll(),R.unshift(f,f.geometry,f.material,0,0,null))}function y(R,D){R.getRGB(zc,rS(n)),t.buffers.color.setClear(zc.r,zc.g,zc.b,D,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return c},setClearColor:function(R,D=1){c.set(R),d=D,y(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(R){d=R,y(c,d)},render:M,addToRenderList:w,dispose:S}}function bL(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},o=g(null);let a=o,c=!1;function d(W,ie,ce,V,oe){let de=!1;const X=v(W,V,ce,ie);a!==X&&(a=X,h(a.object)),de=_(W,V,ce,oe),de&&M(W,V,ce,oe),oe!==null&&e.update(oe,n.ELEMENT_ARRAY_BUFFER),(de||c)&&(c=!1,C(W,ie,ce,V),oe!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function f(){return n.createVertexArray()}function h(W){return n.bindVertexArray(W)}function m(W){return n.deleteVertexArray(W)}function v(W,ie,ce,V){const oe=V.wireframe===!0;let de=r[ie.id];de===void 0&&(de={},r[ie.id]=de);const X=W.isInstancedMesh===!0?W.id:0;let $=de[X];$===void 0&&($={},de[X]=$);let Y=$[ce.id];Y===void 0&&(Y={},$[ce.id]=Y);let K=Y[oe];return K===void 0&&(K=g(f()),Y[oe]=K),K}function g(W){const ie=[],ce=[],V=[];for(let oe=0;oe<t;oe++)ie[oe]=0,ce[oe]=0,V[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ie,enabledAttributes:ce,attributeDivisors:V,object:W,attributes:{},index:null}}function _(W,ie,ce,V){const oe=a.attributes,de=ie.attributes;let X=0;const $=ce.getAttributes();for(const Y in $)if($[Y].location>=0){const F=oe[Y];let Q=de[Y];if(Q===void 0&&(Y==="instanceMatrix"&&W.instanceMatrix&&(Q=W.instanceMatrix),Y==="instanceColor"&&W.instanceColor&&(Q=W.instanceColor)),F===void 0||F.attribute!==Q||Q&&F.data!==Q.data)return!0;X++}return a.attributesNum!==X||a.index!==V}function M(W,ie,ce,V){const oe={},de=ie.attributes;let X=0;const $=ce.getAttributes();for(const Y in $)if($[Y].location>=0){let F=de[Y];F===void 0&&(Y==="instanceMatrix"&&W.instanceMatrix&&(F=W.instanceMatrix),Y==="instanceColor"&&W.instanceColor&&(F=W.instanceColor));const Q={};Q.attribute=F,F&&F.data&&(Q.data=F.data),oe[Y]=Q,X++}a.attributes=oe,a.attributesNum=X,a.index=V}function w(){const W=a.newAttributes;for(let ie=0,ce=W.length;ie<ce;ie++)W[ie]=0}function y(W){S(W,0)}function S(W,ie){const ce=a.newAttributes,V=a.enabledAttributes,oe=a.attributeDivisors;ce[W]=1,V[W]===0&&(n.enableVertexAttribArray(W),V[W]=1),oe[W]!==ie&&(n.vertexAttribDivisor(W,ie),oe[W]=ie)}function R(){const W=a.newAttributes,ie=a.enabledAttributes;for(let ce=0,V=ie.length;ce<V;ce++)ie[ce]!==W[ce]&&(n.disableVertexAttribArray(ce),ie[ce]=0)}function D(W,ie,ce,V,oe,de,X){X===!0?n.vertexAttribIPointer(W,ie,ce,oe,de):n.vertexAttribPointer(W,ie,ce,V,oe,de)}function C(W,ie,ce,V){w();const oe=V.attributes,de=ce.getAttributes(),X=ie.defaultAttributeValues;for(const $ in de){const Y=de[$];if(Y.location>=0){let K=oe[$];if(K===void 0&&($==="instanceMatrix"&&W.instanceMatrix&&(K=W.instanceMatrix),$==="instanceColor"&&W.instanceColor&&(K=W.instanceColor)),K!==void 0){const F=K.normalized,Q=K.itemSize,Ce=e.get(K);if(Ce===void 0)continue;const ne=Ce.buffer,ge=Ce.type,xe=Ce.bytesPerElement,Fe=ge===n.INT||ge===n.UNSIGNED_INT||K.gpuType===Ip;if(K.isInterleavedBufferAttribute){const ve=K.data,ze=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,St=K.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let tt=0;tt<Y.locationSize;tt++)S(Y.location+tt,ve.meshPerAttribute);W.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let tt=0;tt<Y.locationSize;tt++)y(Y.location+tt);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let tt=0;tt<Y.locationSize;tt++)D(Y.location+tt,Q/Y.locationSize,ge,F,ze*xe,(St+Q/Y.locationSize*tt)*xe,Fe)}else{if(K.isInstancedBufferAttribute){for(let ve=0;ve<Y.locationSize;ve++)S(Y.location+ve,K.meshPerAttribute);W.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ve=0;ve<Y.locationSize;ve++)y(Y.location+ve);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let ve=0;ve<Y.locationSize;ve++)D(Y.location+ve,Q/Y.locationSize,ge,F,Q*xe,Q/Y.locationSize*ve*xe,Fe)}}else if(X!==void 0){const F=X[$];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(Y.location,F);break;case 3:n.vertexAttrib3fv(Y.location,F);break;case 4:n.vertexAttrib4fv(Y.location,F);break;default:n.vertexAttrib1fv(Y.location,F)}}}}R()}function L(){q();for(const W in r){const ie=r[W];for(const ce in ie){const V=ie[ce];for(const oe in V){const de=V[oe];for(const X in de)m(de[X].object),delete de[X];delete V[oe]}}delete r[W]}}function N(W){if(r[W.id]===void 0)return;const ie=r[W.id];for(const ce in ie){const V=ie[ce];for(const oe in V){const de=V[oe];for(const X in de)m(de[X].object),delete de[X];delete V[oe]}}delete r[W.id]}function E(W){for(const ie in r){const ce=r[ie];for(const V in ce){const oe=ce[V];if(oe[W.id]===void 0)continue;const de=oe[W.id];for(const X in de)m(de[X].object),delete de[X];delete oe[W.id]}}}function P(W){for(const ie in r){const ce=r[ie],V=W.isInstancedMesh===!0?W.id:0,oe=ce[V];if(oe!==void 0){for(const de in oe){const X=oe[de];for(const $ in X)m(X[$].object),delete X[$];delete oe[de]}delete ce[V],Object.keys(ce).length===0&&delete r[ie]}}}function q(){B(),c=!0,a!==o&&(a=o,h(a.object))}function B(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:q,resetDefaultState:B,dispose:L,releaseStatesOfGeometry:N,releaseStatesOfObject:P,releaseStatesOfProgram:E,initAttributes:w,enableAttribute:y,disableUnusedAttributes:R}}function CL(n,e,t){let r;function o(f){r=f}function a(f,h){n.drawArrays(r,f,h),t.update(h,r,1)}function c(f,h,m){m!==0&&(n.drawArraysInstanced(r,f,h,m),t.update(h,r,m))}function d(f,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,h,0,m);let g=0;for(let _=0;_<m;_++)g+=h[_];t.update(g,r,1)}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=d}function PL(n,e,t,r){let o;function a(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(E){return!(E!==Ki&&r.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(E){const P=E===er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==li&&E!==qi&&!P&&r.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function f(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=f(h);m!==h&&(lt("WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const v=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&v===!1;t.reversedDepthBuffer===!0&&v===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&v===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),S=n.getParameter(n.MAX_VERTEX_ATTRIBS),R=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),D=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),N=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:f,textureFormatReadable:c,textureTypeReadable:d,precision:h,logarithmicDepthBuffer:g,reversedDepthBuffer:v,maxTextures:_,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:R,maxVaryings:D,maxFragmentUniforms:C,maxSamples:L,samples:N}}function LL(n){const e=this;let t=null,r=0,o=!1,a=!1;const c=new $r,d=new dt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(v,g){const _=v.length!==0||g||r!==0||o;return o=g,r=v.length,_},this.beginShadows=function(){a=!0,m(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(v,g){t=m(v,g,0)},this.setState=function(v,g,_){const M=v.clippingPlanes,w=v.clipIntersection,y=v.clipShadows,S=n.get(v);if(!o||M===null||M.length===0||a&&!y)a?m(null):h();else{const R=a?0:r,D=R*4;let C=S.clippingState||null;f.value=C,C=m(M,g,D,_);for(let L=0;L!==D;++L)C[L]=t[L];S.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=R}};function h(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(v,g,_,M){const w=v!==null?v.length:0;let y=null;if(w!==0){if(y=f.value,M!==!0||y===null){const S=_+w*4,R=g.matrixWorldInverse;d.getNormalMatrix(R),(y===null||y.length<S)&&(y=new Float32Array(S));for(let D=0,C=_;D!==w;++D,C+=4)c.copy(v[D]).applyMatrix4(R,d),c.normal.toArray(y,C),y[C+3]=c.constant}f.value=y,f.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,y}}class jp extends Qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new tS(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Us(5,5,5),a=new Ns({name:"CubemapFromEquirect",uniforms:Fo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ei,blending:Ro});a.uniforms.tEquirect.value=t;const c=new Qn(o,a),d=t.minFilter;return t.minFilter===Qr&&(t.minFilter=Jn),new qh(1,10,this).update(e,c),t.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const a=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,o);e.setRenderTarget(a)}}const xx=256,DL=3,NL=20,uS=256,dS=16,IL=3,FL=new ae,UL=new bt;class du{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qh(1,10,null),this._boxMesh=new Qn(new Us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,a={}){const{size:c=256,position:d=FL}=a,f=this._renderer;this._setSize(c);const h=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);const v=f.autoClear,g=f.autoClearColor,_=f.autoClearDepth,M=f.autoClearStencil,w=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,w===null&&(e.background=f.getClearColor(UL));const y=new qh(r,o,m);return y.position.copy(d),y.update(f,e),f.autoClear=v,f.autoClearColor=g,f.autoClearDepth=_,f.autoClearStencil=M,e.background=w,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xx,Wy(e))}_fromTexture(e,t){e.mapping===Do||e.mapping===Za?this._setSize(e.image.length===0?xx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=_x(e,!1,!1),r=Math.log2(e)-DL;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=_x(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){const o=this._boxMesh,a=this._cubeCamera;o.material=r,a.renderTarget=e,a.activeMipmapLevel=t;const c=e.width>>t;e.viewport.set(0,0,c,c),a.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Do||e.mapping===Za?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sx()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=OL(),this._integrationMaterial=kL());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/dS);for(let c=0;c<=r;c++){const d=du.lodToRoughness(c,r);if(c>r-IL)a.roughness.value=d,this._renderCube(e,c,this._integrationMaterial);else{const f=d>0?Math.log2(t)+.5*Math.log2(6/(uS*Math.pow(d,4)))+.5:0;o.roughness.value=d,o.lodBias.value=f,this._renderCube(e,c,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=BL());const r=this._blurMaterial,o=r.uniforms,a=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=a.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(a,0,r)}}function _x(n,e,t){return new jp(n,{minFilter:Qr,generateMipmaps:e,type:er,colorSpace:lu,depthBuffer:t})}function ll(n,e,t){return new Ns({name:n,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:ei,blending:Ro,depthTest:!1,depthWrite:!1})}function OL(){return ll("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uS}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kL(){return ll("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dS}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function BL(){return ll("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${NL}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function yx(){return ll("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Sx(){return ll("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zL(n){let e=new WeakMap,t=new WeakMap,r=null;function o(g,_=!1){return g==null?null:_?c(g):a(g)}function a(g){if(g&&g.isTexture){const _=g.mapping;if(_===vf||_===xf)if(e.has(g)){const M=e.get(g).texture;return d(M,g.mapping)}else{const M=g.image;if(M&&M.height>0){const w=new jp(M.height);return w.fromEquirectangularTexture(n,g),e.set(g,w),g.addEventListener("dispose",h),d(w.texture,g.mapping)}else return null}}return g}function c(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){const _=g.mapping,M=_===vf||_===xf,w=_===Do||_===Za;if(M||w){let y=t.get(g);const S=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==S)return r===null&&(r=new du(n)),y=M?r.fromEquirectangular(g,y):r.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,t.set(g,y),y.texture;if(y!==void 0)return y.texture;{const R=g.image;return M&&R&&R.height>0||w&&R&&f(R)?(r===null&&(r=new du(n)),y=M?r.fromEquirectangular(g):r.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,t.set(g,y),g.addEventListener("dispose",m),y.texture):null}}}return g}function d(g,_){return _===vf?g.mapping=Do:_===xf&&(g.mapping=Za),g}function f(g){let _=0;const M=6;for(let w=0;w<M;w++)g[w]!==void 0&&_++;return _===M}function h(g){const _=g.target;_.removeEventListener("dispose",h);const M=e.get(_);M!==void 0&&(e.delete(_),M.dispose())}function m(g){const _=g.target;_.removeEventListener("dispose",m);const M=t.get(_);M!==void 0&&(t.delete(_),M.dispose())}function v(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:v}}function VL(n){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=n.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Zc("WebGLRenderer: "+r+" extension not supported."),o}}}function HL(n,e,t,r){const o={},a=new WeakMap,c=new FinalizationRegistry(M=>delete o[M]);function d(M){f(M.target)}function f(M){M.index!==null&&e.remove(M.index);for(const y in M.attributes)e.remove(M.attributes[y]);M.removeEventListener("dispose",d),delete o[M.id],c.unregister(M);const w=a.get(M);w&&(e.remove(w),a.delete(M)),r.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function h(M,w){return o[w.id]!==void 0||(w.addEventListener("dispose",d),o[w.id]=new WeakRef(w),c.register(w,w.id,w),t.memory.geometries++),w}function m(M){const w=M.attributes;for(const y in w)e.update(w[y],n.ARRAY_BUFFER)}function v(M){const w=M.index,y=M.attributes.position;let S=0;if(y===void 0)return;const R=w!==null?w.array.length:y.array.length/3-1,D=y.count>=65535?Zy:$y,C=new D(Math.ceil(R/3)*6,1),L=C.array;if(w!==null){const E=w.array;S=w.version;for(let P=0,q=0;P<R;P+=3){const B=E[P+0],W=E[P+1],ie=E[P+2];L[q++]=B,L[q++]=W,L[q++]=W,L[q++]=ie,L[q++]=ie,L[q++]=B}}else{S=y.version;for(let E=0,P=0;E<R;E+=3){const q=E+0,B=E+1,W=E+2;L[P++]=q,L[P++]=B,L[P++]=B,L[P++]=W,L[P++]=W,L[P++]=q}}C.version=S;const N=a.get(M);N&&e.remove(N),a.set(M,C)}function g(M){const w=a.get(M);if(w){const y=M.index;y!==null&&w.version<y.version&&v(M)}else v(M);return a.get(M)}function _(){for(const M in o){const w=o[M].deref();w!==void 0&&f(w)}}return{get:h,update:m,getWireframeAttribute:g,dispose:_}}function GL(n,e,t){let r;function o(v){r=v}let a,c;function d(v){a=v.type,c=v.bytesPerElement}function f(v,g){n.drawElements(r,g,a,v*c),t.update(g,r,1)}function h(v,g,_){_!==0&&(n.drawElementsInstanced(r,g,a,v*c,_),t.update(g,r,_))}function m(v,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,a,v,0,_);let w=0;for(let y=0;y<_;y++)w+=g[y];t.update(w,r,1)}this.setMode=o,this.setIndex=d,this.render=f,this.renderInstances=h,this.renderMultiDraw=m}function WL(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,c,d){switch(t.calls++,c){case n.TRIANGLES:t.triangles+=d*(a/3);break;case n.LINES:t.lines+=d*(a/2);break;case n.LINE_STRIP:t.lines+=d*(a-1);break;case n.LINE_LOOP:t.lines+=d*a;break;case n.POINTS:t.points+=d*a;break;default:Ot("WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function XL(n,e,t){const r=new WeakMap,o=new sn;function a(c,d,f){const h=c.morphTargetInfluences,m=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=m!==void 0?m.length:0;let g=r.get(d);if(g===void 0||g.count!==v){let B=function(){P.dispose(),r.delete(d),d.removeEventListener("dispose",B)};var _=B;g!==void 0&&g.texture.dispose();const M=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],R=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let C=0;M===!0&&(C=1),w===!0&&(C=2),y===!0&&(C=3);let L=d.attributes.position.count*C,N=1;L>e.maxTextureSize&&(N=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const E=new Float32Array(L*N*4*v),P=new Yy(E,L,N,v);P.type=qi,P.needsUpdate=!0;const q=C*4;for(let W=0;W<v;W++){const ie=S[W],ce=R[W],V=D[W],oe=L*N*4*W;for(let de=0;de<ie.count;de++){const X=de*q;M===!0&&(o.fromBufferAttribute(ie,de),E[oe+X+0]=o.x,E[oe+X+1]=o.y,E[oe+X+2]=o.z,E[oe+X+3]=0),w===!0&&(o.fromBufferAttribute(ce,de),E[oe+X+4]=o.x,E[oe+X+5]=o.y,E[oe+X+6]=o.z,E[oe+X+7]=0),y===!0&&(o.fromBufferAttribute(V,de),E[oe+X+8]=o.x,E[oe+X+9]=o.y,E[oe+X+10]=o.z,E[oe+X+11]=V.itemSize===4?o.w:1)}}g={count:v,texture:P,size:new Pt(L,N)},r.set(d,g),d.addEventListener("dispose",B)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",c.morphTexture,t);else{let M=0;for(let y=0;y<h.length;y++)M+=h[y];const w=d.morphTargetsRelative?1:1-M;f.getUniforms().setValue(n,"morphTargetBaseInfluence",w),f.getUniforms().setValue(n,"morphTargetInfluences",h)}f.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),f.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:a}}function jL(n,e,t,r,o){let a=new WeakMap;function c(h){const m=o.render.frame,v=h.geometry,g=e.get(h,v);if(a.get(g)!==m&&(e.update(g),a.set(g,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",f)===!1&&h.addEventListener("dispose",f),a.get(h)!==m&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),a.set(h,m))),h.isSkinnedMesh){const _=h.skeleton;a.get(_)!==m&&(_.update(),a.set(_,m))}return g}function d(){a=new WeakMap}function f(h){const m=h.target;m.removeEventListener("dispose",f),r.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:c,dispose:d}}const YL={[Ay]:"LINEAR_TONE_MAPPING",[Ry]:"REINHARD_TONE_MAPPING",[by]:"CINEON_TONE_MAPPING",[Np]:"ACES_FILMIC_TONE_MAPPING",[Py]:"AGX_TONE_MAPPING",[Ly]:"NEUTRAL_TONE_MAPPING",[Cy]:"CUSTOM_TONE_MAPPING"};function qL(n,e,t,r,o,a){const c=new Qi(e,t,{type:n,depthBuffer:o,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,f=null,h=null;const m=new Er;m.setAttribute("position",new Sr([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Sr([0,2,0,0,2,0],2));const v=new Ub({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Qn(m,v),_=new aS(-1,1,1,-1,0,1);let M=null,w=null,y=!1,S,R=null,D=[],C=!1;this.setSize=function(L,N){c.setSize(L,N),d!==null&&d.setSize(L,N),f!==null&&f.setSize(L,N);for(let E=0;E<D.length;E++){const P=D[E];P.setSize&&P.setSize(L,N)}},this.setEffects=function(L){D=L,C=D.length>0&&D[0].isRenderPass===!0;const N=c.width,E=c.height;D.length>0&&d===null&&(d=new Qi(N,E,{type:er,depthBuffer:!1,stencilBuffer:!1}),f=new Qi(N,E,{type:er,depthBuffer:!1,stencilBuffer:!1}));const P=o===!0&&D.some(q=>q.needsDepthTexture===!0);P!==(c.depthTexture!==null)&&(P===!0&&h===null&&(h=new Io(N,E),a===!0&&(h.format=Jr,h.type=No)),c.dispose(),c.depthTexture=P?h:null,c.resolveDepthBuffer=P,c.storeMultisampledDepthBuffer=P);for(let q=0;q<D.length;q++){const B=D[q];B.setSize&&B.setSize(N,E),P&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(h)}},this.begin=function(L,N){if(y||L.toneMapping===_r&&D.length===0)return!1;if(R=N,N!==null){const E=N.width,P=N.height;(c.width!==E||c.height!==P)&&this.setSize(E,P)}return C===!1&&L.setRenderTarget(c),S=L.toneMapping,L.toneMapping=_r,!0},this.hasRenderPass=function(){return C},this.end=function(L,N){L.toneMapping=S,y=!0;let E=c,P=d;for(let q=0;q<D.length;q++){const B=D[q];B.enabled!==!1&&(B.render(L,P,E,N),B.needsSwap!==!1&&(E=P,P=P===d?f:d))}if(M!==L.outputColorSpace||w!==L.toneMapping){M=L.outputColorSpace,w=L.toneMapping,v.defines={},Rt.getTransfer(M)===zt&&(v.defines.SRGB_TRANSFER="");const q=YL[w];q&&(v.defines[q]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=E.texture,L.setRenderTarget(R),L.render(g,_),R=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){c.dispose(),d!==null&&d.dispose(),f!==null&&f.dispose(),m.dispose(),v.dispose()}}const fS=new Vn,hS=new Io(1,1),pS=new nS(1),mS=new Yy,gS=new fb,vS=new tS,Mx=[],Ex=[],wx=new Float32Array(16),Tx=new Float32Array(9),Ax=new Float32Array(4);function Vo(n,e,t){const r=n[0];if(r<=0||r>0)return n;const o=e*t;let a=Mx[o];if(a===void 0&&(a=new Float32Array(o),Mx[o]=a),e!==0){r.toArray(a,0);for(let c=1,d=0;c!==e;++c)d+=t,n[c].toArray(a,d)}return a}function yn(n,e){if(n.length!==e.length)return!1;for(let t=0,r=n.length;t<r;t++)if(n[t]!==e[t])return!1;return!0}function Sn(n,e){for(let t=0,r=e.length;t<r;t++)n[t]=e[t]}function yu(n,e){let t=Ex[e];t===void 0&&(t=new Int32Array(e),Ex[e]=t);for(let r=0;r!==e;++r)t[r]=n.allocateTextureUnit();return t}function KL(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $L(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2fv(this.addr,e),Sn(t,e)}}function ZL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;n.uniform3fv(this.addr,e),Sn(t,e)}}function QL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4fv(this.addr,e),Sn(t,e)}}function JL(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(yn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(yn(t,r))return;Ax.set(r),n.uniformMatrix2fv(this.addr,!1,Ax),Sn(t,r)}}function e3(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(yn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(yn(t,r))return;Tx.set(r),n.uniformMatrix3fv(this.addr,!1,Tx),Sn(t,r)}}function t3(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(yn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(yn(t,r))return;wx.set(r),n.uniformMatrix4fv(this.addr,!1,wx),Sn(t,r)}}function n3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function i3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2iv(this.addr,e),Sn(t,e)}}function r3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3iv(this.addr,e),Sn(t,e)}}function s3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4iv(this.addr,e),Sn(t,e)}}function o3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function a3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2uiv(this.addr,e),Sn(t,e)}}function l3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3uiv(this.addr,e),Sn(t,e)}}function c3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4uiv(this.addr,e),Sn(t,e)}}function Su(n){return n.version===0&&(n.compareFunction=Hy,n.needsUpdate=!0),n}function u3(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let a;this.type===n.SAMPLER_2D_SHADOW?a=Su(hS):a=fS,t.setTexture2D(e||a,o)}function d3(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||gS,o)}function f3(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Su(pS):a=vS,t.setTextureCube(e||a,o)}function h3(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||mS,o)}function p3(n){switch(n){case 5126:return KL;case 35664:return $L;case 35665:return ZL;case 35666:return QL;case 35674:return JL;case 35675:return e3;case 35676:return t3;case 5124:case 35670:return n3;case 35667:case 35671:return i3;case 35668:case 35672:return r3;case 35669:case 35673:return s3;case 5125:return o3;case 36294:return a3;case 36295:return l3;case 36296:return c3;case 35678:case 36198:case 36298:case 36306:case 35682:return u3;case 35679:case 36299:case 36307:return d3;case 35680:case 36300:case 36308:case 36293:return f3;case 36289:case 36303:case 36311:case 36292:return h3}}function m3(n,e){n.uniform1fv(this.addr,e)}function g3(n,e){const t=Vo(e,this.size,2);n.uniform2fv(this.addr,t)}function v3(n,e){const t=Vo(e,this.size,3);n.uniform3fv(this.addr,t)}function x3(n,e){const t=Vo(e,this.size,4);n.uniform4fv(this.addr,t)}function _3(n,e){const t=Vo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function y3(n,e){const t=Vo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function S3(n,e){const t=Vo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function M3(n,e){n.uniform1iv(this.addr,e)}function E3(n,e){n.uniform2iv(this.addr,e)}function w3(n,e){n.uniform3iv(this.addr,e)}function T3(n,e){n.uniform4iv(this.addr,e)}function A3(n,e){n.uniform1uiv(this.addr,e)}function R3(n,e){n.uniform2uiv(this.addr,e)}function b3(n,e){n.uniform3uiv(this.addr,e)}function C3(n,e){n.uniform4uiv(this.addr,e)}function P3(n,e,t){const r=this.cache,o=e.length,a=yu(t,o);yn(r,a)||(n.uniform1iv(this.addr,a),Sn(r,a));let c;this.type===n.SAMPLER_2D_SHADOW?c=Su(hS):c=fS;for(let d=0;d!==o;++d)t.setTexture2D(e[d]||c,a[d])}function L3(n,e,t){const r=this.cache,o=e.length,a=yu(t,o);yn(r,a)||(n.uniform1iv(this.addr,a),Sn(r,a));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||gS,a[c])}function D3(n,e,t){const r=this.cache,o=e.length,a=yu(t,o);yn(r,a)||(n.uniform1iv(this.addr,a),Sn(r,a));let c;this.type===n.SAMPLER_CUBE_SHADOW?c=Su(pS):c=vS;for(let d=0;d!==o;++d)t.setTextureCube(e[d]||c,a[d])}function N3(n,e,t){const r=this.cache,o=e.length,a=yu(t,o);yn(r,a)||(n.uniform1iv(this.addr,a),Sn(r,a));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||mS,a[c])}function I3(n){switch(n){case 5126:return m3;case 35664:return g3;case 35665:return v3;case 35666:return x3;case 35674:return _3;case 35675:return y3;case 35676:return S3;case 5124:case 35670:return M3;case 35667:case 35671:return E3;case 35668:case 35672:return w3;case 35669:case 35673:return T3;case 5125:return A3;case 36294:return R3;case 36295:return b3;case 36296:return C3;case 35678:case 36198:case 36298:case 36306:case 35682:return P3;case 35679:case 36299:case 36307:return L3;case 35680:case 36300:case 36308:case 36293:return D3;case 36289:case 36303:case 36311:case 36292:return N3}}class F3{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=p3(t.type)}}class U3{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I3(t.type)}}class O3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let a=0,c=o.length;a!==c;++a){const d=o[a];d.setValue(e,t[d.id],r)}}}const Hf=/(\w+)(\])?(\[|\.)?/g;function Rx(n,e){n.seq.push(e),n.map[e.id]=e}function k3(n,e,t){const r=n.name,o=r.length;for(Hf.lastIndex=0;;){const a=Hf.exec(r),c=Hf.lastIndex;let d=a[1];const f=a[2]==="]",h=a[3];if(f&&(d=d|0),h===void 0||h==="["&&c+2===o){Rx(t,h===void 0?new F3(d,n,e):new U3(d,n,e));break}else{let v=t.map[d];v===void 0&&(v=new O3(d),Rx(t,v)),t=v}}}class Qc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const d=e.getActiveUniform(t,c),f=e.getUniformLocation(t,d.name);k3(d,f,this)}const o=[],a=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(c):a.push(c);o.length>0&&(this.seq=o.concat(a))}setValue(e,t,r,o){const a=this.map[t];a!==void 0&&a.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let a=0,c=t.length;a!==c;++a){const d=t[a],f=r[d.id];f.needsUpdate!==!1&&d.setValue(e,f.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,a=e.length;o!==a;++o){const c=e[o];c.id in t&&r.push(c)}return r}}function bx(n,e,t){const r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}const B3=37297;let z3=0;function V3(n,e){const t=n.split(`
`),r=[],o=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let c=o;c<a;c++){const d=c+1;r.push(`${d===e?">":" "} ${d}: ${t[c]}`)}return r.join(`
`)}const Cx=new dt;function H3(n){Rt._getMatrix(Cx,Rt.workingColorSpace,n);const e=`mat3( ${Cx.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(n)){case cu:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Px(n,e,t){const r=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(r&&a==="")return"";const c=/ERROR: 0:(\d+)/.exec(a);if(c){const d=parseInt(c[1]);return t.toUpperCase()+`

`+a+`

`+V3(n.getShaderSource(e),d)}else return a}function G3(n,e){const t=H3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const W3={[Ay]:"Linear",[Ry]:"Reinhard",[by]:"Cineon",[Np]:"ACESFilmic",[Py]:"AgX",[Ly]:"Neutral",[Cy]:"Custom"};function X3(n,e){const t=W3[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vc=new ae;function j3(){Rt.getLuminanceCoefficients(Vc);const n=Vc.x.toFixed(4),e=Vc.y.toFixed(4),t=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function q3(n){const e=[];for(const t in n){const r=n[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function K3(n,e){const t={},r=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const a=n.getActiveAttrib(e,o),c=a.name;let d=1;a.type===n.FLOAT_MAT2&&(d=2),a.type===n.FLOAT_MAT3&&(d=3),a.type===n.FLOAT_MAT4&&(d=4),t[c]={type:a.type,location:n.getAttribLocation(e,c),locationSize:d}}return t}function Ua(n){return n!==""}function Lx(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(n){return n.replace($3,Z3)}function Z3(n,e){const t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Kh(t)}const Q3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nx(n){return n.replace(Q3,J3)}function J3(n,e,t,r){let o="";for(let a=parseInt(e);a<parseInt(t);a++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function Ix(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const e2={[jc]:"SHADOWMAP_TYPE_PCF",[Fa]:"SHADOWMAP_TYPE_VSM"};function t2(n){return e2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const n2={[Za]:"ENVMAP_MODE_REFRACTION"};function i2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":n2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const r2={[Ty]:"ENVMAP_BLENDING_MULTIPLY",[PR]:"ENVMAP_BLENDING_MIX",[LR]:"ENVMAP_BLENDING_ADD"};function s2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":r2[n.combine]||"ENVMAP_BLENDING_NONE"}function o2(n,e,t,r){const o=n.getContext(),a=t.defines;let c=t.vertexShader,d=t.fragmentShader;const f=t2(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=i2(t),v=s2(t),g=Y3(t),_=q3(a),M=o.createProgram();let w,y,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ua).join(`
`),w.length>0&&(w+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ua).join(`
`),y.length>0&&(y+=`
`)):(w=[Ix(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),y=[Ix(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+v:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_r?"#define TONE_MAPPING":"",t.toneMapping!==_r?mt.tonemapping_pars_fragment:"",t.toneMapping!==_r?X3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,G3("linearToOutputTexel",t.outputColorSpace),j3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ua).join(`
`)),c=Kh(c),c=Lx(c,t),c=Dx(c,t),d=Kh(d),d=Lx(d,t),d=Dx(d,t),c=Nx(c),d=Nx(d),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,w=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,y=["#define varying in",t.glslVersion===Wv?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const R=S+w+c,D=S+y+d,C=bx(o,o.VERTEX_SHADER,R),L=bx(o,o.FRAGMENT_SHADER,D);o.attachShader(M,C),o.attachShader(M,L),t.index0AttributeName!==void 0?o.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(M,0,"position"),o.linkProgram(M);function N(B){if(n.debug.checkShaderErrors){const W=o.getProgramInfoLog(M)||"",ie=o.getShaderInfoLog(C)||"",ce=o.getShaderInfoLog(L)||"",V=W.trim(),oe=ie.trim(),de=ce.trim();let X=!0,$=!0;if(o.getProgramParameter(M,o.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,M,C,L);else{const Y=Px(o,C,"vertex"),K=Px(o,L,"fragment");Ot("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(M,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+V+`
`+Y+`
`+K)}else V!==""?lt("WebGLProgram: Program Info Log:",V):(oe===""||de==="")&&($=!1);$&&(B.diagnostics={runnable:X,programLog:V,vertexShader:{log:oe,prefix:w},fragmentShader:{log:de,prefix:y}})}o.deleteShader(C),o.deleteShader(L),E=new Qc(o,M),P=K3(o,M)}let E;this.getUniforms=function(){return E===void 0&&N(this),E};let P;this.getAttributes=function(){return P===void 0&&N(this),P};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=o.getProgramParameter(M,B3)),q},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z3++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=C,this.fragmentShader=L,this}let a2=0;class l2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new c2(e),t.set(e,r)),r}}class c2{constructor(e){this.id=a2++,this.code=e,this.usedTimes=0}}function u2(n){return n===Ds||n===ou||n===au}function d2(n,e,t,r,o,a){const c=new qy,d=new l2,f=new Set,h=[],m=new Map,v=r.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return f.add(E),E===0?"uv":`uv${E}`}function M(E,P,q,B,W,ie){const ce=B.fog,V=W.geometry,oe=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,de=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,X=e.get(E.envMap||oe,de),$=g[E.type];let Y=r.precision;E.precision!==null&&(Y=r.getMaxPrecision(E.precision),Y!==E.precision&&lt("WebGLProgram.getParameters:",E.precision,"not supported, using",Y,"instead."));const K=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,F=K!==void 0?K.length:0;let Q=0;V.morphAttributes.position!==void 0&&(Q=1),V.morphAttributes.normal!==void 0&&(Q=2),V.morphAttributes.color!==void 0&&(Q=3);let Ce,ne,ge,xe;if($){const ke=Yi[$];Ce=ke.vertexShader,ne=ke.fragmentShader}else{Ce=E.vertexShader,ne=E.fragmentShader;const ke=d.getVertexShaderStage(E),At=d.getFragmentShaderStage(E);d.update(E,ke,At),ge=ke.id,xe=At.id}const Fe=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),ze=W.isInstancedMesh===!0,St=W.isBatchedMesh===!0,tt=!!E.map,wt=!!E.matcap,Ct=!!X,ft=Ct&&X.isPMREMTexture===!0,Ve=!!E.aoMap,gt=!!E.lightMap,vt=!!E.bumpMap&&E.wireframe===!1,Tt=!!E.normalMap,kt=!!E.displacementMap,Ft=!!E.emissiveMap,Yt=!!E.metalnessMap,qt=!!E.roughnessMap,hn=E.anisotropy>0,G=E.clearcoat>0,xt=E.diffuseRoughness>0,Dt=E.dispersion>0,Vt=E.retroreflectivity>0,Ne=E.iridescence>0,on=E.sheen>0,nt=E.transmission>0,st=hn&&!!E.anisotropyMap,I=G&&!!E.clearcoatMap,A=G&&!!E.clearcoatNormalMap,ee=G&&!!E.clearcoatRoughnessMap,Me=xt&&!!E.diffuseRoughnessMap,me=Ne&&!!E.iridescenceMap,Re=Ne&&!!E.iridescenceThicknessMap,Le=on&&!!E.sheenColorMap,fe=on&&!!E.sheenRoughnessMap,he=!!E.specularMap,Te=!!E.specularColorMap,O=!!E.specularIntensityMap,pe=nt&&!!E.transmissionMap,ue=nt&&!!E.thicknessMap,Pe=!!E.gradientMap,we=!!E.alphaMap,be=E.alphaTest>0,Ze=!!E.alphaHash,ht=!!E.extensions;let Se=_r;E.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(Se=n.toneMapping);const et=ft?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ct={shaderID:$,shaderType:E.type,shaderName:E.name,vertexShader:Ce,fragmentShader:ne,defines:E.defines,customVertexShaderID:ge,customFragmentShaderID:xe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:Y,batching:St,batchingColor:St&&W._colorsTexture!==null,instancing:ze,instancingColor:ze&&W.instanceColor!==null,instancingMorph:ze&&W.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:tt,matcap:wt,envMap:Ct,envMapMode:Ct&&X.mapping,envMapPMREM:ft,envMapMaxLod:ft?et.length-1:null,envMapSize:ft?et[0].width:null,aoMap:Ve,lightMap:gt,bumpMap:vt,normalMap:Tt,displacementMap:kt,emissiveMap:Ft,normalMapObjectSpace:Tt&&E.normalMapType===IR,normalMapTangentSpace:Tt&&E.normalMapType===jh,packedNormalMap:Tt&&E.normalMapType===jh&&u2(E.normalMap.format),metalnessMap:Yt,roughnessMap:qt,anisotropy:hn,anisotropyMap:st,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:ee,diffuseRoughness:xt,diffuseRoughnessMap:Me,dispersion:Dt,retroreflection:Vt,iridescence:Ne,iridescenceMap:me,iridescenceThicknessMap:Re,sheen:on,sheenColorMap:Le,sheenRoughnessMap:fe,specularMap:he,specularColorMap:Te,specularIntensityMap:O,transmission:nt,transmissionMap:pe,thicknessMap:ue,gradientMap:Pe,opaque:E.transparent===!1&&E.blending===Va&&E.alphaToCoverage===!1,alphaMap:we,alphaTest:be,alphaHash:Ze,combine:E.combine,mapUv:tt&&_(E.map.channel),aoMapUv:Ve&&_(E.aoMap.channel),lightMapUv:gt&&_(E.lightMap.channel),bumpMapUv:vt&&_(E.bumpMap.channel),normalMapUv:Tt&&_(E.normalMap.channel),displacementMapUv:kt&&_(E.displacementMap.channel),emissiveMapUv:Ft&&_(E.emissiveMap.channel),metalnessMapUv:Yt&&_(E.metalnessMap.channel),roughnessMapUv:qt&&_(E.roughnessMap.channel),anisotropyMapUv:st&&_(E.anisotropyMap.channel),clearcoatMapUv:I&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:A&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&_(E.diffuseRoughnessMap.channel),iridescenceMapUv:me&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:fe&&_(E.sheenRoughnessMap.channel),specularMapUv:he&&_(E.specularMap.channel),specularColorMapUv:Te&&_(E.specularColorMap.channel),specularIntensityMapUv:O&&_(E.specularIntensityMap.channel),transmissionMapUv:pe&&_(E.transmissionMap.channel),thicknessMapUv:ue&&_(E.thicknessMap.channel),alphaMapUv:we&&_(E.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Tt||hn),vertexNormals:!!V.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!V.attributes.uv&&(tt||we),fog:!!ce,useFog:E.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||V.attributes.normal===void 0&&Tt===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:ve,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Q,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:ie.filter(ke=>ke.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&q.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:tt&&E.map.isVideoTexture===!0&&Rt.getTransfer(E.map.colorSpace)===zt,decodeVideoTextureEmissive:Ft&&E.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(E.emissiveMap.colorSpace)===zt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===mr,flipSided:E.side===ei,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ht&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&E.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ct.vertexUv1s=f.has(1),ct.vertexUv2s=f.has(2),ct.vertexUv3s=f.has(3),f.clear(),ct}function w(E){const P=[];if(E.shaderID?P.push(E.shaderID):(P.push(E.customVertexShaderID),P.push(E.customFragmentShaderID)),E.defines!==void 0)for(const q in E.defines)P.push(q),P.push(E.defines[q]);return E.isRawShaderMaterial===!1&&(y(P,E),S(P,E),P.push(n.outputColorSpace)),P.push(E.customProgramCacheKey),P.join()}function y(E,P){E.push(P.precision),E.push(P.outputColorSpace),E.push(P.envMapMode),E.push(P.envMapPMREM),E.push(P.envMapMaxLod),E.push(P.envMapSize),E.push(P.mapUv),E.push(P.alphaMapUv),E.push(P.lightMapUv),E.push(P.aoMapUv),E.push(P.bumpMapUv),E.push(P.normalMapUv),E.push(P.displacementMapUv),E.push(P.emissiveMapUv),E.push(P.metalnessMapUv),E.push(P.roughnessMapUv),E.push(P.anisotropyMapUv),E.push(P.clearcoatMapUv),E.push(P.clearcoatNormalMapUv),E.push(P.clearcoatRoughnessMapUv),E.push(P.diffuseRoughnessMapUv),E.push(P.iridescenceMapUv),E.push(P.iridescenceThicknessMapUv),E.push(P.sheenColorMapUv),E.push(P.sheenRoughnessMapUv),E.push(P.specularMapUv),E.push(P.specularColorMapUv),E.push(P.specularIntensityMapUv),E.push(P.transmissionMapUv),E.push(P.thicknessMapUv),E.push(P.combine),E.push(P.fogExp2),E.push(P.sizeAttenuation),E.push(P.morphTargetsCount),E.push(P.numSunLights),E.push(P.numDirLights),E.push(P.numPointLights),E.push(P.numSpotLights),E.push(P.numSpotLightMaps),E.push(P.numHemiLights),E.push(P.numRectAreaLights),E.push(P.numSunLightShadows),E.push(P.numDirLightShadows),E.push(P.numPointLightShadows),E.push(P.numSpotLightShadows),E.push(P.numSpotLightShadowsWithMaps),E.push(P.numLightProbes),E.push(P.numLightProbeGrids),E.push(P.shadowMapType),E.push(P.toneMapping),E.push(P.numClippingPlanes),E.push(P.numClipIntersection),E.push(P.depthPacking)}function S(E,P){c.disableAll(),P.instancing&&c.enable(0),P.instancingColor&&c.enable(1),P.instancingMorph&&c.enable(2),P.matcap&&c.enable(3),P.envMap&&c.enable(4),P.normalMapObjectSpace&&c.enable(5),P.normalMapTangentSpace&&c.enable(6),P.clearcoat&&c.enable(7),P.iridescence&&c.enable(8),P.alphaTest&&c.enable(9),P.vertexColors&&c.enable(10),P.vertexAlphas&&c.enable(11),P.vertexUv1s&&c.enable(12),P.vertexUv2s&&c.enable(13),P.vertexUv3s&&c.enable(14),P.vertexTangents&&c.enable(15),P.anisotropy&&c.enable(16),P.alphaHash&&c.enable(17),P.batching&&c.enable(18),P.dispersion&&c.enable(19),P.retroreflection&&c.enable(24),P.diffuseRoughness&&c.enable(25),P.batchingColor&&c.enable(20),P.gradientMap&&c.enable(21),P.packedNormalMap&&c.enable(22),P.vertexNormals&&c.enable(23),E.push(c.mask),c.disableAll(),P.fog&&c.enable(0),P.useFog&&c.enable(1),P.flatShading&&c.enable(2),P.logarithmicDepthBuffer&&c.enable(3),P.reversedDepthBuffer&&c.enable(4),P.skinning&&c.enable(5),P.morphTargets&&c.enable(6),P.morphNormals&&c.enable(7),P.morphColors&&c.enable(8),P.premultipliedAlpha&&c.enable(9),P.shadowMapEnabled&&c.enable(10),P.doubleSided&&c.enable(11),P.flipSided&&c.enable(12),P.useDepthPacking&&c.enable(13),P.dithering&&c.enable(14),P.transmission&&c.enable(15),P.sheen&&c.enable(16),P.opaque&&c.enable(17),P.pointsUvs&&c.enable(18),P.decodeVideoTexture&&c.enable(19),P.decodeVideoTextureEmissive&&c.enable(20),P.alphaToCoverage&&c.enable(21),P.numLightProbeGrids>0&&c.enable(22),P.hasPositionAttribute&&c.enable(23),E.push(c.mask)}function R(E){const P=g[E.type];let q;if(P){const B=Yi[P];q=Nb.clone(B.uniforms)}else q=E.uniforms;return q}function D(E,P){let q=m.get(P);return q!==void 0?++q.usedTimes:(q=new o2(n,P,E,o),h.push(q),m.set(P,q)),q}function C(E){if(--E.usedTimes===0){const P=h.indexOf(E);h[P]=h[h.length-1],h.pop(),m.delete(E.cacheKey),E.destroy()}}function L(E){d.remove(E)}function N(){d.dispose()}return{getParameters:M,getProgramCacheKey:w,getUniforms:R,acquireProgram:D,releaseProgram:C,releaseShaderCache:L,programs:h,dispose:N}}function f2(){let n=new WeakMap;function e(c){return n.has(c)}function t(c){let d=n.get(c);return d===void 0&&(d={},n.set(c,d)),d}function r(c){n.delete(c)}function o(c,d,f){n.get(c)[d]=f}function a(){n=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:a}}function h2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Fx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ux(){const n=[];let e=0;const t=[],r=[],o=[];function a(){e=0,t.length=0,r.length=0,o.length=0}function c(g){let _=0;return g.isInstancedMesh&&(_+=2),g.isSkinnedMesh&&(_+=1),_}function d(g,_,M,w,y,S){let R=n[e];return R===void 0?(R={id:g.id,object:g,geometry:_,material:M,materialVariant:c(g),groupOrder:w,renderOrder:g.renderOrder,z:y,group:S},n[e]=R):(R.id=g.id,R.object=g,R.geometry=_,R.material=M,R.materialVariant=c(g),R.groupOrder=w,R.renderOrder=g.renderOrder,R.z=y,R.group=S),e++,R}function f(g,_,M,w,y,S,R){R.reversedDepth===!0&&(y=-y);const D=d(g,_,M,w,y,S);M.transmission>0?r.push(D):M.transparent===!0?o.push(D):t.push(D)}function h(g,_,M,w,y,S){const R=d(g,_,M,w,y,S);M.transmission>0?r.unshift(R):M.transparent===!0?o.unshift(R):t.unshift(R)}function m(g,_){t.length>1&&t.sort(g||h2),r.length>1&&r.sort(_||Fx),o.length>1&&o.sort(_||Fx)}function v(){for(let g=e,_=n.length;g<_;g++){const M=n[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:r,transparent:o,init:a,push:f,unshift:h,finish:v,sort:m}}function p2(){let n=new WeakMap;function e(r,o){const a=n.get(r);let c;return a===void 0?(c=new Ux,n.set(r,[c])):o>=a.length?(c=new Ux,a.push(c)):c=a[o],c}function t(){n=new WeakMap}return{get:e,dispose:t}}function m2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ae,color:new bt};break;case"SpotLight":t={position:new ae,direction:new ae,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return n[e.id]=t,t}}}function g2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let v2=0;function x2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _2(n){const e=new m2,t=g2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new ae);const o=new ae,a=new Qt,c=new Qt;function d(h){let m=0,v=0,g=0;for(let ie=0;ie<9;ie++)r.probe[ie].set(0,0,0);let _=0,M=0,w=0,y=0,S=0,R=0,D=0,C=0,L=0,N=0,E=0,P=0,q=0,B=0;h.sort(x2);for(let ie=0,ce=h.length;ie<ce;ie++){const V=h[ie],oe=V.color,de=V.intensity,X=V.distance;let $=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===Ds?$=V.shadow.map.texture:$=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)m+=oe.r*de,v+=oe.g*de,g+=oe.b*de;else if(V.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(V.sh.coefficients[Y],de);B++}else if(V.isSunLight){const Y=e.get(V);if(Y.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const K=V.shadow,F=t.get(V);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),r.sunShadow[M]=F,r.sunShadowMap[M]=$;const Q=K.getViewportCount();for(let Ce=0;Ce<Q;Ce++)r.sunShadowMatrix[w+Ce]=K.getMatrix(Ce),r.sunShadowCascade[w+Ce]=K._cascadeData[Ce];w+=Q,M++}r.sun[_]=Y,_++}else if(V.isDirectionalLight){const Y=e.get(V);if(Y.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const K=V.shadow,F=t.get(V);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,r.directionalShadow[y]=F,r.directionalShadowMap[y]=$,r.directionalShadowMatrix[y]=V.shadow.matrix,L++}r.directional[y]=Y,y++}else if(V.isSpotLight){const Y=e.get(V);Y.position.setFromMatrixPosition(V.matrixWorld),Y.color.copy(oe).multiplyScalar(de),Y.distance=X,Y.coneCos=Math.cos(V.angle),Y.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),Y.decay=V.decay,r.spot[R]=Y;const K=V.shadow;if(V.map&&(r.spotLightMap[P]=V.map,P++,K.updateMatrices(V),V.castShadow&&q++),r.spotLightMatrix[R]=K.matrix,V.castShadow){const F=t.get(V);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,r.spotShadow[R]=F,r.spotShadowMap[R]=$,E++}R++}else if(V.isRectAreaLight){const Y=e.get(V);Y.color.copy(oe).multiplyScalar(de),Y.halfWidth.set(V.width*.5,0,0),Y.halfHeight.set(0,V.height*.5,0),r.rectArea[D]=Y,D++}else if(V.isPointLight){const Y=e.get(V);if(Y.color.copy(V.color).multiplyScalar(V.intensity),Y.distance=V.distance,Y.decay=V.decay,V.castShadow){const K=V.shadow,F=t.get(V);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,F.shadowCameraNear=K.camera.near,F.shadowCameraFar=K.camera.far,r.pointShadow[S]=F,r.pointShadowMap[S]=$,r.pointShadowMatrix[S]=V.shadow.matrix,N++}r.point[S]=Y,S++}else if(V.isHemisphereLight){const Y=e.get(V);Y.skyColor.copy(V.color).multiplyScalar(de),Y.groundColor.copy(V.groundColor).multiplyScalar(de),r.hemi[C]=Y,C++}}D>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Be.LTC_FLOAT_1,r.rectAreaLTC2=Be.LTC_FLOAT_2):(r.rectAreaLTC1=Be.LTC_HALF_1,r.rectAreaLTC2=Be.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=v,r.ambient[2]=g;const W=r.hash;(W.sunLength!==_||W.directionalLength!==y||W.pointLength!==S||W.spotLength!==R||W.rectAreaLength!==D||W.hemiLength!==C||W.numSunShadows!==M||W.numDirectionalShadows!==L||W.numPointShadows!==N||W.numSpotShadows!==E||W.numSpotMaps!==P||W.numLightProbes!==B)&&(r.sun.length=_,r.directional.length=y,r.spot.length=R,r.rectArea.length=D,r.point.length=S,r.hemi.length=C,r.sunShadow.length=M,r.sunShadowMap.length=M,r.sunShadowMatrix.length=w,r.sunShadowCascade.length=w,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.directionalShadowMatrix.length=L,r.pointShadow.length=N,r.pointShadowMap.length=N,r.pointShadowMatrix.length=N,r.spotShadow.length=E,r.spotShadowMap.length=E,r.spotLightMatrix.length=E+P-q,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=q,r.numLightProbes=B,W.sunLength=_,W.directionalLength=y,W.pointLength=S,W.spotLength=R,W.rectAreaLength=D,W.hemiLength=C,W.numSunShadows=M,W.numDirectionalShadows=L,W.numPointShadows=N,W.numSpotShadows=E,W.numSpotMaps=P,W.numLightProbes=B,r.version=v2++)}function f(h,m){let v=0,g=0,_=0,M=0,w=0,y=0;const S=m.matrixWorldInverse;for(let R=0,D=h.length;R<D;R++){const C=h[R];if(C.isSunLight){const L=r.sun[v];L.direction.setFromMatrixPosition(C.matrixWorld),L.direction.transformDirection(S),v++}else if(C.isDirectionalLight){const L=r.directional[g];L.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),L.direction.sub(o),L.direction.transformDirection(S),g++}else if(C.isSpotLight){const L=r.spot[M];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(S),L.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),L.direction.sub(o),L.direction.transformDirection(S),M++}else if(C.isRectAreaLight){const L=r.rectArea[w];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(S),c.identity(),a.copy(C.matrixWorld),a.premultiply(S),c.extractRotation(a),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),L.halfWidth.applyMatrix4(c),L.halfHeight.applyMatrix4(c),w++}else if(C.isPointLight){const L=r.point[_];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(S),_++}else if(C.isHemisphereLight){const L=r.hemi[y];L.direction.setFromMatrixPosition(C.matrixWorld),L.direction.transformDirection(S),y++}}}return{setup:d,setupView:f,state:r}}function Ox(n){const e=new _2(n),t=[],r=[],o=[];function a(v){m.camera=v,t.length=0,r.length=0,o.length=0}function c(v){v.isLightProbeGrid?o.push(v):t.push(v)}function d(v){r.push(v)}function f(){e.setup(t),o.sort((v,g)=>v.priority-g.priority||v.id-g.id)}function h(v){e.setupView(t,v)}const m={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:m,setupLights:f,setupLightsView:h,pushLight:c,pushShadow:d}}function y2(n){let e=new WeakMap;function t(o,a=0){const c=e.get(o);let d;return c===void 0?(d=new Ox(n),e.set(o,[d])):a>=c.length?(d=new Ox(n),c.push(d)):d=c[a],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const S2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M2=`uniform sampler2D shadow_pass;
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
}`,E2=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],w2=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],kx=new Qt,Ca=new ae,Gf=new ae;function T2(n,e,t){let r=new tl;const o=new Pt,a=new Pt,c=new sn,d=new Ob,f=new kb,h={},m=t.maxTextureSize,v={[Ls]:ei,[ei]:Ls,[mr]:mr},g=new Ns({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:S2,fragmentShader:M2}),_=g.clone();_.defines.HORIZONTAL_PASS=1;const M=new Er;M.setAttribute("position",new es(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Qn(M,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jc;let S=this.type;this.render=function(N,E,P){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||N.length===0)return;this.type===dR&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jc);const q=n.getRenderTarget(),B=n.getActiveCubeFace(),W=n.getActiveMipmapLevel(),ie=n.state;ie.setBlending(Ro),ie.buffers.depth.getReversed()===!0?ie.buffers.color.setClear(0,0,0,0):ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);const ce=S!==this.type;ce&&E.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(oe=>oe.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,oe=N.length;V<oe;V++){const de=N[V],X=de.shadow;if(X===void 0){lt("WebGLShadowMap:",de,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;o.copy(X.mapSize);const $=X.getFrameExtents();o.multiply($),a.copy(X.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(a.x=Math.floor(m/$.x),o.x=a.x*$.x,X.mapSize.x=a.x),o.y>m&&(a.y=Math.floor(m/$.y),o.y=a.y*$.y,X.mapSize.y=a.y));const Y=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||ce===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Fa){if(de.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Qi(o.x,o.y,{format:Ds,type:er,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),X.map.texture.name=de.name+".shadowMap",X.map.depthTexture=new Io(o.x,o.y,qi),X.map.depthTexture.name=de.name+".shadowMapDepth",X.map.depthTexture.format=is,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Pn,X.map.depthTexture.magFilter=Pn}else de.isPointLight?(X.map=new jp(o.x),X.map.depthTexture=new nS(o.x,Ji)):(X.map=new Qi(o.x,o.y),X.map.depthTexture=new Io(o.x,o.y,Ji)),X.map.depthTexture.name=de.name+".shadowMap",X.map.depthTexture.format=is,this.type===jc?(X.map.depthTexture.compareFunction=Y?Vy:zy,X.map.depthTexture.minFilter=Jn,X.map.depthTexture.magFilter=Jn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Pn,X.map.depthTexture.magFilter=Pn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==o.x||X.map.height!==o.y)&&X.map.setSize(o.x,o.y);const K=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();de.isPointLight!==!0&&X.updateMatrices(de,P);const F=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:P.layers;for(let Q=0;Q<K;Q++){const Ce=X.getCamera(Q);if(de.isPointLight){const ne=X.camera,ge=X.matrix,xe=de.distance||ne.far;xe!==ne.far&&(ne.far=xe,ne.updateProjectionMatrix()),Ca.setFromMatrixPosition(de.matrixWorld),ne.position.copy(Ca),Gf.copy(ne.position),Gf.add(E2[Q]),ne.up.copy(w2[Q]),ne.lookAt(Gf),ne.updateMatrixWorld(),ge.makeTranslation(-Ca.x,-Ca.y,-Ca.z),kx.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),X._frustum.setFromProjectionMatrix(kx,ne.coordinateSystem,ne.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(X.map),n.clear());const ne=X.getViewport(Q);c.set(a.x*ne.x,a.y*ne.y,a.x*ne.z,a.y*ne.w),ie.viewport(c)}r=X.getFrustum(Q),C(E,P,Ce,de,F,this.type)}X.isPointLightShadow!==!0&&this.type===Fa&&R(X,P),X.needsUpdate=!1}S=this.type,y.needsUpdate=!1,n.setRenderTarget(q,B,W)};function R(N,E){const P=e.update(w);g.defines.VSM_SAMPLES!==N.blurSamples&&(g.defines.VSM_SAMPLES=N.blurSamples,_.defines.VSM_SAMPLES=N.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),N.mapPass===null?N.mapPass=new Qi(o.x,o.y,{format:Ds,type:er}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),g.uniforms.shadow_pass.value=N.map.depthTexture,g.uniforms.resolution.value.set(N.map.width,N.map.height),g.uniforms.radius.value=N.radius,n.setRenderTarget(N.mapPass),n.clear(),n.renderBufferDirect(E,null,P,g,w,null),_.uniforms.shadow_pass.value=N.mapPass.texture,_.uniforms.resolution.value.set(N.map.width,N.map.height),_.uniforms.radius.value=N.radius,n.setRenderTarget(N.map),n.clear(),n.renderBufferDirect(E,null,P,_,w,null)}function D(N,E,P,q){let B=null;const W=P.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(W!==void 0)B=W;else if(B=P.isPointLight===!0?f:d,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const ie=B.uuid,ce=E.uuid;let V=h[ie];V===void 0&&(V={},h[ie]=V);let oe=V[ce];oe===void 0&&(oe=B.clone(),V[ce]=oe,E.addEventListener("dispose",L)),B=oe}if(B.visible=E.visible,B.wireframe=E.wireframe,q===Fa?B.side=E.shadowSide!==null?E.shadowSide:E.side:B.side=E.shadowSide!==null?E.shadowSide:v[E.side],B.alphaMap=E.alphaMap,B.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,B.map=E.map,B.clipShadows=E.clipShadows,B.clippingPlanes=E.clippingPlanes,B.clipIntersection=E.clipIntersection,B.displacementMap=E.displacementMap,B.displacementScale=E.displacementScale,B.displacementBias=E.displacementBias,B.wireframeLinewidth=E.wireframeLinewidth,B.linewidth=E.linewidth,P.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const ie=n.properties.get(B);ie.light=P}return B}function C(N,E,P,q,B,W){if(N.visible===!1)return;if(N.layers.test(B)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&W===Fa)&&(!N.frustumCulled||N.intersectsFrustum(r))){N.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,N.matrixWorld);const V=e.update(N),oe=N.material;if(Array.isArray(oe)){const de=V.groups;for(let X=0,$=de.length;X<$;X++){const Y=de[X],K=oe[Y.materialIndex];if(K&&K.visible){const F=D(N,K,q,W);N.onBeforeShadow(n,N,E,P,V,F,Y),n.renderBufferDirect(P,null,V,F,N,Y),N.onAfterShadow(n,N,E,P,V,F,Y)}}}else if(oe.visible){const de=D(N,oe,q,W);N.onBeforeShadow(n,N,E,P,V,de,null),n.renderBufferDirect(P,null,V,de,N,null),N.onAfterShadow(n,N,E,P,V,de,null)}}const ce=N.children;for(let V=0,oe=ce.length;V<oe;V++)C(ce[V],E,P,q,B,W)}function L(N){N.target.removeEventListener("dispose",L);for(const P in h){const q=h[P],B=N.target.uuid;B in q&&(q[B].dispose(),delete q[B])}}}function A2(n,e){function t(){let O=!1;const pe=new sn;let ue=null;const Pe=new sn(0,0,0,0);return{setMask:function(we){ue!==we&&!O&&(n.colorMask(we,we,we,we),ue=we)},setLocked:function(we){O=we},setClear:function(we,be,Ze,ht,Se){Se===!0&&(we*=ht,be*=ht,Ze*=ht),pe.set(we,be,Ze,ht),Pe.equals(pe)===!1&&(n.clearColor(we,be,Ze,ht),Pe.copy(pe))},reset:function(){O=!1,ue=null,Pe.set(-1,0,0,0)}}}function r(){let O=!1,pe=!1,ue=null,Pe=null,we=null;return{setReversed:function(be){if(pe!==be){const Ze=e.get("EXT_clip_control");be?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),pe=be;const ht=we;we=null,this.setClear(ht)}},getReversed:function(){return pe},setTest:function(be){be?ve(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(be){ue!==be&&!O&&(n.depthMask(be),ue=be)},setFunc:function(be){if(pe&&(be=XR[be]),Pe!==be){switch(be){case ah:n.depthFunc(n.NEVER);break;case lh:n.depthFunc(n.ALWAYS);break;case ch:n.depthFunc(n.LESS);break;case $a:n.depthFunc(n.LEQUAL);break;case uh:n.depthFunc(n.EQUAL);break;case dh:n.depthFunc(n.GEQUAL);break;case fh:n.depthFunc(n.GREATER);break;case hh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=be}},setLocked:function(be){O=be},setClear:function(be){we!==be&&(we=be,pe&&(be=1-be),n.clearDepth(be))},reset:function(){O=!1,ue=null,Pe=null,we=null,pe=!1}}}function o(){let O=!1,pe=null,ue=null,Pe=null,we=null,be=null,Ze=null,ht=null,Se=null;return{setTest:function(et){O||(et?ve(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(et){pe!==et&&!O&&(n.stencilMask(et),pe=et)},setFunc:function(et,ct,ke){(ue!==et||Pe!==ct||we!==ke)&&(n.stencilFunc(et,ct,ke),ue=et,Pe=ct,we=ke)},setOp:function(et,ct,ke){(be!==et||Ze!==ct||ht!==ke)&&(n.stencilOp(et,ct,ke),be=et,Ze=ct,ht=ke)},setLocked:function(et){O=et},setClear:function(et){Se!==et&&(n.clearStencil(et),Se=et)},reset:function(){O=!1,pe=null,ue=null,Pe=null,we=null,be=null,Ze=null,ht=null,Se=null}}}const a=new t,c=new r,d=new o;let f={};const h=new WeakMap;let m={},v={},g={},_=new WeakMap,M=[],w=null,y=!1,S=null,R=null,D=null,C=null,L=null,N=null,E=null,P=new bt(0,0,0),q=0,B=!1,W=null,ie=null,ce=null,V=null,oe=null;const de=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,$=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=$>=1):Y.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=$>=2);let K=null,F={};const Q=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),ne=new sn().fromArray(Q),ge=new sn().fromArray(Ce);function xe(O,pe,ue,Pe){const we=new Uint8Array(4),be=n.createTexture();n.bindTexture(O,be),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<ue;Ze++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(pe+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return be}const Fe={};Fe[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),d.setClear(0),ve(n.DEPTH_TEST),c.setFunc($a),vt(!1),Tt(zv),ve(n.CULL_FACE),Ve(Ro);function ve(O){m[O]!==!0&&(n.enable(O),m[O]=!0)}function ze(O){m[O]!==!1&&(n.disable(O),m[O]=!1)}function St(O,pe){return g[O]!==pe?(n.bindFramebuffer(O,pe),g[O]=pe,O===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=pe),O===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function tt(O,pe){let ue=M,Pe=!1;if(O){ue=_.get(pe),ue===void 0&&(ue=[],_.set(pe,ue));const we=O.textures;if(ue.length!==we.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Ze=we.length;be<Ze;be++)ue[be]=n.COLOR_ATTACHMENT0+be;ue.length=we.length,Pe=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(ue)}function wt(O){return w!==O?(n.useProgram(O),w=O,!0):!1}const Ct={[So]:n.FUNC_ADD,[hR]:n.FUNC_SUBTRACT,[pR]:n.FUNC_REVERSE_SUBTRACT};Ct[mR]=n.MIN,Ct[gR]=n.MAX;const ft={[vR]:n.ZERO,[xR]:n.ONE,[_R]:n.SRC_COLOR,[Ey]:n.SRC_ALPHA,[TR]:n.SRC_ALPHA_SATURATE,[ER]:n.DST_COLOR,[SR]:n.DST_ALPHA,[yR]:n.ONE_MINUS_SRC_COLOR,[wy]:n.ONE_MINUS_SRC_ALPHA,[wR]:n.ONE_MINUS_DST_COLOR,[MR]:n.ONE_MINUS_DST_ALPHA,[AR]:n.CONSTANT_COLOR,[RR]:n.ONE_MINUS_CONSTANT_COLOR,[bR]:n.CONSTANT_ALPHA,[CR]:n.ONE_MINUS_CONSTANT_ALPHA};function Ve(O,pe,ue,Pe,we,be,Ze,ht,Se,et){if(O===Ro){y===!0&&(ze(n.BLEND),y=!1);return}if(y===!1&&(ve(n.BLEND),y=!0),O!==fR){if(O!==S||et!==B){if((R!==So||L!==So)&&(n.blendEquation(n.FUNC_ADD),R=So,L=So),et)switch(O){case Va:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vv:n.blendFunc(n.ONE,n.ONE);break;case Hv:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gv:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ot("WebGLState: Invalid blending: ",O);break}else switch(O){case Va:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vv:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hv:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gv:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",O);break}D=null,C=null,N=null,E=null,P.set(0,0,0),q=0,S=O,B=et}return}we=we||pe,be=be||ue,Ze=Ze||Pe,(pe!==R||we!==L)&&(n.blendEquationSeparate(Ct[pe],Ct[we]),R=pe,L=we),(ue!==D||Pe!==C||be!==N||Ze!==E)&&(n.blendFuncSeparate(ft[ue],ft[Pe],ft[be],ft[Ze]),D=ue,C=Pe,N=be,E=Ze),(ht.equals(P)===!1||Se!==q)&&(n.blendColor(ht.r,ht.g,ht.b,Se),P.copy(ht),q=Se),S=O,B=!1}function gt(O,pe){O.side===mr?ze(n.CULL_FACE):ve(n.CULL_FACE);let ue=O.side===ei;pe&&(ue=!ue),vt(ue),O.blending===Va&&O.transparent===!1?Ve(Ro):Ve(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),a.setMask(O.colorWrite);const Pe=O.stencilWrite;d.setTest(Pe),Pe&&(d.setMask(O.stencilWriteMask),d.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),d.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ft(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function vt(O){W!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),W=O)}function Tt(O){O!==cR?(ve(n.CULL_FACE),O!==ie&&(O===zv?n.cullFace(n.BACK):O===uR?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),ie=O}function kt(O){O!==ce&&(X&&n.lineWidth(O),ce=O)}function Ft(O,pe,ue){O?(ve(n.POLYGON_OFFSET_FILL),(V!==pe||oe!==ue)&&(V=pe,oe=ue,c.getReversed()&&(pe=-pe,ue=-ue),n.polygonOffset(pe,ue))):ze(n.POLYGON_OFFSET_FILL)}function Yt(O){O?ve(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function qt(O){O===void 0&&(O=n.TEXTURE0+de-1),K!==O&&(n.activeTexture(O),K=O)}function hn(O,pe,ue){ue===void 0&&(K===null?ue=n.TEXTURE0+de-1:ue=K);let Pe=F[ue];Pe===void 0&&(Pe={type:void 0,texture:void 0},F[ue]=Pe),(Pe.type!==O||Pe.texture!==pe)&&(K!==ue&&(n.activeTexture(ue),K=ue),n.bindTexture(O,pe||Fe[O]),Pe.type=O,Pe.texture=pe)}function G(){const O=F[K];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function xt(){try{n.compressedTexImage2D(...arguments)}catch(O){Ot("WebGLState:",O)}}function Dt(){try{n.compressedTexImage3D(...arguments)}catch(O){Ot("WebGLState:",O)}}function Vt(){try{n.texSubImage2D(...arguments)}catch(O){Ot("WebGLState:",O)}}function Ne(){try{n.texSubImage3D(...arguments)}catch(O){Ot("WebGLState:",O)}}function on(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Ot("WebGLState:",O)}}function nt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Ot("WebGLState:",O)}}function st(){try{n.texStorage2D(...arguments)}catch(O){Ot("WebGLState:",O)}}function I(){try{n.texStorage3D(...arguments)}catch(O){Ot("WebGLState:",O)}}function A(){try{n.texImage2D(...arguments)}catch(O){Ot("WebGLState:",O)}}function ee(){try{n.texImage3D(...arguments)}catch(O){Ot("WebGLState:",O)}}function Me(O){return v[O]!==void 0?v[O]:n.getParameter(O)}function me(O,pe){v[O]!==pe&&(n.pixelStorei(O,pe),v[O]=pe)}function Re(O){ne.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ne.copy(O))}function Le(O){ge.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),ge.copy(O))}function fe(O,pe){let ue=h.get(pe);ue===void 0&&(ue=new WeakMap,h.set(pe,ue));let Pe=ue.get(O);Pe===void 0&&(Pe=n.getUniformBlockIndex(pe,O.name),n.uniformBlockBinding(pe,Pe,Pe),ue.set(O,Pe))}function he(O,pe,ue){const we=h.get(pe).get(O);f[we]!==ue&&(n.bindBufferBase(n.UNIFORM_BUFFER,we,ue),f[we]=ue)}function Te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),c.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),m={},v={},K=null,F={},g={},f={},_=new WeakMap,M=[],w=null,y=!1,S=null,R=null,D=null,C=null,L=null,N=null,E=null,P=new bt(0,0,0),q=0,B=!1,W=null,ie=null,ce=null,V=null,oe=null,ne.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),d.reset()}return{buffers:{color:a,depth:c,stencil:d},enable:ve,disable:ze,bindFramebuffer:St,drawBuffers:tt,useProgram:wt,setBlending:Ve,setMaterial:gt,setFlipSided:vt,setCullFace:Tt,setLineWidth:kt,setPolygonOffset:Ft,setScissorTest:Yt,activeTexture:qt,bindTexture:hn,unbindTexture:G,compressedTexImage2D:xt,compressedTexImage3D:Dt,texImage2D:A,texImage3D:ee,pixelStorei:me,getParameter:Me,updateUBOMapping:fe,uniformBlockBinding:he,texStorage2D:st,texStorage3D:I,texSubImage2D:Vt,texSubImage3D:Ne,compressedTexSubImage2D:on,compressedTexSubImage3D:nt,scissor:Re,viewport:Le,reset:Te}}function R2(n,e,t,r,o,a,c){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Pt,m=new WeakMap,v=new Set;let g;const _=new WeakMap,M=new Set,w=new FinalizationRegistry(I=>M.delete(I));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(I,A){return y?new OffscreenCanvas(I,A):uu("canvas")}function R(I,A,ee){let Me=1;const me=st(I);if((me.width>ee||me.height>ee)&&(Me=ee/Math.max(me.width,me.height)),Me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Re=Math.floor(Me*me.width),Le=Math.floor(Me*me.height);g===void 0&&(g=S(Re,Le));const fe=A?S(Re,Le):g;return fe.width=Re,fe.height=Le,fe.getContext("2d").drawImage(I,0,0,Re,Le),lt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Re+"x"+Le+")."),fe}else return"data"in I&&lt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),I;return I}function D(I){return I.generateMipmaps}function C(I){n.generateMipmap(I)}function L(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function N(I,A,ee,Me,me,Re=!1){if(I!==null){if(n[I]!==void 0)return n[I];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Le;Me&&(Le=e.get("EXT_texture_norm16"),Le||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=A;if(A===n.RED&&(ee===n.FLOAT&&(fe=n.R32F),ee===n.HALF_FLOAT&&(fe=n.R16F),ee===n.UNSIGNED_BYTE&&(fe=n.R8),ee===n.UNSIGNED_SHORT&&Le&&(fe=Le.R16_EXT),ee===n.SHORT&&Le&&(fe=Le.R16_SNORM_EXT)),A===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.R8UI),ee===n.UNSIGNED_SHORT&&(fe=n.R16UI),ee===n.UNSIGNED_INT&&(fe=n.R32UI),ee===n.BYTE&&(fe=n.R8I),ee===n.SHORT&&(fe=n.R16I),ee===n.INT&&(fe=n.R32I)),A===n.RG&&(ee===n.FLOAT&&(fe=n.RG32F),ee===n.HALF_FLOAT&&(fe=n.RG16F),ee===n.UNSIGNED_BYTE&&(fe=n.RG8),ee===n.UNSIGNED_SHORT&&Le&&(fe=Le.RG16_EXT),ee===n.SHORT&&Le&&(fe=Le.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.RG8UI),ee===n.UNSIGNED_SHORT&&(fe=n.RG16UI),ee===n.UNSIGNED_INT&&(fe=n.RG32UI),ee===n.BYTE&&(fe=n.RG8I),ee===n.SHORT&&(fe=n.RG16I),ee===n.INT&&(fe=n.RG32I)),A===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),ee===n.UNSIGNED_INT&&(fe=n.RGB32UI),ee===n.BYTE&&(fe=n.RGB8I),ee===n.SHORT&&(fe=n.RGB16I),ee===n.INT&&(fe=n.RGB32I)),A===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),ee===n.UNSIGNED_INT&&(fe=n.RGBA32UI),ee===n.BYTE&&(fe=n.RGBA8I),ee===n.SHORT&&(fe=n.RGBA16I),ee===n.INT&&(fe=n.RGBA32I)),A===n.RGB&&(ee===n.UNSIGNED_SHORT&&Le&&(fe=Le.RGB16_EXT),ee===n.SHORT&&Le&&(fe=Le.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),A===n.RGBA){const he=Re?cu:Rt.getTransfer(me);ee===n.FLOAT&&(fe=n.RGBA32F),ee===n.HALF_FLOAT&&(fe=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(fe=he===zt?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&Le&&(fe=Le.RGBA16_EXT),ee===n.SHORT&&Le&&(fe=Le.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function E(I,A){let ee;return I?A===null||A===Ji||A===No?ee=n.DEPTH24_STENCIL8:A===qi?ee=n.DEPTH32F_STENCIL8:A===Qa&&(ee=n.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ji||A===No?ee=n.DEPTH_COMPONENT24:A===qi?ee=n.DEPTH_COMPONENT32F:A===Qa&&(ee=n.DEPTH_COMPONENT16),ee}function P(I,A){return D(I)===!0||I.isFramebufferTexture&&I.minFilter!==Pn&&I.minFilter!==Jn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function q(I){const A=new WeakRef(I);r.get(I).__ref=A,M.add(A),w.register(I,A,A)}function B(I){const A=r.get(I).__ref;A!==void 0&&(M.delete(A),w.unregister(A))}function W(I){ce(I.target)}function ie(I){V(I.target)}function ce(I){I.removeEventListener("dispose",W),B(I),de(I),I.isVideoTexture&&m.delete(I),I.isHTMLTexture&&v.delete(I)}function V(I){I.removeEventListener("dispose",ie),B(I),$(I)}function oe(){for(const I of M){const A=I.deref();A!==void 0&&(A.isRenderTarget===!0?V(A):ce(A))}M.clear(),v.clear()}function de(I){const A=r.get(I);if(A.__webglInit===void 0)return;const ee=I.source,Me=_.get(ee);if(Me){const me=Me[A.__cacheKey];me.usedTimes--,me.usedTimes===0&&X(I),Object.keys(Me).length===0&&_.delete(ee)}r.remove(I)}function X(I){const A=r.get(I);n.deleteTexture(A.__webglTexture);const ee=I.source,Me=_.get(ee);delete Me[A.__cacheKey],c.memory.textures--}function $(I){const A=r.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();const ee=I.depthTexture;if(ee&&ee.renderTarget===I&&ce(ee),I.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(A.__webglFramebuffer[me]))for(let Re=0;Re<A.__webglFramebuffer[me].length;Re++)n.deleteFramebuffer(A.__webglFramebuffer[me][Re]);else n.deleteFramebuffer(A.__webglFramebuffer[me]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[me])}else{if(Array.isArray(A.__webglFramebuffer))for(let me=0;me<A.__webglFramebuffer.length;me++)n.deleteFramebuffer(A.__webglFramebuffer[me]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let me=0;me<A.__webglColorRenderbuffer.length;me++)A.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[me]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Me=I.textures;for(let me=0,Re=Me.length;me<Re;me++){const Le=r.get(Me[me]);Le.__webglTexture&&(n.deleteTexture(Le.__webglTexture),c.memory.textures--),r.remove(Me[me])}r.remove(I)}let Y=0;function K(){Y=0}function F(){return Y}function Q(I){Y=I}function Ce(){const I=Y;return I>=o.maxTextures&&lt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+o.maxTextures),Y+=1,I}function ne(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function ge(I,A){const ee=r.get(I);if(I.isVideoTexture&&on(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ee.__version!==I.version){const Me=I.image;if(Me===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(ee,I,A);return}}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+A)}function xe(I,A){const ee=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){gt(ee,I,A);return}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+A)}function Fe(I,A){const ee=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){gt(ee,I,A);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+A)}function ve(I,A){const ee=r.get(I);if(I.version>0&&ee.__version!==I.version){vt(ee,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+A)}const ze={[ph]:n.REPEAT,[gr]:n.CLAMP_TO_EDGE,[mh]:n.MIRRORED_REPEAT},St={[Pn]:n.NEAREST,[DR]:n.NEAREST_MIPMAP_NEAREST,[xc]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[_f]:n.LINEAR_MIPMAP_NEAREST,[Qr]:n.LINEAR_MIPMAP_LINEAR},tt={[UR]:n.NEVER,[Hy]:n.ALWAYS,[OR]:n.LESS,[zy]:n.LEQUAL,[kR]:n.EQUAL,[Vy]:n.GEQUAL,[BR]:n.GREATER,[zR]:n.NOTEQUAL};function wt(I,A){if(A.type===qi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Jn||A.magFilter===_f||A.magFilter===xc||A.magFilter===Qr||A.minFilter===Jn||A.minFilter===_f||A.minFilter===xc||A.minFilter===Qr)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,ze[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ze[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ze[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,St[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,St[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,tt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pn||A.minFilter!==xc&&A.minFilter!==Qr||A.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Ct(I,A){let ee=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",W),q(A));const Me=A.source;let me=_.get(Me);me===void 0&&(me={},_.set(Me,me));const Re=ne(A);if(Re!==I.__cacheKey){me[Re]===void 0&&(me[Re]={texture:n.createTexture(),usedTimes:0},c.memory.textures++,ee=!0),me[Re].usedTimes++;const Le=me[I.__cacheKey];Le!==void 0&&(me[I.__cacheKey].usedTimes--,Le.usedTimes===0&&X(A)),I.__cacheKey=Re,I.__webglTexture=me[Re].texture}return ee}function ft(I,A,ee){return Math.floor(Math.floor(I/ee)/A)}function Ve(I,A,ee,Me){const Re=I.updateRanges;if(Re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,ee,Me,A.data);else{Re.sort((O,pe)=>O.start-pe.start);let Le=0;for(let O=1;O<Re.length;O++){const pe=Re[Le],ue=Re[O],Pe=pe.start+pe.count,we=ft(ue.start,A.width,4),be=ft(pe.start,A.width,4);ue.start<=Pe+1&&we===be&&ft(ue.start+ue.count-1,A.width,4)===we?pe.count=Math.max(pe.count,ue.start+ue.count-pe.start):(++Le,Re[Le]=ue)}Re.length=Le+1;const fe=t.getParameter(n.UNPACK_ROW_LENGTH),he=t.getParameter(n.UNPACK_SKIP_PIXELS),Te=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let O=0,pe=Re.length;O<pe;O++){const ue=Re[O],Pe=Math.floor(ue.start/4),we=Math.ceil(ue.count/4),be=Pe%A.width,Ze=Math.floor(Pe/A.width),ht=we,Se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,be),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(n.TEXTURE_2D,0,be,Ze,ht,Se,ee,Me,A.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function gt(I,A,ee){let Me=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Me=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Me=n.TEXTURE_3D);const me=Ct(I,A),Re=A.source;t.bindTexture(Me,I.__webglTexture,n.TEXTURE0+ee);const Le=r.get(Re);if(Re.version!==Le.__version||me===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Se=Rt.getPrimaries(Rt.workingColorSpace),et=A.colorSpace===Zr?null:Rt.getPrimaries(A.colorSpace),ct=A.colorSpace===Zr||Se===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let he=R(A.image,!1,o.maxTextureSize);he=nt(A,he);const Te=a.convert(A.format,A.colorSpace),O=a.convert(A.type);let pe=N(A.internalFormat,Te,O,A.normalized,A.colorSpace,A.isVideoTexture);wt(Me,A);let ue;const Pe=A.mipmaps,we=A.isVideoTexture!==!0,be=Le.__version===void 0||me===!0,Ze=Re.dataReady,ht=P(A,he);if(A.isDepthTexture)pe=E(A.format===Jr,A.type),be&&(we?t.texStorage2D(n.TEXTURE_2D,1,pe,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,pe,he.width,he.height,0,Te,O,null));else if(A.isDataTexture)if(Pe.length>0){we&&be&&t.texStorage2D(n.TEXTURE_2D,ht,pe,Pe[0].width,Pe[0].height);for(let Se=0,et=Pe.length;Se<et;Se++)ue=Pe[Se],we?Ze&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,ue.width,ue.height,Te,O,ue.data):t.texImage2D(n.TEXTURE_2D,Se,pe,ue.width,ue.height,0,Te,O,ue.data);A.generateMipmaps=!1}else we?(be&&t.texStorage2D(n.TEXTURE_2D,ht,pe,he.width,he.height),Ze&&Ve(A,he,Te,O)):t.texImage2D(n.TEXTURE_2D,0,pe,he.width,he.height,0,Te,O,he.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){we&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ht,pe,Pe[0].width,Pe[0].height,he.depth);for(let Se=0,et=Pe.length;Se<et;Se++)if(ue=Pe[Se],A.format!==Ki)if(Te!==null)if(we){if(Ze)if(A.layerUpdates.size>0){const ct=vx(ue.width,ue.height,A.format,A.type);for(const ke of A.layerUpdates){const At=ue.data.subarray(ke*ct/ue.data.BYTES_PER_ELEMENT,(ke+1)*ct/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,ke,ue.width,ue.height,1,Te,At)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,ue.width,ue.height,he.depth,Te,ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,pe,ue.width,ue.height,he.depth,0,ue.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Ze&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,ue.width,ue.height,he.depth,Te,O,ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,pe,ue.width,ue.height,he.depth,0,Te,O,ue.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{we&&be&&t.texStorage2D(n.TEXTURE_2D,ht,pe,Pe[0].width,Pe[0].height);for(let Se=0,et=Pe.length;Se<et;Se++)ue=Pe[Se],A.format!==Ki?Te!==null?we?Ze&&t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,ue.width,ue.height,Te,ue.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,pe,ue.width,ue.height,0,ue.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Ze&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,ue.width,ue.height,Te,O,ue.data):t.texImage2D(n.TEXTURE_2D,Se,pe,ue.width,ue.height,0,Te,O,ue.data)}else if(A.isDataArrayTexture)if(we){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ht,pe,he.width,he.height,he.depth),Ze)if(A.layerUpdates.size>0){const Se=vx(he.width,he.height,A.format,A.type);for(const et of A.layerUpdates){const ct=he.data.subarray(et*Se/he.data.BYTES_PER_ELEMENT,(et+1)*Se/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,he.width,he.height,1,Te,O,ct)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Te,O,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,pe,he.width,he.height,he.depth,0,Te,O,he.data);else if(A.isData3DTexture)we?(be&&t.texStorage3D(n.TEXTURE_3D,ht,pe,he.width,he.height,he.depth),Ze&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Te,O,he.data)):t.texImage3D(n.TEXTURE_3D,0,pe,he.width,he.height,he.depth,0,Te,O,he.data);else if(A.isFramebufferTexture){if(be)if(we)t.texStorage2D(n.TEXTURE_2D,ht,pe,he.width,he.height);else{let Se=he.width,et=he.height;for(let ct=0;ct<ht;ct++)t.texImage2D(n.TEXTURE_2D,ct,pe,Se,et,0,Te,O,null),Se>>=1,et>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const Se=n.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),he.parentNode!==Se){Se.appendChild(he),v.add(A),Se.onpaint=et=>{const ct=et.changedElements;for(const ke of v)ct.includes(ke.image)&&(ke.needsUpdate=!0)},Se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,he);else{const ct=n.RGBA,ke=n.RGBA,At=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ct,ke,At,he)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(we&&be){const Se=st(Pe[0]);t.texStorage2D(n.TEXTURE_2D,ht,pe,Se.width,Se.height)}for(let Se=0,et=Pe.length;Se<et;Se++)ue=Pe[Se],we?Ze&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Te,O,ue):t.texImage2D(n.TEXTURE_2D,Se,pe,Te,O,ue);A.generateMipmaps=!1}else if(we){if(be){const Se=st(he);t.texStorage2D(n.TEXTURE_2D,ht,pe,Se.width,Se.height)}Ze&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,O,he)}else t.texImage2D(n.TEXTURE_2D,0,pe,Te,O,he);D(A)&&A.mipmapsAutoUpdate===!0&&C(Me),Le.__version=Re.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function vt(I,A,ee){if(A.image.length!==6)return;const Me=Ct(I,A),me=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+ee);const Re=r.get(me);if(me.version!==Re.__version||Me===!0){t.activeTexture(n.TEXTURE0+ee);const Le=Rt.getPrimaries(Rt.workingColorSpace),fe=A.colorSpace===Zr?null:Rt.getPrimaries(A.colorSpace),he=A.colorSpace===Zr||Le===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Te=A.isCompressedTexture||A.image[0].isCompressedTexture,O=A.image[0]&&A.image[0].isDataTexture,pe=[];for(let ke=0;ke<6;ke++)!Te&&!O?pe[ke]=R(A.image[ke],!0,o.maxCubemapSize):pe[ke]=O?A.image[ke].image:A.image[ke],pe[ke]=nt(A,pe[ke]);const ue=pe[0],Pe=a.convert(A.format,A.colorSpace),we=a.convert(A.type);let be=N(A.internalFormat,Pe,we,A.normalized,A.colorSpace);const Ze=A.isVideoTexture!==!0,ht=Re.__version===void 0||Me===!0,Se=me.dataReady;let et=P(A,ue);wt(n.TEXTURE_CUBE_MAP,A);let ct;if(A.isDepthTexture){if(be=E(A.format===Jr,A.type),ht)if(Ze)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,be,ue.width,ue.height);else for(let ke=0;ke<6;ke++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,be,ue.width,ue.height,0,Pe,we,null)}else if(Te){Ze&&ht&&t.texStorage2D(n.TEXTURE_CUBE_MAP,et,be,ue.width,ue.height);for(let ke=0;ke<6;ke++){ct=pe[ke].mipmaps;for(let At=0;At<ct.length;At++){const Jt=ct[At];A.format!==Ki?Pe!==null?Ze?Se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,At,0,0,Jt.width,Jt.height,Pe,Jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,At,be,Jt.width,Jt.height,0,Jt.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,At,0,0,Jt.width,Jt.height,Pe,we,Jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,At,be,Jt.width,Jt.height,0,Pe,we,Jt.data)}}}else{if(ct=A.mipmaps,Ze&&ht){ct.length>0&&et++;const ke=st(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,et,be,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(O){Ze?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,pe[ke].width,pe[ke].height,Pe,we,pe[ke].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,be,pe[ke].width,pe[ke].height,0,Pe,we,pe[ke].data);for(let At=0;At<ct.length;At++){const ti=ct[At].image[ke].image;Ze?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,At+1,0,0,ti.width,ti.height,Pe,we,ti.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,At+1,be,ti.width,ti.height,0,Pe,we,ti.data)}}else{Ze?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Pe,we,pe[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,be,Pe,we,pe[ke]);for(let At=0;At<ct.length;At++){const Jt=ct[At];Ze?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,At+1,0,0,Pe,we,Jt.image[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,At+1,be,Pe,we,Jt.image[ke])}}}D(A)&&A.mipmapsAutoUpdate===!0&&C(n.TEXTURE_CUBE_MAP),Re.__version=me.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Tt(I,A,ee,Me,me,Re){const Le=a.convert(ee.format,ee.colorSpace),fe=a.convert(ee.type),he=N(ee.internalFormat,Le,fe,ee.normalized,ee.colorSpace),Te=r.get(A),O=r.get(ee);if(O.__renderTarget=A,!Te.__hasExternalTextures){const pe=Math.max(1,A.width>>Re),ue=Math.max(1,A.height>>Re);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,Re,he,pe,ue,A.depth,0,Le,fe,null):t.texImage2D(me,Re,he,pe,ue,0,Le,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ne(A)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,me,O.__webglTexture,0,Vt(A)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Me,me,O.__webglTexture,Re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(I,A,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){const Me=A.depthTexture,me=Me&&Me.isDepthTexture?Me.type:null,Re=E(A.stencilBuffer,me),Le=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ne(A)?d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt(A),Re,A.width,A.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt(A),Re,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Re,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,I)}else{const Me=A.textures;for(let me=0;me<Me.length;me++){const Re=Me[me],Le=a.convert(Re.format,Re.colorSpace),fe=a.convert(Re.type),he=N(Re.internalFormat,Le,fe,Re.normalized,Re.colorSpace);Ne(A)?d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt(A),he,A.width,A.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt(A),he,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,he,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(I,A,ee){const Me=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=r.get(A.depthTexture);me.__renderTarget=A;const Re=Me?A.depthTexture.image[0]:A.depthTexture.image;(!me.__webglTexture||Re.width!==A.width||Re.height!==A.height)&&(Re.width=A.width,Re.height=A.height,A.depthTexture.needsUpdate=!0),Me?ve(A.depthTexture,0):ge(A.depthTexture,0);const Le=me.__webglTexture,fe=Vt(A),he=Me?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,Te=A.depthTexture.format===Jr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===is)Ne(A)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,he,Le,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,Te,he,Le,0);else if(A.depthTexture.format===Jr)Ne(A)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,he,Le,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,Te,he,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(I){const A=r.get(I),ee=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const Me=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Me){const me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Me.removeEventListener("dispose",me)};Me.addEventListener("dispose",me),A.__depthDisposeCallback=me}A.__boundDepthTexture=Me}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(ee)for(let Me=0;Me<6;Me++)Ft(A.__webglFramebuffer[Me],I,Me);else I.texture.mipmaps.length>0?Ft(A.__webglFramebuffer[0],I,0):Ft(A.__webglFramebuffer,I,0);else if(ee){A.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[Me]),A.__webglDepthbuffer[Me]===void 0)A.__webglDepthbuffer[Me]=n.createRenderbuffer(),kt(A.__webglDepthbuffer[Me],I,!1);else{const me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=A.__webglDepthbuffer[Me];n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Re)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),kt(A.__webglDepthbuffer,I,!1);else{const me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(I,A,ee){const Me=r.get(I);A!==void 0&&Tt(Me.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&Yt(I)}function hn(I){const A=I.texture,ee=r.get(I),Me=r.get(A);I.addEventListener("dispose",ie),q(I);const me=I.textures,Re=I.isWebGLCubeRenderTarget===!0,Le=me.length>1;if(Le||(Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture()),Me.__version=A.version,c.memory.textures++),Re){ee.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(A.mipmaps.length>0){ee.__webglFramebuffer[fe]=[];for(let he=0;he<A.mipmaps.length;he++)ee.__webglFramebuffer[fe][he]=n.createFramebuffer()}else ee.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let fe=0;fe<A.mipmaps.length;fe++)ee.__webglFramebuffer[fe]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Le)for(let fe=0,he=me.length;fe<he;fe++){const Te=r.get(me[fe]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),c.memory.textures++)}if(I.samples>0&&Ne(I)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let fe=0;fe<me.length;fe++){const he=me[fe];ee.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[fe]);const Te=a.convert(he.format,he.colorSpace),O=a.convert(he.type),pe=N(he.internalFormat,Te,O,he.normalized,he.colorSpace,I.isXRRenderTarget===!0),ue=Vt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,pe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,ee.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(ee.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Re){t.bindTexture(n.TEXTURE_CUBE_MAP,Me.__webglTexture),wt(n.TEXTURE_CUBE_MAP,A);for(let fe=0;fe<6;fe++)if(A.mipmaps.length>0)for(let he=0;he<A.mipmaps.length;he++)Tt(ee.__webglFramebuffer[fe][he],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,he);else Tt(ee.__webglFramebuffer[fe],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);D(A)?C(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let fe=0,he=me.length;fe<he;fe++){const Te=me[fe],O=r.get(Te);let pe=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,O.__webglTexture),wt(pe,Te),Tt(ee.__webglFramebuffer,I,Te,n.COLOR_ATTACHMENT0+fe,pe,0),D(Te)&&C(pe)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(fe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Me.__webglTexture),wt(fe,A),A.mipmaps.length>0)for(let he=0;he<A.mipmaps.length;he++)Tt(ee.__webglFramebuffer[he],I,A,n.COLOR_ATTACHMENT0,fe,he);else Tt(ee.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,fe,0);D(A)?C(fe):A.mipmaps.length>0&&n.texParameteri(fe,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Yt(I)}function G(I){const A=I.textures;for(let ee=0,Me=A.length;ee<Me;ee++){const me=A[ee];if(D(me)&&me.mipmapsAutoUpdate===!0){const Re=L(I),Le=r.get(me).__webglTexture;t.bindTexture(Re,Le),C(Re),t.unbindTexture()}}}const xt=[];function Dt(I){if(I.samples>0){if(Ne(I)===!1){const A=I.textures,ee=I.width,Me=I.height;let me=n.COLOR_BUFFER_BIT;const Re=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=r.get(I),fe=A.length>1;if(fe)for(let Te=0;Te<A.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Te=0;Te<A.length;Te++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Te]);const O=r.get(A[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,ee,Me,0,0,ee,Me,me,n.NEAREST),f===!0&&(xt.length=0,xt.push(n.COLOR_ATTACHMENT0+Te),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&xt.push(Re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Te=0;Te<A.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Te]);const O=r.get(A[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&f){const A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Vt(I){return Math.min(o.maxSamples,I.samples)}function Ne(I){const A=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function on(I){const A=c.render.frame;m.get(I)!==A&&(m.set(I,A),I.update())}function nt(I,A){const ee=I.colorSpace,Me=I.format,me=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ee!==lu&&ee!==Zr&&(Rt.getTransfer(ee)===zt?(Me!==Ki||me!==li)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",ee)),A}function st(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=Ce,this.resetTextureUnits=K,this.getTextureUnits=F,this.setTextureUnits=Q,this.setTexture2D=ge,this.setTexture2DArray=xe,this.setTexture3D=Fe,this.setTextureCube=ve,this.rebindTextures=qt,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Ne,this.dispose=oe}function b2(n,e){function t(r,o=Zr){let a;const c=Rt.getTransfer(o);if(r===li)return n.UNSIGNED_BYTE;if(r===Fp)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Up)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Fy)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===Uy)return n.UNSIGNED_INT_10F_11F_11F_REV;if(r===Ny)return n.BYTE;if(r===Iy)return n.SHORT;if(r===Qa)return n.UNSIGNED_SHORT;if(r===Ip)return n.INT;if(r===Ji)return n.UNSIGNED_INT;if(r===qi)return n.FLOAT;if(r===er)return n.HALF_FLOAT;if(r===Oy)return n.ALPHA;if(r===ky)return n.RGB;if(r===Ki)return n.RGBA;if(r===is)return n.DEPTH_COMPONENT;if(r===Jr)return n.DEPTH_STENCIL;if(r===By)return n.RED;if(r===Op)return n.RED_INTEGER;if(r===Ds)return n.RG;if(r===kp)return n.RG_INTEGER;if(r===Bp)return n.RGBA_INTEGER;if(r===Yc||r===qc||r===Kc||r===$c)if(c===zt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Yc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===qc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Kc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$c)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Yc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===qc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Kc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$c)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===gh||r===vh||r===xh||r===_h)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===gh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===vh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===xh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_h)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===yh||r===Sh||r===Mh||r===Eh||r===wh||r===ou||r===Th)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===yh||r===Sh)return c===zt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Mh)return c===zt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(r===Eh)return a.COMPRESSED_R11_EAC;if(r===wh)return a.COMPRESSED_SIGNED_R11_EAC;if(r===ou)return a.COMPRESSED_RG11_EAC;if(r===Th)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Ah||r===Rh||r===bh||r===Ch||r===Ph||r===Lh||r===Dh||r===Nh||r===Ih||r===Fh||r===Uh||r===Oh||r===kh||r===Bh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ah)return c===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Rh)return c===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===bh)return c===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ch)return c===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ph)return c===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Lh)return c===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Dh)return c===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Nh)return c===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ih)return c===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Fh)return c===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Uh)return c===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Oh)return c===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===kh)return c===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bh)return c===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===zh||r===Vh||r===Hh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===zh)return c===zt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Hh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Gh||r===Wh||r===au||r===Xh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Gh)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Wh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===au)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===No?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:t}}const C2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P2=`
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

}`;class L2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new iS(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Ns({vertexShader:C2,fragmentShader:P2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qn(new al(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D2 extends Fs{constructor(e,t){super();const r=this;let o=null,a=1,c=null,d="local-floor",f=1,h=null,m=null,v=null,g=null,_=null,M=null;const w=typeof XRWebGLBinding<"u",y=new L2,S={},R=t.getContextAttributes();let D=null,C=null;const L=[],N=[],E=new Pt;let P=null,q=null;const B=new Mi;B.viewport=new sn;const W=new Mi;W.viewport=new sn;const ie=[B,W],ce=new Gb;let V=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ge=L[ne];return ge===void 0&&(ge=new Af,L[ne]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ne){let ge=L[ne];return ge===void 0&&(ge=new Af,L[ne]=ge),ge.getGripSpace()},this.getHand=function(ne){let ge=L[ne];return ge===void 0&&(ge=new Af,L[ne]=ge),ge.getHandSpace()};function de(ne){const ge=N.indexOf(ne.inputSource);if(ge===-1)return;const xe=L[ge];xe!==void 0&&(xe.update(ne.inputSource,ne.frame,h||c),xe.dispatchEvent({type:ne.type,data:ne.inputSource}))}function X(){o.removeEventListener("select",de),o.removeEventListener("selectstart",de),o.removeEventListener("selectend",de),o.removeEventListener("squeeze",de),o.removeEventListener("squeezestart",de),o.removeEventListener("squeezeend",de),o.removeEventListener("end",X),o.removeEventListener("inputsourceschange",$);for(let ne=0;ne<L.length;ne++){const ge=N[ne];ge!==null&&(N[ne]=null,L[ne].disconnect(ge))}V=null,oe=null,y.reset();for(const ne in S)delete S[ne];if(e.setRenderTarget(D),_=null,g=null,v=null,o=null,C=null,Ce.stop(),r.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),q!==null){const ne=q.camera;ne.fov=q.fov,ne.zoom=q.zoom,ne.updateProjectionMatrix(),q=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){a=ne,r.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){d=ne,r.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(ne){h=ne},this.getBaseLayer=function(){return g!==null?g:_},this.getBinding=function(){return v===null&&w&&(v=new XRWebGLBinding(o,t)),v},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(ne){if(o=ne,o!==null){if(D=e.getRenderTarget(),o.addEventListener("select",de),o.addEventListener("selectstart",de),o.addEventListener("selectend",de),o.addEventListener("squeeze",de),o.addEventListener("squeezestart",de),o.addEventListener("squeezeend",de),o.addEventListener("end",X),o.addEventListener("inputsourceschange",$),R.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Fe=null,ve=null;R.depth&&(ve=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=R.stencil?Jr:is,Fe=R.stencil?No:Ji);const ze={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:a};v=this.getBinding(),g=v.createProjectionLayer(ze),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),C=new Qi(g.textureWidth,g.textureHeight,{format:Ki,type:li,depthTexture:new Io(g.textureWidth,g.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const xe={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(o,t,xe),o.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),C=new Qi(_.framebufferWidth,_.framebufferHeight,{format:Ki,type:li,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(f),h=null,c=await o.requestReferenceSpace(d),Ce.setContext(o),Ce.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function $(ne){for(let ge=0;ge<ne.removed.length;ge++){const xe=ne.removed[ge],Fe=N.indexOf(xe);Fe>=0&&(N[Fe]=null,L[Fe].disconnect(xe))}for(let ge=0;ge<ne.added.length;ge++){const xe=ne.added[ge];let Fe=N.indexOf(xe);if(Fe===-1){for(let ze=0;ze<L.length;ze++)if(ze>=N.length){N.push(xe),Fe=ze;break}else if(N[ze]===null){N[ze]=xe,Fe=ze;break}if(Fe===-1)break}const ve=L[Fe];ve&&ve.connect(xe)}}function Y(ne,ge){ge===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ge.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(o===null)return;let ge=ne.near,xe=ne.far;y.texture!==null&&(y.depthNear>0&&(ge=y.depthNear),y.depthFar>0&&(xe=y.depthFar)),ce.near=W.near=B.near=ge,ce.far=W.far=B.far=xe,(V!==ce.near||oe!==ce.far)&&(o.updateRenderState({depthNear:ce.near,depthFar:ce.far}),V=ce.near,oe=ce.far),ce.layers.mask=ne.layers.mask|6,B.layers.mask=ce.layers.mask&-5,W.layers.mask=ce.layers.mask&-3;const Fe=ne.parent,ve=ce.cameras;Y(ce,Fe);for(let ze=0;ze<ve.length;ze++)Y(ve[ze],Fe);ce.projectionMatrix.copy(B.projectionMatrix),ce.projectionMatrixInverse.copy(B.projectionMatrixInverse),q===null&&ne.isPerspectiveCamera&&(q={camera:ne,fov:ne.fov,zoom:ne.zoom}),K(ne,ce,Fe)};function K(ne,ge,xe){xe===null?ne.matrix.copy(ge.matrixWorld):(ne.matrix.copy(xe.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ge.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ge.projectionMatrix),ne.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=el*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return ce},this.getFoveation=function(){if(!(g===null&&_===null))return f},this.setFoveation=function(ne){f=ne,g!==null&&(g.fixedFoveation=ne),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=ne)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(ce)},this.getCameraTexture=function(ne){return S[ne]};let F=null;function Q(ne,ge){if(m=ge.getViewerPose(h||c),M=ge,m!==null){const xe=m.views;_!==null&&(e.setRenderTargetFramebuffer(C,_.framebuffer),e.setRenderTarget(C));let Fe=!1;xe.length!==ce.cameras.length&&(ce.cameras.length=0,Fe=!0);for(let tt=0;tt<xe.length;tt++){const wt=xe[tt];let Ct=null;if(_!==null)Ct=_.getViewport(wt);else{const Ve=v.getViewSubImage(g,wt);Ct=Ve.viewport,tt===0&&(e.setRenderTargetTextures(C,Ve.colorTexture,Ve.depthStencilTexture),e.setRenderTarget(C))}let ft=ie[tt];ft===void 0&&(ft=new Mi,ft.layers.enable(tt),ft.viewport=new sn,ie[tt]=ft),ft.matrix.fromArray(wt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(wt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),tt===0&&(ce.matrix.copy(ft.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale)),Fe===!0&&ce.cameras.push(ft)}const ve=o.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&w){v=r.getBinding();const tt=v.getDepthInformation(xe[0]);tt&&tt.isValid&&tt.texture&&y.init(tt,o.renderState)}if(ve&&ve.includes("camera-access")&&w){e.state.unbindTexture(),v=r.getBinding();for(let tt=0;tt<xe.length;tt++){const wt=xe[tt].camera;if(wt){let Ct=S[wt];Ct||(Ct=new iS,S[wt]=Ct);const ft=v.getCameraImage(wt);Ct.sourceTexture=ft}}}}for(let xe=0;xe<L.length;xe++){const Fe=N[xe],ve=L[xe];Fe!==null&&ve!==void 0&&ve.update(Fe,ge,h||c)}F&&F(ne,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),M=null}const Ce=new lS;Ce.setAnimationLoop(Q),this.setAnimationLoop=function(ne){F=ne},this.dispose=function(){}}}const N2=new Qt,xS=new dt;xS.set(-1,0,0,0,1,0,0,0,1);function I2(n,e){function t(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function r(y,S){S.color.getRGB(y.fogColor.value,rS(n)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function o(y,S,R,D,C){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?a(y,S):S.isMeshLambertMaterial?(a(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(a(y,S),v(y,S)):S.isMeshPhongMaterial?(a(y,S),m(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(a(y,S),g(y,S),S.isMeshPhysicalMaterial&&_(y,S,C)):S.isMeshMatcapMaterial?(a(y,S),M(y,S)):S.isMeshDepthMaterial?a(y,S):S.isMeshDistanceMaterial?(a(y,S),w(y,S)):S.isMeshNormalMaterial?a(y,S):S.isLineBasicMaterial?(c(y,S),S.isLineDashedMaterial&&d(y,S)):S.isPointsMaterial?f(y,S,R,D):S.isSpriteMaterial?h(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function a(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,t(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===ei&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,t(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===ei&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,t(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,t(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const R=e.get(S),D=R.envMap,C=R.envMapRotation;D&&(y.envMap.value=D,y.envMapRotation.value.setFromMatrix4(N2.makeRotationFromEuler(C)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(xS),y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,y.aoMapTransform))}function c(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform))}function d(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function f(y,S,R,D){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*R,y.scale.value=D*.5,S.map&&(y.map.value=S.map,t(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function m(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function v(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function g(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function _(y,S,R){y.ior.value=S.ior,S.diffuseRoughness>0&&(y.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ei&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.retroreflectivity>0&&(y.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=R.texture,y.transmissionSamplerSize.value.set(R.width,R.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,S){S.matcap&&(y.matcap.value=S.matcap)}function w(y,S){const R=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(R.matrixWorld),y.nearDistance.value=R.shadow.camera.near,y.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function F2(n,e,t,r){let o={},a={};function c(R,D){const C=D.program;r.uniformBlockBinding(R,C,o[R.id])}function d(R,D){let C=o[R.id];C===void 0&&(M(R),C=f(R),o[R.id]=C,R.addEventListener("dispose",y));const L=D.program;r.updateUBOMapping(R,L);const N=e.render.frame;a[R.id]!==N&&(h(R),a[R.id]=N)}function f(R){const D=n.createBuffer(),C=R.__size,L=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,D),n.bufferData(n.UNIFORM_BUFFER,C,L),n.bindBuffer(n.UNIFORM_BUFFER,null),D}function h(R){const D=o[R.id],C=R.uniforms,L=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,D);for(let N=0,E=C.length;N<E;N++){const P=C[N];if(Array.isArray(P))for(let q=0,B=P.length;q<B;q++)m(P[q],N,q,L);else m(P,N,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(R,D,C,L){if(g(R,D,C,L)===!0){const N=R.__offset,E=R.value;if(Array.isArray(E)){let P=0;for(let q=0;q<E.length;q++){const B=E[q],W=w(B,!0);v(B,R.__data,P),P+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else v(E,R.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,N,R.__data)}}function v(R,D,C){typeof R=="number"||typeof R=="boolean"?D[C]=R:R.isMatrix3?(D[C]=R.elements[0],D[C+1]=R.elements[1],D[C+2]=R.elements[2],D[C+3]=0,D[C+4]=R.elements[3],D[C+5]=R.elements[4],D[C+6]=R.elements[5],D[C+7]=0,D[C+8]=R.elements[6],D[C+9]=R.elements[7],D[C+10]=R.elements[8],D[C+11]=0):ArrayBuffer.isView(R)?D.set(R.subarray(0,D.length-C),C):R.toArray(D,C)}function g(R,D,C,L){const N=R.value,E=D+"_"+C;if(Array.isArray(N)){L[E]===void 0&&(L[E]=[]);const P=L[E];let q=!1;for(let B=0;B<N.length;B++)_(N[B],P,B)===!0&&(q=!0);return q}return _(N,L,E)}function _(R,D,C){if(D[C]===void 0)return typeof R=="number"||typeof R=="boolean"?D[C]=R:ArrayBuffer.isView(R)?D[C]=R.slice():D[C]=R.clone(),!0;{const L=D[C];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return D[C]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(L.equals(R)===!1)return L.copy(R),!0}}return!1}function M(R){const D=R.uniforms;let C=0;const L=16;for(let E=0,P=D.length;E<P;E++){const q=Array.isArray(D[E])?D[E]:[D[E]];for(let B=0,W=q.length;B<W;B++){const ie=q[B],ce=Array.isArray(ie.value)?ie.value:[ie.value],V=Array.isArray(D[E])||Array.isArray(ie.value);let oe=C;for(let X=0,$=ce.length;X<$;X++){const Y=ce[X],K=w(Y,V),F=C%L,Q=F%K.boundary,Ce=F+Q;C+=Q,Ce!==0&&L-Ce<K.storage&&(C+=L-Ce),X===0&&(oe=C),C+=K.storage}const de=ie.type==="int"?Int32Array:ie.type==="uint"?Uint32Array:Float32Array;ie.__data=new de((C-oe)/Float32Array.BYTES_PER_ELEMENT),ie.__offset=oe}}const N=C%L;return N>0&&(C+=L-N),R.__size=C,R.__cache={},this}function w(R,D){const C={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(C.boundary=4,C.storage=4):R.isVector2?(C.boundary=8,C.storage=8):R.isVector3||R.isColor?(C.boundary=16,C.storage=12):R.isVector4?(C.boundary=16,C.storage=16):R.isMatrix3?(C.boundary=16,C.storage=48):R.isMatrix4?(C.boundary=16,C.storage=64):R.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(C.boundary=16,C.storage=R.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",R),D===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function y(R){const D=R.target;D.removeEventListener("dispose",y),n.deleteBuffer(o[D.id]),delete o[D.id],delete a[D.id]}function S(){for(const R in o)n.deleteBuffer(o[R]);o={},a={}}return{bind:c,update:d,dispose:S}}const U2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ji=null;function O2(){return ji===null&&(ji=new bb(U2,16,16,Ds,er),ji.name="DFG_LUT",ji.minFilter=Jn,ji.magFilter=Jn,ji.wrapS=gr,ji.wrapT=gr,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}class k2{constructor(e={}){const{canvas:t=GR(),context:r=null,depth:o=!0,stencil:a=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:g=!1,outputBufferType:_=li}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=c;const w=_,y=new Set([Bp,kp,Op]),S=new Set([li,Ji,Qa,No,Fp,Up]),R=new Uint32Array(4),D=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]};let L=null,N=null;const E=[],P=[];let q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let W=!1,ie=null,ce=null,V=null,oe=null;this._outputColorSpace=Si;let de=0,X=0,$=null,Y=-1,K=null;const F=new sn,Q=new sn;let Ce=null;const ne=new bt(0);let ge=0,xe=t.width,Fe=t.height,ve=1,ze=null,St=null;const tt=new sn(0,0,xe,Fe),wt=new sn(0,0,xe,Fe);let Ct=!1;const ft=new tl,Ve=new Wp;let gt=!1,vt=!1;const Tt=new Qt,kt=new ae,Ft=new sn,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function hn(){return $===null?ve:1}let G=r;function xt(b,z){return t.getContext(b,z)}let Dt,Vt,Ne,on,nt,st,I,A,ee,Me,me,Re,Le,fe,he,Te,O,pe,ue,Pe,we,be,Ze;try{const b={alpha:!0,depth:o,stencil:a,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Dp}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",ke,!1),G===null){const z="webgl2";if(G=xt(z,b),G===null)throw xt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(b){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Ot("WebGLRenderer: "+b.message),b}function ht(){Dt=new VL(G),Dt.init(),we=new b2(G,Dt),Vt=new PL(G,Dt,e,we),Ne=new A2(G,Dt),Vt.reversedDepthBuffer&&g&&Ne.buffers.depth.setReversed(!0),ce=G.createFramebuffer(),V=G.createFramebuffer(),oe=G.createFramebuffer(),on=new WL(G),nt=new f2,st=new R2(G,Dt,Ne,nt,Vt,we,on),I=new zL(B),A=new jb(G),be=new bL(G,A),ee=new HL(G,A,on,be),Me=new jL(G,ee,A,be,on),pe=new XL(G,Vt,st),he=new LL(nt),me=new d2(B,I,Dt,Vt,be,he),Re=new I2(B,nt),Le=new p2,fe=new y2(Dt),O=new RL(B,I,Ne,Me,M,f),Te=new T2(B,Me,Vt),Ze=new F2(G,on,Vt,Ne),ue=new CL(G,Dt,on),Pe=new GL(G,Dt,on),on.programs=me.programs,B.capabilities=Vt,B.extensions=Dt,B.properties=nt,B.renderLists=Le,B.shadowMap=Te,B.state=Ne,B.info=on}w!==li&&(q=new qL(w,t.width,t.height,d,o,a));const Se=new D2(B,G);this.xr=Se,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const b=Dt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Dt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(b){b!==void 0&&(ve=b,this.setSize(xe,Fe,!1))},this.getSize=function(b){return b.set(xe,Fe)},this.setSize=function(b,z,re=!0){if(Se.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=b,Fe=z,t.width=Math.floor(b*ve),t.height=Math.floor(z*ve),re===!0&&(t.style.width=b+"px",t.style.height=z+"px"),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(xe*ve,Fe*ve).floor()},this.setDrawingBufferSize=function(b,z,re){xe=b,Fe=z,ve=re,t.width=Math.floor(b*re),t.height=Math.floor(z*re),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(w===li){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(F)},this.getViewport=function(b){return b.copy(tt)},this.setViewport=function(b,z,re,J){b.isVector4?tt.set(b.x,b.y,b.z,b.w):tt.set(b,z,re,J),Ne.viewport(F.copy(tt).multiplyScalar(hn()).round())},this.getScissor=function(b){return b.copy(wt)},this.setScissor=function(b,z,re,J){b.isVector4?wt.set(b.x,b.y,b.z,b.w):wt.set(b,z,re,J),Ne.scissor(Q.copy(wt).multiplyScalar(hn()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(b){Ne.setScissorTest(Ct=b)},this.setOpaqueSort=function(b){ze=b},this.setTransparentSort=function(b){St=b},this.getClearColor=function(b){return b.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,re=!0){let J=0;if(b){let Z=!1;if($!==null){const Ie=$.texture.format;Z=y.has(Ie)}if(Z){const Ie=$.texture.type,We=S.has(Ie),De=O.getClearColor(),Ue=O.getClearAlpha(),je=De.r,ot=De.g,pt=De.b;We?(R[0]=je,R[1]=ot,R[2]=pt,R[3]=Ue,G.clearBufferuiv(G.COLOR,0,R)):(D[0]=je,D[1]=ot,D[2]=pt,D[3]=Ue,G.clearBufferiv(G.COLOR,0,D))}else J|=G.COLOR_BUFFER_BIT}z&&(J|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),ie=b},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),O.dispose(),Le.dispose(),fe.dispose(),st.dispose(),nt.dispose(),I.dispose(),Me.dispose(),ee.dispose(),be.dispose(),Ze.dispose(),me.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",cl),Se.removeEventListener("sessionend",Oi),ki.stop()};function et(b){b.preventDefault(),jv("WebGLRenderer: Context Lost."),W=!0}function ct(){jv("WebGLRenderer: Context Restored."),W=!1;const b=on.autoReset,z=Te.enabled,re=Te.autoUpdate,J=Te.needsUpdate,Z=Te.type;ht(),on.autoReset=b,Te.enabled=z,Te.autoUpdate=re,Te.needsUpdate=J,Te.type=Z}function ke(b){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function At(b){const z=b.target;z.removeEventListener("dispose",At),Jt(z)}function Jt(b){ti(b),nt.remove(b)}function ti(b){const z=nt.get(b).programs;z!==void 0&&(z.forEach(function(re){me.releaseProgram(re)}),b.isShaderMaterial&&me.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,re,J,Z,Ie){z===null&&(z=Yt);const We=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,De=jo(b,z,re,J,Z);Ne.setMaterial(J,We);let Ue=re.index,je=1;if(J.wireframe===!0){if(Ue=ee.getWireframeAttribute(re),Ue===void 0)return;je=2}const ot=re.drawRange,pt=re.attributes.position;let Ye=ot.start*je,_t=(ot.start+ot.count)*je;Ie!==null&&(Ye=Math.max(Ye,Ie.start*je),_t=Math.min(_t,(Ie.start+Ie.count)*je)),Ue!==null?(Ye=Math.max(Ye,0),_t=Math.min(_t,Ue.count)):pt!=null&&(Ye=Math.max(Ye,0),_t=Math.min(_t,pt.count));const $t=_t-Ye;if($t<0||$t===1/0)return;be.setup(Z,J,De,re,Ue);let Bt,Ut=ue;if(Ue!==null&&(Bt=A.get(Ue),Ut=Pe,Ut.setIndex(Bt)),Z.isMesh)J.wireframe===!0?(Ne.setLineWidth(J.wireframeLinewidth*hn()),Ut.setMode(G.LINES)):Ut.setMode(G.TRIANGLES);else if(Z.isLine){let an=J.linewidth;an===void 0&&(an=1),Ne.setLineWidth(an*hn()),Z.isLineSegments?Ut.setMode(G.LINES):Z.isLineLoop?Ut.setMode(G.LINE_LOOP):Ut.setMode(G.LINE_STRIP)}else Z.isPoints?Ut.setMode(G.POINTS):Z.isSprite&&Ut.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const an=Z._multiDrawStarts,qe=Z._multiDrawCounts,gn=Z._multiDrawCount,Qe=Ue?A.get(Ue).bytesPerElement:1,Bi=nt.get(J).currentProgram.getUniforms();for(let vn=0;vn<gn;vn++)Bi.setValue(G,"_gl_DrawID",vn),Ut.render(an[vn]/Qe,qe[vn])}else if(Z.isInstancedMesh)Ut.renderInstances(Ye,$t,Z.count);else if(re.isInstancedBufferGeometry){const an=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,qe=Math.min(re.instanceCount,an);Ut.renderInstances(Ye,$t,qe)}else Ut.render(Ye,$t)};function Os(b,z,re,J){ie!==null&&b.isNodeMaterial&&ie.setObject(J,b),gt===!0&&he.setState(b,re,!1),b.transparent===!0&&b.side===mr&&b.forceSinglePass===!1?(b.side=ei,b.needsUpdate=!0,as(b,z,J),b.side=Ls,b.needsUpdate=!0,as(b,z,J),b.side=mr):as(b,z,J)}this.compile=function(b,z,re=null){re===null&&(re=b),ie!==null&&ie.renderStart(b,z,re),N=fe.get(re),N.init(z),P.push(N),re.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(N.pushLight(Z),Z.castShadow&&N.pushShadow(Z))}),b!==re&&b.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(N.pushLight(Z),Z.castShadow&&N.pushShadow(Z))}),N.setupLights(),ie!==null&&ie.updateLights(N.state.lightsArray),vt=this.localClippingEnabled,gt=he.init(this.clippingPlanes,vt),gt===!0&&he.setGlobalState(this.clippingPlanes,z),ie!==null&&Te.render(N.state.shadowsArray,re,z);const J=new Set;return b.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Ie=Z.material;if(Ie)if(Array.isArray(Ie))for(let We=0;We<Ie.length;We++){const De=Ie[We];Os(De,re,z,Z),J.add(De)}else Os(Ie,re,z,Z),J.add(Ie)}),N=P.pop(),ie!==null&&ie.renderEnd(),J},this.compileAsync=function(b,z,re=null){const J=this.compile(b,z,re);return new Promise(Z=>{function Ie(){if(J.forEach(function(We){const Ue=nt.get(We).currentProgram;(Ue===void 0||Ue.isReady())&&J.delete(We)}),J.size===0){Z(b);return}setTimeout(Ie,10)}Dt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Ho=null;function Mu(b){Ho&&Ho(b)}function cl(){ki.stop()}function Oi(){ki.start()}const ki=new lS;ki.setAnimationLoop(Mu),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(b){Ho=b,Se.setAnimationLoop(b),b===null?ki.stop():ki.start()},Se.addEventListener("sessionstart",cl),Se.addEventListener("sessionend",Oi),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;ie!==null&&ie.renderStart(b,z);const re=Se.enabled===!0&&Se.isPresenting===!0,J=q!==null&&($===null||re)&&q.begin(B,$);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(z),z=Se.getCamera()),b.isScene===!0&&b.onBeforeRender(B,b,z,$),N=fe.get(b,P.length),N.init(z),N.state.textureUnits=st.getTextureUnits(),P.push(N),Tt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ve.setFromArrayCamera(z):ft.setFromProjectionMatrix(Tt,Fi,z.reversedDepth),vt=this.localClippingEnabled,gt=he.init(this.clippingPlanes,vt),L=Le.get(b,E.length),L.init(),E.push(L),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){const We=B.xr.getDepthSensingMesh();We!==null&&ks(We,z,-1/0,B.sortObjects)}ks(b,z,0,B.sortObjects),L.finish(),ie!==null&&ie.updateLights(N.state.lightsArray),B.sortObjects===!0&&L.sort(ze,St),qt=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,qt&&O.addToRenderList(L,b),this.info.autoReset===!0&&this.info.reset(),gt===!0&&he.beginShadows();const Z=N.state.shadowsArray;if(Te.render(Z,b,z),gt===!0&&he.endShadows(),(J&&q.hasRenderPass())===!1){const We=L.opaque,De=L.transmissive;if(N.setupLights(),z.isArrayCamera){const Ue=z.cameras;if(De.length>0)for(let je=0,ot=Ue.length;je<ot;je++){const pt=Ue[je];Go(We,De,b,pt)}qt&&O.render(b);for(let je=0,ot=Ue.length;je<ot;je++){const pt=Ue[je];ul(L,b,pt,pt.viewport)}}else De.length>0&&Go(We,De,b,z),qt&&O.render(b),ul(L,b,z)}$!==null&&X===0&&(st.updateMultisampleRenderTarget($),st.updateRenderTargetMipmap($)),J&&q.end(B),b.isScene===!0&&b.onAfterRender(B,b,z),be.resetDefaultState(),Y=-1,K=null,P.pop(),P.length>0?(N=P[P.length-1],st.setTextureUnits(N.state.textureUnits),gt===!0&&he.setGlobalState(B.clippingPlanes,N.state.camera)):N=null,E.pop(),E.length>0?L=E[E.length-1]:L=null,ie!==null&&ie.renderEnd()};function ks(b,z,re,J){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)re=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)N.pushLight(b),b.castShadow&&N.pushShadow(b);else if(b.isSprite){const We=z.isArrayCamera?Ve:ft;if(!b.frustumCulled||b.intersectsFrustum(We)){J&&Ft.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Tt);const De=Me.update(b),Ue=b.material;Ue.visible&&L.push(b,De,Ue,re,Ft.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){const We=z.isArrayCamera?Ve:ft;if(!b.frustumCulled||b.intersectsFrustum(We)){const De=Me.update(b),Ue=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ft.copy(b.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Ft.copy(De.boundingSphere.center)),Ft.applyMatrix4(b.matrixWorld).applyMatrix4(Tt)),Array.isArray(Ue)){const je=De.groups;for(let ot=0,pt=je.length;ot<pt;ot++){const Ye=je[ot],_t=Ue[Ye.materialIndex];_t&&_t.visible&&L.push(b,De,_t,re,Ft.z,Ye,z)}}else Ue.visible&&L.push(b,De,Ue,re,Ft.z,null,z)}}}const Ie=b.children;for(let We=0,De=Ie.length;We<De;We++)ks(Ie[We],z,re,J)}function ul(b,z,re,J){const{opaque:Z,transmissive:Ie,transparent:We}=b;N.setupLightsView(re),gt===!0&&he.setGlobalState(B.clippingPlanes,re),J&&Ne.viewport(F.copy(J)),Z.length>0&&os(Z,z,re),Ie.length>0&&os(Ie,z,re),We.length>0&&os(We,z,re),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function Go(b,z,re,J){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[J.id]===void 0){const Ye=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[J.id]=new Qi(1,1,{generateMipmaps:!0,type:Ye?er:li,minFilter:Qr,samples:Math.max(4,Vt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}const Ie=N.state.transmissionRenderTarget[J.id],We=J.viewport||F;Ie.setSize(We.z*B.transmissionResolutionScale,We.w*B.transmissionResolutionScale);const De=B.getRenderTarget(),Ue=B.getActiveCubeFace(),je=B.getActiveMipmapLevel();B.setRenderTarget(Ie),B.getClearColor(ne),ge=B.getClearAlpha(),ge<1&&B.setClearColor(16777215,.5),B.clear(),qt&&O.render(re);const ot=B.toneMapping;B.toneMapping=_r;const pt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),N.setupLightsView(J),gt===!0&&he.setGlobalState(B.clippingPlanes,J),os(b,re,J),st.updateMultisampleRenderTarget(Ie),st.updateRenderTargetMipmap(Ie),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let _t=0,$t=z.length;_t<$t;_t++){const Bt=z[_t],{object:Ut,geometry:an,material:qe,group:gn}=Bt;if(qe.side===mr&&Ut.layers.test(J.layers)){const Qe=qe.side;qe.side=ei,qe.needsUpdate=!0,Wo(Ut,re,J,an,qe,gn),qe.side=Qe,qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(st.updateMultisampleRenderTarget(Ie),st.updateRenderTargetMipmap(Ie))}B.setRenderTarget(De,Ue,je),B.setClearColor(ne,ge),pt!==void 0&&(J.viewport=pt),B.toneMapping=ot}function os(b,z,re){const J=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,Ie=b.length;Z<Ie;Z++){const We=b[Z],{object:De,geometry:Ue,group:je}=We;let ot=We.material;ot.allowOverride===!0&&J!==null&&(ot=J),De.layers.test(re.layers)&&Wo(De,z,re,Ue,ot,je)}}function Wo(b,z,re,J,Z,Ie){ie!==null&&Z.isNodeMaterial&&ie.setObject(b,Z),b.onBeforeRender(B,z,re,J,Z,Ie),b.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Z.onBeforeRender(B,z,re,J,b,Ie),Z.transparent===!0&&Z.side===mr&&Z.forceSinglePass===!1?(Z.side=ei,Z.needsUpdate=!0,B.renderBufferDirect(re,z,J,Z,b,Ie),Z.side=Ls,Z.needsUpdate=!0,B.renderBufferDirect(re,z,J,Z,b,Ie),Z.side=mr):B.renderBufferDirect(re,z,J,Z,b,Ie),b.onAfterRender(B,z,re,J,Z,Ie)}function Xo(b){let z=0;for(const re of b)re.texture!==null&&z++;return z}function as(b,z,re){z.isScene!==!0&&(z=Yt);const J=nt.get(b),Z=N.state.lights,Ie=N.state.shadowsArray,We=Z.state.version,De=me.getParameters(b,Z.state,Ie,z,re,N.state.lightProbeGridArray),Ue=me.getProgramCacheKey(De);let je=J.programs;J.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,J.fog=z.fog;const ot=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;J.envMap=I.get(b.envMap||J.environment,ot),J.envMapRotation=J.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,je===void 0&&(b.addEventListener("dispose",At),je=new Map,J.programs=je,J.programVariants=new Map);let pt=je.get(Ue);if(pt!==void 0){if(J.currentProgram===pt&&J.lightsStateVersion===We)return dl(b,De),pt}else De.uniforms=me.getUniforms(b),ie!==null&&b.isNodeMaterial&&ie.build(b,re,De),b.onBeforeCompile(De,B),pt=me.acquireProgram(De,Ue),je.set(Ue,pt),J.uniforms=De.uniforms;const Ye=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ye.clippingPlanes=he.uniform),dl(b,De),J.needsLights=Bs(b),J.lightsStateVersion=We,J.needsLights&&(Ye.ambientLightColor.value=Z.state.ambient,Ye.lightProbe.value=Z.state.probe,Ye.sunLights.value=Z.state.sun,Ye.sunLightShadows.value=Z.state.sunShadow,Ye.directionalLights.value=Z.state.directional,Ye.directionalLightShadows.value=Z.state.directionalShadow,Ye.spotLights.value=Z.state.spot,Ye.spotLightShadows.value=Z.state.spotShadow,Ye.rectAreaLights.value=Z.state.rectArea,Ye.ltc_1.value=Z.state.rectAreaLTC1,Ye.ltc_2.value=Z.state.rectAreaLTC2,Ye.pointLights.value=Z.state.point,Ye.pointLightShadows.value=Z.state.pointShadow,Ye.hemisphereLights.value=Z.state.hemi,Ye.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ye.sunShadowCascade.value=Z.state.sunShadowCascade,Ye.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ye.spotLightMatrix.value=Z.state.spotLightMatrix,Ye.spotLightMap.value=Z.state.spotLightMap,Ye.pointShadowMatrix.value=Z.state.pointShadowMatrix),J.numLightProbeGrids=Xo(N.state.lightProbeGridArray),J.currentProgram=pt,J.uniformsList=null,pt}function Eu(b,z,re,J,Z){const Ie=nt.get(b),We=Ie.currentProgram.id+","+J+","+Z;let De=Ie.programVariants.get(We);return De===void 0?(De=as(b,z,re),Ie.programVariants.set(We,De)):(Ie.currentProgram=De,Ie.uniformsList=null,Ie.outputColorSpace=J,Ie.toneMapping=Z),De}function Kt(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=Qc.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function dl(b,z){const re=nt.get(b);re.outputColorSpace=z.outputColorSpace,re.batching=z.batching,re.batchingColor=z.batchingColor,re.instancing=z.instancing,re.instancingColor=z.instancingColor,re.instancingMorph=z.instancingMorph,re.skinning=z.skinning,re.morphTargets=z.morphTargets,re.morphNormals=z.morphNormals,re.morphColors=z.morphColors,re.morphTargetsCount=z.morphTargetsCount,re.numClippingPlanes=z.numClippingPlanes,re.numIntersection=z.numClipIntersection,re.vertexAlphas=z.vertexAlphas,re.vertexTangents=z.vertexTangents,re.toneMapping=z.toneMapping}function jo(b,z,re,J,Z){z.isScene!==!0&&(z=Yt),st.resetTextureUnits();const Ie=z.fog,We=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?z.environment:null,De=$===null?B.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Rt.workingColorSpace,Ue=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,je=I.get(J.envMap||We,Ue),ot=J.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pt=!!re.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ye=!!re.morphAttributes.position,_t=!!re.morphAttributes.normal,$t=!!re.morphAttributes.color;let Bt=_r;J.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Bt=B.toneMapping);const Ut=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,an=Ut!==void 0?Ut.length:0,qe=nt.get(J),gn=N.state.lights;if(gt===!0&&(vt===!0||b!==K)){const Nt=b===K&&J.id===Y;he.setState(J,b,Nt)}let Qe=!1,Bi=!1;J.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==gn.state.version||Z.isBatchedMesh&&qe.batching===!1||!Z.isBatchedMesh&&qe.batching===!0||Z.isBatchedMesh&&qe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&qe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&qe.instancing===!1||!Z.isInstancedMesh&&qe.instancing===!0||Z.isSkinnedMesh&&qe.skinning===!1||!Z.isSkinnedMesh&&qe.skinning===!0||Z.isInstancedMesh&&qe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&qe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&qe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&qe.instancingMorph===!1&&Z.morphTexture!==null||qe.envMap!==je||J.fog===!0&&qe.fog!==Ie||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==he.numPlanes||qe.numIntersection!==he.numIntersection)||qe.vertexAlphas!==ot||qe.vertexTangents!==pt||qe.morphTargets!==Ye||qe.morphNormals!==_t||qe.morphColors!==$t||qe.morphTargetsCount!==an||qe.numLightProbeGrids!==Xo(N.state.lightProbeGridArray)?Qe=!0:(qe.outputColorSpace!==De||qe.toneMapping!==Bt)&&(Bi=!0):(Qe=!0,qe.__version=J.version);let vn=qe.currentProgram;(Qe===!0||Bi===!0)&&(vn=Bi===!0?Eu(J,z,Z,De,Bt):as(J,z,Z),ie&&J.isNodeMaterial&&ie.onUpdateProgram(J,vn,qe));let wr=!1,Ei=!1,zi=!1;const Mt=vn.getUniforms(),un=qe.uniforms;if(Ne.useProgram(vn.program)&&(wr=!0,Ei=!0,zi=!0),J.id!==Y&&(Y=J.id,Ei=!0),wr||K!==b){Ne.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Mt.setValue(G,"projectionMatrix",b.projectionMatrix),Mt.setValue(G,"viewMatrix",b.matrixWorldInverse);const Ht=Mt.map.cameraPosition;Ht!==void 0&&Ht.setValue(G,kt.setFromMatrixPosition(b.matrixWorld)),Vt.logarithmicDepthBuffer&&Mt.setValue(G,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Mt.setValue(G,"isOrthographic",b.isOrthographicCamera===!0),K!==b&&(K=b,Ei=!0,zi=!0)}if(qe.needsLights&&(gn.state.sunShadowMap.length>0&&Mt.setValue(G,"sunShadowMap",gn.state.sunShadowMap,st),gn.state.directionalShadowMap.length>0&&Mt.setValue(G,"directionalShadowMap",gn.state.directionalShadowMap,st),gn.state.spotShadowMap.length>0&&Mt.setValue(G,"spotShadowMap",gn.state.spotShadowMap,st),gn.state.pointShadowMap.length>0&&Mt.setValue(G,"pointShadowMap",gn.state.pointShadowMap,st)),Z.isSkinnedMesh){Mt.setOptional(G,Z,"bindMatrix"),Mt.setOptional(G,Z,"bindMatrixInverse");const Nt=Z.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),Mt.setValue(G,"boneTexture",Nt.boneTexture,st))}Z.isBatchedMesh&&(Mt.setOptional(G,Z,"batchingTexture"),Mt.setValue(G,"batchingTexture",Z._matricesTexture,st),Mt.setOptional(G,Z,"batchingIdTexture"),Mt.setValue(G,"batchingIdTexture",Z._indirectTexture,st),Mt.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Mt.setValue(G,"batchingColorTexture",Z._colorsTexture,st));const Dn=re.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&pe.update(Z,re,vn),(Ei||qe.receiveShadow!==Z.receiveShadow)&&(qe.receiveShadow=Z.receiveShadow,Mt.setValue(G,"receiveShadow",Z.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&z.environment!==null&&(un.envMapIntensity.value=z.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=O2()),Ei){if(Mt.setValue(G,"toneMappingExposure",B.toneMappingExposure),qe.needsLights&&fl(un,zi),Ie&&J.fog===!0&&Re.refreshFogUniforms(un,Ie),Re.refreshMaterialUniforms(un,J,ve,Fe,N.state.transmissionRenderTarget[b.id]),qe.needsLights&&qe.numLightProbeGrids>0){const Nt=C;let Ht=0;for(const Mn of N.state.lightProbeGridArray)Mn.texture!==null&&(Nt.textures[Ht]=Mn.texture,Nt.min[Ht]=Mn.boundingBox.min,Nt.max[Ht]=Mn.boundingBox.max,Nt.resolution[Ht]=Mn.resolution,Ht++);for(const Mn in Nt)Nt[Mn].length=Ht;un.probesSH.value=Nt.textures,un.probesMin.value=Nt.min,un.probesMax.value=Nt.max,un.probesResolution.value=Nt.resolution}Qc.upload(G,Kt(qe),un,st)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Qc.upload(G,Kt(qe),un,st),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Mt.setValue(G,"center",Z.center),Mt.setValue(G,"modelViewMatrix",Z.modelViewMatrix),Mt.setValue(G,"normalMatrix",Z.normalMatrix),Mt.setValue(G,"modelMatrix",Z.matrixWorld),J.uniformsGroups!==void 0){const Nt=J.uniformsGroups;for(let Ht=0,Mn=Nt.length;Ht<Mn;Ht++){const Tr=Nt[Ht];Ze.update(Tr,vn),Ze.bind(Tr,vn)}}return vn}function fl(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function Bs(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(b,z,re){const J=nt.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),nt.get(b.texture).__webglTexture=z,nt.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:re,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){const re=nt.get(b);re.__webglFramebuffer=z,re.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,re=0){$=b,de=z,X=re;let J=null,Z=!1,Ie=!1;if(b){const De=nt.get(b);if(De.__useDefaultFramebuffer!==void 0){Ne.bindFramebuffer(G.FRAMEBUFFER,De.__webglFramebuffer),F.copy(b.viewport),Q.copy(b.scissor),Ce=b.scissorTest,Ne.viewport(F),Ne.scissor(Q),Ne.setScissorTest(Ce),Y=-1;return}else if(De.__webglFramebuffer===void 0)st.setupRenderTarget(b);else if(De.__hasExternalTextures)st.rebindTextures(b,nt.get(b.texture).__webglTexture,nt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ot=b.depthTexture;if(De.__boundDepthTexture!==ot){if(ot!==null&&nt.has(ot)&&(b.width!==ot.image.width||b.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(b)}}const Ue=b.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ie=!0);const je=nt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(je[z])?J=je[z][re]:J=je[z],Z=!0):b.samples>0&&st.useMultisampledRTT(b)===!1?J=nt.get(b).__webglMultisampledFramebuffer:Array.isArray(je)?J=je[re]:J=je,F.copy(b.viewport),Q.copy(b.scissor),Ce=b.scissorTest}else F.copy(tt).multiplyScalar(ve).floor(),Q.copy(wt).multiplyScalar(ve).floor(),Ce=Ct;if(re!==0&&(J=ce),Ne.bindFramebuffer(G.FRAMEBUFFER,J)&&Ne.drawBuffers(b,J),Ne.viewport(F),Ne.scissor(Q),Ne.setScissorTest(Ce),Z){const De=nt.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,De.__webglTexture,re)}else if(Ie){const De=z;for(let Ue=0;Ue<b.textures.length;Ue++){const je=nt.get(b.textures[Ue]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ue,je.__webglTexture,re,De)}}else if(b!==null&&re!==0){const De=nt.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,De.__webglTexture,re)}Y=-1};function hl(b){const z=nt.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=Vt.textureFormatReadable(b.format),z.__typeReadable=Vt.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,re,J,Z,Ie,We,De=0){if(!(b&&b.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&We!==void 0&&(Ue=Ue[We],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Ne.bindFramebuffer(G.FRAMEBUFFER,Ue);try{const je=b.textures[De],ot=je.format,pt=je.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+De);const Ye=hl(je);if(Ye.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-J&&re>=0&&re<=b.height-Z&&G.readPixels(z,re,J,Z,we.convert(ot),we.convert(pt),Ie)}finally{const je=$!==null?nt.get($).__webglFramebuffer:null;Ne.bindFramebuffer(G.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(b,z,re,J,Z,Ie,We,De=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&We!==void 0&&(Ue=Ue[We],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(z>=0&&z<=b.width-J&&re>=0&&re<=b.height-Z){Ne.bindFramebuffer(G.FRAMEBUFFER,Ue);const je=b.textures[De],ot=je.format,pt=je.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+De);const Ye=hl(je);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _t=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,_t),G.bufferData(G.PIXEL_PACK_BUFFER,Ie.byteLength,G.STREAM_READ),G.readPixels(z,re,J,Z,we.convert(ot),we.convert(pt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const $t=$!==null?nt.get($).__webglFramebuffer:null;Ne.bindFramebuffer(G.FRAMEBUFFER,$t);const Bt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await WR(G,Bt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,_t),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ie),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(_t),G.deleteSync(Bt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,re=0){const J=Math.pow(2,-re),Z=Math.floor(b.image.width*J),Ie=Math.floor(b.image.height*J),We=z!==null?z.x:0,De=z!==null?z.y:0;st.setTexture2D(b,0),G.copyTexSubImage2D(G.TEXTURE_2D,re,0,0,We,De,Z,Ie),Ne.unbindTexture()},this.copyTextureToTexture=function(b,z,re=null,J=null,Z=0,Ie=0){let We,De,Ue,je,ot,pt,Ye,_t,$t;const Bt=b.isCompressedTexture?b.mipmaps[Ie]:b.image;if(re!==null)We=re.max.x-re.min.x,De=re.max.y-re.min.y,Ue=re.isBox3?re.max.z-re.min.z:1,je=re.min.x,ot=re.min.y,pt=re.isBox3?re.min.z:0;else{const Mt=Math.pow(2,-Z);We=Math.floor(Bt.width*Mt),De=Math.floor(Bt.height*Mt),b.isDataArrayTexture?Ue=Bt.depth:b.isData3DTexture?Ue=Math.floor(Bt.depth*Mt):Ue=1,je=0,ot=0,pt=0}J!==null?(Ye=J.x,_t=J.y,$t=J.z):(Ye=0,_t=0,$t=0);const Ut=we.convert(z.format),an=we.convert(z.type);let qe;z.isData3DTexture?(st.setTexture3D(z,0),qe=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(st.setTexture2DArray(z,0),qe=G.TEXTURE_2D_ARRAY):(st.setTexture2D(z,0),qe=G.TEXTURE_2D),Ne.activeTexture(G.TEXTURE0),Ne.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),Ne.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ne.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);const gn=Ne.getParameter(G.UNPACK_ROW_LENGTH),Qe=Ne.getParameter(G.UNPACK_IMAGE_HEIGHT),Bi=Ne.getParameter(G.UNPACK_SKIP_PIXELS),vn=Ne.getParameter(G.UNPACK_SKIP_ROWS),wr=Ne.getParameter(G.UNPACK_SKIP_IMAGES);Ne.pixelStorei(G.UNPACK_ROW_LENGTH,Bt.width),Ne.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Bt.height),Ne.pixelStorei(G.UNPACK_SKIP_PIXELS,je),Ne.pixelStorei(G.UNPACK_SKIP_ROWS,ot),Ne.pixelStorei(G.UNPACK_SKIP_IMAGES,pt);const Ei=b.isDataArrayTexture||b.isData3DTexture,zi=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const Mt=nt.get(b),un=nt.get(z),Dn=nt.get(Mt.__renderTarget),Nt=nt.get(un.__renderTarget);Ne.bindFramebuffer(G.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Ne.bindFramebuffer(G.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ht=0;Ht<Ue;Ht++)Ei&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,nt.get(b).__webglTexture,Z,pt+Ht),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,nt.get(z).__webglTexture,Ie,$t+Ht)),G.blitFramebuffer(je,ot,je+We,ot+De,Ye,_t,Ye+We,_t+De,G.DEPTH_BUFFER_BIT,G.NEAREST);Ne.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||b.isRenderTargetTexture||nt.has(b)){const Mt=nt.get(b),un=nt.get(z);Ne.bindFramebuffer(G.READ_FRAMEBUFFER,V),Ne.bindFramebuffer(G.DRAW_FRAMEBUFFER,oe);for(let Dn=0;Dn<Ue;Dn++)Ei?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Mt.__webglTexture,Z,pt+Dn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Mt.__webglTexture,Z),zi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,un.__webglTexture,Ie,$t+Dn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,un.__webglTexture,Ie),Z!==0?G.blitFramebuffer(je,ot,je+We,ot+De,Ye,_t,Ye+We,_t+De,G.COLOR_BUFFER_BIT,G.NEAREST):zi?G.copyTexSubImage3D(qe,Ie,Ye,_t,$t+Dn,je,ot,We,De):G.copyTexSubImage2D(qe,Ie,Ye,_t,je,ot,We,De);Ne.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else zi?b.isDataTexture||b.isData3DTexture?G.texSubImage3D(qe,Ie,Ye,_t,$t,We,De,Ue,Ut,an,Bt.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(qe,Ie,Ye,_t,$t,We,De,Ue,Ut,Bt.data):G.texSubImage3D(qe,Ie,Ye,_t,$t,We,De,Ue,Ut,an,Bt):b.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ie,Ye,_t,We,De,Ut,an,Bt.data):b.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ie,Ye,_t,Bt.width,Bt.height,Ut,Bt.data):G.texSubImage2D(G.TEXTURE_2D,Ie,Ye,_t,We,De,Ut,an,Bt);Ne.pixelStorei(G.UNPACK_ROW_LENGTH,gn),Ne.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Qe),Ne.pixelStorei(G.UNPACK_SKIP_PIXELS,Bi),Ne.pixelStorei(G.UNPACK_SKIP_ROWS,vn),Ne.pixelStorei(G.UNPACK_SKIP_IMAGES,wr),Ie===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(qe),Ne.unbindTexture()},this.initRenderTarget=function(b){nt.get(b).__webglFramebuffer===void 0&&st.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?st.setTextureCube(b,0):b.isData3DTexture?st.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?st.setTexture2DArray(b,0):st.setTexture2D(b,0),Ne.unbindTexture()},this.resetState=function(){de=0,X=0,$=null,Ne.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}}const Pa=new ae;function _i(n,e,t,r,o,a){const c=2*Math.PI*o/4,d=Math.max(a-2*o,0),f=Math.PI/4;Pa.copy(e),Pa[r]=0,Pa.normalize();const h=.5*c/(c+d),m=1-Pa.angleTo(n)/f;return Math.sign(Pa[t])===1?m*h:d/(c+d)+h+h*(1-m)}class Wa extends Us{constructor(e=1,t=1,r=1,o=2,a=.1){const c=o*2+1;if(a=Math.min(e/2,t/2,r/2,a),super(1,1,1,c,c,c),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:r,segments:o,radius:a},c===1)return;const d=this.toNonIndexed();this.index=null,this.attributes.position=d.attributes.position,this.attributes.normal=d.attributes.normal,this.attributes.uv=d.attributes.uv;const f=new ae,h=new ae,m=new ae(e,t,r).divideScalar(2).subScalar(a),v=this.attributes.position.array,g=this.attributes.normal.array,_=this.attributes.uv.array,M=v.length/6,w=new ae,y=.5/c;for(let S=0,R=0;S<v.length;S+=3,R+=2)switch(f.fromArray(v,S),h.copy(f),h.x-=Math.sign(h.x)*y,h.y-=Math.sign(h.y)*y,h.z-=Math.sign(h.z)*y,h.normalize(),v[S+0]=m.x*Math.sign(f.x)+h.x*a,v[S+1]=m.y*Math.sign(f.y)+h.y*a,v[S+2]=m.z*Math.sign(f.z)+h.z*a,g[S+0]=h.x,g[S+1]=h.y,g[S+2]=h.z,Math.floor(S/M)){case 0:w.set(1,0,0),_[R+0]=_i(w,h,"z","y",a,r),_[R+1]=1-_i(w,h,"y","z",a,t);break;case 1:w.set(-1,0,0),_[R+0]=1-_i(w,h,"z","y",a,r),_[R+1]=1-_i(w,h,"y","z",a,t);break;case 2:w.set(0,1,0),_[R+0]=1-_i(w,h,"x","z",a,e),_[R+1]=_i(w,h,"z","x",a,r);break;case 3:w.set(0,-1,0),_[R+0]=1-_i(w,h,"x","z",a,e),_[R+1]=1-_i(w,h,"z","x",a,r);break;case 4:w.set(0,0,1),_[R+0]=1-_i(w,h,"x","y",a,e),_[R+1]=1-_i(w,h,"y","x",a,t);break;case 5:w.set(0,0,-1),_[R+0]=_i(w,h,"x","y",a,e),_[R+1]=1-_i(w,h,"y","x",a,t);break}}static fromJSON(e){return new Wa(e.width,e.height,e.depth,e.segments,e.radius)}}const Yr=.62,Hc=.055,Wf=.34,Bx=5,zx=16,B2=[[{label:"ESC",u:1,role:"accent",code:"Escape"},{label:"1",u:1,role:"alpha",code:"Digit1"},{label:"2",u:1,role:"alpha",code:"Digit2"},{label:"3",u:1,role:"alpha",code:"Digit3"},{label:"4",u:1,role:"alpha",code:"Digit4"},{label:"5",u:1,role:"alpha",code:"Digit5"},{label:"6",u:1,role:"alpha",code:"Digit6"},{label:"7",u:1,role:"alpha",code:"Digit7"},{label:"8",u:1,role:"alpha",code:"Digit8"},{label:"9",u:1,role:"alpha",code:"Digit9"},{label:"0",u:1,role:"alpha",code:"Digit0"},{label:"-",u:1,role:"alpha",code:"Minus"},{label:"=",u:1,role:"alpha",code:"Equal"},{label:"BKSP",u:2,role:"mod",code:"Backspace"},{label:"DEL",u:1,role:"mod",code:"Delete"}],[{label:"TAB",u:1.5,role:"mod",code:"Tab"},{label:"Q",u:1,role:"alpha",code:"KeyQ"},{label:"W",u:1,role:"alpha",code:"KeyW"},{label:"E",u:1,role:"alpha",code:"KeyE"},{label:"R",u:1,role:"accent",code:"KeyR"},{label:"T",u:1,role:"alpha",code:"KeyT"},{label:"Y",u:1,role:"alpha",code:"KeyY"},{label:"U",u:1,role:"alpha",code:"KeyU"},{label:"I",u:1,role:"alpha",code:"KeyI"},{label:"O",u:1,role:"alpha",code:"KeyO"},{label:"P",u:1,role:"alpha",code:"KeyP"},{label:"[",u:1,role:"alpha",code:"BracketLeft"},{label:"]",u:1,role:"alpha",code:"BracketRight"},{label:"\\",u:1.5,role:"mod",code:"Backslash"},{label:"PGUP",u:1,role:"mod",code:"PageUp"}],[{label:"CAPS",u:1.75,role:"mod",code:"CapsLock"},{label:"A",u:1,role:"alpha",code:"KeyA"},{label:"S",u:1,role:"alpha",code:"KeyS"},{label:"D",u:1,role:"alpha",code:"KeyD"},{label:"F",u:1,role:"alpha",code:"KeyF"},{label:"G",u:1,role:"alpha",code:"KeyG"},{label:"H",u:1,role:"alpha",code:"KeyH"},{label:"J",u:1,role:"alpha",code:"KeyJ"},{label:"K",u:1,role:"accent",code:"KeyK"},{label:"L",u:1,role:"alpha",code:"KeyL"},{label:";",u:1,role:"alpha",code:"Semicolon"},{label:"'",u:1,role:"alpha",code:"Quote"},{label:"ENTER",u:2.25,role:"accent",code:"Enter"},{label:"PGDN",u:1,role:"mod",code:"PageDown"}],[{label:"SHIFT",u:2.25,role:"mod",code:"ShiftLeft"},{label:"Z",u:1,role:"alpha",code:"KeyZ"},{label:"X",u:1,role:"alpha",code:"KeyX"},{label:"C",u:1,role:"alpha",code:"KeyC"},{label:"V",u:1,role:"alpha",code:"KeyV"},{label:"B",u:1,role:"alpha",code:"KeyB"},{label:"N",u:1,role:"alpha",code:"KeyN"},{label:"M",u:1,role:"alpha",code:"KeyM"},{label:",",u:1,role:"alpha",code:"Comma"},{label:".",u:1,role:"alpha",code:"Period"},{label:"/",u:1,role:"alpha",code:"Slash"},{label:"SHIFT",u:1.75,role:"mod",code:"ShiftRight"},{label:"▲",u:1,role:"accent",code:"ArrowUp"},{label:"END",u:1,role:"mod",code:"End"}],[{label:"CTRL",u:1.25,role:"mod",code:"ControlLeft"},{label:"SYS",u:1.25,role:"mod",code:"MetaLeft"},{label:"ALT",u:1.25,role:"mod",code:"AltLeft"},{label:"RITIK // DEV",u:6.25,role:"space",code:"Space"},{label:"FN",u:1,role:"mod",code:"Fn"},{label:"ALT",u:1,role:"mod",code:"AltRight"},{label:"◄",u:1,role:"accent",code:"ArrowLeft"},{label:"▼",u:1,role:"accent",code:"ArrowDown"},{label:"►",u:1,role:"accent",code:"ArrowRight"}]],z2=[{label:"/>",role:"accent",pos:[-5.6,2.3,-1.6],rot:[.4,.5,-.2],speed:.9},{label:"SSH",role:"mod",pos:[5.5,2,-2],rot:[-.3,-.6,.25],speed:1.1},{label:"GIT",role:"alpha",pos:[-5.1,-2.2,-.8],rot:[.5,-.4,.3],speed:.75},{label:"AWS",role:"accent",pos:[5.2,-1.9,-1.2],rot:[-.4,.45,-.3],speed:1}];function V2(n,e){const t=document.createElement("canvas");t.width=256,t.height=128;const r=t.getContext("2d");r.clearRect(0,0,t.width,t.height);const a=n.length>2?34:52;r.font=`600 ${a}px "JetBrains Mono", monospace`,r.textAlign="center",r.textBaseline="middle",e==="accent"?r.fillStyle="#0A0C10":e==="space"?r.fillStyle="rgba(56, 189, 248, 0.78)":e==="mod"?r.fillStyle="rgba(156, 163, 175, 0.85)":r.fillStyle="rgba(243, 244, 246, 0.88)",r.fillText(n,t.width/2,t.height/2);const c=new Lb(t);return c.anisotropy=4,c.needsUpdate=!0,c}function H2(){const n=Oe.useRef(null);return Oe.useEffect(()=>{const e=n.current;if(!e)return;const t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=new yb;r.fog=new Gp(658448,.048);const o=new Mi(42,window.innerWidth/window.innerHeight,.1,60);o.position.set(0,1.8,8.6);const a=new k2({antialias:!0,alpha:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio,2)),a.setSize(window.innerWidth,window.innerHeight),a.toneMapping=Np,a.toneMappingExposure=1.15,e.appendChild(a.domElement);const c=new Hb(14412542,.45);r.add(c);const d=new Vb(16317180,1.8);d.position.set(4.5,7.5,6),r.add(d);const f=new gx(3718648,18,22,1.6);f.position.set(-4.2,2.2,3.8),r.add(f);const h=new gx(6514417,10,20,1.7);h.position.set(4.8,-1.5,3.2),r.add(h);const m=new Cs;r.add(m);const v=zx*Yr,g=Bx*Yr,_=v+.56,M=g+.56,w=[],y=Ve=>(w.push(Ve),Ve),S=y(new Wa(_,.56,M,4,.14)),R=y(new Ts({color:1053725,metalness:.78,roughness:.3})),D=new Qn(S,R);D.position.y=-.24,m.add(D);const C=y(new Us(v+.14,.04,g+.14)),L=y(new Ts({color:461069,metalness:.5,roughness:.6,emissive:959977,emissiveIntensity:.16})),N=new Qn(C,L);N.position.y=.045,m.add(N);const E=y(new Wa(2.6,.06,.1,2,.02)),P=y(new Ts({color:3718648,emissive:3718648,emissiveIntensity:.75,metalness:.3,roughness:.2})),q=new Qn(E,P);q.position.set(0,.055,-M/2+.14),m.add(q);const B={alpha:y(new Ts({color:1712172,metalness:.25,roughness:.52})),mod:y(new Ts({color:1185311,metalness:.35,roughness:.48})),accent:y(new Ts({color:3718648,emissive:165063,emissiveIntensity:.35,metalness:.2,roughness:.35})),space:y(new Ts({color:1383206,metalness:.35,roughness:.45}))},W=new Map,ie=Ve=>{if(!W.has(Ve)){const gt=Ve*Yr-Hc,vt=Yr-Hc;W.set(Ve,y(new Wa(gt,Wf,vt,3,.06)))}return W.get(Ve)},ce=new Map,V=Ve=>{if(!ce.has(Ve)){const gt=(Ve*Yr-Hc)*.78,vt=(Yr-Hc)*.44;ce.set(Ve,y(new al(gt,vt)))}return ce.get(Ve)},oe=new Map,de=(Ve,gt)=>{const vt=`${gt}:${Ve}`;if(!oe.has(vt)){const Tt=y(V2(Ve,gt));oe.set(vt,y(new Jy({map:Tt,transparent:!0,depthWrite:!1})))}return oe.get(vt)},X=[],$=new Map;B2.forEach((Ve,gt)=>{let vt=0;const Tt=(gt-(Bx-1)/2)*Yr;Ve.forEach((kt,Ft)=>{const Yt=(vt+kt.u/2-zx/2)*Yr;vt+=kt.u;const qt=new Cs,hn=.22;qt.position.set(Yt,hn,Tt);const G=new Qn(ie(kt.u),B[kt.role]);qt.add(G);const xt=new Qn(V(kt.u),de(kt.label,kt.role));xt.rotation.x=-Math.PI/2,xt.position.y=Wf/2+.004,qt.add(xt),m.add(qt);const Dt={group:qt,baseY:hn,x:Yt,z:Tt,press:0,phase:gt*.65+Ft*.35};X.push(Dt),kt.code&&$.set(kt.code,Dt)})});const Y=z2.map((Ve,gt)=>{const vt=new Cs,Tt=new Qn(ie(1.15),B[Ve.role]),kt=new Qn(V(1.15),de(Ve.label,Ve.role));return kt.rotation.x=-Math.PI/2,kt.position.y=Wf/2+.004,vt.add(Tt,kt),vt.position.set(...Ve.pos),vt.rotation.set(...Ve.rot),r.add(vt),{group:vt,basePos:[...Ve.pos],baseRot:[...Ve.rot],speed:Ve.speed,offset:gt*1.4}}),K=120,F=new Float32Array(K*3);for(let Ve=0;Ve<K;Ve+=1)F[Ve*3]=(Math.random()-.5)*18,F[Ve*3+1]=(Math.random()-.5)*12,F[Ve*3+2]=(Math.random()-.5)*8-2;const Q=y(new Er);Q.setAttribute("position",new es(F,3));const Ce=y(new eS({color:3718648,size:.035,transparent:!0,opacity:.45})),ne=new Pb(Q,Ce);r.add(ne);const ge={x:0,y:0,targetX:0,targetY:0};let xe=0,Fe=window.scrollY,ve=0;const ze=Ve=>{ge.targetX=(Ve.clientX/window.innerWidth-.5)*2,ge.targetY=(Ve.clientY/window.innerHeight-.5)*2},St=Ve=>{const gt=$.get(Ve.code);gt&&(gt.press=1)},tt=()=>{o.aspect=window.innerWidth/window.innerHeight,o.updateProjectionMatrix(),a.setPixelRatio(Math.min(window.devicePixelRatio,2)),a.setSize(window.innerWidth,window.innerHeight)};window.addEventListener("pointermove",ze,{passive:!0}),window.addEventListener("keydown",St),window.addEventListener("resize",tt);let wt=0;const Ct=new Wb,ft=()=>{wt=window.requestAnimationFrame(ft);const Ve=Ct.getElapsedTime(),gt=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),vt=window.scrollY,Tt=cr.clamp(vt/gt,0,1);xe=cr.lerp(xe,Tt,.08);const kt=Math.abs(vt-Fe);Fe=vt,ve=cr.lerp(ve,Math.min(kt*.015,1),.12),ge.x=cr.lerp(ge.x,ge.targetX,.05),ge.y=cr.lerp(ge.y,ge.targetY,.05);const Ft=t?0:1,Yt=Math.sin(xe*Math.PI*1.4)*1.3+ge.x*.35,qt=1.65-xe*.75-ge.y*.25,hn=8.4-Math.sin(xe*Math.PI)*1.35;o.position.x=cr.lerp(o.position.x,Yt,.06),o.position.y=cr.lerp(o.position.y,qt,.06),o.position.z=cr.lerp(o.position.z,hn,.06),o.lookAt(0,-.15,0),m.rotation.x=.58+xe*.38+ge.y*.08*Ft,m.rotation.y=-.22+xe*.55+ge.x*.14*Ft,m.rotation.z=-.06+Math.sin(xe*Math.PI)*.08,m.position.y=-.55+Math.sin(Ve*.7)*.08*Ft;for(let G=0;G<X.length;G+=1){const xt=X[G];xt.press=cr.lerp(xt.press,0,.14);const Dt=Ft*(Math.sin(Ve*1.6+xt.phase)*.014+Math.sin(Ve*5+xt.x*1.3)*.045*ve);xt.group.position.y=xt.baseY+Dt-xt.press*.11}if(!t){for(let G=0;G<Y.length;G+=1){const xt=Y[G];xt.group.position.y=xt.basePos[1]+Math.sin(Ve*xt.speed+xt.offset)*.24,xt.group.rotation.x=xt.baseRot[0]+Math.sin(Ve*.5+xt.offset)*.18,xt.group.rotation.y=xt.baseRot[1]+Ve*.18*xt.speed}ne.rotation.y=Ve*.02}L.emissiveIntensity=.16+Math.sin(Ve*1.4)*.05+ve*.25,a.render(r,o)};return ft(),()=>{window.cancelAnimationFrame(wt),window.removeEventListener("pointermove",ze),window.removeEventListener("keydown",St),window.removeEventListener("resize",tt),w.forEach(Ve=>{typeof Ve.dispose=="function"&&Ve.dispose()}),a.dispose(),a.domElement.parentNode===e&&e.removeChild(a.domElement)}},[]),k.jsx("div",{ref:n,className:"pointer-events-none fixed inset-0 z-0 overflow-hidden","aria-hidden":"true"})}var Vx="1.3.30";function _S(n,e,t){return Math.max(n,Math.min(e,t))}function G2(n,e,t){return(1-t)*n+t*e}function W2(n,e,t,r){return G2(n,e,1-Math.exp(-t*r))}function X2(n,e){return(n%e+e)%e}const j2=.05;var Y2=class{constructor(){Ge(this,"isRunning",!1);Ge(this,"value",0);Ge(this,"from",0);Ge(this,"to",0);Ge(this,"currentTime",0);Ge(this,"lerp");Ge(this,"duration");Ge(this,"easing");Ge(this,"onUpdate")}advance(n){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=n;const r=_S(0,this.currentTime/this.duration,1);e=r>=1;const o=e?1:this.easing(r);this.value=this.from+(this.to-this.from)*o}else this.lerp?(this.value=W2(this.value,this.to,this.lerp*60,n),Math.abs(this.to-this.value)<j2&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(n,e,{lerp:t,duration:r,easing:o,onStart:a,onUpdate:c}){this.from=this.value=n,this.to=e,this.lerp=t,this.duration=r,this.easing=o,this.currentTime=0,this.isRunning=!0,a==null||a(),this.onUpdate=c}};function q2(n,e){let t;return function(...r){clearTimeout(t),t=setTimeout(()=>{t=void 0,n.apply(this,r)},e)}}var K2=class{constructor(n,e,{autoResize:t=!0,debounce:r=250}={}){Ge(this,"wrapper");Ge(this,"content");Ge(this,"width",0);Ge(this,"height",0);Ge(this,"scrollHeight",0);Ge(this,"scrollWidth",0);Ge(this,"debouncedResize");Ge(this,"wrapperResizeObserver");Ge(this,"contentResizeObserver");Ge(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ge(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ge(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=n,this.content=e,t&&(this.debouncedResize=q2(this.resize,r),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var n,e;(n=this.wrapperResizeObserver)==null||n.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},yS=class{constructor(){Ge(this,"events",{})}emit(n,...e){var r;const t=this.events[n]||[];for(let o=0,a=t.length;o<a;o++)(r=t[o])==null||r.call(t,...e)}on(n,e){return this.events[n]?this.events[n].push(e):this.events[n]=[e],()=>{var t;this.events[n]=(t=this.events[n])==null?void 0:t.filter(r=>e!==r)}}off(n,e){var t;this.events[n]=(t=this.events[n])==null?void 0:t.filter(r=>e!==r)}destroy(){this.events={}}};const $2=100/6,qr={passive:!1};function Hx(n,e){return n===1?$2:n===2?e:1}var Z2=class{constructor(n,e={wheelMultiplier:1,touchMultiplier:1}){Ge(this,"element");Ge(this,"options");Ge(this,"touchStart",{x:0,y:0});Ge(this,"lastDelta",{x:0,y:0});Ge(this,"window",{width:0,height:0});Ge(this,"emitter",new yS);Ge(this,"onTouchStart",n=>{const{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:n})});Ge(this,"onTouchMove",n=>{const{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n,r=-(e-this.touchStart.x)*this.options.touchMultiplier,o=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:r,y:o},this.emitter.emit("scroll",{deltaX:r,deltaY:o,event:n})});Ge(this,"onTouchEnd",n=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:n})});Ge(this,"onWheel",n=>{let{deltaX:e,deltaY:t,deltaMode:r}=n;const o=Hx(r,this.window.width),a=Hx(r,this.window.height);e*=o,t*=a,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:n})});Ge(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=n,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,qr),this.element.addEventListener("touchstart",this.onTouchStart,qr),this.element.addEventListener("touchmove",this.onTouchMove,qr),this.element.addEventListener("touchend",this.onTouchEnd,qr)}on(n,e){return this.emitter.on(n,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,qr),this.element.removeEventListener("touchstart",this.onTouchStart,qr),this.element.removeEventListener("touchmove",this.onTouchMove,qr),this.element.removeEventListener("touchend",this.onTouchEnd,qr)}};const Gx=n=>Math.min(1,1.001-2**(-10*n)),La=new WeakMap;var Q2=class SS{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:r=e,smoothWheel:o=!0,syncTouch:a=!1,syncTouchLerp:c=.075,touchInertiaExponent:d=1.7,duration:f,easing:h,lerp:m=.1,infinite:v=!1,orientation:g="vertical",gestureOrientation:_=g==="horizontal"?"both":"vertical",touchMultiplier:M=1,wheelMultiplier:w=1,autoResize:y=!0,prevent:S,virtualScroll:R,overscroll:D=!0,autoRaf:C=!1,anchors:L=!1,autoToggle:N=!1,allowNestedScroll:E=!1,__experimental__naiveDimensions:P=!1,naiveDimensions:q=P,stopInertiaOnNavigate:B=!1,respectReducedMotion:W=!0}={}){Ge(this,"_isScrolling",!1);Ge(this,"_isStopped",!1);Ge(this,"_isLocked",!1);Ge(this,"_isManuallyLocked",!1);Ge(this,"_preventNextNativeScrollEvent",!1);Ge(this,"_resetVelocityTimeout",null);Ge(this,"_rafId",null);Ge(this,"_isDraggingSelection",!1);Ge(this,"nestedInstances",new Set);Ge(this,"_nestedSweepFrame",0);Ge(this,"_adopter",null);Ge(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Ge(this,"isTouching");Ge(this,"isIos");Ge(this,"time",0);Ge(this,"userData",{});Ge(this,"lastVelocity",0);Ge(this,"velocity",0);Ge(this,"direction",0);Ge(this,"options");Ge(this,"targetScroll");Ge(this,"animatedScroll");Ge(this,"animate",new Y2);Ge(this,"emitter",new yS);Ge(this,"dimensions");Ge(this,"virtualScroll");Ge(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Ge(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Ge(this,"onTransitionEnd",e=>{var t;(t=e.propertyName)!=null&&t.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Ge(this,"onClick",e=>{const t=e.composedPath().filter(o=>o instanceof HTMLAnchorElement&&o.href).map(o=>new URL(o.href)),r=new URL(window.location.href);if(this.options.anchors){const o=t.find(a=>r.host===a.host&&r.pathname===a.pathname&&a.hash);if(o){const a=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,c=decodeURIComponent(o.hash);this.scrollTo(c,a);return}}if(this.options.stopInertiaOnNavigate&&t.some(o=>r.host===o.host&&r.pathname!==o.pathname)){this.internalReset();return}});Ge(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Ge(this,"onVirtualScroll",e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:t,deltaY:r,event:o}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:r,event:o}),o.ctrlKey||o.lenisStopPropagation)return;const a=o.type.includes("touch"),c=o.type.includes("wheel");if(a&&this.isIos&&(o.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(o)),this._isDraggingSelection)){o.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=o.type==="touchstart"||o.type==="touchmove";const d=t===0&&r===0;if(this.options.syncTouch&&a&&o.type==="touchstart"&&d&&!this.isStopped&&!this.isLocked){this.internalReset();return}const f=this.options.gestureOrientation==="vertical"&&r===0||this.options.gestureOrientation==="horizontal"&&t===0,h=this.options.allowNestedScroll==="smooth";if(d||f&&!h)return;const m=Math.abs(t)>=Math.abs(r)?"horizontal":"vertical";if(this._adopter&&m!==(this.isHorizontal?"horizontal":"vertical"))return;let v=o.composedPath();v=v.slice(0,v.indexOf(this.rootElement));const g=this.options.prevent,_=C=>{var L,N,E,P,q;return typeof g=="function"&&(g==null?void 0:g(C))||((L=C.hasAttribute)==null?void 0:L.call(C,"data-lenis-prevent"))||m==="vertical"&&((N=C.hasAttribute)==null?void 0:N.call(C,"data-lenis-prevent-vertical"))||m==="horizontal"&&((E=C.hasAttribute)==null?void 0:E.call(C,"data-lenis-prevent-horizontal"))||a&&((P=C.hasAttribute)==null?void 0:P.call(C,"data-lenis-prevent-touch"))||c&&((q=C.hasAttribute)==null?void 0:q.call(C,"data-lenis-prevent-wheel"))},M=v.find(C=>C instanceof HTMLElement&&(_(C)||this.options.allowNestedScroll&&this.hasNestedScroll(C,{deltaX:t,deltaY:r})));if(M){h&&(c&&this.options.smoothWheel||a&&this.options.syncTouch)&&!v.slice(v.indexOf(M)).some(C=>C instanceof HTMLElement&&_(C))&&this.isNestedAdoptable(M)&&this.adoptNestedScroller(M,e);return}if(f)return;const w=this.options.syncTouch&&a||this.options.smoothWheel&&c,y=!w&&o.type==="touchmove"&&!o.cancelable;if(this.isStopped||this.isLocked&&!y){o.cancelable&&o.preventDefault();return}if(!w){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),o.lenisStopPropagation=!0;return}let S=r;this.options.gestureOrientation==="both"?S=Math.abs(r)>Math.abs(t)?r:t:this.options.gestureOrientation==="horizontal"&&(S=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?S:r)>0||this.animatedScroll===this.limit&&(this._adopter?S:r)<0))&&(o.lenisStopPropagation=!0),o.cancelable&&o.preventDefault();const R=a&&this.options.syncTouch,D=a&&o.type==="touchend";D&&(S=Math.sign(S)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+S,{programmatic:!1,...R?{lerp:D?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ge(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Ge(this,"raf",e=>{const t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(const r of this.nestedInstances)r.time=t,r.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Vx,window.lenis||(window.lenis={}),window.lenis.version=Vx,g==="horizontal"&&(window.lenis.horizontal=!0),a===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof f=="number"&&typeof h!="function"?h=Gx:typeof h=="function"&&typeof f!="number"&&(f=1),this.options={wrapper:e,content:t,eventsTarget:r,smoothWheel:o,syncTouch:a,syncTouchLerp:c,touchInertiaExponent:d,duration:f,easing:h,lerp:m,infinite:v,gestureOrientation:_,orientation:g,touchMultiplier:M,wheelMultiplier:w,autoResize:y,prevent:S,virtualScroll:R,overscroll:D,autoRaf:C,anchors:L,autoToggle:N,allowNestedScroll:E,naiveDimensions:q,stopInertiaOnNavigate:B,respectReducedMotion:W},this.dimensions=new K2(e,t,{autoResize:y}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Z2(r,{touchMultiplier:M,wheelMultiplier:w}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),La.set(this.rootElement,this)}static get(e){return La.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),La.get(this.rootElement)===this&&La.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const r=e.targetTouches[0]??e.changedTouches[0];if(!r)return!1;const o=t.getRangeAt(0).getClientRects();if(o.length===0)return!1;const a=o[0],c=o[o.length-1],d=40,f=Math.hypot(r.clientX-a.left,r.clientY-a.top)<=d,h=Math.hypot(r.clientX-c.right,r.clientY-c.bottom)<=d;return f||h}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:r=!1,lock:o=!1,programmatic:a=!0,lerp:c=a?this.options.lerp:void 0,duration:d=a?this.options.duration:void 0,easing:f=a?this.options.easing:void 0,onStart:h,onComplete:m,force:v=!1,userData:g}={}){if(this.prefersReducedMotion&&(a?r=!0:(c=1,d=void 0,f=void 0)),(this.isStopped||this._isLocked)&&!v)return;let _=e,M=t;if(typeof _=="string"&&["top","left","start","#"].includes(_))_=0;else if(typeof _=="string"&&["bottom","right","end"].includes(_))_=this.limit;else{let w=null;if(typeof _=="string"?(w=_.startsWith("#")?document.getElementById(_.slice(1)):document.querySelector(_),w||(_==="#top"?_=0:console.warn("Lenis: Target not found",_))):_ instanceof Element&&(w=_),w){if(this.options.wrapper!==window){const L=this.rootElement.getBoundingClientRect();M-=this.isHorizontal?L.left:L.top}const y=w.getBoundingClientRect(),S=getComputedStyle(w),R=this.isHorizontal?Number.parseFloat(S.scrollMarginLeft):Number.parseFloat(S.scrollMarginTop),D=getComputedStyle(this.rootElement),C=this.isHorizontal?Number.parseFloat(D.scrollPaddingLeft):Number.parseFloat(D.scrollPaddingTop);_=(this.isHorizontal?y.left:y.top)+this.animatedScroll-(Number.isNaN(R)?0:R)-(Number.isNaN(C)?0:C)}}if(typeof _=="number"){if(_+=M,this.options.infinite){if(a){this.targetScroll=this.animatedScroll=this.scroll;const w=_-this.animatedScroll;w>this.limit/2?_-=this.limit:w<-this.limit/2&&(_+=this.limit)}}else _=_S(0,_,this.limit);if(_===this.targetScroll){h==null||h(this),m==null||m(this);return}if(this.userData=g??{},r){this.animatedScroll=this.targetScroll=_,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}a||(this.targetScroll=_),typeof d=="number"&&typeof f!="function"?f=Gx:typeof f=="function"&&typeof d!="number"&&(d=1),this.animate.fromTo(this.animatedScroll,_,{duration:d,easing:f,lerp:c,onStart:()=>{o&&(this.isLocked=!0),this.isScrolling="smooth",h==null||h(this)},onUpdate:(w,y)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=w-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=w,this.setScroll(this.scroll),a&&(this.targetScroll=w),y||this.emit(),y&&(this.internalReset(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(La.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){var h;const r=getComputedStyle(e),o=["auto","overlay","scroll"].includes(r.overflowX)&&e.scrollWidth>e.clientWidth,a=["auto","overlay","scroll"].includes(r.overflowY)&&e.scrollHeight>e.clientHeight,c=o&&!a?"horizontal":"vertical",d=(h=window.lenis)==null?void 0:h.horizontal,f=new SS({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:c,gestureOrientation:c,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});f._adopter=this,window.lenis&&(window.lenis.horizontal=d),this.nestedInstances.add(f),t.event.type.includes("touch")&&(f.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,f.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,f.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,f.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),f.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:r}){const o=Date.now();e._lenis||(e._lenis={});const a=e._lenis;let c,d,f,h,m,v,g,_,M,w;if(o-(a.time??0)>2e3){a.time=Date.now();const E=window.getComputedStyle(e);if(a.computedStyle=E,c=["auto","overlay","scroll"].includes(E.overflowX),d=["auto","overlay","scroll"].includes(E.overflowY),m=["auto"].includes(E.overscrollBehaviorX),v=["auto"].includes(E.overscrollBehaviorY),a.hasOverflowX=c,a.hasOverflowY=d,!(c||d))return!1;g=e.scrollWidth,_=e.scrollHeight,M=e.clientWidth,w=e.clientHeight,f=g>M,h=_>w,a.isScrollableX=f,a.isScrollableY=h,a.scrollWidth=g,a.scrollHeight=_,a.clientWidth=M,a.clientHeight=w,a.hasOverscrollBehaviorX=m,a.hasOverscrollBehaviorY=v}else f=a.isScrollableX,h=a.isScrollableY,c=a.hasOverflowX,d=a.hasOverflowY,g=a.scrollWidth,_=a.scrollHeight,M=a.clientWidth,w=a.clientHeight,m=a.hasOverscrollBehaviorX,v=a.hasOverscrollBehaviorY;if(!(c&&f||d&&h))return!1;const y=Math.abs(t)>=Math.abs(r)?"horizontal":"vertical";let S,R,D,C,L,N;if(y==="horizontal")S=Math.round(e.scrollLeft),R=g-M,D=t,C=c,L=f,N=m;else if(y==="vertical")S=Math.round(e.scrollTop),R=_-w,D=r,C=d,L=h,N=v;else return!1;return!N&&(S>=R||S<=0)?!0:(D>0?S<R:S>0)&&C&&L}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?X2(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function J2(){Oe.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=new Q2({duration:1.15,easing:a=>Math.min(1,1.001-Math.pow(2,-10*a)),smoothWheel:!0,touchMultiplier:1.5});let t=0;const r=a=>{e.raf(a),t=window.requestAnimationFrame(r)};t=window.requestAnimationFrame(r);const o=a=>{const c=a.target.closest('a[href^="#"]');if(!c)return;const d=c.getAttribute("href");if(!d||d==="#")return;const f=document.querySelector(d);f&&(a.preventDefault(),e.scrollTo(f,{offset:-64}))};return document.addEventListener("click",o),()=>{window.cancelAnimationFrame(t),document.removeEventListener("click",o),e.destroy()}},[])}function eD(){return J2(),k.jsxs("div",{className:"relative min-h-screen bg-[#0A0C10] text-[#F3F4F6]",children:[k.jsx(H2,{}),k.jsx("div",{className:"pointer-events-none fixed inset-0 z-[1] bg-gradient-to-b from-[#0A0C10]/30 via-[#0A0C10]/15 to-[#0A0C10]/65","aria-hidden":"true"}),k.jsx(CE,{}),k.jsxs("main",{className:"relative z-10",children:[k.jsx(iR,{}),k.jsx(rR,{}),k.jsx(sR,{}),k.jsx(oR,{}),k.jsx(aR,{})]}),k.jsx("div",{className:"relative z-10",children:k.jsx(lR,{})})]})}uE.createRoot(document.getElementById("root")).render(k.jsx(Oe.StrictMode,{children:k.jsx(eD,{})}));
