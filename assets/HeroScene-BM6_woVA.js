import{a as e,c as t,n,r,t as i}from"./index-a8GrXm3e.js";import{A as a,D as o,E as s,I as c,O as l,R as u,a as d,d as f,f as p,g as m,h,i as g,j as _,l as v,n as y,o as b,r as x,s as S,t as C,u as w,w as T}from"./shared-CnRYUq7U.js";function E(e,t=Math.PI/3){let n=Math.cos(t),r=(1+1e-10)*100,i=[new c,new c,new c],a=new c,o=new c,s=new c,l=new c;function u(e){return`${~~(e.x*r)},${~~(e.y*r)},${~~(e.z*r)}`}let d=e.index?e.toNonIndexed():e,f=d.attributes.position,p={};for(let e=0,t=f.count/3;e<t;e++){let t=3*e,n=i[0].fromBufferAttribute(f,t+0),r=i[1].fromBufferAttribute(f,t+1),s=i[2].fromBufferAttribute(f,t+2);a.subVectors(s,r),o.subVectors(n,r);let l=new c().crossVectors(a,o).normalize();for(let e=0;e<3;e++){let t=u(i[e]);t in p||(p[t]=[]),p[t].push(l)}}let m=new Float32Array(f.count*3),g=new h(m,3,!1);for(let e=0,t=f.count/3;e<t;e++){let t=3*e,r=i[0].fromBufferAttribute(f,t+0),c=i[1].fromBufferAttribute(f,t+1),d=i[2].fromBufferAttribute(f,t+2);a.subVectors(d,c),o.subVectors(r,c),s.crossVectors(a,o).normalize();for(let e=0;e<3;e++){let r=p[u(i[e])];l.set(0,0,0);for(let e=0,t=r.length;e<t;e++){let t=r[e];s.dot(t)>n&&l.add(t)}l.normalize(),g.setXYZ(t+e,l.x,l.y,l.z)}}return d.setAttribute(`normal`,g),d}var D={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},O={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},k=t(e()),A=1e-5;function j(e,t,n){let r=new _,i=n-A;return r.absarc(A,A,A,-Math.PI/2,-Math.PI,!0),r.absarc(A,t-i*2,A,Math.PI,Math.PI/2,!0),r.absarc(e-i*2,t-i*2,A,Math.PI/2,0,!0),r.absarc(e-i*2,A,A,0,-Math.PI/2,!0),r}var M=k.forwardRef(function({args:[e=1,t=1,n=1]=[],radius:r=.05,steps:i=1,smoothness:a=4,bevelSegments:o=4,creaseAngle:s=.4,children:c,...l},u){return k.createElement(`mesh`,v({ref:u},l),k.createElement(N,{args:[e,t,n],radius:r,steps:i,smoothness:a,bevelSegments:o,creaseAngle:s}),c)}),N=k.forwardRef(function({args:[e=1,t=1,n=1]=[],radius:r=.05,steps:i=1,smoothness:a=4,bevelSegments:o=4,creaseAngle:s=.4,...c},l){let u=k.useMemo(()=>j(e,t,r),[e,t,r]),d=k.useMemo(()=>({depth:n-r*2,bevelEnabled:!0,bevelSegments:o*2,steps:i,bevelSize:r-A,bevelThickness:r,curveSegments:a}),[n,r,a,o,i]),f=k.useRef(null);return k.useLayoutEffect(()=>{f.current&&(f.current.center(),E(f.current,s))},[u,d,s]),k.useImperativeHandle(l,()=>f.current),k.createElement(`extrudeGeometry`,v({ref:f,args:[u,d]},c))}),P=k.forwardRef(({scale:e=10,frames:t=1/0,opacity:n=1,width:r=1,height:i=1,blur:c=1,near:d=0,far:h=10,resolution:g=512,smooth:_=!0,color:y=`#000000`,depthWrite:b=!1,renderOrder:x,...S},C)=>{let w=k.useRef(null),T=p(e=>e.scene),E=p(e=>e.gl),A=k.useRef(null);r*=Array.isArray(e)?e[0]:e||1,i*=Array.isArray(e)?e[1]:e||1;let[j,M,N,P,F,I,L]=k.useMemo(()=>{let e=new u(g,g),t=new u(g,g);t.texture.generateMipmaps=e.texture.generateMipmaps=!1;let n=new l(r,i).rotateX(Math.PI/2),c=new s(n),d=new o;d.depthTest=d.depthWrite=!1,d.onBeforeCompile=e=>{e.uniforms={...e.uniforms,ucolor:{value:new m(y)}},e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform vec3 ucolor;
           void main() {
          `),e.fragmentShader=e.fragmentShader.replace(`vec4( vec3( 1.0 - fragCoordZ ), opacity );`,`vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );`)};let f=new a(D),p=new a(O);return p.depthTest=f.depthTest=!1,[e,n,d,c,f,p,t]},[g,r,i,e,y]),R=e=>{P.visible=!0,P.material=F,F.uniforms.tDiffuse.value=j.texture,F.uniforms.h.value=e/256,E.setRenderTarget(L),E.render(P,A.current),P.material=I,I.uniforms.tDiffuse.value=L.texture,I.uniforms.v.value=e/256,E.setRenderTarget(j),E.render(P,A.current),P.visible=!1},z=0,B,V;return f(()=>{A.current&&(t===1/0||z<t)&&(z++,B=T.background,V=T.overrideMaterial,w.current.visible=!1,T.background=null,T.overrideMaterial=N,E.setRenderTarget(j),E.render(T,A.current),R(c),_&&R(c*.4),E.setRenderTarget(null),w.current.visible=!0,T.overrideMaterial=V,T.background=B)}),k.useImperativeHandle(C,()=>w.current,[]),k.createElement(`group`,v({"rotation-x":Math.PI/2},S,{ref:w}),k.createElement(`mesh`,{renderOrder:x,geometry:M,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},k.createElement(`meshBasicMaterial`,{transparent:!0,map:j.texture,opacity:n,depthWrite:b})),k.createElement(`orthographicCamera`,{ref:A,args:[-r/2,r/2,i/2,-i/2,d,h]}))}),F=(0,k.createContext)(null);function I({iterations:e=10,ms:t=250,threshold:n=.75,step:r=.1,factor:i=.5,flipflops:a=1/0,bounds:o=e=>e>100?[60,100]:[40,60],onIncline:s,onDecline:c,onChange:l,onFallback:u,children:d}){let[p,m]=(0,k.useState)(()=>({fps:0,index:0,factor:i,flipped:0,refreshrate:0,fallback:!1,frames:[],averages:[],subscriptions:new Map,subscribe:e=>{let t=Symbol();return p.subscriptions.set(t,e.current),()=>void p.subscriptions.delete(t)}})),h=0;return f(()=>{let{frames:i,averages:d}=p;if(!p.fallback&&d.length<e){i.push(performance.now());let f=i[i.length-1]-i[0];if(f>=t){if(p.fps=+Math.round(i.length/f*1e3),p.refreshrate=Math.max(p.refreshrate,p.fps),d[p.index++%e]=p.fps,d.length===e){let[t,i]=o(p.refreshrate),f=d.filter(e=>e>=i),m=d.filter(e=>e<t);f.length>e*n&&(p.factor=Math.min(1,p.factor+r),p.flipped++,s&&s(p),p.subscriptions.forEach(e=>e.onIncline&&e.onIncline(p))),m.length>e*n&&(p.factor=Math.max(0,p.factor-r),p.flipped++,c&&c(p),p.subscriptions.forEach(e=>e.onDecline&&e.onDecline(p))),h!==p.factor&&(h=p.factor,l&&l(p),p.subscriptions.forEach(e=>e.onChange&&e.onChange(p))),p.flipped>a&&!p.fallback&&(p.fallback=!0,u&&u(p),p.subscriptions.forEach(e=>e.onFallback&&e.onFallback(p))),p.averages=[]}p.frames=[]}}}),k.createElement(F.Provider,{value:p},d)}var L=r(),R=1,z=[188,297,406].map(e=>e/406*3),B=438.5/406*3,V=3,H=new c(1.82,2,0),U=e=>1-(1-Math.min(Math.max(e,0),1))**3;function W({index:e,height:t,introRef:n}){let r=(0,k.useRef)();return f(()=>{let t=U((n.current-e*.12)/.7),a=i.hero;r.current&&(r.current.scale.y=Math.max(t,.001),r.current.position.y=a*(e+1)*.45)}),(0,L.jsx)(`group`,{ref:r,position:[e*R,0,0],children:(0,L.jsx)(M,{args:[.36,t,.36],radius:.12,smoothness:4,position:[0,t/2,0],children:(0,L.jsx)(`meshStandardMaterial`,{color:C,metalness:1,roughness:.24+e*.06,envMapIntensity:1.1})})})}function G({introRef:e}){let t=(0,k.useRef)(),n=S(.8,.16);return f((n,r)=>{if(!t.current)return;let a=n.clock.elapsedTime,o=U((e.current-.45)/.6),s=i.hero;t.current.scale.setScalar(Math.max(o,.001)),t.current.rotation.z=(1-o)*-2,t.current.rotation.y+=r*(.35+s*2),t.current.position.y=B+Math.sin(a*1.1)*.08+s*1.8}),(0,L.jsxs)(`group`,{ref:t,position:[V,B,0],children:[(0,L.jsx)(`mesh`,{geometry:n,children:(0,L.jsx)(x,{})}),(0,L.jsx)(`pointLight`,{color:`#ef2929`,intensity:5,distance:4,decay:2,position:[0,0,.6]})]})}function K(){let e=(0,k.useRef)();return f((t,n)=>{e.current&&(e.current.rotation.z+=n*.05)}),(0,L.jsx)(`group`,{rotation:[Math.PI/2.3,.2,0],position:[H.x,1.6,0],children:(0,L.jsxs)(`mesh`,{ref:e,children:[(0,L.jsx)(`torusGeometry`,{args:[3.2,.006,8,160]}),(0,L.jsx)(`meshBasicMaterial`,{color:`#f4f4f0`,transparent:!0,opacity:.18})]})})}function q({count:e=6}){let t=(0,k.useMemo)(()=>Array.from({length:e},(e,t)=>({pos:[H.x+Math.cos(t*2.1)*(2.6+t%2),.6+t*1.37%3.4,Math.sin(t*2.1)*1.6-.5],size:.09+t%3*.05,speed:.4+t%4*.15})),[e]),n=(0,k.useRef)([]);return f(e=>{let r=e.clock.elapsedTime;n.current.forEach((e,n)=>{e&&(e.rotation.x=r*t[n].speed,e.rotation.y=r*t[n].speed*.7,e.position.y=t[n].pos[1]+Math.sin(r*t[n].speed+n)*.15)})}),t.map((e,t)=>(0,L.jsxs)(`mesh`,{ref:e=>n.current[t]=e,position:e.pos,children:[(0,L.jsx)(`octahedronGeometry`,{args:[e.size,0]}),(0,L.jsx)(`meshStandardMaterial`,{color:`#1a1a1a`,metalness:.9,roughness:.3})]},t))}function J({ready:e,reduced:t,mobile:n,lowPower:r,stacked:a}){let o=(0,k.useRef)(),s=(0,k.useRef)(),c=(0,k.useRef)(+!!t),{size:l,camera:u}=p();return f((n,r)=>{let f=n.clock.elapsedTime;e&&c.current<1.4&&(c.current+=r*(t?10:.55));let p=U(c.current),m=i.hero,h=+!t,g=l.width/l.height,_=21*Math.tan(T.degToRad(17.5)),v=_*g,y=a?Math.min(v*.78/4.6,_*.8/4.3):Math.min(.86,v/12.5),x=a?0:v*.235,S=a?-.15:-.1;o.current.scale.setScalar(y),o.current.position.x=d(o.current.position.x,x,4,r),o.current.position.y=d(o.current.position.y,S+Math.sin(f*.6)*.1*h,4,r);let C=-.4+Math.sin(f*.18)*.25*h+b.x*.35*h-(1-p)*1.4,w=.08-b.y*.12*h+m*.55;s.current.rotation.y=d(s.current.rotation.y,C,3,r),s.current.rotation.x=d(s.current.rotation.x,w,3,r);let E=10.5+(1-p)*5+m*3;u.position.z=d(u.position.z,E,3,r),u.position.x=d(u.position.x,b.x*.4*h,2,r),u.position.y=d(u.position.y,.4+b.y*.25*h-m*1.2,2,r),u.lookAt(0,0,0)}),(0,L.jsxs)(`group`,{ref:o,children:[(0,L.jsx)(`group`,{ref:s,children:(0,L.jsxs)(`group`,{position:[-H.x,-H.y,0],children:[z.map((e,t)=>(0,L.jsx)(W,{index:t,height:e,introRef:c},t)),(0,L.jsx)(G,{introRef:c}),(0,L.jsx)(M,{args:[3.1,.08,1.1],radius:.03,smoothness:2,position:[R,-.06,0],children:(0,L.jsx)(`meshStandardMaterial`,{color:`#0f0f0f`,metalness:.5,roughness:.65})}),(0,L.jsx)(K,{}),!n&&(0,L.jsx)(q,{})]})}),!n&&!r&&(0,L.jsx)(P,{position:[0,-2.35,0],opacity:.55,scale:12,blur:2.6,far:4,resolution:256,color:`#000000`})]})}function Y(){let e=(0,k.useRef)(0);return f(()=>{++e.current===3&&n()}),null}function X({ready:e,reduced:t,mobile:n,stacked:r,active:i}){let[a,o]=(0,k.useState)(!1);return(0,L.jsxs)(w,{frameloop:i?`always`:`never`,dpr:a?1:n?[1,1.5]:[1,1.75],camera:{position:[0,.4,15],fov:35,near:.1,far:60},gl:{antialias:!0,alpha:!0,powerPreference:`high-performance`},onCreated:({gl:e})=>{e.toneMapping=4,e.toneMappingExposure=1.05},"aria-hidden":!0,children:[(0,L.jsx)(Y,{}),(0,L.jsx)(I,{onDecline:()=>o(!0),flipflops:2}),(0,L.jsx)(`ambientLight`,{intensity:.25}),(0,L.jsx)(`directionalLight`,{position:[5,8,6],intensity:1.3}),(0,L.jsx)(`directionalLight`,{position:[-6,2,-4],intensity:.5,color:`#c8d0ff`}),(0,L.jsx)(g,{}),(0,L.jsx)(J,{ready:e,reduced:t,mobile:n,lowPower:a,stacked:r}),(0,L.jsx)(y,{count:n||a?140:520,spread:[18,11,10],speed:t?0:.012}),(0,L.jsx)(y,{count:n?10:32,color:`#ef2929`,size:.05,spread:[14,9,6],speed:t?0:-.02,opacity:.85})]})}export{X as default};