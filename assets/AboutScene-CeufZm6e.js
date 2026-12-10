import{a as e,c as t,r as n}from"./index-a8GrXm3e.js";import{A as r,C as i,E as a,F as o,I as s,L as c,M as l,N as u,P as d,S as f,T as p,_ as m,b as h,c as g,d as _,f as ee,g as v,i as y,k as b,l as te,m as x,n as ne,p as re,r as ie,s as ae,t as oe,u as se,v as ce,w as le,x as ue,y as de,z as fe}from"./shared-CnRYUq7U.js";function pe(e,t,n){return Math.max(t,Math.min(e,n))}var S={toVector(e,t){return e===void 0&&(e=t),Array.isArray(e)?e:[e,e]},add(e,t){return[e[0]+t[0],e[1]+t[1]]},sub(e,t){return[e[0]-t[0],e[1]-t[1]]},addTo(e,t){e[0]+=t[0],e[1]+=t[1]},subTo(e,t){e[0]-=t[0],e[1]-=t[1]}};function me(e,t,n){return t===0||Math.abs(t)===1/0?e**(n*5):e*t*n/(t+n*e)}function he(e,t,n,r=.15){return r===0?pe(e,t,n):e<t?-me(t-e,n-t,r)+t:e>n?+me(e-n,n-t,r)+n:e}function ge(e,[t,n],[r,i]){let[[a,o],[s,c]]=e;return[he(t,a,o,r),he(n,s,c,i)]}function _e(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function ve(e){var t=_e(e,`string`);return typeof t==`symbol`?t:String(t)}function C(e,t,n){return t=ve(t),t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ye(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function w(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?ye(Object(n),!0).forEach(function(t){C(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ye(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}var be={pointer:{start:`down`,change:`move`,end:`up`},mouse:{start:`down`,change:`move`,end:`up`},touch:{start:`start`,change:`move`,end:`end`},gesture:{start:`start`,change:`change`,end:`end`}};function xe(e){return e?e[0].toUpperCase()+e.slice(1):``}var Se=[`enter`,`leave`];function Ce(e=!1,t){return e&&!Se.includes(t)}function we(e,t=``,n=!1){let r=be[e],i=r&&r[t]||t;return`on`+xe(e)+xe(i)+(Ce(n,i)?`Capture`:``)}var Te=[`gotpointercapture`,`lostpointercapture`];function Ee(e){let t=e.substring(2).toLowerCase(),n=!!~t.indexOf(`passive`);n&&(t=t.replace(`passive`,``));let r=Te.includes(t)?`capturecapture`:`capture`,i=!!~t.indexOf(r);return i&&(t=t.replace(`capture`,``)),{device:t,capture:i,passive:n}}function De(e,t=``){let n=be[e];return e+(n&&n[t]||t)}function Oe(e){return`touches`in e}function ke(e){return Oe(e)?`touch`:`pointerType`in e?e.pointerType:`mouse`}function Ae(e){return Array.from(e.touches).filter(t=>{var n,r;return t.target===e.currentTarget||((n=e.currentTarget)==null||(r=n.contains)==null?void 0:r.call(n,t.target))})}function je(e){return e.type===`touchend`||e.type===`touchcancel`?e.changedTouches:e.targetTouches}function Me(e){return Oe(e)?je(e)[0]:e}function Ne(e,t){try{let n=t.clientX-e.clientX,r=t.clientY-e.clientY,i=(t.clientX+e.clientX)/2,a=(t.clientY+e.clientY)/2,o=Math.hypot(n,r);return{angle:-(Math.atan2(n,r)*180)/Math.PI,distance:o,origin:[i,a]}}catch{}return null}function Pe(e){return Ae(e).map(e=>e.identifier)}function Fe(e,t){let[n,r]=Array.from(e.touches).filter(e=>t.includes(e.identifier));return Ne(n,r)}function Ie(e){let t=Me(e);return Oe(e)?t.identifier:t.pointerId}function T(e){let t=Me(e);return[t.clientX,t.clientY]}var Le=40,Re=800;function ze(e){let{deltaX:t,deltaY:n,deltaMode:r}=e;return r===1?(t*=Le,n*=Le):r===2&&(t*=Re,n*=Re),[t,n]}function Be(e){let{scrollX:t,scrollY:n,scrollLeft:r,scrollTop:i}=e.currentTarget;return[t??r??0,n??i??0]}function Ve(e){let t={};if(`buttons`in e&&(t.buttons=e.buttons),`shiftKey`in e){let{shiftKey:n,altKey:r,metaKey:i,ctrlKey:a}=e;Object.assign(t,{shiftKey:n,altKey:r,metaKey:i,ctrlKey:a})}return t}function He(e,...t){return typeof e==`function`?e(...t):e}function Ue(){}function We(...e){return e.length===0?Ue:e.length===1?e[0]:function(){let t;for(let n of e)t=n.apply(this,arguments)||t;return t}}function Ge(e,t){return Object.assign({},t,e||{})}var Ke=32,qe=class{constructor(e,t,n){this.ctrl=e,this.args=t,this.key=n,this.state||(this.state={},this.computeValues([0,0]),this.computeInitial(),this.init&&this.init(),this.reset())}get state(){return this.ctrl.state[this.key]}set state(e){this.ctrl.state[this.key]=e}get shared(){return this.ctrl.state.shared}get eventStore(){return this.ctrl.gestureEventStores[this.key]}get timeoutStore(){return this.ctrl.gestureTimeoutStores[this.key]}get config(){return this.ctrl.config[this.key]}get sharedConfig(){return this.ctrl.config.shared}get handler(){return this.ctrl.handlers[this.key]}reset(){let{state:e,shared:t,ingKey:n,args:r}=this;t[n]=e._active=e.active=e._blocked=e._force=!1,e._step=[!1,!1],e.intentional=!1,e._movement=[0,0],e._distance=[0,0],e._direction=[0,0],e._delta=[0,0],e._bounds=[[-1/0,1/0],[-1/0,1/0]],e.args=r,e.axis=void 0,e.memo=void 0,e.elapsedTime=e.timeDelta=0,e.direction=[0,0],e.distance=[0,0],e.overflow=[0,0],e._movementBound=[!1,!1],e.velocity=[0,0],e.movement=[0,0],e.delta=[0,0],e.timeStamp=0}start(e){let t=this.state,n=this.config;t._active||(this.reset(),this.computeInitial(),t._active=!0,t.target=e.target,t.currentTarget=e.currentTarget,t.lastOffset=n.from?He(n.from,t):t.offset,t.offset=t.lastOffset,t.startTime=t.timeStamp=e.timeStamp)}computeValues(e){let t=this.state;t._values=e,t.values=this.config.transform(e)}computeInitial(){let e=this.state;e._initial=e._values,e.initial=e.values}compute(e){let{state:t,config:n,shared:r}=this;t.args=this.args;let i=0;if(e&&(t.event=e,n.preventDefault&&e.cancelable&&t.event.preventDefault(),t.type=e.type,r.touches=this.ctrl.pointerIds.size||this.ctrl.touchIds.size,r.locked=!!document.pointerLockElement,Object.assign(r,Ve(e)),r.down=r.pressed=r.buttons%2==1||r.touches>0,i=e.timeStamp-t.timeStamp,t.timeStamp=e.timeStamp,t.elapsedTime=t.timeStamp-t.startTime),t._active){let e=t._delta.map(Math.abs);S.addTo(t._distance,e)}this.axisIntent&&this.axisIntent(e);let[a,o]=t._movement,[s,c]=n.threshold,{_step:l,values:u}=t;if(n.hasCustomTransform?(l[0]===!1&&(l[0]=Math.abs(a)>=s&&u[0]),l[1]===!1&&(l[1]=Math.abs(o)>=c&&u[1])):(l[0]===!1&&(l[0]=Math.abs(a)>=s&&Math.sign(a)*s),l[1]===!1&&(l[1]=Math.abs(o)>=c&&Math.sign(o)*c)),t.intentional=l[0]!==!1||l[1]!==!1,!t.intentional)return;let d=[0,0];if(n.hasCustomTransform){let[e,t]=u;d[0]=l[0]===!1?0:e-l[0],d[1]=l[1]===!1?0:t-l[1]}else d[0]=l[0]===!1?0:a-l[0],d[1]=l[1]===!1?0:o-l[1];this.restrictToAxis&&!t._blocked&&this.restrictToAxis(d);let f=t.offset,p=t._active&&!t._blocked||t.active;p&&(t.first=t._active&&!t.active,t.last=!t._active&&t.active,t.active=r[this.ingKey]=t._active,e&&(t.first&&(`bounds`in n&&(t._bounds=He(n.bounds,t)),this.setup&&this.setup()),t.movement=d,this.computeOffset()));let[m,h]=t.offset,[[g,_],[ee,v]]=t._bounds;t.overflow=[m<g?-1:+(m>_),h<ee?-1:+(h>v)],t._movementBound[0]=t.overflow[0]?t._movementBound[0]===!1?t._movement[0]:t._movementBound[0]:!1,t._movementBound[1]=t.overflow[1]?t._movementBound[1]===!1?t._movement[1]:t._movementBound[1]:!1;let y=t._active&&n.rubberband||[0,0];if(t.offset=ge(t._bounds,t.offset,y),t.delta=S.sub(t.offset,f),this.computeMovement(),p&&(!t.last||i>Ke)){t.delta=S.sub(t.offset,f);let e=t.delta.map(Math.abs);S.addTo(t.distance,e),t.direction=t.delta.map(Math.sign),t._direction=t._delta.map(Math.sign),!t.first&&i>0&&(t.velocity=[e[0]/i,e[1]/i],t.timeDelta=i)}}emit(){let e=this.state,t=this.shared,n=this.config;if(e._active||this.clean(),(e._blocked||!e.intentional)&&!e._force&&!n.triggerAllEvents)return;let r=this.handler(w(w(w({},t),e),{},{[this.aliasKey]:e.values}));r!==void 0&&(e.memo=r)}clean(){this.eventStore.clean(),this.timeoutStore.clean()}};function Je([e,t],n){let r=Math.abs(e),i=Math.abs(t);if(r>i&&r>n)return`x`;if(i>r&&i>n)return`y`}var E=class extends qe{constructor(...e){super(...e),C(this,`aliasKey`,`xy`)}reset(){super.reset(),this.state.axis=void 0}init(){this.state.offset=[0,0],this.state.lastOffset=[0,0]}computeOffset(){this.state.offset=S.add(this.state.lastOffset,this.state.movement)}computeMovement(){this.state.movement=S.sub(this.state.offset,this.state.lastOffset)}axisIntent(e){let t=this.state,n=this.config;if(!t.axis&&e){let r=typeof n.axisThreshold==`object`?n.axisThreshold[ke(e)]:n.axisThreshold;t.axis=Je(t._movement,r)}t._blocked=(n.lockDirection||!!n.axis)&&!t.axis||!!n.axis&&n.axis!==t.axis}restrictToAxis(e){if(this.config.axis||this.config.lockDirection)switch(this.state.axis){case`x`:e[1]=0;break;case`y`:e[0]=0}}},Ye=e=>e,Xe=.15,Ze={enabled(e=!0){return e},eventOptions(e,t,n){return w(w({},n.shared.eventOptions),e)},preventDefault(e=!1){return e},triggerAllEvents(e=!1){return e},rubberband(e=0){switch(e){case!0:return[Xe,Xe];case!1:return[0,0];default:return S.toVector(e)}},from(e){if(typeof e==`function`)return e;if(e!=null)return S.toVector(e)},transform(e,t,n){let r=e||n.shared.transform;return this.hasCustomTransform=!!r,r||Ye},threshold(e){return S.toVector(e,0)}},Qe=0,D=w(w({},Ze),{},{axis(e,t,{axis:n}){if(this.lockDirection=n===`lock`,!this.lockDirection)return n},axisThreshold(e=Qe){return e},bounds(e={}){if(typeof e==`function`)return t=>D.bounds(e(t));if(`current`in e)return()=>e.current;if(typeof HTMLElement==`function`&&e instanceof HTMLElement)return e;let{left:t=-1/0,right:n=1/0,top:r=-1/0,bottom:i=1/0}=e;return[[t,n],[r,i]]}}),$e={ArrowRight:(e,t=1)=>[e*t,0],ArrowLeft:(e,t=1)=>[-1*e*t,0],ArrowUp:(e,t=1)=>[0,-1*e*t],ArrowDown:(e,t=1)=>[0,e*t]},et=class extends E{constructor(...e){super(...e),C(this,`ingKey`,`dragging`)}reset(){super.reset();let e=this.state;e._pointerId=void 0,e._pointerActive=!1,e._keyboardActive=!1,e._preventScroll=!1,e._delayed=!1,e.swipe=[0,0],e.tap=!1,e.canceled=!1,e.cancel=this.cancel.bind(this)}setup(){let e=this.state;if(e._bounds instanceof HTMLElement){let t=e._bounds.getBoundingClientRect(),n=e.currentTarget.getBoundingClientRect(),r={left:t.left-n.left+e.offset[0],right:t.right-n.right+e.offset[0],top:t.top-n.top+e.offset[1],bottom:t.bottom-n.bottom+e.offset[1]};e._bounds=D.bounds(r)}}cancel(){let e=this.state;e.canceled||(e.canceled=!0,e._active=!1,setTimeout(()=>{this.compute(),this.emit()},0))}setActive(){this.state._active=this.state._pointerActive||this.state._keyboardActive}clean(){this.pointerClean(),this.state._pointerActive=!1,this.state._keyboardActive=!1,super.clean()}pointerDown(e){let t=this.config,n=this.state;if(e.buttons!=null&&(Array.isArray(t.pointerButtons)?!t.pointerButtons.includes(e.buttons):t.pointerButtons!==-1&&t.pointerButtons!==e.buttons))return;let r=this.ctrl.setEventIds(e);t.pointerCapture&&e.target.setPointerCapture(e.pointerId),r&&r.size>1&&n._pointerActive||(this.start(e),this.setupPointer(e),n._pointerId=Ie(e),n._pointerActive=!0,this.computeValues(T(e)),this.computeInitial(),t.preventScrollAxis&&ke(e)!==`mouse`?(n._active=!1,this.setupScrollPrevention(e)):t.delay>0?(this.setupDelayTrigger(e),t.triggerAllEvents&&(this.compute(e),this.emit())):this.startPointerDrag(e))}startPointerDrag(e){let t=this.state;t._active=!0,t._preventScroll=!0,t._delayed=!1,this.compute(e),this.emit()}pointerMove(e){let t=this.state,n=this.config;if(!t._pointerActive)return;let r=Ie(e);if(t._pointerId!==void 0&&r!==t._pointerId)return;let i=T(e);if(document.pointerLockElement===e.target?t._delta=[e.movementX,e.movementY]:(t._delta=S.sub(i,t._values),this.computeValues(i)),S.addTo(t._movement,t._delta),this.compute(e),t._delayed&&t.intentional)this.timeoutStore.remove(`dragDelay`),t.active=!1,this.startPointerDrag(e);else if(n.preventScrollAxis&&!t._preventScroll){if(t.axis){if(t.axis===n.preventScrollAxis||n.preventScrollAxis===`xy`){t._active=!1,this.clean();return}this.timeoutStore.remove(`startPointerDrag`),this.startPointerDrag(e);return}}else this.emit()}pointerUp(e){this.ctrl.setEventIds(e);try{this.config.pointerCapture&&e.target.hasPointerCapture(e.pointerId)&&e.target.releasePointerCapture(e.pointerId)}catch{}let t=this.state,n=this.config;if(!t._active||!t._pointerActive)return;let r=Ie(e);if(t._pointerId!==void 0&&r!==t._pointerId)return;this.state._pointerActive=!1,this.setActive(),this.compute(e);let[i,a]=t._distance;if(t.tap=i<=n.tapsThreshold&&a<=n.tapsThreshold,t.tap&&n.filterTaps)t._force=!0;else{let[e,r]=t._delta,[i,a]=t._movement,[o,s]=n.swipe.velocity,[c,l]=n.swipe.distance,u=n.swipe.duration;if(t.elapsedTime<u){let n=Math.abs(e/t.timeDelta),u=Math.abs(r/t.timeDelta);n>o&&Math.abs(i)>c&&(t.swipe[0]=Math.sign(e)),u>s&&Math.abs(a)>l&&(t.swipe[1]=Math.sign(r))}}this.emit()}pointerClick(e){!this.state.tap&&e.detail>0&&(e.preventDefault(),e.stopPropagation())}setupPointer(e){let t=this.config,n=t.device;t.pointerLock&&e.currentTarget.requestPointerLock(),t.pointerCapture||(this.eventStore.add(this.sharedConfig.window,n,`change`,this.pointerMove.bind(this)),this.eventStore.add(this.sharedConfig.window,n,`end`,this.pointerUp.bind(this)),this.eventStore.add(this.sharedConfig.window,n,`cancel`,this.pointerUp.bind(this)))}pointerClean(){this.config.pointerLock&&document.pointerLockElement===this.state.currentTarget&&document.exitPointerLock()}preventScroll(e){this.state._preventScroll&&e.cancelable&&e.preventDefault()}setupScrollPrevention(e){this.state._preventScroll=!1,tt(e);let t=this.eventStore.add(this.sharedConfig.window,`touch`,`change`,this.preventScroll.bind(this),{passive:!1});this.eventStore.add(this.sharedConfig.window,`touch`,`end`,t),this.eventStore.add(this.sharedConfig.window,`touch`,`cancel`,t),this.timeoutStore.add(`startPointerDrag`,this.startPointerDrag.bind(this),this.config.preventScrollDelay,e)}setupDelayTrigger(e){this.state._delayed=!0,this.timeoutStore.add(`dragDelay`,()=>{this.state._step=[0,0],this.startPointerDrag(e)},this.config.delay)}keyDown(e){let t=$e[e.key];if(t){let n=this.state,r=e.shiftKey?10:e.altKey?.1:1;this.start(e),n._delta=t(this.config.keyboardDisplacement,r),n._keyboardActive=!0,S.addTo(n._movement,n._delta),this.compute(e),this.emit()}}keyUp(e){e.key in $e&&(this.state._keyboardActive=!1,this.setActive(),this.compute(e),this.emit())}bind(e){let t=this.config.device;e(t,`start`,this.pointerDown.bind(this)),this.config.pointerCapture&&(e(t,`change`,this.pointerMove.bind(this)),e(t,`end`,this.pointerUp.bind(this)),e(t,`cancel`,this.pointerUp.bind(this)),e(`lostPointerCapture`,``,this.pointerUp.bind(this))),this.config.keys&&(e(`key`,`down`,this.keyDown.bind(this)),e(`key`,`up`,this.keyUp.bind(this))),this.config.filterTaps&&e(`click`,``,this.pointerClick.bind(this),{capture:!0,passive:!1})}};function tt(e){`persist`in e&&typeof e.persist==`function`&&e.persist()}var O=typeof window<`u`&&window.document&&window.document.createElement;function nt(){return O&&`ontouchstart`in window}function rt(){return nt()||O&&window.navigator.maxTouchPoints>1}function it(){return O&&`onpointerdown`in window}function at(){return O&&`exitPointerLock`in window.document}function ot(){try{return`constructor`in GestureEvent}catch{return!1}}var k={isBrowser:O,gesture:ot(),touch:nt(),touchscreen:rt(),pointer:it(),pointerLock:at()},st=250,ct=180,lt=.5,ut=50,dt=250,ft=10,pt={mouse:0,touch:0,pen:8},mt=w(w({},D),{},{device(e,t,{pointer:{touch:n=!1,lock:r=!1,mouse:i=!1}={}}){return this.pointerLock=r&&k.pointerLock,k.touch&&n?`touch`:this.pointerLock?`mouse`:k.pointer&&!i?`pointer`:k.touch?`touch`:`mouse`},preventScrollAxis(e,t,{preventScroll:n}){if(this.preventScrollDelay=typeof n==`number`?n:n||n===void 0&&e?st:void 0,k.touchscreen&&n!==!1)return e||(n===void 0?void 0:`y`)},pointerCapture(e,t,{pointer:{capture:n=!0,buttons:r=1,keys:i=!0}={}}){return this.pointerButtons=r,this.keys=i,!this.pointerLock&&this.device===`pointer`&&n},threshold(e,t,{filterTaps:n=!1,tapsThreshold:r=3,axis:i=void 0}){let a=S.toVector(e,n?r:+!!i);return this.filterTaps=n,this.tapsThreshold=r,a},swipe({velocity:e=lt,distance:t=ut,duration:n=dt}={}){return{velocity:this.transform(S.toVector(e)),distance:this.transform(S.toVector(t)),duration:n}},delay(e=0){switch(e){case!0:return ct;case!1:return 0;default:return e}},axisThreshold(e){return e?w(w({},pt),e):pt},keyboardDisplacement(e=ft){return e}});function ht(e){let[t,n]=e.overflow,[r,i]=e._delta,[a,o]=e._direction;(t<0&&r>0&&a<0||t>0&&r<0&&a>0)&&(e._movement[0]=e._movementBound[0]),(n<0&&i>0&&o<0||n>0&&i<0&&o>0)&&(e._movement[1]=e._movementBound[1])}var gt=30,_t=100,vt=class extends qe{constructor(...e){super(...e),C(this,`ingKey`,`pinching`),C(this,`aliasKey`,`da`)}init(){this.state.offset=[1,0],this.state.lastOffset=[1,0],this.state._pointerEvents=new Map}reset(){super.reset();let e=this.state;e._touchIds=[],e.canceled=!1,e.cancel=this.cancel.bind(this),e.turns=0}computeOffset(){let{type:e,movement:t,lastOffset:n}=this.state;e===`wheel`?this.state.offset=S.add(t,n):this.state.offset=[(1+t[0])*n[0],t[1]+n[1]]}computeMovement(){let{offset:e,lastOffset:t}=this.state;this.state.movement=[e[0]/t[0],e[1]-t[1]]}axisIntent(){let e=this.state,[t,n]=e._movement;if(!e.axis){let r=Math.abs(t)*gt-Math.abs(n);r<0?e.axis=`angle`:r>0&&(e.axis=`scale`)}}restrictToAxis(e){this.config.lockDirection&&(this.state.axis===`scale`?e[1]=0:this.state.axis===`angle`&&(e[0]=0))}cancel(){let e=this.state;e.canceled||setTimeout(()=>{e.canceled=!0,e._active=!1,this.compute(),this.emit()},0)}touchStart(e){this.ctrl.setEventIds(e);let t=this.state,n=this.ctrl.touchIds;if(t._active&&t._touchIds.every(e=>n.has(e))||n.size<2)return;this.start(e),t._touchIds=Array.from(n).slice(0,2);let r=Fe(e,t._touchIds);r&&this.pinchStart(e,r)}pointerStart(e){if(e.buttons!=null&&e.buttons%2!=1)return;this.ctrl.setEventIds(e),e.target.setPointerCapture(e.pointerId);let t=this.state,n=t._pointerEvents,r=this.ctrl.pointerIds;if(t._active&&Array.from(n.keys()).every(e=>r.has(e))||(n.size<2&&n.set(e.pointerId,e),t._pointerEvents.size<2))return;this.start(e);let i=Ne(...Array.from(n.values()));i&&this.pinchStart(e,i)}pinchStart(e,t){let n=this.state;n.origin=t.origin,this.computeValues([t.distance,t.angle]),this.computeInitial(),this.compute(e),this.emit()}touchMove(e){if(!this.state._active)return;let t=Fe(e,this.state._touchIds);t&&this.pinchMove(e,t)}pointerMove(e){let t=this.state._pointerEvents;if(t.has(e.pointerId)&&t.set(e.pointerId,e),!this.state._active)return;let n=Ne(...Array.from(t.values()));n&&this.pinchMove(e,n)}pinchMove(e,t){let n=this.state,r=n._values[1],i=t.angle-r,a=0;Math.abs(i)>270&&(a+=Math.sign(i)),this.computeValues([t.distance,t.angle-360*a]),n.origin=t.origin,n.turns=a,n._movement=[n._values[0]/n._initial[0]-1,n._values[1]-n._initial[1]],this.compute(e),this.emit()}touchEnd(e){this.ctrl.setEventIds(e),this.state._active&&this.state._touchIds.some(e=>!this.ctrl.touchIds.has(e))&&(this.state._active=!1,this.compute(e),this.emit())}pointerEnd(e){let t=this.state;this.ctrl.setEventIds(e);try{e.target.releasePointerCapture(e.pointerId)}catch{}t._pointerEvents.has(e.pointerId)&&t._pointerEvents.delete(e.pointerId),t._active&&t._pointerEvents.size<2&&(t._active=!1,this.compute(e),this.emit())}gestureStart(e){e.cancelable&&e.preventDefault();let t=this.state;t._active||(this.start(e),this.computeValues([e.scale,e.rotation]),t.origin=[e.clientX,e.clientY],this.compute(e),this.emit())}gestureMove(e){if(e.cancelable&&e.preventDefault(),!this.state._active)return;let t=this.state;this.computeValues([e.scale,e.rotation]),t.origin=[e.clientX,e.clientY];let n=t._movement;t._movement=[e.scale-1,e.rotation],t._delta=S.sub(t._movement,n),this.compute(e),this.emit()}gestureEnd(e){this.state._active&&(this.state._active=!1,this.compute(e),this.emit())}wheel(e){let t=this.config.modifierKey;t&&(Array.isArray(t)?!t.find(t=>e[t]):!e[t])||(this.state._active?this.wheelChange(e):this.wheelStart(e),this.timeoutStore.add(`wheelEnd`,this.wheelEnd.bind(this)))}wheelStart(e){this.start(e),this.wheelChange(e)}wheelChange(e){`uv`in e||e.cancelable&&e.preventDefault();let t=this.state;t._delta=[-ze(e)[1]/_t*t.offset[0],0],S.addTo(t._movement,t._delta),ht(t),this.state.origin=[e.clientX,e.clientY],this.compute(e),this.emit()}wheelEnd(){this.state._active&&(this.state._active=!1,this.compute(),this.emit())}bind(e){let t=this.config.device;t&&(e(t,`start`,this[t+`Start`].bind(this)),e(t,`change`,this[t+`Move`].bind(this)),e(t,`end`,this[t+`End`].bind(this)),e(t,`cancel`,this[t+`End`].bind(this)),e(`lostPointerCapture`,``,this[t+`End`].bind(this))),this.config.pinchOnWheel&&e(`wheel`,``,this.wheel.bind(this),{passive:!1})}},yt=w(w({},Ze),{},{device(e,t,{shared:n,pointer:{touch:r=!1}={}}){if(n.target&&!k.touch&&k.gesture)return`gesture`;if(k.touch&&r)return`touch`;if(k.touchscreen){if(k.pointer)return`pointer`;if(k.touch)return`touch`}},bounds(e,t,{scaleBounds:n={},angleBounds:r={}}){let i=e=>{let t=Ge(He(n,e),{min:-1/0,max:1/0});return[t.min,t.max]},a=e=>{let t=Ge(He(r,e),{min:-1/0,max:1/0});return[t.min,t.max]};return typeof n!=`function`&&typeof r!=`function`?[i(),a()]:e=>[i(e),a(e)]},threshold(e,t,n){return this.lockDirection=n.axis===`lock`,S.toVector(e,this.lockDirection?[.1,3]:0)},modifierKey(e){return e===void 0?`ctrlKey`:e},pinchOnWheel(e=!0){return e}}),bt=class extends E{constructor(...e){super(...e),C(this,`ingKey`,`moving`)}move(e){this.config.mouseOnly&&e.pointerType!==`mouse`||(this.state._active?this.moveChange(e):this.moveStart(e),this.timeoutStore.add(`moveEnd`,this.moveEnd.bind(this)))}moveStart(e){this.start(e),this.computeValues(T(e)),this.compute(e),this.computeInitial(),this.emit()}moveChange(e){if(!this.state._active)return;let t=T(e),n=this.state;n._delta=S.sub(t,n._values),S.addTo(n._movement,n._delta),this.computeValues(t),this.compute(e),this.emit()}moveEnd(e){this.state._active&&(this.state._active=!1,this.compute(e),this.emit())}bind(e){e(`pointer`,`change`,this.move.bind(this)),e(`pointer`,`leave`,this.moveEnd.bind(this))}},xt=w(w({},D),{},{mouseOnly:(e=!0)=>e}),St=class extends E{constructor(...e){super(...e),C(this,`ingKey`,`scrolling`)}scroll(e){this.state._active||this.start(e),this.scrollChange(e),this.timeoutStore.add(`scrollEnd`,this.scrollEnd.bind(this))}scrollChange(e){e.cancelable&&e.preventDefault();let t=this.state,n=Be(e);t._delta=S.sub(n,t._values),S.addTo(t._movement,t._delta),this.computeValues(n),this.compute(e),this.emit()}scrollEnd(){this.state._active&&(this.state._active=!1,this.compute(),this.emit())}bind(e){e(`scroll`,``,this.scroll.bind(this))}},Ct=D,wt=class extends E{constructor(...e){super(...e),C(this,`ingKey`,`wheeling`)}wheel(e){this.state._active||this.start(e),this.wheelChange(e),this.timeoutStore.add(`wheelEnd`,this.wheelEnd.bind(this))}wheelChange(e){let t=this.state;t._delta=ze(e),S.addTo(t._movement,t._delta),ht(t),this.compute(e),this.emit()}wheelEnd(){this.state._active&&(this.state._active=!1,this.compute(),this.emit())}bind(e){e(`wheel`,``,this.wheel.bind(this))}},Tt=D,Et=class extends E{constructor(...e){super(...e),C(this,`ingKey`,`hovering`)}enter(e){this.config.mouseOnly&&e.pointerType!==`mouse`||(this.start(e),this.computeValues(T(e)),this.compute(e),this.emit())}leave(e){if(this.config.mouseOnly&&e.pointerType!==`mouse`)return;let t=this.state;if(!t._active)return;t._active=!1;let n=T(e);t._movement=t._delta=S.sub(n,t._values),this.computeValues(n),this.compute(e),t.delta=t.movement,this.emit()}bind(e){e(`pointer`,`enter`,this.enter.bind(this)),e(`pointer`,`leave`,this.leave.bind(this))}},Dt=w(w({},D),{},{mouseOnly:(e=!0)=>e}),Ot=new Map,kt=new Map;function At(e){Ot.set(e.key,e.engine),kt.set(e.key,e.resolver)}var jt={key:`drag`,engine:et,resolver:mt},Mt={key:`hover`,engine:Et,resolver:Dt},Nt={key:`move`,engine:bt,resolver:xt},Pt={key:`pinch`,engine:vt,resolver:yt},Ft={key:`scroll`,engine:St,resolver:Ct},It={key:`wheel`,engine:wt,resolver:Tt};function Lt(e,t){if(e==null)return{};for(var n={},r=Object.keys(e),i,a=0;a<r.length;a++)i=r[a],t.indexOf(i)>=0||(n[i]=e[i]);return n}function Rt(e,t){if(e==null)return{};var n=Lt(e,t),r,i;if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(i=0;i<a.length;i++)r=a[i],t.indexOf(r)>=0||Object.prototype.propertyIsEnumerable.call(e,r)&&(n[r]=e[r])}return n}var zt={target(e){if(e)return()=>`current`in e?e.current:e},enabled(e=!0){return e},window(e=k.isBrowser?window:void 0){return e},eventOptions({passive:e=!0,capture:t=!1}={}){return{passive:e,capture:t}},transform(e){return e}},Bt=[`target`,`eventOptions`,`window`,`enabled`,`transform`];function Vt(e={},t){let n={};for(let[r,i]of Object.entries(t))switch(typeof i){case`function`:n[r]=i.call(n,e[r],r,e);break;case`object`:n[r]=Vt(e[r],i);break;case`boolean`:i&&(n[r]=e[r])}return n}function Ht(e,t,n={}){let r=e,{target:i,eventOptions:a,window:o,enabled:s,transform:c}=r,l=Rt(r,Bt);if(n.shared=Vt({target:i,eventOptions:a,window:o,enabled:s,transform:c},zt),t){let e=kt.get(t);n[t]=Vt(w({shared:n.shared},l),e)}else for(let e in l){let t=kt.get(e);t&&(n[e]=Vt(w({shared:n.shared},l[e]),t))}return n}var Ut=class{constructor(e,t){C(this,`_listeners`,new Set),this._ctrl=e,this._gestureKey=t}add(e,t,n,r,i){let a=this._listeners,o=De(t,n),s=w(w({},this._gestureKey?this._ctrl.config[this._gestureKey].eventOptions:{}),i);e.addEventListener(o,r,s);let c=()=>{e.removeEventListener(o,r,s),a.delete(c)};return a.add(c),c}clean(){this._listeners.forEach(e=>e()),this._listeners.clear()}},Wt=class{constructor(){C(this,`_timeouts`,new Map)}add(e,t,n=140,...r){this.remove(e),this._timeouts.set(e,window.setTimeout(t,n,...r))}remove(e){let t=this._timeouts.get(e);t&&window.clearTimeout(t)}clean(){this._timeouts.forEach(e=>void window.clearTimeout(e)),this._timeouts.clear()}},Gt=class{constructor(e){C(this,`gestures`,new Set),C(this,`_targetEventStore`,new Ut(this)),C(this,`gestureEventStores`,{}),C(this,`gestureTimeoutStores`,{}),C(this,`handlers`,{}),C(this,`config`,{}),C(this,`pointerIds`,new Set),C(this,`touchIds`,new Set),C(this,`state`,{shared:{shiftKey:!1,metaKey:!1,ctrlKey:!1,altKey:!1}}),Kt(this,e)}setEventIds(e){if(Oe(e))return this.touchIds=new Set(Pe(e)),this.touchIds;if(`pointerId`in e)return e.type===`pointerup`||e.type===`pointercancel`?this.pointerIds.delete(e.pointerId):e.type===`pointerdown`&&this.pointerIds.add(e.pointerId),this.pointerIds}applyHandlers(e,t){this.handlers=e,this.nativeHandlers=t}applyConfig(e,t){this.config=Ht(e,t,this.config)}clean(){this._targetEventStore.clean();for(let e of this.gestures)this.gestureEventStores[e].clean(),this.gestureTimeoutStores[e].clean()}effect(){return this.config.shared.target&&this.bind(),()=>this._targetEventStore.clean()}bind(...e){let t=this.config.shared,n={},r;if(!(t.target&&(r=t.target(),!r))){if(t.enabled){for(let t of this.gestures){let i=this.config[t],a=qt(n,i.eventOptions,!!r);i.enabled&&new(Ot.get(t))(this,e,t).bind(a)}let i=qt(n,t.eventOptions,!!r);for(let t in this.nativeHandlers)i(t,``,n=>this.nativeHandlers[t](w(w({},this.state.shared),{},{event:n,args:e})),void 0,!0)}for(let e in n)n[e]=We(...n[e]);if(!r)return n;for(let e in n){let{device:t,capture:i,passive:a}=Ee(e);this._targetEventStore.add(r,t,``,n[e],{capture:i,passive:a})}}}};function A(e,t){e.gestures.add(t),e.gestureEventStores[t]=new Ut(e,t),e.gestureTimeoutStores[t]=new Wt}function Kt(e,t){t.drag&&A(e,`drag`),t.wheel&&A(e,`wheel`),t.scroll&&A(e,`scroll`),t.move&&A(e,`move`),t.pinch&&A(e,`pinch`),t.hover&&A(e,`hover`)}var qt=(e,t,n)=>(r,i,a,o={},s=!1)=>{let c=o.capture??t.capture,l=o.passive??t.passive,u=s?r:we(r,i,c);n&&l&&(u+=`Passive`),e[u]=e[u]||[],e[u].push(a)},Jt=/^on(Drag|Wheel|Scroll|Move|Pinch|Hover)/;function Yt(e){let t={},n={},r=new Set;for(let i in e)Jt.test(i)?(r.add(RegExp.lastMatch),n[i]=e[i]):t[i]=e[i];return[n,t,r]}function j(e,t,n,r,i,a){if(!e.has(n)||!Ot.has(r))return;let o=n+`Start`,s=n+`End`;i[r]=e=>{let r;return e.first&&o in t&&t[o](e),n in t&&(r=t[n](e)),e.last&&s in t&&t[s](e),r},a[r]=a[r]||{}}function Xt(e,t){let[n,r,i]=Yt(e),a={};return j(i,n,`onDrag`,`drag`,a,t),j(i,n,`onWheel`,`wheel`,a,t),j(i,n,`onScroll`,`scroll`,a,t),j(i,n,`onPinch`,`pinch`,a,t),j(i,n,`onMove`,`move`,a,t),j(i,n,`onHover`,`hover`,a,t),{handlers:a,config:t,nativeHandlers:r}}var M=t(e());function Zt(e,t={},n,r){let i=M.useMemo(()=>new Gt(e),[]);if(i.applyHandlers(e,r),i.applyConfig(t,n),M.useEffect(i.effect.bind(i)),M.useEffect(()=>i.clean.bind(i),[]),t.target===void 0)return i.bind.bind(i)}function Qt(e){return e.forEach(At),function(e,t){let{handlers:n,nativeHandlers:r,config:i}=Xt(e,t||{});return Zt(n,i,void 0,r)}}function $t(e,t){return Qt([jt,Pt,Ft,It,Nt,Mt])(e,t||{})}function en(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function tn(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function nn(e,t){if(e){if(typeof e==`string`)return tn(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if(n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`)return Array.from(e);if(n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return tn(e,t)}}function rn(e){if(Array.isArray(e))return tn(e)}function an(e){if(typeof Symbol<`u`&&e[Symbol.iterator]!=null||e[`@@iterator`]!=null)return Array.from(e)}function on(){throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function sn(e){return rn(e)||an(e)||nn(e)||on()}new o,new o;function cn(e,t,n){return Math.max(t,Math.min(n,e))}function ln(e,t){return cn(e-Math.floor(e/t)*t,0,t)}function un(e,t){var n=ln(t-e,Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n}function dn(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)}var N=function e(t,n,r){var i=this;dn(this,e),en(this,`dot2`,function(e,t){return i.x*e+i.y*t}),en(this,`dot3`,function(e,t,n){return i.x*e+i.y*t+i.z*n}),this.x=t,this.y=n,this.z=r},fn=[new N(1,1,0),new N(-1,1,0),new N(1,-1,0),new N(-1,-1,0),new N(1,0,1),new N(-1,0,1),new N(1,0,-1),new N(-1,0,-1),new N(0,1,1),new N(0,-1,1),new N(0,1,-1),new N(0,-1,-1)],pn=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180],mn=Array(512),hn=Array(512);(function(e){e>0&&e<1&&(e*=65536),e=Math.floor(e),e<256&&(e|=e<<8);for(var t=0;t<256;t++){var n=t&1?pn[t]^e&255:pn[t]^e>>8&255;mn[t]=mn[t+256]=n,hn[t]=hn[t+256]=fn[n%12]}})(0),.5*(Math.sqrt(3)-1),(3-Math.sqrt(3))/6;function gn(e){if(typeof e==`number`)e=Math.abs(e);else if(typeof e==`string`){var t=e;e=0;for(var n=0;n<t.length;n++)e=(e+(n+1)*(t.charCodeAt(n)%96))%0x7fffffff}return e===0&&(e=311),e}function _n(e){var t=gn(e);return function(){var e=t*48271%0x7fffffff;return t=e,e/0x7fffffff}}new function e(t){var n=this;dn(this,e),en(this,`seed`,0),en(this,`init`,function(e){n.seed=e,n.value=_n(e)}),en(this,`value`,_n(this.seed)),this.init(t)}(Math.random());var vn=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:.01,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:1/(2*Math.PI);return n/Math.atan(1/t)*Math.atan(Math.sin(2*Math.PI*e*r)/t)},yn=function(e){return 1/(1+e+.48*e*e+.235*e*e*e)},bn=function(e){return e},xn={in:function(e){return 1-Math.cos(e*Math.PI/2)},out:function(e){return Math.sin(e*Math.PI/2)},inOut:function(e){return-(Math.cos(Math.PI*e)-1)/2}},Sn={in:function(e){return e*e*e},out:function(e){return 1-(1-e)**3},inOut:function(e){return e<.5?4*e*e*e:1-(-2*e+2)**3/2}},Cn={in:function(e){return e*e*e*e*e},out:function(e){return 1-(1-e)**5},inOut:function(e){return e<.5?16*e*e*e*e*e:1-(-2*e+2)**5/2}},wn={in:function(e){return 1-Math.sqrt(1-e**2)},out:function(e){return Math.sqrt(1-(e-1)**2)},inOut:function(e){return e<.5?(1-Math.sqrt(1-(2*e)**2))/2:(Math.sqrt(1-(-2*e+2)**2)+1)/2}},Tn={in:function(e){return e*e*e*e},out:function(e){return 1- --e*e*e*e},inOut:function(e){return e<.5?8*e*e*e*e:1-8*--e*e*e*e}},En={in:function(e){return e===0?0:2**(10*e-10)},out:function(e){return e===1?1:1-2**(-10*e)},inOut:function(e){return e===0?0:e===1?1:e<.5?2**(20*e-10)/2:(2-2**(-20*e+10))/2}};function P(e,t,n){var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:.25,i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:.01,a=arguments.length>5&&arguments[5]!==void 0?arguments[5]:1/0,o=arguments.length>6&&arguments[6]!==void 0?arguments[6]:yn,s=arguments.length>7&&arguments[7]!==void 0?arguments[7]:.001,c=`velocity_`+t;if(e.__damp===void 0&&(e.__damp={}),e.__damp[c]===void 0&&(e.__damp[c]=0),Math.abs(e[t]-n)<=s)return e[t]=n,!1;r=Math.max(1e-4,r);var l=2/r,u=o(l*i),d=e[t]-n,f=n,p=a*r;d=Math.min(Math.max(d,-p),p),n=e[t]-d;var m=(e.__damp[c]+l*d)*i;e.__damp[c]=(e.__damp[c]-l*m)*u;var h=n+(d+m)*u;return f-e[t]>0==h>f&&(h=f,e.__damp[c]=(h-f)/i),e[t]=h,!0}var Dn=function(e){return e&&e.isCamera},On=function(e){return e&&e.isLight},F=new s,kn=new b,An=new b,I=new p,jn=new s;function Mn(e,t,n,r,i,a,o){typeof t==`number`?F.setScalar(t):Array.isArray(t)?F.set(t[0],t[1],t[2]):F.copy(t);var s=e.parent;e.updateWorldMatrix(!0,!1),jn.setFromMatrixPosition(e.matrixWorld),Dn(e)||On(e)?I.lookAt(jn,F,e.up):I.lookAt(F,jn,e.up),ir(e.quaternion,An.setFromRotationMatrix(I),n,r,i,a,o),s&&(I.extractRotation(s.matrixWorld),kn.setFromRotationMatrix(I),ir(e.quaternion,An.copy(e.quaternion).premultiply(kn.invert()),n,r,i,a,o))}function L(e,t,n,r,i,a,o,s){return P(e,t,e[t]+un(e[t],n),r,i,a,o,s)}var R=new o,Nn,Pn;function Fn(e,t,n,r,i,a,o){return typeof t==`number`?R.setScalar(t):Array.isArray(t)?R.set(t[0],t[1]):R.copy(t),Nn=P(e,`x`,R.x,n,r,i,a,o),Pn=P(e,`y`,R.y,n,r,i,a,o),Nn||Pn}var z=new s,In,Ln,Rn;function zn(e,t,n,r,i,a,o){return typeof t==`number`?z.setScalar(t):Array.isArray(t)?z.set(t[0],t[1],t[2]):z.copy(t),In=P(e,`x`,z.x,n,r,i,a,o),Ln=P(e,`y`,z.y,n,r,i,a,o),Rn=P(e,`z`,z.z,n,r,i,a,o),In||Ln||Rn}var B=new c,Bn,Vn,Hn,Un;function Wn(e,t,n,r,i,a,o){return typeof t==`number`?B.setScalar(t):Array.isArray(t)?B.set(t[0],t[1],t[2],t[3]):B.copy(t),Bn=P(e,`x`,B.x,n,r,i,a,o),Vn=P(e,`y`,B.y,n,r,i,a,o),Hn=P(e,`z`,B.z,n,r,i,a,o),Un=P(e,`w`,B.w,n,r,i,a,o),Bn||Vn||Hn||Un}var V=new ce,Gn,Kn,qn;function Jn(e,t,n,r,i,a,o){return Array.isArray(t)?V.set(t[0],t[1],t[2],t[3]):V.copy(t),Gn=L(e,`x`,V.x,n,r,i,a,o),Kn=L(e,`y`,V.y,n,r,i,a,o),qn=L(e,`z`,V.z,n,r,i,a,o),Gn||Kn||qn}var H=new v,Yn,Xn,Zn;function Qn(e,t,n,r,i,a,o){return t instanceof v?H.copy(t):Array.isArray(t)?H.setRGB(t[0],t[1],t[2]):H.set(t),Yn=P(e,`r`,H.r,n,r,i,a,o),Xn=P(e,`g`,H.g,n,r,i,a,o),Zn=P(e,`b`,H.b,n,r,i,a,o),Yn||Xn||Zn}var U=new b,W=new c,$n=new c,G=new c,er,tr,nr,rr;function ir(e,t,n,r,i,a,o){var s=e;Array.isArray(t)?U.set(t[0],t[1],t[2],t[3]):U.copy(t);var c=e.dot(U)>0?1:-1;return U.x*=c,U.y*=c,U.z*=c,U.w*=c,er=P(e,`x`,U.x,n,r,i,a,o),tr=P(e,`y`,U.y,n,r,i,a,o),nr=P(e,`z`,U.z,n,r,i,a,o),rr=P(e,`w`,U.w,n,r,i,a,o),W.set(e.x,e.y,e.z,e.w).normalize(),$n.set(s.__damp.velocity_x,s.__damp.velocity_y,s.__damp.velocity_z,s.__damp.velocity_w),G.copy(W).multiplyScalar($n.dot(W)/W.dot(W)),s.__damp.velocity_x-=G.x,s.__damp.velocity_y-=G.y,s.__damp.velocity_z-=G.z,s.__damp.velocity_w-=G.w,e.set(W.x,W.y,W.z,W.w),er||tr||nr||rr}var ar=new u,or,sr,cr;function lr(e,t,n,r,i,a,o){return Array.isArray(t)?ar.set(t[0],t[1],t[2]):ar.copy(t),or=P(e,`radius`,ar.radius,n,r,i,a,o),sr=L(e,`phi`,ar.phi,n,r,i,a,o),cr=L(e,`theta`,ar.theta,n,r,i,a,o),or||sr||cr}var ur=new p,dr=new s,fr=new b,pr=new s,mr,hr,gr;function _r(e,t,n,r,i,a,o){var c=e;return c.__damp===void 0&&(c.__damp={position:new s,rotation:new b,scale:new s},e.decompose(c.__damp.position,c.__damp.rotation,c.__damp.scale)),Array.isArray(t)?ur.set.apply(ur,sn(t)):ur.copy(t),ur.decompose(dr,fr,pr),mr=zn(c.__damp.position,dr,n,r,i,a,o),hr=ir(c.__damp.rotation,fr,n,r,i,a,o),gr=zn(c.__damp.scale,pr,n,r,i,a,o),e.compose(c.__damp.position,c.__damp.rotation,c.__damp.scale),mr||hr||gr}var vr=Object.freeze({__proto__:null,rsqw:vn,exp:yn,linear:bn,sine:xn,cubic:Sn,quint:Cn,circ:wn,quart:Tn,expo:En,damp:P,dampLookAt:Mn,dampAngle:L,damp2:Fn,damp3:zn,damp4:Wn,dampE:Jn,dampC:Qn,dampQ:ir,dampS:lr,dampM:_r});function yr({enabled:e=!0,snap:t,global:n,domElement:r,cursor:i=!0,children:a,speed:o=1,rotation:s=[0,0,0],zoom:c=1,polar:l=[0,Math.PI/2],azimuth:u=[-1/0,1/0],damping:d=.25}){let f=ee(e=>e.events),p=ee(e=>e.gl),m=r||f.connected||p.domElement,{size:h}=ee(),g=M.useMemo(()=>[s[0]+l[0],s[0]+l[1]],[s[0],l[0],l[1]]),v=M.useMemo(()=>[s[1]+u[0],s[1]+u[1]],[s[1],u[0],u[1]]),y=M.useMemo(()=>[le.clamp(s[0],...g),le.clamp(s[1],...v),s[2]],[s[0],s[1],s[2],g,v]);M.useEffect(()=>{if(n&&i&&e)return m.style.cursor=`grab`,p.domElement.style.cursor=``,()=>{m.style.cursor=`default`,p.domElement.style.cursor=`default`}},[n,i,m,e]);let[b]=M.useState({scale:1,rotation:y,damping:d}),x=M.useRef(null);_((e,t)=>{vr.damp3(x.current.scale,b.scale,b.damping,t),vr.dampE(x.current.rotation,b.rotation,b.damping,t)});let ne=$t({onHover:({last:t})=>{i&&!n&&e&&(m.style.cursor=t?`auto`:`grab`)},onDrag:({down:n,delta:[r,a],memo:[s,l]=b.rotation||y})=>(e&&(i&&(m.style.cursor=n?`grabbing`:`grab`),r=le.clamp(l+r/h.width*Math.PI*o,...v),a=le.clamp(s+a/h.height*Math.PI*o,...g),b.scale=n&&a>g[1]/2?c:1,b.rotation=t&&!n?y:[a,r,0],b.damping=t&&!n&&typeof t!=`boolean`?t:d),[a,r])},{target:n?m:void 0});return M.createElement(`group`,te({ref:x},ne?.()),a)}var br=g>=125?`uv1`:`uv2`,xr=new x,Sr=new s,Cr=class extends h{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new de([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new de([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new ue(t,6,1);return this.setAttribute(`instanceStart`,new f(n,3,0)),this.setAttribute(`instanceEnd`,new f(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new ue(n,t*2,1);return this.setAttribute(`instanceColorStart`,new f(r,t,0)),this.setAttribute(`instanceColorEnd`,new f(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new fe(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new x);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),xr.setFromBufferAttribute(t),this.boundingBox.union(xr))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new l),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)Sr.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(Sr)),Sr.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(Sr));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},wr=class extends Cr{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},Tr=class extends r{constructor(e){super({type:`LineMaterial`,uniforms:d.clone(d.merge([re.common,re.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new o(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${g>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},Er=new c,Dr=new s,Or=new s,K=new c,q=new c,J=new c,kr=new s,Ar=new p,Y=new i,jr=new s,Mr=new x,Nr=new l,X=new c,Z,Q;function Pr(e,t,n){return X.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),X.multiplyScalar(1/X.w),X.x=Q/n.width,X.y=Q/n.height,X.applyMatrix4(e.projectionMatrixInverse),X.multiplyScalar(1/X.w),Math.abs(Math.max(X.x,X.y))}function Fr(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,c=o;r<c;r++){Y.start.fromBufferAttribute(i,r),Y.end.fromBufferAttribute(a,r),Y.applyMatrix4(n);let o=new s,c=new s;Z.distanceSqToSegment(Y.start,Y.end,c,o),c.distanceTo(o)<Q*.5&&t.push({point:c,pointOnLine:o,distance:Z.origin.distanceTo(c),object:e,face:null,faceIndex:r,uv:null,[br]:null})}}function Ir(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,c=o.attributes.instanceStart,l=o.attributes.instanceEnd,u=Math.min(o.instanceCount,c.count),d=-t.near;Z.at(1,J),J.w=1,J.applyMatrix4(t.matrixWorldInverse),J.applyMatrix4(r),J.multiplyScalar(1/J.w),J.x*=i.x/2,J.y*=i.y/2,J.z=0,kr.copy(J),Ar.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=u;t<o;t++){if(K.fromBufferAttribute(c,t),q.fromBufferAttribute(l,t),K.w=1,q.w=1,K.applyMatrix4(Ar),q.applyMatrix4(Ar),K.z>d&&q.z>d)continue;if(K.z>d){let e=K.z-q.z,t=(K.z-d)/e;K.lerp(q,t)}else if(q.z>d){let e=q.z-K.z,t=(q.z-d)/e;q.lerp(K,t)}K.applyMatrix4(r),q.applyMatrix4(r),K.multiplyScalar(1/K.w),q.multiplyScalar(1/q.w),K.x*=i.x/2,K.y*=i.y/2,q.x*=i.x/2,q.y*=i.y/2,Y.start.copy(K),Y.start.z=0,Y.end.copy(q),Y.end.z=0;let o=Y.closestPointToPointParameter(kr,!0);Y.at(o,jr);let u=le.lerp(K.z,q.z,o),f=u>=-1&&u<=1,p=kr.distanceTo(jr)<Q*.5;if(f&&p){Y.start.fromBufferAttribute(c,t),Y.end.fromBufferAttribute(l,t),Y.start.applyMatrix4(a),Y.end.applyMatrix4(a);let r=new s,i=new s;Z.distanceSqToSegment(Y.start,Y.end,i,r),n.push({point:i,pointOnLine:r,distance:Z.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,[br]:null})}}}var Lr=class extends a{constructor(e=new Cr,t=new Tr({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)Dr.fromBufferAttribute(t,e),Or.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+Dr.distanceTo(Or);let i=new ue(r,2,1);return e.setAttribute(`instanceDistanceStart`,new f(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new f(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;Z=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;Q=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),Nr.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?Q*.5:Pr(r,Math.max(r.near,Nr.distanceToPoint(Z.origin)),s.resolution),Nr.radius+=c,Z.intersectsSphere(Nr)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Mr.copy(o.boundingBox).applyMatrix4(a);let l;l=n?Q*.5:Pr(r,Math.max(r.near,Mr.distanceToPoint(Z.origin)),s.resolution),Mr.expandByScalar(l),Z.intersectsBox(Mr)!==!1&&(n?Fr(this,t):Ir(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Er),this.material.uniforms.resolution.value.set(Er.z,Er.w))}},Rr=class extends Lr{constructor(e=new wr,t=new Tr({color:Math.random()*0xffffff})){super(e,t),this.isLine2=!0,this.type=`Line2`}},zr=M.forwardRef(function({points:e,color:t=0xffffff,vertexColors:n,linewidth:r,lineWidth:i,segments:a,dashed:l,...u},d){var f;let p=ee(e=>e.size),m=M.useMemo(()=>a?new Lr:new Rr,[a]),[h]=M.useState(()=>new Tr),g=(n==null||(f=n[0])==null?void 0:f.length)===4?4:3,_=M.useMemo(()=>{let r=a?new Cr:new wr,i=e.map(e=>{let t=Array.isArray(e);return e instanceof s||e instanceof c?[e.x,e.y,e.z]:e instanceof o?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(r.setPositions(i.flat()),n){t=0xffffff;let e=n.map(e=>e instanceof v?e.toArray():e);r.setColors(e.flat(),g)}return r},[e,a,n,g]);return M.useLayoutEffect(()=>{m.computeLineDistances()},[e,m]),M.useLayoutEffect(()=>{l?h.defines.USE_DASH=``:delete h.defines.USE_DASH,h.needsUpdate=!0},[l,h]),M.useEffect(()=>()=>{_.dispose(),h.dispose()},[_]),M.createElement(`primitive`,te({object:m,ref:d},u),M.createElement(`primitive`,{object:_,attach:`geometry`}),M.createElement(`primitive`,te({object:h,attach:`material`,color:t,vertexColors:!!n,resolution:[p.width,p.height],linewidth:r??i??1,dashed:l,transparent:g===4},u)))}),Br=M.forwardRef(({threshold:e=15,geometry:t,...n},r)=>{let i=M.useRef(null);M.useImperativeHandle(r,()=>i.current,[]);let a=M.useMemo(()=>[0,0,0,1,0,0],[]),o=M.useRef(null),s=M.useRef(null);return M.useLayoutEffect(()=>{let n=i.current.parent,r=t??n?.geometry;if(!r||o.current===r&&s.current===e)return;o.current=r,s.current=e;let a=new m(r,e).attributes.position.array;i.current.geometry.setPositions(a),i.current.geometry.attributes.instanceStart.needsUpdate=!0,i.current.geometry.attributes.instanceEnd.needsUpdate=!0,i.current.computeLineDistances()}),M.createElement(zr,te({segments:!0,points:a,ref:i,raycast:()=>null},n))}),$=n();function Vr({y:e,children:t,index:n,reduced:r}){let i=(0,M.useRef)();return _(t=>{if(!i.current||r)return;let a=t.clock.elapsedTime;i.current.position.y=e+Math.sin(a*.8+n*.6)*.08+(n-1)*Math.sin(a*.4)*.12}),(0,$.jsxs)(`group`,{ref:i,position:[0,e,0],children:[(0,$.jsxs)(`mesh`,{children:[(0,$.jsx)(`boxGeometry`,{args:[2.6,.07,1.7]}),(0,$.jsx)(`meshStandardMaterial`,{color:`#121212`,metalness:.85,roughness:.32}),(0,$.jsx)(Br,{color:`#f4f4f0`,threshold:20,transparent:!0,opacity:.35})]}),t]})}function Hr(){return[[-.75,1,.75],[.2,.7,.6],[.85,.55,.42]].map(([e,t,n],r)=>(0,$.jsxs)(`mesh`,{position:[e,n/2+.06,-.15+r*.12],children:[(0,$.jsx)(`boxGeometry`,{args:[t*.6,n,.03]}),(0,$.jsx)(`meshStandardMaterial`,{color:oe,metalness:1,roughness:.25})]},r))}function Ur(){let e=[];for(let t=0;t<4;t++)for(let n=0;n<2;n++)e.push((0,$.jsxs)(`mesh`,{position:[-.9+t*.6,.15,-.3+n*.6],children:[(0,$.jsx)(`boxGeometry`,{args:[.26,.2+(t+n)%3*.08,.26]}),(0,$.jsx)(`meshStandardMaterial`,{color:(t+n)%3==0?oe:`#2a2a2a`,metalness:.9,roughness:.3})]},`${t}-${n}`));return e}function Wr(){return[-.7,0,.7].map((e,t)=>[0,1,2].map(n=>(0,$.jsxs)(`mesh`,{position:[e,.1+n*.11,0],children:[(0,$.jsx)(`cylinderGeometry`,{args:[.22,.22,.07,32]}),(0,$.jsx)(`meshStandardMaterial`,{color:n===2?oe:`#262626`,metalness:.9,roughness:.3})]},`${t}-${n}`)))}function Gr({reduced:e}){let t=(0,M.useRef)(),n=ae(.3,.08);return _(n=>{if(!t.current)return;let r=e?1.2:n.clock.elapsedTime*.5;t.current.position.set(Math.cos(r)*2.1,1.55+Math.sin(r*2)*.15,Math.sin(r)*2.1),t.current.rotation.y=r*2}),(0,$.jsx)(`mesh`,{ref:t,geometry:n,children:(0,$.jsx)(ie,{})})}function Kr(){return(0,$.jsxs)(`mesh`,{position:[1.15,0,.7],children:[(0,$.jsx)(`cylinderGeometry`,{args:[.008,.008,2.6,6]}),(0,$.jsx)(`meshBasicMaterial`,{color:`#ef2929`})]})}function qr({reduced:e}){let t=(0,M.useRef)();return _((n,r)=>{t.current&&!e&&(t.current.rotation.y+=r*.12)}),(0,$.jsxs)(`group`,{ref:t,children:[(0,$.jsx)(Vr,{y:.95,index:0,reduced:e,children:(0,$.jsx)(Hr,{})}),(0,$.jsx)(Vr,{y:0,index:1,reduced:e,children:(0,$.jsx)(Ur,{})}),(0,$.jsx)(Vr,{y:-.95,index:2,reduced:e,children:(0,$.jsx)(Wr,{})}),(0,$.jsx)(Kr,{}),(0,$.jsx)(Gr,{reduced:e})]})}function Jr({active:e,reduced:t,mobile:n}){return(0,$.jsxs)(se,{frameloop:e?`always`:`never`,dpr:n?[1,1.5]:[1,1.75],camera:{position:[4.2,2.6,5.2],fov:38},gl:{antialias:!0,alpha:!0},onCreated:({gl:e,camera:t})=>{e.toneMapping=4,t.lookAt(0,.1,0)},"aria-hidden":!0,children:[(0,$.jsx)(`ambientLight`,{intensity:.3}),(0,$.jsx)(`directionalLight`,{position:[4,6,3],intensity:1.2}),(0,$.jsx)(y,{}),(0,$.jsx)(yr,{global:!1,cursor:!0,snap:!0,speed:1.4,polar:[-.3,.3],azimuth:[-Math.PI/2.5,Math.PI/2.5],config:{mass:1,tension:170,friction:26},children:(0,$.jsx)(qr,{reduced:t})}),(0,$.jsx)(ne,{count:n?60:160,spread:[9,7,7],size:.03,speed:t?0:.01,opacity:.5})]})}export{Jr as default};