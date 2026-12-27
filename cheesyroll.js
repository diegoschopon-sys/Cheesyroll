(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Pu=0,Sh=1,Lu=2;var jr=1,Du=2,Qi=3,qs=0,ri=1,ct=2,Gn=0,qr=1,Ys=2,wh=3,Eh=4,No=5,Zs=100,Nu=101,Uu=102,Fu=103,Ou=104,Yr=200,Zr=201,zu=202,Bu=203,ku=204,Hu=205,Gu=206,Vu=207,Wu=208,Xu=209,ju=210,qu=211,Yu=212,Zu=213,Ku=214,Uo=0,Fo=1,Oo=2,Kr=3,zo=4,Bo=5,ko=6,Ho=7,Ju=0,$u=1,Qu=2,_n=0,ed=1,td=2,id=3,nd=4,sd=5,rd=6,Go=7;var Th=300,Ks=301,as=302,Vo=303,Wo=304,Jr=306,Ni=1e3,Ds=1001,Qa=1002,Zi=1003,ad=1004;var $r=1005;var Ht=1006,Xo=1007;var hi=1008;var en=1009,Ah=1010,Rh=1011,Js=1012,jo=1013,os=1014,zi=1015,$s=1016,qo=1017,Yo=1018,Qs=1020,Ch=35902,Ih=35899,od=1021,ld=1022,Bt=1023,Qr=1026,ea=1027,Zo=1028,Ko=1029,hd=1030,Ph=1031;var Lh=1033,Jo=33776,$o=33777,Qo=33778,el=33779,Dh=35840,Nh=35841,Uh=35842,Fh=35843,Oh=36196,zh=37492,Bh=37496,kh=37808,Hh=37809,Gh=37810,Vh=37811,Wh=37812,Xh=37813,jh=37814,qh=37815,Yh=37816,Zh=37817,Kh=37818,Jh=37819,$h=37820,Qh=37821,ec=36492,tc=36494,ic=36495,nc=36283,sc=36284,rc=36285,ac=36286;var Mr=2300,eo=2301,$a=2302,uh=2400,dh=2401,ph=2402;var cd=3201;var ud=0,dd=1,tn="",Ot="srgb",ts="srgb-linear",br="linear",lt="srgb";var es=7680;var pd=512,md=513,fd=514,oc=515,gd=516,vd=517,yd=518,xd=519,mh=35044,tl=35048;var lc="300 es",gn=2e3,Sr=2001;var vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,Ps=Math.PI/180,Ns=180/Math.PI;function ls(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Yt[255&s]+Yt[s>>8&255]+Yt[s>>16&255]+Yt[s>>24&255]+"-"+Yt[255&e]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[63&t|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[255&i]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function je(s,e,t){return Math.max(e,Math.min(t,s))}function fh(s,e){return(s%e+e)%e}function yr(s,e,t){return(1-t)*s+t*e}function Is(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ti(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var ta={DEG2RAD:Ps,RAD2DEG:Ns,generateUUID:ls,clamp:je,euclideanModulo:fh,mapLinear:function(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)},inverseLerp:function(s,e,t){return s!==e?(t-s)/(e-s):0},lerp:yr,damp:function(s,e,t,i){return yr(s,e,1-Math.exp(-t*i))},pingpong:function(s,e=1){return e-Math.abs(fh(s,2*e)-e)},smoothstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)},smootherstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)},randInt:function(s,e){return s+Math.floor(Math.random()*(e-s+1))},randFloat:function(s,e){return s+Math.random()*(e-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(tu=s);let e=tu+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(s){return s*Ps},radToDeg:function(s){return s*Ns},isPowerOfTwo:function(s){return!(s&s-1)&&s!==0},ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:function(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))},setQuaternionFromProperEuler:function(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+i)/2),c=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),m=a((i-e)/2);switch(n){case"XYX":s.set(o*c,l*u,l*d,o*h);break;case"YZY":s.set(l*d,o*c,l*u,o*h);break;case"ZXZ":s.set(l*u,l*d,o*c,o*h);break;case"XZX":s.set(o*c,l*m,l*p,o*h);break;case"YXY":s.set(l*p,o*c,l*m,o*h);break;case"ZYZ":s.set(l*m,l*p,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:ti,denormalize:Is},Q=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],d=r[a+0],p=r[a+1],m=r[a+2],g=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=h,e[t+2]=c,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=g);if(u!==g||l!==d||h!==p||c!==m){let f=1-o,v=l*d+h*p+c*m+u*g,y=v>=0?1:-1,x=1-v*v;if(x>Number.EPSILON){let S=Math.sqrt(x),b=Math.atan2(S,v*y);f=Math.sin(f*b)/S,o=Math.sin(o*b)/S}let _=o*y;if(l=l*f+d*_,h=h*f+p*_,c=c*f+m*_,u=u*f+g*_,f===1-o){let S=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=S,h*=S,c*=S,u*=S}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+c*u+l*p-h*d,e[t+1]=l*m+c*d+h*u-o*p,e[t+2]=h*m+c*p+o*d-l*u,e[t+3]=c*m-o*u-l*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),u=o(r/2),d=l(i/2),p=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*p*m,this._y=h*p*u-d*c*m,this._z=h*c*m+d*p*u,this._w=h*c*u-d*p*m;break;case"YXZ":this._x=d*c*u+h*p*m,this._y=h*p*u-d*c*m,this._z=h*c*m-d*p*u,this._w=h*c*u+d*p*m;break;case"ZXY":this._x=d*c*u-h*p*m,this._y=h*p*u+d*c*m,this._z=h*c*m+d*p*u,this._w=h*c*u-d*p*m;break;case"ZYX":this._x=d*c*u-h*p*m,this._y=h*p*u+d*c*m,this._z=h*c*m-d*p*u,this._w=h*c*u+d*p*m;break;case"YZX":this._x=d*c*u+h*p*m,this._y=h*p*u+d*c*m,this._z=h*c*m-d*p*u,this._w=h*c*u-d*p*m;break;case"XZY":this._x=d*c*u-h*p*m,this._y=h*p*u-d*c*m,this._z=h*c*m+d*p*u,this._w=h*c*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(c-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+h)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-h)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+n*h-r*l,this._y=n*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-n*o,this._w=a*c-i*o-n*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-t)*c)/h,d=Math.sin(t*c)/h;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class s{constructor(e=0,t=0,i=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(iu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(iu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*n-o*i),c=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*h+a*u-o*c,this.y=i+l*c+o*h-r*u,this.z=n+l*u+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zl.copy(this).projectOnVector(e),this.sub(zl)}reflect(e){return this.sub(zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zl=new A,iu=new Gt,ke=class s{constructor(e,t,i,n,r,a,o,l,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,h)}set(e,t,i,n,r,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=n,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],p=i[5],m=i[8],g=n[0],f=n[3],v=n[6],y=n[1],x=n[4],_=n[7],S=n[2],b=n[5],I=n[8];return r[0]=a*g+o*y+l*S,r[3]=a*f+o*x+l*b,r[6]=a*v+o*_+l*I,r[1]=h*g+c*y+u*S,r[4]=h*f+c*x+u*b,r[7]=h*v+c*_+u*I,r[2]=d*g+p*y+m*S,r[5]=d*f+p*x+m*b,r[8]=d*v+p*_+m*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*r*c+i*o*l+n*r*h-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=c*a-o*h,d=o*l-c*r,p=h*r-a*l,m=t*u+i*d+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(n*h-c*i)*g,e[2]=(o*i-n*a)*g,e[3]=d*g,e[4]=(c*t-n*l)*g,e[5]=(n*r-o*t)*g,e[6]=p*g,e[7]=(i*l-h*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-n*h,n*l,-n*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Bl.makeScale(e,t)),this}rotate(e){return this.premultiply(Bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bl=new ke;function hc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _d(){let s=wr("canvas");return s.style.display="block",s}var nu={};function Us(s){s in nu||(nu[s]=!0,console.warn(s))}function Md(s,e,t){return new Promise(function(i,n){setTimeout(function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}},t)})}var su=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fm(){let s={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(n,r,a){return this.enabled!==!1&&r!==a&&r&&a&&(this.spaces[r].transfer===lt&&(n.r=fn(n.r),n.g=fn(n.g),n.b=fn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(n.r=Ls(n.r),n.g=Ls(n.g),n.b=Ls(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?br:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return Us("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return Us("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ts]:{primaries:e,whitePoint:i,transfer:br,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),s}var it=fm();function fn(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function Ls(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var ys,to=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ys===void 0&&(ys=wr("canvas")),ys.width=e.width,ys.height=e.height;let n=ys.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=ys}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=255*fn(r[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*fn(t[i]/255)):t[i]=fn(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gm=0,Fs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(kl(n[a].image)):r.push(kl(n[a]))}else r=kl(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function kl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?to.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vm=0,Hl=new A,ii=class s extends vn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=1001,n=1001,r=1006,a=1008,o=1023,l=1009,h=s.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=ls(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Hl).x}get height(){return this.source.getSize(Hl).y}get depth(){return this.source.getSize(Hl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ni:e.x=e.x-Math.floor(e.x);break;case Ds:e.x=e.x<0?0:1;break;case Qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ni:e.y=e.y-Math.floor(e.y);break;case Ds:e.y=e.y<0?0:1;break;case Qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null,ii.DEFAULT_MAPPING=Th,ii.DEFAULT_ANISOTROPY=1;var ft=class s{constructor(e=0,t=0,i=0,n=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,h=l[0],c=l[4],u=l[8],d=l[1],p=l[5],m=l[9],g=l[2],f=l[6],v=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-f)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+f)<.1&&Math.abs(h+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(h+1)/2,_=(p+1)/2,S=(v+1)/2,b=(c+d)/4,I=(u+g)/4,E=(m+f)/4;return x>_&&x>S?x<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(x),n=b/i,r=I/i):_>S?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=b/n,r=E/n):S<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(S),i=I/r,n=E/r),this.set(i,n,r,t),this}let y=Math.sqrt((f-m)*(f-m)+(u-g)*(u-g)+(d-c)*(d-c));return Math.abs(y)<.001&&(y=1),this.x=(f-m)/y,this.y=(u-g)/y,this.z=(d-c)/y,this.w=Math.acos((h+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends vn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let n={width:e,height:t,depth:i.depth},r=new ii(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends io{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Er=class extends ii{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Zi,this.minFilter=Zi,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends ii{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Zi,this.minFilter=Zi,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pi):Pi.fromBufferAttribute(r,a),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ea.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ea.copy(i.boundingBox)),Ea.applyMatrix4(e.matrixWorld),this.union(Ea)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),Ta.subVectors(this.max,ur),xs.subVectors(e.a,ur),_s.subVectors(e.b,ur),Ms.subVectors(e.c,ur),In.subVectors(_s,xs),Pn.subVectors(Ms,_s),Kn.subVectors(xs,Ms);let t=[0,-In.z,In.y,0,-Pn.z,Pn.y,0,-Kn.z,Kn.y,In.z,0,-In.x,Pn.z,0,-Pn.x,Kn.z,0,-Kn.x,-In.y,In.x,0,-Pn.y,Pn.x,0,-Kn.y,Kn.x,0];return!!Gl(t,xs,_s,Ms,Ta)&&(t=[1,0,0,0,1,0,0,0,1],!!Gl(t,xs,_s,Ms,Ta)&&(Aa.crossVectors(In,Pn),t=[Aa.x,Aa.y,Aa.z],Gl(t,xs,_s,Ms,Ta)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Pi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hn=[new A,new A,new A,new A,new A,new A,new A,new A],Pi=new A,Ea=new wi,xs=new A,_s=new A,Ms=new A,In=new A,Pn=new A,Kn=new A,ur=new A,Ta=new A,Aa=new A,Jn=new A;function Gl(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Jn.fromArray(s,r);let o=n.x*Math.abs(Jn.x)+n.y*Math.abs(Jn.y)+n.z*Math.abs(Jn.z),l=e.dot(Jn),h=t.dot(Jn),c=i.dot(Jn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var ym=new wi,dr=new A,Vl=new A,Ei=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ym.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(dr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(Vl)),this.expandByPoint(dr.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cn=new A,Wl=new A,Ra=new A,Ln=new A,Xl=new A,Ca=new A,jl=new A,is=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cn.copy(this.origin).addScaledVector(this.direction,t),cn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Wl.copy(e).add(t).multiplyScalar(.5),Ra.copy(t).sub(e).normalize(),Ln.copy(this.origin).sub(Wl);let r=.5*e.distanceTo(t),a=-this.direction.dot(Ra),o=Ln.dot(this.direction),l=-Ln.dot(Ra),h=Ln.lengthSq(),c=Math.abs(1-a*a),u,d,p,m;if(c>0)if(u=a*l-o,d=a*o-l,m=r*c,u>=0)if(d>=-m)if(d<=m){let g=1/c;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Wl).addScaledVector(Ra,d),p}intersectSphere(e,t){cn.subVectors(e.center,this.origin);let i=cn.dot(this.direction),n=cn.dot(cn)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,n=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,n=(e.min.x-d.x)*h),c>=0?(r=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),i>a||r>n?null:((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,cn)!==null}intersectTriangle(e,t,i,n,r){Xl.subVectors(t,e),Ca.subVectors(i,e),jl.crossVectors(Xl,Ca);let a,o=this.direction.dot(jl);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ln.subVectors(this.origin,e);let l=a*this.direction.dot(Ca.crossVectors(Ln,Ca));if(l<0)return null;let h=a*this.direction.dot(Xl.cross(Ln));if(h<0||l+h>o)return null;let c=-a*Ln.dot(jl);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class s{constructor(e,t,i,n,r,a,o,l,h,c,u,d,p,m,g,f){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,h,c,u,d,p,m,g,f)}set(e,t,i,n,r,a,o,l,h,c,u,d,p,m,g,f){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=n,v[1]=r,v[5]=a,v[9]=o,v[13]=l,v[2]=h,v[6]=c,v[10]=u,v[14]=d,v[3]=p,v[7]=m,v[11]=g,v[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),a=1/bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*c,p=a*u,m=o*c,g=o*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=p+m*h,t[5]=d-g*h,t[9]=-o*l,t[2]=g-d*h,t[6]=m+p*h,t[10]=a*l}else if(e.order==="YXZ"){let d=l*c,p=l*u,m=h*c,g=h*u;t[0]=d+g*o,t[4]=m*o-p,t[8]=a*h,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=p*o-m,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*c,p=l*u,m=h*c,g=h*u;t[0]=d-g*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*c,t[9]=g-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*c,p=a*u,m=o*c,g=o*u;t[0]=l*c,t[4]=m*h-p,t[8]=d*h+g,t[1]=l*u,t[5]=g*h+d,t[9]=p*h-m,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*h,m=o*l,g=o*h;t[0]=l*c,t[4]=g-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=p*u+m,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,p=a*h,m=o*l,g=o*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=d*u+g,t[5]=a*c,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*c,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xm,e,_m)}lookAt(e,t,i){let n=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Dn.crossVectors(i,mi),Dn.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Dn.crossVectors(i,mi)),Dn.normalize(),Ia.crossVectors(mi,Dn),n[0]=Dn.x,n[4]=Ia.x,n[8]=mi.x,n[1]=Dn.y,n[5]=Ia.y,n[9]=mi.y,n[2]=Dn.z,n[6]=Ia.z,n[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],p=i[13],m=i[2],g=i[6],f=i[10],v=i[14],y=i[3],x=i[7],_=i[11],S=i[15],b=n[0],I=n[4],E=n[8],P=n[12],O=n[1],k=n[5],D=n[9],G=n[13],B=n[2],X=n[6],j=n[10],ee=n[14],J=n[3],pe=n[7],ge=n[11],me=n[15];return r[0]=a*b+o*O+l*B+h*J,r[4]=a*I+o*k+l*X+h*pe,r[8]=a*E+o*D+l*j+h*ge,r[12]=a*P+o*G+l*ee+h*me,r[1]=c*b+u*O+d*B+p*J,r[5]=c*I+u*k+d*X+p*pe,r[9]=c*E+u*D+d*j+p*ge,r[13]=c*P+u*G+d*ee+p*me,r[2]=m*b+g*O+f*B+v*J,r[6]=m*I+g*k+f*X+v*pe,r[10]=m*E+g*D+f*j+v*ge,r[14]=m*P+g*G+f*ee+v*me,r[3]=y*b+x*O+_*B+S*J,r[7]=y*I+x*k+_*X+S*pe,r[11]=y*E+x*D+_*j+S*ge,r[15]=y*P+x*G+_*ee+S*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+r*l*u-n*h*u-r*o*d+i*h*d+n*o*p-i*l*p)+e[7]*(+t*l*p-t*h*d+r*a*d-n*a*p+n*h*c-r*l*c)+e[11]*(+t*h*u-t*o*p-r*a*u+i*a*p+r*o*c-i*h*c)+e[15]*(-n*o*c-t*l*u+t*o*d+n*a*u-i*a*d+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=e[9],d=e[10],p=e[11],m=e[12],g=e[13],f=e[14],v=e[15],y=u*f*h-g*d*h+g*l*p-o*f*p-u*l*v+o*d*v,x=m*d*h-c*f*h-m*l*p+a*f*p+c*l*v-a*d*v,_=c*g*h-m*u*h+m*o*p-a*g*p-c*o*v+a*u*v,S=m*u*l-c*g*l-m*o*d+a*g*d+c*o*f-a*u*f,b=t*y+i*x+n*_+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/b;return e[0]=y*I,e[1]=(g*d*r-u*f*r-g*n*p+i*f*p+u*n*v-i*d*v)*I,e[2]=(o*f*r-g*l*r+g*n*h-i*f*h-o*n*v+i*l*v)*I,e[3]=(u*l*r-o*d*r-u*n*h+i*d*h+o*n*p-i*l*p)*I,e[4]=x*I,e[5]=(c*f*r-m*d*r+m*n*p-t*f*p-c*n*v+t*d*v)*I,e[6]=(m*l*r-a*f*r-m*n*h+t*f*h+a*n*v-t*l*v)*I,e[7]=(a*d*r-c*l*r+c*n*h-t*d*h-a*n*p+t*l*p)*I,e[8]=_*I,e[9]=(m*u*r-c*g*r-m*i*p+t*g*p+c*i*v-t*u*v)*I,e[10]=(a*g*r-m*o*r+m*i*h-t*g*h-a*i*v+t*o*v)*I,e[11]=(c*o*r-a*u*r-c*i*h+t*u*h+a*i*p-t*o*p)*I,e[12]=S*I,e[13]=(c*g*n-m*u*n+m*i*d-t*g*d-c*i*f+t*u*f)*I,e[14]=(m*o*n-a*g*n-m*i*l+t*g*l+a*i*f-t*o*f)*I,e[15]=(a*u*n-c*o*n+c*i*l-t*u*l-a*i*d+t*o*d)*I,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*a,0,h*l-n*o,c*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,u=o+o,d=r*h,p=r*c,m=r*u,g=a*c,f=a*u,v=o*u,y=l*h,x=l*c,_=l*u,S=i.x,b=i.y,I=i.z;return n[0]=(1-(g+v))*S,n[1]=(p+_)*S,n[2]=(m-x)*S,n[3]=0,n[4]=(p-_)*b,n[5]=(1-(d+v))*b,n[6]=(f+y)*b,n[7]=0,n[8]=(m+x)*I,n[9]=(f-y)*I,n[10]=(1-(d+g))*I,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,r=bs.set(n[0],n[1],n[2]).length(),a=bs.set(n[4],n[5],n[6]).length(),o=bs.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],Li.copy(this);let l=1/r,h=1/a,c=1/o;return Li.elements[0]*=l,Li.elements[1]*=l,Li.elements[2]*=l,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=c,Li.elements[9]*=c,Li.elements[10]*=c,t.setFromRotationMatrix(Li),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,n,r,a,o=2e3,l=!1){let h=this.elements,c=2*r/(t-e),u=2*r/(i-n),d=(t+e)/(t-e),p=(i+n)/(i-n),m,g;if(l)m=r/(a-r),g=a*r/(a-r);else if(o===gn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else{if(o!==Sr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-r),g=-a*r/(a-r)}return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=2e3,l=!1){let h=this.elements,c=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),p=-(i+n)/(i-n),m,g;if(l)m=1/(a-r),g=a/(a-r);else if(o===gn)m=-2/(a-r),g=-(a+r)/(a-r);else{if(o!==Sr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(a-r),g=-r/(a-r)}return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=m,h[14]=g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},bs=new A,Li=new Ue,xm=new A(0,0,0),_m=new A(1,1,1),Dn=new A,Ia=new A,mi=new A,au=new Ue,ou=new Gt,ai=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-je(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(au,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ou.setFromEuler(this),this.setFromQuaternion(ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Mm=0,lu=new A,Ss=new Gt,un=new Ue,Pa=new A,pr=new A,bm=new A,Sm=new Gt,hu=new A(1,0,0),cu=new A(0,1,0),uu=new A(0,0,1),du={type:"added"},wm={type:"removed"},ws={type:"childadded",child:null},ql={type:"childremoved",child:null},Lt=class s extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new A,t=new ai,i=new Gt,n=new A(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ue},normalMatrix:{value:new ke}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(hu,e)}rotateY(e){return this.rotateOnAxis(cu,e)}rotateZ(e){return this.rotateOnAxis(uu,e)}translateOnAxis(e,t){return lu.copy(e).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hu,e)}translateY(e){return this.translateOnAxis(cu,e)}translateZ(e){return this.translateOnAxis(uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pa.copy(e):Pa.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(pr,Pa,this.up):un.lookAt(Pa,pr,this.up),this.quaternion.setFromRotationMatrix(un),n&&(un.extractRotation(n.matrixWorld),Ss.setFromRotationMatrix(un),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(du),ws.child=e,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wm),ql.child=e,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),un.multiply(e.parent.matrixWorld)),e.applyMatrix4(un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(du),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,bm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Lt.DEFAULT_UP=new A(0,1,0),Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Di=new A,dn=new A,Yl=new A,pn=new A,Es=new A,Ts=new A,pu=new A,Zl=new A,Kl=new A,Jl=new A,$l=new ft,Ql=new ft,eh=new ft,mn=class s{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Di.subVectors(e,t),n.cross(Di);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Di.subVectors(n,t),dn.subVectors(i,t),Yl.subVectors(e,t);let a=Di.dot(Di),o=Di.dot(dn),l=Di.dot(Yl),h=dn.dot(dn),c=dn.dot(Yl),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,m=(a*c-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,pn)!==null&&pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pn.x),l.addScaledVector(a,pn.y),l.addScaledVector(o,pn.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return $l.setScalar(0),Ql.setScalar(0),eh.setScalar(0),$l.fromBufferAttribute(e,t),Ql.fromBufferAttribute(e,i),eh.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector($l,r.x),a.addScaledVector(Ql,r.y),a.addScaledVector(eh,r.z),a}static isFrontFacing(e,t,i,n){return Di.subVectors(i,t),dn.subVectors(e,t),Di.cross(dn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),.5*Di.cross(dn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;Es.subVectors(n,i),Ts.subVectors(r,i),Zl.subVectors(e,i);let l=Es.dot(Zl),h=Ts.dot(Zl);if(l<=0&&h<=0)return t.copy(i);Kl.subVectors(e,n);let c=Es.dot(Kl),u=Ts.dot(Kl);if(c>=0&&u<=c)return t.copy(n);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(i).addScaledVector(Es,a);Jl.subVectors(e,r);let p=Es.dot(Jl),m=Ts.dot(Jl);if(m>=0&&p<=m)return t.copy(r);let g=p*h-l*m;if(g<=0&&h>=0&&m<=0)return o=h/(h-m),t.copy(i).addScaledVector(Ts,o);let f=c*m-p*u;if(f<=0&&u-c>=0&&p-m>=0)return pu.subVectors(r,n),o=(u-c)/(u-c+(p-m)),t.copy(n).addScaledVector(pu,o);let v=1/(f+g+d);return a=g*v,o=d*v,t.copy(i).addScaledVector(Es,a).addScaledVector(Ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},La={h:0,s:0,l:0};function th(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var he=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=it.workingColorSpace){if(e=fh(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=th(a,r,e+1/3),this.g=th(a,r,e),this.b=th(a,r,e-1/3)}return it.colorSpaceToWorking(this,n),this}setStyle(e,t=Ot){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let i=bd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fn(e.r),this.g=fn(e.g),this.b=fn(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return it.workingToColorSpace(Zt.copy(this),e),65536*Math.round(je(255*Zt.r,0,255))+256*Math.round(je(255*Zt.g,0,255))+Math.round(je(255*Zt.b,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Zt.copy(this),t);let i=Zt.r,n=Zt.g,r=Zt.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Ot){it.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,n=Zt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(La);let i=yr(Nn.h,La.h,t),n=yr(Nn.s,La.s,t),r=yr(Nn.l,La.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new he;he.NAMES=bd;var Em=0,Ki=class extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},oi=class extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hg=Tm();function Tm(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):h<-14?(i[l]=1024>>-h-14,i[256|l]=1024>>-h-14|32768,n[l]=-h-1,n[256|l]=-h-1):h<=15?(i[l]=h+15<<10,i[256|l]=h+15<<10|32768,n[l]=13,n[256|l]=13):h<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;!(8388608&h);)h<<=1,c-=8388608;h&=-8388609,c+=947912704,r[l]=h|c}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}var Pt=new A,Da=new Q,Am=0,et=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Am++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mh,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Da.fromBufferAttribute(this,t),Da.applyMatrix3(e),this.setXY(t,Da.x,Da.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Is(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Is(t,this.array)),t}setX(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Is(t,this.array)),t}setY(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Is(t,this.array)),t}setW(e,t){return this.normalized&&(t=ti(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ti(t,this.array),i=ti(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=ti(t,this.array),i=ti(i,this.array),n=ti(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=ti(t,this.array),i=ti(i,this.array),n=ti(n,this.array),r=ti(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mh&&(e.usage=this.usage),e}};var Ar=class extends et{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Rr=class extends et{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Re=class extends et{constructor(e,t,i){super(new Float32Array(e),t,i)}},Rm=0,bi=new Ue,ih=new Lt,As=new A,fi=new wi,mr=new wi,Ft=new A,tt=class s extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hc(e)?Rr:Ar)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,i){return bi.makeTranslation(e,t,i),this.applyMatrix4(bi),this}scale(e,t,i){return bi.makeScale(e,t,i),this.applyMatrix4(bi),this}lookAt(e){return ih.lookAt(e),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(e){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(fi.min,mr.min),fi.expandByPoint(Ft),Ft.addVectors(fi.max,mr.max),fi.expandByPoint(Ft)):(fi.expandByPoint(mr.min),fi.expandByPoint(mr.max))}fi.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Ft.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Ft));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ft.fromBufferAttribute(o,h),l&&(As.fromBufferAttribute(e,h),Ft.add(As)),n=Math.max(n,i.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new A,l[E]=new A;let h=new A,c=new A,u=new A,d=new Q,p=new Q,m=new Q,g=new A,f=new A;function v(E,P,O){h.fromBufferAttribute(i,E),c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,O),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,P),m.fromBufferAttribute(r,O),c.sub(h),u.sub(h),p.sub(d),m.sub(d);let k=1/(p.x*m.y-m.x*p.y);isFinite(k)&&(g.copy(c).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(k),f.copy(u).multiplyScalar(p.x).addScaledVector(c,-m.x).multiplyScalar(k),o[E].add(g),o[P].add(g),o[O].add(g),l[E].add(f),l[P].add(f),l[O].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,P=y.length;E<P;++E){let O=y[E],k=O.start;for(let D=k,G=k+O.count;D<G;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new A,_=new A,S=new A,b=new A;function I(E){S.fromBufferAttribute(n,E),b.copy(S);let P=o[E];x.copy(P),x.sub(S.multiplyScalar(S.dot(P))).normalize(),_.crossVectors(b,P);let O=_.dot(l[E])<0?-1:1;a.setXYZW(E,x.x,x.y,x.z,O)}for(let E=0,P=y.length;E<P;++E){let O=y[E],k=O.start;for(let D=k,G=k+O.count;D<G;D+=3)I(e.getX(D+0)),I(e.getX(D+1)),I(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new et(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new A,r=new A,a=new A,o=new A,l=new A,h=new A,c=new A,u=new A;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),g=e.getX(d+1),f=e.getX(d+2);n.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,f),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),h.fromBufferAttribute(i,f),o.add(c),l.add(c),h.add(c),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(f,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,m=0;for(let g=0,f=l.length;g<f;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*c;for(let v=0;v<c;v++)d[m++]=h[p++]}return new et(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let d=e(h[c],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(e.data))}c.length>0&&(n[l]=c,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mu=new Ue,$n=new is,Na=new Ei,fu=new A,Ua=new A,Fa=new A,Oa=new A,nh=new A,za=new A,gu=new A,Ba=new A,xe=class extends Lt{constructor(e=new tt,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){za.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],u=r[l];c!==0&&(nh.fromBufferAttribute(u,e),a?za.addScaledVector(nh,c):za.addScaledVector(nh.sub(t),c))}t.add(za)}return t}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(r),$n.copy(e.ray).recast(e.near),Na.containsPoint($n.origin)===!1&&($n.intersectSphere(Na,fu)===null||$n.origin.distanceToSquared(fu)>(e.far-e.near)**2))return;mu.copy(r).invert(),$n.copy(e.ray).applyMatrix4(mu),i.boundingBox!==null&&$n.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,$n)}}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let f=d[m],v=a[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)n=ka(this,v,e,i,h,c,u,o.getX(y),o.getX(y+1),o.getX(y+2)),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);m<g;m+=3)n=ka(this,a,e,i,h,c,u,o.getX(m),o.getX(m+1),o.getX(m+2)),n&&(n.faceIndex=Math.floor(m/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let f=d[m],v=a[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)n=ka(this,v,e,i,h,c,u,y,y+1,y+2),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);m<g;m+=3)n=ka(this,a,e,i,h,c,u,m,m+1,m+2),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}};function ka(s,e,t,i,n,r,a,o,l,h){s.getVertexPosition(o,Ua),s.getVertexPosition(l,Fa),s.getVertexPosition(h,Oa);let c=(function(u,d,p,m,g,f,v,y){let x;if(x=d.side===1?m.intersectTriangle(v,f,g,!0,y):m.intersectTriangle(g,f,v,d.side===0,y),x===null)return null;Ba.copy(y),Ba.applyMatrix4(u.matrixWorld);let _=p.ray.origin.distanceTo(Ba);return _<p.near||_>p.far?null:{distance:_,point:Ba.clone(),object:u}})(s,e,t,i,Ua,Fa,Oa,gu);if(c){let u=new A;mn.getBarycoord(gu,Ua,Fa,Oa,u),n&&(c.uv=mn.getInterpolatedAttribute(n,o,l,h,u,new Q)),r&&(c.uv1=mn.getInterpolatedAttribute(r,o,l,h,u,new Q)),a&&(c.normal=mn.getInterpolatedAttribute(a,o,l,h,u,new A),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new A,materialIndex:0};mn.getNormal(Ua,Fa,Oa,d.normal),c.face=d,c.barycoord=u}return c}var vi=class s extends tt{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],d=0,p=0;function m(g,f,v,y,x,_,S,b,I,E,P){let O=_/I,k=S/E,D=_/2,G=S/2,B=b/2,X=I+1,j=E+1,ee=0,J=0,pe=new A;for(let ge=0;ge<j;ge++){let me=ge*k-G;for(let Me=0;Me<X;Me++){let te=Me*O-D;pe[g]=te*y,pe[f]=me*x,pe[v]=B,h.push(pe.x,pe.y,pe.z),pe[g]=0,pe[f]=0,pe[v]=b>0?1:-1,c.push(pe.x,pe.y,pe.z),u.push(Me/I),u.push(1-ge/E),ee+=1}}for(let ge=0;ge<E;ge++)for(let me=0;me<I;me++){let Me=d+me+X*ge,te=d+me+X*(ge+1),oe=d+(me+1)+X*(ge+1),ne=d+(me+1)+X*ge;l.push(Me,te,ne),l.push(te,oe,ne),J+=6}o.addGroup(p,J,P),p+=J,d+=ee}m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,r,4),m("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hs(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Kt(s){let e={};for(let t=0;t<s.length;t++){let i=hs(s[t]);for(let n in i)e[n]=i[n]}return e}function cc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Sd={clone:hs,merge:Kt},ht=class extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Os=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=new A,vu=new Q,yu=new Q,zt=class extends Os{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ns*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ps*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ns*Math.atan(Math.tan(.5*Ps*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,vu,yu),t.subVectors(yu,vu)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ps*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rs=-90,so=class extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new zt(Rs,1,e,t);n.layers=this.layers,this.add(n);let r=new zt(Rs,1,e,t);r.layers=this.layers,this.add(r);let a=new zt(Rs,1,e,t);a.layers=this.layers,this.add(a);let o=new zt(Rs,1,e,t);o.layers=this.layers,this.add(o);let l=new zt(Rs,1,e,t);l.layers=this.layers,this.add(l);let h=new zt(Rs,1,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===gn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Sr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,h),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,c),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Cr=class extends ii{constructor(e=[],t=301,i,n,r,a,o,l,h,c){super(e,t,i,n,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ro=class extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Cr(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new vi(5,5,5),r=new ht({name:"CubemapFromEquirect",uniforms:hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let a=new xe(n,r),o=t.minFilter;return t.minFilter===hi&&(t.minFilter=Ht),new so(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},nt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cm={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,i),v=this._getHandJoint(h,g);f!==null&&(v.matrix.fromArray(f.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=f.radius),v.visible=f!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,m=.005;h.inputState.pinching&&d>p+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=p-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ir=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new he(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zn=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var cg=new A;var ug=new A,dg=new A,pg=new A,mg=new Q,fg=new Q,gg=new Ue,vg=new A,yg=new A,xg=new A,_g=new Q,Mg=new Q,bg=new Q;var Sg=new A,wg=new A;var Eg=new A,Tg=new ft,Ag=new ft,Rg=new A,Cg=new Ue,Ig=new A,Pg=new Ei,Lg=new Ue,Dg=new is;var Ui=class extends ii{constructor(e=null,t=1,i=1,n,r,a,o,l,h=1003,c=1003,u,d){super(null,a,o,l,h,c,n,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ng=new Ue,Ug=new Ue;var ni=class extends et{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cs=new Ue,xu=new Ue,Ha=[],_u=new wi,Im=new Ue,fr=new xe,gr=new Ei,yn=class extends xe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ni(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Im)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cs),_u.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(_u)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cs),gr.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[r+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(i),e.ray.intersectsSphere(gr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Cs),xu.multiplyMatrices(i,Cs),fr.matrixWorld=xu,fr.raycast(e,Ha);for(let a=0,o=Ha.length;a<o;a++){let l=Ha[a];l.instanceId=r,l.object=this,t.push(l)}Ha.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ni(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(n*this.count),n,this.count,Zo,zi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sh=new A,Pm=new A,Lm=new ke,qi=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=sh.subVectors(i,t).cross(Pm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(sh),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Lm.getNormalMatrix(e),n=this.coplanarPoint(sh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qn=new Ei,Dm=new Q(.5,.5),Ga=new A,Bn=class{constructor(e=new qi,t=new qi,i=new qi,n=new qi,r=new qi,a=new qi){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let n=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],u=r[5],d=r[6],p=r[7],m=r[8],g=r[9],f=r[10],v=r[11],y=r[12],x=r[13],_=r[14],S=r[15];if(n[0].setComponents(h-a,p-c,v-m,S-y).normalize(),n[1].setComponents(h+a,p+c,v+m,S+y).normalize(),n[2].setComponents(h+o,p+u,v+g,S+x).normalize(),n[3].setComponents(h-o,p-u,v-g,S-x).normalize(),i)n[4].setComponents(l,d,f,_).normalize(),n[5].setComponents(h-l,p-d,v-f,S-_).normalize();else if(n[4].setComponents(h-l,p-d,v-f,S-_).normalize(),t===gn)n[5].setComponents(h+l,p+d,v+f,S+_).normalize();else{if(t!==Sr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(l,d,f,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){Qn.center.set(0,0,0);let t=Dm.distanceTo(e.center);return Qn.radius=.7071067811865476+t,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Ga.x=n.normal.x>0?e.max.x:e.min.x,Ga.y=n.normal.y>0?e.max.y:e.min.y,Ga.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xi=new Ue,ji=new Bn,ao=class s{constructor(){this.coordinateSystem=gn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Xi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),ji.setFromProjectionMatrix(Xi,n.coordinateSystem,n.reversedDepth),ji.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Xi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),ji.setFromProjectionMatrix(Xi,n.coordinateSystem,n.reversedDepth),ji.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Xi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),ji.setFromProjectionMatrix(Xi,n.coordinateSystem,n.reversedDepth),ji.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Xi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),ji.setFromProjectionMatrix(Xi,n.coordinateSystem,n.reversedDepth),ji.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Xi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),ji.setFromProjectionMatrix(Xi,n.coordinateSystem,n.reversedDepth),ji.containsPoint(e))return!0}return!1}clone(){return new s}};var gh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},Fg=new Ue,Og=new he(1,1,1),zg=new Bn,Bg=new ao,kg=new wi,Hg=new Ei,Gg=new A,Vg=new A,Wg=new A,Xg=new gh,jg=new xe;var qg=new A,Yg=new A,Zg=new Ue,Kg=new is,Jg=new Ei,$g=new A,Qg=new A;var ev=new A,tv=new A;var oo=class extends Ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mu=new Ue,vh=new is,Va=new Ei,Wa=new A,Pr=class extends Lt{constructor(e=new tt,t=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(n),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;Mu.copy(n).invert(),vh.copy(e.ray).applyMatrix4(Mu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,c=i.attributes.position;if(h!==null)for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++){let p=h.getX(u);Wa.fromBufferAttribute(c,p),bu(Wa,p,l,n,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++)Wa.fromBufferAttribute(c,u),bu(Wa,u,l,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function bu(s,e,t,i,n,r,a){let o=vh.distanceSqToPoint(s);if(o<t){let l=new A;vh.closestPointToPoint(s,l),l.applyMatrix4(i);let h=n.ray.origin.distanceTo(l);if(h<n.near||h>n.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Lr=class extends ii{constructor(e,t,i,n,r,a,o,l,h){super(e,t,i,n,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dr=class extends ii{constructor(e,t,i=1014,n,r,a,o=1003,l=1003,h,c=1026,u=1){if(c!==Qr&&c!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},n,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Nr=class extends ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lo=class s extends tt{constructor(e=1,t=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],h=[],c=t/2,u=Math.PI/2*e,d=t,p=2*u+d,m=2*i+r,g=n+1,f=new A,v=new A;for(let y=0;y<=m;y++){let x=0,_=0,S=0,b=0;if(y<=i){let P=y/i,O=P*Math.PI/2;_=-c-e*Math.cos(O),S=e*Math.sin(O),b=-e*Math.cos(O),x=P*u}else if(y<=i+r){let P=(y-i)/r;_=P*t-c,S=e,b=0,x=u+P*d}else{let P=(y-i-r)/i,O=P*Math.PI/2;_=c+e*Math.sin(O),S=e*Math.cos(O),b=e*Math.sin(O),x=u+d+P*u}let I=Math.max(0,Math.min(1,x/p)),E=0;y===0?E=.5/n:y===m&&(E=-.5/n);for(let P=0;P<=n;P++){let O=P/n,k=O*Math.PI*2,D=Math.sin(k),G=Math.cos(k);v.x=-S*G,v.y=_,v.z=S*D,o.push(v.x,v.y,v.z),f.set(-S*G,b,S*D),f.normalize(),l.push(f.x,f.y,f.z),h.push(O+E,I)}if(y>0){let P=(y-1)*g;for(let O=0;O<n;O++){let k=P+O,D=P+O+1,G=y*g+O,B=y*g+O+1;a.push(k,D,G),a.push(D,B,G)}}}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Bs=class s extends tt{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],l=[],h=new A,c=new Q;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;h.x=e*Math.cos(p),h.y=e*Math.sin(p),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[d]/e+1)/2,c.y=(a[d+1]/e+1)/2,l.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qe=class s extends tt{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),r=Math.floor(r);let c=[],u=[],d=[],p=[],m=0,g=[],f=i/2,v=0;function y(x){let _=m,S=new Q,b=new A,I=0,E=x===!0?e:t,P=x===!0?1:-1;for(let k=1;k<=n;k++)u.push(0,f*P,0),d.push(0,P,0),p.push(.5,.5),m++;let O=m;for(let k=0;k<=n;k++){let D=k/n*l+o,G=Math.cos(D),B=Math.sin(D);b.x=E*B,b.y=f*P,b.z=E*G,u.push(b.x,b.y,b.z),d.push(0,P,0),S.x=.5*G+.5,S.y=.5*B*P+.5,p.push(S.x,S.y),m++}for(let k=0;k<n;k++){let D=_+k,G=O+k;x===!0?c.push(G,G+1,D):c.push(G+1,G,D),I+=3}h.addGroup(v,I,x===!0?1:2),v+=I}(function(){let x=new A,_=new A,S=0,b=(t-e)/i;for(let I=0;I<=r;I++){let E=[],P=I/r,O=P*(t-e)+e;for(let k=0;k<=n;k++){let D=k/n,G=D*l+o,B=Math.sin(G),X=Math.cos(G);_.x=O*B,_.y=-P*i+f,_.z=O*X,u.push(_.x,_.y,_.z),x.set(B,b,X).normalize(),d.push(x.x,x.y,x.z),p.push(D,1-P),E.push(m++)}g.push(E)}for(let I=0;I<n;I++)for(let E=0;E<r;E++){let P=g[E][I],O=g[E+1][I],k=g[E+1][I+1],D=g[E][I+1];(e>0||E!==0)&&(c.push(P,O,D),S+=3),(t>0||E!==r-1)&&(c.push(O,k,D),S+=3)}h.addGroup(v,S,0),v+=S})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ji=class s extends qe{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kn=class s extends tt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];function o(p,m,g,f){let v=f+1,y=[];for(let x=0;x<=v;x++){y[x]=[];let _=p.clone().lerp(g,x/v),S=m.clone().lerp(g,x/v),b=v-x;for(let I=0;I<=b;I++)y[x][I]=I===0&&x===v?_:_.clone().lerp(S,I/b)}for(let x=0;x<v;x++)for(let _=0;_<2*(v-x)-1;_++){let S=Math.floor(_/2);_%2==0?(l(y[x][S+1]),l(y[x+1][S]),l(y[x][S])):(l(y[x][S+1]),l(y[x+1][S+1]),l(y[x+1][S]))}}function l(p){r.push(p.x,p.y,p.z)}function h(p,m){let g=3*p;m.x=e[g+0],m.y=e[g+1],m.z=e[g+2]}function c(p,m,g,f){f<0&&p.x===1&&(a[m]=p.x-1),g.x===0&&g.z===0&&(a[m]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let m=new A,g=new A,f=new A;for(let v=0;v<t.length;v+=3)h(t[v+0],m),h(t[v+1],g),h(t[v+2],f),o(m,g,f,p)})(n),(function(p){let m=new A;for(let g=0;g<r.length;g+=3)m.x=r[g+0],m.y=r[g+1],m.z=r[g+2],m.normalize().multiplyScalar(p),r[g+0]=m.x,r[g+1]=m.y,r[g+2]=m.z})(i),(function(){let p=new A;for(let m=0;m<r.length;m+=3){p.x=r[m+0],p.y=r[m+1],p.z=r[m+2];let g=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(g,1-f)}(function(){let m=new A,g=new A,f=new A,v=new A,y=new Q,x=new Q,_=new Q;for(let S=0,b=0;S<r.length;S+=9,b+=6){m.set(r[S+0],r[S+1],r[S+2]),g.set(r[S+3],r[S+4],r[S+5]),f.set(r[S+6],r[S+7],r[S+8]),y.set(a[b+0],a[b+1]),x.set(a[b+2],a[b+3]),_.set(a[b+4],a[b+5]),v.copy(m).add(g).add(f).divideScalar(3);let I=u(v);c(y,b+0,m,I),c(x,b+2,g,I),c(_,b+4,f,I)}})(),(function(){for(let m=0;m<a.length;m+=6){let g=a[m+0],f=a[m+2],v=a[m+4],y=Math.max(g,f,v),x=Math.min(g,f,v);y>.9&&x<.1&&(g<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),v<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},ho=class s extends kn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Xa=new A,ja=new A,rh=new A,qa=new mn,co=class extends tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),r=Math.cos(Ps*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],c=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){a?(h[0]=a.getX(m),h[1]=a.getX(m+1),h[2]=a.getX(m+2)):(h[0]=m,h[1]=m+1,h[2]=m+2);let{a:g,b:f,c:v}=qa;if(g.fromBufferAttribute(o,h[0]),f.fromBufferAttribute(o,h[1]),v.fromBufferAttribute(o,h[2]),qa.getNormal(rh),u[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[1]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,u[2]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let x=(y+1)%3,_=u[y],S=u[x],b=qa[c[y]],I=qa[c[x]],E=`${_}_${S}`,P=`${S}_${_}`;P in d&&d[P]?(rh.dot(d[P].normal)<=r&&(p.push(b.x,b.y,b.z),p.push(I.x,I.y,I.z)),d[P]=null):E in d||(d[E]={index0:h[y],index1:h[x],normal:rh.clone()})}}for(let m in d)if(d[m]){let{index0:g,index1:f}=d[m];Xa.fromBufferAttribute(o,g),ja.fromBufferAttribute(o,f),p.push(Xa.x,Xa.y,Xa.z),p.push(ja.x,ja.y,ja.z)}this.setAttribute("position",new Re(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,r=i.length,a;a=t||e*i[r-1];let o,l=0,h=r-1;for(;l<=h;)if(n=Math.floor(l+(h-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){h=n;break}h=n-1}if(n=h,i[n]===a)return n/(r-1);let c=i[n];return(n+(a-c)/(i[n+1]-c))/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=t||(a.isVector2?new Q:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new A,n=[],r=[],a=[],o=new A,l=new Ue;for(let p=0;p<=e;p++){let m=p/e;n[p]=this.getTangentAt(m,new A)}r[0]=new A,a[0]=new A;let h=Number.MAX_VALUE,c=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(je(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(n[p],r[p])}if(t===!0){let p=Math.acos(je(r[0].dot(r[e]),-1,1));p/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(n[m],p*m)),a[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ks=class extends si{constructor(e=0,t=0,i=1,n=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Q){let i=t,n=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(r=a?0:n),this.aClockwise!==!0||a||(r===n?r=-n:r-=n);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=h-this.aY;l=d*c-p*u+this.aX,h=d*u+p*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uo=class extends ks{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uc(){let s=0,e=0,t=0,i=0;function n(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){n(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let d=(a-r)/h-(o-r)/(h+c)+(o-a)/c,p=(o-a)/c-(l-a)/(c+u)+(l-o)/u;d*=c,p*=c,n(a,o,d,p)},calc:function(r){let a=r*r;return s+e*r+t*a+i*(a*r)}}}var Ya=new A,ah=new uc,oh=new uc,lh=new uc,po=class extends si{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new A){let i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e,o,l,h=Math.floor(a),c=a-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/r)+1)*r:c===0&&h===r-1&&(h=r-2,c=1),this.closed||h>0?o=n[(h-1)%r]:(Ya.subVectors(n[0],n[1]).add(n[0]),o=Ya);let u=n[h%r],d=n[(h+1)%r];if(this.closed||h+2<r?l=n[(h+2)%r]:(Ya.subVectors(n[r-1],n[r-2]).add(n[r-1]),l=Ya),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),m<1e-4&&(m=g),f<1e-4&&(f=g),ah.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,g,f),oh.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,g,f),lh.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,g,f)}else this.curveType==="catmullrom"&&(ah.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),oh.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),lh.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(ah.calc(c),oh.calc(c),lh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new A().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Su(s,e,t,i,n){let r=.5*(i-e),a=.5*(n-t),o=s*s;return(2*t-2*i+r+a)*(s*o)+(-3*t+3*i-2*r-a)*o+r*s+t}function xr(s,e,t,i){return(function(n,r){let a=1-n;return a*a*r})(s,e)+(function(n,r){return 2*(1-n)*n*r})(s,t)+(function(n,r){return n*n*r})(s,i)}function _r(s,e,t,i,n){return(function(r,a){let o=1-r;return o*o*o*a})(s,e)+(function(r,a){let o=1-r;return 3*o*o*r*a})(s,t)+(function(r,a){return 3*(1-r)*r*r*a})(s,i)+(function(r,a){return r*r*r*a})(s,n)}var Ur=class extends si{constructor(e=new Q,t=new Q,i=new Q,n=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new Q){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(_r(e,n.x,r.x,a.x,o.x),_r(e,n.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mo=class extends si{constructor(e=new A,t=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new A){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(_r(e,n.x,r.x,a.x,o.x),_r(e,n.y,r.y,a.y,o.y),_r(e,n.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fr=class extends si{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends si{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Or=class extends si{constructor(e=new Q,t=new Q,i=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Q){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(xr(e,n.x,r.x,a.x),xr(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends si{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(xr(e,n.x,r.x,a.x),xr(e,n.y,r.y,a.y),xr(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ns=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){let i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],h=n[a],c=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Su(o,l.x,h.x,c.x,u.x),Su(o,l.y,h.y,c.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new Q().fromArray(n))}return this}},go=Object.freeze({__proto__:null,ArcCurve:uo,CatmullRomCurve3:po,CubicBezierCurve:Ur,CubicBezierCurve3:mo,EllipseCurve:ks,LineCurve:Fr,LineCurve3:fo,QuadraticBezierCurve:Or,QuadraticBezierCurve3:zr,SplineCurve:ns}),vo=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new go[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new go[n.type]().fromJSON(n))}return this}},xn=class extends vo{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Fr(this.currentPoint.clone(),new Q(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let r=new Or(this.currentPoint.clone(),new Q(e,t),new Q(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,r,a){let o=new Ur(this.currentPoint.clone(),new Q(e,t),new Q(i,n),new Q(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ns(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,r,a),this}absarc(e,t,i,n,r,a){return this.absellipse(e,t,i,i,n,r,a),this}ellipse(e,t,i,n,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,n,r,a,o,l),this}absellipse(e,t,i,n,r,a,o,l){let h=new ks(e,t,i,n,r,a,o,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yi=class extends xn{constructor(e){super(e),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new xn().fromJSON(n))}return this}};function Nm(s,e,t=2){let i=e&&e.length,n=i?e[0]*t:s.length,r=wu(s,0,n,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(i&&(r=(function(c,u,d,p){let m=[];for(let g=0,f=u.length;g<f;g++){let v=wu(c,u[g]*p,g<f-1?u[g+1]*p:c.length,p,!1);v===v.next&&(v.steiner=!0),m.push(Gm(v))}m.sort(Bm);for(let g=0;g<m.length;g++)d=km(m[g],d);return d})(s,e,r,t)),s.length>80*t){o=1/0,l=1/0;let c=-1/0,u=-1/0;for(let d=t;d<n;d+=t){let p=s[d],m=s[d+1];p<o&&(o=p),m<l&&(l=m),p>c&&(c=p),m>u&&(u=m)}h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return Br(r,a,t,o,l,h,0),a}function wu(s,e,t,i,n){let r;if(n===(function(a,o,l,h){let c=0;for(let u=o,d=l-h;u<l;u+=h)c+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return c})(s,e,t,i)>0)for(let a=e;a<t;a+=i)r=Eu(a/i|0,s[a],s[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Eu(a/i|0,s[a],s[a+1],r);return r&&Hs(r,r.next)&&(Hr(r),r=r.next),r}function ss(s,e){if(!s)return s;e||(e=s);let t,i=s;do if(t=!1,i.steiner||!Hs(i,i.next)&&bt(i.prev,i,i.next)!==0)i=i.next;else{if(Hr(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Br(s,e,t,i,n,r,a){if(!s)return;!a&&r&&(function(l,h,c,u){let d=l;do d.z===0&&(d.z=yh(d.x,d.y,h,c,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let m,g=1;do{let f,v=p;p=null;let y=null;for(m=0;v;){m++;let x=v,_=0;for(let b=0;b<g&&(_++,x=x.nextZ,x);b++);let S=g;for(;_>0||S>0&&x;)_!==0&&(S===0||!x||v.z<=x.z)?(f=v,v=v.nextZ,_--):(f=x,x=x.nextZ,S--),y?y.nextZ=f:p=f,f.prevZ=y,y=f;v=x}y.nextZ=null,g*=2}while(m>1)})(d)})(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,h=s.next;if(r?Fm(s,i,n,r):Um(s))e.push(l.i,s.i,h.i),Hr(s),s=h.next,o=h.next;else if((s=h)===o){a?a===1?Br(s=Om(ss(s),e),e,t,i,n,r,2):a===2&&zm(s,e,t,i,n,r):Br(ss(s),e,t,i,n,r,1);break}}}function Um(s){let e=s.prev,t=s,i=s.next;if(bt(e,t,i)>=0)return!1;let n=e.x,r=t.x,a=i.x,o=e.y,l=t.y,h=i.y,c=Math.min(n,r,a),u=Math.min(o,l,h),d=Math.max(n,r,a),p=Math.max(o,l,h),m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=d&&m.y>=u&&m.y<=p&&vr(n,o,r,l,a,h,m.x,m.y)&&bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fm(s,e,t,i){let n=s.prev,r=s,a=s.next;if(bt(n,r,a)>=0)return!1;let o=n.x,l=r.x,h=a.x,c=n.y,u=r.y,d=a.y,p=Math.min(o,l,h),m=Math.min(c,u,d),g=Math.max(o,l,h),f=Math.max(c,u,d),v=yh(p,m,e,t,i),y=yh(g,f,e,t,i),x=s.prevZ,_=s.nextZ;for(;x&&x.z>=v&&_&&_.z<=y;){if(x.x>=p&&x.x<=g&&x.y>=m&&x.y<=f&&x!==n&&x!==a&&vr(o,c,l,u,h,d,x.x,x.y)&&bt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=g&&_.y>=m&&_.y<=f&&_!==n&&_!==a&&vr(o,c,l,u,h,d,_.x,_.y)&&bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=v;){if(x.x>=p&&x.x<=g&&x.y>=m&&x.y<=f&&x!==n&&x!==a&&vr(o,c,l,u,h,d,x.x,x.y)&&bt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=g&&_.y>=m&&_.y<=f&&_!==n&&_!==a&&vr(o,c,l,u,h,d,_.x,_.y)&&bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Om(s,e){let t=s;do{let i=t.prev,n=t.next.next;!Hs(i,n)&&Ed(i,t,t.next,n)&&kr(i,n)&&kr(n,i)&&(e.push(i.i,t.i,n.i),Hr(t),Hr(t.next),t=s=n),t=t.next}while(t!==s);return ss(t)}function zm(s,e,t,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vm(a,o)){let l=Td(a,o);return a=ss(a,a.next),l=ss(l,l.next),Br(a,e,t,i,n,r,0),void Br(l,e,t,i,n,r,0)}o=o.next}a=a.next}while(a!==s)}function Bm(s,e){let t=s.x-e.x;return t===0&&(t=s.y-e.y,t===0)&&(t=(s.next.y-s.y)/(s.next.x-s.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function km(s,e){let t=(function(n,r){let a=r,o=n.x,l=n.y,h,c=-1/0;if(Hs(n,a))return a;do{if(Hs(n,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let g=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(g<=o&&g>c&&(c=g,h=a.x<a.next.x?a:a.next,g===o))return h}a=a.next}while(a!==r);if(!h)return null;let u=h,d=h.x,p=h.y,m=1/0;a=h;do{if(o>=a.x&&a.x>=d&&o!==a.x&&wd(l<p?o:c,l,d,p,l<p?c:o,l,a.x,a.y)){let g=Math.abs(l-a.y)/(o-a.x);kr(a,n)&&(g<m||g===m&&(a.x>h.x||a.x===h.x&&Hm(h,a)))&&(h=a,m=g)}a=a.next}while(a!==u);return h})(s,e);if(!t)return e;let i=Td(t,s);return ss(i,i.next),ss(t,t.next)}function Hm(s,e){return bt(s.prev,s,e.prev)<0&&bt(e.next,s,s.next)<0}function yh(s,e,t,i,n){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*n|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Gm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function wd(s,e,t,i,n,r,a,o){return(n-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(n-a)*(i-o)}function vr(s,e,t,i,n,r,a,o){return!(s===a&&e===o)&&wd(s,e,t,i,n,r,a,o)}function Vm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Ed(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(s,e)&&(kr(s,e)&&kr(e,s)&&(function(t,i){let n=t,r=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==t);return r})(s,e)&&(bt(s.prev,s,e.prev)||bt(s,e.prev,e))||Hs(s,e)&&bt(s.prev,s,s.next)>0&&bt(e.prev,e,e.next)>0)}function bt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Hs(s,e){return s.x===e.x&&s.y===e.y}function Ed(s,e,t,i){let n=Ka(bt(s,e,t)),r=Ka(bt(s,e,i)),a=Ka(bt(t,i,s)),o=Ka(bt(t,i,e));return n!==r&&a!==o||!(n!==0||!Za(s,t,e))||!(r!==0||!Za(s,i,e))||!(a!==0||!Za(t,s,i))||!(o!==0||!Za(t,e,i))}function Za(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ka(s){return s>0?1:s<0?-1:0}function kr(s,e){return bt(s.prev,s,s.next)<0?bt(s,e,s.next)>=0&&bt(s,s.prev,e)>=0:bt(s,e,s.prev)<0||bt(s,s.next,e)<0}function Td(s,e){let t=xh(s.i,s.x,s.y),i=xh(e.i,e.x,e.y),n=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Eu(s,e,t,i){let n=xh(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Hr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function xh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var _h=class{static triangulate(e,t,i=2){return Nm(e,t,i)}},Yi=class s{static area(e){let t=e.length,i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return .5*i}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],n=[],r=[];Tu(e),Au(i,e);let a=e.length;t.forEach(Tu);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,Au(i,t[l]);let o=_h.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Tu(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Au(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Fi=class s extends tt{constructor(e=new yi([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Wm,x,_,S,b,I,E=!1;v&&(x=v.getSpacedPoints(c),E=!0,d=!1,_=v.computeFrenetFrames(c,!1),S=new A,b=new A,I=new A),d||(f=0,p=0,m=0,g=0);let P=o.extractPoints(h),O=P.shape,k=P.holes;if(!Yi.isClockWise(O)){O=O.reverse();for(let N=0,M=k.length;N<M;N++){let C=k[N];Yi.isClockWise(C)&&(k[N]=C.reverse())}}function D(N){let M=10000000000000001e-36,C=N[0];for(let F=1;F<=N.length;F++){let L=F%N.length,Y=N[L],H=Y.x-C.x,V=Y.y-C.y,se=H*H+V*V,ue=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(C.x),Math.abs(C.y));se<=M*ue*ue?(N.splice(L,1),F--):C=Y}}D(O),k.forEach(D);let G=k.length,B=O;for(let N=0;N<G;N++){let M=k[N];O=O.concat(M)}function X(N,M,C){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(M,C)}let j=O.length;function ee(N,M,C){let F,L,Y,H=N.x-M.x,V=N.y-M.y,se=C.x-N.x,ue=C.y-N.y,re=H*H+V*V,ye=H*ue-V*se;if(Math.abs(ye)>Number.EPSILON){let Ee=Math.sqrt(re),Ie=Math.sqrt(se*se+ue*ue),Ke=M.x-V/Ee,st=M.y+H/Ee,rt=((C.x-ue/Ie-Ke)*ue-(C.y+se/Ie-st)*se)/(H*ue-V*se);F=Ke+H*rt-N.x,L=st+V*rt-N.y;let fe=F*F+L*L;if(fe<=2)return new Q(F,L);Y=Math.sqrt(fe/2)}else{let Ee=!1;H>Number.EPSILON?se>Number.EPSILON&&(Ee=!0):H<-Number.EPSILON?se<-Number.EPSILON&&(Ee=!0):Math.sign(V)===Math.sign(ue)&&(Ee=!0),Ee?(F=-V,L=H,Y=Math.sqrt(re)):(F=H,L=V,Y=Math.sqrt(re/2))}return new Q(F/Y,L/Y)}let J=[];for(let N=0,M=B.length,C=M-1,F=N+1;N<M;N++,C++,F++)C===M&&(C=0),F===M&&(F=0),J[N]=ee(B[N],B[C],B[F]);let pe=[],ge,me,Me=J.concat();for(let N=0,M=G;N<M;N++){let C=k[N];ge=[];for(let F=0,L=C.length,Y=L-1,H=F+1;F<L;F++,Y++,H++)Y===L&&(Y=0),H===L&&(H=0),ge[F]=ee(C[F],C[Y],C[H]);pe.push(ge),Me=Me.concat(ge)}if(f===0)me=Yi.triangulateShape(B,k);else{let N=[],M=[];for(let C=0;C<f;C++){let F=C/f,L=p*Math.cos(F*Math.PI/2),Y=m*Math.sin(F*Math.PI/2)+g;for(let H=0,V=B.length;H<V;H++){let se=X(B[H],J[H],Y);we(se.x,se.y,-L),F===0&&N.push(se)}for(let H=0,V=G;H<V;H++){let se=k[H];ge=pe[H];let ue=[];for(let re=0,ye=se.length;re<ye;re++){let Ee=X(se[re],ge[re],Y);we(Ee.x,Ee.y,-L),F===0&&ue.push(Ee)}F===0&&M.push(ue)}}me=Yi.triangulateShape(N,M)}let te=me.length,oe=m+g;for(let N=0;N<j;N++){let M=d?X(O[N],Me[N],oe):O[N];E?(b.copy(_.normals[0]).multiplyScalar(M.x),S.copy(_.binormals[0]).multiplyScalar(M.y),I.copy(x[0]).add(b).add(S),we(I.x,I.y,I.z)):we(M.x,M.y,0)}for(let N=1;N<=c;N++)for(let M=0;M<j;M++){let C=d?X(O[M],Me[M],oe):O[M];E?(b.copy(_.normals[N]).multiplyScalar(C.x),S.copy(_.binormals[N]).multiplyScalar(C.y),I.copy(x[N]).add(b).add(S),we(I.x,I.y,I.z)):we(C.x,C.y,u/c*N)}for(let N=f-1;N>=0;N--){let M=N/f,C=p*Math.cos(M*Math.PI/2),F=m*Math.sin(M*Math.PI/2)+g;for(let L=0,Y=B.length;L<Y;L++){let H=X(B[L],J[L],F);we(H.x,H.y,u+C)}for(let L=0,Y=k.length;L<Y;L++){let H=k[L];ge=pe[L];for(let V=0,se=H.length;V<se;V++){let ue=X(H[V],ge[V],F);E?we(ue.x,ue.y+x[c-1].y,x[c-1].x+C):we(ue.x,ue.y,u+C)}}}function ne(N,M){let C=N.length;for(;--C>=0;){let F=C,L=C-1;L<0&&(L=N.length-1);for(let Y=0,H=c+2*f;Y<H;Y++){let V=j*Y,se=j*(Y+1);T(M+F+V,M+L+V,M+L+se,M+F+se)}}}function we(N,M,C){l.push(N),l.push(M),l.push(C)}function Ge(N,M,C){w(N),w(M),w(C);let F=n.length/3,L=y.generateTopUV(i,n,F-3,F-2,F-1);z(L[0]),z(L[1]),z(L[2])}function T(N,M,C,F){w(N),w(M),w(F),w(M),w(C),w(F);let L=n.length/3,Y=y.generateSideWallUV(i,n,L-6,L-3,L-2,L-1);z(Y[0]),z(Y[1]),z(Y[3]),z(Y[1]),z(Y[2]),z(Y[3])}function w(N){n.push(l[3*N+0]),n.push(l[3*N+1]),n.push(l[3*N+2])}function z(N){r.push(N.x),r.push(N.y)}(function(){let N=n.length/3;if(d){let M=0,C=j*M;for(let F=0;F<te;F++){let L=me[F];Ge(L[2]+C,L[1]+C,L[0]+C)}M=c+2*f,C=j*M;for(let F=0;F<te;F++){let L=me[F];Ge(L[0]+C,L[1]+C,L[2]+C)}}else{for(let M=0;M<te;M++){let C=me[M];Ge(C[2],C[1],C[0])}for(let M=0;M<te;M++){let C=me[M];Ge(C[0]+j*c,C[1]+j*c,C[2]+j*c)}}i.addGroup(N,n.length/3-N,0)})(),(function(){let N=n.length/3,M=0;ne(B,M),M+=B.length;for(let C=0,F=k.length;C<F;C++){let L=k[C];ne(L,M),M+=L.length}i.addGroup(N,n.length/3-N,1)})()}this.setAttribute("position",new Re(n,3)),this.setAttribute("uv",new Re(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new go[n.type]().fromJSON(n)),new s(i,e.options)}},Wm={generateTopUV:function(s,e,t,i,n){let r=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],h=e[3*n],c=e[3*n+1];return[new Q(r,a),new Q(o,l),new Q(h,c)]},generateSideWallUV:function(s,e,t,i,n,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],h=e[3*i],c=e[3*i+1],u=e[3*i+2],d=e[3*n],p=e[3*n+1],m=e[3*n+2],g=e[3*r],f=e[3*r+1],v=e[3*r+2];return Math.abs(o-c)<Math.abs(a-h)?[new Q(a,1-l),new Q(h,1-u),new Q(d,1-m),new Q(g,1-v)]:[new Q(o,1-l),new Q(c,1-u),new Q(p,1-m),new Q(f,1-v)]}},$i=class s extends kn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Hn=class s extends tt{constructor(e=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=je(n,0,2*Math.PI);let r=[],a=[],o=[],l=[],h=[],c=1/t,u=new A,d=new Q,p=new A,m=new A,g=new A,f=0,v=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,p.x=1*v,p.y=-f,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:f=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,p.x=1*v,p.y=-f,p.z=0*v,m.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(m)}for(let y=0;y<=t;y++){let x=i+y*c*n,_=Math.sin(x),S=Math.cos(x);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*_,u.y=e[b].y,u.z=e[b].x*S,a.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),o.push(d.x,d.y);let I=l[3*b+0]*_,E=l[3*b+1],P=l[3*b+0]*S;h.push(I,E,P)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let _=x+y*e.length,S=_,b=_+e.length,I=_+e.length+1,E=_+1;r.push(S,b,E),r.push(I,E,b)}this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("uv",new Re(o,2)),this.setAttribute("normal",new Re(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},yo=class s extends kn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},At=class s extends tt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,u=e/o,d=t/l,p=[],m=[],g=[],f=[];for(let v=0;v<c;v++){let y=v*d-a;for(let x=0;x<h;x++){let _=x*u-r;m.push(_,-y,0),g.push(0,0,1),f.push(x/o),f.push(1-v/l)}}for(let v=0;v<l;v++)for(let y=0;y<o;y++){let x=y+h*v,_=y+h*(v+1),S=y+1+h*(v+1),b=y+1+h*v;p.push(x,_,b),p.push(_,S,b)}this.setIndex(p),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(g,3)),this.setAttribute("uv",new Re(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Gs=class s extends tt{constructor(e=.5,t=1,i=32,n=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i);let o=[],l=[],h=[],c=[],u=e,d=(t-e)/(n=Math.max(1,n)),p=new A,m=new Q;for(let g=0;g<=n;g++){for(let f=0;f<=i;f++){let v=r+f/i*a;p.x=u*Math.cos(v),p.y=u*Math.sin(v),l.push(p.x,p.y,p.z),h.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,c.push(m.x,m.y)}u+=d}for(let g=0;g<n;g++){let f=g*(i+1);for(let v=0;v<i;v++){let y=v+f,x=y,_=y+i+1,S=y+i+2,b=y+1;o.push(x,_,b),o.push(_,S,b)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Vs=class s extends tt{constructor(e=new yi([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let c=0;c<e.length;c++)h(e[c]),this.addGroup(o,l,c),o+=l,l=0;function h(c){let u=n.length/3,d=c.extractPoints(t),p=d.shape,m=d.holes;Yi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,v=m.length;f<v;f++){let y=m[f];Yi.isClockWise(y)===!0&&(m[f]=y.reverse())}let g=Yi.triangulateShape(p,m);for(let f=0,v=m.length;f<v;f++){let y=m[f];p=p.concat(y)}for(let f=0,v=p.length;f<v;f++){let y=p[f];n.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let f=0,v=g.length;f<v;f++){let y=g[f],x=y[0]+u,_=y[1]+u,S=y[2]+u;i.push(x,_,S),l+=3}}this.setIndex(i),this.setAttribute("position",new Re(n,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,r=t.length;n<r;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,r=e.shapes.length;n<r;n++){let a=t[e.shapes[n]];i.push(a)}return new s(i,e.curveSegments)}},St=class s extends tt{constructor(e=1,t=32,i=16,n=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new A,d=new A,p=[],m=[],g=[],f=[];for(let v=0;v<=i;v++){let y=[],x=v/i,_=0;v===0&&a===0?_=.5/t:v===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let b=S/t;u.x=-e*Math.cos(n+b*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(n+b*r)*Math.sin(a+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),f.push(b+_,1-x),y.push(h++)}c.push(y)}for(let v=0;v<i;v++)for(let y=0;y<t;y++){let x=c[v][y+1],_=c[v][y],S=c[v+1][y],b=c[v+1][y+1];(v!==0||a>0)&&p.push(x,_,b),(v!==i-1||l<Math.PI)&&p.push(_,S,b)}this.setIndex(p),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(g,3)),this.setAttribute("uv",new Re(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},xo=class s extends kn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},li=class s extends tt{constructor(e=1,t=.4,i=12,n=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],h=[],c=new A,u=new A,d=new A;for(let p=0;p<=i;p++)for(let m=0;m<=n;m++){let g=m/n*r,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(g),u.y=(e+t*Math.cos(f))*Math.sin(g),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),c.x=e*Math.cos(g),c.y=e*Math.sin(g),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(m/n),h.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=n;m++){let g=(n+1)*p+m-1,f=(n+1)*(p-1)+m-1,v=(n+1)*(p-1)+m,y=(n+1)*p+m;a.push(g,f,y),a.push(f,v,y)}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},_o=class s extends tt{constructor(e=1,t=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],h=[],c=[],u=new A,d=new A,p=new A,m=new A,g=new A,f=new A,v=new A;for(let x=0;x<=i;++x){let _=x/i*r*Math.PI*2;y(_,r,a,e,p),y(_+.01,r,a,e,m),f.subVectors(m,p),v.addVectors(m,p),g.crossVectors(f,v),v.crossVectors(g,f),g.normalize(),v.normalize();for(let S=0;S<=n;++S){let b=S/n*Math.PI*2,I=-t*Math.cos(b),E=t*Math.sin(b);u.x=p.x+(I*v.x+E*g.x),u.y=p.y+(I*v.y+E*g.y),u.z=p.z+(I*v.z+E*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),c.push(x/i),c.push(S/n)}}for(let x=1;x<=i;x++)for(let _=1;_<=n;_++){let S=(n+1)*(x-1)+(_-1),b=(n+1)*x+(_-1),I=(n+1)*x+_,E=(n+1)*(x-1)+_;o.push(S,b,E),o.push(b,I,E)}function y(x,_,S,b,I){let E=Math.cos(x),P=Math.sin(x),O=S/_*x,k=Math.cos(O);I.x=b*(2+k)*.5*E,I.y=b*(2+k)*P*.5,I.z=b*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ws=class s extends tt{constructor(e=new zr(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,h=new Q,c=new A,u=[],d=[],p=[],m=[];function g(f){c=e.getPointAt(f/t,c);let v=a.normals[f],y=a.binormals[f];for(let x=0;x<=n;x++){let _=x/n*Math.PI*2,S=Math.sin(_),b=-Math.cos(_);l.x=b*v.x+S*y.x,l.y=b*v.y+S*y.y,l.z=b*v.z+S*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)g(f);g(r===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let v=0;v<=n;v++)h.x=f/t,h.y=v/n,p.push(h.x,h.y)})(),(function(){for(let f=1;f<=t;f++)for(let v=1;v<=n;v++){let y=(n+1)*(f-1)+(v-1),x=(n+1)*f+(v-1),_=(n+1)*f+v,S=(n+1)*(f-1)+v;m.push(y,x,S),m.push(x,_,S)}})()})(),this.setIndex(m),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new go[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Mo=class extends tt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new A,r=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let h=0,c=l.length;h<c;++h){let u=l[h],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let g=0;g<3;g++){let f=o.getX(p+g),v=o.getX(p+(g+1)%3);n.fromBufferAttribute(a,f),r.fromBufferAttribute(a,v),Ru(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let h=0;h<3;h++){let c=3*o+h,u=3*o+(h+1)%3;n.fromBufferAttribute(a,c),r.fromBufferAttribute(a,u),Ru(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Re(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Ru(s,e,t){let i=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var iv=Object.freeze({__proto__:null,BoxGeometry:vi,CapsuleGeometry:lo,CircleGeometry:Bs,ConeGeometry:Ji,CylinderGeometry:qe,DodecahedronGeometry:ho,EdgesGeometry:co,ExtrudeGeometry:Fi,IcosahedronGeometry:$i,LatheGeometry:Hn,OctahedronGeometry:yo,PlaneGeometry:At,PolyhedronGeometry:kn,RingGeometry:Gs,ShapeGeometry:Vs,SphereGeometry:St,TetrahedronGeometry:xo,TorusGeometry:li,TorusKnotGeometry:_o,TubeGeometry:Ws,WireframeGeometry:Mo});var wt=class extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Gr=class extends Ki{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bo=class extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},So=class extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ja(s,e){return s&&s.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s):s}function Xm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var rs=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wo=class extends rs{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case dh:r=e,o=2*t-i;break;case ph:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:a=e,l=2*i-t;break;case ph:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let h=.5*(i-t),c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(n-t),g=m*m,f=g*m,v=-d*f+2*d*g-d*m,y=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*m+1,x=(-1-p)*f+(1.5+p)*g+.5*m,_=p*f-p*g;for(let S=0;S!==o;++S)r[S]=v*a[c+S]+y*a[h+S]+x*a[l+S]+_*a[u+S];return r}},Eo=class extends rs{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(i-t)/(n-t),u=1-c;for(let d=0;d!==o;++d)r[d]=a[h+d]*u+a[l+d]*c;return r}},To=class extends rs{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},gi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case eo:t=this.InterpolantFactoryMethodLinear;break;case $a:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Xm(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===$a,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o];if(h!==e[o+1]&&(o!==1||h!==e[0]))if(n)l=!0;else{let c=o*i,u=c-i,d=c+i;for(let p=0;p!==i;++p){let m=t[c+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};gi.prototype.ValueTypeName="",gi.prototype.TimeBufferType=Float32Array,gi.prototype.ValueBufferType=Float32Array,gi.prototype.DefaultInterpolation=eo;var Fn=class extends gi{constructor(e,t,i){super(e,t,i)}};Fn.prototype.ValueTypeName="bool",Fn.prototype.ValueBufferType=Array,Fn.prototype.DefaultInterpolation=Mr,Fn.prototype.InterpolantFactoryMethodLinear=void 0,Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends gi{constructor(e,t,i,n){super(e,t,i,n)}};Ao.prototype.ValueTypeName="color";var Ro=class extends gi{constructor(e,t,i,n){super(e,t,i,n)}};Ro.prototype.ValueTypeName="number";var Co=class extends rs{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),h=e*o;for(let c=h+o;h!==c;h+=4)Gt.slerpFlat(r,0,a,h-o,a,h,l);return r}},Vr=class extends gi{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Co(this.times,this.values,this.getValueSize(),e)}};Vr.prototype.ValueTypeName="quaternion",Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var On=class extends gi{constructor(e,t,i){super(e,t,i)}};On.prototype.ValueTypeName="string",On.prototype.ValueBufferType=Array,On.prototype.DefaultInterpolation=Mr,On.prototype.InterpolantFactoryMethodLinear=void 0,On.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends gi{constructor(e,t,i,n){super(e,t,i,n)}};Io.prototype.ValueTypeName="vector";var Po=class{constructor(e,t,i){let n=this,r,a=!1,o=0,l=0,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){l++,a===!1&&n.onStart!==void 0&&n.onStart(c,o,l),a=!0},this.itemEnd=function(c){o++,n.onProgress!==void 0&&n.onProgress(c,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return r?r(c):c},this.setURLModifier=function(c){return r=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],m=h[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ad=new Po,Lo=class{constructor(e){this.manager=e!==void 0?e:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new he(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Xs=class extends Wr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hh=new Ue,Cu=new A,Iu=new A,Mh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bn,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cu),Iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Iu),t.updateMatrixWorld(),hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var nv=new Ue,sv=new A,rv=new A;var Xr=class extends Os{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bh=class extends Mh{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new bh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Oi=class extends tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var av=new Ue,ov=new Ue,lv=new Ue;var Do=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var hv=new A,cv=new Gt,uv=new A,dv=new A,pv=new A;var mv=new A,fv=new Gt,gv=new A,vv=new A;var dc="\\[\\]\\.:\\/",jm=new RegExp("["+dc+"]","g"),ch="[^"+dc+"]",qm="[^"+dc.replace("\\.","")+"]",Ym=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ch)+/(WCOD+)?/.source.replace("WCOD",qm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch)+"$"),Zm=["material","materials","bones","map"],mt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(e){let t=Ym.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Zm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(h!==void 0){if(e[h]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[h]}}let a=e[n];if(a===void 0){let h=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=class{constructor(s,e,t){let i=t||mt.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,i)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray],mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yv=new Float32Array(1);var xv=new Ue;var _v=new Q;var Mv=new A,bv=new A,Sv=new A,wv=new A,Ev=new A,Tv=new A,Av=new A;var Rv=new A;var Cv=new A,Iv=new Ue,Pv=new Ue;var Lv=new A,Dv=new he,Nv=new he;var Uv=new A,Fv=new A,Ov=new A;var zv=new A,Bv=new Os;var kv=new wi;var Hv=new A;function pc(s,e,t,i){let n=(function(r){switch(r){case en:case Ah:return{byteLength:1,components:1};case Js:case Rh:case $s:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case os:case jo:case zi:return{byteLength:4,components:1};case Ch:case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)})(i);switch(t){case 1021:return s*e;case Zo:case Ko:return s*e/n.components*n.byteLength;case 1030:case 1031:return s*e*2/n.components*n.byteLength;case 1022:return s*e*3/n.components*n.byteLength;case Bt:case 1033:return s*e*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(s/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jd(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Jm(s){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(s.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(r,a){let o=r.array,l=r.usage,h=o.byteLength,c=s.createBuffer(),u;if(s.bindBuffer(a,c),s.bufferData(a,o,l),r.onUploadCallback(),o instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=s.HALF_FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?s.HALF_FLOAT:s.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=s.SHORT;else if(o instanceof Uint32Array)u=s.UNSIGNED_INT;else if(o instanceof Int32Array)u=s.INT;else if(o instanceof Int8Array)u=s.BYTE;else if(o instanceof Uint8Array)u=s.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=s.UNSIGNED_BYTE}return{buffer:c,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:h}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let l=a.array,h=a.updateRanges;if(s.bindBuffer(o,r),h.length===0)s.bufferSubData(o,0,l);else{h.sort((u,d)=>u.start-d.start);let c=0;for(let u=1;u<h.length;u++){let d=h[c],p=h[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++c,h[c]=p)}h.length=c+1;for(let u=0,d=h.length;u<d;u++){let p=h[u];s.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var He={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},ce={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},nn={basic:{uniforms:Kt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Kt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new he(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Kt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Kt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Kt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new he(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Kt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Kt([ce.points,ce.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Kt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Kt([ce.common,ce.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Kt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Kt([ce.sprite,ce.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Kt([ce.common,ce.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Kt([ce.lights,ce.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};nn.physical={uniforms:Kt([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var il={r:0,b:0,g:0},cs=new ai,$m=new Ue;function Qm(s,e,t,i,n,r,a){let o=new he(0),l,h,c=r===!0?0:1,u=null,d=0,p=null;function m(f){let v=f.isScene===!0?f.background:null;return v&&v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v}function g(f,v){f.getRGB(il,cc(s)),i.buffers.color.setClear(il.r,il.g,il.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(f,v=1){o.set(f),c=v,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(f){c=f,g(o,c)},render:function(f){let v=!1,y=m(f);y===null?g(o,c):y&&y.isColor&&(g(y,1),v=!0);let x=s.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))},addToRenderList:function(f,v){let y=m(v);y&&(y.isCubeTexture||y.mapping===Jr)?(h===void 0&&(h=new xe(new vi(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:hs(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(x,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),cs.copy(v.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($m.makeRotationFromEuler(cs)),h.material.toneMapped=it.getTransfer(y.colorSpace)!==lt,u===y&&d===y.version&&p===s.toneMapping||(h.material.needsUpdate=!0,u=y,d=y.version,p=s.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new xe(new At(2,2),new ht({name:"BackgroundMaterial",uniforms:hs(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=it.getTransfer(y.colorSpace)!==lt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&p===s.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,p=s.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function ef(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=h(null),r=n,a=!1;function o(v){return s.bindVertexArray(v)}function l(v){return s.deleteVertexArray(v)}function h(v){let y=[],x=[],_=[];for(let S=0;S<t;S++)y[S]=0,x[S]=0,_[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:_,object:v,attributes:{},index:null}}function c(){let v=r.newAttributes;for(let y=0,x=v.length;y<x;y++)v[y]=0}function u(v){d(v,0)}function d(v,y){let x=r.newAttributes,_=r.enabledAttributes,S=r.attributeDivisors;x[v]=1,_[v]===0&&(s.enableVertexAttribArray(v),_[v]=1),S[v]!==y&&(s.vertexAttribDivisor(v,y),S[v]=y)}function p(){let v=r.newAttributes,y=r.enabledAttributes;for(let x=0,_=y.length;x<_;x++)y[x]!==v[x]&&(s.disableVertexAttribArray(x),y[x]=0)}function m(v,y,x,_,S,b,I){I===!0?s.vertexAttribIPointer(v,y,x,S,b):s.vertexAttribPointer(v,y,x,_,S,b)}function g(){f(),a=!0,r!==n&&(r=n,o(r.object))}function f(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(v,y,x,_,S){let b=!1,I=(function(E,P,O){let k=O.wireframe===!0,D=i[E.id];D===void 0&&(D={},i[E.id]=D);let G=D[P.id];G===void 0&&(G={},D[P.id]=G);let B=G[k];return B===void 0&&(B=h(s.createVertexArray()),G[k]=B),B})(_,x,y);r!==I&&(r=I,o(r.object)),b=(function(E,P,O,k){let D=r.attributes,G=P.attributes,B=0,X=O.getAttributes();for(let j in X)if(X[j].location>=0){let ee=D[j],J=G[j];if(J===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(J=E.instanceColor)),ee===void 0||ee.attribute!==J||J&&ee.data!==J.data)return!0;B++}return r.attributesNum!==B||r.index!==k})(v,_,x,S),b&&(function(E,P,O,k){let D={},G=P.attributes,B=0,X=O.getAttributes();for(let j in X)if(X[j].location>=0){let ee=G[j];ee===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(ee=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(ee=E.instanceColor));let J={};J.attribute=ee,ee&&ee.data&&(J.data=ee.data),D[j]=J,B++}r.attributes=D,r.attributesNum=B,r.index=k})(v,_,x,S),S!==null&&e.update(S,s.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,(function(E,P,O,k){c();let D=k.attributes,G=O.getAttributes(),B=P.defaultAttributeValues;for(let X in G){let j=G[X];if(j.location>=0){let ee=D[X];if(ee===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(ee=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(ee=E.instanceColor)),ee!==void 0){let J=ee.normalized,pe=ee.itemSize,ge=e.get(ee);if(ge===void 0)continue;let me=ge.buffer,Me=ge.type,te=ge.bytesPerElement,oe=Me===s.INT||Me===s.UNSIGNED_INT||ee.gpuType===jo;if(ee.isInterleavedBufferAttribute){let ne=ee.data,we=ne.stride,Ge=ee.offset;if(ne.isInstancedInterleavedBuffer){for(let T=0;T<j.locationSize;T++)d(j.location+T,ne.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let T=0;T<j.locationSize;T++)u(j.location+T);s.bindBuffer(s.ARRAY_BUFFER,me);for(let T=0;T<j.locationSize;T++)m(j.location+T,pe/j.locationSize,Me,J,we*te,(Ge+pe/j.locationSize*T)*te,oe)}else{if(ee.isInstancedBufferAttribute){for(let ne=0;ne<j.locationSize;ne++)d(j.location+ne,ee.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ne=0;ne<j.locationSize;ne++)u(j.location+ne);s.bindBuffer(s.ARRAY_BUFFER,me);for(let ne=0;ne<j.locationSize;ne++)m(j.location+ne,pe/j.locationSize,Me,J,pe*te,pe/j.locationSize*ne*te,oe)}}else if(B!==void 0){let J=B[X];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(j.location,J);break;case 3:s.vertexAttrib3fv(j.location,J);break;case 4:s.vertexAttrib4fv(j.location,J);break;default:s.vertexAttrib1fv(j.location,J)}}}}p()})(v,y,x,_),S!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:g,resetDefaultState:f,dispose:function(){g();for(let v in i){let y=i[v];for(let x in y){let _=y[x];for(let S in _)l(_[S].object),delete _[S];delete y[x]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let y=i[v.id];for(let x in y){let _=y[x];for(let S in _)l(_[S].object),delete _[S];delete y[x]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let y in i){let x=i[y];if(x[v.id]===void 0)continue;let _=x[v.id];for(let S in _)l(_[S].object),delete _[S];delete x[v.id]}},initAttributes:c,enableAttribute:u,disableUnusedAttributes:p}}function tf(s,e,t){let i;function n(r,a,o){o!==0&&(s.drawArraysInstanced(i,r,a,o),t.update(a,i,o))}this.setMode=function(r){i=r},this.render=function(r,a){s.drawArrays(i,r,a),t.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(r,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,r,0,a,0,o);let l=0;for(let h=0;h<o;h++)l+=a[h];t.update(l,i,1)},this.renderMultiDrawInstances=function(r,a,o,l){if(o===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let c=0;c<r.length;c++)n(r[c],a[c],l[c]);else{h.multiDrawArraysInstancedWEBGL(i,r,0,a,0,l,0,o);let c=0;for(let u=0;u<o;u++)c+=a[u]*l[u];t.update(c,i,1)}}}function nf(s,e,t,i){let n;function r(d){if(d==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:r,textureFormatReadable:function(d){return d===Bt||i.convert(d)===s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===$s&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==en&&i.convert(d)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==zi&&!p)},precision:a,logarithmicDepthBuffer:l,reversedDepthBuffer:h,maxTextures:c,maxVertexTextures:u,maxTextureSize:s.getParameter(s.MAX_TEXTURE_SIZE),maxCubemapSize:s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:s.getParameter(s.MAX_VERTEX_ATTRIBS),maxVertexUniforms:s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:s.getParameter(s.MAX_VARYING_VECTORS),maxFragmentUniforms:s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:s.getParameter(s.MAX_SAMPLES)}}function sf(s){let e=this,t=null,i=0,n=!1,r=!1,a=new qi,o=new ke,l={value:null,needsUpdate:!1};function h(c,u,d,p){let m=c!==null?c.length:0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let f=d+4*m,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,x=d;y!==m;++y,x+=4)a.copy(c[y]).applyMatrix4(v,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let d=c.length!==0||u||i!==0||n;return n=u,i=c.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,u){t=h(c,u,0)},this.setState=function(c,u,d){let p=c.clippingPlanes,m=c.clipIntersection,g=c.clipShadows,f=s.get(c);if(!n||p===null||p.length===0||r&&!g)r?h(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=r?0:i,y=4*v,x=f.clippingState||null;l.value=x,x=h(p,u,y,d);for(let _=0;_!==y;++_)x[_]=t[_];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}}}function rf(s){let e=new WeakMap;function t(n,r){return r===Vo?n.mapping=Ks:r===Wo&&(n.mapping=as),n}function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping;if(r===Vo||r===Wo){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new ro(a.height);return o.fromEquirectangularTexture(s,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var Rd=[.125,.215,.35,.446,.526,.582],ia=20,mc=new Xr,Cd=new he,fc=null,gc=0,vc=0,yc=!1,ds=(1+Math.sqrt(5))/2,er=1/ds,Id=[new A(-ds,er,0),new A(ds,er,0),new A(-er,0,ds),new A(er,0,ds),new A(0,ds,-er),new A(0,ds,er),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],af=new A,ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100,r={}){let{size:a=256,position:o=af}=r;fc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,n,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fc,gc,vc),this._renderer.xr.enabled=yc,e.scissorTest=!1,nl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ks||e.mapping===as?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:$s,format:Bt,colorSpace:ts,depthBuffer:!1},n=Pd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],h=[],c=a,u=a-4+1+Rd.length;for(let d=0;d<u;d++){let p=Math.pow(2,c);l.push(p);let m=1/p;d>a-4?m=Rd[d-a+4-1]:d===0&&(m=0),h.push(m);let g=1/(p-2),f=-g,v=1+g,y=[f,f,v,f,v,v,f,f,v,v,f,v],x=6,_=6,S=3,b=2,I=1,E=new Float32Array(S*_*x),P=new Float32Array(b*_*x),O=new Float32Array(I*_*x);for(let D=0;D<x;D++){let G=D%3*2/3-1,B=D>2?0:-1,X=[G,B,0,G+2/3,B,0,G+2/3,B+1,0,G,B,0,G+2/3,B+1,0,G,B+1,0];E.set(X,S*_*D),P.set(y,b*_*D);let j=[D,D,D,D,D,D];O.set(j,I*_*D)}let k=new tt;k.setAttribute("position",new et(E,S)),k.setAttribute("uv",new et(P,b)),k.setAttribute("faceIndex",new et(O,I)),o.push(k),c>4&&c--}return{lodPlanes:o,sizeLods:l,sigmas:h}})(r)),this._blurMaterial=(function(a,o,l){let h=new Float32Array(ia),c=new A(0,1,0);return new ht({name:"SphericalGaussianBlur",defines:{n:ia,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:h},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})})(r,e,t)}return n}_compileMaterial(e){let t=new xe(this._lodPlanes[0],e);this._renderer.compile(t,mc)}_sceneToCubeUV(e,t,i,n,r){let a=new zt(90,1,t,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,c=h.autoClear,u=h.toneMapping;h.getClearColor(Cd),h.toneMapping=_n,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(n),h.clearDepth(),h.setRenderTarget(null));let d=new oi({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),p=new xe(new vi,d),m=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,m=!0):(d.color.copy(Cd),m=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(a.up.set(0,o[f],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+l[f],r.y,r.z)):v===1?(a.up.set(0,0,o[f]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+l[f],r.z)):(a.up.set(0,o[f],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+l[f]));let y=this._cubeSize;nl(n,v*y,f>2?y:0,y,y),h.setRenderTarget(n),m&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=c,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Ks||e.mapping===as;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new xe(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;nl(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,mc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Id[(n-r-1)%Id.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=new xe(this._lodPlanes[n],h),u=h.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,m=r/p,g=isFinite(r)?1+Math.floor(3*m):ia;g>ia&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let f=[],v=0;for(let _=0;_<ia;++_){let S=_/m,b=Math.exp(-S*S/2);f.push(b),_===0?v+=b:_<g&&(v+=2*b)}for(let _=0;_<f.length;_++)f[_]=f[_]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-i;let x=this._sizeLods[n];nl(t,3*x*(n>y-4?n-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(c,mc)}};function Pd(s,e,t){let i=new Si(s,e,t);return i.texture.mapping=Jr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nl(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function Ld(){return new ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Dd(){return new ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function of(s){let e=new WeakMap,t=null;function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping,a=r===Vo||r===Wo,o=r===Ks||r===as;if(a||o){let l=e.get(n),h=l!==void 0?l.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==h)return t===null&&(t=new ir(s)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),l.texture;if(l!==void 0)return l.texture;{let c=n.image;return a&&c&&c.height>0||o&&c&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(c)?(t===null&&(t=new ir(s)),l=a?t.fromEquirectangular(n):t.fromCubemap(n),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),n.addEventListener("dispose",i),l.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function lf(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Us("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function hf(s,e,t,i){let n={},r=new WeakMap;function a(l){let h=l.target;h.index!==null&&e.remove(h.index);for(let u in h.attributes)e.remove(h.attributes[u]);h.removeEventListener("dispose",a),delete n[h.id];let c=r.get(h);c&&(e.remove(c),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(l){let h=[],c=l.index,u=l.attributes.position,d=0;if(c!==null){let g=c.array;d=c.version;for(let f=0,v=g.length;f<v;f+=3){let y=g[f+0],x=g[f+1],_=g[f+2];h.push(y,x,x,_,_,y)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let f=0,v=g.length/3-1;f<v;f+=3){let y=f+0,x=f+1,_=f+2;h.push(y,x,x,_,_,y)}}}let p=new(hc(h)?Rr:Ar)(h,1);p.version=d;let m=r.get(l);m&&e.remove(m),r.set(l,p)}return{get:function(l,h){return n[h.id]===!0||(h.addEventListener("dispose",a),n[h.id]=!0,t.memory.geometries++),h},update:function(l){let h=l.attributes;for(let c in h)e.update(h[c],s.ARRAY_BUFFER)},getWireframeAttribute:function(l){let h=r.get(l);if(h){let c=l.index;c!==null&&h.version<c.version&&o(l)}else o(l);return r.get(l)}}}function cf(s,e,t){let i,n,r;function a(o,l,h){h!==0&&(s.drawElementsInstanced(i,l,n,o*r,h),t.update(l,i,h))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,r=o.bytesPerElement},this.render=function(o,l){s.drawElements(i,l,n,o*r),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,o,0,h);let c=0;for(let u=0;u<h;u++)c+=l[u];t.update(c,i,1)},this.renderMultiDrawInstances=function(o,l,h,c){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/r,l[d],c[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,n,o,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p]*c[p];t.update(d,i,1)}}}function uf(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case s.TRIANGLES:e.triangles+=n*(t/3);break;case s.LINES:e.lines+=n*(t/2);break;case s.LINE_STRIP:e.lines+=n*(t-1);break;case s.LINE_LOOP:e.lines+=n*t;break;case s.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function df(s,e,t){let i=new WeakMap,n=new ft;return{update:function(r,a,o){let l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==c){let E=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let x=a.attributes.position.count*y,_=1;x>e.maxTextureSize&&(_=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*_*4*c),b=new Er(S,x,_,c);b.type=zi,b.needsUpdate=!0;let I=4*y;for(let P=0;P<c;P++){let O=g[P],k=f[P],D=v[P],G=x*_*4*P;for(let B=0;B<O.count;B++){let X=B*I;d===!0&&(n.fromBufferAttribute(O,B),S[G+X+0]=n.x,S[G+X+1]=n.y,S[G+X+2]=n.z,S[G+X+3]=0),p===!0&&(n.fromBufferAttribute(k,B),S[G+X+4]=n.x,S[G+X+5]=n.y,S[G+X+6]=n.z,S[G+X+7]=0),m===!0&&(n.fromBufferAttribute(D,B),S[G+X+8]=n.x,S[G+X+9]=n.y,S[G+X+10]=n.z,S[G+X+11]=D.itemSize===4?n.w:1)}}u={count:c,texture:b,size:new Q(x,_)},i.set(a,u),a.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(s,"morphTargetBaseInfluence",p),o.getUniforms().setValue(s,"morphTargetInfluences",l)}o.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}}}function pf(s,e,t,i){let n=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,h=e.get(a,l);if(n.get(h)!==o&&(e.update(h),n.set(h,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),n.get(a)!==o&&(t.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,s.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let c=a.skeleton;n.get(c)!==o&&(c.update(),n.set(c,o))}return h},dispose:function(){n=new WeakMap}}}var $d=new ii,Nd=new Dr(1,1),Qd=new Er,ep=new no,tp=new Cr,Ud=[],Fd=[],Od=new Float32Array(16),zd=new Float32Array(9),Bd=new Float32Array(4);function nr(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=Ud[n];if(r===void 0&&(r=new Float32Array(n),Ud[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Dt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Nt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function al(s,e){let t=Fd[e];t===void 0&&(t=new Int32Array(e),Fd[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function mf(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ff(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2fv(this.addr,e),Nt(t,e)}}function gf(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;s.uniform3fv(this.addr,e),Nt(t,e)}}function vf(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4fv(this.addr,e),Nt(t,e)}}function yf(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;Bd.set(i),s.uniformMatrix2fv(this.addr,!1,Bd),Nt(t,i)}}function xf(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;zd.set(i),s.uniformMatrix3fv(this.addr,!1,zd),Nt(t,i)}}function _f(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;Od.set(i),s.uniformMatrix4fv(this.addr,!1,Od),Nt(t,i)}}function Mf(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function bf(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2iv(this.addr,e),Nt(t,e)}}function Sf(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;s.uniform3iv(this.addr,e),Nt(t,e)}}function wf(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4iv(this.addr,e),Nt(t,e)}}function Ef(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Tf(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2uiv(this.addr,e),Nt(t,e)}}function Af(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;s.uniform3uiv(this.addr,e),Nt(t,e)}}function Rf(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4uiv(this.addr,e),Nt(t,e)}}function Cf(s,e,t){let i=this.cache,n=t.allocateTextureUnit(),r;i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),this.type===s.SAMPLER_2D_SHADOW?(Nd.compareFunction=oc,r=Nd):r=$d,t.setTexture2D(e||r,n)}function If(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||ep,n)}function Pf(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||tp,n)}function Lf(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Qd,n)}function Df(s,e){s.uniform1fv(this.addr,e)}function Nf(s,e){let t=nr(e,this.size,2);s.uniform2fv(this.addr,t)}function Uf(s,e){let t=nr(e,this.size,3);s.uniform3fv(this.addr,t)}function Ff(s,e){let t=nr(e,this.size,4);s.uniform4fv(this.addr,t)}function Of(s,e){let t=nr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function zf(s,e){let t=nr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Bf(s,e){let t=nr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function kf(s,e){s.uniform1iv(this.addr,e)}function Hf(s,e){s.uniform2iv(this.addr,e)}function Gf(s,e){s.uniform3iv(this.addr,e)}function Vf(s,e){s.uniform4iv(this.addr,e)}function Wf(s,e){s.uniform1uiv(this.addr,e)}function Xf(s,e){s.uniform2uiv(this.addr,e)}function jf(s,e){s.uniform3uiv(this.addr,e)}function qf(s,e){s.uniform4uiv(this.addr,e)}function Yf(s,e,t){let i=this.cache,n=e.length,r=al(t,n);Dt(i,r)||(s.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||$d,r[a])}function Zf(s,e,t){let i=this.cache,n=e.length,r=al(t,n);Dt(i,r)||(s.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||ep,r[a])}function Kf(s,e,t){let i=this.cache,n=e.length,r=al(t,n);Dt(i,r)||(s.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||tp,r[a])}function Jf(s,e,t){let i=this.cache,n=e.length,r=al(t,n);Dt(i,r)||(s.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Qd,r[a])}var _c=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return mf;case 35664:return ff;case 35665:return gf;case 35666:return vf;case 35674:return yf;case 35675:return xf;case 35676:return _f;case 5124:case 35670:return Mf;case 35667:case 35671:return bf;case 35668:case 35672:return Sf;case 35669:case 35673:return wf;case 5125:return Ef;case 36294:return Tf;case 36295:return Af;case 36296:return Rf;case 35678:case 36198:case 36298:case 36306:case 35682:return Cf;case 35679:case 36299:case 36307:return If;case 35680:case 36300:case 36308:case 36293:return Pf;case 36289:case 36303:case 36311:case 36292:return Lf}})(t.type)}},Mc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return Df;case 35664:return Nf;case 35665:return Uf;case 35666:return Ff;case 35674:return Of;case 35675:return zf;case 35676:return Bf;case 5124:case 35670:return kf;case 35667:case 35671:return Hf;case 35668:case 35672:return Gf;case 35669:case 35673:return Vf;case 5125:return Wf;case 36294:return Xf;case 36295:return jf;case 36296:return qf;case 35678:case 36198:case 36298:case 36306:case 35682:return Yf;case 35679:case 36299:case 36307:return Zf;case 35680:case 36300:case 36308:case 36293:return Kf;case 36289:case 36303:case 36311:case 36292:return Jf}})(t.type)}},bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},xc=/(\w+)(\])?(\[|\.)?/g;function kd(s,e){s.seq.push(e),s.map[e.id]=e}function $f(s,e,t){let i=s.name,n=i.length;for(xc.lastIndex=0;;){let r=xc.exec(i),a=xc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o|=0),h===void 0||h==="["&&a+2===n){kd(t,h===void 0?new _c(o,s,e):new Mc(o,s,e));break}{let c=t.map[o];c===void 0&&(c=new bc(o),kd(t,c)),t=c}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=e.getActiveUniform(t,n);$f(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Hd(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var Qf=0,Gd=new ke;function Vd(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),n=(s.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let h=o.split(`
`),c=[],u=Math.max(l-6,0),d=Math.min(l+6,h.length);for(let p=u;p<d;p++){let m=p+1;c.push(`${m===l?">":" "} ${m}: ${h[p]}`)}return c.join(`
`)})(s.getShaderSource(e),a)}return n}function e0(s,e){let t=(function(i){it._getMatrix(Gd,it.workingColorSpace,i);let n=`mat3( ${Gd.elements.map(r=>r.toFixed(4))} )`;switch(it.getTransfer(i)){case br:return[n,"LinearTransferOETF"];case lt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t0(s,e){let t;switch(e){case ed:t="Linear";break;case td:t="Reinhard";break;case id:t="Cineon";break;case nd:t="ACESFilmic";break;case rd:t="AgX";break;case Go:t="Neutral";break;case sd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sl=new A;function i0(){return it.getLuminanceCoefficients(sl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${sl.x.toFixed(4)}, ${sl.y.toFixed(4)}, ${sl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function na(s){return s!==""}function Wd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var n0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(s){return s.replace(n0,r0)}var s0=new Map;function r0(s,e){let t=He[e];if(t===void 0){let i=s0.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Sc(t)}var a0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(s){return s.replace(a0,o0)}function o0(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function qd(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function l0(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(k){let D="SHADOWMAP_TYPE_BASIC";return k.shadowMapType===jr?D="SHADOWMAP_TYPE_PCF":k.shadowMapType===Du?D="SHADOWMAP_TYPE_PCF_SOFT":k.shadowMapType===Qi&&(D="SHADOWMAP_TYPE_VSM"),D})(t),h=(function(k){let D="ENVMAP_TYPE_CUBE";if(k.envMap)switch(k.envMapMode){case Ks:case as:D="ENVMAP_TYPE_CUBE";break;case Jr:D="ENVMAP_TYPE_CUBE_UV"}return D})(t),c=(function(k){let D="ENVMAP_MODE_REFLECTION";return k.envMap&&k.envMapMode===as&&(D="ENVMAP_MODE_REFRACTION"),D})(t),u=(function(k){let D="ENVMAP_BLENDING_NONE";if(k.envMap)switch(k.combine){case Ju:D="ENVMAP_BLENDING_MULTIPLY";break;case $u:D="ENVMAP_BLENDING_MIX";break;case Qu:D="ENVMAP_BLENDING_ADD"}return D})(t),d=(function(k){let D=k.envMapCubeUVHeight;if(D===null)return null;let G=Math.log2(D)-2,B=1/D;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:B,maxMip:G}})(t),p=(function(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",k.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)})(t),m=(function(k){let D=[];for(let G in k){let B=k[G];B!==!1&&D.push("#define "+G+" "+B)}return D.join(`
`)})(r),g=n.createProgram(),f,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(na).join(`
`),f.length>0&&(f+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(na).join(`
`),v.length>0&&(v+=`
`)):(f=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),v=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_n?"#define TONE_MAPPING":"",t.toneMapping!==_n?He.tonemapping_pars_fragment:"",t.toneMapping!==_n?t0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,e0("linearToOutputTexel",t.outputColorSpace),i0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),a=Sc(a),a=Wd(a,t),a=Xd(a,t),o=Sc(o),o=Wd(o,t),o=Xd(o,t),a=jd(a),o=jd(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,v=["#define varying in",t.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=y+f+a,_=y+v+o,S=Hd(n,n.VERTEX_SHADER,x),b=Hd(n,n.FRAGMENT_SHADER,_);function I(k){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(g)||"",G=n.getShaderInfoLog(S)||"",B=n.getShaderInfoLog(b)||"",X=D.trim(),j=G.trim(),ee=B.trim(),J=!0,pe=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,S,b);else{let ge=Vd(n,S,"vertex"),me=Vd(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+X+`
`+ge+`
`+me)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):j!==""&&ee!==""||(pe=!1);pe&&(k.diagnostics={runnable:J,programLog:X,vertexShader:{log:j,prefix:f},fragmentShader:{log:ee,prefix:v}})}n.deleteShader(S),n.deleteShader(b),E=new tr(n,g),P=(function(D,G){let B={},X=D.getProgramParameter(G,D.ACTIVE_ATTRIBUTES);for(let j=0;j<X;j++){let ee=D.getActiveAttrib(G,j),J=ee.name,pe=1;ee.type===D.FLOAT_MAT2&&(pe=2),ee.type===D.FLOAT_MAT3&&(pe=3),ee.type===D.FLOAT_MAT4&&(pe=4),B[J]={type:ee.type,location:D.getAttribLocation(G,J),locationSize:pe}}return B})(n,g)}let E,P;n.attachShader(g,S),n.attachShader(g,b),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g),this.getUniforms=function(){return E===void 0&&I(this),E},this.getAttributes=function(){return P===void 0&&I(this),P};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=n.getProgramParameter(g,37297)),O},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qf++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=b,this}var h0=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ec(e),t.set(e,i)),i}},Ec=class{constructor(e){this.id=h0++,this.code=e,this.usedTimes=0}};function c0(s,e,t,i,n,r,a){let o=new Tr,l=new wc,h=new Set,c=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return h.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,v,y,x,_){let S=x.fog,b=_.geometry,I=f.isMeshStandardMaterial?x.environment:null,E=(f.isMeshStandardMaterial?t:e).get(f.envMap||I),P=E&&E.mapping===Jr?E.image.height:null,O=m[f.type];f.precision!==null&&(p=n.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let k=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,D=k!==void 0?k.length:0,G,B,X,j,ee=0;if(b.morphAttributes.position!==void 0&&(ee=1),b.morphAttributes.normal!==void 0&&(ee=2),b.morphAttributes.color!==void 0&&(ee=3),O){let qt=nn[O];G=qt.vertexShader,B=qt.fragmentShader}else G=f.vertexShader,B=f.fragmentShader,l.update(f),X=l.getVertexShaderID(f),j=l.getFragmentShaderID(f);let J=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),ge=_.isInstancedMesh===!0,me=_.isBatchedMesh===!0,Me=!!f.map,te=!!f.matcap,oe=!!E,ne=!!f.aoMap,we=!!f.lightMap,Ge=!!f.bumpMap,T=!!f.normalMap,w=!!f.displacementMap,z=!!f.emissiveMap,N=!!f.metalnessMap,M=!!f.roughnessMap,C=f.anisotropy>0,F=f.clearcoat>0,L=f.dispersion>0,Y=f.iridescence>0,H=f.sheen>0,V=f.transmission>0,se=C&&!!f.anisotropyMap,ue=F&&!!f.clearcoatMap,re=F&&!!f.clearcoatNormalMap,ye=F&&!!f.clearcoatRoughnessMap,Ee=Y&&!!f.iridescenceMap,Ie=Y&&!!f.iridescenceThicknessMap,Ke=H&&!!f.sheenColorMap,st=H&&!!f.sheenRoughnessMap,rt=!!f.specularMap,fe=!!f.specularColorMap,Pe=!!f.specularIntensityMap,Ze=V&&!!f.transmissionMap,jt=V&&!!f.thicknessMap,be=!!f.gradientMap,at=!!f.alphaMap,Je=f.alphaTest>0,Ai=!!f.alphaHash,on=!!f.extensions,U=_n;f.toneMapped&&(J!==null&&J.isXRRenderTarget!==!0||(U=s.toneMapping));let Ut={shaderID:O,shaderType:f.type,shaderName:f.name,vertexShader:G,fragmentShader:B,defines:f.defines,customVertexShaderID:X,customFragmentShaderID:j,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:me,batchingColor:me&&_._colorsTexture!==null,instancing:ge,instancingColor:ge&&_.instanceColor!==null,instancingMorph:ge&&_.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ts,alphaToCoverage:!!f.alphaToCoverage,map:Me,matcap:te,envMap:oe,envMapMode:oe&&E.mapping,envMapCubeUVHeight:P,aoMap:ne,lightMap:we,bumpMap:Ge,normalMap:T,displacementMap:d&&w,emissiveMap:z,normalMapObjectSpace:T&&f.normalMapType===dd,normalMapTangentSpace:T&&f.normalMapType===ud,metalnessMap:N,roughnessMap:M,anisotropy:C,anisotropyMap:se,clearcoat:F,clearcoatMap:ue,clearcoatNormalMap:re,clearcoatRoughnessMap:ye,dispersion:L,iridescence:Y,iridescenceMap:Ee,iridescenceThicknessMap:Ie,sheen:H,sheenColorMap:Ke,sheenRoughnessMap:st,specularMap:rt,specularColorMap:fe,specularIntensityMap:Pe,transmission:V,transmissionMap:Ze,thicknessMap:jt,gradientMap:be,opaque:f.transparent===!1&&f.blending===qr&&f.alphaToCoverage===!1,alphaMap:at,alphaTest:Je,alphaHash:Ai,combine:f.combine,mapUv:Me&&g(f.map.channel),aoMapUv:ne&&g(f.aoMap.channel),lightMapUv:we&&g(f.lightMap.channel),bumpMapUv:Ge&&g(f.bumpMap.channel),normalMapUv:T&&g(f.normalMap.channel),displacementMapUv:w&&g(f.displacementMap.channel),emissiveMapUv:z&&g(f.emissiveMap.channel),metalnessMapUv:N&&g(f.metalnessMap.channel),roughnessMapUv:M&&g(f.roughnessMap.channel),anisotropyMapUv:se&&g(f.anisotropyMap.channel),clearcoatMapUv:ue&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:re&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:st&&g(f.sheenRoughnessMap.channel),specularMapUv:rt&&g(f.specularMap.channel),specularColorMapUv:fe&&g(f.specularColorMap.channel),specularIntensityMapUv:Pe&&g(f.specularIntensityMap.channel),transmissionMapUv:Ze&&g(f.transmissionMap.channel),thicknessMapUv:jt&&g(f.thicknessMap.channel),alphaMapUv:at&&g(f.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(T||C),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!b.attributes.uv&&(Me||at),fog:!!S,useFog:f.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:_.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:ee,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:s.shadowMap.enabled&&y.length>0,shadowMapType:s.shadowMap.type,toneMapping:U,decodeVideoTexture:Me&&f.map.isVideoTexture===!0&&it.getTransfer(f.map.colorSpace)===lt,decodeVideoTextureEmissive:z&&f.emissiveMap.isVideoTexture===!0&&it.getTransfer(f.emissiveMap.colorSpace)===lt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===ct,flipSided:f.side===ri,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:on&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(on&&f.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ut.vertexUv1s=h.has(1),Ut.vertexUv2s=h.has(2),Ut.vertexUv3s=h.has(3),h.clear(),Ut},getProgramCacheKey:function(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)v.push(y),v.push(f.defines[y]);return f.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(v,f),(function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)})(v,f),v.push(s.outputColorSpace)),v.push(f.customProgramCacheKey),v.join()},getUniforms:function(f){let v=m[f.type],y;if(v){let x=nn[v];y=Sd.clone(x.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,v){let y;for(let x=0,_=c.length;x<_;x++){let S=c[x];if(S.cacheKey===v){y=S,++y.usedTimes;break}}return y===void 0&&(y=new l0(s,v,f,r),c.push(y)),y},releaseProgram:function(f){if(--f.usedTimes===0){let v=c.indexOf(f);c[v]=c[c.length-1],c.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:c,dispose:function(){l.dispose()}}}function u0(){let s=new WeakMap;return{has:function(e){return s.has(e)},get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,i){s.get(e)[t]=i},dispose:function(){s=new WeakMap}}}function d0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Yd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Zd(){let s=[],e=0,t=[],i=[],n=[];function r(a,o,l,h,c,u){let d=s[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:h,renderOrder:a.renderOrder,z:c,group:u},s[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=h,d.renderOrder=a.renderOrder,d.z=c,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,h,c,u){let d=r(a,o,l,h,c,u);l.transmission>0?i.push(d):l.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,l,h,c,u){let d=r(a,o,l,h,c,u);l.transmission>0?i.unshift(d):l.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=s.length;a<o;a++){let l=s[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||d0),i.length>1&&i.sort(o||Yd),n.length>1&&n.sort(o||Yd)}}}function p0(){let s=new WeakMap;return{get:function(e,t){let i=s.get(e),n;return i===void 0?(n=new Zd,s.set(e,[n])):t>=i.length?(n=new Zd,i.push(n)):n=i[t],n},dispose:function(){s=new WeakMap}}}function m0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new he};break;case"SpotLight":t={position:new A,direction:new A,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new he,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new he,groundColor:new he};break;case"RectAreaLight":t={color:new he,position:new A,halfWidth:new A,halfHeight:new A}}return s[e.id]=t,t}}}var f0=0;function g0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function v0(s){let e=new m0,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let h;switch(l.type){case"DirectionalLight":case"SpotLight":h={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":h={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new A);let n=new A,r=new Ue,a=new Ue;return{setup:function(o){let l=0,h=0,c=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let u=0,d=0,p=0,m=0,g=0,f=0,v=0,y=0,x=0,_=0,S=0;o.sort(g0);for(let I=0,E=o.length;I<E;I++){let P=o[I],O=P.color,k=P.intensity,D=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=O.r*k,h+=O.g*k,c+=O.b*k;else if(P.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(P.sh.coefficients[B],k);S++}else if(P.isDirectionalLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,j=t.get(P);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.directionalShadow[u]=j,i.directionalShadowMap[u]=G,i.directionalShadowMatrix[u]=P.shadow.matrix,f++}i.directional[u]=B,u++}else if(P.isSpotLight){let B=e.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(O).multiplyScalar(k),B.distance=D,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,i.spot[p]=B;let X=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,X.updateMatrices(P),P.castShadow&&_++),i.spotLightMatrix[p]=X.matrix,P.castShadow){let j=t.get(P);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.spotShadow[p]=j,i.spotShadowMap[p]=G,y++}p++}else if(P.isRectAreaLight){let B=e.get(P);B.color.copy(O).multiplyScalar(k),B.halfWidth.set(.5*P.width,0,0),B.halfHeight.set(0,.5*P.height,0),i.rectArea[m]=B,m++}else if(P.isPointLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let X=P.shadow,j=t.get(P);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,i.pointShadow[d]=j,i.pointShadowMap[d]=G,i.pointShadowMatrix[d]=P.shadow.matrix,v++}i.point[d]=B,d++}else if(P.isHemisphereLight){let B=e.get(P);B.skyColor.copy(P.color).multiplyScalar(k),B.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[g]=B,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=h,i.ambient[2]=c;let b=i.hash;b.directionalLength===u&&b.pointLength===d&&b.spotLength===p&&b.rectAreaLength===m&&b.hemiLength===g&&b.numDirectionalShadows===f&&b.numPointShadows===v&&b.numSpotShadows===y&&b.numSpotMaps===x&&b.numLightProbes===S||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+x-_,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=S,b.directionalLength=u,b.pointLength=d,b.spotLength=p,b.rectAreaLength=m,b.hemiLength=g,b.numDirectionalShadows=f,b.numPointShadows=v,b.numSpotShadows=y,b.numSpotMaps=x,b.numLightProbes=S,i.version=f0++)},setupView:function(o,l){let h=0,c=0,u=0,d=0,p=0,m=l.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let v=o[g];if(v.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),h++}else if(v.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),u++}else if(v.isRectAreaLight){let y=i.rectArea[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(.5*v.width,0,0),y.halfHeight.set(0,.5*v.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let y=i.point[c];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),c++}else if(v.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),p++}}},state:i}}function Kd(s){let e=new v0(s),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(r){n.camera=r,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(r){e.setupView(t,r)},pushLight:function(r){t.push(r)},pushShadow:function(r){i.push(r)}}}function y0(s){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),r;return n===void 0?(r=new Kd(s),e.set(t,[r])):i>=n.length?(r=new Kd(s),n.push(r)):r=n[i],r},dispose:function(){e=new WeakMap}}}function x0(s,e,t){let i=new Bn,n=new Q,r=new Q,a=new ft,o=new bo({depthPacking:cd}),l=new So,h={},c=t.maxTextureSize,u={[qs]:ri,[ri]:qs,[ct]:ct},d=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new tt;m.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new xe(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let v=this.type;function y(b,I){let E=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Si(n.x,n.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(I,null,E,d,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(I,null,E,p,g,null)}function x(b,I,E,P){let O=null,k=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(k!==void 0)O=k;else if(O=E.isPointLight===!0?l:o,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let D=O.uuid,G=I.uuid,B=h[D];B===void 0&&(B={},h[D]=B);let X=B[G];X===void 0&&(X=O.clone(),B[G]=X,I.addEventListener("dispose",S)),O=X}return O.visible=I.visible,O.wireframe=I.wireframe,O.side=P===Qi?I.shadowSide!==null?I.shadowSide:I.side:I.shadowSide!==null?I.shadowSide:u[I.side],O.alphaMap=I.alphaMap,O.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,O.map=I.map,O.clipShadows=I.clipShadows,O.clippingPlanes=I.clippingPlanes,O.clipIntersection=I.clipIntersection,O.displacementMap=I.displacementMap,O.displacementScale=I.displacementScale,O.displacementBias=I.displacementBias,O.wireframeLinewidth=I.wireframeLinewidth,O.linewidth=I.linewidth,E.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(s.properties.get(O).light=E),O}function _(b,I,E,P,O){if(b.visible===!1)return;if(b.layers.test(I.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===Qi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let D=e.update(b),G=b.material;if(Array.isArray(G)){let B=D.groups;for(let X=0,j=B.length;X<j;X++){let ee=B[X],J=G[ee.materialIndex];if(J&&J.visible){let pe=x(b,J,P,O);b.onBeforeShadow(s,b,I,E,D,pe,ee),s.renderBufferDirect(E,null,D,pe,b,ee),b.onAfterShadow(s,b,I,E,D,pe,ee)}}}else if(G.visible){let B=x(b,G,P,O);b.onBeforeShadow(s,b,I,E,D,B,null),s.renderBufferDirect(E,null,D,B,b,null),b.onAfterShadow(s,b,I,E,D,B,null)}}let k=b.children;for(let D=0,G=k.length;D<G;D++)_(k[D],I,E,P,O)}function S(b){b.target.removeEventListener("dispose",S);for(let I in h){let E=h[I],P=b.target.uuid;P in E&&(E[P].dispose(),delete E[P])}}this.render=function(b,I,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let P=s.getRenderTarget(),O=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Gn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let G=v!==Qi&&this.type===Qi,B=v===Qi&&this.type!==Qi;for(let X=0,j=b.length;X<j;X++){let ee=b[X],J=ee.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;n.copy(J.mapSize);let pe=J.getFrameExtents();if(n.multiply(pe),r.copy(J.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/pe.x),n.x=r.x*pe.x,J.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/pe.y),n.y=r.y*pe.y,J.mapSize.y=r.y)),J.map===null||G===!0||B===!0){let me=this.type!==Qi?{minFilter:Zi,magFilter:Zi}:{};J.map!==null&&J.map.dispose(),J.map=new Si(n.x,n.y,me),J.map.texture.name=ee.name+".shadowMap",J.camera.updateProjectionMatrix()}s.setRenderTarget(J.map),s.clear();let ge=J.getViewportCount();for(let me=0;me<ge;me++){let Me=J.getViewport(me);a.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),D.viewport(a),J.updateMatrices(ee,me),i=J.getFrustum(),_(I,E,J.camera,ee,this.type)}J.isPointLightShadow!==!0&&this.type===Qi&&y(J,E),J.needsUpdate=!1}v=this.type,f.needsUpdate=!1,s.setRenderTarget(P,O,k)}}var _0={[Uo]:Fo,[Oo]:ko,[zo]:Ho,[Kr]:Bo,[Fo]:Uo,[ko]:Oo,[Ho]:zo,[Bo]:Kr};function M0(s,e){let t=new function(){let M=!1,C=new ft,F=null,L=new ft(0,0,0,0);return{setMask:function(Y){F===Y||M||(s.colorMask(Y,Y,Y,Y),F=Y)},setLocked:function(Y){M=Y},setClear:function(Y,H,V,se,ue){ue===!0&&(Y*=se,H*=se,V*=se),C.set(Y,H,V,se),L.equals(C)===!1&&(s.clearColor(Y,H,V,se),L.copy(C))},reset:function(){M=!1,F=null,L.set(-1,0,0,0)}}},i=new function(){let M=!1,C=!1,F=null,L=null,Y=null;return{setReversed:function(H){if(C!==H){let V=e.get("EXT_clip_control");H?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT),C=H;let se=Y;Y=null,this.setClear(se)}},getReversed:function(){return C},setTest:function(H){H?oe(s.DEPTH_TEST):ne(s.DEPTH_TEST)},setMask:function(H){F===H||M||(s.depthMask(H),F=H)},setFunc:function(H){if(C&&(H=_0[H]),L!==H){switch(H){case Uo:s.depthFunc(s.NEVER);break;case Fo:s.depthFunc(s.ALWAYS);break;case Oo:s.depthFunc(s.LESS);break;case Kr:s.depthFunc(s.LEQUAL);break;case zo:s.depthFunc(s.EQUAL);break;case Bo:s.depthFunc(s.GEQUAL);break;case ko:s.depthFunc(s.GREATER);break;case Ho:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}L=H}},setLocked:function(H){M=H},setClear:function(H){Y!==H&&(C&&(H=1-H),s.clearDepth(H),Y=H)},reset:function(){M=!1,F=null,L=null,Y=null,C=!1}}},n=new function(){let M=!1,C=null,F=null,L=null,Y=null,H=null,V=null,se=null,ue=null;return{setTest:function(re){M||(re?oe(s.STENCIL_TEST):ne(s.STENCIL_TEST))},setMask:function(re){C===re||M||(s.stencilMask(re),C=re)},setFunc:function(re,ye,Ee){F===re&&L===ye&&Y===Ee||(s.stencilFunc(re,ye,Ee),F=re,L=ye,Y=Ee)},setOp:function(re,ye,Ee){H===re&&V===ye&&se===Ee||(s.stencilOp(re,ye,Ee),H=re,V=ye,se=Ee)},setLocked:function(re){M=re},setClear:function(re){ue!==re&&(s.clearStencil(re),ue=re)},reset:function(){M=!1,C=null,F=null,L=null,Y=null,H=null,V=null,se=null,ue=null}}},r=new WeakMap,a=new WeakMap,o={},l={},h=new WeakMap,c=[],u=null,d=!1,p=null,m=null,g=null,f=null,v=null,y=null,x=null,_=new he(0,0,0),S=0,b=!1,I=null,E=null,P=null,O=null,k=null,D=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,B=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=B>=1):X.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=B>=2);let j=null,ee={},J=s.getParameter(s.SCISSOR_BOX),pe=s.getParameter(s.VIEWPORT),ge=new ft().fromArray(J),me=new ft().fromArray(pe);function Me(M,C,F,L){let Y=new Uint8Array(4),H=s.createTexture();s.bindTexture(M,H),s.texParameteri(M,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(M,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let V=0;V<F;V++)M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY?s.texImage3D(C,0,s.RGBA,1,1,L,0,s.RGBA,s.UNSIGNED_BYTE,Y):s.texImage2D(C+V,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Y);return H}let te={};function oe(M){o[M]!==!0&&(s.enable(M),o[M]=!0)}function ne(M){o[M]!==!1&&(s.disable(M),o[M]=!1)}te[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),te[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),te[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),oe(s.DEPTH_TEST),i.setFunc(Kr),w(!1),z(Sh),oe(s.CULL_FACE),T(Gn);let we={[Zs]:s.FUNC_ADD,[Nu]:s.FUNC_SUBTRACT,[Uu]:s.FUNC_REVERSE_SUBTRACT};we[Fu]=s.MIN,we[Ou]=s.MAX;let Ge={[Yr]:s.ZERO,[Zr]:s.ONE,[zu]:s.SRC_COLOR,[ku]:s.SRC_ALPHA,[ju]:s.SRC_ALPHA_SATURATE,[Wu]:s.DST_COLOR,[Gu]:s.DST_ALPHA,[Bu]:s.ONE_MINUS_SRC_COLOR,[Hu]:s.ONE_MINUS_SRC_ALPHA,[Xu]:s.ONE_MINUS_DST_COLOR,[Vu]:s.ONE_MINUS_DST_ALPHA,[qu]:s.CONSTANT_COLOR,[Yu]:s.ONE_MINUS_CONSTANT_COLOR,[Zu]:s.CONSTANT_ALPHA,[Ku]:s.ONE_MINUS_CONSTANT_ALPHA};function T(M,C,F,L,Y,H,V,se,ue,re){if(M!==Gn){if(d===!1&&(oe(s.BLEND),d=!0),M===No)Y=Y||C,H=H||F,V=V||L,C===m&&Y===v||(s.blendEquationSeparate(we[C],we[Y]),m=C,v=Y),F===g&&L===f&&H===y&&V===x||(s.blendFuncSeparate(Ge[F],Ge[L],Ge[H],Ge[V]),g=F,f=L,y=H,x=V),se.equals(_)!==!1&&ue===S||(s.blendColor(se.r,se.g,se.b,ue),_.copy(se),S=ue),p=M,b=!1;else if(M!==p||re!==b){if(m===Zs&&v===Zs||(s.blendEquation(s.FUNC_ADD),m=Zs,v=Zs),re)switch(M){case qr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ys:s.blendFunc(s.ONE,s.ONE);break;case wh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Eh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case qr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}g=null,f=null,y=null,x=null,_.set(0,0,0),S=0,p=M,b=re}}else d===!0&&(ne(s.BLEND),d=!1)}function w(M){I!==M&&(M?s.frontFace(s.CW):s.frontFace(s.CCW),I=M)}function z(M){M!==Pu?(oe(s.CULL_FACE),M!==E&&(M===Sh?s.cullFace(s.BACK):M===Lu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ne(s.CULL_FACE),E=M}function N(M,C,F){M?(oe(s.POLYGON_OFFSET_FILL),O===C&&k===F||(s.polygonOffset(C,F),O=C,k=F)):ne(s.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:oe,disable:ne,bindFramebuffer:function(M,C){return l[M]!==C&&(s.bindFramebuffer(M,C),l[M]=C,M===s.DRAW_FRAMEBUFFER&&(l[s.FRAMEBUFFER]=C),M===s.FRAMEBUFFER&&(l[s.DRAW_FRAMEBUFFER]=C),!0)},drawBuffers:function(M,C){let F=c,L=!1;if(M){F=h.get(C),F===void 0&&(F=[],h.set(C,F));let Y=M.textures;if(F.length!==Y.length||F[0]!==s.COLOR_ATTACHMENT0){for(let H=0,V=Y.length;H<V;H++)F[H]=s.COLOR_ATTACHMENT0+H;F.length=Y.length,L=!0}}else F[0]!==s.BACK&&(F[0]=s.BACK,L=!0);L&&s.drawBuffers(F)},useProgram:function(M){return u!==M&&(s.useProgram(M),u=M,!0)},setBlending:T,setMaterial:function(M,C){M.side===ct?ne(s.CULL_FACE):oe(s.CULL_FACE);let F=M.side===ri;C&&(F=!F),w(F),M.blending===qr&&M.transparent===!1?T(Gn):T(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),i.setFunc(M.depthFunc),i.setTest(M.depthTest),i.setMask(M.depthWrite),t.setMask(M.colorWrite);let L=M.stencilWrite;n.setTest(L),L&&(n.setMask(M.stencilWriteMask),n.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),n.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),N(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?oe(s.SAMPLE_ALPHA_TO_COVERAGE):ne(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:z,setLineWidth:function(M){M!==P&&(G&&s.lineWidth(M),P=M)},setPolygonOffset:N,setScissorTest:function(M){M?oe(s.SCISSOR_TEST):ne(s.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=s.TEXTURE0+D-1),j!==M&&(s.activeTexture(M),j=M)},bindTexture:function(M,C,F){F===void 0&&(F=j===null?s.TEXTURE0+D-1:j);let L=ee[F];L===void 0&&(L={type:void 0,texture:void 0},ee[F]=L),L.type===M&&L.texture===C||(j!==F&&(s.activeTexture(F),j=F),s.bindTexture(M,C||te[M]),L.type=M,L.texture=C)},unbindTexture:function(){let M=ee[j];M!==void 0&&M.type!==void 0&&(s.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{s.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{s.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{s.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,C){let F=a.get(C);F===void 0&&(F=new WeakMap,a.set(C,F));let L=F.get(M);L===void 0&&(L=s.getUniformBlockIndex(C,M.name),F.set(M,L))},uniformBlockBinding:function(M,C){let F=a.get(C).get(M);r.get(C)!==F&&(s.uniformBlockBinding(C,F,M.__bindingPointIndex),r.set(C,F))},texStorage2D:function(){try{s.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{s.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{s.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{s.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){ge.equals(M)===!1&&(s.scissor(M.x,M.y,M.z,M.w),ge.copy(M))},viewport:function(M){me.equals(M)===!1&&(s.viewport(M.x,M.y,M.z,M.w),me.copy(M))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),i.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),o={},j=null,ee={},l={},h=new WeakMap,c=[],u=null,d=!1,p=null,m=null,g=null,f=null,v=null,y=null,x=null,_=new he(0,0,0),S=0,b=!1,I=null,E=null,P=null,O=null,k=null,ge.set(0,0,s.canvas.width,s.canvas.height),me.set(0,0,s.canvas.width,s.canvas.height),t.reset(),i.reset(),n.reset()}}}function b0(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new Q,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,w){return p?new OffscreenCanvas(T,w):wr("canvas")}function g(T,w,z){let N=1,M=Ge(T);if((M.width>z||M.height>z)&&(N=z/Math.max(M.width,M.height)),N<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let C=Math.floor(N*M.width),F=Math.floor(N*M.height);u===void 0&&(u=m(C,F));let L=w?m(C,F):u;return L.width=C,L.height=F,L.getContext("2d").drawImage(T,0,0,C,F),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+C+"x"+F+")."),L}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),T}return T}function f(T){return T.generateMipmaps}function v(T){s.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(T,w,z,N,M=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let C=w;if(w===s.RED&&(z===s.FLOAT&&(C=s.R32F),z===s.HALF_FLOAT&&(C=s.R16F),z===s.UNSIGNED_BYTE&&(C=s.R8)),w===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(C=s.R8UI),z===s.UNSIGNED_SHORT&&(C=s.R16UI),z===s.UNSIGNED_INT&&(C=s.R32UI),z===s.BYTE&&(C=s.R8I),z===s.SHORT&&(C=s.R16I),z===s.INT&&(C=s.R32I)),w===s.RG&&(z===s.FLOAT&&(C=s.RG32F),z===s.HALF_FLOAT&&(C=s.RG16F),z===s.UNSIGNED_BYTE&&(C=s.RG8)),w===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(C=s.RG8UI),z===s.UNSIGNED_SHORT&&(C=s.RG16UI),z===s.UNSIGNED_INT&&(C=s.RG32UI),z===s.BYTE&&(C=s.RG8I),z===s.SHORT&&(C=s.RG16I),z===s.INT&&(C=s.RG32I)),w===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(C=s.RGB8UI),z===s.UNSIGNED_SHORT&&(C=s.RGB16UI),z===s.UNSIGNED_INT&&(C=s.RGB32UI),z===s.BYTE&&(C=s.RGB8I),z===s.SHORT&&(C=s.RGB16I),z===s.INT&&(C=s.RGB32I)),w===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(C=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(C=s.RGBA16UI),z===s.UNSIGNED_INT&&(C=s.RGBA32UI),z===s.BYTE&&(C=s.RGBA8I),z===s.SHORT&&(C=s.RGBA16I),z===s.INT&&(C=s.RGBA32I)),w===s.RGB&&(z===s.UNSIGNED_INT_5_9_9_9_REV&&(C=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(C=s.R11F_G11F_B10F)),w===s.RGBA){let F=M?br:it.getTransfer(N);z===s.FLOAT&&(C=s.RGBA32F),z===s.HALF_FLOAT&&(C=s.RGBA16F),z===s.UNSIGNED_BYTE&&(C=F===lt?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(C=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(C=s.RGB5_A1)}return C!==s.R16F&&C!==s.R32F&&C!==s.RG16F&&C!==s.RG32F&&C!==s.RGBA16F&&C!==s.RGBA32F||e.get("EXT_color_buffer_float"),C}function _(T,w){let z;return T?w===null||w===os||w===Qs?z=s.DEPTH24_STENCIL8:w===zi?z=s.DEPTH32F_STENCIL8:w===Js&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===os||w===Qs?z=s.DEPTH_COMPONENT24:w===zi?z=s.DEPTH_COMPONENT32F:w===Js&&(z=s.DEPTH_COMPONENT16),z}function S(T,w){return f(T)===!0||T.isFramebufferTexture&&T.minFilter!==Zi&&T.minFilter!==Ht?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function b(T){let w=T.target;w.removeEventListener("dispose",b),(function(z){let N=i.get(z);if(N.__webglInit===void 0)return;let M=z.source,C=d.get(M);if(C){let F=C[N.__cacheKey];F.usedTimes--,F.usedTimes===0&&E(z),Object.keys(C).length===0&&d.delete(M)}i.remove(z)})(w),w.isVideoTexture&&c.delete(w)}function I(T){let w=T.target;w.removeEventListener("dispose",I),(function(z){let N=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(N.__webglFramebuffer[C]))for(let F=0;F<N.__webglFramebuffer[C].length;F++)s.deleteFramebuffer(N.__webglFramebuffer[C][F]);else s.deleteFramebuffer(N.__webglFramebuffer[C]);N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer[C])}else{if(Array.isArray(N.__webglFramebuffer))for(let C=0;C<N.__webglFramebuffer.length;C++)s.deleteFramebuffer(N.__webglFramebuffer[C]);else s.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&s.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let C=0;C<N.__webglColorRenderbuffer.length;C++)N.__webglColorRenderbuffer[C]&&s.deleteRenderbuffer(N.__webglColorRenderbuffer[C]);N.__webglDepthRenderbuffer&&s.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let M=z.textures;for(let C=0,F=M.length;C<F;C++){let L=i.get(M[C]);L.__webglTexture&&(s.deleteTexture(L.__webglTexture),a.memory.textures--),i.remove(M[C])}i.remove(z)})(w)}function E(T){let w=i.get(T);s.deleteTexture(w.__webglTexture);let z=T.source;delete d.get(z)[w.__cacheKey],a.memory.textures--}let P=0;function O(T,w){let z=i.get(T);if(T.isVideoTexture&&(function(N){let M=a.render.frame;c.get(N)!==M&&(c.set(N,M),N.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){let N=T.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(N.complete!==!1)return void ee(z,T,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+w)}let k={[Ni]:s.REPEAT,[Ds]:s.CLAMP_TO_EDGE,[Qa]:s.MIRRORED_REPEAT},D={[Zi]:s.NEAREST,[ad]:s.NEAREST_MIPMAP_NEAREST,[$r]:s.NEAREST_MIPMAP_LINEAR,[Ht]:s.LINEAR,[Xo]:s.LINEAR_MIPMAP_NEAREST,[hi]:s.LINEAR_MIPMAP_LINEAR},G={[pd]:s.NEVER,[xd]:s.ALWAYS,[md]:s.LESS,[oc]:s.LEQUAL,[fd]:s.EQUAL,[yd]:s.GEQUAL,[gd]:s.GREATER,[vd]:s.NOTEQUAL};function B(T,w){if(w.type!==zi||e.has("OES_texture_float_linear")!==!1||w.magFilter!==Ht&&w.magFilter!==Xo&&w.magFilter!==$r&&w.magFilter!==hi&&w.minFilter!==Ht&&w.minFilter!==Xo&&w.minFilter!==$r&&w.minFilter!==hi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,k[w.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,k[w.wrapT]),T!==s.TEXTURE_3D&&T!==s.TEXTURE_2D_ARRAY||s.texParameteri(T,s.TEXTURE_WRAP_R,k[w.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,D[w.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,D[w.minFilter]),w.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,G[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Zi||w.minFilter!==$r&&w.minFilter!==hi||w.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function X(T,w){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",b));let N=w.source,M=d.get(N);M===void 0&&(M={},d.set(N,M));let C=(function(F){let L=[];return L.push(F.wrapS),L.push(F.wrapT),L.push(F.wrapR||0),L.push(F.magFilter),L.push(F.minFilter),L.push(F.anisotropy),L.push(F.internalFormat),L.push(F.format),L.push(F.type),L.push(F.generateMipmaps),L.push(F.premultiplyAlpha),L.push(F.flipY),L.push(F.unpackAlignment),L.push(F.colorSpace),L.join()})(w);if(C!==T.__cacheKey){M[C]===void 0&&(M[C]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),M[C].usedTimes++;let F=M[T.__cacheKey];F!==void 0&&(M[T.__cacheKey].usedTimes--,F.usedTimes===0&&E(w)),T.__cacheKey=C,T.__webglTexture=M[C].texture}return z}function j(T,w,z){return Math.floor(Math.floor(T/z)/w)}function ee(T,w,z){let N=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(N=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(N=s.TEXTURE_3D);let M=X(T,w),C=w.source;t.bindTexture(N,T.__webglTexture,s.TEXTURE0+z);let F=i.get(C);if(C.version!==F.__version||M===!0){t.activeTexture(s.TEXTURE0+z);let L=it.getPrimaries(it.workingColorSpace),Y=w.colorSpace===tn?null:it.getPrimaries(w.colorSpace),H=w.colorSpace===tn||L===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let V=g(w.image,!1,n.maxTextureSize);V=we(w,V);let se=r.convert(w.format,w.colorSpace),ue=r.convert(w.type),re,ye=x(w.internalFormat,se,ue,w.colorSpace,w.isVideoTexture);B(N,w);let Ee=w.mipmaps,Ie=w.isVideoTexture!==!0,Ke=F.__version===void 0||M===!0,st=C.dataReady,rt=S(w,V);if(w.isDepthTexture)ye=_(w.format===ea,w.type),Ke&&(Ie?t.texStorage2D(s.TEXTURE_2D,1,ye,V.width,V.height):t.texImage2D(s.TEXTURE_2D,0,ye,V.width,V.height,0,se,ue,null));else if(w.isDataTexture)if(Ee.length>0){Ie&&Ke&&t.texStorage2D(s.TEXTURE_2D,rt,ye,Ee[0].width,Ee[0].height);for(let fe=0,Pe=Ee.length;fe<Pe;fe++)re=Ee[fe],Ie?st&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,re.width,re.height,se,ue,re.data):t.texImage2D(s.TEXTURE_2D,fe,ye,re.width,re.height,0,se,ue,re.data);w.generateMipmaps=!1}else Ie?(Ke&&t.texStorage2D(s.TEXTURE_2D,rt,ye,V.width,V.height),st&&(function(fe,Pe,Ze,jt){let be=fe.updateRanges;if(be.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe.width,Pe.height,Ze,jt,Pe.data);else{be.sort((U,Ut)=>U.start-Ut.start);let at=0;for(let U=1;U<be.length;U++){let Ut=be[at],qt=be[U],_t=Ut.start+Ut.count,jn=j(qt.start,Pe.width,4),qn=j(Ut.start,Pe.width,4);qt.start<=_t+1&&jn===qn&&j(qt.start+qt.count-1,Pe.width,4)===jn?Ut.count=Math.max(Ut.count,qt.start+qt.count-Ut.start):(++at,be[at]=qt)}be.length=at+1;let Je=s.getParameter(s.UNPACK_ROW_LENGTH),Ai=s.getParameter(s.UNPACK_SKIP_PIXELS),on=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,Pe.width);for(let U=0,Ut=be.length;U<Ut;U++){let qt=be[U],_t=Math.floor(qt.start/4),jn=Math.ceil(qt.count/4),qn=_t%Pe.width,hr=Math.floor(_t/Pe.width),Ma=jn;s.pixelStorei(s.UNPACK_SKIP_PIXELS,qn),s.pixelStorei(s.UNPACK_SKIP_ROWS,hr),t.texSubImage2D(s.TEXTURE_2D,0,qn,hr,Ma,1,Ze,jt,Pe.data)}fe.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Je),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ai),s.pixelStorei(s.UNPACK_SKIP_ROWS,on)}})(w,V,se,ue)):t.texImage2D(s.TEXTURE_2D,0,ye,V.width,V.height,0,se,ue,V.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ie&&Ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,rt,ye,Ee[0].width,Ee[0].height,V.depth);for(let fe=0,Pe=Ee.length;fe<Pe;fe++)if(re=Ee[fe],w.format!==Bt)if(se!==null)if(Ie){if(st)if(w.layerUpdates.size>0){let Ze=pc(re.width,re.height,w.format,w.type);for(let jt of w.layerUpdates){let be=re.data.subarray(jt*Ze/re.data.BYTES_PER_ELEMENT,(jt+1)*Ze/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,jt,re.width,re.height,1,se,be)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,re.width,re.height,V.depth,se,re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,ye,re.width,re.height,V.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?st&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,re.width,re.height,V.depth,se,ue,re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,fe,ye,re.width,re.height,V.depth,0,se,ue,re.data)}else{Ie&&Ke&&t.texStorage2D(s.TEXTURE_2D,rt,ye,Ee[0].width,Ee[0].height);for(let fe=0,Pe=Ee.length;fe<Pe;fe++)re=Ee[fe],w.format!==Bt?se!==null?Ie?st&&t.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,re.width,re.height,se,re.data):t.compressedTexImage2D(s.TEXTURE_2D,fe,ye,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?st&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,re.width,re.height,se,ue,re.data):t.texImage2D(s.TEXTURE_2D,fe,ye,re.width,re.height,0,se,ue,re.data)}else if(w.isDataArrayTexture)if(Ie){if(Ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,rt,ye,V.width,V.height,V.depth),st)if(w.layerUpdates.size>0){let fe=pc(V.width,V.height,w.format,w.type);for(let Pe of w.layerUpdates){let Ze=V.data.subarray(Pe*fe/V.data.BYTES_PER_ELEMENT,(Pe+1)*fe/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Pe,V.width,V.height,1,se,ue,Ze)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,se,ue,V.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ye,V.width,V.height,V.depth,0,se,ue,V.data);else if(w.isData3DTexture)Ie?(Ke&&t.texStorage3D(s.TEXTURE_3D,rt,ye,V.width,V.height,V.depth),st&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,se,ue,V.data)):t.texImage3D(s.TEXTURE_3D,0,ye,V.width,V.height,V.depth,0,se,ue,V.data);else if(w.isFramebufferTexture){if(Ke)if(Ie)t.texStorage2D(s.TEXTURE_2D,rt,ye,V.width,V.height);else{let fe=V.width,Pe=V.height;for(let Ze=0;Ze<rt;Ze++)t.texImage2D(s.TEXTURE_2D,Ze,ye,fe,Pe,0,se,ue,null),fe>>=1,Pe>>=1}}else if(Ee.length>0){if(Ie&&Ke){let fe=Ge(Ee[0]);t.texStorage2D(s.TEXTURE_2D,rt,ye,fe.width,fe.height)}for(let fe=0,Pe=Ee.length;fe<Pe;fe++)re=Ee[fe],Ie?st&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,se,ue,re):t.texImage2D(s.TEXTURE_2D,fe,ye,se,ue,re);w.generateMipmaps=!1}else if(Ie){if(Ke){let fe=Ge(V);t.texStorage2D(s.TEXTURE_2D,rt,ye,fe.width,fe.height)}st&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,se,ue,V)}else t.texImage2D(s.TEXTURE_2D,0,ye,se,ue,V);f(w)&&v(N),F.__version=C.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function J(T,w,z,N,M,C){let F=r.convert(z.format,z.colorSpace),L=r.convert(z.type),Y=x(z.internalFormat,F,L,z.colorSpace),H=i.get(w),V=i.get(z);if(V.__renderTarget=w,!H.__hasExternalTextures){let se=Math.max(1,w.width>>C),ue=Math.max(1,w.height>>C);M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY?t.texImage3D(M,C,Y,se,ue,w.depth,0,F,L,null):t.texImage2D(M,C,Y,se,ue,0,F,L,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),ne(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,N,M,V.__webglTexture,0,oe(w)):(M===s.TEXTURE_2D||M>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,N,M,V.__webglTexture,C),t.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(T,w,z){if(s.bindRenderbuffer(s.RENDERBUFFER,T),w.depthBuffer){let N=w.depthTexture,M=N&&N.isDepthTexture?N.type:null,C=_(w.stencilBuffer,M),F=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,L=oe(w);ne(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,L,C,w.width,w.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,L,C,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,C,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,F,s.RENDERBUFFER,T)}else{let N=w.textures;for(let M=0;M<N.length;M++){let C=N[M],F=r.convert(C.format,C.colorSpace),L=r.convert(C.type),Y=x(C.internalFormat,F,L,C.colorSpace),H=oe(w);z&&ne(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,H,Y,w.width,w.height):ne(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,H,Y,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Y,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ge(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,T),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(w.depthTexture);z.__renderTarget=w,z.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let N=z.__webglTexture,M=oe(w);if(w.depthTexture.format===Qr)ne(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,N,0,M):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,N,0);else{if(w.depthTexture.format!==ea)throw new Error("Unknown depthTexture format");ne(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,N,0,M):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,N,0)}}function me(T){let w=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let N=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),N){let M=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,N.removeEventListener("dispose",M)};N.addEventListener("dispose",M),w.__depthDisposeCallback=M}w.__boundDepthTexture=N}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let N=T.texture.mipmaps;N&&N.length>0?ge(w.__webglFramebuffer[0],T):ge(w.__webglFramebuffer,T)}else if(z){w.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[N]),w.__webglDepthbuffer[N]===void 0)w.__webglDepthbuffer[N]=s.createRenderbuffer(),pe(w.__webglDepthbuffer[N],T,!1);else{let M=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer[N];s.bindRenderbuffer(s.RENDERBUFFER,C),s.framebufferRenderbuffer(s.FRAMEBUFFER,M,s.RENDERBUFFER,C)}}else{let N=T.texture.mipmaps;if(N&&N.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),pe(w.__webglDepthbuffer,T,!1);else{let M=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,C),s.framebufferRenderbuffer(s.FRAMEBUFFER,M,s.RENDERBUFFER,C)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}let Me=[],te=[];function oe(T){return Math.min(n.maxSamples,T.samples)}function ne(T){let w=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function we(T,w){let z=T.colorSpace,N=T.format,M=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==ts&&z!==tn&&(it.getTransfer(z)===lt?N===Bt&&M===en||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function Ge(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=function(){let T=P;return T>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+n.maxTextures),P+=1,T},this.resetTextureUnits=function(){P=0},this.setTexture2D=O,this.setTexture2DArray=function(T,w){let z=i.get(T);T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version?ee(z,T,w):t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+w)},this.setTexture3D=function(T,w){let z=i.get(T);T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version?ee(z,T,w):t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+w)},this.setTextureCube=function(T,w){let z=i.get(T);T.version>0&&z.__version!==T.version?(function(N,M,C){if(M.image.length!==6)return;let F=X(N,M),L=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+C);let Y=i.get(L);if(L.version!==Y.__version||F===!0){t.activeTexture(s.TEXTURE0+C);let H=it.getPrimaries(it.workingColorSpace),V=M.colorSpace===tn?null:it.getPrimaries(M.colorSpace),se=M.colorSpace===tn||H===V?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ue=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,ye=[];for(let be=0;be<6;be++)ye[be]=ue||re?re?M.image[be].image:M.image[be]:g(M.image[be],!0,n.maxCubemapSize),ye[be]=we(M,ye[be]);let Ee=ye[0],Ie=r.convert(M.format,M.colorSpace),Ke=r.convert(M.type),st=x(M.internalFormat,Ie,Ke,M.colorSpace),rt=M.isVideoTexture!==!0,fe=Y.__version===void 0||F===!0,Pe=L.dataReady,Ze,jt=S(M,Ee);if(B(s.TEXTURE_CUBE_MAP,M),ue){rt&&fe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,jt,st,Ee.width,Ee.height);for(let be=0;be<6;be++){Ze=ye[be].mipmaps;for(let at=0;at<Ze.length;at++){let Je=Ze[at];M.format!==Bt?Ie!==null?rt?Pe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,0,0,Je.width,Je.height,Ie,Je.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,st,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,0,0,Je.width,Je.height,Ie,Ke,Je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,st,Je.width,Je.height,0,Ie,Ke,Je.data)}}}else{if(Ze=M.mipmaps,rt&&fe){Ze.length>0&&jt++;let be=Ge(ye[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,jt,st,be.width,be.height)}for(let be=0;be<6;be++)if(re){rt?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ye[be].width,ye[be].height,Ie,Ke,ye[be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,st,ye[be].width,ye[be].height,0,Ie,Ke,ye[be].data);for(let at=0;at<Ze.length;at++){let Je=Ze[at].image[be].image;rt?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,0,0,Je.width,Je.height,Ie,Ke,Je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,st,Je.width,Je.height,0,Ie,Ke,Je.data)}}else{rt?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Ie,Ke,ye[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,st,Ie,Ke,ye[be]);for(let at=0;at<Ze.length;at++){let Je=Ze[at];rt?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,0,0,Ie,Ke,Je.image[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,st,Ie,Ke,Je.image[be])}}}f(M)&&v(s.TEXTURE_CUBE_MAP),Y.__version=L.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version})(z,T,w):t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+w)},this.rebindTextures=function(T,w,z){let N=i.get(T);w!==void 0&&J(N.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&me(T)},this.setupRenderTarget=function(T){let w=T.texture,z=i.get(T),N=i.get(w);T.addEventListener("dispose",I);let M=T.textures,C=T.isWebGLCubeRenderTarget===!0,F=M.length>1;if(F||(N.__webglTexture===void 0&&(N.__webglTexture=s.createTexture()),N.__version=w.version,a.memory.textures++),C){z.__webglFramebuffer=[];for(let L=0;L<6;L++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[L]=[];for(let Y=0;Y<w.mipmaps.length;Y++)z.__webglFramebuffer[L][Y]=s.createFramebuffer()}else z.__webglFramebuffer[L]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let L=0;L<w.mipmaps.length;L++)z.__webglFramebuffer[L]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(F)for(let L=0,Y=M.length;L<Y;L++){let H=i.get(M[L]);H.__webglTexture===void 0&&(H.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&ne(T)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let L=0;L<M.length;L++){let Y=M[L];z.__webglColorRenderbuffer[L]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[L]);let H=r.convert(Y.format,Y.colorSpace),V=r.convert(Y.type),se=x(Y.internalFormat,H,V,Y.colorSpace,T.isXRRenderTarget===!0),ue=oe(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,se,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+L,s.RENDERBUFFER,z.__webglColorRenderbuffer[L])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),pe(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(C){t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture),B(s.TEXTURE_CUBE_MAP,w);for(let L=0;L<6;L++)if(w.mipmaps&&w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)J(z.__webglFramebuffer[L][Y],T,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+L,Y);else J(z.__webglFramebuffer[L],T,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);f(w)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(F){for(let L=0,Y=M.length;L<Y;L++){let H=M[L],V=i.get(H),se=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,V.__webglTexture),B(se,H),J(z.__webglFramebuffer,T,H,s.COLOR_ATTACHMENT0+L,se,0),f(H)&&v(se)}t.unbindTexture()}else{let L=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(L=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(L,N.__webglTexture),B(L,w),w.mipmaps&&w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)J(z.__webglFramebuffer[Y],T,w,s.COLOR_ATTACHMENT0,L,Y);else J(z.__webglFramebuffer,T,w,s.COLOR_ATTACHMENT0,L,0);f(w)&&v(L),t.unbindTexture()}T.depthBuffer&&me(T)},this.updateRenderTargetMipmap=function(T){let w=T.textures;for(let z=0,N=w.length;z<N;z++){let M=w[z];if(f(M)){let C=y(T),F=i.get(M).__webglTexture;t.bindTexture(C,F),v(C),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(ne(T)===!1){let w=T.textures,z=T.width,N=T.height,M=s.COLOR_BUFFER_BIT,C=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=i.get(T),L=w.length>1;if(L)for(let H=0;H<w.length;H++)t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+H,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,F.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+H,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer);let Y=T.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let H=0;H<w.length;H++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(M|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(M|=s.STENCIL_BUFFER_BIT)),L){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,F.__webglColorRenderbuffer[H]);let V=i.get(w[H]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,V,0)}s.blitFramebuffer(0,0,z,N,0,0,z,N,M,s.NEAREST),l===!0&&(Me.length=0,te.length=0,Me.push(s.COLOR_ATTACHMENT0+H),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Me.push(C),te.push(C),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,te)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),L)for(let H=0;H<w.length;H++){t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+H,s.RENDERBUFFER,F.__webglColorRenderbuffer[H]);let V=i.get(w[H]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,F.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+H,s.TEXTURE_2D,V,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let w=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ne}function S0(s,e){return{convert:function(t,i=tn){let n,r=it.getTransfer(i);if(t===en)return s.UNSIGNED_BYTE;if(t===qo)return s.UNSIGNED_SHORT_4_4_4_4;if(t===Yo)return s.UNSIGNED_SHORT_5_5_5_1;if(t===Ch)return s.UNSIGNED_INT_5_9_9_9_REV;if(t===Ih)return s.UNSIGNED_INT_10F_11F_11F_REV;if(t===Ah)return s.BYTE;if(t===Rh)return s.SHORT;if(t===Js)return s.UNSIGNED_SHORT;if(t===jo)return s.INT;if(t===os)return s.UNSIGNED_INT;if(t===zi)return s.FLOAT;if(t===$s)return s.HALF_FLOAT;if(t===od)return s.ALPHA;if(t===ld)return s.RGB;if(t===Bt)return s.RGBA;if(t===Qr)return s.DEPTH_COMPONENT;if(t===ea)return s.DEPTH_STENCIL;if(t===Zo)return s.RED;if(t===Ko)return s.RED_INTEGER;if(t===hd)return s.RG;if(t===Ph)return s.RG_INTEGER;if(t===Lh)return s.RGBA_INTEGER;if(t===Jo||t===$o||t===Qo||t===el)if(r===lt){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===Jo)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===$o)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Qo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===el)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===Jo)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===$o)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Qo)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===el)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Dh||t===Nh||t===Uh||t===Fh){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===Dh)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Nh)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Uh)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Fh)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Oh||t===zh||t===Bh){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===Oh||t===zh)return r===lt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===Bh)return r===lt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===kh||t===Hh||t===Gh||t===Vh||t===Wh||t===Xh||t===jh||t===qh||t===Yh||t===Zh||t===Kh||t===Jh||t===$h||t===Qh){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===kh)return r===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Hh)return r===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Gh)return r===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Vh)return r===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Wh)return r===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Xh)return r===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===jh)return r===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===qh)return r===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Yh)return r===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Zh)return r===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Kh)return r===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Jh)return r===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===$h)return r===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Qh)return r===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===ec||t===tc||t===ic){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===ec)return r===lt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===tc)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===ic)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===nc||t===sc||t===rc||t===ac){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===nc)return n.COMPRESSED_RED_RGTC1_EXT;if(t===sc)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===rc)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===ac)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Qs?s.UNSIGNED_INT_24_8:s[t]!==void 0?s[t]:null}}}var Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Nr(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ht({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xe(new At(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends vn{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,p=null,m=null,g=typeof XRWebGLBinding<"u",f=new Tc,v={},y=t.getContextAttributes(),x=null,_=null,S=[],b=[],I=new Q,E=null,P=new zt;P.viewport=new ft;let O=new zt;O.viewport=new ft;let k=[P,O],D=new Do,G=null,B=null;function X(te){let oe=b.indexOf(te.inputSource);if(oe===-1)return;let ne=S[oe];ne!==void 0&&(ne.update(te.inputSource,te.frame,h||a),ne.dispatchEvent({type:te.type,data:te.inputSource}))}function j(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",j),n.removeEventListener("inputsourceschange",ee);for(let te=0;te<S.length;te++){let oe=b[te];oe!==null&&(b[te]=null,S[te].disconnect(oe))}G=null,B=null,f.reset();for(let te in v)delete v[te];e.setRenderTarget(x),p=null,d=null,u=null,n=null,_=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}function ee(te){for(let oe=0;oe<te.removed.length;oe++){let ne=te.removed[oe],we=b.indexOf(ne);we>=0&&(b[we]=null,S[we].disconnect(ne))}for(let oe=0;oe<te.added.length;oe++){let ne=te.added[oe],we=b.indexOf(ne);if(we===-1){for(let T=0;T<S.length;T++){if(T>=b.length){b.push(ne),we=T;break}if(b[T]===null){b[T]=ne,we=T;break}}if(we===-1)break}let Ge=S[we];Ge&&Ge.connect(ne)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let oe=S[te];return oe===void 0&&(oe=new zs,S[te]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(te){let oe=S[te];return oe===void 0&&(oe=new zs,S[te]=oe),oe.getGripSpace()},this.getHand=function(te){let oe=S[te];return oe===void 0&&(oe=new zs,S[te]=oe),oe.getHandSpace()},this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(te){h=te},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(te){if(n=te,n!==null){if(x=e.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",j),n.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ne=null,we=null;y.depth&&(we=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=y.stencil?ea:Qr,ne=y.stencil?Qs:os);let Ge={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ge),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Si(d.textureWidth,d.textureHeight,{format:Bt,type:en,depthTexture:new Dr(d.textureWidth,d.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,t,oe),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Si(p.framebufferWidth,p.framebufferHeight,{format:Bt,type:en,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),Me.setContext(n),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let J=new A,pe=new A;function ge(te,oe){oe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(oe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(n===null)return;let oe=te.near,ne=te.far;f.texture!==null&&(f.depthNear>0&&(oe=f.depthNear),f.depthFar>0&&(ne=f.depthFar)),D.near=O.near=P.near=oe,D.far=O.far=P.far=ne,G===D.near&&B===D.far||(n.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,B=D.far),D.layers.mask=6|te.layers.mask,P.layers.mask=3&D.layers.mask,O.layers.mask=5&D.layers.mask;let we=te.parent,Ge=D.cameras;ge(D,we);for(let T=0;T<Ge.length;T++)ge(Ge[T],we);Ge.length===2?(function(T,w,z){J.setFromMatrixPosition(w.matrixWorld),pe.setFromMatrixPosition(z.matrixWorld);let N=J.distanceTo(pe),M=w.projectionMatrix.elements,C=z.projectionMatrix.elements,F=M[14]/(M[10]-1),L=M[14]/(M[10]+1),Y=(M[9]+1)/M[5],H=(M[9]-1)/M[5],V=(M[8]-1)/M[0],se=(C[8]+1)/C[0],ue=F*V,re=F*se,ye=N/(-V+se),Ee=ye*-V;if(w.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(Ee),T.translateZ(ye),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),M[10]===-1)T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let Ie=F+ye,Ke=L+ye,st=ue-Ee,rt=re+(N-Ee),fe=Y*L/Ke*Ie,Pe=H*L/Ke*Ie;T.projectionMatrix.makePerspective(st,rt,fe,Pe,Ie,Ke),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}})(D,P,O):D.projectionMatrix.copy(P.projectionMatrix),(function(T,w,z){z===null?T.matrix.copy(w.matrixWorld):(T.matrix.copy(z.matrixWorld),T.matrix.invert(),T.matrix.multiply(w.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*Ns*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(te,D,we)},this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(te){return v[te]};let me=null,Me=new Jd;Me.setAnimationLoop(function(te,oe){if(c=oe.getViewerPose(h||a),m=oe,c!==null){let ne=c.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let we=!1;ne.length!==D.cameras.length&&(D.cameras.length=0,we=!0);for(let T=0;T<ne.length;T++){let w=ne[T],z=null;if(p!==null)z=p.getViewport(w);else{let M=u.getViewSubImage(d,w);z=M.viewport,T===0&&(e.setRenderTargetTextures(_,M.colorTexture,M.depthStencilTexture),e.setRenderTarget(_))}let N=k[T];N===void 0&&(N=new zt,N.layers.enable(T),N.viewport=new ft,k[T]=N),N.matrix.fromArray(w.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(w.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(z.x,z.y,z.width,z.height),T===0&&(D.matrix.copy(N.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),we===!0&&D.cameras.push(N)}let Ge=n.enabledFeatures;if(Ge&&Ge.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let T=u.getDepthInformation(ne[0]);T&&T.isValid&&T.texture&&f.init(T,n.renderState)}if(Ge&&Ge.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let T=0;T<ne.length;T++){let w=ne[T].camera;if(w){let z=v[w];z||(z=new Nr,v[w]=z);let N=u.getCameraImage(w);z.sourceTexture=N}}}}for(let ne=0;ne<S.length;ne++){let we=b[ne],Ge=S[ne];we!==null&&Ge!==void 0&&Ge.update(we,oe,h||a)}me&&me(te,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),m=null}),this.setAnimationLoop=function(te){me=te},this.dispose=function(){}}},us=new ai,w0=new Ue;function E0(s,e){function t(n,r){n.matrixAutoUpdate===!0&&n.updateMatrix(),r.value.copy(n.matrix)}function i(n,r){n.opacity.value=r.opacity,r.color&&n.diffuse.value.copy(r.color),r.emissive&&n.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(n.map.value=r.map,t(r.map,n.mapTransform)),r.alphaMap&&(n.alphaMap.value=r.alphaMap,t(r.alphaMap,n.alphaMapTransform)),r.bumpMap&&(n.bumpMap.value=r.bumpMap,t(r.bumpMap,n.bumpMapTransform),n.bumpScale.value=r.bumpScale,r.side===ri&&(n.bumpScale.value*=-1)),r.normalMap&&(n.normalMap.value=r.normalMap,t(r.normalMap,n.normalMapTransform),n.normalScale.value.copy(r.normalScale),r.side===ri&&n.normalScale.value.negate()),r.displacementMap&&(n.displacementMap.value=r.displacementMap,t(r.displacementMap,n.displacementMapTransform),n.displacementScale.value=r.displacementScale,n.displacementBias.value=r.displacementBias),r.emissiveMap&&(n.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,n.emissiveMapTransform)),r.specularMap&&(n.specularMap.value=r.specularMap,t(r.specularMap,n.specularMapTransform)),r.alphaTest>0&&(n.alphaTest.value=r.alphaTest);let a=e.get(r),o=a.envMap,l=a.envMapRotation;o&&(n.envMap.value=o,us.copy(l),us.x*=-1,us.y*=-1,us.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),n.envMapRotation.value.setFromMatrix4(w0.makeRotationFromEuler(us)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=r.reflectivity,n.ior.value=r.ior,n.refractionRatio.value=r.refractionRatio),r.lightMap&&(n.lightMap.value=r.lightMap,n.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,n.lightMapTransform)),r.aoMap&&(n.aoMap.value=r.aoMap,n.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,r){r.color.getRGB(n.fogColor.value,cc(s)),r.isFog?(n.fogNear.value=r.near,n.fogFar.value=r.far):r.isFogExp2&&(n.fogDensity.value=r.density)},refreshMaterialUniforms:function(n,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(n,r):r.isMeshToonMaterial?(i(n,r),(function(h,c){c.gradientMap&&(h.gradientMap.value=c.gradientMap)})(n,r)):r.isMeshPhongMaterial?(i(n,r),(function(h,c){h.specular.value.copy(c.specular),h.shininess.value=Math.max(c.shininess,1e-4)})(n,r)):r.isMeshStandardMaterial?(i(n,r),(function(h,c){h.metalness.value=c.metalness,c.metalnessMap&&(h.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,h.metalnessMapTransform)),h.roughness.value=c.roughness,c.roughnessMap&&(h.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,h.roughnessMapTransform)),c.envMap&&(h.envMapIntensity.value=c.envMapIntensity)})(n,r),r.isMeshPhysicalMaterial&&(function(h,c,u){h.ior.value=c.ior,c.sheen>0&&(h.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),h.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(h.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,h.sheenColorMapTransform)),c.sheenRoughnessMap&&(h.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,h.sheenRoughnessMapTransform))),c.clearcoat>0&&(h.clearcoat.value=c.clearcoat,h.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(h.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,h.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(h.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===ri&&h.clearcoatNormalScale.value.negate())),c.dispersion>0&&(h.dispersion.value=c.dispersion),c.iridescence>0&&(h.iridescence.value=c.iridescence,h.iridescenceIOR.value=c.iridescenceIOR,h.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(h.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,h.iridescenceMapTransform)),c.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),c.transmission>0&&(h.transmission.value=c.transmission,h.transmissionSamplerMap.value=u.texture,h.transmissionSamplerSize.value.set(u.width,u.height),c.transmissionMap&&(h.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,h.transmissionMapTransform)),h.thickness.value=c.thickness,c.thicknessMap&&(h.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=c.attenuationDistance,h.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(h.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(h.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=c.specularIntensity,h.specularColor.value.copy(c.specularColor),c.specularColorMap&&(h.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,h.specularColorMapTransform)),c.specularIntensityMap&&(h.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,h.specularIntensityMapTransform))})(n,r,l)):r.isMeshMatcapMaterial?(i(n,r),(function(h,c){c.matcap&&(h.matcap.value=c.matcap)})(n,r)):r.isMeshDepthMaterial?i(n,r):r.isMeshDistanceMaterial?(i(n,r),(function(h,c){let u=e.get(c).light;h.referencePosition.value.setFromMatrixPosition(u.matrixWorld),h.nearDistance.value=u.shadow.camera.near,h.farDistance.value=u.shadow.camera.far})(n,r)):r.isMeshNormalMaterial?i(n,r):r.isLineBasicMaterial?((function(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,c.map&&(h.map.value=c.map,t(c.map,h.mapTransform))})(n,r),r.isLineDashedMaterial&&(function(h,c){h.dashSize.value=c.dashSize,h.totalSize.value=c.dashSize+c.gapSize,h.scale.value=c.scale})(n,r)):r.isPointsMaterial?(function(h,c,u,d){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.size.value=c.size*u,h.scale.value=.5*d,c.map&&(h.map.value=c.map,t(c.map,h.uvTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)})(n,r,a,o):r.isSpriteMaterial?(function(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.rotation.value=c.rotation,c.map&&(h.map.value=c.map,t(c.map,h.mapTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)})(n,r):r.isShadowMaterial?(n.color.value.copy(r.color),n.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function T0(s,e,t,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,m){let g=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=m[f];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return m[f]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function h(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),s.deleteBuffer(n[d.id]),delete n[d.id],delete r[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&((function(f){let v=f.uniforms,y=0,x=16;for(let S=0,b=v.length;S<b;S++){let I=Array.isArray(v[S])?v[S]:[v[S]];for(let E=0,P=I.length;E<P;E++){let O=I[E],k=Array.isArray(O.value)?O.value:[O.value];for(let D=0,G=k.length;D<G;D++){let B=h(k[D]),X=y%x,j=X%B.boundary,ee=X+j;y+=j,ee!==0&&x-ee<B.storage&&(y+=x-ee),O.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=B.storage}}}let _=y%x;_>0&&(y+=x-_),f.__size=y,f.__cache={}})(u),p=(function(f){let v=(function(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=v;let y=s.createBuffer(),x=f.__size,_=f.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,x,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y})(u),n[u.id]=p,u.addEventListener("dispose",c));let m=d.program;i.updateUBOMapping(u,m);let g=e.render.frame;r[u.id]!==g&&((function(f){let v=n[f.id],y=f.uniforms,x=f.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let _=0,S=y.length;_<S;_++){let b=Array.isArray(y[_])?y[_]:[y[_]];for(let I=0,E=b.length;I<E;I++){let P=b[I];if(l(P,_,I,x)===!0){let O=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],D=0;for(let G=0;G<k.length;G++){let B=k[G],X=h(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,O+D,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,D),D+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(u),r[u.id]=g)},dispose:function(){for(let u in n)s.deleteBuffer(n[u]);a=[],n={},r={}}}}var rl=class{constructor(e={}){let{canvas:t=_d(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),g=new Int32Array(4),f=null,v=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=Ot;let b=0,I=0,E=null,P=-1,O=null,k=new ft,D=new ft,G=null,B=new he(0),X=0,j=t.width,ee=t.height,J=1,pe=null,ge=null,me=new ft(0,0,j,ee),Me=new ft(0,0,j,ee),te=!1,oe=new Bn,ne=!1,we=!1,Ge=new Ue,T=new A,w=new ft,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N=!1;function M(){return E===null?J:1}let C,F,L,Y,H,V,se,ue,re,ye,Ee,Ie,Ke,st,rt,fe,Pe,Ze,jt,be,at,Je,Ai,on,U=i;function Ut(R,W){return t.getContext(R,W)}try{let R={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",jn,!1),t.addEventListener("webglcontextrestored",qn,!1),t.addEventListener("webglcontextcreationerror",hr,!1),U===null){let W="webgl2";if(U=Ut(W,R),U===null)throw Ut(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}function qt(){C=new lf(U),C.init(),Je=new S0(U,C),F=new nf(U,C,e,Je),L=new M0(U,C),F.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),Y=new uf(U),H=new u0,V=new b0(U,C,L,H,F,Je,Y),se=new rf(_),ue=new of(_),re=new Jm(U),Ai=new ef(U,re),ye=new hf(U,re,Y,Ai),Ee=new pf(U,ye,re,Y),jt=new df(U,F,V),fe=new sf(H),Ie=new c0(_,se,ue,C,F,Ai,fe),Ke=new E0(_,H),st=new p0,rt=new y0(C),Ze=new Qm(_,se,ue,L,Ee,p,l),Pe=new x0(_,Ee,F),on=new T0(U,Y,F,L),be=new tf(U,C,Y),at=new cf(U,C,Y),Y.programs=Ie.programs,_.capabilities=F,_.extensions=C,_.properties=H,_.renderLists=st,_.shadowMap=Pe,_.state=L,_.info=Y}qt();let _t=new Ac(_,U);function jn(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function qn(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=Y.autoReset,W=Pe.enabled,Z=Pe.autoUpdate,$=Pe.needsUpdate,q=Pe.type;qt(),Y.autoReset=R,Pe.enabled=W,Pe.autoUpdate=Z,Pe.needsUpdate=$,Pe.type=q}function hr(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ma(R){let W=R.target;W.removeEventListener("dispose",Ma),(function(Z){(function($){let q=H.get($).programs;q!==void 0&&(q.forEach(function(ie){Ie.releaseProgram(ie)}),$.isShaderMaterial&&Ie.releaseShaderCache($))})(Z),H.remove(Z)})(W)}function Il(R,W,Z){R.transparent===!0&&R.side===ct&&R.forceSinglePass===!1?(R.side=ri,R.needsUpdate=!0,Sa(R,W,Z),R.side=qs,R.needsUpdate=!0,Sa(R,W,Z),R.side=ct):Sa(R,W,Z)}this.xr=_t,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=C.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=C.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R!==void 0&&(J=R,this.setSize(j,ee,!1))},this.getSize=function(R){return R.set(j,ee)},this.setSize=function(R,W,Z=!0){_t.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(j=R,ee=W,t.width=Math.floor(R*J),t.height=Math.floor(W*J),Z===!0&&(t.style.width=R+"px",t.style.height=W+"px"),this.setViewport(0,0,R,W))},this.getDrawingBufferSize=function(R){return R.set(j*J,ee*J).floor()},this.setDrawingBufferSize=function(R,W,Z){j=R,ee=W,J=Z,t.width=Math.floor(R*Z),t.height=Math.floor(W*Z),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(k)},this.getViewport=function(R){return R.copy(me)},this.setViewport=function(R,W,Z,$){R.isVector4?me.set(R.x,R.y,R.z,R.w):me.set(R,W,Z,$),L.viewport(k.copy(me).multiplyScalar(J).round())},this.getScissor=function(R){return R.copy(Me)},this.setScissor=function(R,W,Z,$){R.isVector4?Me.set(R.x,R.y,R.z,R.w):Me.set(R,W,Z,$),L.scissor(D.copy(Me).multiplyScalar(J).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(R){L.setScissorTest(te=R)},this.setOpaqueSort=function(R){pe=R},this.setTransparentSort=function(R){ge=R},this.getClearColor=function(R){return R.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,Z=!0){let $=0;if(R){let q=!1;if(E!==null){let ie=E.texture.format;q=ie===Lh||ie===Ph||ie===Ko}if(q){let ie=E.texture.type,ve=ie===en||ie===os||ie===Js||ie===Qs||ie===qo||ie===Yo,_e=Ze.getClearColor(),Te=Ze.getClearAlpha(),De=_e.r,Fe=_e.g,Ne=_e.b;ve?(m[0]=De,m[1]=Fe,m[2]=Ne,m[3]=Te,U.clearBufferuiv(U.COLOR,0,m)):(g[0]=De,g[1]=Fe,g[2]=Ne,g[3]=Te,U.clearBufferiv(U.COLOR,0,g))}else $|=U.COLOR_BUFFER_BIT}W&&($|=U.DEPTH_BUFFER_BIT),Z&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",jn,!1),t.removeEventListener("webglcontextrestored",qn,!1),t.removeEventListener("webglcontextcreationerror",hr,!1),Ze.dispose(),st.dispose(),rt.dispose(),H.dispose(),se.dispose(),ue.dispose(),Ee.dispose(),Ai.dispose(),on.dispose(),Ie.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Wc),_t.removeEventListener("sessionend",Xc),Yn.stop()},this.renderBufferDirect=function(R,W,Z,$,q,ie){W===null&&(W=z);let ve=q.isMesh&&q.matrixWorld.determinant()<0,_e=(function($e,Mt,kt,Xe,ze){Mt.isScene!==!0&&(Mt=z),V.resetTextureUnits();let Ri=Mt.fog,Dl=Xe.isMeshStandardMaterial?Mt.environment:null,wa=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ts,Rn=(Xe.isMeshStandardMaterial?ue:se).get(Xe.envMap||Dl),Vi=Xe.vertexColors===!0&&!!kt.attributes.color&&kt.attributes.color.itemSize===4,gs=!!kt.attributes.tangent&&(!!Xe.normalMap||Xe.anisotropy>0),ln=!!kt.morphAttributes.position,Nl=!!kt.morphAttributes.normal,vs=!!kt.morphAttributes.color,Jc=_n;Xe.toneMapped&&(E!==null&&E.isXRRenderTarget!==!0||(Jc=_.toneMapping));let $c=kt.morphAttributes.position||kt.morphAttributes.normal||kt.morphAttributes.color,dm=$c!==void 0?$c.length:0,Qe=H.get(Xe),pm=v.state.lights;if(ne===!0&&(we===!0||$e!==O)){let Mi=$e===O&&Xe.id===P;fe.setState(Xe,$e,Mi)}let Ci=!1;Xe.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==pm.state.version||Qe.outputColorSpace!==wa||ze.isBatchedMesh&&Qe.batching===!1?Ci=!0:ze.isBatchedMesh||Qe.batching!==!0?ze.isBatchedMesh&&Qe.batchingColor===!0&&ze.colorTexture===null||ze.isBatchedMesh&&Qe.batchingColor===!1&&ze.colorTexture!==null||ze.isInstancedMesh&&Qe.instancing===!1?Ci=!0:ze.isInstancedMesh||Qe.instancing!==!0?ze.isSkinnedMesh&&Qe.skinning===!1?Ci=!0:ze.isSkinnedMesh||Qe.skinning!==!0?ze.isInstancedMesh&&Qe.instancingColor===!0&&ze.instanceColor===null||ze.isInstancedMesh&&Qe.instancingColor===!1&&ze.instanceColor!==null||ze.isInstancedMesh&&Qe.instancingMorph===!0&&ze.morphTexture===null||ze.isInstancedMesh&&Qe.instancingMorph===!1&&ze.morphTexture!==null||Qe.envMap!==Rn||Xe.fog===!0&&Qe.fog!==Ri?Ci=!0:Qe.numClippingPlanes===void 0||Qe.numClippingPlanes===fe.numPlanes&&Qe.numIntersection===fe.numIntersection?(Qe.vertexAlphas!==Vi||Qe.vertexTangents!==gs||Qe.morphTargets!==ln||Qe.morphNormals!==Nl||Qe.morphColors!==vs||Qe.toneMapping!==Jc||Qe.morphTargetsCount!==dm)&&(Ci=!0):Ci=!0:Ci=!0:Ci=!0:Ci=!0:(Ci=!0,Qe.__version=Xe.version);let Zn=Qe.currentProgram;Ci===!0&&(Zn=Sa(Xe,Mt,ze));let Qc=!1,cr=!1,Ul=!1,It=Zn.getUniforms(),Cn=Qe.uniforms;if(L.useProgram(Zn.program)&&(Qc=!0,cr=!0,Ul=!0),Xe.id!==P&&(P=Xe.id,cr=!0),Qc||O!==$e){L.buffers.depth.getReversed()&&$e.reversedDepth!==!0&&($e._reversedDepth=!0,$e.updateProjectionMatrix()),It.setValue(U,"projectionMatrix",$e.projectionMatrix),It.setValue(U,"viewMatrix",$e.matrixWorldInverse);let Mi=It.map.cameraPosition;Mi!==void 0&&Mi.setValue(U,T.setFromMatrixPosition($e.matrixWorld)),F.logarithmicDepthBuffer&&It.setValue(U,"logDepthBufFC",2/(Math.log($e.far+1)/Math.LN2)),(Xe.isMeshPhongMaterial||Xe.isMeshToonMaterial||Xe.isMeshLambertMaterial||Xe.isMeshBasicMaterial||Xe.isMeshStandardMaterial||Xe.isShaderMaterial)&&It.setValue(U,"isOrthographic",$e.isOrthographicCamera===!0),O!==$e&&(O=$e,cr=!0,Ul=!0)}if(ze.isSkinnedMesh){It.setOptional(U,ze,"bindMatrix"),It.setOptional(U,ze,"bindMatrixInverse");let Mi=ze.skeleton;Mi&&(Mi.boneTexture===null&&Mi.computeBoneTexture(),It.setValue(U,"boneTexture",Mi.boneTexture,V))}ze.isBatchedMesh&&(It.setOptional(U,ze,"batchingTexture"),It.setValue(U,"batchingTexture",ze._matricesTexture,V),It.setOptional(U,ze,"batchingIdTexture"),It.setValue(U,"batchingIdTexture",ze._indirectTexture,V),It.setOptional(U,ze,"batchingColorTexture"),ze._colorsTexture!==null&&It.setValue(U,"batchingColorTexture",ze._colorsTexture,V));let Fl=kt.morphAttributes;Fl.position===void 0&&Fl.normal===void 0&&Fl.color===void 0||jt.update(ze,kt,Zn),(cr||Qe.receiveShadow!==ze.receiveShadow)&&(Qe.receiveShadow=ze.receiveShadow,It.setValue(U,"receiveShadow",ze.receiveShadow)),Xe.isMeshGouraudMaterial&&Xe.envMap!==null&&(Cn.envMap.value=Rn,Cn.flipEnvMap.value=Rn.isCubeTexture&&Rn.isRenderTargetTexture===!1?-1:1),Xe.isMeshStandardMaterial&&Xe.envMap===null&&Mt.environment!==null&&(Cn.envMapIntensity.value=Mt.environmentIntensity),cr&&(It.setValue(U,"toneMappingExposure",_.toneMappingExposure),Qe.needsLights&&(Ii=Ul,(Wi=Cn).ambientLightColor.needsUpdate=Ii,Wi.lightProbe.needsUpdate=Ii,Wi.directionalLights.needsUpdate=Ii,Wi.directionalLightShadows.needsUpdate=Ii,Wi.pointLights.needsUpdate=Ii,Wi.pointLightShadows.needsUpdate=Ii,Wi.spotLights.needsUpdate=Ii,Wi.spotLightShadows.needsUpdate=Ii,Wi.rectAreaLights.needsUpdate=Ii,Wi.hemisphereLights.needsUpdate=Ii),Ri&&Xe.fog===!0&&Ke.refreshFogUniforms(Cn,Ri),Ke.refreshMaterialUniforms(Cn,Xe,J,ee,v.state.transmissionRenderTarget[$e.id]),tr.upload(U,Zc(Qe),Cn,V));var Wi,Ii;if(Xe.isShaderMaterial&&Xe.uniformsNeedUpdate===!0&&(tr.upload(U,Zc(Qe),Cn,V),Xe.uniformsNeedUpdate=!1),Xe.isSpriteMaterial&&It.setValue(U,"center",ze.center),It.setValue(U,"modelViewMatrix",ze.modelViewMatrix),It.setValue(U,"normalMatrix",ze.normalMatrix),It.setValue(U,"modelMatrix",ze.matrixWorld),Xe.isShaderMaterial||Xe.isRawShaderMaterial){let Mi=Xe.uniformsGroups;for(let Ol=0,mm=Mi.length;Ol<mm;Ol++){let eu=Mi[Ol];on.update(eu,Zn),on.bind(eu,Zn)}}return Zn})(R,W,Z,$,q);L.setMaterial($,ve);let Te=Z.index,De=1;if($.wireframe===!0){if(Te=ye.getWireframeAttribute(Z),Te===void 0)return;De=2}let Fe=Z.drawRange,Ne=Z.attributes.position,We=Fe.start*De,gt=(Fe.start+Fe.count)*De;ie!==null&&(We=Math.max(We,ie.start*De),gt=Math.min(gt,(ie.start+ie.count)*De)),Te!==null?(We=Math.max(We,0),gt=Math.min(gt,Te.count)):Ne!=null&&(We=Math.max(We,0),gt=Math.min(gt,Ne.count));let Et=gt-We;if(Et<0||Et===1/0)return;let Ct;Ai.setup(q,$,_e,Z,Te);let vt=be;if(Te!==null&&(Ct=re.get(Te),vt=at,vt.setIndex(Ct)),q.isMesh)$.wireframe===!0?(L.setLineWidth($.wireframeLinewidth*M()),vt.setMode(U.LINES)):vt.setMode(U.TRIANGLES);else if(q.isLine){let $e=$.linewidth;$e===void 0&&($e=1),L.setLineWidth($e*M()),q.isLineSegments?vt.setMode(U.LINES):q.isLineLoop?vt.setMode(U.LINE_LOOP):vt.setMode(U.LINE_STRIP)}else q.isPoints?vt.setMode(U.POINTS):q.isSprite&&vt.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(C.get("WEBGL_multi_draw"))vt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let $e=q._multiDrawStarts,Mt=q._multiDrawCounts,kt=q._multiDrawCount,Xe=Te?re.get(Te).bytesPerElement:1,ze=H.get($).currentProgram.getUniforms();for(let Ri=0;Ri<kt;Ri++)ze.setValue(U,"_gl_DrawID",Ri),vt.render($e[Ri]/Xe,Mt[Ri])}else if(q.isInstancedMesh)vt.renderInstances(We,Et,q.count);else if(Z.isInstancedBufferGeometry){let $e=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Mt=Math.min(Z.instanceCount,$e);vt.renderInstances(We,Et,Mt)}else vt.render(We,Et)},this.compile=function(R,W,Z=null){Z===null&&(Z=R),v=rt.get(Z),v.init(W),x.push(v),Z.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),R!==Z&&R.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights();let $=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ie=q.material;if(ie)if(Array.isArray(ie))for(let ve=0;ve<ie.length;ve++){let _e=ie[ve];Il(_e,Z,q),$.add(_e)}else Il(ie,Z,q),$.add(ie)}),v=x.pop(),$},this.compileAsync=function(R,W,Z=null){let $=this.compile(R,W,Z);return new Promise(q=>{function ie(){$.forEach(function(ve){H.get(ve).currentProgram.isReady()&&$.delete(ve)}),$.size!==0?setTimeout(ie,10):q(R)}C.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Pl=null;function Wc(){Yn.stop()}function Xc(){Yn.start()}let Yn=new Jd;function Ll(R,W,Z,$){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||oe.intersectsSprite(R)){$&&w.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ge);let ie=Ee.update(R),ve=R.material;ve.visible&&f.push(R,ie,ve,Z,w.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||oe.intersectsObject(R))){let ie=Ee.update(R),ve=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),w.copy(R.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),w.copy(ie.boundingSphere.center)),w.applyMatrix4(R.matrixWorld).applyMatrix4(Ge)),Array.isArray(ve)){let _e=ie.groups;for(let Te=0,De=_e.length;Te<De;Te++){let Fe=_e[Te],Ne=ve[Fe.materialIndex];Ne&&Ne.visible&&f.push(R,ie,Ne,Z,w.z,Fe)}}else ve.visible&&f.push(R,ie,ve,Z,w.z,null)}}let q=R.children;for(let ie=0,ve=q.length;ie<ve;ie++)Ll(q[ie],W,Z,$)}function jc(R,W,Z,$){let q=R.opaque,ie=R.transmissive,ve=R.transparent;v.setupLightsView(Z),ne===!0&&fe.setGlobalState(_.clippingPlanes,Z),$&&L.viewport(k.copy($)),q.length>0&&ba(q,W,Z),ie.length>0&&ba(ie,W,Z),ve.length>0&&ba(ve,W,Z),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function qc(R,W,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[$.id]===void 0&&(v.state.transmissionRenderTarget[$.id]=new Si(1,1,{generateMipmaps:!0,type:C.has("EXT_color_buffer_half_float")||C.has("EXT_color_buffer_float")?$s:en,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let q=v.state.transmissionRenderTarget[$.id],ie=$.viewport||k;q.setSize(ie.z*_.transmissionResolutionScale,ie.w*_.transmissionResolutionScale);let ve=_.getRenderTarget(),_e=_.getActiveCubeFace(),Te=_.getActiveMipmapLevel();_.setRenderTarget(q),_.getClearColor(B),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),N&&Ze.render(Z);let De=_.toneMapping;_.toneMapping=_n;let Fe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),v.setupLightsView($),ne===!0&&fe.setGlobalState(_.clippingPlanes,$),ba(R,Z,$),V.updateMultisampleRenderTarget(q),V.updateRenderTargetMipmap(q),C.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let We=0,gt=W.length;We<gt;We++){let Et=W[We],Ct=Et.object,vt=Et.geometry,$e=Et.material,Mt=Et.group;if($e.side===ct&&Ct.layers.test($.layers)){let kt=$e.side;$e.side=ri,$e.needsUpdate=!0,Yc(Ct,Z,$,vt,$e,Mt),$e.side=kt,$e.needsUpdate=!0,Ne=!0}}Ne===!0&&(V.updateMultisampleRenderTarget(q),V.updateRenderTargetMipmap(q))}_.setRenderTarget(ve,_e,Te),_.setClearColor(B,X),Fe!==void 0&&($.viewport=Fe),_.toneMapping=De}function ba(R,W,Z){let $=W.isScene===!0?W.overrideMaterial:null;for(let q=0,ie=R.length;q<ie;q++){let ve=R[q],_e=ve.object,Te=ve.geometry,De=ve.group,Fe=ve.material;Fe.allowOverride===!0&&$!==null&&(Fe=$),_e.layers.test(Z.layers)&&Yc(_e,W,Z,Te,Fe,De)}}function Yc(R,W,Z,$,q,ie){R.onBeforeRender(_,W,Z,$,q,ie),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(_,W,Z,$,R,ie),q.transparent===!0&&q.side===ct&&q.forceSinglePass===!1?(q.side=ri,q.needsUpdate=!0,_.renderBufferDirect(Z,W,$,q,R,ie),q.side=qs,q.needsUpdate=!0,_.renderBufferDirect(Z,W,$,q,R,ie),q.side=ct):_.renderBufferDirect(Z,W,$,q,R,ie),R.onAfterRender(_,W,Z,$,q,ie)}function Sa(R,W,Z){W.isScene!==!0&&(W=z);let $=H.get(R),q=v.state.lights,ie=v.state.shadowsArray,ve=q.state.version,_e=Ie.getParameters(R,q.state,ie,W,Z),Te=Ie.getProgramCacheKey(_e),De=$.programs;$.environment=R.isMeshStandardMaterial?W.environment:null,$.fog=W.fog,$.envMap=(R.isMeshStandardMaterial?ue:se).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,De===void 0&&(R.addEventListener("dispose",Ma),De=new Map,$.programs=De);let Fe=De.get(Te);if(Fe!==void 0){if($.currentProgram===Fe&&$.lightsStateVersion===ve)return Kc(R,_e),Fe}else _e.uniforms=Ie.getUniforms(R),R.onBeforeCompile(_e,_),Fe=Ie.acquireProgram(_e,Te),De.set(Te,Fe),$.uniforms=_e.uniforms;let Ne=$.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(Ne.clippingPlanes=fe.uniform),Kc(R,_e),$.needsLights=(function(We){return We.isMeshLambertMaterial||We.isMeshToonMaterial||We.isMeshPhongMaterial||We.isMeshStandardMaterial||We.isShadowMaterial||We.isShaderMaterial&&We.lights===!0})(R),$.lightsStateVersion=ve,$.needsLights&&(Ne.ambientLightColor.value=q.state.ambient,Ne.lightProbe.value=q.state.probe,Ne.directionalLights.value=q.state.directional,Ne.directionalLightShadows.value=q.state.directionalShadow,Ne.spotLights.value=q.state.spot,Ne.spotLightShadows.value=q.state.spotShadow,Ne.rectAreaLights.value=q.state.rectArea,Ne.ltc_1.value=q.state.rectAreaLTC1,Ne.ltc_2.value=q.state.rectAreaLTC2,Ne.pointLights.value=q.state.point,Ne.pointLightShadows.value=q.state.pointShadow,Ne.hemisphereLights.value=q.state.hemi,Ne.directionalShadowMap.value=q.state.directionalShadowMap,Ne.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ne.spotShadowMap.value=q.state.spotShadowMap,Ne.spotLightMatrix.value=q.state.spotLightMatrix,Ne.spotLightMap.value=q.state.spotLightMap,Ne.pointShadowMap.value=q.state.pointShadowMap,Ne.pointShadowMatrix.value=q.state.pointShadowMatrix),$.currentProgram=Fe,$.uniformsList=null,Fe}function Zc(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=tr.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Kc(R,W){let Z=H.get(R);Z.outputColorSpace=W.outputColorSpace,Z.batching=W.batching,Z.batchingColor=W.batchingColor,Z.instancing=W.instancing,Z.instancingColor=W.instancingColor,Z.instancingMorph=W.instancingMorph,Z.skinning=W.skinning,Z.morphTargets=W.morphTargets,Z.morphNormals=W.morphNormals,Z.morphColors=W.morphColors,Z.morphTargetsCount=W.morphTargetsCount,Z.numClippingPlanes=W.numClippingPlanes,Z.numIntersection=W.numClipIntersection,Z.vertexAlphas=W.vertexAlphas,Z.vertexTangents=W.vertexTangents,Z.toneMapping=W.toneMapping}Yn.setAnimationLoop(function(R){Pl&&Pl(R)}),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(R){Pl=R,_t.setAnimationLoop(R),R===null?Yn.stop():Yn.start()},_t.addEventListener("sessionstart",Wc),_t.addEventListener("sessionend",Xc),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(W),W=_t.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,W,E),v=rt.get(R,x.length),v.init(W),x.push(v),Ge.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),oe.setFromProjectionMatrix(Ge,gn,W.reversedDepth),we=this.localClippingEnabled,ne=fe.init(this.clippingPlanes,we),f=st.get(R,y.length),f.init(),y.push(f),_t.enabled===!0&&_t.isPresenting===!0){let ie=_.xr.getDepthSensingMesh();ie!==null&&Ll(ie,W,-1/0,_.sortObjects)}Ll(R,W,0,_.sortObjects),f.finish(),_.sortObjects===!0&&f.sort(pe,ge),N=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,N&&Ze.addToRenderList(f,R),this.info.render.frame++,ne===!0&&fe.beginShadows();let Z=v.state.shadowsArray;Pe.render(Z,R,W),ne===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=f.opaque,q=f.transmissive;if(v.setupLights(),W.isArrayCamera){let ie=W.cameras;if(q.length>0)for(let ve=0,_e=ie.length;ve<_e;ve++)qc($,q,R,ie[ve]);N&&Ze.render(R);for(let ve=0,_e=ie.length;ve<_e;ve++){let Te=ie[ve];jc(f,R,Te,Te.viewport)}}else q.length>0&&qc($,q,R,W),N&&Ze.render(R),jc(f,R,W);E!==null&&I===0&&(V.updateMultisampleRenderTarget(E),V.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(_,R,W),Ai.resetDefaultState(),P=-1,O=null,x.pop(),x.length>0?(v=x[x.length-1],ne===!0&&fe.setGlobalState(_.clippingPlanes,v.state.camera)):v=null,y.pop(),f=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,W,Z){let $=H.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),H.get(R.texture).__webglTexture=W,H.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let Z=H.get(R);Z.__webglFramebuffer=W,Z.__useDefaultFramebuffer=W===void 0};let hm=U.createFramebuffer();this.setRenderTarget=function(R,W=0,Z=0){E=R,b=W,I=Z;let $=!0,q=null,ie=!1,ve=!1;if(R){let _e=H.get(R);if(_e.__useDefaultFramebuffer!==void 0)L.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(_e.__webglFramebuffer===void 0)V.setupRenderTarget(R);else if(_e.__hasExternalTextures)V.rebindTextures(R,H.get(R.texture).__webglTexture,H.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Fe=R.depthTexture;if(_e.__boundDepthTexture!==Fe){if(Fe!==null&&H.has(Fe)&&(R.width!==Fe.image.width||R.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(R)}}let Te=R.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ve=!0);let De=H.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(q=Array.isArray(De[W])?De[W][Z]:De[W],ie=!0):q=R.samples>0&&V.useMultisampledRTT(R)===!1?H.get(R).__webglMultisampledFramebuffer:Array.isArray(De)?De[Z]:De,k.copy(R.viewport),D.copy(R.scissor),G=R.scissorTest}else k.copy(me).multiplyScalar(J).floor(),D.copy(Me).multiplyScalar(J).floor(),G=te;if(Z!==0&&(q=hm),L.bindFramebuffer(U.FRAMEBUFFER,q)&&$&&L.drawBuffers(R,q),L.viewport(k),L.scissor(D),L.setScissorTest(G),ie){let _e=H.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,_e.__webglTexture,Z)}else if(ve){let _e=W;for(let Te=0;Te<R.textures.length;Te++){let De=H.get(R.textures[Te]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Te,De.__webglTexture,Z,_e)}}else if(R!==null&&Z!==0){let _e=H.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_e.__webglTexture,Z)}P=-1},this.readRenderTargetPixels=function(R,W,Z,$,q,ie,ve,_e=0){if(!R||!R.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=H.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te){L.bindFramebuffer(U.FRAMEBUFFER,Te);try{let De=R.textures[_e],Fe=De.format,Ne=De.type;if(!F.textureFormatReadable(Fe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(Ne))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=R.width-$&&Z>=0&&Z<=R.height-q&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_e),U.readPixels(W,Z,$,q,Je.convert(Fe),Je.convert(Ne),ie))}finally{let De=E!==null?H.get(E).__webglFramebuffer:null;L.bindFramebuffer(U.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(R,W,Z,$,q,ie,ve,_e=0){if(!R||!R.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=H.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te){if(W>=0&&W<=R.width-$&&Z>=0&&Z<=R.height-q){L.bindFramebuffer(U.FRAMEBUFFER,Te);let De=R.textures[_e],Fe=De.format,Ne=De.type;if(!F.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,We),U.bufferData(U.PIXEL_PACK_BUFFER,ie.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_e),U.readPixels(W,Z,$,q,Je.convert(Fe),Je.convert(Ne),0);let gt=E!==null?H.get(E).__webglFramebuffer:null;L.bindFramebuffer(U.FRAMEBUFFER,gt);let Et=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Md(U,Et,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,We),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ie),U.deleteBuffer(We),U.deleteSync(Et),ie}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,W=null,Z=0){let $=Math.pow(2,-Z),q=Math.floor(R.image.width*$),ie=Math.floor(R.image.height*$),ve=W!==null?W.x:0,_e=W!==null?W.y:0;V.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,ve,_e,q,ie),L.unbindTexture()};let cm=U.createFramebuffer(),um=U.createFramebuffer();this.copyTextureToTexture=function(R,W,Z=null,$=null,q=0,ie=null){let ve,_e,Te,De,Fe,Ne,We,gt,Et;ie===null&&(q!==0?(Us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=q,q=0):ie=0);let Ct=R.isCompressedTexture?R.mipmaps[ie]:R.image;if(Z!==null)ve=Z.max.x-Z.min.x,_e=Z.max.y-Z.min.y,Te=Z.isBox3?Z.max.z-Z.min.z:1,De=Z.min.x,Fe=Z.min.y,Ne=Z.isBox3?Z.min.z:0;else{let Vi=Math.pow(2,-q);ve=Math.floor(Ct.width*Vi),_e=Math.floor(Ct.height*Vi),Te=R.isDataArrayTexture?Ct.depth:R.isData3DTexture?Math.floor(Ct.depth*Vi):1,De=0,Fe=0,Ne=0}$!==null?(We=$.x,gt=$.y,Et=$.z):(We=0,gt=0,Et=0);let vt=Je.convert(W.format),$e=Je.convert(W.type),Mt;W.isData3DTexture?(V.setTexture3D(W,0),Mt=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(V.setTexture2DArray(W,0),Mt=U.TEXTURE_2D_ARRAY):(V.setTexture2D(W,0),Mt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);let kt=U.getParameter(U.UNPACK_ROW_LENGTH),Xe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ze=U.getParameter(U.UNPACK_SKIP_PIXELS),Ri=U.getParameter(U.UNPACK_SKIP_ROWS),Dl=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ct.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ct.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,De),U.pixelStorei(U.UNPACK_SKIP_ROWS,Fe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ne);let wa=R.isDataArrayTexture||R.isData3DTexture,Rn=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Vi=H.get(R),gs=H.get(W),ln=H.get(Vi.__renderTarget),Nl=H.get(gs.__renderTarget);L.bindFramebuffer(U.READ_FRAMEBUFFER,ln.__webglFramebuffer),L.bindFramebuffer(U.DRAW_FRAMEBUFFER,Nl.__webglFramebuffer);for(let vs=0;vs<Te;vs++)wa&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,H.get(R).__webglTexture,q,Ne+vs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,H.get(W).__webglTexture,ie,Et+vs)),U.blitFramebuffer(De,Fe,ve,_e,We,gt,ve,_e,U.DEPTH_BUFFER_BIT,U.NEAREST);L.bindFramebuffer(U.READ_FRAMEBUFFER,null),L.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||H.has(R)){let Vi=H.get(R),gs=H.get(W);L.bindFramebuffer(U.READ_FRAMEBUFFER,cm),L.bindFramebuffer(U.DRAW_FRAMEBUFFER,um);for(let ln=0;ln<Te;ln++)wa?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vi.__webglTexture,q,Ne+ln):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Vi.__webglTexture,q),Rn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gs.__webglTexture,ie,Et+ln):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gs.__webglTexture,ie),q!==0?U.blitFramebuffer(De,Fe,ve,_e,We,gt,ve,_e,U.COLOR_BUFFER_BIT,U.NEAREST):Rn?U.copyTexSubImage3D(Mt,ie,We,gt,Et+ln,De,Fe,ve,_e):U.copyTexSubImage2D(Mt,ie,We,gt,De,Fe,ve,_e);L.bindFramebuffer(U.READ_FRAMEBUFFER,null),L.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Rn?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Mt,ie,We,gt,Et,ve,_e,Te,vt,$e,Ct.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(Mt,ie,We,gt,Et,ve,_e,Te,vt,Ct.data):U.texSubImage3D(Mt,ie,We,gt,Et,ve,_e,Te,vt,$e,Ct):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ie,We,gt,ve,_e,vt,$e,Ct.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ie,We,gt,Ct.width,Ct.height,vt,Ct.data):U.texSubImage2D(U.TEXTURE_2D,ie,We,gt,ve,_e,vt,$e,Ct);U.pixelStorei(U.UNPACK_ROW_LENGTH,kt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Xe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ri),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Dl),ie===0&&W.generateMipmaps&&U.generateMipmap(Mt),L.unbindTexture()},this.initRenderTarget=function(R){H.get(R).__webglFramebuffer===void 0&&V.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?V.setTextureCube(R,0):R.isData3DTexture?V.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?V.setTexture2DArray(R,0):V.setTexture2D(R,0),L.unbindTexture()},this.resetState=function(){b=0,I=0,E=null,L.reset(),Ai.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var de={STEP:.008333333333333333,R:.5,GRAVITY:24,FALL_FACTOR:1.12,MAX_FALL:20,GLIDE_FALL:1.6,GLIDE_TIME:.8,MAX_SPEED:7.5,ACCEL_GROUND:30,FRICTION_GROUND:17,ACCEL_AIR:19,FRICTION_AIR:4,JUMP:9.4,COYOTE:.12,JUMP_BUFFER:.13,CRACKER_LIFE:.6,CRACKER_BACK:2.8,SWAY_PULL:62,SWAY_DAMP:5,SINK_PULL:46,SINK_DAMP:4.6,SLIDE:7,WIND_PUSH:34,GUST_GROUND:.45,BREAK_LIFE:.9,HATCH_WARN:.9},Se=(s,e,t)=>Math.max(e,Math.min(t,s));function Vn(s,e,t={x:0,y:0,z:0}){let i=s.move?Math.sin(2*Math.PI*(e/s.move.T+(s.move.phase||0))):0;return s.move&&s.move.rest&&(i=Math.sin(i*Math.PI/2)),t.x=s.x+(i?s.move.x*i:0),t.y=s.y+(i?s.move.y*i:0),t.z=s.z+(i?s.move.z*i:0),t}function Cc(s,e){let{on:t,off:i,phase:n=0}=s.cycle,r=((e+n)%(t+i)+t+i)%(t+i);return r<t?1-r/t:(t-r)/i}function Ic(s,e){if(!s.on)return 1;let t=((e+s.phase)%(s.on+s.off)+s.on+s.off)%(s.on+s.off);return Se(Math.min(t,s.on-t)/.4,0,1)}function ol(s,e,t={}){return t.angle=s.swing*Math.sin(2*Math.PI*(e/s.T+s.phase)),t.x=s.x+Math.sin(t.angle)*s.len,t.y=s.y-Math.cos(t.angle)*s.len,t.z=s.z,t}function A0(s,e){let t=s.platforms.map((n,r)=>({p:n,i:r})).filter(({p:n,i:r})=>!n.side&&r>=e.from&&r<=e.to),i={...e,pts:t.map(({p:n})=>[n.x,n.y,n.z]),s:[0],breaks:[]};for(let n=1;n<i.pts.length;n++)i.s.push(i.s[n-1]+Math.hypot(...i.pts[n].map((r,a)=>r-i.pts[n-1][a])));return i.total=i.s[i.s.length-1],e.kind!=="flood"&&e.kind!=="storm"&&s.platforms.forEach((n,r)=>{let a=ps(i,n.x,n.y,n.z);r!==e.to&&a.off<9&&(n.side||r>=e.from&&r<e.to)&&i.breaks.push([r,a.s+(n.round?n.w:n.d)*.3])}),i}function ps(s,e,t,i){let n=0,r=1/0;for(let a=1;a<s.pts.length;a++){let[o,l,h]=s.pts[a-1],[c,u,d]=s.pts[a],p=c-o,m=u-l,g=d-h,f=Se(((e-o)*p+(t-l)*m+(i-h)*g)/(p*p+m*m+g*g),0,1),v=Math.hypot(e-o-f*p,t-l-f*m,i-h-f*g);v<r&&(r=v,n=s.s[a-1]+f*(s.s[a]-s.s[a-1]))}return{s:n,off:r}}function sr(s,e){let t=1;for(;t<s.pts.length-1&&s.s[t]<e;)t++;let i=s.pts[t-1],n=s.pts[t],r=s.s[t]-s.s[t-1],a=(e-s.s[t-1])/r,o=i.map((l,h)=>l+(n[h]-l)*a);return{x:o[0],y:Se(o[1],Math.min(i[1],n[1]),Math.max(i[1],n[1])),z:o[2],yaw:Math.atan2(i[0]-n[0],i[2]-n[2])}}var dt={x:0,y:0,z:0},ci={x:0,y:0,z:0},bn={x:0,y:0,z:0},sa=class{constructor(e){this.level=e,this.t=0,this.falls=0,this.crumbs=0,this.check=-1,this.feather=!1,this.glide=!1,this.glideLeft=0,this.done=!1,this.cracks=e.platforms.map(()=>-1),this.events=[],this.killY=Math.min(...e.platforms.map(t=>t.y-Math.abs(t.move?t.move.y:0)))-7,this.rot=e.platforms.map(t=>({cy:Math.cos(t.yaw),sy:Math.sin(t.yaw),cp:Math.cos(t.pitch),sp:Math.sin(t.pitch),cr:1,sr:0})),this.sway=e.platforms.map(t=>t.sway?{roll:0,pitch:0,sink:0,vRoll:0,vPitch:0,vSink:0}:null),this.winds=e.winds||[],this.gusts=e.gusts||[],this.pendulums=e.pendulums||[],this.spinning=e.platforms.map((t,i)=>t.spin?i:-1).filter(t=>t>=0),this.floors=e.platforms.map(t=>Math.min(...e.platforms.filter(i=>Math.hypot(i.x-t.x,i.z-t.z)<26).map(i=>i.y-Math.abs(i.move?i.move.y:0)))-7),this.windy=this.gusty=-1,this.chases=(e.chases||[]).map(t=>A0(e,t)),this.broken=e.platforms.map(()=>!1),this.over=this.overAtCheck=0,this.spawn()}topOf(e,t,i){return Vn(this.level.platforms[e],t,i),this.sway[e]&&(i.y+=this.sway[e].sink),i}normalOf(e){let t=this.rot[e],i=t.sp*t.cr;return{x:-t.cy*t.sr+t.sy*i,y:t.cp*t.cr,z:t.sy*t.sr+t.cy*i}}heightOn(e,t,i){let n=this.normalOf(e);return this.topOf(e,this.t,bn),bn.y-((t-bn.x)*n.x+(i-bn.z)*n.z)/n.y}moveSway(e){for(let t=0;t<this.sway.length;t++){let i=this.sway[t];if(!i)continue;let n=this.level.platforms[t],r=this.rot[t],a=0,o=0,l=0;if(this.ground===t){let h=this.x-n.x,c=this.z-n.z;a=-Se((r.cy*h-r.sy*c)/(n.w/2),-1,1)*n.sway.roll,o=Se((r.sy*h+r.cy*c)/(n.d/2),-1,1)*n.sway.pitch,l=-n.sway.sink}i.vRoll+=((a-i.roll)*de.SWAY_PULL-i.vRoll*de.SWAY_DAMP)*e,i.vPitch+=((o-i.pitch)*de.SWAY_PULL-i.vPitch*de.SWAY_DAMP)*e,i.vSink+=((l-i.sink)*de.SINK_PULL-i.vSink*de.SINK_DAMP)*e,i.roll+=i.vRoll*e,i.pitch+=i.vPitch*e,i.sink+=i.vSink*e,this.poseSway(t)}}moveSpin(){for(let e of this.spinning){let t=this.level.platforms[e],i=this.rot[e],n=t.yaw+t.spin*this.t;i.cy=Math.cos(n),i.sy=Math.sin(n)}}poseSway(e){let t=this.sway[e],i=this.rot[e],n=this.level.platforms[e].pitch+t.pitch;i.cp=Math.cos(n),i.sp=Math.sin(n),i.cr=Math.cos(t.roll),i.sr=Math.sin(t.roll)}blow(e){let t=-1;this.winds.forEach((i,n)=>{if(Math.hypot(this.x-i.x,this.z-i.z)>i.r||this.y<i.y||this.y>i.y+i.h)return;t=n;let r=i.power*Se((i.y+i.h-this.y)/1.6,0,1);this.vy<r&&(this.vy=Math.min(r,this.vy+(de.GRAVITY*de.FALL_FACTOR+de.WIND_PUSH)*e)),this.jumping=!1}),t>=0&&this.windy<0&&this.emit("wind",t),this.windy=t}gustHere(){let e=0,t=0,i=-1;return this.gusts.forEach((n,r)=>{if(Math.abs(this.x-n.x)>n.w/2||Math.abs(this.z-n.z)>n.d/2||this.y<n.y||this.y>n.y+n.h)return;let a=Ic(n,this.t);a>0&&(e+=n.fx*a,t+=n.fz*a,i=r)}),i>=0&&this.gusty<0&&this.emit("gust",i),this.gusty=i,{x:e,z:t}}hitPendulums(e){for(let t of this.pendulums){ol(t,this.t,dt);let i=this.x-dt.x,n=this.y-dt.y,r=this.z-dt.z,a=Math.hypot(i,n,r),o=de.R+t.r;if(a>=o||a<1e-6)continue;ol(t,this.t-e,ci);let l=i/a,h=n/a,c=r/a,u=(dt.x-ci.x)/e,d=(dt.y-ci.y)/e;this.x+=l*(o-a),this.y+=h*(o-a),this.z+=c*(o-a);let p=(this.vx-u)*l+(this.vy-d)*h+this.vz*c;p<0&&(this.vx-=1.5*p*l,this.vy-=1.5*p*h,this.vz-=1.5*p*c,this.emit("bump",Math.max(4,-p)))}}spawn(){let e=this.check>=0?this.level.checks[this.check]:this.level.start;this.x=e[0],this.y=e[1]+de.R,this.z=e[2],this.vx=this.vy=this.vz=0,this.ground=-1,this.coyote=this.buffer=0,this.jumping=this.dead=!1,this.cracks.fill(-1),this.broken.fill(!1),this.chase=-1,this.front=0,this.over=this.overAtCheck,this.windy=this.gusty=this.carrier=-1,this.carryX=this.carryZ=0,this.deadY=Math.min(...this.floors.filter((t,i)=>Math.hypot(this.level.platforms[i].x-this.x,this.level.platforms[i].z-this.z)<12)),this.moveSpin(),this.sway.forEach((t,i)=>{t&&(Object.assign(t,{roll:0,pitch:0,sink:0,vRoll:0,vPitch:0,vSink:0}),this.poseSway(i))})}emit(e,t=0){this.events.push({type:e,x:this.x,y:this.y,z:this.z,extra:t})}runChase(e){if(this.chase<0){if(this.ground<0||Math.hypot(this.vx,this.vz)<2)return;this.chases.forEach((n,r)=>{if(this.chase>=0||this.over&1<<r)return;let a=ps(n,this.x,this.y-de.R,this.z);a.off>3.5||a.s<1.5||a.s>n.total-3||(this.chase=r,this.front=(n.kind==="flood"?this.y:a.s)-n.lead,this.emit("chase",r))});return}let t=this.chases[this.chase],i=t.kind==="flood"?this.y:ps(t,this.x,this.y-de.R,this.z).s;if(this.behind=i-this.front,this.ground===t.to){this.over|=1<<this.chase,this.emit("escape",this.chase),this.chase=-1;return}this.front=Math.max(this.front+t.speed*e,i-t.gap);for(let[n,r]of t.breaks)r>this.front||this.broken[n]||(this.broken[n]=!0,this.cracks[n]<0&&(this.cracks[n]=this.t,this.events.push({type:"break",...Vn(this.level.platforms[n],this.t),extra:n})));t.kind!=="crumble"&&i-this.front<(t.kind==="flood"?.3:.9)&&(this.dead=!0,this.falls++,this.emit("caught",this.chase))}isSolid(e){let t=this.level.platforms[e];return t.cycle?Cc(t,this.t)>=0:this.cracks[e]<0||this.t-this.cracks[e]<this.lifeOf(e)}lifeOf(e){return this.level.platforms[e].life||(this.broken[e]?de.BREAK_LIFE:de.CRACKER_LIFE)}step(e){if(this.dead)return;this.done&&(e={x:0,z:0,jump:!1,jumpPressed:!1});let t=de.STEP,{platforms:i}=this.level,n=this.t;this.t+=t;for(let b=0;b<i.length;b++)if(this.cracks[b]>=0&&!this.broken[b]&&this.t-this.cracks[b]>(i[b].back||de.CRACKER_BACK)){let I=i[b];Math.hypot(this.x-I.x,this.y-I.y,this.z-I.z)>I.w+1&&(this.cracks[b]=-1)}let r=this.ground>=0,a=0,o=0,l=0;if(r&&i[this.ground].move){let b=i[this.ground];Vn(b,n-t,dt),Vn(b,n,ci),Vn(b,this.t,bn),a=(bn.x-ci.x)/t,o=(bn.y-ci.y)/t,l=(bn.z-ci.z)/t,this.vx+=a-(ci.x-dt.x)/t,this.vz+=l-(ci.z-dt.z)/t,this.y+=bn.y-ci.y,this.vy=Math.min(this.vy,0)}if(this.spinning.length){this.moveSpin();let b=r?i[this.ground]:null;if(b&&b.spin){let I=b.spin*(this.z-b.z),E=-b.spin*(this.x-b.x);this.carrier===this.ground&&(this.vx+=I-this.carryX,this.vz+=E-this.carryZ),this.carrier=this.ground,this.carryX=I,this.carryZ=E,a+=I,l+=E}else this.carrier=-1}this.baseX=a,this.baseZ=l;let h=r&&this.sway[this.ground]?this.ground:-1,c=h>=0?this.heightOn(h,this.x,this.z):0;if(this.moveSway(t),h>=0){let b=this.heightOn(h,this.x,this.z)-c,I=this.normalOf(h);this.y+=b,this.vy=Math.min(this.vy,0),o=Math.min(b/t,3),a+=I.x*de.SLIDE,l+=I.z*de.SLIDE}let u=0;if(this.gusts.length){let b=this.gustHere(),I=r?de.GUST_GROUND:1;a+=b.x*I,l+=b.z*I,u=Math.min(1,Math.hypot(b.x,b.z)/2)*11}let d=Math.hypot(e.x,e.z),p=d>1?1/d:1,m=a+e.x*p*de.MAX_SPEED,g=l+e.z*p*de.MAX_SPEED,f=m-this.vx,v=g-this.vz,y=Math.hypot(f,v),x=Math.max(u,d>.01?r?de.ACCEL_GROUND:de.ACCEL_AIR:r?de.FRICTION_GROUND:de.FRICTION_AIR)*t;if(y<=x?(this.vx=m,this.vz=g):(this.vx+=f/y*x,this.vz+=v/y*x),this.vy=Math.max(this.vy-de.GRAVITY*(this.vy<0?de.FALL_FACTOR:1)*t,-de.MAX_FALL),this.coyote=r?de.COYOTE:this.coyote-t,this.buffer=e.jumpPressed?de.JUMP_BUFFER:this.buffer-t,this.buffer>0&&this.coyote>0&&(this.vy=de.JUMP+Math.max(0,o)*.6,this.buffer=this.coyote=0,this.jumping=!0,this.ground=-1,this.emit("jump")),this.jumping&&!e.jump&&this.vy>3.6&&(this.vy=Math.max(3.6,this.vy-70*t)),this.vy<=0&&(this.jumping=!1),r&&(this.glideLeft=de.GLIDE_TIME),this.gliding=this.glide&&!r&&e.jump&&this.vy<-de.GLIDE_FALL&&this.glideLeft>0,this.gliding&&(this.vy=-de.GLIDE_FALL,this.glideLeft-=t),this.winds.length&&this.blow(t),this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t,this.collide(r),this.pendulums.length&&this.hitPendulums(t),this.ground>=0&&(this.deadY=this.floors[this.ground]),r&&this.ground<0&&this.vy<=3&&this.coyote>0&&this.snapDown(),this.done||this.chases.length&&(this.runChase(t),this.dead))return;this.level.crumbs.forEach((b,I)=>{!(this.crumbs&1<<I)&&Math.hypot(this.x-b[0],this.y+.35-b[1],this.z-b[2])<1.15&&(this.crumbs|=1<<I,this.events.push({type:"crumb",x:b[0],y:b[1],z:b[2],extra:I}))});let _=this.level.feather;_&&!this.feather&&Math.hypot(this.x-_.at[0],this.y+.35-_.at[1],this.z-_.at[2])<1.3&&(this.feather=!0,this.events.push({type:"feather",x:_.at[0],y:_.at[1],z:_.at[2],extra:0})),this.level.checks.forEach((b,I)=>{I>this.check&&Math.hypot(this.x-b[0],this.z-b[2])<1.9&&Math.abs(this.y-b[1]-.5)<1.6&&(this.check=I,this.chase<0&&(this.overAtCheck=this.over),this.events.push({type:"check",x:b[0],y:b[1],z:b[2],extra:I}))});let S=this.level.goal;Math.hypot(this.x-S[0],this.z-S[2])<1.5&&this.y>S[1]&&this.y<S[1]+2.4?(this.done=!0,this.finishTime=this.t,this.events.push({type:"goal",x:S[0],y:S[1],z:S[2],extra:0})):this.y<this.deadY&&(this.dead=!0,this.falls++,this.emit("fall"))}snapDown(){let{x:e,y:t,z:i,vx:n,vy:r,vz:a}=this;this.y-=.05,this.collide(!0),this.ground<0&&Object.assign(this,{x:e,y:t,z:i,vx:n,vy:r,vz:a})}collide(e){let t=de.R,i=de.STEP,{platforms:n}=this.level;this.ground=-1;for(let r=0;r<n.length;r++){let a=n[r];this.topOf(r,this.t,dt);let o=this.x-dt.x,l=this.y-dt.y,h=this.z-dt.z,c=Math.max(a.w,a.d)*.75+t,u=Math.max(c+2,a.h+t);if(Math.abs(o)>c||Math.abs(h)>c||Math.abs(l)>u||!this.isSolid(r))continue;let d=this.rot[r],p=d.cy*o-d.sy*h,m=d.sy*o+d.cy*h,g=d.cp*l+d.sp*m,f=-d.sp*l+d.cp*m,v=d.cr*p+d.sr*g,y=-d.sr*p+d.cr*g,x=Se(v,-a.w/2,a.w/2),_=Se(y,-a.h,0),S=Se(f,-a.d/2,a.d/2);if(a.round){let me=Math.hypot(v,f),Me=me>a.w/2?a.w/2/me:1;x=v*Me,S=f*Me}let b=v-x,I=y-_,E=f-S,P=Math.hypot(b,I,E);if(P>=t)continue;P<1e-6?(b=0,I=1,E=0):(b/=P,I/=P,E/=P);let O=d.cr*b-d.sr*I,k=d.sr*b+d.cr*I,D=d.cp*k-d.sp*E,G=d.sp*k+d.cp*E,B=d.cy*O+d.sy*G,X=-d.sy*O+d.cy*G,j=t-P;this.x+=B*j,this.y+=D*j,this.z+=X*j;let ee=0,J=0,pe=0;a.move?(Vn(a,this.t-i,ci),ee=(dt.x-ci.x)/i,J=(dt.y-ci.y)/i,pe=(dt.z-ci.z)/i):a.spin&&(ee=a.spin*h,pe=-a.spin*o);let ge=(this.vx-ee)*B+(this.vy-J)*D+(this.vz-pe)*X;if(ge<0&&(this.vx-=ge*B,this.vy-=ge*D,this.vz-=ge*X),Math.abs(D)<.4&&ge<-2.5&&this.emit("bump",-ge),!(D<.6||ge>.5)){if(a.type==="spring"){this.vy=a.power,this.jumping=!1,this.coyote=0,this.ground=-1,this.emit("spring",r);return}if(this.ground=r,!e&&-ge>2){this.emit("land",-ge);let me=this.sway[r];if(me){let Me=Math.min(-ge,12)/12;me.vSink-=Me*a.sway.sink*7,me.vRoll-=Me*Se(v/(a.w/2),-1,1)*a.sway.roll*6,me.vPitch+=Me*Se(f/(a.d/2),-1,1)*a.sway.pitch*6,this.events.push({type:"sway",x:dt.x,y:dt.y,z:dt.z,extra:r})}}(a.type==="cracker"||a.life)&&this.cracks[r]<0&&(this.cracks[r]=this.t,this.emit("crack",r))}}}insideAny(e,t,i,n){let{platforms:r}=this.level;for(let a=0;a<r.length;a++){if(!this.isSolid(a))continue;let o=r[a],l=this.rot[a];this.topOf(a,this.t,dt);let h=e-dt.x,c=i-dt.z,u=l.cy*h-l.sy*c,d=l.sy*h+l.cy*c,p=dt.y-d*l.sp/l.cp;if(!(t>p+n||t<p-o.h-n)&&(o.round?Math.hypot(u,d/l.cp)<o.w/2+n:Math.abs(u)<o.w/2+n&&Math.abs(d/l.cp)<o.d/2+n))return!0}return!1}floorBelow(e,t,i){let n=null,{platforms:r}=this.level;for(let a=0;a<r.length;a++){if(!this.isSolid(a))continue;let o=r[a],l=this.rot[a];this.topOf(a,this.t,dt);let h=e-dt.x,c=i-dt.z,u=l.cy*h-l.sy*c,d=l.sy*h+l.cy*c,p=d/l.cp;if(!(o.round?Math.hypot(u,p)<o.w/2:Math.abs(u)<o.w/2&&Math.abs(p)<o.d/2))continue;let g=this.sway[a],f=g?this.heightOn(a,e,i):dt.y-d*l.sp/l.cp;f<=t&&(!n||f>n.y)&&(n={y:f,pitch:o.pitch+(g?g.pitch:0),yaw:o.yaw,roll:g?g.roll:0})}return n}edgeNear(e=.85){let t=0,i=0;if(this.ground<0)return{x:t,z:i,k:0};for(let r=0;r<8;r++){let a=Math.cos(r*Math.PI/4),o=Math.sin(r*Math.PI/4),l=this.floorBelow(this.x+a*e,this.y,this.z+o*e);(!l||l.y<this.y-de.R-1)&&(t+=a,i+=o)}let n=Math.hypot(t,i);return n<.01?{x:0,z:0,k:0}:{x:t/n,z:i/n,k:Se(n/2.4,0,1)}}save(){return[this.x,this.y,this.z,this.vx,this.vy,this.vz,this.t,this.ground,this.coyote,this.buffer,this.jumping,this.crumbs,this.check,this.done,this.dead,this.cracks.slice(),this.windy,this.sway.map(e=>e?{...e}:null),this.gusty,this.carrier,this.carryX,this.carryZ,this.deadY,this.chase,this.front,this.over,this.overAtCheck,this.broken.slice()]}load(e){[this.x,this.y,this.z,this.vx,this.vy,this.vz,this.t,this.ground,this.coyote,this.buffer,this.jumping,this.crumbs,this.check,this.done,this.dead]=e,this.cracks=e[15].slice(),this.windy=e[16],[this.gusty,this.carrier,this.carryX,this.carryZ,this.deadY,this.chase,this.front,this.over,this.overAtCheck]=e.slice(18),this.broken=e[27].slice(),this.moveSpin(),e[17].forEach((t,i)=>{t&&(Object.assign(this.sway[i],t),this.poseSway(i))}),this.events.length=0}};var $t=s=>s*Math.PI/180,Qt=(s,e,t,i,n,r,a,o={})=>({type:s,x:e,y:t,z:i,w:n,d:r,h:a,yaw:0,pitch:0,...o}),K=(s,e,t,i,n,r=0)=>Qt("deck",s,e,t,i,n,.5,{yaw:$t(r)}),ot=(s,e,t,i,n,r=0,a=0)=>Qt("beam",s,e,t,i,n,.5,{yaw:$t(r),pitch:$t(a)}),Wt=(s,e,t,i,n,r=0)=>Qt("girder",s,e,t,i,n,.5,{yaw:$t(r)}),Xt=(s,e,t,i,n,r=9,a=0)=>Qt("tilt",s,e,t,i,n,.4,{yaw:$t(a),sway:{roll:$t(r),pitch:$t(r*.7),sink:.1}}),Pc=(s,e,t,i,n,r=11,a=0)=>Qt("tilt",s,e,t,i,n,.4,{yaw:$t(a),sway:{roll:$t(2),pitch:$t(r),sink:.05}}),ip=(s,e,t,i,n,r=.5,a=0)=>Qt("sink",s,e,t,i,n,.4,{yaw:$t(a),sway:{roll:$t(3),pitch:$t(3),sink:r}}),ll=(s,e,t,i,n)=>Qt("mover",s,e,t,i,i,.35,{move:{x:0,y:0,z:0,phase:0,...n}}),wn=(s,e,t,i,n)=>Qt("slide",s,e,t,i,i,.35,{move:{x:0,y:0,z:0,phase:0,rest:!0,...n}}),Jt=(s,e,t,i=2.6,n=14.5)=>Qt("spring",s,e,t,i,i,.8,{power:n,round:!0}),_i=(s,e,t,i=2.5)=>Qt("cracker",s,e,t,i,i,.28),yt=(s,e,t,i=3)=>Qt("drop",s,e,t,i,i,.35,{life:1.2,back:3.8}),Vt=(s,e,t,i,n)=>Qt("disc",s,e,t,i*2,i*2,.45,{spin:n,round:!0}),np=(s,e,t,i,n,r)=>Qt("swivel",s,e,t,i,n,.5,{spin:r}),Bi=(s,e,t,i,n,r,a,o=0)=>Qt("hatch",s,e,t,i,n,.3,{cycle:{on:r,off:a,phase:o}}),R0=(s,e,t,i,n)=>Qt("tower",s,e,t,i*2,i*2,n,{round:!0}),Sn=(s,e,t,i,n,r=7)=>({x:s,y:e,z:t,r:i,h:n,power:r}),ki=(s,e,t,i,n,r,a,o,l=0,h=0,c=0)=>({x:s,y:e,z:t,w:i,h:n,d:r,fx:a,fz:o,on:l,off:h,phase:c}),hl=(s,e,t,i,n,r,a=0)=>({x:s,y:e,z:t,len:i,swing:$t(n),T:r,phase:a,r:.85}),ra=(s,e,t)=>Qt("nest",s,e,t,2.8,2.8,.4,{round:!0,side:!0}),Ce=s=>({...s,side:!0}),Oe=(s,e,t,i=t)=>({at:[s,e],key:t,touch:i}),ui=(s,e,t,i)=>[s+Math.sin($t(i))*t,e+Math.cos($t(i))*t],xi=(s,[e,t],i,...n)=>s(e,i,t,...n),C0=[{name:"Erste Rolle",crow:"thief",start:[0,0,3],platforms:[K(0,0,0,7,12),K(0,0,-13,6,10),K(0,.5,-24.5,5,8),Xt(4,.5,-34.5,5,7,7),ip(4,1.2,-44.5,5,7,.45),K(0,1.2,-53.5,5,6),K(0,1.2,-64,8,10),Ce(ot(-3,.9,-34.3,1.3,7)),Ce(ot(-3,1.5,-44,1.3,6))],crumbs:[[0,1.9,-7],[-3,1.9,-34,1],[-3,3.3,-39.4,1]],detours:[[[0,.5,-24.5],[-3,.9,-31.5],[-3,1.5,-46.5],[0,1.2,-53.5]]],checks:[[0,.5,-24.5]],goal:[0,1.2,-65.5],hints:[Oe(0,3,"WASD oder Pfeiltasten: rollen","Links ziehen: rollen"),Oe(0,-4,"Leertaste: hüpfen","Pfeil-Knopf: hüpfen"),Oe(0,-13,"Maus ziehen oder Q und E: umsehen","Auf freier Fläche wischen: umsehen"),Oe(0,-23,"Rechts sicher, links gewagt mit mehr Käse"),Oe(4,-34,"Wackelplanke: in der Mitte bleiben")]},{name:"Lange Stege",start:[0,0,2],platforms:[K(0,0,0,6,8),ot(0,0,-10,2.2,12),K(0,0,-19,5,6),ot(-7.5,0,-19,1.8,10,90),K(-15,0,-19,5,6),ot(-15,0,-27,1.6,10),K(-15,0,-35,5,6),ot(-10.5,0,-42,1.5,11,-45),K(-5,0,-48,6,6),K(-5,0,-59,8,10),Ce(ot(0,.4,-27,1.1,6)),Ce(ot(-1,.9,-37.5,1.1,7)),ra(0,-.3,7.6)],feather:{at:[0,.75,7.6],clue:"Level 2: Alle rennen nach vorn. Dreh dich am Start doch mal um."},crumbs:[[0,1,-10],[0,1.4,-27,1],[-.5,2.8,-32,1]],detours:[[[0,0,-19],[0,.4,-27],[-1,.9,-37.5],[-5,0,-48]]],checks:[[0,0,-19],[-15,0,-35]],goal:[-5,0,-60.5],hints:[Oe(0,0,"Schmale Stege: sanft lenken","Weniger ziehen: langsamer rollen"),Oe(0,-19,"Links herum sicher, geradeaus gewagt")]},{name:"Wippenweg",start:[0,0,2],platforms:[K(0,0,0,6,8),Pc(0,0,-9.5,3,8,11),K(0,0,-17.5,5,5),Xt(0,.2,-24,3.4,5,9),Xt(3.5,.6,-30.5,3.4,4,10),K(3.5,.8,-37,5,5),Pc(-4.2,.8,-37,2.8,8,11,90),K(-11.5,.6,-37,5,6),Xt(-11.5,.8,-43.5,2.4,5,10),K(-11.5,.6,-53,8,10),Ce(Xt(-5,.4,-22.5,2.1,2.1,11)),Ce(Xt(-7.5,.9,-27,2.1,2.1,11)),Ce(ot(-10,1.2,-31,1.1,3.6,18))],crumbs:[[0,1.3,-9.5],[-6.2,2.7,-24.7,1],[-10,2.2,-31,1]],detours:[[[0,0,-17.5],[-5,.4,-22.5],[-7.5,.9,-27],[-10,1.2,-31],[-11.5,.6,-37]]],checks:[[0,0,-17.5],[3.5,.8,-37],[-11.5,.6,-37]],goal:[-11.5,.6,-54.5],hints:[Oe(0,0,"Wippe: mit Schwung hinüber")]},{name:"Die Krähe",crow:"chase",start:[0,0,2],platforms:[K(0,0,0,6,8),K(0,0,-12,5,9),ot(0,0,-22.5,3,9),K(3,.5,-32,4.5,5),Xt(6,.9,-39.5,4,5,6),ot(6,1.3,-48,2.6,8),K(3,1.6,-56,4.5,5),ip(0,1.8,-62.8,3.6,4,.4),ot(0,2.2,-70.5,2.6,8),K(0,2.4,-82,8,9),Ce(ot(.2,1,-40,1.2,7)),Ce(ot(1,1.5,-49,1.2,6))],chases:[{kind:"crumble",from:1,to:9,speed:3.6,lead:9,gap:11}],crumbs:[[0,1,-22.5],[.2,2.1,-40,1],[1,2.6,-49,1]],detours:[[[3,.5,-32],[.2,1,-40],[1,1.5,-49],[3,1.6,-56]]],checks:[[0,0,-12],[3,1.6,-56]],goal:[0,2.4,-83.5],hints:[Oe(0,0,"Die Krähe hat den großen Käse! Hinterher!"),Oe(0,-12,"Nicht stehen bleiben: Hinter dir bricht der Weg weg")]}],I0=[{name:"Hüpfkäse",start:[0,0,2],platforms:[K(0,0,0,6,8),Jt(0,0,-7.5),K(0,3,-14.5,6,6),_i(0,3,-20.5),Xt(2.5,3,-24.9,2.8,2.8,9),_i(0,3,-29.2),K(0,3,-35,6,6),Jt(0,2.5,-41.5),Jt(0,5,-48),K(0,8,-55.5,6,6),K(0,5,-67,9,9),Ce(Jt(-4.2,2.6,-18.6,1.9,16.5)),Ce(ot(-3.6,6.4,-25.4,1.2,6))],crumbs:[[0,4.6,-8.6],[-3.6,7.4,-25.4,1],[-3,8.3,-30.4,1]],detours:[[[0,3,-14.5],[-4.2,3,-18.6],[-3.6,6.4,-28.4],[0,3,-35]]],checks:[[0,3,-14.5],[0,3,-35],[0,8,-55.5]],goal:[0,5,-68],hints:[Oe(0,1,"Hüpfkäse federt von allein"),Oe(0,-14.5,"Cracker brechen! Links geht es hoch hinaus")]},{name:"Propellertaxi",start:[0,0,2],platforms:[K(0,0,0,6,8),ll(0,0,-11,4,{z:3.5,T:6}),K(0,0,-21,6,6),ll(0,.3,-28.5,3.6,{x:3.5,T:5.4}),K(0,.6,-36,6,6),ll(0,2.2,-43,4,{y:2,T:5}),K(0,3.9,-50,6,6),ll(-9,3.9,-50,3.6,{x:3.5,T:5.4}),K(-19,3.9,-50,8,8),Ce(Xt(-5,.9,-40.6,2.6,2.6,10)),Ce(ot(-12.9,4.7,-45.6,1.3,4,75))],winds:[Sn(-8.6,-1,-43.8,1.9,7.6)],crumbs:[[0,1.9,-11],[-8.6,6,-43.8,1],[-12.9,5.7,-45.6,1]],detours:[[[0,.6,-36],[-5,.9,-40.6],[-8.6,4,-43.8],[-12.9,4.7,-45.6],[-19,3.9,-50]]],checks:[[0,0,-21],[0,.6,-36],[0,3.9,-50]],goal:[-20,3.9,-50],hints:[Oe(0,1,"Propeller nehmen dich mit"),Oe(0,-36,"Links hinten bläst Aufwind: gewagte Abkürzung")]},{name:"Im Aufwind",start:[0,0,2],platforms:[K(0,0,0,6,8),K(0,5,-14.5,6,6),K(0,10,-36.5,6,6),K(0,4,-47,5,6),Xt(13,8,-47,4,4,9),K(22,8,-47,8,8),Ce(ot(6,8.8,-41,1.2,5,-60)),ra(0,4,-39.4)],feather:{at:[0,5.05,-39.4],clue:"Level 7: Nach dem Sturzflug liegt sie im Schatten, direkt unter dem hohen Deck."},winds:[Sn(0,-2,-8,2.1,9),Sn(0,1,-22.5,2.1,9.5),Sn(0,4,-29,2.1,9),Sn(6.5,2,-47,2,9)],crumbs:[[0,12.6,-29],[6,9.9,-41,1],[9.8,10.3,-43.8,1]],detours:[[[0,10,-36.5],[6,8.8,-41],[13,8,-47]]],checks:[[0,5,-14.5],[0,10,-36.5],[0,4,-47]],goal:[23.5,8,-47],hints:[Oe(0,1,"Aufwind trägt dich: einfach hineinrollen"),Oe(0,-14.5,"Oben zur nächsten Säule steuern"),Oe(0,-36.5,"Sturzflug nach vorn oder rechts über den Steg")]},{name:"Wolkenflut",crow:"chase",floating:!0,start:[0,0,2],platforms:[K(0,0,0,6,8),K(0,.6,-9,4,5),K(4.6,1.7,-12.5,3,3),K(8.6,2.8,-15.5,3,3),Jt(12.5,3,-19,2.6,15.5),K(10,6.6,-24,4.2,4.2),K(5.2,7.7,-26.5,3,3),K(.8,8.8,-25,3,3),K(-4.5,14.5,-16,4.5,4.5),K(0,15.4,-11.8,3,3),Jt(4.4,15.4,-8.6,2.6,15.5),K(9.6,19,-6,4.4,4.4),_i(13.8,19.8,-9.6),_i(14.6,20.6,-14),K(13,21.4,-21.5,8,9),Ce(Jt(-4.5,1,-13,2,17)),Ce(ot(-5.2,6.2,-19,1.3,5)),Ce(ot(-2.9,7.5,-25,2,1.6))],winds:[Sn(-4.5,8,-22,2,9)],chases:[{kind:"flood",from:1,to:14,speed:.75,lead:4.5,gap:6.5}],crumbs:[[-4.5,13,-22],[-4.6,6.2,-13.4,1],[-5.2,7.4,-19.5,1]],detours:[[[0,.6,-9],[-4.5,1,-13],[-5.2,6.2,-19],[-2.9,7.5,-25],[.8,8.8,-25]]],checks:[[0,.6,-9],[10,6.6,-24],[-4.5,14.5,-16],[9.6,19,-6]],goal:[13,21.4,-23],hints:[Oe(0,0,"Das Gewitter steigt: Du musst nach oben!"),Oe(.8,-25,"In den Aufwind rollen")]}],P0=[{name:"Seitenwind",start:[0,0,2],platforms:[K(0,0,0,6,8),K(0,0,-13,5,14),K(0,0,-26.5,5,6),ot(0,.2,-35.5,2.4,6),K(0,.2,-44.5,6,6),K(0,.4,-52,3,3),K(2.5,.8,-57.5,3,3),K(2.5,.8,-67,8,9),Ce(ot(-5,.2,-31.5,1.3,6)),Ce(ot(-5,.2,-43.8,1.3,6))],gusts:[ki(0,-2,-13,9,8,12,2.6,0),ki(.2,-2,-35.5,6.4,8,11,-2.6,0),ki(1.5,-2,-55,12,8,13,3.2,0,2.4,1.8),ki(-5.4,-2,-37.5,4,8,10,0,-4)],crumbs:[[0,1.2,-13],[-5,2.6,-37.6,1],[-5,1.2,-44.5,1]],detours:[[[0,0,-26.5],[-5,.2,-31.5],[-5,.2,-43.8],[0,.2,-44.5]]],checks:[[0,0,-26.5],[0,.2,-44.5]],goal:[2.5,.8,-68.5],hints:[Oe(0,-7,"Seitenwind: gegen die Luftlinien lenken"),Oe(0,-26.5,"Links bläst Rückenwind für einen Riesensprung"),Oe(0,-44.5,"Böen: auf eine Pause warten")]},{name:"Bröckelpfad",start:[0,0,2],platforms:[K(0,0,0,6,8),yt(0,0,-7.5,3.2),yt(3,.3,-12,3.2),yt(6,.6,-16.5,3.2),K(6,.9,-22.5,5,5),yt(6,.9,-27.8,2.4),yt(6,.9,-31.3,2.4),yt(6,.9,-34.8,2.4),yt(6,.9,-38.3,2.4),yt(6,.9,-41.8,2.4),K(6,.9,-47,6,6),yt(6,1.9,-53,2.8),yt(2.5,2.9,-56.5,2.8),yt(-1.5,3.9,-59,2.8),K(-7,4.5,-60.5,6,6),K(-17,4.5,-60.5,8,8),Ce(_i(1.6,1.5,-26.3,2)),Ce(_i(.6,2.3,-31,2)),Ce(_i(1.2,3.1,-35.8,2)),Ce(_i(2.4,2.6,-40.6,2)),ra(-7,4.3,-53.6)],feather:{at:[-7,5.35,-53.6],clue:"Level 10: Das Schlimmste ist geschafft. Schau am letzten Fähnchen nach links, bevor du ins Ziel rollst."},crumbs:[[3,1.6,-12],[.6,3.5,-31,1],[1.2,4.4,-35.8,1]],detours:[[[6,.9,-22.5],[1.6,1.5,-26.3],[.6,2.3,-31],[1.2,3.1,-35.8],[2.4,2.6,-40.6],[6,.9,-47]]],checks:[[6,.9,-22.5],[6,.9,-47],[-7,4.5,-60.5]],goal:[-18.5,4.5,-60.5],hints:[Oe(0,0,"Rote Lampe: Diese Plattform fällt gleich"),Oe(6,-22.5,"Links Cracker: schneller weg, mehr Käse")]},{name:"Gleitbahn",start:[0,0,2],platforms:[K(0,0,0,6,8),wn(0,0,-12.5,3.6,{z:5.5,T:7}),K(0,0,-25,6,6),wn(0,0,-31.5,3.4,{x:4.5,T:6}),wn(0,0,-36.2,3.4,{x:4.5,T:6,phase:.5}),K(0,0,-42.5,6,6),wn(0,3.1,-50.5,3.6,{y:3.1,z:-3,T:7}),K(0,6.2,-60.5,6,6),yt(0,6.2,-66.5,3),K(0,6.2,-75,8,8),Ce(ot(4.5,.6,-9,1.1,5)),Ce(ot(4.5,1.3,-16.5,1.1,5))],crumbs:[[0,1.3,-33.9],[4.5,1.7,-9.5,1],[4.5,3,-12.8,1]],detours:[[[0,0,0],[4.5,.6,-9],[4.5,1.3,-16.5],[0,0,-25]]],checks:[[0,0,-25],[0,0,-42.5],[0,6.2,-60.5]],goal:[0,6.2,-76.5],hints:[Oe(0,0,"Die Gleitplattform wartet an beiden Enden kurz"),Oe(0,-25,"In der Mitte umsteigen")]},{name:"Der Wirbelsturm",crow:"chase",start:[0,0,2],platforms:[K(0,0,0,6,8),ot(0,0,-12.5,3.2,15),yt(0,.2,-23.5,3.2),yt(2.5,.5,-28,3.2),K(2.5,.7,-34,4.5,5),ot(2.5,.7,-43,2.6,11),Jt(2.5,.7,-51.5),K(2.5,3.9,-58.5,4.5,5),Xt(-1.5,4.1,-64.5,3,3.5,7),Xt(-4.5,4.4,-70,3,3.5,7),ot(-4.5,4.7,-78,2.6,9),K(-4.5,4.9,-91,8,9),Ce(ot(7,1.3,-38,1.3,5)),Ce(Jt(7.5,1.4,-44.5,2,17)),Ce(ot(6.5,6,-52,1.2,6))],gusts:[ki(2.5,-2,-43,9,7,10,2.2,0),ki(-4.5,2,-81,9,8,14,0,-3)],chases:[{kind:"storm",from:0,to:11,speed:4,lead:11,gap:13}],crumbs:[[0,1,-12.5],[7.5,6.4,-45,1],[6.5,7.1,-52,1]],detours:[[[2.5,.7,-34],[7,1.3,-38],[7.5,1.4,-44.5],[6.5,6,-52],[2.5,3.9,-58.5]]],checks:[[2.5,.7,-34],[2.5,3.9,-58.5]],goal:[-4.5,4.9,-92.5],hints:[Oe(0,1,"Hinter dir kommt eine Windhose!"),Oe(2.5,-34,"Seitenwind auf dem Steg: dagegenhalten"),Oe(-4.5,-78,"Rückenwind: weit springen!")]}],sn=[0,-15,7],rn=(s,e,t)=>{let[i,n]=ui(0,-15,s,e);return[i,t,n]},L0=[{name:"Zahnräder",start:[0,0,2],platforms:[K(0,0,0,6,8),Vt(0,0,-10,4.5,.7),Vt(7.6,0,-15,3.6,-.9),K(15,0,-17,5,6),Vt(15,.5,-24.5,2.6,1.3),Vt(15,1.1,-31.5,2.6,-1.3),K(15,1.5,-38.5,6,6),np(15,1.5,-49,2.2,11,.6),K(15,1.5,-61,8,9),Ce(Vt(20.4,.7,-21.6,1.4,2)),Ce(Vt(21.8,1.5,-26.8,1.4,-2)),Ce(Vt(20.4,2.3,-32,1.4,2))],crumbs:[[7.6,1.2,-15],[21.8,2.7,-26.8,1],[20.4,3.5,-32,1]],detours:[[[15,0,-17],[20.4,.7,-21.6],[21.8,1.5,-26.8],[20.4,2.3,-32],[15,1.5,-38.5]]],checks:[[15,0,-17],[15,1.5,-38.5]],goal:[15,1.5,-62.5],hints:[Oe(0,0,"Zahnräder drehen dich mit: gegenlenken"),Oe(15,-38.5,"Aufspringen, wenn die Brücke zu dir zeigt")]},{name:"Klappbrücken",start:[0,0,2],platforms:[K(0,0,0,6,8),Bi(0,0,-9,4,8,3.4,1.6),K(0,0,-16.5,5,5),Bi(0,0,-22.5,3,5.5,3,1.6,0),Bi(0,0,-29,3,5.5,3,1.6,-1),K(0,0,-35,5,5),Bi(-5,.4,-35,2.8,2.8,2.6,1.6,0),Bi(-9,.8,-38,2.8,2.8,2.6,1.6,-.7),Bi(-13,1.2,-41,2.8,2.8,2.6,1.6,-1.4),K(-18.7,1.6,-43,6,6),Wt(-18.7,1.6,-50.5,1.5,7),K(-18.7,1.6,-60,8,9),Ce(Wt(4.6,.6,-22.5,.95,7)),Ce(Wt(4.6,1.4,-31.5,.95,6))],crumbs:[[-9,2.1,-38],[4.6,1.7,-23.5,1],[4.6,3.1,-27.3,1]],detours:[[[0,0,-16.5],[4.6,.6,-22.5],[4.6,1.4,-31.5],[0,0,-35]]],checks:[[0,0,-16.5],[0,0,-35],[-18.7,1.6,-43]],goal:[-18.7,1.6,-61.5],hints:[Oe(0,0,"Gelbes Blinken: Die Brücke klappt gleich auf"),Oe(0,-16.5,"Rechts liegen feste, schmale Stahlträger")]},{name:"Der Turm",start:[0,0,2],platforms:[K(0,0,0,6,7),xi(K,ui(...sn,0),.6,3,3),xi(Xt,ui(...sn,40),1.7,2.8,2.8,8,40),xi(K,ui(...sn,80),2.8,3,3),xi(yt,ui(...sn,120),3.9,2.8),xi(yt,ui(...sn,160),5,2.8),xi(K,ui(...sn,200),6.1,3.2,3.2),xi(Jt,ui(...sn,240),6.3,2.4),xi(K,ui(...sn,285),9.8,3.2,3.2),xi(wn,ui(...sn,325),10.9,2.8,{y:1,T:5}),xi(K,ui(...sn,365),12,3.2,3.2),R0(0,13,-15,3.4,16),Ce(xi(_i,ui(0,-15,11.5,95),3.8,2.3)),Ce(xi(_i,ui(0,-15,11.5,118),4.8,2.3)),Ce(xi(_i,ui(0,-15,10.8,142),5.8,2.3)),ra(7.5,13,-13.2)],feather:{at:[7.5,14.05,-13.2],clue:"Level 15: Du bist oben und siehst das Ziel. Noch nicht hineinrollen, schau erst nach rechts."},crumbs:[[0,1.9,-8],[...rn(11.5,118,6),1],[...rn(10.8,142,7),1]],detours:[[rn(7,80,2.8),rn(11.5,95,3.8),rn(11.5,118,4.8),rn(10.8,142,5.8),rn(7,200,6.1)]],checks:[rn(7,80,2.8),rn(7,200,6.1),rn(7,285,9.8)],goal:[0,13,-15],hints:[Oe(0,0,"Rundherum nach oben")]},{name:"Das rollende Rad",crow:"chase",start:[0,0,2],platforms:[K(0,0,0,6,8),Wt(0,0,-10.5,2.4,12),Vt(0,.1,-21,3.4,.8),K(0,.3,-28.8,5,5),Vt(4.2,.5,-35.5,2.6,-1.1),Vt(8.2,.9,-41.2,2.6,1.1),K(8.2,1.3,-47.5,5,5),Wt(8.2,1.5,-57,2.2,11),Jt(8.2,1.5,-66),K(8.2,4.7,-73,5,5),Wt(4.4,5.3,-78.5,2.4,2.4),Wt(1,6.2,-82.6,2.4,2.4),K(1,6.8,-91.5,8,9),Ce(Wt(-3.5,.9,-34,1.1,6)),Ce(Jt(-.8,1,-41,2,16)),Ce(Wt(3.4,3.6,-45.8,1.4,4,-60))],pendulums:[hl(8.2,7.6,-57,5,48,3)],chases:[{kind:"gear",from:0,to:12,speed:4.6,lead:10,gap:10.5}],crumbs:[[0,1.2,-10.5],[-3.5,2,-34,1],[-.6,5.4,-41.4,1]],detours:[[[0,.3,-28.8],[-3.5,.9,-34],[-.8,1,-41],[3.4,3.6,-45.8],[8.2,1.3,-47.5]]],checks:[[0,.3,-28.8],[8.2,1.3,-47.5],[8.2,4.7,-73]],goal:[1,6.8,-93],hints:[Oe(0,1,"Das Zahnrad rollt gleich los: Lauf!"),Oe(0,-28.8,"Rechts über die Scheiben, links die Abkürzung für Mutige"),Oe(8.2,-47.5,"Hinter dem Pendel durch")]}],D0=[{name:"Nachtflug",start:[0,0,2],platforms:[K(0,0,0,6,8),Xt(0,0,-9.5,2.8,7,8),K(0,0,-17.5,5,5),wn(9,0,-17.5,3.4,{x:4.5,T:7}),K(20,0,-17.5,5,5),Bi(20,.3,-23.5,3,4,3,1.6),Bi(20,.6,-29,3,4,3,1.6,-.9),K(20,.9,-35.5,5,5),K(20,5.5,-49,6,6),yt(16.5,5.5,-54.7,2.8),yt(13,5.9,-58.6,2.8),K(13,6,-67.5,8,9),Ce(Jt(3,0,-23.4,2,15)),Ce(Wt(8,3.2,-27,1.1,5,-55)),Ce(Vt(14,2.6,-31.2,1.5,1.8))],winds:[Sn(20,-1,-42,2,9)],gusts:[ki(0,-2,-9.5,8,7,8,2.4,0,2,2),ki(15,3,-57,12,8,10,2.8,0,2.2,2)],crumbs:[[0,1.2,-9.5],[8,4.3,-27,1],[11.6,5.1,-29.4,1]],detours:[[[0,0,-17.5],[3,1,-23.4],[8,3.2,-27],[14,2.6,-31.2],[20,.9,-35.5]]],checks:[[0,0,-17.5],[20,0,-17.5],[20,.9,-35.5],[20,5.5,-49]],goal:[13,6,-69],hints:[Oe(0,-17.5,"Rechts gleiten oder vorn hoch hinaus")]},{name:"Die große Maschine",start:[0,0,2],platforms:[K(0,0,0,6,8),Vt(0,0,-10.5,5,.6),Bi(0,.3,-19.5,3.2,5,3.2,1.6),K(0,.5,-26,5,5),np(0,.5,-36,2.2,11,.65),K(0,.5,-46,5,5),wn(0,3.6,-52.5,3.4,{y:3,T:6}),K(0,6.6,-59,6,6),Vt(4,6.8,-66,2.6,-1.3),Vt(0,7.4,-71.6,2.6,1.3),K(0,7.8,-81,8,9),Ce(Wt(6.8,1.1,-31,.95,6)),Ce(Wt(6.8,2,-40,.95,6))],pendulums:[hl(0,6,-10.5,5,48,3.6)],crumbs:[[4,8,-66],[6.8,2.2,-32,1],[6.8,3.8,-35.5,1]],detours:[[[0,.5,-26],[6.8,1.1,-31],[6.8,2,-40],[0,.5,-46]]],checks:[[0,.5,-26],[0,.5,-46],[0,6.6,-59]],goal:[0,7.8,-82.5],hints:[Oe(0,0,"Zahnrad und Pendel: im Kreis mitfahren"),Oe(0,-26,"Drehbrücke abwarten oder rechts balancieren")]},{name:"Letzter Aufstieg",start:[0,0,2],platforms:[K(0,0,0,6,8),Jt(0,0,-7.5),K(0,3,-14,5,5),ot(0,3,-22,1.8,9),K(0,3,-30,5,5),yt(4,4,-34.4,2.8),yt(.4,5,-37.8,2.8),yt(-3.6,6,-40.6,2.8),K(-4,7,-47,5,5),K(-4,12.5,-60,5,5),Xt(-4,12.5,-66.5,2.8,5,9),wn(-1,12.5,-72.6,3.2,{x:3.4,T:5}),K(-1,12.5,-81.5,8,9),Ce(Jt(-5,2.8,-32,2,17)),Ce(Wt(-9,7.2,-37.6,1.1,5)),Ce(_i(-8.8,7.8,-43.6,2.2)),ra(-4,7.4,-58.7)],feather:{at:[-4,8.45,-58.7],clue:"Level 19: Der Aufwind trägt dich hoch. Aber was liegt hinter ihm, unter dem nächsten Deck?"},winds:[Sn(-4,5,-53.5,2,10)],gusts:[ki(0,1,-22,7,7,8,-2.6,0,2,2),ki(-2.5,10.5,-70,13,8,10,2.6,0,2.2,2)],crumbs:[[0,4,-22],[-9,8.3,-37.6,1],[-8.9,9.5,-41.6,1]],detours:[[[0,3,-30],[-5,4,-32],[-9,7.2,-37.6],[-8.8,7.8,-43.6],[-4,7,-47]]],checks:[[0,3,-14],[0,3,-30],[-4,7,-47],[-4,12.5,-60]],goal:[-1,12.5,-83],hints:[Oe(0,-30,"Rechts Stufen, links der Sprung nach ganz oben")]},{name:"Das Wolkenwerk",finale:!0,crow:"chase",start:[0,0,2],platforms:[K(0,0,0,7,9),Pc(0,0,-10,3,8,10),K(0,0,-18,5,5),yt(0,.2,-23.4,3),yt(0,.4,-27.9,3),yt(0,.6,-32.4,3),K(0,.8,-38,5,5),Vt(0,.8,-50,8,.35),K(0,.8,-62,5,5),Bi(0,1.2,-68,3.2,4,3.2,1.6),Bi(0,1.6,-73.6,3.2,4,3.2,1.6,-.9),K(0,2,-80,5,5),K(0,10,-94,6,6),wn(0,10,-103,3.4,{z:3.5,T:6}),K(0,10,-112.5,5,5),Jt(0,10,-119),K(0,13.2,-126,4,4),Wt(0,13.2,-133.2,1.8,8),Vt(0,13.3,-142.2,3,.9),Xt(0,13.5,-149.6,3.2,5,7),K(0,13.7,-162.5,15,16),Ce(Wt(6.5,1.4,-41,1,6,-40)),Ce(Wt(10.5,2.2,-50,1,7)),Ce(Wt(6.5,1.6,-59,1,6,40)),Ce(Xt(-5,10.6,-98,2.2,2.2,10)),Ce(Vt(-6.5,11.4,-103,1.5,1.8)),Ce(_i(-5,11.6,-107.9,2.2))],winds:[Sn(0,0,-86.8,2.1,13)],gusts:[ki(0,-2,-28,9,8,13,1.8,0)],chases:[{kind:"crumble",from:0,to:6,speed:4.5,lead:8.5,gap:9},{kind:"gear",from:14,to:20,speed:5,lead:9.5,gap:10}],pendulums:[hl(0,7,-47,5.2,50,3.6),hl(0,7,-53.5,5.2,50,3.6,.3)],crumbs:[[0,12,-86.8],[10.5,3.3,-50,1],[-6.5,12.6,-103,1]],detours:[[[0,.8,-38],[6.5,1.4,-41],[10.5,2.2,-50],[6.5,1.6,-59],[0,.8,-62]],[[0,10,-94],[-5,10.6,-98],[-6.5,11.4,-103],[-5,11.6,-107.9],[0,10,-112.5]]],checks:[[0,0,-18],[0,.8,-38],[0,.8,-62],[0,2,-80],[0,10,-94],[0,10,-112.5],[0,13.2,-126]],goal:[0,13.7,-164.5],hints:[Oe(0,1,"Das große Finale: Hol dir den Käse zurück!"),Oe(0,-38,"Durch die Pendel oder rechts außen herum"),Oe(0,-112.5,"Letzte Jagd: Lauf bis ins Ziel!")]}],sp="Goldener Himmel",Lc=[{name:"Morgenluft",theme:"morgen",levels:C0},{name:"Hoch hinaus",theme:"mittag",levels:I0},{name:"Goldener Sturm",theme:"gold",levels:P0},{name:"Uhrwerk",theme:"abend",levels:L0},{name:"Letztes Licht",theme:"daemmerung",levels:D0}],N0=[16.5,19,14,22,21.5,19,15,20,17.5,20,22,24.5,19.5,19.5,16,23,22.5,21.5,24.5,46],Tt=Lc.flatMap(s=>s.levels.map(e=>({...e,theme:s.theme}))).map((s,e)=>({...s,gold:N0[e]}));var aa=new A;function Ti(s,e,t,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),l=Math.PI/4;aa.copy(e),aa[i]=0,aa.normalize();let h=.5*a/(a+o),c=1-aa.angleTo(s)/l;return Math.sign(aa[t])===1?c*h:o/(a+o)+h+h*(1-c)}var cl=class s extends vi{constructor(e=1,t=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new A,h=new A,c=new A(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,g=new A,f=.5/a;for(let v=0,y=0;v<u.length;v+=3,y+=2)switch(l.fromArray(u,v),h.copy(l),h.x-=Math.sign(h.x)*f,h.y-=Math.sign(h.y)*f,h.z-=Math.sign(h.z)*f,h.normalize(),u[v+0]=c.x*Math.sign(l.x)+h.x*r,u[v+1]=c.y*Math.sign(l.y)+h.y*r,u[v+2]=c.z*Math.sign(l.z)+h.z*r,d[v+0]=h.x,d[v+1]=h.y,d[v+2]=h.z,Math.floor(v/m)){case 0:g.set(1,0,0),p[y+0]=Ti(g,h,"z","y",r,i),p[y+1]=1-Ti(g,h,"y","z",r,t);break;case 1:g.set(-1,0,0),p[y+0]=1-Ti(g,h,"z","y",r,i),p[y+1]=1-Ti(g,h,"y","z",r,t);break;case 2:g.set(0,1,0),p[y+0]=1-Ti(g,h,"x","z",r,e),p[y+1]=Ti(g,h,"z","x",r,i);break;case 3:g.set(0,-1,0),p[y+0]=1-Ti(g,h,"x","z",r,e),p[y+1]=1-Ti(g,h,"z","x",r,i);break;case 4:g.set(0,0,1),p[y+0]=1-Ti(g,h,"x","y",r,e),p[y+1]=1-Ti(g,h,"y","x",r,t);break;case 5:g.set(0,0,-1),p[y+0]=Ti(g,h,"x","y",r,e),p[y+1]=1-Ti(g,h,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function xt(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Wn(s,e,t,i=!1){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let r=new Lr(n);return r.colorSpace=Ot,r.anisotropy=4,i&&(r.wrapS=r.wrapT=Ni),r}function En(s){let t=xt(s),i=new Float32Array(256*256);for(let n=0;n<i.length;n++)i[n]=t();return(n,r,a,o=a)=>{n*=a,r*=o;let l=Math.floor(n),h=Math.floor(r),c=n-l,u=r-h;c=c*c*(3-2*c),u=u*u*(3-2*u);let d=(l%a+a)%a,p=(h%o+o)%o*256,m=(d+1)%a,g=((h+1)%o+o)%o*256,f=i[p+d]+(i[p+m]-i[p+d])*c,v=i[g+d]+(i[g+m]-i[g+d])*c;return f+(v-f)*u}}function rp(){let e=En(7),t=En(8),i=new Float32Array(1024*1024),n=xt(9),r=[[.2,.22,.05],[.68,.7,.062],[.47,.45,.028],[.9,.1,.034]],a=Array.from({length:11},()=>[n(),n(),.05+n()*.12,.0012+n()*.0016]),o=new Uint8ClampedArray(1024*1024*4),l=new Uint8ClampedArray(1024*1024*4),h=new Uint8ClampedArray(1024*1024*4),c=m=>m-Math.round(m),u=(m,g,f)=>m+(g-m)*f;for(let m=0;m<1024;m++)for(let g=0;g<1024;g++){let f=g/1024,v=m/1024,y=m*1024+g,x=f*26+(e(f,v,5,2)-.5)*5+(e(f,v,11,5)-.5)*1.3,_=0;for(let[me,Me,te]of r){let oe=c(f-me)/te,ne=c(v-Me)/(te*.8),we=Math.sqrt(oe*oe+ne*ne);we<3.2&&(x+=Math.sign(oe||1)*2.6*Math.exp(-we*we*.55),we<1&&(_=Math.max(_,Math.min(1,(1-we)*3)),x=u(x,we*4.5,_)))}let S=x-Math.floor(x),b=S**3*(1-Math.max(0,S-.9)*10),I=e(f,v,220,12)*.6+t(f,v,128,22)*.4,E=Math.max(0,t(f,v,240,36)-.8)*5,P=e(f,v,4,3)*.6+t(f,v,9,7)*.4,O=0;for(let[me,Me,te,oe]of a){let ne=c(v-Me)/te;Math.abs(ne)<1&&(O=Math.max(O,1-Math.abs(c(f-me-(e(f,v,6,20)-.5)*.012))/(oe*(1-ne*ne))))}O=Math.min(1,O*1.6);let k=Math.max(0,t(f,v,34,60)-.86)*5;i[y]=.5+b*.24+(I-.5)*.3-E*.32-O*.9-k*.25+_*.12;let D=Math.min(1,b*.62+(1-I)*.36+E*.4+_*.45),G=Math.max(0,P-.5)*.75,B=y*4,X=1-O*.72-E*.12,j=u(u(236,160,D),188,G),ee=u(u(192,108,D),164,G),J=u(u(142,68,D),138,G);o[B]=j*X,o[B+1]=ee*X,o[B+2]=J*X,o[B+3]=255;let pe=Math.min(1,Math.max(0,(t(f,v,7,13)*.55+I*.45+k*.3-.67)*9)),ge=1-(1-I)*.3-b*.14;l[B]=u(98*ge,j,pe)*X,l[B+1]=u(198*ge,ee,pe)*X,l[B+2]=u(200*ge,J,pe)*X,l[B+3]=255,h[B]=h[B+1]=h[B+2]=255*Math.min(1,.6+(1-b)*.18+G*.5+O*.3),h[B+3]=255}for(let m=0;m<46;m++){let g=n()*1024,f=n()*1024,v=(n()-.5)*2.6+(m%3?0:1.57),y=25+n()*110,x=14+n()*30;for(let _=0;_<y;_++){let S=((f|0)+1024)%1024*1024+((g|0)+1024)%1024,b=Math.sin(_/y*Math.PI);i[S]-=.16*b;for(let I=0;I<3;I++)o[S*4+I]+=x*b,l[S*4+I]+=x*.8*b;g+=Math.cos(v),f+=Math.sin(v)}}let d=new Uint8ClampedArray(1024*1024*4);for(let m=0;m<1024;m++)for(let g=0;g<1024;g++){let f=i[m*1024+(g+1)%1024]-i[m*1024+(g+1024-1)%1024],v=i[(m+1)%1024*1024+g]-i[(m+1024-1)%1024*1024+g],y=-f*1.7,x=-v*1.7,_=1/Math.sqrt(y*y+x*x+1);d.set([(y*_*.5+.5)*255,(x*_*.5+.5)*255,(_*.5+.5)*255,255],(m*1024+g)*4)}let p=(m,g)=>{let f=new Ui(m,1024,1024,Bt);return f.wrapS=f.wrapT=Ni,f.magFilter=Ht,f.minFilter=hi,f.generateMipmaps=!0,f.anisotropy=8,g&&(f.colorSpace=Ot),f.needsUpdate=!0,f};return{natural:p(new Uint8Array(o.buffer),!0),painted:p(new Uint8Array(l.buffer),!0),normal:p(new Uint8Array(d.buffer)),rough:p(new Uint8Array(h.buffer))}}function ap(){let s=t=>(i,n)=>{let r=xt(15),a=n/8;i.fillStyle=t?"#8e1620":"#202020",i.fillRect(0,0,n,n),i.lineCap="round";for(let o=-1;o<9;o++)for(let l=0;l<8;l++)for(let h of[-1,1]){let c=40+r()*10,u=(l+.5)*a,d=(o+.5)*a;for(let[p,m]of[[a*.42,0],[a*.24,1],[a*.07,2]])i.strokeStyle=t?`hsl(${354+r()*4} 76% ${c+m*6-6}%)`:`rgb(${[110,185,245][m]},${[110,185,245][m]},${[110,185,245][m]})`,i.lineWidth=p,i.beginPath(),i.moveTo(u+h*a*.34,d-a*.45),i.lineTo(u+h*a*.09,d+a*.5),i.stroke()}},e=Wn(256,256,s(!1),!0);return e.colorSpace=tn,{map:Wn(256,256,s(!0),!0),bump:e}}var op=()=>{let s=Wn(128,256,(e,t,i)=>{e.fillStyle="#000",e.fillRect(0,0,t,i),e.fillStyle="#fff",e.fillRect(0,0,t,i*.86);let n=xt(4);for(let r=0;r<11;r++)e.fillRect((r+.22)*t/11,i*.84,t/11*.56,i*(.09+n()*.06))});return s.colorSpace=tn,s},lp=()=>Wn(256,256,(s,e)=>{s.fillStyle="#f3c57c",s.fillRect(0,0,e,e);let t=xt(3);for(let i=0;i<260;i++)s.fillStyle=t()<.5?"rgba(255,232,178,.55)":"rgba(196,128,58,.28)",s.beginPath(),s.arc(t()*e,t()*e,2+t()*9,0,7),s.fill();s.fillStyle="#a7682f";for(let i=0;i<4;i++)for(let n=0;n<4;n++)s.beginPath(),s.arc(38+i*60,38+n*60,7,0,7),s.fill()}),hp=()=>Wn(256,256,s=>{for(let e=0;e<8;e++)for(let t=0;t<8;t++)s.fillStyle=(e+t)%2?"#1b222d":"#d9d4c8",s.fillRect(e*32,t*32,32,32)}),cp=()=>Wn(512,160,(s,e,t)=>{s.fillStyle="#17202e",s.fillRect(0,0,e,t),s.fillStyle="#ffb733",s.fillRect(0,t-12,e,12),s.font='650 96px "Outfit", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText("ZIEL",e/2,t/2)});function Ye(s,e,t,i=.08,n=null,r=0,a=.32){let o=new cl(s,e,t,2,Math.min(i,e/2.01,s/2.01,t/2.01));if(n){let l=o.attributes.position,h=o.attributes.normal,c=o.attributes.uv,u=new Float32Array(l.count*3);for(let d=0;d<l.count;d++){let p=l.getX(d),m=l.getY(d),g=l.getZ(d),f=Math.abs(h.getX(d)),v=Math.abs(h.getY(d)),y=Math.abs(h.getZ(d)),x=n==="x"?p:g,_=n==="x"?g:p,S=v>f&&v>y?_:(n==="x"?y>f:f>y)?m:_;c.setXY(d,S*a*1.6+r*.37,x*a*.7+r*.61);let b=Math.max(f,v,y),I=n==="x"?f:y;u.fill(b<.96?1.1:h.getY(d)<-.9?.62:I>.9?.66:v>.9?1:.84,d*3,d*3+3)}o.setAttribute("color",new et(u,3))}return o}function le(s,e){let t=new he(e),i=s.attributes.position.count,n=new Float32Array(i*3),r=s.attributes.color;for(let a=0;a<i;a++){let o=r?r.getX(a):1;n.set([t.r*o,t.g*o,t.b*o],a*3)}return s.setAttribute("color",new et(n,3)),s}function Le(s){let e=s.map(n=>n.index?n.toNonIndexed():n),t=e.reduce((n,r)=>n+r.attributes.position.count,0),i=new tt;for(let[n,r]of[["position",3],["normal",3],["uv",2],["color",3]]){let a=new Float32Array(t*r),o=0;for(let l of e){let h=l.attributes[n];h?a.set(h.array,o):a.fill(1,o,o+l.attributes.position.count*r),o+=l.attributes.position.count*r}i.setAttribute(n,new et(a,r))}return i}var ut="#3a424f",di="#77808f",oa="#a9803f",U0={tilt:"#e09a1c",sink:"#b8402a",mover:"#2f8583",slide:"#3b6ea8",drop:"#c4571d",hatch:"#8d7a3c"},Rt=(s,e,t,i)=>le(new vi(s,e,t),i);function pt(s,e,t,i=ut,n=!1){let r=new A(...s),a=new A(...e).sub(r),o=a.length(),l=n?new qe(t/2,t/2,o,5,1,!0):new vi(t,o,t);return l.applyQuaternion(new Gt().setFromUnitVectors(new A(0,1,0),a.divideScalar(o))),le(l,i).translate((s[0]+e[0])/2,(s[1]+e[1])/2,(s[2]+e[2])/2)}function Xn(s,e,t,i,n,r=ut){let a=Math.max(2,Math.round(t/2.3)),o=h=>[i+n*h/a,e-t*h/a],l=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let h=0;h<a;h++){let[c,u]=o(h),[d,p]=o(h+1);l.forEach(([m,g],f)=>{let[v,y]=l[(f+1)%4];s.push(pt([m*c,u,g*c],[m*d,p,g*d],.15,r),pt([m*d,p,g*d],[v*d,p,y*d],.08,r)),s.push((h+f)%2?pt([m*c,u,g*c],[v*d,p,y*d],.07,r):pt([v*c,u,y*c],[m*d,p,g*d],.07,r))})}}function Dc(s,e=0){if(s.type==="girder")return F0(s);if(s.type==="disc")return O0(s);let t=[],i=s.w/2,n=s.d/2,r=U0[s.type]||ut,a=(c,u,d)=>t.push(le(new $i(.045,0),di).translate(c,u,d)),o=(c,u)=>{let d=Math.max(2,Math.round(c/.55));for(let p=0;p<d;p++)u(((p+.5)/d-.5)*c)};if(s.type==="swivel"||s.type==="beam"&&s.w<2.1){let c=Math.max(2,Math.round(s.d/2.4));for(let u=0;u<c;u++){let d=(u/(c-1)-.5)*(s.d-.5);t.push(le(Ye(s.w+.1,.74,.24,.02),ut).translate(0,-.355,d));for(let p of[-1,1])a(p*(i+.05),-.18,d),a(p*(i+.05),-.5,d)}for(let u of[-1,1]){let d=u*(i-.22),p=n*.42;t.push(pt([d,-.6,n-.3],[d,-1.35,p],.07,di,!0),pt([d,-1.35,p],[d,-1.35,-p],.07,di,!0),pt([d,-1.35,-p],[d,-.6,.3-n],.07,di,!0));for(let m of[-p,p])t.push(pt([d,-.6,m],[d,-1.4,m],.12))}for(let u of[-n*.42,n*.42])t.push(pt([.22-i,-1.35,u],[i-.22,-1.35,u],.1));return ul(Le(t),.02)}for(let c of[-1,1]){t.push(le(Ye(s.w+.16,.4,.1,.02),r).translate(0,-.2,c*(n+.03)),le(Ye(.1,.4,s.d+.16,.02),r).translate(c*(i+.03),-.2,0)),o(s.w,d=>a(d,-.2,c*(n+.08))),o(s.d,d=>a(c*(i+.08),-.2,d));for(let d of[-1,1]){t.push(le(Ye(.5,.035,.5,.012),r).translate(d*(i-.2),0,c*(n-.2)));for(let[p,m]of[[.1,.1],[.34,.1],[.1,.34]])a(d*(i-p),0,c*(n-m))}let u=c*Math.max(.35,i-.6);t.push(Rt(.36,.07,s.d-.2,ut).translate(u,-.58,0),Rt(.1,.36,s.d-.2,ut).translate(u,-.77,0),Rt(.36,.08,s.d-.2,ut).translate(u,-.97,0))}let l=Math.max(1,Math.round(s.d/2.2)),h=Math.max(.35,i-.6);for(let c=0;c<l;c++){let u=-n+.25+c*(s.d-.5)/l,d=u+(s.d-.5)/l;t.push(pt([-h,-.95,u],[h,-.95,d],.08),pt([h,-.95,u],[-h,-.95,d],.08),pt([-h,-.9,d],[h,-.9,d],.12))}return e&&Xn(t,-.95,e,Math.min(1,i*.45),.9),ul(Le(t),.02)}function F0(s){let e=s.w/2,t=[le(Ye(s.w,.12,s.d,.02),"#8a94a5").translate(0,-.06,0),Rt(.12,.6,s.d,"#5d6675").translate(0,-.4,0),Rt(s.w,.12,s.d,"#5d6675").translate(0,-.74,0)];for(let i of[-1,1]){t.push(le(Ye(s.w+.04,.14,.3,.02),"#e09a1c").translate(0,-.06,i*(s.d/2-.14)));for(let n=-s.d/2+.5;n<s.d/2-.3;n+=.8)t.push(Rt(e-.08,.56,.05,"#4b5462").translate(i*e*.5,-.4,n),le(new $i(.04,0),di).translate(i*(e-.14),0,n))}return ul(Le(t),.02)}function O0(s){let e=s.w/2,t=Math.round(e*9),i=new yi,n=6.2832/t,r=new xn;for(let l=0;l<t;l++)for(let[h,c]of[[0,e-.02],[.2,e-.02],[.32,e+.2],[.62,e+.2],[.74,e-.02]]){let u=(l+h)*n;l||h?i.lineTo(Math.cos(u)*c,Math.sin(u)*c):i.moveTo(c,0)}r.absarc(0,0,e*.78,0,Math.PI*2),i.holes.push(r);let o=[le(new Fi(i,{depth:.4,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:40}),"#a3793a").rotateX(Math.PI/2).translate(0,0,0),le(new qe(e*.2,e*.2,.05,20),oa).translate(0,-.01,0),le(new qe(e*.4,e*.25,.5,16),ut).translate(0,-.7,0)];for(let l=0;l<6;l++)o.push(Rt(.2,.22,e*.86,ut).translate(0,-.52,e*.45).rotateY(l/6*6.2832));return ul(Le(o),.02)}function dp(s){let e=s.w/2,t=Math.max(4,Math.round(e*2.4)),i=Math.min(.36,e*.09),n=[],r=new yi;r.moveTo(-i,-i),r.lineTo(i,0),r.lineTo(-i,i),r.lineTo(-i*.35,0),r.closePath();for(let a=0;a<t;a++)n.push(le(new Vs(r),"#ffb733").rotateX(-Math.PI/2).rotateY(s.spin>0?Math.PI:0).translate(0,.035,-e*.89).rotateY(a/t*Math.PI*2));return Le(n)}function pp(s,e,t){let i=[],n=-e,r=s;for(let a of[-.7,.7])i.push(pt([n*a,-.8,r*a],[s*t+n*a,-.8,e*t+r*a],.2),pt([n*a-s*.8,-.9,r*a-e*.8],[s*t+n*a,-3.2,e*t+r*a],.16));return Le(i)}function mp(s,e=!0){let{x:t,y:i,z:n}=s.move,r=Math.hypot(t,i,n),a=[t/r,i/r,n/r],o=[],l=Math.hypot(a[0],a[2]),h=l>.2?[a[2]/l,0,-a[0]/l]:[1,0,0],c=l>.9?-1.25:-1.1,u=r+s.w*.35,d=l>.9?0:s.w/2+.45,p=(g,f)=>[a[0]*g+h[0]*f,a[1]*g+c,a[2]*g+h[2]*f-d];for(let g of[-.75,.75])o.push(pt(p(-u,g),p(u,g),.16,"#4b5667"));let m=Math.max(3,Math.round(u*1.4));for(let g=0;g<=m;g++){let f=-u+2*u*g/m;o.push(pt(p(f,-.85),p(f,.85),.09,ut))}for(let g of[-u,u])o.push(Rt(1.9,.34,.34,"#e09a1c").rotateY(Math.atan2(h[0],h[2])+Math.PI/2).translate(...p(g,0)));if(!e)return Le(o);if(l>.9)for(let g of[-u*.8,u*.8]){let f=[];Xn(f,0,11,.35,.5),o.push(Le(f).translate(a[0]*g,a[1]*g+c,a[2]*g))}else{let g=[];Xn(g,0,10,.75,.3),o.push(Le(g).translate(0,-a[1]*u+c,-a[2]*u*Math.sign(a[1]||1)-d))}return Le(o)}function fp(s){let e=[],t=s.w/2+.16;for(let i of[-1,1]){e.push(Rt(.2,.5,s.d+.3,ut).translate(i*t,-.32,0),le(new qe(.1,.1,s.d,8).rotateX(Math.PI/2),oa).translate(i*(t-.12),-.16,0));let n=[];Xn(n,-.5,9,.16,.25),e.push(Le(n).translate(i*(t+.1),0,0))}return Le(e)}function gp(s){let e=Math.sin(s.swing)*s.len+2,t=[pt([-e,.1,0],[e,.1,0],.3),le(Ye(.7,.5,.7,.05),oa)];for(let n of[-1,1]){let r=[];Xn(r,.2,16,.3,.55),t.push(Le(r).translate(n*e,0,0),pt([n*(e-1.7),.1,0],[n*e,-1.7,0],.14))}let i=[pt([0,0,0],[0,-s.len,0],.13,di,!0),le(new St(s.r,28,18),"#2d333d").translate(0,-s.len,0),le(new li(s.r*1.01,.08,8,32).rotateX(Math.PI/2),"#e09a1c").translate(0,-s.len,0)];for(let n=0;n<10;n++){let r=n/10*6.2832;i.push(le(new Ji(.1,.2,8).rotateX(Math.PI/2),di).translate(0,0,s.r+.12).rotateY(r).translate(0,-s.len,0))}return{frame:Le(t),bob:Le(i)}}function vp(){let s=[];for(let e=0;e<5;e++){let t=.24-e*.032;s.push(le(new qe(t-.03,t,.34,12,1,!0).rotateX(-Math.PI/2),e%2?"#f1ece0":"#e0532b").translate(0,0,-.2-e*.34))}return Le(s)}function yp(s,e){let t=Math.min(46,Math.round(14+s.w*s.d/5)),i=xt(Math.round(s.x*7+s.z*13)+99),n=new Oi,r=new At(1,1,10,1),a=new Float32Array(t*4),o=Math.hypot(s.fx,s.fz),l=s.fx/o,h=s.fz/o,c=Math.abs(l)>.7?s.w:s.d,u=Math.abs(l)>.7?s.d:s.w;for(let p=0;p<t;p++)a.set([i(),(i()-.5)*u,1.9+i()**1.5*(s.h-3),i()],p*4);n.index=r.index,n.setAttribute("position",r.attributes.position),n.setAttribute("place",new ni(a,4)),n.instanceCount=t;let d=new xe(n,new ht({transparent:!0,depthWrite:!1,side:ct,uniforms:{time:e,power:{value:1},dir:{value:new Q(l,h)},along:{value:c},speed:{value:4+o*2.2}},vertexShader:`attribute vec4 place; uniform float time, along, speed; uniform vec2 dir; varying vec2 q; varying float a;
      void main(){ q = position.xy * 2.; float run = fract(place.x + time * speed / along * (.8 + place.w * .4)), len = 1.6 + place.w * 1.8;
        float s = (run - .5) * along + position.x * len;
        a = smoothstep(0., .18, run) * smoothstep(1., .82, run);
        vec3 c = vec3(dir.x * s - dir.y * place.y, place.z + sin(s * 1.1 + place.w * 20.) * .12, dir.y * s + dir.x * place.y);
        vec4 v = modelViewMatrix * vec4(c, 1.); v.y += position.y * (.045 + place.w * .05);
        gl_Position = projectionMatrix * v; }`,fragmentShader:`uniform float power; varying vec2 q; varying float a;
      void main(){ gl_FragColor = vec4(vec3(1.), a * power * (1. - q.x * q.x) * (1. - abs(q.y)) * .95);
        #include <colorspace_fragment>
      }`}));return d.position.set(s.x,s.y,s.z),d.frustumCulled=!1,d.renderOrder=3,d.userData.own=!0,d}var xp=()=>[Le([le(new qe(.04,.06,1.9,8),ut).translate(0,.65,0),Rt(.34,.06,.34,ut).translate(0,1.98,0),Rt(.28,.05,.28,ut).translate(0,1.6,0)]),new vi(.2,.32,.2).translate(0,1.79,0)];function pl(s){let e=new yi,t=new xn,i=Math.round(s*3.2),n=6.2832/i,r=[];for(let a=0;a<i;a++)for(let[o,l]of[[0,s-.9],[.22,s-.9],[.32,s],[.62,s],[.72,s-.9]]){let h=(a+o)*n;a||o?e.lineTo(Math.cos(h)*l,Math.sin(h)*l):e.moveTo(l,0)}t.absarc(0,0,s*.76,0,Math.PI*2),e.holes.push(t),r.push(le(new Fi(e,{depth:1,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:1,curveSegments:48}).translate(0,0,-.5),oa),le(new qe(s*.17,s*.17,1.8,28).rotateX(Math.PI/2),ut),le(new li(s*.8,.16,8,60),di).translate(0,0,.6));for(let a=0;a<6;a++)r.push(le(Ye(s*.11,s*.82,.6,.06),"#7c5d2e").translate(0,s*.4,0).rotateZ(a/6*6.2832));return Le(r)}function ul(s,e){let t=s.attributes.position;for(let i=0;i<t.count;i++)t.getY(i)>e&&t.setY(i,e);return s}function _p(s){let e=[],t=s.w/2-.25,i=s.d/2-.25;for(let n of[-1,1])for(let r of[-1,1])e.push(pt([n*t,-.5,r*i],[n*.2,-2.1,r*.2],.045,di,!0));return Le(e)}function Mp(){class s extends si{getPoint(t,i=new A){let n=t*Math.PI*2*5;return i.set(Math.cos(n)*.22,t*1.3,Math.sin(n)*.22)}}return le(new Ws(new s,90,.055,6),"#98a2b3")}function Nc(s,e){let t=new yi,i=Math.PI*2/e,n=.13*s+.05;for(let a=0;a<e;a++)for(let[o,l]of[[0,s-n],[.22,s-n],[.32,s],[.62,s],[.72,s-n]]){let h=(a+o)*i;a||o?t.lineTo(Math.cos(h)*l,Math.sin(h)*l):t.moveTo(l,0)}for(let a=0;a<5;a++){let o=a/5*6.283,l=new xn;l.absarc(Math.cos(o)*s*.52,Math.sin(o)*s*.52,s*.17,0,6.283),t.holes.push(l)}let r=new Fi(t,{depth:.12,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:8}).translate(0,0,-.06);return Le([le(r,oa),le(new qe(s*.17,s*.17,.26,12).rotateX(Math.PI/2),di)])}function bp(){let s=[le(new St(.36,18,12),di).translate(0,-.72,0),le(new qe(.46,.34,.34,16),ut).translate(0,-1.05,0),le(new qe(.2,.2,1,12),ut).translate(0,-1.6,0),Rt(1.1,.14,1.1,ut).translate(0,-2.1,0)];return Xn(s,-2.1,9,.45,.6),Le(s)}function Sp(){let s=[le(new qe(.17,.2,.24,14),di)],e=[le(new qe(1.08,1.08,.32,40,1,!0),ut),le(new li(1.07,.05,8,40).rotateX(Math.PI/2),"#d8902a").translate(0,.17,0),le(new li(1.07,.05,8,40).rotateX(Math.PI/2),ut).translate(0,-.17,0),le(new qe(.14,.18,.4,12),ut).translate(0,-.3,0)];for(let t=0;t<6;t++)s.push(le(Ye(.8,.03,.3,.012),"#5d6675").rotateX(.55).translate(.56,0,0).rotateY(t/6*6.283));for(let t=0;t<4;t++)e.push(Rt(1.05,.08,.08,ut).translate(.54,-.3,0).rotateY(t/4*6.283));return Xn(e,-.35,6,.3,.35),{blades:Le(s),ring:Le(e)}}function wp(s,e){let t=i=>new qe(s.r*i*1.08,s.r*i*.86,s.h,40,1,!0).translate(s.x,s.y+s.h/2,s.z);return[Le([le(t(1),"#ffffff"),le(t(.6),"#ffffff")]),new ht({transparent:!0,depthWrite:!1,side:ct,uniforms:{time:e},vertexShader:"varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 q; uniform float time;
      float h(float n){ return fract(sin(n * 91.7) * 4375.5); }
      void main(){ float x = q.x * 26. + q.y * 2.4, id = floor(x), across = 1. - abs(fract(x) * 2. - 1.);
        float run = fract(q.y * 1.3 - time * (.75 + h(id) * .6) + h(id + 7.));
        float streak = smoothstep(.0, .5, run) * smoothstep(.62, .5, run) * across * step(.35, h(id + 3.));
        float ring = smoothstep(.93, 1., sin(q.y * 16. - time * 6.));
        gl_FragColor = vec4(vec3(1.), (streak * .75 + ring * .16 + .05) * smoothstep(0., .1, q.y) * smoothstep(1., .62, q.y));
        #include <colorspace_fragment>
      }`})]}function Ep(){let s=[le(new qe(.035,.06,2.7,8),ut).translate(0,1.05,0),le(Ye(.13,.13,.34,.04),di).translate(0,2.4,0)],e=[le(new Ji(.07,.14,10).rotateX(Math.PI/2),ut)];for(let t=0;t<3;t++){let i=new yi;i.moveTo(-.03,.04),i.lineTo(.07,.14),i.lineTo(.015,.82),i.lineTo(-.015,.82),i.closePath(),e.push(le(new Fi(i,{depth:.02,bevelEnabled:!1}),"#c9ced6").rotateZ(t/3*6.283))}return{post:Le(s),rotor:Le(e)}}function Tp(){let s=[le(new qe(.17,.17,.34,10).rotateX(Math.PI/2),ut)],e="#4a3526";for(let t=0;t<4;t++){let i=[Rt(.1,3.5,.09,e).translate(0,1.75,0),Rt(.045,2.6,.04,e).translate(.62,2.1,0),Rt(.56,1.9,.02,"#b9a88c").translate(.33,1.78,-.03)];for(let n=0;n<9;n++)i.push(Rt(.62,.04,.05,e).translate(.31,.85+n*.315,0));s.push(Le(i).rotateZ(t/4*6.283))}return Le(s)}function Ap(){let s=new St(1,40,24).rotateZ(Math.PI/2).toNonIndexed(),e=s.attributes.position,t=new Float32Array(e.count*3),i=new he("#8f8878"),n=new he("#a99f8a"),r=new he("#5a5650");for(let o=0;o<e.count;o+=3){let l=(e.getX(o)+e.getX(o+1)+e.getX(o+2))/3,h=(e.getY(o)+e.getY(o+1)+e.getY(o+2))/3,c=h<-.45?r:Math.floor((Math.asin(l)+2)*7.6)%2?i:n;for(let u=0;u<3;u++)t.set([c.r,c.g,c.b],(o+u)*3)}s.setAttribute("color",new et(t,3)),s.scale(5.8,1.45,1.45);let a=[s,le(Ye(2.6,.5,.7,.12),"#3a3330").translate(.4,-1.78,0),Rt(3,.08,.8,ut).translate(.4,-1.5,0)];for(let o=0;o<4;o++)a.push(le(Ye(1.3,1.2,.07,.03),"#7c3a2c").translate(-4.9,1,0).rotateX(o/4*6.283));return Le(a)}function Rp(s,e){let t=new St(2,32,20).toNonIndexed(),i=t.attributes.position,n=new Float32Array(i.count*3),r=new he(s),a=new he(e);for(let l=0;l<i.count;l+=3){let h=(i.getY(l)+i.getY(l+1)+i.getY(l+2))/3,c=h>.55&&h<1.1?a:r;for(let u=0;u<3;u++)n.set([c.r,c.g,c.b],(l+u)*3)}for(let l=0;l<i.count;l++)if(i.getY(l)<0){let h=i.getY(l),c=1+h*.39*Math.min(1,-h/1.4+.25);i.setX(l,i.getX(l)*c),i.setZ(l,i.getZ(l)*c),i.setY(l,h*1.45)}t.setAttribute("color",new et(n,3));let o=[t,le(Ye(.66,.5,.66,.06),"#4b3323").translate(0,-4.2,0)];for(let l of[-1,1])for(let h of[-1,1])o.push(pt([l*.36,-2.8,h*.36],[l*.29,-4,h*.29],.035,"#2c2622"));return Le(o)}var dl=(s,e,t)=>{let i=Math.sin(s*127.1+e*311.7+t*74.7)*43758.5453;return i-Math.floor(i)};function Tn(s,e,t){let i=Math.floor(s),n=Math.floor(e),r=Math.floor(t),a=d=>d*d*(3-2*d),o=a(s-i),l=a(e-n),h=a(t-r),c=(d,p,m)=>d+(p-d)*m,u=(d,p)=>c(dl(i,n+d,r+p),dl(i+1,n+d,r+p),o);return c(c(u(0,0),u(1,0),l),c(u(0,1),u(1,1),l),h)}var la=(s,e,t=0)=>{let i=s.attributes.uv.array;for(let n=0;n<i.length;n+=2)i[n]=e,i[n+1]=t;return s};function up(s,e,t,i,n,r=1){let a=new St(1,n*3,n*2),o=a.attributes.position,l=s*13.7;for(let d=0;d<o.count;d++){let p=o.getX(d),m=o.getY(d),g=o.getZ(d),f=Math.sqrt(Math.max(0,1-m*m)),v=p/(f||1),y=g/(f||1),x=1-Math.abs(Tn(v*2.6+l,m*.8,y*2.6)-.5)*2,_=e*(.66+.62*Tn(v*1.3+l,4,y*1.3))*(1.02-.24*x**4),S;if(m>=0){let b=Math.min(1,m*2.4);S=t*b*(.62+.7*Tn(p*2.1+l,9,g*2.1))*(.9+.2*Tn(p*7+l,3,g*7)),_*=Math.max(f,0)**.55*(1-.18*b)}else{S=-i*(-m)**1.25*(.5+Tn(v*f*2.4+l,2,y*f*2.4));let b=S*1.35+Tn(p*2+l,0,g*2)*1.3,I=b-Math.floor(b);_*=f**.9*(1+.2*(Math.min(I*3.5,1)*(1-I*.75)-.4)*Math.min(1,-m*5))}_*=.93+.14*Tn(v*6+l,m*6,y*6),o.setXYZ(d,v*_,S,y*_)}a.computeVertexNormals();let h=a.attributes.normal,c=n*3+1,u=new Float32Array(o.count*3);for(let d=0;d<=n*2;d++){let p=d*c,m=p+c-1,g=new A(h.getX(p)+h.getX(m),h.getY(p)+h.getY(m),h.getZ(p)+h.getZ(m)).normalize();h.setXYZ(p,g.x,g.y,g.z),h.setXYZ(m,g.x,g.y,g.z)}for(let d=0;d<o.count;d++){let p=o.getX(d),m=o.getY(d),g=o.getZ(d),f=Math.hypot(p,g)||1,v=1-Math.abs(Tn(p/f*2.6+l,.2,g/f*2.6)-.5)*2,y=Math.min(1,Math.max(0,(m+i)/(i*.8)));u.fill((.6+.4*y)*(1-.35*v**5),d*3,d*3+3)}return a.setAttribute("color",new et(u,3)),la(a,2,r)}function z0(s,e){let t=xt(e*5+Math.round(s*100)),i=new qe(.02,.07,s*.9,6),n=[le(i,"#4a382b").translate(0,s*.42,0)],r=7,a=new he("#1b2a1c"),o=new he("#5b7342"),l=new he;for(let h=0;h<r;h++){let c=h/(r-1),u=s*(.25-.2*c)*(.9+t()*.25),d=s*(.2+.68*c),p=14,m=[],g=[],f=t()*6,v=(S,b)=>{let I=f+S%p/p*6.283,E=S%p%2?.52:.9+dl(S%p,h,e)*.3;return b===0?[0,d+s*.15,0]:b===1?[Math.cos(I)*u*E,d-s*.05*E,Math.sin(I)*u*E]:[Math.cos(I)*u*.2,d+s*.01,Math.sin(I)*u*.2]},y=(S,b)=>(l.copy(a).lerp(o,S===1?b%2?.3:.85:S===0?.35:0),[l.r,l.g,l.b]);for(let S=0;S<p;S++)for(let b of[[[S,0],[S+1,1],[S,1]],[[S,2],[S,1],[S+1,1]]])for(let[I,E]of b)m.push(...v(I,E)),g.push(...y(E,I));let x=new tt;x.setAttribute("position",new Re(m,3)),x.setAttribute("color",new Re(g,3)),x.setAttribute("uv",new Re(new Float32Array(m.length/3*2),2));let _=new Float32Array(m.length);for(let S=0;S<m.length;S+=3){let b=new A(m[S],(m[S+1]-d)*1.5+u*.55,m[S+2]).normalize();_.set([b.x,b.y,b.z],S)}x.setAttribute("normal",new et(_,3)),n.push(la(x,3))}return Le(n)}function B0(s,e){let t=new $i(s,3),i=t.attributes.position,n=new Float32Array(i.count*3),r=new he,a=new he("#26361f"),o=new he("#74834a");for(let l=0;l<i.count;l++){let h=i.getX(l)/s,c=i.getY(l)/s,u=i.getZ(l)/s,d=.68+.6*Tn(h*2.6+e,c*2.6,u*2.6);i.setXYZ(l,h*s*d*1.25,Math.max(-.1,c*.75)*s*d,u*s*d*1.1),r.copy(a).lerp(o,Math.min(1,Math.max(0,(c*.5+.4)*(d-.4)*1.7))),n.set([r.r,r.g,r.b],l*3)}return t.setAttribute("color",new et(n,3)),la(t,3)}function ml(s,e="crag",t=1){let i=xt(s*7+1),n=[up(s,3.4,.5,6.4,Math.round(19*t))],r=(o,l,h,c)=>n.push(up(s*3+o,h,c,1.6,Math.round(12*t),.7).translate(o,0,l)),a=(o,l,h)=>n.push(z0(h,s).rotateY(i()*6).translate(o,.28,l));for(let o=0;o<4;o++){let l=i()*6.283,h=1.5+i()*.9;n.push(B0(.2+i()*.22,s+o).translate(Math.cos(l)*h,.33,Math.sin(l)*h))}if(e==="mill"){let o=new qe(.72,1.12,3.1,12,6).toNonIndexed(),l="#3d2d23";o.computeVertexNormals();let h=new Float32Array(o.attributes.position.count*3);for(let c=0;c<h.length;c+=9)h.fill(.75+.35*dl(c,s,5),c,c+9);o.setAttribute("color",new et(h,3)),n.push(le(o,"#a39783").translate(0,1.8,0),le(new qe(.4,.86,.95,8),l).translate(0,3.72,0),le(new qe(1.32,1.32,.09,12),l).translate(0,1.75,0),le(new qe(.08,.08,.9,8).rotateX(Math.PI/2),ut).translate(0,3.5,.6),Rt(.46,.85,.2,"#241a15").translate(0,.7,1),Rt(.24,.36,.14,"#1f2126").translate(0,2.6,.82));for(let c=0;c<12;c++){let u=c/12*6.283,d=Math.cos(u),p=Math.sin(u);n.push(pt([d*1.28,1.75,p*1.28],[d*1.28,2.15,p*1.28],.05,l),pt([d*.95,1.1,p*.95],[d*1.28,1.72,p*1.28],.07,l))}r(-2,-1.1,1.1,1.7),a(1.9,-.7,1.7),a(2.2,.3,1.2)}else if(e==="mast"){Xn(n,6.6,6.5,.22,.75);for(let[o,l]of[[6.2,1.5],[5,2.1]])n.push(Rt(l*2,.12,.12,ut).translate(0,o,0),pt([-l,o,0],[0,o+.55,0],.05),pt([l,o,0],[0,o+.55,0],.05));for(let[o,l]of[[-2.2,1.2],[2.3,.9],[.3,-2.3]])n.push(pt([0,5,0],[o,.2,l],.035,di,!0));r(1.7,-1.2,1,1.5),a(-1.7,-.6,1.3)}else{r(-1.1+i()*.5,-.9,1.5,3.2+i()*1.6),r(.7+i()*.6,-1.2,1.1,1.7+i()*1.6),s%2&&r(-2.1,.5,.8,1.2);for(let o=0;o<2+s%3;o++)a(.2+i()*2,.1+i()*1.5,1.1+i()*1.1)}return Le(n)}var Cp="#232a3d",Pp="#1a2030",ha=3.4;function Ip(s,e,t){let i=[le(Ye(e,.07,.24,.03),Cp).translate(s*e/2,0,-.08)];for(let n=0;n<t;n++){let r=(n+.6)/t,a=.34+r*.26;i.push(le(Ye(e/t+.05,.03,a,.012),n%2?Pp:Cp).rotateY(s*-r*.35).translate(s*e*r,-.01-n*.004,a/2))}return Le(i)}var Uc=class{constructor(e,t){let{feather:i,eye:n,white:r,beak:a}=e,o=new St(1,20,14);this.root=new nt;let l=(h,c,u,d,p,m,g=1,f=g,v=g)=>{let y=new xe(c,u);return y.position.set(d,p,m),y.scale.set(g,f,v),y.castShadow=!0,h.add(y),y};l(this.root,o,i,0,0,0,.32,.3,.5),l(this.root,Le([-1,0,1].map(h=>le(Ye(.16,.04,.62,.02),Pp).rotateY(h*.24).translate(h*.13,0,.3))),i,0,.03,.4),this.head=new nt,this.head.position.set(0,.2,-.46),this.root.add(this.head),l(this.head,o,i,0,.03,0,.25,.235,.25),this.jaw=[1,-1].map(h=>l(this.head,new Ji(.1,.42,10).rotateX(-Math.PI/2).scale(1,.55,1),a,0,h*.03,-.38));for(let h of[-1,1])l(this.head,o,r,h*.13,.09,-.15,.085),l(this.head,o,n,h*.142,.085,-.214,.045),l(this.head,Ye(.2,.05,.1,.02),i,h*.125,.165,-.19).rotation.z=h*.42,l(this.root,new qe(.025,.025,.3,6),a,h*.12,-.36,.1);for(let h=0;h<3;h++)l(this.head,new Ji(.035,.22,6),i,(h-1)*.06,.29,.03).rotation.set(.5,0,(1-h)*.4);this.wings=[-1,1].map(h=>{let c=new nt,u=new nt;return c.position.set(h*.22,.1,-.05),u.position.x=h*.62,l(c,Ip(h,.64,4),i,0,0,0),l(u,Ip(h,.6,4),i,0,0,0),c.add(u),this.root.add(c),{inner:c,outer:u,s:h}}),this.cheese=l(this.root,t,e.cheese,0,-.85,.05,2.3),this.pos=new A,this.root.scale.setScalar(1.15)}reset(){this.placed=!1,this.flee=-1,this.caw=2.5,this.cheese.parent!==this.root&&this.root.add(this.cheese),this.cheese.position.set(0,-.85,.05),this.cheese.rotation.set(0,0,0),this.cheese.scale.setScalar(2.3),this.cheese.visible=!0}flap(e,t,i){let n=Math.sin(e*t);for(let{inner:r,outer:a,s:o}of this.wings)r.rotation.z=o*(.18+n*.62*i),a.rotation.z=o*(Math.sin(e*t-.9)*.5*i-.08)}},Lp=`float hash(vec2 p){ p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
  float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
  float fbm(vec2 p){ return noise(p) * .55 + noise(p * 2.1 + 7.) * .3 + noise(p * 4.3 + 3.) * .15; }`,Dp=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function k0(s){let e=new nt;for(let n=0;n<3;n++){let r=[];for(let o=0;o<=14;o++){let l=o/14;r.push(new Q((.7+l**1.7*6.2)*(1-n*.24),l*17))}let a=new xe(new Hn(r,36),new ht({transparent:!0,depthWrite:!1,side:ct,uniforms:{time:s,k:{value:n}},vertexShader:`uniform float time, k; varying vec2 q; varying float rim;
        void main(){ q = uv; vec3 p = position; float w = uv.y * uv.y * 1.6; p.x += sin(time * 1.7 + uv.y * 4.) * w; p.z += cos(time * 1.3 + uv.y * 3.) * w;
          vec3 n = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(p, 1.); rim = abs(dot(n, normalize(-v.xyz))); gl_Position = projectionMatrix * v; }`,fragmentShader:`uniform float time, k; varying vec2 q; varying float rim; ${Lp}
        void main(){ float turn = q.x * 8. + time * (1.9 + k * .7) + q.y * 5.; vec2 c = vec2(mod(turn, 8.), q.y * 9. - time * .5);
          float n = mix(fbm(c), fbm(c - vec2(8., 0.)), smoothstep(7., 8., c.x));
          float a = smoothstep(.3, .72, n) * smoothstep(0., .25, rim) * smoothstep(1., .72, q.y) * (.5 + k * .15);
          gl_FragColor = vec4(mix(vec3(.17, .16, .19), vec3(.72, .62, .5), n * n), a); ${Dp} }`}));a.renderOrder=4+n,a.frustumCulled=!1,e.add(a)}let t=new yn(Ye(.9,.08,.24,.02),new wt({color:"#8a5a33",roughness:.8}),26);t.frustumCulled=!1,e.add(t);let i=new Lt;return e.userData.tick=n=>{for(let r=0;r<t.count;r++){let a=(r/t.count+n*.07)%1,o=n*(5-a*2.4)+r*2.4,l=.9+a**1.6*6;i.position.set(Math.cos(o)*l,a*15,Math.sin(o)*l),i.rotation.set(o*1.3,o,r+n*3),i.updateMatrix(),t.setMatrixAt(r,i.matrix)}t.instanceMatrix.needsUpdate=!0},e}function H0(s){let e=new xe(new Bs(75,72,0,Math.PI*2).rotateX(-Math.PI/2),new ht({transparent:!0,side:ct,depthWrite:!1,uniforms:{time:s,flash:{value:0}},vertexShader:"varying vec3 w; varying float r; void main(){ r = length(position.xz) / 75.; vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`uniform float time, flash; varying vec3 w; varying float r; ${Lp}
      void main(){ vec2 p = w.xz * .16; float a = fbm(p + time * .16), n = fbm(p * 1.3 + a * 1.7 - time * .11), glow = smoothstep(.55, .85, fbm(w.xz * .07 + time * .3));
        vec3 c = mix(vec3(.045, .06, .12), vec3(.33, .38, .52), smoothstep(.25, .8, n)); c += vec3(.75, .82, 1.) * glow * flash;
        gl_FragColor = vec4(c, smoothstep(1., .55, r) * (.8 + n * .2)); ${Dp} }`}));return e.renderOrder=3,e.frustumCulled=!1,e}var G0=s=>{let e=s.platforms.filter(i=>!i.side).map(i=>[i.x,i.y,i.z]),t=[0];for(let i=1;i<e.length;i++)t.push(t[i-1]+Math.hypot(...e[i].map((n,r)=>n-e[i-1][r])));return{pts:e,s:t,total:t[t.length-1]}},fl=class{constructor(e){this.stage=e,this.mats={feather:new wt({color:"#4a5578",roughness:.45,metalness:.15}),eye:new wt({color:"#0d0f14",roughness:.1}),white:new wt({color:"#ffe9a8",roughness:.4,emissive:"#7a5200",emissiveIntensity:.5}),beak:new wt({color:"#f09a1e",roughness:.45}),cheese:e.mat.crumb},this.steel=e.mat.metal.clone(),this.steel.transparent=!0,this.steel.emissive=new he("#5a3a10"),this.steel.emissiveIntensity=.5}build(e){let{stage:t}=this,i=t.air.u.time,n=new Set((e.chases||[]).map(a=>a.kind)),r=(a,o)=>{this[a]||(this[a]=o(),t.scene.add(this[a])),this[a].visible=!1};e.crow&&!this.crow&&(this.crow=new Uc(this.mats,t.geo.crumb),t.scene.add(this.crow.root)),this.crow&&(this.crow.root.visible=!!e.crow,this.crow.reset());for(let a of["gear","storm","flood"])this[a]&&(this[a].visible=!1);n.has("gear")&&r("gear",()=>{let a=new xe(pl(ha),this.steel);return a.castShadow=!0,a.scale.z=1.9,a.rotation.order="YXZ",a}),n.has("storm")&&r("storm",()=>k0(i)),n.has("flood")&&r("flood",()=>H0(i)),this.level=e,this.path=e.crow?G0(e):null,this.height=null}respawn(){this.height=null,this.crow&&this.crow.reset()}update(e,t,i,n){if(!this.level)return!1;let r=e.chase>=0?e.chases[e.chase]:null,a=this.stage.camera.position;if(this.gear){let o=!!r&&r.kind==="gear";if(o&&!this.gear.visible&&(this.dropped=i),this.gear.visible=o,o){let l=sr(r,e.front-ha),h=Math.max(0,1-(i-this.dropped)/.45);this.gear.position.set(l.x,l.y+ha+h*h*12+Math.abs(Math.sin(e.front*.9))*.16,l.z),this.gear.rotation.set(0,l.yaw+Math.PI/2+Math.sin(e.front*.3)*.38,-e.front/ha),this.steel.opacity+=((this.gear.position.distanceTo(a)<ha+3.5?.28:1)-this.steel.opacity)*Math.min(1,t*9)}}if(this.storm&&(this.storm.visible=!!r&&r.kind==="storm",this.storm.visible)){let o=sr(r,e.front-1.6);this.storm.position.set(o.x,o.y-3.5,o.z),this.storm.userData.tick(i)}if(this.flood&&(this.level.chases||[]).some(o=>o.kind==="flood")){let o=this.level.chases.find(h=>h.kind==="flood"),l=r?e.front:n.y-o.lead-12;this.height=this.height===null?l:this.height+(l-this.height)*Math.min(1,t*(r?6:1.5)),this.flood.visible=!0,this.flood.position.set(n.x,this.height,n.z),this.flood.material.uniforms.flash.value=Math.max(0,Math.sin(i*1.3)*Math.sin(i*7.1)*Math.sin(i*23))**2*1.6}return this.moveCrow(e,t,i,n)}moveCrow(e,t,i,n){let{crow:r,path:a,level:o}=this;if(!r||!o.crow)return!1;let l=r.root,h=!1;if(r.flee>=0){r.flee+=t,l.position.addScaledVector(r.away,t*(2+r.flee*9)),l.rotation.z=Math.sin(i*17)*.3*Math.max(0,1-r.flee),r.flap(i,27,1.2);let S=r.cheese,b=Math.min(1,r.flee/.75);return S.position.lerpVectors(r.dropFrom,r.dropTo,b),S.position.y+=Math.sin(b*Math.PI)*1.1,S.rotation.y=i*3,!1}let c=ps(a,n.x,n.y-de.R,n.z).s,u=o.crow==="thief",d=u?6+e.t*e.t*.9:9.5,p=sr(a,Math.min(c+d,a.total-.01)),m=Se(c+d-a.total,0,u?40:4);p.x-=Math.sin(p.yaw)*m,p.z-=Math.cos(p.yaw)*m;let g=new A(p.x+Math.sin(i*.9)*.7+(u?0:2.6),p.y+3.1+Math.sin(i*2.1)*.3+(u?e.t*.9:0),p.z);r.placed||(l.position.copy(g),r.placed=!0);let f=l.position.clone();l.position.lerp(g,1-Math.exp(-t*3.2));let v=l.position.distanceTo(f)/Math.max(t,.001),y=v<1.6,x=y?Math.atan2(l.position.x-n.x,l.position.z-n.z):p.yaw;l.rotation.y+=Math.atan2(Math.sin(x-l.rotation.y),Math.cos(x-l.rotation.y))*Math.min(1,t*5),l.rotation.x=Se(-v*.03,-.3,0),l.rotation.z=0,r.flap(i,y?9:14,y?.8:1),r.caw-=t,r.caw<0&&(r.caw=5+Math.random()*5,h=!u||e.t<4);let _=r.caw>4.6?.28:.02;return r.jaw[0].rotation.x=_,r.jaw[1].rotation.x=-_,r.root.visible=!u||e.t<7,h}dropCheese(e,t,i){let{crow:n}=this;!n||this.level.crow!=="chase"||n.flee>=0||(n.flee=0,n.away=new A(n.root.position.x>e?.5:-.5,.75,-.6),n.dropFrom=n.cheese.getWorldPosition(new A),n.dropTo=new A(e+2.1,t+.75,i+.4),this.stage.scene.add(n.cheese),n.cheese.scale.setScalar(2.6))}};var Np=`
  float h31(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  vec3 h33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
  float vnoise(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float pores(vec3 p){ vec3 i = floor(p), f = fract(p) - .5, r = h33(i); float s = .1 + .26 * r.x * r.x;
    return 1. - smoothstep(s * .45, s, length(f - (r - .5) * .5)); }`;function ei(s,{freq:e=14,bump:t=.006,mottle:i=.16,pore:n=0,rust:r=0,rim:a=0,rimColor:o="1.0, .93, .82"}={}){let l=new wt(s),h=c=>c.toFixed(4);return l.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vObj;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vObj;${Np}
        float relief(vec3 p){ float h = vnoise(p * ${h(e)}) * .65 + vnoise(p * ${h(e*2.7)}) * .35;
          ${n?`h -= pores(p * ${h(n)}) * 1.6 + pores(p * ${h(n*2.1)} + 7.) * .7;`:""} return h; }`).replace("#include <color_fragment>",`#include <color_fragment>
        float spot = vnoise(vObj * ${h(e*.22)}) * .6 + vnoise(vObj * ${h(e)}) * .4;
        diffuseColor.rgb *= 1. + (spot - .5) * ${h(i*2)};
        ${r?`float rusty = smoothstep(.5, .95, vnoise(vObj * 1.7 + 4.) * .5 + vnoise(vObj * 13.) * .28 + vnoise(vObj * 34.) * .22) * ${h(r)};
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.17, .085, .045) * (.6 + spot * .8), rusty);`:""}
        ${n?`diffuseColor.rgb *= 1. - vec3(.2, .34, .5) * min(1., pores(vObj * ${h(n)}) + pores(vObj * ${h(n*2.1)} + 7.) * .6);`:""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (spot - .5) * .35, .05, 1.);`+(r?`
roughnessFactor = mix(roughnessFactor, .95, rusty);`:"")).replace("#include <metalnessmap_fragment>","#include <metalnessmap_fragment>"+(r?`
metalnessFactor *= 1. - rusty;`:"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { vec3 px = dFdx(vObj), py = dFdy(vObj);
          float fade = 1. - smoothstep(.25, 1.1, max(length(px), length(py)) * ${h(e*2)});
          if (fade > 0.) {
            float h0 = relief(vObj), hx = relief(vObj + px) - h0, hy = relief(vObj + py) - h0;
            vec3 vx = dFdx(-vViewPosition), vy = dFdy(-vViewPosition), r1 = cross(vy, normal), r2 = cross(normal, vx);
            float det = dot(vx, r1);
            normal = normalize(abs(det) * normal - sign(det) * (hx * r1 + hy * r2) * ${h(t)} * fade);
          } }`).replace("#include <opaque_fragment>",`${a?`outgoingLight += diffuseColor.rgb * vec3(${o}) * ${h(a)} * pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 2.4);`:""}
#include <opaque_fragment>`)},l.customProgramCacheKey=()=>["textured",e,t,i,n,r,a,o].join(),l}function V0(){let e=En(51),t=En(52),i=new Float32Array(512*512),n=new Uint8Array(512*512*4),r=o=>1-Math.abs(o-.5)*2;for(let o=0;o<512;o++)for(let l=0;l<512;l++){let h=l/512,c=o/512,u=h+(e(h,c,7)-.5)*.09,d=c+(t(h,c,7)-.5)*.09,p=Math.max(r(e(u,d,5,4))**14,r(t(u,d,11,8))**12*.6);i[o*512+l]=e(u,d,9,14)*.34+t(u,d,22,34)*.24+e(h,c,60,80)*.14+t(h,c,150)*.08-p*.42+.3}for(let o=0;o<512;o++)for(let l=0;l<512;l++){let h=o*512+l,c=i[o*512+(l+1)%512]-i[o*512+(l+512-1)%512],u=i[(o+1)%512*512+l]-i[(o+512-1)%512*512+l];n.set([128+c*700,128+u*700,i[h]*255,(e(l/512,o/512,4,5)*.6+t(l/512,o/512,17,13)*.4)*255].map(d=>Math.max(0,Math.min(255,d))),h*4)}let a=new Ui(n,512,512,Bt);return a.wrapS=a.wrapT=Ni,a.magFilter=Ht,a.minFilter=hi,a.generateMipmaps=!0,a.needsUpdate=!0,a}function Up(){let s=new wt({vertexColors:!0,roughness:.95}),e={value:V0()};return s.onBeforeCompile=t=>{t.uniforms.rock=e,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vObj, vUp; varying vec2 vKind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position; vUp = normal; vKind = uv;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vObj, vUp; varying vec2 vKind; uniform sampler2D rock; uniform mat3 normalMatrix;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 on = normalize(vUp), w = pow(abs(on), vec3(4.)); w /= w.x + w.y + w.z;
        vec4 X = texture2D(rock, vObj.zy * .3), Y = texture2D(rock, vObj.xz * .3), Z = texture2D(rock, vObj.xy * .3 + .5), T = X * w.x + Y * w.y + Z * w.z;
        vec2 gx = X.xy - .5, gy = Y.xy - .5, gz = Z.xy - .5;
        vec3 dent = vec3(0., gx.y, gx.x) * w.x + vec3(gy.x, 0., gy.y) * w.y + vec3(gz.x, gz.y, 0.) * w.z;
        float grass = 0., isRock = step(1.5, vKind.x) * step(vKind.x, 2.5);
        if (isRock > .5) {
          // Gesteinsschichten: leicht gewellte Bänder in Grau, Ocker und Dunkelbraun
          float band = vObj.y * 1.1 + T.a * 1.5 + sin(vObj.x * .7 + vObj.z * .5) * .35;
          vec3 stone = mix(vec3(.205, .185, .168), vec3(.33, .29, .245), smoothstep(.25, .75, .5 + .5 * sin(band * 2.6)));
          stone = mix(stone, vec3(.29, .215, .15), smoothstep(.55, .8, .5 + .5 * sin(band * 1.13 + 1.7)) * .6);
          stone *= .45 + T.b * 1.15;
          // Gras auf allem Flachen, am Rand franst es ins Gestein aus
          grass = smoothstep(.5, .72, on.y + (T.b - .5) * .55) * smoothstep(-1.5, -.3, vObj.y) * min(1., vKind.y * 1.3);
          vec3 turf = mix(vec3(.07, .105, .035), vec3(.215, .225, .085), T.a * .75 + (T.b - .4) * .9);
          diffuseColor.rgb *= mix(stone, turf, grass);
          dent *= mix(1., .55, grass);
        } else if (vKind.x > 2.5) { diffuseColor.rgb *= .6 + T.b * .95; dent *= .8; }
        else { diffuseColor.rgb *= .78 + T.b * .5; dent *= .3; }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize(normal - normalMatrix * dent * 1.5);`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= mix(1., .35 + T.b * 1.25, isRock); reflectedLight.indirectSpecular *= mix(1., .3, isRock);`)},s.customProgramCacheKey=()=>"nature",s}function Fc(s,e){let t=new wt(s);return t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vObj;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vObj; float stain;`).replace("#include <map_fragment>",`#include <map_fragment>
        stain = textureLod(map, vObj.xz * vec2(.043, .031) + .37, 2.).g * .65 + textureLod(map, vObj.zx * vec2(.12, .09), 3.).g * .35;
        float wet = smoothstep(.62, .3, stain), grey = dot(diffuseColor.rgb, vec3(.3, .55, .15));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.06, 1., .92) * grey, ${e.toFixed(2)} * (.55 + .45 * smoothstep(.35, .65, stain)));
        diffuseColor.rgb *= 1. - wet * .26;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor - wet * .22, .2, 1.);`)},t.customProgramCacheKey=()=>`wood${e}`,t}var ca={shells:12,length:.04};function Fp(s){let e=new wt({color:s,roughness:.95,alphaToCoverage:!0,envMapIntensity:.9,blending:No,blendSrc:Zr,blendDst:Yr,blendSrcAlpha:Yr,blendDstAlpha:Zr});return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRoot; varying float vShell;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vRoot = position; vShell = float(gl_InstanceID) / ${ca.shells.toFixed(1)};
        transformed += normalize(normal + vec3(0., -.55, .35) * vShell) * ${ca.length.toFixed(3)} * vShell;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRoot; varying float vShell;${Np}`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 hp = vRoot * 62.; vec3 id = floor(hp), rnd = h33(id);
        float tuft = vnoise(vRoot * 13.);
        if (vShell > .01) {
          float tip = .55 + .45 * rnd.y * (.6 + tuft * .8);
          float thick = .62 * (1. - vShell / tip);
          float d = length(fract(hp) - .5 - (rnd - .5) * .4);
          diffuseColor.a = smoothstep(thick, thick - .2, d);
          if (diffuseColor.a < .04) discard;
        }
        diffuseColor.rgb *= mix(vec3(.84, .77, .74), vec3(1.16), smoothstep(-.1, .7, vShell)) * (.92 + .13 * tuft + .06 * rnd.z);`).replace("#include <opaque_fragment>",`outgoingLight += vec3(1., .94, .86) * .2 * vShell * pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 2.);
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"fur",e}var pi=[{id:"emmentaler",name:"Emmentaler",base:"#ffc933",hole:"#e08f14"},{id:"edamer",name:"Edamer",base:"#e23c34",hole:"#ffcf52"},{id:"blau",name:"Blauschimmel",base:"#f6eed6",hole:"#4f7bb3"},{id:"erdbeer",name:"Erdbeerkäse",base:"#ff8fb3",hole:"#cc3f70"},{id:"mond",name:"Mondkäse",base:"#7773dd",hole:"#ffe68a"},{id:"gold",name:"Goldkäse",base:"#ffb400",hole:"#fff0a0",needsCrumbs:!0},{id:"raben",name:"Rabenkäse",exclusive:!0,base:"#262d47",hole:"#ffc23a",glow:1.5,finish:{roughness:.32,metalness:.25},trail:["#ffc23a","#39435f","#ffe39a"],glide:!0},{id:"komet",name:"Kometenkäse",exclusive:!0,base:"#3a2a28",hole:"#ff7a1c",glow:3.4,finish:{roughness:.7},trail:["#ff8a1e","#ffd25a","#e8401c"]},{id:"silber",name:"Quecksilberkäse",exclusive:!0,base:"#dfe7f0",hole:"#7f8ea3",finish:{roughness:.14,metalness:.72},trail:["#ffffff","#b9c8da","#8fd0ff"]},{id:"polar",name:"Polarlichtkäse",exclusive:!0,base:"#17364f",hole:"#5dffc0",glow:2.4,finish:{roughness:.28,metalness:.2},trail:["#5dffc0","#4fb8ff","#a08cff"]}],ua=(s={})=>ei({color:"#fff3e2",vertexColors:!0,roughness:.5,...s.finish},{freq:11,bump:.011,mottle:.17,pore:13,rim:.4,rimColor:"1.0, .72, .3"}),W0=(()=>{let s=xt(11),e=[],t=21;for(let i=0;i<t;i++){let n=1-(i+.5)/t*2,r=Math.sqrt(1-n*n),a=i*2.39996+s()*.5;e.push({v:new A(Math.cos(a)*r,n,Math.sin(a)*r).normalize(),size:.13+s()**1.5*.27})}for(let i=0;i<34;i++){let n=s()*2-1,r=Math.sqrt(1-n*n),a=s()*6.283;e.push({v:new A(Math.cos(a)*r,n,Math.sin(a)*r),size:.045+s()*.05})}return e})();function Oc(s,e){let t=new St(1,112,76),i=t.attributes.position,n=new A,r=new he(s.base),a=new he(s.hole).multiplyScalar(s.glow||1),o=new he,l=new Float32Array(i.count*3);for(let h=0;h<i.count;h++){n.fromBufferAttribute(i,h).normalize();let c=0,u=0,d=0,p=1+.07*Math.sin(n.x*9+n.y*5)*Math.sin(n.z*8-n.y*6);for(let g of W0){let f=Math.acos(Se(n.dot(g.v),-1,1))/(g.size*p);f<1?(c=Math.max(c,g.size*.55*Math.sqrt(1-f*f)),u=Math.max(u,Se((1-f)*4,0,1)*(.7+.3*(1-f*f)))):f<1.22&&(d=Math.max(d,1-(f-1)/.22))}let m=Math.sin(n.x*4+1)*Math.sin(n.y*5)*Math.sin(n.z*4+2)*.012;n.multiplyScalar(e*(1-c+m*(1-u)-.004)),i.setXYZ(h,n.x,n.y,n.z),o.copy(r).lerp(a,u).multiplyScalar(1+d*.12-u*.16),l.set([o.r,o.g,o.b],h*3)}return t.setAttribute("color",new et(l,3)),t.computeVertexNormals(),t}var gl;function Op(s,e,t){gl??(gl=ap());let i=gl.map.clone(),n=gl.bump.clone();return i.repeat.set(s,e),n.repeat.copy(i.repeat),new wt({map:i,bumpMap:n,bumpScale:2.2,roughness:.96,side:ct,envMapIntensity:.7,...t?{alphaMap:t,alphaTest:.5}:{}})}var vl=class{constructor(e){this.radius=e,this.mesh=new xe(new tt,ua()),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.root=new nt,this.root.add(this.mesh),this.flat=this.flatV=this.way=0,this.axis=new A,this.turn=new Gt}setSkin(e){if(e===this.skin)return;this.skin=e,this.mesh.geometry.dispose();let t=pi.find(i=>i.id===e)||pi[0];this.mesh.geometry=Oc(t,this.radius),this.mesh.material.dispose(),this.mesh.material=ua(t)}hit(e){this.flatV-=e}update(e,t){e=Math.min(e,.033),this.flatV+=(-this.flat*520-this.flatV*17)*e,this.flat=Se(this.flat+this.flatV*e,-.24,.2);let i=Math.sin(this.way*9)*Math.sin(this.way*5.3)*Se(t/7.5,0,1)*.022,n=this.flat+i*.5;return this.root.scale.set(1-n*.55,1+n,1-n*.55),this.lift=this.radius*n,this.lift*2}place(e,t,i){this.root.position.set(e,t+(this.lift||0),i)}roll(e,t){let i=Math.hypot(e,t);i<1e-6||(this.way+=i,this.axis.set(t/i,0,-e/i),this.mesh.quaternion.premultiply(this.turn.setFromAxisAngle(this.axis,i/this.radius)))}},yl=class{constructor(){this.root=new nt,this.tilt=new nt,this.root.add(this.tilt);let e={fur:Fp("#fff7ee"),skin:ei({color:"#f3a0ac",roughness:.62},{freq:60,bump:.05,mottle:.12,rim:.5,rimColor:"1.0, .6, .55"}),red:Op(16,2.4),ribbon:Op(2.4,9,op()),nose:ei({color:"#ee6a80",roughness:.28},{freq:22,bump:.03,mottle:.08}),eye:new wt({color:"#1d1218",roughness:.06,envMapIntensity:1.6}),shine:new oi({color:"#ffffff"})},t=new St(1,28,20),i=new Ue;this.furParts=[];let n=(l,h,c,u,d,p,m=p,g=p,f=t)=>{let v;if(h===e.fur){v=new yn(f.clone().scale(p,m,g),h,ca.shells);for(let y=0;y<ca.shells;y++)v.setMatrixAt(y,i);v.frustumCulled=!1,v.onBeforeShadow=()=>{v.shells=v.count,v.count=1},v.onAfterShadow=()=>{v.count=v.shells},this.furParts.push(v)}else v=new xe(f,h),v.scale.set(p,m,g);return v.position.set(c,u,d),v.receiveShadow=h!==e.shine,v.castShadow=h!==e.shine,l.add(v),v},r=(l,h,c,u)=>{let d=new nt;return d.position.set(h,c,u),l.add(d),d};this.body=r(this.tilt,0,.14,0),n(this.body,e.fur,0,.27,.02,.25,.31,.235),this.legs=[-1,1].map(l=>{let h=r(this.tilt,l*.12,.17,0);return n(h,e.fur,0,-.03,0,.09,.13,.09),n(h,e.skin,0,-.13,-.06,.085,.05,.15),h}),this.arms=[-1,1].map(l=>{let h=r(this.body,l*.2,.41,-.02),c=n(h,e.fur,l*.12,0,0,.15,.065,.065);return c.castShadow=!0,n(h,e.skin,l*.27,0,0,.062),h}),this.head=r(this.body,0,.68,-.03),n(this.head,e.fur,0,.08,0,.3,.275,.28),n(this.head,e.fur,0,0,-.22,.155,.125,.16),n(this.head,e.nose,0,.045,-.385,.056,.046,.045),this.eyes=[-1,1].map(l=>{let h=r(this.head,l*.125,.12,-.232);return n(h,e.eye,0,0,0,.05,.068,.04),n(h,e.shine,-.012,.028,-.034,.017),n(this.head,e.skin,l*.205,.015,-.2,.05,.036,.03),h}),this.ears=[-1,1].map(l=>{let h=r(this.head,l*.2,.26,.03);return h.rotation.z=-l*.42,n(h,e.fur,0,.15,0,.185,.19,.06),n(h,e.skin,0,.145,-.032,.13,.135,.045),h});let a=n(this.body,e.red,0,.525,-.005,1,1,1,new li(.185,.072,14,30));a.rotation.x=Math.PI/2+.1,n(this.body,e.red,.07,.52,.2,.085,.075,.07),this.scarf=[0,1].map(l=>{let h=new At(1,1,3,9),c=new xe(h,e.ribbon);return c.position.set(.04+l*.05,.53,.2),c.castShadow=!0,c.frustumCulled=!1,this.body.add(c),c}),this.tail=[];let o=r(this.body,0,.1,.2);for(let l=0;l<9;l++){let h=.056-l*.0035;n(o,e.skin,0,0,.055,h,h,.08),this.tail.push(o),o=r(o,0,0,.105)}this.run=0,this.leanX=this.leanZ=this.leanVX=this.leanVZ=0,this.squash=this.squashV=this.air=0,this.yaw=this.ear=this.earV=this.edgeX=this.edgeZ=this.wind=0,this.spin=this.cheer=this.squint=this.idle=0}kick(e){this.squashV=e}react(e){e==="twirl"?this.spin=1:e==="cheer"?this.cheer=.7:this.squint=.22}update(e,t){e=Math.min(e,.033);let i=t.time,n=x=>1-Math.exp(-e*x),r=t.edge||{x:0,z:0};this.edgeX+=(r.x-this.edgeX)*n(9),this.edgeZ+=(r.z-this.edgeZ)*n(9),this.wind+=((t.wind||0)-this.wind)*n(7),this.spin=Math.max(0,this.spin-e*1.5),this.cheer=Math.max(0,this.cheer-e),this.squint=Math.max(0,this.squint-e),this.idle=t.speed<.4&&t.grounded&&!t.happy?this.idle+e:0;let a=Se(Math.hypot(this.edgeX,this.edgeZ),0,1)*(1-Se(t.speed/9,0,.6)),o=t.happy||this.cheer>0,l=t.yaw-this.yaw;l=Math.atan2(Math.sin(l),Math.cos(l)),this.yaw+=l*(1-Math.exp(-e*11)),this.root.rotation.y=this.yaw;let h=(x,_,S)=>{this[_]+=((S-this[x])*120-this[_]*9)*e,this[x]+=this[_]*e};h("leanX","leanVX",Se(-t.az*.017-t.speed*.034+this.edgeZ*.34,-.52,.5)),h("leanZ","leanVZ",Se(-t.ax*.019-l*.3+this.edgeX*.34,-.5,.5)),this.tilt.rotation.set(this.leanX,0,this.leanZ+Math.sin(i*2.3)*.03+Math.sin(i*13)*.07*a),this.tilt.position.set(-Math.sin(this.leanZ)*.1,0,Math.sin(this.leanX)*.1),this.squashV+=(-this.squash*380-this.squashV*16)*e,this.squash+=this.squashV*e,this.root.scale.set(1-this.squash*.5,1+this.squash,1-this.squash*.5),this.air+=((t.grounded?0:1)-this.air)*(1-Math.exp(-e*14));let c=this.air,u=Se(t.vy/9,-1,1);this.run+=Math.max(t.speed,0)*e*2.6;let d=Se(t.speed/4,0,1)*(1-c);this.legs.forEach((x,_)=>{let S=this.run+_*Math.PI;x.rotation.x=Math.sin(S)*.75*d+c*(u>0?.5:-.35)*(_?1:.6),x.position.y=.17+Math.max(0,Math.cos(S))*.06*d}),this.body.position.y=.14+Math.abs(Math.sin(this.run))*.025*d+(o?Math.abs(Math.sin(i*9))*(t.happy?.16:.07):0);let p=this.spin*this.spin*(3-2*this.spin);this.body.rotation.y=Math.sin(this.run)*.12*d+p*Math.PI*2,this.arms.forEach((x,_)=>{let S=_?1:-1,b=a*(.75+Math.sin(i*21+_*2.4)*.6)+this.wind*(.5+Math.sin(i*16+_)*.25),I=o?1.15+Math.sin(i*14+_)*.25:-.45+c*(.95+u*.45)+Math.sin(i*3+_*2)*.07-S*this.leanZ*1.3+d*.25+b;x.rotation.set(0,S*Math.sin(this.run+_*Math.PI)*.5*d,S*I)});let m=Se(this.idle-2.2,0,1)*Math.sin(this.idle*.9)*1.25;this.head.rotation.set(-this.leanX*.6+c*u*.24-this.edgeZ*.42*a,Se(l,-.7,.7)*.8+m,-this.leanZ*.6),this.earV+=((Se(t.speed*.062,0,.5)+c*u*.75-this.wind*.5-this.ear)*170-this.earV*9)*e,this.ear+=this.earV*e,this.ears.forEach((x,_)=>{let S=_?1:-1;x.rotation.x=this.ear+Math.sin(i*4+_)*.03,x.rotation.z=-S*(.42+c*-u*.35)});let g=i%3.6<.13||o||this.squint>0,f=1+a*.32+c*(u<-.2?.3:0);this.eyes.forEach(x=>{x.scale.set(g?1:f,g?.16:f*(1-Se(t.speed-5,0,2.5)*.1*(1-c)),1)}),this.tail.forEach((x,_)=>{x.rotation.x=_===0?-.35+c*u*-.5:-.2-Math.sin(i*2.4+_*.5)*.05-c*(.16-u*.14),x.rotation.y=(_<5?.17:-.24)+Math.sin(i*3.2-_*.55)*(.1+d*.08)});let v=Se(t.speed/7,0,1),y=Se(-l*.05-t.ax*.0012,-.05,.05);this.scarf.forEach((x,_)=>{let S=x.geometry.attributes.position,b=0,I=0,E=0;for(let P=0;P<=9;P++){let O=Math.sin(i*(5+v*13+this.wind*9)-P*.85+_*1.9)*(.12+v*.44+this.wind*.3)*(P/9),k=1.3-v*1.12+c*u*.95-this.wind*2+O;P&&(I+=Math.cos(k)*.078,b-=Math.sin(k)*.078,E+=(_?.03:-.034)+O*.045+y*(P/5));let D=.075+P*.0075;for(let G=0;G<4;G++)S.setXYZ(P*4+G,E+(G/1.5-1)*D,b+Math.sin(G*2+P)*.008,I)}S.needsUpdate=!0,x.geometry.computeVertexNormals()})}};var zc=.0125,X0=104,j0=6.6;function q0(){let e=new Float32Array(262144),t=En(21),i=En(22),n=(f,v)=>{let y=xt(v),x=[];for(let _=0;_<f*f;_++)x.push([y(),y(),.72+y()*.5]);return(_,S)=>{let b=_*f,I=S*f,E=Math.floor(b),P=Math.floor(I),O=0;for(let k=-1;k<2;k++)for(let D=-1;D<2;D++){let G=x[(P+k+f)%f*f+(E+D+f)%f],B=E+D+G[0]-b,X=P+k+G[1]-I,j=1-(B*B+X*X)/(G[2]*G[2]);j>O&&(O=j)}return Math.sqrt(O)}},r=n(9,1),a=n(21,2),o=n(37,3),l=n(80,4),h=f=>f-Math.floor(f);for(let f=0;f<512;f++)for(let v=0;v<512;v++){let y=v/512,x=f/512,_=h(y+(t(y,x,6)-.5)*.045+(t(y,x,26)-.5)*.006),S=h(x+(i(y,x,6)-.5)*.045+(i(y,x,26)-.5)*.006),b=r(_,S),I=a(_,S),E=.55+.75*t(y,x,3);e[f*512+v]=Math.min(1,(b*.56+I*.3*(.35+b*.65)+o(_,S)*.1+l(_,S)*.04)*E)}let c=Float32Array.from(e),u=new Float32Array(512*512),d=14;for(let f=0;f<2;f++)for(let[v,y,x,_]of[[1,0,c,u],[0,1,u,c]])for(let S=0;S<512;S++){let b=E=>{let P=(E+512)%512;return v?S*512+P:P*512+S},I=0;for(let E=-d;E<=d;E++)I+=x[b(E)];for(let E=0;E<512;E++)_[b(E)]=I/(2*d+1),I+=x[b(E+d+1)]-x[b(E-d)]}let p=new Uint8Array(512*512*4),m=f=>Math.max(0,Math.min(255,Math.round(f*255)));for(let f=0;f<512;f++)for(let v=0;v<512;v++){let y=f*512+v,x=e[f*512+(v+1)%512]-e[f*512+(v+512-1)%512],_=e[(f+1)%512*512+v]-e[(f+512-1)%512*512+v];p.set([m(e[y]),m(x*3+.5),m(_*3+.5),m(.5+(e[y]-c[y])*1.9)],y*4)}let g=new Ui(p,512,512,Bt);return g.wrapS=g.wrapT=Ni,g.magFilter=Ht,g.minFilter=hi,g.generateMipmaps=!0,g.anisotropy=4,g.needsUpdate=!0,g}function Y0(){let t=new Uint8Array(1048576),i=En(31);for(let r=0;r<4;r++){let a=xt(40+r),o=new Float32Array(256*256),l=[],h=r%2?.34:.25;for(let u=0;u<22;u++){let d=(a()-.5)*2*h;l.push([.5+d,.62-a()*.3*(1-Math.abs(d)/h*.8),.06+a()*.1])}for(let u=0;u<256;u++)for(let d=0;d<256;d++){let p=d/256,m=u/256,g=i(p,m+r*.21,9)-.5,f=i(p+.4,m+r*.13,9)-.5,v=i(p,m,34)-.5;p+=g*.09+v*.03,m+=f*.09+v*.03;let y=0;for(let[x,_,S]of l){let b=((p-x)**2+(m-_)**2)/(S*S);b<4&&(y+=Math.exp(-b*1.5))}o[u*256+d]=Math.max(0,1-Math.exp(-y*1.5)-.1)*(1-Math.min(1,Math.max(0,(m-.68)*5)))}let c=(u,d)=>u<0||d<0||u>=256||d>=256?0:o[(d|0)*256+(u|0)];for(let u=0;u<256;u++)for(let d=0;d<256;d++){let p=0;for(let v=1;v<=6;v++)p+=c(d+v*5,u-v*6);let m=((255-u+(r>1?256:0))*512+d+(r%2?256:0))*4,g=Math.min(1,o[u*256+d]*1.15),f=Math.min(1,d/14,u/14,(255-d)/14,(255-u)/14);t.set([Math.round(255*Math.exp(-p*.27)),0,0,Math.round(255*g*f)],m)}}let n=new Ui(t,512,512,Bt);return n.magFilter=Ht,n.minFilter=hi,n.generateMipmaps=!0,n.needsUpdate=!0,n}var da=`
#include <tonemapping_fragment>
#include <colorspace_fragment>`,xl=class{constructor(e,t){this.renderer=e,this.scene=t,this.relief=q0(),this.puffs=Y0();let i=()=>({value:new he});this.u={top:i(),mid:i(),horizon:i(),glow:i(),haze:i(),light:i(),shade:i(),sunDir:{value:new A},sunMax:{value:1},stars:{value:0},time:{value:0},relief:{value:this.relief},puffs:{value:this.puffs},view:{value:new A}},this.buildSky(),this.buildSea(),this.buildWisps(),this.buildMotes(),this.buildGusts(),this.buildShafts(),this.resetLight()}resetLight(){this.pmrem=new ir(this.renderer),this.envs={}}setTheme(e,t,i){let n=this.u;if(n.top.value.set(t.top),n.mid.value.set(t.mid),n.horizon.value.set(t.horizon),n.glow.value.set(t.sun),n.haze.value.set(t.haze),n.stars.value=t.stars||0,n.light.value.set(t.cloud),n.shade.value.set(t.shade),n.sunDir.value.copy(i),n.sunMax.value=(n.glow.value.r+n.glow.value.g+n.glow.value.b)/3*t.sunPower/Math.PI,!this.envs[e]){let r=new zn,a=new xe(new St(50,32,20),this.sky.material);r.add(a),this.envs[e]=this.pmrem.fromScene(r,.02,.1,100).texture,a.geometry.dispose()}this.scene.environment=this.envs[e]}buildSky(){this.sky=new xe(new St(330,40,24),new ht({side:ri,depthWrite:!1,fog:!1,uniforms:this.u,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 d; uniform vec3 top, mid, horizon, haze, glow, light, sunDir; uniform sampler2D relief; uniform float time, stars;
        float rand(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
        void main(){ vec3 v = normalize(d); float h = max(v.y, 0.), s = max(dot(v, sunDir), 0.);
          // Zur Sonne hin goldener, auf der Gegenseite kühler
          float toward = .5 + .5 * dot(normalize(v.xz + 1e-4), normalize(sunDir.xz));
          vec3 rim = mix(haze, horizon, smoothstep(.1, .95, toward));
          vec3 c = mix(rim, mid, 1. - exp(-h * mix(17., 8., toward * toward))); c = mix(c, top, smoothstep(.05, .4, h) * mix(1., .8, toward));
          vec2 q = v.xz / (v.y + .22);
          float veil = texture2D(relief, q * vec2(.09, .3) + time * .0006).r * .6 + texture2D(relief, q * vec2(.31, .8) + 3.1).r * .4;
          c = mix(c, light, smoothstep(.42, .85, veil) * smoothstep(.04, .3, h) * .16);
          if (stars > 0.) { vec3 g = v * 95., id = floor(g); float r1 = rand(id), dist = length(fract(g) - .5 - (vec3(rand(id + 7.), rand(id + 13.), rand(id + 23.)) - .5) * .5);
            c += vec3(.95, .97, 1.) * stars * step(.965, r1) * smoothstep(.16, .02, dist) * (.6 + .4 * sin(time * 2. + r1 * 900.)) * smoothstep(.08, .4, h) * 1.3; }
          // Strahlenkranz: Helligkeit wechselt mit dem Winkel um die Sonne
          vec3 su = normalize(cross(sunDir, vec3(0., 1., 0.))), sv = cross(su, sunDir); float an = atan(dot(v, sv), dot(v, su));
          float ray = .55 + .45 * sin(an * 13. + sin(an * 5. + time * .05) * 2.) * sin(an * 7. - time * .07);
          c += glow * (pow(s, 5.) * .2 + pow(s, 26.) * .42 * ray + pow(s, 180.) * .7);
          c = mix(c, vec3(1.6, 1.5, 1.32), smoothstep(.9982, .9992, s));
          c = mix(c, mix(rim, light * .8, .5), smoothstep(0., -.25, v.y));
          gl_FragColor = vec4(c, 1.);
          ${da} }`})),this.sky.renderOrder=2,this.sky.frustumCulled=!1,this.scene.add(this.sky)}buildSea(){let e=[0];for(let c=1.25,u=0;u<270;)u+=c,e.push(u),e.length>38&&(c*=1.1);let t=[...e.slice(1).reverse().map(c=>-c),...e],i=t.length,n=new Float32Array(i*i*3),r=[];for(let c=0;c<i;c++)for(let u=0;u<i;u++)n.set([t[u],0,t[c]],(c*i+u)*3);for(let c=0;c<i-1;c++)for(let u=0;u<i-1;u++){let d=c*i+u;r.push(d,d+i,d+1,d+1,d+i,d+i+1)}let a=new tt,o=new Float32Array(i*i*3);for(let c=1;c<o.length;c+=3)o[c]=1;a.setAttribute("position",new et(n,3)),a.setAttribute("normal",new et(o,3)),a.setIndex(r);let l=new Gr({color:"#ffffff"}),h=`
      uniform sampler2D relief; uniform float time; varying vec2 vXZ;
      vec4 layer(vec2 p, float s, vec2 off){ return texture2D(relief, p * s / ${X0.toFixed(1)} + off); }`;l.onBeforeCompile=c=>{Object.assign(c.uniforms,{relief:this.u.relief,time:this.u.time,light:this.u.light,shade:this.u.shade,sunDir:this.u.sunDir,sunMax:this.u.sunMax}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>${h}`).replace("#include <begin_vertex>",`vec3 transformed = position; vXZ = (modelMatrix * vec4(position, 1.)).xz;
          float hh = layer(vXZ, 1., vec2(time * .0009, 0.)).r * .74 + layer(vXZ.yx, .53, vec2(.37 - time * .0006, .1)).r * .42;
          transformed.y += (hh - .1) * ${j0.toFixed(1)};`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>${h} uniform vec3 light, shade, sunDir; uniform float sunMax; float cloudLie;`).replace("#include <color_fragment>",`
          vec4 A = layer(vXZ, 1., vec2(time * .0009, 0.)), B = layer(vXZ.yx, .53, vec2(.37 - time * .0006, .1)), C = layer(vXZ, 3.7, vec2(.2, time * .002));
          cloudLie = clamp(A.a * .62 + B.a * .24 + C.a * .2 + (A.r - .5) * .35, 0., 1.);
          diffuseColor.rgb = vec3(1.);`).replace("#include <normal_fragment_maps>",`
          vec2 slope = (A.gb - .5) * 5.6 + (B.bg - .5) * 1.7 + (C.gb - .5) * 1.7;
          vec3 wn = normalize(vec3(-slope.x, 1., -slope.y));
          normal = normalize((viewMatrix * vec4(wn, 0.)).xyz);`).replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
          // Schatten auf Wolken fransen weich aus: neun verstreute Proben statt einer harten Kante
          float cloudShadow(sampler2D map, vec4 at){
            vec3 q = at.xyz / at.w; vec2 rim = min(q.xy, 1. - q.xy); float edge = smoothstep(0., .08, min(rim.x, rim.y));
            if (edge <= 0. || q.z > 1.) return 1.;
            float turn = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.283, sum = 0.;
            for (int k = 0; k < 9; k++) { float a = turn + float(k) * 2.4; vec2 o = vec2(cos(a), sin(a)) * sqrt((float(k) + .5) / 9.) * .016;
              sum += step(q.z - .002, unpackRGBAToDepth(texture2D(map, q.xy + o))); }
            return mix(1., sum / 9., edge); }`).replace("#include <lights_fragment_begin>",He.lights_fragment_begin.replace(/getShadow\( directionalShadowMap\[ i \],[^;]*?(vDirectionalShadowCoord\[ i \]) \)/,"cloudShadow( directionalShadowMap[ i ], $1 )")).replace("#include <opaque_fragment>",`
          // Eigene Tönung: blaue Täler, helle Kuppen, das echte Sonnenlicht samt Schatten steckt in lit
          float lit = clamp(dot(reflectedLight.directDiffuse, vec3(.3333)) / sunMax, 0., 1.);
          float open = smoothstep(.08, .75, cloudLie);
          vec3 low = mix(shade * .66, shade * 1.1, open);
          outgoingLight = mix(low, light * 1.06, pow(lit, .75) * (.3 + .7 * open));
          float back = pow(clamp(dot(normalize((vec4(-normalize(vViewPosition), 0.) * viewMatrix).xyz), sunDir) * .5 + .5, 0., 1.), 3.);
          outgoingLight += light * back * smoothstep(.5, .95, cloudLie) * .22;   // Kuppen leuchten im Gegenlicht
          #include <opaque_fragment>`)},this.sea=new xe(a,l),this.sea.receiveShadow=!0,this.sea.frustumCulled=!1,this.sea.renderOrder=1,this.scene.add(this.sea)}buildWisps(){let i=xt(12),n=150,r=new Oi,a=new At(1,.74).translate(0,-.02,0),o=a.attributes.uv;for(let c=0;c<4;c++)o.setY(c,a.attributes.position.getY(c)+.5);r.index=a.index,r.setAttribute("position",a.attributes.position),r.setAttribute("uv",a.attributes.uv);let l=new Float32Array(295*4),h=new Float32Array(295*4);for(let c=0;c<15;c++){let u=c/15*6.283+i()*.3,d=205+i()*60;l.set([Math.cos(u)*d,5+i()*9,Math.sin(u)*d,74+i()*62],c*4),h.set([Math.floor(i()*4),1,i()<.5?-1:1,.62],c*4)}for(let c=15;c<295;c++)l.set([i()*n,1.8+i()*3.8,i()*n,8+i()*13],c*4),h.set([Math.floor(i()*4),0,i()<.5?-1:1,.6+i()*.4],c*4);r.setAttribute("place",new ni(l,4)),r.setAttribute("look",new ni(h,4)),r.instanceCount=295,this.wisps=new xe(r,new ht({transparent:!0,depthWrite:!1,side:ct,uniforms:this.u,vertexShader:`attribute vec4 place, look; uniform vec3 view; uniform float time; varying vec2 vUv; varying float fade, fog;
        void main(){ vec3 c; float f = look.y;
          if (f > .5) c = vec3(view.x + place.x, modelMatrix[3].y + place.y, view.z + place.z);
          else { vec2 p = mod(place.xz + vec2(time * .55, time * .12) - view.xz + ${n/2}., ${n}.) - ${n/2}.; c = vec3(view.x + p.x, modelMatrix[3].y + place.y, view.z + p.y); }
          vec3 to = c - view; float d = length(to); vec3 side = normalize(vec3(-to.z, 0., to.x));
          vec3 up = normalize(mix(vec3(0., 1., 0.), cross(side, to / d), .5));
          c += side * position.x * place.w * look.z * -1. + up * position.y * place.w * (f > .5 ? .62 : .5);
          vUv = (uv + vec2(mod(look.x, 2.), floor(look.x / 2.))) * .5;
          fog = 1. - exp(-pow(d * ${zc*.86}, 2.));
          fade = look.w * (f > .5 ? 1. : smoothstep(7., 17., d) * smoothstep(${n/2}., ${n/2-24}., d));
          gl_Position = projectionMatrix * viewMatrix * vec4(c, 1.); if (fade < .01) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:`uniform sampler2D puffs; uniform vec3 light, shade, horizon, haze, glow; varying vec2 vUv; varying float fade, fog;
        void main(){ vec4 t = texture2D(puffs, vUv); float a = t.a * fade; if (a < .004) discard;
          vec3 c = mix(shade * 1.0, light * 1.12, t.r) + glow * t.r * .06; c = mix(c, mix(haze, horizon, .4), min(fog, .7));
          gl_FragColor = vec4(c, a);
          ${da} }`})),this.wisps.frustumCulled=!1,this.wisps.renderOrder=1,this.scene.add(this.wisps)}buildMotes(){let t=new Float32Array(270),i=new Float32Array(90),n=xt(77);for(let a=0;a<90;a++)t.set([n()*24,n()*12,n()*24],a*3),i[a]=.4+n()*.9;let r=new tt;r.setAttribute("position",new et(t,3)),r.setAttribute("size",new et(i,1)),this.motes=new Pr(r,new ht({transparent:!0,depthWrite:!1,blending:Ys,uniforms:{...this.u,scale:{value:600}},vertexShader:`attribute float size; uniform vec3 view; uniform float time, scale; varying float a;
        void main(){ vec3 q = position + vec3(time * .5 + sin(time * .7 + position.y * 3.) * .4, sin(time * .5 + position.x * 2.) * .5, time * .2);
          q = mod(q - view + vec3(12., 6., 12.), vec3(24., 12., 24.)) - vec3(12., 6., 12.) + view;
          vec4 v = viewMatrix * vec4(q, 1.); float d = -v.z;
          a = smoothstep(2., 4.5, d) * smoothstep(12., 8., d) * (.35 + .3 * sin(time * 1.3 + position.z * 5.));
          gl_PointSize = clamp(size * scale * .05 / max(d, .1), 1., 9.); gl_Position = projectionMatrix * v; }`,fragmentShader:`uniform vec3 glow; varying float a; void main(){ float r = length(gl_PointCoord - .5); gl_FragColor = vec4(glow, a * smoothstep(.5, .05, r)); ${da} }`})),this.motes.frustumCulled=!1,this.motes.renderOrder=3,this.scene.add(this.motes)}buildGusts(){let t=xt(5),i=new Oi,n=new At(1,1,16,1),r=new Float32Array(80);for(let a=0;a<20;a++)r.set([t()*60,t()*11-3,t()*46,t()],a*4);i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("place",new ni(r,4)),i.instanceCount=20,this.gusts=new xe(i,new ht({transparent:!0,depthWrite:!1,side:ct,uniforms:{...this.u,focus:{value:new A}},vertexShader:`attribute vec4 place; uniform vec3 focus, view; uniform float time; varying vec2 q; varying float a;
        void main(){ q = position.xy * 2.; float l = 3.5 + place.w * 4., v = 7. + place.w * 5.;
          vec3 c = vec3(place.x + time * v, place.y, place.z);
          c.xz = mod(c.xz - focus.xz + vec2(30., 34.), vec2(60., 46.)) - vec2(30., 34.) + focus.xz; c.y += focus.y;
          a = smoothstep(30., 18., abs(c.x - focus.x)) * smoothstep(5., 10., distance(c, view)) * smoothstep(.25, .8, sin(time * .45 + place.w * 40.));
          c.x += position.x * l; c.y += sin(position.x * 4. + place.w * 30. + time) * .28 + position.y * .05;
          gl_Position = projectionMatrix * viewMatrix * vec4(c, 1.); }`,fragmentShader:`uniform vec3 light; varying vec2 q; varying float a; void main(){ gl_FragColor = vec4(light, a * (1. - q.x * q.x) * (1. - abs(q.y)) * .62); ${da} }`})),this.gusts.frustumCulled=!1,this.gusts.renderOrder=3,this.scene.add(this.gusts)}buildShafts(){let t=xt(8),i=new Oi,n=new At(1,1),r=new Float32Array(56);for(let a=0;a<14;a++)r.set([t()*90,t(),t()*70,1.2+t()*3.4],a*4);i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("place",new ni(r,4)),i.instanceCount=14,this.shafts=new xe(i,new ht({transparent:!0,depthWrite:!1,side:ct,blending:Ys,uniforms:{...this.u,focus:this.gusts.material.uniforms.focus},vertexShader:`attribute vec4 place; uniform vec3 focus, view, sunDir; uniform float time; varying vec2 q; varying float a;
        void main(){ q = position.xy * 2.; vec3 c = place.xyz;
          c.xz = mod(c.xz - focus.xz + vec2(45., 62.), vec2(90., 70.)) - vec2(45., 62.) + focus.xz; c.y = focus.y + 3.;
          float d = distance(c.xz, view.xz);
          a = smoothstep(9., 20., d) * smoothstep(45., 34., abs(c.x - focus.x)) * smoothstep(62., 48., d) * (.55 + .45 * sin(time * .22 + place.y * 40.));
          vec3 to = normalize(c - view), side = normalize(cross(sunDir, to));
          c += sunDir * position.y * 46. + side * position.x * place.w;
          gl_Position = projectionMatrix * viewMatrix * vec4(c, 1.); }`,fragmentShader:`uniform vec3 glow, sunDir; varying vec2 q; varying float a;
        void main(){ float w = 1. - q.x * q.x; gl_FragColor = vec4(glow, a * w * w * smoothstep(-1., -.1, q.y) * smoothstep(1., .3, q.y) * .15); ${da} }`})),this.shafts.frustumCulled=!1,this.shafts.renderOrder=3,this.scene.add(this.shafts)}update(e,t,i,n){this.gusts.material.uniforms.focus.value.set(t.x,t.y,t.z),this.u.time.value=n,this.u.view.value.copy(e.position),this.sky.position.copy(e.position),this.sea.position.set(Math.round(t.x/1.25)*1.25,i-3.4,Math.round((t.z-14)/1.25)*1.25),this.wisps.position.y=i,this.motes.material.uniforms.scale.value=this.renderer.domElement.height}};var zp={morgen:{top:"#1f5fae",mid:"#6fb0dd",horizon:"#ffe9c6",haze:"#dbe3e6",cloud:"#fffaf0",shade:"#7596bf",sun:"#ffeccb",sunPower:4.6,sunAt:[.66,.6,-.5],sky:"#cfe4fb",ground:"#b9b0a2",power:.6,env:.6},mittag:{top:"#0a49a4",mid:"#3f94d8",horizon:"#dff0f5",haze:"#c9dbe6",cloud:"#ffffff",shade:"#6590c4",sun:"#fff4de",sunPower:4.9,sunAt:[.5,.92,-.36],sky:"#c4defc",ground:"#b4b2ac",power:.58,env:.62},gold:{top:"#123f80",mid:"#5a92c4",horizon:"#ffd79c",haze:"#d3c0a4",cloud:"#fff1df",shade:"#5f7da8",sun:"#ffd59a",sunPower:5.2,sunAt:[.6,.54,-.64],sky:"#b9d4f5",ground:"#a3917f",power:.52,env:.58},abend:{top:"#112c5a",mid:"#5d7f98",horizon:"#ffb768",haze:"#c39c78",cloud:"#ffdfba",shade:"#4c5f8a",sun:"#ffc27a",sunPower:4.9,sunAt:[.58,.36,-.74],sky:"#a9c0ea",ground:"#8f7a6c",power:.62,env:.68},daemmerung:{top:"#030a1c",mid:"#123a56",horizon:"#dd8a38",haze:"#48667a",cloud:"#93abc6",shade:"#1a3352",sun:"#ffb974",sunPower:2.9,sunAt:[.52,.22,-.82],sky:"#86aede",ground:"#4e5a68",power:.95,env:.95,stars:1,lamps:!0}},pa=36,_l={m:new Ue,q:new Gt,e:new ai,p:new A,s:new A,size:new Q,pos:{x:0,y:0,z:0}},Bc=new Map,Bp=s=>(Bc.has(s)||Bc.set(s,new he(s)),Bc.get(s));function kp(s,e){let t=0;for(let i of s)(i.age+=e)<i.life&&(s[t++]=i);return s.length=t}var bl=class{constructor(e){this.renderer=new rl({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=jr,this.renderer.debug.checkShaderErrors=!1,this.scene=new zn,this.scene.fog=new Ir("#ffffff",zc),this.renderer.toneMapping=Go,this.renderer.toneMappingExposure=.98,this.sunDir=new A(0,1,0),this.camera=new zt(60,1,.1,400),this.hemi=new Xs("#ffffff","#ffffff",1.7),this.sun=new js("#ffffff",3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-pa/2,right:pa/2,top:pa/2,bottom:-pa/2,near:1,far:95}),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.hemi,this.sun,this.sun.target);let t=rp(),i={normalMap:t.normal,normalScale:new Q(1.15,1.15),roughnessMap:t.rough,vertexColors:!0};this.mat={wood:Fc({map:t.natural,color:"#d8cfc6",roughness:.92,...i},.46),painted:Fc({map:t.painted,color:"#8fa6b0",roughness:.72,...i},.14),metal:ei({vertexColors:!0,color:"#aab2c0",metalness:.7,roughness:.4},{freq:16,bump:.006,mottle:.3,rust:.4}),feather:new wt({vertexColors:!0,roughness:.3,metalness:.35,emissive:"#b86a00",emissiveIntensity:.55,side:ct}),halo:new wt({color:"#ffce3a",emissive:"#ff9d1f",emissiveIntensity:.55,metalness:.7,roughness:.25}),nature:Up(),fabric:ei({vertexColors:!0,roughness:.78},{freq:26,bump:.02,mottle:.12,rim:.3}),spring:ei({vertexColors:!0,roughness:.42},{freq:8,bump:.016,mottle:.16,pore:9,rim:.4,rimColor:"1.0, .7, .3"}),cracker:ei({map:lp(),roughness:.92},{freq:16,bump:.02,mottle:.24,pore:10}),cloth:ei({map:hp(),roughness:.95},{freq:70,bump:.05,mottle:.1}),banner:ei({map:cp(),roughness:.88},{freq:60,bump:.05,mottle:.12}),gold:new wt({color:"#f0b429",roughness:.24,metalness:.85}),crumb:ei({vertexColors:!0,roughness:.45,emissive:"#7a4a00",emissiveIntensity:.4},{freq:16,bump:.01,mottle:.14,pore:14,rim:.7,rimColor:"1.0, .8, .4"}),flagOff:ei({color:"#8d929c",side:ct,roughness:.95},{freq:60,bump:.04,mottle:.12}),flagOn:ei({color:"#ffab2e",side:ct,roughness:.95},{freq:60,bump:.04,mottle:.12}),pole:ei({color:"#2b313b",metalness:.6,roughness:.45},{freq:18,bump:.008,mottle:.3}),glow:new oi({color:"#ffcf7a"}),safe:new oi({color:"#3fd0a0"}),warn:new oi({color:"#ffb21f"}),stop:new oi({color:"#ff4a32"}),dark:new wt({color:"#3b2320",roughness:.5}),blade:ei({color:"#c9ced6",metalness:.4,roughness:.45},{freq:14,bump:.01,mottle:.2})},this.geo={crumb:$0(),blade:Ye(1.05,.05,.17,.02),hub:new qe(.07,.07,.34,10),halo:new li(.72,.035,8,40),coil:Mp(),pivot:bp(),fan:Sp(),pin:Ep(),gearA:Nc(.62,16),gearB:Nc(.4,10),guard:new li(.62,.035,6,28).rotateX(Math.PI/2),sail:Tp(),lamp:xp(),sock:vp(),light:new St(.11,10,8)},this.air=new xl(this.renderer,this.scene),e.addEventListener("webglcontextrestored",()=>this.restore()),this.buildMarker(),this.buildParticles(),this.level=new nt,this.decor=new nt,this.scene.add(this.level,this.decor)}setTheme(e){let t=zp[e];this.theme=e,this.hemi.color.set(t.sky),this.hemi.groundColor.set(t.ground),this.hemi.intensity=t.power,this.sun.color.set(t.sun),this.sun.intensity=t.sunPower,this.scene.environmentIntensity=t.env,this.scene.fog.color.set(t.haze),this.sunDir.set(...t.sunAt).normalize(),this.air.setTheme(e,t,this.sunDir)}restore(){this.air.resetLight(),this.theme&&this.setTheme(this.theme)}lowerDetail(e){this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.air.wisps.geometry.instanceCount=170,this.air.gusts.geometry.instanceCount=8,this.air.shafts.visible=!1,document.body.classList.add("lite");for(let t of e.furParts)t.count=8}buildMarker(){let e=Wn(128,128,i=>{let n=i.createRadialGradient(64,64,6,64,64,60);n.addColorStop(0,"rgba(58,34,22,.75)"),n.addColorStop(.55,"rgba(58,34,22,.5)"),n.addColorStop(1,"rgba(58,34,22,0)"),i.fillStyle=n,i.fillRect(0,0,128,128)}),t=i=>new oi({transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...i});this.marker=new nt,this.blob=new xe(new At(1.5,1.5).rotateX(-Math.PI/2),t({map:e})),this.ring=new xe(new Gs(.5,.6,40).rotateX(-Math.PI/2),t({color:"#ffffff"})),this.marker.add(this.blob,this.ring),this.marker.rotation.order="YXZ",this.scene.add(this.marker)}placeMarker(e,t,i,n){if(this.marker.visible=!!e,!e)return;let r=Se(i-de.R-e.y,0,9);this.marker.position.set(t,e.y+.025,n),this.marker.rotation.set(e.pitch,e.yaw,e.roll||0),this.blob.material.opacity=.75-r*.05,this.blob.scale.setScalar(1-r*.045),this.ring.material.opacity=Se(r*1.6-.25,0,.95),this.ring.scale.setScalar(1+Se(r,0,4)*.12)}buildParticles(){this.pool=[],this.parts=new yn(new $i(1,1),new wt({roughness:.7}),160),this.parts.setColorAt(0,new he),this.parts.frustumCulled=!1,this.parts.count=0,this.scene.add(this.parts);let e=new At(1,1),t=new Oi,i=70;this.dust=[],t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("place",new ni(new Float32Array(i*4),4).setUsage(tl)),t.setAttribute("tone",new ni(new Float32Array(i*4),4).setUsage(tl)),t.instanceCount=0,this.dustMesh=new xe(t,new ht({transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 place, tone; varying vec2 q; varying vec4 c; void main(){ q = position.xy * 2.; c = tone; vec4 v = viewMatrix * vec4(place.xyz, 1.); v.xy += position.xy * place.w; gl_Position = projectionMatrix * v; }",fragmentShader:`varying vec2 q; varying vec4 c; void main(){ float r = length(q), a = atan(q.y, q.x); r += sin(a * 5. + c.a * 9.) * .06 + sin(a * 3. - c.a * 5.) * .07;
        gl_FragColor = vec4(c.rgb * (.92 + .16 * q.y), c.a * smoothstep(1., .1, r));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.dustMesh.frustumCulled=!1,this.dustMesh.renderOrder=2,this.scene.add(this.dustMesh)}puff(e,t,i,n,{color:r="#f2e2c8",speed:a=1.6,size:o=.5,life:l=.7,alpha:h=.5,up:c=.35}={}){for(let u=0;u<n&&this.dust.length<70;u++){let d=(u+Math.random()*.8)/n*6.283,p=a*(.6+Math.random()*.6);this.dust.push({x:e+Math.cos(d)*.2,y:t,z:i+Math.sin(d)*.2,vx:Math.cos(d)*p,vz:Math.sin(d)*p,up:c*(.5+Math.random()),size:o*(.7+Math.random()*.6),life:l*(.8+Math.random()*.5),alpha:h,age:0,color:Bp(r)})}}updateDust(e){if(!kp(this.dust,e)&&!this.dustMesh.geometry.instanceCount)return;let{place:t,tone:i}=this.dustMesh.geometry.attributes,n=Math.exp(-e*3.4);this.dust.forEach((r,a)=>{r.vx*=n,r.vz*=n,r.x+=(r.vx+.25)*e,r.y+=r.up*e,r.z+=r.vz*e;let o=r.age/r.life;t.setXYZW(a,r.x,r.y,r.z,r.size*(.5+Math.sqrt(o)*1.1)),i.setXYZW(a,r.color.r,r.color.g,r.color.b,r.alpha*(1-o)**1.5)}),this.dustMesh.geometry.instanceCount=this.dust.length,t.needsUpdate=i.needsUpdate=!0}burst(e,t,i,n,{colors:r,speed:a=2.5,up:o=2,size:l=.09,life:h=.7,gravity:c=9,flat:u=!1}){for(let d=0;d<n&&this.pool.length<160;d++){let p=Math.random()*6.283,m=a*(.35+Math.random()*.65);this.pool.push({x:e,y:t,z:i,vx:Math.cos(p)*m,vy:o*(.4+Math.random()*.8),vz:Math.sin(p)*m,size:l*(.6+Math.random()*.8),life:h*(.7+Math.random()*.5),age:0,gravity:c,flat:u,spin:Math.random()*6,color:Bp(r[d%r.length])})}}updateParticles(e){if(this.updateDust(e),!kp(this.pool,e)&&!this.parts.count)return;let{m:t,q:i,e:n,p:r,s:a}=_l;this.pool.forEach((o,l)=>{o.vy-=o.gravity*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e;let h=o.size*Math.min(1,(1-o.age/o.life)*2.5);i.setFromEuler(n.set(o.spin+o.age*7,o.spin*2+o.age*5,0)),t.compose(r.set(o.x,o.y,o.z),i,a.set(h,o.flat?h*.12:h,h)),this.parts.setMatrixAt(l,t),this.parts.setColorAt(l,o.color)}),this.parts.count=this.pool.length,this.parts.instanceMatrix.needsUpdate=!0,this.parts.instanceColor.needsUpdate=!0}clear(){for(let e of[this.level,this.decor])e.traverse(t=>{t.isMesh&&t.userData.own&&t.geometry.dispose()}),e.clear();this.pool.length=this.dust.length=0}own(e,t,i=!0){let n=new xe(e,t);return n.userData.own=!0,n.castShadow=i,n.receiveShadow=!0,n}buildLevel(e,t=0){this.clear(),this.chaser||(this.chaser=new fl(this)),this.chaser.build(e);let i=e.platforms.find(a=>a.type==="tower"),n=Math.min(...e.platforms.map(a=>a.y));this.setTheme(e.theme),this.platforms=e.platforms.map((a,o)=>{let l=new nt;l.rotation.order="YXZ",l.rotation.set(a.pitch,a.yaw,0),l.userData.props=[];let h=()=>this.own(Ml(a,o),this.mat.wood),c=(u=0)=>this.own(Dc(a,u),this.mat.metal);if(["deck","beam","tilt","sink"].includes(a.type)){let u=i&&o>0;l.add(h(),c(a.type==="deck"&&!u&&!e.floating?a.y-n+11:0)),a.type==="deck"&&e.floating&&this.addRotors(l,a),a.type==="deck"&&u&&this.addBracket(a,i)}else if(a.type==="nest")l.add(this.own(K0(a),this.mat.wood)),i?this.addBracket(a,i):this.addPost(l,a,-1.1);else if(a.type==="girder")l.add(c());else if(a.type==="mover"||a.type==="slide")this.addMover(l,a,o,e);else if(a.type==="disc"||a.type==="swivel")l.add(h(),c()),a.type==="disc"&&l.add(this.own(dp(a),this.mat.glow,!1)),this.addPost(l,a,-1.1);else if(a.type==="drop")this.addDrop(l,h(),c());else if(a.type==="hatch")this.addHatch(l,a,o);else if(a.type==="tower")this.addTower(l,a);else if(a.type==="spring"){let u=this.own(J0(a),this.mat.spring);l.add(u),l.userData.body=u}else if(a.type==="cracker"){let u=this.own(Ye(a.w,a.h,a.d,.12).translate(0,-a.h/2,0),this.mat.cracker);l.add(u),l.userData.body=u}return a.sway&&this.addMount(l,a),l.userData.hit=-9,this.level.add(l),l}),this.fans=(e.winds||[]).map(a=>{let o=new xe(this.geo.fan.blades,this.mat.metal),l=new xe(this.geo.fan.ring,this.mat.metal);for(let c of[o,l])c.position.set(a.x,a.y-.3,a.z),c.scale.setScalar(a.r),c.castShadow=!0;let h=this.own(...wp(a,this.air.u.time),!1);return h.receiveShadow=!1,h.renderOrder=2,this.level.add(o,l,h),o});let r=new Set;if(this.gusts=(e.gusts||[]).map(a=>{let o=yp(a,this.air.u.time),l=new nt,h=new xe(this.geo.pin.post,this.mat.metal),c=new xe(this.geo.sock,this.mat.fabric);c.position.y=2.35,c.castShadow=h.castShadow=!0,l.add(h,c);let u=e.platforms.filter(p=>p.type==="deck").sort((p,m)=>Math.hypot(p.x-a.x,p.z-a.z-a.d/2)-Math.hypot(m.x-a.x,m.z-a.z-a.d/2))[0],d=e.platforms.reduce((p,m)=>p+(Math.abs(m.z-u.z)<14?m.x-u.x:0),0)<-.5?1:-1;return l.position.set(u.x+d*(u.w/2+.12),u.y,u.z+u.d*(r.has(u)?.32:-.32)),l.scale.setScalar(.9),r.add(u),l.rotation.y=Math.atan2(-a.fx,-a.fz),this.level.add(o,l),{lines:o,bag:c}}),this.pendulums=(e.pendulums||[]).map(a=>{let o=gp(a),l=this.own(o.frame,this.mat.metal),h=this.own(o.bob,this.mat.metal);return l.position.set(a.x,a.y,a.z),h.position.copy(l.position),this.level.add(l,h),h}),this.halos=[],this.crumbs=e.crumbs.map(([a,o,l,h])=>{let c=new xe(this.geo.crumb,this.mat.crumb);if(c.position.set(a,o,l),c.castShadow=!0,h){let u=new xe(this.geo.halo,this.mat.halo);c.add(u),this.halos.push(u)}return this.level.add(c),c}),this.feather=null,e.feather){let a=this.feather=this.own(this.geo.feather||(this.geo.feather=Z0()),this.mat.feather),o=new xe(this.geo.halo,this.mat.halo);a.userData.own=!1,a.add(o),o.scale.setScalar(.9),this.halos.push(o),this.level.add(a)}this.flags=e.checks.map(([a,o,l],h)=>{let c=e.platforms.find(m=>Math.abs(m.x-a)<m.w/2&&Math.abs(m.z-l)<m.d/2&&Math.abs(m.y-o)<.2),u=new nt;u.position.set(a-(c?c.w/2-.45:1.4),o,l);let d=this.own(new qe(.055,.07,1.9,10).translate(0,.95,0),this.mat.pole),p=this.own(new At(.95,.6,8,1).translate(.5,1.55,0),this.mat.flagOff);return u.add(d,p),u.userData={cloth:p,i:h},this.level.add(u),u}),this.level.add(this.goalArch(e.goal,t)),this.buildDecor(e)}addPost(e,t,i){let n=new xe(this.geo.pivot,this.mat.metal);n.position.set(t.x,t.y+i+.6,t.z),n.castShadow=!0,e.userData.loose=[n],this.level.add(n)}addBracket(e,t){let i=t.x-e.x,n=t.z-e.z,r=Math.hypot(i,n),a=this.own(pp(i/r,n/r,r-t.w/2+.3),this.mat.metal);a.position.set(e.x,e.y,e.z),this.level.add(a)}addLights(e,t){return t.map(([i,n,r])=>{let a=new xe(this.geo.light,this.mat.dark);return a.position.set(i,n,r),e.add(a),a})}addDrop(e,t,i){let n=new nt,r=t.geometry.boundingBox||(t.geometry.computeBoundingBox(),t.geometry.boundingBox),a=r.max.x+.1,o=r.max.z+.1;n.add(t,i),e.userData.lights=this.addLights(n,[[-a,-.02,-o],[a,-.02,-o],[-a,-.02,o],[a,-.02,o]]),e.userData.body=n,e.add(n)}addHatch(e,t,i){e.add(this.own(fp(t),this.mat.metal)),e.userData.leaves=[-1,1].map(a=>{let o=new nt,l={...t,w:t.w/2-.02,type:"hatch"},h=this.own(Ml(l,i+a).translate(-a*l.w/2,0,0),this.mat.wood),c=this.own(Le([le(Ye(.1,.32,t.d,.02),"#e09a1c").translate(-a*(l.w-.05),-.17,0),le(Ye(l.w,.1,.14,.02),"#4b5462").translate(-a*l.w/2,-.4,t.d*.3),le(Ye(l.w,.1,.14,.02),"#4b5462").translate(-a*l.w/2,-.4,-t.d*.3)]),this.mat.metal);return o.position.x=a*t.w/2,o.add(h,c),e.add(o),o});let n=t.w/2+.16,r=t.d/2;e.userData.lights=this.addLights(e,[[-n,.06,r],[n,.06,r],[-n,.06,-r],[n,.06,-r],[-n,.06,0],[n,.06,0]])}addTower(e,t){let i=t.w/2,n=new qe(i-.25,i-.05,t.h+6,18,14).toNonIndexed(),r=n.attributes.position.count,a=new Float32Array(r*3),o=xt(5);n.computeVertexNormals();for(let h=0;h<r;h+=6)a.fill(.72+o()*.36,h*3,h*3+18);n.setAttribute("color",new et(a,3)),e.add(this.own(la(le(n,"#e2d8c8"),2).translate(0,-(t.h+6)/2-.3,0),this.mat.nature));let l=[];for(let h=-.25;h>-t.h-4;h-=3)l.push(le(new qe(i+.02,i+.02,h>-1?.45:.3,36,1,h<-1),"#3a424f").translate(0,h,0));e.add(this.own(Le(l),this.mat.metal),this.own(Ml({...t,type:"disc"},3).translate(0,.012,0),this.mat.wood))}addMount(e,t){let i=new nt,n=(r,a,o,l)=>{let h=new xe(r,this.mat.metal);return h.position.set(a,o,l),h.castShadow=!0,i.add(h),h};if(i.position.set(t.x,t.y,t.z),i.rotation.y=t.yaw,e.userData.loose=[i],e.userData.coils=[],t.type==="tilt")n(this.geo.pivot,0,-t.h,0),e.add(this.own(_p(t),this.mat.metal)),e.userData.gears=[n(this.geo.gearA,0,-1.35,.62),n(this.geo.gearB,.9,-1.75,.62)];else{for(let a of[-1,1])for(let o of[-1,1])e.userData.coils.push(n(this.geo.coil,a*(t.w/2-.45),-t.h-1.3,o*(t.d/2-.45)));let r=this.own(Le([le(Ye(t.w-.3,.16,.3,.05),"#7d879c").translate(0,0,t.d/2-.45),le(Ye(t.w-.3,.16,.3,.05),"#7d879c").translate(0,0,.45-t.d/2),le(Ye(.3,.14,t.d-.9,.05),"#6a7388")]),this.mat.metal);r.position.y=-t.h-1.36,n(this.geo.pivot,0,-t.h-.4,0),i.add(r)}this.level.add(i)}addMover(e,t,i,n){if(e.add(this.own(Ml(t,i),t.type==="slide"?this.mat.wood:this.mat.painted)),e.add(this.own(Dc(t),this.mat.metal)),t.type==="slide"){let r=this.own(mp(t,!n.platforms.some(a=>a.type==="tower")),this.mat.metal);r.position.set(t.x,t.y,t.z),this.level.add(r);return}this.addRotors(e,t)}addRotors(e,t){let i=t.w/2-.35,n=t.d/2-.35,r=(a,o,l,h,c)=>{let u=new xe(a,o);return u.position.set(l,h,c),u.castShadow=!0,e.add(u),u};for(let a of[-i,i])for(let o of[-n,n])r(this.geo.hub,this.mat.pole,a,-1.1,o),r(this.geo.guard,this.mat.pole,a,-1.24,o),e.userData.props.push(r(this.geo.blade,this.mat.blade,a,-1.24,o));e.userData.drive=[r(this.geo.gearA,this.mat.metal,-.3,-1.45,0),r(this.geo.gearB,this.mat.metal,.64,-1.45,0)]}goalArch([e,t,i],n){let r=new nt;r.position.set(e,t,i),r.rotation.y=n;for(let o of[-1,1]){let l=this.own(Ye(.26,3.9,.26,.03).translate(0,1.95,0),this.mat.pole);l.position.x=o*1.75;let h=this.own(Ye(.05,3.1,.05,.02).translate(o*1.6,1.85,0),this.mat.glow,!1);r.add(l,h)}r.add(this.own(Ye(3.9,.2,.3,.03).translate(0,3.85,0),this.mat.pole));for(let o of[0,Math.PI]){let l=this.own(new At(3.2,1.05,12,1),this.mat.banner),h=l.geometry.attributes.position;for(let c=0;c<h.count;c++)h.setY(c,h.getY(c)-.2*.35*Math.cos(h.getX(c)/3.2*Math.PI));l.position.set(0,3.22,o?-.02:.02),l.rotation.y=o,r.add(l)}let a=this.own(new At(3.2,3.2).rotateX(-Math.PI/2),this.mat.cloth,!1);return a.position.y=.02,this.beam=this.own(new qe(1.45,1.45,5,32,1,!0).translate(0,2.5,0),new ht({transparent:!0,depthWrite:!1,side:ct,uniforms:{pulse:{value:1}},vertexShader:"varying float h; void main(){ h = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float h; uniform float pulse; void main(){ gl_FragColor = vec4(1.0, .93, .5, pow(1.0 - h, 1.8) * .5 * pulse); }"}),!1),this.beam.receiveShadow=!1,r.add(a,this.beam),r}buildDecor(e){let t=xt(e.platforms.length*17+3),i=e.platforms;this.floaters=[];let n=(m,g,f,v,y,x)=>{m.position.set(g,f,v),m.scale.setScalar(y),m.rotation.y=t()*6,m.userData={y:f,amp:x,ph:t()*6},m.receiveShadow=!1,this.decor.add(m),this.floaters.push(m)},r=[["#7c3426","#c9b48c"],["#b98a3e","#4a3a2c"],["#2c4a5c","#c2ab7c"],["#566048","#c9b48c"]],a=(m,g)=>{for(let f=0;f<m;f++){let v=i[Math.floor((f+t())/m*i.length)],y=f%2?1:-1,x=v.x+y*(15+t()*24),_=v.z-14-t()*22;i.some(S=>Math.hypot(S.x-x,S.z-_)<13)||g(x,v.y,_,f)}},o=m=>this.own(Rp(...r[m%4]),this.mat.fabric,!1),l=(m,g)=>{let f=this.own(ml(m,"mill",g),this.mat.nature,!1),v=new xe(this.geo.sail,this.mat.fabric);return v.position.set(0,3.5,.95),f.add(v),this.spinners.push({mesh:v,axis:"z",speed:.7+t()*.5}),f};this.spinners=[],e.finale&&this.buildFinale(e.goal),zp[e.theme].lamps&&i.forEach((m,g)=>{if(m.type==="deck")for(let f of g%2?[-1,1]:[1]){let[v,y]=this.geo.lamp,x=new xe(v,this.mat.metal),_=new xe(y,this.mat.glow);x.position.set(m.x+f*(m.w/2+.14),m.y,m.z+f*m.d*.36),_.position.copy(x.position),this.level.add(x,_)}});let h=e.checks.length>0;a(h?4:2,(m,g,f,v)=>n(o(v),m,g+3+t()*9,f,.9+t()*.7,.7)),a(h?12:5,(m,g,f,v)=>{let y=v%4===1?l(v):this.own(ml(v,v%5===3?"mast":"crag"),this.mat.nature,!1);n(y,m,g-2.5+t()*3,f,.9+t()*.8,.3),v%4===1&&(y.rotation.y=(m<0?.5:-.5)+(t()-.5)*.4)});let c=e.goal,u=Math.max(40,Math.hypot(c[0],c[2]));for(let m=0;m<5;m++){let g=m%2?1:-1,f=c[0]*(m/5)+g*(58+t()*26),v=-u*(.25+m*.32)-10,y=m%2?l(m,.7):this.own(ml(m*3+1,m===2?"mast":"crag",.7),this.mat.nature,!1);n(y,f,1+t()*9,v,2.4+t()*1.4,.5),y.rotation.y=-g*.6}let d=Math.max(...i.map(m=>m.y)),p=(m,g,f,v,y,x)=>{n(m,0,g,f,v,.6),m.userData.pass={speed:y,from:x,span:150,mid:c[0]/2}};for(let m=0;m<3&&h;m++)p(o(m+1),d+11+t()*7,-18-m/4*u-t()*12,1+t()*.5,(m%2?-1:1)*(1.5+t()),t()*150);if(h){let m=this.own(Ap(),this.mat.fabric,!1);p(m,d+9,-u-34,2,2.6,60),m.rotation.y=0}i.forEach((m,g)=>{if(m.type!=="deck"||m.side||g%2===0||!h)return;let f=new nt,v=new xe(this.geo.pin.rotor,this.mat.fabric),y=new xe(this.geo.pin.post,this.mat.metal);v.position.set(0,2.4,.2),v.castShadow=y.castShadow=!0,f.position.set(m.x+Math.cos(m.yaw)*(m.w/2+.12),m.y,m.z-Math.sin(m.yaw)*(m.w/2+.12)-m.d*.3),f.add(y,v),this.level.add(f),this.spinners.push({mesh:v,axis:"z",speed:3+t()*2})})}buildFinale([e,t,i]){for(let[n,r,a,o,l]of[[0,7,-20,13,.12],[-19.5,1,-21,8,-.195],[18.6,13,-21.5,7,-.223],[22,.5,-20.5,5.5,.284]]){let h=this.own(pl(o),this.mat.metal,!1);h.position.set(e+n,t+r,i+a),this.level.add(h),this.spinners.push({mesh:h,axis:"z",speed:l})}for(let n of[-7.2,7.2])for(let r of[-5,1,7]){let a=new xe(this.geo.lamp[0],this.mat.metal),o=new xe(this.geo.lamp[1],this.mat.glow);a.position.set(e+n,t,i+r),o.position.copy(a.position),a.scale.setScalar(1.5),o.scale.setScalar(1.5),this.level.add(a,o)}}updateLevel(e,t,i,n){let{pos:r}=_l;if(e.level.platforms.forEach((a,o)=>{var c;let l=this.platforms[o];if(Vn(a,t,r),l.position.set(r.x,r.y,r.z),a.sway){let u=e.sway[o];l.position.y+=u.sink,l.rotation.set(a.pitch+u.pitch,a.yaw,u.roll);let d=l.userData.gears;d&&(d[0].rotation.z=u.roll*6,d[1].rotation.z=-u.roll*9.6+.2);for(let p of l.userData.coils)p.scale.y=Math.max(.2,1+u.sink/1.3)}for(let u of l.userData.props)u.rotation.y=i*17+u.position.x;if(a.spin&&(l.rotation.y=a.yaw+a.spin*t),a.cycle){let u=Cc(a,t),d=u*a.cycle.on,p=u<0?Math.min(1,-u*a.cycle.off/.28,(1+u)*a.cycle.off/.28):0;l.userData.leaves.forEach((g,f)=>{g.rotation.z=(f?1:-1)*-p*1.45+(u>=0&&d<de.HATCH_WARN?Math.sin(i*46)*.012:0)});let m=u<0?this.mat.stop:d<de.HATCH_WARN?Math.sin(i*22)>0?this.mat.warn:this.mat.dark:this.mat.safe;for(let g of l.userData.lights)g.material=m}if(l.userData.drive&&(l.userData.drive[0].rotation.z=i*1.6,l.userData.drive[1].rotation.z=-i*2.56+.15),a.type==="spring"){let u=i-l.userData.hit,d=u<.9?Math.sin(u*24)*Math.exp(-u*5.5)*.45:Math.sin(i*2.4+o)*.025;l.userData.body.scale.set(1-d*.35,1+d,1-d*.35),l.position.y+=d>0?0:d*a.h*.5}let h=e.broken[o]&&a.type!=="cracker"&&a.type!=="drop"?t-e.cracks[o]:-1;if(h>=0||l.userData.gone){l.userData.gone=h>=0;let u=Math.max(0,h-de.BREAK_LIFE),d=h>=0&&!u?.06:0,p=u*u*11;l.position.x+=Math.sin(h*71)*d,l.position.y-=p,!a.sway&&!a.spin&&l.rotation.set(a.pitch+u*.35,a.yaw,Math.sin(o*2.3)*u*.55+Math.sin(h*55)*d*.3),l.visible=u<2.4;for(let m of l.userData.loose||[])(c=m.userData).y??(c.y=m.position.y),m.position.y=m.userData.y-p,m.visible=l.visible}if(a.type==="cracker"||a.type==="drop"){let u=a.life||de.CRACKER_LIFE,d=e.broken[o]?1/0:a.back||de.CRACKER_BACK,p=l.userData.body,m=e.cracks[o]<0?-1:t-e.cracks[o];p.visible=!0,p.position.set(0,0,0),p.rotation.set(0,0,0),p.scale.setScalar(1);for(let g of l.userData.lights||[])g.material=m<0?this.mat.dark:Math.sin(m*24)>-.2?this.mat.stop:this.mat.dark;if(m>=0&&m<u){let g=.45+.75*m/u;p.position.set(Math.sin(m*80)*.05*g,-m*.12,Math.cos(m*67)*.05*g),p.rotation.z=Math.sin(m*50)*.035*g}else if(m>=0){let g=m-u;if(p.position.y=-.1-g*g*13,p.rotation.set(g*1.3,0,g*.9),g>1.1){let f=Se((m-d+.8)/.8,0,.9);p.visible=f>0,p.position.y=0,p.rotation.set(0,0,0),p.scale.setScalar(Math.max(f,.01))}}}}),this.gusts.forEach(({lines:a,bag:o},l)=>{let h=Ic(e.gusts[l],t);a.material.uniforms.power.value=h,o.rotation.x=-(1-h)*1.35+Math.sin(i*9)*.09*h}),this.pendulums.forEach((a,o)=>{a.rotation.z=ol(e.pendulums[o],t,r).angle}),this.crumbs.forEach((a,o)=>{a.visible=!(e.crumbs&1<<o),a.rotation.y=i*1.7+o,a.position.y=e.level.crumbs[o][1]+Math.sin(i*2.6+o*2)*.12,a.scale.setScalar(n&1<<o?.72:1)}),this.feather){let[a,o,l]=e.level.feather.at;this.feather.visible=!e.feather,this.feather.position.set(a,o+.12+Math.sin(i*2)*.1,l),this.feather.rotation.set(0,i*1.3,.35)}for(let a of this.halos)a.rotation.set(i*1.1,i*.8,0);this.fans.forEach((a,o)=>{a.rotation.y=i*(e.windy===o?17:11)});for(let a of this.flags){let{cloth:o,i:l}=a.userData,h=o.geometry.attributes.position;o.material=l<=e.check?this.mat.flagOn:this.mat.flagOff;for(let c=0;c<h.count;c++)h.setZ(c,Math.sin(i*6-h.getX(c)*5)*.13*h.getX(c));h.needsUpdate=!0}this.beam.material.uniforms.pulse.value=.85+Math.sin(i*3)*.15}updateAmbient(e,t,i){this.air.update(this.camera,e,t-2.2,i),this.updateBirds(i,e);let n=pa/2048*4;this.sun.target.position.set(Math.round(e.x/n)*n,Math.round(e.y),Math.round((e.z-5)/n)*n),this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir,45);for(let r of this.floaters||[]){let{y:a,ph:o,amp:l,pass:h}=r.userData;r.position.y=a+Math.sin(i*.6+o)*l,h&&(r.position.x=h.mid+((h.from+i*h.speed)%h.span+h.span)%h.span-h.span/2)}for(let r of this.spinners||[])r.mesh.rotation[r.axis]=i*r.speed}updateBirds(e,t){if(!this.birds){let i=new tt;i.setAttribute("position",new Re([0,0,-.35,0,0,.3,-1,0,.1,0,0,-.35,1,0,.1,0,0,.3],3)),this.birds=Array.from({length:7},()=>new xe(i.clone(),new oi({color:"#5a6480",side:ct}))),this.scene.add(...this.birds)}this.birds.forEach((i,n)=>{let r=e*.11+n*.13+(n>3?2.6:0),a=34+n%4*2.4,o=Math.sin(e*7+n*1.7)*(Math.sin(e*.7+n)>-.2?.42:.06)+.12;i.position.set(t.x+Math.cos(r)*a,t.y+11+n%3*1.1+Math.sin(e*.4+n),t.z-26+Math.sin(r)*a),i.rotation.y=-r,i.scale.setScalar(.62);let l=i.geometry.attributes.position;l.setY(2,o),l.setY(4,o),l.needsUpdate=!0})}warmUp(){let{renderer:e,scene:t,mat:i}=this,n=[],r=e.getSize(_l.size),a=e.getPixelRatio(),o=new nt,l=new At(.01,.01);for(let h of["flagOn","flagOff","safe","warn","stop","dark"]){let c=new xe(l,i[h]);c.castShadow=c.receiveShadow=h.startsWith("flag"),o.add(c)}t.add(o),t.traverse(h=>{n.push(h,h.visible,h.frustumCulled),h.visible=!0,h.frustumCulled=!1}),e.setViewport(0,0,1/a,1/a),e.render(t,this.camera),e.setViewport(0,0,r.x,r.y);for(let h=0;h<n.length;h+=3)n[h].visible=n[h+1],n[h].frustumCulled=n[h+2];t.remove(o),l.dispose()}render(){this.renderer.render(this.scene,this.camera),this.mirror&&this.renderMirror(this.mirror)}renderMirror({x:e,y:t,z:i,yaw:n,box:r}){let{renderer:a}=this,o=this.rear||(this.rear=new zt(46,2,.3,900)),l=-Math.sin(n),h=-Math.cos(n);o.position.set(e+l*3.4,t+1.9,i+h*3.4),o.lookAt(e-l*9,t+.7,i-h*9),o.aspect!==r.width/r.height&&(o.aspect=r.width/r.height,o.updateProjectionMatrix());let c=a.getSize(_l.size),u=c.y-r.bottom,{steel:d}=this.chaser,p=d.opacity;d.opacity=1,a.shadowMap.autoUpdate=!1,a.setScissorTest(!0),a.setScissor(r.left,u,r.width,r.height),a.setViewport(r.left,u,r.width,r.height),a.render(this.scene,o),a.setScissorTest(!1),a.setViewport(0,0,c.x,c.y),a.shadowMap.autoUpdate=!0,d.opacity=p}};function Z0(){let s=[];for(let e=0;e<15;e++){let t=e/14,i=-.42+t*1,n=Math.sin(Math.min(1,.18+t*.9)*Math.PI)*.27+.05,r=(i+.42)**2*.16;for(let a of[-1,1])s.push(le(Ye(n,.095,.02,.006),e%2?"#ffd24a":"#f7b526").translate(a*n/2,0,0).rotateZ(a*.72).translate(r,i,0))}return s.push(le(new qe(.012,.024,1.35,6),"#fff2bf").rotateZ(-.09).translate(.02,-.08,.012)),Le(s)}function K0(s){let e=[le(new qe(s.w*.47,s.w*.3,.36,18),"#6b4a2f").translate(0,-.2,0)],t=xt(77);for(let i=0;i<62;i++){let n=i/62*6.2832+t()*.1,r=s.w*(.42+t()*.07);e.push(le(Ye(.07+t()*.04,.07,.9+t()*.6,.015),["#8b6340","#5f4128","#a77b50","#49331f"][i%4]).rotateX((t()-.5)*.35).rotateY(-n+(t()-.5)*.5).translate(Math.cos(n)*r,-.3+t()*.36,Math.sin(n)*r))}return Le(e)}var Hp=["#ffffff","#d9c6b2","#f7ebdb","#bfae9c","#e9d8c4","#cfc6bc","#a89684"],Gp={tilt:new he(1.35,.85,.2),sink:new he(.85,.2,.13)};function Ml(s,e){let t=[],i=xt(e*31+5),n=new he,r=()=>(n.set(Hp[Math.floor(i()*Hp.length)]),n);if(s.type==="swivel"||s.type==="beam"&&s.w<2.1)return t.push(le(Ye(s.w,.66,s.d,.07,"z",e),r()).translate(0,-.33,0)),Le(t);if(s.type==="disc"){let l=s.w/2*.79,h=Math.max(3,Math.round(l*2/.6)),c=l*2/h;for(let p=0;p<h;p++){let m=-l+c*(p+.5),g=Math.max(0,Math.abs(m)-c/2),f=Math.sqrt(l*l-g*g);t.push(le(Ye(f*2,.3,c-.03,.03,"x",e+p*1.7),r()).translate(0,-.15,m))}let u=Le(t),d=u.attributes.position;for(let p=0;p<d.count;p++){let m=Math.sqrt(Math.max(0,l*l-d.getZ(p)**2));Math.abs(d.getX(p))>m&&d.setX(p,Math.sign(d.getX(p))*m)}return u}let a=Math.max(3,Math.round(s.d/.95)),o=s.d/a;for(let l=0;l<a;l++){let h=-i()*.05;t.push(le(Ye(s.w+h,.34,o-.045,.045,"x",e+l*1.7),Gp[s.type]&&l%2?Gp[s.type]:r()).translate((i()-.5)*.06,-.17,-s.d/2+o*(l+.5)))}if(s.type!=="hatch")for(let l of[-1,1])t.push(le(Ye(.46,.26,s.d-.16,.04,"z",e+9),"#8a6a50").translate(l*Math.max(.35,s.w/2-.6),-.44,0));for(let l=0;l<a;l++)for(let h of[-1,1])t.push(le(new qe(.055,.055,.03,8),"#6b5560").translate(h*Math.max(.2,s.w/2-.55),.004,-s.d/2+o*(l+.5)));return Le(t)}function J0(s){let e=s.w/2,t=s.h,i=[[0,-t],[e*.9,-t],[e,-t*.82],[e*1.02,-t*.4],[e*.98,-t*.14],[e*.86,-.02],[e*.5,.03],[0,.05]],n=new ns(i.map(([m,g])=>new Q(m,g))).getPoints(40).map(m=>new Q(Math.max(0,m.x),m.y)),r=new Hn(n,72),a=r.attributes.position,o=new he("#ff9d1f"),l=new he("#ffd55e"),h=new he("#d9720c"),c=new he,u=new Float32Array(a.count*3),d=xt(2),p=[];for(let m=0;m<13;m++)p.push([m/13*6.283+d()*.2,-t*(.3+d()*.45),.13+d()*.13]);for(let m=0;m<a.count;m++){let g=a.getX(m),f=a.getY(m),v=a.getZ(m),y=Math.hypot(g,v),x=Math.atan2(v,g);c.copy(o).lerp(l,Se((f+t*.16)*9,0,1));for(let[_,S,b]of p){let I=Math.atan2(Math.sin(x-_),Math.cos(x-_))*e,E=Math.hypot(I,f-S)/b;if(E<1&&y>e*.8){let P=1-.13*Math.sqrt(1-E*E);a.setX(m,g*P),a.setZ(m,v*P),c.lerp(h,Se((1-E)*4,0,1))}}u.set([c.r,c.g,c.b],m*3)}return r.setAttribute("color",new et(u,3)),r.computeVertexNormals(),r}function $0(){let s=new yi;s.moveTo(-.38,-.2),s.lineTo(.36,-.2),s.lineTo(.36,.26),s.closePath();let e=new Fi(s,{depth:.3,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3}).translate(0,0,-.15),t=[le(e,"#ffc42e")];for(let[i,n,r]of[[.18,-.02,.085],[-.02,-.12,.055],[.26,.12,.045]])for(let a of[-.2,.2])t.push(le(new St(r,12,8).scale(1,1,.25).translate(i,n,a),"#d67f0a"));return Le(t)}function Vp(s,e){let t=new zn,i=new zt(30,1,.1,10);i.position.set(0,.5,4.1),i.lookAt(0,0,0);let n=new js("#fff3dd",3.2);n.position.set(-1,2,2),t.add(new Xs("#ffffff","#d9bfae",2),n);let r=new Si(e,e,{samples:4,colorSpace:Ot}),a=new Uint8Array(e*e*4),o={},l=new xe(void 0,ua());t.add(l);let h=new he,c=s.getClearAlpha();s.getClearColor(h),s.setClearColor("#000000",0);for(let u of pi){l.geometry=Oc(u,1),l.material=ua(u),s.setRenderTarget(r),s.clear(),s.render(t,i),s.readRenderTargetPixels(r,0,0,e,e,a);let d=document.createElement("canvas"),p=d.getContext("2d"),m=p.createImageData(e,e);d.width=d.height=e;for(let g=0;g<e;g++)m.data.set(a.subarray((e-1-g)*e*4,(e-g)*e*4),g*e*4);p.putImageData(m,0,0),o[u.id]=d.toDataURL(),l.geometry.dispose(),l.material.dispose()}return s.setRenderTarget(null),s.setClearColor(h,c),r.dispose(),o}var rr=s=>document.getElementById(s),Wp={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"jump",KeyQ:"lookLeft",KeyE:"lookRight"},ma=54,Q0=26,eg=420,tg=s=>Math.max(-120,Math.min(120,s)),Xp=()=>({left:!1,right:!1,up:!1,down:!1,lookLeft:!1,lookRight:!1}),Hi={keys:Xp(),stick:{x:0,y:0},look:{x:0,y:0},zoom:1,looking:!1,jump:!1,jumpPressed:!1,press(s){s&&!this.jump&&(this.jumpPressed=!0),this.jump=s},reset(){this.keys=Xp(),this.stick={x:0,y:0},this.look={x:0,y:0},this.zoom=1,this.jump=this.jumpPressed=!1},direction(){let s=this.keys,e=(s.right?1:0)-(s.left?1:0)+this.stick.x,t=(s.up?1:0)-(s.down?1:0)+this.stick.y,i=Math.hypot(e,t);return i>1&&(e/=i,t/=i),{x:e,y:t}},takeLook(s){let{x:e,y:t}=this.look,{zoom:i}=this,n=(this.keys.lookRight?1:0)-(this.keys.lookLeft?1:0);return this.look={x:0,y:0},this.zoom=1,{x:e+n*eg*s,y:t,zoom:i,active:this.looking||n!==0}},init({isPlaying:s,onKey:e,onAnyTouch:t}){window.addEventListener("keydown",E=>{if(E.ctrlKey||E.metaKey||E.altKey)return;let P=Wp[E.code];if(P&&s()){if(E.preventDefault(),E.repeat)return;P==="jump"?this.press(!0):this.keys[P]=!0}else E.repeat||e(E.code)}),window.addEventListener("keyup",E=>{let P=Wp[E.code];P==="jump"?this.press(!1):P&&(this.keys[P]=!1)}),window.addEventListener("blur",()=>this.reset());let i=rr("touch"),n=rr("stick"),r=rr("knob"),a=rr("btn-jump"),o=null,l=null,h=null,c=null,u=0,d=0,p=0,m=0,g=0,f=0,v=E=>{h=E.pointerId,g=E.clientX,f=E.clientY,this.looking=!0},y=E=>{let P=a.getBoundingClientRect();return Math.hypot(E.clientX-P.left-P.width/2,E.clientY-P.top-P.height/2)<P.width/2+Q0},x=(E,P,O)=>O.width>O.height?E<O.width*.4&&P>O.height*.32:E<O.width*.5&&P>O.height*.6,_=E=>{if(!s())return;E.preventDefault();try{E.currentTarget.setPointerCapture(E.pointerId)}catch{}let P=i.getBoundingClientRect(),O=E.clientX-P.left,k=E.clientY-P.top;E.pointerType!=="mouse"&&l===null&&y(E)?(l=E.pointerId,a.classList.add("down"),this.press(!0)):E.pointerType!=="mouse"&&o===null&&x(O,k,P)?(o=E.pointerId,p=Math.max(ma+14,O),m=Math.min(P.height-ma-14,k),n.style.left=`${p}px`,n.style.top=`${m}px`,n.classList.add("active"),S(O,k)):h===null?v(E):c===null&&(c=E.pointerId,u=E.clientX,d=E.clientY)},S=(E,P)=>{let O=E-p,k=P-m,D=Math.hypot(O,k)||1,G=Math.min(1,D/ma);O/=D,k/=D,r.style.transform=`translate(${O*G*ma}px, ${k*G*ma}px)`;let B=G<.14?0:(G-.14)/.86;this.stick={x:O*B,y:-k*B}},b=E=>{if(c!==null&&(E.pointerId===h||E.pointerId===c)){let P=Math.hypot(g-u,f-d);E.pointerId===h?(g=E.clientX,f=E.clientY):(u=E.clientX,d=E.clientY),this.zoom*=Math.max(20,Math.hypot(g-u,f-d))/Math.max(20,P)}else if(E.pointerId===h)this.look.x+=E.clientX-g,this.look.y+=E.clientY-f,g=E.clientX,f=E.clientY;else if(E.pointerId===o){let P=i.getBoundingClientRect();S(E.clientX-P.left,E.clientY-P.top)}},I=E=>{E.pointerId===c?c=null:E.pointerId===h?c!==null?(h=c,g=u,f=d,c=null):(h=null,this.looking=!1):E.pointerId===o?(o=null,this.stick={x:0,y:0},r.style.transform="",n.classList.remove("active"),n.style.left=n.style.top=""):E.pointerId===l&&(l=null,a.classList.remove("down"),this.press(!1))};for(let E of[i,rr("game")]){E.addEventListener("pointerdown",_),E.addEventListener("pointermove",b);for(let P of["pointerup","pointercancel","lostpointercapture"])E.addEventListener(P,I)}rr("stage").addEventListener("wheel",E=>{s()&&(E.preventDefault(),this.zoom*=Math.exp(-tg(E.deltaY*(E.deltaMode?30:1))*.0012))},{passive:!1}),document.addEventListener("gesturestart",E=>E.preventDefault()),i.addEventListener("contextmenu",E=>E.preventDefault()),i.addEventListener("touchstart",E=>E.preventDefault(),{passive:!1}),window.matchMedia("(pointer: coarse)").matches&&t(),window.addEventListener("touchstart",t,{once:!0,passive:!0})}};var ms=s=>s.toString(2).split("1").length-1,jp=4,ar={speed:100,jump:100,grip:100,camera:100,look:100},ae={KEY:"cheesyroll3d.save.v1",data:{unlocked:1,levels:{},completions:0,feathers:0,skins:["emmentaler"],skin:"emmentaler",muted:!1,music:!0,ghost:!0,tuning:{...ar}},load(){try{let t=JSON.parse(localStorage.getItem(this.KEY));t&&typeof t=="object"&&Object.assign(this.data,t)}catch{}let s=this.data;if(s.unlocked=Math.max(1,Math.min(Tt.length,Math.floor(s.unlocked)||1)),s.completions=Math.max(0,Math.floor(s.completions)||0),s.feathers=Math.max(0,Math.min(31,Math.floor(s.feathers)||0)),(!s.levels||typeof s.levels!="object")&&(s.levels={}),Array.isArray(s.skins)||(s.skins=[]),s.skins=s.skins.filter(t=>pi.some(i=>i.id===t)),s.skins.includes("emmentaler")||s.skins.unshift("emmentaler"),s.skins.includes(s.skin)||(s.skin="emmentaler"),s.layout===3)for(let t of[3,7,11,15,19])delete s.levels[t];else s.layout!==jp&&(s.levels={});s.layout=jp;for(let t of["music","ghost"])s[t]=s[t]!==!1;let e=s.tuning&&typeof s.tuning=="object"?s.tuning:{};s.tuning={};for(let t of Object.keys(ar))s.tuning[t]=Math.max(70,Math.min(140,Number(e[t])||100))},store(){try{localStorage.setItem(this.KEY,JSON.stringify(this.data))}catch{}},finish(s,e,t,i=!0){let n=this.data.levels[s]||{crumbs:0,time:1/0},r=Math.min(n.time||1/0,i?t:1/0);return this.data.levels[s]={crumbs:n.crumbs|e,...r<1/0?{time:r}:{}},this.data.unlocked=Math.max(this.data.unlocked,Math.min(s+2,Tt.length)),this.data.completions++,this.totalCrumbs()>=Tt.length*3&&!this.data.skins.includes("gold")&&this.data.skins.push("gold"),this.store(),r},medal(s,e=(this.data.levels[s]||{}).time){let{gold:t}=Tt[s];return e?e<=t?3:e<=t*1.35?2:e<=t*2?1:0:0},bigCheese(){return Tt.filter((s,e)=>s.crow==="chase"&&this.data.levels[e]).length},totalCrumbs(){return Object.values(this.data.levels).reduce((s,e)=>s+ms(e.crumbs),0)}};var ig=s=>440*2**((s-69)/12),qp={menu:{bpm:72,bass:[41,40,38,43],chords:[[57,60,64,67],[55,59,62,66],[53,57,60,64],[53,57,59,64]],scale:[60,62,64,67,69]},morgen:{bpm:76,bass:[43,40,36,38],chords:[[54,57,59,62],[55,59,62,66],[55,59,62,64],[54,57,60,64]],scale:[59,62,64,66,69]},mittag:{bpm:80,bass:[38,43,36,45],chords:[[53,57,60,64],[53,57,59,64],[52,55,59,62],[55,59,61,64]],scale:[60,62,64,67,69]},gold:{bpm:74,bass:[45,41,38,40],chords:[[55,59,60,64],[57,60,64,67],[53,57,60,64],[56,59,62,67]],scale:[57,60,62,64,67]},abend:{bpm:70,bass:[36,44,41,43],chords:[[55,58,62,63],[55,60,63,67],[56,60,63,67],[53,58,60,65]],scale:[60,63,65,67,70]},daemmerung:{bpm:68,bass:[40,36,45,47],chords:[[55,59,62,66],[55,59,62,64],[55,59,60,64],[57,62,64,66]],scale:[59,62,64,66,71]}},ng=[[[4,3,3],[7,2,2],[10,1,7]],[],[[2,1,3],[6,2,6]],[],[[6,4,3],[10,3,7]],[[4,2,8]],[],[]],fs={mood:"menu",tension:.3,volume:1,step:0,next:0,attach(s,e,t){this.ctx=s,this.noise=t,this.bus=s.createGain(),this.bus.gain.value=0,this.echo=s.createDelay(1),this.echo.delayTime.value=.38;let i=s.createGain(),n=s.createGain();i.gain.value=.28,n.gain.value=.26,this.echo.connect(i).connect(this.echo),this.echo.connect(n).connect(this.bus),this.warm=s.createBiquadFilter(),this.warm.type="lowpass",this.warm.frequency.value=3400,this.warm.Q.value=.4,this.bus.connect(this.warm).connect(e),this.next=s.currentTime+.1},set(s,e,t=1){this.wanted=qp[s]?s:"menu",this.goal=e,this.volume=t},tick(s=!0){if(!this.ctx||this.ctx.state!=="running")return;let e=this.ctx.currentTime;for(this.bus.gain.setTargetAtTime(s?1.6*this.volume:0,e,.25),this.next<e-.2&&(this.next=e+.05);this.next<e+.25;){this.step%16===0&&this.wanted&&this.wanted!==this.mood&&(this.mood=this.wanted,this.step=0),this.step%4===0&&this.goal!==void 0&&(this.tension+=(this.goal-this.tension)*.5);let t=qp[this.mood],i=t.bpm*(1+Math.max(0,this.tension-.55)*.42);s&&this.play(t,this.step,this.next,60/i/4),this.next+=60/i/4,this.step++}},voice(s,e,t,i,n,{cut:r=0,attack:a=.008,echo:o=!1,detune:l=0}={}){let{ctx:h}=this,c=h.createOscillator(),u=h.createGain();c.type=s,c.frequency.value=ig(e),c.detune.value=l,u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(n,t+a),u.gain.exponentialRampToValueAtTime(1e-4,t+i);let d=c;if(r){let p=h.createBiquadFilter();p.type="lowpass",p.frequency.value=r,d=c.connect(p)}d.connect(u).connect(this.bus),o&&u.connect(this.echo),c.start(t),c.stop(t+i+.03)},hiss(s,e,t,i,n="highpass"){let{ctx:r}=this,a=r.createBufferSource(),o=r.createBiquadFilter(),l=r.createGain();a.buffer=this.noise,o.type=n,o.frequency.value=s,l.gain.setValueAtTime(i,e),l.gain.exponentialRampToValueAtTime(1e-4,e+t),a.connect(o).connect(l).connect(this.bus),a.start(e,this.step*.137%.8,t+.02)},drum(s,e){let{ctx:t}=this,i=t.createOscillator(),n=t.createGain();i.frequency.setValueAtTime(135,s),i.frequency.exponentialRampToValueAtTime(44,s+.12),n.gain.setValueAtTime(e,s),n.gain.exponentialRampToValueAtTime(1e-4,s+.2),i.connect(n).connect(this.bus),i.start(s),i.stop(s+.22)},keys(s,e,t,i){this.voice("sine",s,e,t,i,{attack:.012,detune:-4}),this.voice("triangle",s,e,t*.8,i*.5,{attack:.012,cut:1700,detune:5}),this.voice("sine",s+12,e,t*.7,i*.42,{attack:.012,detune:3}),this.voice("sine",s+24,e,.4,i*.16)},play(s,e,t,i){let n=this.tension,r=n>.7,a=e%16,o=Math.floor(e/16),l=s.chords[o%4],h=s.bass[o%4],c=t+(a%2?i*(r?.12:.3):0);if((a===0||a===10&&n>.2)&&l.forEach((u,d)=>this.keys(u,c+d*.018,a?i*5:i*11,a?.05:.075)),a===0&&this.voice("sine",h,c,i*(r?3:7),.2,{attack:.02}),(a===0||a===10&&!r)&&this.voice("triangle",h+12,c,i*4,.075,{cut:600,attack:.02}),a===10&&!r&&this.voice("sine",h,c,i*4,.14,{attack:.02}),r&&a%2===0&&a&&this.voice("triangle",h+(a===14?7:0),c,i*1.7,a%4?.17:.24,{cut:380,attack:.01}),!r&&a===0)for(let[u,d,p]of ng[o%8])this.voice("sine",s.scale[d],t+u*i,i*p*1.3,.085,{attack:.04,echo:!0}),this.voice("sine",s.scale[d]+12,t+u*i,i*p,.034,{attack:.05,echo:!0});n>.4&&((a===0||a===7&&o%2||a===10||r&&a===6)&&this.drum(c,a?.26:.38),(a===4||a===12)&&this.hiss(1300,c+i*.08,.13,.12,"bandpass"),(r||a%2===0)&&this.hiss(6500,c,.035,a%4===2?.045:.022)),r&&a%4===2&&this.voice("triangle",l[0]-12,c,i*1.5,.07,{cut:700,echo:!0})}};var Be={ctx:null,out:null,noiseBuffer:null,unlock(){let s=window.AudioContext||window.webkitAudioContext;s&&(this.ctx&&this.stuck()&&this.drop(),this.ctx||this.create(s),this.channel(),this.ctx.state!=="running"&&(this.asked=this.asked||performance.now(),this.ctx.resume().catch(()=>{})))},create(s){this.ctx=new s,this.out=this.ctx.createGain(),this.out.gain.value=ae.data.muted?0:.5;let e=this.ctx.createDynamicsCompressor();e.threshold.value=-9,e.knee.value=6,e.ratio.value=12,e.attack.value=.003,e.release.value=.18,this.out.connect(e).connect(this.ctx.destination);let t=this.ctx.sampleRate;this.noiseBuffer=this.ctx.createBuffer(1,t,t);let i=this.noiseBuffer.getChannelData(0);for(let n=0;n<t;n++)i[n]=Math.random()*2-1;fs.attach(this.ctx,this.out,this.noiseBuffer),this.asked=0,this.clock={time:0,at:performance.now()},this.timer=this.timer||setInterval(()=>this.beat(),80)},beat(){fs.tick(ae.data.music&&!ae.data.muted&&!document.hidden);let{ctx:s,clock:e}=this;s.state==="running"&&(this.asked=0),(s.state!=="running"||document.hidden||s.currentTime!==e.time)&&(e.time=s.currentTime,e.at=performance.now())},stuck(){let s=performance.now();return this.ctx.state==="closed"||s-this.clock.at>1500||this.asked>0&&s-this.asked>2500},drop(){let s=this.ctx;this.ctx=this.rolling=null,s.state!=="closed"&&s.close().catch(()=>{})},channel(){let s=!ae.data.muted&&!document.hidden;if(navigator.audioSession)try{navigator.audioSession.type=s?"playback":"ambient"}catch{}else if(/iPhone|iPad|iPod/.test(navigator.userAgent)){if(!this.silence){let e=new Uint8Array(8044).fill(128),t=(n,r)=>{for(let a=0;a<r.length;a++)e[n+a]=r.charCodeAt(a)},i=new DataView(e.buffer);t(0,"RIFF"),i.setUint32(4,8036,!0),t(8,"WAVEfmt "),i.setUint32(16,16,!0),i.setUint16(20,1,!0),i.setUint16(22,1,!0),i.setUint32(24,8e3,!0),i.setUint32(28,8e3,!0),i.setUint16(32,1,!0),i.setUint16(34,8,!0),t(36,"data"),i.setUint32(40,8e3,!0),this.silence=new Audio(URL.createObjectURL(new Blob([e],{type:"audio/wav"}))),this.silence.loop=!0}s&&this.silence.paused?this.silence.play().catch(()=>{}):s||this.silence.pause()}},wake(){this.ctx&&(this.channel(),this.clock.at=performance.now(),this.asked=0,this.ctx[document.hidden?"suspend":"resume"]().catch(()=>{}))},setMuted(s){ae.data.muted=s,ae.store(),this.ctx&&(this.out.gain.setTargetAtTime(s?0:.5,this.ctx.currentTime,.02),this.channel())},tone({type:s="sine",from:e,to:t=e,at:i=0,dur:n=.15,vol:r=.4,attack:a=.005}){let o=this.ctx.currentTime+i,l=this.ctx.createOscillator(),h=this.ctx.createGain();l.type=s,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(t,o+n),h.gain.setValueAtTime(1e-4,o),h.gain.exponentialRampToValueAtTime(r,o+a),h.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(h).connect(this.out),l.start(o),l.stop(o+n+.02)},noise({freq:s,q:e=1,at:t=0,dur:i=.1,vol:n=.4,attack:r=.003}){let a=this.ctx.currentTime+t,o=this.ctx.createBufferSource(),l=this.ctx.createBiquadFilter(),h=this.ctx.createGain();o.buffer=this.noiseBuffer,l.type="bandpass",l.frequency.value=s,l.Q.value=e,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(n,a+r),h.gain.exponentialRampToValueAtTime(1e-4,a+i),o.connect(l).connect(h).connect(this.out),o.start(a,Math.random()*.5,i+.05)},roll(s){if(!this.ctx)return;if(!this.rolling){let t=this.ctx.createBufferSource(),i=this.ctx.createBiquadFilter(),n=this.ctx.createGain();t.buffer=this.noiseBuffer,t.loop=!0,i.type="lowpass",n.gain.value=0,t.connect(i).connect(n).connect(this.out),t.start(),this.rolling={filter:i,gain:n}}let e=this.ctx.currentTime;this.rolling.gain.gain.setTargetAtTime(s*.17,e,.05),this.rolling.filter.frequency.setTargetAtTime(130+s*330,e,.05)},play(s){!this.ctx||ae.data.muted||!this.recipes[s]||this.recipes[s].call(this)},recipes:{jump(){this.tone({from:190,to:520,dur:.11,vol:.5}),this.tone({from:620,to:260,at:.05,dur:.09,vol:.18})},squeak(){let s=1500+Math.random()*350;this.tone({type:"triangle",from:s,to:s*1.5,dur:.07,vol:.13}),this.tone({type:"triangle",from:s*1.35,to:s*.95,at:.07,dur:.09,vol:.11})},land(){this.tone({from:170,to:80,dur:.1,vol:.38})},bump(){this.tone({from:240,to:110,dur:.09,vol:.34}),this.noise({freq:700,q:1.5,dur:.05,vol:.3})},creak(){let s=210+Math.random()*60;this.tone({type:"sawtooth",from:s,to:s*1.5,dur:.16,vol:.05}),this.tone({type:"triangle",from:s*3.1,to:s*2.4,at:.05,dur:.26,vol:.09})},warn(){this.recipes.creak.call(this);for(let s=0;s<4;s++)this.tone({type:"square",from:620,dur:.05,at:.12+s*.27,vol:.05})},gust(){this.noise({freq:480,q:.9,dur:.9,vol:.32,attack:.25})},caw(){for(let s of[0,.24])for(let e of[560,850])this.tone({type:"sawtooth",from:e,to:e*.68,at:s,dur:.19,vol:.055,attack:.02});for(let s of[0,.24])this.noise({freq:1500,q:2.2,at:s,dur:.18,vol:.2,attack:.02})},chase(){this.tone({type:"sawtooth",from:98,to:196,dur:.5,vol:.14,attack:.05}),this.tone({from:90,to:36,dur:.7,vol:.6}),this.noise({freq:240,q:.7,dur:.9,vol:.5})},smash(){this.noise({freq:320,q:.8,dur:.35,vol:.45}),this.recipes.crack.call(this)},escape(){[392,523,659,784].forEach((s,e)=>this.tone({type:"triangle",from:s,at:e*.07,dur:.24,vol:.2}))},feather(){[659,988,1319,1976].forEach((s,e)=>this.tone({from:s,at:e*.09,dur:.7,vol:.13}))},near(){[1319,1760].forEach((s,e)=>this.tone({from:s,at:e*.12,dur:.6,vol:.05}))},prize(){[392,523,659,784,1047,1319].forEach((s,e)=>this.tone({type:"triangle",from:s,at:e*.1,dur:.8,vol:.14}))},medal(){[1047,1319,1568,2093].forEach((s,e)=>this.tone({type:"triangle",from:s,at:e*.06,dur:.4,vol:.13}))},wind(){this.noise({freq:620,q:.8,dur:1.1,vol:.5,attack:.16}),this.noise({freq:1500,q:1.4,at:.1,dur:.8,vol:.2,attack:.25})},spring(){this.tone({from:150,to:620,dur:.22,vol:.42}),this.tone({type:"triangle",from:300,to:940,at:.03,dur:.2,vol:.13})},crumb(){for(let s=0;s<6;s++)this.noise({freq:1800+Math.random()*3200,q:2.5,at:s*.035+Math.random()*.012,dur:.035,vol:.65});this.tone({from:880,to:1320,at:.1,dur:.18,vol:.16})},crack(){for(let s=0;s<3;s++)this.noise({freq:1100+Math.random()*1300,q:2,at:s*.05,dur:.045,vol:.5})},button(){this.tone({type:"square",from:330,dur:.07,vol:.09}),this.tone({type:"square",from:495,at:.08,dur:.13,vol:.09})},check(){[523,784].forEach((s,e)=>this.tone({type:"triangle",from:s,at:e*.09,dur:.2,vol:.24}))},fall(){this.tone({type:"triangle",from:1100,to:180,dur:.5,vol:.2})},goal(){[523,659,784,1047].forEach((s,e)=>this.tone({type:"triangle",from:s,at:e*.1,dur:.32,vol:.28})),[523,659,784].forEach(s=>this.tone({type:"triangle",from:s*2,at:.45,dur:.75,vol:.12})),this.noise({freq:1100,q:.7,at:.1,dur:1.5,vol:.2,attack:.35});for(let s=0;s<9;s++){let e=900+Math.random()*900;this.tone({type:"triangle",from:e,to:e*1.4,at:.3+Math.random()*.8,dur:.12,vol:.05})}},click(){this.tone({from:420,to:640,dur:.06,vol:.22})}}};var Yp="cheesyroll3d.ghosts.v1",Sl=12,Zp=180*Sl,wl=class{constructor(e){let t=(n,r,a,o,l=1,h=1,c=1)=>new St(n,20,14).scale(l,h,c).translate(r,a,o),i=Le([t(.25,0,.42,.02,1,1.25),t(.3,0,.92,-.03),t(.14,0,.86,-.3),t(.17,-.25,1.17,0,1,1,.45),t(.17,.25,1.17,0,1,1,.45)].map(n=>n.toNonIndexed()));this.mat=new ht({transparent:!0,depthWrite:!1,uniforms:{fade:{value:0}},vertexShader:"varying float rim; void main(){ vec4 v = modelViewMatrix * vec4(position, 1.); rim = 1. - abs(dot(normalize(normalMatrix * normal), normalize(-v.xyz))); gl_Position = projectionMatrix * v; }",fragmentShader:`uniform float fade; varying float rim; void main(){ gl_FragColor = vec4(mix(vec3(.02, .3, .55), vec3(.75, .97, 1.), rim * rim), (.42 + rim * .5) * fade);
#include <colorspace_fragment>
}`}),this.root=new nt,this.wheel=new xe(t(.5,0,0,0),this.mat),this.mouse=new xe(i,this.mat),this.mouse.position.y=.44,this.root.add(this.wheel,this.mouse),this.root.visible=!1,this.root.renderOrder=5,e.add(this.root);try{this.all=JSON.parse(localStorage.getItem(Yp))||{}}catch{this.all={}}}begin(e){let t=this.all[e];this.id=e,this.run=[],this.splits=[],this.best=t&&Array.isArray(t.path)&&t.path.length>5?t:null,this.root.visible=!1}record(e){for(;!e.done&&this.run.length/3<=e.t*Sl&&this.run.length/3<Zp;)this.run.push(Math.round(e.x*100),Math.round(e.y*100),Math.round(e.z*100))}split(e,t){this.splits[e]=Math.round(t*100)/100;let i=this.best&&this.best.splits[e];return i?t-i:null}show(e,t,i,n,r){let a=this.best&&this.best.path,o=Math.floor(e*Sl),l=e*Sl-o,h=o*3;if(!a||!r||h+5>=a.length){this.root.visible=!1;return}let c=Math.hypot(a[h+3]-a[h],a[h+5]-a[h+2])>300?0:l,u=v=>(a[h+v]+(a[h+3+v]-a[h+v])*c)/100,d=u(0),p=u(1),m=u(2),g=a[h+3]-a[h],f=a[h+5]-a[h+2];this.root.visible=!0,this.root.position.set(d,p,m),Math.hypot(g,f)>8&&(this.mouse.rotation.y=Math.atan2(-g,-f)),this.mat.uniforms.fade.value=Math.min(1,Math.max(0,(Math.hypot(d-t,p-i,m-n)-.7)/1.8))}finish(e){if(!(this.run.length/3>=Zp||this.best&&this.best.time<=e)){this.all[this.id]={time:e,splits:this.splits.map(t=>t||0),path:this.run};try{localStorage.setItem(Yp,JSON.stringify(this.all))}catch{}}}};var Kp=3;function Tl(){console.log(`[Cheesyroll] Test: Hier käme eine Vollbild-Anzeige (nach ${ae.data.completions} geschafften Leveln).`)}async function sg(){return console.log("[Cheesyroll] Test: Hier liefe ein freiwilliges Belohnungsvideo."),!0}var El=()=>pi.filter(s=>!s.needsCrumbs&&!s.exclusive&&!ae.data.skins.includes(s.id));function fa(s){let e=n=>document.getElementById(n),t=El().find(n=>n.id===s)||El()[0],i=e("reward");return!t||!i.hidden?Promise.resolve(!1):(e("reward-ball").src=window.Cheesyroll.icons[t.id],e("reward-name").textContent=t.name,i.hidden=!1,e("reward-yes").focus(),new Promise(n=>{let r=a=>{i.hidden=!0,e("reward-yes").onclick=e("reward-no").onclick=i.onkeydown=null,n(a)};e("reward-no").onclick=()=>r(!1),i.onkeydown=a=>{a.key==="Escape"&&r(!1)},e("reward-yes").onclick=async()=>{e("reward-yes").onclick=null;let a=!1;try{a=await sg()}catch(o){console.warn("[Cheesyroll] Werbung fehlgeschlagen",o)}a&&(ae.data.skins.push(t.id),ae.data.skin=t.id,ae.store(),window.dispatchEvent(new CustomEvent("cheesyroll:skin"))),r(a)}}))}var Gi=s=>document.getElementById(s),ga='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 2C12 2.5 5.5 7.5 5 15.5L2.5 21l1.7.8 2.3-4.3C14.5 18.5 21 12 21 2z"/><path class="rib" d="M6.5 17 17 6.5"/></svg>',or=Tt.map((s,e)=>s.feather?e:-1).filter(s=>s>=0),Jp=s=>Tt.filter((e,t)=>ae.medal(t)>=s).length,An={level:15,time:25},va=[{id:"raben",how:"Finde alle 5 goldenen Krähenfedern.",gift:"Gleitflug: Sprungtaste in der Luft halten. Läufe damit zählen ohne Zeitwertung.",goal:5,unit:"Federn",have:()=>ms(ae.data.feathers)},{id:"komet",how:`Schaffe Level ${An.level+1} in höchstens ${An.time} Sekunden.`,gift:"Zieht einen Feuerschweif hinter sich her.",goal:1,have:()=>(ae.data.levels[An.level]||{}).time<=An.time?1:0,note:()=>{let{time:s}=ae.data.levels[An.level]||{};return s?`Deine Bestzeit: ${s.toFixed(1).replace(".",",")} s`:"Noch keine Zeit gefahren"}},{id:"silber",how:"Hole in 10 Leveln Silber oder Gold.",gift:"Flüssiges Metall mit Funkenspur.",goal:10,unit:"Level",have:()=>Jp(2)},{id:"polar",how:"Hole in 10 Leveln Gold.",gift:"Leuchtet und malt Polarlicht in die Luft.",goal:10,unit:"Level",have:()=>Jp(3)}],$p=s=>pi.find(e=>e.id===s);function Qp(){let s=va.filter(e=>!ae.data.skins.includes(e.id)&&e.have()>=e.goal);return s.length&&(ae.data.skins.push(...s.map(e=>e.id)),ae.store()),s}var em=()=>va.filter(s=>ae.data.skins.includes(s.id)).length;function tm(s,e){let t=Gi("prize");return Gi("prize-ball").src=e,Gi("prize-name").textContent=$p(s.id).name,Gi("prize-gift").textContent=s.gift,t.hidden=!1,Gi("prize-yes").focus(),new Promise(i=>{let n=r=>{t.hidden=!0,Gi("prize-yes").onclick=Gi("prize-no").onclick=null,i(r)};Gi("prize-yes").onclick=()=>n(!0),Gi("prize-no").onclick=()=>n(!1)})}function kc(s,e){Gi("vault-list").replaceChildren(...va.map(t=>{let i=ae.data.skins.includes(t.id),n=i?t.goal:Math.min(t.goal,t.have()),r=ae.data.skin===t.id,a=document.createElement("article");a.className=`prize${i?" owned":""}`,a.innerHTML=`<img src="${s[t.id]}" alt=""><div><h3>${$p(t.id).name}</h3><p>${t.how}</p><p class="gift">${t.gift}</p></div>`;let o=document.createElement("div");if(o.className="prize-foot",i){let l=document.createElement("button");l.type="button",l.className="btn",l.disabled=r,l.textContent=r?"Angelegt":"Anlegen",l.addEventListener("click",()=>e(t.id)),o.append(l)}else o.innerHTML=`<i class="bar"><b style="transform:scaleX(${n/t.goal})"></b></i><span>${t.note?t.note():`${n} von ${t.goal} ${t.unit}`}</span>`;return a.append(o),a})),Gi("vault-clues").replaceChildren(...or.map((t,i)=>{let n=document.createElement("li"),r=!!(ae.data.feathers&1<<i),a=t<ae.data.unlocked;return n.className=r?"got":"",n.innerHTML=`${ga}<span></span>`,n.lastChild.textContent=r?`Level ${t+1}: gefunden`:a?Tt[t].feather.clue:`Level ${t+1}: Rätsel kommt, wenn du das Level erreichst.`,n}))}var Ae=s=>document.getElementById(s),Hc={...de},im={theme:"morgen",platforms:[{type:"deck",x:0,y:0,z:0,w:4.2,d:3.8,h:.5,yaw:0,pitch:0}],crumbs:[],checks:[],goal:[0,-90,0],start:[0,0,0]},nm={};function ya(s,e,t){nm[s+e]!==t&&(nm[s+e]=t,e==="text"?Ae(s).textContent=t:Ae(s).style[e]=t)}var rg=window.matchMedia("(prefers-reduced-motion: reduce)").matches,an={LOOK_X:.0062,LOOK_Y:.0042,PITCH_MIN:-.34,PITCH_MAX:.5,FOLLOW:.55,REST:1.1,HOP:2.1,DODGE:[-.25,.25,-.45,.5,.8],CLEAR:.35,NEAREST:2.4},ag=s=>[s.start,...s.platforms.filter(e=>!e.side).map(e=>[e.x,e.y,e.z]),s.goal];function sm(s,e,t,i=7.5){let n=0,r=1/0;if(!i){let c=s[s.length-1],u=s.filter(d=>Math.hypot(d[0]-c[0],d[2]-c[2])>3).pop();return Math.atan2(u[0]-c[0],u[2]-c[2])}s.forEach((c,u)=>{let d=Math.hypot(c[0]-e,c[2]-t);d<r&&(r=d,n=u)});let a=n,o=i,l=e,h=t;for(;++a<s.length;){let c=Math.hypot(s[a][0]-l,s[a][2]-h);if(c>=o){l+=(s[a][0]-l)*o/c,h+=(s[a][2]-h)*o/c;break}o-=c,l=s[a][0],h=s[a][2]}return Math.atan2(e-l,t-h)}var Ve={screen:"menu",index:0,world:null,time:0,acc:0,cam:{yaw:0,pitch:0,turn:0,rest:0,near:1,dodge:0,lift:0,wide:0,x:0,y:0,z:0,floor:0},prev:{x:0,y:0,z:0},hero:{y:0,vy:0},icons:{},boot(){this.stage=new bl(Ae("game")),this.mouse=new yl,this.rolly=new vl(de.R),this.stage.scene.add(this.mouse.root,this.rolly.root),this.ghost=new wl(this.stage.scene),this.icons=Vp(this.stage.renderer,96),this.maxRatio=2,this.applyTuning(),this.rolly.setSkin(ae.data.skin);let s=()=>{this.resize(),setTimeout(()=>this.resize(),150),setTimeout(()=>this.resize(),600)};new ResizeObserver(()=>this.resize()).observe(Ae("stage"));for(let e of["resize","orientationchange","pageshow","fullscreenchange","webkitfullscreenchange"])window.addEventListener(e,s);window.visualViewport&&window.visualViewport.addEventListener("resize",s),this.resize()},applyTuning(){let s=ae.data.tuning;de.MAX_SPEED=Hc.MAX_SPEED*s.speed/100,de.JUMP=Hc.JUMP*Math.sqrt(s.jump/100);for(let e of["ACCEL_GROUND","ACCEL_AIR","FRICTION_GROUND","FRICTION_AIR"])de[e]=Hc[e]*(s.grip/100)**1.5},resize(){let s=Ae("stage"),e=this.stage.camera,t=Math.max(1,s.clientWidth),i=Math.max(1,s.clientHeight),n=Math.min(window.devicePixelRatio||1,this.maxRatio);window.scrollTo(0,0),!(t===this.w&&i===this.h&&n===this.pixelRatio)&&(Object.assign(this,{w:t,h:i,pixelRatio:n}),this.stage.renderer.setPixelRatio(n),this.stage.renderer.setSize(t,i,!1),this.mirrorBox=void 0,e.aspect=this.w/this.h,e.fov=e.aspect>1.05?this.h<500?59:56:Se(ta.radToDeg(2*Math.atan(Math.tan(ta.degToRad(25))/e.aspect)),56,76),e.updateProjectionMatrix(),this.w>this.h&&(this.turnTip=null),this.showTurnTip(),this.last&&this.stage.render())},showTurnTip(){let s=Ae("turn-tip");if(!(this.w<this.h&&this.screen==="play"&&document.body.classList.contains("has-touch"))){s.hidden=!0;return}if(this.turnTip){s.hidden=this.turnTip<Date.now();return}this.turnTip=Date.now()+7e3,s.hidden=!1,setTimeout(()=>{s.hidden=!0},7e3)},show(s){this.screen=s,document.body.dataset.screen=s;for(let t of["menu","levels","vault","pause","complete","teaser"])Ae(t).hidden=t!==s;(s==="menu"||s==="complete")&&Ae(s).querySelector(".ad-home").append(Ae("ad-slot-menu"));let e=["menu","levels","vault"].includes(s);e&&(this.scenery!=="menu"&&(this.scenery="menu",this.stage.buildLevel(im),this.menuWorld=new sa(im)),s==="menu"?this.renderMenu():s==="levels"?this.renderLevels():kc(this.icons,t=>this.wear(t))),s==="pause"&&(Cl(),Vc()),s!=="play"&&(Ae("toast").hidden=Ae("chase-bar").hidden=!0,ya("danger","opacity","0.00"),this.stage.mirror=null,this.ghost.root.visible=!1),(s==="menu"||s==="complete")&&this.celebrate(),e?fs.set("menu",.3):s!=="play"&&fs.set(Tt[this.index].theme,.15,.55),Ae("hint").hidden=!0,this.showTurnTip(),Be.roll(0),Hi.reset(),document.activeElement&&document.activeElement.blur&&document.activeElement.blur()},wear(s){ae.data.skin=s,ae.store(),this.rolly.setSkin(s),this.screen==="vault"?kc(this.icons,e=>this.wear(e)):_a()},async celebrate(){let s=Qp();Ae("btn-vault").textContent=`Käsekammer: ${em()} von ${va.length}`;for(let e of s)Be.play("prize"),await tm(e,this.icons[e.id])&&this.wear(e.id)},start(s){this.index=Se(s,0,Tt.length-1);let e=Tt[this.index];this.path=ag(e),this.scenery="level",this.stage.level.visible=!0,this.stage.buildLevel(e,sm(this.path,0,0,0)),Ae("hud-title").textContent=`${this.index+1}. ${e.name}`,this.restart(),this.show("play"),this.stage.warmUp(),this.last=0},restart(){this.world=new sa(Tt[this.index]);let s=ae.data.tuning;this.world.glide=!!this.skin().glide,this.rated=!this.world.glide&&s.speed<=100&&s.jump<=100&&s.grip<=100,this.nearFeather=!1,this.stage.chaser.respawn(),this.ghost.begin(this.index),this.savedCrumbs=(ae.data.levels[this.index]||{crumbs:0}).crumbs,this.stage.pool.length=0,Ae("toast").hidden=!0;for(let e of this.stage.platforms)e.userData.hit=-9;this.acc=0,Hi.reset(),this.placeAtSpawn(),this.updateHud(),this.screen==="pause"&&this.show("play")},placeAtSpawn(){let s=this.world;this.prev={x:s.x,y:s.y,z:s.z},this.heading=sm(this.path,s.x,s.z),this.mouse.yaw=this.heading,this.cam.floor=s.y-de.R,Object.assign(this.cam,{last:s.y-de.R,yaw:this.heading,pitch:0,turn:0,rest:0,near:1,dodge:0,lift:0,x:s.x,y:s.y,z:s.z}),this.accel={x:0,z:0},this.shake=0,this.adaptQuality()},pause(){this.screen==="play"&&!this.world.done&&this.show("pause")},resume(){this.show("play")},updateHud(){let s=or.indexOf(this.index);Ae("hud-feather").hidden=s<0,Ae("hud-feather").classList.toggle("got",!!(ae.data.feathers&1<<s)),[...Ae("hud-crumbs").children].forEach((e,t)=>e.classList.toggle("got",!!(this.world.crumbs&1<<t))),Ae("hud-crumbs").setAttribute("aria-label",`${ms(this.world.crumbs)} von 3 Bonus-Stücken`)},frame(s){let e=(s-(this.last||s))/1e3;this.last=s,this.watchSpeed(e),this.tick(this.pace(Se(e,0,.1))),requestAnimationFrame(t=>this.frame(t))},pace(s){let e=this.clock||(this.clock={beat:.016666666666666666,drift:0,odd:0,seen:[]});if(s<=0)return s;let t=Math.max(1,Math.round(s/e.beat)),i=s-t*e.beat;if(Math.abs(i)<e.beat*.25)e.odd=0,e.beat+=(s/t-e.beat)*.02;else return e.seen[e.odd%15]=s,++e.odd>=15&&(e.beat=[...e.seen].sort((r,a)=>r-a)[7],e.odd=e.drift=0),s;e.drift+=i;let n=e.drift*.1;return e.drift-=n,t*e.beat+n},watchSpeed(s){if(this.screen!=="play"||s>.25||s<=0)return;let e=this.speed||(this.speed={mean:1/60,frames:0});e.mean+=(s-e.mean)*.02,e.frames++,e.frames>240&&e.mean>.03&&this.adaptQuality()},adaptQuality(){let s=this.speed;if(!(!s||s.frames<120||this.settled)){if(s.before&&s.mean>s.before*.92)return this.settled=!0,this.maxRatio=s.ratio,this.speed=null,this.resize();s.mean<.0195||this.pixelRatio<=1||(this.speed={mean:1/60,frames:0,before:s.mean,ratio:this.pixelRatio},this.maxRatio=Math.max(1,this.pixelRatio-(s.mean>.026?.4:.25)),this.maxRatio<1.4&&this.stage.lowerDetail(this.mouse),this.resize())}},tick(s){this.time+=s,this.screen==="play"?this.update(s):["menu","levels","vault"].includes(this.screen)&&this.updateMenuScene(s),this.screen!=="pause"&&this.stage.updateParticles(s),this.stage.render()},update(s){let e=this.world;this.acc+=s,this.lookAround(s);let t=Hi.direction(),i=Math.sin(this.cam.yaw),n=Math.cos(this.cam.yaw),r={x:n*t.x-i*t.y,z:-i*t.x-n*t.y};for(;this.acc>=de.STEP;){this.acc-=de.STEP,Object.assign(this.prev,{x:e.x,y:e.y,z:e.z});let _=e.vx,S=e.vz;e.step({x:r.x,z:r.z,jump:Hi.jump,jumpPressed:Hi.jumpPressed}),Hi.jumpPressed=!1,this.rolly.roll((e.vx-(e.baseX||0))*de.STEP,(e.vz-(e.baseZ||0))*de.STEP),this.accel.x+=((e.vx-_)/de.STEP-this.accel.x)*.08,this.accel.z+=((e.vz-S)/de.STEP-this.accel.z)*.08,e.events.length&&this.handleEvents()}if(e.dead&&(this.respawnIn-=s)<=0&&(e.spawn(),this.stage.chaser.respawn(),this.placeAtSpawn(),this.stage.puff(e.x,e.y,e.z,10,{color:"#ffffff",speed:2.2,size:.9,alpha:.6})),e.windy>=0&&Math.random()<s*14&&this.stage.puff(e.x,e.y-.5,e.z,1,{color:"#ffffff",size:.3,speed:1.4,alpha:.4,up:5,life:.6}),e.done&&(this.finishIn-=s)<=0)return this.complete();let a=Math.hypot(e.vx-(e.baseX||0),e.vz-(e.baseZ||0));Math.hypot(r.x,r.z)>.1?this.heading=Math.atan2(-r.x,-r.z):a>1&&(this.heading=Math.atan2(-(e.vx-(e.baseX||0)),-(e.vz-(e.baseZ||0)))),e.done&&(this.heading=this.cam.yaw+Math.PI),Be.roll(e.ground>=0&&!e.done?Se(a/7.5,0,1):0),this.trail=e.ground>=0&&a>5.5?(this.trail||0)+s:0,this.trail>.13&&(this.trail=0,this.stage.puff(e.x,e.y-.44,e.z,1,{size:.26,speed:.4,alpha:.24,life:.55})),this.shed=e.ground>=0&&a>6.4?(this.shed||0)+s:0,this.shed>.34&&(this.shed=0,this.stage.burst(e.x,e.y-.3,e.z,2,{colors:[this.skin().base],speed:1.1,up:1.9,size:.035,life:.6}));let{trail:o}=this.skin();o&&!e.dead&&a>2.5&&(this.spark=(this.spark||0)+s)>.045&&(this.spark=0,this.stage.burst(e.x-e.vx*.08,e.y-.1,e.z-e.vz*.08,2,{colors:[o[Math.floor(this.time*9)%3],o[Math.floor(this.time*23)%3]],speed:.7,up:.7,size:.1,life:.75,gravity:-.6})),e.gliding&&this.stage.puff(e.x,e.y-.3,e.z,1,{color:"#ffe39a",size:.4,speed:.6,alpha:.35,life:.45});let l=e.level.feather;l&&!e.feather&&!this.nearFeather&&!(ae.data.feathers&1<<or.indexOf(this.index))&&Math.hypot(e.x-l.at[0],e.y-l.at[1],e.z-l.at[2])<8&&(this.nearFeather=!0,Be.play("near"));let h=Se(this.acc/de.STEP,0,1),c=this.prev,u=c.x+(e.x-c.x)*h,d=c.y+(e.y-c.y)*h,p=c.z+(e.z-c.z)*h;this.ghost.record(e),this.ghost.show(e.t,u,d,p,ae.data.ghost&&!e.done),this.updateChase(s,u,d,p);let m=!e.dead;this.rolly.root.visible=this.mouse.root.visible=m;let g=this.rolly.update(s,e.ground>=0?a:0);this.rolly.place(u,d,p),this.mouse.root.position.set(u,d+de.R-.02+g,p);let f=Math.sin(this.mouse.yaw),v=Math.cos(this.mouse.yaw),y=this.accel,x=e.edgeNear();this.mouse.update(s,{speed:a,yaw:this.heading,ax:y.x*v-y.z*f,az:-y.x*f-y.z*v,vy:e.vy,grounded:e.ground>=0,happy:e.done,time:this.time,edge:{x:(x.x*v-x.z*f)*x.k,z:(-x.x*f-x.z*v)*x.k},wind:e.windy>=0?1:0}),this.stage.placeMarker(m?e.floorBelow(u,d-de.R+.3,p):null,u,d,p),this.stage.updateLevel(e,e.t-(de.STEP-this.acc),this.time,this.savedCrumbs),this.followTurn(s,t,a),this.moveCamera(s,u,d,p),this.updateHint()},lookAround(s){let e=Hi.takeLook(s),t=this.cam,i=ae.data.tuning.look/100;t.yaw-=e.x*an.LOOK_X*i,t.pitch=Se(t.pitch+e.y*an.LOOK_Y*i,an.PITCH_MIN,an.PITCH_MAX),e.zoom!==1&&(ae.data.tuning.camera=Se(ae.data.tuning.camera/e.zoom,70,140),clearTimeout(this.zoomSaved),this.zoomSaved=setTimeout(()=>ae.store(),400)),t.rest=e.active||e.x||e.y?an.REST:Math.max(0,t.rest-s)},followTurn(s,e,t){let i=this.cam,n=Se(1+e.y*1.6,0,1),r=i.rest>0||this.world.dead||this.world.done?0:-e.x*n*an.FOLLOW*Se(t/4,0,1);i.turn+=(r-i.turn)*(1-Math.exp(-s*4)),i.rest>0&&(i.turn=0),i.yaw+=i.turn*s},moveCamera(s,e,t,i){let n=this.world,r=this.cam,a=D=>1-Math.exp(-s*D),o=n.ground>=0||n.floorBelow(e,t,i);if(!n.dead){let D=t-de.R,G=n.ground>=0?D:Se(r.floor,D-an.HOP,D+.3);n.ground>=0?r.last=D:o||(G=Math.max(G,Math.min(r.floor,r.last-1))),r.floor+=(G-r.floor)*a(n.ground>=0?6:9),r.x+=(e-r.x)*a(16),r.z+=(i-r.z)*a(16)}r.wide+=((n.chase>=0?1:0)-r.wide)*a(1.6);let l=this.w<this.h,h=!l&&this.h<500,c=ae.data.tuning.camera/100,u=(l?7:h?7.1:6.6)*c*(1+r.wide*.22),d=((l?4.3:h?3.6:3.5)-.3)*c*(1+r.wide*.3),p=Math.sin(r.yaw),m=Math.cos(r.yaw),g=this.stage.camera,f=Math.hypot(u,d),v=Se(Math.atan2(d,u)+r.pitch,.14,1.2),y=r.x,x=r.floor+.9,_=r.z,S=e,b=t+.4,I=i,E=Math.max(0,b-x),P=D=>Se(v+D,.05,1.35),O=(D,G,B)=>{let X=P(G),j=Math.cos(X)*f;return[S+(y+p*j-S)*D,b+(x+E*B+Math.sin(X)*f-b)*D,I+(_+m*j-I)*D]};if(o||t-de.R>r.floor-1.5){let D=(j,ee)=>{for(let J=1/f;J<=1;J+=.05)if(n.insideAny(...O(J,j,ee),an.CLEAR))return Math.max(J-.05,1.5/f);return 1},G=D(0,0),B=0,X=0;if(G<.8&&E>.2){let j=D(0,1);j>G+.05&&(G=j,X=1)}if(G*f<an.NEAREST+.6)for(let j of an.DODGE){let ee=D(j,1);if(ee>G+.08&&(G=ee,B=j,X=1,ee*f>4))break}r.dodge+=(B-r.dodge)*a(B?12:3),r.lift+=(X-r.lift)*a(X?12:2.5),G=D(r.dodge,r.lift),r.near=G<r.near?Math.max(G,r.near-s*14/f):r.near+(G-r.near)*a(2.5),n.insideAny(...O(r.near,r.dodge,r.lift),.2)&&(r.near=G)}g.clearViewOffset(),g.position.set(...O(r.near,r.dodge,r.lift)),this.shake>0&&!rg&&g.position.add({x:Math.sin(this.time*61)*this.shake*.12,y:Math.sin(this.time*47)*this.shake*.12,z:0});let k=3.2*r.near;g.lookAt(y-p*k,x+E*r.lift+Math.max(0,-r.pitch)*7,_-m*k),this.stage.updateAmbient({x:r.x,y:r.floor,z:r.z},n.killY+1.2,this.time)},updateChase(s,e,t,i){let n=this.world,r=n.chase>=0?n.chases[n.chase]:null,a=r?Se(1-(n.behind-1)/(r.kind==="flood"?4:8),0,1):0;this.stage.chaser.update(n,s,this.time,{x:e,y:t,z:i})&&Be.play("caw"),this.shake=Math.max(0,(this.shake||0)-s*1.6),ya("danger","opacity",(a*.85).toFixed(2)),Ae("chase-bar").hidden=!r;let o=r&&!n.dead&&r.kind!=="flood"&&!document.body.classList.contains("lite");if(Ae("mirror").hidden=!o,this.stage.mirror=null,o){let{yaw:l}=sr(r,ps(r,e,t-de.R,i).s),h=this.rearYaw??l;this.rearYaw=h+Math.atan2(Math.sin(l-h),Math.cos(l-h))*Math.min(1,s*4),this.stage.mirror={x:e,y:t,z:i,yaw:this.rearYaw,box:this.mirrorBox||(this.mirrorBox=Ae("mirror").getBoundingClientRect())}}else this.rearYaw=this.mirrorBox=void 0;r&&ya("chase-gap","transform",`scaleX(${Se(n.behind/r.gap,.04,1).toFixed(2)})`),ya("hud-time","text",xa(n.finishTime||n.t)),fs.set(n.level.theme,r?.85+a*.15:.5)},toast(s,e="",t=1.6){let i=Ae("toast");i.textContent=s,i.className=e,i.hidden=!0,i.offsetWidth,i.hidden=!1,clearTimeout(this.toastEnd),this.toastEnd=setTimeout(()=>{i.hidden=!0},t*1e3)},updateHint(){let s=this.world,e=document.body.classList.contains("has-touch"),t=(s.level.hints||[]).find(n=>Math.hypot(s.x-n.at[0],s.z-n.at[1])<4.2),i=t&&!s.done?e?t.touch:t.key:"";i&&ya("hint","text",i),Ae("hint").hidden===!!i&&(Ae("hint").hidden=!i)},skin(){return pi.find(s=>s.id===ae.data.skin)},handleEvents(){let s=this.world,e=this.stage,t=this.skin();for(let i of s.events)if(i.type==="jump")Be.play("jump"),Math.random()<.35&&Be.play("squeak"),this.mouse.kick(4.2),this.rolly.hit(-2.2),e.puff(i.x,i.y-.42,i.z,5,{size:.36,speed:1.2,alpha:.38,life:.5});else if(i.type==="land")Be.play("land"),this.mouse.kick(-Se(i.extra*.5,1.8,6)),this.rolly.hit(Se(i.extra*.36,1,4.6)),i.extra>9&&(this.mouse.react("ouch"),e.burst(i.x,i.y-.35,i.z,7,{colors:[t.base,t.hole],speed:2.6,up:3,size:.05,life:.7})),e.puff(i.x,i.y-.42,i.z,9,{size:.34+i.extra*.035,speed:1+i.extra*.2,alpha:.5}),e.burst(i.x,i.y-.42,i.z,5,{colors:["#b98352","#e0b483"],speed:1.8,up:1.8,size:.028,life:.5,gravity:9});else if(i.type==="spring")Be.play("spring"),Be.play("squeak"),e.platforms[i.extra].userData.hit=this.time,this.mouse.kick(5.5),this.mouse.react("twirl"),this.rolly.hit(-4),e.burst(i.x,i.y-.4,i.z,12,{colors:["#ffd55e","#ff9d1f"],speed:3.4,up:3,size:.1});else if(i.type==="sway")Be.play("creak");else if(i.type==="bump"){if(this.time-(this.bumped||0)<.2)continue;this.bumped=this.time,Be.play("bump"),this.rolly.hit(-Se(i.extra*.4,1,3)),this.mouse.kick(-2),this.mouse.react("ouch"),e.burst(i.x,i.y,i.z,5,{colors:[t.base,t.hole],speed:2,up:2.2,size:.045,life:.6})}else if(i.type==="gust")Be.play("gust");else if(i.type==="wind")Be.play("wind"),this.mouse.react("twirl");else if(i.type==="crumb")Be.play("crumb"),this.mouse.react("cheer"),s.level.crumbs[i.extra][3]&&(Be.play("check"),e.burst(i.x,i.y,i.z,22,{colors:["#ffd23d","#fff6c8","#ff8a3c"],speed:5,up:4.4,size:.07,life:1,flat:!0})),this.updateHud(),e.burst(i.x,i.y,i.z,20,{colors:["#ffc42e","#fff0a0","#ffffff"],speed:3.4,up:3,size:.09});else if(i.type==="feather"){let n=1<<or.indexOf(this.index),r=!(ae.data.feathers&n);ae.data.feathers|=n,ae.store(),Be.play("feather"),this.mouse.react("cheer"),this.updateHud();let a=ms(ae.data.feathers);this.toast(r?a===5?"Alle 5 Federn!":`Feder ${a} von 5`:"Schon gesammelt","good",2),e.burst(i.x,i.y,i.z,34,{colors:["#ffd23d","#fff6c8","#ffab2e"],speed:4.6,up:5,size:.1,life:1.3,flat:!0})}else if(i.type==="crack"){let n=s.level.platforms[i.extra];if(Be.play(n.type==="drop"?"warn":"crack"),n.type==="drop"){e.puff(n.x,n.y-.4,n.z,6,{size:.5,alpha:.35});continue}e.burst(n.x,n.y-.4,n.z,14,{colors:["#f3c57c","#b97836"],speed:1.8,up:.4,size:.055}),e.puff(n.x,n.y-.3,n.z,6,{color:"#eac48e",size:.6,alpha:.35})}else if(i.type==="check"){Be.play("check");let n=this.ghost.split(i.extra,s.t);n!==null&&Math.abs(n)>=.05&&ae.data.ghost&&this.toast(`${n<0?"−":"+"}${Math.abs(n).toFixed(1).replace(".",",")} s`,n<0?"good":"late"),e.burst(i.x,i.y+1.2,i.z,16,{colors:["#ffab2e","#ffffff","#ffd98a"],speed:2.6,up:4,size:.1,flat:!0,life:1})}else i.type==="chase"?(Be.play("chase"),Be.play("caw"),this.toast(s.chases[i.extra].kind==="flood"?"Hoch, hoch, hoch!":"Lauf!","run"),this.shake=1):i.type==="escape"?(Be.play("escape"),this.toast("Entkommen!","good"),this.mouse.react("cheer")):i.type==="break"?(Be.play("smash"),this.shake=Math.max(this.shake,.45),e.puff(i.x,i.y-.3,i.z,9,{color:"#d9c3a4",size:1.1,speed:2.4,alpha:.5,life:.9}),e.burst(i.x,i.y,i.z,9,{colors:["#8a5a33","#b98352","#4b5462"],speed:3.4,up:3.6,size:.12,life:.9})):i.type==="caught"?(Be.play("bump"),Be.play("fall"),this.respawnIn=.9,this.shake=1,this.toast("Erwischt!","late"),e.puff(i.x,i.y,i.z,16,{color:"#8d93a5",speed:4,size:1.6,alpha:.7,life:1})):i.type==="fall"?(Be.play("fall"),this.respawnIn=.75,e.puff(i.x,i.y+2.5,i.z,14,{color:"#ffffff",speed:3.4,size:2.2,alpha:.75,life:1.1,up:1.4})):i.type==="goal"&&(Be.play("goal"),Be.play("squeak"),this.finishIn=1.9,e.chaser.dropCheese(i.x,i.y,i.z),this.rated&&this.ghost.finish(s.finishTime),e.burst(i.x,i.y+2.6,i.z,90,{colors:["#c8492f","#ffb733","#2f8583","#ffd98a",t.base,"#ffffff"],speed:5.5,up:7,size:.13,life:2,gravity:7,flat:!0}));s.events.length=0},complete(){let s=this.world,e=this.index===Tt.length-1,t=(ae.data.levels[this.index]||{}).time||1/0,i=ae.medal(this.index),n=ae.finish(this.index,s.crumbs,s.finishTime,this.rated);Ae("complete-title").textContent=e?`${sp} geschafft!`:"Level geschafft!",Ae("complete-name").textContent=`${this.index+1}. ${s.level.name}`,[...Ae("complete-crumbs").children].forEach((l,h)=>l.classList.toggle("got",!!(s.crumbs&1<<h)));let r=this.rated?ae.medal(this.index,s.finishTime):0,{gold:a}=s.level,o=[a*2,a*1.35,a][r];Ae("complete-medal").className=`medal m${r}`,Ae("complete-goal").textContent=`${Al[r]}${r<3?`, ${Al[r+1]} gibt es bis ${xa(o)}`:"!"}`,this.rated?this.index===An.level&&!ae.data.skins.includes("komet")&&s.finishTime>An.time&&(Ae("complete-goal").textContent=`${Al[r]}, Kometenkäse gibt es bis ${xa(An.time)}`):Ae("complete-goal").textContent=`Ohne Zeitwertung (${s.glide?"Gleitflug":"Fahrgefühl über 100 %"})`,r>i&&Be.play("medal"),Ae("complete-cheese").hidden=s.level.crow!=="chase",Ae("complete-cheese").innerHTML=`${rm(ae.bigCheese())}<span>Großer Käse: ${ae.bigCheese()} von 5 Stücken zurückgeholt</span>`,Ae("complete-time").textContent=xa(s.finishTime),Ae("complete-best").textContent=this.rated&&s.finishTime<t&&t<1/0?"Neue Bestzeit!":n<1/0?xa(n):"–",Ae("complete-falls").textContent=s.falls,Ae("btn-next").textContent=e?"Weiter":"Nächstes Level",Rl(),this.show("complete"),ae.data.completions%Kp===0&&Tl()},showTeaser(){let s=Tt.length*3,e=ae.totalCrumbs();Ae("teaser-crumbs").textContent=`${e} / ${s}`,Ae("teaser-note").textContent=e<s?`Dir fehlen noch ${s-e} Bonus-Stücke. Für alle ${s} gibt es den Goldkäse.`:"Alle Bonus-Stücke gefunden. Der Goldkäse gehört dir!",this.show("teaser")},updateMenuScene(s){let e=this.hero,t=this.time,i=de.R;e.vy-=22*s,e.y+=e.vy*s,e.y<=0&&(e.vy<-3&&(this.mouse.kick(-3),this.rolly.hit(2)),e.y=0,e.vy=0);let n=Math.sin(t*1.1),r=n*.42,a=Math.cos(t*1.1)*.46;this.rolly.roll(a*s,0),this.mouse.root.visible=this.rolly.root.visible=this.screen==="menu",this.stage.level.visible=this.screen==="menu";let o=this.rolly.update(s,0);this.rolly.place(r,i+e.y,0),this.mouse.root.position.set(r,2*i+e.y-.02+o,0),this.mouse.update(s,{speed:Math.abs(a)*2.4,yaw:Math.PI-.5+n*.25,ax:-n*7,az:0,vy:e.vy,grounded:e.y===0,happy:!1,time:t}),this.stage.placeMarker({y:0,pitch:0,yaw:0},r,i+e.y,0),this.stage.ring.material.opacity=0,this.stage.updateLevel(this.menuWorld,0,t,0);let l=Ae("hero").getBoundingClientRect(),h=Ae("stage").getBoundingClientRect(),c=this.stage.camera,u=Math.tan(ta.degToRad(c.fov/2)),d=Math.max(3.1/Math.max(.12,l.height/this.h),4.4/Math.max(.12,l.width/this.w)/c.aspect),p=Se(d/(2*u),3,22),m=Math.sin(t*.25)*.16;if(c.position.set(Math.sin(m)*p,1.15+p*.16,Math.cos(m)*p),c.lookAt(0,1.05,0),this.screen==="menu"){let g=l.left-h.left+l.width/2,f=l.top-h.top+l.height/2;c.setViewOffset(this.w,this.h,this.w/2-g,this.h/2-f,this.w,this.h)}else c.clearViewOffset();this.stage.updateAmbient({x:0,y:0,z:0},-7,t)},heroJump(){this.hero.y>0||(this.hero.vy=6.4,this.mouse.kick(3.4),Be.play("jump"),Be.play("squeak"))},renderMenu(){let s=Object.keys(ae.data.levels).length>0;Ae("btn-play").textContent=s?`Weiter: Level ${ae.data.unlocked}`:"Spielen",Ae("menu-crumbs").textContent=`${ae.totalCrumbs()} / ${Tt.length*3}`,_a(),Rl()},renderLevels(){let s=0,e=Lc.map((n,r)=>{let a=document.createElement("section"),o=document.createElement("h3"),l=document.createElement("div");return a.className=`chapter ${n.theme}`,o.textContent=`${r+1}. ${n.name}`,l.className="level-row",l.append(...n.levels.map(h=>this.levelTile(h,s++))),a.append(o,l),a}),t=document.createElement("p");t.className="soon",t.innerHTML=`${am}<span>Welt 2 kommt bald</span>`,Ae("levels-cheese").innerHTML=rm(ae.bigCheese()),Ae("levels-cheese").setAttribute("aria-label",`Großer Käse: ${ae.bigCheese()} von 5 Stücken`),Ae("levels-crumbs").textContent=`${ae.totalCrumbs()} / ${Tt.length*3}`,Ae("level-grid").replaceChildren(...e,t);let i=Ae("level-grid").querySelector(".level.next");i&&i.scrollIntoView({block:"center"})},levelTile(s,e){let t=e<ae.data.unlocked,i=ae.data.levels[e],n=document.createElement("button");n.type="button",n.className="level",n.disabled=!t,n.classList.toggle("done",!!i),n.classList.toggle("next",t&&!i&&e===ae.data.unlocked-1),n.setAttribute("aria-label",`Level ${e+1}: ${s.name}${t?i?`, geschafft, ${ms(i.crumbs)} von 3 Bonus-Stücken, ${Al[ae.medal(e)]}`:"":", gesperrt"}`);let r=document.createElement("b"),a=document.createElement("span"),o=document.createElement("span");r.innerHTML=t?String(e+1):am,a.className="name",a.textContent=s.name,o.className="crumbs",o.innerHTML=Gc.repeat(3),[...o.children].forEach((c,u)=>c.classList.toggle("got",!!(i&&i.crumbs&1<<u)));let l=document.createElement("i");l.className=`medal m${i?ae.medal(e):0}`,r.append(l);let h=or.indexOf(e);return t&&h>=0&&r.insertAdjacentHTML("beforeend",`<span class="feather${ae.data.feathers&1<<h?" got":""}">${ga}</span>`),s.crow==="chase"&&n.classList.add("chase"),n.append(r,a,o),n.addEventListener("click",()=>{Be.play("click"),this.start(e)}),n}},Gc='<svg viewBox="0 0 40 34" aria-hidden="true"><path d="M3 24 29 4q7 5 7 13v11L4 31z"/><circle cx="26" cy="22" r="3.6"/><circle cx="14" cy="26" r="2.4"/></svg>',Al=["Noch keine Medaille","Bronze","Silber","Gold"],rm=s=>`<svg viewBox="-22 -22 44 44" aria-hidden="true">${[0,1,2,3,4].map(e=>{let t=i=>{let n=(e+i)*1.2566-1.5708;return`${(Math.cos(n)*20).toFixed(1)} ${(Math.sin(n)*20).toFixed(1)}`};return`<path class="${e<s?"got":""}" d="M0 0L${t(.03)}A20 20 0 0 1 ${t(.97)}Z"/>`}).join("")}</svg>`,am='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10V8a6 6 0 0 1 12 0v2h1v11H5V10zm3 0h6V8a3 3 0 0 0-6 0z"/></svg>',xa=s=>`${Math.floor(s/60)}:${(s%60).toFixed(1).padStart(4,"0").replace(".",",")}`;function Rl(){document.querySelectorAll("[data-bonus]").forEach(s=>{s.hidden=El().length===0})}function _a(){Ae("skins").replaceChildren(...pi.filter(s=>!s.exclusive).map(s=>{let e=ae.data.skins.includes(s.id),t=document.createElement("button"),i=document.createElement("img");return t.type="button",t.className="skin",t.classList.toggle("locked",!e),t.setAttribute("aria-pressed",String(ae.data.skin===s.id)),t.setAttribute("aria-label",e?s.name:`${s.name}, noch gesperrt`),i.src=Ve.icons[s.id],i.alt="",t.append(i),t.addEventListener("click",()=>{e?(ae.data.skin=s.id,ae.store(),Be.play("click"),Ve.rolly.setSkin(s.id),_a()):s.needsCrumbs?Ae("skin-name").textContent=`${s.name}: alle ${Tt.length*3} Bonus-Stücke sammeln`:fa(s.id)}),t})),Ae("skin-name").textContent=pi.find(s=>s.id===ae.data.skin).name}function Vc(){for(let s of["music","ghost"]){let e=Ae(`btn-${s}`);e.setAttribute("aria-pressed",String(ae.data[s])),e.textContent=`${s==="music"?"Musik":"Geist"}: ${ae.data[s]?"an":"aus"}`}}var og={speed:"Tempo",jump:"Sprunghöhe",grip:"Griffigkeit",camera:"Kamera-Abstand",look:"Umsehen"};function Cl(){Ae("tuning").replaceChildren(...Object.keys(ar).map(s=>{let e=document.createElement("label"),t=document.createElement("span"),i=document.createElement("output"),n=document.createElement("input");return t.textContent=og[s],Object.assign(n,{type:"range",id:`tune-${s}`,min:70,max:140,step:5,value:ae.data.tuning[s]}),i.textContent=`${Math.round(n.value)} %`,n.addEventListener("input",()=>{ae.data.tuning[s]=Number(n.value),i.textContent=`${n.value} %`,Ve.applyTuning(),ae.store()}),e.append(t,i,n),e}))}var lr=s=>document.getElementById(s);function om(){Be.setMuted(!ae.data.muted),lm(),Be.play("click")}function lm(){document.querySelectorAll("[data-sound]").forEach(s=>{s.classList.toggle("muted",ae.data.muted),s.setAttribute("aria-label",ae.data.muted?"Ton einschalten":"Ton ausschalten")})}async function lg(){ae.load();try{await document.fonts.load('600 40px "Outfit"')}catch{}Ve.boot(),window.Cheesyroll={Game:Ve,Save:ae,Input:Hi,Sound:Be,get icons(){return Ve.icons},triggerInterstitialAd:Tl,offerRewardedBonus:fa},Hi.init({isPlaying:()=>Ve.screen==="play",onAnyTouch:()=>document.body.classList.add("has-touch"),onKey:r=>{r==="KeyM"?om():Ve.screen==="pause"&&r==="Escape"?Ve.resume():Ve.screen==="play"&&r==="KeyR"?Ve.restart():Ve.screen==="play"&&(r==="Escape"||r==="KeyP")&&Ve.pause()}});for(let r of["pointerdown","pointerup","touchend","click","keydown"])window.addEventListener(r,()=>Be.unlock(),{capture:!0,passive:!0});document.querySelectorAll(".crumb-row").forEach(r=>{r.innerHTML=Gc.repeat(3)});let s=(r,a)=>lr(r).addEventListener("click",()=>{Be.play("click"),a()});s("btn-play",()=>Ve.start(ae.data.unlocked-1)),s("btn-levels",()=>Ve.show("levels")),lr("hud-feather").innerHTML=ga,s("btn-vault",()=>Ve.show("vault")),s("btn-vault-back",()=>Ve.show("menu")),s("btn-levels-back",()=>Ve.show("menu")),s("btn-pause",()=>Ve.pause()),s("btn-restart",()=>{Ve.restart(),lr("btn-restart").blur()}),s("btn-resume",()=>Ve.resume()),s("btn-pause-restart",()=>Ve.restart()),s("btn-pause-levels",()=>Ve.show("levels")),s("btn-pause-menu",()=>Ve.show("menu")),s("btn-next",()=>Ve.index===Tt.length-1?Ve.showTeaser():Ve.start(Ve.index+1)),s("btn-teaser-levels",()=>Ve.show("levels")),s("btn-teaser-menu",()=>Ve.show("menu")),s("btn-again",()=>Ve.start(Ve.index)),s("btn-complete-levels",()=>Ve.show("levels"));for(let r of["music","ghost"])s(`btn-${r}`,()=>{ae.data[r]=!ae.data[r],ae.store(),Vc()});s("btn-tune-reset",()=>{Object.assign(ae.data.tuning,ar),ae.store(),Ve.applyTuning(),Cl()}),lr("hero").addEventListener("click",()=>Ve.heroJump()),document.querySelectorAll("[data-sound]").forEach(r=>r.addEventListener("click",()=>{om(),r.blur()})),document.querySelectorAll("[data-bonus]").forEach(r=>r.addEventListener("click",()=>fa())),window.addEventListener("cheesyroll:skin",()=>{Ve.rolly.setSkin(ae.data.skin),Be.play("check"),_a(),Rl()}),document.addEventListener("visibilitychange",()=>{document.hidden&&Ve.pause(),Be.wake()}),window.addEventListener("pageshow",()=>Be.wake());let e=document.documentElement,t=e.requestFullscreen||e.webkitRequestFullscreen,i=document.exitFullscreen||document.webkitExitFullscreen,n=!!t&&!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);document.querySelectorAll("[data-full]").forEach(r=>{r.hidden=!n,r.addEventListener("click",async()=>{r.blur();try{if(document.fullscreenElement||document.webkitFullscreenElement){await i.call(document);return}await t.call(e),document.body.classList.contains("has-touch")&&await screen.orientation.lock("landscape")}catch{}})}),lm(),Cl(),Ve.show("menu"),lr("loading").remove(),requestAnimationFrame(r=>Ve.frame(r))}lg().catch(s=>{console.error(s),lr("loading").textContent="Das 3D-Bild konnte nicht starten. Bitte einen aktuellen Browser mit WebGL verwenden."});})();
