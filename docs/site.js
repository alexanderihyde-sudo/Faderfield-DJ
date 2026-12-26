var Ud=Object.defineProperty;var Hs=(e,t)=>{for(var i in t)Ud(e,i,{get:t[i],enumerable:!0})};var Od=0,Ch=1,Fd=2,Sn=1,Bd=2,is=3,Wr=0,qt=1,fi=2,ya=0,ss=1,Ca=2,Lh=3,Ph=4,zd=5,xa=100,kd=101,Gd=102,Hd=103,Vd=104,Wd=200,Xd=201,jd=202,qd=203,Vc=204,Wc=205,Yd=206,Jd=207,Kd=208,Zd=209,Qd=210,$d=211,ep=212,tp=213,ip=214,Oo=0,Fo=1,Bo=2,ls=3,zo=4,ko=5,Go=6,Ho=7,Xc=0,rp=1,ap=2,rr=0,jc=1,qc=2,Yc=3,Gn=4,Jc=5,Kc=6,Zc=7,Qc=300,yr=301,Xr=302,yn=303,Tn=304,hs=1e3,ir=1001,Vo=1002,Ct=1003,ro=1004,Nh=1005,si=1006,sp=1007,Tr=1008,Ti=1009,$c=1010,eu=1011,cs=1012,Cl=1013,Vi=1014,ai=1015,Wi=1016,Ll=1017,Pl=1018,La=1020,tu=35902,iu=35899,ru=1021,au=1022,Gi=1023,nr=1026,tr=1027,fs=1028,Nl=1029,jr=1030,Dl=1031,Il=1033,wn=33776,bn=33777,En=33778,An=33779,Wo=35840,Xo=35841,jo=35842,qo=35843,Yo=36196,Jo=37492,Ko=37496,Zo=37488,Qo=37489,Ln=37490,$o=37491,el=37808,tl=37809,il=37810,rl=37811,al=37812,sl=37813,nl=37814,ol=37815,ll=37816,hl=37817,cl=37818,ul=37819,dl=37820,pl=37821,fl=36492,ml=36494,gl=36495,vl=36283,_l=36284,Pn=36285,xl=36286,Nn=2300,Ml=2301,ao=2302,Dh=2303,Ih=2400,Uh=2401,Oh=2402,np=3200,Sl=0,op=1,Sr="",jt="srgb",Dn="srgb-linear",In="linear",ft="srgb",so=7680,lp=519,hp=512,cp=513,up=514,su=515,dp=516,pp=517,nu=518,ou=519,fp=35044;var Fh="300 es",Ci=2e3,Un=2001;function mp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var gp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gp.Float16Array=Float16Array);function vp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function On(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function _p(){let e=On("canvas");return e.style.display="block",e}var Bh={},Pa=null;function zh(...e){let t="THREE."+e.shift();Pa?Pa("log",t,...e):console.log(t,...e)}function lu(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function He(...e){e=lu(e);let t="THREE."+e.shift();if(Pa)Pa("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function ke(...e){e=lu(e);let t="THREE."+e.shift();if(Pa)Pa("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Li(...e){let t=e.join(" ");t in Bh||(Bh[t]=!0,He(...e))}function xp(e,t,i){return new Promise(function(r,a){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(s,i);break;default:r()}}setTimeout(s,i)})}var Mp={[Oo]:Oo,[Bo]:Go,[zo]:zo,[ls]:ko,[Fo]:Fo,[Go]:Bo,[Ho]:Ho,[ko]:ls},Yr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var no=Math.PI/180,yl=180/Math.PI;function Oa(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Wt[e&255]+Wt[e>>8&255]+Wt[e>>16&255]+Wt[e>>24&255]+"-"+Wt[t&255]+Wt[t>>8&255]+"-"+Wt[t>>16&15|64]+Wt[t>>24&255]+"-"+Wt[i&63|128]+Wt[i>>8&255]+"-"+Wt[i>>16&255]+Wt[i>>24&255]+Wt[r&255]+Wt[r>>8&255]+Wt[r>>16&255]+Wt[r>>24&255]).toLowerCase()}function $e(e,t,i){return Math.max(t,Math.min(i,e))}function Sp(e,t){return(e%t+t)%t}function oo(e,t,i){return(1-i)*e+i*t}function Tl(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Ul(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yp(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Ul(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Tp(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Ul(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var wa,pe=(wa=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=$e(this.x,t.x,i.x),this.y=$e(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=$e(this.x,t,i),this.y=$e(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar($e(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos($e(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),s=this.x-t.x,n=this.y-t.y;return this.x=s*r-n*a+t.x,this.y=s*a+n*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wa.prototype.isVector2=!0,wa),or=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,n){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],d=a[s+0],u=a[s+1],p=a[s+2],g=a[s+3];if(c!==g||o!==d||l!==u||h!==p){let _=o*d+l*u+h*p+c*g;_<0&&(d=-d,u=-u,p=-p,g=-g,_=-_);let v=1-n;if(_<.9995){let m=Math.acos(_),T=Math.sin(m);v=Math.sin(v*m)/T,n=Math.sin(n*m)/T,o=o*v+d*n,l=l*v+u*n,h=h*v+p*n,c=c*v+g*n}else{o=o*v+d*n,l=l*v+u*n,h=h*v+p*n,c=c*v+g*n;let m=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=m,l*=m,h*=m,c*=m}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,s){let n=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[s],d=a[s+1],u=a[s+2],p=a[s+3];return e[t]=n*p+h*c+o*u-l*d,e[t+1]=o*p+h*d+l*c-n*u,e[t+2]=l*p+h*u+n*d-o*c,e[t+3]=h*p-n*c-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,n=Math.cos,o=Math.sin,l=n(i/2),h=n(r/2),c=n(a/2),d=o(i/2),u=o(r/2),p=o(a/2);switch(s){case"XYZ":this._x=d*h*c+l*u*p,this._y=l*u*c-d*h*p,this._z=l*h*p+d*u*c,this._w=l*h*c-d*u*p;break;case"YXZ":this._x=d*h*c+l*u*p,this._y=l*u*c-d*h*p,this._z=l*h*p-d*u*c,this._w=l*h*c+d*u*p;break;case"ZXY":this._x=d*h*c-l*u*p,this._y=l*u*c+d*h*p,this._z=l*h*p+d*u*c,this._w=l*h*c-d*u*p;break;case"ZYX":this._x=d*h*c-l*u*p,this._y=l*u*c+d*h*p,this._z=l*h*p-d*u*c,this._w=l*h*c+d*u*p;break;case"YZX":this._x=d*h*c+l*u*p,this._y=l*u*c+d*h*p,this._z=l*h*p-d*u*c,this._w=l*h*c-d*u*p;break;case"XZY":this._x=d*h*c-l*u*p,this._y=l*u*c-d*h*p,this._z=l*h*p+d*u*c,this._w=l*h*c+d*u*p;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],n=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=i+n+c;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-o)*u,this._y=(a-l)*u,this._z=(s-r)*u}else if(i>n&&i>c){let u=2*Math.sqrt(1+i-n-c);this._w=(h-o)/u,this._x=.25*u,this._y=(r+s)/u,this._z=(a+l)/u}else if(n>c){let u=2*Math.sqrt(1+n-i-c);this._w=(a-l)/u,this._x=(r+s)/u,this._y=.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-i-n);this._w=(s-r)/u,this._x=(a+l)/u,this._y=(o+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,n=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+s*n+r*l-a*o,this._y=r*h+s*o+a*n-i*l,this._z=a*h+s*l+i*o-r*n,this._w=s*h-i*n-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,n=this.dot(e);n<0&&(i=-i,r=-r,a=-a,s=-s,n=-n);let o=1-t;if(n<.9995){let l=Math.acos(n),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ba,j=(ba=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(kh.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(kh.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*i+s[3]*r+s[6]*a,this.y=s[1]*i+s[4]*r+s[7]*a,this.z=s[2]*i+s[5]*r+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,s=t.elements,n=1/(s[3]*i+s[7]*r+s[11]*a+s[15]);return this.x=(s[0]*i+s[4]*r+s[8]*a+s[12])*n,this.y=(s[1]*i+s[5]*r+s[9]*a+s[13])*n,this.z=(s[2]*i+s[6]*r+s[10]*a+s[14])*n,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,s=t.x,n=t.y,o=t.z,l=t.w,h=2*(n*a-o*r),c=2*(o*i-s*a),d=2*(s*r-n*i);return this.x=i+l*h+n*d-o*c,this.y=r+l*c+o*h-s*d,this.z=a+l*d+s*c-n*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a,this.y=s[1]*i+s[5]*r+s[9]*a,this.z=s[2]*i+s[6]*r+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=$e(this.x,t.x,i.x),this.y=$e(this.y,t.y,i.y),this.z=$e(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=$e(this.x,t,i),this.y=$e(this.y,t,i),this.z=$e(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar($e(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,s=t.z,n=i.x,o=i.y,l=i.z;return this.x=a*l-s*o,this.y=s*n-r*l,this.z=r*o-a*n,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return lo.copy(this).projectOnVector(t),this.sub(lo)}reflect(t){return this.sub(lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos($e(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ba.prototype.isVector3=!0,ba),lo=new j,kh=new or,Ea,Je=(Ea=class{constructor(t,i,r,a,s,n,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,n,o,l,h)}set(t,i,r,a,s,n,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=s,c[5]=l,c[6]=r,c[7]=n,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,n=r[0],o=r[3],l=r[6],h=r[1],c=r[4],d=r[7],u=r[2],p=r[5],g=r[8],_=a[0],v=a[3],m=a[6],T=a[1],L=a[4],y=a[7],M=a[2],S=a[5],f=a[8];return s[0]=n*_+o*T+l*M,s[3]=n*v+o*L+l*S,s[6]=n*m+o*y+l*f,s[1]=h*_+c*T+d*M,s[4]=h*v+c*L+d*S,s[7]=h*m+c*y+d*f,s[2]=u*_+p*T+g*M,s[5]=u*v+p*L+g*S,s[8]=u*m+p*y+g*f,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],n=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*n*c-i*o*h-r*s*c+r*o*l+a*s*h-a*n*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],n=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*n-o*h,u=o*l-c*s,p=h*s-n*l,g=i*d+r*u+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(a*h-c*r)*_,t[2]=(o*r-a*n)*_,t[3]=u*_,t[4]=(c*i-a*l)*_,t[5]=(a*s-o*i)*_,t[6]=p*_,t[7]=(r*l-h*i)*_,t[8]=(n*i-r*s)*_,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,s,n,o){let l=Math.cos(s),h=Math.sin(s);return this.set(r*l,r*h,-r*(l*n+h*o)+n+t,-a*h,a*l,-a*(-h*n+l*o)+o+i,0,0,1),this}scale(t,i){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ho.makeScale(t,i)),this}rotate(t){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ho.makeRotation(-t)),this}translate(t,i){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ho.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ea.prototype.isMatrix3=!0,Ea),ho=new Je,Gh=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){let e={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(a,s,n){return this.enabled===!1||s===n||!s||!n||(this.spaces[s].transfer===ft&&(a.r=ar(a.r),a.g=ar(a.g),a.b=ar(a.b)),this.spaces[s].primaries!==this.spaces[n].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===ft&&(a.r=Ta(a.r),a.g=Ta(a.g),a.b=Ta(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Sr?In:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,n){return a.copy(this.spaces[n].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Dn]:{primaries:t,whitePoint:r,transfer:In,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:t,whitePoint:r,transfer:ft,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),e}var rt=wp();function ar(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ta(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var sa,bp=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{sa===void 0&&(sa=On("canvas")),sa.width=e.width,sa.height=e.height;let r=sa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=sa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=On("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=ar(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ar(t[i]/255)*255):t[i]=ar(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ep=0,Ol=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Oa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,n=r.length;s<n;s++)r[s].isDataTexture?a.push(co(r[s].image)):a.push(co(r[s]))}else a=co(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function co(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?bp.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var Ap=0,uo=new j,oi=class Rn extends Yr{constructor(t=Rn.DEFAULT_IMAGE,i=Rn.DEFAULT_MAPPING,r=ir,a=ir,s=si,n=Tr,o=Gi,l=Ti,h=Rn.DEFAULT_ANISOTROPY,c=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Oa(),this.name="",this.source=new Ol(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=s,this.minFilter=n,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uo).x}get height(){return this.source.getSize(uo).y}get depth(){return this.source.getSize(uo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){He(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){He(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case ir:t.x=t.x<0?0:1;break;case Vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case ir:t.y=t.y<0?0:1;break;case Vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=Qc;oi.DEFAULT_ANISOTROPY=1;var Aa,xt=(Aa=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,s=this.w,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a+n[12]*s,this.y=n[1]*i+n[5]*r+n[9]*a+n[13]*s,this.z=n[2]*i+n[6]*r+n[10]*a+n[14]*s,this.w=n[3]*i+n[7]*r+n[11]*a+n[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let i=$e(t.w,-1,1);this.w=2*Math.acos(i);let r=Math.sqrt(1-i*i);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let i,r,a,s,n=t.elements,o=n[0],l=n[4],h=n[8],c=n[1],d=n[5],u=n[9],p=n[2],g=n[6],_=n[10];if(Math.abs(l-c)<.01&&Math.abs(h-p)<.01&&Math.abs(u-g)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+p)<.1&&Math.abs(u+g)<.1&&Math.abs(o+d+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let m=(o+1)/2,T=(d+1)/2,L=(_+1)/2,y=(l+c)/4,M=(h+p)/4,S=(u+g)/4;return m>T&&m>L?m<.01?(r=0,a=.707106781,s=.707106781):(r=Math.sqrt(m),a=y/r,s=M/r):T>L?T<.01?(r=.707106781,a=0,s=.707106781):(a=Math.sqrt(T),r=y/a,s=S/a):L<.01?(r=.707106781,a=.707106781,s=0):(s=Math.sqrt(L),r=M/s,a=S/s),this.set(r,a,s,i),this}let v=Math.sqrt((g-u)*(g-u)+(h-p)*(h-p)+(c-l)*(c-l));return Math.abs(v)<.001&&(v=1),this.x=(g-u)/v,this.y=(h-p)/v,this.z=(c-l)/v,this.w=Math.acos((o+d+_-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=$e(this.x,t.x,i.x),this.y=$e(this.y,t.y,i.y),this.z=$e(this.z,t.z,i.z),this.w=$e(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=$e(this.x,t,i),this.y=$e(this.y,t,i),this.z=$e(this.z,t,i),this.w=$e(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar($e(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Aa.prototype.isVector4=!0,Aa),Rp=class extends Yr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new oi({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++){let n=this.textures[a],o=n.images?n.images[0]:n.image;o.width=e,o.height=t,o.depth=i,n.isData3DTexture!==!0&&(n.isArrayTexture=o.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ol(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends Rp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},hu=class extends oi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Cp=class extends oi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Vr,ht=(Vr=class{constructor(t,i,r,a,s,n,o,l,h,c,d,u,p,g,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,n,o,l,h,c,d,u,p,g,_,v)}set(t,i,r,a,s,n,o,l,h,c,d,u,p,g,_,v){let m=this.elements;return m[0]=t,m[4]=i,m[8]=r,m[12]=a,m[1]=s,m[5]=n,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=_,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vr().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/na.setFromMatrixColumn(t,0).length(),s=1/na.setFromMatrixColumn(t,1).length(),n=1/na.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*s,i[5]=r[5]*s,i[6]=r[6]*s,i[7]=0,i[8]=r[8]*n,i[9]=r[9]*n,i[10]=r[10]*n,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,s=t.z,n=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=n*c,p=n*d,g=o*c,_=o*d;i[0]=l*c,i[4]=-l*d,i[8]=h,i[1]=p+g*h,i[5]=u-_*h,i[9]=-o*l,i[2]=_-u*h,i[6]=g+p*h,i[10]=n*l}else if(t.order==="YXZ"){let u=l*c,p=l*d,g=h*c,_=h*d;i[0]=u+_*o,i[4]=g*o-p,i[8]=n*h,i[1]=n*d,i[5]=n*c,i[9]=-o,i[2]=p*o-g,i[6]=_+u*o,i[10]=n*l}else if(t.order==="ZXY"){let u=l*c,p=l*d,g=h*c,_=h*d;i[0]=u-_*o,i[4]=-n*d,i[8]=g+p*o,i[1]=p+g*o,i[5]=n*c,i[9]=_-u*o,i[2]=-n*h,i[6]=o,i[10]=n*l}else if(t.order==="ZYX"){let u=n*c,p=n*d,g=o*c,_=o*d;i[0]=l*c,i[4]=g*h-p,i[8]=u*h+_,i[1]=l*d,i[5]=_*h+u,i[9]=p*h-g,i[2]=-h,i[6]=o*l,i[10]=n*l}else if(t.order==="YZX"){let u=n*l,p=n*h,g=o*l,_=o*h;i[0]=l*c,i[4]=_-u*d,i[8]=g*d+p,i[1]=d,i[5]=n*c,i[9]=-o*c,i[2]=-h*c,i[6]=p*d+g,i[10]=u-_*d}else if(t.order==="XZY"){let u=n*l,p=n*h,g=o*l,_=o*h;i[0]=l*c,i[4]=-d,i[8]=h*c,i[1]=u*d+_,i[5]=n*c,i[9]=p*d-g,i[2]=g*d-p,i[6]=o*c,i[10]=_*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lp,t,Pp)}lookAt(t,i,r){let a=this.elements;return di.subVectors(t,i),di.lengthSq()===0&&(di.z=1),di.normalize(),gr.crossVectors(r,di),gr.lengthSq()===0&&(Math.abs(r.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),gr.crossVectors(r,di)),gr.normalize(),Vs.crossVectors(di,gr),a[0]=gr.x,a[4]=Vs.x,a[8]=di.x,a[1]=gr.y,a[5]=Vs.y,a[9]=di.y,a[2]=gr.z,a[6]=Vs.z,a[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,n=r[0],o=r[4],l=r[8],h=r[12],c=r[1],d=r[5],u=r[9],p=r[13],g=r[2],_=r[6],v=r[10],m=r[14],T=r[3],L=r[7],y=r[11],M=r[15],S=a[0],f=a[4],x=a[8],E=a[12],N=a[1],C=a[5],P=a[9],A=a[13],R=a[2],I=a[6],k=a[10],O=a[14],z=a[3],B=a[7],U=a[11],J=a[15];return s[0]=n*S+o*N+l*R+h*z,s[4]=n*f+o*C+l*I+h*B,s[8]=n*x+o*P+l*k+h*U,s[12]=n*E+o*A+l*O+h*J,s[1]=c*S+d*N+u*R+p*z,s[5]=c*f+d*C+u*I+p*B,s[9]=c*x+d*P+u*k+p*U,s[13]=c*E+d*A+u*O+p*J,s[2]=g*S+_*N+v*R+m*z,s[6]=g*f+_*C+v*I+m*B,s[10]=g*x+_*P+v*k+m*U,s[14]=g*E+_*A+v*O+m*J,s[3]=T*S+L*N+y*R+M*z,s[7]=T*f+L*C+y*I+M*B,s[11]=T*x+L*P+y*k+M*U,s[15]=T*E+L*A+y*O+M*J,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[12],n=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],p=t[14],g=t[3],_=t[7],v=t[11],m=t[15],T=l*p-h*u,L=o*p-h*d,y=o*u-l*d,M=n*p-h*c,S=n*u-l*c,f=n*d-o*c;return i*(_*T-v*L+m*y)-r*(g*T-v*M+m*S)+a*(g*L-_*M+m*f)-s*(g*y-_*S+v*f)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[1],n=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return i*(n*c-o*h)-r*(s*c-o*l)+a*(s*h-n*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],n=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],p=t[11],g=t[12],_=t[13],v=t[14],m=t[15],T=i*o-r*n,L=i*l-a*n,y=i*h-s*n,M=r*l-a*o,S=r*h-s*o,f=a*h-s*l,x=c*_-d*g,E=c*v-u*g,N=c*m-p*g,C=d*v-u*_,P=d*m-p*_,A=u*m-p*v,R=T*A-L*P+y*C+M*N-S*E+f*x;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=(o*A-l*P+h*C)*I,t[1]=(a*P-r*A-s*C)*I,t[2]=(_*f-v*S+m*M)*I,t[3]=(u*S-d*f-p*M)*I,t[4]=(l*N-n*A-h*E)*I,t[5]=(i*A-a*N+s*E)*I,t[6]=(v*y-g*f-m*L)*I,t[7]=(c*f-u*y+p*L)*I,t[8]=(n*P-o*N+h*x)*I,t[9]=(r*N-i*P-s*x)*I,t[10]=(g*S-_*y+m*T)*I,t[11]=(d*y-c*S-p*T)*I,t[12]=(o*E-n*C-l*x)*I,t[13]=(i*C-r*E+a*x)*I,t[14]=(_*L-g*M-v*T)*I,t[15]=(c*M-d*L+u*T)*I,this}scale(t){let i=this.elements,r=t.x,a=t.y,s=t.z;return i[0]*=r,i[4]*=a,i[8]*=s,i[1]*=r,i[5]*=a,i[9]*=s,i[2]*=r,i[6]*=a,i[10]*=s,i[3]*=r,i[7]*=a,i[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),s=1-r,n=t.x,o=t.y,l=t.z,h=s*n,c=s*o;return this.set(h*n+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*n,0,h*l-a*o,c*l+a*n,s*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,s,n){return this.set(1,r,s,0,t,1,n,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,s=i._x,n=i._y,o=i._z,l=i._w,h=s+s,c=n+n,d=o+o,u=s*h,p=s*c,g=s*d,_=n*c,v=n*d,m=o*d,T=l*h,L=l*c,y=l*d,M=r.x,S=r.y,f=r.z;return a[0]=(1-(_+m))*M,a[1]=(p+y)*M,a[2]=(g-L)*M,a[3]=0,a[4]=(p-y)*S,a[5]=(1-(u+m))*S,a[6]=(v+T)*S,a[7]=0,a[8]=(g+L)*f,a[9]=(v-T)*f,a[10]=(1-(u+_))*f,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let s=this.determinantAffine();if(s===0)return r.set(1,1,1),i.identity(),this;let n=na.set(a[0],a[1],a[2]).length(),o=na.set(a[4],a[5],a[6]).length(),l=na.set(a[8],a[9],a[10]).length();s<0&&(n=-n),bi.copy(this);let h=1/n,c=1/o,d=1/l;return bi.elements[0]*=h,bi.elements[1]*=h,bi.elements[2]*=h,bi.elements[4]*=c,bi.elements[5]*=c,bi.elements[6]*=c,bi.elements[8]*=d,bi.elements[9]*=d,bi.elements[10]*=d,i.setFromRotationMatrix(bi),r.x=n,r.y=o,r.z=l,this}makePerspective(t,i,r,a,s,n,o=Ci,l=!1){let h=this.elements,c=2*s/(i-t),d=2*s/(r-a),u=(i+t)/(i-t),p=(r+a)/(r-a),g,_;if(l)g=s/(n-s),_=n*s/(n-s);else if(o===Ci)g=-(n+s)/(n-s),_=-2*n*s/(n-s);else if(o===Un)g=-n/(n-s),_=-n*s/(n-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,s,n,o=Ci,l=!1){let h=this.elements,c=2/(i-t),d=2/(r-a),u=-(i+t)/(i-t),p=-(r+a)/(r-a),g,_;if(l)g=1/(n-s),_=n/(n-s);else if(o===Ci)g=-2/(n-s),_=-(n+s)/(n-s);else if(o===Un)g=-1/(n-s),_=-s/(n-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Vr.prototype.isMatrix4=!0,Vr),na=new j,bi=new ht,Lp=new j(0,0,0),Pp=new j(1,1,1),gr=new j,Vs=new j,di=new j,Vh=new ht,Wh=new or,Na=class cu{constructor(t=0,i=0,r=0,a=cu.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,s=a[0],n=a[4],o=a[8],l=a[1],h=a[5],c=a[9],d=a[2],u=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-n,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-n,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-n,h));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Na.DEFAULT_ORDER="XYZ";var Fl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Np=0,Xh=new j,oa=new or,Ki=new ht,Ws=new j,Ya=new j,Dp=new j,Ip=new or,jh=new j(1,0,0),qh=new j(0,1,0),Yh=new j(0,0,1),Jh={type:"added"},Up={type:"removed"},la={type:"childadded",child:null},po={type:"childremoved",child:null},fo=!0,mo=!0,Jr=class uu extends Yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=uu.DEFAULT_UP.clone();let t=new j,i=new Na,r=new or,a=new j(1,1,1);function s(){r.setFromEuler(i,!1)}function n(){i.setFromQuaternion(r,void 0,!1)}i._onChange(s),r._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ht},normalMatrix:{value:new Je}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=fo,this.matrixWorldAutoUpdate=mo,this.matrixWorldNeedsUpdate=!1,this.layers=new Fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return oa.setFromAxisAngle(t,i),this.quaternion.multiply(oa),this}rotateOnWorldAxis(t,i){return oa.setFromAxisAngle(t,i),this.quaternion.premultiply(oa),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,i){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Ws.copy(t):Ws.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Ya,Ws,this.up):Ki.lookAt(Ws,Ya,this.up),this.quaternion.setFromRotationMatrix(Ki),a&&(Ki.extractRotation(a.matrixWorld),oa.setFromRotationMatrix(Ki),this.quaternion.premultiply(oa.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jh),la.child=t,this.dispatchEvent(la),la.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Up),po.child=t,this.dispatchEvent(po),po.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jh),la.child=t,this.dispatchEvent(la),la.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let s=this.children[r].getObjectByProperty(t,i);if(s!==void 0)return s}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let s=0,n=a.length;s<n;s++)a[s].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,t,Dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,Ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,s=this.matrix.elements;s[12]+=i-s[0]*i-s[4]*r-s[8]*a,s[13]+=r-s[1]*i-s[5]*r-s[9]*a,s[14]+=a-s[2]*i-s[6]*r-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let s=this.children;for(let n=0,o=s.length;n<o;n++)s[n].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(s(t.animations,l))}}if(i){let o=n(t.geometries),l=n(t.materials),h=n(t.textures),c=n(t.images),d=n(t.shapes),u=n(t.skeletons),p=n(t.animations),g=n(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),p.length>0&&(r.animations=p),g.length>0&&(r.nodes=g)}return r.object=a,r;function n(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mo=t}};Jr.DEFAULT_UP=new j(0,1,0);var De=class extends Jr{constructor(){super(),this.isGroup=!0,this.type="Group"}},Op={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,n=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let g of e.hand.values()){let _=t.getJointPose(g,i),v=this._getHandJoint(l,g);_!==null&&(v.matrix.fromArray(_.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=_.radius),v.visible=_!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));n!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(n.matrix.fromArray(r.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,r.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(r.linearVelocity)):n.hasLinearVelocity=!1,r.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(r.angularVelocity)):n.hasAngularVelocity=!1,this.dispatchEvent(Op)))}return n!==null&&(n.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new De;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Br={h:0,s:0,l:0};function vo(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=rt.workingColorSpace){if(e=Sp(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=vo(s,a,e+1/3),this.g=vo(s,a,e),this.b=vo(s,a,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t=jt){function i(a){a!==void 0&&parseFloat(a)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],n=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=du[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return rt.workingToColorSpace(Xt.copy(this),e),Math.round($e(Xt.r*255,0,255))*65536+Math.round($e(Xt.g*255,0,255))*256+Math.round($e(Xt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Xt.copy(this),t);let i=Xt.r,r=Xt.g,a=Xt.b,s=Math.max(i,r,a),n=Math.min(i,r,a),o,l,h=(n+s)/2;if(n===s)o=0,l=0;else{let c=s-n;switch(l=h<=.5?c/(s+n):c/(2-s-n),s){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=jt){rt.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,i=Xt.g,r=Xt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(Br),Ei.s===0&&(Ei.h=Br.h),Br.s===0&&(Br.h=Ei.h);let i=oo(Ei.h,Br.h,t),r=oo(Ei.s,Br.s,t),a=oo(Ei.l,Br.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new We;We.NAMES=du;var Hn=class extends Jr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Na,this.environmentIntensity=1,this.environmentRotation=new Na,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=new j,Zi=new j,_o=new j,Qi=new j,ha=new j,ca=new j,Kh=new j,xo=new j,Mo=new j,So=new j,yo=new xt,To=new xt,wo=new xt,Zh=class Ma{constructor(t=new j,i=new j,r=new j){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Ai.subVectors(t,i),a.cross(Ai);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,i,r,a,s){Ai.subVectors(a,i),Zi.subVectors(r,i),_o.subVectors(t,i);let n=Ai.dot(Ai),o=Ai.dot(Zi),l=Ai.dot(_o),h=Zi.dot(Zi),c=Zi.dot(_o),d=n*h-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(h*l-o*c)*u,g=(n*c-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,i,r,a,s,n,o,l){return this.getBarycoord(t,i,r,a,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(n,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(t,i,r,a,s,n){return yo.setScalar(0),To.setScalar(0),wo.setScalar(0),yo.fromBufferAttribute(t,i),To.fromBufferAttribute(t,r),wo.fromBufferAttribute(t,a),n.setScalar(0),n.addScaledVector(yo,s.x),n.addScaledVector(To,s.y),n.addScaledVector(wo,s.z),n}static isFrontFacing(t,i,r,a){return Ai.subVectors(r,i),Zi.subVectors(t,i),Ai.cross(Zi).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Ai.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ma.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Ma.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,s){return Ma.getInterpolation(t,this.a,this.b,this.c,i,r,a,s)}containsPoint(t){return Ma.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ma.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,s=this.c,n,o;ha.subVectors(a,r),ca.subVectors(s,r),xo.subVectors(t,r);let l=ha.dot(xo),h=ca.dot(xo);if(l<=0&&h<=0)return i.copy(r);Mo.subVectors(t,a);let c=ha.dot(Mo),d=ca.dot(Mo);if(c>=0&&d<=c)return i.copy(a);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return n=l/(l-c),i.copy(r).addScaledVector(ha,n);So.subVectors(t,s);let p=ha.dot(So),g=ca.dot(So);if(g>=0&&p<=g)return i.copy(s);let _=p*h-l*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),i.copy(r).addScaledVector(ca,o);let v=c*g-p*d;if(v<=0&&d-c>=0&&p-g>=0)return Kh.subVectors(s,a),o=(d-c)/(d-c+(p-g)),i.copy(a).addScaledVector(Kh,o);let m=1/(v+_+u);return n=_*m,o=u*m,i.copy(r).addScaledVector(ha,n).addScaledVector(ca,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lr=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,n=a.count;s<n;s++)e.isMesh===!0?e.getVertexPosition(s,Ri):Ri.fromBufferAttribute(a,s),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xs.copy(i.boundingBox)),Xs.applyMatrix4(e.matrixWorld),this.union(Xs)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ja),js.subVectors(this.max,Ja),ua.subVectors(e.a,Ja),da.subVectors(e.b,Ja),pa.subVectors(e.c,Ja),!bo(Fp,ua,da,pa,js)))return!1;vr.subVectors(da,ua),_r.subVectors(pa,da),zr.subVectors(ua,pa);let t=[0,-vr.z,vr.y,0,-_r.z,_r.y,0,-zr.z,zr.y,vr.z,0,-vr.x,_r.z,0,-_r.x,zr.z,0,-zr.x,-vr.y,vr.x,0,-_r.y,_r.x,0,-zr.y,zr.x,0];return bo(t,ua,da,pa,js)?(qs.crossVectors(vr,_r),t=[qs.x,qs.y,qs.z],bo(t,ua,da,pa,js)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new j,new j,new j,new j,new j,new j,new j,new j],Ri=new j,Xs=new lr,ua=new j,da=new j,pa=new j,vr=new j,_r=new j,zr=new j,Ja=new j,js=new j,qs=new j,kr=new j,Fp=[1,0,0,0,1,0,0,0,1];function bo(e,t,i,r,a){for(let s=0,n=e.length-3;s<=n;s+=3){kr.fromArray(e,s);let o=a.x*Math.abs(kr.x)+a.y*Math.abs(kr.y)+a.z*Math.abs(kr.z),l=t.dot(kr),h=i.dot(kr),c=r.dot(kr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Nt=new j,Ys=new pe,Bp=0,sr=class extends Yr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fp,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?Ul(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ys.fromBufferAttribute(this,t),Ys.applyMatrix3(e),this.setXY(t,Ys.x,Ys.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tp(e,this.array)}},pu=class extends sr{constructor(e,t,i){super(new Uint16Array(e),t,i)}},fu=class extends sr{constructor(e,t,i){super(new Uint32Array(e),t,i)}},St=class extends sr{constructor(e,t,i){super(new Float32Array(e),t,i)}},zp=new lr,Ka=new j,Eo=new j,hr=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):zp.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ka.subVectors(e,this.center);let t=Ka.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ka,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ka.copy(e.center).add(Eo)),this.expandByPoint(Ka.copy(e.center).sub(Eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kp=0,Mi=new ht,Ao=new Jr,fa=new j,pi=new lr,Za=new lr,Fi=new j,Js=new j,Ks=new j,Pi=class mu extends Yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mp(t)?fu:pu)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let s=new Je().getNormalMatrix(t);r.applyNormalMatrix(s),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,i,r){return Mi.makeTranslation(t,i,r),this.applyMatrix4(Mi),this}scale(t,i,r){return Mi.makeScale(t,i,r),this.applyMatrix4(Mi),this}lookAt(t){return Ao.lookAt(t),Ao.updateMatrix(),this.applyMatrix4(Ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fa).negate(),this.translate(fa.x,fa.y,fa.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,s=t.length;a<s;a++){let n=t[a];r.push(n.x,n.y,n.z||0)}this.setAttribute("position",new St(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let s=t[a];i.setXYZ(a,s.x,s.y,s.z||0)}t.length>i.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let s=i[r];pi.setFromBufferAttribute(s),this.morphTargetsRelative?(Js.addVectors(this.boundingBox.min,pi.min),Ks.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Js),this.boundingBox.expandByPoint(Ks)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let r=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),i)for(let s=0,n=i.length;s<n;s++){let o=i[s];Za.setFromBufferAttribute(o),this.morphTargetsRelative?(Js.addVectors(pi.min,Za.min),Ks.addVectors(pi.max,Za.max),pi.expandByPoint(Js),pi.expandByPoint(Ks)):(pi.expandByPoint(Za.min),pi.expandByPoint(Za.max))}pi.getCenter(r);let a=0;for(let s=0,n=t.count;s<n;s++)Fi.fromBufferAttribute(t,s),a=Math.max(a,r.distanceToSquared(Fi));if(i)for(let s=0,n=i.length;s<n;s++){let o=i[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Fi.fromBufferAttribute(o,h),l&&(fa.fromBufferAttribute(t,h),Fi.add(fa)),a=Math.max(a,r.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,s=i.uv,n=this.getAttribute("tangent");(n===void 0||n.count!==r.count)&&(n=new sr(new Float32Array(4*r.count),4),this.setAttribute("tangent",n));let o=[],l=[],h=new Uint8Array(r.count);for(let E=0;E<r.count;E++)o[E]=new j,l[E]=new j;let c=new j,d=new j,u=new j,p=new pe,g=new pe,_=new pe,v=new j,m=new j;function T(E,N,C){h[E]=h[N]=h[C]=1,c.fromBufferAttribute(r,E),d.fromBufferAttribute(r,N),u.fromBufferAttribute(r,C),p.fromBufferAttribute(s,E),g.fromBufferAttribute(s,N),_.fromBufferAttribute(s,C),d.sub(c),u.sub(c),g.sub(p),_.sub(p);let P=1/(g.x*_.y-_.x*g.y);isFinite(P)&&(v.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(P),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(P),o[E].add(v),o[N].add(v),o[C].add(v),l[E].add(m),l[N].add(m),l[C].add(m))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let E=0,N=L.length;E<N;++E){let C=L[E],P=C.start,A=C.count;for(let R=P,I=Math.min(t.count,P+A);R<I;R+=3)T(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new j,M=new j,S=new j,f=new j;function x(E){S.fromBufferAttribute(a,E),f.copy(S);let N=o[E];y.copy(N),y.sub(S.multiplyScalar(S.dot(N))).normalize(),y.lengthSq()===0&&(Math.abs(f.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(f,y).normalize()),M.crossVectors(f,N);let C=M.dot(l[E])<0?-1:1;n.setXYZW(E,y.x,y.y,y.z,C)}for(let E=0,N=r.count;E<N;++E)h[E]&&x(E);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new sr(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,p=r.count;u<p;u++)r.setXYZ(u,0,0,0);let a=new j,s=new j,n=new j,o=new j,l=new j,h=new j,c=new j,d=new j;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),_=t.getX(u+1),v=t.getX(u+2);a.fromBufferAttribute(i,g),s.fromBufferAttribute(i,_),n.fromBufferAttribute(i,v),c.subVectors(n,s),d.subVectors(a,s),c.cross(d),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,_),h.fromBufferAttribute(r,v),o.add(c),l.add(c),h.add(c),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(v,h.x,h.y,h.z)}else for(let u=0,p=i.count;u<p;u+=3)a.fromBufferAttribute(i,u+0),s.fromBufferAttribute(i,u+1),n.fromBufferAttribute(i,u+2),c.subVectors(n,s),d.subVectors(a,s),c.cross(d),r.setXYZ(u+0,c.x,c.y,c.z),r.setXYZ(u+1,c.x,c.y,c.z),r.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Fi.fromBufferAttribute(t,i),Fi.normalize(),t.setXYZ(i,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),p=0,g=0;for(let _=0,v=l.length;_<v;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*c;for(let m=0;m<c;m++)u[g++]=h[p++]}return new sr(u,c,d)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new mu,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],p=t(u,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let o=0,l=n.length;o<l;o++){let h=n[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let p=h[d];c.push(p.toJSON(t.data))}c.length>0&&(a[l]=c,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(t.data.groups=JSON.parse(JSON.stringify(n)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let s=t.morphAttributes;for(let h in s){let c=[],d=s[h];for(let u=0,p=d.length;u<p;u++)c.push(d[u].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let n=t.groups;for(let h=0,c=n.length;h<c;h++){let d=n[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ro=new j,Gp=new j,Hp=new Je,Mr=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ro.subVectors(i,t).cross(Gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Ro),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Hp.getNormalMatrix(e),r=this.coplanarPoint(Ro).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vp=0,ms=class extends Yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Oa(),this.name="",this.type="Material",this.blending=ss,this.side=Wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Wc,this.blendEquation=xa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let n in a){let o=a[n];delete o.metadata,s.push(o)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Mr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},er=new j,Co=new j,Zs=new j,Qs=new j,gu=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,t),er.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Co.copy(e).add(t).multiplyScalar(.5),Zs.copy(t).sub(e).normalize(),Qs.copy(this.origin).sub(Co);let a=e.distanceTo(t)*.5,s=-this.direction.dot(Zs),n=Qs.dot(this.direction),o=-Qs.dot(Zs),l=Qs.lengthSq(),h=Math.abs(1-s*s),c,d,u,p;if(h>0)if(c=s*o-n,d=s*n-o,p=a*h,c>=0)if(d>=-p)if(d<=p){let g=1/h;c*=g,d*=g,u=c*(c+s*d+2*n)+d*(s*c+d+2*o)+l}else d=a,c=Math.max(0,-(s*d+n)),u=-c*c+d*(d+2*o)+l;else d=-a,c=Math.max(0,-(s*d+n)),u=-c*c+d*(d+2*o)+l;else d<=-p?(c=Math.max(0,-(-s*a+n)),d=c>0?-a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l):d<=p?(c=0,d=Math.min(Math.max(-a,-o),a),u=d*(d+2*o)+l):(c=Math.max(0,-(s*a+n)),d=c>0?a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l);else d=s>0?-a:a,c=Math.max(0,-(s*d+n)),u=-c*c+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Co).addScaledVector(Zs,d),u}intersectSphere(e,t){if(e.radius<0)return null;er.subVectors(e.center,this.origin);let i=er.dot(this.direction),r=er.dot(er)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),n=i-s,o=i+s;return o<0?null:n<0?this.at(o,t):this.at(n,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,n,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),c>=0?(n=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c):(n=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c),i>o||n>r)||((n>i||i!==i)&&(i=n),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,n=this.direction,o=n.x,l=n.y,h=n.z,c=e.x-s.x,d=e.y-s.y,u=e.z-s.z,p=t.x-s.x,g=t.y-s.y,_=t.z-s.z,v=i.x-s.x,m=i.y-s.y,T=i.z-s.z,L=Math.abs(o),y=Math.abs(l),M=Math.abs(h),S,f,x,E,N,C,P,A,R,I,k,O;if(L>=y&&L>=M?(x=o,C=c,R=p,O=v,o>=0?(S=l,f=h,E=d,N=u,P=g,A=_,I=m,k=T):(S=h,f=l,E=u,N=d,P=_,A=g,I=T,k=m)):y>=M?(x=l,C=d,R=g,O=m,l>=0?(S=h,f=o,E=u,N=c,P=_,A=p,I=T,k=v):(S=o,f=h,E=c,N=u,P=p,A=_,I=v,k=T)):(x=h,C=u,R=_,O=T,h>=0?(S=o,f=l,E=c,N=d,P=p,A=g,I=v,k=m):(S=l,f=o,E=d,N=c,P=g,A=p,I=m,k=v)),x===0)return null;let z=S/x,B=f/x,U=1/x,J=E-z*C,G=N-B*C,H=P-z*R,Y=A-B*R,q=I-z*O,te=k-B*O,ie=q*Y-te*H,ee=J*te-G*q,Re=H*G-Y*J;if(r){if(ie<0||ee<0||Re<0)return null}else if((ie<0||ee<0||Re<0)&&(ie>0||ee>0||Re>0))return null;let Be=ie+ee+Re;if(Be===0)return null;let ge=U*(ie*C+ee*R+Re*O);return(Be>0?ge<0:ge>0)?null:this.at(ge/Be,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class extends ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Na,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qh=new ht,Gr=new gu,$s=new hr,$h=new j,en=new j,tn=new j,rn=new j,ec=new j,tc=new j,ic=new j,an=new pe,sn=new pe,nn=new pe,Lo=new xt,on=new xt,rc=new j,ln=new j,je=class extends Jr{constructor(e=new Pi,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],s=r.morphAttributes[e],n=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(s&&o){on.setScalar(0);for(let l=0,h=s.length;l<h;l++){let c=o[l];c!==0&&(Lo.fromBufferAttribute(s[l],t),n?on.addScaledVector(Lo,c):on.addScaledVector(Lo.sub(i),c))}i.add(on)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$s.copy(i.boundingSphere),$s.applyMatrix4(a),Gr.copy(e.ray).recast(e.near),!($s.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere($s,$h)===null||Gr.origin.distanceToSquared($h)>(e.far-e.near)**2))&&(Qh.copy(a).invert(),Gr.copy(e.ray).applyMatrix4(Qh),!(i.boundingBox!==null&&Gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,n=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,d=a.groups,u=a.drawRange;if(n!==null)if(Array.isArray(s))for(let p=0,g=d.length;p<g;p++){let _=d[p],v=s[_.materialIndex],m=Math.max(_.start,u.start),T=Math.min(n.count,Math.min(_.start+_.count,u.start+u.count));for(let L=m,y=T;L<y;L+=3){let M=n.getX(L),S=n.getX(L+1),f=n.getX(L+2);r=hn(this,v,e,i,l,h,c,M,S,f),r&&(r.faceIndex=Math.floor(L/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),g=Math.min(n.count,u.start+u.count);for(let _=p,v=g;_<v;_+=3){let m=n.getX(_),T=n.getX(_+1),L=n.getX(_+2);r=hn(this,s,e,i,l,h,c,m,T,L),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(s))for(let p=0,g=d.length;p<g;p++){let _=d[p],v=s[_.materialIndex],m=Math.max(_.start,u.start),T=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let L=m,y=T;L<y;L+=3){let M=L,S=L+1,f=L+2;r=hn(this,v,e,i,l,h,c,M,S,f),r&&(r.faceIndex=Math.floor(L/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let _=p,v=g;_<v;_+=3){let m=_,T=_+1,L=_+2;r=hn(this,s,e,i,l,h,c,m,T,L),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function Wp(e,t,i,r,a,s,n,o){let l;if(t.side===qt?l=r.intersectTriangle(n,s,a,!0,o):l=r.intersectTriangle(a,s,n,t.side===Wr,o),l===null)return null;ln.copy(o),ln.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(ln);return h<i.near||h>i.far?null:{distance:h,point:ln.clone(),object:e}}function hn(e,t,i,r,a,s,n,o,l,h){e.getVertexAttribute("position",o,en),e.getVertexAttribute("position",l,tn),e.getVertexAttribute("position",h,rn);let c=Wp(e,t,i,r,en,tn,rn,rc);if(c){let d=new j;Zh.getBarycoord(rc,en,tn,rn,d),a&&(e.getVertexAttribute("uv",o,an),e.getVertexAttribute("uv",l,sn),e.getVertexAttribute("uv",h,nn),c.uv=new pe().addScaledVector(an,d.x).addScaledVector(sn,d.y).addScaledVector(nn,d.z)),s&&(e.getVertexAttribute("uv1",o,an),e.getVertexAttribute("uv1",l,sn),e.getVertexAttribute("uv1",h,nn),c.uv1=new pe().addScaledVector(an,d.x).addScaledVector(sn,d.y).addScaledVector(nn,d.z)),n&&(e.getVertexAttribute("normal",o,ec),e.getVertexAttribute("normal",l,tc),e.getVertexAttribute("normal",h,ic),c.normal=new j().addScaledVector(ec,d.x).addScaledVector(tc,d.y).addScaledVector(ic,d.z),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new j,materialIndex:0};Zh.getNormal(en,tn,rn,u.normal),c.face=u,c.barycoord=d}return c}var Fa=class extends oi{constructor(e=null,t=1,i=1,r,a,s,n,o,l=Ct,h=Ct,c,d){super(null,s,n,o,l,h,r,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ac=class extends sr{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ma=new ht,sc=new ht,cn=[],nc=new lr,Xp=new ht,Qa=new je,$a=new hr,Kr=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ac(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Xp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new lr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ma),nc.copy(e.boundingBox).applyMatrix4(ma),this.boundingBox.union(nc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ma),$a.copy(e.boundingSphere).applyMatrix4(ma),this.boundingSphere.union($a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let n=0;n<i.length;n++)i[n]=r[s+n]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Qa.geometry=this.geometry,Qa.material=this.material,Qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(i),e.ray.intersectsSphere($a)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ma),sc.multiplyMatrices(i,ma),Qa.matrixWorld=sc,Qa.raycast(e,cn);for(let s=0,n=cn.length;s<n;s++){let o=cn[s];o.instanceId=a,o.object=this,t.push(o)}cn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fa(new Float32Array(r*this.count),r,this.count,fs,ai));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let n=this.geometry.morphTargetsRelative?1:1-s,o=r*e;return a[o]=n,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hr=new hr,jp=new pe(.5,.5),un=new j,Fn=class{constructor(e=new Mr,t=new Mr,i=new Mr,r=new Mr,a=new Mr,s=new Mr){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let n=this.planes;return n[0].copy(e),n[1].copy(t),n[2].copy(i),n[3].copy(r),n[4].copy(a),n[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci,i=!1){let r=this.planes,a=e.elements,s=a[0],n=a[1],o=a[2],l=a[3],h=a[4],c=a[5],d=a[6],u=a[7],p=a[8],g=a[9],_=a[10],v=a[11],m=a[12],T=a[13],L=a[14],y=a[15];if(r[0].setComponents(l-s,u-h,v-p,y-m).normalize(),r[1].setComponents(l+s,u+h,v+p,y+m).normalize(),r[2].setComponents(l+n,u+c,v+g,y+T).normalize(),r[3].setComponents(l-n,u-c,v-g,y-T).normalize(),i)r[4].setComponents(o,d,_,L).normalize(),r[5].setComponents(l-o,u-d,v-_,y-L).normalize();else if(r[4].setComponents(l-o,u-d,v-_,y-L).normalize(),t===Ci)r[5].setComponents(l+o,u+d,v+_,y+L).normalize();else if(t===Un)r[5].setComponents(o,d,_,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){Hr.center.set(0,0,0);let t=jp.distanceTo(e.center);return Hr.radius=.7071067811865476+t,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(un.x=r.normal.x>0?e.max.x:e.min.x,un.y=r.normal.y>0?e.max.y:e.min.y,un.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(un)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oc=new ht,qp=class vu{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let s=i[a];oc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),r[a]===void 0&&(r[a]=new Fn),r[a].setFromProjectionMatrix(oc,s.coordinateSystem,s.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Fn),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new vu().copy(this)}},_u=class extends oi{constructor(e=[],t=yr,i,r,a,s,n,o,l,h){super(e,t,i,r,a,s,n,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ba=class extends oi{constructor(e,t,i,r,a,s,n,o,l){super(e,t,i,r,a,s,n,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Da=class extends oi{constructor(e,t,i=Vi,r,a,s,n=Ct,o=Ct,l,h=nr,c=1){if(h!==nr&&h!==tr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,r,a,s,n,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ol(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xu=class extends Da{constructor(e,t=Vi,i=yr,r,a,s=Ct,n=Ct,o,l=nr){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,s,n,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Mu=class extends oi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yt=class Su extends Pi{constructor(t=1,i=1,r=1,a=1,s=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:s,depthSegments:n};let o=this;a=Math.floor(a),s=Math.floor(s),n=Math.floor(n);let l=[],h=[],c=[],d=[],u=0,p=0;g("z","y","x",-1,-1,r,i,t,n,s,0),g("z","y","x",1,-1,r,i,-t,n,s,1),g("x","z","y",1,1,t,r,i,a,n,2),g("x","z","y",1,-1,t,r,-i,a,n,3),g("x","y","z",1,-1,t,i,r,a,s,4),g("x","y","z",-1,-1,t,i,-r,a,s,5),this.setIndex(l),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(d,2));function g(_,v,m,T,L,y,M,S,f,x,E){let N=y/f,C=M/x,P=y/2,A=M/2,R=S/2,I=f+1,k=x+1,O=0,z=0,B=new j;for(let U=0;U<k;U++){let J=U*C-A;for(let G=0;G<I;G++){let H=G*N-P;B[_]=H*T,B[v]=J*L,B[m]=R,h.push(B.x,B.y,B.z),B[_]=0,B[v]=0,B[m]=S>0?1:-1,c.push(B.x,B.y,B.z),d.push(G/f),d.push(1-U/x),O+=1}}for(let U=0;U<x;U++)for(let J=0;J<f;J++){let G=u+J+I*U,H=u+J+I*(U+1),Y=u+(J+1)+I*(U+1),q=u+(J+1)+I*U;l.push(G,H,q),l.push(H,Y,q),z+=6}o.addGroup(p,z,E),p+=z,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Su(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gs=class yu extends Pi{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let s=[],n=[],o=[],l=[],h=new j,c=new pe;n.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=i;d++,u+=3){let p=r+d/i*a;h.x=t*Math.cos(p),h.y=t*Math.sin(p),n.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(n[u]/t+1)/2,c.y=(n[u+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=i;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new St(n,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yu(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;t?s=t:s=e*i[a-1];let n=0,o=a-1,l;for(;n<=o;)if(r=Math.floor(n+(o-n)/2),l=i[r]-s,l<0)n=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===s)return r/(a-1);let h=i[r],c=i[r+1]-h,d=(s-h)/c;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),s=this.getPoint(r),n=t||(a.isVector2?new pe:new j);return n.copy(s).sub(a).normalize(),n}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new j,r=[],a=[],s=[],n=new j,o=new ht;for(let u=0;u<=e;u++){let p=u/e;r[u]=this.getTangentAt(p,new j)}a[0]=new j,s[0]=new j;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),d<=l&&i.set(0,0,1),n.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],n),s[0].crossVectors(r[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),s[u]=s[u-1].clone(),n.crossVectors(r[u-1],r[u]),n.length()>Number.EPSILON){n.normalize();let p=Math.acos($e(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(o.makeRotationAxis(n,p))}s[u].crossVectors(r[u],a[u])}if(t===!0){let u=Math.acos($e(a[0].dot(a[e]),-1,1));u/=e,r[0].dot(n.crossVectors(a[0],a[e]))>0&&(u=-u);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],u*p)),s[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Bl=class extends Xi{constructor(e=0,t=0,i=1,r=1,a=0,s=Math.PI*2,n=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=n,this.aRotation=o}getPoint(e,t=new pe){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let n=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(n),l=this.aY+this.yRadius*Math.sin(n);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*h-u*c+this.aX,l=d*c+u*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yp=class extends Bl{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function zl(){let e=0,t=0,i=0,r=0;function a(s,n,o,l){e=s,t=o,i=-3*s+3*n-2*o-l,r=2*s-2*n+o+l}return{initCatmullRom:function(s,n,o,l,h){a(n,o,h*(o-s),h*(l-n))},initNonuniformCatmullRom:function(s,n,o,l,h,c,d){let u=(n-s)/h-(o-s)/(h+c)+(o-n)/c,p=(o-n)/c-(l-n)/(c+d)+(l-o)/d;u*=c,p*=c,a(n,o,u,p)},calc:function(s){let n=s*s,o=n*s;return e+t*s+i*n+r*o}}}var lc=new j,hc=new j,Po=new zl,No=new zl,Do=new zl,Jp=class extends Xi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new j){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,n=Math.floor(s),o=s-n;this.closed?n+=n>0?0:(Math.floor(Math.abs(n)/a)+1)*a:o===0&&n===a-1&&(n=a-2,o=1);let l,h;this.closed||n>0?l=r[(n-1)%a]:(hc.subVectors(r[0],r[1]).add(r[0]),l=hc);let c=r[n%a],d=r[(n+1)%a];if(this.closed||n+2<a?h=r[(n+2)%a]:(lc.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=lc),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(c),u),g=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(h),u);g<1e-4&&(g=1),p<1e-4&&(p=g),_<1e-4&&(_=g),Po.initNonuniformCatmullRom(l.x,c.x,d.x,h.x,p,g,_),No.initNonuniformCatmullRom(l.y,c.y,d.y,h.y,p,g,_),Do.initNonuniformCatmullRom(l.z,c.z,d.z,h.z,p,g,_)}else this.curveType==="catmullrom"&&(Po.initCatmullRom(l.x,c.x,d.x,h.x,this.tension),No.initCatmullRom(l.y,c.y,d.y,h.y,this.tension),Do.initCatmullRom(l.z,c.z,d.z,h.z,this.tension));return i.set(Po.calc(o),No.calc(o),Do.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new j().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cc(e,t,i,r,a){let s=(r-t)*.5,n=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+s+n)*l+(-3*i+3*r-2*s-n)*o+s*e+i}function Kp(e,t){let i=1-e;return i*i*t}function Zp(e,t){return 2*(1-e)*e*t}function Qp(e,t){return e*e*t}function ns(e,t,i,r){return Kp(e,t)+Zp(e,i)+Qp(e,r)}function $p(e,t){let i=1-e;return i*i*i*t}function ef(e,t){let i=1-e;return 3*i*i*e*t}function tf(e,t){return 3*(1-e)*e*e*t}function rf(e,t){return e*e*e*t}function os(e,t,i,r,a){return $p(e,t)+ef(e,i)+tf(e,r)+rf(e,a)}var Tu=class extends Xi{constructor(e=new pe,t=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new pe){let i=t,r=this.v0,a=this.v1,s=this.v2,n=this.v3;return i.set(os(e,r.x,a.x,s.x,n.x),os(e,r.y,a.y,s.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},af=class extends Xi{constructor(e=new j,t=new j,i=new j,r=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new j){let i=t,r=this.v0,a=this.v1,s=this.v2,n=this.v3;return i.set(os(e,r.x,a.x,s.x,n.x),os(e,r.y,a.y,s.y,n.y),os(e,r.z,a.z,s.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wu=class extends Xi{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sf=class extends Xi{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends Xi{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ns(e,r.x,a.x,s.x),ns(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nf=class extends Xi{constructor(e=new j,t=new j,i=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new j){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ns(e,r.x,a.x,s.x),ns(e,r.y,a.y,s.y),ns(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends Xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),n=a-s,o=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],c=r[s>r.length-3?r.length-1:s+2];return i.set(cc(n,o.x,l.x,h.x,c.x),cc(n,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new pe().fromArray(r))}return this}},wl=Object.freeze({__proto__:null,ArcCurve:Yp,CatmullRomCurve3:Jp,CubicBezierCurve:Tu,CubicBezierCurve3:af,EllipseCurve:Bl,LineCurve:wu,LineCurve3:sf,QuadraticBezierCurve:bu,QuadraticBezierCurve3:nf,SplineCurve:Eu}),of=class extends Xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,n=this.curves[a],o=n.getLength(),l=o===0?0:1-s/o;return n.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],n=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(n);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new wl[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Bn=class extends of{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new wu(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new bu(this.currentPoint.clone(),new pe(e,t),new pe(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let n=new Tu(this.currentPoint.clone(),new pe(e,t),new pe(i,r),new pe(a,s));return this.curves.push(n),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Eu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let n=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+n,t+o,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,n,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,n,o),this}absellipse(e,t,i,r,a,s,n,o){let l=new Bl(e,t,i,r,a,s,n,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},kl=class extends Bn{constructor(e){super(e),this.uuid=Oa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Bn().fromJSON(r))}return this}};function lf(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,s=Au(e,0,a,i,!0),n=[];if(!s||s.next===s.prev)return n;let o,l,h;if(r&&(s=pf(e,t,s,i)),e.length>80*i){o=e[0],l=e[1];let c=o,d=l;for(let u=i;u<a;u+=i){let p=e[u],g=e[u+1];p<o&&(o=p),g<l&&(l=g),p>c&&(c=p),g>d&&(d=g)}h=Math.max(c-o,d-l),h=h!==0?32767/h:0}return us(s,n,i,o,l,h,0),n}function Au(e,t,i,r,a){let s;if(a===wf(e,t,i,r)>0)for(let n=t;n<i;n+=r)s=uc(n/r|0,e[n],e[n+1],s);else for(let n=i-r;n>=t;n-=r)s=uc(n/r|0,e[n],e[n+1],s);return s&&Ia(s,s.next)&&(ps(s),s=s.next),s}function qr(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Ia(i,i.next)||Mt(i.prev,i,i.next)===0)){if(ps(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function us(e,t,i,r,a,s,n){if(!e)return;!n&&s&&_f(e,r,a,s);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(s?cf(e,r,a,s):hf(e)){t.push(l.i,e.i,h.i),ps(e),e=h.next,o=h.next;continue}if(e=h,e===o){n?n===1?(e=uf(qr(e),t),us(e,t,i,r,a,s,2)):n===2&&df(e,t,i,r,a,s):us(qr(e),t,i,r,a,s,1);break}}}function hf(e){let t=e.prev,i=e,r=e.next;if(Mt(t,i,r)>=0)return!1;let a=t.x,s=i.x,n=r.x,o=t.y,l=i.y,h=r.y,c=Math.min(a,s,n),d=Math.min(o,l,h),u=Math.max(a,s,n),p=Math.max(o,l,h),g=r.next;for(;g!==t;){if(g.x>=c&&g.x<=u&&g.y>=d&&g.y<=p&&rs(a,o,s,l,n,h,g.x,g.y)&&Mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cf(e,t,i,r){let a=e.prev,s=e,n=e.next;if(Mt(a,s,n)>=0)return!1;let o=a.x,l=s.x,h=n.x,c=a.y,d=s.y,u=n.y,p=Math.min(o,l,h),g=Math.min(c,d,u),_=Math.max(o,l,h),v=Math.max(c,d,u),m=bl(p,g,t,i,r),T=bl(_,v,t,i,r),L=e.prevZ,y=e.nextZ;for(;L&&L.z>=m&&y&&y.z<=T;){if(L.x>=p&&L.x<=_&&L.y>=g&&L.y<=v&&L!==a&&L!==n&&rs(o,c,l,d,h,u,L.x,L.y)&&Mt(L.prev,L,L.next)>=0||(L=L.prevZ,y.x>=p&&y.x<=_&&y.y>=g&&y.y<=v&&y!==a&&y!==n&&rs(o,c,l,d,h,u,y.x,y.y)&&Mt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;L&&L.z>=m;){if(L.x>=p&&L.x<=_&&L.y>=g&&L.y<=v&&L!==a&&L!==n&&rs(o,c,l,d,h,u,L.x,L.y)&&Mt(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;y&&y.z<=T;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=v&&y!==a&&y!==n&&rs(o,c,l,d,h,u,y.x,y.y)&&Mt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function uf(e,t){let i=e;do{let r=i.prev,a=i.next.next;!Ia(r,a)&&Cu(r,i,i.next,a)&&ds(r,a)&&ds(a,r)&&(t.push(r.i,i.i,a.i),ps(i),ps(i.next),i=e=a),i=i.next}while(i!==e);return qr(i)}function df(e,t,i,r,a,s){let n=e;do{let o=n.next.next;for(;o!==n.prev;){if(n.i!==o.i&&Sf(n,o)){let l=Lu(n,o);n=qr(n,n.next),l=qr(l,l.next),us(n,t,i,r,a,s,0),us(l,t,i,r,a,s,0);return}o=o.next}n=n.next}while(n!==e)}function pf(e,t,i,r){let a=[];for(let s=0,n=t.length;s<n;s++){let o=t[s]*r,l=s<n-1?t[s+1]*r:e.length,h=Au(e,o,l,r,!1);h===h.next&&(h.steiner=!0),a.push(Mf(h))}a.sort(ff);for(let s=0;s<a.length;s++)i=mf(a[s],i);return i}function ff(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function mf(e,t){let i=gf(e,t);if(!i)return t;let r=Lu(i,e);return qr(r,r.next),qr(i,i.next)}function gf(e,t){let i=t,r=e.x,a=e.y,s=-1/0,n;if(Ia(e,i))return i;do{if(Ia(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>s&&(s=d,n=i.x<i.next.x?i:i.next,d===r))return n}i=i.next}while(i!==t);if(!n)return null;let o=n,l=n.x,h=n.y,c=1/0;i=n;do{if(r>=i.x&&i.x>=l&&r!==i.x&&Ru(a<h?r:s,a,l,h,a<h?s:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);ds(i,e)&&(d<c||d===c&&(i.x>n.x||i.x===n.x&&vf(n,i)))&&(n=i,c=d)}i=i.next}while(i!==o);return n}function vf(e,t){return Mt(e.prev,e,t.prev)<0&&Mt(t.next,e,e.next)<0}function _f(e,t,i,r){let a=e;do a.z===0&&(a.z=bl(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,xf(a)}function xf(e){let t,i=1;do{let r=e,a;e=null;let s=null;for(t=0;r;){t++;let n=r,o=0;for(let h=0;h<i&&(o++,n=n.nextZ,!!n);h++);let l=i;for(;o>0||l>0&&n;)o!==0&&(l===0||!n||r.z<=n.z)?(a=r,r=r.nextZ,o--):(a=n,n=n.nextZ,l--),s?s.nextZ=a:e=a,a.prevZ=s,s=a;r=n}s.nextZ=null,i*=2}while(t>1);return e}function bl(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Mf(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function Ru(e,t,i,r,a,s,n,o){return(a-n)*(t-o)>=(e-n)*(s-o)&&(e-n)*(r-o)>=(i-n)*(t-o)&&(i-n)*(s-o)>=(a-n)*(r-o)}function rs(e,t,i,r,a,s,n,o){return!(e===n&&t===o)&&Ru(e,t,i,r,a,s,n,o)}function Sf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!yf(e,t)&&(ds(e,t)&&ds(t,e)&&Tf(e,t)&&(Mt(e.prev,e,t.prev)||Mt(e,t.prev,t))||Ia(e,t)&&Mt(e.prev,e,e.next)>0&&Mt(t.prev,t,t.next)>0)}function Mt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Ia(e,t){return e.x===t.x&&e.y===t.y}function Cu(e,t,i,r){let a=pn(Mt(e,t,i)),s=pn(Mt(e,t,r)),n=pn(Mt(i,r,e)),o=pn(Mt(i,r,t));return!!(a!==s&&n!==o||a===0&&dn(e,i,t)||s===0&&dn(e,r,t)||n===0&&dn(i,e,r)||o===0&&dn(i,t,r))}function dn(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function pn(e){return e>0?1:e<0?-1:0}function yf(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Cu(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function ds(e,t){return Mt(e.prev,e,e.next)<0?Mt(e,t,e.next)>=0&&Mt(e,e.prev,t)>=0:Mt(e,t,e.prev)<0||Mt(e,e.next,t)<0}function Tf(e,t){let i=e,r=!1,a=(e.x+t.x)/2,s=(e.y+t.y)/2;do i.y>s!=i.next.y>s&&i.next.y!==i.y&&a<(i.next.x-i.x)*(s-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function Lu(e,t){let i=El(e.i,e.x,e.y),r=El(t.i,t.x,t.y),a=e.next,s=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,s.next=r,r.prev=s,r}function uc(e,t,i,r){let a=El(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function ps(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function El(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wf(e,t,i,r){let a=0;for(let s=t,n=i-r;s<i;s+=r)a+=(e[n]-e[s])*(e[s+1]+e[n+1]),n=s;return a}var bf=class{static triangulate(e,t,i=2){return lf(e,t,i)}},fn=class Pu{static area(t){let i=t.length,r=0;for(let a=i-1,s=0;s<i;a=s++)r+=t[a].x*t[s].y-t[s].x*t[a].y;return r*.5}static isClockWise(t){return Pu.area(t)<0}static triangulateShape(t,i){let r=[],a=[],s=[];dc(t),pc(r,t);let n=t.length;i.forEach(dc);for(let l=0;l<i.length;l++)a.push(n),n+=i[l].length,pc(r,i[l]);let o=bf.triangulate(r,a);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function dc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function pc(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var Nu=class Du extends Pi{constructor(t=new kl([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],s=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];n(h)}this.setAttribute("position",new St(a,3)),this.setAttribute("uv",new St(s,2)),this.computeVertexNormals();function n(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,u=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,g=i.bevelSize!==void 0?i.bevelSize:p-.1,_=i.bevelOffset!==void 0?i.bevelOffset:0,v=i.bevelSegments!==void 0?i.bevelSegments:3,m=i.extrudePath,T=i.UVGenerator!==void 0?i.UVGenerator:Ef,L,y=!1,M,S,f,x;if(m){L=m.getSpacedPoints(c),y=!0,u=!1;let ae=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(c,ae),S=new j,f=new j,x=new j}u||(v=0,p=0,g=0,_=0);let E=o.extractPoints(h),N=E.shape,C=E.holes;!fn.isClockWise(N)&&(N=N.reverse());for(let ae=0,he=C.length;ae<he;ae++){let ce=C[ae];fn.isClockWise(ce)&&(C[ae]=ce.reverse())}function P(ae){let he=10000000000000001e-36,ce=ae[0];for(let Me=1;Me<=ae.length;Me++){let Ce=Me%ae.length,Pe=ae[Ce],Ie=Pe.x-ce.x,et=Pe.y-ce.y,tt=Ie*Ie+et*et,ot=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(ce.x),Math.abs(ce.y)),W=he*ot*ot;if(tt<=W){ae.splice(Ce,1),Me--;continue}ce=Pe}}P(N),C.forEach(P);let A=C.length,R=N;for(let ae=0;ae<A;ae++){let he=C[ae];N=N.concat(he)}function I(ae,he,ce){return he||ke("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(he,ce)}let k=N.length;function O(ae,he,ce){let Me,Ce,Pe,Ie=ae.x-he.x,et=ae.y-he.y,tt=ce.x-ae.x,ot=ce.y-ae.y,W=Ie*Ie+et*et,kt=Ie*ot-et*tt;if(Math.abs(kt)>Number.EPSILON){let Ze=Math.sqrt(W),Lt=Math.sqrt(tt*tt+ot*ot),me=he.x-et/Ze,pt=he.y+Ie/Ze,ze=ce.x-ot/Lt,Xe=ce.y+tt/Lt,It=((ze-me)*ot-(Xe-pt)*tt)/(Ie*ot-et*tt);Me=me+Ie*It-ae.x,Ce=pt+et*It-ae.y;let D=Me*Me+Ce*Ce;if(D<=2)return new pe(Me,Ce);Pe=Math.sqrt(D/2)}else{let Ze=!1;Ie>Number.EPSILON?tt>Number.EPSILON&&(Ze=!0):Ie<-Number.EPSILON?tt<-Number.EPSILON&&(Ze=!0):Math.sign(et)===Math.sign(ot)&&(Ze=!0),Ze?(Me=-et,Ce=Ie,Pe=Math.sqrt(W)):(Me=Ie,Ce=et,Pe=Math.sqrt(W/2))}return new pe(Me/Pe,Ce/Pe)}let z=[];for(let ae=0,he=R.length,ce=he-1,Me=ae+1;ae<he;ae++,ce++,Me++)ce===he&&(ce=0),Me===he&&(Me=0),z[ae]=O(R[ae],R[ce],R[Me]);let B=[],U,J=z.concat();for(let ae=0,he=A;ae<he;ae++){let ce=C[ae];U=[];for(let Me=0,Ce=ce.length,Pe=Ce-1,Ie=Me+1;Me<Ce;Me++,Pe++,Ie++)Pe===Ce&&(Pe=0),Ie===Ce&&(Ie=0),U[Me]=O(ce[Me],ce[Pe],ce[Ie]);B.push(U),J=J.concat(U)}let G;if(v===0)G=fn.triangulateShape(R,C);else{let ae=[],he=[];for(let ce=0;ce<v;ce++){let Me=ce/v,Ce=p*Math.cos(Me*Math.PI/2),Pe=g*Math.sin(Me*Math.PI/2)+_;for(let Ie=0,et=R.length;Ie<et;Ie++){let tt=I(R[Ie],z[Ie],Pe);ee(tt.x,tt.y,-Ce),Me===0&&ae.push(tt)}for(let Ie=0,et=A;Ie<et;Ie++){let tt=C[Ie];U=B[Ie];let ot=[];for(let W=0,kt=tt.length;W<kt;W++){let Ze=I(tt[W],U[W],Pe);ee(Ze.x,Ze.y,-Ce),Me===0&&ot.push(Ze)}Me===0&&he.push(ot)}}G=fn.triangulateShape(ae,he)}let H=G.length,Y=g+_;for(let ae=0;ae<k;ae++){let he=u?I(N[ae],J[ae],Y):N[ae];y?(f.copy(M.normals[0]).multiplyScalar(he.x),S.copy(M.binormals[0]).multiplyScalar(he.y),x.copy(L[0]).add(f).add(S),ee(x.x,x.y,x.z)):ee(he.x,he.y,0)}for(let ae=1;ae<=c;ae++)for(let he=0;he<k;he++){let ce=u?I(N[he],J[he],Y):N[he];y?(f.copy(M.normals[ae]).multiplyScalar(ce.x),S.copy(M.binormals[ae]).multiplyScalar(ce.y),x.copy(L[ae]).add(f).add(S),ee(x.x,x.y,x.z)):ee(ce.x,ce.y,d/c*ae)}for(let ae=v-1;ae>=0;ae--){let he=ae/v,ce=p*Math.cos(he*Math.PI/2),Me=g*Math.sin(he*Math.PI/2)+_;for(let Ce=0,Pe=R.length;Ce<Pe;Ce++){let Ie=I(R[Ce],z[Ce],Me);ee(Ie.x,Ie.y,d+ce)}for(let Ce=0,Pe=C.length;Ce<Pe;Ce++){let Ie=C[Ce];U=B[Ce];for(let et=0,tt=Ie.length;et<tt;et++){let ot=I(Ie[et],U[et],Me);y?ee(ot.x,ot.y+L[c-1].y,L[c-1].x+ce):ee(ot.x,ot.y,d+ce)}}}q(),te();function q(){let ae=a.length/3;if(u){let he=0,ce=k*he;for(let Me=0;Me<H;Me++){let Ce=G[Me];Re(Ce[2]+ce,Ce[1]+ce,Ce[0]+ce)}he=c+v*2,ce=k*he;for(let Me=0;Me<H;Me++){let Ce=G[Me];Re(Ce[0]+ce,Ce[1]+ce,Ce[2]+ce)}}else{for(let he=0;he<H;he++){let ce=G[he];Re(ce[2],ce[1],ce[0])}for(let he=0;he<H;he++){let ce=G[he];Re(ce[0]+k*c,ce[1]+k*c,ce[2]+k*c)}}r.addGroup(ae,a.length/3-ae,0)}function te(){let ae=a.length/3,he=0;ie(R,he),he+=R.length;for(let ce=0,Me=C.length;ce<Me;ce++){let Ce=C[ce];ie(Ce,he),he+=Ce.length}r.addGroup(ae,a.length/3-ae,1)}function ie(ae,he){let ce=ae.length;for(;--ce>=0;){let Me=ce,Ce=ce-1;Ce<0&&(Ce=ae.length-1);for(let Pe=0,Ie=c+v*2;Pe<Ie;Pe++){let et=k*Pe,tt=k*(Pe+1),ot=he+Me+et,W=he+Ce+et,kt=he+Ce+tt,Ze=he+Me+tt;Be(ot,W,kt,Ze)}}}function ee(ae,he,ce){l.push(ae),l.push(he),l.push(ce)}function Re(ae,he,ce){ge(ae),ge(he),ge(ce);let Me=a.length/3,Ce=T.generateTopUV(r,a,Me-3,Me-2,Me-1);Ke(Ce[0]),Ke(Ce[1]),Ke(Ce[2])}function Be(ae,he,ce,Me){ge(ae),ge(he),ge(Me),ge(he),ge(ce),ge(Me);let Ce=a.length/3,Pe=T.generateSideWallUV(r,a,Ce-6,Ce-3,Ce-2,Ce-1);Ke(Pe[0]),Ke(Pe[1]),Ke(Pe[3]),Ke(Pe[1]),Ke(Pe[2]),Ke(Pe[3])}function ge(ae){a.push(l[ae*3+0]),a.push(l[ae*3+1]),a.push(l[ae*3+2])}function Ke(ae){s.push(ae.x),s.push(ae.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return Af(i,r,t)}static fromJSON(t,i){let r=[];for(let s=0,n=t.shapes.length;s<n;s++){let o=i[t.shapes[s]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new wl[a.type]().fromJSON(a)),new Du(r,t.options)}},Ef={generateTopUV:function(e,t,i,r,a){let s=t[i*3],n=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new pe(s,n),new pe(o,l),new pe(h,c)]},generateSideWallUV:function(e,t,i,r,a,s){let n=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],d=t[r*3+2],u=t[a*3],p=t[a*3+1],g=t[a*3+2],_=t[s*3],v=t[s*3+1],m=t[s*3+2];return Math.abs(o-c)<Math.abs(n-h)?[new pe(n,1-l),new pe(h,1-d),new pe(u,1-g),new pe(_,1-m)]:[new pe(o,1-l),new pe(c,1-d),new pe(p,1-g),new pe(v,1-m)]}};function Af(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let s=e[r];i.shapes.push(s.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var Iu=class Uu extends Pi{constructor(t=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=$e(a,0,Math.PI*2);let s=[],n=[],o=[],l=[],h=[],c=1/i,d=new j,u=new pe,p=new j,g=new j,_=new j,v=0,m=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:v=t[T+1].x-t[T].x,m=t[T+1].y-t[T].y,p.x=m*1,p.y=-v,p.z=m*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:v=t[T+1].x-t[T].x,m=t[T+1].y-t[T].y,p.x=m*1,p.y=-v,p.z=m*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let T=0;T<=i;T++){let L=r+T*c*a,y=Math.sin(L),M=Math.cos(L);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*y,d.y=t[S].y,d.z=t[S].x*M,n.push(d.x,d.y,d.z),u.x=T/i,u.y=S/(t.length-1),o.push(u.x,u.y);let f=l[3*S+0]*y,x=l[3*S+1],E=l[3*S+0]*M;h.push(f,x,E)}}for(let T=0;T<i;T++)for(let L=0;L<t.length-1;L++){let y=L+T*t.length,M=y,S=y+t.length,f=y+t.length+1,x=y+1;s.push(M,S,x),s.push(f,x,S)}this.setIndex(s),this.setAttribute("position",new St(n,3)),this.setAttribute("uv",new St(o,2)),this.setAttribute("normal",new St(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uu(t.points,t.segments,t.phiStart,t.phiLength)}},Tt=class Ou extends Pi{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let s=t/2,n=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,d=t/o,u=i/l,p=[],g=[],_=[],v=[];for(let m=0;m<c;m++){let T=m*u-n;for(let L=0;L<h;L++){let y=L*d-s;g.push(y,-T,0),_.push(0,0,1),v.push(L/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<o;T++){let L=T+h*m,y=T+h*(m+1),M=T+1+h*(m+1),S=T+1+h*m;p.push(L,y,S),p.push(y,M,S)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ou(t.width,t.height,t.widthSegments,t.heightSegments)}},Fu=class Bu extends Pi{constructor(t=.5,i=1,r=32,a=1,s=0,n=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:s,thetaLength:n},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],c=[],d=t,u=(i-t)/a,p=new j,g=new pe;for(let _=0;_<=a;_++){for(let v=0;v<=r;v++){let m=s+v/r*n;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(p.x/i+1)/2,g.y=(p.y/i+1)/2,c.push(g.x,g.y)}d+=u}for(let _=0;_<a;_++){let v=_*(r+1);for(let m=0;m<r;m++){let T=m+v,L=T,y=T+r+1,M=T+r+2,S=T+1;o.push(L,y,S),o.push(y,M,S)}}this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function Ua(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(fc(a))a.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(fc(a[0])){let s=[];for(let n=0,o=a.length;n<o;n++)s[n]=a[n].clone();t[i][r]=s}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Zt(e){let t={};for(let i=0;i<e.length;i++){let r=Ua(e[i]);for(let a in r)t[a]=r[a]}return t}function fc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Rf(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function zu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rt.workingColorSpace}var Cf={clone:Ua,merge:Zt},Lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lf,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ua(e.uniforms),this.uniformsGroups=Rf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(r.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new j().fromArray(r.value);break;case"v4":this.uniforms[i].value=new xt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ht().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Nf=class extends ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gl=class extends ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Na,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hl=class extends Gl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Df=class extends ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},If=class extends ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ga(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function mn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var vs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let s;t:{r:if(!(e<r)){for(let n=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===n)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let n=t[1];e<n&&(i=2,a=n);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let n=i+s>>>1;e<t[n]?s=n:i=n+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uf=class extends vs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,n=r[a],o=r[s];if(n===void 0)switch(this.getSettings_().endingStart){case Uh:a=e,n=2*t-i;break;case Oh:a=r.length-2,n=t+r[a]-r[a+1];break;default:a=e,n=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Uh:s=e,o=2*i-t;break;case Oh:s=1,o=i+r[1]-r[0];break;default:s=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-n),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-t)/(r-t),g=p*p,_=g*p,v=-d*_+2*d*g-d*p,m=(1+d)*_+(-1.5-2*d)*g+(-.5+d)*p+1,T=(-1-u)*_+(1.5+u)*g+.5*p,L=u*_-u*g;for(let y=0;y!==n;++y)a[y]=v*s[h+y]+m*s[l+y]+T*s[o+y]+L*s[c+y];return a}},Of=class extends vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=(i-t)/(r-t),c=1-h;for(let d=0;d!==n;++d)a[d]=s[l+d]*c+s[o+d]*h;return a}},Ff=class extends vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bf=class extends vs{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=this.inTangents,c=this.outTangents;if(!h||!c){let p=(i-t)/(r-t),g=1-p;for(let _=0;_!==n;++_)a[_]=s[l+_]*g+s[o+_]*p;return a}let d=n*2,u=e-1;for(let p=0;p!==n;++p){let g=s[l+p],_=s[o+p],v=u*d+p*2,m=c[v],T=c[v+1],L=e*d+p*2,y=h[L],M=h[L+1],S=kf(i,t,m,y,r);a[p]=ku(S,g,T,M,_)}return a}};function ku(e,t,i,r,a){let s=1-e;return s*s*s*t+3*s*s*e*i+3*s*e*e*r+e*e*e*a}function zf(e,t,i,r,a){let s=1-e;return 3*s*s*(i-t)+6*s*e*(r-i)+3*e*e*(a-r)}function kf(e,t,i,r,a){let s=(e-t)/(a-t);for(let n=0;n<8;n++){let o=ku(s,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=zf(s,t,i,r,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var ji=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ga(t,this.TimeBufferType),this.values=ga(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ga(e.times,Array),values:ga(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),mn(e.settings)&&(i.settings={inTangents:ga(e.settings.inTangents,Array),outTangents:ga(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ff(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Nn:t=this.InterpolantFactoryMethodDiscrete;break;case Ml:t=this.InterpolantFactoryMethodLinear;break;case ao:t=this.InterpolantFactoryMethodSmooth;break;case Dh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return He("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nn;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return ao;case this.InterpolantFactoryMethodBezier:return Dh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;mn(this.settings)&&(mc(this.settings.inTangents,e),mc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;mn(this.settings)&&(gc(this.settings.inTangents,e),gc(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let n=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*n,s*n)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let n=0;n!==a;n++){let o=i[n];if(typeof o=="number"&&isNaN(o)){ke("KeyframeTrack: Time is not a valid number.",this,n,o),e=!1;break}if(s!==null&&s>o){ke("KeyframeTrack: Out of order keys.",this,n,o,s),e=!1;break}s=o}if(r!==void 0&&vp(r))for(let n=0,o=r.length;n!==o;++n){let l=r[n];if(isNaN(l)){ke("KeyframeTrack: Value is not a valid number.",this,n,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ao,a=e.length-1,s=1;for(let n=1;n<a;++n){let o=!1,l=e[n],h=e[n+1];if(l!==h&&(n!==1||l!==e[0]))if(r)o=!0;else{let c=n*i,d=c-i,u=c+i;for(let p=0;p!==i;++p){let g=t[c+p];if(g!==t[d+p]||g!==t[u+p]){o=!0;break}}}if(o){if(n!==s){e[s]=e[n];let c=n*i,d=s*i;for(let u=0;u!==i;++u)t[d+u]=t[c+u]}++s}}if(a>0){e[s]=e[a];for(let n=a*i,o=s*i,l=0;l!==i;++l)t[o+l]=t[n+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,mn(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function mc(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function gc(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}ji.prototype.ValueTypeName="";ji.prototype.TimeBufferType=Float32Array;ji.prototype.ValueBufferType=Float32Array;ji.prototype.DefaultInterpolation=Ml;var _s=class extends ji{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Nn;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Gf=class extends ji{constructor(e,t,i,r){super(e,t,i,r)}};Gf.prototype.ValueTypeName="color";var Hf=class extends ji{constructor(e,t,i,r){super(e,t,i,r)}};Hf.prototype.ValueTypeName="number";var Vf=class extends vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=(i-t)/(r-t),l=e*n;for(let h=l+n;l!==h;l+=4)or.slerpFlat(a,0,s,l-n,s,l,o);return a}},Gu=class extends ji{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Vf(this.times,this.values,this.getValueSize(),e)}};Gu.prototype.ValueTypeName="quaternion";Gu.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends ji{constructor(e,t,i){super(e,t,i)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Nn;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wf=class extends ji{constructor(e,t,i,r){super(e,t,i,r)}};Wf.prototype.ValueTypeName="vector";var Xf=class{constructor(e,t,i){let r=this,a=!1,s=0,n=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){n++,a===!1&&r.onStart!==void 0&&r.onStart(h,s,n),a=!0},this.itemEnd=function(h){s++,r.onProgress!==void 0&&r.onProgress(h,s,n),s===n&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],p=l[c+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jf=new Xf,qf=class{constructor(e){this.manager=e!==void 0?e:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qf.DEFAULT_MATERIAL_NAME="__DEFAULT";var $1=new ht,ex=new j,tx=new j;var gn=new j,vn=new or,Bi=new j,Hu=class extends Jr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gn,vn,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gn,vn,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(gn,vn,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gn,vn,Bi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},xr=new j,vc=new pe,_c=new pe,yi=class extends Hu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yl*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,vc,_c),t.subVectors(_c,vc)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(no*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/o,t-=s.offsetY*i/l,r*=s.width/o,i*=s.height/l}let n=this.filmOffset;n!==0&&(a+=e*n/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yf=class extends Hu{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,n=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,n-=h*this.view.offsetY,o=n-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,n,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var va=-90,_a=1,Vl=class extends Jr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yi(va,_a,e,t);r.layers=this.layers,this.add(r);let a=new yi(va,_a,e,t);a.layers=this.layers,this.add(a);let s=new yi(va,_a,e,t);s.layers=this.layers,this.add(s);let n=new yi(va,_a,e,t);n.layers=this.layers,this.add(n);let o=new yi(va,_a,e,t);o.layers=this.layers,this.add(o);let l=new yi(va,_a,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,n,o]=t;for(let l of t)this.remove(l);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),n.up.set(0,1,0),n.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Un)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),n.up.set(0,-1,0),n.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,n,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Jf=class extends yi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Wl="\\[\\]\\.:\\/",Kf=new RegExp("["+Wl+"]","g"),Xl="[^"+Wl+"]",Zf="[^"+Wl.replace("\\.","")+"]",Qf=/((?:WC+[\/:])*)/.source.replace("WC",Xl),$f=/(WCOD+)?/.source.replace("WCOD",Zf),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl),tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl),im=new RegExp("^"+Qf+$f+em+tm+"$"),rm=["material","materials","bones","map"],_n=["__proto__","constructor","prototype"],am=class{constructor(e,t,i){let r=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class Sa{constructor(t,i,r){this.path=i,this.parsedPath=r||Sa.parseTrackName(i),this.node=Sa.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Sa.Composite(t,i,r):new Sa(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kf,"")}static parseTrackName(t){let i=im.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=r.nodeName.substring(a+1);rm.indexOf(s)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=s)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(s){for(let n=0;n<s.length;n++){let o=s[n];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,s=i.propertyIndex;if(t||(t=Sa.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(_n.includes(r)||_n.includes(i.objectIndex)||_n.includes(a)||_n.includes(s)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let n=t[a];if(n===void 0){let h=i.nodeName;ke("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(n[s]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=s}else n.fromArray!==void 0&&n.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(l=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=am;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ix=new Float32Array(1),xc=new ht,Vu=class{constructor(e,t,i=0,r=1/0){this.ray=new gu(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Fl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xc),this}intersectObject(e,t=!0,i=[]){return Al(e,this,i,t),i.sort(Mc),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Al(e[r],this,i,t);return i.sort(Mc),i}};function Mc(e,t){return e.distance-t.distance}function Al(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let s=e.children;for(let n=0,o=s.length;n<o;n++)Al(s[n],t,i,!0)}}var Ra,rx=(Ra=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let s=this.elements;return s[0]=t,s[2]=i,s[1]=r,s[3]=a,this}},Ra.prototype.isMatrix2=!0,Ra);function Sc(e,t,i,r){let a=sm(r);switch(i){case ru:return e*t;case fs:return e*t/a.components*a.byteLength;case Nl:return e*t/a.components*a.byteLength;case jr:return e*t*2/a.components*a.byteLength;case Dl:return e*t*2/a.components*a.byteLength;case au:return e*t*3/a.components*a.byteLength;case Gi:return e*t*4/a.components*a.byteLength;case Il:return e*t*4/a.components*a.byteLength;case wn:case bn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case En:case An:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Xo:case qo:return Math.max(e,16)*Math.max(t,8)/4;case Wo:case jo:return Math.max(e,8)*Math.max(t,8)/2;case Yo:case Jo:case Zo:case Qo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ko:case Ln:case $o:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case al:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ll:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case dl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case fl:case ml:case gl:return Math.ceil(e/4)*Math.ceil(t/4)*16;case vl:case _l:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Pn:case xl:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function sm(e){switch(e){case Ti:case $c:return{byteLength:1,components:1};case cs:case eu:case Wi:return{byteLength:2,components:1};case Ll:case Pl:return{byteLength:2,components:4};case Vi:case Cl:case ai:return{byteLength:4,components:1};case tu:case iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wu(){let e=null,t=!1,i=null,r=null;function a(s,n){r=e.requestAnimationFrame(a),i(s,n)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(s){i=s},setContext:function(s){e=s}}}function nm(e){let t=new WeakMap;function i(l,h){let c=l.array,d=l.usage,u=c.byteLength,p=e.createBuffer();e.bindBuffer(h,p),e.bufferData(h,c,d),l.onUploadCallback();let g;if(c instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=e.HALF_FLOAT;else if(c instanceof Uint16Array)g=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=e.SHORT;else if(c instanceof Uint32Array)g=e.UNSIGNED_INT;else if(c instanceof Int32Array)g=e.INT;else if(c instanceof Int8Array)g=e.BYTE;else if(c instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,h,c){let d=h.array,u=h.updateRanges;if(e.bindBuffer(c,l),u.length===0)e.bufferSubData(c,0,d);else{u.sort(a);let p=0;for(let g=1;g<u.length;g++){let _=u[p],v=u[g];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++p,u[p]=v)}u.length=p+1;for(let g=0,_=u.length;g<_;g++){let v=u[g];e.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(l,h){return l.start-h.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function n(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(e.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,i(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,l,h),c.version=l.version}}return{get:s,remove:n,update:o}}var om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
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
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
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
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lm=`#define PI 3.141592653589793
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
} // validated`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Qm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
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
#endif`,ag=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,sg=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gg=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o0=`uniform sampler2D t2D;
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`#include <common>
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
}`,p0=`#if DEPTH_PACKING == 3200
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
}`,f0=`#define DISTANCE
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
}`,m0=`#define DISTANCE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`uniform float scale;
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
}`,x0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,S0=`uniform vec3 diffuse;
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
}`,y0=`#define LAMBERT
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
}`,T0=`#define LAMBERT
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
}`,w0=`#define MATCAP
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
}`,b0=`#define MATCAP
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
}`,E0=`#define NORMAL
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
}`,A0=`#define NORMAL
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
}`,R0=`#define PHONG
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
}`,C0=`#define PHONG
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
}`,L0=`#define STANDARD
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
}`,P0=`#define STANDARD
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
}`,N0=`#define TOON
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
}`,D0=`#define TOON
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
}`,I0=`uniform float size;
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
}`,U0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,F0=`uniform vec3 color;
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
}`,B0=`uniform float rotation;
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
}`,z0=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:om,alphahash_pars_fragment:lm,alphamap_fragment:hm,alphamap_pars_fragment:cm,alphatest_fragment:um,alphatest_pars_fragment:dm,aomap_fragment:pm,aomap_pars_fragment:fm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:vm,beginnormal_vertex:_m,bsdfs:xm,iridescence_fragment:Mm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:ym,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:bm,color_fragment:Em,color_pars_fragment:Am,color_pars_vertex:Rm,color_vertex:Cm,common:Lm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Nm,displacementmap_vertex:Dm,emissivemap_fragment:Im,emissivemap_pars_fragment:Um,colorspace_fragment:Om,colorspace_pars_fragment:Fm,envmap_fragment:Bm,envmap_common_pars_fragment:zm,envmap_pars_fragment:km,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:Qm,envmap_vertex:Hm,fog_vertex:Vm,fog_pars_vertex:Wm,fog_fragment:Xm,fog_pars_fragment:jm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:Ym,lights_lambert_fragment:Jm,lights_lambert_pars_fragment:Km,lights_pars_begin:Zm,lights_toon_fragment:$m,lights_toon_pars_fragment:eg,lights_phong_fragment:tg,lights_phong_pars_fragment:ig,lights_physical_fragment:rg,lights_physical_pars_fragment:ag,lights_fragment_begin:sg,lights_fragment_maps:ng,lights_fragment_end:og,lightprobes_pars_fragment:lg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:ug,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:fg,map_particle_fragment:mg,map_particle_pars_fragment:gg,metalnessmap_fragment:vg,metalnessmap_pars_fragment:_g,morphinstance_vertex:xg,morphcolor_vertex:Mg,morphnormal_vertex:Sg,morphtarget_pars_vertex:yg,morphtarget_vertex:Tg,normal_fragment_begin:wg,normal_fragment_maps:bg,normal_pars_fragment:Eg,normal_pars_vertex:Ag,normal_vertex:Rg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Lg,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Dg,opaque_fragment:Ig,packing:Ug,premultiplied_alpha_fragment:Og,project_vertex:Fg,dithering_fragment:Bg,dithering_pars_fragment:zg,roughnessmap_fragment:kg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Wg,shadowmask_pars_fragment:Xg,skinbase_vertex:jg,skinning_pars_vertex:qg,skinning_vertex:Yg,skinnormal_vertex:Jg,specularmap_fragment:Kg,specularmap_pars_fragment:Zg,tonemapping_fragment:Qg,tonemapping_pars_fragment:$g,transmission_fragment:e0,transmission_pars_fragment:t0,uv_pars_fragment:i0,uv_pars_vertex:r0,uv_vertex:a0,worldpos_vertex:s0,background_vert:n0,background_frag:o0,backgroundCube_vert:l0,backgroundCube_frag:h0,cube_vert:c0,cube_frag:u0,depth_vert:d0,depth_frag:p0,distance_vert:f0,distance_frag:m0,equirect_vert:g0,equirect_frag:v0,linedashed_vert:_0,linedashed_frag:x0,meshbasic_vert:M0,meshbasic_frag:S0,meshlambert_vert:y0,meshlambert_frag:T0,meshmatcap_vert:w0,meshmatcap_frag:b0,meshnormal_vert:E0,meshnormal_frag:A0,meshphong_vert:R0,meshphong_frag:C0,meshphysical_vert:L0,meshphysical_frag:P0,meshtoon_vert:N0,meshtoon_frag:D0,points_vert:I0,points_frag:U0,shadow_vert:O0,shadow_frag:F0,sprite_vert:B0,sprite_frag:z0},jl=class extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new _u(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yt(5,5,5),a=new ni({name:"CubemapFromEquirect",uniforms:Ua(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:ya});a.uniforms.tEquirect.value=t;let s=new je(r,a),n=t.minFilter;return t.minFilter===Tr&&(t.minFilter=si),new Vl(1,10,this).update(e,s),t.minFilter=n,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Xu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vl(1,10,null),this._boxMesh=new je(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===yr||e.mapping===Xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zn(e,t,i){return new jl(e,{minFilter:Tr,generateMipmaps:t,type:Wi,colorSpace:Dn,depthBuffer:i})}function za(e,t,i){return new ni({name:e,uniforms:t,vertexShader:Ye.cube_vert,fragmentShader:i,side:qt,blending:ya,depthTest:!1,depthWrite:!1})}function yc(e){return za(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tc(e){return za(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var k0=256,wc=256,G0=512,H0=class{constructor(e){this._cubeMapGenerator=new Xu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max(Tl(6/a),16),k0),n=Math.min(2*s,wc),o=2/n,l=2/s,h=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=zn(s,!1,!1),i.texture.minFilter=si);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=V0());let d=this._blurMaterial.uniforms;return d.envMap.value=c.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(c.width/n),d.sourceSize.value=n,d.radius.value=s>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===yr||e.mapping===Xr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tl(i),wc),G0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zn(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function V0(){return za("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ye={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ki={basic:{uniforms:Zt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Zt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Zt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Zt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Zt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new We(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Zt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Zt([ye.points,ye.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Zt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Zt([ye.common,ye.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Zt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Zt([ye.sprite,ye.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:Zt([ye.common,ye.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:Zt([ye.lights,ye.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};ki.physical={uniforms:Zt([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var xn={r:0,b:0,g:0},W0=new ht,ju=new Je;ju.set(-1,0,0,0,1,0,0,0,1);function X0(e,t,i,r,a,s){let n=new We(0),o=a===!0?0:1,l,h,c=null,d=0,u=null,p=new WeakMap,g=null;function _(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let f=S.mapping;(f===yr||f===Xr||f===yn||f===Tn)&&M.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=v(M):S=t.get(S)}return S}function v(M){let S=M.background,f=p.get(M);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(M,f));let x=M.backgroundBlurriness;if(f.texture!==S||f.version!==S.pmremVersion||f.blurriness!==x){let E=S.image;if(!(E&&(S.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;g===null&&(g=new H0(e)),f.renderTarget=g.fromTexture(S,x,f.renderTarget),f.texture!==S&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),S.addEventListener("dispose",f.onTextureDispose),f.texture=S),f.version=S.pmremVersion,f.blurriness=x}return f.renderTarget.texture}function m(M){let S=!1,f=_(M);f===null?L(n,o):f&&f.isColor&&(L(f,1),S=!0);let x=e.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function T(M,S){let f=_(S);f&&f.isCubeTexture?(h===void 0&&(h=new je(new Yt(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Ua(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(x,E,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W0.makeRotationFromEuler(S.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(ju),h.material.toneMapped=rt.getTransfer(f.colorSpace)!==ft,(c!==f||d!==f.version||u!==e.toneMapping)&&(h.material.needsUpdate=!0,c=f,d=f.version,u=e.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new je(new Tt(2,2),new ni({name:"BackgroundMaterial",uniforms:Ua(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=rt.getTransfer(f.colorSpace)!==ft,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(c!==f||d!==f.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,c=f,d=f.version,u=e.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function L(M,S){M.getRGB(xn,zu(e)),i.buffers.color.setClear(xn.r,xn.g,xn.b,S,s)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return n},setClearColor:function(M,S=1){n.set(M),o=S,L(n,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,L(n,o)},render:m,addToRenderList:T,dispose:y}}function j0(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),s=a,n=!1;function o(C,P,A,R,I){let k=!1,O=d(C,R,A,P);s!==O&&(s=O,h(s.object)),k=p(C,R,A,I),k&&g(C,R,A,I),I!==null&&t.update(I,e.ELEMENT_ARRAY_BUFFER),(k||n)&&(n=!1,y(C,P,A,R),I!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return e.createVertexArray()}function h(C){return e.bindVertexArray(C)}function c(C){return e.deleteVertexArray(C)}function d(C,P,A,R){let I=R.wireframe===!0,k=r[P.id];k===void 0&&(k={},r[P.id]=k);let O=C.isInstancedMesh===!0?C.id:0,z=k[O];z===void 0&&(z={},k[O]=z);let B=z[A.id];B===void 0&&(B={},z[A.id]=B);let U=B[I];return U===void 0&&(U=u(l()),B[I]=U),U}function u(C){let P=[],A=[],R=[];for(let I=0;I<i;I++)P[I]=0,A[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:A,attributeDivisors:R,object:C,attributes:{},index:null}}function p(C,P,A,R){let I=s.attributes,k=P.attributes,O=0,z=A.getAttributes();for(let B in z)if(z[B].location>=0){let U=I[B],J=k[B];if(J===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),U===void 0||U.attribute!==J||J&&U.data!==J.data)return!0;O++}return s.attributesNum!==O||s.index!==R}function g(C,P,A,R){let I={},k=P.attributes,O=0,z=A.getAttributes();for(let B in z)if(z[B].location>=0){let U=k[B];U===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(U=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(U=C.instanceColor));let J={};J.attribute=U,U&&U.data&&(J.data=U.data),I[B]=J,O++}s.attributes=I,s.attributesNum=O,s.index=R}function _(){let C=s.newAttributes;for(let P=0,A=C.length;P<A;P++)C[P]=0}function v(C){m(C,0)}function m(C,P){let A=s.newAttributes,R=s.enabledAttributes,I=s.attributeDivisors;A[C]=1,R[C]===0&&(e.enableVertexAttribArray(C),R[C]=1),I[C]!==P&&(e.vertexAttribDivisor(C,P),I[C]=P)}function T(){let C=s.newAttributes,P=s.enabledAttributes;for(let A=0,R=P.length;A<R;A++)P[A]!==C[A]&&(e.disableVertexAttribArray(A),P[A]=0)}function L(C,P,A,R,I,k,O){O===!0?e.vertexAttribIPointer(C,P,A,I,k):e.vertexAttribPointer(C,P,A,R,I,k)}function y(C,P,A,R){_();let I=R.attributes,k=A.getAttributes(),O=P.defaultAttributeValues;for(let z in k){let B=k[z];if(B.location>=0){let U=I[z];if(U===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(U=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(U=C.instanceColor)),U!==void 0){let J=U.normalized,G=U.itemSize,H=t.get(U);if(H===void 0)continue;let Y=H.buffer,q=H.type,te=H.bytesPerElement,ie=q===e.INT||q===e.UNSIGNED_INT||U.gpuType===Cl;if(U.isInterleavedBufferAttribute){let ee=U.data,Re=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,Be=U.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let ge=0;ge<B.locationSize;ge++)m(B.location+ge,ee.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ge=0;ge<B.locationSize;ge++)v(B.location+ge);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let ge=0;ge<B.locationSize;ge++)L(B.location+ge,G/B.locationSize,q,J,Re*te,(Be+G/B.locationSize*ge)*te,ie)}else{if(U.isInstancedBufferAttribute){for(let ee=0;ee<B.locationSize;ee++)m(B.location+ee,U.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ee=0;ee<B.locationSize;ee++)v(B.location+ee);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let ee=0;ee<B.locationSize;ee++)L(B.location+ee,G/B.locationSize,q,J,G*te,G/B.locationSize*ee*te,ie)}}else if(O!==void 0){let J=O[z];if(J!==void 0)switch(J.length){case 2:e.vertexAttrib2fv(B.location,J);break;case 3:e.vertexAttrib3fv(B.location,J);break;case 4:e.vertexAttrib4fv(B.location,J);break;default:e.vertexAttrib1fv(B.location,J)}}}}T()}function M(){E();for(let C in r){let P=r[C];for(let A in P){let R=P[A];for(let I in R){let k=R[I];for(let O in k)c(k[O].object),delete k[O];delete R[I]}}delete r[C]}}function S(C){if(r[C.id]===void 0)return;let P=r[C.id];for(let A in P){let R=P[A];for(let I in R){let k=R[I];for(let O in k)c(k[O].object),delete k[O];delete R[I]}}delete r[C.id]}function f(C){for(let P in r){let A=r[P];for(let R in A){let I=A[R];if(I[C.id]===void 0)continue;let k=I[C.id];for(let O in k)c(k[O].object),delete k[O];delete I[C.id]}}}function x(C){for(let P in r){let A=r[P],R=C.isInstancedMesh===!0?C.id:0,I=A[R];if(I!==void 0){for(let k in I){let O=I[k];for(let z in O)c(O[z].object),delete O[z];delete I[k]}delete A[R],Object.keys(A).length===0&&delete r[P]}}}function E(){N(),n=!0,s!==a&&(s=a,h(s.object))}function N(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:E,resetDefaultState:N,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:v,disableUnusedAttributes:T}}function q0(e,t,i){let r;function a(l){r=l}function s(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function n(l,h,c){c!==0&&(e.drawArraysInstanced(r,l,h,c),i.update(h,r,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,c);let d=0;for(let u=0;u<c;u++)d+=h[u];i.update(d,r,1)}this.setMode=a,this.render=s,this.renderInstances=n,this.renderMultiDraw=o}function Y0(e,t,i,r){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function n(f){return!(f!==Gi&&r.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let x=f===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==Ti&&f!==ai&&!x&&r.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(He("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),L=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:n,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:T,maxVaryings:L,maxFragmentUniforms:y,maxSamples:M,samples:S}}function J0(e){let t=this,i=null,r=0,a=!1,s=!1,n=new Mr,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||r!==0||a;return a=u,r=d.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){i=c(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,_=d.clipIntersection,v=d.clipShadows,m=e.get(d);if(!a||g===null||g.length===0||s&&!v)s?c(null):h();else{let T=s?0:r,L=T*4,y=m.clippingState||null;l.value=y,y=c(g,u,L,p);for(let M=0;M!==L;++M)y[M]=i[M];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(d,u,p,g){let _=d!==null?d.length:0,v=null;if(_!==0){if(v=l.value,g!==!0||v===null){let m=p+_*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(v===null||v.length<m)&&(v=new Float32Array(m));for(let L=0,y=p;L!==_;++L,y+=4)n.copy(d[L]).applyMatrix4(T,o),n.normal.toArray(v,y),v[y+3]=n.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,v}}var bc=256,K0=3,Z0=20,qu=256,Yu=16,Q0=3,$0=new j,ev=new We,kn=class Ju{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,s={}){let{size:n=256,position:o=$0}=s,l=this._renderer;this._setSize(n);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(ev));let v=new Vl(r,a,c);return v.position.copy(o),v.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=_,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(bc,Tl(t))}_fromTexture(t,i){t.mapping===yr||t.mapping===Xr?this._setSize(t.image.length===0?bc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=zn(t,!1,!1),r=Math.log2(t)-K0;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=zn(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tv(),this._integrationMaterial=iv());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(i/Yu);for(let n=0;n<=r;n++){let o=Ju.lodToRoughness(n,r);if(n>r-Q0)s.roughness.value=o,this._cubeMapGenerator.render(t,n,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(qu*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,n,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=rv());let r=this._blurMaterial,a=r.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,r)}};function tv(){return za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qu}u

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
	`)}function iv(){return za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yu}},`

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
	`)}function rv(){return za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Z0}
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
	`)}function av(e){let t=new WeakMap,i=new WeakMap,r=null;function a(u,p=!1){return u==null?null:p?n(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===yn||p===Tn)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new jl(g.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",h),o(_.texture,u.mapping)}else return null}}return u}function n(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===yn||p===Tn,_=p===yr||p===Xr;if(g||_){let v=i.get(u),m=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return r===null&&(r=new kn(e)),v=g?r.fromEquirectangular(u,v):r.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,i.set(u,v),v.texture;if(v!==void 0)return v.texture;{let T=u.image;return g&&T&&T.height>0||_&&T&&l(T)?(r===null&&(r=new kn(e)),v=g?r.fromEquirectangular(u):r.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,i.set(u,v),u.addEventListener("dispose",c),v.texture):null}}}return u}function o(u,p){return p===yn?u.mapping=yr:p===Tn&&(u.mapping=Xr),u}function l(u){let p=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&p++;return p===g}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=i.get(p);g!==void 0&&(i.delete(p),g.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function sv(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Li("WebGLRenderer: "+r+" extension not supported."),a}}}function nv(e,t,i,r){let a={},s=new WeakMap,n=new FinalizationRegistry(g=>delete a[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let v in g.attributes)t.remove(g.attributes[v]);g.removeEventListener("dispose",o),delete a[g.id],n.unregister(g);let _=s.get(g);_&&(t.remove(_),s.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function h(g,_){return a[_.id]!==void 0||(_.addEventListener("dispose",o),a[_.id]=new WeakRef(_),n.register(_,_.id,_),i.memory.geometries++),_}function c(g){let _=g.attributes;for(let v in _)t.update(_[v],e.ARRAY_BUFFER)}function d(g){let _=g.index,v=g.attributes.position,m=0;if(v===void 0)return;let T=_!==null?_.count:v.count-1,L=v.count>=65535?fu:pu,y=new L(Math.ceil(T/3)*6,1),M=y.array;if(_!==null){let f=_.array;m=_.version;for(let x=0,E=0;x<T;x+=3){let N=f[x+0],C=f[x+1],P=f[x+2];M[E++]=N,M[E++]=C,M[E++]=C,M[E++]=P,M[E++]=P,M[E++]=N}}else{m=v.version;for(let f=0,x=0;f<T;f+=3){let E=f+0,N=f+1,C=f+2;M[x++]=E,M[x++]=N,M[x++]=N,M[x++]=C,M[x++]=C,M[x++]=E}}y.version=m;let S=s.get(g);S&&t.remove(S),s.set(g,y)}function u(g){let _=s.get(g);if(_){let v=g.index;v!==null&&_.version<v.version&&d(g)}else d(g);return s.get(g)}function p(){for(let g in a){let _=a[g].deref();_!==void 0&&l(_)}}return{get:h,update:c,getWireframeAttribute:u,dispose:p}}function ov(e,t,i){let r;function a(d){r=d}let s,n;function o(d){s=d.type,n=d.bytesPerElement}function l(d,u){e.drawElements(r,u,s,d*n),i.update(u,r,1)}function h(d,u,p){p!==0&&(e.drawElementsInstanced(r,u,s,d*n,p),i.update(u,r,p))}function c(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,s,d,0,p);let g=0;for(let _=0;_<p;_++)g+=u[_];i.update(g,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function lv(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(s,n,o){switch(i.calls++,n){case e.TRIANGLES:i.triangles+=o*(s/3);break;case e.LINES:i.lines+=o*(s/2);break;case e.LINE_STRIP:i.lines+=o*(s-1);break;case e.LINE_LOOP:i.lines+=o*s;break;case e.POINTS:i.points+=o*s;break;default:ke("WebGLInfo: Unknown draw mode:",n);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function hv(e,t,i){let r=new WeakMap,a=new xt;function s(n,o,l){let h=n.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=r.get(o);if(u===void 0||u.count!==d){let p=function(){x.dispose(),r.delete(o),o.removeEventListener("dispose",p)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],T=o.morphAttributes.normal||[],L=o.morphAttributes.color||[],y=0;g===!0&&(y=1),_===!0&&(y=2),v===!0&&(y=3);let M=o.attributes.position.count*y,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let f=new Float32Array(M*S*4*d),x=new hu(f,M,S,d);x.type=ai,x.needsUpdate=!0;let E=y*4;for(let N=0;N<d;N++){let C=m[N],P=T[N],A=L[N],R=M*S*4*N;for(let I=0;I<C.count;I++){let k=I*E;g===!0&&(a.fromBufferAttribute(C,I),f[R+k+0]=a.x,f[R+k+1]=a.y,f[R+k+2]=a.z,f[R+k+3]=0),_===!0&&(a.fromBufferAttribute(P,I),f[R+k+4]=a.x,f[R+k+5]=a.y,f[R+k+6]=a.z,f[R+k+7]=0),v===!0&&(a.fromBufferAttribute(A,I),f[R+k+8]=a.x,f[R+k+9]=a.y,f[R+k+10]=a.z,f[R+k+11]=A.itemSize===4?a.w:1)}}u={count:d,texture:x,size:new pe(M,S)},r.set(o,u),o.addEventListener("dispose",p)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",n.morphTexture,i);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:s}}function cv(e,t,i,r,a){let s=new WeakMap;function n(h){let c=a.render.frame,d=h.geometry,u=t.get(h,d);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==c&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:n,dispose:o}}var uv={[jc]:"LINEAR_TONE_MAPPING",[qc]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[Gn]:"ACES_FILMIC_TONE_MAPPING",[Kc]:"AGX_TONE_MAPPING",[Zc]:"NEUTRAL_TONE_MAPPING",[Jc]:"CUSTOM_TONE_MAPPING"};function dv(e,t,i,r,a,s){let n=new Hi(t,i,{type:e,depthBuffer:a,stencilBuffer:s,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Pi;c.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new St([0,2,0,0,2,0],2));let d=new Nf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new je(c,d),p=new Yf(-1,1,1,-1,0,1),g=null,_=null,v=!1,m,T=null,L=[],y=!1,M=performance.now();this.setSize=function(S,f){n.setSize(S,f),o!==null&&o.setSize(S,f),l!==null&&l.setSize(S,f);for(let x=0;x<L.length;x++){let E=L[x];E.setSize&&E.setSize(S,f)}},this.setEffects=function(S){L=S,y=L.length>0&&L[0].isRenderPass===!0;let f=n.width,x=n.height;L.length>0&&o===null&&(o=new Hi(f,x,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),l=new Hi(f,x,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));let E=a===!0&&L.some(N=>N.needsDepthTexture===!0);E!==(n.depthTexture!==null)&&(E===!0&&h===null&&(h=new Da(f,x),s===!0&&(h.format=tr,h.type=La)),n.dispose(),n.depthTexture=E?h:null,n.resolveDepthBuffer=E,n.storeMultisampledDepthBuffer=E);for(let N=0;N<L.length;N++){let C=L[N];C.setSize&&C.setSize(f,x),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(S,f){if(v||S.toneMapping===rr&&L.length===0)return!1;if(T=f,f!==null){let x=f.width,E=f.height;(n.width!==x||n.height!==E)&&this.setSize(x,E)}return y===!1&&S.setRenderTarget(n),m=S.toneMapping,S.toneMapping=rr,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=m,v=!0;let f=performance.now(),x=(f-M)/1e3;M=f;let E=n,N=o;for(let C=0;C<L.length;C++){let P=L[C];P.enabled!==!1&&(P.render(S,N,E,x),P.needsSwap!==!1&&(E=N,N=N===o?l:o))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,d.defines={},rt.getTransfer(g)===ft&&(d.defines.SRGB_TRANSFER="");let C=uv[_];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(T),S.render(u,p),T=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){n.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}var Ku=new oi,Zu=new Da(1,1),Qu=new xu(1),$u=new hu,ed=new Cp,td=new _u,Ec=[],Ac=[],Rc=new Float32Array(16),Cc=new Float32Array(9),Lc=new Float32Array(4);function ka(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,s=Ec[a];if(s===void 0&&(s=new Float32Array(a),Ec[a]=s),t!==0){r.toArray(s,0);for(let n=1,o=0;n!==t;++n)o+=i,e[n].toArray(s,o)}return s}function Ut(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Ot(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Vn(e,t){let i=Ac[t];i===void 0&&(i=new Int32Array(t),Ac[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function pv(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function fv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ut(i,t))return;e.uniform2fv(this.addr,t),Ot(i,t)}}function mv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Ut(i,t))return;e.uniform3fv(this.addr,t),Ot(i,t)}}function gv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ut(i,t))return;e.uniform4fv(this.addr,t),Ot(i,t)}}function vv(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ut(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ot(i,t)}else{if(Ut(i,r))return;Lc.set(r),e.uniformMatrix2fv(this.addr,!1,Lc),Ot(i,r)}}function _v(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ut(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ot(i,t)}else{if(Ut(i,r))return;Cc.set(r),e.uniformMatrix3fv(this.addr,!1,Cc),Ot(i,r)}}function xv(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ut(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ot(i,t)}else{if(Ut(i,r))return;Rc.set(r),e.uniformMatrix4fv(this.addr,!1,Rc),Ot(i,r)}}function Mv(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Sv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ut(i,t))return;e.uniform2iv(this.addr,t),Ot(i,t)}}function yv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ut(i,t))return;e.uniform3iv(this.addr,t),Ot(i,t)}}function Tv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ut(i,t))return;e.uniform4iv(this.addr,t),Ot(i,t)}}function wv(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function bv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ut(i,t))return;e.uniform2uiv(this.addr,t),Ot(i,t)}}function Ev(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ut(i,t))return;e.uniform3uiv(this.addr,t),Ot(i,t)}}function Av(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ut(i,t))return;e.uniform4uiv(this.addr,t),Ot(i,t)}}function Wn(e){return e.version===0&&(e.compareFunction=ou,e.needsUpdate=!0),e}function Rv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;this.type===e.SAMPLER_2D_SHADOW?s=Wn(Zu):s=Ku,i.setTexture2D(t||s,a)}function Cv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||ed,a)}function Lv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Wn(Qu):s=td,i.setTextureCube(t||s,a)}function Pv(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||$u,a)}function Nv(e){switch(e){case 5126:return pv;case 35664:return fv;case 35665:return mv;case 35666:return gv;case 35674:return vv;case 35675:return _v;case 35676:return xv;case 5124:case 35670:return Mv;case 35667:case 35671:return Sv;case 35668:case 35672:return yv;case 35669:case 35673:return Tv;case 5125:return wv;case 36294:return bv;case 36295:return Ev;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Dv(e,t){e.uniform1fv(this.addr,t)}function Iv(e,t){let i=ka(t,this.size,2);e.uniform2fv(this.addr,i)}function Uv(e,t){let i=ka(t,this.size,3);e.uniform3fv(this.addr,i)}function Ov(e,t){let i=ka(t,this.size,4);e.uniform4fv(this.addr,i)}function Fv(e,t){let i=ka(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Bv(e,t){let i=ka(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function zv(e,t){let i=ka(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function kv(e,t){e.uniform1iv(this.addr,t)}function Gv(e,t){e.uniform2iv(this.addr,t)}function Hv(e,t){e.uniform3iv(this.addr,t)}function Vv(e,t){e.uniform4iv(this.addr,t)}function Wv(e,t){e.uniform1uiv(this.addr,t)}function Xv(e,t){e.uniform2uiv(this.addr,t)}function jv(e,t){e.uniform3uiv(this.addr,t)}function qv(e,t){e.uniform4uiv(this.addr,t)}function Yv(e,t,i){let r=this.cache,a=t.length,s=Vn(i,a);Ut(r,s)||(e.uniform1iv(this.addr,s),Ot(r,s));let n;this.type===e.SAMPLER_2D_SHADOW?n=Wn(Zu):n=Ku;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||n,s[o])}function Jv(e,t,i){let r=this.cache,a=t.length,s=Vn(i,a);Ut(r,s)||(e.uniform1iv(this.addr,s),Ot(r,s));for(let n=0;n!==a;++n)i.setTexture3D(t[n]||ed,s[n])}function Kv(e,t,i){let r=this.cache,a=t.length,s=Vn(i,a);Ut(r,s)||(e.uniform1iv(this.addr,s),Ot(r,s));let n;this.type===e.SAMPLER_CUBE_SHADOW?n=Wn(Qu):n=td;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||n,s[o])}function Zv(e,t,i){let r=this.cache,a=t.length,s=Vn(i,a);Ut(r,s)||(e.uniform1iv(this.addr,s),Ot(r,s));for(let n=0;n!==a;++n)i.setTexture2DArray(t[n]||$u,s[n])}function Qv(e){switch(e){case 5126:return Dv;case 35664:return Iv;case 35665:return Uv;case 35666:return Ov;case 35674:return Fv;case 35675:return Bv;case 35676:return zv;case 5124:case 35670:return kv;case 35667:case 35671:return Gv;case 35668:case 35672:return Hv;case 35669:case 35673:return Vv;case 5125:return Wv;case 36294:return Xv;case 36295:return jv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return Zv}}var $v=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Nv(t.type)}},e_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qv(t.type)}},t_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let n=r[a];n.setValue(e,t[n.id],i)}}},Io=/(\w+)(\])?(\[|\.)?/g;function Pc(e,t){e.seq.push(t),e.map[t.id]=t}function i_(e,t,i){let r=e.name,a=r.length;for(Io.lastIndex=0;;){let s=Io.exec(r),n=Io.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&n+2===a){Pc(i,h===void 0?new $v(o,e,t):new e_(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new t_(o),Pc(i,c)),i=c}}}var Cn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let n=e.getActiveUniform(t,s),o=e.getUniformLocation(t,n.name);i_(n,o,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let n=t[a],o=i[n.id];o.needsUpdate!==!1&&n.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Nc(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var r_=37297,a_=0;function s_(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),s=Math.min(t+6,i.length);for(let n=a;n<s;n++){let o=n+1;r.push(`${o===t?">":" "} ${o}: ${i[n]}`)}return r.join(`
`)}var Dc=new Je;function n_(e){rt._getMatrix(Dc,rt.workingColorSpace,e);let t=`mat3( ${Dc.elements.map(i=>i.toFixed(4))} )`;switch(rt.getTransfer(e)){case In:return[t,"LinearTransferOETF"];case ft:return[t,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ic(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let n=parseInt(s[1]);return i.toUpperCase()+`

`+a+`

`+s_(e.getShaderSource(t),n)}else return a}function o_(e,t){let i=n_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l_={[jc]:"Linear",[qc]:"Reinhard",[Yc]:"Cineon",[Gn]:"ACESFilmic",[Kc]:"AgX",[Zc]:"Neutral",[Jc]:"Custom"};function h_(e,t){let i=l_[t];return i===void 0?(He("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Mn=new j;function c_(){rt.getLuminanceCoefficients(Mn);let e=Mn.x.toFixed(4),t=Mn.y.toFixed(4),i=Mn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(as).join(`
`)}function d_(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function p_(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let s=e.getActiveAttrib(t,a),n=s.name,o=1;s.type===e.FLOAT_MAT2&&(o=2),s.type===e.FLOAT_MAT3&&(o=3),s.type===e.FLOAT_MAT4&&(o=4),i[n]={type:s.type,location:e.getAttribLocation(t,n),locationSize:o}}return i}function as(e){return e!==""}function Uc(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Oc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rl(e){return e.replace(f_,m_)}function m_(e,t){let i=Ye[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rl(i)}var g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fc(e){return e.replace(g_,v_)}function v_(e,t,i,r){let a="";for(let s=parseInt(t);s<parseInt(i);s++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Bc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var __={[Sn]:"SHADOWMAP_TYPE_PCF",[is]:"SHADOWMAP_TYPE_VSM"};function x_(e){return __[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var M_={[Xr]:"ENVMAP_MODE_REFRACTION"};function S_(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":M_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var y_={[Xc]:"ENVMAP_BLENDING_MULTIPLY",[rp]:"ENVMAP_BLENDING_MIX",[ap]:"ENVMAP_BLENDING_ADD"};function T_(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":y_[e.combine]||"ENVMAP_BLENDING_NONE"}function w_(e,t,i,r){let a=e.getContext(),s=i.defines,n=i.vertexShader,o=i.fragmentShader,l=x_(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=S_(i),d=T_(i),u=u_(i),p=d_(s),g=a.createProgram(),_,v,m=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(as).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(as).join(`
`),v.length>0&&(v+=`
`)):(_=[Bc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),v=[Bc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==rr?"#define TONE_MAPPING":"",i.toneMapping!==rr?Ye.tonemapping_pars_fragment:"",i.toneMapping!==rr?h_("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,o_("linearToOutputTexel",i.outputColorSpace),c_(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(as).join(`
`)),n=Rl(n),n=Uc(n,i),n=Oc(n,i),o=Rl(o),o=Uc(o,i),o=Oc(o,i),n=Fc(n),o=Fc(o),i.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",i.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let T=m+_+n,L=m+v+o,y=Nc(a,a.VERTEX_SHADER,T),M=Nc(a,a.FRAGMENT_SHADER,L);a.attachShader(g,y),a.attachShader(g,M),i.index0AttributeName!==void 0?a.bindAttribLocation(g,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function S(N){if(e.debug.checkShaderErrors){let C=a.getProgramInfoLog(g)||"",P=a.getShaderInfoLog(y)||"",A=a.getShaderInfoLog(M)||"",R=C.trim(),I=P.trim(),k=A.trim(),O=!0,z=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(O=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,g,y,M);else{let B=Ic(a,y,"vertex"),U=Ic(a,M,"fragment");ke("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+R+`
`+B+`
`+U)}else R!==""?He("WebGLProgram: Program Info Log:",R):(I===""||k==="")&&(z=!1);z&&(N.diagnostics={runnable:O,programLog:R,vertexShader:{log:I,prefix:_},fragmentShader:{log:k,prefix:v}})}a.deleteShader(y),a.deleteShader(M),f=new Cn(a,g),x=p_(a,g)}let f;this.getUniforms=function(){return f===void 0&&S(this),f};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let E=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=a.getProgramParameter(g,r_)),E},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=a_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=M,this}var b_=0,E_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new A_(e),t.set(e,i)),i}},A_=class{constructor(e){this.id=b_++,this.code=e,this.usedTimes=0}};function R_(e){return e===jr||e===Ln||e===Pn}function C_(e,t,i,r,a,s){let n=new Fl,o=new E_,l=new Set,h=[],c=new Map,d=r.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function g(f,x,E,N,C,P){let A=N.fog,R=C.geometry,I=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?N.environment:null,k=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,O=t.get(f.envMap||I,k),z=u[f.type],B=r.precision;f.precision!==null&&(B=r.getMaxPrecision(f.precision),B!==f.precision&&He("WebGLProgram.getParameters:",f.precision,"not supported, using",B,"instead."));let U=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,J=U!==void 0?U.length:0,G=0;R.morphAttributes.position!==void 0&&(G=1),R.morphAttributes.normal!==void 0&&(G=2),R.morphAttributes.color!==void 0&&(G=3);let H,Y,q,te;if(z){let be=ki[z];H=be.vertexShader,Y=be.fragmentShader}else{H=f.vertexShader,Y=f.fragmentShader;let be=o.getVertexShaderStage(f),at=o.getFragmentShaderStage(f);o.update(f,be,at),q=be.id,te=at.id}let ie=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),Re=C.isInstancedMesh===!0,Be=C.isBatchedMesh===!0,ge=!!f.map,Ke=!!f.matcap,ae=!!O,he=ae&&O.isPMREMTexture===!0,ce=!!f.aoMap,Me=!!f.lightMap,Ce=!!f.bumpMap&&f.wireframe===!1,Pe=!!f.normalMap,Ie=!!f.displacementMap,et=!!f.emissiveMap,tt=!!f.metalnessMap,ot=!!f.roughnessMap,W=f.anisotropy>0,kt=f.clearcoat>0,Ze=f.diffuseRoughness>0,Lt=f.dispersion>0,me=f.retroreflectivity>0,pt=f.iridescence>0,ze=f.sheen>0,Xe=f.transmission>0,It=W&&!!f.anisotropyMap,D=kt&&!!f.clearcoatMap,w=kt&&!!f.clearcoatNormalMap,Z=kt&&!!f.clearcoatRoughnessMap,oe=Ze&&!!f.diffuseRoughnessMap,re=pt&&!!f.iridescenceMap,_e=pt&&!!f.iridescenceThicknessMap,ve=ze&&!!f.sheenColorMap,X=ze&&!!f.sheenRoughnessMap,le=!!f.specularMap,we=!!f.specularColorMap,Ue=!!f.specularIntensityMap,F=Xe&&!!f.transmissionMap,ue=Xe&&!!f.thicknessMap,se=!!f.gradientMap,fe=!!f.alphaMap,Ee=f.alphaTest>0,Te=!!f.alphaHash,ne=!!f.extensions,Oe=rr;f.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Oe=e.toneMapping);let it=he?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Fe={shaderID:z,shaderType:f.type,shaderName:f.name,vertexShader:H,fragmentShader:Y,defines:f.defines,customVertexShaderID:q,customFragmentShaderID:te,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:B,batching:Be,batchingColor:Be&&C._colorsTexture!==null,instancing:Re,instancingColor:Re&&C.instanceColor!==null,instancingMorph:Re&&C.morphTexture!==null,outputColorSpace:ie===null?e.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:ge,matcap:Ke,envMap:ae,envMapMode:ae&&O.mapping,envMapPMREM:he,envMapMaxLod:he?it.length-1:null,envMapSize:he?it[0].width:null,aoMap:ce,lightMap:Me,bumpMap:Ce,normalMap:Pe,displacementMap:Ie,emissiveMap:et,normalMapObjectSpace:Pe&&f.normalMapType===op,normalMapTangentSpace:Pe&&f.normalMapType===Sl,packedNormalMap:Pe&&f.normalMapType===Sl&&R_(f.normalMap.format),metalnessMap:tt,roughnessMap:ot,anisotropy:W,anisotropyMap:It,clearcoat:kt,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:Ze,diffuseRoughnessMap:oe,dispersion:Lt,retroreflection:me,iridescence:pt,iridescenceMap:re,iridescenceThicknessMap:_e,sheen:ze,sheenColorMap:ve,sheenRoughnessMap:X,specularMap:le,specularColorMap:we,specularIntensityMap:Ue,transmission:Xe,transmissionMap:F,thicknessMap:ue,gradientMap:se,opaque:f.transparent===!1&&f.blending===ss&&f.alphaToCoverage===!1,alphaMap:fe,alphaTest:Ee,alphaHash:Te,combine:f.combine,mapUv:ge&&p(f.map.channel),aoMapUv:ce&&p(f.aoMap.channel),lightMapUv:Me&&p(f.lightMap.channel),bumpMapUv:Ce&&p(f.bumpMap.channel),normalMapUv:Pe&&p(f.normalMap.channel),displacementMapUv:Ie&&p(f.displacementMap.channel),emissiveMapUv:et&&p(f.emissiveMap.channel),metalnessMapUv:tt&&p(f.metalnessMap.channel),roughnessMapUv:ot&&p(f.roughnessMap.channel),anisotropyMapUv:It&&p(f.anisotropyMap.channel),clearcoatMapUv:D&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:X&&p(f.sheenRoughnessMap.channel),specularMapUv:le&&p(f.specularMap.channel),specularColorMapUv:we&&p(f.specularColorMap.channel),specularIntensityMapUv:Ue&&p(f.specularIntensityMap.channel),transmissionMapUv:F&&p(f.transmissionMap.channel),thicknessMapUv:ue&&p(f.thicknessMap.channel),alphaMapUv:fe&&p(f.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Pe||W),vertexNormals:!!R.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!R.attributes.uv&&(ge||fe),fog:!!A,useFog:f.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||R.attributes.normal===void 0&&Pe===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:G,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(be=>be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:ge&&f.map.isVideoTexture===!0&&rt.getTransfer(f.map.colorSpace)===ft,decodeVideoTextureEmissive:et&&f.emissiveMap.isVideoTexture===!0&&rt.getTransfer(f.emissiveMap.colorSpace)===ft,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===fi,flipSided:f.side===qt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ne&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&f.extensions.multiDraw===!0||Be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function _(f){let x=[];if(f.shaderID?x.push(f.shaderID):(x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID)),f.defines!==void 0)for(let E in f.defines)x.push(E),x.push(f.defines[E]);return f.isRawShaderMaterial===!1&&(v(x,f),m(x,f)),x.push(f.customProgramCacheKey),x.join()}function v(f,x){f.push(x.precision),f.push(x.outputColorSpace),f.push(x.envMapMode),f.push(x.envMapPMREM),f.push(x.envMapMaxLod),f.push(x.envMapSize),f.push(x.mapUv),f.push(x.alphaMapUv),f.push(x.lightMapUv),f.push(x.aoMapUv),f.push(x.bumpMapUv),f.push(x.normalMapUv),f.push(x.displacementMapUv),f.push(x.emissiveMapUv),f.push(x.metalnessMapUv),f.push(x.roughnessMapUv),f.push(x.anisotropyMapUv),f.push(x.clearcoatMapUv),f.push(x.clearcoatNormalMapUv),f.push(x.clearcoatRoughnessMapUv),f.push(x.diffuseRoughnessMapUv),f.push(x.iridescenceMapUv),f.push(x.iridescenceThicknessMapUv),f.push(x.sheenColorMapUv),f.push(x.sheenRoughnessMapUv),f.push(x.specularMapUv),f.push(x.specularColorMapUv),f.push(x.specularIntensityMapUv),f.push(x.transmissionMapUv),f.push(x.thicknessMapUv),f.push(x.combine),f.push(x.fogExp2),f.push(x.sizeAttenuation),f.push(x.morphTargetsCount),f.push(x.numSunLights),f.push(x.numDirLights),f.push(x.numPointLights),f.push(x.numSpotLights),f.push(x.numSpotLightMaps),f.push(x.numHemiLights),f.push(x.numRectAreaLights),f.push(x.numSunLightShadows),f.push(x.numDirLightShadows),f.push(x.numPointLightShadows),f.push(x.numSpotLightShadows),f.push(x.numSpotLightShadowsWithMaps),f.push(x.numLightProbeGrids),f.push(x.shadowMapType),f.push(x.toneMapping),f.push(x.numClippingPlanes),f.push(x.numClipIntersection),f.push(x.depthPacking)}function m(f,x){n.disableAll(),x.instancing&&n.enable(0),x.instancingColor&&n.enable(1),x.instancingMorph&&n.enable(2),x.matcap&&n.enable(3),x.envMap&&n.enable(4),x.normalMapObjectSpace&&n.enable(5),x.normalMapTangentSpace&&n.enable(6),x.clearcoat&&n.enable(7),x.iridescence&&n.enable(8),x.alphaTest&&n.enable(9),x.vertexColors&&n.enable(10),x.vertexAlphas&&n.enable(11),x.vertexUv1s&&n.enable(12),x.vertexUv2s&&n.enable(13),x.vertexUv3s&&n.enable(14),x.vertexTangents&&n.enable(15),x.anisotropy&&n.enable(16),x.alphaHash&&n.enable(17),x.batching&&n.enable(18),x.dispersion&&n.enable(19),x.retroreflection&&n.enable(24),x.diffuseRoughness&&n.enable(25),x.batchingColor&&n.enable(20),x.gradientMap&&n.enable(21),x.packedNormalMap&&n.enable(22),x.vertexNormals&&n.enable(23),f.push(n.mask),n.disableAll(),x.fog&&n.enable(0),x.useFog&&n.enable(1),x.flatShading&&n.enable(2),x.logarithmicDepthBuffer&&n.enable(3),x.reversedDepthBuffer&&n.enable(4),x.skinning&&n.enable(5),x.morphTargets&&n.enable(6),x.morphNormals&&n.enable(7),x.morphColors&&n.enable(8),x.premultipliedAlpha&&n.enable(9),x.shadowMapEnabled&&n.enable(10),x.doubleSided&&n.enable(11),x.flipSided&&n.enable(12),x.useDepthPacking&&n.enable(13),x.dithering&&n.enable(14),x.transmission&&n.enable(15),x.sheen&&n.enable(16),x.opaque&&n.enable(17),x.pointsUvs&&n.enable(18),x.decodeVideoTexture&&n.enable(19),x.decodeVideoTextureEmissive&&n.enable(20),x.alphaToCoverage&&n.enable(21),x.numLightProbeGrids>0&&n.enable(22),x.hasPositionAttribute&&n.enable(23),f.push(n.mask)}function T(f){let x=u[f.type],E;if(x){let N=ki[x];E=Cf.clone(N.uniforms)}else E=f.uniforms;return E}function L(f,x){let E=c.get(x);return E!==void 0?++E.usedTimes:(E=new w_(e,x,f,a),h.push(E),c.set(x,E)),E}function y(f){if(--f.usedTimes===0){let x=h.indexOf(f);h[x]=h[h.length-1],h.pop(),c.delete(f.cacheKey),f.destroy()}}function M(f){o.remove(f)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:T,acquireProgram:L,releaseProgram:y,releaseShaderCache:M,programs:h,dispose:S}}function L_(){let e=new WeakMap;function t(n){return e.has(n)}function i(n){let o=e.get(n);return o===void 0&&(o={},e.set(n,o)),o}function r(n){e.delete(n)}function a(n,o,l){e.get(n)[o]=l}function s(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:s}}function P_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function zc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function kc(){let e=[],t=0,i=[],r=[],a=[];function s(){t=0,i.length=0,r.length=0,a.length=0}function n(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,_,v,m){let T=e[t];return T===void 0?(T={id:u.id,object:u,geometry:p,material:g,materialVariant:n(u),groupOrder:_,renderOrder:u.renderOrder,z:v,group:m},e[t]=T):(T.id=u.id,T.object=u,T.geometry=p,T.material=g,T.materialVariant=n(u),T.groupOrder=_,T.renderOrder=u.renderOrder,T.z=v,T.group=m),t++,T}function l(u,p,g,_,v,m,T){T.reversedDepth===!0&&(v=-v);let L=o(u,p,g,_,v,m);g.transmission>0?r.push(L):g.transparent===!0?a.push(L):i.push(L)}function h(u,p,g,_,v,m){let T=o(u,p,g,_,v,m);g.transmission>0?r.unshift(T):g.transparent===!0?a.unshift(T):i.unshift(T)}function c(u,p){i.length>1&&i.sort(u||P_),r.length>1&&r.sort(p||zc),a.length>1&&a.sort(p||zc)}function d(){for(let u=t,p=e.length;u<p;u++){let g=e[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:i,transmissive:r,transparent:a,init:s,push:l,unshift:h,finish:d,sort:c}}function N_(){let e=new WeakMap;function t(r,a){let s=e.get(r),n;return s===void 0?(n=new kc,e.set(r,[n])):a>=s.length?(n=new kc,s.push(n)):n=s[a],n}function i(){e=new WeakMap}return{get:t,dispose:i}}function D_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new j,color:new We};break;case"SpotLight":i={position:new j,direction:new j,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new j,color:new We,distance:0,decay:0};break;case"HemisphereLight":i={direction:new j,skyColor:new We,groundColor:new We};break;case"RectAreaLight":i={color:new We,position:new j,halfWidth:new j,halfHeight:new j};break}return e[t.id]=i,i}}}function I_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var U_=0;function O_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function F_(e){let t=new D_,i=I_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new j,s=new ht,n=new ht;function o(h){let c=0,d=0,u=0,p=0,g=0,_=0,v=0,m=0,T=0,L=0,y=0,M=0,S=0,f=0,x=0,E=0;h.sort(O_);for(let C=0,P=h.length;C<P;C++){let A=h[C],R=A.color,I=A.intensity,k=A.distance,O=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===jr?O=A.shadow.map.texture:O=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)c+=R.r*I,d+=R.g*I,u+=R.b*I;else if(A.isSunLight){let z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let B=A.shadow,U=i.get(A);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),r.sunShadow[g]=U,r.sunShadowMap[g]=O;let J=B.getViewportCount();for(let G=0;G<J;G++)r.sunShadowMatrix[_+G]=B.getMatrix(G),r.sunShadowCascade[_+G]=B._cascadeData[G];_+=J,g++}r.sun[p]=z,p++}else if(A.isDirectionalLight){let z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let B=A.shadow,U=i.get(A);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,r.directionalShadow[v]=U,r.directionalShadowMap[v]=O,r.directionalShadowMatrix[v]=A.shadow.matrix,M++}r.directional[v]=z,v++}else if(A.isSpotLight){let z=t.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(R).multiplyScalar(I),z.distance=k,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,r.spot[T]=z;let B=A.shadow;if(A.map&&(r.spotLightMap[x]=A.map,x++,B.updateMatrices(A),A.castShadow&&E++),r.spotLightMatrix[T]=B.matrix,A.castShadow){let U=i.get(A);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,r.spotShadow[T]=U,r.spotShadowMap[T]=O,f++}T++}else if(A.isRectAreaLight){let z=t.get(A);z.color.copy(R).multiplyScalar(I),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),r.rectArea[L]=z,L++}else if(A.isPointLight){let z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){let B=A.shadow,U=i.get(A);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,U.shadowCameraNear=B.camera.near,U.shadowCameraFar=B.camera.far,r.pointShadow[m]=U,r.pointShadowMap[m]=O,r.pointShadowMatrix[m]=A.shadow.matrix,S++}r.point[m]=z,m++}else if(A.isHemisphereLight){let z=t.get(A);z.skyColor.copy(A.color).multiplyScalar(I),z.groundColor.copy(A.groundColor).multiplyScalar(I),r.hemi[y]=z,y++}}L>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ye.LTC_FLOAT_1,r.rectAreaLTC2=ye.LTC_FLOAT_2):(r.rectAreaLTC1=ye.LTC_HALF_1,r.rectAreaLTC2=ye.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=d,r.ambient[2]=u;let N=r.hash;(N.sunLength!==p||N.directionalLength!==v||N.pointLength!==m||N.spotLength!==T||N.rectAreaLength!==L||N.hemiLength!==y||N.numSunShadows!==g||N.numDirectionalShadows!==M||N.numPointShadows!==S||N.numSpotShadows!==f||N.numSpotMaps!==x)&&(r.sun.length=p,r.directional.length=v,r.spot.length=T,r.rectArea.length=L,r.point.length=m,r.hemi.length=y,r.sunShadow.length=g,r.sunShadowMap.length=g,r.sunShadowMatrix.length=_,r.sunShadowCascade.length=_,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.directionalShadowMatrix.length=M,r.pointShadow.length=S,r.pointShadowMap.length=S,r.pointShadowMatrix.length=S,r.spotShadow.length=f,r.spotShadowMap.length=f,r.spotLightMatrix.length=f+x-E,r.spotLightMap.length=x,r.numSpotLightShadowsWithMaps=E,N.sunLength=p,N.directionalLength=v,N.pointLength=m,N.spotLength=T,N.rectAreaLength=L,N.hemiLength=y,N.numSunShadows=g,N.numDirectionalShadows=M,N.numPointShadows=S,N.numSpotShadows=f,N.numSpotMaps=x,r.version=U_++)}function l(h,c){let d=0,u=0,p=0,g=0,_=0,v=0,m=c.matrixWorldInverse;for(let T=0,L=h.length;T<L;T++){let y=h[T];if(y.isSunLight){let M=r.sun[d];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let M=r.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(m),u++}else if(y.isSpotLight){let M=r.spot[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let M=r.rectArea[_];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),n.identity(),s.copy(y.matrixWorld),s.premultiply(m),n.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(n),M.halfHeight.applyMatrix4(n),_++}else if(y.isPointLight){let M=r.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let M=r.hemi[v];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:r}}function Gc(e){let t=new F_(e),i=[],r=[],a=[];function s(d){c.camera=d,i.length=0,r.length=0,a.length=0}function n(d){d.isLightProbeGrid?a.push(d):i.push(d)}function o(d){r.push(d)}function l(){t.setup(i),a.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(i,d)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:h,pushLight:n,pushShadow:o}}function B_(e){let t=new WeakMap;function i(a,s=0){let n=t.get(a),o;return n===void 0?(o=new Gc(e),t.set(a,[o])):s>=n.length?(o=new Gc(e),n.push(o)):o=n[s],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,G_=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],H_=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Hc=new ht,es=new j,Uo=new j;function V_(e,t,i){let r=new Fn,a=new pe,s=new pe,n=new xt,o=new Df,l=new If,h={},c=i.maxTextureSize,d={[Wr]:qt,[qt]:Wr,[fi]:fi},u=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:z_,fragmentShader:k_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Pi;g.setAttribute("position",new sr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new je(g,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sn;let m=this.type;this.render=function(S,f,x){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===Bd&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sn);let E=e.getRenderTarget(),N=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),P=e.state;P.setBlending(ya),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let A=m!==this.type;A&&f.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(I=>I.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,I=S.length;R<I;R++){let k=S[R],O=k.shadow;if(O===void 0){He("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;a.copy(O.mapSize);let z=O.getFrameExtents();a.multiply(z),s.copy(O.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(s.x=Math.floor(c/z.x),a.x=s.x*z.x,O.mapSize.x=s.x),a.y>c&&(s.y=Math.floor(c/z.y),a.y=s.y*z.y,O.mapSize.y=s.y));let B=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=B,O.map===null||A===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===is){if(k.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Hi(a.x,a.y,{format:jr,type:Wi,minFilter:si,magFilter:si,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new Da(a.x,a.y,ai),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=nr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ct,O.map.depthTexture.magFilter=Ct}else k.isPointLight?(O.map=new jl(a.x),O.map.depthTexture=new xu(a.x,Vi)):(O.map=new Hi(a.x,a.y),O.map.depthTexture=new Da(a.x,a.y,Vi)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=nr,this.type===Sn?(O.map.depthTexture.compareFunction=B?nu:su,O.map.depthTexture.minFilter=si,O.map.depthTexture.magFilter=si):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ct,O.map.depthTexture.magFilter=Ct);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==a.x||O.map.height!==a.y)&&O.map.setSize(a.x,a.y);let U=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,x);let J=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:x.layers;for(let G=0;G<U;G++){let H=O.getCamera(G);if(k.isPointLight){let Y=O.camera,q=O.matrix,te=k.distance||Y.far;te!==Y.far&&(Y.far=te,Y.updateProjectionMatrix()),es.setFromMatrixPosition(k.matrixWorld),Y.position.copy(es),Uo.copy(Y.position),Uo.add(G_[G]),Y.up.copy(H_[G]),Y.lookAt(Uo),Y.updateMatrixWorld(),q.makeTranslation(-es.x,-es.y,-es.z),Hc.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Hc,Y.coordinateSystem,Y.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,G),e.clear();else{G===0&&(e.setRenderTarget(O.map),e.clear());let Y=O.getViewport(G);n.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),P.viewport(n)}r=O.getFrustum(G),y(f,x,H,k,J,this.type)}O.isPointLightShadow!==!0&&this.type===is&&T(O,x),O.needsUpdate=!1}m=this.type,v.needsUpdate=!1,e.setRenderTarget(E,N,C)};function T(S,f){let x=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Hi(a.x,a.y,{format:jr,type:Wi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(f,null,x,u,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(f,null,x,p,_,null)}function L(S,f,x,E){let N=null,C=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)N=C;else if(N=x.isPointLight===!0?l:o,e.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let P=N.uuid,A=f.uuid,R=h[P];R===void 0&&(R={},h[P]=R);let I=R[A];I===void 0&&(I=N.clone(),R[A]=I,f.addEventListener("dispose",M)),N=I}if(N.visible=f.visible,N.wireframe=f.wireframe,E===is?N.side=f.shadowSide!==null?f.shadowSide:f.side:N.side=f.shadowSide!==null?f.shadowSide:d[f.side],N.alphaMap=f.alphaMap,N.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,N.map=f.map,N.clipShadows=f.clipShadows,N.clippingPlanes=f.clippingPlanes,N.clipIntersection=f.clipIntersection,N.displacementMap=f.displacementMap,N.displacementScale=f.displacementScale,N.displacementBias=f.displacementBias,N.wireframeLinewidth=f.wireframeLinewidth,N.linewidth=f.linewidth,x.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let P=e.properties.get(N);P.light=x}return N}function y(S,f,x,E,N,C){if(S.visible===!1)return;if(S.layers.test(N)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===is)&&(!S.frustumCulled||S.intersectsFrustum(r))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);let A=t.update(S),R=S.material;if(Array.isArray(R)){let I=A.groups;for(let k=0,O=I.length;k<O;k++){let z=I[k],B=R[z.materialIndex];if(B&&B.visible){let U=L(S,B,E,C);S.onBeforeShadow(e,S,f,x,A,U,z),e.renderBufferDirect(x,null,A,U,S,z),S.onAfterShadow(e,S,f,x,A,U,z)}}}else if(R.visible){let I=L(S,R,E,C);S.onBeforeShadow(e,S,f,x,A,I,null),e.renderBufferDirect(x,null,A,I,S,null),S.onAfterShadow(e,S,f,x,A,I,null)}}let P=S.children;for(let A=0,R=P.length;A<R;A++)y(P[A],f,x,E,N,C)}function M(S){S.target.removeEventListener("dispose",M);for(let f in h){let x=h[f],E=S.target.uuid;E in x&&(x[E].dispose(),delete x[E])}}}function W_(e,t){function i(){let F=!1,ue=new xt,se=null,fe=new xt(0,0,0,0);return{setMask:function(Ee){se!==Ee&&!F&&(e.colorMask(Ee,Ee,Ee,Ee),se=Ee)},setLocked:function(Ee){F=Ee},setClear:function(Ee,Te,ne,Oe,it){it===!0&&(Ee*=Oe,Te*=Oe,ne*=Oe),ue.set(Ee,Te,ne,Oe),fe.equals(ue)===!1&&(e.clearColor(Ee,Te,ne,Oe),fe.copy(ue))},reset:function(){F=!1,se=null,fe.set(-1,0,0,0)}}}function r(){let F=!1,ue=!1,se=null,fe=null,Ee=null;return{setReversed:function(Te){if(ue!==Te){let ne=t.get("EXT_clip_control");Te?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),ue=Te;let Oe=Ee;Ee=null,this.setClear(Oe)}},getReversed:function(){return ue},setTest:function(Te){Te?ee(e.DEPTH_TEST):Re(e.DEPTH_TEST)},setMask:function(Te){se!==Te&&!F&&(e.depthMask(Te),se=Te)},setFunc:function(Te){if(ue&&(Te=Mp[Te]),fe!==Te){switch(Te){case Oo:e.depthFunc(e.NEVER);break;case Fo:e.depthFunc(e.ALWAYS);break;case Bo:e.depthFunc(e.LESS);break;case ls:e.depthFunc(e.LEQUAL);break;case zo:e.depthFunc(e.EQUAL);break;case ko:e.depthFunc(e.GEQUAL);break;case Go:e.depthFunc(e.GREATER);break;case Ho:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=Te}},setLocked:function(Te){F=Te},setClear:function(Te){Ee!==Te&&(Ee=Te,ue&&(Te=1-Te),e.clearDepth(Te))},reset:function(){F=!1,se=null,fe=null,Ee=null,ue=!1}}}function a(){let F=!1,ue=null,se=null,fe=null,Ee=null,Te=null,ne=null,Oe=null,it=null;return{setTest:function(Fe){F||(Fe?ee(e.STENCIL_TEST):Re(e.STENCIL_TEST))},setMask:function(Fe){ue!==Fe&&!F&&(e.stencilMask(Fe),ue=Fe)},setFunc:function(Fe,be,at){(se!==Fe||fe!==be||Ee!==at)&&(e.stencilFunc(Fe,be,at),se=Fe,fe=be,Ee=at)},setOp:function(Fe,be,at){(Te!==Fe||ne!==be||Oe!==at)&&(e.stencilOp(Fe,be,at),Te=Fe,ne=be,Oe=at)},setLocked:function(Fe){F=Fe},setClear:function(Fe){it!==Fe&&(e.clearStencil(Fe),it=Fe)},reset:function(){F=!1,ue=null,se=null,fe=null,Ee=null,Te=null,ne=null,Oe=null,it=null}}}let s=new i,n=new r,o=new a,l={},h=new WeakMap,c={},d={},u={},p=new WeakMap,g=[],_=null,v=!1,m=null,T=null,L=null,y=null,M=null,S=null,f=null,x=new We(0,0,0),E=0,N=!1,C=null,P=null,A=null,R=null,I=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,z=0,B=e.getParameter(e.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=z>=2);let U=null,J={},G=e.getParameter(e.SCISSOR_BOX),H=e.getParameter(e.VIEWPORT),Y=new xt().fromArray(G),q=new xt().fromArray(H);function te(F,ue,se,fe){let Ee=new Uint8Array(4),Te=e.createTexture();e.bindTexture(F,Te),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ne=0;ne<se;ne++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(ue,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,Ee):e.texImage2D(ue+ne,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ee);return Te}let ie={};ie[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),n.setClear(1),o.setClear(0),ee(e.DEPTH_TEST),n.setFunc(ls),Pe(!1),Ie(Ch),ee(e.CULL_FACE),Me(ya);function ee(F){c[F]!==!0&&(e.enable(F),c[F]=!0)}function Re(F){c[F]!==!1&&(e.disable(F),c[F]=!1)}function Be(F,ue){return F===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===ue&&u[e.READ_FRAMEBUFFER]===ue?!1:(e.bindFramebuffer(e.FRAMEBUFFER,ue),u[e.DRAW_FRAMEBUFFER]=ue,u[e.READ_FRAMEBUFFER]=ue,!0):u[F]===ue?!1:(e.bindFramebuffer(F,ue),u[F]=ue,!0)}function ge(F){return F===e.FRAMEBUFFER&&(F=e.DRAW_FRAMEBUFFER),u[F]||null}function Ke(F,ue){let se=g,fe=!1;if(F){se=p.get(ue),se===void 0&&(se=[],p.set(ue,se));let Ee=F.textures;if(se.length!==Ee.length||se[0]!==e.COLOR_ATTACHMENT0){for(let Te=0,ne=Ee.length;Te<ne;Te++)se[Te]=e.COLOR_ATTACHMENT0+Te;se.length=Ee.length,fe=!0}}else se[0]!==e.BACK&&(se[0]=e.BACK,fe=!0);fe&&e.drawBuffers(se)}function ae(F){return _!==F?(e.useProgram(F),_=F,!0):!1}let he={[xa]:e.FUNC_ADD,[kd]:e.FUNC_SUBTRACT,[Gd]:e.FUNC_REVERSE_SUBTRACT};he[Hd]=e.MIN,he[Vd]=e.MAX;let ce={[Wd]:e.ZERO,[Xd]:e.ONE,[jd]:e.SRC_COLOR,[Vc]:e.SRC_ALPHA,[Qd]:e.SRC_ALPHA_SATURATE,[Kd]:e.DST_COLOR,[Yd]:e.DST_ALPHA,[qd]:e.ONE_MINUS_SRC_COLOR,[Wc]:e.ONE_MINUS_SRC_ALPHA,[Zd]:e.ONE_MINUS_DST_COLOR,[Jd]:e.ONE_MINUS_DST_ALPHA,[$d]:e.CONSTANT_COLOR,[ep]:e.ONE_MINUS_CONSTANT_COLOR,[tp]:e.CONSTANT_ALPHA,[ip]:e.ONE_MINUS_CONSTANT_ALPHA};function Me(F,ue,se,fe,Ee,Te,ne,Oe,it,Fe){if(F===ya){v===!0&&(Re(e.BLEND),v=!1);return}if(v===!1&&(ee(e.BLEND),v=!0),F!==zd){if(F!==m||Fe!==N){if((T!==xa||M!==xa)&&(e.blendEquation(e.FUNC_ADD),T=xa,M=xa),Fe)switch(F){case ss:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ca:e.blendFunc(e.ONE,e.ONE);break;case Lh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ph:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ke("WebGLState: Invalid blending: ",F);break}else switch(F){case ss:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ca:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Lh:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",F);break}L=null,y=null,S=null,f=null,x.set(0,0,0),E=0,m=F,N=Fe}return}Ee=Ee||ue,Te=Te||se,ne=ne||fe,(ue!==T||Ee!==M)&&(e.blendEquationSeparate(he[ue],he[Ee]),T=ue,M=Ee),(se!==L||fe!==y||Te!==S||ne!==f)&&(e.blendFuncSeparate(ce[se],ce[fe],ce[Te],ce[ne]),L=se,y=fe,S=Te,f=ne),(Oe.equals(x)===!1||it!==E)&&(e.blendColor(Oe.r,Oe.g,Oe.b,it),x.copy(Oe),E=it),m=F,N=!1}function Ce(F,ue){F.side===fi?Re(e.CULL_FACE):ee(e.CULL_FACE);let se=F.side===qt;ue&&(se=!se),Pe(se),F.blending===ss&&F.transparent===!1?Me(ya):Me(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),n.setFunc(F.depthFunc),n.setTest(F.depthTest),n.setMask(F.depthWrite),s.setMask(F.colorWrite);let fe=F.stencilWrite;o.setTest(fe),fe&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),tt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ee(e.SAMPLE_ALPHA_TO_COVERAGE):Re(e.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(F){C!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),C=F)}function Ie(F){F!==Od?(ee(e.CULL_FACE),F!==P&&(F===Ch?e.cullFace(e.BACK):F===Fd?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Re(e.CULL_FACE),P=F}function et(F){F!==A&&(O&&e.lineWidth(F),A=F)}function tt(F,ue,se){F?(ee(e.POLYGON_OFFSET_FILL),(R!==ue||I!==se)&&(R=ue,I=se,n.getReversed()&&(ue=-ue,se=-se),e.polygonOffset(ue,se))):Re(e.POLYGON_OFFSET_FILL)}function ot(F){F?ee(e.SCISSOR_TEST):Re(e.SCISSOR_TEST)}function W(F){F===void 0&&(F=e.TEXTURE0+k-1),U!==F&&(e.activeTexture(F),U=F)}function kt(F,ue,se){se===void 0&&(U===null?se=e.TEXTURE0+k-1:se=U);let fe=J[se];fe===void 0&&(fe={type:void 0,texture:void 0},J[se]=fe),(fe.type!==F||fe.texture!==ue)&&(U!==se&&(e.activeTexture(se),U=se),e.bindTexture(F,ue||ie[F]),fe.type=F,fe.texture=ue)}function Ze(){let F=J[U];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Lt(){try{e.compressedTexImage2D(...arguments)}catch(F){ke("WebGLState:",F)}}function me(){try{e.compressedTexImage3D(...arguments)}catch(F){ke("WebGLState:",F)}}function pt(){try{e.texSubImage2D(...arguments)}catch(F){ke("WebGLState:",F)}}function ze(){try{e.texSubImage3D(...arguments)}catch(F){ke("WebGLState:",F)}}function Xe(){try{e.compressedTexSubImage2D(...arguments)}catch(F){ke("WebGLState:",F)}}function It(){try{e.compressedTexSubImage3D(...arguments)}catch(F){ke("WebGLState:",F)}}function D(){try{e.texStorage2D(...arguments)}catch(F){ke("WebGLState:",F)}}function w(){try{e.texStorage3D(...arguments)}catch(F){ke("WebGLState:",F)}}function Z(){try{e.texImage2D(...arguments)}catch(F){ke("WebGLState:",F)}}function oe(){try{e.texImage3D(...arguments)}catch(F){ke("WebGLState:",F)}}function re(F){return d[F]!==void 0?d[F]:e.getParameter(F)}function _e(F,ue){d[F]!==ue&&(e.pixelStorei(F,ue),d[F]=ue)}function ve(F){Y.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),Y.copy(F))}function X(F){q.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),q.copy(F))}function le(F,ue){let se=h.get(ue);se===void 0&&(se=new WeakMap,h.set(ue,se));let fe=se.get(F);fe===void 0&&(fe=e.getUniformBlockIndex(ue,F.name),e.uniformBlockBinding(ue,fe,fe),se.set(F,fe))}function we(F,ue,se){let fe=h.get(ue).get(F);l[fe]!==se&&(e.bindBufferBase(e.UNIFORM_BUFFER,fe,se),l[fe]=se)}function Ue(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),n.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},d={},U=null,J={},u={},l={},p=new WeakMap,g=[],_=null,v=!1,m=null,T=null,L=null,y=null,M=null,S=null,f=null,x=new We(0,0,0),E=0,N=!1,C=null,P=null,A=null,R=null,I=null,Y.set(0,0,e.canvas.width,e.canvas.height),q.set(0,0,e.canvas.width,e.canvas.height),s.reset(),n.reset(),o.reset()}return{buffers:{color:s,depth:n,stencil:o},enable:ee,disable:Re,bindFramebuffer:Be,getBoundFramebuffer:ge,drawBuffers:Ke,useProgram:ae,setBlending:Me,setMaterial:Ce,setFlipSided:Pe,setCullFace:Ie,setLineWidth:et,setPolygonOffset:tt,setScissorTest:ot,activeTexture:W,bindTexture:kt,unbindTexture:Ze,compressedTexImage2D:Lt,compressedTexImage3D:me,texImage2D:Z,texImage3D:oe,pixelStorei:_e,getParameter:re,updateUBOMapping:le,uniformBlockBinding:we,texStorage2D:D,texStorage3D:w,texSubImage2D:pt,texSubImage3D:ze,compressedTexSubImage2D:Xe,compressedTexSubImage3D:It,scissor:ve,viewport:X,reset:Ue}}function X_(e,t,i,r,a,s,n){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new pe,c=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,_=new FinalizationRegistry(D=>g.delete(D)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,w){return v?new OffscreenCanvas(D,w):On("canvas")}function T(D,w,Z){let oe=1,re=It(D);if((re.width>Z||re.height>Z)&&(oe=Z/Math.max(re.width,re.height)),oe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let _e=Math.floor(oe*re.width),ve=Math.floor(oe*re.height);u===void 0&&(u=m(_e,ve));let X=w?m(_e,ve):u;return X.width=_e,X.height=ve,X.getContext("2d").drawImage(D,0,0,_e,ve),He("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+_e+"x"+ve+")."),X}else return"data"in D&&He("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function L(D){return D.type===ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function y(D){e.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?e.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(D,w,Z,oe,re,_e=!1){if(D!==null){if(e[D]!==void 0)return e[D];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ve;oe&&(ve=t.get("EXT_texture_norm16"),ve||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=w;if(w===e.RED&&(Z===e.FLOAT&&(X=e.R32F),Z===e.HALF_FLOAT&&(X=e.R16F),Z===e.UNSIGNED_BYTE&&(X=e.R8),Z===e.UNSIGNED_SHORT&&ve&&(X=ve.R16_EXT),Z===e.SHORT&&ve&&(X=ve.R16_SNORM_EXT)),w===e.RED_INTEGER&&(Z===e.UNSIGNED_BYTE&&(X=e.R8UI),Z===e.UNSIGNED_SHORT&&(X=e.R16UI),Z===e.UNSIGNED_INT&&(X=e.R32UI),Z===e.BYTE&&(X=e.R8I),Z===e.SHORT&&(X=e.R16I),Z===e.INT&&(X=e.R32I)),w===e.RG&&(Z===e.FLOAT&&(X=e.RG32F),Z===e.HALF_FLOAT&&(X=e.RG16F),Z===e.UNSIGNED_BYTE&&(X=e.RG8),Z===e.UNSIGNED_SHORT&&ve&&(X=ve.RG16_EXT),Z===e.SHORT&&ve&&(X=ve.RG16_SNORM_EXT)),w===e.RG_INTEGER&&(Z===e.UNSIGNED_BYTE&&(X=e.RG8UI),Z===e.UNSIGNED_SHORT&&(X=e.RG16UI),Z===e.UNSIGNED_INT&&(X=e.RG32UI),Z===e.BYTE&&(X=e.RG8I),Z===e.SHORT&&(X=e.RG16I),Z===e.INT&&(X=e.RG32I)),w===e.RGB_INTEGER&&(Z===e.UNSIGNED_BYTE&&(X=e.RGB8UI),Z===e.UNSIGNED_SHORT&&(X=e.RGB16UI),Z===e.UNSIGNED_INT&&(X=e.RGB32UI),Z===e.BYTE&&(X=e.RGB8I),Z===e.SHORT&&(X=e.RGB16I),Z===e.INT&&(X=e.RGB32I)),w===e.RGBA_INTEGER&&(Z===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),Z===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),Z===e.UNSIGNED_INT&&(X=e.RGBA32UI),Z===e.BYTE&&(X=e.RGBA8I),Z===e.SHORT&&(X=e.RGBA16I),Z===e.INT&&(X=e.RGBA32I)),w===e.RGB&&(Z===e.UNSIGNED_SHORT&&ve&&(X=ve.RGB16_EXT),Z===e.SHORT&&ve&&(X=ve.RGB16_SNORM_EXT),Z===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),Z===e.UNSIGNED_INT_10F_11F_11F_REV&&(X=e.R11F_G11F_B10F)),w===e.RGBA){let le=_e?In:rt.getTransfer(re);Z===e.FLOAT&&(X=e.RGBA32F),Z===e.HALF_FLOAT&&(X=e.RGBA16F),Z===e.UNSIGNED_BYTE&&(X=le===ft?e.SRGB8_ALPHA8:e.RGBA8),Z===e.UNSIGNED_SHORT&&ve&&(X=ve.RGBA16_EXT),Z===e.SHORT&&ve&&(X=ve.RGBA16_SNORM_EXT),Z===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),Z===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function f(D,w){let Z;return D?w===null||w===Vi||w===La?Z=e.DEPTH24_STENCIL8:w===ai?Z=e.DEPTH32F_STENCIL8:w===cs&&(Z=e.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Vi||w===La?Z=e.DEPTH_COMPONENT24:w===ai?Z=e.DEPTH_COMPONENT32F:w===cs&&(Z=e.DEPTH_COMPONENT16),Z}function x(D,w){return L(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ct&&D.minFilter!==si?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function E(D){let w=new WeakRef(D);r.get(D).__ref=w,g.add(w),_.register(D,w,w)}function N(D){let w=r.get(D).__ref;w!==void 0&&(g.delete(w),_.unregister(w))}function C(D){A(D.target)}function P(D){R(D.target)}function A(D){D.removeEventListener("dispose",C),N(D),k(D),D.isVideoTexture&&c.delete(D),D.isHTMLTexture&&d.delete(D)}function R(D){D.removeEventListener("dispose",P),N(D),z(D)}function I(){for(let D of g){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?R(w):A(w))}g.clear(),d.clear()}function k(D){let w=r.get(D);if(w.__webglInit===void 0)return;let Z=D.source,oe=p.get(Z);if(oe){let re=oe[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&O(D),Object.keys(oe).length===0&&p.delete(Z)}r.remove(D)}function O(D){let w=r.get(D);e.deleteTexture(w.__webglTexture);let Z=D.source,oe=p.get(Z);delete oe[w.__cacheKey],n.memory.textures--}function z(D){let w=r.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Z=D.depthTexture;if(Z&&Z.renderTarget===D&&A(Z),D.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let _e=0;_e<w.__webglFramebuffer[re].length;_e++)e.deleteFramebuffer(w.__webglFramebuffer[re][_e]);else e.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)e.deleteFramebuffer(w.__webglFramebuffer[re]);else e.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&e.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&e.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&e.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let oe=D.textures;for(let re=0,_e=oe.length;re<_e;re++){let ve=r.get(oe[re]);ve.__webglTexture&&(e.deleteTexture(ve.__webglTexture),n.memory.textures--),r.remove(oe[re])}r.remove(D)}let B=0;function U(){B=0}function J(){return B}function G(D){B=D}function H(){let D=B;return D>=a.maxTextures&&He("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+a.maxTextures),B+=1,D}function Y(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function q(D,w){let Z=r.get(D);if(D.isVideoTexture&&ze(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){let oe=D.image;if(oe===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(Z,D,w);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,Z.__webglTexture,e.TEXTURE0+w)}function te(D,w){let Z=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){Me(Z,D,w);return}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,Z.__webglTexture,e.TEXTURE0+w)}function ie(D,w){let Z=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){Me(Z,D,w);return}i.bindTexture(e.TEXTURE_3D,Z.__webglTexture,e.TEXTURE0+w)}function ee(D,w){let Z=r.get(D);if(D.version>0&&Z.__version!==D.version){Ce(Z,D,w);return}i.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture,e.TEXTURE0+w)}let Re={[hs]:e.REPEAT,[ir]:e.CLAMP_TO_EDGE,[Vo]:e.MIRRORED_REPEAT},Be={[Ct]:e.NEAREST,[ro]:e.NEAREST_MIPMAP_NEAREST,[Nh]:e.NEAREST_MIPMAP_LINEAR,[si]:e.LINEAR,[sp]:e.LINEAR_MIPMAP_NEAREST,[Tr]:e.LINEAR_MIPMAP_LINEAR},ge={[hp]:e.NEVER,[ou]:e.ALWAYS,[cp]:e.LESS,[su]:e.LEQUAL,[up]:e.EQUAL,[nu]:e.GEQUAL,[dp]:e.GREATER,[pp]:e.NOTEQUAL};function Ke(D,w){let Z=w.magFilter,oe=w.minFilter;if(w.type===ai&&w.format!==nr&&w.format!==tr&&t.has("OES_texture_float_linear")===!1&&((Z!==Ct||oe!==Ct&&oe!==ro)&&Li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Ct,oe=oe!==Ct&&oe!==si&&w.mipmaps.length>0?ro:Ct),e.texParameteri(D,e.TEXTURE_WRAP_S,Re[w.wrapS]),e.texParameteri(D,e.TEXTURE_WRAP_T,Re[w.wrapT]),(D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)&&e.texParameteri(D,e.TEXTURE_WRAP_R,Re[w.wrapR]),e.texParameteri(D,e.TEXTURE_MAG_FILTER,Be[Z]),e.texParameteri(D,e.TEXTURE_MIN_FILTER,Be[oe]),w.compareFunction&&(e.texParameteri(D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(D,e.TEXTURE_COMPARE_FUNC,ge[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ct||w.minFilter!==Nh&&w.minFilter!==Tr||w.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){let re=t.get("EXT_texture_filter_anisotropic");e.texParameterf(D,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,a.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function ae(D,w){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",C),E(w));let oe=w.source,re=p.get(oe);re===void 0&&(re={},p.set(oe,re));let _e=Y(w);if(_e!==D.__cacheKey){re[_e]===void 0&&(re[_e]={texture:e.createTexture(),usedTimes:0},n.memory.textures++,Z=!0),re[_e].usedTimes++;let ve=re[D.__cacheKey];ve!==void 0&&(re[D.__cacheKey].usedTimes--,ve.usedTimes===0&&O(w)),D.__cacheKey=_e,D.__webglTexture=re[_e].texture}return Z}function he(D,w,Z){return Math.floor(Math.floor(D/Z)/w)}function ce(D,w,Z,oe){let re=D.updateRanges;if(re.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,w.width,w.height,Z,oe,w.data);else{re.sort((we,Ue)=>we.start-Ue.start);let _e=0;for(let we=1;we<re.length;we++){let Ue=re[_e],F=re[we],ue=Ue.start+Ue.count,se=he(F.start,w.width,4),fe=he(Ue.start,w.width,4);F.start<=ue+1&&se===fe&&he(F.start+F.count-1,w.width,4)===se?Ue.count=Math.max(Ue.count,F.start+F.count-Ue.start):(++_e,re[_e]=F)}re.length=_e+1;let ve=i.getParameter(e.UNPACK_ROW_LENGTH),X=i.getParameter(e.UNPACK_SKIP_PIXELS),le=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,w.width);for(let we=0,Ue=re.length;we<Ue;we++){let F=re[we],ue=Math.floor(F.start/4),se=Math.ceil(F.count/4),fe=ue%w.width,Ee=Math.floor(ue/w.width),Te=se;i.pixelStorei(e.UNPACK_SKIP_PIXELS,fe),i.pixelStorei(e.UNPACK_SKIP_ROWS,Ee),i.texSubImage2D(e.TEXTURE_2D,0,fe,Ee,Te,1,Z,oe,w.data)}D.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,ve),i.pixelStorei(e.UNPACK_SKIP_PIXELS,X),i.pixelStorei(e.UNPACK_SKIP_ROWS,le)}}function Me(D,w,Z){let oe=e.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(oe=e.TEXTURE_2D_ARRAY),w.isData3DTexture&&(oe=e.TEXTURE_3D);let re=ae(D,w),_e=w.source;i.bindTexture(oe,D.__webglTexture,e.TEXTURE0+Z);let ve=r.get(_e);if(_e.version!==ve.__version||re===!0){if(i.activeTexture(e.TEXTURE0+Z),!(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)){let ne=rt.getPrimaries(rt.workingColorSpace),Oe=w.colorSpace===Sr?null:rt.getPrimaries(w.colorSpace),it=w.colorSpace===Sr||ne===Oe?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}i.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment);let X=T(w.image,!1,a.maxTextureSize);X=Xe(w,X);let le=s.convert(w.format,w.colorSpace),we=s.convert(w.type),Ue=S(w.internalFormat,le,we,w.normalized,w.colorSpace,w.isVideoTexture);Ke(oe,w);let F,ue=w.mipmaps,se=w.isVideoTexture!==!0,fe=ve.__version===void 0||re===!0,Ee=_e.dataReady,Te=x(w,X);if(w.isDepthTexture)Ue=f(w.format===tr,w.type),fe&&(se?i.texStorage2D(e.TEXTURE_2D,1,Ue,X.width,X.height):i.texImage2D(e.TEXTURE_2D,0,Ue,X.width,X.height,0,le,we,null));else if(w.isDataTexture)if(ue.length>0){se&&fe&&i.texStorage2D(e.TEXTURE_2D,Te,Ue,ue[0].width,ue[0].height);for(let ne=0,Oe=ue.length;ne<Oe;ne++)F=ue[ne],se?Ee&&i.texSubImage2D(e.TEXTURE_2D,ne,0,0,F.width,F.height,le,we,F.data):i.texImage2D(e.TEXTURE_2D,ne,Ue,F.width,F.height,0,le,we,F.data);w.generateMipmaps=!1}else se?(fe&&i.texStorage2D(e.TEXTURE_2D,Te,Ue,X.width,X.height),Ee&&ce(w,X,le,we)):i.texImage2D(e.TEXTURE_2D,0,Ue,X.width,X.height,0,le,we,X.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){se&&fe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Te,Ue,ue[0].width,ue[0].height,X.depth);for(let ne=0,Oe=ue.length;ne<Oe;ne++)if(F=ue[ne],w.format!==Gi)if(le!==null)if(se){if(Ee)if(w.layerUpdates.size>0){let it=Sc(F.width,F.height,w.format,w.type);for(let Fe of w.layerUpdates){let be=F.data.subarray(Fe*it/F.data.BYTES_PER_ELEMENT,(Fe+1)*it/F.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,Fe,F.width,F.height,1,le,be)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,F.width,F.height,X.depth,le,F.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ne,Ue,F.width,F.height,X.depth,0,F.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?Ee&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,F.width,F.height,X.depth,le,we,F.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ne,Ue,F.width,F.height,X.depth,0,le,we,F.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{se&&fe&&i.texStorage2D(e.TEXTURE_2D,Te,Ue,ue[0].width,ue[0].height);for(let ne=0,Oe=ue.length;ne<Oe;ne++)F=ue[ne],w.format!==Gi?le!==null?se?Ee&&i.compressedTexSubImage2D(e.TEXTURE_2D,ne,0,0,F.width,F.height,le,F.data):i.compressedTexImage2D(e.TEXTURE_2D,ne,Ue,F.width,F.height,0,F.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?Ee&&i.texSubImage2D(e.TEXTURE_2D,ne,0,0,F.width,F.height,le,we,F.data):i.texImage2D(e.TEXTURE_2D,ne,Ue,F.width,F.height,0,le,we,F.data)}else if(w.isDataArrayTexture)if(se){if(fe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Te,Ue,X.width,X.height,X.depth),Ee)if(w.layerUpdates.size>0){let ne=Sc(X.width,X.height,w.format,w.type);for(let Oe of w.layerUpdates){let it=X.data.subarray(Oe*ne/X.data.BYTES_PER_ELEMENT,(Oe+1)*ne/X.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Oe,X.width,X.height,1,le,we,it)}w.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,le,we,X.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Ue,X.width,X.height,X.depth,0,le,we,X.data);else if(w.isData3DTexture)se?(fe&&i.texStorage3D(e.TEXTURE_3D,Te,Ue,X.width,X.height,X.depth),Ee&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,le,we,X.data)):i.texImage3D(e.TEXTURE_3D,0,Ue,X.width,X.height,X.depth,0,le,we,X.data);else if(w.isFramebufferTexture){if(fe)if(se)i.texStorage2D(e.TEXTURE_2D,Te,Ue,X.width,X.height);else{let ne=X.width,Oe=X.height;for(let it=0;it<Te;it++)i.texImage2D(e.TEXTURE_2D,it,Ue,ne,Oe,0,le,we,null),ne>>=1,Oe>>=1}}else if(w.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let ne=e.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==ne){ne.appendChild(X),d.add(w),ne.onpaint=be=>{let at=be.changedElements;for(let mt of d)at.includes(mt.image)&&(mt.needsUpdate=!0)},ne.requestPaint();return}let Oe;try{Oe=ne.getElementImageDefaultSize(X)}catch(be){if(be.name!=="InvalidStateError")throw be;ne.requestPaint();return}let it=Math.ceil(Oe.width),Fe=Math.ceil(Oe.height);if(it===0||Fe===0)return;(fe||D.__width!==it||D.__height!==Fe)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,it,Fe,0,e.RGBA,e.UNSIGNED_BYTE,null),D.__width=it,D.__height=Fe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,X,{width:it,height:Fe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ue.length>0){if(se&&fe){let ne=It(ue[0]);i.texStorage2D(e.TEXTURE_2D,Te,Ue,ne.width,ne.height)}for(let ne=0,Oe=ue.length;ne<Oe;ne++)F=ue[ne],se?Ee&&i.texSubImage2D(e.TEXTURE_2D,ne,0,0,le,we,F):i.texImage2D(e.TEXTURE_2D,ne,Ue,le,we,F);w.generateMipmaps=!1}else if(se){if(fe){let ne=It(X);i.texStorage2D(e.TEXTURE_2D,Te,Ue,ne.width,ne.height)}Ee&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,le,we,X)}else i.texImage2D(e.TEXTURE_2D,0,Ue,le,we,X);L(w)&&w.mipmapsAutoUpdate===!0&&y(oe),ve.__version=_e.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Ce(D,w,Z){if(w.image.length!==6)return;let oe=ae(D,w),re=w.source;i.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+Z);let _e=r.get(re);if(re.version!==_e.__version||oe===!0){i.activeTexture(e.TEXTURE0+Z);let ve=rt.getPrimaries(rt.workingColorSpace),X=w.colorSpace===Sr?null:rt.getPrimaries(w.colorSpace),le=w.colorSpace===Sr||ve===X?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let we=w.isCompressedTexture||w.image[0].isCompressedTexture,Ue=w.image[0]&&w.image[0].isDataTexture,F=[];for(let be=0;be<6;be++)!we&&!Ue?F[be]=T(w.image[be],!0,a.maxCubemapSize):F[be]=Ue?w.image[be].image:w.image[be],F[be]=Xe(w,F[be]);let ue=F[0],se=s.convert(w.format,w.colorSpace),fe=s.convert(w.type),Ee=S(w.internalFormat,se,fe,w.normalized,w.colorSpace),Te=w.isVideoTexture!==!0,ne=_e.__version===void 0||oe===!0,Oe=re.dataReady,it=x(w,ue);Ke(e.TEXTURE_CUBE_MAP,w);let Fe;if(w.isDepthTexture){if(Ee=f(w.format===tr,w.type),ne)if(Te)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ee,ue.width,ue.height);else for(let be=0;be<6;be++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ee,ue.width,ue.height,0,se,fe,null)}else if(we){Te&&ne&&i.texStorage2D(e.TEXTURE_CUBE_MAP,it,Ee,ue.width,ue.height);for(let be=0;be<6;be++){Fe=F[be].mipmaps;for(let at=0;at<Fe.length;at++){let mt=Fe[at];w.format!==Gi?se!==null?Te?Oe&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,0,0,mt.width,mt.height,se,mt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,Ee,mt.width,mt.height,0,mt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?Oe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,0,0,mt.width,mt.height,se,fe,mt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,Ee,mt.width,mt.height,0,se,fe,mt.data)}}}else{if(Fe=w.mipmaps,Te&&ne){Fe.length>0&&it++;let be=It(F[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,it,Ee,be.width,be.height)}for(let be=0;be<6;be++)if(Ue){Te?Oe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,F[be].width,F[be].height,se,fe,F[be].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ee,F[be].width,F[be].height,0,se,fe,F[be].data);for(let at=0;at<Fe.length;at++){let mt=Fe[at].image[be].image;Te?Oe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,0,0,mt.width,mt.height,se,fe,mt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,Ee,mt.width,mt.height,0,se,fe,mt.data)}}else{Te?Oe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,se,fe,F[be]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ee,se,fe,F[be]);for(let at=0;at<Fe.length;at++){let mt=Fe[at];Te?Oe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,0,0,se,fe,mt.image[be]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,Ee,se,fe,mt.image[be])}}}L(w)&&w.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),_e.__version=re.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Pe(D,w,Z,oe,re,_e){let ve=s.convert(Z.format,Z.colorSpace),X=s.convert(Z.type),le=S(Z.internalFormat,ve,X,Z.normalized,Z.colorSpace),we=r.get(w),Ue=r.get(Z);if(Ue.__renderTarget=w,!we.__hasExternalTextures){let F=Math.max(1,w.width>>_e),ue=Math.max(1,w.height>>_e);re===e.TEXTURE_3D||re===e.TEXTURE_2D_ARRAY?i.texImage3D(re,_e,le,F,ue,w.depth,0,ve,X,null):i.texImage2D(re,_e,le,F,ue,0,ve,X,null)}i.bindFramebuffer(e.FRAMEBUFFER,D),pt(w)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,re,Ue.__webglTexture,0,me(w)):(re===e.TEXTURE_2D||re>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,oe,re,Ue.__webglTexture,_e),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ie(D,w,Z){if(e.bindRenderbuffer(e.RENDERBUFFER,D),w.depthBuffer){let oe=w.depthTexture,re=oe&&oe.isDepthTexture?oe.type:null,_e=f(w.stencilBuffer,re),ve=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pt(w)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(w),_e,w.width,w.height):Z?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(w),_e,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,_e,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ve,e.RENDERBUFFER,D)}else{let oe=w.textures;for(let re=0;re<oe.length;re++){let _e=oe[re],ve=s.convert(_e.format,_e.colorSpace),X=s.convert(_e.type),le=S(_e.internalFormat,ve,X,_e.normalized,_e.colorSpace);pt(w)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(w),le,w.width,w.height):Z?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(w),le,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,le,w.width,w.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function et(D,w,Z){let oe=w.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=r.get(w.depthTexture);re.__renderTarget=w;let _e=oe?w.depthTexture.image[0]:w.depthTexture.image;(!re.__webglTexture||_e.width!==w.width||_e.height!==w.height)&&(_e.width=w.width,_e.height=w.height,w.depthTexture.needsUpdate=!0),oe?ee(w.depthTexture,0):q(w.depthTexture,0);let ve=re.__webglTexture,X=me(w),le=oe?e.TEXTURE_CUBE_MAP_POSITIVE_X+Z:e.TEXTURE_2D,we=w.depthTexture.format===tr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(w.depthTexture.format===nr)pt(w)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,we,le,ve,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,we,le,ve,0);else if(w.depthTexture.format===tr)pt(w)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,we,le,ve,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,we,le,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(D){let w=r.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let oe=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),oe){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,oe.removeEventListener("dispose",re)};oe.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=oe}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let oe=0;oe<6;oe++)et(w.__webglFramebuffer[oe],D,oe);else D.texture.mipmaps.length>0?et(w.__webglFramebuffer[0],D,0):et(w.__webglFramebuffer,D,0);else if(Z){w.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(i.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[oe]),w.__webglDepthbuffer[oe]===void 0)w.__webglDepthbuffer[oe]=e.createRenderbuffer(),Ie(w.__webglDepthbuffer[oe],D,!1);else{let re=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer[oe];e.bindRenderbuffer(e.RENDERBUFFER,_e),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,_e)}}else if(D.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=e.createRenderbuffer(),Ie(w.__webglDepthbuffer,D,!1);else{let oe=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,re),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,re)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function ot(D,w,Z){let oe=r.get(D);w!==void 0&&Pe(oe.__webglFramebuffer,D,D.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Z!==void 0&&tt(D)}function W(D){let w=D.texture,Z=r.get(D),oe=r.get(w);D.addEventListener("dispose",P),E(D);let re=D.textures,_e=D.isWebGLCubeRenderTarget===!0,ve=re.length>1;if(ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=e.createTexture()),oe.__version=w.version,n.memory.textures++),_e){Z.__webglFramebuffer=[];for(let X=0;X<6;X++)if(w.mipmaps.length>0){Z.__webglFramebuffer[X]=[];for(let le=0;le<w.mipmaps.length;le++)Z.__webglFramebuffer[X][le]=e.createFramebuffer()}else Z.__webglFramebuffer[X]=e.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let X=0;X<w.mipmaps.length;X++)Z.__webglFramebuffer[X]=e.createFramebuffer()}else Z.__webglFramebuffer=e.createFramebuffer();if(ve)for(let X=0,le=re.length;X<le;X++){let we=r.get(re[X]);we.__webglTexture===void 0&&(we.__webglTexture=e.createTexture(),n.memory.textures++)}if(D.samples>0&&pt(D)===!1){Z.__webglMultisampledFramebuffer=e.createFramebuffer(),Z.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let X=0;X<re.length;X++){let le=re[X];Z.__webglColorRenderbuffer[X]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Z.__webglColorRenderbuffer[X]);let we=s.convert(le.format,le.colorSpace),Ue=s.convert(le.type),F=S(le.internalFormat,we,Ue,le.normalized,le.colorSpace,D.isXRRenderTarget===!0),ue=me(D);e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,F,D.width,D.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+X,e.RENDERBUFFER,Z.__webglColorRenderbuffer[X])}e.bindRenderbuffer(e.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=e.createRenderbuffer(),Ie(Z.__webglDepthRenderbuffer,D,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(_e){i.bindTexture(e.TEXTURE_CUBE_MAP,oe.__webglTexture),Ke(e.TEXTURE_CUBE_MAP,w);for(let X=0;X<6;X++)if(w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)Pe(Z.__webglFramebuffer[X][le],D,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,le);else Pe(Z.__webglFramebuffer[X],D,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);L(w)?y(e.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),i.unbindTexture()}else if(ve){for(let X=0,le=re.length;X<le;X++){let we=re[X],Ue=r.get(we),F=e.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(F=D.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(F,Ue.__webglTexture),Ke(F,we),Pe(Z.__webglFramebuffer,D,we,e.COLOR_ATTACHMENT0+X,F,0),L(we)&&y(F)}i.unbindTexture()}else{let X=e.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(X=D.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(X,oe.__webglTexture),Ke(X,w),w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)Pe(Z.__webglFramebuffer[le],D,w,e.COLOR_ATTACHMENT0,X,le);else Pe(Z.__webglFramebuffer,D,w,e.COLOR_ATTACHMENT0,X,0);L(w)?y(X):w.mipmaps.length>0&&e.texParameteri(X,e.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),i.unbindTexture()}D.depthBuffer&&tt(D)}function kt(D){let w=D.textures;for(let Z=0,oe=w.length;Z<oe;Z++){let re=w[Z];if(L(re)&&re.mipmapsAutoUpdate===!0){let _e=M(D),ve=r.get(re).__webglTexture;i.bindTexture(_e,ve),y(_e),i.unbindTexture()}}}let Ze=[];function Lt(D){if(D.samples>0){if(pt(D)===!1){let w=D.textures,Z=D.width,oe=D.height,re=e.COLOR_BUFFER_BIT,_e=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=r.get(D),X=w.length>1;if(X)for(let le=0;le<w.length;le++)i.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let le=0;le<w.length;le++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=e.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=e.STENCIL_BUFFER_BIT)),X){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ve.__webglColorRenderbuffer[le]);let we=r.get(w[le]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,we,0)}e.blitFramebuffer(0,0,Z,oe,0,0,Z,oe,re,e.NEAREST),l===!0&&(Ze.length=0,Ze.push(e.COLOR_ATTACHMENT0+le),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ze.push(_e),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ze))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),X)for(let le=0;le<w.length;le++){i.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.RENDERBUFFER,ve.__webglColorRenderbuffer[le]);let we=r.get(w[le]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.TEXTURE_2D,we,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let w=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[w])}}}function me(D){return Math.min(a.maxSamples,D.samples)}function pt(D){let w=r.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ze(D){let w=n.render.frame;c.get(D)!==w&&(c.set(D,w),D.update())}function Xe(D,w){let Z=D.colorSpace,oe=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==Dn&&Z!==Sr&&(rt.getTransfer(Z)===ft?(oe!==Gi||re!==Ti)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",Z)),w}function It(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=H,this.resetTextureUnits=U,this.getTextureUnits=J,this.setTextureUnits=G,this.setTexture2D=q,this.setTexture2DArray=te,this.setTexture3D=ie,this.setTextureCube=ee,this.rebindTextures=ot,this.setupRenderTarget=W,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=pt,this.dispose=I}function j_(e,t){function i(r,a=Sr){let s,n=rt.getTransfer(a);if(r===Ti)return e.UNSIGNED_BYTE;if(r===Ll)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Pl)return e.UNSIGNED_SHORT_5_5_5_1;if(r===tu)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===iu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===$c)return e.BYTE;if(r===eu)return e.SHORT;if(r===cs)return e.UNSIGNED_SHORT;if(r===Cl)return e.INT;if(r===Vi)return e.UNSIGNED_INT;if(r===ai)return e.FLOAT;if(r===Wi)return e.HALF_FLOAT;if(r===ru)return e.ALPHA;if(r===au)return e.RGB;if(r===Gi)return e.RGBA;if(r===nr)return e.DEPTH_COMPONENT;if(r===tr)return e.DEPTH_STENCIL;if(r===fs)return e.RED;if(r===Nl)return e.RED_INTEGER;if(r===jr)return e.RG;if(r===Dl)return e.RG_INTEGER;if(r===Il)return e.RGBA_INTEGER;if(r===wn||r===bn||r===En||r===An)if(n===ft)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(r===wn)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===bn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===En)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===An)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===wn)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===bn)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===En)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===An)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Wo||r===Xo||r===jo||r===qo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===Wo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Xo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===jo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===qo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Yo||r===Jo||r===Ko||r===Zo||r===Qo||r===Ln||r===$o)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(r===Yo||r===Jo)return n===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===Ko)return n===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(r===Zo)return s.COMPRESSED_R11_EAC;if(r===Qo)return s.COMPRESSED_SIGNED_R11_EAC;if(r===Ln)return s.COMPRESSED_RG11_EAC;if(r===$o)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===el||r===tl||r===il||r===rl||r===al||r===sl||r===nl||r===ol||r===ll||r===hl||r===cl||r===ul||r===dl||r===pl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(r===el)return n===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===tl)return n===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===il)return n===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===rl)return n===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===al)return n===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===sl)return n===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===nl)return n===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ol)return n===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ll)return n===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===hl)return n===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===cl)return n===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ul)return n===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===dl)return n===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===pl)return n===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fl||r===ml||r===gl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(r===fl)return n===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ml)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===gl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===vl||r===_l||r===Pn||r===xl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(r===vl)return s.COMPRESSED_RED_RGTC1_EXT;if(r===_l)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Pn)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===xl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===La?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y_=`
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

}`,J_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Mu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ni({vertexShader:q_,fragmentShader:Y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Tt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},K_=class extends Yr{constructor(e,t){super();let i=this,r=null,a=1,s=null,n="local-floor",o=1,l=null,h=null,c=null,d=null,u=null,p=null,g=typeof XRWebGLBinding<"u",_=new J_,v={},m=t.getContextAttributes(),T=null,L=null,y=[],M=[],S=new pe,f=null,x=null,E=new yi;E.viewport=new xt;let N=new yi;N.viewport=new xt;let C=[E,N],P=new Jf,A=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Y=y[H];return Y===void 0&&(Y=new go,y[H]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(H){let Y=y[H];return Y===void 0&&(Y=new go,y[H]=Y),Y.getGripSpace()},this.getHand=function(H){let Y=y[H];return Y===void 0&&(Y=new go,y[H]=Y),Y.getHandSpace()};function I(H){let Y=M.indexOf(H.inputSource);if(Y===-1)return;let q=y[Y];q!==void 0&&(q.update(H.inputSource,H.frame,l||s),q.dispatchEvent({type:H.type,data:H.inputSource}))}function k(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",O);for(let H=0;H<y.length;H++){let Y=M[H];Y!==null&&(M[H]=null,y[H].disconnect(Y))}A=null,R=null,_.reset();for(let H in v)delete v[H];if(e.setRenderTarget(T),u=null,d=null,c=null,r=null,L=null,G.stop(),i.isPresenting=!1,e.setPixelRatio(f),e.setSize(S.width,S.height,!1),x!==null){let H=x.camera;H.fov=x.fov,H.zoom=x.zoom,H.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){a=H,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){n=H,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return c===null&&g&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",k),r.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),f=e.getPixelRatio(),e.getSize(S),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,q=null,te=null;m.depth&&(te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=m.stencil?tr:nr,q=m.stencil?La:Vi);let ie={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(ie),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),L=new Hi(d.textureWidth,d.textureHeight,{format:Gi,type:Ti,depthTexture:new Da(d.textureWidth,d.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,Y),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),L=new Hi(u.framebufferWidth,u.framebufferHeight,{format:Gi,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await r.requestReferenceSpace(n),G.setContext(r),G.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(H){for(let Y=0;Y<H.removed.length;Y++){let q=H.removed[Y],te=M.indexOf(q);te>=0&&(M[te]=null,y[te].disconnect(q))}for(let Y=0;Y<H.added.length;Y++){let q=H.added[Y],te=M.indexOf(q);if(te===-1){for(let ee=0;ee<y.length;ee++)if(ee>=M.length){M.push(q),te=ee;break}else if(M[ee]===null){M[ee]=q,te=ee;break}if(te===-1)break}let ie=y[te];ie&&ie.connect(q)}}function z(H,Y){Y===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Y.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let Y=H.near,q=H.far;_.texture!==null&&(_.depthNear>0&&(Y=_.depthNear),_.depthFar>0&&(q=_.depthFar)),P.near=N.near=E.near=Y,P.far=N.far=E.far=q,(A!==P.near||R!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),A=P.near,R=P.far),P.layers.mask=H.layers.mask|6,E.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;let te=H.parent,ie=P.cameras;z(P,te);for(let ee=0;ee<ie.length;ee++)z(ie[ee],te);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),x===null&&H.isPerspectiveCamera&&(x={camera:H,fov:H.fov,zoom:H.zoom}),B(H,P,te)};function B(H,Y,q){q===null?H.matrix.copy(Y.matrixWorld):(H.matrix.copy(q.matrixWorld),H.matrix.invert(),H.matrix.multiply(Y.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=yl*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(H){o=H,d!==null&&(d.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(H){return v[H]};let U=null;function J(H,Y){if(h=Y.getViewerPose(l||s),p=Y,h!==null){let q=h.views;u!==null&&(e.setRenderTargetFramebuffer(L,u.framebuffer),e.setRenderTarget(L));let te=!1;q.length!==P.cameras.length&&(P.cameras.length=0,te=!0);for(let ee=0;ee<q.length;ee++){let Re=q[ee],Be=null;if(u!==null)Be=u.getViewport(Re);else{let Ke=c.getViewSubImage(d,Re);Be=Ke.viewport,ee===0&&(e.setRenderTargetTextures(L,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(L))}let ge=C[ee];ge===void 0&&(ge=new yi,ge.layers.enable(ee),ge.viewport=new xt,C[ee]=ge),ge.matrix.fromArray(Re.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Re.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Be.x,Be.y,Be.width,Be.height),ee===0&&(P.matrix.copy(ge.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),te===!0&&P.cameras.push(ge)}let ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){c=i.getBinding();let ee=c.getDepthInformation(q[0]);ee&&ee.isValid&&ee.texture&&_.init(ee,r.renderState)}if(ie&&ie.includes("camera-access")&&g){e.state.unbindTexture(),c=i.getBinding();for(let ee=0;ee<q.length;ee++){let Re=q[ee].camera;if(Re){let Be=v[Re];Be||(Be=new Mu,v[Re]=Be);let ge=c.getCameraImage(Re);Be.sourceTexture=ge}}}}for(let q=0;q<y.length;q++){let te=M[q],ie=y[q];te!==null&&ie!==void 0&&ie.update(te,Y,l||s)}U&&U(H,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),p=null}let G=new Wu;G.setAnimationLoop(J),this.setAnimationLoop=function(H){U=H},this.dispose=function(){}}},Z_=new ht,id=new Je;id.set(-1,0,0,0,1,0,0,0,1);function Q_(e,t){function i(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function r(v,m){m.color.getRGB(v.fogColor.value,zu(e)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function a(v,m,T,L,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(v,m):m.isMeshLambertMaterial?(s(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(v,m),d(v,m)):m.isMeshPhongMaterial?(s(v,m),c(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(v,m),u(v,m),m.isMeshPhysicalMaterial&&p(v,m,y)):m.isMeshMatcapMaterial?(s(v,m),g(v,m)):m.isMeshDepthMaterial?s(v,m):m.isMeshDistanceMaterial?(s(v,m),_(v,m)):m.isMeshNormalMaterial?s(v,m):m.isLineBasicMaterial?(n(v,m),m.isLineDashedMaterial&&o(v,m)):m.isPointsMaterial?l(v,m,T,L):m.isSpriteMaterial?h(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,i(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,i(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,i(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===qt&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,i(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===qt&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,i(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,i(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,i(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let T=t.get(m),L=T.envMap,y=T.envMapRotation;L&&(v.envMap.value=L,v.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(y)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(id),v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,i(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,i(m.aoMap,v.aoMapTransform))}function n(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,i(m.map,v.mapTransform))}function o(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,T,L){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*T,v.scale.value=L*.5,m.map&&(v.map.value=m.map,i(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,i(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,i(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,i(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function d(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function u(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,i(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,i(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function p(v,m,T){v.ior.value=m.ior,m.diffuseRoughness>0&&(v.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=m.diffuseRoughnessMap,i(m.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,i(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,i(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,i(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,i(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,i(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qt&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.retroreflectivity>0&&(v.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,i(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,i(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=T.texture,v.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,i(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,i(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,i(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,i(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,i(m.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,m){m.matcap&&(v.matcap.value=m.matcap)}function _(v,m){let T=t.get(m).light;v.referencePosition.value.setFromMatrixPosition(T.matrixWorld),v.nearDistance.value=T.shadow.camera.near,v.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function $_(e,t,i,r){let a={},s={};function n(T,L){let y=L.program;r.uniformBlockBinding(T,y,a[T.id])}function o(T,L){let y=a[T.id];y===void 0&&(g(T),y=l(T),a[T.id]=y,T.addEventListener("dispose",v));let M=L.program;r.updateUBOMapping(T,M);let S=t.render.frame;s[T.id]!==S&&(h(T),s[T.id]=S)}function l(T){let L=e.createBuffer(),y=T.__size,M=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,L),e.bufferData(e.UNIFORM_BUFFER,y,M),e.bindBuffer(e.UNIFORM_BUFFER,null),L}function h(T){let L=a[T.id],y=T.uniforms,M=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,L);for(let S=0,f=y.length;S<f;S++){let x=y[S];if(Array.isArray(x))for(let E=0,N=x.length;E<N;E++)c(x[E],S,E,M);else c(x,S,0,M)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(T,L,y,M){if(u(T,L,y,M)===!0){let S=T.__offset,f=T.value;if(Array.isArray(f)){let x=0;for(let E=0;E<f.length;E++){let N=f[E],C=_(N,!0);d(N,T.__data,x),x+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,T.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,S,T.__data)}}function d(T,L,y){typeof T=="number"||typeof T=="boolean"?L[y]=T:T.isMatrix3?(L[y]=T.elements[0],L[y+1]=T.elements[1],L[y+2]=T.elements[2],L[y+3]=0,L[y+4]=T.elements[3],L[y+5]=T.elements[4],L[y+6]=T.elements[5],L[y+7]=0,L[y+8]=T.elements[6],L[y+9]=T.elements[7],L[y+10]=T.elements[8],L[y+11]=0):ArrayBuffer.isView(T)?L.set(T.subarray(0,L.length-y),y):T.toArray(L,y)}function u(T,L,y,M){let S=T.value,f=L+"_"+y;if(Array.isArray(S)){M[f]===void 0&&(M[f]=[]);let x=M[f],E=!1;for(let N=0;N<S.length;N++)p(S[N],x,N)===!0&&(E=!0);return E}return p(S,M,f)}function p(T,L,y){if(L[y]===void 0)return typeof T=="number"||typeof T=="boolean"?L[y]=T:ArrayBuffer.isView(T)?L[y]=T.slice():L[y]=T.clone(),!0;{let M=L[y];if(typeof T=="number"||typeof T=="boolean"){if(M!==T)return L[y]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(M.equals(T)===!1)return M.copy(T),!0}}return!1}function g(T){let L=T.uniforms,y=0,M=16;for(let f=0,x=L.length;f<x;f++){let E=Array.isArray(L[f])?L[f]:[L[f]];for(let N=0,C=E.length;N<C;N++){let P=E[N],A=Array.isArray(P.value)?P.value:[P.value],R=Array.isArray(L[f])||Array.isArray(P.value),I=y;for(let O=0,z=A.length;O<z;O++){let B=A[O],U=_(B,R),J=y%M,G=J%U.boundary,H=J+G;y+=G,H!==0&&M-H<U.storage&&(y+=M-H),O===0&&(I=y),y+=U.storage}let k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((y-I)/Float32Array.BYTES_PER_ELEMENT),P.__offset=I}}let S=y%M;return S>0&&(y+=M-S),T.__size=y,T.__cache={},this}function _(T,L){let y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=16,y.storage=48):T.isMatrix4?(y.boundary=16,y.storage=64):T.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(y.boundary=16,y.storage=T.byteLength):He("WebGLRenderer: Unsupported uniform value type.",T),L===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(T){let L=T.target;L.removeEventListener("dispose",v),e.deleteBuffer(a[L.id]),delete a[L.id],delete s[L.id]}function m(){for(let T in a)e.deleteBuffer(a[T]);a={},s={}}return{bind:n,update:o,dispose:m}}var e1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function t1(){return zi===null&&(zi=new Fa(e1,16,16,jr,Wi),zi.name="DFG_LUT",zi.minFilter=si,zi.magFilter=si,zi.wrapS=ir,zi.wrapT=ir,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var rd=class{constructor(e={}){let{canvas:t=_p(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:n=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Ti}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let g=u,_=new Set([Il,Dl,Nl]),v=new Set([Ti,Vi,cs,La,Ll,Pl]),m=new Uint32Array(4),T=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,M=null,S=[],f=[],x=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,N=!1,C=null,P=null,A=null,R=null;this._outputColorSpace=jt;let I=0,k=0,O=null,z=-1,B=null,U=new xt,J=new xt,G=null,H=new We(0),Y=0,q=t.width,te=t.height,ie=1,ee=null,Re=null,Be=new xt(0,0,q,te),ge=new xt(0,0,q,te),Ke=!1,ae=new Fn,he=new qp,ce=!1,Me=!1,Ce=new ht,Pe=new j,Ie=new xt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function ot(){return O===null?ie:1}let W=i;function kt(b,V){return t.getContext(b,V)}let Ze,Lt,me,pt,ze,Xe,It,D,w,Z,oe,re,_e,ve,X,le,we,Ue,F,ue,se,fe,Ee;try{let b={alpha:!0,depth:r,stencil:a,antialias:n,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),W===null){let V="webgl2";if(W=kt(V,b),W===null)throw kt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(b){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),ke("WebGLRenderer: "+b.message),b}function Te(){Ze=new sv(W),Ze.init(),se=new j_(W,Ze),Lt=new Y0(W,Ze,e,se),me=new W_(W,Ze),Lt.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),P=W.createFramebuffer(),A=W.createFramebuffer(),R=W.createFramebuffer(),pt=new lv(W),ze=new L_,Xe=new X_(W,Ze,me,ze,Lt,se,pt),It=new av(E),D=new nm(W),fe=new j0(W,D),w=new nv(W,D,pt,fe),Z=new cv(W,w,D,fe,pt),Ue=new hv(W,Lt,Xe),X=new J0(ze),oe=new C_(E,It,Ze,Lt,fe,X),re=new Q_(E,ze),_e=new N_,ve=new B_(Ze),we=new X0(E,It,me,Z,p,o),le=new V_(E,Z,Lt),Ee=new $_(W,pt,Lt,me),F=new q0(W,Ze,pt),ue=new ov(W,Ze,pt),pt.programs=oe.programs,E.capabilities=Lt,E.extensions=Ze,E.properties=ze,E.renderLists=_e,E.shadowMap=le,E.state=me,E.info=pt}g!==Ti&&(x=new dv(g,t.width,t.height,n,r,a));let ne=new K_(E,W);this.xr=ne,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let b=Ze.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ze.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(b){b===void 0||b===ie||(ie=b,this.setSize(q,te,!1))},this.getSize=function(b){return b.set(q,te)},this.setSize=function(b,V,$=!0){if(ne.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,te=V,t.width=Math.floor(b*ie),t.height=Math.floor(V*ie),$===!0&&(t.style.width=b+"px",t.style.height=V+"px"),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(q*ie,te*ie).floor()},this.setDrawingBufferSize=function(b,V,$){q=b,te=V,ie=$,t.width=Math.floor(b*$),t.height=Math.floor(V*$),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,b,V)},this.setEffects=function(b){if(g===Ti){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let V=0;V<b.length;V++)if(b[V].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(U)},this.getViewport=function(b){return b.copy(Be)},this.setViewport=function(b,V,$,Q){b.isVector4?Be.set(b.x,b.y,b.z,b.w):Be.set(b,V,$,Q),me.viewport(U.copy(Be).multiplyScalar(ot()).round())},this.getScissor=function(b){return b.copy(ge)},this.setScissor=function(b,V,$,Q){b.isVector4?ge.set(b.x,b.y,b.z,b.w):ge.set(b,V,$,Q),me.scissor(J.copy(ge).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(b){me.setScissorTest(Ke=b)},this.setOpaqueSort=function(b){ee=b},this.setTransparentSort=function(b){Re=b},this.getClearColor=function(b){return b.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,$=!0){let Q=0;if(b){let K=!1;if(O!==null){let de=O.texture.format;K=_.has(de)}if(K){let de=O.texture.type,Se=v.has(de),xe=we.getClearColor(),Ae=we.getClearAlpha(),Ge=xe.r,Qe=xe.g,st=xe.b;Se?(m[0]=Ge,m[1]=Qe,m[2]=st,m[3]=Ae,W.clearBufferuiv(W.COLOR,0,m)):(T[0]=Ge,T[1]=Qe,T[2]=st,T[3]=Ae,W.clearBufferiv(W.COLOR,0,T))}else Q|=W.COLOR_BUFFER_BIT}V&&(Q|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Q|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&W.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),C=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),x!==null&&x.dispose(),we.dispose(),_e.dispose(),ve.dispose(),Xe.dispose(),ze.dispose(),It.dispose(),Z.dispose(),w.dispose(),fe.dispose(),Ee.dispose(),oe.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",xh),ne.removeEventListener("sessionend",Mh),Ir.stop()};function Oe(b){b.preventDefault(),zh("WebGLRenderer: Context Lost."),N=!0}function it(){zh("WebGLRenderer: Context Restored."),N=!1;let b=pt.autoReset,V=le.enabled,$=le.autoUpdate,Q=le.needsUpdate,K=le.type;Te(),pt.autoReset=b,le.enabled=V,le.autoUpdate=$,le.needsUpdate=Q,le.type=K}function Fe(b){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function be(b){let V=b.target;V.removeEventListener("dispose",be),at(V)}function at(b){mt(b),ze.remove(b)}function mt(b){let V=ze.get(b).programs;V!==void 0&&(V.forEach(function($){oe.releaseProgram($)}),(b.isShaderMaterial||b.isNodeMaterial)&&oe.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,$,Q,K,de){V===null&&(V=et);let Se=K.isMesh&&K.matrixWorld.determinantAffine()<0,xe=Nd(b,V,$,Q,K);me.setMaterial(Q,Se);let Ae=$.index,Ge=1;if(Q.wireframe===!0){if(Ae=w.getWireframeAttribute($),Ae===void 0)return;Ge=2}let Qe=$.drawRange,st=$.attributes.position,Le=Qe.start*Ge,lt=(Qe.start+Qe.count)*Ge;de!==null&&(Le=Math.max(Le,de.start*Ge),lt=Math.min(lt,(de.start+de.count)*Ge)),Ae!==null?(Le=Math.max(Le,0),lt=Math.min(lt,Ae.count)):st!=null&&(Le=Math.max(Le,0),lt=Math.min(lt,st.count));let Et=lt-Le;if(Et<0||Et===1/0)return;fe.setup(K,Q,xe,$,Ae);let gt,_t=F;if(Ae!==null&&(gt=D.get(Ae),_t=ue,_t.setIndex(gt)),K.isMesh)Q.wireframe===!0?(me.setLineWidth(Q.wireframeLinewidth*ot()),_t.setMode(W.LINES)):_t.setMode(W.TRIANGLES);else if(K.isLine){let At=Q.linewidth;At===void 0&&(At=1),me.setLineWidth(At*ot()),K.isLineSegments?_t.setMode(W.LINES):K.isLineLoop?_t.setMode(W.LINE_LOOP):_t.setMode(W.LINE_STRIP)}else K.isPoints?_t.setMode(W.POINTS):K.isSprite&&_t.setMode(W.TRIANGLES);if(K.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))_t.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let At=K._multiDrawStarts,Ne=K._multiDrawCounts,Kt=K._multiDrawCount,Ur=Ae?D.get(Ae).bytesPerElement:1,Or=ze.get(Q).currentProgram.getUniforms();for(let Ht=0;Ht<Kt;Ht++)Or.setValue(W,"_gl_DrawID",Ht),_t.render(At[Ht]/Ur,Ne[Ht])}else if(K.isInstancedMesh)_t.renderInstances(Le,Et,K.count);else if($.isInstancedBufferGeometry){let At=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ne=Math.min($.instanceCount,At);_t.renderInstances(Le,Et,Ne)}else _t.render(Le,Et)};function _h(b,V,$,Q){C!==null&&b.isNodeMaterial&&C.setObject(Q,b),ce===!0&&X.setState(b,$,!1),b.transparent===!0&&b.side===fi&&b.forceSinglePass===!1?(b.side=qt,b.needsUpdate=!0,qa(b,V,Q),b.side=Wr,b.needsUpdate=!0,qa(b,V,Q),b.side=fi):qa(b,V,Q)}this.compile=function(b,V,$=null){$===null&&($=b),C!==null&&C.renderStart(b,V,$),M=ve.get($),M.init(V),f.push(M),$.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),b!==$&&b.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),C!==null&&C.updateLights(M.state.lightsArray),Me=this.localClippingEnabled,ce=X.init(this.clippingPlanes,Me),ce===!0&&X.setGlobalState(this.clippingPlanes,V),C!==null&&le.render(M.state.shadowsArray,$,V);let Q=new Set;return b.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let de=K.material;if(de)if(Array.isArray(de))for(let Se=0;Se<de.length;Se++){let xe=de[Se];_h(xe,$,V,K),Q.add(xe)}else _h(de,$,V,K),Q.add(de)}),M=f.pop(),C!==null&&C.renderEnd(),Q},this.compileAsync=function(b,V,$=null){let Q=this.compile(b,V,$);return new Promise(K=>{function de(){if(Q.forEach(function(Se){let xe=ze.get(Se).currentProgram;(xe===void 0||xe.isReady())&&Q.delete(Se)}),Q.size===0){K(b);return}setTimeout(de,10)}Ze.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let to=null;function Ld(b){to&&to(b)}function xh(){Ir.stop()}function Mh(){Ir.start()}let Ir=new Wu;Ir.setAnimationLoop(Ld),typeof self<"u"&&Ir.setContext(self),this.setAnimationLoop=function(b){to=b,ne.setAnimationLoop(b),b===null?Ir.stop():Ir.start()},ne.addEventListener("sessionstart",xh),ne.addEventListener("sessionend",Mh),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;C!==null&&C.renderStart(b,V);let $=ne.enabled===!0&&ne.isPresenting===!0,Q=x!==null&&(O===null||$)&&x.begin(E,O);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(V),V=ne.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,V,O),M=ve.get(b,f.length),M.init(V),M.state.textureUnits=Xe.getTextureUnits(),f.push(M),Ce.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?he.setFromArrayCamera(V):ae.setFromProjectionMatrix(Ce,Ci,V.reversedDepth),Me=this.localClippingEnabled,ce=X.init(this.clippingPlanes,Me),y=_e.get(b,S.length),y.init(),S.push(y),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let de=E.xr.getDepthSensingMesh();de!==null&&io(de,V,-1/0,E.sortObjects)}io(b,V,0,E.sortObjects),y.finish(),C!==null&&C.updateLights(M.state.lightsArray),E.sortObjects===!0&&y.sort(ee,Re),tt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,tt&&we.addToRenderList(y,b),this.info.autoReset===!0&&this.info.reset(),ce===!0&&X.beginShadows();let K=M.state.shadowsArray;if(le.render(K,b,V),ce===!0&&X.endShadows(),(Q&&x.hasRenderPass())===!1){let de=y.opaque,Se=y.transmissive;if(M.setupLights(),V.isArrayCamera){let xe=V.cameras;if(Se.length>0)for(let Ae=0,Ge=xe.length;Ae<Ge;Ae++){let Qe=xe[Ae];yh(de,Se,b,Qe)}tt&&we.render(b);for(let Ae=0,Ge=xe.length;Ae<Ge;Ae++){let Qe=xe[Ae];Sh(y,b,Qe,Qe.viewport)}}else Se.length>0&&yh(de,Se,b,V),tt&&we.render(b),Sh(y,b,V)}O!==null&&k===0&&(Xe.updateMultisampleRenderTarget(O),Xe.updateRenderTargetMipmap(O)),Q&&x.end(E),b.isScene===!0&&b.onAfterRender(E,b,V),fe.resetDefaultState(),z=-1,B=null,f.pop(),f.length>0?(M=f[f.length-1],Xe.setTextureUnits(M.state.textureUnits),ce===!0&&X.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,S.pop(),S.length>0?y=S[S.length-1]:y=null,C!==null&&C.renderEnd()};function io(b,V,$,Q){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let de=V.isArrayCamera?he:ae;if(!b.frustumCulled||b.intersectsFrustum(de)){Q&&Ie.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ce);let Se=Z.update(b),xe=b.material;xe.visible&&y.push(b,Se,xe,$,Ie.z,null,V)}}else if(b.isMesh||b.isLine||b.isPoints){let de=V.isArrayCamera?he:ae;if(!b.frustumCulled||b.intersectsFrustum(de)){let Se=Z.update(b),xe=b.material;if(Q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ie.copy(b.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ie.copy(Se.boundingSphere.center)),Ie.applyMatrix4(b.matrixWorld).applyMatrix4(Ce)),Array.isArray(xe)){let Ae=Se.groups;for(let Ge=0,Qe=Ae.length;Ge<Qe;Ge++){let st=Ae[Ge],Le=xe[st.materialIndex];Le&&Le.visible&&y.push(b,Se,Le,$,Ie.z,st,V)}}else xe.visible&&y.push(b,Se,xe,$,Ie.z,null,V)}}}let K=b.children;for(let de=0,Se=K.length;de<Se;de++)io(K[de],V,$,Q)}function Sh(b,V,$,Q){let{opaque:K,transmissive:de,transparent:Se}=b;M.setupLightsView($),ce===!0&&X.setGlobalState(E.clippingPlanes,$),Q&&me.viewport(U.copy(Q)),K.length>0&&ks(K,V,$),de.length>0&&ks(de,V,$),Se.length>0&&ks(Se,V,$),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function yh(b,V,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let st=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new Hi(1,1,{generateMipmaps:!0,type:st?Wi:Ti,minFilter:Tr,samples:Math.max(4,Lt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let K=M.state.transmissionRenderTarget[Q.id],de=Q.viewport||U;K.setSize(de.z*E.transmissionResolutionScale,de.w*E.transmissionResolutionScale);let Se=E.getRenderTarget(),xe=E.getActiveCubeFace(),Ae=E.getActiveMipmapLevel();E.setRenderTarget(K),E.getClearColor(H),Y=E.getClearAlpha(),Y<1&&E.setClearColor(16777215,.5),E.clear(),tt&&we.render($);let Ge=E.toneMapping;E.toneMapping=rr;let Qe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),ce===!0&&X.setGlobalState(E.clippingPlanes,Q),ks(b,$,Q),Xe.updateMultisampleRenderTarget(K),Xe.updateRenderTargetMipmap(K),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Le=0,lt=V.length;Le<lt;Le++){let Et=V[Le],{object:gt,geometry:_t,material:At,group:Ne}=Et;if(At.side===fi&&gt.layers.test(Q.layers)){let Kt=At.side;At.side=qt,At.needsUpdate=!0,Th(gt,$,Q,_t,At,Ne),At.side=Kt,At.needsUpdate=!0,st=!0}}st===!0&&(Xe.updateMultisampleRenderTarget(K),Xe.updateRenderTargetMipmap(K))}E.setRenderTarget(Se,xe,Ae),E.setClearColor(H,Y),Qe!==void 0&&(Q.viewport=Qe),E.toneMapping=Ge}function ks(b,V,$){let Q=V.isScene===!0?V.overrideMaterial:null;for(let K=0,de=b.length;K<de;K++){let Se=b[K],{object:xe,geometry:Ae,group:Ge}=Se,Qe=Se.material;Qe.allowOverride===!0&&Q!==null&&(Qe=Q),xe.layers.test($.layers)&&Th(xe,V,$,Ae,Qe,Ge)}}function Th(b,V,$,Q,K,de){C!==null&&K.isNodeMaterial&&C.setObject(b,K),b.onBeforeRender(E,V,$,Q,K,de),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(E,V,$,Q,b,de),K.transparent===!0&&K.side===fi&&K.forceSinglePass===!1?(K.side=qt,K.needsUpdate=!0,E.renderBufferDirect($,V,Q,K,b,de),K.side=Wr,K.needsUpdate=!0,E.renderBufferDirect($,V,Q,K,b,de),K.side=fi):E.renderBufferDirect($,V,Q,K,b,de),b.onAfterRender(E,V,$,Q,K,de)}function wh(b){let V=0;for(let $ of b)$.texture!==null&&V++;return V}function qa(b,V,$){V.isScene!==!0&&(V=et);let Q=ze.get(b),K=M.state.lights,de=M.state.shadowsArray,Se=K.state.version,xe=oe.getParameters(b,K.state,de,V,$,M.state.lightProbeGridArray),Ae=oe.getProgramCacheKey(xe),Ge=Q.programs;Q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;let Qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Q.envMap=It.get(b.envMap||Q.environment,Qe),Q.envMapRotation=Q.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",be),Ge=new Map,Q.programs=Ge,Q.programVariants=new Map);let st=Ge.get(Ae);if(st!==void 0){if(Q.currentProgram===st&&Q.lightsStateVersion===Se)return Eh(b,xe),st}else xe.uniforms=oe.getUniforms(b),C!==null&&b.isNodeMaterial&&C.build(b,$,xe),b.onBeforeCompile(xe,E),st=oe.acquireProgram(xe,Ae),Ge.set(Ae,st),Q.uniforms=xe.uniforms;let Le=Q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Le.clippingPlanes=X.uniform),Eh(b,xe),Q.needsLights=Id(b),Q.lightsStateVersion=Se,Q.needsLights&&(Le.ambientLightColor.value=K.state.ambient,Le.sunLights.value=K.state.sun,Le.sunLightShadows.value=K.state.sunShadow,Le.directionalLights.value=K.state.directional,Le.directionalLightShadows.value=K.state.directionalShadow,Le.spotLights.value=K.state.spot,Le.spotLightShadows.value=K.state.spotShadow,Le.rectAreaLights.value=K.state.rectArea,Le.ltc_1.value=K.state.rectAreaLTC1,Le.ltc_2.value=K.state.rectAreaLTC2,Le.pointLights.value=K.state.point,Le.pointLightShadows.value=K.state.pointShadow,Le.hemisphereLights.value=K.state.hemi,Le.sunShadowMatrix.value=K.state.sunShadowMatrix,Le.sunShadowCascade.value=K.state.sunShadowCascade,Le.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Le.spotLightMatrix.value=K.state.spotLightMatrix,Le.spotLightMap.value=K.state.spotLightMap,Le.pointShadowMatrix.value=K.state.pointShadowMatrix),Q.numLightProbeGrids=wh(M.state.lightProbeGridArray),Q.currentProgram=st,Q.uniformsList=null,st}function Pd(b,V,$,Q,K){let de=ze.get(b),Se=de.currentProgram.id+","+Q+","+K,xe=de.programVariants.get(Se);return xe===void 0?(xe=qa(b,V,$),de.programVariants.set(Se,xe)):(de.currentProgram=xe,de.uniformsList=null,de.outputColorSpace=Q,de.toneMapping=K),xe}function bh(b){if(b.uniformsList===null){let V=b.currentProgram.getUniforms();b.uniformsList=Cn.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function Eh(b,V){let $=ze.get(b);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function Nd(b,V,$,Q,K){V.isScene!==!0&&(V=et),Xe.resetTextureUnits();let de=V.fog,Se=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,xe=O===null?E.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:rt.workingColorSpace,Ae=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ge=It.get(Q.envMap||Se,Ae),Qe=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,st=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Le=!!$.morphAttributes.position,lt=!!$.morphAttributes.normal,Et=!!$.morphAttributes.color,gt=rr;Q.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(gt=E.toneMapping);let _t=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,At=_t!==void 0?_t.length:0,Ne=ze.get(Q),Kt=M.state.lights;if(ce===!0&&(Me===!0||b!==B)){let vt=b===B&&Q.id===z;X.setState(Q,b,vt)}let Ur=!1,Or=!1;Q.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Kt.state.version||K.isBatchedMesh&&Ne.batching===!1||!K.isBatchedMesh&&Ne.batching===!0||K.isBatchedMesh&&Ne.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ne.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ne.instancing===!1||!K.isInstancedMesh&&Ne.instancing===!0||K.isSkinnedMesh&&Ne.skinning===!1||!K.isSkinnedMesh&&Ne.skinning===!0||K.isInstancedMesh&&Ne.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ne.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ne.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ne.instancingMorph===!1&&K.morphTexture!==null||Ne.envMap!==Ge||Q.fog===!0&&Ne.fog!==de||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==X.numPlanes||Ne.numIntersection!==X.numIntersection)||Ne.vertexAlphas!==Qe||Ne.vertexTangents!==st||Ne.morphTargets!==Le||Ne.morphNormals!==lt||Ne.morphColors!==Et||Ne.morphTargetsCount!==At||Ne.numLightProbeGrids!==wh(M.state.lightProbeGridArray)?Ur=!0:(Ne.outputColorSpace!==xe||Ne.toneMapping!==gt)&&(Or=!0):(Ur=!0,Ne.__version=Q.version);let Ht=Ne.currentProgram;(Ur===!0||Or===!0)&&(Ht=Or===!0?Pd(Q,V,K,xe,gt):qa(Q,V,K),C&&Q.isNodeMaterial&&C.onUpdateProgram(Q,Ht,Ne));let Gs=!1,mr=!1,Fr=!1,nt=Ht.getUniforms(),Bt=Ne.uniforms;if(me.useProgram(Ht.program)&&(Gs=!0,mr=!0,Fr=!0),Q.id!==z&&(z=Q.id,mr=!0),Gs||B!==b){me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),nt.setValue(W,"projectionMatrix",b.projectionMatrix),nt.setValue(W,"viewMatrix",b.matrixWorldInverse);let vt=nt.map.cameraPosition;vt!==void 0&&vt.setValue(W,Pe.setFromMatrixPosition(b.matrixWorld)),Lt.logarithmicDepthBuffer&&nt.setValue(W,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&nt.setValue(W,"isOrthographic",b.isOrthographicCamera===!0),B!==b&&(B=b,mr=!0,Fr=!0)}if(Ne.needsLights&&(Kt.state.sunShadowMap.length>0&&nt.setValue(W,"sunShadowMap",Kt.state.sunShadowMap,Xe),Kt.state.directionalShadowMap.length>0&&nt.setValue(W,"directionalShadowMap",Kt.state.directionalShadowMap,Xe),Kt.state.spotShadowMap.length>0&&nt.setValue(W,"spotShadowMap",Kt.state.spotShadowMap,Xe),Kt.state.pointShadowMap.length>0&&nt.setValue(W,"pointShadowMap",Kt.state.pointShadowMap,Xe)),K.isSkinnedMesh){nt.setOptional(W,K,"bindMatrix"),nt.setOptional(W,K,"bindMatrixInverse");let vt=K.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),nt.setValue(W,"boneTexture",vt.boneTexture,Xe))}K.isBatchedMesh&&(nt.setOptional(W,K,"batchingTexture"),nt.setValue(W,"batchingTexture",K._matricesTexture,Xe),nt.setOptional(W,K,"batchingIdTexture"),nt.setValue(W,"batchingIdTexture",K._indirectTexture,Xe),nt.setOptional(W,K,"batchingColorTexture"),K._colorsTexture!==null&&nt.setValue(W,"batchingColorTexture",K._colorsTexture,Xe));let wi=$.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&Ue.update(K,$,Ht),(mr||Ne.receiveShadow!==K.receiveShadow)&&(Ne.receiveShadow=K.receiveShadow,nt.setValue(W,"receiveShadow",K.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(Bt.envMapIntensity.value=V.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=t1()),mr){if(nt.setValue(W,"toneMappingExposure",E.toneMappingExposure),Ne.needsLights&&Dd(Bt,Fr),de&&Q.fog===!0&&re.refreshFogUniforms(Bt,de),re.refreshMaterialUniforms(Bt,Q,ie,te,M.state.transmissionRenderTarget[b.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let vt=L,Vt=0;for(let Oi of M.state.lightProbeGridArray)Oi.texture!==null&&(vt.textures[Vt]=Oi.texture,vt.min[Vt]=Oi.boundingBox.min,vt.max[Vt]=Oi.boundingBox.max,vt.resolution[Vt]=Oi.resolution,vt.intensity[Vt]=Oi.intensity,Vt++);for(let Oi in vt)vt[Oi].length=Vt;Bt.probesSH.value=vt.textures,Bt.probesMin.value=vt.min,Bt.probesMax.value=vt.max,Bt.probesResolution.value=vt.resolution,Bt.probesIntensity.value=vt.intensity}Cn.upload(W,bh(Ne),Bt,Xe)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Cn.upload(W,bh(Ne),Bt,Xe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&nt.setValue(W,"center",K.center),nt.setValue(W,"modelViewMatrix",K.modelViewMatrix),nt.setValue(W,"normalMatrix",K.normalMatrix),nt.setValue(W,"modelMatrix",K.matrixWorld),Q.uniformsGroups!==void 0){let vt=Q.uniformsGroups;for(let Vt=0,Oi=vt.length;Vt<Oi;Vt++){let Rh=vt[Vt];Ee.update(Rh,Ht),Ee.bind(Rh,Ht)}}return Ht}function Dd(b,V){b.ambientLightColor.needsUpdate=V,b.sunLights.needsUpdate=V,b.sunLightShadows.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function Id(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(b,V,$){let Q=ze.get(b);Q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ze.get(b.texture).__webglTexture=V,ze.get(b.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:$,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){let $=ze.get(b);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(b,V=0,$=0){O=b,I=V,k=$;let Q=null,K=!1,de=!1;if(b){let Se=ze.get(b);if(Se.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(W.FRAMEBUFFER,Se.__webglFramebuffer),U.copy(b.viewport),J.copy(b.scissor),G=b.scissorTest,me.viewport(U),me.scissor(J),me.setScissorTest(G),z=-1;return}else if(Se.__webglFramebuffer===void 0)Xe.setupRenderTarget(b);else if(Se.__hasExternalTextures)Xe.rebindTextures(b,ze.get(b.texture).__webglTexture,ze.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ge=b.depthTexture;if(Se.__boundDepthTexture!==Ge){if(Ge!==null&&ze.has(Ge)&&(b.width!==Ge.image.width||b.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(b)}}let xe=b.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(de=!0);let Ae=ze.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ae[V])?Q=Ae[V][$]:Q=Ae[V],K=!0):b.samples>0&&Xe.useMultisampledRTT(b)===!1?Q=ze.get(b).__webglMultisampledFramebuffer:Array.isArray(Ae)?Q=Ae[$]:Q=Ae,U.copy(b.viewport),J.copy(b.scissor),G=b.scissorTest}else U.copy(Be).multiplyScalar(ie).round(),J.copy(ge).multiplyScalar(ie).round(),G=Ke;if($!==0&&(Q=P),me.bindFramebuffer(W.FRAMEBUFFER,Q)&&me.drawBuffers(b,Q),me.viewport(U),me.scissor(J),me.setScissorTest(G),K){let Se=ze.get(b.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,Se.__webglTexture,$)}else if(de){let Se=V;for(let xe=0;xe<b.textures.length;xe++){let Ae=ze.get(b.textures[xe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+xe,Ae.__webglTexture,$,Se)}}else if(b!==null&&$!==0){let Se=ze.get(b.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Se.__webglTexture,$)}z=-1};function Ah(b){let V=ze.get(b);return(V.__readFormat!==b.format||V.__readType!==b.type)&&(V.__readFormat=b.format,V.__readType=b.type,V.__formatReadable=Lt.textureFormatReadable(b.format),V.__typeReadable=Lt.textureTypeReadable(b.type)),V}this.readRenderTargetPixels=function(b,V,$,Q,K,de,Se,xe=0){if(!(b&&b.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Ge=me.getBoundFramebuffer(W.READ_FRAMEBUFFER);me.bindFramebuffer(W.READ_FRAMEBUFFER,Ae);try{let Qe=b.textures[xe],st=Qe.format,Le=Qe.type;b.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+xe);let lt=Ah(Qe);if(lt.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-Q&&$>=0&&$<=b.height-K&&W.readPixels(V,$,Q,K,se.convert(st),se.convert(Le),de)}finally{me.bindFramebuffer(W.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(b,V,$,Q,K,de,Se,xe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(V>=0&&V<=b.width-Q&&$>=0&&$<=b.height-K){let Ge=me.getBoundFramebuffer(W.READ_FRAMEBUFFER);me.bindFramebuffer(W.READ_FRAMEBUFFER,Ae);let Qe=b.textures[xe],st=Qe.format,Le=Qe.type;b.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+xe);let lt=Ah(Qe);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Et),W.bufferData(W.PIXEL_PACK_BUFFER,de.byteLength,W.STREAM_READ),W.readPixels(V,$,Q,K,se.convert(st),se.convert(Le),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(W.READ_FRAMEBUFFER,Ge);let gt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await xp(W,gt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Et),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,de),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Et),W.deleteSync(gt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,$=0){let Q=Math.pow(2,-$),K=Math.floor(b.image.width*Q),de=Math.floor(b.image.height*Q),Se=V!==null?V.x:0,xe=V!==null?V.y:0;Xe.setTexture2D(b,0),me.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,$,0,0,Se,xe,K,de),me.unbindTexture()},this.copyTextureToTexture=function(b,V,$=null,Q=null,K=0,de=0){let Se,xe,Ae,Ge,Qe,st,Le,lt,Et,gt=b.isCompressedTexture?b.mipmaps[de]:b.image;if($!==null)Se=$.max.x-$.min.x,xe=$.max.y-$.min.y,Ae=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,Qe=$.min.y,st=$.isBox3?$.min.z:0;else{let nt=Math.pow(2,-K);Se=Math.floor(b.width*nt),xe=Math.floor(b.height*nt),b.isDataArrayTexture?Ae=gt.depth:b.isData3DTexture?Ae=Math.floor(gt.depth*nt):Ae=1,Ge=0,Qe=0,st=0}Q!==null?(Le=Q.x,lt=Q.y,Et=Q.z):(Le=0,lt=0,Et=0);let _t=se.convert(V.format),At=se.convert(V.type),Ne;V.isData3DTexture?(Xe.setTexture3D(V,0),Ne=W.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Xe.setTexture2DArray(V,0),Ne=W.TEXTURE_2D_ARRAY):(Xe.setTexture2D(V,0),Ne=W.TEXTURE_2D),me.activeTexture(W.TEXTURE0),me.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),me.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),me.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment);let Kt=me.getParameter(W.UNPACK_ROW_LENGTH),Ur=me.getParameter(W.UNPACK_IMAGE_HEIGHT),Or=me.getParameter(W.UNPACK_SKIP_PIXELS),Ht=me.getParameter(W.UNPACK_SKIP_ROWS),Gs=me.getParameter(W.UNPACK_SKIP_IMAGES);me.pixelStorei(W.UNPACK_ROW_LENGTH,gt.width),me.pixelStorei(W.UNPACK_IMAGE_HEIGHT,gt.height),me.pixelStorei(W.UNPACK_SKIP_PIXELS,Ge),me.pixelStorei(W.UNPACK_SKIP_ROWS,Qe),me.pixelStorei(W.UNPACK_SKIP_IMAGES,st);let mr=b.isDataArrayTexture||b.isData3DTexture,Fr=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){let nt=ze.get(b),Bt=ze.get(V),wi=ze.get(nt.__renderTarget),vt=ze.get(Bt.__renderTarget);me.bindFramebuffer(W.READ_FRAMEBUFFER,wi.__webglFramebuffer),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Vt=0;Vt<Ae;Vt++)mr&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ze.get(b).__webglTexture,K,st+Vt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ze.get(V).__webglTexture,de,Et+Vt)),W.blitFramebuffer(Ge,Qe,Ge+Se,Qe+xe,Le,lt,Le+Se,lt+xe,W.DEPTH_BUFFER_BIT,W.NEAREST);me.bindFramebuffer(W.READ_FRAMEBUFFER,null),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(K!==0||b.isRenderTargetTexture||ze.has(b)){let nt=ze.get(b),Bt=ze.get(V);me.bindFramebuffer(W.READ_FRAMEBUFFER,A),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,R);for(let wi=0;wi<Ae;wi++)mr?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,nt.__webglTexture,K,st+wi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,nt.__webglTexture,K),Fr?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.__webglTexture,de,Et+wi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Bt.__webglTexture,de),K!==0?W.blitFramebuffer(Ge,Qe,Ge+Se,Qe+xe,Le,lt,Le+Se,lt+xe,W.COLOR_BUFFER_BIT,W.NEAREST):Fr?W.copyTexSubImage3D(Ne,de,Le,lt,Et+wi,Ge,Qe,Se,xe):W.copyTexSubImage2D(Ne,de,Le,lt,Ge,Qe,Se,xe);me.bindFramebuffer(W.READ_FRAMEBUFFER,null),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Fr?b.isDataTexture||b.isData3DTexture?W.texSubImage3D(Ne,de,Le,lt,Et,Se,xe,Ae,_t,At,gt.data):V.isCompressedArrayTexture?W.compressedTexSubImage3D(Ne,de,Le,lt,Et,gt.width,gt.height,Ae,_t,gt.data):W.texSubImage3D(Ne,de,Le,lt,Et,Se,xe,Ae,_t,At,gt):b.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,de,Le,lt,Se,xe,_t,At,gt.data):b.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,de,Le,lt,gt.width,gt.height,_t,gt.data):W.texSubImage2D(W.TEXTURE_2D,de,Le,lt,Se,xe,_t,At,gt);me.pixelStorei(W.UNPACK_ROW_LENGTH,Kt),me.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ur),me.pixelStorei(W.UNPACK_SKIP_PIXELS,Or),me.pixelStorei(W.UNPACK_SKIP_ROWS,Ht),me.pixelStorei(W.UNPACK_SKIP_IMAGES,Gs),de===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&W.generateMipmap(Ne),me.unbindTexture()},this.initRenderTarget=function(b){ze.get(b).__webglFramebuffer===void 0&&Xe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Xe.setTextureCube(b,0):b.isData3DTexture?Xe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Xe.setTexture2DArray(b,0):Xe.setTexture2D(b,0),me.unbindTexture()},this.resetState=function(){I=0,k=0,O=null,me.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}},ts=new j;function Si(e,t,i,r,a,s){let n=2*Math.PI*a/4,o=Math.max(s-2*a,0),l=Math.PI/4;ts.copy(t),ts[r]=0,ts.normalize();let h=.5*n/(n+o),c=1-ts.angleTo(e)/l;return Math.sign(ts[i])===1?c*h:o/(n+o)+h+h*(1-c)}var Ms=class ad extends Yt{constructor(t=1,i=1,r=1,a=2,s=.1){let n=a*2+1;if(s=Math.min(t/2,i/2,r/2,s),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:r,segments:a,radius:s},n===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new j,h=new j,c=new j(t,i,r).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,_=new j,v=.5/n;for(let m=0,T=0;m<d.length;m+=3,T+=2)switch(l.fromArray(d,m),h.copy(l),h.x-=Math.sign(h.x)*v,h.y-=Math.sign(h.y)*v,h.z-=Math.sign(h.z)*v,h.normalize(),d[m+0]=c.x*Math.sign(l.x)+h.x*s,d[m+1]=c.y*Math.sign(l.y)+h.y*s,d[m+2]=c.z*Math.sign(l.z)+h.z*s,u[m+0]=h.x,u[m+1]=h.y,u[m+2]=h.z,Math.floor(m/g)){case 0:_.set(1,0,0),p[T+0]=Si(_,h,"z","y",s,r),p[T+1]=1-Si(_,h,"y","z",s,i);break;case 1:_.set(-1,0,0),p[T+0]=1-Si(_,h,"z","y",s,r),p[T+1]=1-Si(_,h,"y","z",s,i);break;case 2:_.set(0,1,0),p[T+0]=1-Si(_,h,"x","z",s,t),p[T+1]=Si(_,h,"z","x",s,r);break;case 3:_.set(0,-1,0),p[T+0]=1-Si(_,h,"x","z",s,t),p[T+1]=1-Si(_,h,"z","x",s,r);break;case 4:_.set(0,0,1),p[T+0]=1-Si(_,h,"x","y",s,t),p[T+1]=1-Si(_,h,"y","x",s,i);break;case 5:_.set(0,0,-1),p[T+0]=Si(_,h,"x","y",s,t),p[T+1]=1-Si(_,h,"y","x",s,i);break}}static fromJSON(t){return new ad(t.width,t.height,t.depth,t.segments,t.radius)}};var i1=new Float64Array(1),ax=new Int32Array(i1.buffer);function sd(e,t=Math.PI/3,i=1e-4){i=Math.max(i,Number.EPSILON);let r=e.index?e.toNonIndexed():e,a=r.attributes.position,s=a.count,n;if(a.isBufferAttribute===!0&&a.itemSize===3&&a.normalized===!1)n=a.array;else{n=new Float64Array(s*3);for(let M=0;M<s;M++)n[3*M+0]=a.getX(M),n[3*M+1]=a.getY(M),n[3*M+2]=a.getZ(M)}let o=Math.cos(t),l=(1+1e-10)/i,h=s/3,c=new Float64Array(h*3);for(let M=0;M<h;M++){let S=9*M,f=n[S+0],x=n[S+1],E=n[S+2],N=n[S+3],C=n[S+4],P=n[S+5],A=n[S+6],R=n[S+7],I=n[S+8],k=A-N,O=R-C,z=I-P,B=f-N,U=x-C,J=E-P,G=O*J-z*U,H=z*B-k*J,Y=k*U-O*B,q=1/(Math.sqrt(G*G+H*H+Y*Y)||1);c[3*M+0]=G*q,c[3*M+1]=H*q,c[3*M+2]=Y*q}let d=new Int32Array(s),u=new Float64Array(s*3),p=1;for(;p<s*2;)p<<=1;let g=p-1,_=new Int32Array(p),v=0;for(let M=0;M<s;M++){let S=3*M,f=Math.trunc(n[S+0]*l),x=Math.trunc(n[S+1]*l),E=Math.trunc(n[S+2]*l),N=(Math.imul(f,73856093)^Math.imul(x,19349663)^Math.imul(E,83492791))&g;for(;;){let C=_[N];if(C===0){let A=3*v;u[A+0]=f,u[A+1]=x,u[A+2]=E,_[N]=v+1,d[M]=v++;break}let P=3*(C-1);if(u[P+0]===f&&u[P+1]===x&&u[P+2]===E){d[M]=C-1;break}N=N+1&g}}let m=new Int32Array(v+1);for(let M=0;M<s;M++)m[d[M]+1]++;for(let M=0;M<v;M++)m[M+1]+=m[M];let T=new Int32Array(s),L=m.slice(0,v);for(let M=0;M<h;M++){let S=3*M;T[L[d[S+0]]++]=M,T[L[d[S+1]]++]=M,T[L[d[S+2]]++]=M}let y=new Float32Array(s*3);for(let M=0;M<h;M++){let S=3*M,f=c[S+0],x=c[S+1],E=c[S+2];for(let N=0;N<3;N++){let C=S+N,P=d[C],A=0,R=0,I=0;for(let O=m[P],z=m[P+1];O<z;O++){let B=3*T[O],U=c[B+0],J=c[B+1],G=c[B+2];f*U+x*J+E*G>o&&(A+=U,R+=J,I+=G)}let k=1/(Math.sqrt(A*A+R*R+I*I)||1);y[3*C+0]=A*k,y[3*C+1]=R*k,y[3*C+2]=I*k}}return r.setAttribute("normal",new sr(y,3,!1)),r}var Qr={};Hs(Qr,{DAY:()=>Kl,INK:()=>Ha,LIGHTS:()=>Yl,RED:()=>Ss,SHOW:()=>Jl,SILVER:()=>r1,block:()=>br,crisp:()=>Zl,knob:()=>n1,letter:()=>Ts,metal:()=>mi,place:()=>ld,plate:()=>Dt,slice:()=>Ql,solid:()=>Zr,studio:()=>ys,stuff:()=>cr,turned:()=>wr,write:()=>ut});var Ha="#0a0a0b",r1="#c9ccd0",Ss="#ff302b";function ys(e,t,i=!1){let r=new Hn,[a,s]=i?[.34,1.5]:[.012,.3];r.add(new je(new Yt(60,60,60),new ni({side:qt,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 v;void main(){float h=normalize(v).z;gl_FragColor=vec4(vec3(.97,.985,1.)*mix("+a.toFixed(3)+","+s.toFixed(3)+",smoothstep(-.15,.95,h)),1.);}"})));for(let[l,h,c,d,u=.6,p=[1,1,1]]of t){let g=new je(new Tt(l,h),new ni({side:fi,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ca,uniforms:{p:{value:new j(...p).multiplyScalar(d)},s:{value:u}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform vec3 p;uniform float s;void main(){vec2 a=smoothstep(vec2(1.),vec2(1.-s),abs(v));gl_FragColor=vec4(p*a.x*a.y,1.);}"}));g.position.set(...c),g.up.set(0,0,1),g.lookAt(0,0,0),r.add(g)}let n=new kn(e),o=n.fromScene(r,0,.1,100,{size:512});return n.dispose(),o.texture}var Yl=[[3.4,15,[-9,-2.5,5],9],[2.6,13,[9,-1.5,4.5],7],[15,4.4,[0,2.5,11],6.5],[20,3.4,[0,11,6.5],4.6,.8],[13,1.6,[-2,-11,1.8],2.6,.8],[7,6,[3,-8,8.5],1.6,1],[.14,20,[10.5,3.4,4],9,.5,[1,.05,.035]]],Jl=[[6.5,13,[-8.4,-7.6,3.6],2.3,1],[1.3,15,[-3.4,-10.6,2.6],5.5,.8],[2.4,15,[2.6,-10.8,3],1.5,1],[3.2,15,[-10.6,-1.6,4.4],9],[2.6,13,[9.4,-1.5,4.5],7],[15,4.4,[0,2.5,11],7],[20,3.4,[0,11,6.5],4.6,.8],[14,2.6,[0,-8,-6],.5,1],[.16,20,[10.5,3.4,4],22,.4,[1,.05,.035]]],Kl=[[5,16,[-9,-2.5,6],5],[4,14,[9,-1.5,5.5],4],[18,6,[0,2.5,11],4.4],[22,3,[0,11,7],2.4,.8],[13,1.6,[-2,-11,2.4],1.2,.8]],nd="13.0";function ql(e){return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPlace;`).replace("#include <project_vertex>",`#include <project_vertex>
      { vec4 place = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        place = instanceMatrix * place;
      #endif
        vPlace = (modelMatrix * place).xyz; }`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPlace;`).replace("#include <envmap_physical_pars_fragment>",Ye?Ye.envmap_physical_pars_fragment.replace(/envMapRotation \* reflectVec/g,"bend(envMapRotation * reflectVec)").replace("#ifdef USE_ENVMAP",`#ifdef USE_ENVMAP
        vec3 bend(vec3 r) { vec3 p = vPlace; float b = dot(p, r), c = dot(p, p) - ${nd} * ${nd}, d = b * b - c; return d > 0. ? normalize(p + r * (sqrt(d) - b)) : r; }`):"#include <envmap_physical_pars_fragment>")},e}var mi=(e,t,i={})=>ql(new Hl({color:e,metalness:1,roughness:t,envMapIntensity:1,...i})),cr={silver:()=>mi(14211805,.17),satin:()=>mi(12896203,.3),steel:()=>mi(5527387,.27),dark:()=>mi(2040099,.32),black:()=>ql(new Hl({color:394759,metalness:0,roughness:.3,clearcoat:.7,clearcoatRoughness:.12})),matte:()=>ql(new Gl({color:723981,metalness:0,roughness:.62})),glow:(e=16777215,t=1)=>new yt({color:new We(e).multiplyScalar(t),toneMapped:!1})},a1="Inter, system-ui, sans-serif";function Dt(e,t,i,r=2){let a=document.createElement("canvas");a.width=Math.round(e*r),a.height=Math.round(t*r);let s=a.getContext("2d"),n=new Ba(a);return n.colorSpace=jt,n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=Tr,n.redraw=o=>{s.setTransform(r,0,0,r,0,0),s.clearRect(0,0,e,t),o(s,e,t),n.needsUpdate=!0},n.redraw(i),n}function ut(e,t,i,r,a,{weight:s=560,color:n=Ha,align:o="left",spacing:l=0,font:h=a1}={}){e.font=`${s} ${a}px ${h}`,e.fillStyle=n,e.textAlign=o,e.textBaseline="alphabetic",e.letterSpacing=l+"px",e.fillText(t,i,r)}function br(e,t,i,r,{radius:a=.035,top:s,segments:n=3}={}){let o=new Ms(e,t,i,n,Math.min(a,i/2-.001,e/2-.001,t/2-.001));return new je(o,s?[r,r,r,r,s,r]:r)}function wr(e,t,i=96){let r=new Iu(e.map(([a,s])=>new pe(Math.max(a,1e-4),s)).reverse(),i);return r.rotateX(Math.PI/2),new je(Zl(r),t)}function Zl(e,t=.5){return sd(e,t)}function Zr(e,t,i,r,{side:a=r,holes:s=[]}={}){let n=e.map(d=>{let u=new kl(d.map(([p,g])=>new pe(p,g)));return u.holes=s.map(p=>new Bn(p.map(([g,_])=>new pe(g,_)))),u}),o=new Nu(n,{depth:t-2*i,bevelEnabled:i>0,bevelThickness:i,bevelSize:i,bevelOffset:-i,bevelSegments:3,curveSegments:1});o.translate(0,0,i);let l=Zl(o,.5),h=l.attributes.normal,c=l.attributes.position;for(let{start:d,count:u,materialIndex:p}of l.groups)if(!p)for(let g=d;g<d+u;g++)h.setXYZ(g,0,0,c.getZ(g)>t/2?1:-1);return new je(l,[r,a])}var ld=(e,t,i,r=0)=>(e.position.set(t,i,r),e),s1="M211,-23.5Q130,-63 85.5,-133.5Q41,-204 41,-297Q41,-389 73.5,-466Q106,-543 166,-599Q226,-655 308.5,-685.5Q391,-716 491,-716Q601,-716 680.5,-681.5Q760,-647 809,-579L640,-448Q606,-492 568,-508.5Q530,-525 480,-525Q434,-525 397,-509.5Q360,-494 333.5,-465.5Q307,-437 293,-398Q279,-359 279,-312Q279,-271 297.5,-240Q316,-209 350.5,-192Q385,-175 433,-175Q467.68,-175 502.37,-185.15L539,-369L744,-369L684,-67Q629,-27 556,-5.5Q483,16 400,16Q292,16 211,-23.5Z";function Ts(e=16){let t=[],i;for(let[,s,n]of s1.matchAll(/([MLQZ])([^MLQZ]*)/g)){let o=(n.match(/-?[\d.]+/g)||[]).map(Number);if(s=="M"||s=="L")t.push(i=o);else if(s=="Q"){let[l,h]=i,[c,d,u,p]=o;for(let g=1;g<=e;g++){let _=g/e,v=1-_;t.push([v*v*l+2*_*v*c+_*_*u,v*v*h+2*_*v*d+_*_*p])}i=[u,p]}}let r=t[0],a=t[t.length-1];return Math.hypot(r[0]-a[0],r[1]-a[1])<1&&t.pop(),t.map(([s,n])=>[(s-425)/366,-(n+350)/366]).reverse()}function od(e,t,i){let r=d=>i?d>t:d<t,a=[],s=[];if(e.forEach((d,u)=>{let p=e[(u+1)%e.length];if(a.push(d),r(d[1])!=r(p[1])){let g=(t-d[1])/(p[1]-d[1]),_=[d[0]+(p[0]-d[0])*g,t];_.isIn=r(p[1]),a.push(_),s.push(_)}}),!s.length)return e.length&&r(e[0][1])?[e]:[];let n=[...s].sort((d,u)=>d[0]-u[0]),o=new Map(n.map((d,u)=>[d,n[u^1]])),l=new Map;s.filter(d=>d.isIn).forEach(d=>{let u=[d],p=a.indexOf(d);do p=(p+1)%a.length,u.push(a[p]);while(a[p].isIn!==!1);l.set(d,u)});let h=[],c=new Set;for(let d of l.keys()){if(c.has(d))continue;let u=d,p=[];do{c.add(u);let g=l.get(u);p.push(...g),u=o.get(g[g.length-1])}while(u&&u!==d&&!c.has(u));h.push(p)}return h}var Ql=(e,t,i)=>od(e,t,!0).flatMap(r=>od(r,i,!1));function n1(e=.44,t=.5,{body:i=cr.silver(),mark:r=cr.black()}={}){let a=e,s=t,n=new De,o=new De;o.add(wr([[0,s-.014],[a*.8,s-.014],[a*.85,s],[a*.93,s],[a*.98,s-.02],[a,s-.06],[a,.03],[a*.98,0]],i));let l=br(a*.09,a*.62,.016,r,{radius:.007});return l.position.set(0,a*.5,s-.008),o.add(l),n.add(o,wr([[a*1.06,0],[a*1.06,.03],[a*1.14,.03],[a*1.16,0]],cr.dark())),n.turn=h=>{o.rotation.z=-h},n.grip=o,n}var ws=matchMedia("(prefers-reduced-motion: reduce)"),ct=(e,t,i)=>e+(t-e)*i,qe=(e,t=0,i=1)=>Math.min(i,Math.max(t,e)),li=e=>(e=qe(e),e*e*(3-2*e));var Ve=class{constructor(t=0,i=7){this.now=t,this.goal=t,this.speed=i}step(t){let i=this.goal-this.now;return this.now=Math.abs(i)<1e-4?this.goal:this.now+i*(1-Math.exp(-t*this.speed)),this.now}jump(t){this.now=this.goal=t}get rests(){return this.now===this.goal}},Xn=class{constructor(){this.views=[],this.pointer={x:0,y:0},this.soft={x:new Ve(0,4),y:new Ve(0,4)},this.last=0,this.w=0,this.h=0;let t=this.renderer=new rd({antialias:!0,alpha:!0,powerPreference:"high-performance"});t.toneMapping=Gn,t.toneMappingExposure=1.06,t.setPixelRatio(1),t.setScissorTest(!0),this.light(),addEventListener("resize",()=>this.wake()),addEventListener("pointermove",i=>{i.pointerType!="touch"&&(this.pointer.x=i.clientX/innerWidth*2-1,this.pointer.y=1-i.clientY/innerHeight*2,this.wake())},{passive:!0}),addEventListener("scroll",()=>this.wake(),{passive:!0}),document.addEventListener("visibilitychange",()=>this.wake()),t.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),this.isLost=!0,this.isRunning=!1,document.documentElement.classList.remove("live")}),t.domElement.addEventListener("webglcontextrestored",()=>{this.isLost=!1,t.setScissorTest(!0),this.light();for(let i of this.views)i.scene=i.frame=i.touch=i.over=i.held=null;document.documentElement.classList.add("live"),this.wake()}),this.tick=this.tick.bind(this)}light(){let t=this.renderer;this.night=ys(t,Yl),this.day=ys(t,Kl,!0),this.show=ys(t,Jl)}add(t,i,r={}){let a={canvas:t,make:i,scene:null,g:t.getContext("2d"),touch:null,...r};return this.views.push(a),this.listen(a),this.wake(),a}wake(t=1200){this.until=Math.max(this.until||0,performance.now()+t),!this.isRunning&&!this.isLost&&(this.isRunning=!0,requestAnimationFrame(this.tick))}build(t){let i=t.scene=new Hn,r=t.camera=new yi(24,1,1,160);r.up.set(0,0,1),i.environment=t.isDay?this.day:this.night,Object.assign(t,t.make({scene:i,camera:r,stage:this,view:t,wake:a=>this.wake(a)}))}drop(t){let i=new Set,r=a=>{a?.dispose&&!a.isShared&&!i.has(a)&&(i.add(a),a.dispose(),a.image?.getContext&&(a.image.width=a.image.height=0))};t.scene.traverse(a=>{r(a.geometry);for(let s of[a.material].flat())if(s){for(let n in s)s[n]?.isTexture&&n!="envMap"&&!s[n].isRenderTargetTexture&&r(s[n]);r(s)}a.isInstancedMesh&&a.dispose()}),t.scene=t.frame=t.touch=t.over=t.held=null}tidy(t,i){if(t-(this.tidied||0)<700)return;this.tidied=t;let r=this.views.filter(a=>a.scene&&!a.isSeen&&!a.held).map(a=>{let s=a.canvas.getBoundingClientRect();return[s.width?Math.max(s.top-i,-s.bottom,0):1e6,a]}).sort((a,s)=>a[0]-s[0]);for(let[a,s]of r.slice(innerWidth>1100?6:3))a>i*2&&this.drop(s)}tick(t){if(this.isLost)return;let i=Math.min(.05,(t-this.last)/1e3||.016);this.last=t,this.soft.x.goal=this.pointer.x,this.soft.y.goal=this.pointer.y;let r=ws.matches?0:this.soft.x.step(i),a=ws.matches?0:this.soft.y.step(i),s=innerHeight,n=this.renderer,o=!this.soft.x.rests||!this.soft.y.rests;for(let l of this.views){let h=l.canvas.getBoundingClientRect();if(!h.width||h.bottom<-s*.8||h.top>s*1.8){l.isSeen&&(l.isSeen=!1,l.away?.());continue}let c=h.bottom>0&&h.top<s;if(!l.scene){if(!c&&t-(this.built||0)<120){o=!0;continue}this.built=t,this.build(l)}if(!c){l.isSeen&&(l.isSeen=!1,l.away?.());continue}l.isSeen=!0;let d=Math.min(devicePixelRatio||1,l.sharp||2,Math.sqrt(9e6/(h.width*h.height))),u=Math.round(h.width*d),p=Math.round(h.height*d),g=l.canvas,_=l.camera;(g.width!=u||g.height!=p)&&(g.width=u,g.height=p),(u>this.w||p>this.h)&&(this.w=Math.max(this.w,u),this.h=Math.max(this.h,p),n.setSize(this.w,this.h,!1)),_.aspect=u/p,o=l.frame({dt:i,now:t/1e3,mx:r,my:a,w:h.width,h:h.height,aspect:u/p,camera:_,box:h,H:s})!==!1||o,_.updateProjectionMatrix(),n.setViewport(0,0,u,p),n.setScissor(0,0,u,p),n.clear(),n.render(l.scene,_),l.g.globalCompositeOperation="copy",l.g.drawImage(n.domElement,0,this.h-p,u,p,0,0,u,p)}this.tidy(t,s),!document.hidden&&(o&&!ws.matches||t<this.until)?requestAnimationFrame(this.tick):this.isRunning=!1}listen(t){let i=t.canvas,r=new Vu,a=new pe,s=l=>{if(!t.scene||!t.touch)return null;let h=i.getBoundingClientRect();a.set((l.clientX-h.left)/h.width*2-1,1-(l.clientY-h.top)/h.height*2),r.setFromCamera(a,t.camera);for(let c of r.intersectObjects(t.touch,!0)){let d=c.object;for(;d&&!d.act;)d=d.parent;if(d&&d.visible)return{thing:d,hit:c}}return null},n=l=>{l!=t.over&&(t.over?.act.over?.(!1),l?.act.over?.(!0),t.over=l,i.style.cursor=l?l.act.cursor||"pointer":"",this.wake())};i.addEventListener("pointermove",l=>{t.held?(t.held.act.drag?.(l.clientX-t.from[0],l.clientY-t.from[1],l),this.wake()):l.pointerType=="mouse"&&n(s(l)?.thing||null)}),i.addEventListener("pointerleave",()=>{t.held||n(null)}),i.addEventListener("pointerdown",l=>{if(l.button)return;let h=s(l);if(h){if(l.pointerType=="mouse"&&l.preventDefault(),l.pointerType=="mouse"||h.thing.act.drag)try{i.setPointerCapture(l.pointerId)}catch{}t.held=h.thing,t.from=[l.clientX,l.clientY],h.thing.act.down?.(l,h.hit),this.wake()}});let o=l=>{t.held&&(t.held.act.up?.(l),t.held=null,this.wake())};i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o)}};var nh={};Hs(nh,{aim:()=>ti,decks:()=>T1,hero:()=>f1,mixer:()=>M1,padModes:()=>sh,pads:()=>_1,pose:()=>ci,shadow:()=>_i,stems:()=>b1,sway:()=>ii,sync:()=>w1});var $l=(e,t)=>{let i=Math.imul((t|0)+(e*7919|0),374761393);return i=Math.imul(i^i>>>13,1274126177),i=Math.imul(i^i>>>15,668265263),((i^i>>>16)>>>0)/4294967296},Qt=(e,t)=>{let i=Math.floor(t),r=t-i,a=r*r*(3-2*r);return $l(e,i)*(1-a)+$l(e,i+1)*a},Ni=(e,t,i)=>e<0?0:e<t?e/t:Math.exp(-(e-t)/i),Er=e=>e-Math.floor(e),Ar=Math.max,Va=(e,t,i)=>1-i+i*$l(e,Math.floor(t+.001)),o1=[0,0,.66,.5,0,.7,0,.6,0,0,.72,0,.4,.66,0,.7],l1=[[.05,.34,.8],[.46,.2,.62],[.74,.52,.95],[1.42,.3,.7],[1.8,.62,1],[2.6,.2,.5],[2.92,.72,.86]],qi={drums(e,t=5){let i=Er(e),r=Math.floor(e)&3,a=Er(e+.5),s=Va(t,e,.14),n=Ar(Ni(i,.02,.13)*s,Ni(a,.012,.06)*.5*Va(t+40,e+.5,.3),Ni(Er(e*4)/4,.006,.025)*.2*Va(t+44,e*4,.6));return(r==1||r==3)&&(n=Ar(n,Ni(i,.008,.11)*.92)),n},bass(e,t=5){let i=Er(e*4)/4,r=Math.floor(e*4)&15;return 1.12*(o1[r+(Math.floor(e/4)%4==3?2:0)&15]*Va(t+41,e*4,.25))*Ni(i,.022,.2)*(.84+.16*Math.abs(Math.sin(i*Math.PI*30)))},vocals(e,t=5){let i=Er(e/8)*8,r=.012;if(i<4.2)for(let[a,s,n]of l1){let o=i-a;o>0&&o<s&&(r=Ar(r,Math.pow(Math.sin(Math.PI*Math.min(1,o/s)),.6)*n*(.7+.2*Math.abs(Math.sin(o*46))+.1*Qt(t,e*30))))}return r},music(e,t=5){let i=Er(e/4)*4,r=.13+.1*Math.sin(e*.785+t)*Qt(t+2,e*3);for(let[a,s]of[[0,.62],[.75,.5],[1.5,.72],[2.75,.56],[3.25,.66]])r=Ar(r,s*Ni(i-a,.03,.34));return r*(.86+.14*Qt(t+3,e*26))}};function gi(e,t=5){let i=Er(e),r=Math.floor(e)&3,a=Er(e+.5),s=Va(t,e,.16),n=Ar(Ni(i,.02,.15)*s,qi.bass(e,t)*.8),o=Ar(Ni(i,.006,.05)*.9*s,qi.bass(e,t)*.4,qi.vocals(e,t)*.72,qi.music(e,t)*.62),l=Ar(Ni(i,.004,.03)*.6*s,Ni(a,.012,.07)*.52*Va(t+40,e+.5,.3));return(r==1||r==3)&&(l=Ar(l,Ni(i,.008,.08)*.8)),[n,o,l]}var eh="#165ce8",th="#e08e24",ih="#fff5e4",rh="#8d93a8",wt={white:"#e6e7e9",pink:"#ee86b7",yellow:"#f2c84b",orange:"#f39447",blue:"#5b9bff",aqua:"#3fc9c0",green:"#62cf8d",purple:"#a993f7"},jn=(e,t=1)=>new yt({color:new We(e).multiplyScalar(t),toneMapped:!1}),bs;function h1(){if(bs)return bs;let e=document.createElement("canvas");e.width=128,e.height=8;let t=e.getContext("2d"),i=t.createLinearGradient(0,0,128,0);for(let[r,a]of[[0,0],[.3,.06],[.45,.3],[.5,.7],[.55,.3],[.7,.06],[1,0]])i.addColorStop(r,`rgba(255,255,255,${a})`);return t.fillStyle=i,t.fillRect(0,0,128,8),bs=new Ba(e),bs.isShared=!0,bs}function vi(e,t=Ss,i=.02,r=.5){let a=new De,s=new je(new Yt(i,e,i),jn(t,1.25));if(a.add(s),r){let n=new je(new Tt(r,e),new yt({map:h1(),color:t,transparent:!0,blending:Ca,depthWrite:!1,opacity:.5,side:fi,toneMapped:!1}));n.position.z=i/2+.002,n.renderOrder=2,a.add(n),a.glow=n.material}return a}function $t(e,t,{z:i=0,depth:r=.82,size:a=60}={}){let s=new De;s.scale.z=-1,s.position.z=2*i;for(let o of t)s.add(o.clone(!0));let n=new je(new Tt(a,a),new yt({color:0,transparent:!0,opacity:r}));return n.position.z=i-.001,n.renderOrder=1,e.add(s,n),s}var hd=[640,540],hi=class extends De{constructor({w:t=2.04,d:i=1.72,h:r=.3,look:a,press:s,isDay:n=!1}){super(),this.size=[t,i,r],this.depth=new Ve(0,26),this.over=new Ve(0,14),this.on=new Ve(0,12),this.turn=new Ve(0,9),this.press=s,this.isDown=!1,this.top=mi(16777215,.24),this.body=mi(10133155,.24),this.edge=jn("#000"),this.picture=Dt(hd[0],Math.round(hd[0]*i/t),()=>{},1),this.top.map=this.picture,this.block=br(t,i,r,this.body,{radius:.045,top:this.top}),this.strip=new je(new Yt(.035,i-.16,.012),this.edge),this.strip.position.set(-t/2+.085,0,r/2+.002),this.cap=new De,this.cap.add(this.block,this.strip),this.cap.position.z=r/2,this.add(this.cap),this.act={over:o=>{this.over.goal=o?1:0},down:()=>{this.isDown=!0,this.press?.(this,!0)},up:()=>{this.isDown=!1,this.press?.(this,!1)}},this.show(a)}show(t,i=0){if(this.look&&t!==this.look){this.next=t,this.wait=i,this.isTurning=!0;return}this.look=t,this.draw()}set(t){this.isTurning&&this.next?this.next={...this.next,...t}:(this.look={...this.look,...t},this.draw())}tap(t){this.tapped=t}draw(){let{letter:t,name:i="",small:r="",colour:a,isOn:s,isEmpty:n,level:o,centre:l}=this.look,h=n?"rgba(10,10,11,.42)":Ha;this.picture.redraw((c,d,u)=>{if(c.fillStyle=s?"#ffffff":n?"#5c6065":"#a4a8ad",c.fillRect(0,0,d,u),l){ut(c,t??i,d/2,u/2+(r?14:34),t!=null?150:Math.min(100,(d-70)/Math.max(4,String(i).length)*1.75),{align:"center",color:h,weight:t!=null?280:560,spacing:t!=null?-4:-.5}),r&&ut(c,r,d/2,u-66,42,{align:"center",color:h,weight:460});return}t!=null&&ut(c,t,62,132,104,{color:h,weight:300}),ut(c,i,62,u-(r?104:o!=null?118:62),54,{color:h,weight:580,spacing:-.6}),r&&ut(c,r,62,u-48,42,{color:h,weight:420}),o!=null&&(c.fillStyle="rgba(10,10,11,.22)",c.fillRect(62,u-72,d-124,12),c.fillStyle=Ha,c.fillRect(62,u-72,(d-124)*o,12))}),this.edge.color.set(a||"#000").multiplyScalar(a?1.15:1),this.strip.visible=!!a,this.on.goal=s?1:0}step(t){if(this.isTurning&&(this.wait-=t,this.wait<=0)){this.turn.goal=1;let o=this.turn.step(t);o>.5&&this.next&&(this.look=this.next,this.next=null,this.draw()),o>.995&&(this.isTurning=!1,this.turn.jump(0))}this.tapped=Math.max(0,(this.tapped||0)-t);let i=this.turn.now,r=this.depth,a=this.size[2];r.goal=this.isDown||this.tapped>0?1:0,this.cap.position.z=a/2-r.step(t)*a*.42+Math.sin(i*Math.PI)*.5,this.cap.rotation.x=-i*Math.PI*2;let s=this.over.step(t),n=this.on.step(t);return this.top.color.setScalar(1+.22*s+.75*n),this.top.emissive?.setScalar(0),this.top.emissiveMap!==this.picture&&(this.top.emissiveMap=this.picture,this.top.needsUpdate=!0),this.top.emissive.setScalar(.34*n+(this.tapped>0?.3:0)),this.isTurning||!r.rests||!this.over.rests||!this.on.rests}},ur=class extends De{constructor({r:t=.46,h:i=.56,value:r=.5,isTwoSided:a=!0,color:s="#e6e7e9",change:n,label:o,cap:l=cr.silver()}){super(),this.value=new Ve(r,14),this.over=new Ve(0,14),this.change=n,this.r=t;let h=[[0,i-.014],[t*.8,i-.014],[t*.85,i],[t*.93,i],[t*.98,i-.02],[t,i-.06],[t,.03],[t*.98,0]];this.grip=new De,this.grip.add(wr(h,l));let c=br(t*.1,t*.62,.016,cr.black(),{radius:.007});c.position.set(0,t*.5,i-.007),this.grip.add(c),this.add(this.grip),this.arc=new ni({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{v:{value:r},from:{value:a?.5:0},c:{value:new We(s)},strong:{value:1}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float v,from,strong;uniform vec3 c;void main(){float r=length(p),a=atan(p.x,p.y)/6.2831853,t=(a+.375)/.75;float w=fwidth(r)*1.2,ring=smoothstep(${(t*1.2).toFixed(3)}-w,${(t*1.2).toFixed(3)},r)*(1.-smoothstep(${(t*1.32).toFixed(3)},${(t*1.32).toFixed(3)}+w,r));float in_=step(0.,t)*step(t,1.),lo=min(v,from),hi=max(v,from),e=fwidth(t)*1.2,on=smoothstep(lo-e,lo,t)*(1.-smoothstep(hi,hi+e,t));gl_FragColor=vec4(mix(vec3(.26),c*1.2*strong,on),ring*in_);
#include <colorspace_fragment>
}`});let d=new je(new Tt(t*3,t*3),this.arc);d.position.z=.006,this.add(d),o&&(this.add(this.words=Pt(o,t*4.4,t*.62)),this.words.position.set(0,-t*1.86,.008)),this.act={cursor:"grab",over:u=>{this.over.goal=u?1:0},down:()=>{this.start=this.value.goal},drag:(u,p)=>this.set(this.start+(u-p)/220),up:()=>{Math.abs(this.start-this.value.goal)<.004&&this.set(this.start>.52?.5:.82)}}}set(t){this.value.goal=qe(t),this.change?.(this.value.goal,this)}step(t){let i=this.value.step(t);return this.grip.rotation.z=-(i-.5)*1.5*Math.PI,this.arc.uniforms.v.value=i,this.arc.uniforms.strong.value=1+.5*this.over.step(t),!this.value.rests||!this.over.rests}};function Pt(e,t,i,{size:r=62,weight:a=520,color:s="#b9bdc2",align:n="center",spacing:o=0}={}){let l=160/i*.6,h=Math.round(t*l),c=Math.round(i*l),d=(g,_)=>(v,m,T)=>{v.clearRect(0,0,m,T),ut(v,g,n=="center"?m/2:2,T*.72,r*c/96,{weight:a,color:_,align:n,spacing:o})},u=Dt(h,c,d(e,s),2),p=new je(new Tt(t,i),new yt({map:u,transparent:!0,depthWrite:!1,toneMapped:!1}));return p.renderOrder=3,p.say=(g,_=s)=>{p.text!==g+_&&(p.text=g+_,u.redraw(d(g,_)))},p}var Di=class extends De{constructor({length:t=3.2,value:i=.8,isAcross:r=!1,change:a,w:s=.78,d:n=.4}){super(),this.value=new Ve(i,16),this.over=new Ve(0,14),this.length=t,this.isAcross=r;let o=new De,l=new je(new Yt(.05,t+.3,.01),new yt({color:0}));l.position.z=.004,o.add(l);let h=new yt({color:4869456});for(let u=0;u<=8;u++)for(let p of[-1,1]){let g=new je(new Tt(u%4?.1:.18,.012),h);g.position.set(p*(.42+(u%4?.05:.09)),(u/8-.5)*t,.004),o.add(g)}this.cap=new De;let c=br(s,n,.34,this.metal=cr.silver(),{radius:.05});c.position.z=.2;let d=br(s+.004,.035,.346,cr.black(),{radius:.004});d.position.z=.2,this.cap.add(c,d),o.add(this.cap),r&&(o.rotation.z=-Math.PI/2),this.add(o),this.act={cursor:"grab",over:u=>{this.over.goal=u?1:0},down:()=>{this.start=this.value.goal},drag:(u,p)=>{this.value.goal=qe(this.start+(r?u:-p)/(this.points||190)),a?.(this.value.goal,this)}}}step(t){return this.cap.position.y=(this.value.step(t)-.5)*this.length,this.metal.envMapIntensity=1+.35*this.over.step(t),!this.value.rests||!this.over.rests}},cd=new ht,qM=new j,YM=new or,JM=new j,ud=new We,Wa=class extends De{constructor({length:t=3.2,steps:i=26,w:r=.16}){super(),this.steps=i,this.now=0,this.goal=0,this.held=0;let a=new Yt(r,t/i*.66,.03);this.lamps=new Kr(a,new yt({toneMapped:!1}),i);for(let s=0;s<i;s++)cd.makeTranslation(0,(s+.5)/i*t-t/2,.015),this.lamps.setMatrixAt(s,cd),this.lamps.setColorAt(s,ud.set("#222426"));this.add(this.lamps)}show(t,i){this.now=Math.max(t,this.now-i*1.9),this.held=Math.max(this.now,this.held-i*.28);for(let r=0;r<this.steps;r++){let a=r/(this.steps-1),s=a<=this.now&&this.now>.01||Math.abs(a-this.held)<.5/this.steps&&this.held>.03;this.lamps.setColorAt(r,ud.set(s?r==this.steps-1?Ss:a>.8?"#ffffff":"#a9adb2":"#1d1f21"))}this.lamps.instanceColor.needsUpdate=!0}};var c1={play:(e,t,i)=>{e.beginPath(),e.moveTo(t*.4,i*.3),e.lineTo(t*.7,i*.5),e.lineTo(t*.4,i*.7),e.fill()},pause:(e,t,i)=>{e.fillRect(t*.37,i*.32,t*.09,i*.36),e.fillRect(t*.54,i*.32,t*.09,i*.36)},record:(e,t,i)=>{e.beginPath(),e.arc(t/2,i/2,t*.2,0,7),e.fill()}},Gt=class extends De{constructor({w:t=1.5,d:i=t,h:r=.3,isRound:a=!1,word:s,icon:n,isOn:o=!1,color:l=u1,rim:h,size:c=92,press:d}){super(),Object.assign(this,{word:s,icon:n,isOn:o,press:d,h:r,color:l,size:c,isRound:a}),this.depth=new Ve(0,26),this.over=new Ve(0,14),this.isDown=!1,this.face=mi(16777215,.26),this.pw=360,this.ph=Math.round(360*i/t),this.picture=Dt(this.pw,this.ph,()=>{},1),this.face.map=this.picture,this.face.emissiveMap=this.picture;let u=h||mi(10133155,.22);if(this.cap=new De,a){let p=t/2;this.cap.add(wr([[p*.955,r/2-.012],[p*.975,r/2],[p*.99,r/2-.008],[p,r/2-.03],[p,-r/2]],u));let g=new je(new gs(p*.957,96),this.face);g.position.z=r/2-.012,this.cap.add(g)}else this.cap.add(br(t,i,r,u,{radius:.04,top:this.face}));this.add(this.cap),this.cap.position.z=r/2,this.act={over:p=>{this.over.goal=p?1:0},down:()=>{this.isDown=!0,this.press?.(this,!0)},up:()=>{this.isDown=!1,this.press?.(this,!1)}},this.draw()}set(t){Object.keys(t).every(i=>this[i]===t[i])||(Object.assign(this,t),this.draw())}draw(){this.picture.redraw((t,i,r)=>{let a=this.isOn,s=a?Ha:this.color;t.fillStyle=a?"#c3c6ca":"#0b0c0d",t.fillRect(0,0,i,r),t.fillStyle=s,t.strokeStyle=s,a||(t.lineWidth=7,this.isRound?(t.beginPath(),t.arc(i/2,r/2,i/2-14,0,7),t.stroke()):t.strokeRect(12,12,i-24,r-24)),this.icon?c1[this.icon](t,i,r):ut(t,this.word,i/2,r/2+this.size*.36,this.size,{align:"center",weight:600,color:s,spacing:1})})}step(t){let i=this.depth;i.goal=this.isDown?1:0,this.cap.position.z=this.h/2-i.step(t)*this.h*.4;let r=this.over.step(t);return this.face.color.setScalar(1+.25*r),this.face.emissive.setScalar((this.isOn?.16:.5)+.12*r),!i.rests||!this.over.rests}},u1="#e6e7e9",Rr=class extends De{constructor({count:t=480,length:i=15,around:r=28,flat:a=99,material:s}){super(),this.count=t,this.length=i,this.stepWidth=i/t,this.isTurned=!0,this.data=new Float32Array(t+4),this.radii=new Fa(this.data,t+4,1,fs,ai),this.radii.needsUpdate=!0;let n=[],o=[],l=t+1;for(let d=0;d<l;d++)for(let u=0;u<=r;u++)n.push(d,u/r*Math.PI*2,0);for(let d=0;d<t;d++)for(let u=0;u<r;u++){let p=d*(r+1)+u,g=p+r+1;o.push(p,p+1,g,g,p+1,g+1)}let h=new Pi;h.setAttribute("position",new St(n,3)),h.setAttribute("normal",new St(new Float32Array(n.length),3)),h.setIndex(o),h.boundingSphere=new hr(new j,i),h.boundingBox=new lr(new j(-i/2,-1,-1),new j(i/2,1,1));let c=s.onBeforeCompile;s.onBeforeCompile=d=>{c(d),d.uniforms.radii={value:this.radii},d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
        uniform sampler2D radii; float radius(float i) { return texelFetch(radii, ivec2(int(i) + 1, 0), 0).r; }`).replace("#include <beginnormal_vertex>",`float r0 = max(.006, radius(position.x)), slope = (radius(position.x + 1.) - radius(position.x - 1.)) / ${(2*this.stepWidth).toFixed(6)}, thin = min(r0, ${a.toFixed(3)});
        vec3 objectNormal = normalize(vec3(-slope * abs(sin(position.y)), cos(position.y) * r0 / thin, sin(position.y)));`).replace("#include <begin_vertex>",`vec3 transformed = vec3(position.x * ${this.stepWidth.toFixed(6)} - ${(i/2).toFixed(4)}, cos(position.y) * thin, sin(position.y) * r0);`)},s.customProgramCacheKey=()=>`turned-${this.id}`,this.body=new je(h,s),this.body.frustumCulled=!1,this.add(this.body)}shape(t){for(let i=0;i<this.count+4;i++)this.data[i]=t(i-1);this.radii.needsUpdate=!0}mirror(t=0){let i=new je(this.body.geometry,this.body.material);return i.frustumCulled=!1,i.scale.z=-1,i.position.z=2*(t-this.position.z),this.add(i),i}},$r=e=>({low:()=>mi(3110143,.26,e),mid:()=>mi(15768108,.24,e),high:()=>mi(16183782,.2,e)}),dr=class extends De{constructor({count:t=640,length:i=16,beats:r=16,height:a=1,seed:s=5,ink:n=$r(),head:o=.35,deep:l=.3,sounds:h=gi}){super(),Object.assign(this,{count:t,length:i,beats:r,height:a,seed:s,head:o,sounds:h}),this.at=0,this.level=1,this.rows=["low","mid","high"].map((c,d)=>{let u=new Rr({count:t,length:i,flat:l*.5,around:16,material:n[c]()});return u.position.y=(1-d)*l*.8,this.add(u),u})}show(t,i=1){this.at=t,this.speed=i;let r=this.beats*i,a=t-r*this.head,s=r/this.count,n=Math.floor(a/s),o=a/s-n,l=[],h=this.warp;for(let c=-1;c<=this.count+2;c++){let d=(n+c)*s,u=0,p=0,g=0;for(let _=0;_<3;_++){let v=d+_*s/3,m=this.sounds(h?h(v):v,this.seed);u=Math.max(u,m[0]),p=Math.max(p,m[1]),g=Math.max(g,m[2])}l.push([u,p,g])}this.rows.forEach((c,d)=>{c.shape(u=>l[u+1][d]*this.height*this.level*.5),c.position.x=-o*c.stepWidth})}x(t){return((t-this.at)/(this.beats*(this.speed||1))+this.head-.5)*this.length}place(t){let i=this.warp;if(!i)return t;let r=t-3,a=t+3;for(let s=0;s<26;s++){let n=(r+a)/2;i(n)<t?r=n:a=n}return(r+a)/2}},Yi=class extends De{constructor({beats:t=16,depth:i=4,grey:r="#8b9096",shine:a=.42}){super(),this.all=Array.from({length:t+6},()=>{let s=vi(i,Ss,.022,a),n=vi(i,r,.01,0),o=new De;return o.add(s,n),o.red=s,o.grey=n,this.add(o),o})}show(t,{from:i=0,to:r=1,off:a=0}={}){let s=Math.ceil(t.at-t.beats*(t.speed||1)*t.head)-(t.warp?2:0);this.all.forEach((n,o)=>{let l=s+o,h=t.x(t.place(l))+a*t.length/t.beats;n.position.x=h,n.visible=h>(i-.5)*t.length&&h<(r-.5)*t.length,n.red.visible=(l%4+4)%4==0,n.grey.visible=!n.red.visible})}};function Cr(e,t,{size:i=150,color:r="#ffffff"}={}){let a=Math.round(e*220),s=Math.round(t*220),n=Dt(a,s,()=>{},1),o=new je(new Tt(e,t),new yt({map:n,transparent:!0,depthWrite:!1,toneMapped:!1}));return o.renderOrder=3,o.say=(l,h="",c="")=>{let d=l+h+c;o.text!=d&&(o.text=d,n.redraw((u,p,g)=>{u.clearRect(0,0,p,g),c&&ut(u,c,4,34,30,{color:"#9ea3a8",weight:480}),ut(u,l,0,g-16,i,{color:r,weight:260,spacing:-5});let _=u.measureText(l).width;ut(u,h,_+2,g-16,i*.5,{color:r,weight:260,spacing:-1})}))},o}var{place:md,block:Yn,metal:ei,stuff:rS,RED:gd}=Qr,Es=wr,d1=(e,t,i,r)=>{e.clearViewOffset(),e.position.set(...t),e.lookAt(...i),r&&(e.fov=r)};function ti(e,{at:t,size:i,side:r=0,tilt:a=.6,fov:s=26},{aspect:n,w:o,h:l},h=[0,1]){let[c,d,u,p]=[Math.sin(r),Math.cos(r),Math.sin(a),Math.cos(a)],g=[c*p,-d*p,u],_=[-c*u,d*u,p],v=Math.max(.2,h[1]-h[0]),m=Math.tan(s*Math.PI/360)*.94,T=m*n*v,L=(E,N)=>E[0]*N[0]+E[1]*N[1]+E[2]*N[2],y=[];for(let E of[-1,1])for(let N of[-1,1])for(let C of[-1,1])y.push([E*i[0]/2,N*i[1]/2,C*i[2]/2]);let M=0,S=0;for(let E=0;E<3;E++){M=0;for(let P of y)M=Math.max(M,L(P,g)+Math.max(Math.abs(L(P,[d,c,0]))/T,Math.abs(L(P,_)-S)/m));let N=9,C=-9;for(let P of y){let A=(L(P,_)-S)/(M-L(P,g));N=Math.min(N,A),C=Math.max(C,A)}S+=(N+C)/2*M}let f=t.map((E,N)=>E+_[N]*S);e.fov=s,e.position.set(...f.map((E,N)=>E+g[N]*M)),e.lookAt(...f);let x=((h[0]+h[1])/2-.5)*o;Math.abs(x)>1?e.setViewOffset(o,l,-x,0,o,l):e.clearViewOffset()}var p1=(e,t,i)=>Array.isArray(e)?e.map((r,a)=>ct(r,t[a],i)):ct(e,t,i);function ci(e,t){let i=qe(Math.floor(t),0,e.length-1),r=e[i],a=e[Math.min(i+1,e.length-1)],s=li(qe((t-i-.22)/.56)),n={};for(let o of["at","size","side","tilt","fov"])n[o]=p1(r[o]??{side:0,tilt:.6,fov:26}[o],a[o]??{side:0,tilt:.6,fov:26}[o],s);return n}var ii=(e,t,i,r=1)=>({...e,side:e.side+t*.07*r,tilt:qe(e.tilt+i*.045*r,.04,1.5)}),qn;function _i(e,t,i=.55){if(!qn){let a=document.createElement("canvas");a.width=a.height=128;let s=a.getContext("2d"),n=s.createImageData(128,128),o=l=>{let h=qe((1-Math.abs(l))/.42);return h*h*(3-2*h)};for(let l=0;l<128;l++)for(let h=0;h<128;h++)n.data[(l*128+h)*4+3]=255*o(h/63.5-1)*o(l/63.5-1);s.putImageData(n,0,0),qn=new Ba(a),qn.isShared=!0}let r=new je(new Tt(e*1.34,t*1.34),new yt({map:qn,color:0,transparent:!0,opacity:i,depthWrite:!1}));return r.renderOrder=-1,r}var f1=e=>({scene:t,camera:i,stage:r})=>{let a=Ts(28),s=new De,n=.62,o=ei(1513498,.2,{envMap:r.show,envMapIntensity:1.15}),l=ei(7172213,.22,{envMap:r.day,envMapIntensity:.8}),h=ei(14869735,.15,{envMap:r.show}),c=e.isWhole,d=(g,_,v,m)=>{let T=Zr(Ql(a,g,_),n,.022,v,{side:m});T.rotation.x=Math.PI/2,T.position.y=n/2;let L=new De;return L.add(T),s.add(L),L},u=d(0,1.1,c?h:o,c?void 0:l),p=d(-1.1,0,h);return t.add(s),{frame({mx:g,my:_,now:v,aspect:m,camera:T,w:L,h:y}){let M=e.leaves,S=Math.sin(v*.35)*.05;s.rotation.z=-.42+g*.34+S+M*.5,s.rotation.x=-_*.06,u.position.x=-li(M*1.2)*1.5,p.position.x=li(M*1.2)*1.5,u.position.z=M*.1,p.position.z=-M*.1,d1(T,[0,-9.4,0],[0,0,0],c?17:m>1?13.8:19);let f=((e.place??.5)-.5)*L;f?T.setViewOffset(L,y,-f,0,L,y):T.clearViewOffset()}}},vd=[["A","Intro","0:00.0","white"],["B","Vocal","0:30.5","pink"],["C","Build","1:01.0","yellow"],["D","Drop","1:31.4","orange"],["E","Break","2:32.4","blue"],["F","Drop 2","3:33.3","orange"],["G","Outro","4:34.3","aqua"],["H"]];var sh={cues:vd.map(([e,t,i,r])=>t?{letter:e,name:t,small:i,colour:wt[r]}:{letter:e,isEmpty:!0}),loops:["\xBC","\xBD","1","2","4","8","16","32"].map((e,t)=>({letter:e,small:t<3?"beat":"beats",centre:!0})),rolls:["1/32","1/16","1/8","\xBC","\xBD","1","2","4"].map((e,t)=>({letter:e,small:t<6?"beat":"beats",centre:!0})),jump:["\u221232","\u221216","\u22124","\u22121","+1","+4","+16","+32"].map((e,t)=>({letter:e,small:t==3||t==4?"beat":"beats",centre:!0})),stems:[{name:"Drums",colour:th,level:1},{name:"Bass",colour:eh,level:.8},{name:"Vocals",colour:ih,level:1},{name:"Music",colour:rh,level:1},{name:"Vocals off",centre:!0},{name:"Only vocals",centre:!0},{name:"Drums off",centre:!0},{name:"Only drums",centre:!0}],sampler:[["1","Kick","white"],["2","Snare","white"],["3","Clap","white"],["4","Closed Hat","white"],["5","Horn","yellow"],["6","Vocal hey","pink"],["7","Noise up","purple"],["8"]].map(([e,t,i])=>t?{letter:e,name:t,colour:wt[i]}:{letter:e,isEmpty:!0}),slicer:[1,2,3,4,5,6,7,8].map(e=>({letter:String(e),name:"Slice"})),key:[["\u22125","9A \xB7 fits"],["\u22122","6A"],["\u22121","1A"],["0","8A \xB7 fits"],["+1","3A"],["+2","10A \xB7 fits"],["+5","7A"],["+7","9A \xB7 fits"]].map(([e,t],i)=>({letter:e,small:t,centre:!0,isOn:i==3})),effects:["Roll 1/2","Roll 1/4","Roll 1/8","Roll 1/16","Slip Roll","Pitch Roll","Gate","Build-Up"].map(e=>({name:e,centre:!0})),grid:[["\u2039","Move"],["\u203A","Move"],["1","First beat"],["Tap",""],["\xBD","Tempo"],["\xD72","Tempo"],["","Undo"],["","Lock"]].map(([e,t])=>e?{letter:e,small:t,centre:!0}:{name:t,centre:!0})},ah=[0,8,16,24,32,40,48],dd=[.25,.5,1,2,4,8,16,32],m1=[1/32,1/16,1/8,.25,.5,1,2,4],pd=[-32,-16,-4,-1,1,4,16,32],g1=["3A","6A","1A","8A","3A","10A","7A","9A"],v1={cues:[[1,.5,4],[3,.5,4],[0,.5,4],[5,.5,4]],loops:[[4,.5,8],[3,.5,4],[3,.5,4]],rolls:[[4,2,4],[3,1,2],[2,1,6]],jump:[[5,.5,4],[2,.5,4]],stems:[[6,.5,8],[7,.5,8],[4,.5,8],[5,.5,8]],sampler:[[0,.3,1],[3,.2,.5],[3,.2,.5],[1,.3,1],[3,.2,.5],[2,.3,.5]],slicer:[[0,1,1],[0,1,1],[2,1,1],[3,1,1],[6,1,1],[6,1,1],[4,1,1],[7,1,4]],key:[[7,.5,6],[5,.5,6],[3,.5,6]],effects:[[6,3,5],[1,2,4],[7,4,8],[2,1,3]],grid:[[1,.4,2],[1,.4,2],[0,.4,2],[0,.4,4]]},_1=e=>({scene:t,camera:i,wake:r,stage:a})=>{let s=new De;t.add(s);let n=new De;if(n.position.y=-1.75,n.add(md(Yn(9.3,4.05,.3,ei(13883097,.28),{radius:.08,top:ei(1711135,.5)}),0,0,-.15)),s.add(n),e.isDay){let G=_i(9.3,4.05,.6);G.position.set(.2,-.28,-.31),n.add(G)}else $t(t,[],{z:-.31,depth:.86});let o=sh.cues.map((G,H)=>{let Y=new hi({look:G,press:(q,te)=>{e.touched=!0,E=14,B(H,te),te&&e.pressed?.(H,q)}});return Y.position.set((H%4-1.5)*2.2,H<4?.94:-.94,0),n.add(Y),Y}),l=[1,1,1,1],h=$r({envMap:a.show}),c=[],d=(G,H)=>{let Y=[qi.drums,qi.bass,qi.vocals,qi.music].map((ie,ee)=>l[ee]<.02?0:ie(G,H)*l[ee]),q=[Math.max(Y[1],Y[0]*.8),Math.max(Y[2],Y[3]*.9),Y[0]*.62],te=g.effect;te&&G>=te.from&&G<(te.to??1e9)&&(q=q.map(ie=>ie*te.shape(G)));for(let ie of c)if(G>=ie&&G<ie+.3){let ee=1-(G-ie)/.3;q=[Math.max(q[0],ee),Math.max(q[1],ee*.7),Math.max(q[2],ee*.4)]}return q},u=15,p=15,g=new dr({count:720,length:u,beats:p,height:1.9,seed:5,ink:h,head:.5,sounds:d}),_=new Yi({beats:p,depth:2.7,grey:e.isDay?"#6d7277":"#8b9096",shine:e.isDay?.14:.42}),v=vi(2.9,e.isDay?"#141516":"#ffffff",.035,e.isDay?0:.5),m=2.75;if(g.position.set(0,m,.85),_.position.set(0,m,-.28),v.position.set(0,m,-.27),s.add(g,_,v),e.isDay){let G=_i(17,.9,.13);G.position.set(.1,m-.35,-.3),s.add(G)}let T=new je(new Tt(1,2.5),new yt({color:e.isDay?2764080:13225168,transparent:!0,opacity:0,depthWrite:!1}));T.position.set(0,m,-.285),s.add(T);let L=ah.map((G,H)=>{let[Y,q,,te]=vd[H],ie=new De,ee=vi(2.5,wt[te],.04,.2),Re=Pt(Y+"  "+q,1.9,.4,{align:"left",color:e.isDay?"#141516":"#ffffff",weight:600,size:62});return Re.position.set(1.05,-1.12,.03),ie.add(ee,Re),ie.position.set(0,m,-.265),ie.beat=G,s.add(ie),ie}),y=Cr(2.6,.92,{size:150,color:e.isDay?"#141516":"#ffffff"});y.position.set(3.4,m+1.75,-.26),s.add(y);let M=6,S=null,f=null,x=null,E=0,N=0,C=2,P=0,A=0,R="cues",I=-1,k=new Ve(0,12),O=new Ve(0,9),z=()=>{x!=null&&(x=null,g.effect=null,S!=null&&(M=S,S=null),f?.isHeld&&(f=null))};function B(G,H){if(r(4e3),!H){x==G&&z();return}z();let Y=(M%1+1)%1;if(R=="cues"&&ah[G]!=null&&(M=ah[G]+(Y>.5?Y-1:Y),f=null),R=="loops"){let q=dd[G];f?.n==q?f=null:f={from:f?.from??Math.floor(M/Math.min(1,q))*Math.min(1,q),n:q},o.forEach((te,ie)=>te.set({isOn:f?.n==dd[ie]}))}if(R=="rolls"||R=="effects"&&G<6){let q=R=="rolls"?m1[G]:[.5,.25,.125,.0625,.5,.25][G];x=G,S=M,f={from:Math.floor(M/q)*q,n:q,isHeld:!0}}if(R=="effects"&&G==6&&(x=G,g.effect={from:M,shape:q=>q%.5<.27?1:.04}),R=="effects"&&G==7){x=G;let q=M;g.effect={from:q,shape:te=>te*(te-q<2?4:8)%1<.5?.5+(te-q)*.16:.06}}if(R=="jump"&&(k.jump(pd[G]),M+=pd[G]),R=="stems"){if(G<4)l[G]=l[G]>.5?0:1;else{let q=[[1,1,0,1],[0,0,1,0],[0,1,1,1],[1,0,0,0]][G-4],te=q.every((ie,ee)=>l[ee]>.5==ie>.5);q.forEach((ie,ee)=>l[ee]=te?1:ie)}o.forEach((q,te)=>q.set(te<4?{level:l[te],isEmpty:l[te]<.5}:{isOn:[[1,1,0,1],[0,0,1,0],[0,1,1,1],[1,0,0,0]][te-4].every((ie,ee)=>l[ee]>.5==ie>.5)}))}if(R=="sampler"&&G<7&&(c.push(M),c.length>24&&c.shift()),R=="slicer"){x=G,S??=M;let q=Math.floor(M/8)*8;f={from:q+G,n:1,isHeld:!0},M=q+G+Y}R=="key"&&(o.forEach((q,te)=>q.set({isOn:te==G})),y.chosen=G),R=="grid"&&G<2&&(A+=G?.06:-.06)}let U=G=>{G!=R&&(z(),f=null,l.fill(1),c.length=0,A=0,y.chosen=3,R=G,N=0,C=M+2,o.forEach((H,Y)=>H.show({...sh[G][Y]},Y*.045)),e.changed?.(G),r(2500))};e.show=G=>{e.hands=Math.round(e.t),U(G)};let J=[[-.3,.74],[.26,.8],[-.18,.96],[.32,.7],[-.34,.78],[.14,1]].map(([G,H])=>({at:[0,.1,.2],size:[8.7,7.3,1],side:G,tilt:H}));return{touch:o,frame(G){let{dt:H,mx:Y,my:q,camera:te}=G,ie=e.t,ee=Math.round(ie);ee!=I&&(I=ee,e.hands!=ee&&(e.hands=null),e.hands==null&&U(e.modes?.[ee]||e.choice||"cues"));let Re=H*126/60;if(M+=Re,S!=null&&(S+=Re),E=Math.max(0,E-H),P-=Re,P<=0&&x!=null&&E==0&&B(x,!1),f&&M>=f.from+f.n&&(M=f.from+(M-f.from)%f.n),C-=Re,!E&&!ws.matches&&C<=0){let ae=v1[R],[he,ce,Me]=ae[N++%ae.length];B(he,!0),o[he].tap?.(ce*60/126),P=ce,C=Me}M>64&&!f&&S==null&&(M-=64),M<0&&(M+=64);let Be=k.step(H)*0;g.show(M+Be),_.show(g,{off:A});let ge=O.goal=f?1:0,Ke=O.step(H);if(f){let ae=g.x(f.from),he=g.x(f.from+f.n);T.scale.x=Math.max(.05,he-ae),T.position.x=(ae+he)/2}T.material.opacity=Ke*(e.isDay?.16:.24),L.forEach(ae=>{let he=g.x(ae.beat);ae.visible=R=="cues"&&he>-7&&he<6.4,ae.position.x=he}),y.visible=R=="key",y.visible&&y.say(g1[y.chosen??3],"","Key");for(let ae of o)ae.step(H);ti(te,ii(ci(J,ie),Y,q),G,e.free)}}},x1=[["Trim",.52],["High",.5],["Mid",.44],["Low",.5],["Filter",.5]],M1=e=>({scene:t,camera:i,wake:r,stage:a})=>{let s=new De,n=[],o=[],l=9.6,h=9.5;t.add(s);let c=ei(13883097,.3),d=ei(16777215,.42,{map:Dt(1200,Math.round(1200*h/l),(P,A,R)=>{P.fillStyle="#1b1d1f",P.fillRect(0,0,A,R),P.strokeStyle="rgba(255,255,255,.16)",P.lineWidth=2,P.strokeRect(34,34,A-68,R-68),P.beginPath(),P.moveTo(34,R*.795),P.lineTo(A-34,R*.795),P.moveTo(A/2,34),P.lineTo(A/2,R*.795),P.stroke()},1)});if(s.add(md(Yn(l,h,.42,c,{radius:.09,top:d}),0,0,-.21)),e.isDay){let P=_i(l,h,.5);P.position.set(.25,-.3,-.43),s.add(P)}let u=[0,1].map(P=>{let A=P?1:-1,R={knobs:[],n:P},I=Yn(.66,.66,.12,ei(13225168,.3),{radius:.03,top:ei(16777215,.3,{map:Dt(200,200,(k,O,z)=>{k.fillStyle="#b4b7bb",k.fillRect(0,0,O,z),ut(k,String(P+1),100,142,122,{align:"center",weight:380})},1)})});return I.position.set(A*1,3.9,.06),s.add(I),x1.forEach(([k,O],z)=>{let B=new ur({r:.42,h:.5,value:P&&z==3?.12:P&&z==4?.66:O,change:()=>{e.moved?.(),r()}});B.position.set(A*3.55,3.55-z*1.32,0),s.add(B),n.push(B),o.push(B),R.knobs.push(B);let U=Pt(P&&z==4?"Dub Echo":k,1.5,.4,{align:"center",color:"#c9ccd0",weight:540});U.position.set(A*2.32,3.55-z*1.32,.012),s.add(U),R.last=U}),R.fader=new Di({length:4.2,value:P?.62:.92,w:.86,d:.46}),R.fader.position.set(A*1,.72,0),s.add(R.fader),n.push(R.fader),o.push(R.fader),R.meter=new Wa({length:4.5,steps:34,w:.2}),R.meter.position.set(A*.3,.72,0),s.add(R.meter),R}),p=new Di({length:4.4,value:.42,isAcross:!0,w:.86,d:.5});p.position.set(0,-3.75,0),s.add(p),n.push(p),o.push(p),["1","2"].forEach((P,A)=>{let R=Pt(P,.5,.5,{color:"#c9ccd0",weight:420});R.position.set(A?3:-3,-3.78,.012),s.add(R)});let g=new De,_=Dt(512,256,(P,A,R)=>{P.fillStyle="#26282a",P.fillRect(0,0,A,R),P.strokeStyle="#ffffff",P.lineWidth=5;for(let I=-R;I<A+R;I+=16)P.beginPath(),P.moveTo(I,0),P.lineTo(I+R,R),P.moveTo(I+R,0),P.lineTo(I,R),P.stroke()},2);_.wrapS=_.wrapT=hs,_.repeat.set(3,1.6);let v=[];for(let P=0;P<=26;P++){let A=P/26*2.25;v.push([Math.sin(A)*.92,Math.cos(A)*.98])}let m=ei(14738406,.15,{envMap:a.show});g.add(Es(v,ei(13225168,.3,{map:_,bumpMap:_,bumpScale:2})),Es([[.9,.13],[.965,.1],[.985,0],[.965,-.1],[.9,-.13]],m),Es([[.71,-.6],[.74,-.66],[.7,-.95],[.6,-1.25],[.54,-1.3]],m),Es([[.5,-1.3],[.52,-1.36],[.46,-3.2],[.4,-4.9],[.36,-5],[0,-5]],ei(2764080,.3)),Es([[.505,-1.95],[.525,-1.98],[.522,-2.1],[.5,-2.13]],m)),g.position.set(.2,13.2,1.3),g.rotation.set(0,1.42,.32),t.add(g);let T=new Rr({count:420,length:15,material:ei(14672613,.16,{envMap:a.show})}),L=vi(1,"#8b9096",.012,0);if(T.position.set(0,10.4,.8),e.isDay||T.mirror(-.42),t.add(T),e.isDay){let P=_i(7,2,.35);P.position.set(-1.6,12.9,-.43),P.rotation.z=.32;let A=_i(16,.9,.16);A.position.set(0,10.05,-.44),g.floor=new De,g.floor.add(P,A),t.add(g.floor)}let y=Pt("Music",3,.5,{align:"left",color:e.isDay?"#141516":"#ffffff",weight:560}),M=Pt("On air",3,.5,{align:"left",color:e.isDay?"#141516":"#ffffff",weight:560});y.position.set(-1.6,9,-.4),M.position.set(3.9,12.3,-.4),t.add(y,M);let S=new Ve(0,9);e.controls={channels:u,cross:p},e.isDay||$t(t,[],{z:-.42,depth:.9});let f=0,x=-1,E=[{at:[0,0,0],size:[8.6,9,.8],side:-.36,tilt:.74},{at:[2.6,1,.2],size:[4.6,5.6,.8],side:.42,tilt:.62},{at:[0,-2.7,.1],size:[7.6,4.4,.8],side:-.24,tilt:.7},{at:[0,1.4,.1],size:[3.6,5.4,.8],side:.3,tilt:.66},{at:[0,0,0],size:[8.6,9,.8],side:.3,tilt:.86},{at:[.1,11.9,.6],size:[8.6,5.2,2.6],side:-.3,tilt:.5}],N=[null,()=>{u[1].knobs[3].set(.06),u[0].knobs[3].set(.5)},()=>p.value.goal=.78,()=>p.value.goal=.5,null,null],C=new Float32Array(430).fill(1);return{touch:n,frame(P){let{dt:A,mx:R,my:I,camera:k}=P,O=e.t,z=Math.round(O);z!=x&&(x=z,N[z]?.());for(let B of o)B.step(A);if(f+=A*2.1,z==2&&!n.some(B=>B.isHeld)&&(p.value.goal=.5+.42*Math.sin(f*.28)),g.visible=T.visible=y.visible=M.visible=O>4.1,g.floor&&(g.floor.visible=g.visible),s.visible=O<4.9,g.visible){let B=f/16%1,U=B>.3&&B<.74;S.goal=U?1:0,S.speed=U?14:1.6;let J=S.step(A),G=16/420,H=Math.floor(f/G);if(H!=T.first){let Y=Math.min(424,H-(T.first??H-424));C.copyWithin(0,Y);for(let q=Math.max(0,424-Y);q<430;q++)C[q]=1-.75*J;T.first=H}T.shape(Y=>{let q=gi((H+Y)*G,5);return Math.max(q[0],q[1]*.9,q[2]*.8)*.78*C[Math.max(0,Math.min(424,Y))]}),g.children[0].material.emissive.setScalar(.12*J),M.material.opacity=J,g.rotation.x=f*.05}for(let B of u){let[U,J,G]=gi(f+B.n*16,5+B.n*18),[H,Y,q,te,ie]=B.knobs.map(Ke=>Ke.value.now),ee=Ke=>Ke<.5?Ke*2:1+(Ke-.5)*.9,Re=p.value.now,Be=B.n?qe(Re*2):qe((1-Re)*2),ge=1-Math.abs(ie-.5)*.9;B.meter.show(qe(Math.max(U*ee(te),J*ee(q)*.9,G*ee(Y)*.8)*ee(H)*B.fader.value.now*Be*ge*.93),A)}ti(k,ii(ci(E,O),R,I),P,e.free)}}},S1=e=>{let t=Math.max(0,317.6-e*60/126),i=Math.floor(t/60),r=t-i*60;return["\u2212"+String(i).padStart(2,"0")+":"+String(Math.floor(r)).padStart(2,"0"),"."+Math.floor(r*10%10)]},fd=[["Intro",0,.11,"#8f959b"],["Build",.11,.2,"#f2c84b"],["Drop",.2,.43,"#f39447"],["Break",.43,.56,"#5b9bff"],["Drop",.56,.8,"#f39447"],["Outro",.8,1,"#3fc9c0"]];function y1(e=10,t=1.05){let r=Dt(2400,Math.round(2400*t/e),(l,h,c)=>{l.fillStyle="#060607",l.fillRect(0,0,h,c);for(let[d,u,p,g]of fd)l.fillStyle=g,l.globalAlpha=.92,l.fillRect(u*h+2,0,(p-u)*h-4,50),l.globalAlpha=1,ut(l,d,u*h+16,37,34,{weight:600,color:"#0a0a0b",spacing:-.3});for(let d=0;d<800;d++){let u=d/800,p=fd.find(m=>u>=m[1]&&u<m[2]),g={Intro:.5,Build:.62,Drop:1,Break:.42,Outro:.55}[p[0]],_=g*(.42+.58*Qt(7,d*.8))*(c-112)/2,v=66+(c-112)/2;for(let[m,T]of[["#165ce8",1],["#e08e24",.62],["#fff5e4",.3]])l.fillStyle=m,l.fillRect(u*h,v-_*T,h/800-.8,_*T*2)}for(let[d,u]of[[.004,wt.white],[.09,wt.pink],[.2,wt.orange],[.43,wt.blue],[.56,wt.orange],[.8,wt.aqua]])l.fillStyle=u,l.fillRect(d*h,54,10,24);l.fillStyle="#5d6166";for(let d=0;d<6;d++)l.fillRect(d*h*60/317.6,c-12,2,12)},1),a=Yn(e+.16,t+.16,.16,ei(12172737,.22),{radius:.03}),s=new je(new Tt(e,t),new yt({map:r,toneMapped:!1})),n=new je(new Tt(1,t-.16),new yt({color:0,transparent:!0,opacity:.62})),o=vi(t+.1,"#ffffff",.035,.4);return s.position.z=.0805,n.position.set(0,-.08,.082),o.position.z=.1,a.add(s,n,o),a.show=l=>{n.scale.x=Math.max(.001,l*e),n.position.x=-e/2+l*e/2,o.position.x=(l-.5)*e},a.act={cursor:"pointer",down:(l,h)=>{h&&a.chosen?.(qe(a.worldToLocal(h.point.clone()).x/e+.5))}},a}var T1=e=>({scene:t,camera:i,wake:r,stage:a})=>{let s=$r({envMap:a.show}),n=new De,o=34,l=34,h=.44;t.add(n);let c=[5,23,41,67].map((R,I)=>{let k=new dr({count:I<2?1e3:700,length:o,beats:l,height:2,seed:R,ink:s,head:h});return k.position.set((.5-h)*o,[1.15,-1.15,3.45,-3.45][I],1),k.rows.forEach(O=>O.mirror(-1)),k.up=new Ve(I<2?1:0,5),n.add(k),k}),d=new Yi({beats:l,depth:4.6});d.position.set((.5-h)*o,0,.02),n.add(d);let u=vi(4.9,"#ffffff",.03,.6);u.position.z=.03,n.add(u);let p=new Ve(33.4,9),g=new De;n.add(g);let _=()=>{e.plays=!1,v.set({icon:"play",isOn:!1})},v=new Gt({w:1.7,h:.3,isRound:!0,icon:"pause",isOn:!0,press:(R,I)=>{I&&(e.plays=!e.plays,R.set({icon:e.plays?"pause":"play",isOn:e.plays}),r())}}),m=new Gt({w:1.7,h:.3,isRound:!0,word:"CUE",size:78,press:(R,I)=>{I&&(_(),p.goal=Math.floor(p.goal/16)*16),r(3e3)}}),T=(R,I,k,O={})=>{let z=new Gt({w:1.5,d:.66,h:.2,word:R,size:74,...O});return z.position.set(I,k,0),g.add(z),z};v.position.set(-5.2,-4.7,0),m.position.set(-3.2,-4.7,0),g.add(v,m);let L=[T("SYNC",5.2,-4.35,{isOn:!0,press:(R,I)=>{I&&R.set({isOn:!R.isOn})}}),T("MASTER",5.2,-5.12,{size:60,color:gd})],y=Cr(3.5,.92),M=Cr(2.2,.92);y.position.set(-.2,-4.66,.01),M.position.set(3.05,-4.66,.01),g.add(y,M);let S=y1(11.9,1.2);S.position.set(0,-6.45,.08),g.add(S),S.chosen=R=>{p.jump(Math.round(R*640/4)*4),r(3e3)};let f=new je(new Tt(1,2.28),new yt({color:13225168,transparent:!0,opacity:0,depthWrite:!1})),x=Pt("Loop 4",1.5,.36,{align:"left",color:"#ffffff",weight:600,size:60});f.position.set(0,-1.15,.012),n.add(f,x);let E=[0,1].map(()=>{let R=vi(2.3,"#e6e7e9",.035,.4);return n.add(R),R}),N=new Ve(0,8),C=new Ve(0,5),P=new Ve(e.t>1.4?1:0,5);$t(t,[],{depth:.8}),e.plays??=!0;let A=[{at:[-1,.2,1],size:[5.4,4.4,2],side:-.62,tilt:.3},{at:[0,0,.3],size:[7.4,4.8,1.6],side:.16,tilt:.98},{at:[-2.2,-4.2,.3],size:[6.6,2.4,.8],side:.34,tilt:.62},{at:[0,0,.6],size:[8.4,9,2],side:-.42,tilt:.74},{at:[-1.6,-6,.1],size:[9.4,2.6,.5],side:.2,tilt:.8},{at:[1.2,-1.2,.7],size:[6.4,3.4,2],side:-.34,tilt:.52}];return{touch:[v,m,...L,S],frame(R){let{dt:I,mx:k,my:O,camera:z}=R,B=e.t;e.plays&&(p.goal+=I*126/60);let U=p.step(I);N.goal=B>4.5&&e.plays?1:0;let J=N.step(I),G=Math.floor(U/16)*16,H=G+(U%4+4)%4,Y=U,q=J>.5?H+96:U+96;c[0].show(Y),c[1].show(q),d.show(c[0]),C.goal=B>2.5&&B<3.5?1:0;let te=C.step(I);c.forEach((ge,Ke)=>{Ke<2||(ge.visible=te>.01,ge.visible&&(ge.level=te,ge.show(U+Ke*48),ge.position.z=ct(.1,1,te)))}),d.scale.y=u.scale.y=ct(1,2,te),P.goal=B>1.45?1:0;let ie=P.step(I);g.visible=v.visible=m.visible=ie>.01,g.position.y=-2.4*te-7*(1-ie);let ee=c[1].x(G+96)+c[1].position.x,Re=4*o/l,Be=J*(1-te);f.scale.x=Re,f.position.x=ee+Re/2,f.material.opacity=.2*Be,E.forEach((ge,Ke)=>{ge.position.set(ee+Ke*Re,-1.15,.02),ge.visible=Be>.02}),x.position.set(ee+.86,-2.06,.03),x.material.opacity=Be,y.say(...S1(Y),"Remaining"),M.say("126",".0","BPM"),S.show((Y%640+640)%640/640),v.step(I),m.step(I),L.forEach(ge=>ge.step(I)),ti(z,ii(ci(A,B),k,O),R,e.free)}}},w1=e=>({scene:t,camera:i,wake:r,stage:a})=>{let s=$r({envMap:a.show}),n=new De,o=26,l=24,h=.42,c=(.5-h)*o;t.add(n);let d=(R,I)=>{let k=new dr({count:860,length:o,beats:l,height:1.8,seed:R,ink:s,head:h});return k.position.set(c,I,.9),k.rows.forEach(O=>O.mirror(-.9)),n.add(k),k},u=d(5,1.35),p=d(23,-1.35),g=new Yi({beats:l,depth:2.7}),_=new Yi({beats:l,depth:2.7});g.position.set(c,1.35,.02),_.position.set(c,-1.35,.02),n.add(g,_);let v=new Ve(.38,5),m=new Ve(0,3),T=new Ve(0,5),L=new Ve(0,9),y=new Ve(1,1.4),M=64,S=new Gt({w:2,d:.94,h:.3,word:"SYNC",size:88,press:(R,I)=>{I&&(e.isInStep=!e.isInStep,e.isChosen=Math.round(e.t),r(3e3))}}),f=new Gt({w:2,d:.94,h:.3,word:"MASTER",size:74,color:gd});S.position.set(-5,-3.9,0),f.position.set(-5,3.9,0),n.add(S,f);let x=Cr(2.4,.92),E=Cr(2.4,.92);x.position.set(-2.4,3.9,.01),E.position.set(-2.4,-3.85,.01),n.add(x,E);let N=new je(new Yt(30,2.6,.4),new yt({visible:!1}));N.position.set(0,1.35,.1),N.act={cursor:"ew-resize",down:()=>{N.from=L.goal},drag:R=>{L.goal=qe(N.from+R/90,-.9,.9),r()},up:()=>{L.goal=Math.abs(L.goal)<.16?0:L.goal}},n.add(N);let C=vi(2.9,"#ffffff",.03,1.4);C.position.set(0,1.35,.04),n.add(C),$t(t,[],{depth:.8});let P=[{at:[0,1,.9],size:[6.6,3.4,1.8],side:-.34,tilt:.5},{at:[0,1.1,.8],size:[7.4,3.2,1.8],side:.4,tilt:.44},{at:[-1.6,-.9,.4],size:[7.6,7.2,1.4],side:-.26,tilt:.8},{at:[-1.4,-.8,.4],size:[7.4,7.4,1.4],side:.24,tilt:.86},{at:[0,1.35,.7],size:[6.4,3.2,1.8],side:0,tilt:.74},{at:[-1.2,-.6,.5],size:[7.6,7.4,1.6],side:.36,tilt:.66}],A=-1;return{touch:[S,N],frame(R){let{dt:I,mx:k,my:O,camera:z}=R,B=e.t,U=Math.round(B);U!=A&&(U==0&&y.jump(0),U==4?L.jump(.42):A==4&&(L.goal=0),A=U,e.isChosen=null),U==4&&!N.from&&B>4.12&&(L.goal=0),e.isChosen==null&&(e.isInStep=B>1.95);let J=e.isInStep;S.set({isOn:J}),S.step(I),f.step(I),v.goal=J?0:.38,m.goal=U==1?1:0,T.goal=U==3?1:0,y.goal=1;let G=y.step(I),H=m.step(I),Y=v.step(I);J||v.jump(Y+I*.02),M+=I*1.6;let q=H<.003?null:te=>te+H*(1.05*Math.sin(te*.42)+.5*Math.sin(te*.93));u.warp=q,p.warp=null,u.show(M),p.show((T.step(I)>.5?M/2:M)+128+(Math.abs(Y)<.002?0:Y),T.now>.5?.5:1),g.show(u,{to:U==0?G*1.02:1,off:L.step(I)}),_.show(p,{every:(T.now>.5,1)}),C.visible=U==0&&G<.985,C.position.x=(G-.5)*o+c,C.scale.y=1,x.material.opacity=E.material.opacity=qe((B-1.15)*2.4),f.visible=B>.9,x.say("126",".0","BPM, deck 1"),E.say(T.now>.5?"63":J?"126":"124",".0","BPM, deck 2"),p.visible=_.visible=!0,ti(z,ii(ci(P,B),k,O),R,e.free)}}},As=[["Drums","drums",th,15843466],["Bass","bass",eh,8826620],["Vocals","vocals",ih,16052714],["Music","music",rh,11844299]],b1=e=>({scene:t,camera:i,wake:r,stage:a})=>{let s=new De,n=24,o=800,l=24,h=e.levels??=[1,1,1,1];t.add(s);let c=As.map(([x,E,N,C],P)=>{let A=new Rr({count:o,length:n,material:ei(C,.16,{envMap:a.show})}),R=new je(new Yt(n,1.2,1.6),new yt({visible:!1}));return A.add(R),A.lamp=vi(1,N,.05,.7),A.lamp.rotation.z=Math.PI/2,A.lamp.scale.y=n,s.add(A,A.lamp),A.level=new Ve(1,8),A.over=new Ve(0,10),A.act={over:I=>{A.over.goal=I?1:0},down:()=>_(P)},A.copy_=A.mirror(-1),A}),d=[...As.map(([x,,E])=>({name:x,colour:E,level:1})),{name:"Vocals off",centre:!0},{name:"Only vocals",centre:!0},{name:"Drums off",centre:!0},{name:"Only drums",centre:!0}],u=[[1,1,0,1],[0,0,1,0],[0,1,1,1],[1,0,0,0]],p=(x,E)=>x.every((N,C)=>N>0==E[C]>0),g=()=>{v.forEach((x,E)=>{let N=E<4?{...d[E],level:h[E],isEmpty:!h[E],colour:h[E]?d[E].colour:null}:{...d[E],isOn:p(h,u[E-4])};x.look=N,x.draw()}),e.changed?.(h),r(2500)},_=x=>{h[x]=h[x]?0:1,e.hands=Math.round(e.t),g()},v=d.map((x,E)=>{let N=new hi({w:1.9,d:1,h:.26,look:x,press:(C,P)=>{P&&(E<4?_(E):((p(h,u[E-4])?[1,1,1,1]:u[E-4]).forEach((R,I)=>{h[I]=R}),e.hands=Math.round(e.t),g()))}});return N.position.set((E%4-1.5)*2.04,-5.1-Math.floor(E/4)*1.14,0),s.add(N),N});e.setLevels=x=>{x.forEach((E,N)=>{h[N]=E}),g()},g(),$t(t,[],{depth:.8});let m=32,T=-1,L=new Ve(0,5),y=new Ve(0,4),M=As.map(([x],E)=>{let N=Pt(x,2.8,.64,{align:"left",color:"#ffffff",weight:560});return s.add(N),N}),S=[{at:[0,0,1],size:[6,2.6,2.2],side:-.46,tilt:.24},{at:[0,0,.7],size:[7.6,7.6,2],side:.34,tilt:.6},{at:[0,-1.7,.4],size:[8,10,1.6],side:-.2,tilt:.84},{at:[0,-4.9,.3],size:[8.2,4.2,.9],side:.26,tilt:.74},{at:[0,.2,.7],size:[7.4,7.6,2],side:-.6,tilt:.42}],f=[null,null,[1,.55,1,.3],[1,1,0,1],[1,1,1,1]];return{touch:[...c,...v],frame(x){let{dt:E,mx:N,my:C,camera:P}=x,A=e.t,R=Math.round(A);if(R!=T&&(T=R,e.hands=null,f[R]||R<2)){let U=f[R]||[1,1,1,1];U.some((J,G)=>J!=h[G])&&(U.forEach((J,G)=>{h[G]=J}),g())}m+=E*(e.isPlaying?124/60:1.2),e.beat&&(m=e.beat()),y.goal=e.open??(A>.5?1:0);let I=y.step(E),k=l/o,O=Math.floor(m/k),z=m/k-O;c.forEach((U,J)=>{U.level.goal=h[J];let G=U.level.step(E),H=U.over.step(E),Y=qi[As[J][1]];U.shape(q=>{let te=(O+q)*k,ie=0;for(let ee=0;ee<3;ee++)ie=Math.max(ie,Y(te+ee*k/3));return ie*ct(.03,1,G)*(.98+.1*H)*.86}),U.position.set(-z*U.stepWidth,ct((1.5-J)*.34,(1.5-J)*2,I),1),U.copy_.position.z=-2,U.body.material.envMapIntensity=ct(.35,1,G)*(1+.3*H),U.lamp.position.set(0,U.position.y,.02),U.lamp.visible=I>.1,U.lamp.children[0].material.color.set(As[J][2]).multiplyScalar(ct(.12,1.15,G)*I),U.lamp.glow.opacity=.5*G*I,M[J].position.set(-2.3,U.position.y-.5,.02),M[J].material.opacity=I*ct(.4,1,G)}),L.goal=A>.6&&A<3.6?1:0;let B=L.step(E);v.forEach((U,J)=>{U.visible=B>.01,U.position.y=-5.1-Math.floor(J/4)*1.14-6*(1-B),U.step(E)}),ti(P,ii(ci(S,A),N,C),x,e.free)}}};var hh={};Hs(hh,{automix:()=>L1,collection:()=>R1,effects:()=>E1,kit:()=>lh,sampler:()=>A1,shapes:()=>Jn,shelf:()=>pr,styles:()=>Kn});var{place:mS,block:yd,metal:ea,stuff:gS,turned:vS,RED:_S}=Qr,Jt=e=>e-Math.floor(e),Ii=Math.max,{abs:Lr,sin:xi,cos:ri,floor:Ft,PI:zt}=Math,Cs=(e,t,i=.4,r)=>{let a=yd(e,t,i,ea(13883097,.3),{radius:.08,top:ea(16777215,.42,{map:Dt(1200,Math.round(1200*t/e),(s,n,o)=>{s.fillStyle="#1b1d1f",s.fillRect(0,0,n,o),s.strokeStyle="rgba(255,255,255,.15)",s.lineWidth=2,s.strokeRect(26,26,n-52,o-52),r?.(s,n,o)},1)})});return a.position.z=-i/2,a},dt=e=>{let[t,i,r]=gi(e,5);return Ii(t,i*.9,r*.8)},Pr=e=>Jt(e/8)<.5?dt(e):0,Rs=(e,t,i,r,a=Pr,s=()=>1)=>{let n=Pr(e);for(let o=1,l=i;o<=r;o++,l*=i)n=Ii(n,a(e-o*t)*l*s(o,e));return n},Jn={Echo:e=>Rs(e,.5,.76,9),"Ping-Pong Echo":e=>Rs(e,.5,.84,9,Pr,t=>t%2?1:.45),"Tape Echo":e=>Rs(e+.05*xi(e*5),.75,.8,6),"Low Cut Echo":e=>Rs(e,.5,.84,9,t=>Jt(t/8)<.5?gi(t,5)[2]:0),Delay:e=>Ii(Pr(e),Pr(e-.5)*.8),"Rising Echo":e=>Rs(e,.5,.84,9,Pr,(t,i)=>.45+.55*Lr(ri(i*t*7))),Reverb:e=>{let t=Pr(e);for(let i=1;i<14;i++)t=Ii(t,Pr(e-i*.28)*Math.exp(-i*.17)*(.72+.28*Qt(3,e*34)));return t},Flanger:e=>dt(e)*(.25+.75*Lr(ri(zt*e*ct(2,5,.5+.5*xi(e*zt/8))))),Phaser:e=>dt(e)*(.3+.7*Lr(ri(zt*(e*1.5+xi(e*.8)*2)))),Chorus:e=>(dt(e)+dt(e-.05)+dt(e+.05))/2.4*(.86+.14*ri(e*22)),"Filter Sweep":e=>dt(e)*ct(.1,1,.5+.5*ri(e*zt/4)),Filter:e=>gi(e,5)[0]*.8,Gate:e=>dt(e)*(Jt(e*2)<.5?1:.02),Pan:e=>dt(e)*(.55+.45*ri(e*zt)),Tremolo:e=>dt(e)*(.45+.55*ri(e*zt*8)),Roll:e=>Jt(e/8)<.5?dt(e):dt(Ft(e/8)*8+Jt(e*4)/4),"Slip Roll":e=>dt(Ft(e/2)*2+Jt(e*4)/4),"Beat Repeat":e=>Jt(e/4)<.5?dt(e):dt(Ft(e/4)*4+1+Jt(e*8)/8),"Pitch Roll":e=>Jt(e/8)<.5?dt(e):dt(Ft(e/8)*8+Jt(e*4)/4)*(.3+.8*Jt(e/4)),"Pitch Shift":e=>dt(e)*(.5+.5*Lr(xi(e*28))),"Bit Crush":e=>Math.round(dt(Ft(e*6)/6)*4)/4,Distortion:e=>Math.min(.9,dt(e)*3.4),"Ring Modulator":e=>dt(e)*Lr(xi(e*13)),Robot:e=>dt(Ft(e*8)/8)*(.3+.7*Lr(ri(e*zt*8))),"Noise Sweep":e=>Ii(dt(e)*.5,Jt(e/16)**2*(.7+.3*Qt(9,e*40))*1.05),Noise:e=>Ii(dt(e)*.6,.4+.22*Qt(9,e*40)),"Build-Up":e=>{let t=Jt(e/8)*8,i=t<4?1:t<6?.5:t<7?.25:.125;return dt(Ft(e/8)*8+Jt(t/i)*i)*ct(.3,1.15,t/8)}},_d={"Tape Echo":"3/4 beat",Flanger:"8 beats",Phaser:"4 beats",Chorus:"4 beats","Filter Sweep":"8 beats",Pan:"1 beat",Tremolo:"1/4 beat",Roll:"1/4 beat","Slip Roll":"1/4 beat","Beat Repeat":"1/8 beat","Pitch Roll":"1/4 beat","Ring Modulator":"4 beats","Noise Sweep":"16 beats","Build-Up":"8 beats",Reverb:"3 seconds",Filter:"Low pass","Pitch Shift":"+12","Bit Crush":"8 bits",Distortion:"Warm",Robot:"110 Hz",Noise:"Hiss"},oh={Echo:(e,t)=>dt(t-1+Jt(e))*.72**(Ft(e)+1),Reverb:(e,t)=>.8*Math.exp(-e/2.4)*(.7+.3*Qt(4,e*34)),Brake:(e,t)=>e>4?0:dt(t+e-e*e/8)*(1-e/4.4),Backspin:(e,t)=>e>3?0:dt(t-e*4)*(1-e/3),"Spin up":(e,t)=>dt(t+e*e/8)*qe(e/3)},E1=e=>({scene:t,camera:i,wake:r,stage:a})=>{let s=new De,n=26,o=900,l=22,h=.5;t.add(s);let c=new Rr({count:o,length:n,material:ea(14738406,.15,{envMap:a.show})});c.position.set(0,2.9,1.15),c.mirror(0),s.add(c);let d=new Yi({beats:l,depth:3}),u={at:0,beats:l,head:h,length:n,x(z){return((z-this.at)/l+h-.5)*n},place:z=>z};d.position.set(0,2.9,.02),s.add(d);let p=[],g=[],_=new Ve(1,7),v=Jn.Echo,m=v,T=30,L=-1,y=null,M=(z,B,U)=>{let J=new De;J.position.y=B,J.add(Cs(10.6,3.1)),s.add(J);let G=new Gt({w:1.35,d:.8,h:.24,word:"FX "+z,size:92,isOn:!0,press:(Y,q)=>{q&&(Y.set({isOn:!Y.isOn}),r(2500))}});G.position.set(-4.35,.72,0),J.add(G),p.push(G),g.push(G);let H=U.map((Y,q)=>{let te=-2.1+q*2.75,ie=new Gt({w:2.4,d:.66,h:.18,word:Y,size:46,isOn:q==0||z==2,press:(Be,ge)=>{ge&&(Be.set({isOn:!Be.isOn}),r(2500))}}),ee=new ur({r:.46,h:.5,value:[.62,.4,.5][q],isTwoSided:!1,change:()=>{e.isTurned=!0,r(3e3)}}),Re=Pt(_d[Y]||"1/2 beat",1.7,.42,{color:"#c9ccd0",weight:480,align:"left"});return ie.position.set(te,.86,0),ee.position.set(te-.6,-.52,0),Re.position.set(te+.95,-.54,.012),J.add(ie,ee,Re),p.push(ie,ee),g.push(ie,ee),{b:ie,k:ee,c:Re,set(Be){ie.set({word:Be,size:Be.length>12?40:46,isOn:!0}),Re.say(_d[Be]||"1/2 beat")}}});return{on:G,slots:H,desk:J}},S=M(1,-.6,["Echo","Reverb","Filter Sweep"]),f=M(2,-4.1,["Roll","Gate","Flanger"]),x=new De;x.position.set(8.1,-2.35,0),x.add(Cs(4.2,4.6)),s.add(x);let E=[["Filter","Low pass","High pass"],["Dub Echo","Dark echo","Thin echo"],["Noise","Rumble","Hiss"],["Sweep","Down","Up"],["Crush","Bits","Rate"],["Space","Dark hall","Bright room"],["Pitch","\u22121 octave","+1 octave"],["Jet","Phaser","Flanger"]],N=new ur({r:1.02,h:.9,value:.74,change:()=>{e.isTurned=!0,r()}});N.position.set(0,.72,0),x.add(N),p.push(N),g.push(N);let C=new Gt({w:2.3,d:.66,h:.18,word:"Filter",size:52,isOn:!0,press:(z,B)=>{B&&(e.kind=((e.kind||0)+1)%8,R(),r())}});C.position.set(0,-1.55,0),x.add(C),p.push(C),g.push(C);let[P,A]=[-1,1].map(z=>{let B=Pt("",1.9,.4,{color:"#c9ccd0",weight:480});return B.position.set(z*1.1,-.92,.012),x.add(B),B}),R=()=>{let[z,B,U]=E[e.kind||0];C.set({word:z}),P.say(B),A.say(U)};R();let I=Object.keys(oh).map((z,B)=>{let U=new hi({w:2,d:1.16,h:.28,look:{name:z,centre:!0},press:(J,G)=>{G&&(y={name:z,t0:T+0},r(6e3))}});return U.position.set((B-2)*2.16,-7.6,0),s.add(U),p.push(U),g.push(U),U});e.use=z=>{Jn[z]&&(m=v,v=Jn[z],_.jump(0),_.goal=1,S.slots[0].set(z),S.slots[0].k.set(.82),y=null,r(3e3))},e.choice&&e.use(e.choice),$t(t,[],{z:-.4,depth:.84});let k=0,O=[{at:[.35,.1,.5],size:[11.2,7.8,2],side:-.34,tilt:.56},{at:[.4,-1.7,.2],size:[10.2,7.4,1.4],side:.26,tilt:.74},{at:[8.1,-2.2,.2],size:[4.4,4.6,1],side:-.42,tilt:.62},{at:[0,-6.4,.3],size:[10.6,4.6,1.2],side:.3,tilt:.6}];return{touch:p,frame(z){let{dt:B,mx:U,my:J,camera:G}=z,H=e.t,Y=Math.round(H);if(Y!=L&&(L=Y,k=0,Y==3&&(y={name:"Echo",t0:T})),k+=B,Y==2&&!e.isTurned&&(N.value.goal=.5+.42*xi(k*.8),k>7.8&&(k=0,e.kind=((e.kind||0)+1)%8,R())),Y==3&&y&&T-y.t0>9){let ae=Object.keys(oh);y={name:ae[(ae.indexOf(y.name)+1)%5],t0:T}}T+=B*1.9,u.at=T;let q=_.step(B),te=S.on.isOn&&S.slots[0].b.isOn?S.slots[0].k.value.now:0,ie=qe(te*1.25),ee=l/o,Re=Ft((T-l*h)/ee),Be=(T-l*h)/ee-Re,ge=Y==2?N.value.now:.5,Ke=1-Lr(ge-.5)*1.5;c.shape(ae=>{let he=(Re+ae)*ee,ce=ct(m(he),v(he),q);if(ce=ct(dt(he),ce,ie),Y==3&&y){let Me=he-y.t0-2;Me>0&&(ce=oh[y.name](Me,Ft(y.t0)+2))}return ce*Ke*1.06}),c.position.x=-Be*c.stepWidth,d.show(u),I.forEach((ae,he)=>{let ce=Y==3&&y?.name==ae.look.name;ce!=!!ae.look.isOn&&(ae.look={...ae.look,isOn:ce},ae.draw())});for(let ae of g)ae.step(B);ti(G,ii(ci(O,H),U,J),z,e.free)}}},lh=[["Kick","white"],["Snare","white"],["Clap","white"],["Closed Hat","white"],["Open Hat","white"],["Tom","white"],["Rim","white"],["Shaker","white"],["Bass","blue"],["Chord","purple"],["Stab","pink"],["Noise up","aqua"]],xd=["x...x...x...x...","....x.......x..o","............x...","o.x.o.x.o.x.o.xo","..........x.....",".............x.x","...x..x....x....","oooooooooooooooo"],A1=e=>({scene:t,camera:i,wake:r})=>{let a=new De;t.add(a);let s=Cs(6.7,5.9),n=Cs(9.9,5.3);if(s.position.y=-3.4,n.position.y=3.1,a.add(s,n),e.isDay)for(let[M,S,f]of[[6.7,5.9,-3.4],[9.9,5.3,3.1]]){let x=_i(M,S,.5);x.position.set(.2,f-.25,-.41),a.add(x)}let o=Array.from({length:16},(M,S)=>{let f=lh[S],x=new hi({w:1.42,d:1.2,h:.28,look:f?{letter:String(S+1),name:f[0],colour:wt[f[1]]}:{letter:String(S+1),isEmpty:!0},press:(E,N)=>{N&&(e.plays?.(S),l[S]=1,r())}});return x.position.set((S%4-1.5)*1.54,-3.4+(1.5-Ft(S/4))*1.34,0),a.add(x),x}),l=new Array(16).fill(0),h=e.grid??=xd.map(M=>[...M].map(S=>S=="x"?1:S=="o"?.45:0)),c=new Kr(new Ms(.4,.4,.4,2,.05),ea(16777215,.26),128),d=new Kr(new Tt(.3,.3),new yt({toneMapped:!1,transparent:!0}),128),u=new ht,p=new We,g=new Float32Array(128);c.frustumCulled=d.frustumCulled=!1,a.add(c,d);let _=M=>-3.35+M*.5+Ft(M/4)*.1,v=M=>3.1+1.86-M*.5;xd.forEach((M,S)=>{let f=Pt(lh[S][0],1.2,.3,{align:"left",color:"#c9ccd0",weight:520});f.position.set(-4.12,v(S),.012),a.add(f)}),c.act={down:(M,S)=>{let f=S.instanceId;if(f==null)return;let x=Ft(f/16),E=f%16;h[x][E]=h[x][E]?0:1,e.hands=!0,r(3e3)}},c.computeBoundingSphere=()=>{c.boundingSphere=new hr(new j(0,3,0),9)};let m=[["1","\xD7 4"],["2","\xD7 8"],["1","\xD7 4"],["3","\xD7 2"],["4","\xD7 8"]].map(([M,S],f)=>{let x=new hi({w:1.7,d:1.05,h:.24,look:{letter:M,small:S,centre:!0},press:(E,N)=>{}});return x.position.set((f-2)*1.86,6.75,0),a.add(x),x}),T=0,L=-1;e.isDay||$t(t,[],{z:-.4,depth:.86});let y=[{at:[0,-3.4,.1],size:[6.6,5.8,.8],side:-.36,tilt:.66},{at:[-.7,-2.5,.1],size:[3.8,3.4,.8],side:.4,tilt:.56},{at:[0,-2.6,.2],size:[6.8,5.8,.8],side:-.5,tilt:.46},{at:[0,3.1,.1],size:[8.2,4.6,.8],side:.28,tilt:.7},{at:[0,5,.1],size:[8.8,5.2,.8],side:-.3,tilt:.62}];return{touch:[...o,c,...m],frame(M){let{dt:S,now:f,mx:x,my:E,camera:N}=M;T=e.clock?e.clock():T+S*126/60*4;let C=Ft(T)%16;C!=L&&(L=C,h.forEach((A,R)=>{A[C]&&(l[R]=Ii(l[R],A[C]))}),e.t>.5&&e.t<2.6&&C%8==0&&(l[8+Ft(T/8)%4]=1)),o.forEach((A,R)=>{l[R]=Ii(0,l[R]-S*3.2),A.step(S),A.top.emissiveMap=A.picture,A.top.emissive.setScalar(.75*l[R])});for(let A=0;A<128;A++){let R=Ft(A/16),I=A%16,k=h[R][I],O=k&&I==C?1:0;g[A]=Ii(O,g[A]-S*5);let z=k?.1+.12*k+.26*g[A]:-.08;u.makeTranslation(_(I),v(R),z),c.setMatrixAt(A,u),c.setColorAt(A,p.setScalar(k?ct(.5,1,k):.13)),u.makeTranslation(_(I),v(R),z+.203),d.setMatrixAt(A,u),d.setColorAt(A,p.setScalar(k?ct(.34,.62,k)+g[A]*.8:I==C?.12:0))}c.instanceMatrix.needsUpdate=d.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=d.instanceColor.needsUpdate=!0;let P=Ft(T/32)%5;m.forEach((A,R)=>{R==P!=!!A.look.isOn&&(A.look={...A.look,isOn:R==P},A.draw()),A.step(S)}),ti(N,ii(ci(y,e.t),x,E),M,e.free)}}},pr=[["Night Ferry","Halden Row","House",126,"8A",5,"pink"],["Slow Elevator","Tin Meridian","Tech House",127,"8A",5,"orange"],["Second Floor","Kessel Park","House",125,"9A",4,"aqua"],["Hold My Coat","Slow Cargo","Disco House",126,"9A",4,"yellow"],["Wet Asphalt","Ferro Blume","Techno",128,"8B",4,"purple"],["Velvet Rope","Odile Kant","House",127,"9A",4,"orange"],["Glass Harbour","Mina Overby","Deep House",123,"7A",3,"blue"],["Sunday People","Osei Marchetti","Soulful House",124,"8B",4,"green"],["Cold Water Dub","North Annex","Dub Techno",122,"7A",3,null],["Copper Wire","Velour Static","Breaks",130,"8A",2,null]],Md=e=>[parseInt(e),e.slice(-1)],Sd=(e,t)=>{let[i,r]=Md(e),[a,s]=Md(t),n=Math.min((i-a+12)%12,(a-i+12)%12);return n==0?r==s?0:1:n==1&&r==s?1:n==1?2:4},R1=e=>({scene:t,camera:i,wake:r})=>{let a=new De,s=9.4;t.add(a),e.song??=0;let n="",o=(y,M)=>(S,f,x)=>{let E=e.song==M,[N,C,P,A,R,I,k]=y;S.fillStyle=E?"#ffffff":"#a9adb2",S.fillRect(0,0,f,x),k&&(S.fillStyle=wt[k],S.fillRect(0,0,14,x)),ut(S,N,52,66,40,{weight:620,spacing:-.6}),ut(S,C,470,65,33,{weight:460,color:"rgba(10,10,11,.72)"}),ut(S,P,800,65,33,{weight:460,color:"rgba(10,10,11,.72)"}),ut(S,A+".0",1180,66,38,{weight:540,align:"right"}),ut(S,R,1300,66,38,{weight:600,align:"right"});for(let O=0;O<5;O++)S.globalAlpha=O<I?1:.2,l(S,1352+O*34,53,13);S.globalAlpha=1},l=(y,M,S,f)=>{y.fillStyle="#0a0a0b",y.beginPath();for(let x=0;x<10;x++){let E=-zt/2+x*zt/5,N=x%2?f*.42:f;y.lineTo(M+ri(E)*N,S+xi(E)*N)}y.fill()},h=pr.map((y,M)=>{let S=ea(16777215,.27),f=Dt(1560,104,o(y,M),1);S.map=S.emissiveMap=f;let x=yd(s,.63,.2,ea(10133155,.24),{radius:.03,top:S});return x.face=S,x.picture=f,x.y=new Ve(0,6),x.z=new Ve(0,6),x.on=new Ve(0,8),x.over=new Ve(0,12),x.act={over:E=>{x.over.goal=E?1:0},down:()=>{e.song=M,e.hands=Math.round(e.t),h.forEach((E,N)=>E.picture.redraw(o(pr[N],N))),r(2500)}},a.add(x),x}),c=new De,d=[];c.position.set(0,9.4,0),a.add(c);for(let[y,M,S]of[["A",1.75,2.75],["B",2.85,3.75]])for(let f=1;f<=12;f++){let x=zt/2-f%12*zt/6,E=zt/12-.016/M*1.1,N=[];for(let I=0;I<=8;I++)N.push([ri(x-E+I/8*E*2)*S,xi(x-E+I/8*E*2)*S]);for(let I=8;I>=0;I--)N.push([ri(x-E+I/8*E*2)*M,xi(x-E+I/8*E*2)*M]);let C=ea(10133155,.24),P=Zr([N],.34,.02,C),A=Pt(f+y,.9,.46,{color:"#0a0a0b",weight:620,size:74});A.position.set(ri(x)*(M+S)/2,xi(x)*(M+S)/2,.346);let R=new De;R.add(P,A),R.key=f+y,R.metal=C,R.up=new Ve(0,8),R.over=new Ve(0,12),R.act={over:I=>{R.over.goal=I?1:0},down:()=>{e.key=R.key,e.hands=Math.round(e.t),r(2500)}},c.add(R),d.push(R)}let u=e.isDay?"#141516":"#ffffff",p=Cr(2.1,1.05,{size:190,color:u});p.position.set(.32,0,.02),c.add(p);let g=Pt("",6.4,.5,{align:"left",color:u,weight:520});g.position.set(-1.5,4,.02),a.add(g);let _=e.isDay&&_i(s,7.2,.5);if(_){let y=_i(7.4,7.4,.36);_.many=new Ve(10,6),y.position.set(.12,9.2,-.03),a.add(_,y)}else $t(t,[],{depth:.86});let v=[{at:[0,0,.2],size:[9.2,6.6,1],side:-.34,tilt:.66},{at:[0,.7,.2],size:[9,5.6,1],side:.28,tilt:.62},{at:[0,.4,.2],size:[9,6,1],side:-.22,tilt:.78},{at:[0,1.1,.2],size:[9,5.4,1],side:.3,tilt:.6},{at:[0,9.4,.1],size:[7.8,7.6,.9],side:-.24,tilt:.78}],m=-1,T=0;return{touch:[...h,...d],frame(y){let{dt:M,mx:S,my:f,camera:x}=y,E=e.t,N=Math.round(E);N!=m&&(m=N,T=0,e.hands=null),T+=M;let C=pr[e.song],P="harb".slice(0,Ft(qe(T-.4,0,9)*5)),A=e.low??124,R=e.high??127,I=pr.map((U,J)=>J),k=()=>!0;if(N==1)k=U=>(U[0]+U[1]).toLowerCase().includes(P),L(P?"Search: "+P:"Search");else if(N==2)k=U=>U[3]>=A&&U[3]<=R,L(`${A} to ${R} BPM`);else if(N==3){let U=J=>J==e.song?-1:Sd(pr[J][4],C[4])*2+Lr(pr[J][3]-C[3])*.8;I.sort((J,G)=>U(J)-U(G)),k=(J,G)=>U(G)<6.1,L("After "+C[0])}else L("");let O=I.filter(U=>k(pr[U],U)),z=I.filter(U=>!k(pr[U],U));if([...O,...z].forEach((U,J)=>{let G=h[U],H=J<O.length;G.y.goal=3.2-J*.72-(N==3&&J?.22:0),G.z.goal=H?N==3&&J==0?.42:.12:-.5,G.on.goal=H&&N&&N<4?1:0}),_){_.many.goal=O.length;let U=_.many.step(M);_.scale.y=Ii(.05,U/10),_.position.set(.16,3.3-U*.36,-.03)}h.forEach((U,J)=>{U.position.set(0,U.y.step(M),U.z.step(M)+.16*U.over.step(M)),e.isDay&&(U.visible=U.z.now>-.32);let G=U.on.step(M);U.face.color.setScalar(1+.3*U.over.now),U.face.emissive.setScalar((e.song==J?e.isDay?.1:.3:0)+.16*G+.1*U.over.now)});let B=e.key||C[4];p.say(B),d.forEach(U=>{let J=Sd(B,U.key);U.up.goal=J==0?1:J==1?.62:0;let G=U.up.step(M),H=U.over.step(M);U.position.z=G*.5+H*.1,U.metal.color.setHex(10133155).lerp(C1.setHex(16777215),G),U.metal.envMapIntensity=ct(.42,1.35,G)+.3*H,U.metal.emissive.setScalar(.2*G)}),ti(x,ii(ci(v,E),S,f),y,e.free)}};function L(y){y!=n&&(n=y,g.say(y))}},C1=new We,Kn={Smooth:{long:16,a:e=>[ri(e*zt/2),ri(e*zt/2),ri(e*zt/2)],b:e=>[xi(e*zt/2),xi(e*zt/2),xi(e*zt/2)]},"Bass swap":{long:16,a:e=>[e<.5?1:0,1-e*.8*(e>.5?1:.3),1-e],b:e=>[e<.5?0:1,e,e]},"Echo out":{long:8,a:e=>{let t=e<.4?1:Ii(0,1-(e-.4)*1.7);return[t,t,t]},b:e=>{let t=qe(e*2.4);return[t,t,t]},echo:!0},"Quick cut":{long:2,a:e=>e<.5?[1,1,1]:[0,0,0],b:e=>e<.5?[0,0,0]:[1,1,1]},"One after another":{long:10,a:e=>{let t=e<.3?1:qe(1-(e-.3)*5);return[t,t,t]},b:e=>e<.62?[0,0,0]:[1,1,1]}},L1=e=>({scene:t,camera:i,wake:r,stage:a})=>{let s=new De,n=34,o=40,l=.5,h=$r({envMap:a.show});t.add(s);let c=48,d=30,u=["Smooth","Bass swap","Echo out","Quick cut"],p=0,g=()=>!Kn[e.style],_=()=>g()?u[p%u.length]:e.style,v=()=>x.say(g()?"Automatic: "+_():_()),m=A=>(R,I)=>{let k=Kn[_()],O=qe((R-c)/k.long),z=k[A](O),B=k.echo&&A=="a"&&O>.4&&O<1?gi(c+k.long*.4-1+Jt(R),I):gi(R,I);return[B[0]*z[0],B[1]*z[1],B[2]*z[2]]},T=new dr({count:900,length:n,beats:o,height:2,seed:5,ink:h,head:l,sounds:m("a")}),L=new dr({count:900,length:n,beats:o,height:2,seed:23,ink:h,head:l,sounds:m("b")}),y=new Yi({beats:o,depth:4.6});T.position.set(0,1.15,1),L.position.set(0,-1.15,1);for(let A of[T,L])A.rows.forEach(R=>R.mirror(-1));y.position.z=.02,s.add(T,L,y);let M=vi(4.9,"#ffffff",.03,.6);M.position.z=.03,s.add(M);let S=new De;S.position.set(0,-4.6,0),S.add(Cs(7.2,1.9)),s.add(S);let f=new Di({length:4.6,value:0,isAcross:!0,w:.9,d:.52});S.add(f),["1","2"].forEach((A,R)=>{let I=Pt(A,.5,.5,{color:"#c9ccd0",weight:420});I.position.set(R?3.05:-3.05,-.02,.012),S.add(I)});let x=Pt("Smooth",7,.66,{align:"left",color:"#ffffff",weight:560});x.position.set(-.1,-3.05,.02),s.add(x);let E=[["A","Hot cue A","white",0],["D","Hot cue D","orange",4],["4","Loop 4","white",8],["1","Loop 1","white",11],["\u2039\u2039","Reverse","pink",13],["D","Hot cue D","orange",16]].map(([A,R,I,k])=>{let O=new hi({w:1.72,d:1.3,h:.24,look:{letter:A,name:R,colour:wt[I]}});return O.beat=k,O.up=new Ve(0,7),s.add(O),O});$t(t,[],{z:-.4,depth:.84});let N=new je(new Tt(60,60),new yt({color:0,transparent:!0,opacity:.8}));N.position.z=-.001,N.renderOrder=1;let C=-1,P=[{at:[0,-1.4,.6],size:[9.4,7.4,2],side:-.36,tilt:.56},{at:[0,-.4,.7],size:[8,5.6,2],side:.34,tilt:.6},{at:[0,-3.4,.3],size:[7.4,4.6,1.2],side:-.26,tilt:.56},{at:[.6,-.2,.5],size:[10,6.4,1.8],side:.3,tilt:.74}];return e.useStyle=A=>{e.style=A,p=0,v(),c=d+3,r(9e3)},v(),{touch:[f],frame(A){let{dt:R,mx:I,my:k,camera:O}=A,z=e.t,B=Math.round(z),U=Kn[_()];B!=C&&(C=B,c=d+4),d+=R*2.6,d>c+U.long+10&&(c=d+10,p++,v()),T.show(d),L.show(d),y.show(T);let J=qe((d-c)/U.long);f.isHeld||(f.value.goal=d>c+U.long+6?0:J),f.step(R),x.material.opacity=B<3?1:0;let G=Ft(d/24)*24;E.forEach((H,Y)=>{H.up.goal=B==3?1:0;let q=H.up.step(R),te=((G+H.beat-d)/o+.5-l)*n+8,ie=d-G>=H.beat+9&&d-G<H.beat+11;H.visible=q>.02,H.position.set(te,-3.5-4*(1-q),0),ie!=!!H.look.isOn&&(H.look={...H.look,isOn:ie},H.draw()),H.step(R)}),S.position.y=-4.6-3*E[0].up.now,ti(O,ii(ci(P,z),I,k),A,e.free)}}};var ch={};Hs(ch,{app:()=>O1,bring:()=>B1,controller:()=>z1,places:()=>wd});var{place:RS,block:ta,metal:ui,stuff:Td,turned:P1,RED:CS}=Qr,Xa=e=>e-Math.floor(e),{abs:LS,sin:Ps,cos:N1,floor:ia,PI:Ns,max:ja,min:D1}=Math,Ls=14.4,Zn=9,wd={whole:["play",0,0,1440,900],header:["play",0,32,1440,54],deck:["play",0,86,1440,176],waves:["play",0,218,1210,520],overview:["play",530,140,700,78],clock:["play",0,134,720,84],bpm:["play",1220,134,220,84],tools:["play",900,86,540,48],sync:["play",0,134,260,84],loop:["play",300,440,330,300],cues:["play",0,218,1240,44],mixer:["play",1208,262,232,432],foot:["play",0,870,1440,30],padmenu:["pads",0,236,330,360],cuemenu:["pads",800,266,260,300],padrows:["pads",0,620,1440,270],fxstrip:["effects",0,134,1440,92],fxmenu:["effects",408,210,610,330],microphone:["effects",0,86,1440,48],exits:["effects",1110,134,330,92],songs:["collection",0,474,1440,396],sidebar:["collection",0,474,190,396],filters:["collection",190,520,970,46],columns:["collection",190,566,970,300],search:["collection",760,474,400,92],next:["collection",1160,474,280,257],soon:["collection",1160,731,280,139],preview:["collection",190,566,190,300],mixerside:["collection-mixer",1160,474,280,396],importall:["import",60,26,1320,772],sources:["import",60,90,290,690],comes:["import",610,60,280,330],stays:["import",890,60,270,330],left:["import",1160,60,220,330],songbysong:["import",340,400,1040,330],after:["import",60,822,1320,60],groups:["duplicates",40,26,952,844],cards:["duplicates",60,120,910,410],copies:["duplicates",1010,26,390,844],restore:["duplicates",1010,510,390,160],stems:["settings",40,24,580,588],updates:["settings",632,24,378,588],micpage:["settings",1022,24,378,588],crash:["settings",40,632,1360,244],sampler:["sampler",0,474,480,396],steps:["sampler",480,474,660,396],mix:["sampler",1140,474,300,190],routines:["sampler",1140,664,300,206],questions:["questions",36,26,470,850],controls:["questions",540,26,860,850],gridrow:["grid",0,250,1440,44],grid:["grid",0,250,1440,380]},I1={},U1=(e,t)=>I1[e]??=(()=>{let i=new oi,r=(window.IMG||"img/")+e+".webp",a=new Image,s=!1;return i.colorSpace=jt,i.anisotropy=16,a.onload=()=>{i.image=a,i.needsUpdate=!0,i.isReady=!0,t(3e3)},a.onerror=()=>{s||(s=!0,fetch(r).then(n=>n.blob()).then(n=>{a.src=URL.createObjectURL(n)}).catch(()=>{}))},a.crossOrigin="anonymous",a.src=r,i})(),O1=e=>({scene:t,camera:i,wake:r,stage:a})=>{let s=new De,n=new Fa(new Uint8Array([6,6,7,255]),1,1);n.needsUpdate=!0,n.isReady=!0,t.add(s);let o={a:{value:n},b:{value:n},f:{value:1},box:{value:new xt(0,0,1,1)},dim:{value:0}},l=new je(new Tt(Ls,Zn),new ni({uniforms:o,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D a,b;uniform float f,dim;uniform vec4 box;void main(){vec3 c=mix(texture2D(a,v).rgb,texture2D(b,v).rgb,f);vec2 p=vec2(v.x,1.-v.y),q=max(box.xy-p,p-box.zw)*vec2(14.4,9.);float d=max(q.x,q.y),w=fwidth(d),far=smoothstep(0.,.5,d);c*=1.-dim*.72*smoothstep(-w,w,d)*(.72+.28*far);float line=smoothstep(.0,w,d)*(1.-smoothstep(.028,.028+w,d));c=mix(c,vec3(.72,.74,.77),line*dim);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));l.position.z=.138;let h=ta(Ls+.16,Zn+.16,.26,ui(14343648,.2,{envMap:a.show}),{radius:.1}),c=new je(new Tt(Ls,Zn),ui(16777215,.16,{transparent:!0,opacity:.05,depthWrite:!1}));c.position.z=.15,s.add(h,l,c),s.position.z=.9,$t(t,[],{z:-.35,depth:.9});let d=h.clone();d.scale.z=-1,d.position.z=-2*1.25+0,s.add(d);let u={at:[0,0,1],size:[14,9.4,.4],side:-.3,tilt:1},p=[0,0,1,14,9.4,-.3,1,0,0,1,1,0].map(v=>new Ve(v,3.4)),g=null,_=!0;return l.act={cursor:"zoom-in",down:(v,m)=>e.pressed?.(m.uv.x*1440,(1-m.uv.y)*900)},{touch:[l],frame(v){let{dt:m,mx:T,my:L,camera:y}=v,M=e.places||["whole"],S=M[qe(Math.round(e.t),0,M.length-1)],[f,x,E,N,C]=Array.isArray(S)?S:wd[S],P=N>1300&&C>700,A=U1(f,r);f!=g&&A.isReady&&(o.a.value=o.b.value,o.b.value=A,o.f.value=g?0:1,g=f),o.f.value=D1(1,o.f.value+m*3.2);let R=Ls/1440,I=(x+N/2)*R-Ls/2,k=Zn/2-(E+C/2)*R,O=Math.round(e.t)%2?1:-1,z=ja(N/C/2.2,C/N/1.4,1),B=P?1.02:ct(1.12,1.4,qe(z-1)),U=[I,k,.9,N*R*B,C*R*B,P?O*.24:O*.2,P?1.02:1.12,x/1440,E/900,(x+N)/1440,(E+C)/900,P?0:1];p.forEach((G,H)=>{G.goal=U[H],_&&G.jump(U[H])}),_=!1;let J=p.map(G=>G.step(m));o.box.value.set(J[7],J[8],J[9],J[10]),o.dim.value=J[11],u.at=[J[0],J[1],J[2]],u.size=[J[3],J[4],.3],u.side=J[5],u.tilt=J[6],ti(y,ii(u,T,L,1.5),v,e.free)}}},F1=["rekordbox","Serato","Traktor","Engine DJ","VirtualDJ","Music app","Playlist files"],B1=e=>({scene:t,camera:i,wake:r,stage:a})=>{let s=new De,n=[],o=[];t.add(s),e.isDay||$t(t,[],{depth:.84});let l=new De;s.add(l);let h=(C,P,A,R,I,k=.45)=>{if(e.isDay){let O=_i(R,I,k);O.position.set(P+.12,A-.16,.002),C.add(O)}},c=F1.map((C,P)=>{let A=3.3-P*1.1,R=new Gt({w:3.4,d:.86,h:.26,word:C,size:40,isOn:P==0,press:(I,k)=>{k&&(c.forEach(O=>O.set({isOn:O==I})),e.from=P,r(4e3))}});return R.position.set(-3.6,A,0),h(l,-3.6,A,3.4,.86),l.add(R),n.push(R),o.push(R),R}),d=new De,u=ta(4.3,4.3,.5,ui(14080476,.26,{envMap:a.show}),{radius:.16}),p=Zr([Ts(18)],.16,.02,Td.black());u.position.z=.25,p.scale.set(1.42,1.42,1),p.position.z=.47,d.add(u,p),d.position.set(3.4,0,0),h(l,3.4,0,4.3,4.3),l.add(d);let g=Array.from({length:26},(C,P)=>{let A=P%6,R=[wt.orange,wt.pink,"#e6e7e9",wt.blue,wt.green,"#e6e7e9"][A],I=A==2?1.1:A==5?1.5:.56,k=["A","B","Loop 4","D","E","126.0"][A],O=ta(I,.56,.2,ui(12172737,.24),{radius:.03,top:ui(16777215,.26,{map:Dt(Math.round(120*I),68,(z,B,U)=>{z.fillStyle="#c3c6ca",z.fillRect(0,0,B,U),A!=2&&A!=5&&(z.fillStyle=R,z.fillRect(0,0,7,U)),ut(z,k,B/2+(A==2||A==5?0:3),49,A==2||A==5?34:44,{align:"center",weight:A==2||A==5?560:420})},2)})});return O.phase=P/26,O.lane=P%5,l.add(O),O}),_=new De;_.position.set(0,-10.5,0),s.add(_);let v=(C,P,A)=>{let R=Pt(A,5,.5,{align:"left",color:e.isDay?"#141516":"#ffffff",weight:560});return R.position.set(-3.06+2.5,C+1.12,.02),_.add(R),P.map((I,k)=>{let O=new hi({w:1.42,d:1.3,h:.26,look:I});return O.position.set((k%4-1.5)*1.54,C-ia(k/4)*1.42,0),h(_,(k%4-1.5)*1.54,C-ia(k/4)*1.42,1.42,1.3,.3),O.home=O.position.clone(),_.add(O),o.push(O),O})},m=v(3.1,[["A","Intro","white"],["B","Vocal","pink"],["C","Build","yellow"],["D","Drop","orange"],["E","Break","blue"],["F","Drop 2","orange"],["G","Outro","aqua"],["H"]].map(([C,P,A])=>P?{letter:C,name:P,colour:wt[A]}:{letter:C,isEmpty:!0}),"Imported cues"),T=v(-1.4,[["A","My start","green"],["B","Mix in","purple"],["C"],["D","The drop","pink"],["E"],["F"],["G"],["H"]].map(([C,P,A])=>P?{letter:C,name:P,colour:wt[A]}:{letter:C,isEmpty:!0}),"Your cues"),L=[2,4,5,6].map(C=>{let P=new hi({w:1.42,d:1.3,h:.26,look:{...m[C].look}});return P.i=C,_.add(P),o.push(P),P}),y=new De;y.position.set(0,-20,0),s.add(y);let M=(C,P,A,R)=>{let I=Dt(560,620,(z,B,U)=>{z.fillStyle=R?"#ffffff":"#b4b8bc",z.fillRect(0,0,B,U),ut(z,"Second Floor",40,78,44,{weight:620,spacing:-1}),ut(z,"Kessel Park",40,122,30,{weight:460,color:"rgba(10,10,11,.7)"}),z.fillStyle="#0a0a0b",z.fillRect(40,160,B-80,170);for(let J=0;J<160;J++){let G=(.3+.7*Qt(9,J*.6))*(J<34||J>128?.5:J>76&&J<98?.4:1)*74;for(let[H,Y]of[["#165ce8",1],["#e08e24",.62],["#fff5e4",.3]])z.fillStyle=H,z.fillRect(48+J*(B-96)/160,245-G*Y,2.2,G*2*Y)}[["File",P],["Length","5:58."+(2+C)],["Cues",A],["Played",["14 times","3 times","never"][C]]].forEach(([J,G],H)=>{ut(z,J,40,394+H*52,28,{weight:480,color:"rgba(10,10,11,.85)"}),ut(z,G,190,394+H*52,28,{weight:580})})},1),k=ui(16777215,.52,{map:I,emissiveMap:I}),O=ta(3.7,4.1,.3,ui(10133155,.24),{radius:.05,top:k});return O.face=k,O.good=R,k.emissive.setScalar(R?.22:.04),y.add(O),O},S=[M(0,"FLAC, 24 bit","A, B, C, D",!0),M(1,"MP3, 320 kbit/s","E, F"),M(2,"AAC, 256 kbit/s","none")],f=new De;f.position.set(0,-31,0),s.add(f),h(f,0,1.6,7.4,7,.3);let x=["Today, 6:02 PM","Today, 5:41 PM, before import","Yesterday, 11:58 PM","December 22, 7:20 PM","December 22, 5:02 PM, before merging","December 21, 8:06 PM","December 20, 9:15 PM"].map((C,P,A)=>{let R=Dt(1e3,580,(O,z,B)=>{O.fillStyle="#c3c7cb",O.fillRect(0,0,z,B),ut(O,C,56,96,50,{weight:600,spacing:-1}),ut(O,`${(1284-P*6).toLocaleString("en")} tracks, ${96-(P>1)} playlists, ${(8412-P*31).toLocaleString("en")} cues`,56,152,34,{weight:460,color:"rgba(10,10,11,.7)"})},1),I=ui(16777215,.6,{map:R}),k=ta(7.2,4.2,.2,ui(11449014,.22),{radius:.04,top:I});return I.emissive=new We(16777215),I.emissiveMap=R,I.emissiveIntensity=.34,I.envMapIntensity=.8,k.up=new Ve(0,5),k.i=A.length-1-P,k.act={over:O=>{k.over=O},down:()=>{e.copy=P,r(3e3)}},f.add(k),n.push(k),k}),E=0,N=[{at:[.1,0,.3],size:[10.4,7.4,.8],side:-.24,tilt:.86},{at:[-1.7,.3,.3],size:[6.6,6.6,.8],side:.34,tilt:.7},{at:[0,-9.85,.3],size:[6,7.4,.9],side:-.3,tilt:.84},{at:[0,-20,.5],size:[11.5,4.4,1.2],side:.24,tilt:.84},{at:[0,-28.6,1.6],size:[7.2,10.4,3],side:-.34,tilt:.62}];return{touch:n,frame(C){let{dt:P,mx:A,my:R,camera:I}=C,k=e.t,O=Math.round(k);E+=P;let z=c[e.from||0];l.visible=k<1.8,_.visible=k>1.2&&k<2.8,y.visible=k>2.2&&k<3.8,f.visible=k>3.2,g.forEach(G=>{let H=Xa(G.phase+E*.075),Y=H,q=z.position.y,te=(G.lane-2)*.74,ie=li(Y);G.position.set(ct(-1.9,1.6,Y),ct(q,te,li(qe(Y*1.6))),.1+.34*Ps(Ns*Y));let ee=li(qe(Y*9))*li(qe((1-Y)*9));G.scale.setScalar(ja(.001,ee))});let B=O==2?Xa(E*.11):0;L.forEach((G,H)=>{let Y=li(qe((B-.12-H*.07)*5)),q=B>.9?1-(B-.9)*10:1;G.visible=Y>.001&&B>0,G.position.set(m[G.i].home.x,ct(m[G.i].home.y,T[G.i].home.y,Y),.02+1.3*Ps(Ns*Y)),G.scale.setScalar(ja(.001,q))});let U=O==3?li(qe((Xa(E*.1)-.35)*4))*(1-li(qe((Xa(E*.1)-.92)*12))):0;S.forEach((G,H)=>{G.position.set(ct((H-1)*3.95,0,U),0,ct(.15,G.good?.82:.15+(2-H)*.3,U))}),S[0].face.color.setScalar(1+.2*U);let J=e.copy??ia(E*.5)%7;x.forEach((G,H)=>{G.up.goal=O==4&&H==J?1:G.over?.3:0;let Y=G.up.step(P);G.rotation.x=1.02,G.position.set(0,-2.6+H*1.72+1*Y*.52,1.72+1*Y*.85)});for(let G of o)G.step(P);ti(I,ii(ci(N,k),A,R),C,e.free)}}},z1=e=>({scene:t,camera:i,wake:r,stage:a})=>{let s=new De,n=[],o=[],l=17.4,h=8.2;if(t.add(s),e.isDay){let E=_i(l,h,.6);E.position.set(.3,-.4,-.58),s.add(E)}else $t(t,[],{z:-.58,depth:.88});let c=ta(l,h,.56,ui(13883097,.26,{envMap:a.show}),{radius:.14}),d=ta(l-.22,h-.22,.04,u(),{radius:.02});c.position.z=-.3,d.position.z=-.005,s.add(c,d);function u(){return ui(1382170,.46)}let p=[],g=[],_=[],v=(E,N,C,P=.34,A=1.8)=>{let R=Pt(E,A,P,{color:"#b9bdc2",weight:560});return R.position.set(N,C,.03),s.add(R),R};for(let E of[-1,1]){let C=new De,P=Dt(1024,1024,(q,te)=>{q.fillStyle="#0c0d0e",q.fillRect(0,0,te,te),q.strokeStyle="rgba(255,255,255,.05)",q.lineWidth=2;for(let ie=60;ie<470;ie+=9)q.beginPath(),q.arc(512,512,ie,0,7),q.stroke();q.fillStyle="#e6e7e9",q.beginPath(),q.moveTo(503,60),q.lineTo(521,60),q.lineTo(521,230),q.lineTo(503,230),q.fill()},1),A=new je(new gs(.5,64),ui(16777215,.34,{map:Dt(300,300,(q,te)=>{q.fillStyle="#0c0d0e",q.fillRect(0,0,te,te),q.strokeStyle="#c9ccd0",q.lineWidth=5,q.beginPath(),q.arc(150,150,144,0,7),q.stroke(),ut(q,E<0?"1":"2",150,212,176,{align:"center",color:"#e6e7e9",weight:300})},1)})),R=new je(new gs(1.92*.86,128),ui(16777215,.34,{map:P,emissiveMap:P}));R.material.emissive.setScalar(.5),R.position.z=.43;let I=P1([[1.92*.87,.43],[1.92*.9,.46],[1.92*.96,.46],[1.92,.4],[1.92,.02]],ui(14738406,.16,{envMap:a.show}));C.add(I,R);let k=new Kr(new Yt(.05,.02,.2),Td.black(),96),O=new ht;for(let q=0;q<96;q++){let te=q/96*2*Ns;O.makeRotationZ(te-Ns/2).setPosition(N1(te)*(1.92+.001),Ps(te)*(1.92+.001),.2),k.setMatrixAt(q,O)}C.add(k),A.material.emissiveMap=A.material.map,A.material.emissive.setScalar(.5),A.position.set(E*5.2,.75,.475),s.add(A),C.position.set(E*5.2,.75,.02),C.speed=0,C.act={cursor:"grab",down:()=>{C.isHeld=!0,C.speed=0,C.from=C.rotation.z},drag:(q,te)=>{let ie=C.from-(q+te*.4)/90;C.speed=qe((ie-C.rotation.z)*30,-30,30),C.rotation.z=ie,e.scratch?.(C.speed),r()},up:()=>{C.isHeld=!1}},s.add(C),n.push(C),p.push(C);let z=new Gt({w:1.05,h:.22,isRound:!0,icon:"pause",isOn:!0,press:(q,te)=>{te&&(q.set({isOn:!q.isOn,icon:q.isOn?"play":"pause"}),r())}}),B=new Gt({w:1.05,h:.22,isRound:!0,word:"CUE",size:84}),U=new Gt({w:1.2,d:.54,h:.18,word:"SYNC",size:82,isOn:!0});z.position.set(E*5.2-2.72,-3.1,0),B.position.set(E*5.2-2.72,-1.92,0),U.position.set(E*5.2-2.62,2.95,0),s.add(z,B,U),n.push(z,B,U),o.push(z,B,U);let J=new Di({length:3.1,value:.5,w:.66,d:.36});J.position.set(E*5.2+2.72,.9,.02),s.add(J),n.push(J),o.push(J),v("Tempo",E*5.2+2.72,2.95,.32,1.4),["white","pink","yellow","orange","blue","orange","aqua",null].forEach((q,te)=>{let ie=new hi({w:.92,d:.78,h:.2,look:q?{letter:"ABCDEFGH"[te],colour:wt[q],centre:!0}:{letter:"H",isEmpty:!0,centre:!0},press:()=>{ie.hit=1,r()}});ie.position.set(E*5.2-1.56+te%4*1.02+.02,-2.02-ia(te/4)*.9-.1,.02),ie.tone=q,ie.hit=0,ie.n=te,ie.s=E,s.add(ie),n.push(ie),o.push(ie),g.push(ie)}),["High","Mid","Low","Filter"].forEach((q,te)=>{let ie=new ur({r:.27,h:.36,value:.5,change:()=>{e.isHands=!0,r()}});ie.position.set(E*.95,3.15-te*.94,.02),ie.name_=q,s.add(ie),n.push(ie),o.push(ie),(s[E<0?"left":"right"]??=[]).push(ie),E<0&&v(q,0,3.15-te*.94,.3,1)});let H=new Di({length:1.9,value:E<0?.9:.66,w:.6,d:.34});H.position.set(E*.95,-1.75,.02),s.add(H),n.push(H),o.push(H),C.fader=H;let Y=new Wa({length:2.3,steps:20,w:.13});Y.position.set(E*.32,-1.75,.02),s.add(Y),_.push(Y)}let m=new Di({length:2.1,value:.5,isAcross:!0,w:.56,d:.34});m.position.set(0,-3.45,.02),s.add(m),n.push(m),o.push(m);let T=new je(new Fu(.44,.475,72),jn("#ffffff",1.3));T.position.set(.95,.33,.04),s.add(T);let L=Pt("",5,.5,{color:e.isDay?"#141516":"#ffffff",weight:560});L.position.set(0,4.8,.05),s.add(L);let y=[{at:[-1.5,0,0],size:[14.2,8.4,1],side:-.3,tilt:.72},{at:[-5.2,.6,.2],size:[6,5,.9],side:.4,tilt:.6},{at:[-4.6,-2.4,.2],size:[6.6,3.4,.8],side:-.36,tilt:.6},{at:[.7,.4,.2],size:[5.4,7.4,.8],side:.3,tilt:.74}],M=0,S=-1,f=0,x=new We;return{touch:n,frame(E){let{dt:N,mx:C,my:P,camera:A}=E,R=e.t,I=Math.round(R);I!=S&&(S=I,M=ia(M/16)*16),M+=N*2.1;let k=ia(M);p.forEach((z,B)=>{z.isHeld?z.speed*=Math.exp(-N*9):(z.speed=ct(z.speed,-3.49,1-Math.exp(-N*3)),z.rotation.z+=z.speed*N)}),I==1&&!p.some(z=>z.isHeld)&&Xa(M/8)>.5&&(p[0].speed=Ps(M*9)*9),g.forEach(z=>{z.hit=ja(0,z.hit-N*2.4),z.tone&&k%8==z.n&&Xa(M)<.12&&(z.hit=ja(z.hit,.9)),z.step(N),z.top.emissiveMap=z.picture;let B=x.set(z.tone?wt[z.tone]:"#5c6065"),U=I==2?.85:.2+.8*z.hit;z.top.color.lerp(B.multiplyScalar(z.hit>0?1+z.hit:1),U),z.top.emissive.copy(x).multiplyScalar(.12+.7*z.hit)});for(let z of o)g.includes(z)||z.step(N);_.forEach((z,B)=>{let[U,J,G]=gi(M+B*16,5+B*18);z.show(qe(ja(U,J*.9,G*.7)*p[B].fader.value.now*.92),N)});let O=I==3?ia(M/4)%4:-1;T.visible=O>=0,O>=0&&(T.position.y=3.15-O*.94,T.scale.setScalar(1+.05*Ps(M*Ns*2)),O!=f&&(f=O,s.right[O].set(s.right[O].value.goal>.5?.3:.75)),L.say("Listening: "+["High","Mid","Low","Filter"][O]+", deck 2")),L.visible=O>=0,ti(A,ii(ci(y,R),C,P),E,e.free)}}};var k1={...nh,...hh,...ch},G1=document.documentElement,bt=(e,t=document)=>t.querySelector(e),fr=(e,t=document)=>[...t.querySelectorAll(e)],Ji=matchMedia("(max-width: 820px)"),H1=()=>{try{let e=document.createElement("canvas").getContext("webgl2");if(!e)return!1;let t=e.getExtension("WEBGL_debug_renderer_info"),i=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):"";return e.getExtension("WEBGL_lose_context")?.loseContext(),!/swiftshader|llvmpipe|software|basic render/i.test(i)||/[?&]3d/.test(location.search)}catch{return!1}},Nr=null;if(H1())try{Nr=new Xn,G1.classList.add("live")}catch{}Nr&&(window.stage=Nr);var $n=(e,t,i,r,a={})=>Nr?.add(e,s=>{let n=k1[t](i)(s),o=0;return{...n,frame:l=>{r?.(l,n);let h=n.frame(l);return++o==2&&e.parentElement.classList.add("drawn"),h}}},{isDay:i.isDay,...a}),V1=fr(".chapter").map(e=>{let t=JSON.parse(e.dataset.set),i=fr(".step",e),r=e.classList.contains("left"),a=e.classList.contains("wide"),s=bt(".stage canvas",e),n=bt(".stage",e),o={t:0,free:[0,1],isDay:e.classList.contains("silver"),places:t.places,modes:t.modes||void 0},l=-1,h=()=>{let c=n.getBoundingClientRect(),d=Ji.matches?c.bottom+(innerHeight-c.bottom)*.42:c.top+c.height/2,u=i.map(m=>{let T=m.getBoundingClientRect();return T.top+T.height/2}),p=0;for(;p<u.length-1&&u[p+1]<=d;)p++;let g=p<u.length-1?qe((d-u[p])/(u[p+1]-u[p])):0;o.t=ct(t.t[p],t.t[p+1]??t.t[p],g);let _=Math.round(p+g);_!=l&&(l=_,i.forEach((m,T)=>m.classList.toggle("here",T==_)),t.modes&&dh(bt(".modes",e),o.hands!=null?o.mode:t.modes[_]));let v=a?li(qe(o.t*1.7)):1;o.free=Ji.matches?[0,1]:r?[ct(0,.39,v),1]:[0,ct(1,.61,v)],a&&n.style.setProperty("--veil",v)};return Nr&&$n(s,t.scene,o,h),{el:e,chapter:o,read:h,set:t}}),dh=(e,t)=>e&&fr("button",e).forEach(i=>i.setAttribute("aria-pressed",i.value==t));for(let{el:e,chapter:t}of V1)for(let i of fr(".picks",e)){let r=i.dataset.pick;t.changed=a=>{t.mode=a,dh(bt(".modes",e),a)},i.addEventListener("click",a=>{let s=a.target.closest("button");s&&(r=="mode"&&t.show?.(s.value),r=="effect"&&(t.choice=s.value,t.use?.(s.value)),r=="style"&&(t.style=s.value,t.useStyle?.(s.value)),dh(i,s.value),Nr?.wake(5e3))})}{let e=bt(".hero"),t={leaves:0};$n(bt("canvas",e),"hero",t,r=>{t.place=Ji.matches?.5:.67,t.leaves=qe(-(r.box.top-bt(".top").offsetHeight)/r.box.height*1.3)});let i=bt(".about .sign canvas");i&&$n(i,"hero",{leaves:0,isWhole:!0})}var Us=bt(".all"),Os=bt("#find"),W1=bt("#found"),Dr=fr(".all details"),bd=Dr.length,Rd=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),X1=new Map(Dr.map(e=>[e,Rd(e.textContent)])),j1=fr(".area",Us),q1=bt(".none",Us),ra="decks",Ds={},eo=null,Qn=bt(".pane");function Fs(){let e=Rd(Os.value).split(/\s+/).filter(Boolean),t=0;for(let i of j1){let r=0;for(let a of fr("details",i)){let s=e.length?e.every(n=>X1.get(a).includes(n)):ra=="all"||i.dataset.area==ra;a.hidden=!s,s&&r++}i.hidden=!r,t+=r}W1.textContent=e.length?`${t} of ${bd}`:`${bd} features`,q1.hidden=t>0,fr(".areas a").forEach(i=>{!e.length&&i.dataset.area==ra?i.setAttribute("aria-current","true"):i.removeAttribute("aria-current")})}var Y1=()=>{let e=Dr.find(t=>!t.hidden);e&&!Dr.some(t=>t.open&&!t.hidden)&&(e.open=!0)};function fh(e){if(!Nr||!e)return;Ji.matches?bt(".open",e).before(Qn):Qn.parentElement!=bt(".shelf")&&bt(".shelf").append(Qn);let[t,i,r]=e.dataset.view.split(":"),a=Ds[t];if(!a){let s=document.createElement("canvas"),n={t:0,free:[0,1],isDay:!1},o=new Ve(0,5);Qn.append(s),a=Ds[t]={canvas:s,chapter:n,at:o},$n(s,t,n,l=>{n.t=o.step(l.dt)}),a.isNew=!0}t=="app"?(a.chapter.places=[i],a.at.jump(0)):t=="pads"?(a.chapter.choice=i,a.at.jump(0),a.chapter.show?.(i)):(a.at.goal=+i,(a.isNew||Math.abs(a.at.now-i)>2.2)&&a.at.jump(+i),r&&(a.chapter.choice=r,a.chapter.use?.(r))),a.isNew=!1;for(let s in Ds)Ds[s].canvas.hidden=Ds[s]!=a;eo=e,Nr.wake(5e3)}Dr.forEach(e=>e.addEventListener("toggle",()=>{e.open&&Us.classList.contains("near")&&fh(e)}));Os.addEventListener("input",()=>{Fs();let e=Dr.find(t=>!t.hidden);e&&Os.value.trim().length>1&&(e.open=!0)});function mh(e,t){let i=document.getElementById(e);if(!i)return!1;let r=i.closest(".area");return r?(Os.value="",ra=r.dataset.area,Fs(),i.tagName=="DETAILS"?(i.open=!0,(Ji.matches?i:bt(".find")).scrollIntoView({block:(Ji.matches,"start")}),!Ji.matches&&i.getBoundingClientRect().bottom>innerHeight-80&&i.scrollIntoView({block:"center"})):(Dr.forEach(a=>{a.open&&a.hidden&&(a.open=!1)}),Y1(),bt(".find").scrollIntoView()),!0):i.tagName=="DETAILS"?(i.open=!0,i.scrollIntoView({block:"center"}),!0):(e=="features"&&!t&&(ra=ra||"decks",Fs()),t||i.scrollIntoView(),!t)}document.addEventListener("click",e=>{let t=e.target.closest('a[href^="#"]');if(!t||e.metaKey||e.ctrlKey)return;let i=t.getAttribute("href").slice(1);if(t.dataset.area=="all"){e.preventDefault(),Os.value="",ra="all",Fs();return}if(mh(i)){e.preventDefault();try{history.replaceState(null,"","#"+i)}catch{}t.closest(".top, .skip, .step, .hero")&&document.getElementById(i)?.focus?.({preventScroll:!0})}});Fs();addEventListener("hashchange",()=>mh(location.hash.slice(1)));new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(Us.classList.add("near"),eo||fh(Dr.find(i=>i.open&&!i.hidden)))},{rootMargin:"60% 0px"}).observe(Us);Ji.addEventListener("change",()=>{eo&&fh(eo)});var Ui=bt(".bar"),uh=bt("canvas",Ui),J1=bt("ol",Ui),K1=bt("i",Ui),Z1=bt("b",Ui),Bs=fr("[data-name]").map(e=>{let t=document.createElement("li"),i=document.createElement("a");return i.href="#"+e.id,i.textContent=e.dataset.name,t.append(i),J1.append(t),{el:e,li:t}}),aa=1,zs=0,Ed=[.5,.62,1,.8,.95,.9,1,.7,.92,.6,.85,.55,.8,.72,.4,.5,.42,.34];function gh(){aa=Math.max(1,document.documentElement.scrollHeight-innerHeight),zs=innerWidth;let e=document.documentElement.scrollHeight;Bs.forEach((t,i)=>{let r=t.el.getBoundingClientRect().top+scrollY,a=i?qe((r-56)/aa):0,s=Bs[i+1],n=s?qe((s.el.getBoundingClientRect().top+scrollY-56)/aa):1;t.from=a,t.to=n,t.li.style.left=a*100+"%",t.li.style.width=Math.max(0,(n-a)*100)+"%",t.li.hidden=n<=a,t.li.firstChild.style.color=(n-a)*zs<46?"transparent":""}),Cd()}function Cd(){let e=Math.min(2,devicePixelRatio||1),t=zs,i=Ji.matches?34:36;uh.width=t*e,uh.height=i*e;let r=uh.getContext("2d");r.scale(e,e);let a=qe(scrollY/aa),s=i/2;for(let n=0;n<t;n+=3){let o=n/t,l=Math.max(0,Bs.findIndex(d=>o<d.to)),h=Ed[l%Ed.length]*(.4+.6*Qt(7,n*.31))*(.72+.28*Qt(3,n*1.7)),c=o<a?.34:1;for(let[d,u]of[["#165ce8",1],["#e08e24",.6],["#fff5e4",.28]]){r.globalAlpha=c,r.fillStyle=d;let p=Math.max(.6,h*u*s);r.fillRect(n,s-p,2.2,p*2)}}}var Ad=-1,ph=!1;function Is(){ph=!1;let e=qe(scrollY/aa);K1.style.transform=`translateX(${e*zs}px)`,Math.abs(e-Ad)*zs>1.5&&(Ad=e,Cd());let t=qe((scrollY+innerHeight*.3)/aa),i=Bs.findLast(r=>t>=r.from)||Bs[0];i!=Is.now&&(Is.now?.li.classList.remove("here"),i.li.classList.add("here"),Is.now=i,Z1.textContent=i.el.dataset.name)}var vh=()=>{ph||(ph=!0,requestAnimationFrame(Is))};addEventListener("scroll",vh,{passive:!0});addEventListener("resize",()=>{gh(),vh()});new ResizeObserver(()=>{gh(),vh()}).observe(document.body);{let e=null,t=!1,i=r=>scrollTo({top:qe(r.clientX/innerWidth)*aa,behavior:"instant"});Ui.addEventListener("pointerdown",r=>{r.button||(e=r.clientX,t=!1,Ui.setPointerCapture(r.pointerId))}),Ui.addEventListener("pointermove",r=>{e!=null&&(!t&&Math.abs(r.clientX-e)>4&&(t=!0),t&&i(r))}),Ui.addEventListener("pointerup",r=>{if(e!=null&&!t){let a=document.elementsFromPoint(r.clientX,r.clientY).find(s=>s.tagName=="A"&&Ui.contains(s));a&&!Ji.matches?document.getElementById(a.hash.slice(1)).scrollIntoView():i(r)}e=null}),Ui.addEventListener("pointercancel",()=>{e=null}),Ui.addEventListener("click",r=>{r.detail&&r.preventDefault()},!0)}gh();Is();location.hash&&mh(location.hash.slice(1),!0);
