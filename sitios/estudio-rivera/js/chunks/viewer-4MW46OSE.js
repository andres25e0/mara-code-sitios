import{a as Os,b as Vu,c as Hc,d as lr,e as Wu,g as kc,h as so,i as Oi,j as Vc}from"./chunk-6QB6R33A.js";import{r as Us,s as ku}from"./chunk-GW3DMNYR.js";var pr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},mr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pd=0,Ah=1,Ld=2;var Ss=1,Id=2,va=3,ki=0,$t=1,Vi=2,bs=0,_a=1,Rh=2,Ch=3,Ph=4,Dd=5;var Ts=100,Nd=101,Ud=102,Od=103,Fd=104,Bd=200,zd=201,Gd=202,Hd=203,Lh=204,Ih=205,kd=206,Vd=207,Wd=208,Xd=209,jd=210,qd=211,Yd=212,Zd=213,Kd=214,Oo=0,Fo=1,Bo=2,Qs=3,zo=4,Go=5,Ho=6,ko=7,wl=0,Jd=1,$d=2,fr=0,Dh=1,Nh=2,Uh=3,Oh=4,Fh=5,Bh=6,Tn=7;var zh=300,Es=301,ya=302,Al=303,Rl=304,Lr=1e3,bi=1001,Vo=1002,ri=1003,Qd=1004;var En=1005;var si=1006,Cl=1007;var Ur=1008;var pi=1009,Gh=1010,Hh=1011,xa=1012,Pl=1013,rr=1014,Wi=1015,Ii=1016,Ll=1017,Il=1018,ws=1020,kh=35902,Vh=35899,Wh=1021,Xh=1022,Di=1023,Ir=1026,Or=1027,Dl=1028,Nl=1029,rs=1030,Ul=1031;var Ol=1033,wn=33776,An=33777,Rn=33778,Cn=33779,Fl=35840,Bl=35841,zl=35842,Gl=35843,Hl=36196,kl=37492,Vl=37496,Wl=37488,Xl=37489,Pn=37490,jl=37491,ql=37808,Yl=37809,Zl=37810,Kl=37811,Jl=37812,$l=37813,Ql=37814,ec=37815,tc=37816,ic=37817,rc=37818,sc=37819,ac=37820,nc=37821,oc=36492,lc=36494,cc=36495,hc=36283,uc=36284,Ln=36285,dc=36286;var ja=2300,Wo=2301,No=2302,fh=2303,gh=2400,vh=2401,_h=2402;var ep=3200;var In=0,tp=1,Fr="",Zt="srgb",qa="srgb-linear",Ya="linear",Ct="srgb";var Uo=7680,Dn=7681;var Nn=34055,Un=34056;var jh=517;var pc=519,ip=512,rp=513,sp=514,qh=515,ap=516,np=517,Yh=518,Zh=519,op=35044;var Kh="300 es",Bi=2e3,ea=2001;function zm(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Gm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Za(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function lp(){let r=Za("canvas");return r.style.display="block",r}var Xu={},ta=null;function Jh(...r){let e="THREE."+r.shift();ta?ta("log",e,...r):console.log(e,...r)}function cp(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Qe(...r){r=cp(r);let e="THREE."+r.shift();if(ta)ta("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function it(...r){r=cp(r);let e="THREE."+r.shift();if(ta)ta("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function vs(...r){let e=r.join(" ");e in Xu||(Xu[e]=!0,Qe(...r))}function hp(r,e,t){return new Promise(function(i,s){function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:s();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var up={[Oo]:Oo,[Bo]:Ho,[zo]:zo,[Qs]:Go,[Fo]:Fo,[Ho]:Bo,[ko]:ko,[Go]:Qs},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,n=s.length;a<n;a++)s[a].call(this,e);e.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ju=1234567,Js=Math.PI/180,ia=180/Math.PI;function As(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[r&255]+ci[r>>8&255]+ci[r>>16&255]+ci[r>>24&255]+"-"+ci[e&255]+ci[e>>8&255]+"-"+ci[e>>16&15|64]+ci[e>>24&255]+"-"+ci[t&63|128]+ci[t>>8&255]+"-"+ci[t>>16&255]+ci[t>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function ht(r,e,t){return Math.max(e,Math.min(t,r))}function $h(r,e){return(r%e+e)%e}function Hm(r,e,t,i,s){return i+(r-e)*(s-i)/(t-e)}function km(r,e,t){return r!==e?(t-r)/(e-r):0}function Va(r,e,t){return(1-t)*r+t*e}function Vm(r,e,t,i){return Va(r,e,1-Math.exp(-t*i))}function Wm(r,e=1){return e-Math.abs($h(r,e*2)-e)}function Xm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function jm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function qm(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Ym(r,e){return r+Math.random()*(e-r)}function Zm(r){return r*(.5-Math.random())}function Km(r){r!==void 0&&(ju=r);let e=ju+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jm(r){return r*Js}function $m(r){return r*ia}function Qm(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function ef(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Qh(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function tf(r,e,t,i,s){let a=Math.cos,n=Math.sin,o=a(t/2),l=n(t/2),h=a((e+i)/2),c=n((e+i)/2),p=a((e-i)/2),m=n((e-i)/2),u=a((i-e)/2),f=n((i-e)/2);switch(s){case"XYX":r.set(o*c,l*p,l*m,o*h);break;case"YZY":r.set(l*m,o*c,l*p,o*h);break;case"ZXZ":r.set(l*p,l*m,o*c,o*h);break;case"XZX":r.set(o*c,l*f,l*u,o*h);break;case"YXY":r.set(l*u,o*c,l*f,o*h);break;case"ZYZ":r.set(l*f,l*u,o*c,o*h);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function eu(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dp(r,e){if(e.constructor===Float32Array)return r;let t=eu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function pp(r,e){if(e.constructor===Float32Array)return r;let t=eu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var sr={DEG2RAD:Js,RAD2DEG:ia,generateUUID:As,clamp:ht,euclideanModulo:$h,mapLinear:Hm,inverseLerp:km,lerp:Va,damp:Vm,pingpong:Wm,smoothstep:Xm,smootherstep:jm,randInt:qm,randFloat:Ym,randFloatSpread:Zm,seededRandom:Km,degToRad:Jm,radToDeg:$m,isPowerOfTwo:Qm,ceilPowerOfTwo:ef,floorPowerOfTwo:Qh,setQuaternionFromProperEuler:tf,normalize:pp,denormalize:dp},mp=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*i-n*s+e.x,this.y=a*s+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mp.prototype.isVector2=!0;var ue=mp,li=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,n,o){let l=i[s+0],h=i[s+1],c=i[s+2],p=i[s+3],m=a[n+0],u=a[n+1],f=a[n+2],S=a[n+3];if(p!==S||l!==m||h!==u||c!==f){let g=l*m+h*u+c*f+p*S;g<0&&(m=-m,u=-u,f=-f,S=-S,g=-g);let d=1-o;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);d=Math.sin(d*_)/y,o=Math.sin(o*_)/y,l=l*d+m*o,h=h*d+u*o,c=c*d+f*o,p=p*d+S*o}else{l=l*d+m*o,h=h*d+u*o,c=c*d+f*o,p=p*d+S*o;let _=1/Math.sqrt(l*l+h*h+c*c+p*p);l*=_,h*=_,c*=_,p*=_}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,a,n){let o=i[s],l=i[s+1],h=i[s+2],c=i[s+3],p=a[n],m=a[n+1],u=a[n+2],f=a[n+3];return e[t]=o*f+c*p+l*u-h*m,e[t+1]=l*f+c*m+h*p-o*u,e[t+2]=h*f+c*u+o*m-l*p,e[t+3]=c*f-o*p-l*m-h*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,n=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(s/2),p=o(a/2),m=l(i/2),u=l(s/2),f=l(a/2);switch(n){case"XYZ":this._x=m*c*p+h*u*f,this._y=h*u*p-m*c*f,this._z=h*c*f+m*u*p,this._w=h*c*p-m*u*f;break;case"YXZ":this._x=m*c*p+h*u*f,this._y=h*u*p-m*c*f,this._z=h*c*f-m*u*p,this._w=h*c*p+m*u*f;break;case"ZXY":this._x=m*c*p-h*u*f,this._y=h*u*p+m*c*f,this._z=h*c*f+m*u*p,this._w=h*c*p-m*u*f;break;case"ZYX":this._x=m*c*p-h*u*f,this._y=h*u*p+m*c*f,this._z=h*c*f-m*u*p,this._w=h*c*p+m*u*f;break;case"YZX":this._x=m*c*p+h*u*f,this._y=h*u*p+m*c*f,this._z=h*c*f-m*u*p,this._w=h*c*p-m*u*f;break;case"XZY":this._x=m*c*p-h*u*f,this._y=h*u*p-m*c*f,this._z=h*c*f+m*u*p,this._w=h*c*p+m*u*f;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],n=t[1],o=t[5],l=t[9],h=t[2],c=t[6],p=t[10],m=i+o+p;if(m>0){let u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(c-l)*u,this._y=(a-h)*u,this._z=(n-s)*u}else if(i>o&&i>p){let u=2*Math.sqrt(1+i-o-p);this._w=(c-l)/u,this._x=.25*u,this._y=(s+n)/u,this._z=(a+h)/u}else if(o>p){let u=2*Math.sqrt(1+o-i-p);this._w=(a-h)/u,this._x=(s+n)/u,this._y=.25*u,this._z=(l+c)/u}else{let u=2*Math.sqrt(1+p-i-o);this._w=(n-s)/u,this._x=(a+h)/u,this._y=(l+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,n=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+n*o+s*h-a*l,this._y=s*c+n*l+a*o-i*h,this._z=a*c+n*h+i*l-s*o,this._w=n*c-i*o-s*l-a*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,n=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,n=-n,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,t=Math.sin(t*h)/c,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+n*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fp=class{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,n=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*n,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*n,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,n=e.y,o=e.z,l=e.w,h=2*(n*s-o*i),c=2*(o*t-a*s),p=2*(a*i-n*t);return this.x=t+l*h+n*p-o*c,this.y=i+l*c+o*h-a*p,this.z=s+l*p+a*c-n*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,n=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*n-i*l,this.z=i*o-s*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fp.prototype.isVector3=!0;var C=fp,Wc=new C,qu=new li,gp=class{constructor(e,t,i,s,a,n,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,n,o,l,h)}set(e,t,i,s,a,n,o,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=a,c[5]=l,c[6]=i,c[7]=n,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,n=i[0],o=i[3],l=i[6],h=i[1],c=i[4],p=i[7],m=i[2],u=i[5],f=i[8],S=s[0],g=s[3],d=s[6],_=s[1],y=s[4],M=s[7],w=s[2],E=s[5],v=s[8];return a[0]=n*S+o*_+l*w,a[3]=n*g+o*y+l*E,a[6]=n*d+o*M+l*v,a[1]=h*S+c*_+p*w,a[4]=h*g+c*y+p*E,a[7]=h*d+c*M+p*v,a[2]=m*S+u*_+f*w,a[5]=m*g+u*y+f*E,a[8]=m*d+u*M+f*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],n=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*n*c-t*o*h-i*a*c+i*o*l+s*a*h-s*n*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],n=e[4],o=e[5],l=e[6],h=e[7],c=e[8],p=c*n-o*h,m=o*l-c*a,u=h*a-n*l,f=t*p+i*m+s*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/f;return e[0]=p*S,e[1]=(s*h-c*i)*S,e[2]=(o*i-s*n)*S,e[3]=m*S,e[4]=(c*t-s*l)*S,e[5]=(s*a-o*t)*S,e[6]=u*S,e[7]=(i*l-h*t)*S,e[8]=(n*t-i*a)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,n,o){let l=Math.cos(a),h=Math.sin(a);return this.set(i*l,i*h,-i*(l*n+h*o)+n+e,-s*h,s*l,-s*(-h*n+l*o)+o+t,0,0,1),this}scale(e,t){return vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gp.prototype.isMatrix3=!0;var ot=gp,Xc=new ot,Yu=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rf(){let r={enabled:!0,workingColorSpace:qa,spaces:{},convert:function(s,a,n){return this.enabled===!1||a===n||!a||!n||(this.spaces[a].transfer===Ct&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b)),this.spaces[a].primaries!==this.spaces[n].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Ct&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fr?Ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,n){return s.copy(this.spaces[n].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[qa]:{primaries:e,whitePoint:i,transfer:Ya,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),r}var _t=rf();function Pr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function $s(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Fs,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fs===void 0&&(Fs=Za("canvas")),Fs.width=e.width,Fs.height=e.height;let s=Fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Za("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let n=0;n<a.length;n++)a[n]=Pr(a[n]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Pr(t[i]/255)*255):t[i]=Pr(t[i]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sf=0,ra=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=As(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let n=0,o=s.length;n<o;n++)s[n].isDataTexture?a.push(jc(s[n].image)):a.push(jc(s[n]))}else a=jc(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function jc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Xo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var af=0,qc=new C,gi=class r extends Ji{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=bi,s=bi,a=si,n=Ur,o=Di,l=pi,h=r.DEFAULT_ANISOTROPY,c=Fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=As(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=n,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lr:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case Vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lr:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case Vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null,gi.DEFAULT_MAPPING=zh,gi.DEFAULT_ANISOTROPY=1;var vp=class{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*s+n[12]*a,this.y=n[1]*t+n[5]*i+n[9]*s+n[13]*a,this.z=n[2]*t+n[6]*i+n[10]*s+n[14]*a,this.w=n[3]*t+n[7]*i+n[11]*s+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,n=e.elements,o=n[0],l=n[4],h=n[8],c=n[1],p=n[5],m=n[9],u=n[2],f=n[6],S=n[10];if(Math.abs(l-c)<.01&&Math.abs(h-u)<.01&&Math.abs(m-f)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+u)<.1&&Math.abs(m+f)<.1&&Math.abs(o+p+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let d=(o+1)/2,_=(p+1)/2,y=(S+1)/2,M=(l+c)/4,w=(h+u)/4,E=(m+f)/4;return d>_&&d>y?d<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(d),s=M/i,a=w/i):_>y?_<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),i=M/s,a=E/s):y<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(y),i=w/a,s=E/a),this.set(i,s,a,t),this}let g=Math.sqrt((f-m)*(f-m)+(h-u)*(h-u)+(c-l)*(c-l));return Math.abs(g)<.001&&(g=1),this.x=(f-m)/g,this.y=(h-u)/g,this.z=(c-l)/g,this.w=Math.acos((o+p+S-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vp.prototype.isVector4=!0;var Nt=vp,jo=class extends Ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new gi({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ra(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends jo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ka=class extends gi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends gi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _p=class yp{constructor(e,t,i,s,a,n,o,l,h,c,p,m,u,f,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,n,o,l,h,c,p,m,u,f,S,g)}set(e,t,i,s,a,n,o,l,h,c,p,m,u,f,S,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=a,d[5]=n,d[9]=o,d[13]=l,d[2]=h,d[6]=c,d[10]=p,d[14]=m,d[3]=u,d[7]=f,d[11]=S,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yp().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),a=1/Bs.setFromMatrixColumn(e,1).length(),n=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*n,t[9]=i[9]*n,t[10]=i[10]*n,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,n=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let m=n*c,u=n*p,f=o*c,S=o*p;t[0]=l*c,t[4]=-l*p,t[8]=h,t[1]=u+f*h,t[5]=m-S*h,t[9]=-o*l,t[2]=S-m*h,t[6]=f+u*h,t[10]=n*l}else if(e.order==="YXZ"){let m=l*c,u=l*p,f=h*c,S=h*p;t[0]=m+S*o,t[4]=f*o-u,t[8]=n*h,t[1]=n*p,t[5]=n*c,t[9]=-o,t[2]=u*o-f,t[6]=S+m*o,t[10]=n*l}else if(e.order==="ZXY"){let m=l*c,u=l*p,f=h*c,S=h*p;t[0]=m-S*o,t[4]=-n*p,t[8]=f+u*o,t[1]=u+f*o,t[5]=n*c,t[9]=S-m*o,t[2]=-n*h,t[6]=o,t[10]=n*l}else if(e.order==="ZYX"){let m=n*c,u=n*p,f=o*c,S=o*p;t[0]=l*c,t[4]=f*h-u,t[8]=m*h+S,t[1]=l*p,t[5]=S*h+m,t[9]=u*h-f,t[2]=-h,t[6]=o*l,t[10]=n*l}else if(e.order==="YZX"){let m=n*l,u=n*h,f=o*l,S=o*h;t[0]=l*c,t[4]=S-m*p,t[8]=f*p+u,t[1]=p,t[5]=n*c,t[9]=-o*c,t[2]=-h*c,t[6]=u*p+f,t[10]=m-S*p}else if(e.order==="XZY"){let m=n*l,u=n*h,f=o*l,S=o*h;t[0]=l*c,t[4]=-p,t[8]=h*c,t[1]=m*p+S,t[5]=n*c,t[9]=u*p-f,t[2]=f*p-u,t[6]=o*c,t[10]=S*p+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nf,e,of)}lookAt(e,t,i){let s=this.elements;return Ri.subVectors(e,t),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Vr.crossVectors(i,Ri),Vr.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Vr.crossVectors(i,Ri)),Vr.normalize(),ao.crossVectors(Ri,Vr),s[0]=Vr.x,s[4]=ao.x,s[8]=Ri.x,s[1]=Vr.y,s[5]=ao.y,s[9]=Ri.y,s[2]=Vr.z,s[6]=ao.z,s[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,n=i[0],o=i[4],l=i[8],h=i[12],c=i[1],p=i[5],m=i[9],u=i[13],f=i[2],S=i[6],g=i[10],d=i[14],_=i[3],y=i[7],M=i[11],w=i[15],E=s[0],v=s[4],b=s[8],N=s[12],R=s[1],U=s[5],G=s[9],X=s[13],O=s[2],Z=s[6],ie=s[10],q=s[14],oe=s[3],te=s[7],B=s[11],z=s[15];return a[0]=n*E+o*R+l*O+h*oe,a[4]=n*v+o*U+l*Z+h*te,a[8]=n*b+o*G+l*ie+h*B,a[12]=n*N+o*X+l*q+h*z,a[1]=c*E+p*R+m*O+u*oe,a[5]=c*v+p*U+m*Z+u*te,a[9]=c*b+p*G+m*ie+u*B,a[13]=c*N+p*X+m*q+u*z,a[2]=f*E+S*R+g*O+d*oe,a[6]=f*v+S*U+g*Z+d*te,a[10]=f*b+S*G+g*ie+d*B,a[14]=f*N+S*X+g*q+d*z,a[3]=_*E+y*R+M*O+w*oe,a[7]=_*v+y*U+M*Z+w*te,a[11]=_*b+y*G+M*ie+w*B,a[15]=_*N+y*X+M*q+w*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],n=e[1],o=e[5],l=e[9],h=e[13],c=e[2],p=e[6],m=e[10],u=e[14],f=e[3],S=e[7],g=e[11],d=e[15],_=l*u-h*m,y=o*u-h*p,M=o*m-l*p,w=n*u-h*c,E=n*m-l*c,v=n*p-o*c;return t*(S*_-g*y+d*M)-i*(f*_-g*w+d*E)+s*(f*y-S*w+d*v)-a*(f*M-S*E+g*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],n=e[5],o=e[9],l=e[2],h=e[6],c=e[10];return t*(n*c-o*h)-i*(a*c-o*l)+s*(a*h-n*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],n=e[4],o=e[5],l=e[6],h=e[7],c=e[8],p=e[9],m=e[10],u=e[11],f=e[12],S=e[13],g=e[14],d=e[15],_=t*o-i*n,y=t*l-s*n,M=t*h-a*n,w=i*l-s*o,E=i*h-a*o,v=s*h-a*l,b=c*S-p*f,N=c*g-m*f,R=c*d-u*f,U=p*g-m*S,G=p*d-u*S,X=m*d-u*g,O=_*X-y*G+M*U+w*R-E*N+v*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/O;return e[0]=(o*X-l*G+h*U)*Z,e[1]=(s*G-i*X-a*U)*Z,e[2]=(S*v-g*E+d*w)*Z,e[3]=(m*E-p*v-u*w)*Z,e[4]=(l*R-n*X-h*N)*Z,e[5]=(t*X-s*R+a*N)*Z,e[6]=(g*M-f*v-d*y)*Z,e[7]=(c*v-m*M+u*y)*Z,e[8]=(n*G-o*R+h*b)*Z,e[9]=(i*R-t*G-a*b)*Z,e[10]=(f*E-S*M+d*_)*Z,e[11]=(p*M-c*E-u*_)*Z,e[12]=(o*N-n*U-l*b)*Z,e[13]=(t*U-i*N+s*b)*Z,e[14]=(S*y-f*w-g*_)*Z,e[15]=(c*w-p*y+m*_)*Z,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,n=e.x,o=e.y,l=e.z,h=a*n,c=a*o;return this.set(h*n+i,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+i,c*l-s*n,0,h*l-s*o,c*l+s*n,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,n){return this.set(1,i,a,0,e,1,n,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,n=t._y,o=t._z,l=t._w,h=a+a,c=n+n,p=o+o,m=a*h,u=a*c,f=a*p,S=n*c,g=n*p,d=o*p,_=l*h,y=l*c,M=l*p,w=i.x,E=i.y,v=i.z;return s[0]=(1-(S+d))*w,s[1]=(u+M)*w,s[2]=(f-y)*w,s[3]=0,s[4]=(u-M)*E,s[5]=(1-(m+d))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(f+y)*v,s[9]=(g-_)*v,s[10]=(1-(m+S))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let n=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();a<0&&(n=-n),Yi.copy(this);let h=1/n,c=1/o,p=1/l;return Yi.elements[0]*=h,Yi.elements[1]*=h,Yi.elements[2]*=h,Yi.elements[4]*=c,Yi.elements[5]*=c,Yi.elements[6]*=c,Yi.elements[8]*=p,Yi.elements[9]*=p,Yi.elements[10]*=p,t.setFromRotationMatrix(Yi),i.x=n,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,n,o=Bi,l=!1){let h=this.elements,c=2*a/(t-e),p=2*a/(i-s),m=(t+e)/(t-e),u=(i+s)/(i-s),f,S;if(l)f=a/(n-a),S=n*a/(n-a);else if(o===Bi)f=-(n+a)/(n-a),S=-2*n*a/(n-a);else if(o===ea)f=-n/(n-a),S=-n*a/(n-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=p,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,a,n,o=Bi,l=!1){let h=this.elements,c=2/(t-e),p=2/(i-s),m=-(t+e)/(t-e),u=-(i+s)/(i-s),f,S;if(l)f=1/(n-a),S=n/(n-a);else if(o===Bi)f=-2/(n-a),S=-(n+a)/(n-a);else if(o===ea)f=-1/(n-a),S=-a/(n-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=p,h[9]=0,h[13]=u,h[2]=0,h[6]=0,h[10]=f,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};_p.prototype.isMatrix4=!0;var nt=_p,Bs=new C,Yi=new nt,nf=new C(0,0,0),of=new C(1,1,1),Vr=new C,ao=new C,Ri=new C,Ku=new nt,Ju=new li,zi=class r{constructor(e=0,t=0,i=0,s=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],n=s[4],o=s[8],l=s[1],h=s[5],c=s[9],p=s[2],m=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-n,a)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(ht(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-n,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ht(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-n,h));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ht(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,u),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lf=0,$u=new C,zs=new li,Tr=new nt,no=new C,Ua=new C,cf=new C,hf=new li,Qu=new C(1,0,0),ed=new C(0,1,0),td=new C(0,0,1),id={type:"added"},uf={type:"removed"},Gs={type:"childadded",child:null},Yc={type:"childremoved",child:null},Jt=class r extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new C,t=new zi,i=new li,s=new C(1,1,1);function a(){i.setFromEuler(t,!1)}function n(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new ot}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Qu,e)}rotateY(e){return this.rotateOnAxis(ed,e)}rotateZ(e){return this.rotateOnAxis(td,e)}translateOnAxis(e,t){return $u.copy(e).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qu,e)}translateY(e){return this.translateOnAxis(ed,e)}translateZ(e){return this.translateOnAxis(td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?no.copy(e):no.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(Ua,no,this.up):Tr.lookAt(no,Ua,this.up),this.quaternion.setFromRotationMatrix(Tr),s&&(Tr.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Tr),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uf),Yc.child=e,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,n=s.length;a<n;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,e,cf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let n=0,o=a.length;n<o;n++)a[n].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let p=l[h];a(e.shapes,p)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=n(e.geometries),l=n(e.materials),h=n(e.textures),c=n(e.images),p=n(e.shapes),m=n(e.skeletons),u=n(e.animations),f=n(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),p.length>0&&(i.shapes=p),m.length>0&&(i.skeletons=m),u.length>0&&(i.animations=u),f.length>0&&(i.nodes=f)}return i.object=s,i;function n(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Jt.DEFAULT_UP=new C(0,1,0),Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dt=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},df={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,n=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){n=!0;for(let S of e.hand.values()){let g=t.getJointPose(S,i),d=this._getHandJoint(h,S);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let c=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],m=c.position.distanceTo(p.position),u=.02,f=.005;h.inputState.pinching&&m>u+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=u-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(df)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wr={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Zc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=_t.workingColorSpace){if(e=$h(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Zc(n,a,e+1/3),this.g=Zc(n,a,e),this.b=Zc(n,a,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function i(a){a!==void 0&&parseFloat(a)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=s[1],o=s[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let i=xp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return _t.workingToColorSpace(hi.copy(this),e),Math.round(ht(hi.r*255,0,255))*65536+Math.round(ht(hi.g*255,0,255))*256+Math.round(ht(hi.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(hi.copy(this),t);let i=hi.r,s=hi.g,a=hi.b,n=Math.max(i,s,a),o=Math.min(i,s,a),l,h,c=(o+n)/2;if(o===n)l=0,h=0;else{let p=n-o;switch(h=c<=.5?p/(n+o):p/(2-n-o),n){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=Zt){_t.workingToColorSpace(hi.copy(this),e);let t=hi.r,i=hi.g,s=hi.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Wr),this.setHSL(Wr.h+e,Wr.s+t,Wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wr),e.getHSL(oo);let i=Va(Wr.h,oo.h,t),s=Va(Wr.s,oo.s,t),a=Va(Wr.l,oo.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new Ve;Ve.NAMES=xp;var Kr=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zi=new C,Er=new C,Kc=new C,wr=new C,Hs=new C,ks=new C,rd=new C,Jc=new C,$c=new C,Qc=new C,eh=new Nt,th=new Nt,ih=new Nt,Cr=class r{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zi.subVectors(e,t),s.cross(Zi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Zi.subVectors(s,t),Er.subVectors(i,t),Kc.subVectors(e,t);let n=Zi.dot(Zi),o=Zi.dot(Er),l=Zi.dot(Kc),h=Er.dot(Er),c=Er.dot(Kc),p=n*h-o*o;if(p===0)return a.set(0,0,0),null;let m=1/p,u=(h*l-o*c)*m,f=(n*c-o*l)*m;return a.set(1-u-f,f,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,wr)===null?!1:wr.x>=0&&wr.y>=0&&wr.x+wr.y<=1}static getInterpolation(e,t,i,s,a,n,o,l){return this.getBarycoord(e,t,i,s,wr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,wr.x),l.addScaledVector(n,wr.y),l.addScaledVector(o,wr.z),l)}static getInterpolatedAttribute(e,t,i,s,a,n){return eh.setScalar(0),th.setScalar(0),ih.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,i),ih.fromBufferAttribute(e,s),n.setScalar(0),n.addScaledVector(eh,a.x),n.addScaledVector(th,a.y),n.addScaledVector(ih,a.z),n}static isFrontFacing(e,t,i,s){return Zi.subVectors(i,t),Er.subVectors(e,t),Zi.cross(Er).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),Er.subVectors(this.a,this.b),Zi.cross(Er).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return r.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,n,o;Hs.subVectors(s,i),ks.subVectors(a,i),Jc.subVectors(e,i);let l=Hs.dot(Jc),h=ks.dot(Jc);if(l<=0&&h<=0)return t.copy(i);$c.subVectors(e,s);let c=Hs.dot($c),p=ks.dot($c);if(c>=0&&p<=c)return t.copy(s);let m=l*p-c*h;if(m<=0&&l>=0&&c<=0&&l-c>0)return n=l/(l-c),t.copy(i).addScaledVector(Hs,n);Qc.subVectors(e,a);let u=Hs.dot(Qc),f=ks.dot(Qc);if(f>=0&&u<=f)return t.copy(a);let S=u*h-l*f;if(S<=0&&h>=0&&f<=0)return o=h/(h-f),t.copy(i).addScaledVector(ks,o);let g=c*f-u*p;if(g<=0&&p-c>=0&&u-f>=0)return rd.subVectors(a,s),o=(p-c)/(p-c+(u-f)),t.copy(s).addScaledVector(rd,o);let d=1/(g+S+m);return n=S*d,o=m*d,t.copy(i).addScaledVector(Hs,n).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},di=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,o=a.count;n<o;n++)e.isMesh===!0?e.getVertexPosition(n,Ki):Ki.fromBufferAttribute(a,n),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lo.copy(i.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}let s=e.children;for(let a=0,n=s.length;a<n;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oa),co.subVectors(this.max,Oa),Vs.subVectors(e.a,Oa),Ws.subVectors(e.b,Oa),Xs.subVectors(e.c,Oa),Xr.subVectors(Ws,Vs),jr.subVectors(Xs,Ws),ps.subVectors(Vs,Xs);let t=[0,-Xr.z,Xr.y,0,-jr.z,jr.y,0,-ps.z,ps.y,Xr.z,0,-Xr.x,jr.z,0,-jr.x,ps.z,0,-ps.x,-Xr.y,Xr.x,0,-jr.y,jr.x,0,-ps.y,ps.x,0];return!rh(t,Vs,Ws,Xs,co)||(t=[1,0,0,0,1,0,0,0,1],!rh(t,Vs,Ws,Xs,co))?!1:(ho.crossVectors(Xr,jr),t=[ho.x,ho.y,ho.z],rh(t,Vs,Ws,Xs,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ar),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ar=[new C,new C,new C,new C,new C,new C,new C,new C],Ki=new C,lo=new di,Vs=new C,Ws=new C,Xs=new C,Xr=new C,jr=new C,ps=new C,Oa=new C,co=new C,ho=new C,ms=new C;function rh(r,e,t,i,s){for(let a=0,n=r.length-3;a<=n;a+=3){ms.fromArray(r,a);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),h=t.dot(ms),c=i.dot(ms);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Ox=pf();function pf(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):h<-14?(i[l]=1024>>-h-14,i[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1):h<=15?(i[l]=h+15<<10,i[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13):h<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let a=new Uint32Array(2048),n=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,a[l]=h|c}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)n[l]=l<<23;n[31]=1199570944,n[32]=2147483648;for(let l=33;l<63;++l)n[l]=2147483648+(l-32<<23);n[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:a,exponentTable:n,offsetTable:o}}var Wt=new C,uo=new ue,mf=0,vi=class extends Ji{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=op,this.updateRanges=[],this.gpuType=Wi,this.version=0,this._normalizationScale=e!==void 0?eu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pp(e,this.array)}};var Ja=class extends vi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $a=class extends vi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ke=class extends vi{constructor(e,t,i){super(new Float32Array(e),t,i)}},ff=new di,Fa=new C,sh=new C,Ti=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ff.setFromPoints(e).getCenter(i);let s=0;for(let a=0,n=e.length;a<n;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);let t=Fa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Fa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(sh)),this.expandByPoint(Fa.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gf=0,Fi=new nt,ah=new Jt,js=new C,Ci=new di,Ba=new di,ii=new C,Pt=class r extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zm(e)?$a:Ja)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new ot().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,i){return Fi.makeTranslation(e,t,i),this.applyMatrix4(Fi),this}scale(e,t,i){return Fi.makeScale(e,t,i),this.applyMatrix4(Fi),this}lookAt(e){return ah.lookAt(e),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let n=e[s];i.push(n.x,n.y,n.z||0)}this.setAttribute("position",new Ke(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];Ci.setFromBufferAttribute(a),this.morphTargetsRelative?(ii.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(ii),ii.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(ii)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let a=0,n=t.length;a<n;a++){let o=t[a];Ba.setFromBufferAttribute(o),this.morphTargetsRelative?(ii.addVectors(Ci.min,Ba.min),Ci.expandByPoint(ii),ii.addVectors(Ci.max,Ba.max),Ci.expandByPoint(ii)):(Ci.expandByPoint(Ba.min),Ci.expandByPoint(Ba.max))}Ci.getCenter(i);let s=0;for(let a=0,n=e.count;a<n;a++)ii.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(ii));if(t)for(let a=0,n=t.length;a<n;a++){let o=t[a],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)ii.fromBufferAttribute(o,h),l&&(js.fromBufferAttribute(e,h),ii.add(js)),s=Math.max(s,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,n=this.getAttribute("tangent");(n===void 0||n.count!==i.count)&&(n=new vi(new Float32Array(4*i.count),4),this.setAttribute("tangent",n));let o=[],l=[],h=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new C,l[N]=new C;let c=new C,p=new C,m=new C,u=new ue,f=new ue,S=new ue,g=new C,d=new C;function _(N,R,U){h[N]=h[R]=h[U]=1,c.fromBufferAttribute(i,N),p.fromBufferAttribute(i,R),m.fromBufferAttribute(i,U),u.fromBufferAttribute(a,N),f.fromBufferAttribute(a,R),S.fromBufferAttribute(a,U),p.sub(c),m.sub(c),f.sub(u),S.sub(u);let G=1/(f.x*S.y-S.x*f.y);isFinite(G)&&(g.copy(p).multiplyScalar(S.y).addScaledVector(m,-f.y).multiplyScalar(G),d.copy(m).multiplyScalar(f.x).addScaledVector(p,-S.x).multiplyScalar(G),o[N].add(g),o[R].add(g),o[U].add(g),l[N].add(d),l[R].add(d),l[U].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,R=y.length;N<R;++N){let U=y[N],G=U.start,X=U.count;for(let O=G,Z=G+X;O<Z;O+=3)_(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new C,w=new C,E=new C,v=new C;function b(N){E.fromBufferAttribute(s,N),v.copy(E);let R=o[N];M.copy(R),M.sub(E.multiplyScalar(E.dot(R))).normalize(),w.crossVectors(v,R);let U=w.dot(l[N])<0?-1:1;n.setXYZW(N,M.x,M.y,M.z,U)}for(let N=0,R=i.count;N<R;++N)h[N]&&b(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new vi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,u=i.count;m<u;m++)i.setXYZ(m,0,0,0);let s=new C,a=new C,n=new C,o=new C,l=new C,h=new C,c=new C,p=new C;if(e)for(let m=0,u=e.count;m<u;m+=3){let f=e.getX(m+0),S=e.getX(m+1),g=e.getX(m+2);s.fromBufferAttribute(t,f),a.fromBufferAttribute(t,S),n.fromBufferAttribute(t,g),c.subVectors(n,a),p.subVectors(s,a),c.cross(p),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,S),h.fromBufferAttribute(i,g),o.add(c),l.add(c),h.add(c),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let m=0,u=t.count;m<u;m+=3)s.fromBufferAttribute(t,m+0),a.fromBufferAttribute(t,m+1),n.fromBufferAttribute(t,m+2),c.subVectors(n,a),p.subVectors(s,a),c.cross(p),i.setXYZ(m+0,c.x,c.y,c.z),i.setXYZ(m+1,c.x,c.y,c.z),i.setXYZ(m+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ii.fromBufferAttribute(e,t),ii.normalize(),e.setXYZ(t,ii.x,ii.y,ii.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,p=o.normalized,m=new h.constructor(l.length*c),u=0,f=0;for(let S=0,g=l.length;S<g;S++){o.isInterleavedBufferAttribute?u=l[S]*o.data.stride+o.offset:u=l[S]*c;for(let d=0;d<c;d++)m[f++]=h[u++]}return new vi(m,c,p)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);t.setAttribute(o,h)}let a=this.morphAttributes;for(let o in a){let l=[],h=a[o];for(let c=0,p=h.length;c<p;c++){let m=h[c],u=e(m,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let o=0,l=n.length;o<l;o++){let h=n[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let p=0,m=h.length;p<m;p++){let u=h[p];c.push(u.toJSON(e.data))}c.length>0&&(s[l]=c,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(e.data.groups=JSON.parse(JSON.stringify(n)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let a=e.morphAttributes;for(let h in a){let c=[],p=a[h];for(let m=0,u=p.length;m<u;m++)c.push(p[m].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let n=e.groups;for(let h=0,c=n.length;h<c;h++){let p=n[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fx=new C;var nh=new C,vf=new C,_f=new ot,Kt=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=nh.subVectors(i,t).cross(vf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(nh),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(s,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_f.getNormalMatrix(e),s=this.coplanarPoint(nh).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yf=0,$i=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=As(),this.name="",this.type="Material",this.blending=_a,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Ih,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uo,this.stencilZFail=Uo,this.stencilZPass=Uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let n=[];for(let o in a){let l=a[o];delete l.metadata,n.push(l)}return n}if(t){let a=s(e.textures),n=s(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Kt().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Bx=new C,zx=new C,Gx=new C,Hx=new ue,kx=new ue,Vx=new nt,Wx=new C,Xx=new C,jx=new C,qx=new ue,Yx=new ue,Zx=new ue;var Kx=new C,Jx=new C;var Rr=new C,oh=new C,po=new C,mo=new C,ur=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rr.copy(this.origin).addScaledVector(this.direction,t),Rr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){oh.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),mo.copy(this.origin).sub(oh);let a=e.distanceTo(t)*.5,n=-this.direction.dot(po),o=mo.dot(this.direction),l=-mo.dot(po),h=mo.lengthSq(),c=Math.abs(1-n*n),p,m,u,f;if(c>0)if(p=n*l-o,m=n*o-l,f=a*c,p>=0)if(m>=-f)if(m<=f){let S=1/c;p*=S,m*=S,u=p*(p+n*m+2*o)+m*(n*p+m+2*l)+h}else m=a,p=Math.max(0,-(n*m+o)),u=-p*p+m*(m+2*l)+h;else m=-a,p=Math.max(0,-(n*m+o)),u=-p*p+m*(m+2*l)+h;else m<=-f?(p=Math.max(0,-(-n*a+o)),m=p>0?-a:Math.min(Math.max(-a,-l),a),u=-p*p+m*(m+2*l)+h):m<=f?(p=0,m=Math.min(Math.max(-a,-l),a),u=m*(m+2*l)+h):(p=Math.max(0,-(n*a+o)),m=p>0?a:Math.min(Math.max(-a,-l),a),u=-p*p+m*(m+2*l)+h);else m=n>0?-a:a,p=Math.max(0,-(n*m+o)),u=-p*p+m*(m+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(oh).addScaledVector(po,m),u}intersectSphere(e,t){if(e.radius<0)return null;Rr.subVectors(e.center,this.origin);let i=Rr.dot(this.direction),s=Rr.dot(Rr)-i*i,a=e.radius*e.radius;if(s>a)return null;let n=Math.sqrt(a-s),o=i-n,l=i+n;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,n,o,l,h=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,m=this.origin;return h>=0?(i=(e.min.x-m.x)*h,s=(e.max.x-m.x)*h):(i=(e.max.x-m.x)*h,s=(e.min.x-m.x)*h),c>=0?(a=(e.min.y-m.y)*c,n=(e.max.y-m.y)*c):(a=(e.max.y-m.y)*c,n=(e.min.y-m.y)*c),i>n||a>s||((a>i||isNaN(i))&&(i=a),(n<s||isNaN(s))&&(s=n),p>=0?(o=(e.min.z-m.z)*p,l=(e.max.z-m.z)*p):(o=(e.max.z-m.z)*p,l=(e.min.z-m.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Rr)!==null}intersectTriangle(e,t,i,s,a){let n=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,p=e.x-n.x,m=e.y-n.y,u=e.z-n.z,f=t.x-n.x,S=t.y-n.y,g=t.z-n.z,d=i.x-n.x,_=i.y-n.y,y=i.z-n.z,M=Math.abs(l),w=Math.abs(h),E=Math.abs(c),v,b,N,R,U,G,X,O,Z,ie,q,oe;if(M>=w&&M>=E?(N=l,G=p,Z=f,oe=d,l>=0?(v=h,b=c,R=m,U=u,X=S,O=g,ie=_,q=y):(v=c,b=h,R=u,U=m,X=g,O=S,ie=y,q=_)):w>=E?(N=h,G=m,Z=S,oe=_,h>=0?(v=c,b=l,R=u,U=p,X=g,O=f,ie=y,q=d):(v=l,b=c,R=p,U=u,X=f,O=g,ie=d,q=y)):(N=c,G=u,Z=g,oe=y,c>=0?(v=l,b=h,R=p,U=m,X=f,O=S,ie=d,q=_):(v=h,b=l,R=m,U=p,X=S,O=f,ie=_,q=d)),N===0)return null;let te=v/N,B=b/N,z=1/N,ae=R-te*G,ye=U-B*G,j=X-te*Z,ce=O-B*Z,Te=ie-te*oe,Ee=q-B*oe,ve=Te*ce-Ee*j,Ne=ae*Ee-ye*Te,rt=j*ye-ce*ae;if(s){if(ve<0||Ne<0||rt<0)return null}else if((ve<0||Ne<0||rt<0)&&(ve>0||Ne>0||rt>0))return null;let Ue=ve+Ne+rt;if(Ue===0)return null;let Oe=z*(ve*G+Ne*Z+rt*oe);return(Ue>0?Oe<0:Oe>0)?null:this.at(Oe/Ue,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gi=class extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sd=new nt,fs=new ur,fo=new Ti,ad=new C,go=new C,vo=new C,_o=new C,lh=new C,yo=new C,nd=new C,xo=new C,ct=class extends Jt{constructor(e=new Pt,t=new Gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let n=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=s}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){yo.set(0,0,0);for(let l=0,h=a.length;l<h;l++){let c=o[l],p=a[l];c!==0&&(lh.fromBufferAttribute(p,e),n?yo.addScaledVector(lh,c):yo.addScaledVector(lh.sub(t),c))}t.add(yo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(a),fs.copy(e.ray).recast(e.near),!(fo.containsPoint(fs.origin)===!1&&(fs.intersectSphere(fo,ad)===null||fs.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(sd.copy(a).invert(),fs.copy(e.ray).applyMatrix4(sd),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,i){let s,a=this.geometry,n=this.material,o=a.index,l=a.attributes.position,h=a.attributes.uv,c=a.attributes.uv1,p=a.attributes.normal,m=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(n))for(let f=0,S=m.length;f<S;f++){let g=m[f],d=n[g.materialIndex],_=Math.max(g.start,u.start),y=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let M=_,w=y;M<w;M+=3){let E=o.getX(M),v=o.getX(M+1),b=o.getX(M+2);s=Mo(this,d,e,i,h,c,p,E,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,u.start),S=Math.min(o.count,u.start+u.count);for(let g=f,d=S;g<d;g+=3){let _=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);s=Mo(this,n,e,i,h,c,p,_,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(n))for(let f=0,S=m.length;f<S;f++){let g=m[f],d=n[g.materialIndex],_=Math.max(g.start,u.start),y=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let M=_,w=y;M<w;M+=3){let E=M,v=M+1,b=M+2;s=Mo(this,d,e,i,h,c,p,E,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,u.start),S=Math.min(l.count,u.start+u.count);for(let g=f,d=S;g<d;g+=3){let _=g,y=g+1,M=g+2;s=Mo(this,n,e,i,h,c,p,_,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function xf(r,e,t,i,s,a,n,o){let l;if(e.side===$t?l=i.intersectTriangle(n,a,s,!0,o):l=i.intersectTriangle(s,a,n,e.side===ki,o),l===null)return null;xo.copy(o),xo.applyMatrix4(r.matrixWorld);let h=t.ray.origin.distanceTo(xo);return h<t.near||h>t.far?null:{distance:h,point:xo.clone(),object:r}}function Mo(r,e,t,i,s,a,n,o,l,h){r.getVertexPosition(o,go),r.getVertexPosition(l,vo),r.getVertexPosition(h,_o);let c=xf(r,e,t,i,go,vo,_o,nd);if(c){let p=new C;Cr.getBarycoord(nd,go,vo,_o,p),s&&(c.uv=Cr.getInterpolatedAttribute(s,o,l,h,p,new ue)),a&&(c.uv1=Cr.getInterpolatedAttribute(a,o,l,h,p,new ue)),n&&(c.normal=Cr.getInterpolatedAttribute(n,o,l,h,p,new C),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let m={a:o,b:l,c:h,normal:new C,materialIndex:0};Cr.getNormal(go,vo,_o,m.normal),c.face=m,c.barycoord=p}return c}var $x=new Nt,Qx=new Nt,eM=new Nt,tM=new Nt,iM=new nt,rM=new C,sM=new Ti,aM=new nt,nM=new ur;var Qa=class extends gi{constructor(e=null,t=1,i=1,s,a,n,o,l,h=ri,c=ri,p,m){super(null,n,o,l,h,c,s,a,p,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},oM=new nt,lM=new nt;var oa=class extends vi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qs=new nt,od=new nt,So=[],ld=new di,Mf=new nt,za=new ct,Ga=new Ti,en=class extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Mf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qs),ld.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qs),Ga.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[n+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(i),e.ray.intersectsSphere(Ga)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,qs),od.multiplyMatrices(i,qs),za.matrixWorld=od,za.raycast(e,So);for(let n=0,o=So.length;n<o;n++){let l=So[n];l.instanceId=a,l.object=this,t.push(l)}So.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qa(new Float32Array(s*this.count),s,this.count,Dl,Wi));let a=this.morphTexture.source.data.data,n=0;for(let h=0;h<i.length;h++)n+=i[h];let o=this.geometry.morphTargetsRelative?1:1-n,l=s*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gs=new Ti,Sf=new ue(.5,.5),bo=new C,Qi=class{constructor(e=new Kt,t=new Kt,i=new Kt,s=new Kt,a=new Kt,n=new Kt){this.planes=[e,t,i,s,a,n]}set(e,t,i,s,a,n){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi,i=!1){let s=this.planes,a=e.elements,n=a[0],o=a[1],l=a[2],h=a[3],c=a[4],p=a[5],m=a[6],u=a[7],f=a[8],S=a[9],g=a[10],d=a[11],_=a[12],y=a[13],M=a[14],w=a[15];if(s[0].setComponents(h-n,u-c,d-f,w-_).normalize(),s[1].setComponents(h+n,u+c,d+f,w+_).normalize(),s[2].setComponents(h+o,u+p,d+S,w+y).normalize(),s[3].setComponents(h-o,u-p,d-S,w-y).normalize(),i)s[4].setComponents(l,m,g,M).normalize(),s[5].setComponents(h-l,u-m,d-g,w-M).normalize();else if(s[4].setComponents(h-l,u-m,d-g,w-M).normalize(),t===Bi)s[5].setComponents(h+l,u+m,d+g,w+M).normalize();else if(t===ea)s[5].setComponents(l,m,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Sf.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(bo.x=s.normal.x>0?e.max.x:e.min.x,bo.y=s.normal.y>0?e.max.y:e.min.y,bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cd=new nt,tn=class r{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];cd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qi),i[s].setFromProjectionMatrix(cd,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new r().copy(this)}};var yh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];n.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=s}reset(){this.list.length=0,this.index=0}},cM=new nt,hM=new Ve(1,1,1),uM=new Qi,dM=new tn,pM=new di,mM=new Ti,fM=new C,gM=new C,vM=new C,_M=new C,yM=new yh,xM=new ct;var Dr=class extends $i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qo=new C,Yo=new C,hd=new nt,Ha=new ur,To=new Ti,ch=new C,ud=new C,Zo=class extends Jt{constructor(e=new Pt,t=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)qo.fromBufferAttribute(t,s-1),Yo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=qo.distanceTo(Yo);e.setAttribute("lineDistance",new Ke(i,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(s),To.radius+=a,e.ray.intersectsSphere(To)===!1)return;hd.copy(s).invert(),Ha.copy(e.ray).applyMatrix4(hd);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=i.index,p=i.attributes.position;if(c!==null){let m=Math.max(0,n.start),u=Math.min(c.count,n.start+n.count);for(let f=m,S=u-1;f<S;f+=h){let g=c.getX(f),d=c.getX(f+1),_=Eo(this,e,Ha,l,g,d,f);_&&t.push(_)}if(this.isLineLoop){let f=c.getX(u-1),S=c.getX(m),g=Eo(this,e,Ha,l,f,S,u-1);g&&t.push(g)}}else{let m=Math.max(0,n.start),u=Math.min(p.count,n.start+n.count);for(let f=m,S=u-1;f<S;f+=h){let g=Eo(this,e,Ha,l,f,f+1,f);g&&t.push(g)}if(this.isLineLoop){let f=Eo(this,e,Ha,l,u-1,m,u-1);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let n=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=s}}}}};function Eo(r,e,t,i,s,a,n){let o=r.geometry.attributes.position;if(qo.fromBufferAttribute(o,s),Yo.fromBufferAttribute(o,a),t.distanceSqToSegment(qo,Yo,ch,ud)>i)return;ch.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(ch);if(!(l<e.near||l>e.far))return{distance:l,point:ud.clone().applyMatrix4(r.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:r}}var dd=new C,pd=new C,la=class extends Zo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)dd.fromBufferAttribute(t,s),pd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+dd.distanceTo(pd);e.setAttribute("lineDistance",new Ke(i,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var MM=new nt,SM=new ur,bM=new Ti,TM=new C;var rn=class extends gi{constructor(e=[],t=Es,i,s,a,n,o,l,h,c){super(e,t,i,s,a,n,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jr=class extends gi{constructor(e,t,i,s,a,n,o,l,h){super(e,t,i,s,a,n,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Nr=class extends gi{constructor(e,t,i=rr,s,a,n,o=ri,l=ri,h,c=Ir,p=1){if(c!==Ir&&c!==Or)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:p};super(m,s,a,n,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ra(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sn=class extends Nr{constructor(e,t=rr,i=Es,s,a,n=ri,o=ri,l,h=Ir){let c={width:e,height:e,depth:1},p=[c,c,c,c,c,c];super(e,e,t,i,s,a,n,o,l,h),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},an=class extends gi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},er=class r extends Pt{constructor(e=1,t=1,i=1,s=1,a=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:n};let o=this;s=Math.floor(s),a=Math.floor(a),n=Math.floor(n);let l=[],h=[],c=[],p=[],m=0,u=0;f("z","y","x",-1,-1,i,t,e,n,a,0),f("z","y","x",1,-1,i,t,-e,n,a,1),f("x","z","y",1,1,e,i,t,s,n,2),f("x","z","y",1,-1,e,i,-t,s,n,3),f("x","y","z",1,-1,e,t,i,s,a,4),f("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(p,2));function f(S,g,d,_,y,M,w,E,v,b,N){let R=M/v,U=w/b,G=M/2,X=w/2,O=E/2,Z=v+1,ie=b+1,q=0,oe=0,te=new C;for(let B=0;B<ie;B++){let z=B*U-X;for(let ae=0;ae<Z;ae++){let ye=ae*R-G;te[S]=ye*_,te[g]=z*y,te[d]=O,h.push(te.x,te.y,te.z),te[S]=0,te[g]=0,te[d]=E>0?1:-1,c.push(te.x,te.y,te.z),p.push(ae/v),p.push(1-B/b),q+=1}}for(let B=0;B<b;B++)for(let z=0;z<v;z++){let ae=m+z+Z*B,ye=m+z+Z*(B+1),j=m+(z+1)+Z*(B+1),ce=m+(z+1)+Z*B;l.push(ae,ye,ce),l.push(ye,j,ce),oe+=6}o.addGroup(u,oe,N),u+=oe,m+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},$r=class r extends Pt{constructor(e=1,t=1,i=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));let n=[],o=[],l=[],h=[],c=t/2,p=Math.PI/2*e,m=t,u=2*p+m,f=i*2+a,S=s+1,g=new C,d=new C;for(let _=0;_<=f;_++){let y=0,M=0,w=0,E=0;if(_<=i){let N=_/i,R=N*Math.PI/2;M=-c-e*Math.cos(R),w=e*Math.sin(R),E=-e*Math.cos(R),y=N*p}else if(_<=i+a){let N=(_-i)/a;M=-c+N*t,w=e,E=0,y=p+N*m}else{let N=(_-i-a)/i,R=N*Math.PI/2;M=c+e*Math.sin(R),w=e*Math.cos(R),E=e*Math.sin(R),y=p+m+N*p}let v=Math.max(0,Math.min(1,y/u)),b=0;_===0?b=.5/s:_===f&&(b=-.5/s);for(let N=0;N<=s;N++){let R=N/s,U=R*Math.PI*2,G=Math.sin(U),X=Math.cos(U);d.x=-w*X,d.y=M,d.z=w*G,o.push(d.x,d.y,d.z),g.set(-w*X,E,w*G),g.normalize(),l.push(g.x,g.y,g.z),h.push(R+b,v)}if(_>0){let N=(_-1)*S;for(let R=0;R<s;R++){let U=N+R,G=N+R+1,X=_*S+R,O=_*S+R+1;n.push(U,G,X),n.push(G,O,X)}}}this.setIndex(n),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ko=class r extends Pt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let a=[],n=[],o=[],l=[],h=new C,c=new ue;n.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,m=3;p<=t;p++,m+=3){let u=i+p/t*s;h.x=e*Math.cos(u),h.y=e*Math.sin(u),n.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(n[m]/e+1)/2,c.y=(n[m+1]/e+1)/2,l.push(c.x,c.y)}for(let p=1;p<=t;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new Ke(n,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tr=class r extends Pt{constructor(e=1,t=1,i=1,s=32,a=1,n=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:n,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),a=Math.floor(a);let c=[],p=[],m=[],u=[],f=0,S=[],g=i/2,d=0;_(),n===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(m,3)),this.setAttribute("uv",new Ke(u,2));function _(){let M=new C,w=new C,E=0,v=(t-e)/i;for(let b=0;b<=a;b++){let N=[],R=b/a,U=R*(t-e)+e;for(let G=0;G<=s;G++){let X=G/s,O=X*l+o,Z=Math.sin(O),ie=Math.cos(O);w.x=U*Z,w.y=-R*i+g,w.z=U*ie,p.push(w.x,w.y,w.z),M.set(Z,v,ie).normalize(),m.push(M.x,M.y,M.z),u.push(X,1-R),N.push(f++)}S.push(N)}for(let b=0;b<s;b++)for(let N=0;N<a;N++){let R=S[N][b],U=S[N+1][b],G=S[N+1][b+1],X=S[N][b+1];(e>0||N!==0)&&(c.push(R,U,X),E+=3),(t>0||N!==a-1)&&(c.push(U,G,X),E+=3)}h.addGroup(d,E,0),d+=E}function y(M){let w=f,E=new ue,v=new C,b=0,N=M===!0?e:t,R=M===!0?1:-1;for(let G=1;G<=s;G++)p.push(0,g*R,0),m.push(0,R,0),u.push(.5,.5),f++;let U=f;for(let G=0;G<=s;G++){let X=G/s*l+o,O=Math.cos(X),Z=Math.sin(X);v.x=N*Z,v.y=g*R,v.z=N*O,p.push(v.x,v.y,v.z),m.push(0,R,0),E.x=O*.5+.5,E.y=Z*.5*R+.5,u.push(E.x,E.y),f++}for(let G=0;G<s;G++){let X=w+G,O=U+G;M===!0?c.push(O,O+1,X):c.push(O+1,O,X),b+=3}h.addGroup(d,b,M===!0?1:2),d+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jo=class r extends tr{constructor(e=1,t=1,i=32,s=1,a=!1,n=0,o=Math.PI*2){super(0,e,t,i,s,a,n,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:n,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qr=class r extends Pt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let a=[],n=[];o(s),h(i),c(),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(a.slice(),3)),this.setAttribute("uv",new Ke(n,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new C,M=new C,w=new C;for(let E=0;E<t.length;E+=3)u(t[E+0],y),u(t[E+1],M),u(t[E+2],w),l(y,M,w,_)}function l(_,y,M,w){let E=w+1,v=[];for(let b=0;b<=E;b++){v[b]=[];let N=_.clone().lerp(M,b/E),R=y.clone().lerp(M,b/E),U=E-b;for(let G=0;G<=U;G++)G===0&&b===E?v[b][G]=N:v[b][G]=N.clone().lerp(R,G/U)}for(let b=0;b<E;b++)for(let N=0;N<2*(E-b)-1;N++){let R=Math.floor(N/2);N%2===0?(m(v[b][R+1]),m(v[b+1][R]),m(v[b][R])):(m(v[b][R+1]),m(v[b+1][R+1]),m(v[b+1][R]))}}function h(_){let y=new C;for(let M=0;M<a.length;M+=3)y.x=a[M+0],y.y=a[M+1],y.z=a[M+2],y.normalize().multiplyScalar(_),a[M+0]=y.x,a[M+1]=y.y,a[M+2]=y.z}function c(){let _=new C;for(let y=0;y<a.length;y+=3){_.x=a[y+0],_.y=a[y+1],_.z=a[y+2];let M=g(_)/2/Math.PI+.5,w=d(_)/Math.PI+.5;n.push(M,1-w)}f(),p()}function p(){for(let _=0;_<n.length;_+=6){let y=n[_+0],M=n[_+2],w=n[_+4],E=Math.max(y,M,w),v=Math.min(y,M,w);E>.9&&v<.1&&(y<.2&&(n[_+0]+=1),M<.2&&(n[_+2]+=1),w<.2&&(n[_+4]+=1))}}function m(_){a.push(_.x,_.y,_.z)}function u(_,y){let M=_*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function f(){let _=new C,y=new C,M=new C,w=new C,E=new ue,v=new ue,b=new ue;for(let N=0,R=0;N<a.length;N+=9,R+=6){_.set(a[N+0],a[N+1],a[N+2]),y.set(a[N+3],a[N+4],a[N+5]),M.set(a[N+6],a[N+7],a[N+8]),E.set(n[R+0],n[R+1]),v.set(n[R+2],n[R+3]),b.set(n[R+4],n[R+5]),w.copy(_).add(y).add(M).divideScalar(3);let U=g(w);S(E,R+0,_,U),S(v,R+2,y,U),S(b,R+4,M,U)}}function S(_,y,M,w){w<0&&_.x===1&&(n[y]=_.x-1),M.x===0&&M.z===0&&(n[y]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},$o=class r extends Qr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],n=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,n,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},wo=new C,Ao=new C,hh=new C,Ro=new Cr,ca=class extends Pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Js*t),a=e.getIndex(),n=e.getAttribute("position"),o=a?a.count:n.count,l=[0,0,0],h=["a","b","c"],c=new Array(3),p=new Map,m=[];for(let u=0;u<o;u+=3){a?(l[0]=a.getX(u),l[1]=a.getX(u+1),l[2]=a.getX(u+2)):(l[0]=u,l[1]=u+1,l[2]=u+2);let{a:f,b:S,c:g}=Ro;if(f.fromBufferAttribute(n,l[0]),S.fromBufferAttribute(n,l[1]),g.fromBufferAttribute(n,l[2]),Ro.getNormal(hh),c[0]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,c[1]=`${Math.round(S.x*i)},${Math.round(S.y*i)},${Math.round(S.z*i)}`,c[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let d=0;d<3;d++){let _=(d+1)%3,y=c[d],M=c[_],w=Ro[h[d]],E=Ro[h[_]],v=`${y}_${M}`,b=`${M}_${y}`,N=p.get(b);N?(hh.dot(N.normal)<=s&&(m.push(w.x,w.y,w.z),m.push(E.x,E.y,E.z)),p.set(b,null)):p.has(v)||p.set(v,{index0:l[d],index1:l[_],normal:hh.clone()})}}for(let u of p.values())if(u){let{index0:f,index1:S}=u;wo.fromBufferAttribute(n,f),Ao.fromBufferAttribute(n,S),m.push(wo.x,wo.y,wo.z),m.push(Ao.x,Ao.y,Ao.z)}this.setAttribute("position",new Ke(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,a=i.length,n;t?n=t:n=e*i[a-1];let o=0,l=a-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-n,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===n)return s/(a-1);let c=i[s],p=i[s+1]-c,m=(n-c)/p;return(s+m)/(a-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),n=this.getPoint(s),o=t||(a.isVector2?new ue:new C);return o.copy(n).sub(a).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,s=[],a=[],n=[],o=new C,l=new nt;for(let u=0;u<=e;u++){let f=u/e;s[u]=this.getTangentAt(f,new C)}a[0]=new C,n[0]=new C;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),p<=h&&(h=p,i.set(0,1,0)),m<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),n[0].crossVectors(s[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),n[u]=n[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ht(s[u-1].dot(s[u]),-1,1));a[u].applyMatrix4(l.makeRotationAxis(o,f))}n[u].crossVectors(s[u],a[u])}if(t===!0){let u=Math.acos(ht(a[0].dot(a[e]),-1,1));u/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(u=-u);for(let f=1;f<=e;f++)a[f].applyMatrix4(l.makeRotationAxis(s[f],u*f)),n[f].crossVectors(s[f],a[f])}return{tangents:s,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ha=class extends Li{constructor(e=0,t=0,i=1,s=1,a=0,n=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ue){let i=t,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(n?a=0:a=s),this.aClockwise===!0&&!n&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=l-this.aX,u=h-this.aY;l=m*c-u*p+this.aX,h=m*p+u*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qo=class extends ha{constructor(e,t,i,s,a,n){super(e,t,i,i,s,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function tu(){let r=0,e=0,t=0,i=0;function s(a,n,o,l){r=a,e=o,t=-3*a+3*n-2*o-l,i=2*a-2*n+o+l}return{initCatmullRom:function(a,n,o,l,h){s(n,o,h*(o-a),h*(l-n))},initNonuniformCatmullRom:function(a,n,o,l,h,c,p){let m=(n-a)/h-(o-a)/(h+c)+(o-n)/c,u=(o-n)/c-(l-n)/(c+p)+(l-o)/p;m*=c,u*=c,s(n,o,m,u)},calc:function(a){let n=a*a,o=n*a;return r+e*a+t*n+i*o}}}var md=new C,fd=new C,uh=new tu,dh=new tu,ph=new tu,el=class extends Li{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,a=s.length,n=(a-(this.closed?0:1))*e,o=Math.floor(n),l=n-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%a]:(fd.subVectors(s[0],s[1]).add(s[0]),h=fd);let p=s[o%a],m=s[(o+1)%a];if(this.closed||o+2<a?c=s[(o+2)%a]:(md.subVectors(s[a-1],s[a-2]).add(s[a-1]),c=md),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(h.distanceToSquared(p),u),S=Math.pow(p.distanceToSquared(m),u),g=Math.pow(m.distanceToSquared(c),u);S<1e-4&&(S=1),f<1e-4&&(f=S),g<1e-4&&(g=S),uh.initNonuniformCatmullRom(h.x,p.x,m.x,c.x,f,S,g),dh.initNonuniformCatmullRom(h.y,p.y,m.y,c.y,f,S,g),ph.initNonuniformCatmullRom(h.z,p.z,m.z,c.z,f,S,g)}else this.curveType==="catmullrom"&&(uh.initCatmullRom(h.x,p.x,m.x,c.x,this.tension),dh.initCatmullRom(h.y,p.y,m.y,c.y,this.tension),ph.initCatmullRom(h.z,p.z,m.z,c.z,this.tension));return i.set(uh.calc(l),dh.calc(l),ph.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gd(r,e,t,i,s){let a=(i-e)*.5,n=(s-t)*.5,o=r*r,l=r*o;return(2*t-2*i+a+n)*l+(-3*t+3*i-2*a-n)*o+a*r+t}function bf(r,e){let t=1-r;return t*t*e}function Tf(r,e){return 2*(1-r)*r*e}function Ef(r,e){return r*r*e}function Wa(r,e,t,i){return bf(r,e)+Tf(r,t)+Ef(r,i)}function wf(r,e){let t=1-r;return t*t*t*e}function Af(r,e){let t=1-r;return 3*t*t*r*e}function Rf(r,e){return 3*(1-r)*r*r*e}function Cf(r,e){return r*r*r*e}function Xa(r,e,t,i,s){return wf(r,e)+Af(r,t)+Rf(r,i)+Cf(r,s)}var nn=class extends Li{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){let i=t,s=this.v0,a=this.v1,n=this.v2,o=this.v3;return i.set(Xa(e,s.x,a.x,n.x,o.x),Xa(e,s.y,a.y,n.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class extends Li{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,a=this.v1,n=this.v2,o=this.v3;return i.set(Xa(e,s.x,a.x,n.x,o.x),Xa(e,s.y,a.y,n.y,o.y),Xa(e,s.z,a.z,n.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},on=class extends Li{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends Li{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ln=class extends Li{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,s=this.v0,a=this.v1,n=this.v2;return i.set(Wa(e,s.x,a.x,n.x),Wa(e,s.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cn=class extends Li{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,a=this.v1,n=this.v2;return i.set(Wa(e,s.x,a.x,n.x),Wa(e,s.y,a.y,n.y),Wa(e,s.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hn=class extends Li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,s=this.points,a=(s.length-1)*e,n=Math.floor(a),o=a-n,l=s[n===0?n:n-1],h=s[n],c=s[n>s.length-2?s.length-1:n+1],p=s[n>s.length-3?s.length-1:n+2];return i.set(gd(o,l.x,h.x,c.x,p.x),gd(o,l.y,h.y,c.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:el,CubicBezierCurve:nn,CubicBezierCurve3:tl,EllipseCurve:ha,LineCurve:on,LineCurve3:il,QuadraticBezierCurve:ln,QuadraticBezierCurve3:cn,SplineCurve:hn}),sl=class extends Li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=i){let n=s[a]-i,o=this.curves[a],l=o.getLength(),h=l===0?0:1-n/l;return o.getPointAt(h,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,a=this.curves;s<a.length;s++){let n=a[s],o=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,l=n.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_s=class extends sl{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new on(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let a=new ln(this.currentPoint.clone(),new ue(e,t),new ue(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,a,n){let o=new nn(this.currentPoint.clone(),new ue(e,t),new ue(i,s),new ue(a,n));return this.curves.push(o),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new hn(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,a,n){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,a,n),this}absarc(e,t,i,s,a,n){return this.absellipse(e,t,i,i,s,a,n),this}ellipse(e,t,i,s,a,n,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,s,a,n,o,l),this}absellipse(e,t,i,s,a,n,o,l){let h=new ha(e,t,i,s,a,n,o,l);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},dr=class extends _s{constructor(e){super(e),this.uuid=As(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new _s().fromJSON(s))}return this}};function Pf(r,e,t=2){let i=e&&e.length,s=i?e[0]*t:r.length,a=Mp(r,0,s,t,!0),n=[];if(!a||a.next===a.prev)return n;let o,l,h;if(i&&(a=Uf(r,e,a,t)),r.length>80*t){o=r[0],l=r[1];let c=o,p=l;for(let m=t;m<s;m+=t){let u=r[m],f=r[m+1];u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>p&&(p=f)}h=Math.max(c-o,p-l),h=h!==0?32767/h:0}return un(a,n,t,o,l,h,0),n}function Mp(r,e,t,i,s){let a;if(s===jf(r,e,t,i)>0)for(let n=e;n<t;n+=i)a=vd(n/i|0,r[n],r[n+1],a);else for(let n=t-i;n>=e;n-=i)a=vd(n/i|0,r[n],r[n+1],a);return a&&ua(a,a.next)&&(pn(a),a=a.next),a}function ys(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(ua(t,t.next)||kt(t.prev,t,t.next)===0)){if(pn(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function un(r,e,t,i,s,a,n){if(!r)return;!n&&a&&Gf(r,i,s,a);let o=r;for(;r.prev!==r.next;){let l=r.prev,h=r.next;if(a?If(r,i,s,a):Lf(r)){e.push(l.i,r.i,h.i),pn(r),r=h.next,o=h.next;continue}if(r=h,r===o){n?n===1?(r=Df(ys(r),e),un(r,e,t,i,s,a,2)):n===2&&Nf(r,e,t,i,s,a):un(ys(r),e,t,i,s,a,1);break}}}function Lf(r){let e=r.prev,t=r,i=r.next;if(kt(e,t,i)>=0)return!1;let s=e.x,a=t.x,n=i.x,o=e.y,l=t.y,h=i.y,c=Math.min(s,a,n),p=Math.min(o,l,h),m=Math.max(s,a,n),u=Math.max(o,l,h),f=i.next;for(;f!==e;){if(f.x>=c&&f.x<=m&&f.y>=p&&f.y<=u&&ka(s,o,a,l,n,h,f.x,f.y)&&kt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function If(r,e,t,i){let s=r.prev,a=r,n=r.next;if(kt(s,a,n)>=0)return!1;let o=s.x,l=a.x,h=n.x,c=s.y,p=a.y,m=n.y,u=Math.min(o,l,h),f=Math.min(c,p,m),S=Math.max(o,l,h),g=Math.max(c,p,m),d=xh(u,f,e,t,i),_=xh(S,g,e,t,i),y=r.prevZ,M=r.nextZ;for(;y&&y.z>=d&&M&&M.z<=_;){if(y.x>=u&&y.x<=S&&y.y>=f&&y.y<=g&&y!==s&&y!==n&&ka(o,c,l,p,h,m,y.x,y.y)&&kt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=u&&M.x<=S&&M.y>=f&&M.y<=g&&M!==s&&M!==n&&ka(o,c,l,p,h,m,M.x,M.y)&&kt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=d;){if(y.x>=u&&y.x<=S&&y.y>=f&&y.y<=g&&y!==s&&y!==n&&ka(o,c,l,p,h,m,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=u&&M.x<=S&&M.y>=f&&M.y<=g&&M!==s&&M!==n&&ka(o,c,l,p,h,m,M.x,M.y)&&kt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Df(r,e){let t=r;do{let i=t.prev,s=t.next.next;!ua(i,s)&&bp(i,t,t.next,s)&&dn(i,s)&&dn(s,i)&&(e.push(i.i,t.i,s.i),pn(t),pn(t.next),t=r=s),t=t.next}while(t!==r);return ys(t)}function Nf(r,e,t,i,s,a){let n=r;do{let o=n.next.next;for(;o!==n.prev;){if(n.i!==o.i&&Vf(n,o)){let l=Tp(n,o);n=ys(n,n.next),l=ys(l,l.next),un(n,e,t,i,s,a,0),un(l,e,t,i,s,a,0);return}o=o.next}n=n.next}while(n!==r)}function Uf(r,e,t,i){let s=[];for(let a=0,n=e.length;a<n;a++){let o=e[a]*i,l=a<n-1?e[a+1]*i:r.length,h=Mp(r,o,l,i,!1);h===h.next&&(h.steiner=!0),s.push(kf(h))}s.sort(Of);for(let a=0;a<s.length;a++)t=Ff(s[a],t);return t}function Of(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Ff(r,e){let t=Bf(r,e);if(!t)return e;let i=Tp(t,r);return ys(i,i.next),ys(t,t.next)}function Bf(r,e){let t=e,i=r.x,s=r.y,a=-1/0,n;if(ua(r,t))return t;do{if(ua(r,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>a&&(a=p,n=t.x<t.next.x?t:t.next,p===i))return n}t=t.next}while(t!==e);if(!n)return null;let o=n,l=n.x,h=n.y,c=1/0;t=n;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Sp(s<h?i:a,s,l,h,s<h?a:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);dn(t,r)&&(p<c||p===c&&(t.x>n.x||t.x===n.x&&zf(n,t)))&&(n=t,c=p)}t=t.next}while(t!==o);return n}function zf(r,e){return kt(r.prev,r,e.prev)<0&&kt(e.next,r,r.next)<0}function Gf(r,e,t,i){let s=r;do s.z===0&&(s.z=xh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==r);s.prevZ.nextZ=null,s.prevZ=null,Hf(s)}function Hf(r){let e,t=1;do{let i=r,s;r=null;let a=null;for(e=0;i;){e++;let n=i,o=0;for(let h=0;h<t&&(o++,n=n.nextZ,!!n);h++);let l=t;for(;o>0||l>0&&n;)o!==0&&(l===0||!n||i.z<=n.z)?(s=i,i=i.nextZ,o--):(s=n,n=n.nextZ,l--),a?a.nextZ=s:r=s,s.prevZ=a,a=s;i=n}a.nextZ=null,t*=2}while(e>1);return r}function xh(r,e,t,i,s){return r=(r-t)*s|0,e=(e-i)*s|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function kf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Sp(r,e,t,i,s,a,n,o){return(s-n)*(e-o)>=(r-n)*(a-o)&&(r-n)*(i-o)>=(t-n)*(e-o)&&(t-n)*(a-o)>=(s-n)*(i-o)}function ka(r,e,t,i,s,a,n,o){return!(r===n&&e===o)&&Sp(r,e,t,i,s,a,n,o)}function Vf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Wf(r,e)&&(dn(r,e)&&dn(e,r)&&Xf(r,e)&&(kt(r.prev,r,e.prev)||kt(r,e.prev,e))||ua(r,e)&&kt(r.prev,r,r.next)>0&&kt(e.prev,e,e.next)>0)}function kt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ua(r,e){return r.x===e.x&&r.y===e.y}function bp(r,e,t,i){let s=Po(kt(r,e,t)),a=Po(kt(r,e,i)),n=Po(kt(t,i,r)),o=Po(kt(t,i,e));return!!(s!==a&&n!==o||s===0&&Co(r,t,e)||a===0&&Co(r,i,e)||n===0&&Co(t,r,i)||o===0&&Co(t,e,i))}function Co(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Po(r){return r>0?1:r<0?-1:0}function Wf(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&bp(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function dn(r,e){return kt(r.prev,r,r.next)<0?kt(r,e,r.next)>=0&&kt(r,r.prev,e)>=0:kt(r,e,r.prev)<0||kt(r,r.next,e)<0}function Xf(r,e){let t=r,i=!1,s=(r.x+e.x)/2,a=(r.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function Tp(r,e){let t=Mh(r.i,r.x,r.y),i=Mh(e.i,e.x,e.y),s=r.next,a=e.prev;return r.next=e,e.prev=r,t.next=s,s.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function vd(r,e,t,i){let s=Mh(r,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function pn(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Mh(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jf(r,e,t,i){let s=0;for(let a=e,n=t-i;a<t;a+=i)s+=(r[n]-r[a])*(r[a+1]+r[n+1]),n=a;return s}var Sh=class{static triangulate(e,t,i=2){return Pf(e,t,i)}},hr=class r{static area(e){let t=e.length,i=0;for(let s=t-1,a=0;a<t;s=a++)i+=e[s].x*e[a].y-e[a].x*e[s].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],s=[],a=[];_d(e),yd(i,e);let n=e.length;t.forEach(_d);for(let l=0;l<t.length;l++)s.push(n),n+=t[l].length,yd(i,t[l]);let o=Sh.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function _d(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function yd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var xs=class r extends Pt{constructor(e=new dr([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],a=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];n(h)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(a,2)),this.computeVertexNormals();function n(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:u-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:qf,y,M=!1,w,E,v,b;if(d){y=d.getSpacedPoints(c),M=!0,m=!1;let he=d.isCatmullRomCurve3?d.closed:!1;w=d.computeFrenetFrames(c,he),E=new C,v=new C,b=new C}m||(g=0,u=0,f=0,S=0);let N=o.extractPoints(h),R=N.shape,U=N.holes;if(!hr.isClockWise(R)){R=R.reverse();for(let he=0,ge=U.length;he<ge;he++){let fe=U[he];hr.isClockWise(fe)&&(U[he]=fe.reverse())}}function G(he){let ge=10000000000000001e-36,fe=he[0];for(let Ae=1;Ae<=he.length;Ae++){let we=Ae%he.length,Be=he[we],Xe=Be.x-fe.x,Ye=Be.y-fe.y,st=Xe*Xe+Ye*Ye,at=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(fe.x),Math.abs(fe.y)),ft=ge*at*at;if(st<=ft){he.splice(we,1),Ae--;continue}fe=Be}}G(R),U.forEach(G);let X=U.length,O=R;for(let he=0;he<X;he++){let ge=U[he];R=R.concat(ge)}function Z(he,ge,fe){return ge||it("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(ge,fe)}let ie=R.length;function q(he,ge,fe){let Ae,we,Be,Xe=he.x-ge.x,Ye=he.y-ge.y,st=fe.x-he.x,at=fe.y-he.y,ft=Xe*Xe+Ye*Ye,H=Xe*at-Ye*st;if(Math.abs(H)>Number.EPSILON){let yt=Math.sqrt(ft),bt=Math.sqrt(st*st+at*at),Mt=ge.x-Ye/yt,J=ge.y+Xe/yt,Se=fe.x-at/bt,me=fe.y+st/bt,de=((Se-Mt)*at-(me-J)*st)/(Xe*at-Ye*st);Ae=Mt+Xe*de-he.x,we=J+Ye*de-he.y;let P=Ae*Ae+we*we;if(P<=2)return new ue(Ae,we);Be=Math.sqrt(P/2)}else{let yt=!1;Xe>Number.EPSILON?st>Number.EPSILON&&(yt=!0):Xe<-Number.EPSILON?st<-Number.EPSILON&&(yt=!0):Math.sign(Ye)===Math.sign(at)&&(yt=!0),yt?(Ae=-Ye,we=Xe,Be=Math.sqrt(ft)):(Ae=Xe,we=Ye,Be=Math.sqrt(ft/2))}return new ue(Ae/Be,we/Be)}let oe=[];for(let he=0,ge=O.length,fe=ge-1,Ae=he+1;he<ge;he++,fe++,Ae++)fe===ge&&(fe=0),Ae===ge&&(Ae=0),oe[he]=q(O[he],O[fe],O[Ae]);let te=[],B,z=oe.concat();for(let he=0,ge=X;he<ge;he++){let fe=U[he];B=[];for(let Ae=0,we=fe.length,Be=we-1,Xe=Ae+1;Ae<we;Ae++,Be++,Xe++)Be===we&&(Be=0),Xe===we&&(Xe=0),B[Ae]=q(fe[Ae],fe[Be],fe[Xe]);te.push(B),z=z.concat(B)}let ae;if(g===0)ae=hr.triangulateShape(O,U);else{let he=[],ge=[];for(let fe=0;fe<g;fe++){let Ae=fe/g,we=u*Math.cos(Ae*Math.PI/2),Be=f*Math.sin(Ae*Math.PI/2)+S;for(let Xe=0,Ye=O.length;Xe<Ye;Xe++){let st=Z(O[Xe],oe[Xe],Be);ve(st.x,st.y,-we),Ae===0&&he.push(st)}for(let Xe=0,Ye=X;Xe<Ye;Xe++){let st=U[Xe];B=te[Xe];let at=[];for(let ft=0,H=st.length;ft<H;ft++){let yt=Z(st[ft],B[ft],Be);ve(yt.x,yt.y,-we),Ae===0&&at.push(yt)}Ae===0&&ge.push(at)}}ae=hr.triangulateShape(he,ge)}let ye=ae.length,j=f+S;for(let he=0;he<ie;he++){let ge=m?Z(R[he],z[he],j):R[he];M?(v.copy(w.normals[0]).multiplyScalar(ge.x),E.copy(w.binormals[0]).multiplyScalar(ge.y),b.copy(y[0]).add(v).add(E),ve(b.x,b.y,b.z)):ve(ge.x,ge.y,0)}for(let he=1;he<=c;he++)for(let ge=0;ge<ie;ge++){let fe=m?Z(R[ge],z[ge],j):R[ge];M?(v.copy(w.normals[he]).multiplyScalar(fe.x),E.copy(w.binormals[he]).multiplyScalar(fe.y),b.copy(y[he]).add(v).add(E),ve(b.x,b.y,b.z)):ve(fe.x,fe.y,p/c*he)}for(let he=g-1;he>=0;he--){let ge=he/g,fe=u*Math.cos(ge*Math.PI/2),Ae=f*Math.sin(ge*Math.PI/2)+S;for(let we=0,Be=O.length;we<Be;we++){let Xe=Z(O[we],oe[we],Ae);ve(Xe.x,Xe.y,p+fe)}for(let we=0,Be=U.length;we<Be;we++){let Xe=U[we];B=te[we];for(let Ye=0,st=Xe.length;Ye<st;Ye++){let at=Z(Xe[Ye],B[Ye],Ae);M?ve(at.x,at.y+y[c-1].y,y[c-1].x+fe):ve(at.x,at.y,p+fe)}}}ce(),Te();function ce(){let he=s.length/3;if(m){let ge=0,fe=ie*ge;for(let Ae=0;Ae<ye;Ae++){let we=ae[Ae];Ne(we[2]+fe,we[1]+fe,we[0]+fe)}ge=c+g*2,fe=ie*ge;for(let Ae=0;Ae<ye;Ae++){let we=ae[Ae];Ne(we[0]+fe,we[1]+fe,we[2]+fe)}}else{for(let ge=0;ge<ye;ge++){let fe=ae[ge];Ne(fe[2],fe[1],fe[0])}for(let ge=0;ge<ye;ge++){let fe=ae[ge];Ne(fe[0]+ie*c,fe[1]+ie*c,fe[2]+ie*c)}}i.addGroup(he,s.length/3-he,0)}function Te(){let he=s.length/3,ge=0;Ee(O,ge),ge+=O.length;for(let fe=0,Ae=U.length;fe<Ae;fe++){let we=U[fe];Ee(we,ge),ge+=we.length}i.addGroup(he,s.length/3-he,1)}function Ee(he,ge){let fe=he.length;for(;--fe>=0;){let Ae=fe,we=fe-1;we<0&&(we=he.length-1);for(let Be=0,Xe=c+g*2;Be<Xe;Be++){let Ye=ie*Be,st=ie*(Be+1),at=ge+Ae+Ye,ft=ge+we+Ye,H=ge+we+st,yt=ge+Ae+st;rt(at,ft,H,yt)}}}function ve(he,ge,fe){l.push(he),l.push(ge),l.push(fe)}function Ne(he,ge,fe){Ue(he),Ue(ge),Ue(fe);let Ae=s.length/3,we=_.generateTopUV(i,s,Ae-3,Ae-2,Ae-1);Oe(we[0]),Oe(we[1]),Oe(we[2])}function rt(he,ge,fe,Ae){Ue(he),Ue(ge),Ue(Ae),Ue(ge),Ue(fe),Ue(Ae);let we=s.length/3,Be=_.generateSideWallUV(i,s,we-6,we-3,we-2,we-1);Oe(Be[0]),Oe(Be[1]),Oe(Be[3]),Oe(Be[1]),Oe(Be[2]),Oe(Be[3])}function Ue(he){s.push(l[he*3+0]),s.push(l[he*3+1]),s.push(l[he*3+2])}function Oe(he){a.push(he.x),a.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Yf(t,i,e)}static fromJSON(e,t){let i=[];for(let a=0,n=e.shapes.length;a<n;a++){let o=t[e.shapes[a]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rl[s.type]().fromJSON(s)),new r(i,e.options)}},qf={generateTopUV:function(r,e,t,i,s){let a=e[t*3],n=e[t*3+1],o=e[i*3],l=e[i*3+1],h=e[s*3],c=e[s*3+1];return[new ue(a,n),new ue(o,l),new ue(h,c)]},generateSideWallUV:function(r,e,t,i,s,a){let n=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[i*3],c=e[i*3+1],p=e[i*3+2],m=e[s*3],u=e[s*3+1],f=e[s*3+2],S=e[a*3],g=e[a*3+1],d=e[a*3+2];return Math.abs(o-c)<Math.abs(n-h)?[new ue(n,1-l),new ue(h,1-p),new ue(m,1-f),new ue(S,1-d)]:[new ue(o,1-l),new ue(c,1-p),new ue(u,1-f),new ue(g,1-d)]}};function Yf(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,s=r.length;i<s;i++){let a=r[i];t.shapes.push(a.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var es=class r extends Qr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},al=class r extends Pt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);let a=[],n=[],o=[],l=[],h=[],c=1/t,p=new C,m=new ue,u=new C,f=new C,S=new C,g=0,d=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,u.x=d*1,u.y=-g,u.z=d*0,S.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:g=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,u.x=d*1,u.y=-g,u.z=d*0,f.copy(u),u.x+=S.x,u.y+=S.y,u.z+=S.z,u.normalize(),l.push(u.x,u.y,u.z),S.copy(f)}for(let _=0;_<=t;_++){let y=i+_*c*s,M=Math.sin(y),w=Math.cos(y);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*M,p.y=e[E].y,p.z=e[E].x*w,n.push(p.x,p.y,p.z),m.x=_/t,m.y=E/(e.length-1),o.push(m.x,m.y);let v=l[3*E+0]*M,b=l[3*E+1],N=l[3*E+0]*w;h.push(v,b,N)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let M=y+_*e.length,w=M,E=M+e.length,v=M+e.length+1,b=M+1;a.push(w,E,b),a.push(v,b,E)}this.setIndex(a),this.setAttribute("position",new Ke(n,3)),this.setAttribute("uv",new Ke(o,2)),this.setAttribute("normal",new Ke(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},nl=class r extends Qr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ir=class r extends Pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,n=t/2,o=Math.floor(i),l=Math.floor(s),h=o+1,c=l+1,p=e/o,m=t/l,u=[],f=[],S=[],g=[];for(let d=0;d<c;d++){let _=d*m-n;for(let y=0;y<h;y++){let M=y*p-a;f.push(M,-_,0),S.push(0,0,1),g.push(y/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<o;_++){let y=_+h*d,M=_+h*(d+1),w=_+1+h*(d+1),E=_+1+h*d;u.push(y,M,E),u.push(M,w,E)}this.setIndex(u),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(S,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},da=class r extends Pt{constructor(e=.5,t=1,i=32,s=1,a=0,n=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:n},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],h=[],c=[],p=e,m=(t-e)/s,u=new C,f=new ue;for(let S=0;S<=s;S++){for(let g=0;g<=i;g++){let d=a+g/i*n;u.x=p*Math.cos(d),u.y=p*Math.sin(d),l.push(u.x,u.y,u.z),h.push(0,0,1),f.x=(u.x/t+1)/2,f.y=(u.y/t+1)/2,c.push(f.x,f.y)}p+=m}for(let S=0;S<s;S++){let g=S*(i+1);for(let d=0;d<i;d++){let _=d+g,y=_,M=_+i+1,w=_+i+2,E=_+1;o.push(y,M,E),o.push(M,w,E)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},pa=class r extends Pt{constructor(e=new dr([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],a=[],n=[],o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let c=0;c<e.length;c++)h(e[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(n,2));function h(c){let p=s.length/3,m=c.extractPoints(t),u=m.shape,f=m.holes;hr.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,d=f.length;g<d;g++){let _=f[g];hr.isClockWise(_)===!0&&(f[g]=_.reverse())}let S=hr.triangulateShape(u,f);for(let g=0,d=f.length;g<d;g++){let _=f[g];u=u.concat(_)}for(let g=0,d=u.length;g<d;g++){let _=u[g];s.push(_.x,_.y,0),a.push(0,0,1),n.push(_.x,_.y)}for(let g=0,d=S.length;g<d;g++){let _=S[g],y=_[0]+p,M=_[1]+p,w=_[2]+p;i.push(y,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Zf(t,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let n=t[e.shapes[s]];i.push(n)}return new r(i,e.curveSegments)}};function Zf(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,i=r.length;t<i;t++){let s=r[t];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e}var ts=class r extends Pt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,n=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:n,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(n+o,Math.PI),h=0,c=[],p=new C,m=new C,u=[],f=[],S=[],g=[];for(let d=0;d<=i;d++){let _=[],y=d/i,M=n+y*o,w=e*Math.cos(M),E=Math.sqrt(e*e-w*w),v=0;d===0&&n===0?v=.5/t:d===i&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let N=b/t,R=s+N*a;p.x=-E*Math.cos(R),p.y=w,p.z=E*Math.sin(R),f.push(p.x,p.y,p.z),m.copy(p).normalize(),S.push(m.x,m.y,m.z),g.push(N+v,1-y),_.push(h++)}c.push(_)}for(let d=0;d<i;d++)for(let _=0;_<t;_++){let y=c[d][_+1],M=c[d][_],w=c[d+1][_],E=c[d+1][_+1];(d!==0||n>0)&&u.push(y,M,E),(d!==i-1||l<Math.PI)&&u.push(M,w,E)}this.setIndex(u),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(S,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ol=class r extends Qr{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ll=class r extends Pt{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,n=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:n,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],h=[],c=[],p=[],m=new C,u=new C,f=new C;for(let S=0;S<=i;S++){let g=n+S/i*o;for(let d=0;d<=s;d++){let _=d/s*a;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),h.push(u.x,u.y,u.z),m.x=e*Math.cos(_),m.y=e*Math.sin(_),f.subVectors(u,m).normalize(),c.push(f.x,f.y,f.z),p.push(d/s),p.push(S/i)}}for(let S=1;S<=i;S++)for(let g=1;g<=s;g++){let d=(s+1)*S+g-1,_=(s+1)*(S-1)+g-1,y=(s+1)*(S-1)+g,M=(s+1)*S+g;l.push(d,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},cl=class r extends Pt{constructor(e=1,t=.4,i=64,s=8,a=2,n=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:s,p:a,q:n},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],h=[],c=[],p=new C,m=new C,u=new C,f=new C,S=new C,g=new C,d=new C;for(let y=0;y<=i;++y){let M=y/i*a*Math.PI*2;_(M,a,n,e,u),_(M+.01,a,n,e,f),g.subVectors(f,u),d.addVectors(f,u),S.crossVectors(g,d),d.crossVectors(S,g),S.normalize(),d.normalize();for(let w=0;w<=s;++w){let E=w/s*Math.PI*2,v=-t*Math.cos(E),b=t*Math.sin(E);p.x=u.x+(v*d.x+b*S.x),p.y=u.y+(v*d.y+b*S.y),p.z=u.z+(v*d.z+b*S.z),l.push(p.x,p.y,p.z),m.subVectors(p,u).normalize(),h.push(m.x,m.y,m.z),c.push(y/i),c.push(w/s)}}for(let y=1;y<=i;y++)for(let M=1;M<=s;M++){let w=(s+1)*(y-1)+(M-1),E=(s+1)*y+(M-1),v=(s+1)*y+M,b=(s+1)*(y-1)+M;o.push(w,E,b),o.push(E,v,b)}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(c,2));function _(y,M,w,E,v){let b=Math.cos(y),N=Math.sin(y),R=w/M*y,U=Math.cos(R);v.x=E*(2+U)*.5*b,v.y=E*(2+U)*N*.5,v.z=E*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},hl=class r extends Pt{constructor(e=new cn(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:a};let n=e.computeFrenetFrames(t,a);this.tangents=n.tangents,this.normals=n.normals,this.binormals=n.binormals;let o=new C,l=new C,h=new ue,c=new C,p=[],m=[],u=[],f=[];S(),this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(m,3)),this.setAttribute("uv",new Ke(u,2));function S(){for(let y=0;y<t;y++)g(y);g(a===!1?t:0),_(),d()}function g(y){c=e.getPointAt(y/t,c);let M=n.normals[y],w=n.binormals[y];for(let E=0;E<=s;E++){let v=E/s*Math.PI*2,b=Math.sin(v),N=-Math.cos(v);l.x=N*M.x+b*w.x,l.y=N*M.y+b*w.y,l.z=N*M.z+b*w.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,p.push(o.x,o.y,o.z)}}function d(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){let w=(s+1)*(y-1)+(M-1),E=(s+1)*y+(M-1),v=(s+1)*y+M,b=(s+1)*(y-1)+M;f.push(w,E,b),f.push(E,v,b)}}function _(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)h.x=y/t,h.y=M/s,u.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new rl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ul=class extends Pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new C,a=new C;if(e.index!==null){let n=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let h=0,c=l.length;h<c;++h){let p=l[h],m=p.start,u=p.count;for(let f=m,S=m+u;f<S;f+=3)for(let g=0;g<3;g++){let d=o.getX(f+g),_=o.getX(f+(g+1)%3);s.fromBufferAttribute(n,d),a.fromBufferAttribute(n,_),xd(s,a,i)===!0&&(t.push(s.x,s.y,s.z),t.push(a.x,a.y,a.z))}}}else{let n=e.attributes.position;for(let o=0,l=n.count/3;o<l;o++)for(let h=0;h<3;h++){let c=3*o+h,p=3*o+(h+1)%3;s.fromBufferAttribute(n,c),a.fromBufferAttribute(n,p),xd(s,a,i)===!0&&(t.push(s.x,s.y,s.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ke(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function xd(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var EM=Object.freeze({__proto__:null,BoxGeometry:er,CapsuleGeometry:$r,CircleGeometry:Ko,ConeGeometry:Jo,CylinderGeometry:tr,DodecahedronGeometry:$o,EdgesGeometry:ca,ExtrudeGeometry:xs,IcosahedronGeometry:es,LatheGeometry:al,OctahedronGeometry:nl,PlaneGeometry:ir,PolyhedronGeometry:Qr,RingGeometry:da,ShapeGeometry:pa,SphereGeometry:ts,TetrahedronGeometry:ol,TorusGeometry:ll,TorusKnotGeometry:cl,TubeGeometry:hl,WireframeGeometry:ul}),mn=class extends $i{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ve(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Rs(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let s=r[t][i];if(Md(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Md(s[0])){let a=[];for(let n=0,o=s.length;n<o;n++)a[n]=s[n].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function mi(r){let e={};for(let t=0;t<r.length;t++){let i=Rs(r[t]);for(let s in i)e[s]=i[s]}return e}function Md(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Kf(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function iu(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var mc={clone:Rs,merge:mi},Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hi=class extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dl=class extends Hi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ai=class extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=In,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends ai{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gn=class extends $i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=In,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=wl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pl=class extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ml=class extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ys(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Lo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var is=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}n=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let o=i+n>>>1;e<t[o]?n=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let n=0;n!==s;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends is{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,n=e+1,o=s[a],l=s[n];if(o===void 0)switch(this.getSettings_().endingStart){case vh:a=e,o=2*t-i;break;case _h:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:n=e,l=2*i-t;break;case _h:n=1,l=i+s[1]-s[0];break;default:n=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(e,t,i,s){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,u=this._weightNext,f=(i-t)/(s-t),S=f*f,g=S*f,d=-m*g+2*m*S-m*f,_=(1+m)*g+(-1.5-2*m)*S+(-.5+m)*f+1,y=(-1-u)*g+(1.5+u)*S+.5*f,M=u*g-u*S;for(let w=0;w!==o;++w)a[w]=d*n[c+w]+_*n[h+w]+y*n[l+w]+M*n[p+w];return a}},gl=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(i-t)/(s-t),p=1-c;for(let m=0;m!==o;++m)a[m]=n[h+m]*p+n[l+m]*c;return a}},vl=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_l=class extends is{interpolate_(e,t,i,s){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this.inTangents,p=this.outTangents;if(!c||!p){let f=(i-t)/(s-t),S=1-f;for(let g=0;g!==o;++g)a[g]=n[h+g]*S+n[l+g]*f;return a}let m=o*2,u=e-1;for(let f=0;f!==o;++f){let S=n[h+f],g=n[l+f],d=u*m+f*2,_=p[d],y=p[d+1],M=e*m+f*2,w=c[M],E=c[M+1],v=eg(i,t,_,w,s);a[f]=Ep(v,S,y,E,g)}return a}};function Ep(r,e,t,i,s){let a=1-r;return a*a*a*e+3*a*a*r*t+3*a*r*r*i+r*r*r*s}function Qf(r,e,t,i,s){let a=1-r;return 3*a*a*(t-e)+6*a*r*(i-t)+3*r*r*(s-i)}function eg(r,e,t,i,s){let a=(r-e)/(s-e);for(let n=0;n<8;n++){let o=Ep(a,e,t,i,s)-r;if(Math.abs(o)<1e-10)break;let l=Qf(a,e,t,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Pi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Lo(e.settings)&&(i.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ja:t=this.InterpolantFactoryMethodDiscrete;break;case Wo:t=this.InterpolantFactoryMethodLinear;break;case No:t=this.InterpolantFactoryMethodSmooth;break;case fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return No;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Lo(this.settings)&&(Sd(this.settings.inTangents,e),Sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Lo(this.settings)&&(bd(this.settings.inTangents,e),bd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,n=s-1;for(;a!==s&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==s){a>=n&&(n=Math.max(n,1),a=n-1);let o=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*o,n*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(n!==null&&n>l){it("KeyframeTrack: Out of order keys.",this,o,l,n),e=!1;break}n=l}if(s!==void 0&&Gm(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){it("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===No,a=e.length-1,n=1;for(let o=1;o<a;++o){let l=!1,h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(s)l=!0;else{let p=o*i,m=p-i,u=p+i;for(let f=0;f!==i;++f){let S=t[p+f];if(S!==t[m+f]||S!==t[u+f]){l=!0;break}}}if(l){if(o!==n){e[n]=e[o];let p=o*i,m=n*i;for(let u=0;u!==i;++u)t[m+u]=t[p+u]}++n}}if(a>0){e[n]=e[a];for(let o=a*i,l=n*i,h=0;h!==i;++h)t[l+h]=t[o+h];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sd(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function bd(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}Pi.prototype.ValueTypeName="",Pi.prototype.TimeBufferType=Float32Array,Pi.prototype.ValueBufferType=Float32Array,Pi.prototype.DefaultInterpolation=Wo;var Yr=class extends Pi{constructor(e,t,i){super(e,t,i)}};Yr.prototype.ValueTypeName="bool",Yr.prototype.ValueBufferType=Array,Yr.prototype.DefaultInterpolation=ja,Yr.prototype.InterpolantFactoryMethodLinear=void 0,Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Pi{constructor(e,t,i,s){super(e,t,i,s)}};yl.prototype.ValueTypeName="color";var xl=class extends Pi{constructor(e,t,i,s){super(e,t,i,s)}};xl.prototype.ValueTypeName="number";var Ml=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),h=e*o;for(let c=h+o;h!==c;h+=4)li.slerpFlat(a,0,n,h-o,n,h,l);return a}},vn=class extends Pi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};vn.prototype.ValueTypeName="quaternion",vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends Pi{constructor(e,t,i){super(e,t,i)}};Zr.prototype.ValueTypeName="string",Zr.prototype.ValueBufferType=Array,Zr.prototype.DefaultInterpolation=ja,Zr.prototype.InterpolantFactoryMethodLinear=void 0,Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Pi{constructor(e,t,i,s){super(e,t,i,s)}};Sl.prototype.ValueTypeName="vector";var bl=class{constructor(e,t,i){let s=this,a=!1,n=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,a===!1&&s.onStart!==void 0&&s.onStart(c,n,o),a=!0},this.itemEnd=function(c){n++,s.onProgress!==void 0&&s.onProgress(c,n,o),n===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,p){return h.push(c,p),this},this.removeHandler=function(c){let p=h.indexOf(c);return p!==-1&&h.splice(p,2),this},this.getHandler=function(c){for(let p=0,m=h.length;p<m;p+=2){let u=h[p],f=h[p+1];if(u.global&&(u.lastIndex=0),u.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wp=new bl,Tl=class{constructor(e){this.manager=e!==void 0?e:wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_n=class extends ma{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mh=new nt,Td=new C,Ed=new C,yn=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Td.setFromMatrixPosition(e.matrixWorld),t.position.copy(Td),Ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ed),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(mh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,h=s?s.y/a.y:0;e.coordinateSystem===ea||e.reversedDepth?t.set(.5*n,0,0,.5*n+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Io=new C,Do=new li,cr=new C,fa=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Io,Do,cr),cr.x===1&&cr.y===1&&cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Do,cr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Io,Do,cr),cr.x===1&&cr.y===1&&cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Do,cr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qr=new C,wd=new ue,Ad=new ue,ui=class extends fa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qr.x,qr.y).multiplyScalar(-e/qr.z),qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qr.x,qr.y).multiplyScalar(-e/qr.z)}getViewSize(e,t){return this.getViewBounds(e,wd,Ad),t.subVectors(Ad,wd)}setViewOffset(e,t,i,s,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Js*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,n=this.view;if(this.view!==null&&this.view.enabled){let l=n.fullWidth,h=n.fullHeight;a+=n.offsetX*s/l,t-=n.offsetY*i/h,s*=n.width/l,i*=n.height/h}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var bh=class extends yn{constructor(){super(new ui(90,1,.5,500)),this.isPointLightShadow=!0}},Ms=class extends ma{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xn=class extends fa{constructor(e=-1,t=1,i=1,s=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,n=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,n=a+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Th=class extends yn{constructor(){super(new xn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mn=class extends ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Th}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var wM=new nt,AM=new nt,RM=new nt;var Zs=-90,Ks=1,ga=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ui(Zs,Ks,e,t);s.layers=this.layers,this.add(s);let a=new ui(Zs,Ks,e,t);a.layers=this.layers,this.add(a);let n=new ui(Zs,Ks,e,t);n.layers=this.layers,this.add(n);let o=new ui(Zs,Ks,e,t);o.layers=this.layers,this.add(o);let l=new ui(Zs,Ks,e,t);l.layers=this.layers,this.add(l);let h=new ui(Zs,Ks,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,n,o,l]=t;for(let h of t)this.remove(h);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,o,l,h,c]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(p,m,u),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},El=class extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var CM=new C,PM=new li,LM=new C,IM=new C,DM=new C;var NM=new C,UM=new li,OM=new C,FM=new C;var ru="\\[\\]\\.:\\/",tg=new RegExp("["+ru+"]","g"),su="[^"+ru+"]",ig="[^"+ru.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",su),sg=/(WCOD+)?/.source.replace("WCOD",ig),ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),og=new RegExp("^"+rg+sg+ag+ng+"$"),lg=["material","materials","bones","map"],Eh=class{constructor(e,t,i){let s=i||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},zt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tg,"")}static parseTrackName(e){let t=og.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);lg.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let n=0;n<a.length;n++){let o=a[n];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let n=e[s];if(n===void 0){let h=t.nodeName;it("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=a}else n.fromArray!==void 0&&n.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(l=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Eh,zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray],zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var Rd=new nt,Sn=class{constructor(e,t,i=0,s=1/0){this.ray=new ur(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new aa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rd),this}intersectObject(e,t=!0,i=[]){return wh(e,this,i,t),i.sort(Cd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)wh(e[s],this,i,t);return i.sort(Cd),i}};function Cd(r,e){return r.distance-e.distance}function wh(r,e,t,i){let s=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let a=r.children;for(let n=0,o=a.length;n<o;n++)wh(a[n],e,t,!0)}}var Ei=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ht(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(ht(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var cg=class{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};cg.prototype.isMatrix2=!0;var GM=new ue;var HM=new C,kM=new C,VM=new C,WM=new C,XM=new C,jM=new C,qM=new C;var YM=new C;var ZM=new C,KM=new nt,JM=new nt;var $M=new C,QM=new Ve,e1=new Ve;var t1=new C,i1=new C,r1=new C;var s1=new C,a1=new fa;var n1=new di;var o1=new C;var bn=class extends Ji{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function au(r,e,t,i){let s=hg(i);switch(t){case Wh:return r*e;case Dl:return r*e/s.components*s.byteLength;case Nl:return r*e/s.components*s.byteLength;case rs:return r*e*2/s.components*s.byteLength;case Ul:return r*e*2/s.components*s.byteLength;case Xh:return r*e*3/s.components*s.byteLength;case Di:return r*e*4/s.components*s.byteLength;case Ol:return r*e*4/s.components*s.byteLength;case wn:case An:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Rn:case Cn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Bl:case Gl:return Math.max(r,16)*Math.max(e,8)/4;case Fl:case zl:return Math.max(r,8)*Math.max(e,8)/2;case Hl:case kl:case Wl:case Xl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Vl:case Pn:case jl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case ic:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case rc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ac:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case oc:case lc:case cc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case hc:case uc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ln:case dc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hg(r){switch(r){case pi:case Gh:return{byteLength:1,components:1};case xa:case Hh:case Ii:return{byteLength:2,components:1};case Ll:case Il:return{byteLength:2,components:4};case rr:case Pl:case Wi:return{byteLength:4,components:1};case kh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Yp(){let r=null,e=!1,t=null,i=null;function s(a,n){i=r.requestAnimationFrame(s),t(a,n)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(s),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function vg(r){let e=new WeakMap;function t(o,l){let h=o.array,c=o.usage,p=h.byteLength,m=r.createBuffer();r.bindBuffer(l,m),r.bufferData(l,h,c),o.onUploadCallback();let u;if(h instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=r.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?u=r.HALF_FLOAT:u=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=r.SHORT;else if(h instanceof Uint32Array)u=r.UNSIGNED_INT;else if(h instanceof Int32Array)u=r.INT;else if(h instanceof Int8Array)u=r.BYTE;else if(h instanceof Uint8Array)u=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,h){let c=l.array,p=l.updateRanges;if(r.bindBuffer(h,o),p.length===0)r.bufferSubData(h,0,c);else{p.sort((u,f)=>u.start-f.start);let m=0;for(let u=1;u<p.length;u++){let f=p[m],S=p[u];S.start<=f.start+f.count+1?f.count=Math.max(f.count,S.start+S.count-f.start):(++m,p[m]=S)}p.length=m+1;for(let u=0,f=p.length;u<f;u++){let S=p[u];r.bufferSubData(h,S.start*c.BYTES_PER_ELEMENT,c,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function n(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:a,update:n}}var _g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yg=`#ifdef USE_ALPHAHASH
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
#endif`,xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tg=`#ifdef USE_AOMAP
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
#endif`,Eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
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
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ig=`#ifdef USE_BUMPMAP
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hg=`#define PI 3.141592653589793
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
} // validated`,kg=`vec3 transformedNormal = objectNormal;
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
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,f0=`uniform sampler2D dfgLUT;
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
}`,g0=`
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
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
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iv=`float getShadowMask() {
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
}`,rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_v=`uniform sampler2D t2D;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform float backgroundBlurriness;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`#include <common>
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
}`,Tv=`#if DEPTH_PACKING == 3200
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
}`,Ev=`#define DISTANCE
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
}`,wv=`#define DISTANCE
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`uniform float scale;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Dv=`#define LAMBERT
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
}`,Nv=`#define LAMBERT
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
}`,Uv=`#define MATCAP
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
}`,Ov=`#define MATCAP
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
}`,Fv=`#define NORMAL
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
}`,Bv=`#define NORMAL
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
}`,zv=`#define PHONG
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
}`,Gv=`#define PHONG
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
}`,Hv=`#define STANDARD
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
}`,kv=`#define STANDARD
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
}`,Vv=`#define TOON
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
}`,Wv=`#define TOON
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
}`,Xv=`uniform float size;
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
}`,jv=`uniform vec3 diffuse;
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
}`,qv=`#include <common>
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
}`,Yv=`uniform vec3 color;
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
}`,Zv=`uniform float rotation;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:_g,alphahash_pars_fragment:yg,alphamap_fragment:xg,alphamap_pars_fragment:Mg,alphatest_fragment:Sg,alphatest_pars_fragment:bg,aomap_fragment:Tg,aomap_pars_fragment:Eg,batching_pars_vertex:wg,batching_vertex:Ag,begin_vertex:Rg,beginnormal_vertex:Cg,bsdfs:Pg,iridescence_fragment:Lg,bumpmap_pars_fragment:Ig,clipping_planes_fragment:Dg,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Ug,clipping_planes_vertex:Og,color_fragment:Fg,color_pars_fragment:Bg,color_pars_vertex:zg,color_vertex:Gg,common:Hg,defaultnormal_vertex:kg,displacementmap_pars_vertex:Vg,displacementmap_vertex:Wg,emissivemap_fragment:Xg,emissivemap_pars_fragment:jg,colorspace_fragment:qg,colorspace_pars_fragment:Yg,envmap_fragment:Zg,envmap_common_pars_fragment:Kg,envmap_pars_fragment:Jg,envmap_pars_vertex:$g,envmap_physical_pars_fragment:c0,envmap_vertex:Qg,fog_vertex:e0,fog_pars_vertex:t0,fog_fragment:i0,fog_pars_fragment:r0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:a0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:o0,lights_pars_begin:l0,lights_toon_fragment:h0,lights_toon_pars_fragment:u0,lights_phong_fragment:d0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:f0,lights_fragment_begin:g0,lights_fragment_maps:v0,lights_fragment_end:_0,lightprobes_pars_fragment:y0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:b0,map_fragment:T0,map_pars_fragment:E0,map_particle_fragment:w0,map_particle_pars_fragment:A0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:C0,morphinstance_vertex:P0,morphcolor_vertex:L0,morphnormal_vertex:I0,morphtarget_pars_vertex:D0,morphtarget_vertex:N0,normal_fragment_begin:U0,normal_fragment_maps:O0,normal_pars_fragment:F0,normal_pars_vertex:B0,normal_vertex:z0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:W0,opaque_fragment:X0,packing:j0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:Z0,dithering_pars_fragment:K0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:ev,shadowmap_vertex:tv,shadowmask_pars_fragment:iv,skinbase_vertex:rv,skinning_pars_vertex:sv,skinning_vertex:av,skinnormal_vertex:nv,specularmap_fragment:ov,specularmap_pars_fragment:lv,tonemapping_fragment:cv,tonemapping_pars_fragment:hv,transmission_fragment:uv,transmission_pars_fragment:dv,uv_pars_fragment:pv,uv_pars_vertex:mv,uv_vertex:fv,worldpos_vertex:gv,background_vert:vv,background_frag:_v,backgroundCube_vert:yv,backgroundCube_frag:xv,cube_vert:Mv,cube_frag:Sv,depth_vert:bv,depth_frag:Tv,distance_vert:Ev,distance_frag:wv,equirect_vert:Av,equirect_frag:Rv,linedashed_vert:Cv,linedashed_frag:Pv,meshbasic_vert:Lv,meshbasic_frag:Iv,meshlambert_vert:Dv,meshlambert_frag:Nv,meshmatcap_vert:Uv,meshmatcap_frag:Ov,meshnormal_vert:Fv,meshnormal_frag:Bv,meshphong_vert:zv,meshphong_frag:Gv,meshphysical_vert:Hv,meshphysical_frag:kv,meshtoon_vert:Vv,meshtoon_frag:Wv,points_vert:Xv,points_frag:jv,shadow_vert:qv,shadow_frag:Yv,sprite_vert:Zv,sprite_frag:Kv},Fe={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},vr={basic:{uniforms:mi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:mi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:mi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:mi([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:mi([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:mi([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:mi([Fe.points,Fe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:mi([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:mi([Fe.common,Fe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:mi([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:mi([Fe.sprite,Fe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:mi([Fe.common,Fe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:mi([Fe.lights,Fe.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};vr.physical={uniforms:mi([vr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var fc={r:0,b:0,g:0},Jv=new nt,Zp=new ot;Zp.set(-1,0,0,0,1,0,0,0,1);function $v(r,e,t,i,s,a){let n=new Ve(0),o=s===!0?0:1,l,h,c=null,p=0,m=null;function u(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let M=_.backgroundBlurriness>0;y=e.get(y,M)}return y}function f(_){let y=!1,M=u(_);M===null?g(n,o):M&&M.isColor&&(g(M,1),y=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function S(_,y){let M=u(y);M&&M.isCubeTexture?(h===void 0&&(h=new ct(new er(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:Rs(vr.backgroundCube.uniforms),vertexShader:vr.backgroundCube.vertexShader,fragmentShader:vr.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Zp),h.material.toneMapped=_t.getTransfer(M.colorSpace)!==Ct,(c!==M||p!==M.version||m!==r.toneMapping)&&(h.material.needsUpdate=!0,c=M,p=M.version,m=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ct(new ir(2,2),new Hi({name:"BackgroundMaterial",uniforms:Rs(vr.background.uniforms),vertexShader:vr.background.vertexShader,fragmentShader:vr.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=_t.getTransfer(M.colorSpace)!==Ct,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||p!==M.version||m!==r.toneMapping)&&(l.material.needsUpdate=!0,c=M,p=M.version,m=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,y){_.getRGB(fc,iu(r)),t.buffers.color.setClear(fc.r,fc.g,fc.b,y,a)}function d(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return n},setClearColor:function(_,y=1){n.set(_),o=y,g(n,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(n,o)},render:f,addToRenderList:S,dispose:d}}function Qv(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},s=m(null),a=s,n=!1;function o(U,G,X,O,Z){let ie=!1,q=p(U,O,X,G);a!==q&&(a=q,h(a.object)),ie=u(U,O,X,Z),ie&&f(U,O,X,Z),Z!==null&&e.update(Z,r.ELEMENT_ARRAY_BUFFER),(ie||n)&&(n=!1,M(U,G,X,O),Z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return r.createVertexArray()}function h(U){return r.bindVertexArray(U)}function c(U){return r.deleteVertexArray(U)}function p(U,G,X,O){let Z=O.wireframe===!0,ie=i[G.id];ie===void 0&&(ie={},i[G.id]=ie);let q=U.isInstancedMesh===!0?U.id:0,oe=ie[q];oe===void 0&&(oe={},ie[q]=oe);let te=oe[X.id];te===void 0&&(te={},oe[X.id]=te);let B=te[Z];return B===void 0&&(B=m(l()),te[Z]=B),B}function m(U){let G=[],X=[],O=[];for(let Z=0;Z<t;Z++)G[Z]=0,X[Z]=0,O[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:X,attributeDivisors:O,object:U,attributes:{},index:null}}function u(U,G,X,O){let Z=a.attributes,ie=G.attributes,q=0,oe=X.getAttributes();for(let te in oe)if(oe[te].location>=0){let B=Z[te],z=ie[te];if(z===void 0&&(te==="instanceMatrix"&&U.instanceMatrix&&(z=U.instanceMatrix),te==="instanceColor"&&U.instanceColor&&(z=U.instanceColor)),B===void 0||B.attribute!==z||z&&B.data!==z.data)return!0;q++}return a.attributesNum!==q||a.index!==O}function f(U,G,X,O){let Z={},ie=G.attributes,q=0,oe=X.getAttributes();for(let te in oe)if(oe[te].location>=0){let B=ie[te];B===void 0&&(te==="instanceMatrix"&&U.instanceMatrix&&(B=U.instanceMatrix),te==="instanceColor"&&U.instanceColor&&(B=U.instanceColor));let z={};z.attribute=B,B&&B.data&&(z.data=B.data),Z[te]=z,q++}a.attributes=Z,a.attributesNum=q,a.index=O}function S(){let U=a.newAttributes;for(let G=0,X=U.length;G<X;G++)U[G]=0}function g(U){d(U,0)}function d(U,G){let X=a.newAttributes,O=a.enabledAttributes,Z=a.attributeDivisors;X[U]=1,O[U]===0&&(r.enableVertexAttribArray(U),O[U]=1),Z[U]!==G&&(r.vertexAttribDivisor(U,G),Z[U]=G)}function _(){let U=a.newAttributes,G=a.enabledAttributes;for(let X=0,O=G.length;X<O;X++)G[X]!==U[X]&&(r.disableVertexAttribArray(X),G[X]=0)}function y(U,G,X,O,Z,ie,q){q===!0?r.vertexAttribIPointer(U,G,X,Z,ie):r.vertexAttribPointer(U,G,X,O,Z,ie)}function M(U,G,X,O){S();let Z=O.attributes,ie=X.getAttributes(),q=G.defaultAttributeValues;for(let oe in ie){let te=ie[oe];if(te.location>=0){let B=Z[oe];if(B===void 0&&(oe==="instanceMatrix"&&U.instanceMatrix&&(B=U.instanceMatrix),oe==="instanceColor"&&U.instanceColor&&(B=U.instanceColor)),B!==void 0){let z=B.normalized,ae=B.itemSize,ye=e.get(B);if(ye===void 0)continue;let j=ye.buffer,ce=ye.type,Te=ye.bytesPerElement,Ee=ce===r.INT||ce===r.UNSIGNED_INT||B.gpuType===Pl;if(B.isInterleavedBufferAttribute){let ve=B.data,Ne=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,rt=B.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ue=0;Ue<te.locationSize;Ue++)d(te.location+Ue,ve.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ue=0;Ue<te.locationSize;Ue++)g(te.location+Ue);r.bindBuffer(r.ARRAY_BUFFER,j);for(let Ue=0;Ue<te.locationSize;Ue++)y(te.location+Ue,ae/te.locationSize,ce,z,Ne*Te,(rt+ae/te.locationSize*Ue)*Te,Ee)}else{if(B.isInstancedBufferAttribute){for(let ve=0;ve<te.locationSize;ve++)d(te.location+ve,B.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ve=0;ve<te.locationSize;ve++)g(te.location+ve);r.bindBuffer(r.ARRAY_BUFFER,j);for(let ve=0;ve<te.locationSize;ve++)y(te.location+ve,ae/te.locationSize,ce,z,ae*Te,ae/te.locationSize*ve*Te,Ee)}}else if(q!==void 0){let z=q[oe];if(z!==void 0)switch(z.length){case 2:r.vertexAttrib2fv(te.location,z);break;case 3:r.vertexAttrib3fv(te.location,z);break;case 4:r.vertexAttrib4fv(te.location,z);break;default:r.vertexAttrib1fv(te.location,z)}}}}_()}function w(){N();for(let U in i){let G=i[U];for(let X in G){let O=G[X];for(let Z in O){let ie=O[Z];for(let q in ie)c(ie[q].object),delete ie[q];delete O[Z]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;let G=i[U.id];for(let X in G){let O=G[X];for(let Z in O){let ie=O[Z];for(let q in ie)c(ie[q].object),delete ie[q];delete O[Z]}}delete i[U.id]}function v(U){for(let G in i){let X=i[G];for(let O in X){let Z=X[O];if(Z[U.id]===void 0)continue;let ie=Z[U.id];for(let q in ie)c(ie[q].object),delete ie[q];delete Z[U.id]}}}function b(U){for(let G in i){let X=i[G],O=U.isInstancedMesh===!0?U.id:0,Z=X[O];if(Z!==void 0){for(let ie in Z){let q=Z[ie];for(let oe in q)c(q[oe].object),delete q[oe];delete Z[ie]}delete X[O],Object.keys(X).length===0&&delete i[G]}}}function N(){R(),n=!0,a!==s&&(a=s,h(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:g,disableUnusedAttributes:_}}function e_(r,e,t){let i;function s(l){i=l}function a(l,h){r.drawArrays(i,l,h),t.update(h,i,1)}function n(l,h,c){c!==0&&(r.drawArraysInstanced(i,l,h,c),t.update(h,i,c))}function o(l,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let p=0;for(let m=0;m<c;m++)p+=h[m];t.update(p,i,1)}this.setMode=s,this.render=a,this.renderInstances=n,this.renderMultiDraw=o}function t_(r,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function n(v){return!(v!==Di&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==pi&&v!==Wi&&!b&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=l(h);c!==h&&(Qe("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),d=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:n,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:f,maxTextureSize:S,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:E}}function i_(r){let e=this,t=null,i=0,s=!1,a=!1,n=new Kt,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let u=p.length!==0||m||i!==0||s;return s=m,i=p.length,u},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,m){t=c(p,m,0)},this.setState=function(p,m,u){let f=p.clippingPlanes,S=p.clipIntersection,g=p.clipShadows,d=r.get(p);if(!s||f===null||f.length===0||a&&!g)a?c(null):h();else{let _=a?0:i,y=_*4,M=d.clippingState||null;l.value=M,M=c(f,m,y,u);for(let w=0;w!==y;++w)M[w]=t[w];d.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(p,m,u,f){let S=p!==null?p.length:0,g=null;if(S!==0){if(g=l.value,f!==!0||g===null){let d=u+S*4,_=m.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,M=u;y!==S;++y,M+=4)n.copy(p[y]).applyMatrix4(_,o),n.normal.toArray(g,M),g[M+3]=n.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}var Bn=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new rn(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new er(5,5,5),a=new Hi({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:bs});a.uniforms.tEquirect.value=t;let n=new ct(s,a),o=t.minFilter;return t.minFilter===Ur&&(t.minFilter=si),new ga(1,10,this).update(e,n),t.minFilter=o,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,s);e.setRenderTarget(a)}},Ap=256,r_=3,s_=20,Kp=256,Jp=16,a_=3,n_=new C,o_=new Ve,Sa=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ga(1,10,null),this._boxMesh=new ct(new er(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:n=256,position:o=n_}=a,l=this._renderer;this._setSize(n);let h=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,m=l.autoClearColor,u=l.autoClearDepth,f=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(o_));let g=new ga(i,s,c);return g.position.copy(o),g.update(l,e),l.autoClear=p,l.autoClearColor=m,l.autoClearDepth=u,l.autoClearStencil=f,e.background=S,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ap,Qh(e))}_fromTexture(e,t){e.mapping===Es||e.mapping===ya?this._setSize(e.image.length===0?Ap:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Rp(e,!1,!1),i=Math.log2(e)-r_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Es||e.mapping===ya?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=l_(),this._integrationMaterial=c_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Jp);for(let n=0;n<=i;n++){let o=r.lodToRoughness(n,i);if(n>i-a_)a.roughness.value=o,this._renderCube(e,n,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Kp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,n,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=h_());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(a,0,i)}};function Rp(r,e,t){return new Bn(r,{minFilter:Ur,generateMipmaps:e,type:Ii,colorSpace:qa,depthBuffer:t})}function zn(r,e,t){return new Hi({name:r,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:$t,blending:bs,depthTest:!1,depthWrite:!1})}function l_(){return zn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kp}u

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
	`)}function c_(){return zn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jp}},`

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
	`)}function h_(){return zn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s_}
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
	`)}function Cp(){return zn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pp(){return zn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function u_(r){let e=new WeakMap,t=new WeakMap,i=null;function s(m,u=!1){return m==null?null:u?n(m):a(m)}function a(m){if(m&&m.isTexture){let u=m.mapping;if(u===Al||u===Rl)if(e.has(m)){let f=e.get(m).texture;return o(f,m.mapping)}else{let f=m.image;if(f&&f.height>0){let S=new Bn(f.height);return S.fromEquirectangularTexture(r,m),e.set(m,S),m.addEventListener("dispose",h),o(S.texture,m.mapping)}else return null}}return m}function n(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let u=m.mapping,f=u===Al||u===Rl,S=u===Es||u===ya;if(f||S){let g=t.get(m),d=g!==void 0?g.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==d)return i===null&&(i=new Sa(r)),g=f?i.fromEquirectangular(m,g):i.fromCubemap(m,g),g.texture.pmremVersion=m.pmremVersion,t.set(m,g),g.texture;if(g!==void 0)return g.texture;{let _=m.image;return f&&_&&_.height>0||S&&_&&l(_)?(i===null&&(i=new Sa(r)),g=f?i.fromEquirectangular(m):i.fromCubemap(m),g.texture.pmremVersion=m.pmremVersion,t.set(m,g),m.addEventListener("dispose",c),g.texture):null}}}return m}function o(m,u){return u===Al?m.mapping=Es:u===Rl&&(m.mapping=ya),m}function l(m){let u=0,f=6;for(let S=0;S<f;S++)m[S]!==void 0&&u++;return u===f}function h(m){let u=m.target;u.removeEventListener("dispose",h);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function c(m){let u=m.target;u.removeEventListener("dispose",c);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function d_(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=r.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&vs("WebGLRenderer: "+i+" extension not supported."),s}}}function p_(r,e,t,i){let s={},a=new WeakMap,n=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id],n.unregister(f);let S=a.get(f);S&&(e.remove(S),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function h(f,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),n.register(S,S.id,S),t.memory.geometries++),S}function c(f){let S=f.attributes;for(let g in S)e.update(S[g],r.ARRAY_BUFFER)}function p(f){let S=f.index,g=f.attributes.position,d=0;if(g===void 0)return;let _=S!==null?S.array.length:g.array.length/3-1,y=g.count>=65535?$a:Ja,M=new y(Math.ceil(_/3)*6,1),w=M.array;if(S!==null){let v=S.array;d=S.version;for(let b=0,N=0;b<_;b+=3){let R=v[b+0],U=v[b+1],G=v[b+2];w[N++]=R,w[N++]=U,w[N++]=U,w[N++]=G,w[N++]=G,w[N++]=R}}else{d=g.version;for(let v=0,b=0;v<_;v+=3){let N=v+0,R=v+1,U=v+2;w[b++]=N,w[b++]=R,w[b++]=R,w[b++]=U,w[b++]=U,w[b++]=N}}M.version=d;let E=a.get(f);E&&e.remove(E),a.set(f,M)}function m(f){let S=a.get(f);if(S){let g=f.index;g!==null&&S.version<g.version&&p(f)}else p(f);return a.get(f)}function u(){for(let f in s){let S=s[f].deref();S!==void 0&&l(S)}}return{get:h,update:c,getWireframeAttribute:m,dispose:u}}function m_(r,e,t){let i;function s(p){i=p}let a,n;function o(p){a=p.type,n=p.bytesPerElement}function l(p,m){r.drawElements(i,m,a,p*n),t.update(m,i,1)}function h(p,m,u){u!==0&&(r.drawElementsInstanced(i,m,a,p*n,u),t.update(m,i,u))}function c(p,m,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,p,0,u);let f=0;for(let S=0;S<u;S++)f+=m[S];t.update(f,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function f_(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,n,o){switch(t.calls++,n){case r.TRIANGLES:t.triangles+=o*(a/3);break;case r.LINES:t.lines+=o*(a/2);break;case r.LINE_STRIP:t.lines+=o*(a-1);break;case r.LINE_LOOP:t.lines+=o*a;break;case r.POINTS:t.points+=o*a;break;default:it("WebGLInfo: Unknown draw mode:",n);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function g_(r,e,t){let i=new WeakMap,s=new Nt;function a(n,o,l){let h=n.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=c!==void 0?c.length:0,m=i.get(o);if(m===void 0||m.count!==p){let u=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",u)};m!==void 0&&m.texture.dispose();let f=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),S===!0&&(M=2),g===!0&&(M=3);let w=o.attributes.position.count*M,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let v=new Float32Array(w*E*4*p),b=new Ka(v,w,E,p);b.type=Wi,b.needsUpdate=!0;let N=M*4;for(let R=0;R<p;R++){let U=d[R],G=_[R],X=y[R],O=w*E*4*R;for(let Z=0;Z<U.count;Z++){let ie=Z*N;f===!0&&(s.fromBufferAttribute(U,Z),v[O+ie+0]=s.x,v[O+ie+1]=s.y,v[O+ie+2]=s.z,v[O+ie+3]=0),S===!0&&(s.fromBufferAttribute(G,Z),v[O+ie+4]=s.x,v[O+ie+5]=s.y,v[O+ie+6]=s.z,v[O+ie+7]=0),g===!0&&(s.fromBufferAttribute(X,Z),v[O+ie+8]=s.x,v[O+ie+9]=s.y,v[O+ie+10]=s.z,v[O+ie+11]=X.itemSize===4?s.w:1)}}m={count:p,texture:b,size:new ue(w,E)},i.set(o,m),o.addEventListener("dispose",u)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",n.morphTexture,t);else{let u=0;for(let S=0;S<h.length;S++)u+=h[S];let f=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(r,"morphTargetBaseInfluence",f),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",m.size)}return{update:a}}function v_(r,e,t,i,s){let a=new WeakMap;function n(h){let c=s.render.frame,p=h.geometry,m=e.get(h,p);if(a.get(m)!==c&&(e.update(m),a.set(m,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),a.get(h)!==c&&(t.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,r.ARRAY_BUFFER),a.set(h,c))),h.isSkinnedMesh){let u=h.skeleton;a.get(u)!==c&&(u.update(),a.set(u,c))}return m}function o(){a=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:n,dispose:o}}var __={[Dh]:"LINEAR_TONE_MAPPING",[Nh]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Oh]:"ACES_FILMIC_TONE_MAPPING",[Bh]:"AGX_TONE_MAPPING",[Tn]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};function y_(r,e,t,i,s,a){let n=new _i(e,t,{type:r,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Pt;c.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let p=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ct(c,p),u=new xn(-1,1,1,-1,0,1),f=null,S=null,g=!1,d,_=null,y=[],M=!1;this.setSize=function(w,E){n.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let v=0;v<y.length;v++){let b=y[v];b.setSize&&b.setSize(w,E)}},this.setEffects=function(w){y=w,M=y.length>0&&y[0].isRenderPass===!0;let E=n.width,v=n.height;y.length>0&&o===null&&(o=new _i(E,v,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new _i(E,v,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&y.some(N=>N.needsDepthTexture===!0);b!==(n.depthTexture!==null)&&(b===!0&&h===null&&(h=new Nr(E,v),a===!0&&(h.format=Or,h.type=ws)),n.dispose(),n.depthTexture=b?h:null,n.resolveDepthBuffer=b,n.storeMultisampledDepthBuffer=b);for(let N=0;N<y.length;N++){let R=y[N];R.setSize&&R.setSize(E,v),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(h)}},this.begin=function(w,E){if(g||w.toneMapping===fr&&y.length===0)return!1;if(_=E,E!==null){let v=E.width,b=E.height;(n.width!==v||n.height!==b)&&this.setSize(v,b)}return M===!1&&w.setRenderTarget(n),d=w.toneMapping,w.toneMapping=fr,!0},this.hasRenderPass=function(){return M},this.end=function(w,E){w.toneMapping=d,g=!0;let v=n,b=o;for(let N=0;N<y.length;N++){let R=y[N];R.enabled!==!1&&(R.render(w,b,v,E),R.needsSwap!==!1&&(v=b,b=b===o?l:o))}if(f!==w.outputColorSpace||S!==w.toneMapping){f=w.outputColorSpace,S=w.toneMapping,p.defines={},_t.getTransfer(f)===Ct&&(p.defines.SRGB_TRANSFER="");let N=__[S];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(_),w.render(m,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){n.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),p.dispose()}}var $p=new gi,Qp=new Nr(1,1),em=new sn(1),tm=new Ka,im=new sa,rm=new rn,Lp=[],Ip=[],Dp=new Float32Array(16),Np=new Float32Array(9),Up=new Float32Array(4);function ba(r,e,t){let i=r[0];if(i<=0||i>0)return r;let s=e*t,a=Lp[s];if(a===void 0&&(a=new Float32Array(s),Lp[s]=a),e!==0){i.toArray(a,0);for(let n=1,o=0;n!==e;++n)o+=t,r[n].toArray(a,o)}return a}function Qt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function ei(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function _c(r,e){let t=Ip[e];t===void 0&&(t=new Int32Array(e),Ip[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function x_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function M_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;r.uniform2fv(this.addr,e),ei(t,e)}}function S_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;r.uniform3fv(this.addr,e),ei(t,e)}}function b_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;r.uniform4fv(this.addr,e),ei(t,e)}}function T_(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),ei(t,e)}else{if(Qt(t,i))return;Up.set(i),r.uniformMatrix2fv(this.addr,!1,Up),ei(t,i)}}function E_(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),ei(t,e)}else{if(Qt(t,i))return;Np.set(i),r.uniformMatrix3fv(this.addr,!1,Np),ei(t,i)}}function w_(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),ei(t,e)}else{if(Qt(t,i))return;Dp.set(i),r.uniformMatrix4fv(this.addr,!1,Dp),ei(t,i)}}function A_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function R_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;r.uniform2iv(this.addr,e),ei(t,e)}}function C_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;r.uniform3iv(this.addr,e),ei(t,e)}}function P_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;r.uniform4iv(this.addr,e),ei(t,e)}}function L_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function I_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;r.uniform2uiv(this.addr,e),ei(t,e)}}function D_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;r.uniform3uiv(this.addr,e),ei(t,e)}}function N_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;r.uniform4uiv(this.addr,e),ei(t,e)}}function yc(r){return r.version===0&&(r.compareFunction=Zh,r.needsUpdate=!0),r}function U_(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let a;this.type===r.SAMPLER_2D_SHADOW?a=yc(Qp):a=$p,t.setTexture2D(e||a,s)}function O_(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||im,s)}function F_(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let a;this.type===r.SAMPLER_CUBE_SHADOW?a=yc(em):a=rm,t.setTextureCube(e||a,s)}function B_(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||tm,s)}function z_(r){switch(r){case 5126:return x_;case 35664:return M_;case 35665:return S_;case 35666:return b_;case 35674:return T_;case 35675:return E_;case 35676:return w_;case 5124:case 35670:return A_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return I_;case 36295:return D_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return B_}}function G_(r,e){r.uniform1fv(this.addr,e)}function H_(r,e){let t=ba(e,this.size,2);r.uniform2fv(this.addr,t)}function k_(r,e){let t=ba(e,this.size,3);r.uniform3fv(this.addr,t)}function V_(r,e){let t=ba(e,this.size,4);r.uniform4fv(this.addr,t)}function W_(r,e){let t=ba(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function X_(r,e){let t=ba(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function j_(r,e){let t=ba(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function q_(r,e){r.uniform1iv(this.addr,e)}function Y_(r,e){r.uniform2iv(this.addr,e)}function Z_(r,e){r.uniform3iv(this.addr,e)}function K_(r,e){r.uniform4iv(this.addr,e)}function J_(r,e){r.uniform1uiv(this.addr,e)}function $_(r,e){r.uniform2uiv(this.addr,e)}function Q_(r,e){r.uniform3uiv(this.addr,e)}function ey(r,e){r.uniform4uiv(this.addr,e)}function ty(r,e,t){let i=this.cache,s=e.length,a=_c(t,s);Qt(i,a)||(r.uniform1iv(this.addr,a),ei(i,a));let n;this.type===r.SAMPLER_2D_SHADOW?n=yc(Qp):n=$p;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||n,a[o])}function iy(r,e,t){let i=this.cache,s=e.length,a=_c(t,s);Qt(i,a)||(r.uniform1iv(this.addr,a),ei(i,a));for(let n=0;n!==s;++n)t.setTexture3D(e[n]||im,a[n])}function ry(r,e,t){let i=this.cache,s=e.length,a=_c(t,s);Qt(i,a)||(r.uniform1iv(this.addr,a),ei(i,a));let n;this.type===r.SAMPLER_CUBE_SHADOW?n=yc(em):n=rm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||n,a[o])}function sy(r,e,t){let i=this.cache,s=e.length,a=_c(t,s);Qt(i,a)||(r.uniform1iv(this.addr,a),ei(i,a));for(let n=0;n!==s;++n)t.setTexture2DArray(e[n]||tm,a[n])}function ay(r){switch(r){case 5126:return G_;case 35664:return H_;case 35665:return k_;case 35666:return V_;case 35674:return W_;case 35675:return X_;case 35676:return j_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return K_;case 5125:return J_;case 36294:return $_;case 36295:return Q_;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return sy}}var lu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=z_(t.type)}},cu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ay(t.type)}},hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,n=s.length;a!==n;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},nu=/(\w+)(\])?(\[|\.)?/g;function Op(r,e){r.seq.push(e),r.map[e.id]=e}function ny(r,e,t){let i=r.name,s=i.length;for(nu.lastIndex=0;;){let a=nu.exec(i),n=nu.lastIndex,o=a[1],l=a[2]==="]",h=a[3];if(l&&(o=o|0),h===void 0||h==="["&&n+2===s){Op(t,h===void 0?new lu(o,r,e):new cu(o,r,e));break}else{let c=t.map[o];c===void 0&&(c=new hu(o),Op(t,c)),t=c}}}var Ma=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let o=e.getActiveUniform(t,n),l=e.getUniformLocation(t,o.name);ny(o,l,this)}let s=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(n):a.push(n);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,n=t.length;a!==n;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let n=e[s];n.id in t&&i.push(n)}return i}};function Fp(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var oy=37297,ly=0;function cy(r,e){let t=r.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let n=s;n<a;n++){let o=n+1;i.push(`${o===e?">":" "} ${o}: ${t[n]}`)}return i.join(`
`)}var Bp=new ot;function hy(r){_t._getMatrix(Bp,_t.workingColorSpace,r);let e=`mat3( ${Bp.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(r)){case Ya:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function zp(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let n=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+cy(r.getShaderSource(e),n)}else return s}function uy(r,e){let t=hy(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dy={[Dh]:"Linear",[Nh]:"Reinhard",[Uh]:"Cineon",[Oh]:"ACESFilmic",[Bh]:"AgX",[Tn]:"Neutral",[Fh]:"Custom"};function py(r,e){let t=dy[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gc=new C;function my(){_t.getLuminanceCoefficients(gc);let r=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fn).join(`
`)}function gy(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function vy(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=r.getActiveAttrib(e,s),n=a.name,o=1;a.type===r.FLOAT_MAT2&&(o=2),a.type===r.FLOAT_MAT3&&(o=3),a.type===r.FLOAT_MAT4&&(o=4),t[n]={type:a.type,location:r.getAttribLocation(e,n),locationSize:o}}return t}function Fn(r){return r!==""}function Gp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _y=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(r){return r.replace(_y,yy)}function yy(r,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uu(t)}var xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(r){return r.replace(xy,My)}function My(r,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Vp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Sy={[Ss]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function by(r){return Sy[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ty={[ya]:"ENVMAP_MODE_REFRACTION"};function Ey(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Ty[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wy={[wl]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[$d]:"ENVMAP_BLENDING_ADD"};function Ay(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":wy[r.combine]||"ENVMAP_BLENDING_NONE"}function Ry(r,e,t,i){let s=r.getContext(),a=t.defines,n=t.vertexShader,o=t.fragmentShader,l=by(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Ey(t),p=Ay(t),m=fy(t),u=gy(a),f=s.createProgram(),S,g,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Fn).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Fn).join(`
`),g.length>0&&(g+=`
`)):(S=[Vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fn).join(`
`),g=[Vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fr?"#define TONE_MAPPING":"",t.toneMapping!==fr?dt.tonemapping_pars_fragment:"",t.toneMapping!==fr?py("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,uy("linearToOutputTexel",t.outputColorSpace),my(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fn).join(`
`)),n=uu(n),n=Gp(n,t),n=Hp(n,t),o=uu(o),o=Gp(o,t),o=Hp(o,t),n=kp(n),o=kp(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=d+S+n,y=d+g+o,M=Fp(s,s.VERTEX_SHADER,_),w=Fp(s,s.FRAGMENT_SHADER,y);s.attachShader(f,M),s.attachShader(f,w),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function E(R){if(r.debug.checkShaderErrors){let U=s.getProgramInfoLog(f)||"",G=s.getShaderInfoLog(M)||"",X=s.getShaderInfoLog(w)||"",O=U.trim(),Z=G.trim(),ie=X.trim(),q=!0,oe=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(s,f,M,w);else{let te=zp(s,M,"vertex"),B=zp(s,w,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+te+`
`+B)}else O!==""?Qe("WebGLProgram: Program Info Log:",O):(Z===""||ie==="")&&(oe=!1);oe&&(R.diagnostics={runnable:q,programLog:O,vertexShader:{log:Z,prefix:S},fragmentShader:{log:ie,prefix:g}})}s.deleteShader(M),s.deleteShader(w),v=new Ma(s,f),b=vy(s,f)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(f,oy)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ly++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=w,this}var Cy=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pu(e),t.set(e,i)),i}},pu=class{constructor(e){this.id=Cy++,this.code=e,this.usedTimes=0}};function Py(r){return r===rs||r===Pn||r===Ln}function Ly(r,e,t,i,s,a){let n=new aa,o=new du,l=new Set,h=[],c=new Map,p=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,b,N,R,U,G){let X=R.fog,O=U.geometry,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,ie=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,q=e.get(v.envMap||Z,ie),oe=m[v.type],te=i.precision;v.precision!==null&&(te=i.getMaxPrecision(v.precision),te!==v.precision&&Qe("WebGLProgram.getParameters:",v.precision,"not supported, using",te,"instead."));let B=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,z=B!==void 0?B.length:0,ae=0;O.morphAttributes.position!==void 0&&(ae=1),O.morphAttributes.normal!==void 0&&(ae=2),O.morphAttributes.color!==void 0&&(ae=3);let ye,j,ce,Te;if(oe){let Ge=vr[oe];ye=Ge.vertexShader,j=Ge.fragmentShader}else{ye=v.vertexShader,j=v.fragmentShader;let Ge=o.getVertexShaderStage(v),Ft=o.getFragmentShaderStage(v);o.update(v,Ge,Ft),ce=Ge.id,Te=Ft.id}let Ee=r.getRenderTarget(),ve=r.state.buffers.depth.getReversed(),Ne=U.isInstancedMesh===!0,rt=U.isBatchedMesh===!0,Ue=!!v.map,Oe=!!v.matcap,he=!!q,ge=he&&q.isPMREMTexture===!0,fe=!!v.aoMap,Ae=!!v.lightMap,we=!!v.bumpMap&&v.wireframe===!1,Be=!!v.normalMap,Xe=!!v.displacementMap,Ye=!!v.emissiveMap,st=!!v.metalnessMap,at=!!v.roughnessMap,ft=v.anisotropy>0,H=v.clearcoat>0,yt=v.diffuseRoughness>0,bt=v.dispersion>0,Mt=v.retroreflectivity>0,J=v.iridescence>0,Se=v.sheen>0,me=v.transmission>0,de=ft&&!!v.anisotropyMap,P=H&&!!v.clearcoatMap,T=H&&!!v.clearcoatNormalMap,W=H&&!!v.clearcoatRoughnessMap,le=yt&&!!v.diffuseRoughnessMap,re=J&&!!v.iridescenceMap,be=J&&!!v.iridescenceThicknessMap,Y=Se&&!!v.sheenColorMap,D=Se&&!!v.sheenRoughnessMap,ne=!!v.specularMap,F=!!v.specularColorMap,L=!!v.specularIntensityMap,Q=me&&!!v.transmissionMap,pe=me&&!!v.thicknessMap,_e=!!v.gradientMap,Re=!!v.alphaMap,xe=v.alphaTest>0,qe=!!v.alphaHash,Ie=!!v.extensions,je=fr;v.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(je=r.toneMapping);let et=ge?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,gt={shaderID:oe,shaderType:v.type,shaderName:v.name,vertexShader:ye,fragmentShader:j,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:Te,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:te,batching:rt,batchingColor:rt&&U._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&U.instanceColor!==null,instancingMorph:Ne&&U.morphTexture!==null,outputColorSpace:Ee===null?r.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ue,matcap:Oe,envMap:he,envMapMode:he&&q.mapping,envMapPMREM:ge,envMapMaxLod:ge?et.length-1:null,envMapSize:ge?et[0].width:null,aoMap:fe,lightMap:Ae,bumpMap:we,normalMap:Be,displacementMap:Xe,emissiveMap:Ye,normalMapObjectSpace:Be&&v.normalMapType===tp,normalMapTangentSpace:Be&&v.normalMapType===In,packedNormalMap:Be&&v.normalMapType===In&&Py(v.normalMap.format),metalnessMap:st,roughnessMap:at,anisotropy:ft,anisotropyMap:de,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:yt,diffuseRoughnessMap:le,dispersion:bt,retroreflection:Mt,iridescence:J,iridescenceMap:re,iridescenceThicknessMap:be,sheen:Se,sheenColorMap:Y,sheenRoughnessMap:D,specularMap:ne,specularColorMap:F,specularIntensityMap:L,transmission:me,transmissionMap:Q,thicknessMap:pe,gradientMap:_e,opaque:v.transparent===!1&&v.blending===_a&&v.alphaToCoverage===!1,alphaMap:Re,alphaTest:xe,alphaHash:qe,combine:v.combine,mapUv:Ue&&u(v.map.channel),aoMapUv:fe&&u(v.aoMap.channel),lightMapUv:Ae&&u(v.lightMap.channel),bumpMapUv:we&&u(v.bumpMap.channel),normalMapUv:Be&&u(v.normalMap.channel),displacementMapUv:Xe&&u(v.displacementMap.channel),emissiveMapUv:Ye&&u(v.emissiveMap.channel),metalnessMapUv:st&&u(v.metalnessMap.channel),roughnessMapUv:at&&u(v.roughnessMap.channel),anisotropyMapUv:de&&u(v.anisotropyMap.channel),clearcoatMapUv:P&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:re&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:be&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:Y&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:D&&u(v.sheenRoughnessMap.channel),specularMapUv:ne&&u(v.specularMap.channel),specularColorMapUv:F&&u(v.specularColorMap.channel),specularIntensityMapUv:L&&u(v.specularIntensityMap.channel),transmissionMapUv:Q&&u(v.transmissionMap.channel),thicknessMapUv:pe&&u(v.thicknessMap.channel),alphaMapUv:Re&&u(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Be||ft),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Ue||Re),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&Be===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ae,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:G.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&N.length>0,shadowMapType:r.shadowMap.type,toneMapping:je,decodeVideoTexture:Ue&&v.map.isVideoTexture===!0&&_t.getTransfer(v.map.colorSpace)===Ct,decodeVideoTextureEmissive:Ye&&v.emissiveMap.isVideoTexture===!0&&_t.getTransfer(v.emissiveMap.colorSpace)===Ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Vi,flipSided:v.side===$t,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ie&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&v.extensions.multiDraw===!0||rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function S(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)b.push(N),b.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(g(b,v),d(b,v),b.push(r.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function d(v,b){n.disableAll(),b.instancing&&n.enable(0),b.instancingColor&&n.enable(1),b.instancingMorph&&n.enable(2),b.matcap&&n.enable(3),b.envMap&&n.enable(4),b.normalMapObjectSpace&&n.enable(5),b.normalMapTangentSpace&&n.enable(6),b.clearcoat&&n.enable(7),b.iridescence&&n.enable(8),b.alphaTest&&n.enable(9),b.vertexColors&&n.enable(10),b.vertexAlphas&&n.enable(11),b.vertexUv1s&&n.enable(12),b.vertexUv2s&&n.enable(13),b.vertexUv3s&&n.enable(14),b.vertexTangents&&n.enable(15),b.anisotropy&&n.enable(16),b.alphaHash&&n.enable(17),b.batching&&n.enable(18),b.dispersion&&n.enable(19),b.retroreflection&&n.enable(24),b.diffuseRoughness&&n.enable(25),b.batchingColor&&n.enable(20),b.gradientMap&&n.enable(21),b.packedNormalMap&&n.enable(22),b.vertexNormals&&n.enable(23),v.push(n.mask),n.disableAll(),b.fog&&n.enable(0),b.useFog&&n.enable(1),b.flatShading&&n.enable(2),b.logarithmicDepthBuffer&&n.enable(3),b.reversedDepthBuffer&&n.enable(4),b.skinning&&n.enable(5),b.morphTargets&&n.enable(6),b.morphNormals&&n.enable(7),b.morphColors&&n.enable(8),b.premultipliedAlpha&&n.enable(9),b.shadowMapEnabled&&n.enable(10),b.doubleSided&&n.enable(11),b.flipSided&&n.enable(12),b.useDepthPacking&&n.enable(13),b.dithering&&n.enable(14),b.transmission&&n.enable(15),b.sheen&&n.enable(16),b.opaque&&n.enable(17),b.pointsUvs&&n.enable(18),b.decodeVideoTexture&&n.enable(19),b.decodeVideoTextureEmissive&&n.enable(20),b.alphaToCoverage&&n.enable(21),b.numLightProbeGrids>0&&n.enable(22),b.hasPositionAttribute&&n.enable(23),v.push(n.mask)}function _(v){let b=m[v.type],N;if(b){let R=vr[b];N=mc.clone(R.uniforms)}else N=v.uniforms;return N}function y(v,b){let N=c.get(b);return N!==void 0?++N.usedTimes:(N=new Ry(r,b,v,s),h.push(N),c.set(b,N)),N}function M(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),c.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function E(){o.dispose()}return{getParameters:f,getProgramCacheKey:S,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:E}}function Iy(){let r=new WeakMap;function e(n){return r.has(n)}function t(n){let o=r.get(n);return o===void 0&&(o={},r.set(n,o)),o}function i(n){r.delete(n)}function s(n,o,l){r.get(n)[o]=l}function a(){r=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function Dy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Wp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Xp(){let r=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function n(m){let u=0;return m.isInstancedMesh&&(u+=2),m.isSkinnedMesh&&(u+=1),u}function o(m,u,f,S,g,d){let _=r[e];return _===void 0?(_={id:m.id,object:m,geometry:u,material:f,materialVariant:n(m),groupOrder:S,renderOrder:m.renderOrder,z:g,group:d},r[e]=_):(_.id=m.id,_.object=m,_.geometry=u,_.material=f,_.materialVariant=n(m),_.groupOrder=S,_.renderOrder=m.renderOrder,_.z=g,_.group=d),e++,_}function l(m,u,f,S,g,d,_){_.reversedDepth===!0&&(g=-g);let y=o(m,u,f,S,g,d);f.transmission>0?i.push(y):f.transparent===!0?s.push(y):t.push(y)}function h(m,u,f,S,g,d){let _=o(m,u,f,S,g,d);f.transmission>0?i.unshift(_):f.transparent===!0?s.unshift(_):t.unshift(_)}function c(m,u){t.length>1&&t.sort(m||Dy),i.length>1&&i.sort(u||Wp),s.length>1&&s.sort(u||Wp)}function p(){for(let m=e,u=r.length;m<u;m++){let f=r[m];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:h,finish:p,sort:c}}function Ny(){let r=new WeakMap;function e(i,s){let a=r.get(i),n;return a===void 0?(n=new Xp,r.set(i,[n])):s>=a.length?(n=new Xp,a.push(n)):n=a[s],n}function t(){r=new WeakMap}return{get:e,dispose:t}}function Uy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ve};break;case"SpotLight":t={position:new C,direction:new C,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new C,halfWidth:new C,halfHeight:new C};break}return r[e.id]=t,t}}}function Oy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Fy=0;function By(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function zy(r){let e=new Uy,t=Oy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new C);let s=new C,a=new nt,n=new nt;function o(h){let c=0,p=0,m=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let u=0,f=0,S=0,g=0,d=0,_=0,y=0,M=0,w=0,E=0,v=0,b=0,N=0,R=0;h.sort(By);for(let G=0,X=h.length;G<X;G++){let O=h[G],Z=O.color,ie=O.intensity,q=O.distance,oe=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===rs?oe=O.shadow.map.texture:oe=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)c+=Z.r*ie,p+=Z.g*ie,m+=Z.b*ie;else if(O.isLightProbe){for(let te=0;te<9;te++)i.probe[te].addScaledVector(O.sh.coefficients[te],ie);R++}else if(O.isSunLight){let te=e.get(O);if(te.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let B=O.shadow,z=t.get(O);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[f]=z,i.sunShadowMap[f]=oe;let ae=B.getViewportCount();for(let ye=0;ye<ae;ye++)i.sunShadowMatrix[S+ye]=B.getMatrix(ye),i.sunShadowCascade[S+ye]=B._cascadeData[ye];S+=ae,f++}i.sun[u]=te,u++}else if(O.isDirectionalLight){let te=e.get(O);if(te.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let B=O.shadow,z=t.get(O);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,i.directionalShadow[g]=z,i.directionalShadowMap[g]=oe,i.directionalShadowMatrix[g]=O.shadow.matrix,w++}i.directional[g]=te,g++}else if(O.isSpotLight){let te=e.get(O);te.position.setFromMatrixPosition(O.matrixWorld),te.color.copy(Z).multiplyScalar(ie),te.distance=q,te.coneCos=Math.cos(O.angle),te.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),te.decay=O.decay,i.spot[_]=te;let B=O.shadow;if(O.map&&(i.spotLightMap[b]=O.map,b++,B.updateMatrices(O),O.castShadow&&N++),i.spotLightMatrix[_]=B.matrix,O.castShadow){let z=t.get(O);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,i.spotShadow[_]=z,i.spotShadowMap[_]=oe,v++}_++}else if(O.isRectAreaLight){let te=e.get(O);te.color.copy(Z).multiplyScalar(ie),te.halfWidth.set(O.width*.5,0,0),te.halfHeight.set(0,O.height*.5,0),i.rectArea[y]=te,y++}else if(O.isPointLight){let te=e.get(O);if(te.color.copy(O.color).multiplyScalar(O.intensity),te.distance=O.distance,te.decay=O.decay,O.castShadow){let B=O.shadow,z=t.get(O);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,z.shadowCameraNear=B.camera.near,z.shadowCameraFar=B.camera.far,i.pointShadow[d]=z,i.pointShadowMap[d]=oe,i.pointShadowMatrix[d]=O.shadow.matrix,E++}i.point[d]=te,d++}else if(O.isHemisphereLight){let te=e.get(O);te.skyColor.copy(O.color).multiplyScalar(ie),te.groundColor.copy(O.groundColor).multiplyScalar(ie),i.hemi[M]=te,M++}}y>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=p,i.ambient[2]=m;let U=i.hash;(U.sunLength!==u||U.directionalLength!==g||U.pointLength!==d||U.spotLength!==_||U.rectAreaLength!==y||U.hemiLength!==M||U.numSunShadows!==f||U.numDirectionalShadows!==w||U.numPointShadows!==E||U.numSpotShadows!==v||U.numSpotMaps!==b||U.numLightProbes!==R)&&(i.sun.length=u,i.directional.length=g,i.spot.length=_,i.rectArea.length=y,i.point.length=d,i.hemi.length=M,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-N,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=R,U.sunLength=u,U.directionalLength=g,U.pointLength=d,U.spotLength=_,U.rectAreaLength=y,U.hemiLength=M,U.numSunShadows=f,U.numDirectionalShadows=w,U.numPointShadows=E,U.numSpotShadows=v,U.numSpotMaps=b,U.numLightProbes=R,i.version=Fy++)}function l(h,c){let p=0,m=0,u=0,f=0,S=0,g=0,d=c.matrixWorldInverse;for(let _=0,y=h.length;_<y;_++){let M=h[_];if(M.isSunLight){let w=i.sun[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),p++}else if(M.isDirectionalLight){let w=i.directional[m];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),m++}else if(M.isSpotLight){let w=i.spot[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),f++}else if(M.isRectAreaLight){let w=i.rectArea[S];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),n.identity(),a.copy(M.matrixWorld),a.premultiply(d),n.extractRotation(a),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(n),w.halfHeight.applyMatrix4(n),S++}else if(M.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),u++}else if(M.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),g++}}}return{setup:o,setupView:l,state:i}}function jp(r){let e=new zy(r),t=[],i=[],s=[];function a(p){c.camera=p,t.length=0,i.length=0,s.length=0}function n(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function h(p){e.setupView(t,p)}let c={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:l,setupLightsView:h,pushLight:n,pushShadow:o}}function Gy(r){let e=new WeakMap;function t(s,a=0){let n=e.get(s),o;return n===void 0?(o=new jp(r),e.set(s,[o])):a>=n.length?(o=new jp(r),n.push(o)):o=n[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ky=`uniform sampler2D shadow_pass;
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
}`,Vy=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Wy=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],qp=new nt,On=new C,ou=new C;function Xy(r,e,t){let i=new Qi,s=new ue,a=new ue,n=new Nt,o=new pl,l=new ml,h={},c=t.maxTextureSize,p={[ki]:$t,[$t]:ki,[Vi]:Vi},m=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Hy,fragmentShader:ky}),u=m.clone();u.defines.HORIZONTAL_PASS=1;let f=new Pt;f.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ct(f,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let d=this.type;this.render=function(E,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Id&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let N=r.getRenderTarget(),R=r.getActiveCubeFace(),U=r.getActiveMipmapLevel(),G=r.state;G.setBlending(bs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let X=d!==this.type;X&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(Z=>Z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,Z=E.length;O<Z;O++){let ie=E[O],q=ie.shadow;if(q===void 0){Qe("WebGLShadowMap:",ie,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let oe=q.getFrameExtents();s.multiply(oe),a.copy(q.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(a.x=Math.floor(c/oe.x),s.x=a.x*oe.x,q.mapSize.x=a.x),s.y>c&&(a.y=Math.floor(c/oe.y),s.y=a.y*oe.y,q.mapSize.y=a.y));let te=r.state.buffers.depth.getReversed();if(q.camera._reversedDepth=te,q.map===null||X===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===va){if(ie.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new _i(s.x,s.y,{format:rs,type:Ii,minFilter:si,magFilter:si,generateMipmaps:!1}),q.map.texture.name=ie.name+".shadowMap",q.map.depthTexture=new Nr(s.x,s.y,Wi),q.map.depthTexture.name=ie.name+".shadowMapDepth",q.map.depthTexture.format=Ir,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ri,q.map.depthTexture.magFilter=ri}else ie.isPointLight?(q.map=new Bn(s.x),q.map.depthTexture=new sn(s.x,rr)):(q.map=new _i(s.x,s.y),q.map.depthTexture=new Nr(s.x,s.y,rr)),q.map.depthTexture.name=ie.name+".shadowMap",q.map.depthTexture.format=Ir,this.type===Ss?(q.map.depthTexture.compareFunction=te?Yh:qh,q.map.depthTexture.minFilter=si,q.map.depthTexture.magFilter=si):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ri,q.map.depthTexture.magFilter=ri);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let B=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();ie.isPointLight!==!0&&q.updateMatrices(ie,b);let z=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let ae=0;ae<B;ae++){let ye=q.getCamera(ae);if(ie.isPointLight){let j=q.camera,ce=q.matrix,Te=ie.distance||j.far;Te!==j.far&&(j.far=Te,j.updateProjectionMatrix()),On.setFromMatrixPosition(ie.matrixWorld),j.position.copy(On),ou.copy(j.position),ou.add(Vy[ae]),j.up.copy(Wy[ae]),j.lookAt(ou),j.updateMatrixWorld(),ce.makeTranslation(-On.x,-On.y,-On.z),qp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),q._frustum.setFromProjectionMatrix(qp,j.coordinateSystem,j.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)r.setRenderTarget(q.map,ae),r.clear();else{ae===0&&(r.setRenderTarget(q.map),r.clear());let j=q.getViewport(ae);n.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),G.viewport(n)}i=q.getFrustum(ae),M(v,b,ye,ie,z,this.type)}q.isPointLightShadow!==!0&&this.type===va&&_(q,b),q.needsUpdate=!1}d=this.type,g.needsUpdate=!1,r.setRenderTarget(N,R,U)};function _(E,v){let b=e.update(S);m.defines.VSM_SAMPLES!==E.blurSamples&&(m.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,m.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new _i(s.x,s.y,{format:rs,type:Ii}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),m.uniforms.shadow_pass.value=E.map.depthTexture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(v,null,b,m,S,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(v,null,b,u,S,null)}function y(E,v,b,N){let R=null,U=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)R=U;else if(R=b.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let G=R.uuid,X=v.uuid,O=h[G];O===void 0&&(O={},h[G]=O);let Z=O[X];Z===void 0&&(Z=R.clone(),O[X]=Z,v.addEventListener("dispose",w)),R=Z}if(R.visible=v.visible,R.wireframe=v.wireframe,N===va?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:p[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=r.properties.get(R);G.light=b}return R}function M(E,v,b,N,R,U){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===va)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let X=e.update(E),O=E.material;if(Array.isArray(O)){let Z=X.groups;for(let ie=0,q=Z.length;ie<q;ie++){let oe=Z[ie],te=O[oe.materialIndex];if(te&&te.visible){let B=y(E,te,N,U);E.onBeforeShadow(r,E,v,b,X,B,oe),r.renderBufferDirect(b,null,X,B,E,oe),E.onAfterShadow(r,E,v,b,X,B,oe)}}}else if(O.visible){let Z=y(E,O,N,U);E.onBeforeShadow(r,E,v,b,X,Z,null),r.renderBufferDirect(b,null,X,Z,E,null),E.onAfterShadow(r,E,v,b,X,Z,null)}}let G=E.children;for(let X=0,O=G.length;X<O;X++)M(G[X],v,b,N,R,U)}function w(E){E.target.removeEventListener("dispose",w);for(let v in h){let b=h[v],N=E.target.uuid;N in b&&(b[N].dispose(),delete b[N])}}}function jy(r,e){function t(){let L=!1,Q=new Nt,pe=null,_e=new Nt(0,0,0,0);return{setMask:function(Re){pe!==Re&&!L&&(r.colorMask(Re,Re,Re,Re),pe=Re)},setLocked:function(Re){L=Re},setClear:function(Re,xe,qe,Ie,je){je===!0&&(Re*=Ie,xe*=Ie,qe*=Ie),Q.set(Re,xe,qe,Ie),_e.equals(Q)===!1&&(r.clearColor(Re,xe,qe,Ie),_e.copy(Q))},reset:function(){L=!1,pe=null,_e.set(-1,0,0,0)}}}function i(){let L=!1,Q=!1,pe=null,_e=null,Re=null;return{setReversed:function(xe){if(Q!==xe){let qe=e.get("EXT_clip_control");xe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),Q=xe;let Ie=Re;Re=null,this.setClear(Ie)}},getReversed:function(){return Q},setTest:function(xe){xe?ve(r.DEPTH_TEST):Ne(r.DEPTH_TEST)},setMask:function(xe){pe!==xe&&!L&&(r.depthMask(xe),pe=xe)},setFunc:function(xe){if(Q&&(xe=up[xe]),_e!==xe){switch(xe){case Oo:r.depthFunc(r.NEVER);break;case Fo:r.depthFunc(r.ALWAYS);break;case Bo:r.depthFunc(r.LESS);break;case Qs:r.depthFunc(r.LEQUAL);break;case zo:r.depthFunc(r.EQUAL);break;case Go:r.depthFunc(r.GEQUAL);break;case Ho:r.depthFunc(r.GREATER);break;case ko:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}_e=xe}},setLocked:function(xe){L=xe},setClear:function(xe){Re!==xe&&(Re=xe,Q&&(xe=1-xe),r.clearDepth(xe))},reset:function(){L=!1,pe=null,_e=null,Re=null,Q=!1}}}function s(){let L=!1,Q=null,pe=null,_e=null,Re=null,xe=null,qe=null,Ie=null,je=null;return{setTest:function(et){L||(et?ve(r.STENCIL_TEST):Ne(r.STENCIL_TEST))},setMask:function(et){Q!==et&&!L&&(r.stencilMask(et),Q=et)},setFunc:function(et,gt,Ge){(pe!==et||_e!==gt||Re!==Ge)&&(r.stencilFunc(et,gt,Ge),pe=et,_e=gt,Re=Ge)},setOp:function(et,gt,Ge){(xe!==et||qe!==gt||Ie!==Ge)&&(r.stencilOp(et,gt,Ge),xe=et,qe=gt,Ie=Ge)},setLocked:function(et){L=et},setClear:function(et){je!==et&&(r.clearStencil(et),je=et)},reset:function(){L=!1,Q=null,pe=null,_e=null,Re=null,xe=null,qe=null,Ie=null,je=null}}}let a=new t,n=new i,o=new s,l={},h=new WeakMap,c={},p={},m={},u=new WeakMap,f=[],S=null,g=!1,d=null,_=null,y=null,M=null,w=null,E=null,v=null,b=new Ve(0,0,0),N=0,R=!1,U=null,G=null,X=null,O=null,Z=null,ie=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,oe=0,te=r.getParameter(r.VERSION);te.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(te)[1]),q=oe>=1):te.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),q=oe>=2);let B=null,z={},ae=r.getParameter(r.SCISSOR_BOX),ye=r.getParameter(r.VIEWPORT),j=new Nt().fromArray(ae),ce=new Nt().fromArray(ye);function Te(L,Q,pe,_e){let Re=new Uint8Array(4),xe=r.createTexture();r.bindTexture(L,xe),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let qe=0;qe<pe;qe++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(Q,0,r.RGBA,1,1,_e,0,r.RGBA,r.UNSIGNED_BYTE,Re):r.texImage2D(Q+qe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Re);return xe}let Ee={};Ee[r.TEXTURE_2D]=Te(r.TEXTURE_2D,r.TEXTURE_2D,1),Ee[r.TEXTURE_CUBE_MAP]=Te(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[r.TEXTURE_2D_ARRAY]=Te(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ee[r.TEXTURE_3D]=Te(r.TEXTURE_3D,r.TEXTURE_3D,1,1),a.setClear(0,0,0,1),n.setClear(1),o.setClear(0),ve(r.DEPTH_TEST),n.setFunc(Qs),we(!1),Be(Ah),ve(r.CULL_FACE),fe(bs);function ve(L){c[L]!==!0&&(r.enable(L),c[L]=!0)}function Ne(L){c[L]!==!1&&(r.disable(L),c[L]=!1)}function rt(L,Q){return m[L]!==Q?(r.bindFramebuffer(L,Q),m[L]=Q,L===r.DRAW_FRAMEBUFFER&&(m[r.FRAMEBUFFER]=Q),L===r.FRAMEBUFFER&&(m[r.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ue(L,Q){let pe=f,_e=!1;if(L){pe=u.get(Q),pe===void 0&&(pe=[],u.set(Q,pe));let Re=L.textures;if(pe.length!==Re.length||pe[0]!==r.COLOR_ATTACHMENT0){for(let xe=0,qe=Re.length;xe<qe;xe++)pe[xe]=r.COLOR_ATTACHMENT0+xe;pe.length=Re.length,_e=!0}}else pe[0]!==r.BACK&&(pe[0]=r.BACK,_e=!0);_e&&r.drawBuffers(pe)}function Oe(L){return S!==L?(r.useProgram(L),S=L,!0):!1}let he={[Ts]:r.FUNC_ADD,[Nd]:r.FUNC_SUBTRACT,[Ud]:r.FUNC_REVERSE_SUBTRACT};he[Od]=r.MIN,he[Fd]=r.MAX;let ge={[Bd]:r.ZERO,[zd]:r.ONE,[Gd]:r.SRC_COLOR,[Lh]:r.SRC_ALPHA,[jd]:r.SRC_ALPHA_SATURATE,[Wd]:r.DST_COLOR,[kd]:r.DST_ALPHA,[Hd]:r.ONE_MINUS_SRC_COLOR,[Ih]:r.ONE_MINUS_SRC_ALPHA,[Xd]:r.ONE_MINUS_DST_COLOR,[Vd]:r.ONE_MINUS_DST_ALPHA,[qd]:r.CONSTANT_COLOR,[Yd]:r.ONE_MINUS_CONSTANT_COLOR,[Zd]:r.CONSTANT_ALPHA,[Kd]:r.ONE_MINUS_CONSTANT_ALPHA};function fe(L,Q,pe,_e,Re,xe,qe,Ie,je,et){if(L===bs){g===!0&&(Ne(r.BLEND),g=!1);return}if(g===!1&&(ve(r.BLEND),g=!0),L!==Dd){if(L!==d||et!==R){if((_!==Ts||w!==Ts)&&(r.blendEquation(r.FUNC_ADD),_=Ts,w=Ts),et)switch(L){case _a:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Rh:r.blendFunc(r.ONE,r.ONE);break;case Ch:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ph:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:it("WebGLState: Invalid blending: ",L);break}else switch(L){case _a:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Rh:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Ch:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",L);break}y=null,M=null,E=null,v=null,b.set(0,0,0),N=0,d=L,R=et}return}Re=Re||Q,xe=xe||pe,qe=qe||_e,(Q!==_||Re!==w)&&(r.blendEquationSeparate(he[Q],he[Re]),_=Q,w=Re),(pe!==y||_e!==M||xe!==E||qe!==v)&&(r.blendFuncSeparate(ge[pe],ge[_e],ge[xe],ge[qe]),y=pe,M=_e,E=xe,v=qe),(Ie.equals(b)===!1||je!==N)&&(r.blendColor(Ie.r,Ie.g,Ie.b,je),b.copy(Ie),N=je),d=L,R=!1}function Ae(L,Q){L.side===Vi?Ne(r.CULL_FACE):ve(r.CULL_FACE);let pe=L.side===$t;Q&&(pe=!pe),we(pe),L.blending===_a&&L.transparent===!1?fe(bs):fe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),n.setFunc(L.depthFunc),n.setTest(L.depthTest),n.setMask(L.depthWrite),a.setMask(L.colorWrite);let _e=L.stencilWrite;o.setTest(_e),_e&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ye(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ve(r.SAMPLE_ALPHA_TO_COVERAGE):Ne(r.SAMPLE_ALPHA_TO_COVERAGE)}function we(L){U!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),U=L)}function Be(L){L!==Pd?(ve(r.CULL_FACE),L!==G&&(L===Ah?r.cullFace(r.BACK):L===Ld?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ne(r.CULL_FACE),G=L}function Xe(L){L!==X&&(q&&r.lineWidth(L),X=L)}function Ye(L,Q,pe){L?(ve(r.POLYGON_OFFSET_FILL),(O!==Q||Z!==pe)&&(O=Q,Z=pe,n.getReversed()&&(Q=-Q,pe=-pe),r.polygonOffset(Q,pe))):Ne(r.POLYGON_OFFSET_FILL)}function st(L){L?ve(r.SCISSOR_TEST):Ne(r.SCISSOR_TEST)}function at(L){L===void 0&&(L=r.TEXTURE0+ie-1),B!==L&&(r.activeTexture(L),B=L)}function ft(L,Q,pe){pe===void 0&&(B===null?pe=r.TEXTURE0+ie-1:pe=B);let _e=z[pe];_e===void 0&&(_e={type:void 0,texture:void 0},z[pe]=_e),(_e.type!==L||_e.texture!==Q)&&(B!==pe&&(r.activeTexture(pe),B=pe),r.bindTexture(L,Q||Ee[L]),_e.type=L,_e.texture=Q)}function H(){let L=z[B];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function yt(){try{r.compressedTexImage2D(...arguments)}catch(L){it("WebGLState:",L)}}function bt(){try{r.compressedTexImage3D(...arguments)}catch(L){it("WebGLState:",L)}}function Mt(){try{r.texSubImage2D(...arguments)}catch(L){it("WebGLState:",L)}}function J(){try{r.texSubImage3D(...arguments)}catch(L){it("WebGLState:",L)}}function Se(){try{r.compressedTexSubImage2D(...arguments)}catch(L){it("WebGLState:",L)}}function me(){try{r.compressedTexSubImage3D(...arguments)}catch(L){it("WebGLState:",L)}}function de(){try{r.texStorage2D(...arguments)}catch(L){it("WebGLState:",L)}}function P(){try{r.texStorage3D(...arguments)}catch(L){it("WebGLState:",L)}}function T(){try{r.texImage2D(...arguments)}catch(L){it("WebGLState:",L)}}function W(){try{r.texImage3D(...arguments)}catch(L){it("WebGLState:",L)}}function le(L){return p[L]!==void 0?p[L]:r.getParameter(L)}function re(L,Q){p[L]!==Q&&(r.pixelStorei(L,Q),p[L]=Q)}function be(L){j.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),j.copy(L))}function Y(L){ce.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),ce.copy(L))}function D(L,Q){let pe=h.get(Q);pe===void 0&&(pe=new WeakMap,h.set(Q,pe));let _e=pe.get(L);_e===void 0&&(_e=r.getUniformBlockIndex(Q,L.name),r.uniformBlockBinding(Q,_e,_e),pe.set(L,_e))}function ne(L,Q,pe){let _e=h.get(Q).get(L);l[_e]!==pe&&(r.bindBufferBase(r.UNIFORM_BUFFER,_e,pe),l[_e]=pe)}function F(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),c={},p={},B=null,z={},m={},l={},u=new WeakMap,f=[],S=null,g=!1,d=null,_=null,y=null,M=null,w=null,E=null,v=null,b=new Ve(0,0,0),N=0,R=!1,U=null,G=null,X=null,O=null,Z=null,j.set(0,0,r.canvas.width,r.canvas.height),ce.set(0,0,r.canvas.width,r.canvas.height),a.reset(),n.reset(),o.reset()}return{buffers:{color:a,depth:n,stencil:o},enable:ve,disable:Ne,bindFramebuffer:rt,drawBuffers:Ue,useProgram:Oe,setBlending:fe,setMaterial:Ae,setFlipSided:we,setCullFace:Be,setLineWidth:Xe,setPolygonOffset:Ye,setScissorTest:st,activeTexture:at,bindTexture:ft,unbindTexture:H,compressedTexImage2D:yt,compressedTexImage3D:bt,texImage2D:T,texImage3D:W,pixelStorei:re,getParameter:le,updateUBOMapping:D,uniformBlockBinding:ne,texStorage2D:de,texStorage3D:P,texSubImage2D:Mt,texSubImage3D:J,compressedTexSubImage2D:Se,compressedTexSubImage3D:me,scissor:be,viewport:Y,reset:F}}function qy(r,e,t,i,s,a,n){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ue,c=new WeakMap,p=new Set,m,u=new WeakMap,f=new Set,S=new FinalizationRegistry(P=>f.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,T){return g?new OffscreenCanvas(P,T):Za("canvas")}function _(P,T,W){let le=1,re=de(P);if((re.width>W||re.height>W)&&(le=W/Math.max(re.width,re.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let be=Math.floor(le*re.width),Y=Math.floor(le*re.height);m===void 0&&(m=d(be,Y));let D=T?d(be,Y):m;return D.width=be,D.height=Y,D.getContext("2d").drawImage(P,0,0,be,Y),Qe("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+be+"x"+Y+")."),D}else return"data"in P&&Qe("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),P;return P}function y(P){return P.generateMipmaps}function M(P){r.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(P,T,W,le,re,be=!1){if(P!==null){if(r[P]!==void 0)return r[P];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y;le&&(Y=e.get("EXT_texture_norm16"),Y||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=T;if(T===r.RED&&(W===r.FLOAT&&(D=r.R32F),W===r.HALF_FLOAT&&(D=r.R16F),W===r.UNSIGNED_BYTE&&(D=r.R8),W===r.UNSIGNED_SHORT&&Y&&(D=Y.R16_EXT),W===r.SHORT&&Y&&(D=Y.R16_SNORM_EXT)),T===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(D=r.R8UI),W===r.UNSIGNED_SHORT&&(D=r.R16UI),W===r.UNSIGNED_INT&&(D=r.R32UI),W===r.BYTE&&(D=r.R8I),W===r.SHORT&&(D=r.R16I),W===r.INT&&(D=r.R32I)),T===r.RG&&(W===r.FLOAT&&(D=r.RG32F),W===r.HALF_FLOAT&&(D=r.RG16F),W===r.UNSIGNED_BYTE&&(D=r.RG8),W===r.UNSIGNED_SHORT&&Y&&(D=Y.RG16_EXT),W===r.SHORT&&Y&&(D=Y.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(D=r.RG8UI),W===r.UNSIGNED_SHORT&&(D=r.RG16UI),W===r.UNSIGNED_INT&&(D=r.RG32UI),W===r.BYTE&&(D=r.RG8I),W===r.SHORT&&(D=r.RG16I),W===r.INT&&(D=r.RG32I)),T===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(D=r.RGB8UI),W===r.UNSIGNED_SHORT&&(D=r.RGB16UI),W===r.UNSIGNED_INT&&(D=r.RGB32UI),W===r.BYTE&&(D=r.RGB8I),W===r.SHORT&&(D=r.RGB16I),W===r.INT&&(D=r.RGB32I)),T===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(D=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(D=r.RGBA16UI),W===r.UNSIGNED_INT&&(D=r.RGBA32UI),W===r.BYTE&&(D=r.RGBA8I),W===r.SHORT&&(D=r.RGBA16I),W===r.INT&&(D=r.RGBA32I)),T===r.RGB&&(W===r.UNSIGNED_SHORT&&Y&&(D=Y.RGB16_EXT),W===r.SHORT&&Y&&(D=Y.RGB16_SNORM_EXT),W===r.UNSIGNED_INT_5_9_9_9_REV&&(D=r.RGB9_E5),W===r.UNSIGNED_INT_10F_11F_11F_REV&&(D=r.R11F_G11F_B10F)),T===r.RGBA){let ne=be?Ya:_t.getTransfer(re);W===r.FLOAT&&(D=r.RGBA32F),W===r.HALF_FLOAT&&(D=r.RGBA16F),W===r.UNSIGNED_BYTE&&(D=ne===Ct?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT&&Y&&(D=Y.RGBA16_EXT),W===r.SHORT&&Y&&(D=Y.RGBA16_SNORM_EXT),W===r.UNSIGNED_SHORT_4_4_4_4&&(D=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(D=r.RGB5_A1)}return(D===r.R16F||D===r.R32F||D===r.RG16F||D===r.RG32F||D===r.RGBA16F||D===r.RGBA32F)&&e.get("EXT_color_buffer_float"),D}function v(P,T){let W;return P?T===null||T===rr||T===ws?W=r.DEPTH24_STENCIL8:T===Wi?W=r.DEPTH32F_STENCIL8:T===xa&&(W=r.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===rr||T===ws?W=r.DEPTH_COMPONENT24:T===Wi?W=r.DEPTH_COMPONENT32F:T===xa&&(W=r.DEPTH_COMPONENT16),W}function b(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==ri&&P.minFilter!==si?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function N(P){let T=new WeakRef(P);i.get(P).__ref=T,f.add(T),S.register(P,T,T)}function R(P){let T=i.get(P).__ref;T!==void 0&&(f.delete(T),S.unregister(T))}function U(P){X(P.target)}function G(P){O(P.target)}function X(P){P.removeEventListener("dispose",U),R(P),ie(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&p.delete(P)}function O(P){P.removeEventListener("dispose",G),R(P),oe(P)}function Z(){for(let P of f){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):X(T))}f.clear(),p.clear()}function ie(P){let T=i.get(P);if(T.__webglInit===void 0)return;let W=P.source,le=u.get(W);if(le){let re=le[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&q(P),Object.keys(le).length===0&&u.delete(W)}i.remove(P)}function q(P){let T=i.get(P);r.deleteTexture(T.__webglTexture);let W=P.source,le=u.get(W);delete le[T.__cacheKey],n.memory.textures--}function oe(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&X(W),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let be=0;be<T.__webglFramebuffer[re].length;be++)r.deleteFramebuffer(T.__webglFramebuffer[re][be]);else r.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)r.deleteFramebuffer(T.__webglFramebuffer[re]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let le=P.textures;for(let re=0,be=le.length;re<be;re++){let Y=i.get(le[re]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),n.memory.textures--),i.remove(le[re])}i.remove(P)}let te=0;function B(){te=0}function z(){return te}function ae(P){te=P}function ye(){let P=te;return P>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,P}function j(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ce(P,T){let W=i.get(P);if(P.isVideoTexture&&Se(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let le=P.image;if(le===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(W,P,T);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+T)}function Te(P,T){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Ae(W,P,T);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+T)}function Ee(P,T){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Ae(W,P,T);return}t.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+T)}function ve(P,T){let W=i.get(P);if(P.version>0&&W.__version!==P.version){we(W,P,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+T)}let Ne={[Lr]:r.REPEAT,[bi]:r.CLAMP_TO_EDGE,[Vo]:r.MIRRORED_REPEAT},rt={[ri]:r.NEAREST,[Qd]:r.NEAREST_MIPMAP_NEAREST,[En]:r.NEAREST_MIPMAP_LINEAR,[si]:r.LINEAR,[Cl]:r.LINEAR_MIPMAP_NEAREST,[Ur]:r.LINEAR_MIPMAP_LINEAR},Ue={[ip]:r.NEVER,[Zh]:r.ALWAYS,[rp]:r.LESS,[qh]:r.LEQUAL,[sp]:r.EQUAL,[Yh]:r.GEQUAL,[ap]:r.GREATER,[np]:r.NOTEQUAL};function Oe(P,T){if(T.type===Wi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===si||T.magFilter===Cl||T.magFilter===En||T.magFilter===Ur||T.minFilter===si||T.minFilter===Cl||T.minFilter===En||T.minFilter===Ur)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,Ne[T.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,Ne[T.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,Ne[T.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,rt[T.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,rt[T.minFilter]),T.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ri||T.minFilter!==En&&T.minFilter!==Ur||T.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function he(P,T){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",U),N(T));let le=T.source,re=u.get(le);re===void 0&&(re={},u.set(le,re));let be=j(T);if(be!==P.__cacheKey){re[be]===void 0&&(re[be]={texture:r.createTexture(),usedTimes:0},n.memory.textures++,W=!0),re[be].usedTimes++;let Y=re[P.__cacheKey];Y!==void 0&&(re[P.__cacheKey].usedTimes--,Y.usedTimes===0&&q(T)),P.__cacheKey=be,P.__webglTexture=re[be].texture}return W}function ge(P,T,W){return Math.floor(Math.floor(P/W)/T)}function fe(P,T,W,le){let re=P.updateRanges;if(re.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,W,le,T.data);else{re.sort((F,L)=>F.start-L.start);let be=0;for(let F=1;F<re.length;F++){let L=re[be],Q=re[F],pe=L.start+L.count,_e=ge(Q.start,T.width,4),Re=ge(L.start,T.width,4);Q.start<=pe+1&&_e===Re&&ge(Q.start+Q.count-1,T.width,4)===_e?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++be,re[be]=Q)}re.length=be+1;let Y=t.getParameter(r.UNPACK_ROW_LENGTH),D=t.getParameter(r.UNPACK_SKIP_PIXELS),ne=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let F=0,L=re.length;F<L;F++){let Q=re[F],pe=Math.floor(Q.start/4),_e=Math.ceil(Q.count/4),Re=pe%T.width,xe=Math.floor(pe/T.width),qe=_e;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(r.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(r.TEXTURE_2D,0,Re,xe,qe,1,W,le,T.data)}P.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Y),t.pixelStorei(r.UNPACK_SKIP_PIXELS,D),t.pixelStorei(r.UNPACK_SKIP_ROWS,ne)}}function Ae(P,T,W){let le=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=r.TEXTURE_3D);let re=he(P,T),be=T.source;t.bindTexture(le,P.__webglTexture,r.TEXTURE0+W);let Y=i.get(be);if(be.version!==Y.__version||re===!0){if(t.activeTexture(r.TEXTURE0+W),!(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)){let Ie=_t.getPrimaries(_t.workingColorSpace),je=T.colorSpace===Fr?null:_t.getPrimaries(T.colorSpace),et=T.colorSpace===Fr||Ie===je?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let D=_(T.image,!1,s.maxTextureSize);D=me(T,D);let ne=a.convert(T.format,T.colorSpace),F=a.convert(T.type),L=E(T.internalFormat,ne,F,T.normalized,T.colorSpace,T.isVideoTexture);Oe(le,T);let Q,pe=T.mipmaps,_e=T.isVideoTexture!==!0,Re=Y.__version===void 0||re===!0,xe=be.dataReady,qe=b(T,D);if(T.isDepthTexture)L=v(T.format===Or,T.type),Re&&(_e?t.texStorage2D(r.TEXTURE_2D,1,L,D.width,D.height):t.texImage2D(r.TEXTURE_2D,0,L,D.width,D.height,0,ne,F,null));else if(T.isDataTexture)if(pe.length>0){_e&&Re&&t.texStorage2D(r.TEXTURE_2D,qe,L,pe[0].width,pe[0].height);for(let Ie=0,je=pe.length;Ie<je;Ie++)Q=pe[Ie],_e?xe&&t.texSubImage2D(r.TEXTURE_2D,Ie,0,0,Q.width,Q.height,ne,F,Q.data):t.texImage2D(r.TEXTURE_2D,Ie,L,Q.width,Q.height,0,ne,F,Q.data);T.generateMipmaps=!1}else _e?(Re&&t.texStorage2D(r.TEXTURE_2D,qe,L,D.width,D.height),xe&&fe(T,D,ne,F)):t.texImage2D(r.TEXTURE_2D,0,L,D.width,D.height,0,ne,F,D.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_e&&Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,qe,L,pe[0].width,pe[0].height,D.depth);for(let Ie=0,je=pe.length;Ie<je;Ie++)if(Q=pe[Ie],T.format!==Di)if(ne!==null)if(_e){if(xe)if(T.layerUpdates.size>0){let et=au(Q.width,Q.height,T.format,T.type);for(let gt of T.layerUpdates){let Ge=Q.data.subarray(gt*et/Q.data.BYTES_PER_ELEMENT,(gt+1)*et/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ie,0,0,gt,Q.width,Q.height,1,ne,Ge)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ie,0,0,0,Q.width,Q.height,D.depth,ne,Q.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ie,L,Q.width,Q.height,D.depth,0,Q.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?xe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Ie,0,0,0,Q.width,Q.height,D.depth,ne,F,Q.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Ie,L,Q.width,Q.height,D.depth,0,ne,F,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_e&&Re&&t.texStorage2D(r.TEXTURE_2D,qe,L,pe[0].width,pe[0].height);for(let Ie=0,je=pe.length;Ie<je;Ie++)Q=pe[Ie],T.format!==Di?ne!==null?_e?xe&&t.compressedTexSubImage2D(r.TEXTURE_2D,Ie,0,0,Q.width,Q.height,ne,Q.data):t.compressedTexImage2D(r.TEXTURE_2D,Ie,L,Q.width,Q.height,0,Q.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?xe&&t.texSubImage2D(r.TEXTURE_2D,Ie,0,0,Q.width,Q.height,ne,F,Q.data):t.texImage2D(r.TEXTURE_2D,Ie,L,Q.width,Q.height,0,ne,F,Q.data)}else if(T.isDataArrayTexture)if(_e){if(Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,qe,L,D.width,D.height,D.depth),xe)if(T.layerUpdates.size>0){let Ie=au(D.width,D.height,T.format,T.type);for(let je of T.layerUpdates){let et=D.data.subarray(je*Ie/D.data.BYTES_PER_ELEMENT,(je+1)*Ie/D.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,je,D.width,D.height,1,ne,F,et)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,ne,F,D.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,L,D.width,D.height,D.depth,0,ne,F,D.data);else if(T.isData3DTexture)_e?(Re&&t.texStorage3D(r.TEXTURE_3D,qe,L,D.width,D.height,D.depth),xe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,ne,F,D.data)):t.texImage3D(r.TEXTURE_3D,0,L,D.width,D.height,D.depth,0,ne,F,D.data);else if(T.isFramebufferTexture){if(Re)if(_e)t.texStorage2D(r.TEXTURE_2D,qe,L,D.width,D.height);else{let Ie=D.width,je=D.height;for(let et=0;et<qe;et++)t.texImage2D(r.TEXTURE_2D,et,L,Ie,je,0,ne,F,null),Ie>>=1,je>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){let Ie=r.canvas;if(Ie.hasAttribute("layoutsubtree")||Ie.setAttribute("layoutsubtree","true"),D.parentNode!==Ie){Ie.appendChild(D),p.add(T),Ie.onpaint=je=>{let et=je.changedElements;for(let gt of p)et.includes(gt.image)&&(gt.needsUpdate=!0)},Ie.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,D);else{let je=r.RGBA,et=r.RGBA,gt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,je,et,gt,D)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(pe.length>0){if(_e&&Re){let Ie=de(pe[0]);t.texStorage2D(r.TEXTURE_2D,qe,L,Ie.width,Ie.height)}for(let Ie=0,je=pe.length;Ie<je;Ie++)Q=pe[Ie],_e?xe&&t.texSubImage2D(r.TEXTURE_2D,Ie,0,0,ne,F,Q):t.texImage2D(r.TEXTURE_2D,Ie,L,ne,F,Q);T.generateMipmaps=!1}else if(_e){if(Re){let Ie=de(D);t.texStorage2D(r.TEXTURE_2D,qe,L,Ie.width,Ie.height)}xe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ne,F,D)}else t.texImage2D(r.TEXTURE_2D,0,L,ne,F,D);y(T)&&T.mipmapsAutoUpdate===!0&&M(le),Y.__version=be.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function we(P,T,W){if(T.image.length!==6)return;let le=he(P,T),re=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+W);let be=i.get(re);if(re.version!==be.__version||le===!0){t.activeTexture(r.TEXTURE0+W);let Y=_t.getPrimaries(_t.workingColorSpace),D=T.colorSpace===Fr?null:_t.getPrimaries(T.colorSpace),ne=T.colorSpace===Fr||Y===D?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let F=T.isCompressedTexture||T.image[0].isCompressedTexture,L=T.image[0]&&T.image[0].isDataTexture,Q=[];for(let Ge=0;Ge<6;Ge++)!F&&!L?Q[Ge]=_(T.image[Ge],!0,s.maxCubemapSize):Q[Ge]=L?T.image[Ge].image:T.image[Ge],Q[Ge]=me(T,Q[Ge]);let pe=Q[0],_e=a.convert(T.format,T.colorSpace),Re=a.convert(T.type),xe=E(T.internalFormat,_e,Re,T.normalized,T.colorSpace),qe=T.isVideoTexture!==!0,Ie=be.__version===void 0||le===!0,je=re.dataReady,et=b(T,pe);Oe(r.TEXTURE_CUBE_MAP,T);let gt;if(T.isDepthTexture){if(xe=v(T.format===Or,T.type),Ie)if(qe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,xe,pe.width,pe.height);else for(let Ge=0;Ge<6;Ge++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,xe,pe.width,pe.height,0,_e,Re,null)}else if(F){qe&&Ie&&t.texStorage2D(r.TEXTURE_CUBE_MAP,et,xe,pe.width,pe.height);for(let Ge=0;Ge<6;Ge++){gt=Q[Ge].mipmaps;for(let Ft=0;Ft<gt.length;Ft++){let Lt=gt[Ft];T.format!==Di?_e!==null?qe?je&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft,0,0,Lt.width,Lt.height,_e,Lt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft,xe,Lt.width,Lt.height,0,Lt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?je&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft,0,0,Lt.width,Lt.height,_e,Re,Lt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft,xe,Lt.width,Lt.height,0,_e,Re,Lt.data)}}}else{if(gt=T.mipmaps,qe&&Ie){gt.length>0&&et++;let Ge=de(Q[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,et,xe,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(L){qe?je&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,Q[Ge].width,Q[Ge].height,_e,Re,Q[Ge].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,xe,Q[Ge].width,Q[Ge].height,0,_e,Re,Q[Ge].data);for(let Ft=0;Ft<gt.length;Ft++){let Lt=gt[Ft].image[Ge].image;qe?je&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft+1,0,0,Lt.width,Lt.height,_e,Re,Lt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft+1,xe,Lt.width,Lt.height,0,_e,Re,Lt.data)}}else{qe?je&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,_e,Re,Q[Ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,xe,_e,Re,Q[Ge]);for(let Ft=0;Ft<gt.length;Ft++){let Lt=gt[Ft];qe?je&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft+1,0,0,_e,Re,Lt.image[Ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ft+1,xe,_e,Re,Lt.image[Ge])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),be.__version=re.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Be(P,T,W,le,re,be){let Y=a.convert(W.format,W.colorSpace),D=a.convert(W.type),ne=E(W.internalFormat,Y,D,W.normalized,W.colorSpace),F=i.get(T),L=i.get(W);if(L.__renderTarget=T,!F.__hasExternalTextures){let Q=Math.max(1,T.width>>be),pe=Math.max(1,T.height>>be);re===r.TEXTURE_3D||re===r.TEXTURE_2D_ARRAY?t.texImage3D(re,be,ne,Q,pe,T.depth,0,Y,D,null):t.texImage2D(re,be,ne,Q,pe,0,Y,D,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),J(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,le,re,L.__webglTexture,0,Mt(T)):(re===r.TEXTURE_2D||re>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,le,re,L.__webglTexture,be),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Xe(P,T,W){if(r.bindRenderbuffer(r.RENDERBUFFER,P),T.depthBuffer){let le=T.depthTexture,re=le&&le.isDepthTexture?le.type:null,be=v(T.stencilBuffer,re),Y=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;J(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Mt(T),be,T.width,T.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,Mt(T),be,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,be,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Y,r.RENDERBUFFER,P)}else{let le=T.textures;for(let re=0;re<le.length;re++){let be=le[re],Y=a.convert(be.format,be.colorSpace),D=a.convert(be.type),ne=E(be.internalFormat,Y,D,be.normalized,be.colorSpace);J(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Mt(T),ne,T.width,T.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,Mt(T),ne,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ne,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ye(P,T,W){let le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(T.depthTexture);re.__renderTarget=T;let be=le?T.depthTexture.image[0]:T.depthTexture.image;(!re.__webglTexture||be.width!==T.width||be.height!==T.height)&&(be.width=T.width,be.height=T.height,T.depthTexture.needsUpdate=!0),le?ve(T.depthTexture,0):ce(T.depthTexture,0);let Y=re.__webglTexture,D=Mt(T),ne=le?r.TEXTURE_CUBE_MAP_POSITIVE_X+W:r.TEXTURE_2D,F=T.depthTexture.format===Or?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ir)J(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,F,ne,Y,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,F,ne,Y,0);else if(T.depthTexture.format===Or)J(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,F,ne,Y,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,F,ne,Y,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(P){let T=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let le=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){let re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",re)};le.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=le}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let le=0;le<6;le++)Ye(T.__webglFramebuffer[le],P,le);else P.texture.mipmaps.length>0?Ye(T.__webglFramebuffer[0],P,0):Ye(T.__webglFramebuffer,P,0);else if(W){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=r.createRenderbuffer(),Xe(T.__webglDepthbuffer[le],P,!1);else{let re=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer[le];r.bindRenderbuffer(r.RENDERBUFFER,be),r.framebufferRenderbuffer(r.FRAMEBUFFER,re,r.RENDERBUFFER,be)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Xe(T.__webglDepthbuffer,P,!1);else{let le=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,re),r.framebufferRenderbuffer(r.FRAMEBUFFER,le,r.RENDERBUFFER,re)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function at(P,T,W){let le=i.get(P);T!==void 0&&Be(le.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&st(P)}function ft(P){let T=P.texture,W=i.get(P),le=i.get(T);P.addEventListener("dispose",G),N(P);let re=P.textures,be=P.isWebGLCubeRenderTarget===!0,Y=re.length>1;if(Y||(le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture()),le.__version=T.version,n.memory.textures++),be){W.__webglFramebuffer=[];for(let D=0;D<6;D++)if(T.mipmaps.length>0){W.__webglFramebuffer[D]=[];for(let ne=0;ne<T.mipmaps.length;ne++)W.__webglFramebuffer[D][ne]=r.createFramebuffer()}else W.__webglFramebuffer[D]=r.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let D=0;D<T.mipmaps.length;D++)W.__webglFramebuffer[D]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(Y)for(let D=0,ne=re.length;D<ne;D++){let F=i.get(re[D]);F.__webglTexture===void 0&&(F.__webglTexture=r.createTexture(),n.memory.textures++)}if(P.samples>0&&J(P)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let D=0;D<re.length;D++){let ne=re[D];W.__webglColorRenderbuffer[D]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[D]);let F=a.convert(ne.format,ne.colorSpace),L=a.convert(ne.type),Q=E(ne.internalFormat,F,L,ne.normalized,ne.colorSpace,P.isXRRenderTarget===!0),pe=Mt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,pe,Q,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,W.__webglColorRenderbuffer[D])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),Xe(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(be){t.bindTexture(r.TEXTURE_CUBE_MAP,le.__webglTexture),Oe(r.TEXTURE_CUBE_MAP,T);for(let D=0;D<6;D++)if(T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)Be(W.__webglFramebuffer[D][ne],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,ne);else Be(W.__webglFramebuffer[D],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);y(T)?M(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Y){for(let D=0,ne=re.length;D<ne;D++){let F=re[D],L=i.get(F),Q=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Q,L.__webglTexture),Oe(Q,F),Be(W.__webglFramebuffer,P,F,r.COLOR_ATTACHMENT0+D,Q,0),y(F)&&M(Q)}t.unbindTexture()}else{let D=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(D,le.__webglTexture),Oe(D,T),T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)Be(W.__webglFramebuffer[ne],P,T,r.COLOR_ATTACHMENT0,D,ne);else Be(W.__webglFramebuffer,P,T,r.COLOR_ATTACHMENT0,D,0);y(T)?M(D):T.mipmaps.length>0&&r.texParameteri(D,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&st(P)}function H(P){let T=P.textures;for(let W=0,le=T.length;W<le;W++){let re=T[W];if(y(re)&&re.mipmapsAutoUpdate===!0){let be=w(P),Y=i.get(re).__webglTexture;t.bindTexture(be,Y),M(be),t.unbindTexture()}}}let yt=[];function bt(P){if(P.samples>0){if(J(P)===!1){let T=P.textures,W=P.width,le=P.height,re=r.COLOR_BUFFER_BIT,be=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=i.get(P),D=T.length>1;if(D)for(let ne=0;ne<T.length;ne++)t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let ne=0;ne<T.length;ne++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(re|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(re|=r.STENCIL_BUFFER_BIT)),D){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Y.__webglColorRenderbuffer[ne]);let F=i.get(T[ne]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,F,0)}r.blitFramebuffer(0,0,W,le,0,0,W,le,re,r.NEAREST),l===!0&&(yt.length=0,yt.push(r.COLOR_ATTACHMENT0+ne),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&yt.push(be),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),D)for(let ne=0;ne<T.length;ne++){t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.RENDERBUFFER,Y.__webglColorRenderbuffer[ne]);let F=i.get(T[ne]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.TEXTURE_2D,F,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Mt(P){return Math.min(s.maxSamples,P.samples)}function J(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Se(P){let T=n.render.frame;c.get(P)!==T&&(c.set(P,T),P.update())}function me(P,T){let W=P.colorSpace,le=P.format,re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==qa&&W!==Fr&&(_t.getTransfer(W)===Ct?(le!==Di||re!==pi)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",W)),T}function de(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=ye,this.resetTextureUnits=B,this.getTextureUnits=z,this.setTextureUnits=ae,this.setTexture2D=ce,this.setTexture2DArray=Te,this.setTexture3D=Ee,this.setTextureCube=ve,this.rebindTextures=at,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=J,this.dispose=Z}function Yy(r,e){function t(i,s=Fr){let a,n=_t.getTransfer(s);if(i===pi)return r.UNSIGNED_BYTE;if(i===Ll)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Il)return r.UNSIGNED_SHORT_5_5_5_1;if(i===kh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Vh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gh)return r.BYTE;if(i===Hh)return r.SHORT;if(i===xa)return r.UNSIGNED_SHORT;if(i===Pl)return r.INT;if(i===rr)return r.UNSIGNED_INT;if(i===Wi)return r.FLOAT;if(i===Ii)return r.HALF_FLOAT;if(i===Wh)return r.ALPHA;if(i===Xh)return r.RGB;if(i===Di)return r.RGBA;if(i===Ir)return r.DEPTH_COMPONENT;if(i===Or)return r.DEPTH_STENCIL;if(i===Dl)return r.RED;if(i===Nl)return r.RED_INTEGER;if(i===rs)return r.RG;if(i===Ul)return r.RG_INTEGER;if(i===Ol)return r.RGBA_INTEGER;if(i===wn||i===An||i===Rn||i===Cn)if(n===Ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===wn)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===An)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===wn)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===An)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rn)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cn)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fl||i===Bl||i===zl||i===Gl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Fl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===kl||i===Vl||i===Wl||i===Xl||i===Pn||i===jl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Hl||i===kl)return n===Ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Vl)return n===Ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wl)return a.COMPRESSED_R11_EAC;if(i===Xl)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Pn)return a.COMPRESSED_RG11_EAC;if(i===jl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ql||i===Yl||i===Zl||i===Kl||i===Jl||i===$l||i===Ql||i===ec||i===tc||i===ic||i===rc||i===sc||i===ac||i===nc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ql)return n===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return n===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return n===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return n===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jl)return n===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$l)return n===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ql)return n===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ec)return n===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tc)return n===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ic)return n===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rc)return n===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sc)return n===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ac)return n===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nc)return n===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===lc||i===cc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===oc)return n===Ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hc||i===uc||i===Ln||i===dc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===hc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===uc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ln)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ws?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var Zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ky=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new an(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Hi({vertexShader:Zy,fragmentShader:Ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new ir(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends Ji{constructor(e,t){super();let i=this,s=null,a=1,n=null,o="local-floor",l=1,h=null,c=null,p=null,m=null,u=null,f=null,S=typeof XRWebGLBinding<"u",g=new mu,d={},_=t.getContextAttributes(),y=null,M=null,w=[],E=[],v=new ue,b=null,N=null,R=new ui;R.viewport=new Nt;let U=new ui;U.viewport=new Nt;let G=[R,U],X=new El,O=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ce=w[j];return ce===void 0&&(ce=new na,w[j]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(j){let ce=w[j];return ce===void 0&&(ce=new na,w[j]=ce),ce.getGripSpace()},this.getHand=function(j){let ce=w[j];return ce===void 0&&(ce=new na,w[j]=ce),ce.getHandSpace()};function ie(j){let ce=E.indexOf(j.inputSource);if(ce===-1)return;let Te=w[ce];Te!==void 0&&(Te.update(j.inputSource,j.frame,h||n),Te.dispatchEvent({type:j.type,data:j.inputSource}))}function q(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",oe);for(let j=0;j<w.length;j++){let ce=E[j];ce!==null&&(E[j]=null,w[j].disconnect(ce))}O=null,Z=null,g.reset();for(let j in d)delete d[j];if(e.setRenderTarget(y),u=null,m=null,p=null,s=null,M=null,ye.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),N!==null){let j=N.camera;j.fov=N.fov,j.zoom=N.zoom,j.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||n},this.setReferenceSpace=function(j){h=j},this.getBaseLayer=function(){return m!==null?m:u},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",q),s.addEventListener("inputsourceschange",oe),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Te=null,Ee=null;_.depth&&(Ee=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=_.stencil?Or:Ir,Te=_.stencil?ws:rr);let ve={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:a};p=this.getBinding(),m=p.createProjectionLayer(ve),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),M=new _i(m.textureWidth,m.textureHeight,{format:Di,type:pi,depthTexture:new Nr(m.textureWidth,m.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new _i(u.framebufferWidth,u.framebufferHeight,{format:Di,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,n=await s.requestReferenceSpace(o),ye.setContext(s),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(j){for(let ce=0;ce<j.removed.length;ce++){let Te=j.removed[ce],Ee=E.indexOf(Te);Ee>=0&&(E[Ee]=null,w[Ee].disconnect(Te))}for(let ce=0;ce<j.added.length;ce++){let Te=j.added[ce],Ee=E.indexOf(Te);if(Ee===-1){for(let Ne=0;Ne<w.length;Ne++)if(Ne>=E.length){E.push(Te),Ee=Ne;break}else if(E[Ne]===null){E[Ne]=Te,Ee=Ne;break}if(Ee===-1)break}let ve=w[Ee];ve&&ve.connect(Te)}}function te(j,ce){ce===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ce.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ce=j.near,Te=j.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),X.near=U.near=R.near=ce,X.far=U.far=R.far=Te,(O!==X.near||Z!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),O=X.near,Z=X.far),X.layers.mask=j.layers.mask|6,R.layers.mask=X.layers.mask&-5,U.layers.mask=X.layers.mask&-3;let Ee=j.parent,ve=X.cameras;te(X,Ee);for(let Ne=0;Ne<ve.length;Ne++)te(ve[Ne],Ee);X.projectionMatrix.copy(R.projectionMatrix),X.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&j.isPerspectiveCamera&&(N={camera:j,fov:j.fov,zoom:j.zoom}),B(j,X,Ee)};function B(j,ce,Te){Te===null?j.matrix.copy(ce.matrixWorld):(j.matrix.copy(Te.matrixWorld),j.matrix.invert(),j.matrix.multiply(ce.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ce.projectionMatrix),j.projectionMatrixInverse.copy(ce.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ia*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(m===null&&u===null))return l},this.setFoveation=function(j){l=j,m!==null&&(m.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(j){return d[j]};let z=null;function ae(j,ce){if(c=ce.getViewerPose(h||n),f=ce,c!==null){let Te=c.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let Ee=!1;Te.length!==X.cameras.length&&(X.cameras.length=0,Ee=!0);for(let Ne=0;Ne<Te.length;Ne++){let rt=Te[Ne],Ue=null;if(u!==null)Ue=u.getViewport(rt);else{let he=p.getViewSubImage(m,rt);Ue=he.viewport,Ne===0&&(e.setRenderTargetTextures(M,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(M))}let Oe=G[Ne];Oe===void 0&&(Oe=new ui,Oe.layers.enable(Ne),Oe.viewport=new Nt,G[Ne]=Oe),Oe.matrix.fromArray(rt.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(rt.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Ne===0&&(X.matrix.copy(Oe.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ee===!0&&X.cameras.push(Oe)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let Ne=p.getDepthInformation(Te[0]);Ne&&Ne.isValid&&Ne.texture&&g.init(Ne,s.renderState)}if(ve&&ve.includes("camera-access")&&S){e.state.unbindTexture(),p=i.getBinding();for(let Ne=0;Ne<Te.length;Ne++){let rt=Te[Ne].camera;if(rt){let Ue=d[rt];Ue||(Ue=new an,d[rt]=Ue);let Oe=p.getCameraImage(rt);Ue.sourceTexture=Oe}}}}for(let Te=0;Te<w.length;Te++){let Ee=E[Te],ve=w[Te];Ee!==null&&ve!==void 0&&ve.update(Ee,ce,h||n)}z&&z(j,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),f=null}let ye=new Yp;ye.setAnimationLoop(ae),this.setAnimationLoop=function(j){z=j},this.dispose=function(){}}},Jy=new nt,sm=new ot;sm.set(-1,0,0,0,1,0,0,0,1);function $y(r,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,iu(r)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,_,y,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(g,d):d.isMeshLambertMaterial?(a(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(g,d),p(g,d)):d.isMeshPhongMaterial?(a(g,d),c(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(g,d),m(g,d),d.isMeshPhysicalMaterial&&u(g,d,M)):d.isMeshMatcapMaterial?(a(g,d),f(g,d)):d.isMeshDepthMaterial?a(g,d):d.isMeshDistanceMaterial?(a(g,d),S(g,d)):d.isMeshNormalMaterial?a(g,d):d.isLineBasicMaterial?(n(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,_,y):d.isSpriteMaterial?h(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===$t&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===$t&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let _=e.get(d),y=_.envMap,M=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(sm),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function n(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,_,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*_,g.scale.value=y*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function p(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function m(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function u(g,d,_){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$t&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,d){d.matcap&&(g.matcap.value=d.matcap)}function S(g,d){let _=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qy(r,e,t,i){let s={},a={};function n(_,y){let M=y.program;i.uniformBlockBinding(_,M,s[_.id])}function o(_,y){let M=s[_.id];M===void 0&&(f(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",g));let w=y.program;i.updateUBOMapping(_,w);let E=e.render.frame;a[_.id]!==E&&(h(_),a[_.id]=E)}function l(_){let y=r.createBuffer(),M=_.__size,w=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,M,w),r.bindBuffer(r.UNIFORM_BUFFER,null),y}function h(_){let y=s[_.id],M=_.uniforms,w=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let E=0,v=M.length;E<v;E++){let b=M[E];if(Array.isArray(b))for(let N=0,R=b.length;N<R;N++)c(b[N],E,N,w);else c(b,E,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function c(_,y,M,w){if(m(_,y,M,w)===!0){let E=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let N=0;N<v.length;N++){let R=v[N],U=S(R,!0);p(R,_.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,_.__data)}}function p(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function m(_,y,M,w){let E=_.value,v=y+"_"+M;if(Array.isArray(E)){w[v]===void 0&&(w[v]=[]);let b=w[v],N=!1;for(let R=0;R<E.length;R++)u(E[R],b,R)===!0&&(N=!0);return N}return u(E,w,v)}function u(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let w=y[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function f(_){let y=_.uniforms,M=0,w=16;for(let v=0,b=y.length;v<b;v++){let N=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,U=N.length;R<U;R++){let G=N[R],X=Array.isArray(G.value)?G.value:[G.value],O=Array.isArray(y[v])||Array.isArray(G.value),Z=M;for(let q=0,oe=X.length;q<oe;q++){let te=X[q],B=S(te,O),z=M%w,ae=z%B.boundary,ye=z+ae;M+=ae,ye!==0&&w-ye<B.storage&&(M+=w-ye),q===0&&(Z=M),M+=B.storage}let ie=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new ie((M-Z)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Z}}let E=M%w;return E>0&&(M+=w-E),_.__size=M,_.__cache={},this}function S(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let y=_.target;y.removeEventListener("dispose",g),r.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function d(){for(let _ in s)r.deleteBuffer(s[_]);s={},a={}}return{bind:n,update:o,dispose:d}}var ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gr=null;function tx(){return gr===null&&(gr=new Qa(ex,16,16,rs,Ii),gr.name="DFG_LUT",gr.minFilter=si,gr.magFilter=si,gr.wrapS=bi,gr.wrapT=bi,gr.generateMipmaps=!1,gr.needsUpdate=!0),gr}var vc=class{constructor(e={}){let{canvas:t=lp(),context:i=null,depth:s=!0,stencil:a=!1,alpha:n=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:u=pi}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=n;let S=u,g=new Set([Ol,Ul,Nl]),d=new Set([pi,rr,xa,ws,Ll,Il]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,E=null,v=[],b=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,G=null,X=null,O=null,Z=null;this._outputColorSpace=Zt;let ie=0,q=0,oe=null,te=-1,B=null,z=new Nt,ae=new Nt,ye=null,j=new Ve(0),ce=0,Te=t.width,Ee=t.height,ve=1,Ne=null,rt=null,Ue=new Nt(0,0,Te,Ee),Oe=new Nt(0,0,Te,Ee),he=!1,ge=new Qi,fe=new tn,Ae=!1,we=!1,Be=new nt,Xe=new C,Ye=new Nt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ft(){return oe===null?ve:1}let H=i;function yt(A,k){return t.getContext(A,k)}let bt,Mt,J,Se,me,de,P,T,W,le,re,be,Y,D,ne,F,L,Q,pe,_e,Re,xe,qe;try{let A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),H===null){let k="webgl2";if(H=yt(k,A),H===null)throw yt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(A){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),it("WebGLRenderer: "+A.message),A}function Ie(){bt=new d_(H),bt.init(),Re=new Yy(H,bt),Mt=new t_(H,bt,e,Re),J=new jy(H,bt),Mt.reversedDepthBuffer&&m&&J.buffers.depth.setReversed(!0),X=H.createFramebuffer(),O=H.createFramebuffer(),Z=H.createFramebuffer(),Se=new f_(H),me=new Iy,de=new qy(H,bt,J,me,Mt,Re,Se),P=new u_(R),T=new vg(H),xe=new Qv(H,T),W=new p_(H,T,Se,xe),le=new v_(H,W,T,xe,Se),Q=new g_(H,Mt,de),ne=new i_(me),re=new Ly(R,P,bt,Mt,xe,ne),be=new $y(R,me),Y=new Ny,D=new Gy(bt),L=new $v(R,P,J,le,f,l),F=new Xy(R,le,Mt),qe=new Qy(H,Se,Mt,J),pe=new e_(H,bt,Se),_e=new m_(H,bt,Se),Se.programs=re.programs,R.capabilities=Mt,R.extensions=bt,R.properties=me,R.renderLists=Y,R.shadowMap=F,R.state=J,R.info=Se}S!==pi&&(N=new y_(S,t.width,t.height,o,s,a));let je=new fu(R,H);this.xr=je,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=bt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=bt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A!==void 0&&(ve=A,this.setSize(Te,Ee,!1))},this.getSize=function(A){return A.set(Te,Ee)},this.setSize=function(A,k,se=!0){if(je.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=A,Ee=k,t.width=Math.floor(A*ve),t.height=Math.floor(k*ve),se===!0&&(t.style.width=A+"px",t.style.height=k+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(Te*ve,Ee*ve).floor()},this.setDrawingBufferSize=function(A,k,se){Te=A,Ee=k,ve=se,t.width=Math.floor(A*se),t.height=Math.floor(k*se),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(S===pi){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(z)},this.getViewport=function(A){return A.copy(Ue)},this.setViewport=function(A,k,se,ee){A.isVector4?Ue.set(A.x,A.y,A.z,A.w):Ue.set(A,k,se,ee),J.viewport(z.copy(Ue).multiplyScalar(ft()).round())},this.getScissor=function(A){return A.copy(Oe)},this.setScissor=function(A,k,se,ee){A.isVector4?Oe.set(A.x,A.y,A.z,A.w):Oe.set(A,k,se,ee),J.scissor(ae.copy(Oe).multiplyScalar(ft()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(A){J.setScissorTest(he=A)},this.setOpaqueSort=function(A){Ne=A},this.setTransparentSort=function(A){rt=A},this.getClearColor=function(A){return A.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,se=!0){let ee=0;if(A){let $=!1;if(oe!==null){let Ce=oe.texture.format;$=g.has(Ce)}if($){let Ce=oe.texture.type,Pe=d.has(Ce),Le=L.getClearColor(),He=L.getClearAlpha(),Je=Le.r,lt=Le.g,pt=Le.b;Pe?(_[0]=Je,_[1]=lt,_[2]=pt,_[3]=He,H.clearBufferuiv(H.COLOR,0,_)):(y[0]=Je,y[1]=lt,y[2]=pt,y[3]=He,H.clearBufferiv(H.COLOR,0,y))}else ee|=H.COLOR_BUFFER_BIT}k&&(ee|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ee|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&H.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),G=A},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),L.dispose(),Y.dispose(),D.dispose(),de.dispose(),me.dispose(),P.dispose(),le.dispose(),W.dispose(),xe.dispose(),qe.dispose(),re.dispose(),je.dispose(),je.removeEventListener("sessionstart",Ca),je.removeEventListener("sessionend",Pa),ar.stop()};function et(A){A.preventDefault(),Jh("WebGLRenderer: Context Lost."),U=!0}function gt(){Jh("WebGLRenderer: Context Restored."),U=!1;let A=Se.autoReset,k=F.enabled,se=F.autoUpdate,ee=F.needsUpdate,$=F.type;Ie(),Se.autoReset=A,F.enabled=k,F.autoUpdate=se,F.needsUpdate=ee,F.type=$}function Ge(A){it("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ft(A){let k=A.target;k.removeEventListener("dispose",Ft),Lt(k)}function Lt(A){Aa(A),me.remove(A)}function Aa(A){let k=me.get(A).programs;k!==void 0&&(k.forEach(function(se){re.releaseProgram(se)}),A.isShaderMaterial&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,se,ee,$,Ce){k===null&&(k=st);let Pe=$.isMesh&&$.matrixWorld.determinantAffine()<0,Le=Ec(A,k,se,ee,$);J.setMaterial(ee,Pe);let He=se.index,Je=1;if(ee.wireframe===!0){if(He=W.getWireframeAttribute(se),He===void 0)return;Je=2}let lt=se.drawRange,pt=se.attributes.position,De=lt.start*Je,mt=(lt.start+lt.count)*Je;Ce!==null&&(De=Math.max(De,Ce.start*Je),mt=Math.min(mt,(Ce.start+Ce.count)*Je)),He!==null?(De=Math.max(De,0),mt=Math.min(mt,He.count)):pt!=null&&(De=Math.max(De,0),mt=Math.min(mt,pt.count));let At=mt-De;if(At<0||At===1/0)return;xe.setup($,ee,Le,se,He);let Rt,Tt=pe;if(He!==null&&(Rt=T.get(He),Tt=_e,Tt.setIndex(Rt)),$.isMesh)ee.wireframe===!0?(J.setLineWidth(ee.wireframeLinewidth*ft()),Tt.setMode(H.LINES)):Tt.setMode(H.TRIANGLES);else if($.isLine){let It=ee.linewidth;It===void 0&&(It=1),J.setLineWidth(It*ft()),$.isLineSegments?Tt.setMode(H.LINES):$.isLineLoop?Tt.setMode(H.LINE_LOOP):Tt.setMode(H.LINE_STRIP)}else $.isPoints?Tt.setMode(H.POINTS):$.isSprite&&Tt.setMode(H.TRIANGLES);if($.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))Tt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let It=$._multiDrawStarts,ke=$._multiDrawCounts,jt=$._multiDrawCount,Ai=He?T.get(He).bytesPerElement:1,Et=me.get(ee).currentProgram.getUniforms();for(let qt=0;qt<jt;qt++)Et.setValue(H,"_gl_DrawID",qt),Tt.render(It[qt]/Ai,ke[qt])}else if($.isInstancedMesh)Tt.renderInstances(De,At,$.count);else if(se.isInstancedBufferGeometry){let It=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,ke=Math.min(se.instanceCount,It);Tt.renderInstances(De,At,ke)}else Tt.render(De,At)};function ns(A,k,se,ee){G!==null&&A.isNodeMaterial&&G.setObject(ee,A),Ae===!0&&ne.setState(A,se,!1),A.transparent===!0&&A.side===Vi&&A.forceSinglePass===!1?(A.side=$t,A.needsUpdate=!0,yr(A,k,ee),A.side=ki,A.needsUpdate=!0,yr(A,k,ee),A.side=Vi):yr(A,k,ee)}this.compile=function(A,k,se=null){se===null&&(se=A),G!==null&&G.renderStart(A,k,se),E=D.get(se),E.init(k),b.push(E),se.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),A!==se&&A.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),we=this.localClippingEnabled,Ae=ne.init(this.clippingPlanes,we),Ae===!0&&ne.setGlobalState(this.clippingPlanes,k),G!==null&&F.render(E.state.shadowsArray,se,k);let ee=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ce=$.material;if(Ce)if(Array.isArray(Ce))for(let Pe=0;Pe<Ce.length;Pe++){let Le=Ce[Pe];ns(Le,se,k,$),ee.add(Le)}else ns(Ce,se,k,$),ee.add(Ce)}),E=b.pop(),G!==null&&G.renderEnd(),ee},this.compileAsync=function(A,k,se=null){let ee=this.compile(A,k,se);return new Promise($=>{function Ce(){if(ee.forEach(function(Pe){let Le=me.get(Pe).currentProgram;(Le===void 0||Le.isReady())&&ee.delete(Pe)}),ee.size===0){$(A);return}setTimeout(Ce,10)}bt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let ji=null;function Ra(A){ji&&ji(A)}function Ca(){ar.stop()}function Pa(){ar.start()}let ar=new Yp;ar.setAnimationLoop(Ra),typeof self<"u"&&ar.setContext(self),this.setAnimationLoop=function(A){ji=A,je.setAnimationLoop(A),A===null?ar.stop():ar.start()},je.addEventListener("sessionstart",Ca),je.addEventListener("sessionend",Pa),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(A,k);let se=je.enabled===!0&&je.isPresenting===!0,ee=N!==null&&(oe===null||se)&&N.begin(R,oe);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),je.enabled===!0&&je.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(je.cameraAutoUpdate===!0&&je.updateCamera(k),k=je.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,k,oe),E=D.get(A,b.length),E.init(k),E.state.textureUnits=de.getTextureUnits(),b.push(E),Be.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?fe.setFromArrayCamera(k):ge.setFromProjectionMatrix(Be,Bi,k.reversedDepth),we=this.localClippingEnabled,Ae=ne.init(this.clippingPlanes,we),w=Y.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,je.enabled===!0&&je.isPresenting===!0){let Ce=R.xr.getDepthSensingMesh();Ce!==null&&Ps(Ce,k,-1/0,R.sortObjects)}Ps(A,k,0,R.sortObjects),w.finish(),G!==null&&G.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(Ne,rt),at=je.enabled===!1||je.isPresenting===!1||je.hasDepthSensing()===!1,at&&L.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&ne.beginShadows();let $=E.state.shadowsArray;if(F.render($,A,k),Ae===!0&&ne.endShadows(),(ee&&N.hasRenderPass())===!1){let Ce=w.opaque,Pe=w.transmissive;if(E.setupLights(),k.isArrayCamera){let Le=k.cameras;if(Pe.length>0)for(let He=0,Je=Le.length;He<Je;He++){let lt=Le[He];os(Ce,Pe,A,lt)}at&&L.render(A);for(let He=0,Je=Le.length;He<Je;He++){let lt=Le[He];kn(w,A,lt,lt.viewport)}}else Pe.length>0&&os(Ce,Pe,A,k),at&&L.render(A),kn(w,A,k)}oe!==null&&q===0&&(de.updateMultisampleRenderTarget(oe),de.updateRenderTargetMipmap(oe)),ee&&N.end(R),A.isScene===!0&&A.onAfterRender(R,A,k),xe.resetDefaultState(),te=-1,B=null,b.pop(),b.length>0?(E=b[b.length-1],de.setTextureUnits(E.state.textureUnits),Ae===!0&&ne.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,G!==null&&G.renderEnd()};function Ps(A,k,se,ee){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)se=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let Ce=k.isArrayCamera?fe:ge;if(!A.frustumCulled||A.intersectsFrustum(Ce)){ee&&Ye.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Be);let Pe=le.update(A),Le=A.material;Le.visible&&w.push(A,Pe,Le,se,Ye.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let Ce=k.isArrayCamera?fe:ge;if(!A.frustumCulled||A.intersectsFrustum(Ce)){let Pe=le.update(A),Le=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ye.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ye.copy(Pe.boundingSphere.center)),Ye.applyMatrix4(A.matrixWorld).applyMatrix4(Be)),Array.isArray(Le)){let He=Pe.groups;for(let Je=0,lt=He.length;Je<lt;Je++){let pt=He[Je],De=Le[pt.materialIndex];De&&De.visible&&w.push(A,Pe,De,se,Ye.z,pt,k)}}else Le.visible&&w.push(A,Pe,Le,se,Ye.z,null,k)}}}let $=A.children;for(let Ce=0,Pe=$.length;Ce<Pe;Ce++)Ps($[Ce],k,se,ee)}function kn(A,k,se,ee){let{opaque:$,transmissive:Ce,transparent:Pe}=A;E.setupLightsView(se),Ae===!0&&ne.setGlobalState(R.clippingPlanes,se),ee&&J.viewport(z.copy(ee)),$.length>0&&Gr($,k,se),Ce.length>0&&Gr(Ce,k,se),Pe.length>0&&Gr(Pe,k,se),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function os(A,k,se,ee){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ee.id]===void 0){let pt=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ee.id]=new _i(1,1,{generateMipmaps:!0,type:pt?Ii:pi,minFilter:Ur,samples:Math.max(4,Mt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let $=E.state.transmissionRenderTarget[ee.id],Ce=ee.viewport||z;$.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);let Pe=R.getRenderTarget(),Le=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget($),R.getClearColor(j),ce=R.getClearAlpha(),ce<1&&R.setClearColor(16777215,.5),R.clear(),at&&L.render(se);let Je=R.toneMapping;R.toneMapping=fr;let lt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),E.setupLightsView(ee),Ae===!0&&ne.setGlobalState(R.clippingPlanes,ee),Gr(A,se,ee),de.updateMultisampleRenderTarget($),de.updateRenderTargetMipmap($),bt.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let De=0,mt=k.length;De<mt;De++){let At=k[De],{object:Rt,geometry:Tt,material:It,group:ke}=At;if(It.side===Vi&&Rt.layers.test(ee.layers)){let jt=It.side;It.side=$t,It.needsUpdate=!0,ls(Rt,se,ee,Tt,It,ke),It.side=jt,It.needsUpdate=!0,pt=!0}}pt===!0&&(de.updateMultisampleRenderTarget($),de.updateRenderTargetMipmap($))}R.setRenderTarget(Pe,Le,He),R.setClearColor(j,ce),lt!==void 0&&(ee.viewport=lt),R.toneMapping=Je}function Gr(A,k,se){let ee=k.isScene===!0?k.overrideMaterial:null;for(let $=0,Ce=A.length;$<Ce;$++){let Pe=A[$],{object:Le,geometry:He,group:Je}=Pe,lt=Pe.material;lt.allowOverride===!0&&ee!==null&&(lt=ee),Le.layers.test(se.layers)&&ls(Le,k,se,He,lt,Je)}}function ls(A,k,se,ee,$,Ce){G!==null&&$.isNodeMaterial&&G.setObject(A,$),A.onBeforeRender(R,k,se,ee,$,Ce),A.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(R,k,se,ee,A,Ce),$.transparent===!0&&$.side===Vi&&$.forceSinglePass===!1?($.side=$t,$.needsUpdate=!0,R.renderBufferDirect(se,k,ee,$,A,Ce),$.side=ki,$.needsUpdate=!0,R.renderBufferDirect(se,k,ee,$,A,Ce),$.side=Vi):R.renderBufferDirect(se,k,ee,$,A,Ce),A.onAfterRender(R,k,se,ee,$,Ce)}function Ls(A){let k=0;for(let se of A)se.texture!==null&&k++;return k}function yr(A,k,se){k.isScene!==!0&&(k=st);let ee=me.get(A),$=E.state.lights,Ce=E.state.shadowsArray,Pe=$.state.version,Le=re.getParameters(A,$.state,Ce,k,se,E.state.lightProbeGridArray),He=re.getProgramCacheKey(Le),Je=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,ee.fog=k.fog;let lt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=P.get(A.envMap||ee.environment,lt),ee.envMapRotation=ee.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Je===void 0&&(A.addEventListener("dispose",Ft),Je=new Map,ee.programs=Je,ee.programVariants=new Map);let pt=Je.get(He);if(pt!==void 0){if(ee.currentProgram===pt&&ee.lightsStateVersion===Pe)return Vn(A,Le),pt}else Le.uniforms=re.getUniforms(A),G!==null&&A.isNodeMaterial&&G.build(A,se,Le),A.onBeforeCompile(Le,R),pt=re.acquireProgram(Le,He),Je.set(He,pt),ee.uniforms=Le.uniforms;let De=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(De.clippingPlanes=ne.uniform),Vn(A,Le),ee.needsLights=wc(A),ee.lightsStateVersion=Pe,ee.needsLights&&(De.ambientLightColor.value=$.state.ambient,De.lightProbe.value=$.state.probe,De.sunLights.value=$.state.sun,De.sunLightShadows.value=$.state.sunShadow,De.directionalLights.value=$.state.directional,De.directionalLightShadows.value=$.state.directionalShadow,De.spotLights.value=$.state.spot,De.spotLightShadows.value=$.state.spotShadow,De.rectAreaLights.value=$.state.rectArea,De.ltc_1.value=$.state.rectAreaLTC1,De.ltc_2.value=$.state.rectAreaLTC2,De.pointLights.value=$.state.point,De.pointLightShadows.value=$.state.pointShadow,De.hemisphereLights.value=$.state.hemi,De.sunShadowMatrix.value=$.state.sunShadowMatrix,De.sunShadowCascade.value=$.state.sunShadowCascade,De.directionalShadowMatrix.value=$.state.directionalShadowMatrix,De.spotLightMatrix.value=$.state.spotLightMatrix,De.spotLightMap.value=$.state.spotLightMap,De.pointShadowMatrix.value=$.state.pointShadowMatrix),ee.numLightProbeGrids=Ls(E.state.lightProbeGridArray),ee.currentProgram=pt,ee.uniformsList=null,pt}function Xt(A,k,se,ee,$){let Ce=me.get(A),Pe=Ce.currentProgram.id+","+ee+","+$,Le=Ce.programVariants.get(Pe);return Le===void 0?(Le=yr(A,k,se),Ce.programVariants.set(Pe,Le)):(Ce.currentProgram=Le,Ce.uniformsList=null,Ce.outputColorSpace=ee,Ce.toneMapping=$),Le}function Hr(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Ma.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Vn(A,k){let se=me.get(A);se.outputColorSpace=k.outputColorSpace,se.batching=k.batching,se.batchingColor=k.batchingColor,se.instancing=k.instancing,se.instancingColor=k.instancingColor,se.instancingMorph=k.instancingMorph,se.skinning=k.skinning,se.morphTargets=k.morphTargets,se.morphNormals=k.morphNormals,se.morphColors=k.morphColors,se.morphTargetsCount=k.morphTargetsCount,se.numClippingPlanes=k.numClippingPlanes,se.numIntersection=k.numClipIntersection,se.vertexAlphas=k.vertexAlphas,se.vertexTangents=k.vertexTangents,se.toneMapping=k.toneMapping}function Ec(A,k,se,ee,$){k.isScene!==!0&&(k=st),de.resetTextureUnits();let Ce=k.fog,Pe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?k.environment:null,Le=oe===null?R.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:_t.workingColorSpace,He=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Je=P.get(ee.envMap||Pe,He),lt=ee.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pt=!!se.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),De=!!se.morphAttributes.position,mt=!!se.morphAttributes.normal,At=!!se.morphAttributes.color,Rt=fr;ee.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Rt=R.toneMapping);let Tt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,It=Tt!==void 0?Tt.length:0,ke=me.get(ee),jt=E.state.lights;if(Ae===!0&&(we===!0||A!==B)){let xt=A===B&&ee.id===te;ne.setState(ee,A,xt)}let Ai=!1,Et=!1;ee.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==jt.state.version||$.isBatchedMesh&&ke.batching===!1||!$.isBatchedMesh&&ke.batching===!0||$.isBatchedMesh&&ke.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ke.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ke.instancing===!1||!$.isInstancedMesh&&ke.instancing===!0||$.isSkinnedMesh&&ke.skinning===!1||!$.isSkinnedMesh&&ke.skinning===!0||$.isInstancedMesh&&ke.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ke.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ke.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ke.instancingMorph===!1&&$.morphTexture!==null||ke.envMap!==Je||ee.fog===!0&&ke.fog!==Ce||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ne.numPlanes||ke.numIntersection!==ne.numIntersection)||ke.vertexAlphas!==lt||ke.vertexTangents!==pt||ke.morphTargets!==De||ke.morphNormals!==mt||ke.morphColors!==At||ke.morphTargetsCount!==It||ke.numLightProbeGrids!==Ls(E.state.lightProbeGridArray)?Ai=!0:(ke.outputColorSpace!==Le||ke.toneMapping!==Rt)&&(Et=!0):(Ai=!0,ke.__version=ee.version);let qt=ke.currentProgram;(Ai===!0||Et===!0)&&(qt=Et===!0?Xt(ee,k,$,Le,Rt):yr(ee,k,$),G&&ee.isNodeMaterial&&G.onUpdateProgram(ee,qt,ke));let cs=!1,Ui=!1,nr=!1,vt=qt.getUniforms(),Yt=ke.uniforms;if(J.useProgram(qt.program)&&(cs=!0,Ui=!0,nr=!0),ee.id!==te&&(te=ee.id,Ui=!0),cs||B!==A){J.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(H,"projectionMatrix",A.projectionMatrix),vt.setValue(H,"viewMatrix",A.matrixWorldInverse);let xt=vt.map.cameraPosition;xt!==void 0&&xt.setValue(H,Xe.setFromMatrixPosition(A.matrixWorld)),Mt.logarithmicDepthBuffer&&vt.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&vt.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),B!==A&&(B=A,Ui=!0,nr=!0)}if(ke.needsLights&&(jt.state.sunShadowMap.length>0&&vt.setValue(H,"sunShadowMap",jt.state.sunShadowMap,de),jt.state.directionalShadowMap.length>0&&vt.setValue(H,"directionalShadowMap",jt.state.directionalShadowMap,de),jt.state.spotShadowMap.length>0&&vt.setValue(H,"spotShadowMap",jt.state.spotShadowMap,de),jt.state.pointShadowMap.length>0&&vt.setValue(H,"pointShadowMap",jt.state.pointShadowMap,de)),$.isSkinnedMesh){vt.setOptional(H,$,"bindMatrix"),vt.setOptional(H,$,"bindMatrixInverse");let xt=$.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),vt.setValue(H,"boneTexture",xt.boneTexture,de))}$.isBatchedMesh&&(vt.setOptional(H,$,"batchingTexture"),vt.setValue(H,"batchingTexture",$._matricesTexture,de),vt.setOptional(H,$,"batchingIdTexture"),vt.setValue(H,"batchingIdTexture",$._indirectTexture,de),vt.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&vt.setValue(H,"batchingColorTexture",$._colorsTexture,de));let Mi=se.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&Q.update($,se,qt),(Ui||ke.receiveShadow!==$.receiveShadow)&&(ke.receiveShadow=$.receiveShadow,vt.setValue(H,"receiveShadow",$.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&k.environment!==null&&(Yt.envMapIntensity.value=k.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=tx()),Ui){if(vt.setValue(H,"toneMappingExposure",R.toneMappingExposure),ke.needsLights&&Wn(Yt,nr),Ce&&ee.fog===!0&&be.refreshFogUniforms(Yt,Ce),be.refreshMaterialUniforms(Yt,ee,ve,Ee,E.state.transmissionRenderTarget[A.id]),ke.needsLights&&ke.numLightProbeGrids>0){let xt=M,Gt=0;for(let fi of E.state.lightProbeGridArray)fi.texture!==null&&(xt.textures[Gt]=fi.texture,xt.min[Gt]=fi.boundingBox.min,xt.max[Gt]=fi.boundingBox.max,xt.resolution[Gt]=fi.resolution,Gt++);for(let fi in xt)xt[fi].length=Gt;Yt.probesSH.value=xt.textures,Yt.probesMin.value=xt.min,Yt.probesMax.value=xt.max,Yt.probesResolution.value=xt.resolution}Ma.upload(H,Hr(ke),Yt,de)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ma.upload(H,Hr(ke),Yt,de),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&vt.setValue(H,"center",$.center),vt.setValue(H,"modelViewMatrix",$.modelViewMatrix),vt.setValue(H,"normalMatrix",$.normalMatrix),vt.setValue(H,"modelMatrix",$.matrixWorld),ee.uniformsGroups!==void 0){let xt=ee.uniformsGroups;for(let Gt=0,fi=xt.length;Gt<fi;Gt++){let Xn=xt[Gt];qe.update(Xn,qt),qe.bind(Xn,qt)}}return qt}function Wn(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function wc(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(A,k,se){let ee=me.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),me.get(A.texture).__webglTexture=k,me.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:se,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let se=me.get(A);se.__webglFramebuffer=k,se.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,se=0){oe=A,ie=k,q=se;let ee=null,$=!1,Ce=!1;if(A){let Pe=me.get(A);if(Pe.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(H.FRAMEBUFFER,Pe.__webglFramebuffer),z.copy(A.viewport),ae.copy(A.scissor),ye=A.scissorTest,J.viewport(z),J.scissor(ae),J.setScissorTest(ye),te=-1;return}else if(Pe.__webglFramebuffer===void 0)de.setupRenderTarget(A);else if(Pe.__hasExternalTextures)de.rebindTextures(A,me.get(A.texture).__webglTexture,me.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Je=A.depthTexture;if(Pe.__boundDepthTexture!==Je){if(Je!==null&&me.has(Je)&&(A.width!==Je.image.width||A.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(A)}}let Le=A.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ce=!0);let He=me.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[k])?ee=He[k][se]:ee=He[k],$=!0):A.samples>0&&de.useMultisampledRTT(A)===!1?ee=me.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?ee=He[se]:ee=He,z.copy(A.viewport),ae.copy(A.scissor),ye=A.scissorTest}else z.copy(Ue).multiplyScalar(ve).floor(),ae.copy(Oe).multiplyScalar(ve).floor(),ye=he;if(se!==0&&(ee=X),J.bindFramebuffer(H.FRAMEBUFFER,ee)&&J.drawBuffers(A,ee),J.viewport(z),J.scissor(ae),J.setScissorTest(ye),$){let Pe=me.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,Pe.__webglTexture,se)}else if(Ce){let Pe=k;for(let Le=0;Le<A.textures.length;Le++){let He=me.get(A.textures[Le]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Le,He.__webglTexture,se,Pe)}}else if(A!==null&&se!==0){let Pe=me.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pe.__webglTexture,se)}te=-1};function xr(A){let k=me.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=Mt.textureFormatReadable(A.format),k.__typeReadable=Mt.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,se,ee,$,Ce,Pe,Le=0){if(!(A&&A.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(He=He[Pe],Array.isArray(He)&&(He=He[0])),He){J.bindFramebuffer(H.FRAMEBUFFER,He);try{let Je=A.textures[Le],lt=Je.format,pt=Je.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Le);let De=xr(Je);if(De.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-ee&&se>=0&&se<=A.height-$&&H.readPixels(k,se,ee,$,Re.convert(lt),Re.convert(pt),Ce)}finally{let Je=oe!==null?me.get(oe).__webglFramebuffer:null;J.bindFramebuffer(H.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(A,k,se,ee,$,Ce,Pe,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(He=He[Pe],Array.isArray(He)&&(He=He[0])),He)if(k>=0&&k<=A.width-ee&&se>=0&&se<=A.height-$){J.bindFramebuffer(H.FRAMEBUFFER,He);let Je=A.textures[Le],lt=Je.format,pt=Je.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Le);let De=xr(Je);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,mt),H.bufferData(H.PIXEL_PACK_BUFFER,Ce.byteLength,H.STREAM_READ),H.readPixels(k,se,ee,$,Re.convert(lt),Re.convert(pt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let At=oe!==null?me.get(oe).__webglFramebuffer:null;J.bindFramebuffer(H.FRAMEBUFFER,At);let Rt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await hp(H,Rt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,mt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ce),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(mt),H.deleteSync(Rt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,se=0){let ee=Math.pow(2,-se),$=Math.floor(A.image.width*ee),Ce=Math.floor(A.image.height*ee),Pe=k!==null?k.x:0,Le=k!==null?k.y:0;de.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,se,0,0,Pe,Le,$,Ce),J.unbindTexture()},this.copyTextureToTexture=function(A,k,se=null,ee=null,$=0,Ce=0){let Pe,Le,He,Je,lt,pt,De,mt,At,Rt=A.isCompressedTexture?A.mipmaps[Ce]:A.image;if(se!==null)Pe=se.max.x-se.min.x,Le=se.max.y-se.min.y,He=se.isBox3?se.max.z-se.min.z:1,Je=se.min.x,lt=se.min.y,pt=se.isBox3?se.min.z:0;else{let vt=Math.pow(2,-$);Pe=Math.floor(Rt.width*vt),Le=Math.floor(Rt.height*vt),A.isDataArrayTexture?He=Rt.depth:A.isData3DTexture?He=Math.floor(Rt.depth*vt):He=1,Je=0,lt=0,pt=0}ee!==null?(De=ee.x,mt=ee.y,At=ee.z):(De=0,mt=0,At=0);let Tt=Re.convert(k.format),It=Re.convert(k.type),ke;k.isData3DTexture?(de.setTexture3D(k,0),ke=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(de.setTexture2DArray(k,0),ke=H.TEXTURE_2D_ARRAY):(de.setTexture2D(k,0),ke=H.TEXTURE_2D),J.activeTexture(H.TEXTURE0),J.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),J.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),J.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);let jt=J.getParameter(H.UNPACK_ROW_LENGTH),Ai=J.getParameter(H.UNPACK_IMAGE_HEIGHT),Et=J.getParameter(H.UNPACK_SKIP_PIXELS),qt=J.getParameter(H.UNPACK_SKIP_ROWS),cs=J.getParameter(H.UNPACK_SKIP_IMAGES);J.pixelStorei(H.UNPACK_ROW_LENGTH,Rt.width),J.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Rt.height),J.pixelStorei(H.UNPACK_SKIP_PIXELS,Je),J.pixelStorei(H.UNPACK_SKIP_ROWS,lt),J.pixelStorei(H.UNPACK_SKIP_IMAGES,pt);let Ui=A.isDataArrayTexture||A.isData3DTexture,nr=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let vt=me.get(A),Yt=me.get(k),Mi=me.get(vt.__renderTarget),xt=me.get(Yt.__renderTarget);J.bindFramebuffer(H.READ_FRAMEBUFFER,Mi.__webglFramebuffer),J.bindFramebuffer(H.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Gt=0;Gt<He;Gt++)Ui&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,me.get(A).__webglTexture,$,pt+Gt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,me.get(k).__webglTexture,Ce,At+Gt)),H.blitFramebuffer(Je,lt,Je+Pe,lt+Le,De,mt,De+Pe,mt+Le,H.DEPTH_BUFFER_BIT,H.NEAREST);J.bindFramebuffer(H.READ_FRAMEBUFFER,null),J.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||me.has(A)){let vt=me.get(A),Yt=me.get(k);J.bindFramebuffer(H.READ_FRAMEBUFFER,O),J.bindFramebuffer(H.DRAW_FRAMEBUFFER,Z);for(let Mi=0;Mi<He;Mi++)Ui?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vt.__webglTexture,$,pt+Mi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vt.__webglTexture,$),nr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Yt.__webglTexture,Ce,At+Mi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Yt.__webglTexture,Ce),$!==0?H.blitFramebuffer(Je,lt,Je+Pe,lt+Le,De,mt,De+Pe,mt+Le,H.COLOR_BUFFER_BIT,H.NEAREST):nr?H.copyTexSubImage3D(ke,Ce,De,mt,At+Mi,Je,lt,Pe,Le):H.copyTexSubImage2D(ke,Ce,De,mt,Je,lt,Pe,Le);J.bindFramebuffer(H.READ_FRAMEBUFFER,null),J.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else nr?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(ke,Ce,De,mt,At,Pe,Le,He,Tt,It,Rt.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(ke,Ce,De,mt,At,Pe,Le,He,Tt,Rt.data):H.texSubImage3D(ke,Ce,De,mt,At,Pe,Le,He,Tt,It,Rt):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ce,De,mt,Pe,Le,Tt,It,Rt.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ce,De,mt,Rt.width,Rt.height,Tt,Rt.data):H.texSubImage2D(H.TEXTURE_2D,Ce,De,mt,Pe,Le,Tt,It,Rt);J.pixelStorei(H.UNPACK_ROW_LENGTH,jt),J.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ai),J.pixelStorei(H.UNPACK_SKIP_PIXELS,Et),J.pixelStorei(H.UNPACK_SKIP_ROWS,qt),J.pixelStorei(H.UNPACK_SKIP_IMAGES,cs),Ce===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(ke),J.unbindTexture()},this.initRenderTarget=function(A){me.get(A).__webglFramebuffer===void 0&&de.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?de.setTextureCube(A,0):A.isData3DTexture?de.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?de.setTexture2DArray(A,0):de.setTexture2D(A,0),J.unbindTexture()},this.resetState=function(){ie=0,q=0,oe=null,J.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var am={type:"change"},vu={type:"start"},om={type:"end"},xc=new ur,nm=new Kt,ix=Math.cos(70*sr.DEG2RAD),ti=new C,wi=2*Math.PI,wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gu=1e-6,Mc=class extends bn{constructor(e,t=null){super(e,t),this.state=wt.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:pr.ROTATE,MIDDLE:pr.DOLLY,RIGHT:pr.PAN},this.touches={ONE:mr.ROTATE,TWO:mr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new li,this._lastTargetPosition=new C,this._quat=new li().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ei,this._sphericalDelta=new Ei,this._scale=1,this._panOffset=new C,this._rotateStart=new ue,this._rotateEnd=new ue,this._rotateDelta=new ue,this._panStart=new ue,this._panEnd=new ue,this._panDelta=new ue,this._dollyStart=new ue,this._dollyEnd=new ue,this._dollyDelta=new ue,this._dollyDirection=new C,this._mouse=new ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=sx.bind(this),this._onPointerDown=rx.bind(this),this._onPointerUp=ax.bind(this),this._onContextMenu=dx.bind(this),this._onMouseWheel=lx.bind(this),this._onKeyDown=cx.bind(this),this._onTouchStart=hx.bind(this),this._onTouchMove=ux.bind(this),this._onMouseDown=nx.bind(this),this._onMouseMove=ox.bind(this),this._interceptControlDown=px.bind(this),this._interceptControlUp=mx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=wt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(am),this.update(),this.state=wt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;ti.copy(t).sub(this.target),ti.applyQuaternion(this._quat),this._spherical.setFromVector3(ti),this.autoRotate&&this.state===wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=wi:i>Math.PI&&(i-=wi),s<-Math.PI?s+=wi:s>Math.PI&&(s-=wi),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let n=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=n!=this._spherical.radius}if(ti.setFromSpherical(this._spherical),ti.applyQuaternion(this._quatInverse),t.copy(this.target).add(ti),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let n=null;if(this.object.isPerspectiveCamera){let o=ti.length();n=this._clampDistance(o*this._scale);let l=o-n;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let h=new C(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),n=ti.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;n!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(n).add(this.object.position):(xc.origin.copy(this.object.position),xc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xc.direction))<ix?this.object.lookAt(this.target):(nm.setFromNormalAndCoplanarPoint(this.object.up,this.target),xc.intersectPlane(nm,this.target))))}else if(this.object.isOrthographicCamera){let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),n!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>gu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gu||this._lastTargetPosition.distanceToSquared(this.target)>gu?(this.dispatchEvent(am),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?wi/60*this.autoRotateSpeed*e:wi/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ti.setFromMatrixColumn(t,0),ti.multiplyScalar(-e),this._panOffset.add(ti)}_panUp(e,t){this.screenSpacePanning===!0?ti.setFromMatrixColumn(t,1):(ti.setFromMatrixColumn(t,0),ti.crossVectors(this.object.up,ti)),ti.multiplyScalar(e),this._panOffset.add(ti)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ti.copy(s).sub(this.target);let a=ti.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,a=t-i.top,n=i.width,o=i.height;this._mouse.x=s/n*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wi*this._rotateDelta.x/t.clientHeight),this._rotateUp(wi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wi*this._rotateDelta.x/t.clientHeight),this._rotateUp(wi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let n=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(n,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ue,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function rx(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function sx(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function ax(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(om),this.state=wt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function nx(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case pr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=wt.DOLLY;break;case pr.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=wt.ROTATE}break;case pr.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=wt.PAN}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(vu)}function ox(r){switch(this.state){case wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function lx(r){this.enabled===!1||this.enableZoom===!1||this.state!==wt.NONE||(r.preventDefault(),this.dispatchEvent(vu),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(om))}function cx(r){this.enabled!==!1&&this._handleKeyDown(r)}function hx(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case mr.ROTATE:if(this.enableRotate===!1){this.state=wt.NONE;break}this._handleTouchStartRotate(r),this.state=wt.TOUCH_ROTATE;break;case mr.PAN:if(this.enablePan===!1){this.state=wt.NONE;break}this._handleTouchStartPan(r),this.state=wt.TOUCH_PAN;break;default:this.state=wt.NONE}break;case 2:switch(this.touches.TWO){case mr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=wt.TOUCH_DOLLY_PAN;break;case mr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=wt.TOUCH_DOLLY_ROTATE;break;default:this.state=wt.NONE}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(vu)}function ux(r){switch(this._trackPointer(r),this.state){case wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=wt.NONE}}function dx(r){this.enabled!==!1&&r.preventDefault()}function px(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mx(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Sc=class extends Kr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new er;e.deleteAttribute("uv");let t=new ai({side:$t}),i=new ai,s=new Ms(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let a=new ct(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let n=new en(e,i,6),o=new Jt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),n.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),n.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),n.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),n.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),n.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),n.setMatrixAt(5,o.matrix),this.add(n);let l=new ct(e,Ta(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let h=new ct(e,Ta(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let c=new ct(e,Ta(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);let p=new ct(e,Ta(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let m=new ct(e,Ta(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let u=new ct(e,Ta(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ta(r){return new gn({color:0,emissive:16777215,emissiveIntensity:r})}var Gn=class r extends ct{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=t.color!==void 0?new Ve(t.color):new Ve(8355711),a=t.textureWidth||512,n=t.textureHeight||512,o=t.clipBias||0,l=t.shader||r.ReflectorShader,h=t.multisample!==void 0?t.multisample:4,c=new Kt,p=new C,m=new C,u=new C,f=new nt,S=new C(0,0,-1),g=new Nt,d=new C,_=new C,y=new Nt,M=new nt,w=new _i(a,n,{samples:h,type:Ii}),E=new Hi({name:l.name!==void 0?l.name:"unspecified",uniforms:mc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=w.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=M,this.material=E,this.onBeforeRender=function(v,b,N){let R=this.getReflectionCamera(N);if(m.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(N.matrixWorld),f.extractRotation(i.matrixWorld),p.set(0,0,1),p.applyMatrix4(f),d.subVectors(m,u),d.dot(p)>0&&this.forceUpdate===!1)return;d.reflect(p).negate(),d.add(m),f.extractRotation(N.matrixWorld),S.set(0,0,-1),S.applyMatrix4(f),S.add(u),_.subVectors(m,S),_.reflect(p).negate(),_.add(m),R.position.copy(d),R.up.set(0,1,0),R.up.applyMatrix4(f),R.up.reflect(p),R.lookAt(_),R.far=N.far,R.updateMatrixWorld(),R.projectionMatrix.copy(N.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(R.projectionMatrix),M.multiply(R.matrixWorldInverse),M.multiply(i.matrixWorld),c.setFromNormalAndCoplanarPoint(p,m),c.applyMatrix4(R.matrixWorldInverse),g.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let U=R.projectionMatrix;R.isOrthographicCamera?(y.x=(Math.sign(g.x)+U.elements[8])/U.elements[0],y.y=(Math.sign(g.y)+U.elements[9])/U.elements[5],y.z=-N.far,y.w=1):(y.x=(Math.sign(g.x)+U.elements[8])/U.elements[0],y.y=(Math.sign(g.y)+U.elements[9])/U.elements[5],y.z=-1,y.w=(1+U.elements[10])/U.elements[14]),g.multiplyScalar(2/g.dot(y)),U.elements[2]=g.x,U.elements[6]=g.y,R.isOrthographicCamera?(U.elements[10]=g.z-o,U.elements[14]=g.w-1):(U.elements[10]=g.z+1-o,U.elements[14]=g.w),i.visible=!1;let G=v.getRenderTarget(),X=v.xr.enabled,O=v.shadowMap.autoUpdate;v.xr.enabled=!1,v.shadowMap.autoUpdate=!1,v.setRenderTarget(w),v.state.buffers.depth.setMask(!0),v.autoClear===!1&&v.clear(),v.render(b,R),v.xr.enabled=X,v.shadowMap.autoUpdate=O,v.setRenderTarget(G);let Z=N.viewport;Z!==void 0&&v.state.viewport(Z),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),i.material.dispose()},this.getReflectionCamera=function(v){let b=this._reflectionCameras.get(v);return b===void 0&&(b=v.clone(),this._reflectionCameras.set(v,b)),b}}};Gn.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Ea=new Ve("#0b57d0");function hm(r){let e=r>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function _u(r,e,t){let i=hm(e),s=new Float32Array(r*r),a=0;for(let[n,o]of t){a+=o;let l=Array.from({length:n*n},()=>i());for(let h=0;h<r;h++){let c=h/r*n,p=Math.floor(c),m=c-p,u=m*m*(3-2*m),f=(p+1)%n;for(let S=0;S<r;S++){let g=S/r*n,d=Math.floor(g),_=g-d,y=_*_*(3-2*_),M=(d+1)%n,w=l[p*n+d],E=l[p*n+M],v=l[f*n+d],b=l[f*n+M];s[h*r+S]+=o*((w*(1-y)+E*y)*(1-u)+(v*(1-y)+b*y)*u)}}}for(let n=0;n<s.length;n++)s[n]/=a;return s}function um(r,e){let t=document.createElement("canvas");t.width=r,t.height=r;let i=t.getContext("2d");e(i,r);let s=new Jr(t);return s.wrapS=Lr,s.wrapT=Lr,s.colorSpace=Zt,s.generateMipmaps=!0,s}function lm(r,e,t,i,s){let n=um(256,o=>{let l=_u(256,r,i),h=o.createImageData(256,256);for(let c=0;c<l.length;c++){let p=Math.round(255*(e+(t-e)*l[c]));h.data[c*4]=p,h.data[c*4+1]=p,h.data[c*4+2]=p,h.data[c*4+3]=255}o.putImageData(h,0,0)});return n.repeat.set(s,s),n}function fx(r){return um(512,t=>{let i=hm(r),s=10,a=512/s,n=_u(512,r+7,[[4,.5],[64,.3],[128,.2]]),o=t.createImageData(512,512),l=Array.from({length:s},()=>.9+i()*.1);for(let h=0;h<512;h++)for(let c=0;c<512;c++){let p=Math.floor(c/a),m=c-p*a,u=n[(h>>3)%512*512+c],f=l[p]*(.93+.07*u);(m<2||m>a-2)&&(f*=.62);let S=Math.round(255*Math.min(f,1)),g=(h*512+c)*4;o.data[g]=S,o.data[g+1]=S,o.data[g+2]=S,o.data[g+3]=255}t.putImageData(o,0,0)})}function gx(r){let t=_u(256,r,[[4,.42],[12,.32],[28,.18],[56,.08]]),i=document.createElement("canvas");i.width=256,i.height=256;let s=i.getContext("2d"),a=s.createImageData(256,256),n=3.8;for(let l=0;l<256;l++){let h=(l-1+256)%256,c=(l+1)%256;for(let p=0;p<256;p++){let m=(p-1+256)%256,u=(p+1)%256,f=(t[l*256+u]-t[l*256+m])*n,S=(t[c*256+p]-t[h*256+p])*n,g=1/Math.hypot(f,S,1),d=(l*256+p)*4;a.data[d]=Math.round((-f*g*.5+.5)*255),a.data[d+1]=Math.round((-S*g*.5+.5)*255),a.data[d+2]=Math.round((g*.5+.5)*255),a.data[d+3]=255}}s.putImageData(a,0,0);let o=new Jr(i);return o.wrapS=Lr,o.wrapT=Lr,o.generateMipmaps=!0,o}function dm(r){let e=Math.min(r?.capabilities?.getMaxAnisotropy?.()||1,8),t=lm(11,.88,1,[[8,.45],[32,.3],[128,.25]],.5),i=lm(23,.9,1,[[4,.5],[16,.3],[64,.2]],1/6),s=gx(77);s.repeat.set(.45,.45);let a=fx(5),n=a.clone();n.center.set(.5,.5),n.rotation=Math.PI/2,n.repeat.set(.7,.7),n.needsUpdate=!0;for(let c of[t,i,a,n,s])c.anisotropy=e;let o=c=>new ai({shadowSide:c.transparent?ki:Vi,...c}),l=(c,p={})=>new Gi({color:c,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...p});return{concreto:o({name:"Concreto claro",color:"#d9d4cb",roughness:.92,map:t}),cimentacion:o({name:"Concreto de cimentaci\xF3n",color:"#c6c0b5",roughness:.95,map:t}),yeso:o({name:"Aplanado blanco",color:"#eeeae3",roughness:.95}),madera:o({name:"Madera natural",color:"#b88d63",roughness:.78,map:a}),deck:o({name:"Deck de madera",color:"#b08661",roughness:.82,map:n}),pisoMadera:o({name:"Piso de madera",color:"#c6a07a",roughness:.72,map:n}),maderaClara:o({name:"Madera clara",color:"#cbae88",roughness:.7}),perfileria:o({name:"Perfiler\xEDa negra",color:"#2a2927",roughness:.42,metalness:.35}),cristal:o({name:"Cristal",color:"#a3b8bf",roughness:.05,metalness:.15,transparent:!0,opacity:.24,depthWrite:!1,envMapIntensity:1.4}),cristalEsmerilado:o({name:"Cristal esmerilado",color:"#e3e8e7",roughness:.4,transparent:!0,opacity:.72,depthWrite:!1}),tela:o({name:"Tela de lino",color:"#d6cdbf",roughness:1}),telaOscura:o({name:"Tela gris c\xE1lido",color:"#9f907e",roughness:1}),blanco:o({name:"Blanco",color:"#f2efe9",roughness:.9}),laca:o({name:"Laca blanca",color:"#e9e5dd",roughness:.5}),piedra:o({name:"Piedra",color:"#7b766f",roughness:.45}),ceramica:o({name:"Cer\xE1mica",color:"#f4f2ee",roughness:.25}),tapete:o({name:"Tapete",color:"#ccbea9",roughness:1}),impermeabilizante:o({name:"Impermeabilizante",color:"#e2ddd3",roughness:.95}),grava:o({name:"Grava",color:"#d6d0c4",roughness:1,map:t}),cubiertaVerde:o({name:"Cubierta ajardinada",color:"#9aa886",roughness:1,map:t}),terreno:o({name:"Terreno natural",color:"#ccc9b9",roughness:1,map:i}),terrenoCorte:o({name:"Corte del terreno",color:"#b6aa97",roughness:1,map:t}),banqueta:o({name:"Banqueta",color:"#d4cfc6",roughness:.95,map:t}),calle:o({name:"Calle",color:"#7b7771",roughness:.95,map:t}),lineaCalle:o({name:"Se\xF1alamiento",color:"#ece8e0",roughness:.9}),follaje:o({name:"Follaje",color:"#98a787",roughness:1,flatShading:!0}),follajeOscuro:o({name:"Follaje",color:"#849477",roughness:1,flatShading:!0}),tronco:o({name:"Tronco",color:"#6d6053",roughness:1}),grava2:o({name:"Grava",color:"#dcd6ca",roughness:1,map:t}),concretoVolcanico:o({name:"Concreto pigmentado volc\xE1nico",color:"#c0a790",roughness:.9,map:t}),barro:o({name:"Celos\xEDa de barro artesanal",color:"#b86848",roughness:.86,map:t}),basalto:o({name:"Piedra volc\xE1nica basalto",color:"#45494f",roughness:.68,map:t}),agua:(()=>{let c={uWaterTime:{value:0},uWaterNormal2:{value:s},uRippleOrigin:{value:new ue(0,0)},uRippleAge:{value:99}},p=new fn({name:"Espejo de agua",color:"#205166",roughness:.055,metalness:.14,clearcoat:1,clearcoatRoughness:.04,normalMap:s,normalScale:new ue(.32,.32),transparent:!0,opacity:.86,depthWrite:!1,envMapIntensity:2.35});return p.userData.waterUniforms=c,p.customProgramCacheKey=()=>"estudio-rivera-water-v1",p.onBeforeCompile=m=>{Object.assign(m.uniforms,c),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWaterWorld;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWaterWorld = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
            uniform float uWaterTime;
            uniform sampler2D uWaterNormal2;
            uniform vec2 uRippleOrigin;
            uniform float uRippleAge;
            varying vec3 vWaterWorld;`).replace("#include <normal_fragment_maps>",`#ifdef USE_NORMALMAP_OBJECTSPACE
              normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
              normal = normalize( normalMatrix * normal );
            #elif defined( USE_NORMALMAP_TANGENTSPACE )
              vec2 wUv1 = vWaterWorld.xz * 0.38 + vec2( uWaterTime * 0.036, uWaterTime * 0.022 );
              vec2 wUv2 = vWaterWorld.xz * 0.64 + vec2( -uWaterTime * 0.028, uWaterTime * 0.041 );
              vec3 n1 = texture2D( normalMap, wUv1 ).xyz * 2.0 - 1.0;
              vec3 n2 = texture2D( uWaterNormal2, wUv2 ).xyz * 2.0 - 1.0;
              vec3 mapN = normalize( vec3( ( n1.xy + n2.xy ) * 0.55, 1.0 ) );
              // Onda conc\xE9ntrica interactiva cuando el usuario toca el espejo o canal de agua
              if ( uRippleAge < 4.5 ) {
                vec2 dVec = vWaterWorld.xz - uRippleOrigin;
                float dist = length( dVec );
                float waveR = uRippleAge * 1.45;
                float env = exp( -abs( dist - waveR ) * 2.4 ) * exp( -uRippleAge * 0.72 );
                float slope = cos( ( dist - waveR ) * 16.0 ) * env * 0.55;
                vec2 dir = dist > 0.001 ? dVec / dist : vec2( 0.0 );
                mapN.xy += dir * slope;
                mapN = normalize( mapN );
              }
              mapN.xy *= normalScale;
              normal = normalize( tbn * mapN );
            #endif`).replace("#include <opaque_fragment>",`// Reflexi\xF3n Fresnel realista del cielo y profundidad azul verdosa sobre piedra volc\xE1nica
            float wNdotV = saturate( dot( normalize( normal ), normalize( vViewPosition ) ) );
            float wFresnel = pow( 1.0 - wNdotV, 3.2 );
            float wCaustic = 0.5 + 0.5 * sin( vWaterWorld.x * 3.1 + uWaterTime * 1.3 ) * cos( vWaterWorld.z * 2.7 - uWaterTime * 1.1 );
            outgoingLight = mix( outgoingLight * ( 0.92 + 0.14 * wCaustic ), outgoingLight + vec3( 0.16, 0.24, 0.30 ), wFresnel * 0.65 );
            diffuseColor.a = clamp( mix( 0.76, 0.96, wFresnel ), 0.72, 0.96 );
            #include <opaque_fragment>`)},p})(),cal:o({name:"Estuco mineral a la cal",color:"#f1ede4",roughness:.94,map:t}),parota:o({name:"Madera de parota",color:"#8f5a38",roughness:.72,map:a}),acero:o({name:"Acero estructural negro",color:"#24272c",roughness:.36,metalness:.55}),gravaOscura:o({name:"Grava volc\xE1nica oscura",color:"#50545a",roughness:1,map:t}),laton:o({name:"Lat\xF3n cepillado",color:"#c4a263",roughness:.32,metalness:.74}),aceroInox:o({name:"Acero cepillado",color:"#b7bcc2",roughness:.32,metalness:.72}),terracotaMaceta:o({name:"Barro terracota",color:"#b36b4c",roughness:.88,map:t}),espejo:o({name:"Espejo arquitect\xF3nico",color:"#d5dfe6",roughness:.05,metalness:.9,envMapIntensity:1.9}),arteArena:o({name:"Lienzo mineral arena",color:"#ded4c2",roughness:.95,map:t}),arteTerracota:o({name:"Lienzo terracota",color:"#c07a5c",roughness:.92,map:t}),arteAzul:o({name:"Lienzo azul pizarra",color:"#5b728c",roughness:.92,map:t}),luzCalida:new ai({name:"Difusor luminaria c\xE1lida",color:"#fff6e4",emissive:new Ve("#ffcb7d"),emissiveIntensity:1.85,roughness:.3,metalness:0}),pantallaLuz:new ai({name:"Pantalla textil c\xE1lida",color:"#f5ece0",emissive:new Ve("#ffbe66"),emissiveIntensity:.78,roughness:.85,metalness:0}),curva:l("#5f6368"),curvaBorde:l("#0b57d0"),huellaRelleno:l("#1a73e8",{transparent:!0,opacity:.14,depthWrite:!1}),huellaLinea:l("#0b57d0"),cota:l("#1f1f1f"),norte:new Gi({color:"#1f1f1f"}),sombra:new mn({color:"#1e293b",opacity:.16})}}var cm=new WeakMap;function yu(r){let e=cm.get(r);return e||(e=r.clone(),e.clippingPlanes=r.clippingPlanes,e.shadowSide=r.shadowSide,r.userData?.attachDaylight?.(e),e.color&&(e.color=r.color.clone().lerp(Ea,r.transparent?.55:.42)),"emissive"in e&&(e.emissive=Ea.clone(),e.emissiveIntensity=.18),r.transparent&&(e.opacity=Math.min(.6,r.opacity+.22)),cm.set(r,e)),e}function pm(r,e,t){let i=!1;for(let s=0,a=t.length-1;s<t.length;a=s++){let n=t[s][0],o=t[s][1],l=t[a][0],h=t[a][1];o>e!=h>e&&r<(l-n)*(e-o)/(h-o+1e-12)+n&&(i=!i)}return i}function vx(r,e,t){if(!pm(r,e,t.outline))return!1;for(let i of t.holes||[])if(pm(r,e,i))return!1;return!0}var _x=(()=>{let r=[{dx:0,dy:1,dz:0,w:.14}],e=(t,i,s,a)=>{let n=t*Math.PI/180,o=Math.sin(n),l=Math.cos(n),h=a/i;for(let c=0;c<i;c++){let p=(c*360/i+s)*(Math.PI/180);r.push({dx:Math.cos(p)*l,dy:o,dz:Math.sin(p)*l,w:h})}};return e(62,4,45,.24),e(28,8,0,.34),e(5,8,22.5,.28),r})(),Bt=(r,e,t)=>r<e?e:r>t?t:r;function mm(r){let{model:e}=r,t=1/0,i=-1/0,s=1/0,a=-1/0,n=1/0,o=-1/0,l=(J,Se,me,de,P,T)=>{J<t&&(t=J),Se>i&&(i=Se),me<s&&(s=me),de>a&&(a=de),P<n&&(n=P),T>o&&(o=T)};for(let J of e.walls||[])l(J.rect[0],J.rect[1],J.rect[2],J.rect[3],J.z[0],J.z[1]);for(let J of e.slabs||[])for(let[Se,me]of J.outline)l(Se,Se,me,me,J.z[0],J.z[1]);for(let J of e.parts||[])if(!(J.layer==="terreno"||J.layer==="cimentacion"||J.layer==="mobiliario"||J.layer==="iluminacion")&&!(J.id.includes("espejo-agua")||J.id.includes("canal-agua")))for(let{box:Se}of lr(J))l(Se[0],Se[1],Se[2],Se[3],Se[4],Se[5]);let h={x:[t,i],n:[s,a],z:[n,o]},c=2.6,p=.6,m=1.6,u=t-c,f=i+c,S=s-c,g=a+c,d=n-p,_=o+m,y=-g,M=-S,w=f-u,E=_-d,v=M-y,b=Math.max(w,v),N=Bt(b/60,.32,.44),R=Bt(Math.ceil(w/N),34,64),U=Bt(Math.ceil(E/N),16,30),G=Bt(Math.ceil(v/N),34,64),X=w/R,O=E/U,Z=v/G,ie=R*U*G,q=R,oe=R*U,te=(J,Se,me)=>J+Se*q+me*oe,B=new Uint8Array(ie),z=(J,Se,me,de,P,T,W,le=!0)=>{let re=-de,be=-me,Y=Math.floor((J-u)/X),D=Math.floor((Se-u)/X),ne=Math.floor((P-d)/O),F=Math.floor((T-d)/O),L=Math.floor((re-y)/Z),Q=Math.floor((be-y)/Z);le&&(D<Y&&(D=Y),F<ne&&(F=ne),Q<L&&(Q=L)),Y=Bt(Y,0,R-1),D=Bt(D,0,R-1),ne=Bt(ne,0,U-1),F=Bt(F,0,U-1),L=Bt(L,0,G-1),Q=Bt(Q,0,G-1);for(let pe=L;pe<=Q;pe++)for(let _e=ne;_e<=F;_e++){let Re=te(Y,_e,pe);for(let xe=Y;xe<=D;xe++,Re++)B[Re]=W}};for(let J of e.slabs||[]){let Se=1/0,me=-1/0,de=1/0,P=-1/0;for(let[D,ne]of J.outline)D<Se&&(Se=D),D>me&&(me=D),ne<de&&(de=ne),ne>P&&(P=ne);let T=Bt(Math.floor((Se-u)/X),0,R-1),W=Bt(Math.floor((me-u)/X),0,R-1),le=Bt(Math.floor((J.z[0]-d)/O),0,U-1),re=Bt(Math.floor((J.z[1]-d)/O),0,U-1),be=Bt(Math.floor((-P-y)/Z),0,G-1),Y=Bt(Math.floor((-de-y)/Z),0,G-1);for(let D=be;D<=Y;D++){let ne=-(y+(D+.5)*Z);for(let F=T;F<=W;F++){let L=u+(F+.5)*X;if(vx(L,ne,J))for(let Q=le;Q<=re;Q++)B[te(F,Q,D)]=1}}}for(let J of e.parts||[]){if(J.layer==="terreno"||J.layer==="cimentacion"||J.layer==="mobiliario"||J.layer==="iluminacion"||J.id.includes("barandal")||J.id.includes("tragaluz")||J.id.includes("espejo-agua")||J.id.includes("canal-agua"))continue;let Se=J.id.includes("pergola")||J.id.includes("celosia")||J.material==="barro";for(let{box:me,material:de}of lr(J))de==="cristal"||de==="cristalEsmerilado"||de==="agua"||z(me[0],me[1],me[2],me[3],me[4],me[5],Se?2:1,!Se)}for(let J of e.walls||[])for(let Se of Os(J))z(Se[0],Se[1],Se[2],Se[3],Se[4],Se[5],1,!0);for(let J of e.walls||[]){let[Se,me,de,P]=J.rect,T=me-Se>=P-de,W=Math.max(X,Z)*.55;for(let le of J.openings||[]){let re=le.kind==="door"||le.kind==="pivot"?3:le.glass==="frosted"?2:0,be=.04,Y=Math.min(le.span[0]+be,(le.span[0]+le.span[1])/2),D=Math.max(le.span[1]-be,(le.span[0]+le.span[1])/2),ne=Math.min(le.z[0]+be,(le.z[0]+le.z[1])/2),F=Math.max(le.z[1]-be,(le.z[0]+le.z[1])/2);T?z(Y,D,de-W,P+W,ne,F,re,!1):z(Se-W,me+W,Y,D,ne,F,re,!1)}}let ae=new Float32Array(ie),ye=new Float32Array(ie),j=new Float32Array(ie),ce=Math.min(X,O,Z)*.9,Te=Math.min(28,Math.ceil(Math.hypot(w,E,v)/ce)),Ee=1/X,ve=1/O,Ne=1/Z,rt=_x.map(J=>({sx:J.dx*ce*Ee,sy:J.dy*ce*ve,sz:J.dz*ce*Ne,dx:J.dx,w:J.w}));for(let J=0;J<G;J++)for(let Se=0;Se<U;Se++)for(let me=0;me<R;me++){let de=te(me,Se,J);if(B[de]===1)continue;let P=0,T=0,W=me+.5,le=Se+.5,re=J+.5;for(let Y=0;Y<rt.length;Y++){let D=rt[Y],ne=W+D.sx*.7,F=le+D.sy*.7,L=re+D.sz*.7,Q=1,pe=!1,_e=!1;for(let Re=0;Re<Te;Re++){if(ne<0||ne>=R||F<0||F>=U||L<0||L>=G){_e=!0;break}let xe=B[(ne|0)+(F|0)*q+(L|0)*oe];if(xe===1){Q=0;break}else if(xe===2)pe||(Q*=.62,pe=!0);else if(xe===3){Q*=.1;break}ne+=D.sx,F+=D.sy,L+=D.sz}if(_e||Q>0){let Re=_e?1:.7;P+=D.w*Q*Re,T+=D.w*Q*Re*D.dx}}ae[de]=Bt(P,0,1),ye[de]=Bt(T*2.4,-1,1);let be=0;for(let Y=-1;Y<=1;Y++){let D=J+Y;if(!(D<0||D>=G))for(let ne=-1;ne<=1;ne++){let F=Se+ne;if(!(F<0||F>=U))for(let L=-1;L<=1;L++){if(!L&&!ne&&!Y)continue;let Q=me+L;Q<0||Q>=R||B[te(Q,F,D)]===1&&be++}}}j[de]=1-.32*Bt((be-2)/14,0,1)}let Ue=Math.pow(.84,X),Oe=Math.pow(.85,O),he=Math.pow(.84,Z),ge=new Float32Array(ae),fe=new Float32Array(ye),Ae=(J,Se,me)=>{let de=te(J,Se,me),P=B[de];if(P===1)return;let T=P===3?.14:P===2?.78:1,W=ge[de],le=fe[de],re=(be,Y,D)=>{if(B[be]===1)return;let ne=B[be]===3?.14:1,F=ge[be]*Y*T*ne;F>W&&(W=F,le=Bt(fe[be]*.8+D*.35,-1,1))};J>0&&re(de-1,Ue,-1),J<R-1&&re(de+1,Ue,1),Se>0&&re(de-q,Oe,0),Se<U-1&&re(de+q,Oe,0),me>0&&re(de-oe,he,0),me<G-1&&re(de+oe,he,0),ge[de]=W,fe[de]=le};for(let J=0;J<3;J++){for(let Se=0;Se<G;Se++)for(let me=0;me<U;me++)for(let de=0;de<R;de++)Ae(de,me,Se);for(let Se=G-1;Se>=0;Se--)for(let me=U-1;me>=0;me--)for(let de=R-1;de>=0;de--)Ae(de,me,Se)}let we=ge,Be=new Float32Array(ie);for(let J=0;J<3;J++){for(let Se=0;Se<G;Se++)for(let me=0;me<U;me++)for(let de=0;de<R;de++){let P=te(de,me,Se);if(B[P]===1)continue;let T=we[P]*2,W=2;de>0&&B[P-1]!==1&&(T+=we[P-1],W++),de<R-1&&B[P+1]!==1&&(T+=we[P+1],W++),me>0&&B[P-q]!==1&&(T+=we[P-q],W++),me<U-1&&B[P+q]!==1&&(T+=we[P+q],W++),Se>0&&B[P-oe]!==1&&(T+=we[P-oe],W++),Se<G-1&&B[P+oe]!==1&&(T+=we[P+oe],W++),Be[P]=Math.max(ae[P],T/W)}[we,Be]=[Be,we]}let Xe=new Float32Array(ae),Ye=new Float32Array(we),st=new Float32Array(fe),at=new Float32Array(j);for(let J=0;J<G;J++)for(let Se=0;Se<U;Se++)for(let me=0;me<R;me++){let de=te(me,Se,J);if(B[de]!==1)continue;let P=0,T=0,W=0,le=0,re=0,be=[me>0?de-1:-1,me<R-1?de+1:-1,Se>0?de-q:-1,Se<U-1?de+q:-1,J>0?de-oe:-1,J<G-1?de+oe:-1];for(let Y of be)Y>=0&&B[Y]!==1&&(P+=ae[Y],T+=we[Y],W+=fe[Y],le+=j[Y],re++);re>0?(Xe[de]=P/re,Ye[de]=T/re,st[de]=W/re,at[de]=le/re):at[de]=.72}let ft=new Uint8Array(ie*4);for(let J=0;J<ie;J++){let Se=J*4;ft[Se]=Math.round(Bt(Xe[J],0,1)*255),ft[Se+1]=Math.round(Bt(Ye[J],0,1)*255),ft[Se+2]=Math.round(Bt(st[J]*.5+.5,0,1)*255),ft[Se+3]=Math.round(Bt(at[J],0,1)*255)}let H=new sa(ft,R,U,G);H.format=Di,H.type=pi,H.minFilter=si,H.magFilter=si,H.wrapS=bi,H.wrapT=bi,H.wrapR=bi,H.unpackAlignment=1,H.needsUpdate=!0;let yt=Math.max(X,O,Z)*1.12,bt={uDaylightVol:{value:H},uDaylightMin:{value:new C(u,d,y)},uDaylightInvSize:{value:new C(1/w,1/E,1/v)},uDaylightOffset:{value:yt},uDaylightStrength:{value:1},uSunEast:{value:.6},uSunDirect:{value:1},uSunBounceColor:{value:new Ve("#fff2de")},uNightInterior:{value:0},uHouseMin:{value:new C(t+.05,n+.05,-a+.05)},uHouseMax:{value:new C(i-.05,o-.05,-s-.05)}};function Mt(J,Se,me){let de=Bt(Math.floor((J-u)/X),0,R-1),P=Bt(Math.floor((me-d)/O),0,U-1),T=Bt(Math.floor((-Se-y)/Z),0,G-1),W=te(de,P,T);return{occ:B[W],skyVis:Xe[W],bounce:Ye[W],flowX:st[W],ao:at[W]}}return{texture:H,uniforms:bt,buildingBox:h,voxelSize:Math.max(X,O,Z),dims:[R,U,G],sampleAt:Mt,dispose(){H.dispose()}}}function xu(r,e){return!r||!r.isMeshStandardMaterial||r.transparent||(r.userData.attachDaylight=t=>xu(t,e),r.customProgramCacheKey=()=>"estudio-rivera-daylight-v2",r.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vDaylightPos;
        varying vec3 vDaylightNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vDaylightPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
        vDaylightNormal = normalize( mat3( modelMatrix ) * objectNormal );`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        precision highp sampler3D;
        uniform sampler3D uDaylightVol;
        uniform vec3 uDaylightMin;
        uniform vec3 uDaylightInvSize;
        uniform float uDaylightOffset;
        uniform float uDaylightStrength;
        uniform float uSunEast;
        uniform float uSunDirect;
        uniform vec3 uSunBounceColor;
        uniform float uNightInterior;
        uniform vec3 uHouseMin;
        uniform vec3 uHouseMax;
        varying vec3 vDaylightPos;
        varying vec3 vDaylightNormal;`).replace("#include <lights_fragment_end>",`if ( uDaylightStrength > 0.001 ) {
          vec3 dlNormal = normalize( vDaylightNormal );
          vec3 dlSamplePos = vDaylightPos + dlNormal * uDaylightOffset;
          vec3 dlUvw = ( dlSamplePos - uDaylightMin ) * uDaylightInvSize;
          vec3 dlEdge = min( dlUvw, 1.0 - dlUvw );
          float dlInside = smoothstep( 0.0, 0.06, min( dlEdge.x, min( dlEdge.y, dlEdge.z ) ) );
          vec4 dlTex = texture( uDaylightVol, clamp( dlUvw, 0.001, 0.999 ) );
          float dlSky = mix( 1.0, dlTex.r, dlInside );
          float dlBounce = mix( 1.0, dlTex.g, dlInside );
          float dlDirEW = mix( 0.0, dlTex.b * 2.0 - 1.0, dlInside );
          float dlAo = mix( 1.0, dlTex.a, dlInside );

          // Afinidad direccional con el sol: las fachadas y cuartos hacia el lado soleado reciben mayor rebote c\xE1lido
          float dlSunAlign = 0.5 + 0.5 * clamp( dlDirEW * uSunEast + 0.2, -1.0, 1.0 );
          // Curva radiosa perceptual: 0.04 en cuartos herm\xE9ticos sin ventana, 0.16\u20130.28 en pasillos/rincones,
          // 0.45\u20130.65 en estancias con ventanales o tragaluces y 1.00 a cielo abierto.
          float dlRadiosity = pow( max( dlBounce, 0.0 ), 0.64 );
          float dlIndirect = clamp( dlSky * 0.40 + dlRadiosity * ( 0.52 + 0.18 * dlSunAlign * uSunDirect ), 0.038, 1.0 ) * dlAo;
          float dlFactor = mix( 1.0, dlIndirect, uDaylightStrength );

          #if defined( RE_IndirectDiffuse )
            irradiance *= dlFactor;
            iblIrradiance *= dlFactor;
            // Rebote c\xE1lido de sol entrando por ventanales, patios y tragaluces
            float dlWarmBounce = dlRadiosity * ( 1.0 - dlSky ) * dlSunAlign * uSunDirect * uDaylightStrength * dlInside;
            irradiance += uSunBounceColor * ( dlWarmBounce * 0.38 * dlAo );

            // Iluminaci\xF3n arquitect\xF3nica interior c\xE1lida \xFAnicamente al anochecer/noche y dentro del volumen habitable
            if ( uNightInterior > 0.001 ) {
              vec3 inH = step( uHouseMin, dlSamplePos ) * step( dlSamplePos, uHouseMax );
              float inHouse = inH.x * inH.y * inH.z;
              float roomMask = smoothstep( 0.45, 0.12, dlSky ) * inHouse;
              irradiance += vec3( 1.0, 0.76, 0.48 ) * ( uNightInterior * roomMask * uDaylightStrength * ( 0.46 + 0.54 * dlAo ) );
            }
          #endif
          #if defined( RE_IndirectSpecular )
            radiance *= dlFactor;
          #endif
        }
        #include <lights_fragment_end>`)},r.needsUpdate=!0),r}function yx(){let t=document.createElement("canvas");t.width=512,t.height=256;let i=t.getContext("2d");i.fillStyle="#f6d6b8",i.fillRect(0,0,512,256),i.fillStyle="#2d3138",i.fillRect(0,0,512,256*.34),i.beginPath(),i.ellipse(512*.5,256*.52,512*.16,256*.28,0,0,Math.PI*2),i.fillStyle="#f6d6b8",i.fill(),i.fillStyle="#2d3138",i.fillRect(0,256*.28,512*.28,256*.34),i.fillRect(512*.72,256*.28,512*.28,256*.34);let s=512*.5,a=256*.54;i.fillStyle="rgba(232, 122, 114, 0.42)",i.beginPath(),i.ellipse(s-34,a+12,11,7,0,0,Math.PI*2),i.ellipse(s+34,a+12,11,7,0,0,Math.PI*2),i.fill(),i.fillStyle="#1d2128",i.beginPath(),i.arc(s-21,a-6,7.5,0,Math.PI*2),i.arc(s+21,a-6,7.5,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(s-18.5,a-9,2.5,0,Math.PI*2),i.arc(s+23.5,a-9,2.5,0,Math.PI*2),i.fill(),i.strokeStyle="#2d3138",i.lineWidth=3.2,i.lineCap="round",i.beginPath(),i.arc(s-21,a-12,11,Math.PI*1.22,Math.PI*1.78),i.stroke(),i.beginPath(),i.arc(s+21,a-12,11,Math.PI*1.22,Math.PI*1.78),i.stroke(),i.strokeStyle="#1d2128",i.lineWidth=5.2,i.lineCap="round",i.beginPath(),i.arc(s,a+4,23,Math.PI*.16,Math.PI*.84),i.stroke();let n=new Jr(t);return n.colorSpace=Zt,n.needsUpdate=!0,n}function fm(){let r=new Dt;r.name="avatar-monito",r.visible=!1;let e=new Dt;r.add(e);let t=yx(),i=new ai({map:t,roughness:.62,metalness:.02,emissive:"#3a2e25",emissiveIntensity:.14}),s=new ai({color:"#f6d6b8",roughness:.68,emissive:"#3a2e25",emissiveIntensity:.12}),a=new ai({color:"#1a73e8",roughness:.58,emissive:"#0c2f63",emissiveIntensity:.16}),n=new ai({color:"#f8fafc",roughness:.75,emissive:"#334155",emissiveIntensity:.1}),o=new ai({color:"#2b323c",roughness:.8}),l=new ai({color:"#f1f3f4",roughness:.58,emissive:"#334155",emissiveIntensity:.1}),h=[t,i,s,a,n,o,l],c=(b,N)=>{h.push(b);let R=new ct(b,N);return R.castShadow=!1,R.receiveShadow=!0,R.raycast=()=>{},R},p=new Dt;p.position.set(0,1.44,0);let m=c(new ts(.155,24,18),i);m.position.set(0,.11,0),m.rotation.y=Math.PI/2,p.add(m);for(let b of[-1,1]){let N=c(new ts(.032,10,8),s);N.position.set(b*.15,.1,0),p.add(N)}e.add(p);let u=c(new tr(.055,.062,.09,12),s);u.position.set(0,1.41,0),e.add(u);let f=c(new tr(.088,.115,.055,16),n);f.position.set(0,1.36,0),e.add(f);let S=c(new $r(.155,.34,8,16),a);S.scale.set(1.12,1,.74),S.position.set(0,1.09,0),e.add(S);function g(b){let N=new Dt;N.position.set(b*.225,1.31,0);let R=c(new $r(.048,.38,6,12),a);R.position.set(0,-.22,0);let U=c(new ts(.052,12,10),s);return U.position.set(0,-.45,0),N.add(R,U),N}let d=g(-1),_=g(1);e.add(d,_);function y(b){let N=new Dt;N.position.set(b*.092,.82,0);let R=c(new $r(.06,.62,6,12),o);R.position.set(0,-.37,0);let U=c(new er(.11,.09,.22),l);return U.position.set(0,-.76,-.04),N.add(R,U),N}let M=y(-1),w=y(1);e.add(M,w),r.traverse(b=>b.layers.set(1));let E=0;function v({x:b,n:N,footY:R,yaw:U,pitch:G,moving:X,bobPhase:O,posture:Z="stand",dt:ie=.016}){r.position.set(b,R,-N),r.rotation.y=U,p.rotation.x=sr.clamp(G*.65,-.55,.55),E>0&&(E=Math.max(0,E-ie));let q=X?Math.sin(O)*.45:0;if(Z==="sit"?(e.position.y=-.36,M.rotation.x=1.38,w.rotation.x=1.38,d.rotation.x=.42,_.rotation.x=.42,d.rotation.z=-.08,_.rotation.z=.08):Z==="lie"?(e.position.y=-.58,M.rotation.x=1.5,w.rotation.x=1.5,d.rotation.x=.2,_.rotation.x=.2,d.rotation.z=-.08,_.rotation.z=.08):Z==="crouch"?(e.position.y=-.44,M.rotation.x=.65+q*.5,w.rotation.x=.65-q*.5,d.rotation.x=-q*.6,_.rotation.x=q*.6,d.rotation.z=-.08,_.rotation.z=.08):(e.position.y=0,M.rotation.x=q,w.rotation.x=-q,d.rotation.x=-q*.75,_.rotation.x=q*.75,d.rotation.z=-.06,_.rotation.z=.06),E>0){let oe=Math.min(1,E/.35)*Math.min(1,(2.2-E)/.25+.2);_.rotation.z=2.45*Math.min(oe,1)+Math.sin(E*14)*.26,_.rotation.x=.25}}return{group:r,update:v,triggerWave(){E=2.2},get waving(){return E>0},dispose(){for(let b of h)b.dispose?.()}}}function vm(r,e=!1){let t=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),s=new Set(Object.keys(r[0].morphAttributes)),a={},n={},o=r[0].morphTargetsRelative,l=new Pt;l.morphTargetsRelative=o;let h=0;for(let c=0;c<r.length;++c){let p=r[c],m=0,u=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in p.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(p.attributes[f]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in p.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[f].length!==r[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;n[f]===void 0&&(n[f]=[]),n[f].push(p.morphAttributes[f]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=p.index.count;else if(p.attributes.position!==void 0)f=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(t){let c=0,p=[];for(let m=0;m<r.length;++m){let u=r[m].index;for(let f=0;f<u.count;++f)p.push(u.getX(f)+c);c+=r[m].attributes.position.count}l.setIndex(p)}for(let c in a){let p=gm(a[c]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,p)}for(let c in n){let p=n[c][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let m=0;m<p;++m){let u=[];for(let S=0;S<n[c].length;++S)u.push(n[c][S][m]);let f=gm(u);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(f)}}}return l}function gm(r){let e,t,i,s=-1,a=0;for(let h=0;h<r.length;++h){let c=r[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=c.count*t}let n=new e(a),o=new vi(n,t,i),l=0;for(let h=0;h<r.length;++h){let c=r[h];if(c.isInterleavedBufferAttribute){let p=l/t;for(let m=0,u=c.count;m<u;m++)for(let f=0;f<t;f++){let S=c.getComponent(m,f);o.setComponent(m+p,f,S)}}else n.set(c.array,l);l+=c.count*t}return s!==void 0&&(o.gpuType=s),o}var Hn=class{constructor(){this.position=[],this.normal=[],this.uv=[]}quad(e,t,i,s,a){let n=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],l=n[1]*o[2]-n[2]*o[1],h=n[2]*o[0]-n[0]*o[2],c=n[0]*o[1]-n[1]*o[0],p=Math.hypot(l,h,c)||1;l/=p,h/=p,c/=p;for(let[m,u]of[[e,a[0]],[t,a[1]],[i,a[2]],[e,a[0]],[i,a[2]],[s,a[3]]])this.position.push(m[0],m[1],m[2]),this.normal.push(l,h,c),this.uv.push(u[0],u[1])}get count(){return this.position.length/3}build(){let e=new Pt;return e.setAttribute("position",new Ke(this.position,3)),e.setAttribute("normal",new Ke(this.normal,3)),e.setAttribute("uv",new Ke(this.uv,2)),e.computeBoundingBox(),e.computeBoundingSphere(),e}};function xx(r,e,t,i,s,a,n){let o=-s,l=-i,h=a,c=n;r.quad([t,h,l],[t,h,o],[t,c,o],[t,c,l],[[i,h],[s,h],[s,c],[i,c]]),r.quad([e,h,o],[e,h,l],[e,c,l],[e,c,o],[[-s,h],[-i,h],[-i,c],[-s,c]]),r.quad([e,h,l],[t,h,l],[t,c,l],[e,c,l],[[e,h],[t,h],[t,c],[e,c]]),r.quad([t,h,o],[e,h,o],[e,c,o],[t,c,o],[[-t,h],[-e,h],[-e,c],[-t,c]]),r.quad([e,c,l],[t,c,l],[t,c,o],[e,c,o],[[e,i],[t,i],[t,s],[e,s]]),r.quad([t,h,l],[e,h,l],[e,h,o],[t,h,o],[[-t,i],[-e,i],[-e,s],[-t,s]])}function yi(r){let e=new Hn;for(let t of r){let[i,s,a,n,o,l]=t;s-i<=1e-6||n-a<=1e-6||l-o<=1e-6||xx(e,i,s,a,n,o,l)}return e.build()}function wa(r,e,t){let i=new dr(r.map(([a,n])=>new ue(a,n))),s=new xs(i,{depth:t-e,bevelEnabled:!1,steps:1});return s.rotateY(Math.PI/2),s.translate(e,0,0),s}function Mu(r,e=[],t,i){let s=new dr(r.map(([n,o])=>new ue(n,o)));for(let n of e)s.holes.push(new _s(n.map(([o,l])=>new ue(o,l))));let a=new xs(s,{depth:i-t,bevelEnabled:!1,steps:1});return a.rotateX(-Math.PI/2),a.translate(0,t,0),a}function bc(r,e,t,i,s,a){let n=Math.max(1,Math.min(32,Math.ceil(Math.abs(i-t)/1.25))),o=new Hn;for(let m=0;m<n;m++){let u=t+(i-t)*m/n,f=t+(i-t)*(m+1)/n,S=s(u),g=s(f);o.quad([r,S,-u],[e,S,-u],[e,g,-f],[r,g,-f],[[r,u],[e,u],[e,f],[r,f]])}let l=o.count,h=s(t),c=s(i);o.quad([r,a,-t],[e,a,-t],[e,h,-t],[r,h,-t],[[r,a],[e,a],[e,h],[r,h]]),o.quad([e,a,-i],[r,a,-i],[r,c,-i],[e,c,-i],[[-e,a],[-r,a],[-r,c],[-e,c]]);for(let m=0;m<n;m++){let u=t+(i-t)*m/n,f=t+(i-t)*(m+1)/n,S=s(u),g=s(f);o.quad([e,a,-u],[e,a,-f],[e,g,-f],[e,S,-u],[[u,a],[f,a],[f,g],[u,S]]),o.quad([r,a,-f],[r,a,-u],[r,S,-u],[r,g,-f],[[-f,a],[-u,a],[-u,S],[-f,g]])}o.quad([e,a,-t],[r,a,-t],[r,a,-i],[e,a,-i],[[-e,t],[-r,t],[-r,i],[-e,i]]);let p=o.build();return p.addGroup(0,l,0),p.addGroup(l,o.count-l,1),p}function _r(r,e,t=.012){let i=new Hn;for(let[s,a,n,o]of r){let l=Math.max(1,Math.min(24,Math.ceil(Math.abs(o-n)/1.5)));for(let h=0;h<l;h++){let c=n+(o-n)*h/l,p=n+(o-n)*(h+1)/l,m=e(c)+t,u=e(p)+t;i.quad([s,m,-c],[a,m,-c],[a,u,-p],[s,u,-p],[[s,c],[a,c],[a,p],[s,p]])}}return i.build()}function Tc(r){let e=r.filter(Boolean).map(i=>{let s=i.index?i.toNonIndexed():i;s.clearGroups();for(let a of Object.keys(s.attributes))["position","normal","uv"].includes(a)||s.deleteAttribute(a);return s});if(e.length===1)return e[0];let t=vm(e,!1);return t.computeBoundingBox(),t.computeBoundingSphere(),t}function Mx(r){if(r.explode)return r.explode;if(r.level==="sitio")return"sitio";if(r.layer==="cimentacion"||r.level==="cimentacion")return"cimentacion";if(r.level==="cubierta")return"cubierta";let e=r.layer==="muros"||r.layer==="aberturas"||r.vertical;return`${r.level}-${e?"env":"base"}`}function as(r,e,t){let i=new Dt;i.name=r.id;for(let a of e){let n=typeof a.material=="string"?t[a.material]:a.material;if(!n)throw new Error(`Material desconocido: ${a.material}`);let o=new ct(a.geometry,n);a.role&&(o.userData.role=a.role),a.mirror&&(o.userData.mirror=a.mirror);let l=!Array.isArray(n)&&n.transparent,h=!Array.isArray(n)&&(n===t.luzCalida||n===t.pantallaLuz);o.castShadow=a.castShadow??(!l&&!h),o.receiveShadow=a.receiveShadow??(!l&&!h),l&&(o.renderOrder=2),o.name=`${r.id}:${a.material?.name||a.material}`,i.add(o)}i.userData.info={selectable:!0,...r,explode:Mx(r)};let s=e.flatMap(a=>a.boxes||[]);return s.length&&(i.userData.boxes=s),i}function Sx(r,e){return Vu(r,e).map(({material:t,boxes:i,role:s})=>({geometry:yi(i),material:t,boxes:i,role:s}))}function bx(r){let e=(r.z[1]-r.z[0])/r.risers,t=r.going,i=[[r.n0,r.z[0]]];for(let u=0;u<r.risers;u++){let f=r.n0+u*t;i.push([f,r.z[0]+(u+1)*e]),u<r.risers-1&&i.push([f+t,r.z[0]+(u+1)*e])}let s=r.n0+(r.risers-1)*t,a=e/t,n=.36;i.push([s,r.z[1]-n]),i.push([s-(r.z[1]-n-r.z[0])/a,r.z[0]]);let o=[];for(let u=1;u<r.risers;u++){let f=r.n0+(u-1)*t;o.push([r.x[0],r.x[1],f,f+t+.01,r.z[0]+u*e,r.z[0]+u*e+.025])}let l=r.handrailX,h=.9,c=wa([[r.n0+.1,r.z[0]+e+h],[s,r.z[1]+h],[s,r.z[1]+h+.04],[r.n0+.1,r.z[0]+e+h+.04]],l[0],l[1]),p=[],m=[0,Math.floor((r.risers-1)/2),r.risers-2];for(let u of m){let f=r.n0+u*t+t/2,S=r.z[0]+(u+1)*e,g=r.z[0]+e+h+(f-r.n0-.1)/(s-r.n0-.1)*(r.z[1]-r.z[0]-e);p.push([l[0],l[1],f-.02,f+.02,S,g])}return[{geometry:wa(i,r.x[0],r.x[1]),material:"concreto"},{geometry:yi(o),material:"madera"},{geometry:c,material:"perfileria"},{geometry:yi(p),material:"perfileria"}]}function Tx(r){let e=r.terrace.stair,t=r.terrace.level,i=(t-e.bottomLevel)/e.risers,s=e.going,a=-1.7,n=[[e.n[0],a],[e.n[0],t-i]];for(let o=1;o<e.risers;o++){let l=e.n[0]+o*s;n.push([l,t-o*i]),o<e.risers-1&&n.push([l,t-(o+1)*i])}return n.push([e.n[0]+(e.risers-1)*s,a]),wa(n,e.x[0],e.x[1])}function Ex(r,e){let{site:t}=r,i=r.model.foundation,s=o=>Us(t,o),a="ABCDEFGH",n=(o,l,h,c,p,m,u)=>{let f=s(c)-.6,S=s(c)-.9;e({id:o,name:l,level:"cimentacion",layer:"cimentacion"},[{geometry:yi([[h-m/2,h+m/2,c-m/2,c+m/2,S,f]]),material:"cimentacion"},{geometry:yi([[h-p/2,h+p/2,c-p/2,c+p/2,f,u]]),material:"concreto"}])};if(i.house&&i.house.xs.forEach((o,l)=>{i.house.ns.forEach((h,c)=>{n(`apoyo-${a[l]}${c+1}`,`Apoyo de concreto ${a[l]}-${c+1}`,o,h,i.house.size,i.house.footing,i.house.top)})}),i.terrace&&i.terrace.xs.forEach((o,l)=>{i.terrace.ns.forEach((h,c)=>{n(`apoyo-terraza-${l}${c}`,`Apoyo de la terraza T-${l*i.terrace.ns.length+c+1}`,o,h,i.terrace.size,i.terrace.footing,i.terrace.top)})}),i.walkway&&r.access?.walkway){let o=r.access.walkway,l=r.levels.groundFloor-r.levels.street,h=c=>r.levels.street-.2+l*(c-o.n[0])/Math.max(o.n[1]-o.n[0],.1);i.walkway.ns.forEach((c,p)=>{n(`apoyo-andador-${p}`,`Apoyo del andador ${p+1}`,i.walkway.x,c,i.walkway.size,i.walkway.footing,h(c))})}if(i.walls)for(let o of i.walls)e({id:o.id,name:o.name,level:"cimentacion",layer:"cimentacion"},[{geometry:yi(o.boxes),material:o.material||"cimentacion",boxes:o.boxes}]);if(i.house&&!i.skipTieBeams){let o=i.house.ns,l=[],h=[];for(let c of i.house.xs){let p=o[0],m=o[o.length-1];l.push(wa([[p,s(p)-.9],[m,s(m)-.9],[m,s(m)-.6],[p,s(p)-.6]],c-.15,c+.15))}for(let c of o)h.push([i.house.xs[0],i.house.xs[i.house.xs.length-1],c-.15,c+.15,s(c)-.9,s(c)-.6]);e({id:"contratrabes",name:"Contratrabes de liga",level:"cimentacion",layer:"cimentacion"},[...l.map(c=>({geometry:c,material:"cimentacion"})),{geometry:yi(h),material:"cimentacion"}])}}function _m(r,e){let t=r.model,i=[],s=(n,o)=>{let l=as(n,o,e);return i.push(l),l};for(let n of t.walls){let o=Os(n);s({id:n.id,name:n.name,level:n.level,layer:"muros"},[{geometry:yi(o),material:n.material,boxes:o}]);for(let l of n.openings||[]){let h=Sx(n,l);h.length&&s({id:l.id,name:l.name,level:n.level,layer:"aberturas",openingKind:l.kind},h)}}for(let n of t.slabs){let o=[{geometry:Mu(n.outline,n.holes,n.z[0],n.z[1]),material:n.material}];n.finish&&o.push({geometry:Mu(n.finish.outline,n.finish.holes,n.finish.z[0],n.finish.z[1]),material:n.finish.material}),s({id:n.id,name:n.name,level:n.level,levelLabel:n.levelLabel,layer:n.layer,overhead:n.overhead,explode:n.explode},o)}for(let n of t.parts){let o=n.meshes||[{material:n.material,boxes:n.boxes}];s({id:n.id,name:n.name,level:n.level,levelLabel:n.levelLabel,layer:n.layer,overhead:n.overhead,explode:n.explode,vertical:n.vertical},o.map(l=>({geometry:yi(l.boxes),material:l.material,boxes:l.boxes,mirror:l.mirror})))}let a=t.stair;if(a&&s({id:a.id,name:a.name,level:a.level,layer:a.layer},bx(a)),r.terrace?.stair&&s({id:"escalinata-jardin",name:"Escalinata al jard\xEDn",level:"pb",levelLabel:"Planta baja \xB7 exterior",layer:"estructura"},[{geometry:Tx(r),material:"concreto"}]),t.foundation&&Ex(r,s),r.access?.walkway){let n=r.access.walkway,o=n.z0??r.levels.street,l=n.z1??r.levels.groundFloor;s({id:"andador",name:n.name||"Andador de acceso",level:"sitio",layer:"estructura"},[{geometry:wa([[n.n[0],o-.2],[n.n[1],l-.2],[n.n[1],l],[n.n[0],o]],n.x[0],n.x[1]),material:n.material||"concreto"}])}if(r.streetWall){let n=r.streetWall;s({id:"barda",name:n.name||"Barda de acceso",level:"sitio",layer:"muros"},[{geometry:yi(n.segments.map(([o,l])=>[o,l,n.n[0],n.n[1],-.4,n.height])),material:n.material||"concreto"}])}if(r.access?.gate&&r.streetWall){let n=r.streetWall,o=r.access.gate,l=[];for(let h=o.x[0]+.06;h<o.x[1]-.05;h+=.1)l.push([h,h+.035,.08,.12,.05,n.height-.04]);l.push([o.x[0]+.02,o.x[1]-.02,.06,.14,.04,.1]),l.push([o.x[0]+.02,o.x[1]-.02,.06,.14,n.height-.1,n.height-.04]),s({id:"puerta-peatonal",name:"Puerta peatonal",level:"sitio",layer:"aberturas"},[{geometry:yi(l),material:"perfileria"}])}return i}function wx(r){let e=r>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Cs(r,e,t,i){let s=[];for(let a=r;a<e-1e-6;a+=t+i)s.push([a,Math.min(a+t,e)]);return s}function ym(r,e){let{site:t}=r,i=B=>Us(t,B),s=t.baseLevel,a=t.street,n=t.frontLevel-t.backLevel,o=t.terrainLabel||(Math.abs(n)<.01?"Terreno natural plano \xB7 nivel +0.00":`Terreno natural \xB7 ${n>0?"baja":"sube"} ${Math.abs(n).toFixed(2)} m al norte`),l=as({id:"terreno",name:o,level:"sitio",layer:"terreno",siteBase:!0},[{geometry:bc(0,t.width,0,t.depth,i,s),material:[e.terreno,e.terrenoCorte],castShadow:!1}],e),h=(a.road[0]+a.road[1])/2,c=Cs(a.extent[0]+.4,a.extent[1]-.4,1.6,1.2).map(([B,z])=>[B,z,h-.06,h+.06,a.roadLevel,a.roadLevel+.006]),p=as({id:"calle",name:"Calle y banqueta \xB7 nivel +0.00",level:"sitio",layer:"terreno",siteBase:!0},[{geometry:bc(a.extent[0],a.extent[1],a.sidewalk[0],a.sidewalk[1],()=>t.frontLevel,s),material:[e.banqueta,e.terrenoCorte],castShadow:!1},{geometry:bc(a.extent[0],a.extent[1],a.road[0],a.road[1],()=>a.roadLevel,s),material:[e.calle,e.terrenoCorte],castShadow:!1},{geometry:yi(c),material:"lineaCalle",castShadow:!1}],e),m=[];if(r.freeStrip){let B=r.freeStrip;m.push(as({id:"franja-libre",name:"Franja lateral libre (grava)",level:"sitio",layer:"terreno"},[{geometry:_r([[B.x[0],B.x[1],B.n[0],B.n[1]]],i,.015),material:"grava2",castShadow:!1}],e))}for(let B of r.sitePaving||[])m.push(as({id:B.id,name:B.name,level:"sitio",layer:B.layer||"terreno"},[{geometry:_r(B.rects,i,B.offset??.016),material:B.material||"basalto",castShadow:!1}],e));function u(B,z,ae,ye,j,ce,Te,Ee,ve=6){let Ne=new C(B,z,ae),Ue=new C(ye,j,ce).clone().sub(Ne),Oe=Ue.length(),he=new tr(Ee,Te,Oe,ve);return he.translate(0,Oe/2,0),he.applyQuaternion(new li().setFromUnitVectors(new C(0,1,0),Ue.normalize())),he.translate(B,z,ae),he}let f=wx(42);for(let B of r.vegetation?.trees||[]){let z=B.z0??i(B.n),ae=.5,ye=B.canopy*.86,j=ye*.72,ce=z+Math.max(B.height-j,j+1.15),Te=ce-j,Ee=z-ae,Ne=ce+j*.18-Ee,rt=Math.min(Math.max(B.canopy*.082,.1),.22),Ue=rt*.44,Oe=[],he=new tr(Ue,rt,Ne,8);he.translate(B.x,Ee+Ne/2,-B.n),Oe.push(he);let ge=[],fe=new es(ye,1);fe.scale(1,.72,1),fe.translate(B.x,ce,-B.n),ge.push(fe);let Ae=f()*Math.PI*2;for(let we=0;we<3;we++){let Be=B.canopy*(.45+f()*.09),Xe=Ae+we*(Math.PI*2/3)+(f()-.5)*.45,Ye=Math.max(.08,B.canopy-Be-.04),st=Math.min(B.canopy*.35,Ye),at=B.x+Math.cos(Xe)*st,ft=-B.n+Math.sin(Xe)*st,H=ce-j*(.14+f()*.24),yt=new es(Be,1);yt.scale(1,.74,1),yt.translate(at,H,ft),ge.push(yt);let bt=Math.min(ce-.15,Math.max(z+.9,Te-.42+we*.1));Oe.push(u(B.x,bt,-B.n,at,H,ft,Ue*.85,Ue*.36,6))}m.push(as({id:B.id,name:B.name,level:"sitio",layer:"terreno"},[{geometry:Tc(Oe),material:"tronco"},{geometry:Tc(ge),material:"follaje"}],e))}if(r.vegetation?.shrubs?.length){let B=r.vegetation.shrubs.map(([z,ae,ye],j)=>{let ce=new es(ye,1);return ce.scale(1,.7,1),ce.rotateY(j*.7),ce.translate(z,i(ae)+ye*.34,-ae),ce});m.push(as({id:"arbustos",name:"Arbustos y cubresuelos",level:"sitio",layer:"terreno"},[{geometry:Tc(B),material:"follajeOscuro"}],e))}let S=[],g={curvas:new Dt,huella:new Dt,cotas:new Dt};for(let[B,z]of Object.entries(g))z.name=`overlay-${B}`;let d=[],_=[];t.contours.forEach((B,z)=>{let ae=z===0||z===t.contours.length-1;if(ae){let j=z===0?[0,.16]:[t.depth-.16,t.depth];for(let[ce,Te]of Cs(0,t.width,.8,.4))_.push([ce,Te,j[0],j[1]])}else d.push([0,t.width,B-.045,B+.045]);let ye=i(B);S.push({overlay:"curvas",text:ku(ye),extra:ae?" \xB7 curva de borde":"",className:ae?"label3d--accent":"",position:new C(t.width+.35,ye+(ae?.05:0),-B),align:"left"})}),g.curvas.add(new ct(_r(d,i,.02),e.curva)),g.curvas.add(new ct(_r(_,i,.025),e.curvaBorde));let y=r.footprints.groundFloor,M=r.footprints.upperFloor,w=.12;if(g.huella.add(new ct(_r([[y.x[0],y.x[1],y.n[0],y.n[1]]],i,.018),e.huellaRelleno)),g.huella.add(new ct(_r([[y.x[0],y.x[1],y.n[0],y.n[0]+w],[y.x[0],y.x[1],y.n[1]-w,y.n[1]],[y.x[0],y.x[0]+w,y.n[0],y.n[1]],[y.x[1]-w,y.x[1],y.n[0],y.n[1]]],i,.03),e.huellaLinea)),M){let B=[];for(let[ae,ye]of Cs(M.x[0],M.x[1],.5,.3))B.push([ae,ye,M.n[0],M.n[0]+.06],[ae,ye,M.n[1]-.06,M.n[1]]);for(let[ae,ye]of Cs(M.n[0],M.n[1],.5,.3))B.push([M.x[0],M.x[0]+.06,ae,ye],[M.x[1]-.06,M.x[1],ae,ye]);g.huella.add(new ct(_r(B,i,.03),e.huellaLinea)),S.push({overlay:"huella",text:`Planta alta ${M.area} m\xB2 (proyecci\xF3n)`,className:"",position:new C((M.x[0]+M.x[1])/2,i(M.n[1]-1.2)+.05,-(M.n[1]-1.2))})}if(r.terrace){let B=r.terrace,z=[];for(let[ye,j]of Cs(B.x[0],B.x[1],.35,.25))z.push([ye,j,B.n[1]-.05,B.n[1]]);for(let[ye,j]of Cs(B.n[0],B.n[1],.35,.25))z.push([B.x[0],B.x[0]+.05,ye,j],[B.x[1]-.05,B.x[1],ye,j]);g.huella.add(new ct(_r(z,i,.03),e.huellaLinea));let ae=B.n[0]+(B.n[1]-B.n[0])*.8;S.push({overlay:"huella",text:B.name,className:"",position:new C((B.x[0]+B.x[1])/2,i(ae)+.05,-ae)})}let E=(y.n[0]+y.n[1])/2;S.push({overlay:"huella",text:`Huella ${y.name?.toLowerCase()||"planta baja"} \xB7 ${y.area} m\xB2`,className:"label3d--accent",position:new C((y.x[0]+y.x[1])/2,i(E)+.05,-E)});let v=t.width,b=t.depth,N=.006,R=[[0,v,1.12,1.17,t.frontLevel+N,t.frontLevel+N+.012],[-.025,.025,0,1.5,t.frontLevel+N,t.frontLevel+N+.012],[v-.025,v+.025,0,1.5,t.frontLevel+N,t.frontLevel+N+.012],[-.03,.03,.95,1.35,t.frontLevel+N,t.frontLevel+N+.02],[v-.03,v+.03,.95,1.35,t.frontLevel+N,t.frontLevel+N+.02]].map(([B,z,ae,ye,j,ce])=>[B,z,-ye,-ae,j,ce]),U=-.9,G=Math.abs(t.frontLevel-t.backLevel);if(G>.02){for(let[B,z]of Cs(0,b,.6,.4))R.push([U-.025,U+.025,B,z,t.frontLevel-.02,t.frontLevel+.02]);R.push([U-.04,U+.04,b-.04,b+.04,Math.min(t.backLevel,t.frontLevel),Math.max(t.backLevel,t.frontLevel)])}R.push([U-.25,0,-.02,.02,t.frontLevel-.02,t.frontLevel+.02]),R.push([U-.25,0,b-.02,b+.02,t.backLevel-.02,t.backLevel+.02]),g.cotas.add(new ct(yi(R),e.cota)),g.cotas.add(new ct(_r([[U-.03,U+.03,0,b]],i,.02),e.cota)),S.push({overlay:"cotas",text:`${v.toFixed(2)} m`,className:"label3d--strong",position:new C(v/2,t.frontLevel+.05,1.45)}),S.push({overlay:"cotas",text:`${b.toFixed(2)} m`,className:"label3d--strong",position:new C(U-.3,i(b/2)+.05,-b/2),align:"right"}),S.push({overlay:"cotas",text:G>.02?`Desnivel ${G.toFixed(2)} m`:"Predio plano \xB7 +0.00",className:"label3d--accent",position:new C(U-.3,(t.frontLevel+t.backLevel)/2,-b),align:"right"});let X=new Dt;X.name="site-fixed";let O=new ct(new ir(260,260),e.sombra);O.rotation.x=-Math.PI/2,O.position.set(t.width/2,s-.002,-t.depth/2),O.receiveShadow=!0,O.userData.isTable=!0,X.add(O);let Z=new dr([new ue(0,1.7),new ue(.85,-.95),new ue(0,-.45),new ue(-.85,-.95)]),ie=new pa(Z);ie.rotateX(-Math.PI/2);let q=new C(t.width+4.6,s+.004,-(t.depth-2.5));ie.translate(q.x,q.y,q.z);let oe=new da(1.95,2.05,48);oe.rotateX(-Math.PI/2),oe.translate(q.x,q.y,q.z);let te=new Dt;return te.name="flecha-norte",te.add(new ct(ie,e.norte),new ct(oe,e.norte)),X.add(te),S.push({always:!0,text:"N",className:"label3d--north",position:new C(q.x,q.y+.02,q.z-2.6)}),S.push({always:!0,text:a.name,className:"label3d--street",position:new C(t.width/2,a.roadLevel+.02,-h)}),{terrain:l,street:p,landscape:m,overlays:g,fixed:X,northArrow:te,labels:S}}var xm=sr.degToRad,Ni=(r,e,t)=>Math.min(Math.max(r,e),t);function Mm(r,e,t){let i=!1;for(let s=0,a=t.length-1;s<t.length;a=s++){let n=t[s][0],o=t[s][1],l=t[a][0],h=t[a][1];o>e!=h>e&&r<(l-n)*(e-o)/(h-o+1e-12)+n&&(i=!i)}return i}function Sm(r,e,t){if(!Mm(r,e,t.outline))return!1;for(let i of t.holes||[])if(Mm(r,e,i))return!1;return!0}function bm(r){let e=1/0,t=-1/0,i=1/0,s=-1/0,a=1/0,n=-1/0;for(let o of r)o[0]<e&&(e=o[0]),o[1]>t&&(t=o[1]),o[2]<i&&(i=o[2]),o[3]>s&&(s=o[3]),o[4]<a&&(a=o[4]),o[5]>n&&(n=o[5]);return[e,t,i,s,a,n]}function Ax(r){let{model:e}=r,t=[],i=s=>s==="pa"&&e.plan?.pa?e.plan.pa.floor:e.plan?.pb?.floor??r.levels.groundFloor;for(let s of e.parts||[]){let a=s.id,n=s.name||a,o=i(s.level);if((s.meshes||[{material:s.material,boxes:s.boxes}]).forEach((u,f)=>{if(!u.mirror)return;let S=u.mirror,g=S.wallAxis==="x"?(S.span[0]+S.span[1])/2:S.pos+S.outDir*.06,d=S.wallAxis==="x"?S.pos+S.outDir*.06:(S.span[0]+S.span[1])/2,_=(S.z[0]+S.z[1])/2;t.push({id:`${a}-espejo-${f}`,type:"mirror",priority:3,name:"Espejo",verb:"Saludar en el espejo",pos:[g,d,_],maxDist:2.8,mirror:S})}),s.layer==="iluminacion"){let u=lr(s).map(S=>S.box);if(!u.length)continue;let f=bm(u);t.push({id:a,type:"lamp",priority:3,lightId:`${a}-luz`,name:n,verb:`Encender ${n}`,pos:[(f[0]+f[1])/2,(f[2]+f[3])/2,(f[4]+f[5])/2],maxDist:3.4});continue}if(s.layer!=="mobiliario"||a.includes("tapete"))continue;let h=lr(s).filter(({material:u,box:f})=>u!=="cristal"&&u!=="espejo"&&!String(u).startsWith("arte")&&f[4]<o+1.15).map(u=>u.box);if(!h.length)continue;let c=bm(h),p=(c[0]+c[1])/2,m=(c[2]+c[3])/2;if(a.includes("cama")){t.push({id:a,type:"lie",priority:3,name:n,verb:`Descansar en ${n}`,pos:[p,m,o+.55],seatPos:[p,m,o+.54],maxDist:2.8});continue}if(/(sofa|sillon|sillas|bancos|terraza|balcon-lounge|decor-pa)/.test(a)){let u=lr(s).filter(({material:_,box:y})=>(_==="tela"||_==="telaOscura"||_==="maderaClara"||_==="parota")&&y[5]<=o+.85&&y[1]-y[0]>=.32&&y[3]-y[2]>=.32).map(_=>_.box),f=u.length?u.sort((_,y)=>(y[1]-y[0])*(y[3]-y[2])-(_[1]-_[0])*(_[3]-_[2]))[0]:c,S=(f[0]+f[1])/2,g=(f[2]+f[3])/2,d=a.includes("bancos")?o+.72:Math.max(o+.42,Math.min(f[5],o+.52));t.push({id:a,type:"sit",priority:3,name:n,verb:`Sentarse en ${n}`,pos:[S,g,d+.25],seatPos:[S,g,d],maxDist:2.8});continue}if(/(comedor|escritorio|mesa-taller|cocina|isla|librero|consola|credenza|trinchador|bano|closet|ropero|vestidor)/.test(a)){let u=/(comedor|escritorio|mesa-taller)/.test(a)?lr(s).filter(({box:d})=>d[4]>=o+.36&&d[5]<=o+.54&&d[1]-d[0]>=.34&&d[3]-d[2]>=.34&&d[1]-d[0]<=.65&&d[3]-d[2]<=.65).map(d=>d.box):[],f=u.length>0||/(escritorio|mesa-taller)/.test(a),S=u[0],g=S?[(S[0]+S[1])/2,(S[2]+S[3])/2,S[5]]:f?[p,m-.55,o+.45]:void 0;t.push({id:a,type:f?"sit":"inspect",priority:f?2:1,name:n,verb:f?`Sentarse en ${n}`:`Inspeccionar ${n}`,pos:g?[g[0],g[1],o+.75]:[p,m,o+.85],seatPos:g,maxDist:2.6})}}for(let[s,a]of(r.waterFeatures||[]).entries())t.push({id:`agua-${s}`,type:"water",priority:2,name:a.name,verb:`Tocar ${a.name.toLowerCase()}`,pos:[(a.x[0]+a.x[1])/2,(a.n[0]+a.n[1])/2,a.level??.1],bounds:[a.x[0],a.x[1],a.n[0],a.n[1]],maxDist:4.5});return t}function Rx(r){let{site:e,model:t}=r,i=[],s=[],a=d=>d==="pa"&&t.plan?.pa?t.plan.pa.floor:t.plan?.pb?.floor??r.levels.groundFloor;for(let d of t.walls||[]){for(let v of Os(d))i.push(v),s.push(v);let[_,y,M,w]=d.rect,E=y-_>=w-M;for(let v of d.openings||[])v.kind==="window"&&i.push(E?[v.span[0],v.span[1],M,w,v.z[0],v.z[1]]:[_,y,v.span[0],v.span[1],v.z[0],v.z[1]])}for(let d of t.parts||[]){if(d.layer==="terreno"||d.layer==="cimentacion"||d.overhead||d.id.includes("tapete"))continue;let _=d.layer==="estructura"&&d.vertical||d.layer==="muros"||d.material==="barro"||d.id.includes("barandal")||d.id.includes("celosia"),y=d.layer==="mobiliario"||d.layer==="iluminacion"&&!d.overhead;if(!_&&!y)continue;let M=a(d.level);for(let{box:w,material:E}of lr(d)){if(y){let v=Math.min(w[1]-w[0],w[3]-w[2]);if(w[5]<=M+.14||E==="espejo"||String(E).startsWith("arte")||v<.055&&w[4]>M+.65||w[4]>M+1.35)continue}i.push(w)}}for(let d of t.parts||[])if(!(d.id!=="pt-espejo-agua"&&d.id!=="pl-canal-agua"))for(let{box:_,material:y}of lr(d))y==="agua"&&i.push([_[0],_[1],_[2],_[3],_[4]-.1,_[5]+.9]);if(r.streetWall){let d=r.streetWall;for(let[_,y]of d.segments)i.push([_,y,d.n[0],d.n[1],-.4,d.height])}let n=(t.slabs||[]).filter(d=>d.layer==="estructura").map(d=>({outline:d.outline,holes:d.holes||[],top:d.finish?d.finish.z[1]:d.z[1]})),o=[];if(r.access?.walkway){let d=r.access.walkway,_=d.z0??r.levels.street,y=d.z1??r.levels.groundFloor;o.push({x:d.x,n:d.n,heightAt:M=>_+Ni((M-d.n[0])/Math.max(d.n[1]-d.n[0],.1),0,1)*(y-_)})}for(let d of t.parts||[])d.id==="pt-espejo-agua"&&(o.push({x:[11.6,14.4],n:[9.3,13.6],heightAt:()=>.34}),o.push({x:[2.1,4.1],n:[11.3,13.6],heightAt:()=>.28}),o.push({x:[21.9,23.9],n:[11.3,13.6],heightAt:()=>.28}));let l=[];if(t.stair){let d=t.stair,_=d.n0+(d.risers-1)*d.going;l.push({x:[d.x[0]-.18,d.x[1]+.18],n:[d.n0-.35,_+.35],heightAt:y=>d.z[0]+Ni((y-d.n0)/Math.max(_-d.n0,.1),0,1)*(d.z[1]-d.z[0])})}if(r.terrace?.stair){let d=r.terrace.stair,_=r.terrace.level,y=d.bottomLevel;l.push({x:[d.x[0]-.15,d.x[1]+.15],n:[d.n[0]-.3,d.n[1]+.3],heightAt:M=>_+Ni((M-d.n[0])/Math.max(d.n[1]-d.n[0],.1),0,1)*(y-_)})}let h={xMin:-2,xMax:e.width+2,nMin:e.street?e.street.sidewalk[0]-.5:-2.5,nMax:e.depth+1.2};function c(d,_,y){for(let E of l)if(d>=E.x[0]&&d<=E.x[1]&&_>=E.n[0]&&_<=E.n[1]){let v=E.heightAt(_);if(Math.abs(v-y)<=.95)return v}let w=-1/0;for(let E of n)E.top<=y+.68&&Sm(d,_,E)&&E.top>w&&(w=E.top);for(let E of o)if(d>=E.x[0]&&d<=E.x[1]&&_>=E.n[0]&&_<=E.n[1]){let v=E.heightAt(_);v<=y+.68&&v>w&&(w=v)}return w>-1/0?w:_<0?e.frontLevel:Us(e,_)}function p(d,_,y=.22){let M=Ni(d.x,h.xMin,h.xMax),w=Ni(d.n,h.nMin,h.nMax),E=_+.12,v=_+1.68;for(let b=0;b<4;b++){let N=!1;for(let R of i){if(R[5]<=E||R[4]>=v)continue;let U=Ni(M,R[0],R[1]),G=Ni(w,R[2],R[3]),X=M-U,O=w-G,Z=X*X+O*O;if(!(Z>=y*y)){if(Z>1e-8){let ie=Math.sqrt(Z),q=y-ie+.002;M+=X/ie*q,w+=O/ie*q}else{let ie=M-R[0],q=R[1]-M,oe=w-R[2],te=R[3]-w,B=Math.min(ie,q,oe,te);B===ie?M=R[0]-y:B===q?M=R[1]+y:B===oe?w=R[2]-y:w=R[3]+y}N=!0}}if(!N)break}return{x:Ni(M,h.xMin,h.xMax),n:Ni(w,h.nMin,h.nMax)}}let m=(t.slabs||[]).filter(d=>d.layer==="estructura"&&!d.id.includes("terraza")&&!d.id.includes("balcon"));function u(d,_,y){let w=t.plan?.pa&&y>=t.plan.pa.floor-.7?"pa":"pb",E=(t.rooms||[]).filter(R=>R.level===w);for(let R of E)if(R.rect&&d>=R.rect[0]&&d<=R.rect[1]&&_>=R.rect[2]&&_<=R.rect[3])return{name:R.name,level:t.levelNames[w]||w,z:y};let v=m.some(R=>R.level===w&&Sm(d,_,R)),b=null,N=v?7.5:3.8;for(let R of E){if(R.rect||R.along||v&&R.exterior||!v&&!R.exterior)continue;let U=Math.hypot(d-R.at[0],_-R.at[1]);U<N&&(N=U,b=R)}return b?{name:b.name,level:b.exterior?"Exterior":t.levelNames[w]||w,z:y}:{name:_<0?"Calle y banqueta":"Acceso y jard\xEDn",level:"Exterior",z:y}}let f=t.walkSpawns||[{id:"acceso",label:"Acceso",pos:[(r.footprints.groundFloor.x[0]+r.footprints.groundFloor.x[1])/2,Math.max(1.5,r.footprints.groundFloor.n[0]-2),r.levels.groundFloor],yaw:0}],S=Ax(r);function g(d,_){for(let y of s){let M=0,w=.93;for(let E=0;E<3&&M<=w;E++){let v=_[E]-d[E],b=y[E*2]-d[E],N=y[E*2+1]-d[E];Math.abs(v)<1e-6?(b>0||N<0)&&(w=-1):(M=Math.max(M,Math.min(b/v,N/v)),w=Math.min(w,Math.max(b/v,N/v)))}if(M<=w)return!0}return!1}return{colliders:i,floorHeightAt:c,resolveCollisions:p,roomAt:u,wallBetween:g,spawns:f,interactables:S}}function Tm({project:r,canvas:e,camera:t,reducedMotion:i,onStatus:s,onFrame:a,onAvatar:n,onInteract:o,isLampOn:l=()=>!0}){let h=Rx(r),c={active:!1,locked:!1,x:h.spawns[0].pos[0],n:h.spawns[0].pos[1],footY:h.spawns[0].pos[2],eyeY:1.62,yaw:xm(h.spawns[0].yaw||0),pitch:-.04,crouch:!1,seated:null,bobPhase:0,spawnId:h.spawns[0].id,roomText:"",target:null,toast:"",toastUntil:0},p=new Set,m={forward:0,right:0,turn:0,run:!1},u=null,f=0,S=0,g=new zi(0,0,0,"YXZ");function d(z,ae=2600){c.toast=z,c.toastUntil=performance.now()+ae,v(),N(!0)}function _(){if(c.seated)return{id:c.seated.item.id,type:"stand",verb:`Levantarse de ${c.seated.item.name}`,name:c.seated.item.name};let z=c.footY+c.eyeY,ae=-Math.sin(c.yaw)*Math.cos(c.pitch),ye=Math.cos(c.yaw)*Math.cos(c.pitch),j=Math.sin(c.pitch),ce=null,Te=-1/0;for(let Ee of h.interactables){let ve=Ee.pos[0],Ne=Ee.pos[1],rt=Ee.pos[2];Ee.bounds&&(ve=Ni(c.x,Ee.bounds[0],Ee.bounds[1]),Ne=Ni(c.n,Ee.bounds[2],Ee.bounds[3]));let Ue=ve-c.x,Oe=Ne-c.n,he=rt-z,ge=Math.hypot(Ue,Oe,he);if(ge>(Ee.maxDist||2.8)||Math.abs(he)>2)continue;let fe=ge>.05?(Ue*ae+Oe*ye+he*j)/ge:1;if(fe<.56)continue;if(Ee.mirror){let we=Ee.mirror;if((we.wallAxis==="x"?(c.n-we.pos)*we.outDir:(c.x-we.pos)*we.outDir)<.05)continue}let Ae=fe*2.2-ge*.45+(Ee.priority||1)*.35;Ae>Te&&!h.wallBetween([c.x,c.n,z],[ve,Ne,rt])&&(Te=Ae,ce={...Ee,hitPos:[ve,Ne,rt]})}return ce}function y(){if(!c.seated)return;let z=c.seated.standPos;c.seated=null,c.x=z.x,c.n=z.n,c.footY=z.footY,v(),c.target=_(),N(!0)}function M(){if(!c.active)return!1;if(c.seated)return y(),!0;let z=c.target||_();if(!z)return!1;if(z.type==="sit"||z.type==="lie"){c.seated={item:z,standPos:{x:c.x,n:c.n,footY:c.footY}},c.crouch=!1;let ae=Math.atan2(-(c.x-z.seatPos[0]),c.n-z.seatPos[1]);return c.x=z.seatPos[0],c.n=z.seatPos[1],c.yaw=ae,c.pitch=-.04,d(z.type==="lie"?`Descansando en ${z.name} \xB7 WASD o E para levantarte`:`Sentado en ${z.name} \xB7 WASD o E para levantarte`,3200),!0}if(z.type==="lamp"){let ye=o?.(z)?.on??!0;return d(`${z.name} \xB7 ${ye?"encendida":"apagada"}`),!0}return z.type==="mirror"?(o?.(z),d("\xA1Hola! Tu avatar te saluda en el espejo"),!0):z.type==="water"?(o?.(z),d(`Ondas en ${z.name.toLowerCase()}`),!0):(o?.(z),d(z.name),!0)}function w(z=.016,ae=!1){let ye=i()||c.seated?0:Math.sin(c.bobPhase)*.022;t.position.set(c.x,c.footY+c.eyeY+ye,-c.n),g.set(c.pitch,c.yaw,0,"YXZ"),t.quaternion.setFromEuler(g);let j=c.seated?c.seated.item.type:c.crouch?"crouch":"stand";return n?.({x:c.x,n:c.n,footY:c.footY,yaw:c.yaw,pitch:c.pitch,moving:ae&&!c.seated,bobPhase:c.bobPhase,posture:j,dt:z})}let E=!1;function v(){E=!1}let b="";function N(z=!1){let ye=performance.now()<c.toastUntil?c.toast:"",j=h.roomAt(c.x,c.n,c.footY),ce=j.z<0?`\u2212${Math.abs(j.z).toFixed(2)}`:`+${j.z.toFixed(2)}`,Te=c.seated?`${c.seated.item.name} \xB7 ${ce} m`:`${j.name} \xB7 ${ce} m`,Ee=c.target,ve=`${Te}|${Ee?.id||""}|${Ee?.type||""}|${Ee?.type==="lamp"&&l(Ee.id)}|${ye}|${c.locked}|${c.spawnId}|${!!c.seated}`;!z&&ve===b||(b=ve,c.roomText=Te,s?.({active:c.active,locked:c.locked,room:j.name,level:j.level,roomText:Te,spawnId:c.spawnId,spawns:h.spawns,crouch:c.crouch,seated:!!c.seated,interact:Ee?{id:Ee.id,type:Ee.type,verb:Ee.type==="lamp"&&l(Ee.id)?`Apagar ${Ee.name}`:Ee.verb,name:Ee.name}:null,toast:ye}))}function R(z){let ae=h.spawns.find(ce=>ce.id===z)||h.spawns[0];c.seated=null,c.spawnId=ae.id;let ye=h.floorHeightAt(ae.pos[0],ae.pos[1],ae.pos[2]),j=h.resolveCollisions({x:ae.pos[0],n:ae.pos[1]},ye);c.x=j.x,c.n=j.n,c.footY=h.floorHeightAt(j.x,j.n,ye),c.yaw=xm(ae.yaw||0),c.pitch=-.04,c.crouch=!1,c.eyeY=1.62,c.bobPhase=0,v(),c.target=_(),w(.016,!1),N(!0),a?.()}function U(z){if(!c.active){f=0;return}let ae=S?Math.min((z-S)/1e3,.05):.016;S=z;let ye=m.turn;(p.has("KeyQ")||!c.locked&&p.has("ArrowLeft"))&&(ye+=1),!c.locked&&p.has("ArrowRight")&&(ye-=1),ye!==0&&(c.yaw+=ye*1.95*ae);let j=m.forward,ce=m.right;(p.has("KeyW")||p.has("ArrowUp"))&&(j+=1),(p.has("KeyS")||p.has("ArrowDown"))&&(j-=1),(p.has("KeyD")||c.locked&&p.has("ArrowRight"))&&(ce+=1),(p.has("KeyA")||c.locked&&p.has("ArrowLeft"))&&(ce-=1);let Te=Math.hypot(j,ce),Ee=!1;if(c.seated&&Te>.05&&y(),!c.seated&&Te>.01){let Oe=p.has("ShiftLeft")||p.has("ShiftRight"),he=(c.crouch?1.5:Oe?4.4:m.run?3.5:2.55)*Math.min(Te,1),ge=j/Te,fe=ce/Te,Ae=-Math.sin(c.yaw),we=Math.cos(c.yaw),Be=Math.cos(c.yaw),Xe=Math.sin(c.yaw),Ye=h.resolveCollisions({x:c.x+(Ae*ge+Be*fe)*he*ae,n:c.n+(we*ge+Xe*fe)*he*ae},c.footY);Math.hypot(Ye.x-c.x,Ye.n-c.n)>1e-4&&(Ee=!0),c.x=Ye.x,c.n=Ye.n,c.bobPhase+=ae*(Oe?12.5:8.5)*Math.min(Te,1)}let ve=!1;if(!c.seated){let Oe=h.floorHeightAt(c.x,c.n,c.footY),he=Oe-c.footY;Math.abs(he)<6e-4?c.footY=Oe:(c.footY+=he*Math.min(1,ae*15),ve=!0)}let Ne=c.seated?c.seated.item.type==="lie"?.96:Math.max(1.06,c.seated.item.seatPos[2]-c.footY+.68):c.crouch?1.12:1.62,rt=Ne-c.eyeY;Math.abs(rt)<6e-4?c.eyeY=Ne:(c.eyeY+=rt*Math.min(1,ae*12),ve=!0);let Ue=Ee||ve||ye!==0;if(Ue||!E){c.target=_();let Oe=w(ae,Ee);N(!1),a?.(),E=!Ue&&!Oe}c.toast&&z>=c.toastUntil&&(c.toast="",N(!0)),f=requestAnimationFrame(U)}function G(){c.active&&(c.seated?y():(c.crouch=!c.crouch,N(!0)),v())}let X=z=>{if(c.active&&!(z.target&&["INPUT","TEXTAREA","SELECT"].includes(z.target.tagName))){if(["KeyW","KeyA","KeyS","KeyD","KeyQ","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(z.code))z.preventDefault(),p.add(z.code);else if(z.code==="ShiftLeft"||z.code==="ShiftRight")p.add(z.code);else if((z.code==="KeyE"||z.code==="KeyF")&&!z.repeat)z.preventDefault(),M();else if(z.code==="KeyC"&&!z.repeat)G();else if(z.code==="KeyR"&&!z.repeat)R(h.spawns[0].id);else if(z.key>="1"&&z.key<="4"){let ae=h.spawns[Number(z.key)-1];ae&&R(ae.id)}}},O=z=>p.delete(z.code),Z=()=>{p.clear(),m.forward=0,m.right=0,m.turn=0,m.run=!1},ie=z=>{if(!c.active||!c.locked)return;let ae=.0022;c.yaw-=z.movementX*ae,c.pitch=Ni(c.pitch-z.movementY*ae,-1.35,1.35),c.target=_(),w(.016,!1),N(!1),a?.()},q=()=>{c.locked=document.pointerLockElement===e,N(!0)},oe=z=>{!c.active||z.button!==0||u||(u={id:z.pointerId,x:z.clientX,y:z.clientY,x0:z.clientX,y0:z.clientY,t:performance.now(),moved:!1},e.setPointerCapture?.(z.pointerId))},te=z=>{if(!c.active||!u||u.id!==z.pointerId||c.locked)return;let ae=z.clientX-u.x,ye=z.clientY-u.y;Math.hypot(z.clientX-u.x0,z.clientY-u.y0)>(z.pointerType==="touch"?9:3)&&(u.moved=!0),u.x=z.clientX,u.y=z.clientY;let j=z.pointerType==="touch"?.0055:.0038;c.yaw-=ae*j,c.pitch=Ni(c.pitch-ye*j,-1.35,1.35),c.target=_(),w(.016,!1),N(!1),a?.()},B=z=>{if(!c.active||!u||u.id!==z.pointerId)return;let ae=!u.moved&&z.pointerType==="mouse"&&!c.locked,ye=!u.moved&&z.type==="pointerup"&&z.pointerType!=="mouse"&&performance.now()-u.t<320;if(u=null,ye&&!c.seated&&c.target&&M(),ae&&e.requestPointerLock)try{let j=e.requestPointerLock();j&&typeof j.catch=="function"&&j.catch(()=>{})}catch{}};return window.addEventListener("keydown",X),window.addEventListener("keyup",O),window.addEventListener("blur",Z),document.addEventListener("mousemove",ie),document.addEventListener("pointerlockchange",q),e.addEventListener("pointerdown",oe),e.addEventListener("pointermove",te),e.addEventListener("pointerup",B),e.addEventListener("pointercancel",B),{get active(){return c.active},get locked(){return c.locked},spawns:h.spawns,enter(z){c.active=!0,p.clear(),u=null,R(z||h.spawns[0].id),S=0,f||(f=requestAnimationFrame(U))},exit(){c.active&&(c.active=!1,c.seated=null,c.target=null,c.toast="",p.clear(),m.forward=0,m.right=0,m.turn=0,m.run=!1,u=null,f&&cancelAnimationFrame(f),f=0,document.pointerLockElement===e&&document.exitPointerLock?.(),c.locked=!1,s?.({active:!1,locked:!1,spawns:h.spawns}))},teleport:R,interact:M,toggleCrouch:G,notify:d,setVirtual(z){Object.assign(m,z)},dispose(){this.exit(),window.removeEventListener("keydown",X),window.removeEventListener("keyup",O),window.removeEventListener("blur",Z),document.removeEventListener("mousemove",ie),document.removeEventListener("pointerlockchange",q),e.removeEventListener("pointerdown",oe),e.removeEventListener("pointermove",te),e.removeEventListener("pointerup",B),e.removeEventListener("pointercancel",B)}}}var xi=sr.degToRad,Xi=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,Cx=r=>1-Math.pow(1-r,3),zr=r=>Math.min(Math.max(r,0),1),Br=(r,e,t)=>{let i=zr((t-r)/(e-r));return i*i*(3-2*i)};function Su(r,e){let t=xi(r),i=xi(e);return new C(Math.cos(i)*Math.sin(t),Math.sin(i),Math.cos(i)*Math.cos(t))}var Px={terreno:{az:34,el:30},casa:{az:132,el:24}},Lx={terreno:{az:16,el:42},casa:{az:132,el:26}};function ET(r,e,t={}){let{labelsLayer:i=null,compassNeedle:s=null,reducedMotion:a=()=>!1,storage:n=null,transparent:o=!1,preserveDrawingBuffer:l=!1,pixelRatioCap:h=window.matchMedia("(pointer: coarse)").matches?1.5:2,shadowMapSize:c=null,clearColor:p="#f0f4f9",pixelRatio:m=null,onSelect:u=()=>{},onState:f=()=>{},onSun:S=()=>{},onPlan:g=()=>{},onWalk:d=()=>{}}=t,_=e.model,y=new vc({antialias:!0,alpha:o,preserveDrawingBuffer:l,stencil:!0,powerPreference:"high-performance"});y.outputColorSpace=Zt,y.toneMapping=Tn,y.toneMappingExposure=1.02,y.shadowMap.enabled=!0,y.shadowMap.type=Ss,y.shadowMap.autoUpdate=!1,y.setClearColor(o?"#000000":p,o?0:1);let M=window.matchMedia("(pointer: coarse)").matches,w=y.capabilities?.maxTextureSize||2048,E=c??(M?1024:Math.min(4096,w)),v=y.domElement;v.setAttribute("role","img"),v.setAttribute("aria-label",`Modelo 3D de ${e.name}`),r.prepend(v);let b=new Kr,N=new Sa(y),R=new Sc;b.environment=N.fromScene(R,.04).texture,b.environmentIntensity=.38,R.dispose?.(),N.dispose();let U=new C(e.site.width/2,0,-e.site.depth/2),G=Math.max(26,Math.ceil(Math.hypot(e.site.width,e.site.depth)*.72)),X=mm(e),O=X.buildingBox,Z=new C((O.x[0]+O.x[1])/2,(O.z[0]+O.z[1])/2,-(O.n[0]+O.n[1])/2),ie=Math.max(12,Math.ceil(Math.hypot(O.x[1]-O.x[0],O.n[1]-O.n[0],O.z[1]-O.z[0])*.56+2.4)),q=null,oe=0,te=Math.max(55,G*1.85),B=new C(.55,.72,.42).normalize(),z=new _n("#f5f7fc","#ada494",.96);b.add(z);let ae=new Mn("#fff5e6",3.25);ae.position.copy(U).add(new C(26,34,20)),ae.target.position.copy(U),ae.castShadow=!0,ae.shadow.mapSize.set(E,E),ae.shadow.bias=-18e-5,ae.shadow.normalBias=.012,ae.shadow.radius=2,b.add(ae,ae.target);function ye(x){let I=x?Z:U,V=x?ie:G;if(q===I&&oe===V)return!1;q=I,oe=V,te=Math.max(46,V*2.2);let K=ae.shadow.camera;return K.left=-V,K.right=V,K.top=V,K.bottom=-V,K.near=Math.max(8,te-V*1.5),K.far=te+V*1.8,K.updateProjectionMatrix(),ae.target.position.copy(q),ae.target.updateMatrixWorld(),!0}ye(!1);let j=dm(y);y.localClippingEnabled=!0;let ce=1e3,Te=new Kt(new C(0,-1,0),ce),Ee=new Kt(new C(0,-1,0),ce),ve=[Te],Ne=new Set(["curva","curvaBorde","huellaRelleno","huellaLinea","cota","norte","sombra"]),rt=new Set(["luzCalida","pantallaLuz"]);for(let[x,I]of Object.entries(j))Ne.has(x)||(I.clippingPlanes=ve,I.clipShadows=!0,rt.has(x)||xu(I,X.uniforms));let Ue=ym(e,j),Oe=_m(e,j),he=new Dt;he.name="sitio",he.add(Ue.fixed,Ue.terrain,Ue.street);let ge=new Dt;ge.name="superposiciones";for(let x of Object.values(Ue.overlays))ge.add(x);let fe=new Dt;fe.name="proyecto";let Ae={};for(let x of Object.keys(_.explode)){let I=new Dt;I.name=`separar:${x}`,Ae[x]=I,fe.add(I)}let we=[...Oe,...Ue.landscape];for(let x of we)(Ae[x.userData.info.explode]||Ae.sitio).add(x);let Be=[Ue.terrain,Ue.street,...we],Xe=fm();b.add(Xe.group);let Ye=[],st=!1,at=new C,ft=new nt,H=new Qi,yt=new Ti,bt=(window.devicePixelRatio||1)>=2?0:2;for(let x of Oe){let I=[];x.traverse(V=>{V.isMesh&&V.userData.mirror&&I.push(V)});for(let V of I){let K=V.userData.mirror,Me=K.span[1]-K.span[0],ze=K.z[1]-K.z[0];if(Me<=.05||ze<=.05)continue;let Ze=new Gn(new ir(Me,ze),{clipBias:.003,textureWidth:512,textureHeight:512,color:13620956,multisample:bt});Ze.userData.mirrorRadius=Math.hypot(Me,ze)*.55;let We=(K.z[0]+K.z[1])/2;if(K.wallAxis==="x"){let tt=(K.span[0]+K.span[1])/2,$e=K.pos+K.outDir*.042;Ze.position.set(tt,We,-$e),Ze.rotation.y=K.outDir>0?Math.PI:0}else{let tt=K.pos+K.outDir*.042,$e=(K.span[0]+K.span[1])/2;Ze.position.set(tt,We,-$e),Ze.rotation.y=K.outDir>0?Math.PI/2:-Math.PI/2}Ze.raycast=()=>{};let St=Ze.onBeforeRender;Ze.onBeforeRender=function(tt,$e,ut,Ot,Ht,oi){if(st)return;Ze.getReflectionCamera(ut).layers.enable(1),st=!0;try{St.call(this,tt,$e,ut,Ot,Ht,oi)}finally{st=!1}},x.add(Ze),Ye.push(Ze)}}let Mt=[],J=new Map,Se=new Map;for(let x of Oe){if(x.userData.info.layer!=="iluminacion")continue;let I=[];x.traverse(V=>{if(V.isMesh&&(V.material===j.luzCalida||V.material===j.pantallaLuz)){let K=V.material===j.luzCalida?"bulb":"shade",Me=V.material.clone();Me.clippingPlanes=V.material.clippingPlanes,V.material=Me,I.push({mat:Me,kind:K})}}),J.set(x.userData.info.id,I)}for(let x of _.lights||[]){let I=new Ms(x.color||"#ffd296",0,x.distance||7.5,x.decay||1.6);I.position.set(x.pos[0],x.pos[2],-x.pos[1]),I.castShadow=!1;let V=x.explode||`${x.level}-env`;(Ae[V]||Ae[`${x.level}-base`]||fe).add(I);let K=x.id.replace(/-luz$/,"");Mt.push({light:I,base:x.intensity||2.2,level:x.level,id:x.id,unitId:K})}let me=!!e.waterFeatures?.length,de=j.agua?.userData?.waterUniforms||null;b.add(he,ge,fe);let P=[];for(let x of Be)x.traverse(I=>{I.isMesh&&!I.isReflector&&(I.userData.unit=x,P.push(I))});let T=new Map;function W(x){let I=T.get(x);return I||(I=x.clone(),I.clippingPlanes=[Ee],I.shadowSide=x.shadowSide,x.userData?.attachDaylight?.(I),T.set(x,I)),I}let le=[],re=[];for(let x of Oe){let I=x.userData.info;x.traverse(V=>{!V.isMesh||V.isReflector||(I.layer==="mobiliario"&&(V.material=W(V.material)),V.userData.role==="leaf"&&le.push(V),(I.openingKind==="slider"&&V.userData.role==="glass"||I.id==="puerta-peatonal")&&re.push(V))})}let be=new Set((e.vegetation?.trees||[]).map(x=>x.id)),Y=new ui(35,1,.1,600),D=new Mc(Y,v);D.enableDamping=!a(),D.dampingFactor=.09,D.screenSpacePanning=!0,D.zoomToCursor=!0,D.minDistance=4,D.maxDistance=170,D.maxPolarAngle=xi(86),D.rotateSpeed=.85,D.zoomSpeed=1.1;let ne=()=>{D._sphericalDelta?.set(0,0,0),D._panOffset?.set(0,0,0),"_scale"in D&&(D._scale=1)},F={mode:"terreno",overlays:{curvas:!0,huella:!0,cotas:!0},layers:Object.fromEntries(_.layers.map(x=>[x.id,!0])),floor:"casa",explode:0,lampsOn:!0,selected:null,sun:{...so}},L={active:!1,level:null,busy:!1,saved:null},Q=x=>x?x.level==="pb"?_.plan?.pb?"pb":null:x.level==="pa"?_.plan?.pa?"pa":null:x.level==="cubierta"?_.plan?.pa?"pa":_.plan?.pb?"pb":null:null:null,pe={terreno:null,casa:null},_e={w:1,h:1},Re=!0,xe=1,qe=()=>_e.w/_e.h<.9,Ie=!0,je=x=>`er:camara:${e.id}:${x}`;function et(x){try{let I=n?.getItem(je(x));if(!I)return null;let V=JSON.parse(I);return!Array.isArray(V.p)||!Array.isArray(V.t)?null:{position:new C(...V.p),target:new C(...V.t)}}catch{return null}}function gt(x,I){try{n?.setItem(je(x),JSON.stringify({p:I.position.toArray().map(V=>+V.toFixed(3)),t:I.target.toArray().map(V=>+V.toFixed(3))}))}catch{}}pe.terreno=et("terreno"),pe.casa=et("casa");let Ge=`er:estado:${e.id}`;function Ft(){try{let x=JSON.parse(n?.getItem(Ge)||"null");if(!x)return;for(let I of Object.keys(F.overlays))typeof x.overlays?.[I]=="boolean"&&(F.overlays[I]=x.overlays[I]);for(let I of Object.keys(F.layers))typeof x.layers?.[I]=="boolean"&&(F.layers[I]=x.layers[I]);["casa","pb","pa"].includes(x.floor)&&(F.floor=x.floor),Number.isFinite(x.explode)&&(F.explode=Math.min(Math.max(x.explode,0),1)),typeof x.lampsOn=="boolean"&&(F.lampsOn=x.lampsOn),kc.some(I=>I.id===x.sun?.season)&&(F.sun.season=x.sun.season),Number.isFinite(x.sun?.minutes)&&(F.sun.minutes=Math.min(Math.max(x.sun.minutes,Oi.start),Oi.end))}catch{}}function Lt(){try{let x=L.active&&L.saved?L.saved:F;n?.setItem(Ge,JSON.stringify({overlays:F.overlays,layers:F.layers,floor:x.floor,explode:+x.explode.toFixed(3),lampsOn:F.lampsOn,sun:{season:F.sun.season,minutes:Math.round(F.sun.minutes)}}))}catch{}}Ft();let Aa=()=>({position:Y.position.clone(),target:D.target.clone()}),ns=[],ji=new C;function Ra({text:x,extra:I="",position:V,className:K="",align:Me="center",visible:ze,group:Ze=null}){if(!i)return null;let We=document.createElement("div");if(We.className=`label3d ${K}`.trim(),We.textContent=x,I){let tt=document.createElement("span");tt.className="label3d__extra",tt.textContent=I,We.appendChild(tt)}We.setAttribute("aria-hidden","true"),i.appendChild(We);let St={el:We,position:V,align:Me,visible:ze,group:Ze,shown:null};return ns.push(St),St}for(let x of Ue.labels){let I=()=>F.mode==="terreno"&&F.overlays[x.overlay];x.always&&x.className.includes("north")?I=()=>F.mode==="terreno"&&!qe():x.always&&(I=x.className.includes("street")?()=>F.mode==="terreno"||F.layers.terreno&&F.explode<=.06&&!Ut?.active:()=>F.mode==="terreno"),Ra({...x,visible:I})}for(let x of _.explodeLabels){let I=()=>x.group==="cubierta"?F.floor==="casa"&&F.layers.cubierta:x.group==="pa-base"?F.floor!=="pb":!0;Ra({text:x.name,className:"label3d--level",position:new C(x.at?x.at[0]:e.footprints.groundFloor.x[0]-.6,x.z,-(x.at?x.at[1]:e.footprints.groundFloor.n[0]+2)),align:"right",group:Ae[x.group],visible:()=>F.mode==="casa"&&F.explode>.06&&xe>.98&&I()})}for(let x of _.rooms||[]){let I=_.plan?.[x.level];if(!I)continue;let V=Hc(x);Ra({text:x.name,extra:V?`${V} m\xB2`:x.note||"",className:`label3d--room${x.exterior?" label3d--room-ext":""}`,position:new C(x.at[0],I.floor+.05,-x.at[1]),visible:()=>L.active&&!L.busy&&L.level===x.level})}function Ca(){if(ns.length)for(let x of ns){let I=x.visible();if(I)if(ji.copy(x.position),x.group&&(ji.y+=x.group.position.y),ji.project(Y),ji.z<-1||ji.z>1)I=!1;else{let V=(ji.x*.5+.5)*_e.w,K=(-ji.y*.5+.5)*_e.h,Me=x.align==="left"?"0":x.align==="right"?"-100%":"-50%";x.el.style.transform=`translate(${V.toFixed(1)}px, ${K.toFixed(1)}px) translate(${Me}, -50%)`}I!==x.shown&&(x.el.style.display=I?"":"none",x.shown=I)}}let Pa=new C,ar=new C;function Ps(){if(!s)return;Y.updateMatrixWorld();let x=Y.matrixWorld.elements;Pa.set(x[0],x[1],x[2]),ar.set(x[4],x[5],x[6]);let I=Math.atan2(-Pa.z,-ar.z);s.style.transform=`rotate(${sr.radToDeg(I).toFixed(1)}deg)`}function kn(x){return F.floor==="pb"?x.level==="pa"||x.level==="cubierta"||x.level==="pb"&&x.overhead:F.floor==="pa"?x.level==="cubierta"||x.level==="pa"&&x.overhead:!1}function os(){let x=F.mode==="casa"&&F.floor==="casa"&&!L.active&&F.layers.cubierta&&F.layers.muros,I=Br(.82,.99,xe),V=1-Br(0,.16,F.explode);X.uniforms.uDaylightStrength.value=x?I*V:0;let K=F.mode==="casa"&&F.explode<.05;ye(K)&&(ae.position.copy(q).addScaledVector(B,te),Ai=!0),Ls()}let Gr=30;function ls(x){return F.mode!=="casa"||F.layers.iluminacion===!1||L.active||xe<=.5?!1:Se.has(x)?Se.get(x):F.lampsOn}function Ls(){let x=Br(16,-4,Gr),I=Br(3,-5,Gr),V=Br(.5,.98,xe),K=(.58+.92*x)*V,Me=0;for(let Ze of Mt){let St=(F.floor==="casa"||F.floor===Ze.level)&&ls(Ze.unitId);St&&Me++,Ze.light.intensity=St?Ze.base*K:0}for(let[Ze,We]of J){let St=ls(Ze);for(let{mat:tt,kind:$e}of We)tt.emissiveIntensity=$e==="bulb"?St?1.7+1.45*x:.06:St?.68+.82*x:0}let ze=Mt.length?Me/Mt.length:F.lampsOn?1:0;X.uniforms.uNightInterior.value=I*.24*ze}function yr(x){xe=x;let I=Math.max(x,1e-4);fe.scale.y=I,fe.position.y=e.site.baseLevel*(1-I),fe.visible=x>.001,os()}function Xt(){let x=F.mode==="casa";fe.visible=xe>.001;for(let[K,Me]of Object.entries(Ue.overlays))Me.visible=!x&&F.overlays[K];Ue.northArrow.visible=!x&&!qe();for(let K of Be){let Me=K.userData.info;if(Me.siteBase){K.visible=!x||F.layers.terreno;continue}K.visible=F.layers[Me.layer]&&!kn(Me),L.active&&be.has(Me.id)&&(K.visible=!1)}let I=L.active&&!L.busy,V=Ut?.active;for(let K of le)K.visible=!I&&!V;for(let K of re)K.visible=!V;for(let K of Ye)K.visible=!L.active&&F.mode==="casa";Xe.group.visible=!!V,os(),Im(),Bc=!0,F.selected&&!Hr(F.selected)&&xr(null),Et()}function Hr(x){for(let I=x;I;I=I.parent)if(!I.visible)return!1;return!0}let Vn=new Dr({color:Ea,transparent:!0,opacity:.95,depthTest:!1,clippingPlanes:ve}),Ec=new Dr({color:Ea,transparent:!0,opacity:.95,depthTest:!1,clippingPlanes:[Ee]});function Wn(x,I){let V=[];x.traverse(K=>{K.isMesh&&!K.isReflector&&V.push(K)});for(let K of V)if(I){if(K.userData.baseMaterial=K.material,K.material=Array.isArray(K.material)?K.material.map(yu):yu(K.material),!x.userData.info.siteBase){let Me=new la(new ca(K.geometry,28),x.userData.info.layer==="mobiliario"?Ec:Vn);Me.renderOrder=10,Me.raycast=()=>{},Me.userData.isOutline=!0,K.add(Me)}}else{K.userData.baseMaterial&&(K.material=K.userData.baseMaterial),delete K.userData.baseMaterial;for(let Me of[...K.children])Me.userData.isOutline&&(K.remove(Me),Me.geometry.dispose())}}function wc(x){if(!x)return null;let I=x.userData.info,V=_.layers.find(K=>K.id===I.layer);return{id:I.id,name:I.name,level:I.levelLabel||_.levelNames[I.level]||I.level,layer:V?V.name:I.layer,planLevel:_.plan?.[Q(I)]?Q(I):null}}function xr(x){F.selected!==x&&(F.selected&&Wn(F.selected,!1),F.selected=x||null,F.selected&&Wn(F.selected,!0),eo=!0,u(wc(F.selected)),Et())}let A=new Sn,k=new ue;function se(x,I){let V=v.getBoundingClientRect();k.set((x-V.left)/V.width*2-1,-((I-V.top)/V.height)*2+1),A.setFromCamera(k,Y);let K=P.filter(ze=>Hr(ze));if(Te.constant<ce){if(ee.constant=-Te.constant,A.ray.intersectPlane(ee,$)){let ze=$.x,Ze=-$.z;for(let We of Fc){if(!Hr(We))continue;let St=Ae[We.userData.info.explode]?.position.y||0,tt=$.y-St;if(We.userData.boxes.some($e=>ze>=$e[0]&&ze<=$e[1]&&Ze>=$e[2]&&Ze<=$e[3]&&tt>$e[4]&&tt<$e[5]))return We}}for(let ze of A.intersectObjects(K,!1))if(!(Array.isArray(ze.object.material)?ze.object.material[ze.face?.materialIndex??0]:ze.object.material)?.clippingPlanes?.some(We=>We.distanceToPoint(ze.point)<0))return ze.object.userData.unit;return null}let Me=A.intersectObjects(K,!1);return Me.length?Me[0].object.userData.unit:null}let ee=new Kt(new C(0,1,0),0),$=new C,Ce=new Set,Pe=null;v.addEventListener("pointerdown",x=>{Ce.add(x.pointerId),Ce.size===1?Pe={id:x.pointerId,x:x.clientX,y:x.clientY,t:performance.now(),button:x.button,multi:!1}:Pe&&(Pe.multi=!0)});let Le=null,He=(x,I)=>{if(Ce.delete(x.pointerId),!I&&Pe&&x.pointerId===Pe.id&&!Pe.multi&&Pe.button===0&&F.mode==="casa"&&!L.busy&&!Ut.active){let V=Math.hypot(x.clientX-Pe.x,x.clientY-Pe.y),K=x.pointerType==="touch"?10:5,Me=performance.now();if(V<=K&&Me-Pe.t<650){let ze=se(x.clientX,x.clientY),Ze=!!ze&&!!Le&&Le.unit===ze&&Me-Le.t<380&&Math.hypot(x.clientX-Le.x,x.clientY-Le.y)<20;if(Le=Ze?null:{t:Me,x:x.clientX,y:x.clientY,unit:ze},xr(ze),Ze&&!L.active){let We=Q(ze.userData.info);We&&Ou(We)}}}Ce.size===0&&(Pe=null)};v.addEventListener("pointerup",x=>He(x,!1)),v.addEventListener("pointercancel",x=>He(x,!0));function Je(){let x=e.site;if(F.mode==="terreno"){let tt=Math.max(.6,x.frontLevel,x.backLevel)+.6;return new di(new C(-3.5,x.baseLevel,-x.depth-1),new C(x.width+(qe()?3:5),tt,3))}let I=Math.max(e.levels.roofTop+(_.explode.cubierta||0)*F.explode+.4,e.levels.roofTop+.4);if(e.modelBounds){let tt=e.modelBounds;return new di(new C(tt.x[0],tt.y0,-tt.n[1]),new C(tt.x[1],I,-tt.n[0]))}let V=e.footprints.groundFloor,K=e.terrace,Me=Math.max(0,V.x[0]-2.5),ze=Math.min(x.width,V.x[1]+2.5),Ze=Math.max(0,V.n[0]-4),We=Math.min(x.depth,Math.max(V.n[1],K?K.n[1]:V.n[1])+3.5),St=Math.min(x.frontLevel,x.backLevel,-1.6);return new di(new C(Me,St,-We),new C(ze,I,-Ze))}function lt(x,I=Je(),V=1.04){let K=I.getCenter(new C);F.mode==="casa"&&(K.y=Math.min(K.y,e.levels.groundFloor+1.1+(_.explode.cubierta||0)*F.explode*.45));let Me=Math.tan(xi(Y.fov)/2),ze=Me*Y.aspect,Ze=x.clone().negate(),We=new C().crossVectors(Ze,Y.up);We.lengthSq()<1e-8&&We.set(1,0,0),We.normalize();let St=new C().crossVectors(We,Ze).normalize(),tt=0,$e=new C;for(let ut=0;ut<8;ut++){$e.set(ut&1?I.max.x:I.min.x,ut&2?I.max.y:I.min.y,ut&4?I.max.z:I.min.z).sub(K);let Ot=$e.dot(x);tt=Math.max(tt,Ot+Math.abs($e.dot(We))/ze,Ot+Math.abs($e.dot(St))/Me)}return tt*=V,{position:K.clone().addScaledVector(x,tt),target:K}}function pt(x){if(x==="top")return lt(new C(0,1,6e-4).normalize(),Je(),1.03);if(x==="iso")return lt(Su(45,35.264));let V=(qe()?{...Lx,...e.viewDefaultsPortrait}:{...Px,...e.viewDefaults})[F.mode];return lt(Su(V.az,V.el))}let De=null,mt=new Set;function At(x,I=900){if(ne(),a()||I<=0){De=null,Y.position.copy(x.position),D.target.copy(x.target),D.update(),It(),Et();return}let V=D.target.clone(),K=new Ei().setFromVector3(Y.position.clone().sub(V)),Me=new Ei().setFromVector3(x.position.clone().sub(x.target)),ze=Me.theta-K.theta;for(;ze>Math.PI;)ze-=Math.PI*2;for(;ze<-Math.PI;)ze+=Math.PI*2;De={start:performance.now(),duration:I,fromT:V,toT:x.target.clone(),fromS:K,toS:Me,dTheta:ze,to:{position:x.position.clone(),target:x.target.clone()}},Et()}function Rt(x){let I=De;if(!I)return!1;let V=Math.min(Math.max((x-I.start)/I.duration,0),1),K=Xi(V),Me=new C().lerpVectors(I.fromT,I.toT,K),ze=new Ei(Math.exp(Math.log(I.fromS.radius)+(Math.log(I.toS.radius)-Math.log(I.fromS.radius))*K),I.fromS.phi+(I.toS.phi-I.fromS.phi)*K,I.fromS.theta+I.dTheta*K);return Y.position.setFromSpherical(ze).add(Me),D.target.copy(Me),Y.lookAt(Me),V>=1?(De=null,D.update(),It(),!1):!0}function Tt(x,I,V){if(a()||x<=0){I(1),V?.(),Et();return}let K={start:performance.now(),duration:x,update:I,done:V};return mt.add(K),Et(),K}D.addEventListener("start",()=>{De=null});function It(){if(L.active||Ut.active)return;let x=De?De.to:Aa();pe[F.mode]={position:x.position.clone(),target:x.target.clone()},gt(F.mode,pe[F.mode])}let ke=0,jt=!1,Ai=!0;function Et(x=!0){x&&(Ai=!0),!(!Re||ke)&&(ke=requestAnimationFrame(Am))}D.addEventListener("change",()=>{jt=!0,Et(!1)});let qt=e.geo||{lat:18.88,lon:-99.18,utcOffset:-6},cs={high:new Ve("#fff7eb"),low:new Ve("#ffb26b")},Ui={day:new Ve("#f4f8ff"),dusk:new Ve("#edd1b4"),night:new Ve("#4c5c78")},nr={day:new Ve("#b6b2a6"),night:new Ve("#252a34")},vt={day:new Ve(p),dusk:new Ve("#e3ddd8"),night:new Ve("#1e2636")},Yt=new Ve("#ffc477"),Mi=new Ve;function xt(x){let I=Vc(qt,x.season,x.minutes),V=I.elevation;Gr=V;let K=Br(-9,5,V),Me=Br(5,32,V),ze=Br(.6,5,V),Ze=1-Me;B.set(I.east,Math.max(I.up,.045),-I.north).normalize(),ae.position.copy(q).addScaledVector(B,te),ae.target.position.copy(q),ae.color.copy(cs.high).lerp(cs.low,Ze),ae.intensity=3.25*ze*(.68+.32*Me),z.intensity=.16+.44*K+.36*Me,z.color.copy(Ui.night).lerp(Ui.dusk,K).lerp(Ui.day,Me),z.groundColor.copy(nr.night).lerp(nr.day,K),b.environmentIntensity=.08+.12*K+.14*Me,o||(Mi.copy(vt.night).lerp(vt.dusk,K).lerp(vt.day,Me),y.setClearColor(Mi,1));let We=Br(2.5,-5,V);X.uniforms.uSunEast.value=I.east,X.uniforms.uSunDirect.value=ze,X.uniforms.uSunBounceColor.value.copy(ae.color),os();let St=!!Ut?.active,tt=F.lampsOn&&F.layers.iluminacion!==!1?1:.15;for(let $e of[j.cristal,j.cristalEsmerilado])$e.emissive.copy(Yt),$e.emissiveIntensity=(St?.25:1.25)*We*tt;j.cristal.opacity=St?.22:.24+.38*We;for(let[$e,ut]of T)$e!==j.cristal&&$e!==j.cristalEsmerilado||(ut.emissive.copy($e.emissive),ut.emissiveIntensity=$e.emissiveIntensity,ut.opacity=$e.opacity);j.sombra.opacity=.2*ze,Et()}let Gt=null,fi=0,Xn=(Oi.end-Oi.start)/24e3,Ac=()=>!!(Gt||fi);function La(){let x=Vc(qt,F.sun.season,F.sun.minutes);S({season:F.sun.season,minutes:F.sun.minutes,playing:Ac(),elevation:x.elevation,azimuth:x.azimuth})}function Em(x){if(!Gt)return!1;let I=Math.min(Math.max(x-Gt.last,0),250);return Gt.last=x,F.sun.minutes=Math.min(F.sun.minutes+I*Xn,Oi.end),F.sun.minutes>=Oi.end&&(Gt=null,Lt()),xt(F.sun),La(),!!Gt}function jn(x){let I=Ac();if(clearInterval(fi),fi=0,Gt=null,!x||F.mode!=="casa"){I&&(Lt(),La());return}F.sun.minutes>=Oi.end-1&&(F.sun.minutes=Oi.start),a()?fi=setInterval(()=>{let V=Math.floor(F.sun.minutes/60+1)*60;if(V>Oi.end){jn(!1);return}F.sun.minutes=V,xt(F.sun),La()},1100):Gt={last:performance.now()},xt(F.sun),La()}let hs=0,qn=!0,Yn=1,Zn=0,Rc=!1,Kn=!1,Mr={frames:0,time:0},Cc=0;function wm(x){let I=hs?(x-hs)/1e3:0;if(m||Yn<=.6||!I||I>.3||!(Kn||Cc>1)||(Mr.frames+=1,Mr.time+=I,Mr.frames<40&&!(Mr.frames>=8&&Mr.time>.6)))return;let V=Mr.time/Mr.frames;Mr.frames=0,Mr.time=0,V>.036&&(Yn=Math.max(.6,Yn-.2),io(_e.w,_e.h))}let bu=()=>{document.hidden?(ke&&cancelAnimationFrame(ke),ke=0,hs=0):Re&&qn&&Et(!1)};document.addEventListener("visibilitychange",bu);function Am(x=performance.now()){if(ke=0,!Re||document.hidden)return;wm(x),Cc=Rc?Cc+1:0,Rc=!1;let I=hs?Math.min((x-hs)/1e3,.08):.016;hs=x;let V=Rt(x),K=!1;mt.size&&(Ai=!0),V=Em(x)||V,de&&F.mode==="casa"&&!L.active&&qn&&!a()&&(de.uWaterTime.value+=I,de.uRippleAge.value<5&&(de.uRippleAge.value+=I),K=me),Xe.waving&&(V=!0);for(let Ze of[...mt]){let We=Math.min(Math.max((x-Ze.start)/Ze.duration,0),1);Ze.update(We),We>=1?(mt.delete(Ze),Ze.done?.()):V=!0}let Me=De||L.busy||Ut.active?!1:D.update();L.active&&!L.busy&&Cm(Y.position.distanceTo(D.target)),Ai&&(y.shadowMap.needsUpdate=!0,Ai=!1);let ze=!L.active&&F.mode==="casa"&&xe>=.92;if(Ye.length){ze&&(Y.updateMatrixWorld(),ft.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H.setFromProjectionMatrix(ft));let Ze=M?6.5:Ut.active?18:13;for(let We of Ye)ze?(We.getWorldPosition(at),yt.set(at,We.userData.mirrorRadius||1.5),We.visible=Y.position.distanceTo(at)<=Ze&&H.intersectsSphere(yt)):We.visible=!1}y.render(b,Y),Te.constant<ce&&Uu(),Ca(),Ps(),K&&!M&&(V=!0),Kn=!!(V||Me||De),!Kn&&K&&!Zn&&(Zn=window.setTimeout(()=>{Zn=0,Et(!1)},66)),Kn?Et(!1):jt&&(jt=!1,It())}let Sr=35,Rm=4,Is=6e-4,br=null,Tu=x=>e.levels.roofTop+(_.explode.cubierta||0)*x+.25;function Jn(x,I=-1/0){Te.constant=x,Ee.constant=x>=ce?ce:Math.max(x,I),Et()}function Pc(x){let I=_.plan[x],V=new C((I.box.x[0]+I.box.x[1])/2,I.floor,-(I.box.n[0]+I.box.n[1])/2),K=1.16,Me=Math.max((I.box.n[1]-I.box.n[0])*K,(I.box.x[1]-I.box.x[0])*K/Y.aspect);return{target:V,radius:Me/(2*Math.tan(xi(Sr)/2))}}function Cm(x){let I=Math.max(.1,x-60),V=Math.max(600,x+90);(Math.abs(Y.near-I)>.5||Math.abs(Y.far-V)>.5)&&(Y.near=I,Y.far=V,Y.updateProjectionMatrix())}let Eu=new Ei;function Lc(x,I,V,K,Me){let ze=I*(Math.tan(xi(Sr)/2)/Math.tan(xi(Me)/2));Eu.set(ze,V,K),Y.position.setFromSpherical(Eu).add(x),D.target.copy(x),Y.fov=Me,Y.near=Math.max(.1,ze-60),Y.far=Math.max(600,ze+90),Y.updateProjectionMatrix(),Y.lookAt(x)}let Ic=()=>Y.position.distanceTo(D.target)*(Math.tan(xi(Y.fov)/2)/Math.tan(xi(Sr)/2)),wu=x=>{for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;return x},Dc=(x,I,V)=>Math.exp(Math.log(x)+(Math.log(I)-Math.log(x))*V),$n={left:D.mouseButtons.LEFT,one:D.touches.ONE,min:D.minDistance,max:D.maxDistance};function Au(x){D.enableRotate=!x,D.mouseButtons.LEFT=x?pr.PAN:$n.left,D.touches.ONE=x?mr.PAN:$n.one,D.minDistance=x?40:$n.min,D.maxDistance=x?900:$n.max}function Ds(){let x=L.level?_.plan[L.level]:null;g({active:L.active,busy:L.busy,level:L.level,name:x?.name??null,floor:x?.floor??null,cutHeight:x?x.cut-x.floor:null,area:x?.area??null,rooms:(_.rooms||[]).filter(I=>I.level===L.level).map(I=>{let V=Hc(I);return V?`${I.name}, ${V} m\xB2`:I.note?`${I.name}, ${I.note}`:I.name})})}let Pm=new Dr({color:"#252d3a"}),Lm=new Dr({color:"#7e8896"}),Ru={};for(let x of Object.keys(_.plan||{})){let I=_.plan[x],V=[],K=[],Me=(tt,$e,ut,Ot=V)=>Ot.push(tt[0],ut,-tt[1],$e[0],ut,-$e[1]),ze=I.floor+.035,Ze=I.cut-.02;for(let tt of _.walls){if(tt.level!==x)continue;let[$e,ut,Ot,Ht]=tt.rect,oi=ut-$e>=Ht-Ot,Si=oi?(Ot+Ht)/2:($e+ut)/2,qi=Vt=>oi?[Vt,Si]:[Si,Vt];for(let Vt of tt.openings||[]){let or=Wu(tt,Vt);if(or){Me(or.hinge,or.leafEnd,ze);for(let ro=1;ro<or.arc.length;ro++)Me(or.arc[ro-1],or.arc[ro],ze)}else(Vt.kind==="window"||Vt.kind==="slider")&&Vt.z[0]<I.cut&&Vt.z[1]>I.cut&&Me(qi(Vt.span[0]),qi(Vt.span[1]),Ze)}}let We=_.stair;if(We?.level===x){let tt=(We.z[1]-We.z[0])/We.risers,$e=We.n0+(We.risers-1)*We.going,ut=We.n0+(I.cut-We.z[0])/tt*We.going,Ot=I.floor+.035,[Ht,oi]=We.x;for(let Vt=1;Vt<We.risers;Vt++){let or=We.n0+Vt*We.going;or>ut&&Me([Ht,or],[oi,or],Ot,K)}Me([Ht,ut],[Ht,$e],Ot,K),Me([oi,ut],[oi,$e],Ot,K),Me([Ht,$e],[oi,$e],Ot,K);let Si=[[Ht,ut-.12],[Ht+(oi-Ht)*.42,ut-.12],[Ht+(oi-Ht)*.5,ut+.08],[Ht+(oi-Ht)*.58,ut-.12],[oi,ut-.12]];for(let Vt=1;Vt<Si.length;Vt++)Me(Si[Vt-1],Si[Vt],I.cut-.02);let qi=Ht+.27;Me([qi,We.n0+.1],[qi,$e-.15],Ot,K),Me([qi,$e-.15],[qi-.12,$e-.4],Ot,K),Me([qi,$e-.15],[qi+.12,$e-.4],Ot,K)}let St=new Dt;St.name=`simbolos:${x}`,St.visible=!1;for(let[tt,$e]of[[V,Pm],[K,Lm]]){if(!tt.length)continue;let ut=new Pt;ut.setAttribute("position",new Ke(tt,3));let Ot=new la(ut,$e);Ot.raycast=()=>{},St.add(Ot)}Ru[x]=St,b.add(St)}function Im(){let x=L.active&&!L.busy;for(let[I,V]of Object.entries(Ru))V.visible=x&&L.level===I}let Nc=new Kr,Ia=new Dt;Nc.add(Ia);let us={};for(let x of Object.keys(Ae))us[x]=new Dt,Ia.add(us[x]);let Cu={depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:pc,clippingPlanes:ve},Dm=new Gi({...Cu,side:$t,stencilFail:Nn,stencilZFail:Nn,stencilZPass:Nn}),Nm=new Gi({...Cu,side:ki,stencilFail:Un,stencilZFail:Un,stencilZPass:Un}),Pu={stencilWrite:!0,stencilRef:0,stencilFunc:jh,stencilFail:Dn,stencilZFail:Dn,stencilZPass:Dn},Uc=new ir(140,140).rotateX(-Math.PI/2),Oc=new ct(Uc,new Gi({color:"#252d3a",...Pu})),Qn=new ct(Uc,new Gi({color:Ea,...Pu}));Oc.renderOrder=2,Qn.renderOrder=4;for(let x of[Oc,Qn])x.position.copy(U),x.frustumCulled=!1,Nc.add(x);let Fc=Oe.filter(x=>{let I=x.userData.info;return x.userData.boxes&&(I.layer==="muros"||I.layer==="aberturas"||I.layer==="estructura"&&I.vertical)}),Um=new Set(Fc),Bc=!0,eo=!0,Da=[];function Lu(x){let I=0,V=x.map(Ze=>{let We=(Ze.index?Ze.toNonIndexed():Ze).getAttribute("position").array;return I+=We.length,We}),K=new Float32Array(I),Me=0;for(let Ze of V)K.set(Ze,Me),Me+=Ze.length;let ze=new Pt;return ze.setAttribute("position",new vi(K,3)),ze}function Iu(x){let I=[];for(let V of x.children){if(!V.isMesh||!V.visible)continue;let K=V.userData.role,Me=V.userData.baseMaterial||V.material;K==="glass"||K==="leaf"||Me.transparent||I.push(V.geometry)}return I}function Du(x,I){return[Dm,Nm].map(V=>{let K=new ct(x,V);return K.renderOrder=I,K.frustumCulled=!1,K})}function Nu(){for(let x of Da)x.parent?.remove(x),x.geometry.dispose();Da=[]}function Om(){var I;Bc=!1,Nu();for(let V of Object.values(us))for(let K of[...V.children])V.remove(K),K.geometry.dispose();let x={};for(let V of Fc)Hr(V)&&(x[I=V.userData.info.explode]||(x[I]=[])).push(...Iu(V));for(let[V,K]of Object.entries(x))K.length&&us[V]&&us[V].add(...Du(Lu(K),1));eo=!0}function Fm(){eo=!1,Nu();let x=F.selected;if(x&&Um.has(x)&&Hr(x)){let I=Iu(x);I.length&&(Da=Du(Lu(I),3),us[x.userData.info.explode]?.add(...Da))}Qn.visible=Da.length>0}function Uu(){Bc&&Om(),eo&&Fm(),Ia.position.copy(fe.position),Ia.scale.copy(fe.scale),Ia.visible=fe.visible;for(let[I,V]of Object.entries(us))V.position.y=Ae[I].position.y;Oc.position.y=Te.constant,Qn.position.y=Te.constant;let x=y.autoClear;y.autoClear=!1,y.render(Nc,Y),y.autoClear=x}function Ou(x,{animate:I=!0}={}){if(!_.plan?.[x]||F.mode!=="casa"||xe<.98)return!1;if(L.active)return!L.busy&&L.level!==x&&zc(x,{animate:I}),!0;De=null,ne();let V=_.plan[x];L.saved={floor:F.floor,explode:F.explode,camera:Aa()},L.active=!0,L.busy=!0,L.level=x,D.enabled=!1,Xt(),Ds();let K=Pc(x),Me=D.target.clone(),ze=new Ei().setFromVector3(Y.position.clone().sub(Me)),Ze=Ic(),We=wu(0-ze.theta),St=F.explode,tt=Tu(St),$e=new C;return br=Tt(I?2100:0,ut=>{let Ot=Xi(zr(ut/.6)),Ht=Xi(zr((ut-.06)/.62)),oi=Xi(zr(ut/.45)),Si=Xi(zr((ut-.56)/.44));ds(St*(1-oi),{adjustCamera:!1}),Jn(tt+(V.cut-tt)*Ht,V.ceiling),$e.lerpVectors(Me,K.target,Ot),Lc($e,Dc(Ze,K.radius,Ot),ze.phi+(Is-ze.phi)*Ot,ze.theta+We*Ot,Sr+(Rm-Sr)*Si)},()=>{br=null,L.busy=!1,F.floor=x,Au(!0),D.enabled=!0,Xt(),ni(),Ds()}),!0}function zc(x,{animate:I=!0}={}){if(!L.active||L.busy||L.level===x||!_.plan?.[x])return;let V=_.plan[L.level],K=_.plan[x];De=null,ne(),L.busy=!0,L.level=x,D.enabled=!1,K.floor>V.floor&&(F.floor=x),Xt(),Ds();let Me=D.target.clone(),ze=Ic(),Ze=Y.fov,We=Pc(x),St=Te.constant,tt=new C;br=Tt(I?1200:0,$e=>{let ut=Xi($e);Jn(St+(K.cut-St)*ut,K.ceiling),tt.lerpVectors(Me,We.target,ut),Lc(tt,Dc(ze,We.radius,ut),Is,0,Ze)},()=>{br=null,L.busy=!1,F.floor=x,D.enabled=!0,Xt(),ni(),Ds()})}function Ns({animate:x=!0}={}){if(!L.active)return;br&&mt.delete(br),br=null,De=null,ne();let I=L.saved||{floor:"casa",explode:0,camera:null},V=_.plan[L.level];L.busy=!0,D.enabled=!1,Au(!1),F.floor=I.floor,Xt(),Ds();let K=I.camera||{position:Y.position.clone(),target:D.target.clone()},Me=new Ei().setFromVector3(K.position.clone().sub(K.target)),ze=D.target.clone(),Ze=Ic(),We=Y.fov,St=Te.constant,tt=Tu(I.explode),$e=F.explode,ut=wu(Me.theta),Ot=new C;br=Tt(x?1800:0,Ht=>{let oi=Xi(zr(Ht/.38)),Si=Xi(zr((Ht-.3)/.7)),qi=Xi(zr((Ht-.22)/.62)),Vt=Xi(zr((Ht-.45)/.55));Jn(St+(tt-St)*qi,V.ceiling),ds($e+(I.explode-$e)*Vt,{adjustCamera:!1}),Ot.lerpVectors(ze,K.target,Si),Lc(Ot,Dc(Ze,Me.radius,Si),Is+(Me.phi-Is)*Si,ut*Si,We+(Sr-We)*oi)},()=>{br=null,Jn(ce),L.active=!1,L.busy=!1,L.level=null,L.saved=null,Y.fov=Sr,Y.near=.1,Y.far=600,Y.updateProjectionMatrix(),D.enabled=!0,D.update(),Xt(),It(),ni(),Ds()})}let kr=null,Ut=Tm({project:e,canvas:v,camera:Y,reducedMotion:a,onStatus:x=>d(x),onFrame:()=>{Rc=!0,Et(!1)},onAvatar:x=>(Xe.update(x),Xe.waving),isLampOn:x=>ls(x),onInteract:x=>{if(x.type==="lamp"){let I=!ls(x.id);return Se.set(x.id,I),Ls(),Et(!1),{on:I}}return x.type==="mirror"&&(Xe.triggerWave(),Et(!1)),x.type==="water"&&de&&x.hitPos&&(de.uRippleOrigin.value.set(x.hitPos[0],-x.hitPos[1]),de.uRippleAge.value=0,Et(!1)),null}});function Fu(){let x=_e.w/_e.h;if(x>=1.2)return 64;let I=2*Math.atan(Math.tan(xi(27))/x)*180/Math.PI;return Math.min(84,Math.max(64,I))}function Bm(x){if(F.mode!=="casa"||xe<.98)return!1;if(Ut.active)return x&&Ut.teleport(x),!0;L.active&&Ns({animate:!1}),De=null,ne(),xr(null),kr={floor:F.floor,explode:F.explode,layers:{...F.layers},camera:Aa()},F.floor="casa";for(let I of Object.keys(F.layers))F.layers[I]=!0;return ds(0,{adjustCamera:!1}),D.enabled=!1,Y.fov=Fu(),Y.near=.08,Y.far=400,Y.updateProjectionMatrix(),Ut.enter(x),xt(F.sun),Xt(),ni(),!0}function to(){Ut.active&&(Ut.exit(),Y.fov=Sr,Y.near=.1,Y.far=600,Y.updateProjectionMatrix(),kr&&(F.floor=kr.floor,Object.assign(F.layers,kr.layers),ds(kr.explode,{adjustCamera:!1}),Y.position.copy(kr.camera.position),D.target.copy(kr.camera.target),kr=null),D.enabled=!0,D.update(),xt(F.sun),Xt(),ni())}function io(x,I){if(!x||!I)return;_e={w:x,h:I};let V=Math.min(window.devicePixelRatio||1,h),K=34e5;x*I*V*V>K&&(V=Math.max(1,Math.sqrt(K/(x*I)))),m?V=m:V=Math.max(.75,V*Yn),y.setPixelRatio(V),y.setSize(x,I,!1),Y.aspect=x/I,Ut.active&&(Y.fov=Fu()),Y.updateProjectionMatrix(),Xt(),Et()}let Bu=new ResizeObserver(([x])=>{let{width:I,height:V}=x.contentRect;io(Math.round(I),Math.round(V))});Bu.observe(r),io(r.clientWidth,r.clientHeight);for(let[x,I]of Object.entries(Ae))I.position.y=(_.explode[x]||0)*F.explode;xt(so);function ni(){Lt(),f({mode:F.mode,overlays:{...F.overlays},layers:{...F.layers},floor:F.floor,explode:F.explode,lampsOn:F.lampsOn})}function ds(x,{adjustCamera:I=!0}={}){x=Math.min(Math.max(x,0),1);let V=F.explode;F.explode=x;for(let[K,Me]of Object.entries(Ae))Me.position.y=(_.explode[K]||0)*x;if(os(),I&&F.mode==="casa"&&!De&&x!==V){let K=Y.position.clone().sub(D.target).normalize(),Me=zu(V,K),ze=zu(x,K),Ze=Y.position.distanceTo(D.target)*(ze.distance/Me.distance);D.target.add(ze.target.sub(Me.target)),Y.position.copy(D.target).addScaledVector(K,Ze),D.update()}Et()}function zu(x,I){let V=F.explode;F.explode=x;let K=lt(I);return F.explode=V,{target:K.target,distance:K.position.distanceTo(K.target)}}let Na=null;function Gc(x,{duration:I=x?1e3:450,onDone:V}={}){Na&&mt.delete(Na),Na=null;let K=xe,Me=x?1:0;if(K===Me){V?.();return}Na=Tt(I,ze=>yr(K+(Me-K)*(x?Cx(ze):Xi(ze))),()=>{Na=null,V?.()})}let Gu={scene:b,camera:Y,controls:D,renderer:y,canvas:v,state:F,explodeGroups:Ae,units:Be,async warmup(){let x=[];b.traverse(I=>{I.visible||(x.push(I),I.visible=!0)});try{y.compileAsync?await y.compileAsync(b,Y):y.compile(b,Y)}catch{}finally{for(let I of x)I.visible=!1}},setMode(x,{animate:I=!0}={}){if(!(x!=="terreno"&&x!=="casa")&&!(F.mode===x&&!Ie)){if(Ut.active&&to(),L.active&&Ns({animate:!1}),Ie||It(),F.mode=x,x!=="casa"&&jn(!1),xt(x==="casa"?F.sun:so),Ie){Ie=!1,yr(x==="casa"?1:0),Xt();let V=pe[x];if(V)Y.position.copy(V.position),D.target.copy(V.target),D.update();else{let K=pt("top");Y.position.copy(K.position),D.target.copy(K.target),D.update(),x==="casa"&&(yr(0),Gc(!0,{duration:I?1200:0})),At(pt("default"),I?1500:0)}ni(),Et();return}x==="casa"?(Xt(),Gc(!0,{duration:I?1e3:0})):(xr(null),Xt(),Gc(!1,{duration:I?450:0})),At(pe[x]||pt("default"),I?1100:0),ni()}},setOverlay(x,I){F.overlays[x]=!!I,Xt(),ni()},setLayer(x,I){F.layers[x]=!!I,Xt(),ni()},setLamps(x){F.lampsOn=!!x,Se.clear(),F.mode==="casa"?xt(F.sun):Ls(),ni(),Et(!1)},showAllLayers(){for(let x of Object.keys(F.layers))F.layers[x]=!0;Xt(),ni()},setFloor(x){if(["casa","pb","pa"].includes(x)){if(L.active){L.busy?ni():x==="casa"?Ns():zc(x);return}F.floor=x,Xt(),ni()}},setExplode(x,I){L.active||(ds(x,I),ni())},cameraPreset(x,{animate:I=!0}={}){if(L.active){Gu.fitPlan();return}At(pt(x),I?850:0)},zoom(x){let I=D.target.clone(),V=Y.position.clone().sub(I).multiplyScalar(x),K=Math.min(Math.max(V.length(),D.minDistance),D.maxDistance);V.setLength(K),At({position:I.clone().add(V),target:I},320)},rotate(x){if(L.active)return;let I=D.target.clone(),V=Y.position.clone().sub(I);V.applyAxisAngle(new C(0,1,0),xi(x)),At({position:I.clone().add(V),target:I},450)},tilt(x){if(L.active)return;let I=D.target.clone(),V=new Ei().setFromVector3(Y.position.clone().sub(I));V.phi=Math.min(Math.max(V.phi-xi(x),.001),D.maxPolarAngle),At({position:new C().setFromSpherical(V).add(I),target:I},300)},resetModel(){Ut.active&&to(),L.active&&Ns({animate:!1}),xr(null);for(let V of Object.keys(F.layers))F.layers[V]=!0;F.floor="casa",Xt();let x=F.explode;F.explode=0;let I=pt("default");F.explode=x,At(I,900),Tt(700,V=>{ds(x*(1-Xi(V)),{adjustCamera:!1}),ni()},()=>{ds(0,{adjustCamera:!1}),ni()}),ni()},hasSelection(){return!!F.selected},clearSelection(){xr(null)},setReducedMotion(x){D.enableDamping=!x},setInViewport(x){let I=!!x;qn!==I&&(qn=I,I&&Re&&!document.hidden&&Et(!1))},setActive(x){Re!==x&&(Re=x,x?(hs=0,Et()):(jn(!1),Ut.active&&to(),L.active&&Ns({animate:!1}),Ie||It(),ke&&cancelAnimationFrame(ke),ke=0))},setView({az:x,el:I,target:V,distance:K,fov:Me}){De=null,Me&&(Y.fov=Me,Y.updateProjectionMatrix());let ze=new C(...V);Y.position.copy(ze).addScaledVector(Su(x,I),K),D.target.copy(ze),D.update()},setLabelsVisible(x){i&&(i.style.display=x?"":"none")},setSun({season:x,minutes:I}={}){kc.some(V=>V.id===x)&&(F.sun.season=x),Number.isFinite(I)&&(F.sun.minutes=Math.min(Math.max(I,Oi.start),Oi.end)),F.mode==="casa"&&xt(F.sun),Lt(),La()},playSun(x=!0){jn(x)},get sun(){return{...F.sun,playing:Ac()}},enterPlan(x,I){return Ou(x,I)},exitPlan(x){Ns(x)},setPlanLevel(x,I){zc(x,I)},get plan(){return{active:L.active,busy:L.busy,level:L.level}},fitPlan(){if(!L.active||L.busy)return;let x=Pc(L.level),I=x.radius*(Math.tan(xi(Sr)/2)/Math.tan(xi(Y.fov)/2));At({position:x.target.clone().add(new C(0,I*Math.cos(Is),I*Math.sin(Is))),target:x.target},500)},pan(x,I){if(!L.active||L.busy)return;let V=2*Y.position.distanceTo(D.target)*Math.tan(xi(Y.fov)/2),K=new C(x*V,0,-I*V);At({position:Y.position.clone().add(K),target:D.target.clone().add(K)},260)},enterWalk(x){return Bm(x)},exitWalk(){to()},walkTeleport(x){Ut.active&&Ut.teleport(x)},walkInteract(){return Ut.active?Ut.interact():!1},walkCrouch(){Ut.toggleCrouch()},walkNotify(x,I){Ut.active&&Ut.notify(x,I)},setWalkVirtual(x){Ut.setVirtual(x)},get walk(){return{active:Ut.active,locked:Ut.locked,spawns:Ut.spawns}},renderNow(){y.shadowMap.needsUpdate=!0;for(let x of[...mt])x.update(1),mt.delete(x),x.done?.();De&&Rt(De.start+De.duration),ne(),L.busy||D.update(),y.render(b,Y),Te.constant<ce&&Uu(),Ca(),Ps()},resize:io,dispose(){document.removeEventListener("visibilitychange",bu),ke&&cancelAnimationFrame(ke),window.clearTimeout(Zn),ke=0,Ut.dispose(),Xe.dispose();for(let x of Ye)x.geometry?.dispose(),x.dispose();X.dispose(),clearInterval(fi),Bu.disconnect(),D.dispose(),b.traverse(x=>{(x.isMesh||x.isLineSegments)&&x.geometry?.dispose()});for(let x of T.values())x.dispose?.();for(let x of J.values())for(let I of x)I.mat?.dispose?.();Uc.dispose(),Hu=!0,y.dispose(),y.forceContextLoss(),v.remove();for(let x of ns)x.el.remove()}},Hu=!1;return v.addEventListener("webglcontextlost",x=>{Hu||(x.preventDefault(),t.onContextLost?.())}),v.addEventListener("webglcontextrestored",()=>{t.onContextRestored?.(),Et()}),Gu}export{ET as createViewer};
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
