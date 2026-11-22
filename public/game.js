(()=>{var nu="170";var dm=0,If=1,pm=2;var Qd=1,iu=2,Li=3,gi=0,bn=1,nn=2,mi=0,is=1,rs=2,Lf=3,Df=4,mm=5,Is=100,gm=101,xm=102,ym=103,vm=104,_m=200,Mm=201,bm=202,wm=203,Nc=204,Uc=205,Sm=206,Em=207,Tm=208,Am=209,Rm=210,Cm=211,Pm=212,Im=213,Lm=214,zc=0,Oc=1,Fc=2,vr=3,Bc=4,kc=5,Hc=6,Vc=7,ep=0,Dm=1,Nm=2,ss=0,su=1,ru=2,ou=3,Wo=4,Um=5,au=6,lu=7,Nf="attached",zm="detached",tp=300,_r=301,Mr=302,Gc=303,Wc=304,ml=306,$n=1e3,Ni=1001,Ro=1002,pn=1003,cu=1004;var ur=1005;var Mn=1006,Mo=1007;var pi=1008;var Oi=1009,np=1010,ip=1011,Co=1012,hu=1013,Ds=1014,ri=1015,ai=1016,uu=1017,fu=1018,br=1020,sp=35902,rp=1021,op=1022,qn=1023,ap=1024,lp=1025,gr=1026,wr=1027,du=1028,pu=1029,cp=1030,mu=1031;var gu=1033,Da=33776,Na=33777,Ua=33778,za=33779,Xc=35840,qc=35841,Yc=35842,$c=35843,Kc=36196,Zc=37492,Jc=37496,jc=37808,Qc=37809,eh=37810,th=37811,nh=37812,ih=37813,sh=37814,rh=37815,oh=37816,ah=37817,lh=37818,ch=37819,hh=37820,uh=37821,Oa=36492,fh=36494,dh=36495,hp=36283,ph=36284,mh=36285,gh=36286,Om=2200,Fm=2201,Bm=2202,Sr=2300,Er=2301,jl=2302,fr=2400,dr=2401,Fa=2402,xu=2500,km=2501,up=0,gl=1,Xo=2,Hm=3200,yu=3201;var fp=0,Vm=1,es="",Zt="srgb",wn="srgb-linear",xl="linear",At="srgb";var qs=7680;var Uf=519,Gm=512,Wm=513,Xm=514,dp=515,qm=516,Ym=517,$m=518,Km=519,xh=35044;var zf="300 es",Ui=2e3,Ba=2001,Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Of=1234567,bo=Math.PI/180,Tr=180/Math.PI;function Yn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[s&255]+vn[s>>8&255]+vn[s>>16&255]+vn[s>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function cn(s,e,t){return Math.max(e,Math.min(t,s))}function vu(s,e){return(s%e+e)%e}function Zm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Jm(s,e,t){return s!==e?(t-s)/(e-s):0}function wo(s,e,t){return(1-t)*s+t*e}function jm(s,e,t,n){return wo(s,e,1-Math.exp(-t*n))}function Qm(s,e=1){return e-Math.abs(vu(s,e*2)-e)}function e0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function t0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function n0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function i0(s,e){return s+Math.random()*(e-s)}function s0(s){return s*(.5-Math.random())}function r0(s){s!==void 0&&(Of=s);let e=Of+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function o0(s){return s*bo}function a0(s){return s*Tr}function l0(s){return(s&s-1)===0&&s!==0}function c0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function h0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function u0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*x,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*x,a*c);break;case"ZYZ":s.set(l*x,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function si(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var pp={DEG2RAD:bo,RAD2DEG:Tr,generateUUID:Yn,clamp:cn,euclideanModulo:vu,mapLinear:Zm,inverseLerp:Jm,lerp:wo,damp:jm,pingpong:Qm,smoothstep:e0,smootherstep:t0,randInt:n0,randFloat:i0,randFloatSpread:s0,seededRandom:r0,degToRad:o0,radToDeg:a0,isPowerOfTwo:l0,ceilPowerOfTwo:c0,floorPowerOfTwo:h0,setQuaternionFromProperEuler:u0,normalize:Rt,denormalize:si},ie=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],x=n[8],y=i[0],g=i[3],m=i[6],_=i[1],M=i[4],v=i[7],U=i[2],C=i[5],L=i[8];return r[0]=o*y+a*_+l*U,r[3]=o*g+a*M+l*C,r[6]=o*m+a*v+l*L,r[1]=c*y+h*_+u*U,r[4]=c*g+h*M+u*C,r[7]=c*m+h*v+u*L,r[2]=f*y+d*_+x*U,r[5]=f*g+d*M+x*C,r[8]=f*m+d*v+x*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,x=t*u+n*f+i*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=u*y,e[1]=(i*c-h*n)*y,e[2]=(a*n-i*o)*y,e[3]=f*y,e[4]=(h*t-i*l)*y,e[5]=(i*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ql.makeScale(e,t)),this}rotate(e){return this.premultiply(Ql.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ql=new at;function mp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Po(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function f0(){let s=Po("canvas");return s.style.display="block",s}var Ff={};function vo(s){s in Ff||(Ff[s]=!0,console.warn(s))}function d0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function p0(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function m0(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ft={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===At&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===At&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?xl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Bf=[.64,.33,.3,.6,.15,.06],kf=[.2126,.7152,.0722],Hf=[.3127,.329],Vf=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft.define({[wn]:{primaries:Bf,whitePoint:Hf,transfer:xl,toXYZ:Vf,fromXYZ:Gf,luminanceCoefficients:kf,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:Bf,whitePoint:Hf,transfer:At,toXYZ:Vf,fromXYZ:Gf,luminanceCoefficients:kf,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}});var Ys,yh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ys===void 0&&(Ys=Po("canvas")),Ys.width=e.width,Ys.height=e.height;let n=Ys.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ys}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},g0=0,ka=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ec(i[o].image)):r.push(ec(i[o]))}else r=ec(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ec(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var x0=0,mn=class s extends Fi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ni,i=Ni,r=Mn,o=pi,a=qn,l=Oi,c=s.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Yn(),this.name="",this.source=new ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case Ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case Ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=tp;mn.DEFAULT_ANISOTROPY=1;var wt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],x=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(x+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(d+1)/2,U=(m+1)/2,C=(h+f)/4,L=(u+y)/4,I=(x+g)/4;return M>v&&M>U?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=C/n,r=L/n):v>U?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=C/i,r=I/i):U<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(U),n=L/r,i=I/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-x)*(g-x)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-x)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vh=class extends Fi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new mn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ka(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends vh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ha=class extends mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _h=class extends mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],x=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=x,e[t+3]=y;return}if(u!==y||l!==f||c!==d||h!==x){let g=1-a,m=l*f+c*d+h*x+u*y,_=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let U=Math.sqrt(M),C=Math.atan2(U,m*_);g=Math.sin(g*C)/U,a=Math.sin(a*C)/U}let v=a*_;if(l=l*g+f*v,c=c*g+d*v,h=h*g+x*v,u=u*g+y*v,g===1-a){let U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*d-c*f,e[t+1]=l*x+h*f+c*u-a*d,e[t+2]=c*x+h*d+a*f-l*u,e[t+3]=h*x-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"YZX":this._x=f*h*u+c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u-f*d*x;break;case"XZY":this._x=f*h*u-c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tc.copy(this).projectOnVector(e),this.sub(tc)}reflect(e){return this.sub(tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tc=new T,Wf=new zt,Dn=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),ta.subVectors(this.max,ao),$s.subVectors(e.a,ao),Ks.subVectors(e.b,ao),Zs.subVectors(e.c,ao),$i.subVectors(Ks,$s),Ki.subVectors(Zs,Ks),Ss.subVectors($s,Zs);let t=[0,-$i.z,$i.y,0,-Ki.z,Ki.y,0,-Ss.z,Ss.y,$i.z,0,-$i.x,Ki.z,0,-Ki.x,Ss.z,0,-Ss.x,-$i.y,$i.x,0,-Ki.y,Ki.x,0,-Ss.y,Ss.x,0];return!nc(t,$s,Ks,Zs,ta)||(t=[1,0,0,0,1,0,0,0,1],!nc(t,$s,Ks,Zs,ta))?!1:(na.crossVectors($i,Ki),t=[na.x,na.y,na.z],nc(t,$s,Ks,Zs,ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ti=[new T,new T,new T,new T,new T,new T,new T,new T],ti=new T,ea=new Dn,$s=new T,Ks=new T,Zs=new T,$i=new T,Ki=new T,Ss=new T,ao=new T,ta=new T,na=new T,Es=new T;function nc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Es.fromArray(s,r);let a=i.x*Math.abs(Es.x)+i.y*Math.abs(Es.y)+i.z*Math.abs(Es.z),l=e.dot(Es),c=t.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var y0=new Dn,lo=new T,ic=new T,Bn=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):y0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(lo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(ic)),this.expandByPoint(lo.copy(e.center).sub(ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new T,sc=new T,ia=new T,Zi=new T,rc=new T,sa=new T,oc=new T,Ar=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){sc.copy(e).add(t).multiplyScalar(.5),ia.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(sc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ia),a=Zi.dot(this.direction),l=-Zi.dot(ia),c=Zi.lengthSq(),h=Math.abs(1-o*o),u,f,d,x;if(h>0)if(u=o*l-a,f=o*a-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(sc).addScaledVector(ia,f),d}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),i=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,i,r){rc.subVectors(t,e),sa.subVectors(n,e),oc.crossVectors(rc,sa);let o=this.direction.dot(oc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,e);let l=a*this.direction.dot(sa.crossVectors(Zi,sa));if(l<0)return null;let c=a*this.direction.dot(rc.cross(Zi));if(c<0||l+c>o)return null;let h=-a*Zi.dot(oc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,x,y,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,x,y,g)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,x,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=x,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),o=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,x=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+x*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,x=c*h,y=c*u;t[0]=f+y*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-x,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,x=c*h,y=c*u;t[0]=f-y*a,t[4]=-o*u,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,x=a*h,y=a*u;t[0]=l*h,t[4]=x*c-d,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,x=a*l,y=a*c;t[0]=l*h,t[4]=y-f*u,t[8]=x*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+x,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*l,d=o*c,x=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-x,t[2]=x*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(v0,e,_0)}lookAt(e,t,n){let i=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Ji.crossVectors(n,On),Ji.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Ji.crossVectors(n,On)),Ji.normalize(),ra.crossVectors(On,Ji),i[0]=Ji.x,i[4]=ra.x,i[8]=On.x,i[1]=Ji.y,i[5]=ra.y,i[9]=On.y,i[2]=Ji.z,i[6]=ra.z,i[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],x=n[2],y=n[6],g=n[10],m=n[14],_=n[3],M=n[7],v=n[11],U=n[15],C=i[0],L=i[4],I=i[8],E=i[12],b=i[1],z=i[5],X=i[9],W=i[13],Y=i[2],te=i[6],q=i[10],he=i[14],$=i[3],fe=i[7],Me=i[11],ye=i[15];return r[0]=o*C+a*b+l*Y+c*$,r[4]=o*L+a*z+l*te+c*fe,r[8]=o*I+a*X+l*q+c*Me,r[12]=o*E+a*W+l*he+c*ye,r[1]=h*C+u*b+f*Y+d*$,r[5]=h*L+u*z+f*te+d*fe,r[9]=h*I+u*X+f*q+d*Me,r[13]=h*E+u*W+f*he+d*ye,r[2]=x*C+y*b+g*Y+m*$,r[6]=x*L+y*z+g*te+m*fe,r[10]=x*I+y*X+g*q+m*Me,r[14]=x*E+y*W+g*he+m*ye,r[3]=_*C+M*b+v*Y+U*$,r[7]=_*L+M*z+v*te+U*fe,r[11]=_*I+M*X+v*q+U*Me,r[15]=_*E+M*W+v*he+U*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],x=e[3],y=e[7],g=e[11],m=e[15];return x*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+y*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],x=e[12],y=e[13],g=e[14],m=e[15],_=u*g*c-y*f*c+y*l*d-a*g*d-u*l*m+a*f*m,M=x*f*c-h*g*c-x*l*d+o*g*d+h*l*m-o*f*m,v=h*y*c-x*u*c+x*a*d-o*y*d-h*a*m+o*u*m,U=x*u*l-h*y*l-x*a*f+o*y*f+h*a*g-o*u*g,C=t*_+n*M+i*v+r*U;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return e[0]=_*L,e[1]=(y*f*r-u*g*r-y*i*d+n*g*d+u*i*m-n*f*m)*L,e[2]=(a*g*r-y*l*r+y*i*c-n*g*c-a*i*m+n*l*m)*L,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*L,e[4]=M*L,e[5]=(h*g*r-x*f*r+x*i*d-t*g*d-h*i*m+t*f*m)*L,e[6]=(x*l*r-o*g*r-x*i*c+t*g*c+o*i*m-t*l*m)*L,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*d+t*l*d)*L,e[8]=v*L,e[9]=(x*u*r-h*y*r-x*n*d+t*y*d+h*n*m-t*u*m)*L,e[10]=(o*y*r-x*a*r+x*n*c-t*y*c-o*n*m+t*a*m)*L,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*L,e[12]=U*L,e[13]=(h*y*i-x*u*i+x*n*f-t*y*f-h*n*g+t*u*g)*L,e[14]=(x*a*i-o*y*i-x*n*l+t*y*l+o*n*g-t*a*g)*L,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*L,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,x=r*u,y=o*h,g=o*u,m=a*u,_=l*c,M=l*h,v=l*u,U=n.x,C=n.y,L=n.z;return i[0]=(1-(y+m))*U,i[1]=(d+v)*U,i[2]=(x-M)*U,i[3]=0,i[4]=(d-v)*C,i[5]=(1-(f+m))*C,i[6]=(g+_)*C,i[7]=0,i[8]=(x+M)*L,i[9]=(g-_)*L,i[10]=(1-(f+y))*L,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Js.set(i[0],i[1],i[2]).length(),o=Js.set(i[4],i[5],i[6]).length(),a=Js.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ni.copy(this);let c=1/r,h=1/o,u=1/a;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ui){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),d,x;if(a===Ui)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ba)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ui){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*c,d=(n+i)*h,x,y;if(a===Ui)x=(o+r)*u,y=-2*u;else if(a===Ba)x=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Js=new T,ni=new Qe,v0=new T(0,0,0),_0=new T(1,1,1),Ji=new T,ra=new T,On=new T,Xf=new Qe,qf=new zt,xi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(cn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qf.setFromEuler(this),this.setFromQuaternion(qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},M0=0,Yf=new T,js=new zt,Ri=new Qe,oa=new T,co=new T,b0=new T,w0=new zt,$f=new T(1,0,0),Kf=new T(0,1,0),Zf=new T(0,0,1),Jf={type:"added"},S0={type:"removed"},Qs={type:"childadded",child:null},ac={type:"childremoved",child:null},Xt=class s extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new T,t=new xi,n=new zt,i=new T(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qe},normalMatrix:{value:new at}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis($f,e)}rotateY(e){return this.rotateOnAxis(Kf,e)}rotateZ(e){return this.rotateOnAxis(Zf,e)}translateOnAxis(e,t){return Yf.copy(e).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($f,e)}translateY(e){return this.translateOnAxis(Kf,e)}translateZ(e){return this.translateOnAxis(Zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(co,oa,this.up):Ri.lookAt(oa,co,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),js.setFromRotationMatrix(Ri),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jf),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S0),ac.child=e,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jf),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,b0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,w0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Xt.DEFAULT_UP=new T(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new T,Ci=new T,lc=new T,Pi=new T,er=new T,tr=new T,jf=new T,cc=new T,hc=new T,uc=new T,fc=new wt,dc=new wt,pc=new wt,ts=class s{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ii.subVectors(e,t),i.cross(ii);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ii.subVectors(i,t),Ci.subVectors(n,t),lc.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Ci),l=ii.dot(lc),c=Ci.dot(Ci),h=Ci.dot(lc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return fc.setScalar(0),dc.setScalar(0),pc.setScalar(0),fc.fromBufferAttribute(e,t),dc.fromBufferAttribute(e,n),pc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(fc,r.x),o.addScaledVector(dc,r.y),o.addScaledVector(pc,r.z),o}static isFrontFacing(e,t,n,i){return ii.subVectors(n,t),Ci.subVectors(e,t),ii.cross(Ci).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ii.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;er.subVectors(i,n),tr.subVectors(r,n),cc.subVectors(e,n);let l=er.dot(cc),c=tr.dot(cc);if(l<=0&&c<=0)return t.copy(n);hc.subVectors(e,i);let h=er.dot(hc),u=tr.dot(hc);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(er,o);uc.subVectors(e,r);let d=er.dot(uc),x=tr.dot(uc);if(x>=0&&d<=x)return t.copy(r);let y=d*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(tr,a);let g=h*x-d*u;if(g<=0&&u-h>=0&&d-x>=0)return jf.subVectors(r,i),a=(u-h)/(u-h+(d-x)),t.copy(i).addScaledVector(jf,a);let m=1/(g+y+f);return o=y*m,a=f*m,t.copy(n).addScaledVector(er,o).addScaledVector(tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},aa={h:0,s:0,l:0};function mc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=vu(e,1),t=cn(t,0,1),n=cn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=mc(o,r,e+1/3),this.g=mc(o,r,e),this.b=mc(o,r,e-1/3)}return ft.toWorkingColorSpace(this,i),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=gp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return ft.fromWorkingColorSpace(_n.copy(this),e),Math.round(cn(_n.r*255,0,255))*65536+Math.round(cn(_n.g*255,0,255))*256+Math.round(cn(_n.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(_n.copy(this),t);let n=_n.r,i=_n.g,r=_n.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Zt){ft.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,i=_n.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(aa);let n=wo(ji.h,aa.h,t),i=wo(ji.s,aa.s,t),r=wo(ji.l,aa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ue;ue.NAMES=gp;var E0=0,Nn=class extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Yn(),this.name="",this.blending=is,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Uc,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nc&&(n.blendSrc=this.blendSrc),this.blendDst!==Uc&&(n.blendDst=this.blendDst),this.blendEquation!==Is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xt=class extends Nn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=ep,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tn=new T,la=new ie,Jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)la.fromBufferAttribute(this,t),la.applyMatrix3(e),this.setXY(t,la.x,la.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xh&&(e.usage=this.usage),e}};var Ga=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wa=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},T0=0,Xn=new Qe,gc=new Xt,nr=new T,Fn=new Dn,ho=new Dn,dn=new T,Mt=class s extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mp(e)?Wa:Ga)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ho.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Fn.min,ho.min),Fn.expandByPoint(dn),dn.addVectors(Fn.max,ho.max),Fn.expandByPoint(dn)):(Fn.expandByPoint(ho.min),Fn.expandByPoint(ho.max))}Fn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(e,c),dn.add(nr)),i=Math.max(i,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new T,l[I]=new T;let c=new T,h=new T,u=new T,f=new ie,d=new ie,x=new ie,y=new T,g=new T;function m(I,E,b){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,E),x.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),x.sub(f);let z=1/(d.x*x.y-x.x*d.y);isFinite(z)&&(y.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(z),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(z),a[I].add(y),a[E].add(y),a[b].add(y),l[I].add(g),l[E].add(g),l[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,E=_.length;I<E;++I){let b=_[I],z=b.start,X=b.count;for(let W=z,Y=z+X;W<Y;W+=3)m(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let M=new T,v=new T,U=new T,C=new T;function L(I){U.fromBufferAttribute(i,I),C.copy(U);let E=a[I];M.copy(E),M.sub(U.multiplyScalar(U.dot(E))).normalize(),v.crossVectors(C,E);let z=v.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,z)}for(let I=0,E=_.length;I<E;++I){let b=_[I],z=b.start,X=b.count;for(let W=z,Y=z+X;W<Y;W+=3)L(e.getX(W+0)),L(e.getX(W+1)),L(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new T,r=new T,o=new T,a=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let f=0,d=e.count;f<d;f+=3){let x=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,x=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let m=0;m<h;m++)f[x++]=c[d++]}return new Jt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qf=new Qe,Ts=new Ar,ca=new Bn,ed=new T,ha=new T,ua=new T,fa=new T,xc=new T,da=new T,td=new T,pa=new T,ge=class extends Xt{constructor(e=new Mt,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(xc.fromBufferAttribute(u,e),o?da.addScaledVector(xc,h):da.addScaledVector(xc.sub(t),h))}t.add(da)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(ca.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(ca,ed)===null||Ts.origin.distanceToSquared(ed)>(e.far-e.near)**2))&&(Qf.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(Qf),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let g=f[x],m=o[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,U=M;v<U;v+=3){let C=a.getX(v),L=a.getX(v+1),I=a.getX(v+2);i=ma(this,m,e,n,c,h,u,C,L,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let x=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=x,m=y;g<m;g+=3){let _=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);i=ma(this,o,e,n,c,h,u,_,M,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let g=f[x],m=o[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,U=M;v<U;v+=3){let C=v,L=v+1,I=v+2;i=ma(this,m,e,n,c,h,u,C,L,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let x=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=x,m=y;g<m;g+=3){let _=g,M=g+1,v=g+2;i=ma(this,o,e,n,c,h,u,_,M,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function A0(s,e,t,n,i,r,o,a){let l;if(e.side===bn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===gi,a),l===null)return null;pa.copy(a),pa.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(pa);return c<t.near||c>t.far?null:{distance:c,point:pa.clone(),object:s}}function ma(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,ha),s.getVertexPosition(l,ua),s.getVertexPosition(c,fa);let h=A0(s,e,t,n,ha,ua,fa,td);if(h){let u=new T;ts.getBarycoord(td,ha,ua,fa,u),i&&(h.uv=ts.getInterpolatedAttribute(i,a,l,c,u,new ie)),r&&(h.uv1=ts.getInterpolatedAttribute(r,a,l,c,u,new ie)),o&&(h.normal=ts.getInterpolatedAttribute(o,a,l,c,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new T,materialIndex:0};ts.getNormal(ha,ua,fa,f.normal),h.face=f,h.barycoord=u}return h}var Ue=class s extends Mt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function x(y,g,m,_,M,v,U,C,L,I,E){let b=v/L,z=U/I,X=v/2,W=U/2,Y=C/2,te=L+1,q=I+1,he=0,$=0,fe=new T;for(let Me=0;Me<q;Me++){let ye=Me*z-W;for(let Ke=0;Ke<te;Ke++){let ht=Ke*b-X;fe[y]=ht*_,fe[g]=ye*M,fe[m]=Y,c.push(fe.x,fe.y,fe.z),fe[y]=0,fe[g]=0,fe[m]=C>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(Ke/L),u.push(1-Me/I),he+=1}}for(let Me=0;Me<I;Me++)for(let ye=0;ye<L;ye++){let Ke=f+ye+te*Me,ht=f+ye+te*(Me+1),ee=f+(ye+1)+te*(Me+1),xe=f+(ye+1)+te*Me;l.push(Ke,ht,xe),l.push(ht,ee,xe),$+=6}a.addGroup(d,$,E),d+=$,f+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Rr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Cn(s){let e={};for(let t=0;t<s.length;t++){let n=Rr(s[t]);for(let i in n)e[i]=n[i]}return e}function R0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function xp(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Mi={clone:Rr,merge:Cn},C0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends Nn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=R0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xa=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new T,nd=new ie,id=new ie,hn=class extends Xa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,nd,id),t.subVectors(id,nd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ir=-90,sr=1,Mh=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new hn(ir,sr,e,t);i.layers=this.layers,this.add(i);let r=new hn(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new hn(ir,sr,e,t);o.layers=this.layers,this.add(o);let a=new hn(ir,sr,e,t);a.layers=this.layers,this.add(a);let l=new hn(ir,sr,e,t);l.layers=this.layers,this.add(l);let c=new hn(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},qa=class extends mn{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:_r,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bh=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new qa(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ue(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:mi});r.uniforms.tEquirect.value=t;let o=new ge(i,r),a=t.minFilter;return t.minFilter===pi&&(t.minFilter=Mn),new Mh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},yc=new T,I0=new T,L0=new at,Di=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=yc.subVectors(n,t).cross(I0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(yc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||L0.getNormalMatrix(e),i=this.coplanarPoint(yc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new Bn,ga=new T,Io=class{constructor(e=new Di,t=new Di,n=new Di,i=new Di,r=new Di,o=new Di){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ui){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],x=i[9],y=i[10],g=i[11],m=i[12],_=i[13],M=i[14],v=i[15];if(n[0].setComponents(l-r,f-c,g-d,v-m).normalize(),n[1].setComponents(l+r,f+c,g+d,v+m).normalize(),n[2].setComponents(l+o,f+h,g+x,v+_).normalize(),n[3].setComponents(l-o,f-h,g-x,v-_).normalize(),n[4].setComponents(l-a,f-u,g-y,v-M).normalize(),t===Ui)n[5].setComponents(l+a,f+u,g+y,v+M).normalize();else if(t===Ba)n[5].setComponents(a,u,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){return As.center.set(0,0,0),As.radius=.7071067811865476,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ga.x=i.normal.x>0?e.max.x:e.min.x,ga.y=i.normal.y>0?e.max.y:e.min.y,ga.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function D0(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){let x=u[f],y=u[d];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){let y=u[d];s.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var xn=class s extends Mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],x=[],y=[],g=[];for(let m=0;m<h;m++){let _=m*f-o;for(let M=0;M<c;M++){let v=M*u-r;x.push(v,-_,0),y.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let M=_+c*m,v=_+c*(m+1),U=_+1+c*(m+1),C=_+1+c*m;d.push(M,v,C),d.push(v,U,C)}this.setIndex(d),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},N0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U0=`#ifdef USE_ALPHAHASH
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
#endif`,z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k0=`#ifdef USE_AOMAP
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
#endif`,H0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y0=`#ifdef USE_IRIDESCENCE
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
#endif`,$0=`#ifdef USE_BUMPMAP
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ig=`#define PI 3.141592653589793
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
} // validated`,sg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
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
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Lg=`struct PhysicalMaterial {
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
}`,Dg=`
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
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
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yx=`float getShadowMask() {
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
}`,vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,Mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,kx=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,$x=`uniform vec3 diffuse;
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
}`,Kx=`#define LAMBERT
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,Qx=`#define NORMAL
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
}`,ey=`#define NORMAL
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
}`,ty=`#define PHONG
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
}`,ny=`#define PHONG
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
}`,iy=`#define STANDARD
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
}`,sy=`#define STANDARD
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
}`,ry=`#define TOON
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
}`,oy=`#define TOON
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
}`,ay=`uniform float size;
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,hy=`uniform vec3 color;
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
}`,uy=`uniform float rotation;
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
}`,fy=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:N0,alphahash_pars_fragment:U0,alphamap_fragment:z0,alphamap_pars_fragment:O0,alphatest_fragment:F0,alphatest_pars_fragment:B0,aomap_fragment:k0,aomap_pars_fragment:H0,batching_pars_vertex:V0,batching_vertex:G0,begin_vertex:W0,beginnormal_vertex:X0,bsdfs:q0,iridescence_fragment:Y0,bumpmap_pars_fragment:$0,clipping_planes_fragment:K0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:j0,color_fragment:Q0,color_pars_fragment:eg,color_pars_vertex:tg,color_vertex:ng,common:ig,cube_uv_reflection_fragment:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:og,displacementmap_vertex:ag,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:fg,envmap_common_pars_fragment:dg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Tg,envmap_vertex:gg,fog_vertex:xg,fog_pars_vertex:yg,fog_fragment:vg,fog_pars_fragment:_g,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:bg,lights_lambert_fragment:wg,lights_lambert_pars_fragment:Sg,lights_pars_begin:Eg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:Ng,lights_fragment_end:Ug,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Bg,map_fragment:kg,map_pars_fragment:Hg,map_particle_fragment:Vg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:qg,morphcolor_vertex:Yg,morphnormal_vertex:$g,morphtarget_pars_vertex:Kg,morphtarget_vertex:Zg,normal_fragment_begin:Jg,normal_fragment_maps:jg,normal_pars_fragment:Qg,normal_pars_vertex:ex,normal_vertex:tx,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:rx,iridescence_pars_fragment:ox,opaque_fragment:ax,packing:lx,premultiplied_alpha_fragment:cx,project_vertex:hx,dithering_fragment:ux,dithering_pars_fragment:fx,roughnessmap_fragment:dx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:xx,shadowmask_pars_fragment:yx,skinbase_vertex:vx,skinning_pars_vertex:_x,skinning_vertex:Mx,skinnormal_vertex:bx,specularmap_fragment:wx,specularmap_pars_fragment:Sx,tonemapping_fragment:Ex,tonemapping_pars_fragment:Tx,transmission_fragment:Ax,transmission_pars_fragment:Rx,uv_pars_fragment:Cx,uv_pars_vertex:Px,uv_vertex:Ix,worldpos_vertex:Lx,background_vert:Dx,background_frag:Nx,backgroundCube_vert:Ux,backgroundCube_frag:zx,cube_vert:Ox,cube_frag:Fx,depth_vert:Bx,depth_frag:kx,distanceRGBA_vert:Hx,distanceRGBA_frag:Vx,equirect_vert:Gx,equirect_frag:Wx,linedashed_vert:Xx,linedashed_frag:qx,meshbasic_vert:Yx,meshbasic_frag:$x,meshlambert_vert:Kx,meshlambert_frag:Zx,meshmatcap_vert:Jx,meshmatcap_frag:jx,meshnormal_vert:Qx,meshnormal_frag:ey,meshphong_vert:ty,meshphong_frag:ny,meshphysical_vert:iy,meshphysical_frag:sy,meshtoon_vert:ry,meshtoon_frag:oy,points_vert:ay,points_frag:ly,shadow_vert:cy,shadow_frag:hy,sprite_vert:uy,sprite_frag:fy},Re={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},di={basic:{uniforms:Cn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Cn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ue(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Cn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Cn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Cn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ue(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Cn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Cn([Re.points,Re.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Cn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Cn([Re.common,Re.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Cn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Cn([Re.sprite,Re.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:Cn([Re.common,Re.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:Cn([Re.lights,Re.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};di.physical={uniforms:Cn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var xa={r:0,b:0,g:0},Rs=new xi,dy=new Qe;function py(s,e,t,n,i,r,o){let a=new ue(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function x(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?t:e).get(M)),M}function y(_){let M=!1,v=x(_);v===null?m(a,l):v&&v.isColor&&(m(v,1),M=!0);let U=s.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,M){let v=x(M);v&&(v.isCubeTexture||v.mapping===ml)?(h===void 0&&(h=new ge(new Ue(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:Rr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Rs.copy(M.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dy.makeRotationFromEuler(Rs)),h.material.toneMapped=ft.getTransfer(v.colorSpace)!==At,(u!==v||f!==v.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ge(new xn(2,2),new Vt({name:"BackgroundMaterial",uniforms:Rr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ft.getTransfer(v.colorSpace)!==At,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,M){_.getRGB(xa,xp(s)),n.buffers.color.setClear(xa.r,xa.g,xa.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:y,addToRenderList:g}}function my(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(b,z,X,W,Y){let te=!1,q=u(W,X,z);r!==q&&(r=q,c(r.object)),te=d(b,W,X,Y),te&&x(b,W,X,Y),Y!==null&&e.update(Y,s.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,v(b,z,X,W),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,z,X){let W=X.wireframe===!0,Y=n[b.id];Y===void 0&&(Y={},n[b.id]=Y);let te=Y[z.id];te===void 0&&(te={},Y[z.id]=te);let q=te[W];return q===void 0&&(q=f(l()),te[W]=q),q}function f(b){let z=[],X=[],W=[];for(let Y=0;Y<t;Y++)z[Y]=0,X[Y]=0,W[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:X,attributeDivisors:W,object:b,attributes:{},index:null}}function d(b,z,X,W){let Y=r.attributes,te=z.attributes,q=0,he=X.getAttributes();for(let $ in he)if(he[$].location>=0){let Me=Y[$],ye=te[$];if(ye===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor)),Me===void 0||Me.attribute!==ye||ye&&Me.data!==ye.data)return!0;q++}return r.attributesNum!==q||r.index!==W}function x(b,z,X,W){let Y={},te=z.attributes,q=0,he=X.getAttributes();for(let $ in he)if(he[$].location>=0){let Me=te[$];Me===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(Me=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(Me=b.instanceColor));let ye={};ye.attribute=Me,Me&&Me.data&&(ye.data=Me.data),Y[$]=ye,q++}r.attributes=Y,r.attributesNum=q,r.index=W}function y(){let b=r.newAttributes;for(let z=0,X=b.length;z<X;z++)b[z]=0}function g(b){m(b,0)}function m(b,z){let X=r.newAttributes,W=r.enabledAttributes,Y=r.attributeDivisors;X[b]=1,W[b]===0&&(s.enableVertexAttribArray(b),W[b]=1),Y[b]!==z&&(s.vertexAttribDivisor(b,z),Y[b]=z)}function _(){let b=r.newAttributes,z=r.enabledAttributes;for(let X=0,W=z.length;X<W;X++)z[X]!==b[X]&&(s.disableVertexAttribArray(X),z[X]=0)}function M(b,z,X,W,Y,te,q){q===!0?s.vertexAttribIPointer(b,z,X,Y,te):s.vertexAttribPointer(b,z,X,W,Y,te)}function v(b,z,X,W){y();let Y=W.attributes,te=X.getAttributes(),q=z.defaultAttributeValues;for(let he in te){let $=te[he];if($.location>=0){let fe=Y[he];if(fe===void 0&&(he==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),he==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor)),fe!==void 0){let Me=fe.normalized,ye=fe.itemSize,Ke=e.get(fe);if(Ke===void 0)continue;let ht=Ke.buffer,ee=Ke.type,xe=Ke.bytesPerElement,Ne=ee===s.INT||ee===s.UNSIGNED_INT||fe.gpuType===hu;if(fe.isInterleavedBufferAttribute){let _e=fe.data,ke=_e.stride,et=fe.offset;if(_e.isInstancedInterleavedBuffer){for(let qe=0;qe<$.locationSize;qe++)m($.location+qe,_e.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let qe=0;qe<$.locationSize;qe++)g($.location+qe);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let qe=0;qe<$.locationSize;qe++)M($.location+qe,ye/$.locationSize,ee,Me,ke*xe,(et+ye/$.locationSize*qe)*xe,Ne)}else{if(fe.isInstancedBufferAttribute){for(let _e=0;_e<$.locationSize;_e++)m($.location+_e,fe.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let _e=0;_e<$.locationSize;_e++)g($.location+_e);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let _e=0;_e<$.locationSize;_e++)M($.location+_e,ye/$.locationSize,ee,Me,ye*xe,ye/$.locationSize*_e*xe,Ne)}}else if(q!==void 0){let Me=q[he];if(Me!==void 0)switch(Me.length){case 2:s.vertexAttrib2fv($.location,Me);break;case 3:s.vertexAttrib3fv($.location,Me);break;case 4:s.vertexAttrib4fv($.location,Me);break;default:s.vertexAttrib1fv($.location,Me)}}}}_()}function U(){I();for(let b in n){let z=n[b];for(let X in z){let W=z[X];for(let Y in W)h(W[Y].object),delete W[Y];delete z[X]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;let z=n[b.id];for(let X in z){let W=z[X];for(let Y in W)h(W[Y].object),delete W[Y];delete z[X]}delete n[b.id]}function L(b){for(let z in n){let X=n[z];if(X[b.id]===void 0)continue;let W=X[b.id];for(let Y in W)h(W[Y].object),delete W[Y];delete X[b.id]}}function I(){E(),o=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function gy(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],h[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let x=0;for(let y=0;y<u;y++)x+=h[y]*f[y];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function xy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(L){return!(L!==qn&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let I=L===ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Oi&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==ri&&!I)}function l(L){if(L==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),U=x>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:U,maxSamples:C}}function yy(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Di,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let x=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||x===null||x.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,M=_*4,v=m.clippingState||null;l.value=v,v=h(x,f,M,d);for(let U=0;U!==M;++U)v[U]=t[U];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,x){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let m=d+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=d;M!==y;++M,v+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function vy(s){let e=new WeakMap;function t(o,a){return a===Gc?o.mapping=_r:a===Wc&&(o.mapping=Mr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gc||a===Wc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new bh(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var os=class extends Xa{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pr=4,sd=[.125,.215,.35,.446,.526,.582],Ls=20,vc=new os,rd=new ue,_c=null,Mc=0,bc=0,wc=!1,Ps=(1+Math.sqrt(5))/2,rr=1/Ps,od=[new T(-Ps,rr,0),new T(Ps,rr,0),new T(-rr,0,Ps),new T(rr,0,Ps),new T(0,Ps,-rr),new T(0,Ps,rr),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],Cr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){_c=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_c,Mc,bc),this._renderer.xr.enabled=wc,e.scissorTest=!1,ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===Mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_c=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:ai,format:qn,colorSpace:wn,depthBuffer:!1},i=ad(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ad(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_y(r)),this._blurMaterial=My(r,e,t)}return i}_compileMaterial(e){let t=new ge(this._lodPlanes[0],e);this._renderer.compile(t,vc)}_sceneToCubeUV(e,t,n,i){let a=new hn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(rd),h.toneMapping=ss,h.autoClear=!1;let d=new xt({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),x=new ge(new Ue,d),y=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,y=!0):(d.color.copy(rd),y=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):_===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let M=this._cubeSize;ya(i,_*M,m>2?M:0,M,M),h.setRenderTarget(i),y&&h.render(x,a),h.render(e,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===_r||e.mapping===Mr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ld());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ya(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,vc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=od[(i-r-1)%od.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ge(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ls-1),y=r/x,g=isFinite(r)?1+Math.floor(h*y):Ls;g>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ls}`);let m=[],_=0;for(let L=0;L<Ls;++L){let I=L/y,E=Math.exp(-I*I/2);m.push(E),L===0?_+=E:L<g&&(_+=2*E)}for(let L=0;L<m.length;L++)m[L]=m[L]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=x,f.mipInt.value=M-n;let v=this._sizeLods[i],U=3*v*(i>M-pr?i-M+pr:0),C=4*(this._cubeSize-v);ya(t,U,C,3*v,2*v),l.setRenderTarget(t),l.render(u,vc)}};function _y(s){let e=[],t=[],n=[],i=s,r=s-pr+1+sd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-pr?l=sd[o-s+pr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,y=3,g=2,m=1,_=new Float32Array(y*x*d),M=new Float32Array(g*x*d),v=new Float32Array(m*x*d);for(let C=0;C<d;C++){let L=C%3*2/3-1,I=C>2?0:-1,E=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];_.set(E,y*x*C),M.set(f,g*x*C);let b=[C,C,C,C,C,C];v.set(b,m*x*C)}let U=new Mt;U.setAttribute("position",new Jt(_,y)),U.setAttribute("uv",new Jt(M,g)),U.setAttribute("faceIndex",new Jt(v,m)),e.push(U),i>pr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ad(s,e,t){let n=new Pn(s,e,t);return n.texture.mapping=ml,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ya(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function My(s,e,t){let n=new Float32Array(Ls),i=new T(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_u(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function ld(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_u(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function cd(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_u(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function _u(){return`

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
	`}function by(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Gc||l===Wc,h=l===_r||l===Mr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Cr(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Cr(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function wy(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&vo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Sy(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);for(let x in f.morphAttributes){let y=f.morphAttributes[x];for(let g=0,m=y.length;g<m;g++)e.remove(y[g])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let x in f)e.update(f[x],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let x in d){let y=d[x];for(let g=0,m=y.length;g<m;g++)e.update(y[g],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,x=u.attributes.position,y=0;if(d!==null){let _=d.array;y=d.version;for(let M=0,v=_.length;M<v;M+=3){let U=_[M+0],C=_[M+1],L=_[M+2];f.push(U,C,C,L,L,U)}}else if(x!==void 0){let _=x.array;y=x.version;for(let M=0,v=_.length/3-1;M<v;M+=3){let U=M+0,C=M+1,L=M+2;f.push(U,C,C,L,L,U)}}else return;let g=new(mp(f)?Wa:Ga)(f,1);g.version=y;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ey(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,x){x!==0&&(s.drawElementsInstanced(n,d,r,f*o,x),t.update(d,n,x))}function h(f,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,x);let g=0;for(let m=0;m<x;m++)g+=d[m];t.update(g,n,1)}function u(f,d,x,y){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,x);let m=0;for(let _=0;_<x;_++)m+=d[_]*y[_];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ty(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ay(s,e,t){let n=new WeakMap,i=new wt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let E=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),x===!0&&(M=2),y===!0&&(M=3);let v=a.attributes.position.count*M,U=1;v>e.maxTextureSize&&(U=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let C=new Float32Array(v*U*4*u),L=new Ha(C,v,U,u);L.type=ri,L.needsUpdate=!0;let I=M*4;for(let b=0;b<u;b++){let z=g[b],X=m[b],W=_[b],Y=v*U*4*b;for(let te=0;te<z.count;te++){let q=te*I;d===!0&&(i.fromBufferAttribute(z,te),C[Y+q+0]=i.x,C[Y+q+1]=i.y,C[Y+q+2]=i.z,C[Y+q+3]=0),x===!0&&(i.fromBufferAttribute(X,te),C[Y+q+4]=i.x,C[Y+q+5]=i.y,C[Y+q+6]=i.z,C[Y+q+7]=0),y===!0&&(i.fromBufferAttribute(W,te),C[Y+q+8]=i.x,C[Y+q+9]=i.y,C[Y+q+10]=i.z,C[Y+q+11]=W.itemSize===4?i.w:1)}}f={count:u,texture:L,size:new ie(v,U)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Ry(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ya=class extends mn{constructor(e,t,n,i,r,o,a,l,c,h=gr){if(h!==gr&&h!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===gr&&(n=Ds),n===void 0&&h===wr&&(n=br),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vp=new mn,hd=new Ya(1,1),_p=new Ha,Mp=new _h,bp=new qa,ud=[],fd=[],dd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function Vr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ud[i];if(r===void 0&&(r=new Float32Array(i),ud[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function un(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function fn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function yl(s,e){let t=fd[e];t===void 0&&(t=new Int32Array(e),fd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Cy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Py(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2fv(this.addr,e),fn(t,e)}}function Iy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;s.uniform3fv(this.addr,e),fn(t,e)}}function Ly(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4fv(this.addr,e),fn(t,e)}}function Dy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;md.set(n),s.uniformMatrix2fv(this.addr,!1,md),fn(t,n)}}function Ny(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;pd.set(n),s.uniformMatrix3fv(this.addr,!1,pd),fn(t,n)}}function Uy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;dd.set(n),s.uniformMatrix4fv(this.addr,!1,dd),fn(t,n)}}function zy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Oy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2iv(this.addr,e),fn(t,e)}}function Fy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3iv(this.addr,e),fn(t,e)}}function By(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4iv(this.addr,e),fn(t,e)}}function ky(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Hy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2uiv(this.addr,e),fn(t,e)}}function Vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3uiv(this.addr,e),fn(t,e)}}function Gy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4uiv(this.addr,e),fn(t,e)}}function Wy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(hd.compareFunction=dp,r=hd):r=vp,t.setTexture2D(e||r,i)}function Xy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Mp,i)}function qy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||bp,i)}function Yy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||_p,i)}function $y(s){switch(s){case 5126:return Cy;case 35664:return Py;case 35665:return Iy;case 35666:return Ly;case 35674:return Dy;case 35675:return Ny;case 35676:return Uy;case 5124:case 35670:return zy;case 35667:case 35671:return Oy;case 35668:case 35672:return Fy;case 35669:case 35673:return By;case 5125:return ky;case 36294:return Hy;case 36295:return Vy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Yy}}function Ky(s,e){s.uniform1fv(this.addr,e)}function Zy(s,e){let t=Vr(e,this.size,2);s.uniform2fv(this.addr,t)}function Jy(s,e){let t=Vr(e,this.size,3);s.uniform3fv(this.addr,t)}function jy(s,e){let t=Vr(e,this.size,4);s.uniform4fv(this.addr,t)}function Qy(s,e){let t=Vr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ev(s,e){let t=Vr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function tv(s,e){let t=Vr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function nv(s,e){s.uniform1iv(this.addr,e)}function iv(s,e){s.uniform2iv(this.addr,e)}function sv(s,e){s.uniform3iv(this.addr,e)}function rv(s,e){s.uniform4iv(this.addr,e)}function ov(s,e){s.uniform1uiv(this.addr,e)}function av(s,e){s.uniform2uiv(this.addr,e)}function lv(s,e){s.uniform3uiv(this.addr,e)}function cv(s,e){s.uniform4uiv(this.addr,e)}function hv(s,e,t){let n=this.cache,i=e.length,r=yl(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||vp,r[o])}function uv(s,e,t){let n=this.cache,i=e.length,r=yl(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Mp,r[o])}function fv(s,e,t){let n=this.cache,i=e.length,r=yl(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||bp,r[o])}function dv(s,e,t){let n=this.cache,i=e.length,r=yl(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||_p,r[o])}function pv(s){switch(s){case 5126:return Ky;case 35664:return Zy;case 35665:return Jy;case 35666:return jy;case 35674:return Qy;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return ov;case 36294:return av;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return dv}}var wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$y(t.type)}},Sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pv(t.type)}},Eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function gd(s,e){s.seq.push(e),s.map[e.id]=e}function mv(s,e,t){let n=s.name,i=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),o=Sc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){gd(t,c===void 0?new wh(a,s,e):new Sh(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Eh(a),gd(t,u)),t=u}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);mv(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function xd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var gv=37297,xv=0;function yv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var yd=new at;function vv(s){ft._getMatrix(yd,ft.workingColorSpace,s);let e=`mat3( ${yd.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(s)){case xl:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function vd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+yv(s.getShaderSource(e),o)}else return i}function _v(s,e){let t=vv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mv(s,e){let t;switch(e){case su:t="Linear";break;case ru:t="Reinhard";break;case ou:t="Cineon";break;case Wo:t="ACESFilmic";break;case au:t="AgX";break;case lu:t="Neutral";break;case Um:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var va=new T;function bv(){ft.getLuminanceCoefficients(va);let s=va.x.toFixed(4),e=va.y.toFixed(4),t=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function Sv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ev(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function _o(s){return s!==""}function _d(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Md(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(s){return s.replace(Tv,Rv)}var Av=new Map;function Rv(s,e){let t=ut[e];if(t===void 0){let n=Av.get(e);if(n!==void 0)t=ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Th(t)}var Cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bd(s){return s.replace(Cv,Pv)}function Pv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function wd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Iv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Qd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===iu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function Lv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case _r:case Mr:e="ENVMAP_TYPE_CUBE";break;case ml:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Mr:e="ENVMAP_MODE_REFRACTION";break}return e}function Nv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ep:e="ENVMAP_BLENDING_MULTIPLY";break;case Dm:e="ENVMAP_BLENDING_MIX";break;case Nm:e="ENVMAP_BLENDING_ADD";break}return e}function Uv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function zv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Iv(t),c=Lv(t),h=Dv(t),u=Nv(t),f=Uv(t),d=wv(t),x=Sv(r),y=i.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(_o).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(_o).join(`
`),m.length>0&&(m+=`
`)):(g=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),m=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?ut.tonemapping_pars_fragment:"",t.toneMapping!==ss?Mv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,_v("linearToOutputTexel",t.outputColorSpace),bv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_o).join(`
`)),o=Th(o),o=_d(o,t),o=Md(o,t),a=Th(a),a=_d(a,t),a=Md(a,t),o=bd(o),a=bd(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===zf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=_+g+o,v=_+m+a,U=xd(i,i.VERTEX_SHADER,M),C=xd(i,i.FRAGMENT_SHADER,v);i.attachShader(y,U),i.attachShader(y,C),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function L(z){if(s.debug.checkShaderErrors){let X=i.getProgramInfoLog(y).trim(),W=i.getShaderInfoLog(U).trim(),Y=i.getShaderInfoLog(C).trim(),te=!0,q=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(te=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,U,C);else{let he=vd(i,U,"vertex"),$=vd(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+X+`
`+he+`
`+$)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(W===""||Y==="")&&(q=!1);q&&(z.diagnostics={runnable:te,programLog:X,vertexShader:{log:W,prefix:g},fragmentShader:{log:Y,prefix:m}})}i.deleteShader(U),i.deleteShader(C),I=new yr(i,y),E=Ev(i,y)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(y,gv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=U,this.fragmentShader=C,this}var Ov=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rh(e),t.set(e,n)),n}},Rh=class{constructor(e){this.id=Ov++,this.code=e,this.usedTimes=0}};function Fv(s,e,t,n,i,r,o){let a=new Va,l=new Ah,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,b,z,X,W){let Y=X.fog,te=W.geometry,q=E.isMeshStandardMaterial?X.environment:null,he=(E.isMeshStandardMaterial?t:e).get(E.envMap||q),$=he&&he.mapping===ml?he.image.height:null,fe=x[E.type];E.precision!==null&&(d=i.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let Me=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ye=Me!==void 0?Me.length:0,Ke=0;te.morphAttributes.position!==void 0&&(Ke=1),te.morphAttributes.normal!==void 0&&(Ke=2),te.morphAttributes.color!==void 0&&(Ke=3);let ht,ee,xe,Ne;if(fe){let bt=di[fe];ht=bt.vertexShader,ee=bt.fragmentShader}else ht=E.vertexShader,ee=E.fragmentShader,l.update(E),xe=l.getVertexShaderID(E),Ne=l.getFragmentShaderID(E);let _e=s.getRenderTarget(),ke=s.state.buffers.depth.getReversed(),et=W.isInstancedMesh===!0,qe=W.isBatchedMesh===!0,P=!!E.map,D=!!E.matcap,H=!!he,A=!!E.aoMap,ae=!!E.lightMap,j=!!E.bumpMap,ve=!!E.normalMap,se=!!E.displacementMap,ze=!!E.emissiveMap,be=!!E.metalnessMap,R=!!E.roughnessMap,w=E.anisotropy>0,V=E.clearcoat>0,J=E.dispersion>0,re=E.iridescence>0,Q=E.sheen>0,He=E.transmission>0,we=w&&!!E.anisotropyMap,De=V&&!!E.clearcoatMap,ot=V&&!!E.clearcoatNormalMap,me=V&&!!E.clearcoatRoughnessMap,Oe=re&&!!E.iridescenceMap,Ze=re&&!!E.iridescenceThicknessMap,tt=Q&&!!E.sheenColorMap,Fe=Q&&!!E.sheenRoughnessMap,dt=!!E.specularMap,nt=!!E.specularColorMap,vt=!!E.specularIntensityMap,B=He&&!!E.transmissionMap,Ae=He&&!!E.thicknessMap,Z=!!E.gradientMap,ne=!!E.alphaMap,Le=E.alphaTest>0,Ce=!!E.alphaHash,it=!!E.extensions,Bt=ss;E.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Bt=s.toneMapping);let Qt={shaderID:fe,shaderType:E.type,shaderName:E.name,vertexShader:ht,fragmentShader:ee,defines:E.defines,customVertexShaderID:xe,customFragmentShaderID:Ne,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:qe,batchingColor:qe&&W._colorsTexture!==null,instancing:et,instancingColor:et&&W.instanceColor!==null,instancingMorph:et&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:wn,alphaToCoverage:!!E.alphaToCoverage,map:P,matcap:D,envMap:H,envMapMode:H&&he.mapping,envMapCubeUVHeight:$,aoMap:A,lightMap:ae,bumpMap:j,normalMap:ve,displacementMap:f&&se,emissiveMap:ze,normalMapObjectSpace:ve&&E.normalMapType===Vm,normalMapTangentSpace:ve&&E.normalMapType===fp,metalnessMap:be,roughnessMap:R,anisotropy:w,anisotropyMap:we,clearcoat:V,clearcoatMap:De,clearcoatNormalMap:ot,clearcoatRoughnessMap:me,dispersion:J,iridescence:re,iridescenceMap:Oe,iridescenceThicknessMap:Ze,sheen:Q,sheenColorMap:tt,sheenRoughnessMap:Fe,specularMap:dt,specularColorMap:nt,specularIntensityMap:vt,transmission:He,transmissionMap:B,thicknessMap:Ae,gradientMap:Z,opaque:E.transparent===!1&&E.blending===is&&E.alphaToCoverage===!1,alphaMap:ne,alphaTest:Le,alphaHash:Ce,combine:E.combine,mapUv:P&&y(E.map.channel),aoMapUv:A&&y(E.aoMap.channel),lightMapUv:ae&&y(E.lightMap.channel),bumpMapUv:j&&y(E.bumpMap.channel),normalMapUv:ve&&y(E.normalMap.channel),displacementMapUv:se&&y(E.displacementMap.channel),emissiveMapUv:ze&&y(E.emissiveMap.channel),metalnessMapUv:be&&y(E.metalnessMap.channel),roughnessMapUv:R&&y(E.roughnessMap.channel),anisotropyMapUv:we&&y(E.anisotropyMap.channel),clearcoatMapUv:De&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:ot&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&y(E.sheenRoughnessMap.channel),specularMapUv:dt&&y(E.specularMap.channel),specularColorMapUv:nt&&y(E.specularColorMap.channel),specularIntensityMapUv:vt&&y(E.specularIntensityMap.channel),transmissionMapUv:B&&y(E.transmissionMap.channel),thicknessMapUv:Ae&&y(E.thicknessMap.channel),alphaMapUv:ne&&y(E.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(ve||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!te.attributes.uv&&(P||ne),fog:!!Y,useFog:E.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ke,skinning:W.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ke,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Bt,decodeVideoTexture:P&&E.map.isVideoTexture===!0&&ft.getTransfer(E.map.colorSpace)===At,decodeVideoTextureEmissive:ze&&E.emissiveMap.isVideoTexture===!0&&ft.getTransfer(E.emissiveMap.colorSpace)===At,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===nn,flipSided:E.side===bn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:it&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&E.extensions.multiDraw===!0||qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Qt.vertexUv1s=c.has(1),Qt.vertexUv2s=c.has(2),Qt.vertexUv3s=c.has(3),c.clear(),Qt}function m(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let z in E.defines)b.push(z),b.push(E.defines[z]);return E.isRawShaderMaterial===!1&&(_(b,E),M(b,E),b.push(s.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function _(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function M(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){let b=x[E.type],z;if(b){let X=di[b];z=Mi.clone(X.uniforms)}else z=E.uniforms;return z}function U(E,b){let z;for(let X=0,W=h.length;X<W;X++){let Y=h[X];if(Y.cacheKey===b){z=Y,++z.usedTimes;break}}return z===void 0&&(z=new zv(s,b,E,r),h.push(z)),z}function C(E){if(--E.usedTimes===0){let b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function L(E){l.remove(E)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:U,releaseProgram:C,releaseShaderCache:L,programs:h,dispose:I}}function Bv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function kv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Sd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ed(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,x,y,g){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:x,renderOrder:u.renderOrder,z:y,group:g},s[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=y,m.group=g),e++,m}function a(u,f,d,x,y,g){let m=o(u,f,d,x,y,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function l(u,f,d,x,y,g){let m=o(u,f,d,x,y,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||kv),n.length>1&&n.sort(f||Sd),i.length>1&&i.sort(f||Sd)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Hv(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Ed,s.set(n,[o])):i>=r.length?(o=new Ed,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Vv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new ue};break;case"SpotLight":t={position:new T,direction:new T,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":t={color:new ue,position:new T,halfWidth:new T,halfHeight:new T};break}return s[e.id]=t,t}}}function Gv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Wv=0;function Xv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function qv(s){let e=new Vv,t=Gv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);let i=new T,r=new Qe,o=new Qe;function a(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,x=0,y=0,g=0,m=0,_=0,M=0,v=0,U=0,C=0,L=0;c.sort(Xv);for(let E=0,b=c.length;E<b;E++){let z=c[E],X=z.color,W=z.intensity,Y=z.distance,te=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)h+=X.r*W,u+=X.g*W,f+=X.b*W;else if(z.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(z.sh.coefficients[q],W);L++}else if(z.isDirectionalLight){let q=e.get(z);if(q.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let he=z.shadow,$=t.get(z);$.shadowIntensity=he.intensity,$.shadowBias=he.bias,$.shadowNormalBias=he.normalBias,$.shadowRadius=he.radius,$.shadowMapSize=he.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=te,n.directionalShadowMatrix[d]=z.shadow.matrix,_++}n.directional[d]=q,d++}else if(z.isSpotLight){let q=e.get(z);q.position.setFromMatrixPosition(z.matrixWorld),q.color.copy(X).multiplyScalar(W),q.distance=Y,q.coneCos=Math.cos(z.angle),q.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),q.decay=z.decay,n.spot[y]=q;let he=z.shadow;if(z.map&&(n.spotLightMap[U]=z.map,U++,he.updateMatrices(z),z.castShadow&&C++),n.spotLightMatrix[y]=he.matrix,z.castShadow){let $=t.get(z);$.shadowIntensity=he.intensity,$.shadowBias=he.bias,$.shadowNormalBias=he.normalBias,$.shadowRadius=he.radius,$.shadowMapSize=he.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=te,v++}y++}else if(z.isRectAreaLight){let q=e.get(z);q.color.copy(X).multiplyScalar(W),q.halfWidth.set(z.width*.5,0,0),q.halfHeight.set(0,z.height*.5,0),n.rectArea[g]=q,g++}else if(z.isPointLight){let q=e.get(z);if(q.color.copy(z.color).multiplyScalar(z.intensity),q.distance=z.distance,q.decay=z.decay,z.castShadow){let he=z.shadow,$=t.get(z);$.shadowIntensity=he.intensity,$.shadowBias=he.bias,$.shadowNormalBias=he.normalBias,$.shadowRadius=he.radius,$.shadowMapSize=he.mapSize,$.shadowCameraNear=he.camera.near,$.shadowCameraFar=he.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=te,n.pointShadowMatrix[x]=z.shadow.matrix,M++}n.point[x]=q,x++}else if(z.isHemisphereLight){let q=e.get(z);q.skyColor.copy(z.color).multiplyScalar(W),q.groundColor.copy(z.groundColor).multiplyScalar(W),n.hemi[m]=q,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==x||I.spotLength!==y||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==_||I.numPointShadows!==M||I.numSpotShadows!==v||I.numSpotMaps!==U||I.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=g,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+U-C,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=L,I.directionalLength=d,I.pointLength=x,I.spotLength=y,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=_,I.numPointShadows=M,I.numSpotShadows=v,I.numSpotMaps=U,I.numLightProbes=L,n.version=Wv++)}function l(c,h){let u=0,f=0,d=0,x=0,y=0,g=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let M=c[m];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(M.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function Td(s){let e=new qv(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Yv(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Td(s),e.set(i,[a])):r>=o.length?(a=new Td(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Lo=class extends Nn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ch=class extends Nn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},$v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kv=`uniform sampler2D shadow_pass;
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
}`;function Zv(s,e,t){let n=new Io,i=new ie,r=new ie,o=new wt,a=new Lo({depthPacking:yu}),l=new Ch,c={},h=t.maxTextureSize,u={[gi]:bn,[bn]:gi,[nn]:nn},f=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:$v,fragmentShader:Kv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new Mt;x.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ge(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qd;let m=this.type;this.render=function(C,L,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let E=s.getRenderTarget(),b=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),X=s.state;X.setBlending(mi),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let W=m!==Li&&this.type===Li,Y=m===Li&&this.type!==Li;for(let te=0,q=C.length;te<q;te++){let he=C[te],$=he.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);let fe=$.getFrameExtents();if(i.multiply(fe),r.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/fe.x),i.x=r.x*fe.x,$.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/fe.y),i.y=r.y*fe.y,$.mapSize.y=r.y)),$.map===null||W===!0||Y===!0){let ye=this.type!==Li?{minFilter:pn,magFilter:pn}:{};$.map!==null&&$.map.dispose(),$.map=new Pn(i.x,i.y,ye),$.map.texture.name=he.name+".shadowMap",$.camera.updateProjectionMatrix()}s.setRenderTarget($.map),s.clear();let Me=$.getViewportCount();for(let ye=0;ye<Me;ye++){let Ke=$.getViewport(ye);o.set(r.x*Ke.x,r.y*Ke.y,r.x*Ke.z,r.y*Ke.w),X.viewport(o),$.updateMatrices(he,ye),n=$.getFrustum(),v(L,I,$.camera,he,this.type)}$.isPointLightShadow!==!0&&this.type===Li&&_($,I),$.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(E,b,z)};function _(C,L){let I=e.update(y);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Pn(i.x,i.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(L,null,I,f,y,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(L,null,I,d,y,null)}function M(C,L,I,E){let b=null,z=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(z!==void 0)b=z;else if(b=I.isPointLight===!0?l:a,s.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let X=b.uuid,W=L.uuid,Y=c[X];Y===void 0&&(Y={},c[X]=Y);let te=Y[W];te===void 0&&(te=b.clone(),Y[W]=te,L.addEventListener("dispose",U)),b=te}if(b.visible=L.visible,b.wireframe=L.wireframe,E===Li?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:u[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let X=s.properties.get(b);X.light=I}return b}function v(C,L,I,E,b){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Li)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);let W=e.update(C),Y=C.material;if(Array.isArray(Y)){let te=W.groups;for(let q=0,he=te.length;q<he;q++){let $=te[q],fe=Y[$.materialIndex];if(fe&&fe.visible){let Me=M(C,fe,E,b);C.onBeforeShadow(s,C,L,I,W,Me,$),s.renderBufferDirect(I,null,W,Me,C,$),C.onAfterShadow(s,C,L,I,W,Me,$)}}}else if(Y.visible){let te=M(C,Y,E,b);C.onBeforeShadow(s,C,L,I,W,te,null),s.renderBufferDirect(I,null,W,te,C,null),C.onAfterShadow(s,C,L,I,W,te,null)}}let X=C.children;for(let W=0,Y=X.length;W<Y;W++)v(X[W],L,I,E,b)}function U(C){C.target.removeEventListener("dispose",U);for(let I in c){let E=c[I],b=C.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var Jv={[zc]:Oc,[Fc]:Hc,[Bc]:Vc,[vr]:kc,[Oc]:zc,[Hc]:Fc,[Vc]:Bc,[kc]:vr};function jv(s,e){function t(){let B=!1,Ae=new wt,Z=null,ne=new wt(0,0,0,0);return{setMask:function(Le){Z!==Le&&!B&&(s.colorMask(Le,Le,Le,Le),Z=Le)},setLocked:function(Le){B=Le},setClear:function(Le,Ce,it,Bt,Qt){Qt===!0&&(Le*=Bt,Ce*=Bt,it*=Bt),Ae.set(Le,Ce,it,Bt),ne.equals(Ae)===!1&&(s.clearColor(Le,Ce,it,Bt),ne.copy(Ae))},reset:function(){B=!1,Z=null,ne.set(-1,0,0,0)}}}function n(){let B=!1,Ae=!1,Z=null,ne=null,Le=null;return{setReversed:function(Ce){if(Ae!==Ce){let it=e.get("EXT_clip_control");Ae?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT);let Bt=Le;Le=null,this.setClear(Bt)}Ae=Ce},getReversed:function(){return Ae},setTest:function(Ce){Ce?_e(s.DEPTH_TEST):ke(s.DEPTH_TEST)},setMask:function(Ce){Z!==Ce&&!B&&(s.depthMask(Ce),Z=Ce)},setFunc:function(Ce){if(Ae&&(Ce=Jv[Ce]),ne!==Ce){switch(Ce){case zc:s.depthFunc(s.NEVER);break;case Oc:s.depthFunc(s.ALWAYS);break;case Fc:s.depthFunc(s.LESS);break;case vr:s.depthFunc(s.LEQUAL);break;case Bc:s.depthFunc(s.EQUAL);break;case kc:s.depthFunc(s.GEQUAL);break;case Hc:s.depthFunc(s.GREATER);break;case Vc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ne=Ce}},setLocked:function(Ce){B=Ce},setClear:function(Ce){Le!==Ce&&(Ae&&(Ce=1-Ce),s.clearDepth(Ce),Le=Ce)},reset:function(){B=!1,Z=null,ne=null,Le=null,Ae=!1}}}function i(){let B=!1,Ae=null,Z=null,ne=null,Le=null,Ce=null,it=null,Bt=null,Qt=null;return{setTest:function(bt){B||(bt?_e(s.STENCIL_TEST):ke(s.STENCIL_TEST))},setMask:function(bt){Ae!==bt&&!B&&(s.stencilMask(bt),Ae=bt)},setFunc:function(bt,Tn,An){(Z!==bt||ne!==Tn||Le!==An)&&(s.stencilFunc(bt,Tn,An),Z=bt,ne=Tn,Le=An)},setOp:function(bt,Tn,An){(Ce!==bt||it!==Tn||Bt!==An)&&(s.stencilOp(bt,Tn,An),Ce=bt,it=Tn,Bt=An)},setLocked:function(bt){B=bt},setClear:function(bt){Qt!==bt&&(s.clearStencil(bt),Qt=bt)},reset:function(){B=!1,Ae=null,Z=null,ne=null,Le=null,Ce=null,it=null,Bt=null,Qt=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],x=null,y=!1,g=null,m=null,_=null,M=null,v=null,U=null,C=null,L=new ue(0,0,0),I=0,E=!1,b=null,z=null,X=null,W=null,Y=null,te=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,he=0,$=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec($)[1]),q=he>=1):$.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),q=he>=2);let fe=null,Me={},ye=s.getParameter(s.SCISSOR_BOX),Ke=s.getParameter(s.VIEWPORT),ht=new wt().fromArray(ye),ee=new wt().fromArray(Ke);function xe(B,Ae,Z,ne){let Le=new Uint8Array(4),Ce=s.createTexture();s.bindTexture(B,Ce),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let it=0;it<Z;it++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(Ae,0,s.RGBA,1,1,ne,0,s.RGBA,s.UNSIGNED_BYTE,Le):s.texImage2D(Ae+it,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Le);return Ce}let Ne={};Ne[s.TEXTURE_2D]=xe(s.TEXTURE_2D,s.TEXTURE_2D,1),Ne[s.TEXTURE_CUBE_MAP]=xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[s.TEXTURE_2D_ARRAY]=xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ne[s.TEXTURE_3D]=xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(s.DEPTH_TEST),o.setFunc(vr),j(!1),ve(If),_e(s.CULL_FACE),A(mi);function _e(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function ke(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function et(B,Ae){return u[B]!==Ae?(s.bindFramebuffer(B,Ae),u[B]=Ae,B===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Ae),B===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Ae),!0):!1}function qe(B,Ae){let Z=d,ne=!1;if(B){Z=f.get(Ae),Z===void 0&&(Z=[],f.set(Ae,Z));let Le=B.textures;if(Z.length!==Le.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let Ce=0,it=Le.length;Ce<it;Ce++)Z[Ce]=s.COLOR_ATTACHMENT0+Ce;Z.length=Le.length,ne=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,ne=!0);ne&&s.drawBuffers(Z)}function P(B){return x!==B?(s.useProgram(B),x=B,!0):!1}let D={[Is]:s.FUNC_ADD,[gm]:s.FUNC_SUBTRACT,[xm]:s.FUNC_REVERSE_SUBTRACT};D[ym]=s.MIN,D[vm]=s.MAX;let H={[_m]:s.ZERO,[Mm]:s.ONE,[bm]:s.SRC_COLOR,[Nc]:s.SRC_ALPHA,[Rm]:s.SRC_ALPHA_SATURATE,[Tm]:s.DST_COLOR,[Sm]:s.DST_ALPHA,[wm]:s.ONE_MINUS_SRC_COLOR,[Uc]:s.ONE_MINUS_SRC_ALPHA,[Am]:s.ONE_MINUS_DST_COLOR,[Em]:s.ONE_MINUS_DST_ALPHA,[Cm]:s.CONSTANT_COLOR,[Pm]:s.ONE_MINUS_CONSTANT_COLOR,[Im]:s.CONSTANT_ALPHA,[Lm]:s.ONE_MINUS_CONSTANT_ALPHA};function A(B,Ae,Z,ne,Le,Ce,it,Bt,Qt,bt){if(B===mi){y===!0&&(ke(s.BLEND),y=!1);return}if(y===!1&&(_e(s.BLEND),y=!0),B!==mm){if(B!==g||bt!==E){if((m!==Is||v!==Is)&&(s.blendEquation(s.FUNC_ADD),m=Is,v=Is),bt)switch(B){case is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rs:s.blendFunc(s.ONE,s.ONE);break;case Lf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Df:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Lf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Df:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,M=null,U=null,C=null,L.set(0,0,0),I=0,g=B,E=bt}return}Le=Le||Ae,Ce=Ce||Z,it=it||ne,(Ae!==m||Le!==v)&&(s.blendEquationSeparate(D[Ae],D[Le]),m=Ae,v=Le),(Z!==_||ne!==M||Ce!==U||it!==C)&&(s.blendFuncSeparate(H[Z],H[ne],H[Ce],H[it]),_=Z,M=ne,U=Ce,C=it),(Bt.equals(L)===!1||Qt!==I)&&(s.blendColor(Bt.r,Bt.g,Bt.b,Qt),L.copy(Bt),I=Qt),g=B,E=!1}function ae(B,Ae){B.side===nn?ke(s.CULL_FACE):_e(s.CULL_FACE);let Z=B.side===bn;Ae&&(Z=!Z),j(Z),B.blending===is&&B.transparent===!1?A(mi):A(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let ne=B.stencilWrite;a.setTest(ne),ne&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ze(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function j(B){b!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),b=B)}function ve(B){B!==dm?(_e(s.CULL_FACE),B!==z&&(B===If?s.cullFace(s.BACK):B===pm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ke(s.CULL_FACE),z=B}function se(B){B!==X&&(q&&s.lineWidth(B),X=B)}function ze(B,Ae,Z){B?(_e(s.POLYGON_OFFSET_FILL),(W!==Ae||Y!==Z)&&(s.polygonOffset(Ae,Z),W=Ae,Y=Z)):ke(s.POLYGON_OFFSET_FILL)}function be(B){B?_e(s.SCISSOR_TEST):ke(s.SCISSOR_TEST)}function R(B){B===void 0&&(B=s.TEXTURE0+te-1),fe!==B&&(s.activeTexture(B),fe=B)}function w(B,Ae,Z){Z===void 0&&(fe===null?Z=s.TEXTURE0+te-1:Z=fe);let ne=Me[Z];ne===void 0&&(ne={type:void 0,texture:void 0},Me[Z]=ne),(ne.type!==B||ne.texture!==Ae)&&(fe!==Z&&(s.activeTexture(Z),fe=Z),s.bindTexture(B,Ae||Ne[B]),ne.type=B,ne.texture=Ae)}function V(){let B=Me[fe];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{s.compressedTexImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{s.texSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function He(){try{s.texSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function we(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ot(){try{s.texStorage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{s.texStorage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(){try{s.texImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ze(){try{s.texImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(B){ht.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),ht.copy(B))}function Fe(B){ee.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),ee.copy(B))}function dt(B,Ae){let Z=c.get(Ae);Z===void 0&&(Z=new WeakMap,c.set(Ae,Z));let ne=Z.get(B);ne===void 0&&(ne=s.getUniformBlockIndex(Ae,B.name),Z.set(B,ne))}function nt(B,Ae){let ne=c.get(Ae).get(B);l.get(Ae)!==ne&&(s.uniformBlockBinding(Ae,ne,B.__bindingPointIndex),l.set(Ae,ne))}function vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},fe=null,Me={},u={},f=new WeakMap,d=[],x=null,y=!1,g=null,m=null,_=null,M=null,v=null,U=null,C=null,L=new ue(0,0,0),I=0,E=!1,b=null,z=null,X=null,W=null,Y=null,ht.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:ke,bindFramebuffer:et,drawBuffers:qe,useProgram:P,setBlending:A,setMaterial:ae,setFlipSided:j,setCullFace:ve,setLineWidth:se,setPolygonOffset:ze,setScissorTest:be,activeTexture:R,bindTexture:w,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:re,texImage2D:Oe,texImage3D:Ze,updateUBOMapping:dt,uniformBlockBinding:nt,texStorage2D:ot,texStorage3D:me,texSubImage2D:Q,texSubImage3D:He,compressedTexSubImage2D:we,compressedTexSubImage3D:De,scissor:tt,viewport:Fe,reset:vt}}function Ad(s,e,t,n){let i=Qv(n);switch(t){case rp:return s*e;case ap:return s*e;case lp:return s*e*2;case du:return s*e/i.components*i.byteLength;case pu:return s*e/i.components*i.byteLength;case cp:return s*e*2/i.components*i.byteLength;case mu:return s*e*2/i.components*i.byteLength;case op:return s*e*3/i.components*i.byteLength;case qn:return s*e*4/i.components*i.byteLength;case gu:return s*e*4/i.components*i.byteLength;case Da:case Na:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ua:case za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qc:case $c:return Math.max(s,16)*Math.max(e,8)/4;case Xc:case Yc:return Math.max(s,8)*Math.max(e,8)/2;case Kc:case Zc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Jc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case eh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case th:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case nh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ih:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case sh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case rh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case oh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ah:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case lh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ch:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case hh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case uh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Oa:case fh:case dh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case hp:case ph:return Math.ceil(s/4)*Math.ceil(e/4)*8;case mh:case gh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qv(s){switch(s){case Oi:case np:return{byteLength:1,components:1};case Co:case ip:case ai:return{byteLength:2,components:1};case uu:case fu:return{byteLength:2,components:4};case Ds:case hu:case ri:return{byteLength:4,components:1};case sp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function e_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,w){return d?new OffscreenCanvas(R,w):Po("canvas")}function y(R,w,V){let J=1,re=be(R);if((re.width>V||re.height>V)&&(J=V/Math.max(re.width,re.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Q=Math.floor(J*re.width),He=Math.floor(J*re.height);u===void 0&&(u=x(Q,He));let we=w?x(Q,He):u;return we.width=Q,we.height=He,we.getContext("2d").drawImage(R,0,0,Q,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Q+"x"+He+")."),we}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){s.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(R,w,V,J,re=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=w;if(w===s.RED&&(V===s.FLOAT&&(Q=s.R32F),V===s.HALF_FLOAT&&(Q=s.R16F),V===s.UNSIGNED_BYTE&&(Q=s.R8)),w===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.R8UI),V===s.UNSIGNED_SHORT&&(Q=s.R16UI),V===s.UNSIGNED_INT&&(Q=s.R32UI),V===s.BYTE&&(Q=s.R8I),V===s.SHORT&&(Q=s.R16I),V===s.INT&&(Q=s.R32I)),w===s.RG&&(V===s.FLOAT&&(Q=s.RG32F),V===s.HALF_FLOAT&&(Q=s.RG16F),V===s.UNSIGNED_BYTE&&(Q=s.RG8)),w===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RG8UI),V===s.UNSIGNED_SHORT&&(Q=s.RG16UI),V===s.UNSIGNED_INT&&(Q=s.RG32UI),V===s.BYTE&&(Q=s.RG8I),V===s.SHORT&&(Q=s.RG16I),V===s.INT&&(Q=s.RG32I)),w===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),V===s.UNSIGNED_INT&&(Q=s.RGB32UI),V===s.BYTE&&(Q=s.RGB8I),V===s.SHORT&&(Q=s.RGB16I),V===s.INT&&(Q=s.RGB32I)),w===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),V===s.UNSIGNED_INT&&(Q=s.RGBA32UI),V===s.BYTE&&(Q=s.RGBA8I),V===s.SHORT&&(Q=s.RGBA16I),V===s.INT&&(Q=s.RGBA32I)),w===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),w===s.RGBA){let He=re?xl:ft.getTransfer(J);V===s.FLOAT&&(Q=s.RGBA32F),V===s.HALF_FLOAT&&(Q=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Q=He===At?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(R,w){let V;return R?w===null||w===Ds||w===br?V=s.DEPTH24_STENCIL8:w===ri?V=s.DEPTH32F_STENCIL8:w===Co&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ds||w===br?V=s.DEPTH_COMPONENT24:w===ri?V=s.DEPTH_COMPONENT32F:w===Co&&(V=s.DEPTH_COMPONENT16),V}function U(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==Mn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=R.target;w.removeEventListener("dispose",C),I(w),w.isVideoTexture&&h.delete(w)}function L(R){let w=R.target;w.removeEventListener("dispose",L),b(w)}function I(R){let w=n.get(R);if(w.__webglInit===void 0)return;let V=R.source,J=f.get(V);if(J){let re=J[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&E(R),Object.keys(J).length===0&&f.delete(V)}n.remove(R)}function E(R){let w=n.get(R);s.deleteTexture(w.__webglTexture);let V=R.source,J=f.get(V);delete J[w.__cacheKey],o.memory.textures--}function b(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let re=0;re<w.__webglFramebuffer[J].length;re++)s.deleteFramebuffer(w.__webglFramebuffer[J][re]);else s.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)s.deleteFramebuffer(w.__webglFramebuffer[J]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=R.textures;for(let J=0,re=V.length;J<re;J++){let Q=n.get(V[J]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(R)}let z=0;function X(){z=0}function W(){let R=z;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),z+=1,R}function Y(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function te(R,w){let V=n.get(R);if(R.isVideoTexture&&se(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(V,R,w);return}}t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+w)}function q(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){ee(V,R,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+w)}function he(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){ee(V,R,w);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+w)}function $(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){xe(V,R,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+w)}let fe={[$n]:s.REPEAT,[Ni]:s.CLAMP_TO_EDGE,[Ro]:s.MIRRORED_REPEAT},Me={[pn]:s.NEAREST,[cu]:s.NEAREST_MIPMAP_NEAREST,[ur]:s.NEAREST_MIPMAP_LINEAR,[Mn]:s.LINEAR,[Mo]:s.LINEAR_MIPMAP_NEAREST,[pi]:s.LINEAR_MIPMAP_LINEAR},ye={[Gm]:s.NEVER,[Km]:s.ALWAYS,[Wm]:s.LESS,[dp]:s.LEQUAL,[Xm]:s.EQUAL,[$m]:s.GEQUAL,[qm]:s.GREATER,[Ym]:s.NOTEQUAL};function Ke(R,w){if(w.type===ri&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Mn||w.magFilter===Mo||w.magFilter===ur||w.magFilter===pi||w.minFilter===Mn||w.minFilter===Mo||w.minFilter===ur||w.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,fe[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,fe[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,fe[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Me[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Me[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ye[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pn||w.minFilter!==ur&&w.minFilter!==pi||w.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ht(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",C));let J=w.source,re=f.get(J);re===void 0&&(re={},f.set(J,re));let Q=Y(w);if(Q!==R.__cacheKey){re[Q]===void 0&&(re[Q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),re[Q].usedTimes++;let He=re[R.__cacheKey];He!==void 0&&(re[R.__cacheKey].usedTimes--,He.usedTimes===0&&E(w)),R.__cacheKey=Q,R.__webglTexture=re[Q].texture}return V}function ee(R,w,V){let J=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=s.TEXTURE_3D);let re=ht(R,w),Q=w.source;t.bindTexture(J,R.__webglTexture,s.TEXTURE0+V);let He=n.get(Q);if(Q.version!==He.__version||re===!0){t.activeTexture(s.TEXTURE0+V);let we=ft.getPrimaries(ft.workingColorSpace),De=w.colorSpace===es?null:ft.getPrimaries(w.colorSpace),ot=w.colorSpace===es||we===De?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let me=y(w.image,!1,i.maxTextureSize);me=ze(w,me);let Oe=r.convert(w.format,w.colorSpace),Ze=r.convert(w.type),tt=M(w.internalFormat,Oe,Ze,w.colorSpace,w.isVideoTexture);Ke(J,w);let Fe,dt=w.mipmaps,nt=w.isVideoTexture!==!0,vt=He.__version===void 0||re===!0,B=Q.dataReady,Ae=U(w,me);if(w.isDepthTexture)tt=v(w.format===wr,w.type),vt&&(nt?t.texStorage2D(s.TEXTURE_2D,1,tt,me.width,me.height):t.texImage2D(s.TEXTURE_2D,0,tt,me.width,me.height,0,Oe,Ze,null));else if(w.isDataTexture)if(dt.length>0){nt&&vt&&t.texStorage2D(s.TEXTURE_2D,Ae,tt,dt[0].width,dt[0].height);for(let Z=0,ne=dt.length;Z<ne;Z++)Fe=dt[Z],nt?B&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,Fe.width,Fe.height,Oe,Ze,Fe.data):t.texImage2D(s.TEXTURE_2D,Z,tt,Fe.width,Fe.height,0,Oe,Ze,Fe.data);w.generateMipmaps=!1}else nt?(vt&&t.texStorage2D(s.TEXTURE_2D,Ae,tt,me.width,me.height),B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me.width,me.height,Oe,Ze,me.data)):t.texImage2D(s.TEXTURE_2D,0,tt,me.width,me.height,0,Oe,Ze,me.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){nt&&vt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,tt,dt[0].width,dt[0].height,me.depth);for(let Z=0,ne=dt.length;Z<ne;Z++)if(Fe=dt[Z],w.format!==qn)if(Oe!==null)if(nt){if(B)if(w.layerUpdates.size>0){let Le=Ad(Fe.width,Fe.height,w.format,w.type);for(let Ce of w.layerUpdates){let it=Fe.data.subarray(Ce*Le/Fe.data.BYTES_PER_ELEMENT,(Ce+1)*Le/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,Ce,Fe.width,Fe.height,1,Oe,it)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Fe.width,Fe.height,me.depth,Oe,Fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,tt,Fe.width,Fe.height,me.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?B&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Fe.width,Fe.height,me.depth,Oe,Ze,Fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Z,tt,Fe.width,Fe.height,me.depth,0,Oe,Ze,Fe.data)}else{nt&&vt&&t.texStorage2D(s.TEXTURE_2D,Ae,tt,dt[0].width,dt[0].height);for(let Z=0,ne=dt.length;Z<ne;Z++)Fe=dt[Z],w.format!==qn?Oe!==null?nt?B&&t.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,Fe.width,Fe.height,Oe,Fe.data):t.compressedTexImage2D(s.TEXTURE_2D,Z,tt,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?B&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,Fe.width,Fe.height,Oe,Ze,Fe.data):t.texImage2D(s.TEXTURE_2D,Z,tt,Fe.width,Fe.height,0,Oe,Ze,Fe.data)}else if(w.isDataArrayTexture)if(nt){if(vt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,tt,me.width,me.height,me.depth),B)if(w.layerUpdates.size>0){let Z=Ad(me.width,me.height,w.format,w.type);for(let ne of w.layerUpdates){let Le=me.data.subarray(ne*Z/me.data.BYTES_PER_ELEMENT,(ne+1)*Z/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,me.width,me.height,1,Oe,Ze,Le)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Oe,Ze,me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,me.width,me.height,me.depth,0,Oe,Ze,me.data);else if(w.isData3DTexture)nt?(vt&&t.texStorage3D(s.TEXTURE_3D,Ae,tt,me.width,me.height,me.depth),B&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Oe,Ze,me.data)):t.texImage3D(s.TEXTURE_3D,0,tt,me.width,me.height,me.depth,0,Oe,Ze,me.data);else if(w.isFramebufferTexture){if(vt)if(nt)t.texStorage2D(s.TEXTURE_2D,Ae,tt,me.width,me.height);else{let Z=me.width,ne=me.height;for(let Le=0;Le<Ae;Le++)t.texImage2D(s.TEXTURE_2D,Le,tt,Z,ne,0,Oe,Ze,null),Z>>=1,ne>>=1}}else if(dt.length>0){if(nt&&vt){let Z=be(dt[0]);t.texStorage2D(s.TEXTURE_2D,Ae,tt,Z.width,Z.height)}for(let Z=0,ne=dt.length;Z<ne;Z++)Fe=dt[Z],nt?B&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,Oe,Ze,Fe):t.texImage2D(s.TEXTURE_2D,Z,tt,Oe,Ze,Fe);w.generateMipmaps=!1}else if(nt){if(vt){let Z=be(me);t.texStorage2D(s.TEXTURE_2D,Ae,tt,Z.width,Z.height)}B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Oe,Ze,me)}else t.texImage2D(s.TEXTURE_2D,0,tt,Oe,Ze,me);g(w)&&m(J),He.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function xe(R,w,V){if(w.image.length!==6)return;let J=ht(R,w),re=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+V);let Q=n.get(re);if(re.version!==Q.__version||J===!0){t.activeTexture(s.TEXTURE0+V);let He=ft.getPrimaries(ft.workingColorSpace),we=w.colorSpace===es?null:ft.getPrimaries(w.colorSpace),De=w.colorSpace===es||He===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let ot=w.isCompressedTexture||w.image[0].isCompressedTexture,me=w.image[0]&&w.image[0].isDataTexture,Oe=[];for(let ne=0;ne<6;ne++)!ot&&!me?Oe[ne]=y(w.image[ne],!0,i.maxCubemapSize):Oe[ne]=me?w.image[ne].image:w.image[ne],Oe[ne]=ze(w,Oe[ne]);let Ze=Oe[0],tt=r.convert(w.format,w.colorSpace),Fe=r.convert(w.type),dt=M(w.internalFormat,tt,Fe,w.colorSpace),nt=w.isVideoTexture!==!0,vt=Q.__version===void 0||J===!0,B=re.dataReady,Ae=U(w,Ze);Ke(s.TEXTURE_CUBE_MAP,w);let Z;if(ot){nt&&vt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,dt,Ze.width,Ze.height);for(let ne=0;ne<6;ne++){Z=Oe[ne].mipmaps;for(let Le=0;Le<Z.length;Le++){let Ce=Z[Le];w.format!==qn?tt!==null?nt?B&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,0,0,Ce.width,Ce.height,tt,Ce.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,dt,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,0,0,Ce.width,Ce.height,tt,Fe,Ce.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,dt,Ce.width,Ce.height,0,tt,Fe,Ce.data)}}}else{if(Z=w.mipmaps,nt&&vt){Z.length>0&&Ae++;let ne=be(Oe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,dt,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(me){nt?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Oe[ne].width,Oe[ne].height,tt,Fe,Oe[ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,dt,Oe[ne].width,Oe[ne].height,0,tt,Fe,Oe[ne].data);for(let Le=0;Le<Z.length;Le++){let it=Z[Le].image[ne].image;nt?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,0,0,it.width,it.height,tt,Fe,it.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,dt,it.width,it.height,0,tt,Fe,it.data)}}else{nt?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,tt,Fe,Oe[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,dt,tt,Fe,Oe[ne]);for(let Le=0;Le<Z.length;Le++){let Ce=Z[Le];nt?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,0,0,tt,Fe,Ce.image[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,dt,tt,Fe,Ce.image[ne])}}}g(w)&&m(s.TEXTURE_CUBE_MAP),Q.__version=re.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Ne(R,w,V,J,re,Q){let He=r.convert(V.format,V.colorSpace),we=r.convert(V.type),De=M(V.internalFormat,He,we,V.colorSpace),ot=n.get(w),me=n.get(V);if(me.__renderTarget=w,!ot.__hasExternalTextures){let Oe=Math.max(1,w.width>>Q),Ze=Math.max(1,w.height>>Q);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,Q,De,Oe,Ze,w.depth,0,He,we,null):t.texImage2D(re,Q,De,Oe,Ze,0,He,we,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),ve(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,re,me.__webglTexture,0,j(w)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,re,me.__webglTexture,Q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(R,w,V){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){let J=w.depthTexture,re=J&&J.isDepthTexture?J.type:null,Q=v(w.stencilBuffer,re),He=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=j(w);ve(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we,Q,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,we,Q,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Q,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,He,s.RENDERBUFFER,R)}else{let J=w.textures;for(let re=0;re<J.length;re++){let Q=J[re],He=r.convert(Q.format,Q.colorSpace),we=r.convert(Q.type),De=M(Q.internalFormat,He,we,Q.colorSpace),ot=j(w);V&&ve(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,De,w.width,w.height):ve(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,De,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,De,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),te(w.depthTexture,0);let re=J.__webglTexture,Q=j(w);if(w.depthTexture.format===gr)ve(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0);else if(w.depthTexture.format===wr)ve(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function et(R){let w=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",re)};J.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=J}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");ke(w.__webglFramebuffer,R)}else if(V){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=s.createRenderbuffer(),_e(w.__webglDepthbuffer[J],R,!1);else{let re=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),_e(w.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function qe(R,w,V){let J=n.get(R);w!==void 0&&Ne(J.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&et(R)}function P(R){let w=R.texture,V=n.get(R),J=n.get(w);R.addEventListener("dispose",L);let re=R.textures,Q=R.isWebGLCubeRenderTarget===!0,He=re.length>1;if(He||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=w.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let we=0;we<6;we++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[we]=[];for(let De=0;De<w.mipmaps.length;De++)V.__webglFramebuffer[we][De]=s.createFramebuffer()}else V.__webglFramebuffer[we]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let we=0;we<w.mipmaps.length;we++)V.__webglFramebuffer[we]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(He)for(let we=0,De=re.length;we<De;we++){let ot=n.get(re[we]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&ve(R)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let we=0;we<re.length;we++){let De=re[we];V.__webglColorRenderbuffer[we]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[we]);let ot=r.convert(De.format,De.colorSpace),me=r.convert(De.type),Oe=M(De.internalFormat,ot,me,De.colorSpace,R.isXRRenderTarget===!0),Ze=j(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze,Oe,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,V.__webglColorRenderbuffer[we])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Ke(s.TEXTURE_CUBE_MAP,w);for(let we=0;we<6;we++)if(w.mipmaps&&w.mipmaps.length>0)for(let De=0;De<w.mipmaps.length;De++)Ne(V.__webglFramebuffer[we][De],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+we,De);else Ne(V.__webglFramebuffer[we],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);g(w)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let we=0,De=re.length;we<De;we++){let ot=re[we],me=n.get(ot);t.bindTexture(s.TEXTURE_2D,me.__webglTexture),Ke(s.TEXTURE_2D,ot),Ne(V.__webglFramebuffer,R,ot,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,0),g(ot)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let we=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(we=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(we,J.__webglTexture),Ke(we,w),w.mipmaps&&w.mipmaps.length>0)for(let De=0;De<w.mipmaps.length;De++)Ne(V.__webglFramebuffer[De],R,w,s.COLOR_ATTACHMENT0,we,De);else Ne(V.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,we,0);g(w)&&m(we),t.unbindTexture()}R.depthBuffer&&et(R)}function D(R){let w=R.textures;for(let V=0,J=w.length;V<J;V++){let re=w[V];if(g(re)){let Q=_(R),He=n.get(re).__webglTexture;t.bindTexture(Q,He),m(Q),t.unbindTexture()}}}let H=[],A=[];function ae(R){if(R.samples>0){if(ve(R)===!1){let w=R.textures,V=R.width,J=R.height,re=s.COLOR_BUFFER_BIT,Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,He=n.get(R),we=w.length>1;if(we)for(let De=0;De<w.length;De++)t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let De=0;De<w.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),we){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,He.__webglColorRenderbuffer[De]);let ot=n.get(w[De]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ot,0)}s.blitFramebuffer(0,0,V,J,0,0,V,J,re,s.NEAREST),l===!0&&(H.length=0,A.length=0,H.push(s.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.resolveDepthBuffer===!1&&(H.push(Q),A.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,A)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),we)for(let De=0;De<w.length;De++){t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,He.__webglColorRenderbuffer[De]);let ot=n.get(w[De]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,ot,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function j(R){return Math.min(i.maxSamples,R.samples)}function ve(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function se(R){let w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function ze(R,w){let V=R.colorSpace,J=R.format,re=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==wn&&V!==es&&(ft.getTransfer(V)===At?(J!==qn||re!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=X,this.setTexture2D=te,this.setTexture2DArray=q,this.setTexture3D=he,this.setTextureCube=$,this.rebindTextures=qe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=ve}function t_(s,e){function t(n,i=es){let r,o=ft.getTransfer(i);if(n===Oi)return s.UNSIGNED_BYTE;if(n===uu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===sp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===np)return s.BYTE;if(n===ip)return s.SHORT;if(n===Co)return s.UNSIGNED_SHORT;if(n===hu)return s.INT;if(n===Ds)return s.UNSIGNED_INT;if(n===ri)return s.FLOAT;if(n===ai)return s.HALF_FLOAT;if(n===rp)return s.ALPHA;if(n===op)return s.RGB;if(n===qn)return s.RGBA;if(n===ap)return s.LUMINANCE;if(n===lp)return s.LUMINANCE_ALPHA;if(n===gr)return s.DEPTH_COMPONENT;if(n===wr)return s.DEPTH_STENCIL;if(n===du)return s.RED;if(n===pu)return s.RED_INTEGER;if(n===cp)return s.RG;if(n===mu)return s.RG_INTEGER;if(n===gu)return s.RGBA_INTEGER;if(n===Da||n===Na||n===Ua||n===za)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xc||n===qc||n===Yc||n===$c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kc||n===Zc||n===Jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kc||n===Zc)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===eh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===th)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ih)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ah)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ch)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===fh||n===dh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oa)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hp||n===ph||n===mh||n===gh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Ph=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ct=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},n_={type:"move"},So=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(n_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s_=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new mn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vt({vertexShader:i_,fragmentShader:s_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends Fi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,x=null,y=new Ih,g=t.getContextAttributes(),m=null,_=null,M=[],v=[],U=new ie,C=null,L=new hn;L.viewport=new wt;let I=new hn;I.viewport=new wt;let E=[L,I],b=new Ph,z=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let xe=M[ee];return xe===void 0&&(xe=new So,M[ee]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(ee){let xe=M[ee];return xe===void 0&&(xe=new So,M[ee]=xe),xe.getGripSpace()},this.getHand=function(ee){let xe=M[ee];return xe===void 0&&(xe=new So,M[ee]=xe),xe.getHandSpace()};function W(ee){let xe=v.indexOf(ee.inputSource);if(xe===-1)return;let Ne=M[xe];Ne!==void 0&&(Ne.update(ee.inputSource,ee.frame,c||o),Ne.dispatchEvent({type:ee.type,data:ee.inputSource}))}function Y(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",te);for(let ee=0;ee<M.length;ee++){let xe=v[ee];xe!==null&&(v[ee]=null,M[ee].disconnect(xe))}z=null,X=null,y.reset(),e.setRenderTarget(m),d=null,f=null,u=null,i=null,_=null,ht.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",te),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(U),i.renderState.layers===void 0){let xe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Pn(d.framebufferWidth,d.framebufferHeight,{format:qn,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let xe=null,Ne=null,_e=null;g.depth&&(_e=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=g.stencil?wr:gr,Ne=g.stencil?br:Ds);let ke={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(ke),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Pn(f.textureWidth,f.textureHeight,{format:qn,type:Oi,depthTexture:new Ya(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ht.setContext(i),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function te(ee){for(let xe=0;xe<ee.removed.length;xe++){let Ne=ee.removed[xe],_e=v.indexOf(Ne);_e>=0&&(v[_e]=null,M[_e].disconnect(Ne))}for(let xe=0;xe<ee.added.length;xe++){let Ne=ee.added[xe],_e=v.indexOf(Ne);if(_e===-1){for(let et=0;et<M.length;et++)if(et>=v.length){v.push(Ne),_e=et;break}else if(v[et]===null){v[et]=Ne,_e=et;break}if(_e===-1)break}let ke=M[_e];ke&&ke.connect(Ne)}}let q=new T,he=new T;function $(ee,xe,Ne){q.setFromMatrixPosition(xe.matrixWorld),he.setFromMatrixPosition(Ne.matrixWorld);let _e=q.distanceTo(he),ke=xe.projectionMatrix.elements,et=Ne.projectionMatrix.elements,qe=ke[14]/(ke[10]-1),P=ke[14]/(ke[10]+1),D=(ke[9]+1)/ke[5],H=(ke[9]-1)/ke[5],A=(ke[8]-1)/ke[0],ae=(et[8]+1)/et[0],j=qe*A,ve=qe*ae,se=_e/(-A+ae),ze=se*-A;if(xe.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(ze),ee.translateZ(se),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),ke[10]===-1)ee.projectionMatrix.copy(xe.projectionMatrix),ee.projectionMatrixInverse.copy(xe.projectionMatrixInverse);else{let be=qe+se,R=P+se,w=j-ze,V=ve+(_e-ze),J=D*P/R*be,re=H*P/R*be;ee.projectionMatrix.makePerspective(w,V,J,re,be,R),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function fe(ee,xe){xe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(xe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let xe=ee.near,Ne=ee.far;y.texture!==null&&(y.depthNear>0&&(xe=y.depthNear),y.depthFar>0&&(Ne=y.depthFar)),b.near=I.near=L.near=xe,b.far=I.far=L.far=Ne,(z!==b.near||X!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),z=b.near,X=b.far),L.layers.mask=ee.layers.mask|2,I.layers.mask=ee.layers.mask|4,b.layers.mask=L.layers.mask|I.layers.mask;let _e=ee.parent,ke=b.cameras;fe(b,_e);for(let et=0;et<ke.length;et++)fe(ke[et],_e);ke.length===2?$(b,L,I):b.projectionMatrix.copy(L.projectionMatrix),Me(ee,b,_e)};function Me(ee,xe,Ne){Ne===null?ee.matrix.copy(xe.matrixWorld):(ee.matrix.copy(Ne.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(xe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(xe.projectionMatrix),ee.projectionMatrixInverse.copy(xe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Tr*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let ye=null;function Ke(ee,xe){if(h=xe.getViewerPose(c||o),x=xe,h!==null){let Ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let _e=!1;Ne.length!==b.cameras.length&&(b.cameras.length=0,_e=!0);for(let et=0;et<Ne.length;et++){let qe=Ne[et],P=null;if(d!==null)P=d.getViewport(qe);else{let H=u.getViewSubImage(f,qe);P=H.viewport,et===0&&(e.setRenderTargetTextures(_,H.colorTexture,f.ignoreDepthValues?void 0:H.depthStencilTexture),e.setRenderTarget(_))}let D=E[et];D===void 0&&(D=new hn,D.layers.enable(et),D.viewport=new wt,E[et]=D),D.matrix.fromArray(qe.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(qe.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(P.x,P.y,P.width,P.height),et===0&&(b.matrix.copy(D.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),_e===!0&&b.cameras.push(D)}let ke=i.enabledFeatures;if(ke&&ke.includes("depth-sensing")){let et=u.getDepthInformation(Ne[0]);et&&et.isValid&&et.texture&&y.init(e,et,i.renderState)}}for(let Ne=0;Ne<M.length;Ne++){let _e=v[Ne],ke=M[Ne];_e!==null&&ke!==void 0&&ke.update(_e,xe,c||o)}ye&&ye(ee,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),x=null}let ht=new yp;ht.setAnimationLoop(Ke),this.setAnimationLoop=function(ee){ye=ee},this.dispose=function(){}}},Cs=new xi,r_=new Qe;function o_(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,xp(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===bn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===bn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),M=_.envMap,v=_.envMapRotation;M&&(g.envMap.value=M,Cs.copy(v),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),g.envMapRotation.value.setFromMatrix4(r_.makeRotationFromEuler(Cs)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function a_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let v=M.program;n.uniformBlockBinding(_,v)}function c(_,M){let v=i[_.id];v===void 0&&(x(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",g));let U=M.program;n.updateUBOMapping(_,U);let C=e.render.frame;r[_.id]!==C&&(f(_),r[_.id]=C)}function h(_){let M=u();_.__bindingPointIndex=M;let v=s.createBuffer(),U=_.__size,C=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,U,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let M=i[_.id],v=_.uniforms,U=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let C=0,L=v.length;C<L;C++){let I=Array.isArray(v[C])?v[C]:[v[C]];for(let E=0,b=I.length;E<b;E++){let z=I[E];if(d(z,C,E,U)===!0){let X=z.__offset,W=Array.isArray(z.value)?z.value:[z.value],Y=0;for(let te=0;te<W.length;te++){let q=W[te],he=y(q);typeof q=="number"||typeof q=="boolean"?(z.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,X+Y,z.__data)):q.isMatrix3?(z.__data[0]=q.elements[0],z.__data[1]=q.elements[1],z.__data[2]=q.elements[2],z.__data[3]=0,z.__data[4]=q.elements[3],z.__data[5]=q.elements[4],z.__data[6]=q.elements[5],z.__data[7]=0,z.__data[8]=q.elements[6],z.__data[9]=q.elements[7],z.__data[10]=q.elements[8],z.__data[11]=0):(q.toArray(z.__data,Y),Y+=he.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,X,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,M,v,U){let C=_.value,L=M+"_"+v;if(U[L]===void 0)return typeof C=="number"||typeof C=="boolean"?U[L]=C:U[L]=C.clone(),!0;{let I=U[L];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return U[L]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function x(_){let M=_.uniforms,v=0,U=16;for(let L=0,I=M.length;L<I;L++){let E=Array.isArray(M[L])?M[L]:[M[L]];for(let b=0,z=E.length;b<z;b++){let X=E[b],W=Array.isArray(X.value)?X.value:[X.value];for(let Y=0,te=W.length;Y<te;Y++){let q=W[Y],he=y(q),$=v%U,fe=$%he.boundary,Me=$+fe;v+=fe,Me!==0&&U-Me<he.storage&&(v+=U-Me),X.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=v,v+=he.storage}}}let C=v%U;return C>0&&(v+=U-C),_.__size=v,_.__cache={},this}function y(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function g(_){let M=_.target;M.removeEventListener("dispose",g);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}var $a=class{constructor(e={}){let{canvas:t=f0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,_=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zt,this.toneMapping=ss,this.toneMappingExposure=1;let v=this,U=!1,C=0,L=0,I=null,E=-1,b=null,z=new wt,X=new wt,W=null,Y=new ue(0),te=0,q=t.width,he=t.height,$=1,fe=null,Me=null,ye=new wt(0,0,q,he),Ke=new wt(0,0,q,he),ht=!1,ee=new Io,xe=!1,Ne=!1,_e=new Qe,ke=new Qe,et=new T,qe=new wt,P={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function H(){return I===null?$:1}let A=n;function ae(S,O){return t.getContext(S,O)}try{let S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${nu}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),A===null){let O="webgl2";if(A=ae(O,S),A===null)throw ae(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let j,ve,se,ze,be,R,w,V,J,re,Q,He,we,De,ot,me,Oe,Ze,tt,Fe,dt,nt,vt,B;function Ae(){j=new wy(A),j.init(),nt=new t_(A,j),ve=new xy(A,j,e,nt),se=new jv(A,j),ve.reverseDepthBuffer&&f&&se.buffers.depth.setReversed(!0),ze=new Ty(A),be=new Bv,R=new e_(A,j,se,be,ve,nt,ze),w=new vy(v),V=new by(v),J=new D0(A),vt=new my(A,J),re=new Sy(A,J,ze,vt),Q=new Ry(A,re,J,ze),tt=new Ay(A,ve,R),me=new yy(be),He=new Fv(v,w,V,j,ve,vt,me),we=new o_(v,be),De=new Hv,ot=new Yv(j),Ze=new py(v,w,V,se,Q,d,l),Oe=new Zv(v,Q,ve),B=new a_(A,ze,ve,se),Fe=new gy(A,j,ze),dt=new Ey(A,j,ze),ze.programs=He.programs,v.capabilities=ve,v.extensions=j,v.properties=be,v.renderLists=De,v.shadowMap=Oe,v.state=se,v.info=ze}Ae();let Z=new Lh(v,A);this.xr=Z,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let S=j.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=j.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(S){S!==void 0&&($=S,this.setSize(q,he,!1))},this.getSize=function(S){return S.set(q,he)},this.setSize=function(S,O,k=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,he=O,t.width=Math.floor(S*$),t.height=Math.floor(O*$),k===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(q*$,he*$).floor()},this.setDrawingBufferSize=function(S,O,k){q=S,he=O,$=k,t.width=Math.floor(S*k),t.height=Math.floor(O*k),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(z)},this.getViewport=function(S){return S.copy(ye)},this.setViewport=function(S,O,k,G){S.isVector4?ye.set(S.x,S.y,S.z,S.w):ye.set(S,O,k,G),se.viewport(z.copy(ye).multiplyScalar($).round())},this.getScissor=function(S){return S.copy(Ke)},this.setScissor=function(S,O,k,G){S.isVector4?Ke.set(S.x,S.y,S.z,S.w):Ke.set(S,O,k,G),se.scissor(X.copy(Ke).multiplyScalar($).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(S){se.setScissorTest(ht=S)},this.setOpaqueSort=function(S){fe=S},this.setTransparentSort=function(S){Me=S},this.getClearColor=function(S){return S.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(S=!0,O=!0,k=!0){let G=0;if(S){let F=!1;if(I!==null){let ce=I.texture.format;F=ce===gu||ce===mu||ce===pu}if(F){let ce=I.texture.type,Ee=ce===Oi||ce===Ds||ce===Co||ce===br||ce===uu||ce===fu,oe=Ze.getClearColor(),pe=Ze.getClearAlpha(),Pe=oe.r,Be=oe.g,Ie=oe.b;Ee?(x[0]=Pe,x[1]=Be,x[2]=Ie,x[3]=pe,A.clearBufferuiv(A.COLOR,0,x)):(y[0]=Pe,y[1]=Be,y[2]=Ie,y[3]=pe,A.clearBufferiv(A.COLOR,0,y))}else G|=A.COLOR_BUFFER_BIT}O&&(G|=A.DEPTH_BUFFER_BIT),k&&(G|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),De.dispose(),ot.dispose(),be.dispose(),w.dispose(),V.dispose(),Q.dispose(),vt.dispose(),B.dispose(),He.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",so),Z.removeEventListener("sessionend",N),K.stop()};function ne(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let S=ze.autoReset,O=Oe.enabled,k=Oe.autoUpdate,G=Oe.needsUpdate,F=Oe.type;Ae(),ze.autoReset=S,Oe.enabled=O,Oe.autoUpdate=k,Oe.needsUpdate=G,Oe.type=F}function Ce(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function it(S){let O=S.target;O.removeEventListener("dispose",it),Bt(O)}function Bt(S){Qt(S),be.remove(S)}function Qt(S){let O=be.get(S).programs;O!==void 0&&(O.forEach(function(k){He.releaseProgram(k)}),S.isShaderMaterial&&He.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,k,G,F,ce){O===null&&(O=P);let Ee=F.isMesh&&F.matrixWorld.determinant()<0,oe=rt(S,O,k,G,F);se.setMaterial(G,Ee);let pe=k.index,Pe=1;if(G.wireframe===!0){if(pe=re.getWireframeAttribute(k),pe===void 0)return;Pe=2}let Be=k.drawRange,Ie=k.attributes.position,gt=Be.start*Pe,Ut=(Be.start+Be.count)*Pe;ce!==null&&(gt=Math.max(gt,ce.start*Pe),Ut=Math.min(Ut,(ce.start+ce.count)*Pe)),pe!==null?(gt=Math.max(gt,0),Ut=Math.min(Ut,pe.count)):Ie!=null&&(gt=Math.max(gt,0),Ut=Math.min(Ut,Ie.count));let kt=Ut-gt;if(kt<0||kt===1/0)return;vt.setup(F,G,oe,k,pe);let Ln,Et=Fe;if(pe!==null&&(Ln=J.get(pe),Et=dt,Et.setIndex(Ln)),F.isMesh)G.wireframe===!0?(se.setLineWidth(G.wireframeLinewidth*H()),Et.setMode(A.LINES)):Et.setMode(A.TRIANGLES);else if(F.isLine){let Xe=G.linewidth;Xe===void 0&&(Xe=1),se.setLineWidth(Xe*H()),F.isLineSegments?Et.setMode(A.LINES):F.isLineLoop?Et.setMode(A.LINE_LOOP):Et.setMode(A.LINE_STRIP)}else F.isPoints?Et.setMode(A.POINTS):F.isSprite&&Et.setMode(A.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))Et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Xe=F._multiDrawStarts,Ei=F._multiDrawCounts,Tt=F._multiDrawCount,ei=pe?J.get(pe).bytesPerElement:1,Xs=be.get(G).currentProgram.getUniforms();for(let zn=0;zn<Tt;zn++)Xs.setValue(A,"_gl_DrawID",zn),Et.render(Xe[zn]/ei,Ei[zn])}else if(F.isInstancedMesh)Et.renderInstances(gt,kt,F.count);else if(k.isInstancedBufferGeometry){let Xe=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ei=Math.min(k.instanceCount,Xe);Et.renderInstances(gt,kt,Ei)}else Et.render(gt,kt)};function bt(S,O,k){S.transparent===!0&&S.side===nn&&S.forceSinglePass===!1?(S.side=bn,S.needsUpdate=!0,Lt(S,O,k),S.side=gi,S.needsUpdate=!0,Lt(S,O,k),S.side=nn):Lt(S,O,k)}this.compile=function(S,O,k=null){k===null&&(k=S),m=ot.get(k),m.init(O),M.push(m),k.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),S!==k&&S.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();let G=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ce=F.material;if(ce)if(Array.isArray(ce))for(let Ee=0;Ee<ce.length;Ee++){let oe=ce[Ee];bt(oe,k,F),G.add(oe)}else bt(ce,k,F),G.add(ce)}),M.pop(),m=null,G},this.compileAsync=function(S,O,k=null){let G=this.compile(S,O,k);return new Promise(F=>{function ce(){if(G.forEach(function(Ee){be.get(Ee).currentProgram.isReady()&&G.delete(Ee)}),G.size===0){F(S);return}setTimeout(ce,10)}j.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Tn=null;function An(S){Tn&&Tn(S)}function so(){K.stop()}function N(){K.start()}let K=new yp;K.setAnimationLoop(An),typeof self<"u"&&K.setContext(self),this.setAnimationLoop=function(S){Tn=S,Z.setAnimationLoop(S),S===null?K.stop():K.start()},Z.addEventListener("sessionstart",so),Z.addEventListener("sessionend",N),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(O),O=Z.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,O,I),m=ot.get(S,M.length),m.init(O),M.push(m),ke.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ee.setFromProjectionMatrix(ke),Ne=this.localClippingEnabled,xe=me.init(this.clippingPlanes,Ne),g=De.get(S,_.length),g.init(),_.push(g),Z.enabled===!0&&Z.isPresenting===!0){let ce=v.xr.getDepthSensingMesh();ce!==null&&Se(ce,O,-1/0,v.sortObjects)}Se(S,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(fe,Me),D=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,D&&Ze.addToRenderList(g,S),this.info.render.frame++,xe===!0&&me.beginShadows();let k=m.state.shadowsArray;Oe.render(k,S,O),xe===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=g.opaque,F=g.transmissive;if(m.setupLights(),O.isArrayCamera){let ce=O.cameras;if(F.length>0)for(let Ee=0,oe=ce.length;Ee<oe;Ee++){let pe=ce[Ee];Ve(G,F,S,pe)}D&&Ze.render(S);for(let Ee=0,oe=ce.length;Ee<oe;Ee++){let pe=ce[Ee];le(g,S,pe,pe.viewport)}}else F.length>0&&Ve(G,F,S,O),D&&Ze.render(S),le(g,S,O);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(v,S,O),vt.resetDefaultState(),E=-1,b=null,M.pop(),M.length>0?(m=M[M.length-1],xe===!0&&me.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Se(S,O,k,G){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)k=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ee.intersectsSprite(S)){G&&qe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ke);let Ee=Q.update(S),oe=S.material;oe.visible&&g.push(S,Ee,oe,k,qe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ee.intersectsObject(S))){let Ee=Q.update(S),oe=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),qe.copy(S.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),qe.copy(Ee.boundingSphere.center)),qe.applyMatrix4(S.matrixWorld).applyMatrix4(ke)),Array.isArray(oe)){let pe=Ee.groups;for(let Pe=0,Be=pe.length;Pe<Be;Pe++){let Ie=pe[Pe],gt=oe[Ie.materialIndex];gt&&gt.visible&&g.push(S,Ee,gt,k,qe.z,Ie)}}else oe.visible&&g.push(S,Ee,oe,k,qe.z,null)}}let ce=S.children;for(let Ee=0,oe=ce.length;Ee<oe;Ee++)Se(ce[Ee],O,k,G)}function le(S,O,k,G){let F=S.opaque,ce=S.transmissive,Ee=S.transparent;m.setupLightsView(k),xe===!0&&me.setGlobalState(v.clippingPlanes,k),G&&se.viewport(z.copy(G)),F.length>0&&We(F,O,k),ce.length>0&&We(ce,O,k),Ee.length>0&&We(Ee,O,k),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Ve(S,O,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[G.id]===void 0&&(m.state.transmissionRenderTarget[G.id]=new Pn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?ai:Oi,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let ce=m.state.transmissionRenderTarget[G.id],Ee=G.viewport||z;ce.setSize(Ee.z,Ee.w);let oe=v.getRenderTarget();v.setRenderTarget(ce),v.getClearColor(Y),te=v.getClearAlpha(),te<1&&v.setClearColor(16777215,.5),v.clear(),D&&Ze.render(k);let pe=v.toneMapping;v.toneMapping=ss;let Pe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),xe===!0&&me.setGlobalState(v.clippingPlanes,G),We(S,k,G),R.updateMultisampleRenderTarget(ce),R.updateRenderTargetMipmap(ce),j.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Ie=0,gt=O.length;Ie<gt;Ie++){let Ut=O[Ie],kt=Ut.object,Ln=Ut.geometry,Et=Ut.material,Xe=Ut.group;if(Et.side===nn&&kt.layers.test(G.layers)){let Ei=Et.side;Et.side=bn,Et.needsUpdate=!0,Je(kt,k,G,Ln,Et,Xe),Et.side=Ei,Et.needsUpdate=!0,Be=!0}}Be===!0&&(R.updateMultisampleRenderTarget(ce),R.updateRenderTargetMipmap(ce))}v.setRenderTarget(oe),v.setClearColor(Y,te),Pe!==void 0&&(G.viewport=Pe),v.toneMapping=pe}function We(S,O,k){let G=O.isScene===!0?O.overrideMaterial:null;for(let F=0,ce=S.length;F<ce;F++){let Ee=S[F],oe=Ee.object,pe=Ee.geometry,Pe=G===null?Ee.material:G,Be=Ee.group;oe.layers.test(k.layers)&&Je(oe,O,k,pe,Pe,Be)}}function Je(S,O,k,G,F,ce){S.onBeforeRender(v,O,k,G,F,ce),S.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(v,O,k,G,S,ce),F.transparent===!0&&F.side===nn&&F.forceSinglePass===!1?(F.side=bn,F.needsUpdate=!0,v.renderBufferDirect(k,O,G,F,S,ce),F.side=gi,F.needsUpdate=!0,v.renderBufferDirect(k,O,G,F,S,ce),F.side=nn):v.renderBufferDirect(k,O,G,F,S,ce),S.onAfterRender(v,O,k,G,F,ce)}function Lt(S,O,k){O.isScene!==!0&&(O=P);let G=be.get(S),F=m.state.lights,ce=m.state.shadowsArray,Ee=F.state.version,oe=He.getParameters(S,F.state,ce,O,k),pe=He.getProgramCacheKey(oe),Pe=G.programs;G.environment=S.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(S.isMeshStandardMaterial?V:w).get(S.envMap||G.environment),G.envMapRotation=G.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Pe===void 0&&(S.addEventListener("dispose",it),Pe=new Map,G.programs=Pe);let Be=Pe.get(pe);if(Be!==void 0){if(G.currentProgram===Be&&G.lightsStateVersion===Ee)return st(S,oe),Be}else oe.uniforms=He.getUniforms(S),S.onBeforeCompile(oe,v),Be=He.acquireProgram(oe,pe),Pe.set(pe,Be),G.uniforms=oe.uniforms;let Ie=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ie.clippingPlanes=me.uniform),st(S,oe),G.needsLights=Ye(S),G.lightsStateVersion=Ee,G.needsLights&&(Ie.ambientLightColor.value=F.state.ambient,Ie.lightProbe.value=F.state.probe,Ie.directionalLights.value=F.state.directional,Ie.directionalLightShadows.value=F.state.directionalShadow,Ie.spotLights.value=F.state.spot,Ie.spotLightShadows.value=F.state.spotShadow,Ie.rectAreaLights.value=F.state.rectArea,Ie.ltc_1.value=F.state.rectAreaLTC1,Ie.ltc_2.value=F.state.rectAreaLTC2,Ie.pointLights.value=F.state.point,Ie.pointLightShadows.value=F.state.pointShadow,Ie.hemisphereLights.value=F.state.hemi,Ie.directionalShadowMap.value=F.state.directionalShadowMap,Ie.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ie.spotShadowMap.value=F.state.spotShadowMap,Ie.spotLightMatrix.value=F.state.spotLightMatrix,Ie.spotLightMap.value=F.state.spotLightMap,Ie.pointShadowMap.value=F.state.pointShadowMap,Ie.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Be,G.uniformsList=null,Be}function _t(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=yr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function st(S,O){let k=be.get(S);k.outputColorSpace=O.outputColorSpace,k.batching=O.batching,k.batchingColor=O.batchingColor,k.instancing=O.instancing,k.instancingColor=O.instancingColor,k.instancingMorph=O.instancingMorph,k.skinning=O.skinning,k.morphTargets=O.morphTargets,k.morphNormals=O.morphNormals,k.morphColors=O.morphColors,k.morphTargetsCount=O.morphTargetsCount,k.numClippingPlanes=O.numClippingPlanes,k.numIntersection=O.numClipIntersection,k.vertexAlphas=O.vertexAlphas,k.vertexTangents=O.vertexTangents,k.toneMapping=O.toneMapping}function rt(S,O,k,G,F){O.isScene!==!0&&(O=P),R.resetTextureUnits();let ce=O.fog,Ee=G.isMeshStandardMaterial?O.environment:null,oe=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:wn,pe=(G.isMeshStandardMaterial?V:w).get(G.envMap||Ee),Pe=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Be=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!k.morphAttributes.position,gt=!!k.morphAttributes.normal,Ut=!!k.morphAttributes.color,kt=ss;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(kt=v.toneMapping);let Ln=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Et=Ln!==void 0?Ln.length:0,Xe=be.get(G),Ei=m.state.lights;if(xe===!0&&(Ne===!0||S!==b)){let Wn=S===b&&G.id===E;me.setState(G,S,Wn)}let Tt=!1;G.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Ei.state.version||Xe.outputColorSpace!==oe||F.isBatchedMesh&&Xe.batching===!1||!F.isBatchedMesh&&Xe.batching===!0||F.isBatchedMesh&&Xe.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Xe.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Xe.instancing===!1||!F.isInstancedMesh&&Xe.instancing===!0||F.isSkinnedMesh&&Xe.skinning===!1||!F.isSkinnedMesh&&Xe.skinning===!0||F.isInstancedMesh&&Xe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Xe.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Xe.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Xe.instancingMorph===!1&&F.morphTexture!==null||Xe.envMap!==pe||G.fog===!0&&Xe.fog!==ce||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==me.numPlanes||Xe.numIntersection!==me.numIntersection)||Xe.vertexAlphas!==Pe||Xe.vertexTangents!==Be||Xe.morphTargets!==Ie||Xe.morphNormals!==gt||Xe.morphColors!==Ut||Xe.toneMapping!==kt||Xe.morphTargetsCount!==Et)&&(Tt=!0):(Tt=!0,Xe.__version=G.version);let ei=Xe.currentProgram;Tt===!0&&(ei=Lt(G,O,F));let Xs=!1,zn=!1,ro=!1,Ht=ei.getUniforms(),fi=Xe.uniforms;if(se.useProgram(ei.program)&&(Xs=!0,zn=!0,ro=!0),G.id!==E&&(E=G.id,zn=!0),Xs||b!==S){se.buffers.depth.getReversed()?(_e.copy(S.projectionMatrix),p0(_e),m0(_e),Ht.setValue(A,"projectionMatrix",_e)):Ht.setValue(A,"projectionMatrix",S.projectionMatrix),Ht.setValue(A,"viewMatrix",S.matrixWorldInverse);let qi=Ht.map.cameraPosition;qi!==void 0&&qi.setValue(A,et.setFromMatrixPosition(S.matrixWorld)),ve.logarithmicDepthBuffer&&Ht.setValue(A,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ht.setValue(A,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,zn=!0,ro=!0)}if(F.isSkinnedMesh){Ht.setOptional(A,F,"bindMatrix"),Ht.setOptional(A,F,"bindMatrixInverse");let Wn=F.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Ht.setValue(A,"boneTexture",Wn.boneTexture,R))}F.isBatchedMesh&&(Ht.setOptional(A,F,"batchingTexture"),Ht.setValue(A,"batchingTexture",F._matricesTexture,R),Ht.setOptional(A,F,"batchingIdTexture"),Ht.setValue(A,"batchingIdTexture",F._indirectTexture,R),Ht.setOptional(A,F,"batchingColorTexture"),F._colorsTexture!==null&&Ht.setValue(A,"batchingColorTexture",F._colorsTexture,R));let oo=k.morphAttributes;if((oo.position!==void 0||oo.normal!==void 0||oo.color!==void 0)&&tt.update(F,k,ei),(zn||Xe.receiveShadow!==F.receiveShadow)&&(Xe.receiveShadow=F.receiveShadow,Ht.setValue(A,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(fi.envMap.value=pe,fi.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(fi.envMapIntensity.value=O.environmentIntensity),zn&&(Ht.setValue(A,"toneMappingExposure",v.toneMappingExposure),Xe.needsLights&&je(fi,ro),ce&&G.fog===!0&&we.refreshFogUniforms(fi,ce),we.refreshMaterialUniforms(fi,G,$,he,m.state.transmissionRenderTarget[S.id]),yr.upload(A,_t(Xe),fi,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(yr.upload(A,_t(Xe),fi,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ht.setValue(A,"center",F.center),Ht.setValue(A,"modelViewMatrix",F.modelViewMatrix),Ht.setValue(A,"normalMatrix",F.normalMatrix),Ht.setValue(A,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Wn=G.uniformsGroups;for(let qi=0,Yi=Wn.length;qi<Yi;qi++){let Pf=Wn[qi];B.update(Pf,ei),B.bind(Pf,ei)}}return ei}function je(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Ye(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,O,k){be.get(S.texture).__webglTexture=O,be.get(S.depthTexture).__webglTexture=k;let G=be.get(S);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=k===void 0,G.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,O){let k=be.get(S);k.__webglFramebuffer=O,k.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,k=0){I=S,C=O,L=k;let G=!0,F=null,ce=!1,Ee=!1;if(S){let pe=be.get(S);if(pe.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(A.FRAMEBUFFER,null),G=!1;else if(pe.__webglFramebuffer===void 0)R.setupRenderTarget(S);else if(pe.__hasExternalTextures)R.rebindTextures(S,be.get(S.texture).__webglTexture,be.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ie=S.depthTexture;if(pe.__boundDepthTexture!==Ie){if(Ie!==null&&be.has(Ie)&&(S.width!==Ie.image.width||S.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(S)}}let Pe=S.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Ee=!0);let Be=be.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Be[O])?F=Be[O][k]:F=Be[O],ce=!0):S.samples>0&&R.useMultisampledRTT(S)===!1?F=be.get(S).__webglMultisampledFramebuffer:Array.isArray(Be)?F=Be[k]:F=Be,z.copy(S.viewport),X.copy(S.scissor),W=S.scissorTest}else z.copy(ye).multiplyScalar($).floor(),X.copy(Ke).multiplyScalar($).floor(),W=ht;if(se.bindFramebuffer(A.FRAMEBUFFER,F)&&G&&se.drawBuffers(S,F),se.viewport(z),se.scissor(X),se.setScissorTest(W),ce){let pe=be.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+O,pe.__webglTexture,k)}else if(Ee){let pe=be.get(S.texture),Pe=O||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,pe.__webglTexture,k||0,Pe)}E=-1},this.readRenderTargetPixels=function(S,O,k,G,F,ce,Ee){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=be.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ee!==void 0&&(oe=oe[Ee]),oe){se.bindFramebuffer(A.FRAMEBUFFER,oe);try{let pe=S.texture,Pe=pe.format,Be=pe.type;if(!ve.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-G&&k>=0&&k<=S.height-F&&A.readPixels(O,k,G,F,nt.convert(Pe),nt.convert(Be),ce)}finally{let pe=I!==null?be.get(I).__webglFramebuffer:null;se.bindFramebuffer(A.FRAMEBUFFER,pe)}}},this.readRenderTargetPixelsAsync=async function(S,O,k,G,F,ce,Ee){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=be.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ee!==void 0&&(oe=oe[Ee]),oe){let pe=S.texture,Pe=pe.format,Be=pe.type;if(!ve.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=S.width-G&&k>=0&&k<=S.height-F){se.bindFramebuffer(A.FRAMEBUFFER,oe);let Ie=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ie),A.bufferData(A.PIXEL_PACK_BUFFER,ce.byteLength,A.STREAM_READ),A.readPixels(O,k,G,F,nt.convert(Pe),nt.convert(Be),0);let gt=I!==null?be.get(I).__webglFramebuffer:null;se.bindFramebuffer(A.FRAMEBUFFER,gt);let Ut=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await d0(A,Ut,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ie),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ce),A.deleteBuffer(Ie),A.deleteSync(Ut),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,O=null,k=0){S.isTexture!==!0&&(vo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1]);let G=Math.pow(2,-k),F=Math.floor(S.image.width*G),ce=Math.floor(S.image.height*G),Ee=O!==null?O.x:0,oe=O!==null?O.y:0;R.setTexture2D(S,0),A.copyTexSubImage2D(A.TEXTURE_2D,k,0,0,Ee,oe,F,ce),se.unbindTexture()},this.copyTextureToTexture=function(S,O,k=null,G=null,F=0){S.isTexture!==!0&&(vo("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,S=arguments[1],O=arguments[2],F=arguments[3]||0,k=null);let ce,Ee,oe,pe,Pe,Be,Ie,gt,Ut,kt=S.isCompressedTexture?S.mipmaps[F]:S.image;k!==null?(ce=k.max.x-k.min.x,Ee=k.max.y-k.min.y,oe=k.isBox3?k.max.z-k.min.z:1,pe=k.min.x,Pe=k.min.y,Be=k.isBox3?k.min.z:0):(ce=kt.width,Ee=kt.height,oe=kt.depth||1,pe=0,Pe=0,Be=0),G!==null?(Ie=G.x,gt=G.y,Ut=G.z):(Ie=0,gt=0,Ut=0);let Ln=nt.convert(O.format),Et=nt.convert(O.type),Xe;O.isData3DTexture?(R.setTexture3D(O,0),Xe=A.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Xe=A.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Xe=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,O.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,O.unpackAlignment);let Ei=A.getParameter(A.UNPACK_ROW_LENGTH),Tt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),ei=A.getParameter(A.UNPACK_SKIP_PIXELS),Xs=A.getParameter(A.UNPACK_SKIP_ROWS),zn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,kt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,kt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,pe),A.pixelStorei(A.UNPACK_SKIP_ROWS,Pe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Be);let ro=S.isDataArrayTexture||S.isData3DTexture,Ht=O.isDataArrayTexture||O.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let fi=be.get(S),oo=be.get(O),Wn=be.get(fi.__renderTarget),qi=be.get(oo.__renderTarget);se.bindFramebuffer(A.READ_FRAMEBUFFER,Wn.__webglFramebuffer),se.bindFramebuffer(A.DRAW_FRAMEBUFFER,qi.__webglFramebuffer);for(let Yi=0;Yi<oe;Yi++)ro&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,be.get(S).__webglTexture,F,Be+Yi),S.isDepthTexture?(Ht&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,be.get(O).__webglTexture,F,Ut+Yi),A.blitFramebuffer(pe,Pe,ce,Ee,Ie,gt,ce,Ee,A.DEPTH_BUFFER_BIT,A.NEAREST)):Ht?A.copyTexSubImage3D(Xe,F,Ie,gt,Ut+Yi,pe,Pe,ce,Ee):A.copyTexSubImage2D(Xe,F,Ie,gt,Ut+Yi,pe,Pe,ce,Ee);se.bindFramebuffer(A.READ_FRAMEBUFFER,null),se.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Ht?S.isDataTexture||S.isData3DTexture?A.texSubImage3D(Xe,F,Ie,gt,Ut,ce,Ee,oe,Ln,Et,kt.data):O.isCompressedArrayTexture?A.compressedTexSubImage3D(Xe,F,Ie,gt,Ut,ce,Ee,oe,Ln,kt.data):A.texSubImage3D(Xe,F,Ie,gt,Ut,ce,Ee,oe,Ln,Et,kt):S.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,F,Ie,gt,ce,Ee,Ln,Et,kt.data):S.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,F,Ie,gt,kt.width,kt.height,Ln,kt.data):A.texSubImage2D(A.TEXTURE_2D,F,Ie,gt,ce,Ee,Ln,Et,kt);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ei),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Tt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ei),A.pixelStorei(A.UNPACK_SKIP_ROWS,Xs),A.pixelStorei(A.UNPACK_SKIP_IMAGES,zn),F===0&&O.generateMipmaps&&A.generateMipmap(Xe),se.unbindTexture()},this.copyTextureToTexture3D=function(S,O,k=null,G=null,F=0){return S.isTexture!==!0&&(vo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,G=arguments[1]||null,S=arguments[2],O=arguments[3],F=arguments[4]||0),vo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,O,k,G,F)},this.initRenderTarget=function(S){be.get(S).__webglFramebuffer===void 0&&R.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?R.setTextureCube(S,0):S.isData3DTexture?R.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?R.setTexture2DArray(S,0):R.setTexture2D(S,0),se.unbindTexture()},this.resetState=function(){C=0,L=0,I=null,se.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}},Ka=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ue(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Pr=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xh,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new T,Ns=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Do=class extends Nn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},or,uo=new T,ar=new T,lr=new T,cr=new ie,fo=new ie,wp=new Qe,_a=new T,po=new T,Ma=new T,Rd=new ie,Ec=new ie,Cd=new ie,Za=class extends Xt{constructor(e=new Do){if(super(),this.isSprite=!0,this.type="Sprite",or===void 0){or=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ir(t,5);or.setIndex([0,1,2,0,2,3]),or.setAttribute("position",new Ns(n,3,0,!1)),or.setAttribute("uv",new Ns(n,2,3,!1))}this.geometry=or,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),wp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),lr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-lr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;ba(_a.set(-.5,-.5,0),lr,o,ar,i,r),ba(po.set(.5,-.5,0),lr,o,ar,i,r),ba(Ma.set(.5,.5,0),lr,o,ar,i,r),Rd.set(0,0),Ec.set(1,0),Cd.set(1,1);let a=e.ray.intersectTriangle(_a,po,Ma,!1,uo);if(a===null&&(ba(po.set(-.5,.5,0),lr,o,ar,i,r),Ec.set(0,1),a=e.ray.intersectTriangle(_a,Ma,po,!1,uo),a===null))return;let l=e.ray.origin.distanceTo(uo);l<e.near||l>e.far||t.push({distance:l,point:uo.clone(),uv:ts.getInterpolation(uo,_a,po,Ma,Rd,Ec,Cd,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ba(s,e,t,n,i,r){cr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(fo.x=r*cr.x-i*cr.y,fo.y=i*cr.x+r*cr.y):fo.copy(cr),s.copy(e),s.x+=fo.x,s.y+=fo.y,s.applyMatrix4(wp)}var Pd=new T,Id=new wt,Ld=new wt,l_=new T,Dd=new Qe,wa=new T,Tc=new Bn,Nd=new Qe,Ac=new Ar,Ja=class extends ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nf,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wa),this.boundingBox.expandByPoint(wa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wa),this.boundingSphere.expandByPoint(wa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tc.copy(this.boundingSphere),Tc.applyMatrix4(i),e.ray.intersectsSphere(Tc)!==!1&&(Nd.copy(i).invert(),Ac.copy(e.ray).applyMatrix4(Nd),!(this.boundingBox!==null&&Ac.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ac)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Id.fromBufferAttribute(i.attributes.skinIndex,e),Ld.fromBufferAttribute(i.attributes.skinWeight,e),Pd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ld.getComponent(r);if(o!==0){let a=Id.getComponent(r);Dd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(l_.copy(Pd).applyMatrix4(Dd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},No=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},as=class extends mn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=pn,h=pn,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ud=new Qe,c_=new Qe,ja=class s{constructor(e=[],t=[]){this.uuid=Yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:c_;Ud.multiplyMatrices(a,t[r]),Ud.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new as(t,e,e,qn,ri);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new No),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},yi=class extends Jt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hr=new Qe,zd=new Qe,Sa=[],Od=new Dn,h_=new Qe,mo=new ge,go=new Bn,jt=class extends ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,h_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),Od.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union(Od)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),go.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(mo.geometry=this.geometry,mo.material=this.material,mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(n),e.ray.intersectsSphere(go)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,hr),zd.multiplyMatrices(n,hr),mo.matrixWorld=zd,mo.raycast(e,Sa);for(let o=0,a=Sa.length;o<a;o++){let l=Sa[o];l.instanceId=r,l.object=this,t.push(l)}Sa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new as(new Float32Array(i*this.count),i,this.count,du,ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Bi=class extends Nn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qa=new T,el=new T,Fd=new Qe,xo=new Ar,Ea=new Bn,Rc=new T,Bd=new T,ls=class extends Xt{constructor(e=new Mt,t=new Bi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Qa.fromBufferAttribute(t,i-1),el.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Qa.distanceTo(el);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(i),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;Fd.copy(i).invert(),xo.copy(e.ray).applyMatrix4(Fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let y=d,g=x-1;y<g;y+=c){let m=h.getX(y),_=h.getX(y+1),M=Ta(this,e,xo,l,m,_);M&&t.push(M)}if(this.isLineLoop){let y=h.getX(x-1),g=h.getX(d),m=Ta(this,e,xo,l,y,g);m&&t.push(m)}}else{let d=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let y=d,g=x-1;y<g;y+=c){let m=Ta(this,e,xo,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=Ta(this,e,xo,l,x-1,d);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ta(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(Qa.fromBufferAttribute(o,i),el.fromBufferAttribute(o,r),t.distanceSqToSegment(Qa,el,Rc,Bd)>n)return;Rc.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Rc);if(!(l<e.near||l>e.far))return{distance:l,point:Bd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var kd=new T,Hd=new T,Lr=class extends ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)kd.fromBufferAttribute(t,i),Hd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+kd.distanceTo(Hd);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},tl=class extends ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Us=class extends Nn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vd=new Qe,Dh=new Ar,Aa=new Bn,Ra=new T,Dr=class extends Xt{constructor(e=new Mt,t=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(i),Aa.radius+=r,e.ray.intersectsSphere(Aa)===!1)return;Vd.copy(i).invert(),Dh.copy(e.ray).applyMatrix4(Vd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=f,y=d;x<y;x++){let g=c.getX(x);Ra.fromBufferAttribute(u,g),Gd(Ra,g,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let x=f,y=d;x<y;x++)Ra.fromBufferAttribute(u,x),Gd(Ra,x,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gd(s,e,t,n,i,r,o){let a=Dh.distanceSqToPoint(s);if(a<t){let l=new T;Dh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var cs=class extends mn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ie:new T);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new T,i=[],r=[],o=[],a=new T,l=new Qe;for(let d=0;d<=e;d++){let x=d/e;i[d]=this.getTangentAt(x,new T)}r[0]=new T,o[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(cn(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(cn(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(i[x],d*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Uo=class extends Kn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ie){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Nh=class extends Uo{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mu(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Ca=new T,Cc=new Mu,Pc=new Mu,Ic=new Mu,Uh=class extends Kn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new T){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Ca.subVectors(i[0],i[1]).add(i[0]),c=Ca);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ca.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ca),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),Cc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,x,y,g),Pc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,x,y,g),Ic.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,x,y,g)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Pc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ic.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Cc.calc(l),Pc.calc(l),Ic.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new T().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function u_(s,e){let t=1-s;return t*t*e}function f_(s,e){return 2*(1-s)*s*e}function d_(s,e){return s*s*e}function Eo(s,e,t,n){return u_(s,e)+f_(s,t)+d_(s,n)}function p_(s,e){let t=1-s;return t*t*t*e}function m_(s,e){let t=1-s;return 3*t*t*s*e}function g_(s,e){return 3*(1-s)*s*s*e}function x_(s,e){return s*s*s*e}function To(s,e,t,n,i){return p_(s,e)+m_(s,t)+g_(s,n)+x_(s,i)}var nl=class extends Kn{constructor(e=new ie,t=new ie,n=new ie,i=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ie){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(e,i.x,r.x,o.x,a.x),To(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zh=class extends Kn{constructor(e=new T,t=new T,n=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new T){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(e,i.x,r.x,o.x,a.x),To(e,i.y,r.y,o.y,a.y),To(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},il=class extends Kn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oh=class extends Kn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends Kn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Eo(e,i.x,r.x,o.x),Eo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fh=class extends Kn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Eo(e,i.x,r.x,o.x),Eo(e,i.y,r.y,o.y),Eo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Wd(a,l.x,c.x,h.x,u.x),Wd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ie().fromArray(i))}return this}},Bh=Object.freeze({__proto__:null,ArcCurve:Nh,CatmullRomCurve3:Uh,CubicBezierCurve:nl,CubicBezierCurve3:zh,EllipseCurve:Uo,LineCurve:il,LineCurve3:Oh,QuadraticBezierCurve:sl,QuadraticBezierCurve3:Fh,SplineCurve:rl}),kh=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Bh[i.type]().fromJSON(i))}return this}},zo=class extends kh{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new il(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new sl(this.currentPoint.clone(),new ie(e,t),new ie(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new nl(this.currentPoint.clone(),new ie(e,t),new ie(n,i),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new rl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Uo(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hh=class s extends Mt{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=cn(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new T,f=new ie,d=new T,x=new T,y=new T,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(x)}for(let _=0;_<=t;_++){let M=n+_*h*i,v=Math.sin(M),U=Math.cos(M);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*v,u.y=e[C].y,u.z=e[C].x*U,o.push(u.x,u.y,u.z),f.x=_/t,f.y=C/(e.length-1),a.push(f.x,f.y);let L=l[3*C+0]*v,I=l[3*C+1],E=l[3*C+0]*U;c.push(L,I,E)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){let v=M+_*e.length,U=v,C=v+e.length,L=v+e.length+1,I=v+1;r.push(U,C,I),r.push(L,I,C)}this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("uv",new lt(a,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Nr=class s extends Hh{constructor(e=1,t=1,n=4,i=8){let r=new zo;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}};var Gt=class s extends Mt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],x=0,y=[],g=n/2,m=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function _(){let v=new T,U=new T,C=0,L=(t-e)/n;for(let I=0;I<=r;I++){let E=[],b=I/r,z=b*(t-e)+e;for(let X=0;X<=i;X++){let W=X/i,Y=W*l+a,te=Math.sin(Y),q=Math.cos(Y);U.x=z*te,U.y=-b*n+g,U.z=z*q,u.push(U.x,U.y,U.z),v.set(te,L,q).normalize(),f.push(v.x,v.y,v.z),d.push(W,1-b),E.push(x++)}y.push(E)}for(let I=0;I<i;I++)for(let E=0;E<r;E++){let b=y[E][I],z=y[E+1][I],X=y[E+1][I+1],W=y[E][I+1];(e>0||E!==0)&&(h.push(b,z,W),C+=3),(t>0||E!==r-1)&&(h.push(z,X,W),C+=3)}c.addGroup(m,C,0),m+=C}function M(v){let U=x,C=new ie,L=new T,I=0,E=v===!0?e:t,b=v===!0?1:-1;for(let X=1;X<=i;X++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),x++;let z=x;for(let X=0;X<=i;X++){let Y=X/i*l+a,te=Math.cos(Y),q=Math.sin(Y);L.x=E*q,L.y=g*b,L.z=E*te,u.push(L.x,L.y,L.z),f.push(0,b,0),C.x=te*.5+.5,C.y=q*.5*b+.5,d.push(C.x,C.y),x++}for(let X=0;X<i;X++){let W=U+X,Y=z+X;v===!0?h.push(Y,Y+1,W):h.push(Y+1,Y,W),I+=3}c.addGroup(m,I,v===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ur=class s extends Gt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vh=class s extends Mt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new T,v=new T,U=new T;for(let C=0;C<t.length;C+=3)d(t[C+0],M),d(t[C+1],v),d(t[C+2],U),l(M,v,U,_)}function l(_,M,v,U){let C=U+1,L=[];for(let I=0;I<=C;I++){L[I]=[];let E=_.clone().lerp(v,I/C),b=M.clone().lerp(v,I/C),z=C-I;for(let X=0;X<=z;X++)X===0&&I===C?L[I][X]=E:L[I][X]=E.clone().lerp(b,X/z)}for(let I=0;I<C;I++)for(let E=0;E<2*(C-I)-1;E++){let b=Math.floor(E/2);E%2===0?(f(L[I][b+1]),f(L[I+1][b]),f(L[I][b])):(f(L[I][b+1]),f(L[I+1][b+1]),f(L[I+1][b]))}}function c(_){let M=new T;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let _=new T;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=g(_)/2/Math.PI+.5,U=m(_)/Math.PI+.5;o.push(v,1-U)}x(),u()}function u(){for(let _=0;_<o.length;_+=6){let M=o[_+0],v=o[_+2],U=o[_+4],C=Math.max(M,v,U),L=Math.min(M,v,U);C>.9&&L<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),U<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let v=_*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function x(){let _=new T,M=new T,v=new T,U=new T,C=new ie,L=new ie,I=new ie;for(let E=0,b=0;E<r.length;E+=9,b+=6){_.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),C.set(o[b+0],o[b+1]),L.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),U.copy(_).add(M).add(v).divideScalar(3);let z=g(U);y(C,b+0,_,z),y(L,b+2,M,z),y(I,b+4,v,z)}}function y(_,M,v,U){U<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=U/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var vi=class extends zo{constructor(e){super(e),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new zo().fromJSON(i))}return this}},y_={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Sp(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=w_(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let x=t;x<i;x+=t)u=s[x],f=s[x+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Oo(r,o,t,a,l,d,0),o}};function Sp(s,e,t,n,i){let r,o;if(i===N_(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Xd(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Xd(r,s[r],s[r+1],o);return o&&vl(o,o.next)&&(Bo(o),o=o.next),o}function zs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(vl(t,t.next)||Yt(t.prev,t,t.next)===0)){if(Bo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Oo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&R_(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?__(s,n,i,r):v_(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Bo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=M_(zs(s),e,t),Oo(s,e,t,n,i,r,2)):o===2&&b_(s,e,t,n,i,r):Oo(zs(s),e,t,n,i,r,1);break}}}function v_(s){let e=s.prev,t=s,n=s.next;if(Yt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=i>r?i>o?i:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=d&&mr(i,a,r,l,o,c,x.x,x.y)&&Yt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function __(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Yt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,x=h<u?h<f?h:f:u<f?u:f,y=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,m=Gh(d,x,e,t,n),_=Gh(y,g,e,t,n),M=s.prevZ,v=s.nextZ;for(;M&&M.z>=m&&v&&v.z<=_;){if(M.x>=d&&M.x<=y&&M.y>=x&&M.y<=g&&M!==i&&M!==o&&mr(a,h,l,u,c,f,M.x,M.y)&&Yt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=y&&v.y>=x&&v.y<=g&&v!==i&&v!==o&&mr(a,h,l,u,c,f,v.x,v.y)&&Yt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=y&&M.y>=x&&M.y<=g&&M!==i&&M!==o&&mr(a,h,l,u,c,f,M.x,M.y)&&Yt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=y&&v.y>=x&&v.y<=g&&v!==i&&v!==o&&mr(a,h,l,u,c,f,v.x,v.y)&&Yt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function M_(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!vl(i,r)&&Ep(i,n,n.next,r)&&Fo(i,r)&&Fo(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Bo(n),Bo(n.next),n=s=r),n=n.next}while(n!==s);return zs(n)}function b_(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&I_(o,a)){let l=Tp(o,a);o=zs(o,o.next),l=zs(l,l.next),Oo(o,e,t,n,i,r,0),Oo(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function w_(s,e,t,n){let i=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Sp(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(P_(c));for(i.sort(S_),r=0;r<i.length;r++)t=E_(i[r],t);return t}function S_(s,e){return s.x-e.x}function E_(s,e){let t=T_(s,e);if(!t)return e;let n=Tp(t,s);return zs(n,n.next),zs(t,t.next)}function T_(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&mr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Fo(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&A_(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function A_(s,e){return Yt(s.prev,s,e.prev)<0&&Yt(e.next,s,s.next)<0}function R_(s,e,t,n){let i=s;do i.z===0&&(i.z=Gh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,C_(i)}function C_(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function Gh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function P_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function mr(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function I_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!L_(s,e)&&(Fo(s,e)&&Fo(e,s)&&D_(s,e)&&(Yt(s.prev,s,e.prev)||Yt(s,e.prev,e))||vl(s,e)&&Yt(s.prev,s,s.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function vl(s,e){return s.x===e.x&&s.y===e.y}function Ep(s,e,t,n){let i=Ia(Yt(s,e,t)),r=Ia(Yt(s,e,n)),o=Ia(Yt(t,n,s)),a=Ia(Yt(t,n,e));return!!(i!==r&&o!==a||i===0&&Pa(s,t,e)||r===0&&Pa(s,n,e)||o===0&&Pa(t,s,n)||a===0&&Pa(t,e,n))}function Pa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ia(s){return s>0?1:s<0?-1:0}function L_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Ep(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Fo(s,e){return Yt(s.prev,s,s.next)<0?Yt(s,e,s.next)>=0&&Yt(s,s.prev,e)>=0:Yt(s,e,s.prev)<0||Yt(s,s.next,e)<0}function D_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Tp(s,e){let t=new Wh(s.i,s.x,s.y),n=new Wh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xd(s,e,t,n){let i=new Wh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Bo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function N_(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ao=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];qd(e),Yd(n,e);let o=e.length;t.forEach(qd);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Yd(n,t[l]);let a=y_.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function qd(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Yd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var _i=class s extends Mt{constructor(e=new vi([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new lt(i,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:U_,M,v=!1,U,C,L,I;m&&(M=m.getSpacedPoints(h),v=!0,f=!1,U=m.computeFrenetFrames(h,!1),C=new T,L=new T,I=new T),f||(g=0,d=0,x=0,y=0);let E=a.extractPoints(c),b=E.shape,z=E.holes;if(!Ao.isClockWise(b)){b=b.reverse();for(let D=0,H=z.length;D<H;D++){let A=z[D];Ao.isClockWise(A)&&(z[D]=A.reverse())}}let W=Ao.triangulateShape(b,z),Y=b;for(let D=0,H=z.length;D<H;D++){let A=z[D];b=b.concat(A)}function te(D,H,A){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(H,A)}let q=b.length,he=W.length;function $(D,H,A){let ae,j,ve,se=D.x-H.x,ze=D.y-H.y,be=A.x-D.x,R=A.y-D.y,w=se*se+ze*ze,V=se*R-ze*be;if(Math.abs(V)>Number.EPSILON){let J=Math.sqrt(w),re=Math.sqrt(be*be+R*R),Q=H.x-ze/J,He=H.y+se/J,we=A.x-R/re,De=A.y+be/re,ot=((we-Q)*R-(De-He)*be)/(se*R-ze*be);ae=Q+se*ot-D.x,j=He+ze*ot-D.y;let me=ae*ae+j*j;if(me<=2)return new ie(ae,j);ve=Math.sqrt(me/2)}else{let J=!1;se>Number.EPSILON?be>Number.EPSILON&&(J=!0):se<-Number.EPSILON?be<-Number.EPSILON&&(J=!0):Math.sign(ze)===Math.sign(R)&&(J=!0),J?(ae=-ze,j=se,ve=Math.sqrt(w)):(ae=se,j=ze,ve=Math.sqrt(w/2))}return new ie(ae/ve,j/ve)}let fe=[];for(let D=0,H=Y.length,A=H-1,ae=D+1;D<H;D++,A++,ae++)A===H&&(A=0),ae===H&&(ae=0),fe[D]=$(Y[D],Y[A],Y[ae]);let Me=[],ye,Ke=fe.concat();for(let D=0,H=z.length;D<H;D++){let A=z[D];ye=[];for(let ae=0,j=A.length,ve=j-1,se=ae+1;ae<j;ae++,ve++,se++)ve===j&&(ve=0),se===j&&(se=0),ye[ae]=$(A[ae],A[ve],A[se]);Me.push(ye),Ke=Ke.concat(ye)}for(let D=0;D<g;D++){let H=D/g,A=d*Math.cos(H*Math.PI/2),ae=x*Math.sin(H*Math.PI/2)+y;for(let j=0,ve=Y.length;j<ve;j++){let se=te(Y[j],fe[j],ae);_e(se.x,se.y,-A)}for(let j=0,ve=z.length;j<ve;j++){let se=z[j];ye=Me[j];for(let ze=0,be=se.length;ze<be;ze++){let R=te(se[ze],ye[ze],ae);_e(R.x,R.y,-A)}}}let ht=x+y;for(let D=0;D<q;D++){let H=f?te(b[D],Ke[D],ht):b[D];v?(L.copy(U.normals[0]).multiplyScalar(H.x),C.copy(U.binormals[0]).multiplyScalar(H.y),I.copy(M[0]).add(L).add(C),_e(I.x,I.y,I.z)):_e(H.x,H.y,0)}for(let D=1;D<=h;D++)for(let H=0;H<q;H++){let A=f?te(b[H],Ke[H],ht):b[H];v?(L.copy(U.normals[D]).multiplyScalar(A.x),C.copy(U.binormals[D]).multiplyScalar(A.y),I.copy(M[D]).add(L).add(C),_e(I.x,I.y,I.z)):_e(A.x,A.y,u/h*D)}for(let D=g-1;D>=0;D--){let H=D/g,A=d*Math.cos(H*Math.PI/2),ae=x*Math.sin(H*Math.PI/2)+y;for(let j=0,ve=Y.length;j<ve;j++){let se=te(Y[j],fe[j],ae);_e(se.x,se.y,u+A)}for(let j=0,ve=z.length;j<ve;j++){let se=z[j];ye=Me[j];for(let ze=0,be=se.length;ze<be;ze++){let R=te(se[ze],ye[ze],ae);v?_e(R.x,R.y+M[h-1].y,M[h-1].x+A):_e(R.x,R.y,u+A)}}}ee(),xe();function ee(){let D=i.length/3;if(f){let H=0,A=q*H;for(let ae=0;ae<he;ae++){let j=W[ae];ke(j[2]+A,j[1]+A,j[0]+A)}H=h+g*2,A=q*H;for(let ae=0;ae<he;ae++){let j=W[ae];ke(j[0]+A,j[1]+A,j[2]+A)}}else{for(let H=0;H<he;H++){let A=W[H];ke(A[2],A[1],A[0])}for(let H=0;H<he;H++){let A=W[H];ke(A[0]+q*h,A[1]+q*h,A[2]+q*h)}}n.addGroup(D,i.length/3-D,0)}function xe(){let D=i.length/3,H=0;Ne(Y,H),H+=Y.length;for(let A=0,ae=z.length;A<ae;A++){let j=z[A];Ne(j,H),H+=j.length}n.addGroup(D,i.length/3-D,1)}function Ne(D,H){let A=D.length;for(;--A>=0;){let ae=A,j=A-1;j<0&&(j=D.length-1);for(let ve=0,se=h+g*2;ve<se;ve++){let ze=q*ve,be=q*(ve+1),R=H+ae+ze,w=H+j+ze,V=H+j+be,J=H+ae+be;et(R,w,V,J)}}}function _e(D,H,A){l.push(D),l.push(H),l.push(A)}function ke(D,H,A){qe(D),qe(H),qe(A);let ae=i.length/3,j=_.generateTopUV(n,i,ae-3,ae-2,ae-1);P(j[0]),P(j[1]),P(j[2])}function et(D,H,A,ae){qe(D),qe(H),qe(ae),qe(H),qe(A),qe(ae);let j=i.length/3,ve=_.generateSideWallUV(n,i,j-6,j-3,j-2,j-1);P(ve[0]),P(ve[1]),P(ve[3]),P(ve[1]),P(ve[2]),P(ve[3])}function qe(D){i.push(l[D*3+0]),i.push(l[D*3+1]),i.push(l[D*3+2])}function P(D){r.push(D.x),r.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return z_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Bh[i.type]().fromJSON(i)),new s(n,e.options)}},U_={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ie(r,o),new ie(a,l),new ie(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],x=e[i*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ie(o,1-l),new ie(c,1-u),new ie(f,1-x),new ie(y,1-m)]:[new ie(a,1-l),new ie(h,1-u),new ie(d,1-x),new ie(g,1-m)]}};function z_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ol=class s extends Vh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var zr=class s extends Mt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/i,d=new T,x=new ie;for(let y=0;y<=i;y++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,h.push(x.x,x.y)}u+=f}for(let y=0;y<i;y++){let g=y*(n+1);for(let m=0;m<n;m++){let _=m+g,M=_,v=_+n+1,U=_+n+2,C=_+1;a.push(M,v,C),a.push(v,U,C)}}this.setIndex(a),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var kn=class s extends Mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new T,f=new T,d=[],x=[],y=[],g=[];for(let m=0;m<=n;m++){let _=[],M=m/n,v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let U=0;U<=t;U++){let C=U/t;u.x=-e*Math.cos(i+C*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(i+C*r)*Math.sin(o+M*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(C+v,1-M),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let M=h[m][_+1],v=h[m][_],U=h[m+1][_],C=h[m+1][_+1];(m!==0||o>0)&&d.push(M,v,C),(m!==n-1||l<Math.PI)&&d.push(v,U,C)}this.setIndex(d),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var al=class s extends Mt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new T,u=new T,f=new T;for(let d=0;d<=n;d++)for(let x=0;x<=i;x++){let y=x/i*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(y),u.y=(e+t*Math.cos(g))*Math.sin(y),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=i;x++){let y=(i+1)*d+x-1,g=(i+1)*(d-1)+x-1,m=(i+1)*(d-1)+x,_=(i+1)*d+x;o.push(y,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ll=class extends Vt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ge=class extends Nn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fp,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$t=class extends Ge{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return cn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function La(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function O_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function F_(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function $d(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Ap(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var hs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xh=class extends hs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fr,endingEnd:fr}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case dr:r=e,a=2*t-n;break;case Fa:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dr:o=e,l=2*n-t;break;case Fa:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-t)/(i-t),y=x*x,g=y*x,m=-f*g+2*f*y-f*x,_=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*x+1,M=(-1-d)*g+(1.5+d)*y+.5*x,v=d*g-d*y;for(let U=0;U!==a;++U)r[U]=m*o[h+U]+_*o[c+U]+M*o[l+U]+v*o[u+U];return r}},cl=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},qh=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=La(t,this.TimeBufferType),this.values=La(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:La(e.times,Array),values:La(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Sr:t=this.InterpolantFactoryMethodDiscrete;break;case Er:t=this.InterpolantFactoryMethodLinear;break;case jl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Er;case this.InterpolantFactoryMethodSmooth:return jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&O_(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===jl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let x=0;x!==n;++x){let y=t[u+x];if(y!==t[f+x]||y!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Er;var us=class extends Zn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Sr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Zn{};hl.prototype.ValueTypeName="color";var ki=class extends Zn{};ki.prototype.ValueTypeName="number";var Yh=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)zt.slerpFlat(r,0,o,c-a,o,c,l);return r}},oi=class extends Zn{InterpolantFactoryMethodLinear(e){return new Yh(this.times,this.values,this.getValueSize(),e)}};oi.prototype.ValueTypeName="quaternion";oi.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Zn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Sr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Zn{};Hi.prototype.ValueTypeName="vector";var ds=class{constructor(e="",t=-1,n=[],i=xu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Yn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(k_(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Zn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=F_(l);l=$d(l,1,h),c=$d(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ki(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,x,y){if(d.length!==0){let g=[],m=[];Ap(d,g,m,x),g.length!==0&&y.push(new u(f,g,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},x;for(x=0;x<f.length;x++)if(f[x].morphTargets)for(let y=0;y<f[x].morphTargets.length;y++)d[f[x].morphTargets[y]]=-1;for(let y in d){let g=[],m=[];for(let _=0;_!==f[x].morphTargets.length;++_){let M=f[x];g.push(M.time),m.push(M.morphTarget===y?1:0)}i.push(new ki(".morphTargetInfluence["+y+"]",g,m))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Hi,d+".position",f,"pos",i),n(oi,d+".quaternion",f,"rot",i),n(Hi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function B_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ki;case"vector":case"vector2":case"vector3":case"vector4":return Hi;case"color":return hl;case"quaternion":return oi;case"bool":case"boolean":return us;case"string":return fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function k_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=B_(s.type);if(s.times===void 0){let t=[],n=[];Ap(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ns={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ko=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],x=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null}}},H_=new ko,Vi=class{constructor(e){this.manager=e!==void 0?e:H_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},$h=class extends Error{constructor(e,t){super(e),this.response=t}},Ho=class extends Vi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ns.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:i});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ii[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,x=d!==0,y=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:M,value:v})=>{if(M)m.close();else{y+=v.byteLength;let U=new ProgressEvent("progress",{lengthComputable:x,loaded:y,total:d});for(let C=0,L=h.length;C<L;C++){let I=h[C];I.onProgress&&I.onProgress(U)}m.enqueue(v),_()}},M=>{m.error(M)})}}});return new Response(g)}else throw new $h(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(x=>d.decode(x))}}}).then(c=>{ns.add(e,c);let h=Ii[e];delete Ii[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ii[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ii[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Kh=class extends Vi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ns.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Po("img");function l(){h(),ns.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Or=class extends Vi{constructor(e){super(e)}load(e,t,n,i){let r=new mn,o=new Kh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Fr=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ul=class extends Fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lc=new Qe,Kd=new T,Zd=new T,Vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Io,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kd),Zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zd),t.updateMatrixWorld(),Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zh=class extends Vo{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Tr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Br=class extends Fr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Zh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Jd=new Qe,yo=new T,Dc=new T,Jh=class extends Vo{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),yo.setFromMatrixPosition(e.matrixWorld),n.position.copy(yo),Dc.copy(n.position),Dc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Dc),n.updateMatrixWorld(),i.makeTranslation(-yo.x,-yo.y,-yo.z),Jd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jd)}},kr=class extends Fr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},jh=class extends Vo{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new jh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ps=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},fl=class extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var dl=class extends Vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ns.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ns.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ns.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ns.add(e,l),r.manager.itemStart(e)}};var pl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=jd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function jd(){return performance.now()}var Qh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){zt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;zt.multiplyQuaternionsFlat(e,o,e,t,e,n),zt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},bu="\\[\\]\\.:\\/",V_=new RegExp("["+bu+"]","g"),wu="[^"+bu+"]",G_="[^"+bu.replace("\\.","")+"]",W_=/((?:WC+[\/:])*)/.source.replace("WC",wu),X_=/(WCOD+)?/.source.replace("WCOD",G_),q_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),Y_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),$_=new RegExp("^"+W_+X_+q_+Y_+"$"),K_=["material","materials","bones","map"],eu=class{constructor(e,t,n){let i=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(V_,"")}static parseTrackName(e){let t=$_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);K_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=eu;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tu=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:fr,endingEnd:fr};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Fm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case km:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case xu:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Bm;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Om){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=dr,i.endingEnd=dr):(e?i.endingStart=this.zeroSlopeAtStart?dr:fr:i.endingStart=Fa,t?i.endingEnd=this.zeroSlopeAtEnd?dr:fr:i.endingEnd=Fa)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Z_=new Float32Array(1),Go=class extends Fi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,x=h[d];if(x!==void 0)++x.referenceCount,o[u]=x;else{if(x=o[u],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,l,d));continue}let y=t&&t._propertyBindings[u].binding.parsedPath;x=new Qh(Dt.create(n,d,y),f.ValueTypeName,f.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,l,d),o[u]=x}a[u].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new cl(new Float32Array(2),new Float32Array(2),1,Z_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?ds.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=xu),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new tu(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?ds.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nu);function Sn(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Mt,c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let x=0;x<d.count;++x)u.push(d.getX(x)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Rp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let x=Rp(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function Rp(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Jt(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let x=0;x<t;x++){let y=h.getComponent(f,x);a.setComponent(f+u,x,y)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Su(s,e){if(e===up)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Xo||e===gl){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Xo)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var _l=class extends Vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Iu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ps.extractUrlBase(e);o=ps.resolveURL(c,this.path)}else o=ps.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ho(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Dp){try{o[pt.KHR_BINARY_GLTF]=new qu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Qu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case pt.KHR_MATERIALS_UNLIT:o[u]=new Cu;break;case pt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Yu(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:o[u]=new $u;break;case pt.KHR_MESH_QUANTIZATION:o[u]=new Ku;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function J_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ru=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ue(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],wn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Hr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new kr(h),c.distance=u;break;case"spot":c=new Br(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Gi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Cu=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return xt}extendParams(e,t,n){let i=[];e.color=new ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],wn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Zt))}return Promise.all(i)}},Pu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Iu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Du=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Nu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],wn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Zt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Uu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},zu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ue().setRGB(a[0],a[1],a[2],wn),Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Fu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ue().setRGB(a[0],a[1],a[2],wn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Zt)),Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},ku=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Hu=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Vu=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gu=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Wu=class{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Xu=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Jn.TRIANGLES&&c.mode!==Jn.TRIANGLE_STRIP&&c.mode!==Jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let x of u){let y=new Qe,g=new T,m=new zt,_=new T(1,1,1),M=new jt(x.geometry,x.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,y.compose(g,m,_));for(let v in l)if(v==="_COLOR_0"){let U=l[v];M.instanceColor=new yi(U.array,U.itemSize,U.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&x.geometry.setAttribute(v,l[v]);Xt.prototype.copy.call(M,x),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Dp="glTF",qo=12,Cp={JSON:1313821514,BIN:5130562},qu=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,qo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-qo,r=new DataView(e,qo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Cp.JSON){let c=new Uint8Array(e,qo+o,a);this.content=n.decode(c)}else if(l===Cp.BIN){let c=qo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Yu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Ju[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Ju[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Gr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let x in d.attributes){let y=d.attributes[x],g=l[x];g!==void 0&&(y.normalized=g)}u(d)},a,c,wn,f)})})}},$u=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ku=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},Ml=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,x=e*c,y=x-c,g=-2*d+3*f,m=d-f,_=1-g,M=m-f+u;for(let v=0;v!==a;v++){let U=o[y+v+a],C=o[y+v+l]*h,L=o[x+v+a],I=o[x+v]*h;r[v]=_*U+M*C+g*L+m*I}return r}},j_=new zt,Zu=class extends Ml{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return j_.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pp={9728:pn,9729:Mn,9984:cu,9985:Mo,9986:ur,9987:pi},Ip={33071:Ni,33648:Ro,10497:$n},Eu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ju={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Q_={CUBICSPLINE:void 0,LINEAR:Er,STEP:Sr},Tu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function eM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ge({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),s.DefaultMaterial}function Os(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function tM(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function nM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function iM(s){let e,t=s.extensions&&s.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Au(t.attributes):e=s.indices+":"+Au(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Au(s.targets[n]);return e}function Au(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ju(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var rM=new Qe,Qu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new J_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Or(this.options.manager):this.textureLoader=new dl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ho(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Os(r,a,i),Gi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ps.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Eu[i.type],a=Gr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Jt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Eu[i.type],c=Gr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,y,g;if(d&&d!==u){let m=Math.floor(f/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,M=t.cache.get(_);M||(y=new c(a,m*d,i.count*d/h),M=new Ir(y,d/h),t.cache.add(_,M)),g=new Ns(M,l,f%d/h,x)}else a===null?y=new c(i.count*l):y=new c(a,f,i.count*l),g=new Jt(y,l,x);if(i.sparse!==void 0){let m=Eu.SCALAR,_=Gr[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,U=new _(o[1],M,i.sparse.count*m),C=new c(o[2],v,i.sparse.count*l);a!==null&&(g=new Jt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let L=0,I=U.length;L<I;L++){let E=U[L];if(g.setX(E,C[L*l]),l>=2&&g.setY(E,C[L*l+1]),l>=3&&g.setZ(E,C[L*l+2]),l>=4&&g.setW(E,C[L*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=x}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Pp[f.magFilter]||Mn,h.minFilter=Pp[f.minFilter]||pi,h.wrapS=Ip[f.wrapS]||$n,h.wrapT=Ip[f.wrapT]||$n,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==pn&&h.minFilter!==Mn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let x=f;t.isImageBitmapLoader===!0&&(x=function(y){let g=new mn(y);g.needsUpdate=!0,f(g)}),t.load(ps.resolveURL(u,r.path),x,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Gi(u,o),u.userData.mimeType=o.mimeType||sM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Us,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Bi,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ge}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let u=i[pt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],wn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Zt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=nn);let h=r.alphaMode||Tu.OPAQUE;if(h===Tu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Tu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==xt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==xt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==xt){let u=r.emissiveFactor;a.emissive=new ue().setRGB(u[0],u[1],u[2],wn)}return r.emissiveTexture!==void 0&&o!==xt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Zt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Gi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Os(i,u,r),u})}createUniqueName(e){let t=Dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Lp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=iM(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Lp(new Mt,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?eM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,x=h.length;d<x;d++){let y=h[d],g=o[d],m,_=c[d];if(g.mode===Jn.TRIANGLES||g.mode===Jn.TRIANGLE_STRIP||g.mode===Jn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Ja(y,_):new ge(y,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Jn.TRIANGLE_STRIP?m.geometry=Su(m.geometry,gl):g.mode===Jn.TRIANGLE_FAN&&(m.geometry=Su(m.geometry,Xo));else if(g.mode===Jn.LINES)m=new Lr(y,_);else if(g.mode===Jn.LINE_STRIP)m=new ls(y,_);else if(g.mode===Jn.LINE_LOOP)m=new tl(y,_);else if(g.mode===Jn.POINTS)m=new Dr(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&nM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Gi(m,r),g.extensions&&Os(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,x=u.length;d<x;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Os(i,u[0],r),u[0];let f=new Ct;r.extensions&&Os(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,x=u.length;d<x;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new hn(pp.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new os(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Qe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ja(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],x=i.samplers[d.sampler],y=d.target,g=y.node,m=i.parameters!==void 0?i.parameters[x.input]:x.input,_=i.parameters!==void 0?i.parameters[x.output]:x.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(x),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],x=u[2],y=u[3],g=u[4],m=[];for(let _=0,M=f.length;_<M;_++){let v=f[_],U=d[_],C=x[_],L=y[_],I=g[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let E=n._createAnimationTracks(v,U,C,L,I);if(E)for(let b=0;b<E.length;b++)m.push(E[b])}return new ds(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,rM)});for(let d=0,x=u.length;d<x;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new No:c.length>1?h=new Ct:c.length===1?h=c[0]:h=new Xt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Gi(h,r),r.extensions&&Os(n,h,r),r.matrix!==void 0){let u=new Qe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ct;n.name&&(r.name=i.createUniqueName(n.name)),Gi(r,n),n.extensions&&Os(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof Nn||f instanceof mn)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];ms[r.path]===ms.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ms[r.path]){case ms.weights:c=ki;break;case ms.rotation:c=oi;break;case ms.position:case ms.scale:c=Hi;break;default:switch(n.itemSize){case 1:c=ki;break;case 2:case 3:default:c=Hi;break}break}let h=i.interpolation!==void 0?Q_[i.interpolation]:Er,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let x=new c(l[f]+"."+ms[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ju(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof oi?Zu:Ml;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function oM(s,e,t){let n=e.attributes,i=new Dn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new T(l[0],l[1],l[2]),new T(c[0],c[1],c[2])),a.normalized){let h=ju(Gr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new T,l=new T;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,x=f.max;if(d!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(x[2]))),f.normalized){let y=ju(Gr[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Bn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Lp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Ju[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ft.workingColorSpace!==wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),Gi(s,e),oM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?tM(s,e.targets,t):s})}var bl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},aM=new os(-1,1,1,-1,0,1),ef=class extends Mt{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}},lM=new ef,gs=class{constructor(e){this._mesh=new ge(lM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,aM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Wr=class extends Hn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Mi.clone(e.uniforms),this.material=new Vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new gs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Yo=class extends Hn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},wl=class extends Hn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Sl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ie);this._width=n.width,this._height=n.height,t=new Pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ai}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wr(bl),this.copyPass.material.blending=mi,this.clock=new pl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Yo!==void 0&&(o instanceof Yo?n=!0:o instanceof wl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var El=class extends Hn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ue}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var Np={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ue(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Xr=class s extends Hn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new ue(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Pn(r,o,{type:ai}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Pn(r,o,{type:ai});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Pn(r,o,{type:ai});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Np;this.highPassUniforms=Mi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Vt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=bl;this.copyUniforms=Mi.clone(h.uniforms),this.blendMaterial=new Vt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:rs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ue,this.oldClearAlpha=1,this.basic=new xt,this.fsQuad=new gs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ie(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Vt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Xr.BlurDirectionX=new ie(1,0);Xr.BlurDirectionY=new ie(0,1);var Up={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Tl=class extends Hn{constructor(){super();let e=Up;this.uniforms=Mi.clone(e.uniforms),this.material=new ll({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new gs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===su?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ru?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ou?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===au?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var $e=(s,e,t)=>s<e?e:s>t?t:s,Nt=(s,e,t)=>s+(e-s)*t,Te=(s=0,e=1)=>s+Math.random()*(e-s);var In=s=>s[Math.floor(Math.random()*s.length)],de=s=>-720+s*90,li=s=>$e(Math.round((s- -720)/90),0,16),qr=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s};function Al(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var En={DECO:0,DOWNTOWN:1,MIDTOWN:2,RESIDENTIAL:3,PORT:4,PARK:5};function Fs(s,e){return s<0||e<0||s>15||e>15?-1:s===8&&e===13||s===3&&e===6||s===11&&e===2?En.PARK:s>=13?En.DECO:s>=5&&s<=10&&e>=4&&e<=10?En.DOWNTOWN:s<=2?En.PORT:(s+e*3)%5===0||e>=12||e<=1?En.RESIDENTIAL:En.MIDTOWN}function Rl(s,e){if(s>732)return"Solana Beach";if(s<-770)return"Grassmarsh";if(e<-740||e>740||s<-740)return"Palmira Outskirts";let t=Math.floor((s- -720)/90),n=Math.floor((e- -720)/90),i=Fs($e(t,0,15),$e(n,0,15));return["Ocean Drive","Downtown Solana","Midtown",n>8?"Coral Gardens":"Palm Heights","Little Port","Bayfront Park"][i]||"Solana City"}var Yr=[16168648,16569765,10478552,12826354,16773304,16777215,16239075,11065584,16376520,12120264],$r=[16722570,2746367,11816447,16742938,4063134];var Kr=class s extends ge{constructor(){let e=s.SkyShader,t=new Vt({name:e.name,uniforms:Mi.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:bn,depthWrite:!1});super(new Ue(1,1,1),t),this.isSky=!0}};Kr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new T},up:{value:new T(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var gn=-.45,jn=[{x:1250,z:0,rx:175,rz:135,name:"Palmira Key"},{x:1255,z:345,rx:95,rz:75,name:"Isla Dorado"}],Ot={x0:724,x1:1082,z:0,half:8},yt={x:1255,z0:126,z1:276,half:7},tf=800,nf=885;function cM(s,e){let t=-9;for(let n of jn){let i=Math.sqrt(((s-n.x)/n.rx)**2+((e-n.z)/n.rz)**2),r=i<.86?0:i<1.12?-(i-.86)/.26*3.45:-3.45-(i-1.12)*6;t=Math.max(t,r)}return t}function Zr(s,e){if(s<tf)return 0;let t=s<nf?-(s-tf)/(nf-tf)*3.2:-3.2-Math.min(5,(s-nf)*.02);return s>980&&(t=Math.max(t,cM(s,e))),t}var Jr=(s,e)=>gn-Zr(s,e),sf=[{x0:Ot.x0,x1:Ot.x1,z0:-Ot.half,z1:Ot.half},{x0:yt.x-yt.half,x1:yt.x+yt.half,z0:yt.z0,z1:yt.z1},{x0:1396,x1:1470,z0:-3,z1:3,pier:!0},{x0:1418,x1:1421,z0:-40,z1:40,pier:!0},{x0:1448,x1:1451,z0:-40,z1:40,pier:!0}];function Cl(s,e){for(let t of sf)if(s>=t.x0&&s<=t.x1&&e>=t.z0&&e<=t.z1)return!0;return!1}function zp(){let s=(a,l,c)=>{let h=[];for(let[u,f,d]of c)for(let x=u;x<f;x+=d)h.push(x);return h.push(l),h},e=s(-3500,4500,[[-3500,600,100],[600,1600,6],[1600,4500,100]]),t=s(-3500,3500,[[-3500,-260,100],[-260,520,6],[520,3500,100]]),n=[],i=[];for(let a=0;a<t.length;a++)for(let l=0;l<e.length;l++)n.push(e[l],Zr(e[l],t[a]),t[a]);let r=e.length;for(let a=0;a<t.length-1;a++)for(let l=0;l<r-1;l++){let c=a*r+l,h=c+1,u=c+r,f=u+1;i.push(c,u,h,h,u,f)}let o=new Mt;return o.setAttribute("position",new lt(n,3)),o.setIndex(i),o.computeVertexNormals(),o}var hM={x0:700,x1:1800,z0:-700,z1:700};function Op(){let e=new Uint8Array(1048576),t=hM;for(let i=0;i<512;i++)for(let r=0;r<512;r++){let o=t.x0+(r+.5)/512*(t.x1-t.x0),a=t.z0+(i+.5)/512*(t.z1-t.z0),l=$e((gn-Zr(o,a))/6,0,1);e[(i*512+r)*4]=Math.round(l*255),e[(i*512+r)*4+3]=255}let n=new as(e,512,512);return n.magFilter=n.minFilter=Mn,n.needsUpdate=!0,n}var rf=`
float h12(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y);}
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h12(i),h12(i+vec2(1.,0.)),f.x),mix(h12(i+vec2(0.,1.)),h12(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){ float v=0.,a=.5; for(int i=0;i<4;i++){v+=a*vnoise(p);p*=2.03;a*=.5;} return v;}
`,Wt={uTime:{value:0},uNight:{value:0},uDusk:{value:0},uWet:{value:0},uCloud:{value:0},uFlash:{value:0}},of=class{constructor(){this.boxes=[],this.cell=40,this.grid=new Map}add(e,t,n,i,r,o){let a={minx:e,minz:t,maxx:n,maxz:i,h:r,tag:o,id:this.boxes.length};this.boxes.push(a);let l=this.cell;for(let c=Math.floor(e/l);c<=Math.floor(n/l);c++)for(let h=Math.floor(t/l);h<=Math.floor(i/l);h++){let u=c*10007+h,f=this.grid.get(u);f||this.grid.set(u,f=[]),f.push(a)}return a}near(e,t,n,i=[]){i.length=0;let r=this.cell,o=this._seen||(this._seen=new Set);o.clear();for(let a=Math.floor((e-n)/r);a<=Math.floor((e+n)/r);a++)for(let l=Math.floor((t-n)/r);l<=Math.floor((t+n)/r);l++){let c=this.grid.get(a*10007+l);if(c)for(let h of c)o.has(h.id)||(o.add(h.id),i.push(h))}return i}circle(e,t,n=0){let i=this.near(e.x,e.z,t+1,this._tmp||(this._tmp=[])),r=null;for(let o of i){if(o.h<n+.3)continue;let a=$e(e.x,o.minx,o.maxx),l=$e(e.z,o.minz,o.maxz),c=e.x-a,h=e.z-l,u=c*c+h*h;if(u<t*t){let f=Math.sqrt(u),d,x;if(f<1e-4){let g=e.x-o.minx,m=o.maxx-e.x,_=e.z-o.minz,M=o.maxz-e.z,v=Math.min(g,m,_,M);v===g?(d=-1,x=0,f=-g):v===m?(d=1,x=0,f=-m):v===_?(d=0,x=-1,f=-_):(d=0,x=1,f=-M)}else d=c/f,x=h/f;let y=t-f;e.x+=d*y,e.z+=x*y,r={nx:d,nz:x,depth:y,box:o}}}return r}los(e,t,n,i,r=2.5){let o=(e+n)/2,a=(t+i)/2,l=Math.hypot(n-e,i-t)/2,c=this.near(o,a,l,this._tmp2||(this._tmp2=[]));for(let h of c)if(!(h.h<r)&&uM(e,t,n,i,h))return!1;return!0}ray(e,t,n){let i=n,r=Math.ceil(n/30),o=new Set;for(let a=0;a<=r;a++){let l=e.x+t.x*a*30,c=e.z+t.z*a*30;for(let h of this.near(l,c,32,[])){if(o.has(h.id))continue;o.add(h.id);let u=fM(e,t,h);u<i&&(i=u)}if(i<a*30)break}return i}};function uM(s,e,t,n,i){let r=0,o=1,a=t-s,l=n-e,c=[-a,a,-l,l],h=[s-i.minx,i.maxx-s,e-i.minz,i.maxz-e];for(let u=0;u<4;u++)if(Math.abs(c[u])<1e-9){if(h[u]<0)return!1}else{let f=h[u]/c[u];if(c[u]<0){if(f>o)return!1;f>r&&(r=f)}else{if(f<r)return!1;f<o&&(o=f)}}return!0}function fM(s,e,t){let n=0,i=1/0,r=[t.minx,0,t.minz],o=[t.maxx,t.h,t.maxz],a=[s.x,s.y,s.z],l=[e.x,e.y,e.z];for(let c=0;c<3;c++)if(Math.abs(l[c])<1e-9){if(a[c]<r[c]||a[c]>o[c])return 1/0}else{let h=(r[c]-a[c])/l[c],u=(o[c]-a[c])/l[c];if(h>u&&([h,u]=[u,h]),n=Math.max(n,h),i=Math.min(i,u),n>i)return 1/0}return n}function Pl(s,e,t,n=!1){let i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"),s,e);let r=new cs(i);return r.colorSpace=Zt,r.anisotropy=4,n&&(r.wrapS=r.wrapT=$n),r}function Fp(s,e="#ff2a8a",t="Pacifico"){return Pl(1024,256,(n,i,r)=>{n.clearRect(0,0,i,r),n.font=`${t==="Pacifico"?130:150}px ${t}, 'Brush Script MT', cursive`,n.textAlign="center",n.textBaseline="middle",n.shadowColor=e,n.shadowBlur=40,n.fillStyle=e;for(let o=0;o<3;o++)n.fillText(s,i/2,r/2+8);n.shadowBlur=8,n.fillStyle="#fff",n.fillText(s,i/2,r/2+8)})}function Bp(s,e,t){let n=new of,i=Al(1987),r=(N=0,K=1)=>N+i()*(K-N),o={col:n,pois:[],parkingSpots:[],signs:[],scene:s},a=new Kr;a.scale.setScalar(9e3);let l=a.material.uniforms;l.turbidity.value=7,l.rayleigh.value=2.2,l.mieCoefficient.value=.006,l.mieDirectionalG.value=.86,l.uSkyGain={value:.6},a.material.fragmentShader=`uniform float uSkyGain;
`+a.material.fragmentShader.replace("gl_FragColor = vec4( retColor, 1.0 );","float sl = dot(retColor, vec3(0.299,0.587,0.114)); retColor = mix(vec3(sl), retColor, 1.35); gl_FragColor = vec4( retColor * uSkyGain, 1.0 );"),s.add(a);let c=new Pr,h=new Kr;h.scale.setScalar(9e3),h.material=a.material,c.add(h);let u=new Cr(e),f=null,d=new Hr(16777215,3);d.castShadow=!0,d.shadow.mapSize.set(2048,2048);let x=d.shadow.camera;x.left=-90,x.right=90,x.top=90,x.bottom=-90,x.near=1,x.far=600,d.shadow.bias=-5e-4,d.shadow.normalBias=.08,x.updateProjectionMatrix(),s.add(d,d.target);let y=new ul(12573951,9072469,.6);s.add(y),s.fog=new Ka(16763296,.0011);let g=new Mt,m=[];for(let N=0;N<2500;N++){let K=new T(r(-1,1),r(.05,1),r(-1,1)).normalize().multiplyScalar(5e3);m.push(K.x,K.y,K.z)}g.setAttribute("position",new lt(m,3));let _=new Us({color:16777215,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),M=new Dr(g,_);s.add(M);let v=new ge(new kn(70,16,16),new xt({color:16774880,fog:!1,transparent:!0}));s.add(v);let U=new Vt({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:Wt.uTime,uCloud:Wt.uCloud,uFlash:Wt.uFlash,uSunCol:{value:new ue},uShade:{value:new ue},uSunDir:{value:new T}},vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:rf+`uniform float uTime, uCloud, uFlash; uniform vec3 uSunCol, uShade, uSunDir; varying vec3 vW;
      void main(){ vec2 p=vW.xz*0.0009+vec2(uTime*0.004,0.); float n=fbm(p*1.0)+0.5*fbm(p*3.1+3.); float a=smoothstep(0.62-uCloud*0.55,1.05-uCloud*0.35,n);
      float edge=smoothstep(0.,1.,length(vW.xz)/5200.); a*=1.-edge; vec3 c=mix(uShade,uSunCol,smoothstep(0.6,1.1,n+0.2)*(1.-uCloud*0.7)); c=mix(c,c*0.55,uCloud*smoothstep(0.7,1.3,n)); c+=uFlash*vec3(0.8,0.85,1.); gl_FragColor=vec4(c,min(1.,a*(0.85+uCloud*0.15)));}`}),C=new ge(new xn(12e3,12e3),U);C.rotation.x=-Math.PI/2,C.position.y=700,C.renderOrder=-1,s.add(C);let L=new Uint8Array(16*16*4);for(let N=0;N<16;N++)for(let K=0;K<16;K++)L[(N*16+K)*4]=Fs(K,N);let I=new as(L,16,16);I.needsUpdate=!0,I.magFilter=I.minFilter=pn;let E=new Ge({color:16777215,roughness:.9});E.onBeforeCompile=N=>{N.uniforms.uDistrict={value:I},N.uniforms.uTime=Wt.uTime,N.uniforms.uNight=Wt.uNight,N.uniforms.uWet=Wt.uWet,N.vertexShader=`varying vec3 vWP;
`+N.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
 vWP = (modelMatrix*vec4(transformed,1.)).xyz;`),N.fragmentShader=`uniform sampler2D uDistrict; uniform float uTime, uNight, uWet; varying vec3 vWP;
`+rf+N.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p = vWP.xz; vec3 gc; float grough = 0.9; vec3 gEm = vec3(0.);
      float Sb=90., O=-720., CM=720.;
      bool inX = p.x > O-11. && p.x < CM+11.; bool inZ = p.y > O-11. && p.y < CM+11.;
      float lx = mod(p.x-O+Sb*.5,Sb)-Sb*.5, lz = mod(p.y-O+Sb*.5,Sb)-Sb*.5; float ax=abs(lx), az=abs(lz);
      bool rV = ax<6. && inZ && inX, rH = az<6. && inX && inZ, wV = ax<10. && inZ && inX, wH = az<10. && inX && inZ;
      float n = fbm(p*0.35), g = h12(floor(p*24.));
      if (p.x > ${732}.) {
        float hy = vWP.y;
        float wetT = smoothstep(-0.12, -0.42, hy + sin(p.y*0.04+uTime*0.5)*0.04);
        gc = mix(vec3(0.8,0.71,0.56), vec3(0.55,0.46,0.34), wetT)*(0.9+0.14*n+0.05*g);
        grough = mix(0.95,0.3,wetT);
        if (hy < -0.6) gc = mix(vec3(0.82,0.76,0.6), vec3(0.42,0.5,0.4), smoothstep(-0.6,-5.,hy))*(0.85+0.2*n);
        if (p.x > 1000.) {
          float e = min(length((p-vec2(1250.,0.))/vec2(175.,135.)), length((p-vec2(1255.,345.))/vec2(95.,75.)));
          if (e < 0.8) { gc = mix(vec3(0.24,0.4,0.14), vec3(0.38,0.47,0.2), fbm(p*0.05))*(0.75+0.45*fbm(p*2.5)); grough = 0.9; }
          else if (e < 0.86) gc = mix(gc, vec3(0.9,0.84,0.7), 0.5);
        }
        if (p.x < 748.) { gc = vec3(0.72,0.6,0.55)*(0.9+0.1*n); gc -= step(0.5,fract(p.y/2.4))*0.05; grough=0.8; }
      } else if (rV || rH) {
        gc = vec3(0.1,0.1,0.108)*(0.8+0.35*n) + g*0.025;
        grough = 0.78 - 0.3*smoothstep(0.58,0.78,fbm(p*0.07));
        if (!(rV && rH)) {
          float a = rV?ax:az, b = rV?az:ax, ac = rV?lx:lz;
          if (b>6.8 && b<9.6 && fract(ac/1.1)<0.55) gc = vec3(0.8);
          else if (b>10.2 && b<10.7 && a<5.6) gc = vec3(0.78);
          else if (b>10.7 && abs(a-0.2)<0.08) gc = vec3(0.85,0.62,0.08);
          else if (abs(a-5.5)<0.07) gc = vec3(0.72);
        }
      } else if (wV || wH) {
        float a = min(wV?ax:99., wH?az:99.);
        gc = vec3(0.5,0.48,0.45)*(0.88+0.14*n);
        vec2 t = fract(p/2.); gc *= 1. - 0.12*min(step(t.x,0.03)+step(t.y,0.03),1.);
        if (a < 6.4) gc = vec3(0.6,0.58,0.55);
        grough = 0.85;
      } else {
        vec2 bi = floor((p-O)/Sb); float dist = 255.;
        if (bi.x>=0. && bi.x<16. && bi.y>=0. && bi.y<16.) dist = floor(texture2D(uDistrict,(bi+0.5)/16.).r*255.+0.5);
        vec3 grass = mix(vec3(0.22,0.36,0.12), vec3(0.36,0.45,0.18), fbm(p*0.05))*(0.75+0.45*fbm(p*2.5));
        if (dist > 250.) {
          gc = mix(vec3(0.3,0.37,0.18), vec3(0.47,0.42,0.3), fbm(p*0.015))*(0.85+0.2*n);
          if (p.x < -770.) gc = mix(gc, vec3(0.16,0.2,0.1), smoothstep(-770.,-790.,p.x));
        } else if (dist < 0.5) { gc = vec3(0.7,0.6,0.55)*(0.9+0.1*n); vec2 t=fract(p/1.5); gc*=1.-0.08*min(step(t.x,0.05)+step(t.y,0.05),1.); grough=0.7; }
        else if (dist < 1.5) { gc = vec3(0.52,0.52,0.51)*(0.9+0.1*n); vec2 t=fract(p/3.); gc*=1.-0.1*min(step(t.x,0.03)+step(t.y,0.03),1.); grough=0.6; }
        else if (dist < 2.5) { gc = mix(vec3(0.6,0.58,0.55), grass, step(0.55,fbm(p*0.04))); }
        else if (dist < 3.5) { gc = grass; float drive = step(abs(fract((p.x-O)/18.)-0.5),0.06); gc = mix(gc, vec3(0.55,0.53,0.5), drive*0.0); }
        else if (dist < 4.5) { gc = vec3(0.5,0.5,0.48)*(0.75+0.35*n); gc *= 1.-0.25*step(0.97,vnoise(p*1.7)); }
        else { gc = grass*1.08; float path = smoothstep(2.2,1.6,abs(length(fract((p-O)/Sb)-0.5)*Sb-18.)); gc = mix(gc, vec3(0.78,0.7,0.6), path); }
      }
      // street light pools
      float pz = mod(p.y-O+15.,30.)-15., px = mod(p.x-O+15.,30.)-15.;
      float d1 = length(vec2(ax-7.5, pz)), d2 = length(vec2(az-7.5, px));
      float pool = (ax<12. && az>12. && inZ && inX ? exp(-d1*d1/28.) : 0.) + (az<12. && ax>12. && inX && inZ ? exp(-d2*d2/28.) : 0.);
      gEm = vec3(1.,0.7,0.4)*pool*uNight*0.2;
      float puddle = smoothstep(0.52, 0.62, fbm(p*0.09+3.1));
      float wetK = uWet * (p.x > ${732}. ? 0.3 : 1.);
      gc *= 1. - 0.32*wetK; grough = mix(grough, mix(0.28, 0.04, puddle), wetK);
      gEm *= 1. + wetK*1.5;
      diffuseColor.rgb = gc;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = grough;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += gEm;`)};let b=new ge(zp(),E);b.receiveShadow=!0,s.add(b);let z=t.waterNormals;z.wrapS=z.wrapT=$n,z.repeat.set(1,1);function X(N,K,Se,le){let Ve=new Ge({color:16777215,roughness:.06,metalness:0,normalMap:z,normalScale:new ie(.35,.35)});Ve.onBeforeCompile=Je=>{Je.uniforms.uTime=Wt.uTime,Je.vertexShader=`varying vec3 vWP;
`+Je.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
 vWP=(modelMatrix*vec4(transformed,1.)).xyz;`),Je.fragmentShader=`uniform float uTime; varying vec3 vWP;
`+Je.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float dd = clamp(abs(vWP.x-(${Se}.))/260.,0.,1.);
          diffuseColor.rgb = mix(vec3(${K}), vec3(${N}), dd);`).replace("#include <normal_fragment_maps>",`
          vec2 wuv = vWP.xz*0.018;
          vec3 n1 = texture2D(normalMap, wuv + vec2(uTime*0.012, uTime*0.008)).xyz*2.-1.;
          vec3 n2 = texture2D(normalMap, wuv*2.3 - vec2(uTime*0.017, -uTime*0.01)).xyz*2.-1.;
          vec3 mapN = normalize(vec3((n1.xy+n2.xy)*normalScale, 1.));
          normal = normalize(tbn * mapN);`)};let We=new ge(new xn(Math.abs(le-Se),7e3,1,1),Ve);return We.rotation.x=-Math.PI/2,We.position.set((Se+le)/2,.12,0),We.receiveShadow=!0,We.geometry.computeTangents?.(),s.add(We),We}{let N=Op(),K=new Ge({color:16777215,roughness:.05,metalness:0,normalMap:z,normalScale:new ie(.3,.3),transparent:!0,depthWrite:!0});K.onBeforeCompile=le=>{le.uniforms.uTime=Wt.uTime,le.uniforms.uDepth={value:N},le.vertexShader=`varying vec3 vWP;
`+le.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
 vWP=(modelMatrix*vec4(transformed,1.)).xyz;`),le.fragmentShader=`uniform float uTime; uniform sampler2D uDepth; varying vec3 vWP;
`+le.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          vec2 duv = (vWP.xz - vec2(700.,-700.)) / vec2(1100.,1400.);
          float dep = (duv.x>0. && duv.x<1. && duv.y>0. && duv.y<1.) ? texture2D(uDepth, duv).r : 1.;
          vec3 wc = mix(vec3(0.2,0.8,0.74), vec3(0.04,0.45,0.56), smoothstep(0.,0.2,dep));
          wc = mix(wc, vec3(0.02,0.13,0.25), smoothstep(0.18,0.75,dep));
          float foam = smoothstep(0.05,0.0,dep) * (0.55+0.45*sin(uTime*1.7 + vWP.x*0.45 + vWP.z*0.13)) + smoothstep(0.02,0.,dep);
          foam = clamp(foam, 0., 1.);
          diffuseColor.rgb = mix(wc, vec3(1.), foam*0.8);
          diffuseColor.a = clamp(mix(0.5, 0.97, smoothstep(0.,0.22,dep)) + foam*0.4, 0., 1.);`).replace("#include <normal_fragment_maps>",`
          vec2 wuv = vWP.xz*0.02;
          vec3 n1 = texture2D(normalMap, wuv + vec2(uTime*0.013, uTime*0.009)).xyz*2.-1.;
          vec3 n2 = texture2D(normalMap, wuv*2.4 - vec2(uTime*0.018, -uTime*0.011)).xyz*2.-1.;
          vec3 mapN = normalize(vec3((n1.xy+n2.xy)*normalScale, 1.));
          normal = normalize(tbn * mapN);`)};let Se=new ge(new xn(3800,7e3),K);Se.rotation.x=-Math.PI/2,Se.position.set(2600,gn,0),Se.renderOrder=2,Se.receiveShadow=!0,s.add(Se),o.oceanMat=K}X("0.05,0.09,0.05","0.12,0.18,0.1",-790,-4200);let W=[],Y=[],te=[],q=[],he=[],$=[],fe=()=>new ue(Yr[Math.floor(i()*Yr.length)]),Me=(N,K,Se,le)=>Y.some(Ve=>N<Ve[2]+2&&Se>Ve[0]-2&&K<Ve[3]+2&&le>Ve[1]-2);function ye(N,K,Se,le,Ve,We,Je,Lt=Math.floor(i()*5)){let _t={x:(N+Se)/2,z:(K+le)/2,w:Se-N,d:le-K,h:Ve,color:We,style:Je,seed:i()*100,acc:Lt};return W.push(_t),n.add(N,K,Se,le,Ve,"bld"),_t}let Ke={store:"Monoton",respray:"Bungee",clothes:"Pacifico",hospital:"Bungee",police:"Bungee",garage:"Bungee",safe:"Pacifico"},ht=[{type:"store",name:"Kwik Stop",bi:13,bj:7,sign:"KWIK STOP",c:"#29e7ff"},{type:"store",name:"Kwik Stop",bi:4,bj:10,sign:"KWIK STOP",c:"#29e7ff"},{type:"store",name:"Kwik Stop",bi:11,bj:12,sign:"KWIK STOP",c:"#29e7ff"},{type:"store",name:"Kwik Stop",bi:7,bj:2,sign:"KWIK STOP",c:"#29e7ff"},{type:"respray",name:"Spray Bros",bi:2,bj:8,sign:"SPRAY BROS",c:"#ff7a1a"},{type:"respray",name:"Spray Bros",bi:12,bj:14,sign:"SPRAY BROS",c:"#ff7a1a"},{type:"clothes",name:"Thread Haus",bi:14,bj:3,sign:"Thread Haus",c:"#ff2a8a"},{type:"clothes",name:"Thread Haus",bi:5,bj:13,sign:"Thread Haus",c:"#ff2a8a"},{type:"hospital",name:"Solana General",bi:9,bj:11,sign:"SOLANA GENERAL",c:"#ffffff"},{type:"police",name:"Solana PD",bi:6,bj:12,sign:"SOLANA PD",c:"#4d8bff"},{type:"garage",name:"Docks Garage",bi:1,bj:4,sign:"DOCKS GARAGE",c:"#3dff9e"},{type:"safe",name:"Rafa's Place",bi:12,bj:9,sign:"Casa Rafa",c:"#ffcf5a"},{type:"safe",name:"Frida's Place",bi:4,bj:4,sign:"Casa Frida",c:"#ffcf5a"}];for(let N of ht){let K=de(N.bi)+10,Se=de(N.bj)+10,le=N.type==="hospital"||N.type==="police",Ve=le?30:N.type==="respray"||N.type==="garage"?24:16,We=le?34:16,Je=N.type==="hospital"?34:N.type==="police"?14:N.type==="safe"?18:N.type==="respray"||N.type==="garage"?9:6;Y.push([K,Se+4,K+Ve,Se+4+We]);let Lt=N.type==="respray"||N.type==="garage"?3:N.type==="hospital"?1:0,_t=new ue(N.type==="store"?16053488:N.type==="police"?9082797:N.type==="hospital"?14674158:N.type==="clothes"?16168648:N.type==="safe"?16569765:9080724);ye(K,Se+4,K+Ve,Se+4+We,Je,_t,Lt,1);let st=new T(K-3,0,Se+4+We/2);o.pois.push({...N,pos:st,face:new T(K,Je-1.6,Se+4+We/2),h:Je});let rt=Fp(N.sign,N.c,Ke[N.type]),je=new xt({map:rt,transparent:!0,toneMapped:!1,depthWrite:!1,fog:!0}),Ye=new ge(new xn(Math.min(We*.9,14),Math.min(We*.9,14)/4),je);Ye.position.set(K-.15,Math.min(Je-1.2,5.2),Se+4+We/2),Ye.rotation.y=-Math.PI/2,s.add(Ye),o.signs.push(je)}let ee=["Hotel Solana","Flamingo","The Coral","Palmira","Casa Blanca","Neon Tide","Starlite","Marisol","La Perla","Seashell","Tropicana Rosa","El Dorado","Moonglow","Bahia"],xe=0;for(let N=0;N<16;N++)for(let K=0;K<16;K++){let Se=Fs(K,N),le=de(K)+10,Ve=de(K+1)-10,We=de(N)+10,Je=de(N+1)-10,Lt=(le+Ve)/2,_t=(We+Je)/2;if(Se!==En.PARK){if(Se===En.DECO){for(let st of[0,1]){let rt=We;for(;rt<Je-8;){let je=Math.min(r(14,24),Je-rt),Ye=rt,S=rt+je-r(1.5,3);rt+=je;let O=st?Lt+1:le,k=st?Ve:Lt-1;if(Me(O,Ye,k,S))continue;let F=Math.floor(r(2,7))*3.6+1.8,ce=ye(O,Ye,k,S,F,fe(),0),Ee=st?k+.12:O-.12,oe=$r[Math.floor(i()*$r.length)];if(q.push({x:Ee,y:F-.5,z:(Ye+S)/2,sx:.18,sy:.18,sz:S-Ye,c:oe}),i()<.6&&(q.push({x:Ee,y:F/2+1,z:Ye+.2,sx:.18,sy:F-2,sz:.18,c:oe}),q.push({x:Ee,y:F/2+1,z:S-.2,sx:.18,sy:F-2,sz:.18,c:oe})),st===1&&K===15&&i()<.75){let pe=ee[xe++%ee.length],Pe=Fp(pe,"#"+new ue(oe).getHexString(),"Pacifico"),Be=new xt({map:Pe,transparent:!0,toneMapped:!1,depthWrite:!1}),Ie=Math.min(S-Ye-1,12),gt=new ge(new xn(Ie,Ie/4),Be);gt.position.set(k+.25,Math.min(F-2.4,9),(Ye+S)/2),gt.rotation.y=Math.PI/2,s.add(gt),o.signs.push(Be)}}}continue}if(Se===En.DOWNTOWN){let st=Math.hypot(K-7.5,N-7)/5,rt=i()<.5?1:2;for(let je=0;je<rt;je++){let Ye=rt===1?r(32,46):r(22,30),S=rt===1?r(32,46):r(24,50),O=rt===1?Lt+r(-8,8):je===0?le+2+Ye/2:Ve-2-Ye/2,k=_t+r(-8,8),G=$e(O-Ye/2,le,Ve),F=$e(O+Ye/2,le,Ve),ce=$e(k-S/2,We,Je),Ee=$e(k+S/2,We,Je);if(Me(G,ce,F,Ee))continue;let oe=Math.round((r(50,120)+(1-$e(st,0,1))*r(40,130))/3.8)*3.8,pe=[7321558,10146260,13219226,12109004,8366281,14729384],Pe=ye(G,ce,F,Ee,oe,new ue(pe[Math.floor(i()*pe.length)]),1);if(oe>110&&$.push([Pe.x,oe,Pe.z]),i()<.5){let Be=(F-G)*.6,Ie=(Ee-ce)*.6;W.push({x:Pe.x,z:Pe.z,w:Be,d:Ie,h:oe+r(8,20),color:Pe.color,style:1,seed:i()*100,acc:1})}}continue}if(Se===En.PORT){for(let[st,rt]of[[We,_t-2],[_t+2,Je]])if(!Me(le+2,st,Ve-2,rt))if(i()<.75)ye(le+r(0,6),st,Ve-r(0,6),rt,r(9,15),new ue([9212825,7311270,10976098,12763832][Math.floor(i()*4)]),3);else for(let je=0;je<8;je++){let Ye=le+8+je%4*14,S=st+6+Math.floor(je/4)*6,O=Math.floor(r(1,4))*2.6;he.push([Ye,S,O]),n.add(Ye-6,S-1.25,Ye+6,S+1.25,O,"cont")}continue}if(Se===En.RESIDENTIAL){for(let st=0;st<3;st++)for(let rt=0;rt<3;rt++){if(i()<.12)continue;let je=r(10,14),Ye=r(10,14),S=le+4+st*22+je/2+r(-1,1),O=We+4+rt*22+Ye/2+r(-1,1);if(Me(S-je/2,O-Ye/2,S+je/2,O+Ye/2))continue;let k=i()<.3?6.6:3.6,G=ye(S-je/2,O-Ye/2,S+je/2,O+Ye/2,k,fe(),2);te.push({x:S,z:O,w:je+.8,d:Ye+.8,y:k,c:i()<.6?12080954:5922662,rot:i()<.5}),n.boxes[n.boxes.length-1].h=k+3}continue}for(let st=0;st<2;st++)for(let rt=0;rt<3;rt++){if(i()<.1)continue;let je=le+st*36+r(0,3),Ye=je+r(26,33),S=We+rt*24+r(0,2),O=S+r(16,21);if(Me(je,S,Ye,O))continue;let k=i()<.25,G=k?Math.round(r(20,48)/3.8)*3.8:Math.floor(r(2,9))*3.6+1.8;ye(je,S,Math.min(Ye,Ve),Math.min(O,Je),G,k?new ue(10146260):fe(),k?1:0)}}}{let N=jn[0],K=ye(N.x-18,N.z-14,N.x+18,N.z+14,64.6,new ue(10146260),1);$.push([K.x,K.h,K.z]);let Se=(je,Ye,S,O)=>{let k=Math.hypot((je-N.x)/N.rx,(Ye-N.z)/N.rz);return k>.78||k>.52&&k<.72||Math.abs(Ye)<14&&je<N.x||Math.abs(je-1255)<12&&Ye>30||Math.abs(je-N.x)<30&&Math.abs(Ye-N.z)<26?!1:!n.near(je,Ye,16).some(G=>je-S/2<G.maxx+3&&je+S/2>G.minx-3&&Ye-O/2<G.maxz+3&&Ye+O/2>G.minz-3)};for(let je=0;je<140;je++){let Ye=i()*Math.PI*2,S=i()<.5?r(.3,.5):r(.72,.78),O=N.x+Math.cos(Ye)*N.rx*S,k=N.z+Math.sin(Ye)*N.rz*S,G=r(11,15),F=r(11,15);if(!Se(O,k,G,F))continue;let ce=i()<.5?6.6:3.6;ye(O-G/2,k-F/2,O+G/2,k+F/2,ce,fe(),2),te.push({x:O,z:k,w:G+.8,d:F+.8,y:ce,c:i()<.7?12607550:15921902,rot:i()<.5}),n.boxes[n.boxes.length-1].h=ce+3}let le=jn[1];ye(le.x-24,le.z+2,le.x+24,le.z+30,10.5,new ue(16184558),0,4),ye(le.x-14,le.z+8,le.x+14,le.z+26,17.7,new ue(16184558),0,4);let Ve=le.x-58,We=le.x+58,Je=le.z-42,Lt=le.z+50,_t=new ue(15327956);ye(Ve,Je,le.x-7,Je+1,3,_t,4),ye(le.x+7,Je,We,Je+1,3,_t,4),ye(Ve,Lt-1,We,Lt,3,_t,4),ye(Ve,Je,Ve+1,Lt,3,_t,4),ye(We-1,Je,We,Lt,3,_t,4),o.mansion={x:le.x,z:le.z,gate:{x:le.x,z:Je-4},door:{x:le.x,z:le.z},ledger:new T(le.x+30,0,le.z+16)};let st=new ge(new xn(22,9),new Ge({color:4182758,roughness:.05,metalness:.1,emissive:674389,emissiveIntensity:.6}));st.rotation.x=-Math.PI/2,st.position.set(le.x,.06,le.z-16),s.add(st);let rt=new ge(new xn(30,15),new Ge({color:15260870,roughness:.8}));rt.rotation.x=-Math.PI/2,rt.position.set(le.x,.04,le.z-16),s.add(rt),ye(-772,372,-760,376,3.2,new ue(14472900),3,1),o.trailer={x:-756,z:374},o.marina={x:1400,z:0}}let Ne=new Ue(1,1,1);Ne.translate(0,.5,0);let _e=new fl;_e.index=Ne.index;for(let N in Ne.attributes)_e.setAttribute(N,Ne.attributes[N]);let ke=new Float32Array(W.length*3),et=new Float32Array(W.length*4);W.forEach((N,K)=>{ke.set([N.color.r,N.color.g,N.color.b],K*3),et.set([N.style,N.seed,N.h,N.acc],K*4)}),Ne.setAttribute("aColor",new yi(ke,3)),Ne.setAttribute("aData",new yi(et,4));let qe=new Ge({color:16777215,roughness:.8});qe.onBeforeCompile=N=>{N.uniforms.uNight=Wt.uNight,N.uniforms.uTime=Wt.uTime,N.vertexShader=`attribute vec3 aColor; attribute vec4 aData; varying vec3 vWP; varying vec3 vON; varying vec3 vCol; varying vec4 vData;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vON = normal; vCol = aColor; vData = aData;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 wq = vec4(transformed,1.);
        #ifdef USE_INSTANCING
          wq = instanceMatrix * wq;
        #endif
        vWP = (modelMatrix*wq).xyz;`),N.fragmentShader=`uniform float uNight, uTime; varying vec3 vWP; varying vec3 vON; varying vec3 vCol; varying vec4 vData;
`+rf+`
      float ih(vec2 p, float s){ ivec2 i = ivec2(floor(p)) + ivec2(32768); uvec2 q = uvec2(i); uint n = q.x * 1597334677u ^ q.y * 3812015801u ^ uint(s*1000.) * 2654435761u; n ^= n >> 15u; n *= 2246822519u; n ^= n >> 13u; n *= 3266489917u; n ^= n >> 16u; return float(n & 16777215u) / 16777216.; }
    vec3 accent(float a){ if(a<0.5) return vec3(0.95,0.35,0.55); if(a<1.5) return vec3(0.2,0.75,0.8); if(a<2.5) return vec3(1.,0.85,0.55); if(a<3.5) return vec3(0.55,0.4,0.85); return vec3(1.,1.,1.); }
    `+N.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float style = vData.x, seed = vData.y, H = vData.z, acc = vData.w;
        vec3 wall = vCol, bc = wall; float bR = 0.85, bM = 0.0; vec3 bE = vec3(0.);
        if (vON.y > 0.5) { bc = vec3(0.34,0.33,0.31)*(0.8+0.25*h12(floor(vWP.xz*2.))); bR = 0.95; }
        else if (vON.y < -0.5) { bc = vec3(0.2); }
        else {
          float u = abs(vON.x)>0.5 ? vWP.z : vWP.x; float v = vWP.y;
          float nz = fbm(vec2(u,v)*0.5);
          vec2 cs = style < 0.5 ? vec2(3.0,3.6) : style < 1.5 ? vec2(1.6,3.8) : style < 2.5 ? vec2(4.2,3.2) : vec2(4.,30.);
          vec2 c = vec2(u, v - (style < 0.5 ? 0.6 : 0.)) / cs; vec2 f = fract(c); vec2 wid = floor(c);
          vec2 fw = fwidth(c) * 1.2 + 1e-4;
          float far = smoothstep(0.12, 0.45, max(fw.x, fw.y));
          #define BOX(lo,hi,x,w) (smoothstep(lo-w,lo+w,x)*(1.-smoothstep(hi-w,hi+w,x)))
          float wm = 0.; float kind = 0.; vec3 base = wall*(0.92+0.1*nz);
          if (style > 3.5) { base = wall*(0.88+0.14*nz); wm = 0.; }
          else if (style < 0.5) {
            bool groundF = v < 4.2;
            wm = BOX(0.22,0.78,f.x,fw.x) * BOX(0.24,0.8,f.y,fw.y) * step(v, H-1.8) * (groundF ? 0. : 1.);
            wm = mix(wm, 0.3*step(v,H-1.8)*(groundF?0.:1.), far);
            if (!groundF && v < H-1.8) base *= 1. - 0.18*BOX(0.86,1.0,f.y,fw.y)*(1.-far);
            if (v > H-1.5) base = mix(wall, accent(acc), 0.8);
            if (groundF) { float g = fract(u/6.); float gm = BOX(0.08,0.92,g,fwidth(u/6.)) * BOX(0.35,3.4,v,0.02); if (gm > 0.01) { wm = gm; kind = 1.; wid = vec2(floor(u/6.), -1.); } else base *= 0.85; }
          } else if (style < 1.5) {
            float glass = BOX(0.06,1.0,f.x,fw.x) * BOX(0.22,1.0,f.y,fw.y);
            glass = mix(glass, 0.72, far);
            base = mix(wall*0.32, wall*0.25+0.03, step(f.y,0.22));
            base = mix(base, wall*0.3, far);
            wm = glass; kind = 2.; wid = floor(vec2(u/3.2, v/3.8));
            bR = 0.4; bM = 0.6;
          } else if (style < 2.5) {
            wm = BOX(0.32,0.68,f.x,fw.x) * BOX(0.3,0.78,f.y,fw.y); wm = mix(wm, 0.13, far);
          } else {
            base = wall*(0.82+0.16*sin(u*7.5)*(1.-far)) * (0.85+0.2*nz);
            wm = (v > H-3. && v < H-1.4) ? BOX(0.15,0.85,f.x,fw.x) : 0.; wid = vec2(floor(c.x), 3.);
            if (fract(u/14.) < 0.32 && v < 5.) base = vec3(0.42,0.43,0.44)*(0.9+0.1*step(0.5,fract(v*2.5)));
          }
          float r = ih(wid, seed);
          float lit = step(1.0 - 0.36*uNight, r) * uNight;
          vec3 gcol = kind > 1.5 ? mix(vec3(0.03,0.07,0.1), wall*0.35, 0.35) : kind > 0.5 ? vec3(0.16,0.13,0.1) : vec3(0.07,0.1,0.13);
          vec3 warm = mix(vec3(1.,0.72,0.42), vec3(0.85,0.9,1.), step(0.75, ih(wid+vec2(17.,3.), seed)));
          vec3 em = warm * lit * (0.25 + 0.9*ih(wid+vec2(5.,29.), seed)) * (kind>1.5 ? 0.45 : kind>0.5 ? 0.9 : 0.9);
          bc = mix(base, gcol, wm);
          bR = mix(bR, kind > 1.5 ? 0.05 : 0.1, wm); bM = mix(bM, kind > 1.5 ? 0.95 : 0.7, wm);
          bE = em * wm;
          bc *= 0.62 + 0.38*smoothstep(0., 3., v);
        }
        diffuseColor.rgb = bc;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = bR;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor = bM;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += bE;`)};let P=new jt(Ne,qe,W.length),D=new Qe,H=new zt,A=new T,ae=new T;W.forEach((N,K)=>{D.compose(A.set(N.x,0,N.z),H.identity(),ae.set(N.w,N.h,N.d)),P.setMatrixAt(K,D)}),P.castShadow=!0,P.receiveShadow=!0,P.frustumCulled=!1,s.add(P),o.buildings=W;let j=new vi;j.moveTo(-.5,0),j.lineTo(.5,0),j.lineTo(0,.38),j.lineTo(-.5,0);let ve=new _i(j,{depth:1,bevelEnabled:!1});ve.translate(0,0,-.5);let se=new jt(ve,new Ge({roughness:.8}),te.length);te.forEach((N,K)=>{D.compose(A.set(N.x,N.y,N.z),H.setFromAxisAngle(new T(0,1,0),N.rot?Math.PI/2:0),ae.set(N.rot?N.d:N.w,Math.min(N.w,N.d)*.9,N.rot?N.w:N.d)),se.setMatrixAt(K,D),se.setColorAt(K,new ue(N.c))}),se.castShadow=se.receiveShadow=!0,s.add(se);let ze=new xt({color:16777215,toneMapped:!1}),be=new jt(new Ue(1,1,1),ze,q.length);q.forEach((N,K)=>{D.compose(A.set(N.x,N.y,N.z),H.identity(),ae.set(N.sx,N.sy,N.sz)),be.setMatrixAt(K,D),be.setColorAt(K,new ue(N.c))}),s.add(be),o.neonMat=ze;let R=new jt(new Ue(12,2.6,2.5),new Ge({roughness:.6,metalness:.3}),he.reduce((N,K)=>N+Math.round(K[2]/2.6),0)),w=0,V=[12597547,2388387,1999945,14059792,8207512,15132390];for(let N of he)for(let K=0;K<Math.round(N[2]/2.6);K++)D.compose(A.set(N[0],1.3+K*2.6,N[1]),H.identity(),ae.set(1,1,1)),R.setMatrixAt(w,D),R.setColorAt(w++,new ue(V[Math.floor(i()*V.length)]));R.castShadow=R.receiveShadow=!0,s.add(R);let J=new xt({color:16719904,toneMapped:!1}),re=new jt(new kn(.8,8,6),J,Math.max(1,$.length*1));$.forEach((N,K)=>{D.compose(A.set(N[0],N[1]+22,N[2]),H.identity(),ae.set(1,1,1)),re.setMatrixAt(K,D)}),s.add(re),o.antennaMat=J;let Q=new jt(new Gt(.25,.5,22,6),new Ge({color:7829367,metalness:.8,roughness:.4}),Math.max(1,$.length));$.forEach((N,K)=>{D.compose(A.set(N[0],N[1]+11,N[2]),H.identity(),ae.set(1,1,1)),Q.setMatrixAt(K,D)}),s.add(Q);let He=[],we=(N,K)=>{n.near(N,K,2).some(Se=>N>Se.minx-1.5&&N<Se.maxx+1.5&&K>Se.minz-1.5&&K<Se.maxz+1.5)||He.push([N,K])};for(let N=-760;N<760;N+=13)we(de(16)+8.5,N+r(-1,1)),we(de(16)-8.5,N+6+r(-1,1)),we(758+r(-3,3),N+r(-4,4)),i()<.35&&we(r(770,825),N+r(-6,6));for(let N=0;N<17;N++)for(let K=0;K<16;K++)if(N%3===1||N>=13)for(let le=16;le<75;le+=18)we(de(N)+8.5,de(K)+le),we(de(N)-8.5,de(K)+le+9);for(let N=0;N<16;N++)for(let K=0;K<16;K++){let Se=Fs(K,N),le=de(K)+12,Ve=de(N)+12,We=Se===En.PARK?26:Se===En.RESIDENTIAL?6:Se===En.DOWNTOWN?4:Se===En.DECO?2:0;for(let Je=0;Je<We;Je++)we(le+r(0,66),Ve+r(0,66))}for(let N=0;N<260;N++){let K=i()<.75?0:1,Se=jn[K],le=i()*6.283,Ve=Math.sqrt(i())*.84;we(Se.x+Math.cos(le)*Se.rx*Ve,Se.z+Math.sin(le)*Se.rz*Ve)}for(let N=0;N<220;N++)we(r(-780,730),i()<.5?r(-920,-740):r(740,920));let De=new Gt(.17,.3,9,7,12,!0);De.translate(0,4.5,0);let ot=De.attributes.position,me=1.4;for(let N=0;N<ot.count;N++){let K=ot.getY(N),Se=K/9;ot.setX(N,ot.getX(N)+me*Se*Se)}De.computeVertexNormals();let Oe=Pl(64,256,(N,K,Se)=>{N.fillStyle="#7a6448",N.fillRect(0,0,K,Se);for(let le=0;le<Se;le+=6)N.fillStyle=`rgba(40,28,18,${.35+Math.random()*.3})`,N.fillRect(0,le,K,2),N.fillStyle="rgba(200,180,150,0.15)",N.fillRect(0,le+3,K,1)},!0);Oe.repeat.set(1,3);let Ze=Pl(128,512,(N,K,Se)=>{N.clearRect(0,0,K,Se),N.strokeStyle="#3d5a1c",N.lineWidth=5,N.beginPath(),N.moveTo(K/2,Se),N.lineTo(K/2,0),N.stroke();for(let le=8;le<Se-4;le+=7){let Ve=(K/2-4)*Math.sin(le/Se*Math.PI)*.95+8,We=`hsl(${95+Math.random()*25},${45+Math.random()*20}%,${22+Math.random()*14}%)`;N.strokeStyle=We,N.lineWidth=4,N.beginPath(),N.moveTo(K/2,le),N.quadraticCurveTo(K/2-Ve*.5,le+6,K/2-Ve,le+22),N.stroke(),N.beginPath(),N.moveTo(K/2,le),N.quadraticCurveTo(K/2+Ve*.5,le+6,K/2+Ve,le+22),N.stroke()}}),tt=[];for(let N=0;N<11;N++){let Ve=[],We=[],Je=[],Lt=1.6+Math.random()*1.2,_t=.6+Math.random()*.6;for(let rt=0;rt<=7;rt++){let je=rt/7,Ye=je*4.4,S=Math.sin(je*Math.PI*.55)*_t-je*je*Lt,O=1.7*(1-je*.75);if(Ve.push(Ye,S,-O/2,Ye,S+.08,O/2),We.push(0,je,1,je),rt<7){let k=rt*2;Je.push(k,k+1,k+2,k+1,k+3,k+2)}}let st=new Mt;st.setAttribute("position",new lt(Ve,3)),st.setAttribute("uv",new lt(We,2)),st.setIndex(Je),st.rotateZ(.1-Math.random()*.25),st.rotateY(N/11*Math.PI*2+Math.random()*.3),st.translate(me,9,0),st.computeVertexNormals(),tt.push(st)}let Fe=Sn(tt),dt=new Ge({map:Ze,alphaTest:.45,side:nn,roughness:.75});dt.onBeforeCompile=N=>{N.uniforms.uTime=Wt.uTime,N.vertexShader=`uniform float uTime;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float ph = 0.;
      #ifdef USE_INSTANCING
        ph = instanceMatrix[3].x*0.13 + instanceMatrix[3].z*0.07;
      #endif
      float sw = smoothstep(8.5, 12., position.y + length(position.xz)*0.6);
      transformed.x += sin(uTime*1.6+ph)*0.22*sw; transformed.y += sin(uTime*2.3+ph*1.3+position.x)*0.12*sw;`)};let nt=new jt(De,new Ge({map:Oe,roughness:.95}),He.length),vt=new jt(Fe,dt,He.length);vt.customDepthMaterial=new Lo({depthPacking:yu,map:Ze,alphaTest:.45}),He.forEach(([N,K],Se)=>{let le=.8+i()*.5;D.compose(A.set(N,0,K),H.setFromAxisAngle(new T(0,1,0),i()*Math.PI*2),ae.set(le,le*(.85+i()*.4),le)),nt.setMatrixAt(Se,D),vt.setMatrixAt(Se,D),n.add(N-.35,K-.35,N+.35,K+.35,9,"palm")}),nt.castShadow=vt.castShadow=!0,vt.receiveShadow=!0,nt.frustumCulled=vt.frustumCulled=!1,s.add(nt,vt);let B=new ol(1,1),Ae=[];for(let N=0;N<500;N++)Ae.push([r(-1400,-780),r(-1200,1200),r(3,9)]);let Z=new jt(B,new Ge({color:2902562,roughness:1,flatShading:!0}),Ae.length);Ae.forEach((N,K)=>{D.compose(A.set(N[0],N[2]*.5,N[1]),H.identity(),ae.set(N[2]*1.4,N[2]*.7,N[2]*1.2)),Z.setMatrixAt(K,D)}),Z.castShadow=!0,s.add(Z);{let N=oe=>Pl(oe?64:512,oe?512:64,(pe,Pe,Be)=>{pe.fillStyle="#1b1c1f",pe.fillRect(0,0,Pe,Be);for(let Ie=0;Ie<2500;Ie++)pe.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.06})`,pe.fillRect(Math.random()*Pe,Math.random()*Be,2,2);pe.fillStyle="#d8a21a",oe?(pe.fillRect(Pe/2-3,0,2,Be),pe.fillRect(Pe/2+1,0,2,Be)):(pe.fillRect(0,Be/2-3,Pe,2),pe.fillRect(0,Be/2+1,Pe,2)),pe.fillStyle="#cfcfcf",oe?(pe.fillRect(5,0,2,Be),pe.fillRect(Pe-7,0,2,Be)):(pe.fillRect(0,5,Pe,2),pe.fillRect(0,Be-7,Pe,2))},!0),K=new Ge({color:13223096,roughness:.85}),Se=N(!1);Se.repeat.set((Ot.x1-Ot.x0)/24,1);let le=N(!0);le.repeat.set(1,(yt.z1-yt.z0)/24);let Ve=oe=>[K,K,new Ge({map:oe,roughness:.7}),K,K,K],We=Ot.x1-Ot.x0,Je=new ge(new Ue(We,.7,Ot.half*2),Ve(Se));Je.position.set((Ot.x0+Ot.x1)/2,-.33,0),Je.receiveShadow=!0,s.add(Je);let Lt=yt.z1-yt.z0,_t=new ge(new Ue(yt.half*2,.7,Lt),Ve(le));_t.position.set(yt.x,-.33,(yt.z0+yt.z1)/2),_t.receiveShadow=!0,s.add(_t);let st=[],rt=[],je=[],Ye=(oe,pe,Pe,Be)=>{st.push([oe,pe,Pe,Be]),n.add(Math.min(oe,Pe),Math.min(pe,Be),Math.max(oe,Pe),Math.max(pe,Be),1.1,"rail")};Ye(Ot.x0+20,-Ot.half-.4,Ot.x1,-Ot.half),Ye(Ot.x0+20,Ot.half,Ot.x1,Ot.half+.4),Ye(yt.x-yt.half-.4,yt.z0,yt.x-yt.half,yt.z1),Ye(yt.x+yt.half,yt.z0,yt.x+yt.half+.4,yt.z1);for(let oe=Ot.x0+60;oe<Ot.x1;oe+=30)rt.push([oe,0]),je.push([oe,Ot.half-.4,1],[oe+15,-Ot.half+.4,-1]);for(let oe=yt.z0+15;oe<yt.z1;oe+=30)rt.push([yt.x,oe]);let S=new jt(new Ue(1,1,1),K,st.length);st.forEach(([oe,pe,Pe,Be],Ie)=>{D.compose(A.set((oe+Pe)/2,.55,(pe+Be)/2),H.identity(),ae.set(Math.abs(Pe-oe),1.1,Math.abs(Be-pe))),S.setMatrixAt(Ie,D)}),S.castShadow=S.receiveShadow=!0,s.add(S);let O=new jt(new Ue(5,6,3),K,rt.length);rt.forEach(([oe,pe],Pe)=>{D.compose(A.set(oe,-3.7,pe),H.identity(),ae.set(1,1,1)),O.setMatrixAt(Pe,D)}),s.add(O),o.deckLamps=je;let k=new Ge({color:1908257,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-1}),G=(oe,pe,Pe,Be)=>{let Ie=new ge(new xn(Pe,Be),k);Ie.rotation.x=-Math.PI/2,Ie.position.set(oe,.03,pe),Ie.receiveShadow=!0,s.add(Ie)},F=jn[0];G((Ot.x1+1140)/2,0,1140-Ot.x1+2,14),G(1255,(80+yt.z0)/2,13,yt.z0-80+2),G(1255,(yt.z1+300)/2,13,300-yt.z1+2),G(1398,0,30,10);let ce=new ge(new zr(.585,.665,96),k);ce.rotation.x=-Math.PI/2,ce.scale.set(F.rx,F.rz,1),ce.position.set(F.x,.03,F.z),ce.receiveShadow=!0,s.add(ce);let Ee=new Ge({color:9071950,roughness:.9});for(let oe of sf)if(oe.pier){let pe=new ge(new Ue(oe.x1-oe.x0,.5,oe.z1-oe.z0),Ee);pe.position.set((oe.x0+oe.x1)/2,-.1,(oe.z0+oe.z1)/2),pe.castShadow=pe.receiveShadow=!0,s.add(pe)}}let ne=[];for(let N=0;N<17;N++)for(let K=0;K<16;K++)for(let Se=15;Se<80;Se+=30)ne.push([de(N)+7.5,de(K)+Se,-1,0]),ne.push([de(N)-7.5,de(K)+Se,1,0]),ne.push([de(K)+Se,de(N)+7.5,0,-1]),ne.push([de(K)+Se,de(N)-7.5,0,1]);let Le=new Gt(.07,.11,7,6);Le.translate(0,3.5,0);let Ce=new Ue(1.6,.08,.08);Ce.translate(.8,7,0);let it=Sn([Le,Ce]),Bt=new Ue(.6,.12,.3);Bt.translate(1.5,6.92,0);let Qt=new jt(it,new Ge({color:3816768,metalness:.6,roughness:.5}),ne.length),bt=new xt({color:16767392,toneMapped:!1}),Tn=new jt(Bt,bt,ne.length);ne.forEach(([N,K,Se,le],Ve)=>{let We=Math.atan2(-le,Se);D.compose(A.set(N,0,K),H.setFromAxisAngle(new T(0,1,0),We),ae.set(1,1,1)),Qt.setMatrixAt(Ve,D),Tn.setMatrixAt(Ve,D)}),Qt.castShadow=!0,Qt.frustumCulled=Tn.frustumCulled=!1,s.add(Qt,Tn),o.lampMat=bt;let An=new T,so=-99;o.sunDir=An,o.setTime=(N,K)=>{let Se=(N-6.5)/13*Math.PI;An.set(Math.cos(Se),Math.sin(Se)*.92,.32).normalize();let le=An.y,Ve=$e((-le+.04)/.18,0,1),We=$e(1-Math.abs(le-.08)/.22,0,1);Wt.uNight.value=Ve,Wt.uDusk.value=We;let Je=Wt.uCloud.value,Lt=Wt.uFlash.value;l.sunPosition.value.copy(An).multiplyScalar(1e3),l.rayleigh.value=1.4+We*2.2,l.turbidity.value=5+We*5,l.mieDirectionalG.value=.8,l.uSkyGain.value=(.62-We*.12)*(1-.5*Je)+Lt*.6;let _t=1-Ve,st=new ue().setHSL(.08+.05*(1-We),.9*We+.15,.6+.3*(1-We));le>-.02?(d.color.copy(st),d.intensity=4.2*$e(le*4+.15,0,1),d.position.copy(An).multiplyScalar(300)):(d.color.set(9414911),d.intensity=.35,d.position.set(-.4,.8,-.3).normalize().multiplyScalar(300)),K&&(d.position.add(K),d.target.position.copy(K)),d.intensity*=1-.78*Je,d.color.lerp(new ue(13160664),Je*.7),y.intensity=.24+.3*_t+Je*.15*_t+Lt*2.5,y.color.setHSL(.58,.5,.75*_t+.2),y.groundColor.setHSL(.08,.4,.3*_t+.08);let rt=new ue(12572390),je=new ue(15771768),Ye=new ue(1710128);s.fog.color.copy(rt).lerp(je,We).lerp(Ye,Ve),s.fog.density=55e-5+We*35e-5+Ve*3e-4+Je*.0011+Wt.uWet.value*4e-4,s.fog.color.lerp(new ue(9213600).multiplyScalar(.25+.75*_t),Je*.75),_.opacity=Ve,v.material.opacity=Ve,v.position.set(-2500,2200,-1800),U.uniforms.uSunCol.value.copy(st).lerp(new ue(16777215),(1-We)*_t).multiplyScalar(_t*.95+.06),U.uniforms.uShade.value.set(9076633).lerp(new ue(2762048),Ve).multiplyScalar(.6+.4*_t),o.neonMat.color.setScalar(1.2+Ve*2.8),o.lampMat.color.setRGB(1,.85,.62).multiplyScalar(.3+Ve*3.5);for(let S of o.signs)S.color.setScalar(.9+Ve*2.2);return Math.abs(N-so)>.2&&(so=N,f&&f.dispose(),f=u.fromScene(c,0,1,1e4),s.environment=f.texture,s.environmentIntensity=.22+.5*_t),{night:Ve,dusk:We}},o.update=(N,K)=>{Wt.uTime.value=K,o.antennaMat.color.setRGB(Math.sin(K*3)>.3?3:.15,0,0),z.offset.set(0,0)};for(let N=0;N<260;N++){let K=i()<.5,Se=Math.floor(r(0,17)),le=Math.floor(r(0,16)),Ve=r(16,74),We=i()<.5?1:-1,Je=de(Se)+We*5,Lt=de(le)+Ve;o.parkingSpots.push(K?{x:Je,z:Lt,heading:We>0?0:Math.PI}:{x:Lt,z:Je,heading:We>0?-Math.PI/2:Math.PI/2})}return o}var kp=new Qe,rn=new zt,on=new T,an=new T,_s=new T(0,1,0);function ln(s,e,t,n,i,r=!0){if(!n.length)return null;let o=new jt(e,t,n.length);return n.forEach((a,l)=>{i(a,kp,l),o.setMatrixAt(l,kp),a.c!==void 0&&o.setColorAt(l,new ue(a.c))}),o.castShadow=r,o.receiveShadow=!0,o.frustumCulled=!1,s.add(o),o}function Il(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new cs(n);return i.colorSpace=Zt,i.anisotropy=4,i}var dM=[{bg:["#ff4f8b","#ff9a3c"],title:"GLIMPSE",sub:"See everything. Post anything.",fg:"#fff",font:"Bungee"},{bg:["#0b1d3a","#1f6feb"],title:"MAKO GT",sub:"Faster than your excuses.",fg:"#fff",font:"Anton"},{bg:["#29e7ff","#1aa39a"],title:"KWIK STOP",sub:"Open 25 hours. Somehow.",fg:"#032",font:"Monoton"},{bg:["#2a1b4a","#9b4dff"],title:"SUNWAVE 98.7",sub:"The sound of a sunburn.",fg:"#ffd27a",font:"Bungee"},{bg:["#fff3c4","#ffc145"],title:"Duarte Living",sub:"Your view. Our price.",fg:"#3a2a10",font:"Pacifico"},{bg:["#111","#333"],title:"SPRAY BROS",sub:"New paint. New you. No questions.",fg:"#ff7a1a",font:"Bungee"},{bg:["#3dff9e","#0a8f5a"],title:"GATOR ADE?",sub:"No. Just a gator. Stay hydrated.",fg:"#022",font:"Anton"},{bg:["#ffe0f0","#ff4f8b"],title:"Thread Haus",sub:"Look like nobody saw you.",fg:"#2a0018",font:"Pacifico"}];function pM(s){return Il(1024,512,(e,t,n)=>{let i=e.createLinearGradient(0,0,t,n);i.addColorStop(0,s.bg[0]),i.addColorStop(1,s.bg[1]),e.fillStyle=i,e.fillRect(0,0,t,n),e.globalAlpha=.15,e.fillStyle="#fff";for(let r=0;r<6;r++)e.beginPath(),e.arc(t*(.6+r*.08),n*.5,80+r*40,0,7),e.fill();e.globalAlpha=1,e.fillStyle=s.fg,e.textAlign="left",e.textBaseline="middle",e.font=`${s.font==="Pacifico"?120:140}px ${s.font}, Impact, sans-serif`,e.fillText(s.title,50,n*.42),e.font="600 46px Inter, Arial, sans-serif",e.fillText(s.sub,56,n*.72),e.strokeStyle="rgba(0,0,0,.35)",e.lineWidth=16,e.strokeRect(0,0,t,n)})}function Hp(s,e){let t=Al(4242),n=(P=0,D=1)=>P+t()*(D-P),i=e.col,r=e.buildings,o={anim:[]},a=[],l=[],c=[],h=[],u=[];for(let P of r){if(P.style===0&&P.h>6){let D=P.w>=P.d,H=(D?P.w:P.d)+.4;for(let A=4.2;A<P.h-1.6;A+=3.6)for(let ae of[-1,1])D?a.push({x:P.x,y:A,z:P.z+ae*(P.d/2+.3),sx:H,sz:.65,c:P.color.getHex()}):a.push({x:P.x+ae*(P.w/2+.3),y:A,z:P.z,sx:.65,sz:H,c:P.color.getHex()});if(t()<.35&&P.h>9){let A=t()<.5?-1:1;l.push(D?{x:P.x,z:P.z+A*(P.d/2+.25),sx:2.2,sz:.5,h:P.h+n(3,7),c:16777215}:{x:P.x+A*(P.w/2+.25),z:P.z,sx:.5,sz:2.2,h:P.h+n(3,7),c:16777215})}}if((P.style===0||P.style===1)&&P.h>10&&P.w>10){let D=Math.floor(n(1,4));for(let H=0;H<D;H++)c.push({x:P.x+n(-P.w/3,P.w/3),y:P.h,z:P.z+n(-P.d/3,P.d/3),r:t()*3});t()<.4&&h.push({x:P.x+n(-P.w/4,P.w/4),y:P.h,z:P.z+n(-P.d/4,P.d/4)})}if(P.style===1&&P.h>40&&t()<.45){let D=t()<.5?1:-1;for(let H=7.6;H<P.h-4;H+=3.8)u.push({x:P.x,y:H,z:P.z+D*(P.d/2+.7),sx:P.w*.8})}}let f=new Ue(1,1,1),d=new Ge({roughness:.85});ln(s,f,d,a,(P,D)=>D.compose(on.set(P.x,P.y,P.z),rn.identity(),an.set(P.sx,.16,P.sz)));let x=ln(s,f,new Ge({color:16777215,roughness:.6}),l,(P,D)=>D.compose(on.set(P.x,P.h/2,P.z),rn.identity(),an.set(P.sx,P.h,P.sz))),y=l.map(P=>({...P,c:$r[Math.floor(t()*$r.length)]}));ln(s,f,e.neonMat,y,(P,D)=>D.compose(on.set(P.x+(P.sx<1?Math.sign(P.x)*0:0),P.h/2+1,P.z),rn.identity(),an.set(P.sx<1?.62:.22,P.h-2.5,P.sx<1?.22:.62)),!1);let g=new Ge({color:10133670,roughness:.5,metalness:.6});ln(s,f,g,c,(P,D)=>D.compose(on.set(P.x,P.y+.6,P.z),rn.setFromAxisAngle(_s,P.r),an.set(2.4,1.2,1.6)));let m=new Gt(1.4,1.4,3,12);m.translate(0,2.8,0);let _=new Ue(2.4,1.3,2.4);_.translate(0,.65,0),ln(s,Sn([m,_]),new Ge({color:9071178,roughness:.9}),h,(P,D)=>D.compose(on.set(P.x,P.y,P.z),rn.identity(),an.set(1,1,1))),ln(s,f,new $t({color:14214894,roughness:.1,metalness:.2,transparent:!0,opacity:.55}),u,(P,D)=>D.compose(on.set(P.x,P.y,P.z),rn.identity(),an.set(P.sx,1.1,1.4)),!1),ln(s,f,d,u.map(P=>({...P,c:15658734})),(P,D)=>D.compose(on.set(P.x,P.y-.55,P.z),rn.identity(),an.set(P.sx,.2,1.5)));let M=[],v=[],U=[];for(let P of r)if(P.style===0&&Math.abs(P.x+P.w/2-de(16)+10)<.6){M.push({x:P.x+P.w/2+1.1,z:P.z,len:P.d-1.5,c:Yr[Math.floor(t()*Yr.length)]});for(let D=P.z-P.d/2+3;D<P.z+P.d/2-2;D+=4.5)v.push({x:P.x+P.w/2+2.6,z:D}),U.push({x:P.x+P.w/2+2.6,z:D,c:[16777215,16732043,2806980,16761157][Math.floor(t()*4)]})}let C=Il(64,256,(P,D,H)=>{for(let A=0;A<8;A++)P.fillStyle=A%2?"#ffffff":"#bbbbbb",P.fillRect(0,A*H/8,D,H/8)});ln(s,f,new Ge({map:C,roughness:.8}),M,(P,D)=>D.compose(on.set(P.x,3.4,P.z),rn.setFromAxisAngle(new T(0,0,1),-.35),an.set(2.4,.08,P.len)));let L=Sn([new Gt(.45,.45,.05,12).translate(0,.75,0),new Gt(.04,.04,.75,6).translate(0,.37,0)]);ln(s,L,g,v,(P,D)=>D.compose(on.set(P.x,0,P.z),rn.identity(),an.set(1,1,1)));let I=Sn([new Ur(1.4,.6,10,1,!0).translate(0,2.4,0),new Gt(.03,.03,2.3,5).translate(0,1.15,0)]);ln(s,I,new Ge({roughness:.8,side:nn}),U,(P,D)=>D.compose(on.set(P.x,0,P.z),rn.identity(),an.set(1,1,1)));let E=[],b={ew:[],ns:[]};for(let P=0;P<17;P++)for(let D=0;D<17;D++){let H=de(P),A=de(D);for(let[ae,j,ve,se]of[[7.5,7.5,"ns",0],[-7.5,-7.5,"ns",Math.PI],[-7.5,7.5,"ew",-Math.PI/2],[7.5,-7.5,"ew",Math.PI/2]]){let ze=P+(ve==="ew"?ae>0?1:-1:0),be=D+(ve==="ns"?j>0?1:-1:0);ze<0||be<0||ze>=17||be>=17||(E.push({x:H+ae,z:A+j,ang:se}),b[ve].push({x:H+ae,z:A+j,ang:se}))}}let z=new Gt(.09,.12,5.6,6).translate(0,2.8,0),X=new Ue(4.2,.1,.1).translate(-2.1,5.5,0),W=new Ue(.35,1.2,.42).translate(-3.9,4.9,0);ln(s,Sn([z,X,W]),new Ge({color:2829616,metalness:.5,roughness:.5}),E,(P,D)=>D.compose(on.set(P.x,0,P.z),rn.setFromAxisAngle(_s,P.ang),an.set(1,1,1)));let Y=P=>new kn(.12,8,6).translate(-3.9,P,.22),te={};for(let P of["ew","ns"])for(let[D,H,A]of[["r",5.3,16719904],["y",4.9,16756768],["g",4.5,2162528]]){let ae=new xt({color:A,toneMapped:!1});te[P+D]={mat:ae,c:new ue(A)};let j=Y(H);ln(s,j,ae,b[P],(ve,se)=>se.compose(on.set(ve.x,0,ve.z),rn.setFromAxisAngle(_s,ve.ang),an.set(1,1,1)),!1)}let q=22;e.lightState=P=>{let D=Wt.uTime.value%q/q,H=D<.42?"g":D<.5?"y":"r",A=D>=.5&&D<.92?"g":D>=.92?"y":"r";return P==="ew"?H:A},o.anim.push(()=>{for(let P of["ew","ns"]){let D=e.lightState(P);for(let H of["r","y","g"]){let A=te[P+H];A.mat.color.copy(A.c).multiplyScalar(D===H?4:.08)}}});let he=[],$=[],fe=[];for(let P=0;P<900;P++){let D=t()<.5,H=Math.floor(n(0,17)),A=Math.floor(n(0,16)),ae=n(14,76),j=t()<.5?1:-1,ve=de(H)+j*8.8,se=de(A)+ae,ze=D?ve:se,be=D?se:ve;if(Math.abs((ae-15)%30)<2)continue;let R=t(),w={x:ze,z:be,ang:D?j>0?-Math.PI/2:Math.PI/2:j>0?Math.PI:0};R<.3?he.push(w):R<.65?$.push(w):fe.push(w)}ln(s,Sn([new Gt(.16,.2,.75,8).translate(0,.37,0),new kn(.17,8,6).translate(0,.78,0),new Gt(.06,.06,.5,6).rotateZ(Math.PI/2).translate(0,.5,0)]),new Ge({color:13116958,roughness:.5}),he,(P,D)=>D.compose(on.set(P.x,0,P.z),rn.identity(),an.set(1,1,1))),ln(s,new Gt(.32,.28,.95,10).translate(0,.47,0),new Ge({color:2054714,roughness:.6}),$,(P,D)=>D.compose(on.set(P.x,0,P.z),rn.identity(),an.set(1,1,1))),ln(s,Sn([new Ue(1.8,.08,.5).translate(0,.45,0),new Ue(1.8,.45,.06).translate(0,.75,.22),new Ue(.08,.45,.5).translate(-.8,.22,0),new Ue(.08,.45,.5).translate(.8,.22,0)]),new Ge({color:7031346,roughness:.85}),fe,(P,D)=>D.compose(on.set(P.x,0,P.z),rn.setFromAxisAngle(_s,P.ang),an.set(1,1,1)));let Me=dM.map(P=>new Ge({map:pM(P),roughness:.6,emissive:16777215,emissiveMap:null,emissiveIntensity:0}));Me.forEach(P=>{P.emissiveMap=P.map}),e.adMats=Me;let ye=[],Ke=0;for(let P of r){if(Ke>46||!(P.style===0||P.style===3)||P.h<8||P.h>36||P.w<18||t()>.28)continue;let D=t()<.5?0:Math.PI/2,H=12,A=6,ae=new ge(new xn(H,A),Me[Ke%Me.length]);ae.position.set(P.x,P.h+2.2+A/2,P.z),ae.rotation.y=D+(t()<.5?Math.PI:0),ae.material.side=nn,s.add(ae),ye.push({x:P.x,y:P.h,z:P.z,ang:D,w:H}),Ke++}ln(s,Sn([new Ue(.3,2.4,.3).translate(-4.5,1.2,0),new Ue(.3,2.4,.3).translate(4.5,1.2,0),new Ue(12.6,.3,.3).translate(0,2.2,-.2)]),g,ye,(P,D)=>D.compose(on.set(P.x,P.y,P.z),rn.setFromAxisAngle(_s,P.ang),an.set(1,1,1)));let ht=["#ff6fa8","#ffd447","#47d6c9","#ff8a3c","#9b7bff","#7ee08a"];for(let P=0;P<11;P++){let D=-650+P*130+n(-20,20),H=790+n(-6,6),A=new Ct,ae=ht[P%ht.length],j=Il(256,128,(V,J,re)=>{V.fillStyle=ae,V.fillRect(0,0,J,re),V.fillStyle="rgba(255,255,255,.85)";for(let Q=0;Q<6;Q++)V.fillRect(Q*44+8,0,14,re);V.fillStyle="#123",V.fillRect(70,40,116,48)}),ve=new Ge({map:j,roughness:.7}),se=new ge(new Ue(3.4,2.4,3),ve);se.position.y=3.6,se.castShadow=!0,A.add(se);let ze=new ge(new Ur(2.8,1.1,4),new Ge({color:ae,roughness:.6}));ze.position.y=5.35,ze.rotation.y=Math.PI/4,ze.castShadow=!0,A.add(ze);let be=new Ge({color:14275266,roughness:.9});for(let[V,J]of[[-1.4,-1.2],[1.4,-1.2],[-1.4,1.2],[1.4,1.2]]){let re=new ge(new Ue(.2,2.4,.2),be);re.position.set(V,1.2,J),re.castShadow=!0,A.add(re)}let R=new ge(new Ue(4.4,.15,4),be);R.position.y=2.4,A.add(R);let w=new ge(new Ue(1.2,.1,5),be);w.position.set(-3.6,1.2,0),w.rotation.z=0,w.rotation.x=0,w.rotation.set(0,Math.PI/2,.45),w.position.set(-3.8,1.2,0),A.add(w),A.position.set(H,0,D),A.rotation.y=-Math.PI/2+n(-.2,.2),s.add(A),i.add(H-2,D-2,H+2,D+2,5,"lg")}let ee=[],xe=[];for(let P=0;P<260;P++){let D=n(760,812),H=n(-700,700);Math.abs(H)<12||(ee.push({x:D,z:H,c:[16732043,16777215,2806980,16761157,5991679,16747068][Math.floor(t()*6)],t:n(-.2,.2)}),t()<.8&&xe.push({x:D+n(-1.4,1.4),z:H+1.6,a:n(-.3,.3),c:[16777215,2806980,16732043][Math.floor(t()*3)]}))}let Ne=Sn([new Ur(1.8,.7,12,1,!0).translate(0,2.4,0),new Gt(.035,.035,2.4,5).translate(0,1.2,0)]);ln(s,Ne,new Ge({roughness:.8,side:nn}),ee,(P,D)=>D.compose(on.set(P.x,0,P.z),rn.setFromAxisAngle(new T(1,0,0),P.t),an.set(1,1,1))),ln(s,Sn([new Ue(.7,.08,1.4).translate(0,.3,0),new Ue(.7,.08,.6).rotateX(-.7).translate(0,.5,-.85)]),new Ge({roughness:.8}),xe,(P,D)=>D.compose(on.set(P.x,0,P.z),rn.setFromAxisAngle(_s,P.a),an.set(1,1,1)));let _e=(P,D)=>{let H=new vi;return H.moveTo(-D/2,-P/2),H.lineTo(D/2,-P/2),H.lineTo(D/2,P*.2),H.quadraticCurveTo(D/2,P*.45,0,P/2),H.quadraticCurveTo(-D/2,P*.45,-D/2,P*.2),H.closePath(),H},ke=new Ge({color:16053490,roughness:.35,metalness:.1}),et=new $t({color:726560,roughness:.05,metalness:.4});function qe(P,D){let H=new Ct,A=new _i(_e(P,D),{depth:1.6,bevelEnabled:!0,bevelSize:.15,bevelThickness:.15,bevelSegments:2});A.rotateX(Math.PI/2),A.translate(0,1.2,0);let ae=new ge(A,ke);ae.castShadow=!0,H.add(ae);let j=new ge(new Ue(D+.05,.25,P*.6),new Ge({color:994634}));j.position.set(0,.2,-P*.1),H.add(j);let ve=new ge(new Ue(D*.75,1.6,P*.45),ke);ve.position.set(0,2.1,-P*.08),ve.castShadow=!0,H.add(ve);let se=new ge(new Ue(D*.77,.7,P*.4),et);se.position.set(0,2.2,-P*.08),H.add(se);let ze=new ge(new Ue(D*.55,1,P*.25),ke);return ze.position.set(0,3.3,-P*.12),H.add(ze),H}for(let P=0;P<14;P++){let D=n(14,30),H=qe(D,D*.28),A=n(900,1500),ae=n(-650,650);Math.hypot((A-1250)/200,ae/160)<1.1||Math.abs(ae)<30||Math.hypot((A-1255)/120,(ae-345)/100)<1.1||(H.position.set(A,gn-.25,ae),H.rotation.y=n(0,6.28),s.add(H),o.anim.push(j=>{H.position.y=gn-.25+Math.sin(j*.8+A)*.12,H.rotation.z=Math.sin(j*.6+ae)*.02}))}{let P=new Ct,D=210,H=30,A=new _i(_e(D,H),{depth:12,bevelEnabled:!1});A.rotateX(Math.PI/2),A.translate(0,10,0);let ae=new ge(A,new Ge({color:1585743,roughness:.4}));P.add(ae);let j=Il(1024,128,(se,ze,be)=>{se.fillStyle="#f4f4f2",se.fillRect(0,0,ze,be);for(let R=0;R<4;R++)for(let w=0;w<90;w++)se.fillStyle=(w*7+R)%5?"#1c3550":"#ffd890",se.fillRect(8+w*11.3,10+R*30,7,14)});j.wrapS=$n;for(let se=0;se<6;se++){let ze=D*(.82-se*.07),be=H*(.92-se*.04),R=new ge(new Ue(be,4,ze),[new Ge({map:j}),new Ge({map:j}),ke,ke,ke,ke]);R.position.set(0,12+se*4,-D*.05-se*2),R.castShadow=!0,P.add(R)}let ve=new ge(new Gt(3,4,12,12),new Ge({color:16732043}));ve.position.set(0,42,-D*.25),P.add(ve),P.position.set(1e3,gn-8,-560),P.rotation.y=Math.PI/2+.15,s.add(P)}for(let P=0;P<10;P++){let D=qe(n(9,13),3),H=new ge(new Gt(.08,.1,14,6),ke);H.position.y=8.5,D.add(H);let A=P%2?1434:1463,ae=-34+Math.floor(P/2)*16;D.position.set(A,gn-.25,ae),D.rotation.y=Math.PI/2,s.add(D),o.anim.push(j=>{D.position.y=gn-.25+Math.sin(j+P)*.08})}if(e.deckLamps){let P=e.deckLamps;ln(s,Sn([new Gt(.08,.12,8,6).translate(0,4,0),new Ue(.1,.1,2).translate(0,8,1)]),g,P,(D,H)=>H.compose(on.set(D[0],0,D[1]),rn.setFromAxisAngle(_s,D[2]>0?Math.PI:0),an.set(1,1,1))),ln(s,new Ue(.5,.15,.7).translate(0,7.9,1.8),e.lampMat,P,(D,H)=>H.compose(on.set(D[0],0,D[1]),rn.setFromAxisAngle(_s,D[2]>0?Math.PI:0),an.set(1,1,1)),!1)}return o.update=P=>{for(let D of o.anim)D(P);for(let D of Me)D.emissiveIntensity=.15+Wt.uNight.value*1.1},o}var Gp={marlin:{name:"Marlin Sedan",maker:"Ostra",L:4.7,W:1.86,wheelR:.34,accel:9,top:46,grip:7.5,mass:1,value:14e3,security:1,body:[[0,.38],[0,.95],[.25,1.02],[1.05,1],[3.4,.96],[4.45,.86],[4.7,.62],[4.7,.38]],cab:[[1,1],[1.6,1.42],[3,1.42],[3.55,.98]],roof:[1.65,2.95,1.42]},mako:{name:"Mako GT",maker:"Veloce",L:4.5,W:1.95,wheelR:.35,accel:15,top:68,grip:9.5,mass:.9,value:165e3,security:3,body:[[0,.32],[0,.86],[.3,.96],[1.4,.92],[3.7,.82],[4.5,.58],[4.5,.32]],cab:[[1.1,.92],[1.9,1.24],[2.85,1.24],[3.75,.84]],roof:[1.95,2.8,1.24]},caiman:{name:"Caiman SUV",maker:"Bayou",L:4.9,W:2,wheelR:.42,accel:8,top:42,grip:6.5,mass:1.4,value:38e3,security:2,body:[[0,.5],[0,1.15],[.2,1.22],[3.7,1.2],[4.6,1.08],[4.9,.8],[4.9,.5]],cab:[[.25,1.2],[.55,1.85],[3.2,1.85],[3.75,1.2]],roof:[.5,3.25,1.85]},pelican:{name:"Pelican Pickup",maker:"Bayou",L:5.3,W:2,wheelR:.42,accel:8,top:40,grip:6.2,mass:1.5,value:26e3,security:1,body:[[0,.5],[0,1.1],[5,1.12],[5.3,.85],[5.3,.5]],cab:[[2.2,1.12],[2.5,1.8],[3.7,1.8],[4.2,1.12]],roof:[2.5,3.7,1.8]},taxi:{name:"Solana Cab",maker:"Ostra",L:4.7,W:1.86,wheelR:.34,accel:9,top:44,grip:7.5,mass:1,value:9e3,security:1,taxi:!0,body:[[0,.38],[0,.95],[.25,1.02],[1.05,1],[3.4,.96],[4.45,.86],[4.7,.62],[4.7,.38]],cab:[[1,1],[1.6,1.42],[3,1.42],[3.55,.98]],roof:[1.65,2.95,1.42]},police:{name:"Interceptor",maker:"SPD",L:4.9,W:1.9,wheelR:.36,accel:13,top:60,grip:8.5,mass:1.2,value:0,security:9,police:!0,body:[[0,.4],[0,.98],[.25,1.05],[1.1,1.03],[3.55,.98],[4.6,.86],[4.9,.62],[4.9,.4]],cab:[[1.05,1.03],[1.7,1.45],[3.1,1.45],[3.65,1]],roof:[1.75,3.05,1.45]},tarpon:{name:"Tarpon 28",maker:"Keys Marine",L:7.6,W:2.5,wheelR:0,accel:11,top:34,grip:1.6,mass:1.3,value:64e3,security:1,boat:!0,body:[],cab:[],roof:[0,0,0]},van:{name:"Manatee Armored",maker:"Gruber",L:5.8,W:2.2,wheelR:.44,accel:6,top:32,grip:5.5,mass:2.5,value:0,security:9,body:[[0,.55],[0,2.5],[4.3,2.5],[4.6,2.1],[5.8,1.5],[5.8,.55]],cab:[[4.35,2.45],[4.62,2.08],[5.55,1.52],[4.4,1.52]],roof:[.1,4.2,2.5]}},mM=["marlin","marlin","marlin","caiman","caiman","pelican","taxi","taxi","mako"],lf=()=>In(mM),gM=[16732043,2806980,16119280,1118999,16761157,5991679,12041410,15220778,8377195,15896501,1850734,9051179,15262416];function xM(s,e=2){let t=s;for(let n=0;n<e;n++){let i=[];for(let r=0;r<t.length;r++){let o=t[r],a=t[(r+1)%t.length];if(Math.abs(o[1]-a[1])<.001&&o[1]<.6){i.push(o);continue}i.push([o[0]*.75+a[0]*.25,o[1]*.75+a[1]*.25],[o[0]*.25+a[0]*.75,o[1]*.25+a[1]*.75])}t=i}return t}function Vp(s,e,t=.06){s=xM(s,2);let n=new vi;n.moveTo(s[0][0],s[0][1]);for(let r=1;r<s.length;r++)n.lineTo(s[r][0],s[r][1]);let i=new _i(n,{depth:e-t*2,bevelEnabled:!0,bevelThickness:t*1.6,bevelSize:t,bevelSegments:3,curveSegments:4});return i.translate(0,0,-(e-t*2)/2),i.rotateY(-Math.PI/2),i}var af={};function yM(s){if(af[s])return af[s];let e=Gp[s],t=Vp(e.body,e.W,.07);t.translate(0,0,-e.L/2);let n=Vp(e.cab,e.W-.22,.04);n.translate(0,0,-e.L/2);let i=new Ue(e.W-.16,.07,e.roof[1]-e.roof[0]);i.translate(0,e.roof[2]+.02,(e.roof[0]+e.roof[1])/2-e.L/2);let r=Sn([t.index?t.toNonIndexed():t,i.toNonIndexed()]),o=e.wheelR,a=new Gt(o,o,.26,16);a.rotateZ(Math.PI/2);let l=new Gt(o*.62,o*.62,.28,10);l.rotateZ(Math.PI/2);let c=new Ue(.38,.12,.06),h=new Ue(.42,.1,.06);return af[s]={body:r,cab:n,tire:a,rim:l,hl:c,tl:h}}var Ms={glass:new $t({color:659477,metalness:.2,roughness:.05,clearcoat:1,envMapIntensity:1.6}),tire:new Ge({color:1381653,roughness:.9}),rim:new Ge({color:13159632,metalness:1,roughness:.25}),chrome:new Ge({color:2236962,metalness:.6,roughness:.4})},Vn=class{constructor(e,t,n){if(this.key=e,this.m=Gp[e],this.scene=t,this.m.boat){this._boat(n);return}let i=yM(e),r=this.m;this.group=new Ct,this.visual=new Ct,this.group.add(this.visual);let o=n??(r.police?1053466:r.taxi?2806980:e==="van"?4871520:In(gM));this.paint=new $t({color:o,metalness:.55,roughness:.32,clearcoat:1,clearcoatRoughness:.08});let a=new ge(i.body,this.paint);a.position.y=.05,a.castShadow=!0,a.receiveShadow=!0;let l=new ge(i.cab,Ms.glass);if(l.position.y=.05,this.visual.add(a,l),r.police){let m=new ge(new Ue(r.W+.02,.32,2.2),new $t({color:15921906,roughness:.3,clearcoat:1}));m.position.set(0,.78,.1),this.visual.add(m),this.lightbarR=new xt({color:16711680,toneMapped:!1}),this.lightbarB=new xt({color:16639,toneMapped:!1});let _=new ge(new Ue(.6,.12,.25),this.lightbarR),M=new ge(new Ue(.6,.12,.25),this.lightbarB);_.position.set(-.32,r.roof[2]+.13,(r.roof[0]+r.roof[1])/2-r.L/2),M.position.copy(_.position),M.position.x=.32,this.visual.add(_,M)}if(r.taxi){let m=new ge(new Ue(.7,.22,.25),new xt({color:16769162,toneMapped:!1}));m.position.set(0,r.roof[2]+.17,(r.roof[0]+r.roof[1])/2-r.L/2),this.visual.add(m),this.taxiSign=m}if(e==="pelican"){let m=new ge(new Ue(r.W-.25,.05,2),Ms.chrome);m.position.set(0,1,-r.L/2+1.15),this.visual.add(m)}for(let m of[-1,1]){let _=new ge(new Ue(.22,.12,.14),this.paint);_.position.set(m*(r.W/2+.06),(r.cab[0][1]||1)+.08,r.cab[0][0]+.35-r.L/2),this.visual.add(_)}let c=new Ue(r.W-.1,.22,.14),h=new ge(c,Ms.chrome);h.position.set(0,.42,r.L/2+.06);let u=h.clone();u.position.z=-r.L/2-.06,this.visual.add(h,u);let f=new ge(new Ue(r.W+.02,.12,r.L*.55),Ms.chrome);f.position.set(0,.42,0),this.visual.add(f),this.headMat=new xt({color:16774365,toneMapped:!1}),this.tailMat=new xt({color:16718362,toneMapped:!1});let d=r.L/2+.07,x=r.body.find(m=>m[0]>=r.L-.01)?.[1]??.7;for(let m of[-1,1]){let _=new ge(i.hl,this.headMat);_.position.set(m*(r.W/2-.3),Math.max(.55,x*.85+.05),d),this.visual.add(_);let M=new ge(i.tl,this.tailMat);M.position.set(m*(r.W/2-.28),.82+(e==="van"?.6:0),-r.L/2-.08),this.visual.add(M)}this.wheels=[];let y=r.W/2-.12,g=r.L/2-.85;for(let[m,_]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let M=new Ct,v=new Ct,U=new ge(i.tire,Ms.tire),C=new ge(i.rim,Ms.rim);C.position.x=m*.01,v.add(U,C),M.add(v),M.position.set(m*y,r.wheelR,_*g),this.group.add(M),this.wheels.push({g:M,spin:v,front:_>0})}this.pos=this.group.position,this.heading=0,this.vel=new ie,this.angVel=0,this.steer=0,this.throttle=0,this.brake=0,this.handbrake=!1,this.health=1e3,this.speed=0,this.slip=0,this.driver=null,this.mode="parked",this.roll=0,this.pitch=0,this.wheelRot=0,this.alarm=0,this.lights=!1,this.identified=!1,this.tracker=r.security>=2,this.locked=!0,this.r=Math.min(r.W,r.L)/2,this.lenHalf=r.L/2,t.add(this.group)}_boat(e){let t=this.m;this.group=new Ct,this.visual=new Ct,this.group.add(this.visual),this.paint=new $t({color:e??In([16777215,16732043,2806980,1118999,16761157]),metalness:.2,roughness:.25,clearcoat:1});let n=new vi,i=t.L,r=t.W;n.moveTo(-r/2,-i/2),n.lineTo(r/2,-i/2),n.lineTo(r/2,i*.15),n.quadraticCurveTo(r/2,i*.42,0,i/2),n.quadraticCurveTo(-r/2,i*.42,-r/2,i*.15),n.closePath();let o=new _i(n,{depth:1.1,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:2});o.rotateX(Math.PI/2),o.translate(0,.9,0);let a=new ge(o,this.paint);a.castShadow=!0,this.visual.add(a);let l=new Ge({color:15921904,roughness:.5}),c=new ge(new Ue(r-.4,.1,i*.7),l);c.position.set(0,.92,-i*.1),this.visual.add(c);let h=new ge(new Ue(r-.5,.6,.08),Ms.glass);h.position.set(0,1.25,i*.12),h.rotation.x=-.5,this.visual.add(h);let u=new ge(new Ue(r-.8,.5,1.2),new Ge({color:2763312,roughness:.9}));u.position.set(0,1.2,-i*.15),this.visual.add(u);let f=new ge(new Ue(.6,1.1,.6),Ms.chrome);f.position.set(0,.8,-i/2-.25),this.visual.add(f),this.headMat=new xt({color:16777215,toneMapped:!1}),this.tailMat=new xt({color:16719904,toneMapped:!1});let d=new ge(new kn(.08),this.headMat);d.position.set(0,1.6,i*.1),this.visual.add(d),this.wheels=[],this.pos=this.group.position,this.heading=0,this.vel=new ie,this.angVel=0,this.steer=0,this.throttle=0,this.brake=0,this.handbrake=!1,this.health=1e3,this.speed=0,this.slip=0,this.driver=null,this.mode="parked",this.roll=0,this.pitch=0,this.wheelRot=0,this.alarm=0,this.lights=!1,this.identified=!1,this.tracker=!1,this.locked=!1,this.r=r/2,this.lenHalf=i/2,this.pos.y=gn-.35,this.scene.add(this.group)}boatPhysics(e,t=0){let n=this.m,i=Math.sin(this.heading),r=Math.cos(this.heading),o=this.vel.x*i+this.vel.y*r,a=this.vel.x*r-this.vel.y*i;this.throttle>0?o+=this.throttle*n.accel*(1-$e(o/n.top,0,1)**2)*e:this.throttle<0&&(o+=this.throttle*5*e*(o>-6?1:0)),o-=o*(.35+.004*Math.abs(o))*e,a*=Math.exp(-n.grip*e);let l=this.steer*1.25*$e(Math.abs(o)/5,.25,1)*Math.sign(o||1);this.angVel=Nt(this.angVel,l,1-Math.exp(-3*e)),this.heading=qr(this.heading+this.angVel*e);let c=Math.sin(this.heading),h=Math.cos(this.heading);this.vel.set(c*o+h*a,h*o-c*a);let u=this.pos.x+this.vel.x*e,f=this.pos.z+this.vel.y*e,d=u+c*this.lenHalf,x=f+h*this.lenHalf,y=0;return Jr(d,x)<.7||Jr(u,f)<.7?(y=Math.hypot(this.vel.x,this.vel.y),this.vel.multiplyScalar(-.25)):(this.pos.x=u,this.pos.z=f),this.speed=o,this.slip=Math.abs(a),this.pos.y=gn-.35+Math.sin(t*1.7+this.pos.x*.1)*.08+$e(Math.abs(o)/n.top,0,1)*.25,this.visual.rotation.set(-$e(o/n.top,0,1)*.12+Math.sin(t*1.3)*.02,0,-this.angVel*.15),this.group.rotation.y=this.heading,y>4&&this.damage(y*8),y}get fwd(){return new ie(Math.sin(this.heading),Math.cos(this.heading))}physics(e,t){let n=this.m,i=Math.sin(this.heading),r=Math.cos(this.heading),o=this.vel.x*i+this.vel.y*r,a=this.vel.x*r-this.vel.y*i,l=this.health<=0,c=l?0:this.throttle;c>0?o+=c*n.accel*(1-$e(o/n.top,0,1)**2)*e:c<0&&(o>.5?o+=c*22*e:o+=c*n.accel*.5*(o>-12?1:0)*e),this.brake>0&&(o-=Math.sign(o)*Math.min(Math.abs(o),24*this.brake*e)),o-=o*(.0022*Math.abs(o)+.12)*e*(c===0?2.2:1);let h=n.grip*(this.handbrake?.18:1)*(l?.7:1),u=Math.abs(a)>4.5&&!this.handbrake?.55:1;a*=Math.exp(-h*u*e),this.handbrake&&(o-=Math.sign(o)*Math.min(Math.abs(o),7*e)),this.slip=Math.abs(a);let f=$e(Math.abs(o)/6,0,1)*(1-$e(Math.abs(o)/(n.top*1.6),0,.55)),d=this.steer*2.3*f*Math.sign(o||1)*(this.handbrake?1.35:1);this.angVel=Nt(this.angVel,d,1-Math.exp(-8*e)),this.heading=qr(this.heading+this.angVel*e);let x=Math.sin(this.heading),y=Math.cos(this.heading);this.vel.set(x*o+y*a,y*o-x*a),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.y*e,this.speed=o;let g=0;for(let m of[this.lenHalf-this.r*.9,-(this.lenHalf-this.r*.9)]){let _={x:this.pos.x+x*m,z:this.pos.z+y*m},M=t.circle(_,this.r*.95,0);if(M){this.pos.x+=_.x-(this.pos.x+x*m),this.pos.z+=_.z-(this.pos.z+y*m);let v=this.vel.x*M.nx+this.vel.y*M.nz;v<0&&(g=Math.max(g,-v),this.vel.x-=v*M.nx*1.35,this.vel.y-=v*M.nz*1.35,this.vel.multiplyScalar(.85),this.angVel+=(Math.random()-.5)*-v*.08)}}return g>3&&this.damage(g*g*2.2),g}damage(e){let t=this.health>0;return this.health-=e,this.health<0&&(this.health=0),t&&this.health<=0}syncVisual(e,t,n){if(this.group.rotation.y=this.heading,this.m.boat){this.headMat.color.setScalar(t>.3?4:.6);return}let i=Math.sin(this.heading),r=Math.cos(this.heading),o=this.vel.x*r-this.vel.y*i;this.roll=Nt(this.roll,$e(-this.angVel*this.speed*.006,-.09,.09),1-Math.exp(-6*e)),this.pitch=Nt(this.pitch,$e((n?.035:0)-this.throttle*.02,-.04,.05),1-Math.exp(-5*e)),this.visual.rotation.set(this.pitch,0,this.roll),this.wheelRot+=this.speed*e/this.m.wheelR;for(let l of this.wheels)l.spin.rotation.x=this.wheelRot,l.front&&(l.g.rotation.y=this.steer*.5);let a=t>.3||this.lights;this.headMat.color.setScalar(a?4:.6),this.tailMat.color.setRGB(n?5:a?1.6:.5,.05,.05),this.health<300&&this.paint.color.lerp(new ue(2236962),.002)}remove(){this.scene.remove(this.group)}},Ll=class{constructor(e){this.scene=e;let t=1200;this.skidMax=t,this.skidI=0;let n=new xn(.28,.9);n.rotateX(-Math.PI/2),this.skids=new jt(n,new xt({color:328965,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),t),this.skids.frustumCulled=!1;let i=new Qe().makeScale(0,0,0);for(let o=0;o<t;o++)this.skids.setMatrixAt(o,i);e.add(this.skids);let r=(()=>{let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);return l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=l,a.fillRect(0,0,64,64),new cs(o)})();this.parts=[];for(let o=0;o<160;o++){let a=new Za(new Do({map:r,transparent:!0,depthWrite:!1,opacity:0}));a.visible=!1,e.add(a),this.parts.push({s:a,life:0,max:1,v:new T,grow:1})}this.pi=0,this.tracers=[],this.flash=new kr(16755285,0,12),e.add(this.flash)}skid(e,t,n){let i=new Qe().compose(new T(e,.03,t),new zt().setFromAxisAngle(new T(0,1,0),n),new T(1,1,1));this.skids.setMatrixAt(this.skidI,i),this.skidI=(this.skidI+1)%this.skidMax,this.skids.instanceMatrix.needsUpdate=!0}emit(e,t,n,i,r,o=2.5,a=.6,l=!1){let c=this.parts[this.pi=(this.pi+1)%this.parts.length];c.s.visible=!0,c.s.position.copy(e),c.s.material.color.set(t),c.s.material.opacity=a,c.s.material.blending=l?rs:is,c.s.scale.setScalar(n),c.life=i,c.max=i,c.v.copy(r),c.grow=o,c.op=a}tracer(e,t){let n=new Mt().setFromPoints([e,t]),i=new ls(n,new Bi({color:16769184,transparent:!0,opacity:.9,toneMapped:!1}));this.scene.add(i),this.tracers.push({l:i,t:.06}),this.flash.position.copy(e),this.flash.intensity=30}update(e){for(let t of this.parts)if(!(t.life<=0)){if(t.life-=e,t.life<=0){t.s.visible=!1;continue}t.s.position.addScaledVector(t.v,e),t.s.scale.multiplyScalar(1+t.grow*e*.5),t.s.material.opacity=t.op*(t.life/t.max)}for(let t=this.tracers.length-1;t>=0;t--){let n=this.tracers[t];n.t-=e,n.t<=0&&(this.scene.remove(n.l),n.l.geometry.dispose(),this.tracers.splice(t,1))}this.flash.intensity*=Math.exp(-30*e)}};function Wp(s){let e=new Map,t=new Map,n=s.clone();return Xp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Xp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Xp(s.children[n],e.children[n],t)}var $p=null;function Kp(s,e){let t=I=>{let E=I.scene;E.traverse(X=>{X.isMesh&&(X.castShadow=!0,X.receiveShadow=!1,X.frustumCulled=!1,X.name.includes("visor")&&(X.visible=!1))});let b=new Dn().setFromObject(E),z=b.max.y-b.min.y;return{scene:E,scale:1.78/z}},n=t(s),i=t(e),r={};for(let I of s.animations)r[I.name]=I;let o={},a=I=>{let E={};return I.traverse(b=>{b.isBone&&(E[b.name]=b)}),E},l=a(s.scene),c=a(e.scene);s.scene.updateMatrixWorld(!0),e.scene.updateMatrixWorld(!0);let h=I=>I.getWorldQuaternion(new zt),u=(I,E)=>{let b=new T,z=new T;return I.mixamorigLeftToeBase.getWorldPosition(b),I.mixamorigHips.getWorldPosition(z),Math.sign(b.z-z.z)||1},f=u(l),d=u(c);n.faceYaw=f<0?Math.PI:0,i.faceYaw=d<0?Math.PI:0;let x=f===d?new zt:new zt().setFromAxisAngle(new T(0,1,0),Math.PI),y=x.clone().invert(),g={},m={},_={};for(let I in l)g[I]=h(l[I]),_[I]=l[I].quaternion.clone();for(let I in c)m[I]=h(c[I]);let M=[];c.mixamorigHips.traverse(I=>{I.isBone&&M.push(I)});let v=h(c.mixamorigHips.parent),U=new Go(s.scene);for(let I of["Idle","Walk","Run"]){let E=r[I],b=30,z=Math.max(2,Math.round(E.duration*b)+1),X=U.clipAction(E);X.play();let W=[],Y={};for(let q of M)Y[q.name]=[];for(let q=0;q<z;q++){let he=Math.min(E.duration,q/b);W.push(he),U.setTime(he),s.scene.updateMatrixWorld(!0);let $={};for(let fe of M){let Me=l[fe.name],ye;if(Me){let ee=h(Me).multiply(g[fe.name].clone().invert());ye=x.clone().multiply(ee).multiply(y).multiply(m[fe.name])}else ye=null;let Ke=fe.parent&&$[fe.parent.name]?$[fe.parent.name]:fe===c.mixamorigHips?v:h(fe.parent);ye||(ye=Ke.clone().multiply(fe.quaternion)),$[fe.name]=ye;let ht=Ke.clone().invert().multiply(ye);Y[fe.name].push(ht.x,ht.y,ht.z,ht.w)}}X.stop();let te=M.map(q=>new oi(q.name+".quaternion",W,Y[q.name]));o[I]=new ds(I,E.duration,te)}U.stopAllAction(),U.uncacheRoot(s.scene);for(let I in l)l[I].quaternion.copy(_[I]);s.scene.updateMatrixWorld(!0);let C=e.animations.find(I=>I.name==="SambaDance");C&&(o.Samba=C);let L={...i,scale:1.68/(1.78/i.scale)};$p={male:{...n,clips:r},female:{...L,clips:o}}}var jr=new zt,qp=new zt,Yp=new T,ab=new T,Wi=class{constructor(e,t="male",n=null){let i=$p[t];this.kind=t,this.scene=e,this.root=new Ct,this.root.rotation.order="YXZ",this.model=Wp(i.scene),this.model.scale.setScalar(i.scale),this.model.rotation.y=i.faceYaw??Math.PI,this.mats=[],this.model.traverse(r=>{(r.isMesh||r.isSkinnedMesh)&&(r.material=r.material.clone(),this.mats.push(r.material),n&&r.material.color.copy(n),r.material.map&&(r.material.emissiveMap=r.material.map,r.material.emissive=new ue(3815994)),r.castShadow=!0,r.frustumCulled=!1)}),this.root.add(this.model),e.add(this.root),this.mixer=new Go(this.model),this.actions={};for(let r of["Idle","Walk","Run"]){let o=this.mixer.clipAction(i.clips[r]);o.play(),o.setEffectiveWeight(r==="Idle"?1:0),this.actions[r]=o}i.clips.Samba&&(this.danceAct=this.mixer.clipAction(i.clips.Samba)),this.bones={},this.model.traverse(r=>{r.isBone&&(this.bones[r.name.replace("mixamorig:","").replace("mixamorig","")]=r)}),this.pos=this.root.position,this.yaw=0,this.vel=new T,this.vy=0,this.onGround=!0,this.health=100,this.armor=0,this.dead=!1,this.deadT=0,this.speedAnim=0,this.aimDir=null,this.weaponMesh=null,this.r=.38,this.mixer.update(Math.random())}startDance(){if(this.danceAct){this.dancing=!0,this.danceAct.reset().play(),this.danceAct.time=Math.random()*5,this.danceAct.setEffectiveWeight(1);for(let e of Object.values(this.actions))e.setEffectiveWeight(0)}}stopDance(){this.dancing&&(this.dancing=!1,this.danceAct.stop())}setTint(e){for(let t of this.mats)t.color.copy(e)}attachWeapon(e){if(this.weaponMesh&&(this.weaponMesh.parent?.remove(this.weaponMesh),this.weaponMesh=null),!e||e==="fists")return;let t=this.bones.RightHand;if(!t)return;let n=new Ct,i=new Ge({color:1710618,metalness:.7,roughness:.35});if(e==="pistol"){let a=new ge(new Ue(.035,.12,.2),i);a.position.set(0,.03,.06);let l=new ge(new Ue(.03,.12,.05),i);l.position.set(0,-.04,-.01),n.add(a,l)}else{let a=new ge(new Ue(.05,.1,.42),i);a.position.set(0,.03,.12);let l=new ge(new Ue(.035,.18,.05),i);l.position.set(0,-.08,.08),n.add(a,l)}t.add(n),t.updateWorldMatrix(!0,!1);let r=new T;t.getWorldScale(r);let o=this.root.scale.x;n.scale.setScalar(o/r.x),n.position.set(0,.08/r.x*o,.03/r.x*o),n.rotation.set(Math.PI/2,0,0),this.weaponMesh=n}animate(e,t){if(this.dead)return;if(this.dancing){this.mixer.update(e),this.root.rotation.y=this.yaw;return}this.speedAnim=Nt(this.speedAnim,t,1-Math.exp(-10*e));let n=this.speedAnim,i=n<2.2?Math.min(n/1.2,1):Math.max(0,1-(n-2.2)/2.2),r=n<2.2?0:Math.min((n-2.2)/2.2,1),o=Math.max(0,1-i-r);this.actions.Idle.setEffectiveWeight(o),this.actions.Walk.setEffectiveWeight(i),this.actions.Run.setEffectiveWeight(r),this.actions.Walk.timeScale=n<2.2?Math.max(.6,n/1.5):1,this.actions.Run.timeScale=Math.max(.8,n/5.5),this.mixer.update(e),this.root.rotation.y=this.yaw,this.aimDir&&this.applyAim(this.aimDir)}applyAim(e){let t=[["RightArm","RightForeArm"],["RightForeArm","RightHand"]];this.root.updateMatrixWorld(!0);for(let[n,i]of t){let r=this.bones[n],o=this.bones[i];if(!r||!o)continue;r.getWorldQuaternion(jr),Yp.copy(o.position).normalize().applyQuaternion(jr),qp.setFromUnitVectors(Yp,e);let a=qp.multiply(jr);r.parent.getWorldQuaternion(jr).invert(),r.quaternion.copy(jr.multiply(a)),r.updateMatrixWorld(!0)}}die(e){this.dead||(this.dead=!0,this.deadT=0,this.health=0,this.fallAxis=new T(e?e.z:1,0,e?-e.x:0).normalize())}updateDeath(e){if(!this.dead)return;this.deadT+=e;let t=Math.min(this.deadT/.55,1),n=t*t*(3-2*t);this.root.quaternion.setFromAxisAngle(this.fallAxis,n*Math.PI/2*.98).multiply(jr.setFromAxisAngle(new T(0,1,0),this.yaw)),this.root.position.y=n*.15}remove(){this.scene.remove(this.root)}};var qt=[[1,0],[0,1],[-1,0],[0,-1]],hf=s=>[-qt[s][1],qt[s][0]],Ko=(s,e)=>s>=0&&e>=0&&s<17&&e<17;function Bs(s,e,t,n,i,r=3){let[o,a]=qt[t],[l,c]=hf(t);return i.x=de(s)+o*n+l*r,i.z=de(e)+a*n+c*r,i}var yn=(s=0,e=0)=>({x:s,z:e});function uf(s,e,t,n){let i=s>990,r=t>990;return i===r?i?[yn(t,n)]:cf(s,e,t,n):r?[...cf(s,e,720,0),yn(900,0),yn(1080,0),yn(1140,0),yn(t,n)]:[yn(1140,0),yn(1080,0),yn(900,0),yn(720,0),...cf(720,0,t,n)]}function ff(s,e,t){if(s.length>1){let n=s[0],i=s[1];(i.x-n.x)*(e-n.x)+(i.z-n.z)*(t-n.z)>0&&s.shift()}return s}function cf(s,e,t,n){let i=li(s),r=li(e),o=li(t),a=li(n),l=(y,g)=>y*17+g,c=[[i,r]],h=new Map([[l(i,r),0]]),u=new Map,f=new Set,d=(y,g)=>Math.abs(y-o)+Math.abs(g-a),x=0;for(;c.length&&x++<600;){let y=0;for(let M=1;M<c.length;M++)h.get(l(...c[M]))+d(...c[M])<h.get(l(...c[y]))+d(...c[y])&&(y=M);let[g,m]=c.splice(y,1)[0],_=l(g,m);if(g===o&&m===a){let M=[[g,m]],v=_;for(;u.has(v);)v=u.get(v),M.unshift([Math.floor(v/17),v%17]);return M.map(([U,C])=>yn(de(U),de(C)))}f.add(_);for(let[M,v]of qt){let U=g+M,C=m+v;if(!Ko(U,C))continue;let L=l(U,C);if(f.has(L))continue;let I=h.get(_)+1;(!h.has(L)||I<h.get(L))&&(h.set(L,I),u.set(L,_),c.some(E=>E[0]===U&&E[1]===C)||c.push([U,C]))}}return[yn(t,n)]}var Kt=yn(),Dl=class{constructor(e){this.G=e,this.peds=[],this.cops=[],this.nodeBusy=new Map,this.spawnCD=0,this.pedCD=0,this.heli=null,this.policeCars=[],this.gang=[]}spawnTraffic(e){for(let t=0;t<10;t++){let n=Math.random()*Math.PI*2,i=Te(150,260),r=e.x+Math.cos(n)*i,o=e.z+Math.sin(n)*i,a=li(r),l=li(o),c=[0,1,2,3].filter(m=>Ko(a+qt[m][0],l+qt[m][1]));if(!c.length)continue;let h=In(c),u=Te(14,68);if(Bs(a,l,h,u,Kt),this.G.vehicles.some(m=>Math.hypot(m.pos.x-Kt.x,m.pos.z-Kt.z)<14))continue;let f=this.G.camera,d=Kt.x-f.position.x,x=Kt.z-f.position.z,y=this.G.camFwd;if(i<200&&(d*y.x+x*y.z)/Math.hypot(d,x)>.5)continue;let g=new Vn(lf(),this.G.scene);return g.role="traffic",g.mode="ai",g.locked=!1,g.ai={i:a,j:l,d:h,s:u,turn:null,v:Te(8,12),max:Te(11,15),honkT:0},g.pos.set(Kt.x,0,Kt.z),g.heading=Math.atan2(qt[h][0],qt[h][1]),g.driver={kind:Math.random()<.5?"male":"female"},this.G.vehicles.push(g),g}}updateTrafficCar(e,t){let n=e.ai,i=e.pos.x,r=e.pos.z,o=Math.sin(e.heading),a=Math.cos(e.heading),l=n.max*(n.turn?.5:1);for(let h of this.G.vehicles){if(h===e)continue;let u=h.pos.x-i,f=h.pos.z-r;if(Math.abs(u)>18||Math.abs(f)>18)continue;let d=u*o+f*a,x=Math.abs(u*a-f*o);d>0&&d<15&&x<2.6&&(l=Math.min(l,Math.max(0,(d-5.5)*1.3)))}let c=this.G.playerChar();if(!this.G.inCar()&&c&&!c.dead){let h=c.pos.x-i,u=c.pos.z-r,f=h*o+u*a,d=Math.abs(h*a-u*o);f>0&&f<10&&d<2&&(l=Math.min(l,Math.max(0,(f-3.5)*1.5)),f<7&&(n.honkT-=t)<0&&(n.honkT=3,Math.hypot(h,u)<30&&this.G.audio.horn()))}for(let h of this.peds){if(h.ch.dead)continue;let u=h.ch.pos.x-i,f=h.ch.pos.z-r;if(Math.abs(u)>10||Math.abs(f)>10)continue;let d=u*o+f*a,x=Math.abs(u*a-f*o);d>0&&d<8&&x<1.8&&(l=Math.min(l,Math.max(0,(d-3)*1.5)))}if(!n.turn&&n.s>=90-9.5){let h=n.i+qt[n.d][0],u=n.j+qt[n.d][1],f=h*17+u,d=this.nodeBusy.get(f),x=this.G.world.lightState&&this.G.world.lightState(n.d%2===0?"ew":"ns")!=="g"&&!e.mission;if(d&&d!==e&&this.G.vehicles.includes(d)&&d.mode==="ai"||x)l=0,n.s=90-9.5;else{this.nodeBusy.set(f,e);let y=[n.d,(n.d+1)%4,(n.d+3)%4].filter(U=>Ko(h+qt[U][0],u+qt[U][1])),g=y.length?Math.random()<.55&&y.includes(n.d)?n.d:In(y):(n.d+2)%4,m=Bs(n.i,n.j,n.d,90-9.5,yn()),_=Bs(h,u,g,9.5,yn()),M;if(g===n.d)M=yn((m.x+_.x)/2,(m.z+_.z)/2);else if(g===(n.d+2)%4)M=yn(de(h)+qt[n.d][0]*4,de(u)+qt[n.d][1]*4);else{let[U,C]=hf(n.d),[L,I]=hf(g);M=yn(de(h)+(U+L)*3,de(u)+(C+I)*3)}let v=Math.hypot(M.x-m.x,M.z-m.z)+Math.hypot(_.x-M.x,_.z-M.z);n.turn={P0:m,P1:M,P2:_,u:0,len:v,nd:g,bi:h,bj:u,key:f}}}if(n.v=l>n.v?Math.min(l,n.v+4*t):Math.max(l,n.v-10*t),!n.turn)n.s=Math.min(n.s+n.v*t,90-9.5),Bs(n.i,n.j,n.d,n.s,Kt),e.heading=Math.atan2(qt[n.d][0],qt[n.d][1]);else{let h=n.turn;if(h.u+=n.v*t/h.len,h.u>=1)this.nodeBusy.get(h.key)===e&&this.nodeBusy.delete(h.key),n.i=h.bi,n.j=h.bj,n.d=h.nd,n.s=9.5,n.turn=null,Bs(n.i,n.j,n.d,n.s,Kt),e.heading=Math.atan2(qt[n.d][0],qt[n.d][1]);else{let u=h.u,f=(1-u)*(1-u),d=2*(1-u)*u,x=u*u;Kt.x=f*h.P0.x+d*h.P1.x+x*h.P2.x,Kt.z=f*h.P0.z+d*h.P1.z+x*h.P2.z;let y=2*(1-u)*(h.P1.x-h.P0.x)+2*u*(h.P2.x-h.P1.x),g=2*(1-u)*(h.P1.z-h.P0.z)+2*u*(h.P2.z-h.P1.z);e.heading=Math.atan2(y,g)}}e.vel.set((Kt.x-i)/Math.max(t,1e-4),(Kt.z-r)/Math.max(t,1e-4)),e.pos.x=Kt.x,e.pos.z=Kt.z,e.speed=n.v,e.throttle=l>n.v?.5:0,e.steer=0,e.angVel=0,e._braking=l<n.v-.5}loosen(e){e.mode==="ai"&&(e.mode="loose",e.ai?.turn&&this.nodeBusy.get(e.ai.turn.key)===e&&this.nodeBusy.delete(e.ai.turn.key),e.throttle=0,e.brake=.25,e.role="free")}spawnPed(e,t=!1){let n,i,r;if(t)n=Te(752,832),i=e.z+Te(-110,110),r={mode:Math.random()<.45?"dance":"idle"};else{for(let h=0;h<8;h++){let u=Math.random()*Math.PI*2,f=Te(55,140),d=li(e.x+Math.cos(u)*f),x=li(e.z+Math.sin(u)*f),y=[0,1,2,3].filter(M=>Ko(d+qt[M][0],x+qt[M][1])),g=In(y),m=Te(12,78),_=Math.random()<.5?1:-1;if(Bs(d,x,g,m,Kt,_*(8+Te(-.8,.8))),!(Math.hypot(Kt.x-e.x,Kt.z-e.z)<50)){n=Kt.x,i=Kt.z,r={mode:"walk",i:d,j:x,d:g,s:m,side:_,off:_*(8+Te(-.8,.8))};break}}if(n===void 0)return}let o=r.mode==="dance"?"female":Math.random()<.25?"male":"female",a=new ue().setHSL(Math.random(),Te(.2,.7),Te(.45,.85)),l=new Wi(this.G.scene,o,a);l.pos.set(n,0,i),l.yaw=Math.random()*6.28,r.mode==="dance"&&l.startDance?.();let c={ch:l,ai:r,speed:Te(1.2,1.6),fleeT:0,witnessT:0};return this.peds.push(c),c}updatePed(e,t){let n=e.ch,i=e.ai;if(n.dead){n.updateDeath(t);return}let r=0;if(e.fleeT>0){e.fleeT-=t;let o=e.threat,a=n.pos.x-o.x,l=n.pos.z-o.z,c=Math.hypot(a,l)||1,h=Math.atan2(a/c,l/c)+Math.sin(this.G.t*1.3+n.pos.x)*.4;n.yaw=bs(n.yaw,h,1-Math.exp(-6*t)),r=5.6,e.fleeT<=0&&i.mode==="walk"&&(i.mode="wander")}else if(i.mode==="walk"){if(i.s+=e.speed*t,i.s>78){let h=i.i+qt[i.d][0],u=i.j+qt[i.d][1],f=[i.d,(i.d+1)%4,(i.d+3)%4].filter(x=>Ko(h+qt[x][0],u+qt[x][1])),d=f.length?In(f):(i.d+2)%4;i.i=h,i.j=u,i.d=d,i.s=12}Bs(i.i,i.j,i.d,i.s,Kt,i.off);let o=Kt.x-n.pos.x,a=Kt.z-n.pos.z,l=Math.hypot(o,a);l>.05&&(n.yaw=bs(n.yaw,Math.atan2(o,a),1-Math.exp(-5*t))),r=l>3?e.speed*1.3:e.speed;let c=Math.min(l,r*t*(l>3?1.6:1.05));l>.01&&(n.pos.x+=o/l*c,n.pos.z+=a/l*c),n.animate(t,r),this.G.world.col.circle(n.pos,n.r);return}else if(i.mode==="wander")r=e.speed,Math.random()<.01&&(n.yaw+=Te(-1,1));else{if(n.animate(t,0),i.mode==="dance"){let o=this.G.playerChar();o&&(n.yaw=bs(n.yaw,Math.atan2(o.pos.x-n.pos.x,o.pos.z-n.pos.z),t*.5))}return}n.pos.x+=Math.sin(n.yaw)*r*t,n.pos.z+=Math.cos(n.yaw)*r*t,this.G.world.col.circle(n.pos,n.r),n.animate(t,r)}scare(e,t,n){for(let i of this.peds)i.ch.dead||Math.hypot(i.ch.pos.x-e.x,i.ch.pos.z-e.z)<t&&(i.fleeT=Te(6,11),i.threat={x:e.x,z:e.z},(i.ai.mode==="dance"||i.ai.mode==="idle")&&(i.ai.mode="wander",i.ch.stopDance?.()))}spawnPoliceCar(e){for(let t=0;t<12;t++){let n=Math.random()*Math.PI*2,i=Te(110,200),r=li(e.x+Math.cos(n)*i),o=li(e.z+Math.sin(n)*i),a=de(r),l=de(o);if(Math.hypot(a-e.x,l-e.z)<90||this.G.vehicles.some(h=>Math.hypot(h.pos.x-a,h.pos.z-l)<10))continue;let c=new Vn("police",this.G.scene);return c.role="police",c.mode="police",c.pos.set(a,0,l),c.heading=Math.atan2(e.x-a,e.z-l),c.ai={path:[],pathT:0,stuckT:0,revT:0,exitT:0,crew:2},c.driver={kind:"male",cop:!0},this.G.vehicles.push(c),this.policeCars.push(c),c}}spawnCop(e,t){let n=new Wi(this.G.scene,"male",new ue(3886986));n.pos.set(e,0,t),n.health=120,n.attachWeapon("pistol");let i={ch:n,shootT:Te(.8,1.6),cop:!0};return this.cops.push(i),i}updatePoliceCar(e,t){let n=this.G,i=n.wanted,r=e.ai;if(e.health<=0){e.throttle=0,e.steer=0,e.brake=1;return}let o=n.playerPos(),a=i.status==="seen",l=a?o:i.searchPoint(e),c=Math.hypot(o.x-e.pos.x,o.z-e.pos.z),h;if(a&&c<60&&n.world.col.los(e.pos.x,e.pos.z,o.x,o.z)){let y=n.inCar()?n.inCar().vel:{x:0,y:0};h={x:o.x+y.x*.6,z:o.z+y.y*.6}}else{for(r.pathT-=t,(r.pathT<=0||!r.path.length)&&(r.path=ff(uf(e.pos.x,e.pos.z,l.x,l.z),e.pos.x,e.pos.z),r.pathT=2);r.path.length>1&&Math.hypot(r.path[0].x-e.pos.x,r.path[0].z-e.pos.z)<14;)r.path.shift();h=r.path[0]||l,r.path.length<=1&&(h=l)}let u=Math.atan2(h.x-e.pos.x,h.z-e.pos.z),f=qr(u-e.heading),d=Math.hypot(h.x-e.pos.x,h.z-e.pos.z);if(r.revT>0?(r.revT-=t,e.throttle=-1,e.steer=-Math.sign(f),e.brake=0):(e.steer=$e(f*2.4,-1,1),e.throttle=Math.abs(f)>1.3&&e.speed>9?0:1,e.brake=Math.abs(f)>1.5&&e.speed>8?.7:0,!a&&d<10&&(e.throttle=0,e.brake=.6),!n.inCar()&&a&&c<12+Math.abs(e.speed)*1.1&&(e.throttle=0,e.brake=1,e.steer*=.3),Math.abs(e.speed)<1&&e.throttle>0?(r.stuckT+=t,r.stuckT>1.4&&(r.revT=1.1,r.stuckT=0)):r.stuckT=0),e.handbrake=!1,!n.inCar()&&a&&c<22&&Math.abs(e.speed)<2&&r.crew>0&&(r.exitT+=t,r.exitT>.6)){for(let y=0;y<r.crew;y++){let g=(y?1:-1)*1.6;this.spawnCop(e.pos.x+Math.cos(e.heading)*g,e.pos.z-Math.sin(e.heading)*g)}r.crew=0}let x=Math.floor(n.t*8)%2;e.lightbarR.color.setRGB(x?6:.2,0,0),e.lightbarB.color.setRGB(0,.1,x?.2:6)}updateCop(e,t){let n=this.G,i=e.ch;if(i.dead){i.updateDeath(t);return}let r=n.playerPos(),o=r.x-i.pos.x,a=r.z-i.pos.z,l=Math.hypot(o,a),c=n.world.col.los(i.pos.x,i.pos.z,r.x,r.z),h=0,u=n.playerChar()?.dead;if(n.wanted.level===0||u){i.aimDir=null,i.animate(t,0);return}if(i.yaw=bs(i.yaw,Math.atan2(o,a),1-Math.exp(-8*t)),l>9||!c)h=l>20?5.5:3.5,i.pos.x+=Math.sin(i.yaw)*h*t,i.pos.z+=Math.cos(i.yaw)*h*t,n.world.col.circle(i.pos,i.r),i.aimDir=null;else{let f=new T(o,-.3500000000000001,a).normalize();if(i.aimDir=f,e.shootT-=t,e.shootT<=0&&n.wanted.status==="seen"){e.shootT=Te(.9,1.6);let d=new T;(i.bones.RightHand||i.root).getWorldPosition(d);let x=$e(.55-l/50,.12,.5)*(n.inCar()?.6:1),y=new T(r.x,1.2,r.z);Math.random()<x?n.damagePlayer(Te(6,11),i.pos):y.add(new T(Te(-2,2),Te(-.5,1.5),Te(-2,2))),n.fx.tracer(d,y),n.audio.gunshot(n.distToCam(i.pos))}}i.animate(t,h)}updateHeli(e,t){let n=this.G;if(t&&!this.heli){let l=new Ct,c=new Ge({color:1778483,metalness:.5,roughness:.4}),h=new ge(new Nr(1.2,3,4,10),c);h.rotation.x=Math.PI/2,l.add(h);let u=new ge(new Ue(.3,.4,5),c);u.position.set(0,.3,-3.8),l.add(u);let f=new ge(new Ue(2.5,.3,2),new Ge({color:16777215}));f.position.y=.2,l.add(f);let d=new ge(new Ue(.25,.05,11),c);d.position.y=1.4,l.add(d);let x=new ge(new kn(1.05,12,8),new $t({color:660768,roughness:.05,metalness:.3}));x.position.set(0,.1,1.6),l.add(x);let y=new Br(16777215,0,160,.22,.6,1.2);y.position.set(0,-1,1),l.add(y),l.add(y.target);let g=new ge(new kn(.15),new xt({color:16711680,toneMapped:!1}));g.position.set(0,-1.1,-1),l.add(g);let m=n.playerPos();l.position.set(m.x+200,70,m.z+200),n.scene.add(l),this.heli={g:l,rotor:d,spot:y,beacon:g,ang:0,shootT:4}}if(!this.heli)return;let i=this.heli,r=n.playerPos();if(!t){i.g.position.y+=e*12,i.g.position.x+=e*30,i.g.position.y>160&&(n.scene.remove(i.g),this.heli=null);return}i.ang+=e*.25;let o=(n.wanted.status==="seen"?r.x:n.wanted.center.x)+Math.cos(i.ang)*35,a=(n.wanted.status==="seen"?r.z:n.wanted.center.z)+Math.sin(i.ang)*35;i.g.position.x=Nt(i.g.position.x,o,1-Math.exp(-.6*e)),i.g.position.z=Nt(i.g.position.z,a,1-Math.exp(-.6*e)),i.g.position.y=Nt(i.g.position.y,58,e),i.g.lookAt(r.x,i.g.position.y,r.z),i.g.rotateX(.12),i.rotor.rotation.y+=e*40,i.spot.intensity=n.night>.3?4e3:0,i.spot.target.position.copy(i.g.worldToLocal(new T(r.x,0,r.z))),i.beacon.material.color.setRGB(Math.sin(n.t*6)>0?4:0,0,0),n.wanted.level>=5&&n.wanted.status==="seen"&&(i.shootT-=e,i.shootT<0&&(i.shootT=Te(1.5,3),Math.random()<.35&&n.damagePlayer(Te(8,14),i.g.position),n.fx.tracer(i.g.position.clone(),new T(r.x+Te(-2,2),1,r.z+Te(-2,2))),n.audio.gunshot(40,!0)))}update(e){let t=this.G,n=t.playerPos();t.vehicles.filter(c=>c.role==="traffic").length<t.quality.traffic&&(this.spawnCD-=e)<0&&(this.spawnTraffic(n),this.spawnCD=.15);for(let c=t.vehicles.length-1;c>=0;c--){let h=t.vehicles[c],u=Math.hypot(h.pos.x-n.x,h.pos.z-n.z);if(!(h.m.boat||h===t.inCar()||h===t.lastCar||h.mission||h.role==="police"&&t.wanted.level>0&&u<450)&&u>(h.role==="parked"?280:340)){h.ai?.turn&&this.nodeBusy.get(h.ai.turn.key)===h&&this.nodeBusy.delete(h.ai.turn.key),h.remove(),t.vehicles.splice(c,1);let d=this.policeCars.indexOf(h);d>=0&&this.policeCars.splice(d,1);continue}h.mode==="ai"?this.updateTrafficCar(h,e):h.mode==="police"?(this.updatePoliceCar(h,e),h.physics(e,t.world.col)):h!==t.inCar()&&(h.throttle=0,h.steer*=.9,h.brake=h.mode==="loose"?.4:1,h.handbrake=!1,h.m.boat?h.boatPhysics(e,t.t):Math.hypot(h.vel.x,h.vel.y)>.05&&!h.flooded&&h.physics(e,t.world.col))}if(t.vehicles.filter(c=>c.role==="parked").length<14){let c=In(t.world.parkingSpots),h=Math.hypot(c.x-n.x,c.z-n.z);if(h>70&&h<220&&!t.vehicles.some(u=>Math.hypot(u.pos.x-c.x,u.pos.z-c.z)<8)){let u=new Vn(lf(),t.scene);u.role="parked",u.mode="parked",u.pos.set(c.x,0,c.z),u.heading=c.heading,u.locked=!0,t.vehicles.push(u)}}if((this.pedCD-=e)<0){this.pedCD=.25;let c=this.peds.filter(u=>!u.ch.dead).length,h=n.x>612;c<t.quality.peds&&this.spawnPed(n,h&&Math.random()<.55)}for(let c=this.peds.length-1;c>=0;c--){let h=this.peds[c],u=Math.hypot(h.ch.pos.x-n.x,h.ch.pos.z-n.z);if(u>200||h.ch.dead&&h.ch.deadT>25){h.ch.remove(),this.peds.splice(c,1);continue}u<160?this.updatePed(h,e):h.ch.root.visible=!1,h.ch.root.visible=u<160}for(let c=this.cops.length-1;c>=0;c--){let h=this.cops[c],u=Math.hypot(h.ch.pos.x-n.x,h.ch.pos.z-n.z);if(u>160||h.ch.dead&&h.ch.deadT>20||t.wanted.level===0&&u>50){h.ch.remove(),this.cops.splice(c,1);continue}this.updateCop(h,e)}let o=t.wanted.level,a=o===0?0:Math.min(8,[0,1,2,4,5,6,8][o]);if(this.policeCars.filter(c=>c.health>0&&Math.hypot(c.pos.x-n.x,c.pos.z-n.z)<400).length<a&&(this._pcd=(this._pcd||0)-e)<0&&(this._pcd=2.5,this.spawnPoliceCar(t.wanted.status==="seen"?n:t.wanted.center)),o===0)for(let c of this.policeCars)c.mode==="police"&&(c.mode="parked",c.role="parked",c.throttle=0,c.lightbarR.color.setRGB(.3,0,0),c.lightbarB.color.setRGB(0,0,.3));o===0&&(this.policeCars.length=0),this.updateHeli(e,o>=4)}};function bs(s,e,t){return s+qr(e-s)*t}var vM={clear:{cloud:.05,rain:0},cloudy:{cloud:.6,rain:0},rain:{cloud:.85,rain:.6},storm:{cloud:1,rain:1}},Nl=class{constructor(e){this.N=5e3,this.box={r:45,h:30};let n=new Float32Array(5e3*6);this.drops=new Float32Array(5e3*3);for(let r=0;r<5e3;r++)this.drops[r*3]=Te(-45,45),this.drops[r*3+1]=Te(0,30),this.drops[r*3+2]=Te(-45,45);let i=new Mt;i.setAttribute("position",new Jt(n,3)),this.mat=new Bi({color:12110040,transparent:!0,opacity:0,depthWrite:!1}),this.lines=new Lr(i,this.mat),this.lines.frustumCulled=!1,e.add(this.lines),this.state="clear",this.cloud=.05,this.rain=0,this.wet=0,this.flash=0,this.timer=Te(240,420),this.boltT=5,this.forced=null}set(e){this.state=e,this.timer=Te(240,480)}update(e,t,n){if(this.timer-=e,this.timer<=0&&!this.forced){let h=Math.random();this.set(h<.55?"clear":h<.75?"cloudy":h<.93?"rain":"storm")}let i=vM[this.forced||this.state];this.cloud=Nt(this.cloud,i.cloud,1-Math.exp(-.08*e)),this.rain=Nt(this.rain,i.rain,1-Math.exp(-.15*e)),this.wet=this.rain>.15?Math.min(1,this.wet+e*.05):Math.max(0,this.wet-e*.008),Wt.uWet.value=this.wet,Wt.uCloud.value=this.cloud;let r=this.lines.geometry.attributes.position.array,o=this.drops,a=Math.floor(this.N*Math.min(1,this.rain*1.2)),l=26*e,c=4*e;for(let h=0;h<this.N;h++){let u=o[h*3],f=o[h*3+1],d=o[h*3+2];f-=l,u+=c,f<0&&(f+=this.box.h,u=Te(-45,45),d=Te(-45,45)),u>45&&(u-=90),o[h*3]=u,o[h*3+1]=f,o[h*3+2]=d;let x=h*6;if(h<a){let y=t.x+u,g=t.y-12+f,m=t.z+d;r[x]=y,r[x+1]=g,r[x+2]=m,r[x+3]=y+.12,r[x+4]=g+.9,r[x+5]=m}else r[x]=r[x+1]=r[x+2]=r[x+3]=r[x+4]=r[x+5]=0}this.lines.geometry.attributes.position.needsUpdate=!0,this.mat.opacity=.32*Math.min(1,this.rain*1.5),this.flash=Math.max(0,this.flash-e*3),(this.forced||this.state)==="storm"&&this.rain>.6&&(this.boltT-=e,this.boltT<=0&&(this.boltT=Te(4,14),this.flash=1,n?.ctx&&setTimeout(()=>n.thunder?.(),Te(400,2500)))),n&&n.rainLevel?.(this.rain)}label(){return{clear:"Clear",cloudy:"Overcast",rain:"Rain",storm:"Tropical storm"}[this.forced||this.state]}};var ks=s=>document.getElementById(s),_M={FRIDA:{name:"Frida Ortega",color:"#ff4f8b"},RAFA:{name:"Rafa Quintero",color:"#2ad4c4"},TEO:{name:"Teo Varga",color:"#ffc145"},STATIC:{name:'Wendell "Static" Pike',color:"#b48cff"},MARISOL:{name:"Marisol Duarte",color:"#ffffff"},BRANDT:{name:"Det. Ana Brandt",color:"#4d8bff"},RADIO:{name:"Police scanner",color:"#9aa4b2"}},Ul=class{constructor(e){this.G=e,this.active=null}play(e,t={}){let n=this.G,i=t.focus?new T(t.focus.x,t.focus.y??1.4,t.focus.z):n.playerPos().clone().setY(1.4);this.active={lines:e,i:0,t:0,focus:i,ang:t.angle??n.camYaw+Math.PI*.8,radius:t.radius??7,height:t.height??2.2,onDone:t.onDone,title:t.title,wide:t.wide},ks("cine").classList.add("on"),n.hud.show(!1),this.showLine(),this.G.unlockPointer?.()}showLine(){let e=this.active,t=e.lines[e.i];if(!t)return;let n=_M[t[0]]||{name:t[0],color:"#fff"};ks("sub").innerHTML=`<b style="color:${n.color}">${n.name}</b><span>${t[1]}</span>`,e.dur=Math.max(2.6,t[1].length*.055)}update(e){let t=this.active;if(!t)return!1;let n=this.G;t.t+=e;let i=t.lines.reduce((d,x)=>d+Math.max(2.6,x[1].length*.055),0);t.ang+=e*(t.wide?.06:.12);let r=t.radius+(t.wide?40:0),o=t.height+(t.wide?18:0),l=new T(t.focus.x+Math.sin(t.ang)*r,t.focus.y+o,t.focus.z+Math.cos(t.ang)*r).clone().sub(t.focus),c=l.length();l.normalize();let h=n.world.col.ray(t.focus,l,c),u=h<c?Math.max(1.5,h-.6):c;n.camera.position.copy(t.focus).addScaledVector(l,u),n.camera.lookAt(t.focus),n.camera.fov=45,n.camera.updateProjectionMatrix(),t.lineT=(t.lineT||0)+e;let f=n.keysOnce.has("Space")||n.keysOnce.has("Enter")||n.mouse.lOnce;if(t.lineT>t.dur||f){if(t.lineT=0,t.i++,t.i>=t.lines.length||n.keysOnce.has("Escape"))return this.end(),!0;this.showLine()}return!0}end(){let e=this.active;this.active=null,ks("cine").classList.remove("on"),ks("sub").innerHTML="";let t=this.G;t.hud.show(!0),t.camYaw=t.player().car?t.player().car.heading:t.camYaw,t.lockPointer?.(),e?.onDone?.()}},zl=class{constructor(e){this.G=e,this.active=!1,this.i=0,this.done=!!e.save.tutorial;let t=e;this.steps=[{t:"Look around with the <b>mouse</b>.",check:n=>(n.look=(n.look||0)+Math.abs(t._lookDelta||0))>3},{t:"Walk with <b>W A S D</b>.",check:n=>(n.walk=(n.walk||0)+(t.playerChar().speedAnim>1?t.dt:0))>1.5},{t:"Hold <b>Shift</b> to sprint.",check:()=>t.playerChar().speedAnim>5.5},{t:"Press <b>Space</b> to jump.",check:()=>!t.playerChar().onGround},{t:"Your pink <b>Marlin</b> is parked out front. Walk up and press <b>F</b> to get in.",check:()=>!!t.inCar(),wp:()=>t.lastCar&&{x:t.lastCar.pos.x,z:t.lastCar.pos.z}},{t:"<b>W</b> to drive, <b>S</b> to brake or reverse, <b>A D</b> to steer, <b>Space</b> for the handbrake. Follow the purple GPS line to the marker.",check:n=>n.near,setup:n=>{n.target={x:de(6)+3,z:de(3)}},wp:n=>n.target,tick:n=>{let i=t.playerPos();n.near=Math.hypot(i.x-n.target.x,i.z-n.target.z)<12}},{t:"Press <b>R</b> to change the radio station.",check:n=>n.radio,tick:n=>{t.keysOnce.has("KeyR")&&(n.radio=!0)}},{t:"Press <b>F</b> to get out.",check:()=>!t.inCar()},{t:"Press <b>P</b> to open your phone. Check <b>Glimpse</b> for live events and <b>Jobs</b> for the story. Close it with <b>P</b>.",check:n=>n.phone&&!t.phoneOpen(),tick:n=>{t.phoneOpen()&&(n.phone=!0)}},{t:"Press <b>M</b> for the map. Click anywhere to drop a waypoint, then <b>M</b> to close.",check:n=>n.map&&t.state==="play",tick:n=>{t.state==="map"&&(n.map=!0)}},{t:"Hold <b>Tab</b> for the weapon wheel and pick the pistol, or press <b>2</b>.",check:()=>t.weapon==="pistol"&&(t._wheelUsed||t._pickedWeapon)},{t:"Hold <b>right mouse</b> to aim. Shooting in public gets you reported, so we will skip the fireworks.",check:()=>t.mouse.r},{t:"Press <b>H</b> to put on a mask. Cameras and witnesses cannot ID your face while it is on.",check:()=>t.mask},{t:"Press <b>C</b> to switch to <b>Rafa</b>.",check:()=>t.cur===0}]}start(){this.active=!0,this.i=0,this.state={},this.steps[0].setup?.(this.state),ks("tut").style.display="block",this.render()}render(){ks("tut").innerHTML='<div class="th">PROLOGUE \xB7 LOW TIDE</div>'+this.steps.map((e,t)=>`<div class="ts ${t<this.i?"ok":t===this.i?"now":""}">${t<this.i?"\u2713":t===this.i?"\u25B8":"\xB7"} ${t===this.i?e.t:e.t.replace(/<[^>]+>/g,"").slice(0,46)+(e.t.length>46?"\u2026":"")}</div>`).slice(Math.max(0,this.i-2),this.i+3).join("")+'<div class="tk">Pause menu \u2192 Skip tutorial</div>'}skip(){this.finish(!0)}update(){if(!this.active)return;let e=this.steps[this.i];if(e.tick?.(this.state),e.wp){let t=e.wp(this.state);t&&(this.G.waypoint=t)}if(e.check(this.state)){if(this.G.audio.click(),this.i++,this.state={},this.i>=this.steps.length)return this.finish(!1);this.steps[this.i].setup?.(this.state),this.render()}}finish(e){this.active=!1,this.done=!0,ks("tut").style.display="none",this.G.waypoint=null,this.G.save.tutorial=!0,this.G.missions.done.add("prologue"),this.G.persist(),e||(this.G.cash+=500,this.G.audio.passed(),this.G.hud.big("MISSION PASSED","Low Tide \xB7 +$500","#ffc145",4)),setTimeout(()=>this.G.director.play([["RAFA","So that is the plan? A few jobs, buy back your mom's diner, and we disappear to the Keys?"],["FRIDA","Marisol Duarte bought every block on Coral Way with money that never saw a bank. We take some of it back."],["RAFA","Teo has work for me. Big buyer at the docks."],["FRIDA","And I know a Kwik Stop that keeps its till fat on Fridays. Check your phone. Jobs are on the map."]],{onDone:()=>this.G.hud.note("Yellow blips on the map are story jobs. R and F jobs belong to Rafa and Frida.",7)}),e?300:4200)}};var MM={gunfire:1,assault:1,carjack:1,theft:1,hitPed:1,murder:2,robbery:2,copAssault:3,vehicleBlast:2},Ol=class{constructor(e){this.G=e,this.reset()}reset(){this.level=0,this.status="none",this.center={x:0,z:0},this.radius=0,this.unseenT=0,this.clearT=0,this.desc={face:!1,clothes:!1,vehicle:null,weapon:!1},this.seenT=0,this.searchPts=new Map}get desc4(){let e=this.desc,t=this.G;return{face:e.face&&!t.mask,clothes:e.clothes,vehicle:!!e.vehicle&&e.vehicle===t.inCar(),weapon:e.weapon}}crime(e,t,n={}){let i=this.G,r=MM[e]||1;i.profile.add(e);let o=!1,a=!1,l=!1;for(let h of i.npcs.policeCars)h.health>0&&Math.hypot(h.pos.x-t.x,h.pos.z-t.z)<85&&i.world.col.los(h.pos.x,h.pos.z,t.x,t.z)&&(o=!0);for(let h of i.npcs.cops)!h.ch.dead&&Math.hypot(h.ch.pos.x-t.x,h.ch.pos.z-t.z)<85&&i.world.col.los(h.ch.pos.x,h.ch.pos.z,t.x,t.z)&&(o=!0);i.npcs.heli&&this.level>=4&&(o=!0);for(let h of i.npcs.peds){if(h.ch.dead)continue;let u=Math.hypot(h.ch.pos.x-t.x,h.ch.pos.z-t.z);u<45&&i.world.col.los(h.ch.pos.x,h.ch.pos.z,t.x,t.z)&&(a=!0,u<14&&(l=!0))}if(n.cctv&&(a=!0,l=!0),n.forceReport&&(a=!0),!o&&!a){i.hud.note("No witnesses.");return}let c=this.level;o?(this.level=$e(Math.max(this.level+(this.level>0&&r>=2?1:0),r),0,6),this.status="seen",this.center={x:t.x,z:t.z},this.unseenT=0,i.mask||(this.desc.face=!0),this.desc.clothes=!0,i.inCar()&&(this.desc.vehicle=i.inCar(),i.inCar().identified=!0),(n.weapon||i.weaponDrawn())&&(this.desc.weapon=!0)):(this.level=$e(Math.max(this.level,r),0,6),(this.status==="none"||this.status==="search"||this.status==="reported")&&(this.status="reported",this.center={x:t.x,z:t.z},this.unseenT=0,this.clearT=0),this.desc.clothes=!0,l&&!i.mask&&(this.desc.face=!0),i.inCar()&&(this.desc.vehicle=i.inCar(),i.inCar().identified=!0),n.weapon&&(this.desc.weapon=!0),c===0&&i.hud.note(n.cctv?"CCTV recorded the robbery. Police are on the way.":"A witness called it in.")),this.radius=70+35*this.level}escalate(e=1){this.level!==0&&(this.level=$e(this.level+e,0,6),this.radius=70+35*this.level)}spotRange(){let e=this.desc4,t=(e.face?1:0)+(e.clothes?1:0)+(e.vehicle?1.5:0)+(e.weapon&&this.G.weaponDrawn()?1:0);return this.status==="seen"||this.status==="lost"?95:30+18*t}canSee(e,t,n){let i=this.G.playerPos();return Math.hypot(i.x-e,i.z-t)<n&&this.G.world.col.los(e,t,i.x,i.z)}searchPoint(e){let t=this.searchPts.get(e);if(!t||Math.hypot(t.x-e.pos.x,t.z-e.pos.z)<15||Math.random()<.002){let n=Math.random()*6.28,i=Math.random()*this.radius*.8;t={x:this.center.x+Math.cos(n)*i,z:this.center.z+Math.sin(n)*i},this.searchPts.set(e,t)}return t}update(e){let t=this.G;if(this.level===0)return;let n=t.playerPos(),i=this.spotRange(),r=!1;for(let o of t.npcs.policeCars)if(o.health>0&&this.canSee(o.pos.x,o.pos.z,i)){r=!0;break}if(!r){for(let o of t.npcs.cops)if(!o.ch.dead&&this.canSee(o.ch.pos.x,o.ch.pos.z,i*.8)){r=!0;break}}if(!r&&t.npcs.heli){let o=t.npcs.heli.g.position;Math.hypot(o.x-n.x,o.z-n.z)<(this.status==="seen"?110:60)&&(r=!0)}if(r)this.status!=="seen"&&(t.mask||(this.desc.face=!0),this.desc.clothes=!0,t.inCar()&&(this.desc.vehicle=t.inCar(),t.inCar().identified=!0)),this.status="seen",this.unseenT=0,this.clearT=0,this.center={x:n.x,z:n.z},this.seenT+=e;else if(this.unseenT+=e,this.status==="seen"&&this.unseenT>.7&&(this.status="lost"),this.status==="lost"&&this.unseenT>6&&(this.status="search"),this.status!=="seen"){Math.hypot(n.x-this.center.x,n.z-this.center.z)>this.radius?this.clearT+=e:this.clearT=Math.max(0,this.clearT-e*.5);let a=this.status==="reported"?6:8+this.level;(this.clearT>a||this.status==="reported"&&this.unseenT>60)&&(t.hud.note(this.level>=3?"You lost them. For now.":"Heat is off."),t.hud.flashStars(),this.reset())}this.desc.vehicle&&this.desc.vehicle!==t.inCar()&&this.status!=="seen"&&(this.desc.vehicle=null),!t.weaponDrawn()&&this.status!=="seen"&&(this.desc.weapon=!1)}},Fl=class{constructor(){this.stats={kills:0,cops:0,robberies:0,cars:0,crimes:0},this.violence=0,this.cleanEscapes=0}add(e){this.stats.crimes++,e==="murder"&&(this.stats.kills++,this.violence+=4),e==="copAssault"&&(this.violence+=3),e==="robbery"&&this.stats.robberies++,(e==="carjack"||e==="theft")&&this.stats.cars++,e==="gunfire"&&(this.violence+=.5),e==="hitPed"&&(this.violence+=1)}tier(){let e=this.violence;return e<6?"Professional":e<20?"Reckless":e<50?"Violent":"Unhinged"}};var mt=s=>document.getElementById(s),Zp=["Seminole Way","Harbor Rd","Cypress Ave","Biscayne Blvd","Mango St","Palmetto Ave","Coral Way","Sunset Blvd","Royal Palm Ave","Hibiscus St","Flamingo Ave","Pelican Way","Lummus Ave","Collins Row","Espanola Ave","Meridian Ave","Ocean Drive"],Jp=Array.from({length:17},(s,e)=>`${e*2+1}${["st","nd","rd"][(e*2+1)%10-1]&&![11,12,13].includes(e*2+1)?["st","nd","rd"][(e*2+1)%10-1]:"th"} Street`);function bM(s,e){let t=Math.round((s- -720)/90),n=Math.round((e- -720)/90),i=Math.abs(s-de($e(t,0,16))),r=Math.abs(e-de($e(n,0,16)));return s>738?"Solana Beach":i<r?Zp[$e(t,0,16)]:Jp[$e(n,0,16)]}function Hl(s,e){return`${Jp[$e(Math.round((e- -720)/90),0,16)]} & ${Zp[$e(Math.round((s- -720)/90),0,16)]}`}var It={x0:-1e3,x1:1600,z0:-950,z1:950,ppm:1},kl=class{constructor(e){this.G=e,this.mm=mt("mmc"),this.mmx=this.mm.getContext("2d"),this.noteT=[],this.areaName="",this.lastStars="",this.base=document.createElement("canvas"),this.base.width=(It.x1-It.x0)*It.ppm,this.base.height=(It.z1-It.z0)*It.ppm,this.mapZoom=.42,this.mapPan={x:0,z:0},this.starSvgs=[];for(let t=0;t<6;t++){let n=document.createElement("div");n.innerHTML=this.starSVG("off"),mt("stars").appendChild(n),this.starSvgs.push(n)}}starSVG(e){return`<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill="${e==="solid"?"#fff":e==="red"?"#ff3b3b":e==="flash"?"#fff":"none"}" stroke="${e==="off"?"rgba(255,255,255,.18)":e==="red"?"#ff3b3b":"#fff"}" stroke-width="1.6" stroke-linejoin="round"/></svg>`}buildBaseMap(e){let t=this.base.getContext("2d"),n=this.base.width,i=this.base.height,r=a=>(a-It.x0)*It.ppm,o=a=>(a-It.z0)*It.ppm;t.fillStyle="#1d2a22",t.fillRect(0,0,n,i),t.fillStyle="#2b3d33",t.fillRect(r(-790),0,r(732)-r(-790),i);for(let a=0;a<16;a++)for(let l=0;l<16;l++){let c=Fs(l,a);t.fillStyle=["#3a3a44","#34363e","#383a3e","#2f4234","#353535","#2f5a36"][c],t.fillRect(r(de(l)),o(de(a)),90*It.ppm,90*It.ppm)}t.fillStyle="#d8c39a",t.fillRect(r(732),0,r(840)-r(732),i),t.fillStyle="#0f4c6a",t.fillRect(r(848),0,n,i),t.fillStyle="#2f5a36";for(let a of jn)t.beginPath(),t.ellipse(r(a.x),o(a.z),a.rx*.95*It.ppm,a.rz*.95*It.ppm,0,0,7),t.fill();t.strokeStyle="#c9ccd3",t.lineWidth=10*It.ppm,t.beginPath(),t.moveTo(r(720),o(0)),t.lineTo(r(1140),o(0)),t.stroke(),t.beginPath(),t.moveTo(r(1255),o(80)),t.lineTo(r(1255),o(300)),t.stroke(),t.beginPath(),t.ellipse(r(jn[0].x),o(jn[0].z),jn[0].rx*.625*It.ppm,jn[0].rz*.625*It.ppm,0,0,7),t.stroke(),t.fillStyle="#16302a",t.fillRect(0,0,r(-790),i),t.fillStyle="#4b4f5a";for(let a of e.buildings)t.fillRect(r(a.x-a.w/2),o(a.z-a.d/2),a.w*It.ppm,a.d*It.ppm);t.strokeStyle="#c9ccd3",t.lineWidth=11*It.ppm,t.lineCap="square";for(let a=0;a<17;a++)t.beginPath(),t.moveTo(r(de(a)),o(-720)),t.lineTo(r(de(a)),o(720)),t.stroke(),t.beginPath(),t.moveTo(r(-720),o(de(a))),t.lineTo(r(720),o(de(a))),t.stroke();t.strokeStyle="#e8d38a",t.lineWidth=13*It.ppm,t.beginPath(),t.moveTo(r(de(16)),o(-720)),t.lineTo(r(de(16)),o(720)),t.stroke()}show(e){for(let t of["tl","tr","mm"])mt(t).style.display=e?"block":"none"}help(e){let t=mt("help");e?(t.innerHTML=e,t.style.display="block"):t.style.display="none"}objective(e){mt("obj").innerHTML=e||""}note(e,t=4){let n=document.createElement("div");for(n.textContent=e,mt("note").appendChild(n),setTimeout(()=>n.remove(),t*1e3);mt("note").children.length>3;)mt("note").firstChild.remove()}area(e){if(e===this.areaName)return;this.areaName=e;let t=mt("areaT");t.textContent=e,t.style.opacity=1,clearTimeout(this._at),this._at=setTimeout(()=>t.style.opacity=0,3500)}vehicle(e,t){let n=mt("vehT");n.innerHTML=`${e}<small>${t.toUpperCase()}</small>`,n.style.opacity=1,clearTimeout(this._vt),this._vt=setTimeout(()=>n.style.opacity=0,3200)}radio(e){let t=mt("radio");t.innerHTML=e==="OFF"?"RADIO OFF":`${e}<small>${e.startsWith("SUN")?"SYNTHWAVE \xB7 SOLANA":"REGGAETON \xB7 DEMBOW"}</small>`,t.style.opacity=1,clearTimeout(this._rt),this._rt=setTimeout(()=>t.style.opacity=0,2500)}big(e,t,n,i=3.5){let r=mt("big");r.querySelector(".t").textContent=e,r.querySelector(".t").style.color=n,r.querySelector(".t").style.textShadow=`0 4px 0 rgba(0,0,0,.6), 0 0 30px ${n}55`,r.querySelector(".s").textContent=t||"",r.style.opacity=1,clearTimeout(this._bt),this._bt=setTimeout(()=>r.style.opacity=0,i*1e3)}feedPop(e){let t=document.createElement("div");for(t.innerHTML=`<b>@${e.user}</b> on Glimpse<br>${e.text}${e.event?'<br><span style="color:#2ad4c4;font-weight:800">P to open phone</span>':""}`,mt("feedPop").appendChild(t),setTimeout(()=>t.remove(),7e3);mt("feedPop").children.length>2;)mt("feedPop").firstChild.remove()}fade(e){mt("fade").style.opacity=e?1:0}flashStars(){mt("stars").animate([{opacity:1},{opacity:.2},{opacity:1}],{duration:600,iterations:3})}progress(e,t){let n=mt("prog");if(e===null){n.style.display="none";return}n.style.display="block",mt("progT").textContent=t,n.querySelector("i").style.width=e*100+"%"}lockpick(e){let t=mt("lock");if(!e){t.style.display="none";return}t.style.display="block",t.querySelector(".zone").style.left=e.z0*100+"%",t.querySelector(".zone").style.width=(e.z1-e.z0)*100+"%",t.querySelector(".needle").style.left=e.x*100+"%"}shop(e){let t=mt("shop");e?(t.innerHTML=e,t.style.display="block"):t.style.display="none"}reticle(e){let t=mt("reticle");t.style.display=e?"block":"none",t.className="hud "+(e==="aim"?"aim":e==="hit"?"aim hit":"")}update(e){let t=this.G,n=t.player(),i=n.ch,r=t.wanted;mt("whoName").textContent=n.name.toUpperCase(),mt("maskTag").textContent=t.mask?"\xB7 MASKED":"",mt("hp").firstChild.style.width=$e(i.health,0,100)+"%",mt("ar").firstChild.style.width=$e(i.armor,0,100)+"%",mt("fo").firstChild.style.width=$e(t.focus,0,100)+"%";let o=Math.floor(t.hours)%24,a=Math.floor(t.hours%1*60),l=`${String(o).padStart(2,"0")}:${String(a).padStart(2,"0")}`;mt("clock").textContent=`${l} \xB7 ${t.weather?t.weather.label():""}`,mt("phClock").textContent=l;let c=Math.floor(t.t*3)%2===0,h=[];for(let m=0;m<6;m++)m>=r.level?h.push("off"):r.status==="seen"?h.push("solid"):r.status==="lost"?h.push(c?"solid":"hollow"):r.status==="search"?h.push("red"):h.push("hollow");let u=h.join();u!==this.lastStars&&(this.lastStars=u,h.forEach((m,_)=>this.starSvgs[_].innerHTML=this.starSVG(m))),mt("stars").style.visibility=r.level>0?"visible":"hidden";let f=r.desc4,d=r.level?[f.face&&"FACE",f.clothes&&"CLOTHES",f.vehicle&&"VEHICLE",f.weapon&&"WEAPON"].filter(Boolean):[];mt("desc").innerHTML=d.map(m=>`<span>${m}</span>`).join(""),mt("cash").innerHTML=`$${Math.floor(t.cash).toLocaleString()}<small>BANK $${Math.floor(t.bank).toLocaleString()}</small>`;let x={fists:"FISTS",pistol:"PISTOL",smg:"SMG"}[t.weapon];mt("weap").innerHTML=t.weapon==="fists"?"FISTS":`${x}<b>${t.ammo[t.weapon]}</b>`;let y=t.playerPos();mt("street").textContent=bM(y.x,y.z);let g=t.waypoint;mt("objDist").textContent=g?`${Math.round(Math.hypot(g.x-y.x,g.z-y.z))} m`:"",this.drawMinimap()}blips(){let e=this.G,t=[];for(let i of e.world.pois){let r={store:["$","#29e7ff"],respray:["\u25A0","#ff7a1a"],clothes:["\u2666","#ff4f8b"],safe:["\u2302","#ffcf5a"],garage:["\u25A0","#3dff9e"],hospital:["+","#ff5a5a"],police:["\u2605","#4d8bff"]}[i.type];r&&t.push({x:i.pos.x,z:i.pos.z,ch:r[0],c:r[1],small:!0})}for(let i of e.missions.blips())t.push(i);for(let i of e.feed.blips())t.push(i);for(let i of e.npcs.policeCars)i.health>0&&t.push({x:i.pos.x,z:i.pos.z,dot:!0,c:Math.floor(e.t*6)%2?"#ff3030":"#3060ff"});for(let i of e.npcs.cops)i.ch.dead||t.push({x:i.ch.pos.x,z:i.ch.pos.z,dot:!0,c:"#ff3030",r:3});e.npcs.heli&&t.push({x:e.npcs.heli.g.position.x,z:e.npcs.heli.g.position.z,ch:"\u271A",c:"#ff5050"});let n=e.players[1-e.cur];return t.push({x:n.ch.pos.x,z:n.ch.pos.z,ch:n.name[0],c:"#2ad4c4"}),e.waypoint&&t.push({x:e.waypoint.x,z:e.waypoint.z,ch:"\u25C6",c:"#ff4fd8",edge:!0}),t}drawMinimap(){let e=this.G,t=this.mmx,n=this.mm.width,i=this.mm.height,r=e.playerPos(),o=e.inCar()?Math.abs(e.inCar().speed):0,a=(e.inCar()?1.5-Math.min(o/50,.6):2.2)*1,l=e.camYaw+Math.PI;t.save(),t.fillStyle="#0f4c6a",t.fillRect(0,0,n,i),t.translate(n/2,i*.62),t.rotate(l),t.scale(a,a),t.drawImage(this.base,-(r.x-It.x0)*It.ppm,-(r.z-It.z0)*It.ppm);let c=e.wanted;if(c.level&&c.status!=="seen"&&(t.beginPath(),t.arc(c.center.x-r.x,c.center.z-r.z,c.radius,0,7),t.fillStyle=c.status==="reported"?"rgba(255,200,80,.18)":"rgba(255,50,50,.2)",t.fill(),t.strokeStyle="rgba(255,80,80,.7)",t.lineWidth=2/a,t.stroke()),e.route&&e.route.length){t.beginPath(),t.moveTo(0,0);for(let y of e.route)t.lineTo(y.x-r.x,y.z-r.z);t.strokeStyle="#d64dff",t.lineWidth=6/a*1.4,t.lineJoin="round",t.stroke()}t.restore();let h=n/2,u=i*.62,f=Math.cos(l),d=Math.sin(l);t.font="700 20px Inter",t.textAlign="center",t.textBaseline="middle";for(let y of this.blips()){let g=(y.x-r.x)*a,m=(y.z-r.z)*a,_=h+g*f-m*d,M=u+g*d+m*f;if(!(!(_>10&&_<n-10&&M>10&&M<i-10)&&!y.edge&&!y.mission)){if(_=$e(_,12,n-12),M=$e(M,12,i-12),y.dot){t.beginPath(),t.arc(_,M,y.r||5,0,7),t.fillStyle=y.c,t.fill();continue}t.fillStyle="rgba(0,0,0,.55)",t.beginPath(),t.arc(_,M,y.small?11:14,0,7),t.fill(),t.fillStyle=y.c,t.font=`800 ${y.small?15:19}px Inter`,t.fillText(y.ch,_,M+1)}}t.save(),t.translate(h,u);let x=e.inCar()?e.inCar().heading:e.player().ch.yaw;t.rotate(l+Math.PI-x),t.beginPath(),t.moveTo(0,-11),t.lineTo(8,9),t.lineTo(0,4),t.lineTo(-8,9),t.closePath(),t.fillStyle="#fff",t.strokeStyle="#000",t.lineWidth=2,t.fill(),t.stroke(),t.restore()}drawBigMap(){let e=mt("mapc"),t=e.getBoundingClientRect();e.width!==t.width*devicePixelRatio&&(e.width=t.width*devicePixelRatio,e.height=t.height*devicePixelRatio);let n=e.getContext("2d"),i=e.width,r=e.height,o=this.mapZoom*devicePixelRatio;n.fillStyle="#0a2533",n.fillRect(0,0,i,r),n.save(),n.translate(i/2,r/2),n.scale(o,o),n.translate(-this.mapPan.x,-this.mapPan.z),n.drawImage(this.base,It.x0,It.z0,this.base.width/It.ppm,this.base.height/It.ppm);let a=this.G,l=a.wanted;if(l.level&&l.status!=="seen"&&(n.beginPath(),n.arc(l.center.x,l.center.z,l.radius,0,7),n.fillStyle="rgba(255,50,50,.2)",n.fill()),a.route){n.beginPath();let x=a.playerPos();n.moveTo(x.x,x.z);for(let y of a.route)n.lineTo(y.x,y.z);n.strokeStyle="#d64dff",n.lineWidth=8,n.stroke()}n.restore(),n.textAlign="center",n.textBaseline="middle";let c=(x,y)=>[i/2+(x-this.mapPan.x)*o,r/2+(y-this.mapPan.z)*o];for(let x of this.blips()){let[y,g]=c(x.x,x.z);if(x.dot){n.beginPath(),n.arc(y,g,5*devicePixelRatio,0,7),n.fillStyle=x.c,n.fill();continue}n.fillStyle="rgba(0,0,0,.6)",n.beginPath(),n.arc(y,g,13*devicePixelRatio,0,7),n.fill(),n.fillStyle=x.c,n.font=`800 ${16*devicePixelRatio}px Inter`,n.fillText(x.ch,y,g+1)}let h=a.playerPos(),[u,f]=c(h.x,h.z);n.save(),n.translate(u,f),n.rotate(Math.PI-(a.inCar()?a.inCar().heading:a.player().ch.yaw)),n.beginPath(),n.moveTo(0,-14),n.lineTo(10,11),n.lineTo(0,5),n.lineTo(-10,11),n.closePath(),n.fillStyle="#fff",n.fill(),n.restore(),n.font=`400 ${22*devicePixelRatio}px Pacifico`,n.fillStyle="rgba(255,255,255,.6)";let d=[["Ocean Drive",680,-300],["Downtown Solana",30,-20],["Little Port",-600,0],["Grassmarsh",-900,300],["Solana Beach",790,200],["Coral Gardens",-200,600],["Palm Heights",-200,-620]];for(let[x,y,g]of d){let[m,_]=c(y,g);n.fillText(x,m,_)}}mapToWorld(e,t){let i=mt("mapc").getBoundingClientRect(),r=this.mapZoom;return{x:this.mapPan.x+(e-i.width/2)/r,z:this.mapPan.z+(t-i.height/2)/r}}};function ws(s,e,t=2.2,n=3.2){let i=new Vt({transparent:!0,depthWrite:!1,side:nn,blending:rs,toneMapped:!1,uniforms:{uC:{value:new ue(e)},uT:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 uC; uniform float uT; varying vec2 vUv; void main(){ float a=pow(1.-vUv.y,2.)*(0.26+0.08*sin(uT*3.+vUv.y*8.)); gl_FragColor=vec4(uC,a); }"}),r=new ge(new Gt(t,t,n,32,1,!0),i);r.position.y=n/2,r.renderOrder=5;let o=new Ct;o.add(r);let a=new ge(new zr(t*.85,t,40),new xt({color:e,transparent:!0,opacity:.55,side:nn,toneMapped:!1,depthWrite:!1}));return a.rotation.x=-Math.PI/2,a.position.y=.06,o.add(a),s.add(o),o.userData.mat=i,o.userData.r=t,o}function jp(s){let e=new Ct,t=new ge(new Nr(.28,.6,4,8),new Ge({color:1776930,roughness:.8}));t.rotation.z=Math.PI/2,t.position.y=.45,t.castShadow=!0,e.add(t);let n=new ge(new al(.22,.03,6,16,Math.PI),new Ge({color:657930}));n.position.y=.7,e.add(n);let i=ws(s,4063134,.9,1.6);return e.add(i),s.add(e),e}var Hs=(s,e,t)=>Math.hypot(s.x-e.x,s.z-e.z)<t,Vl=class{constructor(e){this.G=e,this.active=null,this.done=new Set(e.save.done||[]);let t=de(16);this.defs=[{id:"hot",title:"Hot Merchandise",who:0,ch:"R",start:{x:de(12)-3,z:de(9)+34},needs:["prologue"],blurb:"A buyer at the docks wants something fast and pink.",intro:[["TEO","Rafa, mi hermano. A buyer at the Docks wants a Mako GT. Pink. Do not ask me why."],["RAFA","There is one parked on Coral Way. The owner posts it on Glimpse every morning."],["TEO","Then go, before the tracker learns your name."]],outro:[["TEO","Clean work. The buyer says the seats still smell like money."],["RAFA","Put it toward Frida's diner fund."]]},{id:"late",title:"Late Shift",who:1,ch:"F",start:{x:de(4)-3,z:de(4)+36},needs:["prologue"],blurb:"Rent is due. The Kwik Stop on Biscayne keeps its till fat on Fridays.",intro:[["FRIDA","Rent is due Friday. The Kwik Stop on Biscayne keeps its till open until the armored pickup."],["RAFA","Mask up. Those cameras send stills straight to Solana PD."],["FRIDA","Point the gun at the clerk. Smile for nobody."]],outro:[["FRIDA","Eighteen months behind a register taught me exactly where they hide the good bills."]]},{id:"golden",title:"Golden Hour",who:-1,ch:"G",start:{x:de(16)-3,z:de(12)},needs:["prologue"],blurb:"Ocean Drive, sunset, no brakes. Beat the clock.",intro:[["STATIC","Ocean Drive, sunset, twelve checkpoints. My chat has two grand on you choking."],["FRIDA","Tell your chat to keep watching."]],outro:[["STATIC","Chat is in shambles. You are officially a Solana Beach legend. Call me, I have something real."]]},{id:"static",title:"Static on the Line",who:-1,ch:"S",start:{x:de(4)-3,z:de(4)+44},needs:["late"],blurb:"The only man who hears every police channel in Palmira lives in a trailer in the Grassmarsh.",intro:[["FRIDA","Static listens to every police channel in Palmira. If anyone knows how Duarte moves her cash, it is him."],["RAFA","He also thinks pelicans are government drones."],["FRIDA","Pelicans are not the point. Go pick him up."]],outro:[["STATIC","Safe house, nice. Okay. The Manatee armored van runs Duarte cash every evening. Downtown loop. Two guards."],["FRIDA","Then that is our next job."]]},{id:"van",title:"Mutual Interest",who:-1,ch:"V",start:{x:de(8)+3,z:de(13)-20},needs:["hot","static"],blurb:"An armored Manatee runs the Downtown loop every evening. Together.",intro:[["STATIC","Manatee is rolling. Two guards, panic button on the dash. Hit it hard and hit it fast."],["RAFA","Together?"],["FRIDA","Together."]],outro:[["RAFA","Look at these bands. Duarte Living receipts wrapped around every stack."],["FRIDA","She is laundering it through condos. Somewhere there is a book that proves it."]]},{id:"dorado",title:"Isla Dorado",who:-1,ch:"\u2605",start:{x:1130,z:6},needs:["van","golden"],blurb:"Marisol Duarte keeps her ledger in a walled mansion on Isla Dorado. Go in by water.",intro:[["FRIDA","The ledger that ties Duarte to every dirty dollar sits in her house on Isla Dorado."],["RAFA","Walls, guards, a helipad. We go in by water."],["TEO","The marina on Palmira Key has fast boats. Take one, mi hermano. Bring it back with no holes."]],outro:[["MARISOL","You think a notebook scares me? I own the people who read notebooks."],["FRIDA","Detective Brandt reads them too. She already has a copy."],["BRANDT","Marisol Duarte, this is Solana PD. Stay where you are."],["RAFA","Coral Way diner first. Then the Keys?"],["FRIDA","Then the Keys."]]}],this.startMarkers=this.defs.map(n=>{let i=ws(e.scene,16761157,1.6,2.6);return i.position.set(n.start.x,0,n.start.z),i})}available(e){return!this.done.has(e.id)&&(!e.needs||e.needs.every(t=>this.done.has(t)))}blips(){return this.active?this.active.blips?.()||[]:this.defs.filter(e=>this.available(e)).map(e=>({x:e.start.x,z:e.start.z,ch:e.ch,c:"#ffc145",mission:!0}))}update(e){let t=this.G,n=t.playerPos();if(this.startMarkers.forEach((i,r)=>{i.visible=!this.active&&this.available(this.defs[r]),i.userData.mat.uniforms.uT.value=t.t}),this.active)return this.active.update(e),null;for(let i of this.defs)if(!(!this.available(i)||!Hs(n,i.start,3.2)))return i.who>=0&&t.cur!==i.who?`<b>${i.title}</b> is ${t.players[i.who].name}'s job. Press <b>C</b> to switch.`:t.wanted.level?`Lose the cops before starting <b>${i.title}</b>.`:t.keysOnce.has("KeyE")?(this.start(i),null):`<b>${i.title}</b><br>${i.blurb}<br>Press <b>E</b> to start.`;return null}start(e){let t=this.G;t.audio.click();let n={hot:df,late:pf,golden:mf,van:gf,static:xf,dorado:yf}[e.id],i=()=>{t.hud.big(e.title,e.blurb,"#ffc145",3),this.active=new n(t,this,e)};e.intro&&t.director?t.director.play(e.intro,{onDone:i}):i()}pass(e,t){let n=this.G,i=this.active.def;this.done.add(i.id),this.active.cleanup?.(),this.active=null,n.cash+=e,n.audio.passed(),n.hud.big("MISSION PASSED",`${t||i.title}  \xB7  +$${e.toLocaleString()}`,"#ffc145",5),n.hud.objective(""),n.waypoint=null,n.persist(),i.outro&&n.director&&setTimeout(()=>{n.director.active||n.director.play(i.outro,{onDone:()=>{i.id==="dorado"&&n.hud.big("CARAVAGGIO","The end. For now. Solana is still yours to roam.","#ff4f8b",8)}})},4500),this.defs.every(r=>this.done.has(r.id))&&setTimeout(()=>n.hud.big("SOLANA IS YOURS","Every job done. Free roam, Glimpse events and robberies keep going.","#ff4f8b",6),6e3)}fail(e){let t=this.G;this.active&&(this.active.cleanup?.(),this.active=null,t.hud.big("MISSION FAILED",e,"#ff4040",4),t.hud.objective(""),t.waypoint=null)}onEvent(e,t){this.active?.onEvent?.(e,t)}},df=class{constructor(e,t,n){this.G=e,this.M=t,this.def=n,this.stage=0;let i={x:de(8)+5,z:de(6)+45},r=this.car=new Vn("mako",e.scene,16732043);r.pos.set(i.x,0,i.z),r.heading=0,r.role="mission",r.mode="parked",r.mission=!0,r.locked=!0,e.vehicles.push(r),this.garage=e.world.pois.find(o=>o.type==="garage").pos,e.waypoint={x:i.x,z:i.z},e.hud.objective("Steal the <b>Mako GT</b> parked on <em>Coral Way</em>."),this.trackT=0,this.mk=null}blips(){return this.stage===0?[{x:this.car.pos.x,z:this.car.pos.z,ch:"\u25B2",c:"#ffc145",mission:!0,edge:!0}]:[{x:this.garage.x,z:this.garage.z,ch:"\u25A0",c:"#ffc145",mission:!0,edge:!0}]}update(e){let t=this.G;if(this.car.health<=0)return this.M.fail("The Mako is scrap.");if(this.stage===0&&t.inCar()===this.car&&(this.stage=1,t.waypoint={...this.garage},t.hud.objective("Get the Mako to the <em>Docks Garage</em>. Mind the paint."),this.mk=ws(t.scene,16761157,3.5,3),this.mk.position.set(this.garage.x-4,0,this.garage.z)),this.stage===1){this.mk.userData.mat.uniforms.uT.value=t.t,t.inCar()===this.car&&!this.car.resprayed&&(this.trackT+=e,this.trackT>14&&!this.pinged&&(this.pinged=!0,t.hud.note("The Mako's tracker pinged. Lose the heat or hit a Spray Bros."),t.wanted.crime("theft",t.playerPos(),{forceReport:!0}))),t.inCar()!==this.car?t.hud.objective("Get back in the <b>Mako</b>."):t.hud.objective(t.wanted.level?"Lose the cops before the garage.":"Get the Mako to the <em>Docks Garage</em>. Mind the paint.");let n=t.playerPos();if(t.inCar()===this.car&&Hs(n,{x:this.garage.x-4,z:this.garage.z},4.5)&&Math.abs(this.car.speed)<4&&!t.wanted.level){let i=Math.round(6500*(.35+.65*this.car.health/1e3)/50)*50;t.exitCar(!0),this.car.mission=!1,this.car.role="parked",this.M.pass(i,`Delivered at ${Math.round(this.car.health/10)}% condition`)}}}cleanup(){this.mk&&this.G.scene.remove(this.mk),this.car.mission=!1}},pf=class{constructor(e,t,n){this.G=e,this.M=t,this.def=n,this.stage=0,this.store=e.world.pois.filter(i=>i.type==="store")[1],e.waypoint={x:this.store.pos.x,z:this.store.pos.z},e.hud.objective(`Rob the <b>Kwik Stop</b> at <em>${Hl(this.store.pos.x,this.store.pos.z)}</em>. Mask up (<b>H</b>) for the cameras.`),this.store.cooldown=0}blips(){return this.stage===0?[{x:this.store.pos.x,z:this.store.pos.z,ch:"$",c:"#ffc145",mission:!0,edge:!0}]:[]}onEvent(e,t){e==="robbery"&&t===this.store&&(this.stage=1,this.G.waypoint=null,this.G.hud.objective("<i>Lose the cops.</i>"))}update(){this.stage===1&&this.G.wanted.level===0&&this.M.pass(2500,"Clean getaway")}},mf=class{constructor(e,t,n){this.G=e,this.M=t,this.def=n,this.stage=0,this.i=0,this.t=0;let i=de(16)+3;this.cps=[[i,de(10)],[i,de(7)],[i,de(4)],[de(14),de(3)+3],[de(12)-3,de(4)],[de(12)-3,de(8)],[de(10),de(9)+3],[de(8),de(9)+3],[de(8)+3,de(12)],[de(11),de(13)-3],[de(14),de(13)-3],[i,de(13)]].map(([r,o])=>({x:r,z:o})),this.mk=ws(e.scene,16761157,5,6),this.mk2=ws(e.scene,16751164,3.5,3),this.mk.visible=this.mk2.visible=!1,e.hud.objective("Get in a <b>car</b>.")}blips(){return this.stage>=2?[{x:this.cps[this.i].x,z:this.cps[this.i].z,ch:String(this.i+1),c:"#ffc145",mission:!0,edge:!0}]:[]}update(e){let t=this.G;if(this.stage===0&&t.inCar()&&(this.stage=1,this.count=3.5),this.stage===1){this.count-=e;let n=Math.ceil(this.count-.5);if(t.hud.objective(n>0?`<b style="font-size:40px">${n}</b>`:'<b style="font-size:40px">GO</b>'),this.count<=0)this.stage=2,this.t=95;else{t.inCar()&&t.inCar().vel.multiplyScalar(.5);return}}if(this.stage===2){this.t-=e;let n=this.cps[this.i];this.mk.visible=!0,this.mk.position.set(n.x,0,n.z),this.mk.userData.mat.uniforms.uT.value=t.t;let i=this.cps[this.i+1];if(this.mk2.visible=!!i,i&&this.mk2.position.set(i.x,0,i.z),t.waypoint={...n},t.hud.objective(`Checkpoint <b>${this.i+1}/${this.cps.length}</b> \xB7 <em>${this.t.toFixed(1)}s</em>`),Hs(t.playerPos(),n,7)&&(t.audio.click(),this.i++,this.t+=2,this.i>=this.cps.length))return this.M.pass(3e3+Math.round(this.t)*50,`${this.t.toFixed(1)}s left on the clock`);this.t<=0&&this.M.fail("Out of time.")}}cleanup(){this.G.scene.remove(this.mk,this.mk2)}},gf=class{constructor(e,t,n){this.G=e,this.M=t,this.def=n,this.stage=0;let i=this.van=new Vn("van",e.scene);i.role="mission",i.mission=!0,i.mode="ai",i.health=1600,i.locked=!0;let r=9,o=5,a=1;i.ai={i:r,j:o,d:a,s:20,turn:null,v:6,max:9,honkT:0},i.pos.set(de(r)-3,0,de(o)+20),i.heading=0,i.driver={kind:"male"},e.vehicles.push(i),e.hud.objective("Intercept the <b>armored Manatee</b> on its Downtown loop. Shoot or ram it until the doors give.")}blips(){return this.stage===0?[{x:this.van.pos.x,z:this.van.pos.z,ch:"\u25BC",c:"#ff4040",mission:!0,edge:!0}]:this.stage===1?[{x:this.bag.position.x,z:this.bag.position.z,ch:"$",c:"#3dff9e",mission:!0,edge:!0}]:[]}update(e){let t=this.G;this.stage===0?(t.waypoint={x:this.van.pos.x,z:this.van.pos.z},this.van.mode==="ai"&&this.van.health<1500&&(t.npcs.loosen(this.van),this.van.mode="loose",t.wanted.crime("copAssault",t.playerPos(),{forceReport:!0,weapon:!0}),t.hud.note("Guards hit the panic button!")),this.van.health<=0&&(this.stage=1,t.explode(this.van.pos.clone(),!1),this.bag=jp(t.scene),this.bag.position.set(this.van.pos.x-Math.cos(this.van.heading)*0-Math.sin(this.van.heading)*4,0,this.van.pos.z-Math.cos(this.van.heading)*4),t.hud.objective("Grab the <b>cash</b>."))):this.stage===1?(this.bag.rotation.y+=e*2,!t.inCar()&&Hs(t.playerPos(),this.bag.position,1.6)&&(t.scene.remove(this.bag),t.audio.cash(),this.loot=15e3,t.cash+=this.loot,t.hud.note("+$15,000"),this.stage=2,t.wanted.escalate(1),t.hud.objective("<i>Lose the cops.</i>"),t.waypoint=null)):this.stage===2&&t.wanted.level===0&&this.M.pass(5e3,"The Manatee is lighter now")}cleanup(){this.van.mission=!1,this.bag&&this.G.scene.remove(this.bag)}},wM=["solana.sunsets","gatorwatch305","kwik_lord","oceandrivedaily","palmira_po_po_scanner","mermaid.vibes","downtown_diego","grassmarsh_greg","yachtrockkim","beachbodbrandon","notaspy_fl","lilneonbby"],SM=["Gator in the Kwik Stop parking lot AGAIN. He looks like he pays rent here.","Sunset over Ocean Drive hit different tonight. No filter. ok slight filter.","Who keeps parking a jet ski on Meridian Ave. Sir this is a street.",'POV: you said "one drink" at the Flamingo.',"Day 43 of asking the city to fix the pothole on 9th. It has a name now. His name is Kevin.","Cops chased a scooter down Collins Row for 20 minutes. The scooter won.","Hot take: Palmira humidity is just free skincare.","Spotted a guy bench pressing a Mako GT door on the beach. Respect.","If you see my flip flop on Solana Beach it is mine. Left one. Reward: vibes.","Grassmarsh airboat tours are back. The mosquitoes are also back. Not sure who is winning.","Bayfront Park drum circle starts at 8. BYO tambourine.","My landlord raised rent again so I am moving into my car. Shoutout Marlin Sedan, roomy."],Gl=class{constructor(e){this.G=e,this.posts=[],this.events=[],this.t=18}blips(){return this.events.filter(e=>!e.done).map(e=>({x:e.x,z:e.z,ch:"\u2605",c:"#b48cff",mission:!1}))}post(e,t){let n={user:In(wM),text:e,event:t,time:this.G.clockStr()};return this.posts.unshift(n),this.posts.length=Math.min(this.posts.length,25),this.G.hud.feedPop(n),n}update(e){let t=this.G;if(this.t-=e,this.t<=0){this.t=Te(35,60);let i=Math.random(),r=t.playerPos(),o=In(t.world.parkingSpots.filter(a=>{let l=Math.hypot(a.x-r.x,a.z-r.z);return l>180&&l<600}))||t.world.parkingSpots[0];if(i<.3&&this.events.length<3){let a={type:"rare",x:o.x,z:o.z,ttl:240},l=new Vn("mako",t.scene,In([16761157,2806980,5991679,15220778]));l.pos.set(o.x,0,o.z),l.heading=o.heading,l.role="mission",l.mission=!0,l.mode="parked",l.locked=!0,t.vehicles.push(l),a.car=l,this.events.push(a),this.post(`Somebody left a Mako GT on ${Hl(o.x,o.z)} with the window cracked lol. Docks Garage pays big for those \u{1F440}`,a)}else if(i<.5&&this.events.length<3){let a={type:"cash",x:o.x+2,z:o.z+2,ttl:200};a.obj=jp(t.scene),a.obj.position.set(a.x,0,a.z),this.events.push(a),this.post(`Bro dropped a whole duffel bag near ${Hl(o.x,o.z)} and drove off??`,a)}else this.post(In(SM))}let n=t.playerPos();for(let i of this.events)if(!i.done){if(i.ttl-=e,i.type==="cash"&&(i.obj.rotation.y+=e*2,!t.inCar()&&Math.hypot(n.x-i.x,n.z-i.z)<1.6)){let r=Math.round(Te(800,3200)/10)*10;t.cash+=r,t.audio.cash(),t.hud.note(`+$${r}`),i.done=!0,t.scene.remove(i.obj)}if(i.type==="rare"){i.car.health<=0&&(i.done=!0,i.car.mission=!1);let r=t.world.pois.find(o=>o.type==="garage").pos;if(t.inCar()===i.car&&(i.x=r.x,i.z=r.z,i.toldPlayer||(i.toldPlayer=!0,t.hud.note("Deliver the Mako to the Docks Garage."))),t.inCar()===i.car&&Math.hypot(n.x-r.x+4,n.z-r.z)<6&&Math.abs(i.car.speed)<4)if(t.wanted.level)t.hud.help("Lose the cops first.");else{let o=Math.round(4e3*i.car.health/1e3/10)*10;t.exitCar(!0),i.car.mission=!1,i.car.role="parked",t.cash+=o,t.audio.cash(),t.hud.big("SOLD",`Mako GT \xB7 +$${o.toLocaleString()}`,"#3dff9e",3),i.done=!0}}i.ttl<=0&&!i.done&&(i.done=!0,i.obj&&t.scene.remove(i.obj),i.car&&t.inCar()!==i.car&&(i.car.mission=!1))}this.events=this.events.filter(i=>!i.done||i.ttl>-1),this.events=this.events.filter(i=>!i.done)}},xf=class{constructor(e,t,n){this.G=e,this.M=t,this.def=n,this.stage=0,this.tr=e.world.trailer,e.waypoint={...this.tr},e.hud.objective("Drive to <b>Static's trailer</b> on the edge of the <em>Grassmarsh</em>."),this.npc=e.spawnFriend("male",10124543,this.tr.x+2,this.tr.z+3)}blips(){return this.stage<2?[{x:this.npc.pos.x,z:this.npc.pos.z,ch:"S",c:"#ffc145",mission:!0,edge:!0}]:[{x:this.safe.x,z:this.safe.z,ch:"\u2302",c:"#ffc145",mission:!0,edge:!0}]}update(e){let t=this.G,n=t.playerPos();this.stage===0&&Hs(n,this.npc.pos,14)?(this.stage=1,t.director.play([["STATIC","You brought wheels? Good. Every cop in Palmira is on channel nine tonight, and they are talking about you."],["FRIDA","Get in, Wendell."],["STATIC","Also I was live-streaming this. Heads up, they triangulated the stream."]],{focus:this.npc.pos,onDone:()=>{t.hud.objective(t.inCar()?"Drive Static to <em>Frida's place</em>.":"Get in a <b>car</b> with Static.")}})):this.stage===1?t.inCar()?(this.stage=2,this.npc.root.visible=!1,this.safe=t.players[1].safe.pos,t.waypoint={x:this.safe.x,z:this.safe.z},t.wanted.crime("copAssault",n,{forceReport:!0}),t.wanted.level=2,t.wanted.status="seen",t.hud.objective("Lose the cops, then drive Static to <em>Frida's place</em>.")):(this.npc.yaw=Math.atan2(n.x-this.npc.pos.x,n.z-this.npc.pos.z),this.npc.animate(e,0)):this.stage===2&&(t.hud.objective(t.wanted.level?"<i>Lose the cops</i>, then take Static to <em>Frida's place</em>.":"Take Static to <em>Frida's place</em>."),t.wanted.level===0&&Hs(n,this.safe,14)&&(this.npc.remove(),this.M.pass(3e3,"Static is safe")))}cleanup(){this.npc?.remove()}},yf=class{constructor(e,t,n){this.G=e,this.M=t,this.def=n,this.stage=0,this.guards=[],this.mansion=e.world.mansion,this.marina=e.world.marina,e.waypoint={x:this.marina.x,z:this.marina.z},e.hud.objective("Cross the causeway to <em>Palmira Key</em> and take a <b>speedboat</b> from the marina.")}blips(){return this.stage===0?[{x:this.marina.x,z:this.marina.z,ch:"\u2693",c:"#ffc145",mission:!0,edge:!0}]:this.stage===1?[{x:this.mansion.ledger.x,z:this.mansion.ledger.z,ch:"\u2605",c:"#ffc145",mission:!0,edge:!0},...this.guards.filter(e=>!e.ch.dead).map(e=>({x:e.ch.pos.x,z:e.ch.pos.z,dot:!0,c:"#ff4040",r:3}))]:[]}spawnGuards(){let e=this.mansion,t=[[-40,-30],[40,-30],[-45,20],[45,20],[0,-36],[-20,40],[20,40],[34,0],[-34,0],[10,-26]];for(let[n,i]of t){let r=this.G.spawnFriend("male",1710623,e.x+n,e.z+i);r.attachWeapon(Math.random()<.5?"smg":"pistol"),r.health=110;let o={ch:r,alert:!1,shootT:1+Math.random(),gang:!0};this.guards.push(o),this.G.npcs.gang.push(o)}}update(e){let t=this.G,n=t.playerPos();this.stage===0&&t.inCar()?.m.boat&&(this.stage=1,t.waypoint={x:this.mansion.ledger.x,z:this.mansion.ledger.z},t.hud.objective("Land on <em>Isla Dorado</em> and steal the <b>ledger</b> from the terrace. Guards shoot on sight.")),this.stage<=1&&!this.guards.length&&Math.hypot(n.x-this.mansion.x,n.z-this.mansion.z)<320&&this.spawnGuards(),this.stage===0&&Math.hypot(n.x-this.mansion.x,n.z-this.mansion.z)<150&&(this.stage=1,t.waypoint={x:this.mansion.ledger.x,z:this.mansion.ledger.z},t.hud.objective("Steal the <b>ledger</b> from the terrace. Guards shoot on sight."));let i=t.playerChar();for(let r of this.guards){let o=r.ch;if(o.dead){o.updateDeath(e);continue}let a=n.x-o.pos.x,l=n.z-o.pos.z,c=Math.hypot(a,l),h=c<60&&t.world.col.los(o.pos.x,o.pos.z,n.x,n.z,2);!r.alert&&(c<38&&h||t.lastShot&&t.t-t.lastShot.t<1&&Math.hypot(t.lastShot.x-o.pos.x,t.lastShot.z-o.pos.z)<70)&&(r.alert=!0,t.hud.note("The guards spotted you!"));let u=0;if(r.alert&&!i.dead){if(o.yaw=Math.atan2(a,l),c>14||!h)u=4.5,o.pos.x+=Math.sin(o.yaw)*u*e,o.pos.z+=Math.cos(o.yaw)*u*e,t.world.col.circle(o.pos,o.r),o.aimDir=null;else if(o.aimDir=new T(a,-.3,l).normalize(),r.shootT-=e,r.shootT<=0){r.shootT=.7+Math.random()*.9;let f=new T;(o.bones.RightHand||o.root).getWorldPosition(f);let d=Math.random()<Math.max(.12,.5-c/60)*(t.inCar()?.5:1);d&&t.damagePlayer(5+Math.random()*6,o.pos),t.fx.tracer(f,new T(n.x+(d?0:(Math.random()-.5)*3),1.2,n.z+(d?0:(Math.random()-.5)*3))),t.audio.gunshot(t.distToCam(o.pos))}}else o.yaw+=e*.2*Math.sin(t.t*.3+o.pos.x);o.animate(e,u)}this.stage===1?(this.mk||(this.mk=ws(t.scene,16761157,1.2,2),this.mk.position.copy(this.mansion.ledger)),this.mk.userData.mat.uniforms.uT.value=t.t,!t.inCar()&&Hs(n,this.mansion.ledger,1.8)&&(t.scene.remove(this.mk),this.stage=2,t.audio.cash(),t.cash+=2e4,t.hud.note("Ledger and $20,000 from the safe."),t.wanted.crime("copAssault",n,{forceReport:!0,weapon:!0}),t.wanted.level=4,t.wanted.status="seen",t.hud.objective("<i>Escape Isla Dorado and lose the cops.</i>"),t.waypoint=null)):this.stage===2&&t.wanted.level===0&&this.M.pass(15e3,"The ledger is yours")}cleanup(){this.mk&&this.G.scene.remove(this.mk);for(let e of this.guards){e.ch.remove();let t=this.G.npcs.gang.indexOf(e);t>=0&&this.G.npcs.gang.splice(t,1)}}};var Wl=class{constructor(){this.ctx=null,this.station=0,this.stations=["OFF","SUNWAVE 98.7","LA PALMA 104.1"]}init(){if(this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=.8,this.master.connect(t.destination),this.sfx=t.createGain(),this.sfx.gain.value=.9,this.sfx.connect(this.master),this.music=t.createGain(),this.music.gain.value=0,this.music.connect(this.master);let n=t.sampleRate*2;this.noise=t.createBuffer(1,n,t.sampleRate);let i=this.noise.getChannelData(0);for(let a=0;a<n;a++)i[a]=Math.random()*2-1;this.eng=t.createOscillator(),this.eng.type="sawtooth",this.eng2=t.createOscillator(),this.eng2.type="square",this.engF=t.createBiquadFilter(),this.engF.type="lowpass",this.engF.frequency.value=600,this.engG=t.createGain(),this.engG.gain.value=0,this.eng.connect(this.engF),this.eng2.connect(this.engF),this.engF.connect(this.engG),this.engG.connect(this.sfx),this.eng.start(),this.eng2.start(),this.scr=this.loopNoise("bandpass",2400,6),this.scrG=this.scr.g,this.sir=t.createOscillator(),this.sir.type="square",this.sirG=t.createGain(),this.sirG.gain.value=0;let r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=1800,this.sir.connect(r),r.connect(this.sirG),this.sirG.connect(this.sfx),this.sir.start(),this.amb=this.loopNoise("lowpass",380,.7),this.amb.g.gain.value=.05,this.waves=this.loopNoise("lowpass",900,.5),this.waves.g.gain.value=0,this.heli=this.loopNoise("lowpass",140,1),this.heliLfo=t.createOscillator(),this.heliLfo.frequency.value=14;let o=this.heliAmt=t.createGain();o.gain.value=0,this.heliLfo.connect(o),o.connect(this.heli.g.gain),this.heliLfo.start(),this.heliBase=0,this.nextNote=t.currentTime+.1,this.step=0,setInterval(()=>this.schedule(),25)}loopNoise(e,t,n){let i=this.ctx.createBufferSource();i.buffer=this.noise,i.loop=!0;let r=this.ctx.createBiquadFilter();r.type=e,r.frequency.value=t,r.Q.value=n;let o=this.ctx.createGain();return o.gain.value=0,i.connect(r),r.connect(o),o.connect(this.sfx),i.start(),{s:i,fl:r,g:o}}burst(e,t,n,i,r=1,o=this.sfx,a=0){if(!this.ctx)return;let l=this.ctx,c=a||l.currentTime,h=l.createBufferSource();h.buffer=this.noise;let u=l.createBiquadFilter();u.type=e,u.frequency.value=t,u.Q.value=r;let f=l.createGain();f.gain.setValueAtTime(i,c),f.gain.exponentialRampToValueAtTime(.001,c+n),h.connect(u),u.connect(f),f.connect(o),h.start(c,Math.random()),h.stop(c+n+.05)}tone(e,t,n,i,r,o=this.sfx,a=0){if(!this.ctx)return;let l=this.ctx,c=a||l.currentTime,h=l.createOscillator();h.type=e,h.frequency.setValueAtTime(t,c),n&&h.frequency.exponentialRampToValueAtTime(n,c+i);let u=l.createGain();u.gain.setValueAtTime(r,c),u.gain.exponentialRampToValueAtTime(.001,c+i),h.connect(u),u.connect(o),h.start(c),h.stop(c+i+.05)}gunshot(e=0,t=!1){let n=Math.max(.05,1-e/120);this.burst("lowpass",t?2600:3200,.22,.9*n),this.tone("sine",140,40,.15,.8*n),this.burst("highpass",5e3,.05,.4*n)}crash(e){this.burst("lowpass",900,.5,Math.min(1,e)),this.burst("bandpass",3e3,.25,Math.min(.6,e*.6),2),this.tone("sine",90,30,.3,Math.min(1,e))}explosion(){this.burst("lowpass",300,2.2,1.4),this.tone("sine",80,20,1.5,1.2)}click(){this.tone("square",1200,600,.05,.15)}cash(){this.tone("triangle",1318,0,.12,.25),this.tone("triangle",1760,0,.25,.2,this.sfx,this.ctx?.currentTime+.08)}punch(){this.burst("lowpass",500,.12,.7)}alarm(){if(this.ctx)for(let e=0;e<6;e++)this.tone("square",900,0,.18,.12,this.sfx,this.ctx.currentTime+e*.36)}thunder(){this.burst("lowpass",160,3.5,1.2),this.tone("sine",55,25,2.5,.8)}rainLevel(e){this.ctx&&(this.rainN||(this.rainN=this.loopNoise("highpass",2200,.3)),this.rainN.g.gain.setTargetAtTime(e*.1,this.ctx.currentTime,.5))}horn(){this.tone("sawtooth",380,0,.35,.18),this.tone("sawtooth",470,0,.35,.14)}passed(){if(!this.ctx)return;let e=this.ctx.currentTime;[523,659,784,1046].forEach((t,n)=>this.tone("triangle",t,0,.6,.2,this.sfx,e+n*.12))}wasted(){this.ctx&&(this.tone("sine",220,55,2.5,.5),this.burst("lowpass",200,2.5,.5))}update(e){if(!this.ctx)return;let t=this.ctx.currentTime,n=e.inCar?.25+Math.abs(e.speed)/50+(e.throttle?.15:0):0,i=e.inCar?n%.42/.42*.6+.4:0;this.eng.frequency.setTargetAtTime(38+i*90+Math.abs(e.speed)*1.2,t,.05),this.eng2.frequency.setTargetAtTime((38+i*90)*.5,t,.05),this.engF.frequency.setTargetAtTime(300+i*1400*(e.throttle?1:.5),t,.08),this.engG.gain.setTargetAtTime(e.inCar?.09+(e.throttle?.07:0):0,t,.1),this.scrG.gain.setTargetAtTime(e.inCar&&e.slip>4?Math.min(.25,(e.slip-4)*.05):0,t,.05);let r=e.sirenDist<200?(1-e.sirenDist/200)*.13:0;this.sirG.gain.setTargetAtTime(r,t,.2),this.sir.frequency.setValueAtTime(650+350*(.5+.5*Math.sin(t*Math.PI*1.1))*(Math.floor(t*.4)%2?1:.9),t),this.waves.g.gain.setTargetAtTime(e.beach*.12*(.6+.4*Math.sin(t*.7)),t,.4),this.amb.g.gain.setTargetAtTime(.04*(1-e.beach),t,1),this.heliBase=e.heliDist<250?(1-e.heliDist/250)*.3:0,this.heli.g.gain.setTargetAtTime(this.heliBase,t,.2),this.heliAmt.gain.setTargetAtTime(this.heliBase*.8,t,.2),this.music.gain.setTargetAtTime(e.inCar&&this.station?.32*(e.slowmo?.4:1):0,t,.3)}schedule(){let e=this.ctx;if(!e||!this.station){e&&(this.nextNote=Math.max(this.nextNote,e.currentTime+.05));return}let n=60/(this.station===1?100:94)/4;for(;this.nextNote<e.currentTime+.12;)this.playStep(this.step,this.nextNote,n),this.nextNote+=n,this.step=(this.step+1)%256}playStep(e,t,n){let i=e%16,r=Math.floor(e/16)%4,o=this.music,a=l=>440*Math.pow(2,(l-69)/12);if(this.station===1){let l=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]][r];i%4===0&&this.kick(t),(i===4||i===12)&&this.snare(t,.35),i%2===1&&this.burst("highpass",8e3,.04,.12,1,o,t),i%2===0&&this.tone("sawtooth",a(l[0]-24),0,n*1.8,.16,o,t);let c=l[i%3]+(i%6>2?12:0);if(this.tone("square",a(c+12),0,n*.9,.04,o,t),i===0)for(let h of l)this.pad(a(h),n*16,t);(e%64===32||e%64===40)&&this.tone("triangle",a(l[2]+24),0,n*6,.06,o,t)}else{let l=[[62,65,69],[58,62,65],[60,64,67],[57,61,64]][r];if(i%4===0&&this.kick(t,.9),[3,6,11,14].includes(i)&&this.snare(t,.3,1800),i%2===0&&this.burst("highpass",7e3,.03,.08,1,o,t),[0,3,6,8,11,14].includes(i)&&this.tone("sine",a(l[0]-24),0,n*2.2,.32,o,t),[0,2,3,5,7,10,12,13].includes(i)&&r%2===0&&this.pluck(a(l[i*7%3]+12),t,n),i===0)for(let c of l)this.pad(a(c),n*16,t,.025)}}kick(e,t=1){this.tone("sine",150,42,.32,.6*t,this.music,e)}snare(e,t,n=2200){this.burst("bandpass",n,.16,t,.8,this.music,e),this.tone("triangle",220,120,.08,t*.4,this.music,e)}pad(e,t,n,i=.035){let r=this.ctx;for(let o of[-7,7]){let a=r.createOscillator();a.type="sawtooth",a.frequency.value=e,a.detune.value=o;let l=r.createBiquadFilter();l.type="lowpass",l.frequency.value=1100;let c=r.createGain();c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(i,n+.4),c.gain.linearRampToValueAtTime(0,n+t),a.connect(l),l.connect(c),c.connect(this.music),a.start(n),a.stop(n+t+.1)}}pluck(e,t,n){let i=this.ctx.createOscillator();i.type="triangle",i.frequency.value=e;let r=this.ctx.createGain();r.gain.setValueAtTime(.12,t),r.gain.exponentialRampToValueAtTime(.001,t+n*2.5),i.connect(r),r.connect(this.music),i.start(t),i.stop(t+n*3)}nextStation(){return this.station=(this.station+1)%this.stations.length,this.stations[this.station]}};var ct=s=>document.getElementById(s),Af="caravaggio_v1",Gs={};try{Gs=JSON.parse(localStorage.getItem(Af)||"{}")}catch{Gs={}}var Qo=ct("c"),Si=new $a({canvas:Qo,antialias:!1,powerPreference:"high-performance"});Si.toneMapping=Wo;Si.toneMappingExposure=.95;Si.shadowMap.enabled=!0;Si.shadowMap.type=iu;var Gn=new Pr,St=new hn(62,innerWidth/innerHeight,.15,9500),Ws=new Sl(Si);Ws.addPass(new El(Gn,St));var Yl=new Xr(new ie(innerWidth,innerHeight),.5,.55,.9);Ws.addPass(Yl);Ws.addPass(new Tl);var to=new Wr({uniforms:{tDiffuse:{value:null},uTime:{value:0},uSat:{value:1.12},uWasted:{value:0},uSlow:{value:0},uDusk:{value:0},uRes:{value:new ie(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime,uSat,uWasted,uSlow,uDusk; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    void main(){
      vec2 c = vUv-0.5; float r2 = dot(c,c);
      vec2 off = c*r2*0.012*(1.+uSlow*2.);
      vec3 col = vec3(texture2D(tDiffuse,vUv+off).r, texture2D(tDiffuse,vUv).g, texture2D(tDiffuse,vUv-off).b);
      float l = dot(col, vec3(0.299,0.587,0.114));
      col += mix(vec3(-0.01,0.015,0.035), vec3(0.04,0.015,-0.025), smoothstep(0.15,0.75,l)) * (0.8+uDusk*0.6);
      col = mix(vec3(l), col, uSat - uWasted*1.05 - uSlow*0.45);
      col = mix(col, col*col*(3.-2.*col), 0.32);
      col *= mix(vec3(1.), vec3(0.85,0.92,1.08), uSlow);
      col = mix(col, vec3(l)*vec3(1.05,0.95,0.95), uWasted*0.6);
      col *= 1. - r2*(0.55+uSlow*0.8+uWasted*0.6);
      col += (hash(vUv*1000.+uTime)-0.5)*0.028;
      gl_FragColor = vec4(col,1.);
    }`});Ws.addPass(to);var om={high:{pr:Math.min(devicePixelRatio,1.5),shadow:2048,traffic:28,peds:24,bloom:!0},low:{pr:Math.min(devicePixelRatio,1)*.75,shadow:1024,traffic:16,peds:12,bloom:!1}},no=Gs.quality||"high";function am(){let s=om[no];p.quality=s,Si.setPixelRatio(s.pr),Ws.setPixelRatio(s.pr),lm(),Yl.enabled=s.bloom,ct("gfx").textContent="GRAPHICS: "+no.toUpperCase()}function lm(){Si.setSize(innerWidth,innerHeight,!1),Ws.setSize(innerWidth,innerHeight),St.aspect=innerWidth/innerHeight,St.updateProjectionMatrix()}addEventListener("resize",lm);var p=window.G={scene:Gn,camera:St,renderer:Si,t:0,hours:Gs.hours??18.1,night:0,dusk:0,state:"loading",cash:Gs.cash??1500,bank:Gs.bank??8e3,mask:!1,focus:100,slowmo:1,weapon:"pistol",ammo:{pistol:96,smg:180},vehicles:[],camYaw:Math.PI,camPitch:.2,camFwd:new T,waypoint:null,route:null,keys:new Set,keysOnce:new Set,mouse:{dx:0,dy:0,l:!1,r:!1,lOnce:!1},save:Gs,quality:om[no],lastCar:null,cur:1};p.player=()=>p.players[p.cur];p.playerChar=()=>p.players?p.player().ch:null;p.inCar=()=>p.players?p.player().car:null;p.playerPos=()=>{let s=p.inCar();return s?s.pos:p.player().ch.pos};p.weaponDrawn=()=>p.weapon!=="fists"&&!p.inCar();p.distToCam=s=>St.position.distanceTo(s);p.clockStr=()=>`${String(Math.floor(p.hours)%24).padStart(2,"0")}:${String(Math.floor(p.hours%1*60)).padStart(2,"0")}`;p.persist=()=>{try{localStorage.setItem(Af,JSON.stringify({cash:p.cash,bank:p.bank,done:[...p.missions.done],hours:p.hours,quality:no}))}catch{}};var Kl=new ko;Kl.onProgress=(s,e,t)=>{ct("loadbar").firstChild.style.width=e/t*100+"%"};var EM=new _l(Kl),TM=new Or(Kl),AM=(s,e)=>new Promise((t,n)=>s.load(e,t,void 0,n));function Qp(s){return new Promise((e,t)=>{let n=document.createElement("script");n.src=`assets/model-${s}.js`,n.async=!0,n.onload=()=>{try{let i=atob(window["__MODEL_"+s]),r=new Uint8Array(i.length);for(let o=0;o<i.length;o++)r[o]=i.charCodeAt(o);delete window["__MODEL_"+s],EM.parse(r.buffer,"",e,t),Kl.onProgress("",++RM,3)}catch(i){t(i)}},n.onerror=t,document.head.appendChild(n)})}var RM=0;Promise.all([Qp("soldier"),Qp("michelle"),AM(TM,"assets/waternormals.jpg"),document.fonts?.ready]).then(([s,e,t])=>{Kp(s,e),p.world=Bp(Gn,Si,{waterNormals:t}),p.props=Hp(Gn,p.world),CM()}).catch(s=>{console.error(s),ct("play").textContent="LOAD FAILED"});function CM(){p.fx=new Ll(Gn),p.audio=new Wl,p.profile=new Fl,p.wanted=new Ol(p),p.npcs=new Dl(p),p.hud=new kl(p),p.hud.buildBaseMap(p.world);let s=p.world.pois.find(r=>r.name==="Rafa's Place"),e=p.world.pois.find(r=>r.name==="Frida's Place"),t=new Wi(Gn,"male",new ue(12896722)),n=new Wi(Gn,"female",new ue(16777215));t.pos.set(s.pos.x-1,0,s.pos.z+2),n.pos.set(e.pos.x-1,0,e.pos.z+2),t.health=n.health=100,t.armor=50,n.armor=50,p.players=[{name:"Rafa",ch:t,car:null,safe:s},{name:"Frida",ch:n,car:null,safe:e}],t.attachWeapon("pistol"),n.attachWeapon("pistol"),p.missions=new Vl(p),p.feed=new Gl(p),p.weather=new Nl(Gn),p.director=new Ul(p),p.tutorial=new zl(p),p.spawnFriend=(r,o,a,l)=>{let c=new Wi(Gn,r,new ue(o));return c.pos.set(a,0,l),c},p.phoneOpen=()=>ui,p.lockPointer=io,p.unlockPointer=Zl;for(let[r,o,a]of[[1434,46,0],[1463,46,0],[1434,-46,Math.PI],[1490,10,Math.PI/2],[872,140,Math.PI/2],[872,-220,Math.PI/2]]){let l=new Vn("tarpon",Gn);l.pos.x=r,l.pos.z=o,l.heading=a,l.role="boat",l.mode="parked",p.vehicles.push(l)}p.poiMarkers=p.world.pois.filter(r=>!["hospital","police"].includes(r.type)).map(r=>{let o={store:2746367,respray:16742938,clothes:16732043,safe:16764762,garage:4063134}[r.type],a=r.type==="respray"||r.type==="garage",l=ws(Gn,o,a?3.2:1.1,a?2.2:1.6);return r.mpos=new T(a?r.pos.x-4:r.pos.x,0,r.pos.z),l.position.copy(r.mpos),r.marker=l,l});let i=new Vn("marlin",Gn,15896501);i.pos.set(de(4)+5,0,de(4)+30),i.heading=0,i.role="parked",i.mode="parked",i.locked=!1,p.vehicles.push(i),p.lastCar=i,am(),p.world.setTime(19,n.pos),p.camYaw=-Math.PI/2,n.yaw=-Math.PI/2,t.yaw=-Math.PI/2,p.state="title",ct("play").disabled=!1,ct("play").textContent="PLAY",requestAnimationFrame(fm)}addEventListener("keydown",s=>{if(s.repeat){p.keys.add(s.code);return}p.keys.add(s.code),p.keysOnce.add(s.code),["Space","Tab","ArrowUp","ArrowDown"].includes(s.code)&&s.preventDefault(),s.code==="Escape"&&(p.state==="play"&&!ui?Jl(!0):ui?$l(!1):p.state==="map"&&Ef(!1))});addEventListener("keyup",s=>p.keys.delete(s.code));addEventListener("mousemove",s=>{if(document.pointerLockElement===Qo||p.state==="play"){if(p.wheelOpen){p.wheelVec.x+=s.movementX||0,p.wheelVec.y+=s.movementY||0;return}p.mouse.dx+=s.movementX||0,p.mouse.dy+=s.movementY||0}});Qo.addEventListener("mousedown",s=>{p.state==="play"&&!ui&&(io(),s.button===0&&(p.mouse.l=!0,p.mouse.lOnce=!0),s.button===2&&(p.mouse.r=!0))});addEventListener("mouseup",s=>{s.button===0&&(p.mouse.l=!1),s.button===2&&(p.mouse.r=!1)});addEventListener("contextmenu",s=>s.preventDefault());addEventListener("wheel",s=>{p.state==="map"?p.hud.mapZoom=$e(p.hud.mapZoom*(s.deltaY<0?1.15:.87),.2,3):p.state==="play"&&!p.inCar()&&DM(s.deltaY>0?1:-1)},{passive:!0});var Sf=!1;function io(){if(document.pointerLockElement!==Qo)try{Qo.requestPointerLock?.()?.catch?.(()=>{})}catch{}}document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&p.state==="play"&&!Sf&&!ui&&!p.director?.active&&Jl(!0),Sf=!1});function Zl(){document.pointerLockElement&&(Sf=!0,document.exitPointerLock())}ct("play").onclick=()=>{p.audio.init(),ct("title").style.display="none",ct("fade").style.opacity=0,p.state="play",p.hud.show(!0),io(),p.tutorial.done||setTimeout(()=>p.tutorial.start(),1200),p.hud.area(Rl(p.playerPos().x,p.playerPos().z)),p.tutorial.done&&p.hud.note("Open the map with M. Yellow blips are story jobs.",6)};ct("controls").onclick=()=>{ct("title").style.display="none",p.state="title-pause",ct("pause").style.display="flex"};ct("resume").onclick=()=>{if(p.state==="title-pause"){ct("pause").style.display="none",ct("title").style.display="flex",p.state="title";return}Jl(!1)};ct("gfx").onclick=()=>{no=no==="high"?"low":"high",am(),PM(),p.persist()};ct("skiptut").onclick=()=>{p.tutorial.active&&p.tutorial.skip(),Jl(!1)};ct("handbookBtn").onclick=()=>{ct("handbook").style.display="block"};ct("hbClose").onclick=()=>{ct("handbook").style.display="none"};ct("reset").onclick=()=>{try{localStorage.removeItem(Af)}catch{}location.reload()};function PM(){let s=p.quality.shadow;Gn.traverse(e=>{e.isDirectionalLight&&e.shadow.mapSize.x!==s&&(e.shadow.mapSize.set(s,s),e.shadow.map?.dispose(),e.shadow.map=null)})}function Jl(s){if(s){p.state="pause",ct("pause").style.display="flex",Zl();let e=p.profile.stats;ct("pstats").innerHTML=`Criminal profile: <b>${p.profile.tier()}</b> \xB7 ${e.kills} kills \xB7 ${e.robberies} robberies \xB7 ${e.cars} cars taken \xB7 Missions ${p.missions.done.size}/${p.missions.defs.length}`}else p.state="play",ct("pause").style.display="none",io()}var wi=null;function Ef(s){if(s){p.state="map",ct("map").style.display="block",Zl();let e=p.playerPos();p.hud.mapPan={x:e.x,z:e.z}}else p.state="play",ct("map").style.display="none",io()}ct("mapc").addEventListener("mousedown",s=>{wi={x:s.clientX,y:s.clientY,px:p.hud.mapPan.x,pz:p.hud.mapPan.z,moved:!1}});ct("mapc").addEventListener("mousemove",s=>{if(!wi)return;let e=s.clientX-wi.x,t=s.clientY-wi.y;Math.abs(e)+Math.abs(t)>4&&(wi.moved=!0),p.hud.mapPan.x=wi.px-e/p.hud.mapZoom,p.hud.mapPan.z=wi.pz-t/p.hud.mapZoom});ct("mapc").addEventListener("mouseup",s=>{if(wi&&!wi.moved){let e=ct("mapc").getBoundingClientRect(),t=p.hud.mapToWorld(s.clientX-e.left,s.clientY-e.top);p.waypoint&&Math.hypot(p.waypoint.x-t.x,p.waypoint.z-t.z)<30/p.hud.mapZoom?p.waypoint=null:p.waypoint=t,p.audio.click()}wi=null});var ui=!1,Tf=null,IM=[["Glimpse","#ff4f8b","G"],["Scanr","#2ad4c4","S"],["BuxBank","#3ecf6a","$"],["Profile","#9b4dff","P"],["Jobs","#ffc145","J"],["Radio","#ff9a3c","\u266A"]];ct("apps").innerHTML=IM.map((s,e)=>`<div class="app" data-i="${e}"><i style="background:${s[1]}">${s[2]}</i>${s[0]}</div>`).join("");ct("apps").onclick=s=>{let e=s.target.closest(".app");e&&LM(+e.dataset.i)};function $l(s){ui=s,ct("phone").style.display=s?"block":"none",s?(Zl(),Tf=null,ct("phView").style.display="none",p.audio.click()):io()}function LM(s){Tf=s;let e=ct("phView");e.style.display="block",p.audio.click();let t='<span class="back" id="phBack">\u2039 Home</span>';if(s===0)e.innerHTML=t+"<h3>Glimpse</h3>"+(p.feed.posts.length?p.feed.posts.map((n,i)=>`<div class="post" data-k="${i}"><b>@${n.user}</b> \xB7 <span style="opacity:.6">${n.time}</span><br>${n.text}${n.event&&!n.event.done?'<div class="go">TAP TO SET WAYPOINT</div>':""}</div>`).join(""):'<div style="opacity:.6">Nothing yet. Solana is quiet... for now.</div>'),e.querySelectorAll(".post").forEach(n=>n.onclick=()=>{let i=p.feed.posts[+n.dataset.k];i.event&&!i.event.done&&(p.waypoint={x:i.event.x,z:i.event.z},p.hud.note("Waypoint set."),$l(!1))});else if(s===1){let n=p.playerPos(),i=null,r=30;for(let o of p.vehicles){let a=Math.hypot(o.pos.x-n.x,o.pos.z-n.z);a<r&&o!==p.inCar()&&(r=a,i=o)}e.innerHTML=t+"<h3>Scanr</h3>"+(i?`<div class="row"><span>Model</span><b>${i.m.name}</b></div><div class="row"><span>Maker</span><b>${i.m.maker}</b></div><div class="row"><span>Resale value</span><b>$${i.m.value.toLocaleString()}</b></div><div class="row"><span>Security</span><b>${["None","Basic","Electronic","Immobilizer"][Math.min(i.m.security,3)]}</b></div><div class="row"><span>Tracker</span><b>${i.tracker?"Yes":"No"}</b></div><div class="row"><span>Tool needed</span><b>${i.m.security>=3?"Smash + bypass":i.m.security===2?"Slim Jim (hard)":"Slim Jim"}</b></div><div class="row"><span>Flagged by police</span><b>${i.identified?"YES":"No"}</b></div>`:'<div style="opacity:.6">No vehicle within 30 m.</div>')}else if(s===2)e.innerHTML=t+`<h3>BuxBank</h3><div class="row"><span>Wallet</span><b>$${Math.floor(p.cash).toLocaleString()}</b></div><div class="row"><span>Bank</span><b>$${Math.floor(p.bank).toLocaleString()}</b></div><p style="opacity:.7">Wallet cash is lost if you get wasted or busted. Deposit at any Kwik Stop ATM.</p>`;else if(s===3){let n=p.profile.stats;e.innerHTML=t+`<h3>Profile</h3><div class="row"><span>Character</span><b>${p.player().name}</b></div><div class="row"><span>Criminal profile</span><b>${p.profile.tier()}</b></div><div class="row"><span>Kills</span><b>${n.kills}</b></div><div class="row"><span>Robberies</span><b>${n.robberies}</b></div><div class="row"><span>Cars taken</span><b>${n.cars}</b></div><div class="row"><span>Crimes reported</span><b>${n.crimes}</b></div>`}else s===4?(e.innerHTML=t+"<h3>Jobs</h3>"+p.missions.defs.map(n=>`<div class="post" data-id="${n.id}"><b>${n.title}</b> ${p.missions.done.has(n.id)?'<span style="color:#3ecf6a">\u2713 DONE</span>':p.missions.available(n)?"":'<span style="opacity:.6">LOCKED</span>'}<br><span style="opacity:.8">${n.blurb}</span><br><span style="opacity:.6">${n.who>=0?p.players[n.who].name+" only":"Rafa or Frida"}</span>${p.missions.available(n)?'<div class="go">TAP TO SET WAYPOINT</div>':""}</div>`).join(""),e.querySelectorAll(".post").forEach(n=>n.onclick=()=>{let i=p.missions.defs.find(r=>r.id===n.dataset.id);p.missions.available(i)&&(p.waypoint={...i.start},$l(!1))})):s===5&&(e.innerHTML=t+`<h3>Radio</h3><p style="opacity:.8">Get in a car and press <b>R</b> to cycle stations.</p>${p.audio.stations.map((n,i)=>`<div class="row"><span>${n}</span><b>${i===p.audio.station?"\u25B6":""}</b></div>`).join("")}`);ct("phBack").onclick=()=>{ct("phView").style.display="none",Tf=null}}p.damagePlayer=(s,e)=>{let t=p.playerChar();if(!t.dead){if(p.inCar()&&(p.inCar().damage(s*3),s*=.35),t.armor>0){let n=Math.min(t.armor,s*.7);t.armor-=n,s-=n}t.health-=s,p.hurtT=.4,t.health<=0&&um()}};p.explode=(s,e=!0)=>{p.audio.explosion(),p.shake=1.2;for(let n=0;n<26;n++)p.fx.emit(s.clone().add(new T(Te(-1.5,1.5),Te(.3,2),Te(-1.5,1.5))),n<12?16752704:2236962,Te(1.5,3.5),Te(.6,2.5),new T(Te(-3,3),Te(2,7),Te(-3,3)),2.5,n<12?1:.7,n<12);p.fx.flash.position.copy(s).y+=2,p.fx.flash.intensity=400,p.fx.flash.distance=40;for(let n of[...p.npcs.peds,...p.npcs.cops,...p.npcs.gang])!n.ch.dead&&n.ch.pos.distanceTo(s)<7&&n.ch.die(n.ch.pos.clone().sub(s).normalize());let t=p.playerChar();e&&t.pos.distanceTo(s)<7&&!p.inCar()&&p.damagePlayer(80*(1-t.pos.distanceTo(s)/7),s);for(let n of p.vehicles){let i=Math.hypot(n.pos.x-s.x,n.pos.z-s.z);i>.5&&i<8&&(n.vel.x+=(n.pos.x-s.x)/i*8,n.vel.y+=(n.pos.z-s.z)/i*8,n.mode==="ai"&&p.npcs.loosen(n))}p.npcs.scare(s,80)};p.exitCar=s=>Cf(s);var Qr=0,hi=null,Ft=null,Zo=null,em={fists:{dmg:34,rate:.45},pistol:{dmg:38,rate:.26,spread:.008},smg:{dmg:20,rate:.085,spread:.022,auto:!0}};function DM(s){let e=["fists","pistol","smg"];Jo(e[(e.indexOf(p.weapon)+s+3)%3])}function Jo(s){p.weapon=s,p.playerChar().attachWeapon(s),p.audio.click()}function cm(s,e){let t=null,n=99;for(let i of p.vehicles){let r=Math.hypot(i.pos.x-s.x,i.pos.z-s.z)-(i.m.boat?1.5:0);r<e&&r<n&&i.health>0&&!i.flooded&&(n=r,t=i)}return t}function Rf(s,e){let t=p.player();if(s.mode==="ai"||s.driver&&s.mode!=="player"){let n={x:Math.cos(s.heading),z:-Math.sin(s.heading)};if(s.driver&&!s.driver.cop){let i=p.npcs.spawnPed(p.playerPos());i&&(i.ch.pos.set(s.pos.x+n.x*1.8,0,s.pos.z+n.z*1.8),i.ai.mode="wander",i.fleeT=10,i.threat={x:s.pos.x,z:s.pos.z})}s.ai?.turn&&p.npcs.nodeBusy.get(s.ai.turn.key)===s&&p.npcs.nodeBusy.delete(s.ai.turn.key),p.wanted.crime(s.m.police?"copAssault":"carjack",p.playerPos()),p.audio.punch()}if(s.role==="police"){let n=p.npcs.policeCars.indexOf(s);n>=0&&p.npcs.policeCars.splice(n,1)}s.driver=null,s.mode="player",s.role=s.mission?"mission":"player",s.locked=!1,s.ai=null,t.car=s,t.ch.root.visible=!1,p.lastCar=s,p.hud.vehicle(s.m.name,s.m.maker),p.audio.station===0&&!p._radioOnce&&(p._radioOnce=!0,p.audio.station=1),p.audio.station&&p.hud.radio(p.audio.stations[p.audio.station]),p.camYaw=s.heading,p.profile.stats.cars+=e==="own"?0:1,s.tracker&&e!=="own"&&!s.mission&&(s.trackerT=25)}function Cf(s){let e=p.player(),t=e.car;if(!t)return;let n={x:Math.cos(t.heading),z:-Math.sin(t.heading)};e.ch.pos.set(t.pos.x+n.x*1.7,0,t.pos.z+n.z*1.7),e.ch.yaw=t.heading,p.world.col.circle(e.ch.pos,.4),e.ch.root.visible=!0,t.mode="parked",t.role=t.mission?"mission":"free",t.throttle=0,t.handbrake=!1,e.car=null,p.lastCar=t,p.camYaw=t.heading}function NM(s){s.m.security>=3&&p.hud.note("High-security car: no Slim Jim. Press E to smash it."),hi={v:s,x:0,dir:1,z0:Te(.25,.7),speed:s.m.security>=2?1.9:1.3,hard:s.m.security>=3},hi.z1=hi.z0+(s.m.security>=2?.1:.16)}function tm(s){p.audio.burst("highpass",3e3,.4,.8),p.audio.alarm(),s.alarm=4;for(let e=0;e<8;e++)p.fx.emit(s.pos.clone().add(new T(0,1.1,0)),13625599,.15,.6,new T(Te(-2,2),Te(1,3),Te(-2,2)),0,.9);p.wanted.crime("theft",p.playerPos()),Rf(s,"steal")}function UM(s,e){let t=p.player(),n=t.ch,i=p.keys;if(n.dead){n.updateDeath(s);return}let r=p.mouse.r&&p.weapon!=="fists"&&!n.swimming,o={x:Math.sin(p.camYaw),z:Math.cos(p.camYaw)},a={x:-Math.cos(p.camYaw),z:Math.sin(p.camYaw)},l=0,c=0,h=(i.has("KeyW")?1:0)-(i.has("KeyS")?1:0),u=(i.has("KeyD")?1:0)-(i.has("KeyA")?1:0);if(hi){zM(e),n.animate(s,0);return}l=o.x*h+a.x*u,c=o.z*h+a.z*u;let f=Math.hypot(l,c),d=0;f>.01&&(l/=f,c/=f,d=r?1.8:i.has("ShiftLeft")||i.has("ShiftRight")?6.6:4.2);let x=1/Math.max(p.slowmo,.45),y=Cl(n.pos.x,n.pos.z)?-1:Jr(n.pos.x,n.pos.z);n.swimming=y>1.15,n.swimming&&(d=f>.01?i.has("ShiftLeft")||i.has("ShiftRight")?3.6:2.3:0),n.pos.x+=l*d*s*x,n.pos.z+=c*d*s*x,n.root.rotation.x=Nt(n.root.rotation.x,n.swimming&&d>0?1.25:0,1-Math.exp(-6*e)),r||p.mouse.l&&p.weapon!=="fists"?n.yaw=bs(n.yaw,p.camYaw,1-Math.exp(-20*e)):f>.01&&(n.yaw=bs(n.yaw,Math.atan2(l,c),1-Math.exp(-12*e)));let g=n.swimming?gn-1.32:Cl(n.pos.x,n.pos.z)?0:Math.min(0,Zr(n.pos.x,n.pos.z));i.has("Space")&&n.onGround&&!n.swimming&&(n.vy=5.2,n.onGround=!1),n.vy-=15*s,n.pos.y+=n.vy*s,(n.pos.y<=g||n.swimming)&&(n.pos.y=n.swimming?Nt(n.pos.y,g,1-Math.exp(-5*s)):g,n.vy=0,n.onGround=!0),n.swimming&&Math.random()<.08&&d>0&&p.fx.emit(new T(n.pos.x,gn+.05,n.pos.z),16777215,.5,.8,new T(0,.3,0),2,.5),n.pos.x=$e(n.pos.x,-820,2400),n.pos.z=$e(n.pos.z,-1300,1300),p.world.col.circle(n.pos,n.r,n.pos.y);for(let _ of p.vehicles){let M=n.pos.x-_.pos.x,v=n.pos.z-_.pos.z;if(Math.abs(M)>4||Math.abs(v)>4)continue;let U=Math.cos(_.heading),C=Math.sin(_.heading),L=M*U-v*C,I=M*C+v*U,E=_.m.W/2+.3,b=_.m.L/2+.3;Math.abs(L)<E&&Math.abs(I)<b&&n.pos.y<1.2&&(E-Math.abs(L)<b-Math.abs(I)?L=Math.sign(L)*E:I=Math.sign(I)*b,n.pos.x=_.pos.x+L*U+I*C,n.pos.z=_.pos.z-L*C+I*U)}n.aimDir=r||Qr>em[p.weapon].rate*.3&&p.weapon!=="fists"?p.camFwd.clone():p.punchT>0?new T(Math.sin(n.yaw),0,Math.cos(n.yaw)):null,p.punchT=(p.punchT||0)-e,n.animate(s,d*(f>.01?1:0)),n.health<50&&(n.health+=s*1.2),Qr-=e;let m=em[p.weapon];if((p.mouse.lOnce||m.auto&&p.mouse.l)&&Qr<=0&&!ui&&!n.swimming&&!p.wheelOpen&&(p.weapon==="fists"?(Qr=m.rate,FM()):p.ammo[p.weapon]>0?(Qr=m.rate,OM(m)):(p.audio.click(),Qr=.3,p.hud.note("Out of ammo. Kwik Stops sell more."))),p.hud.reticle(r?p.retHit?"hit":"aim":"dot"),p.keysOnce.has("Digit1")&&!Zo&&Jo("fists"),p.keysOnce.has("Digit2")&&!Zo&&(Jo("pistol"),p._pickedWeapon=!0),p.keysOnce.has("Digit3")&&!Zo&&Jo("smg"),KM(),p.keysOnce.has("KeyF")){let _=cm(n.pos,4.6);_&&(_.mode==="parked"&&_.locked&&_.role!=="free"&&_.role!=="player"?NM(_):Rf(_,_===p.lastCar?"own":"steal"))}}function zM(s){let e=hi;if(e.x+=e.dir*e.speed*s,e.x>1&&(e.x=1,e.dir=-1),e.x<0&&(e.x=0,e.dir=1),p.hud.lockpick(e),p.keysOnce.has("KeyF")&&!e.hard)if(e.x>=e.z0&&e.x<=e.z1){p.audio.click(),p.hud.note("Clean entry.");let t=e.v;hi=null,p.hud.lockpick(null),Rf(t,"steal"),t.tracker&&(t.trackerT=25)}else{let t=e.v;hi=null,p.hud.lockpick(null),p.hud.note("The Slim Jim slipped. Window it is."),tm(t)}else if(p.keysOnce.has("KeyE")){let t=e.v;hi=null,p.hud.lockpick(null),tm(t)}else(p.keys.has("KeyW")||p.keys.has("KeyS")||Math.hypot(e.v.pos.x-p.playerChar().pos.x,e.v.pos.z-p.playerChar().pos.z)>4)&&(hi=null,p.hud.lockpick(null))}var Xi=new T,Vs=new T;function nm(s,e,t,n){let i=s.x-t.x,r=s.y-t.y,o=s.z-t.z,a=i*e.x+r*e.y+o*e.z,l=i*i+r*r+o*o-n*n,c=a*a-l;if(c<0)return 1/0;let h=-a-Math.sqrt(c);return h>0?h:1/0}function hm(s=0){Vs.copy(St.position),Xi.copy(p.camFwd).add(new T(Te(-s,s),Te(-s,s),Te(-s,s))).normalize();let e=p.playerChar(),t=St.position.distanceTo(e.pos.clone().setY(1.5))+.6,n=p.world.col.ray(Vs,Xi,300),i=null,r="";Vs.y+Xi.y*n<0&&Xi.y<0&&(n=Math.min(n,-Vs.y/Xi.y));let o=[...p.npcs.peds,...p.npcs.cops,...p.npcs.gang];for(let l of o){if(l.ch.dead||!l.ch.root.visible)continue;let c=l.ch.pos;for(let[h,u,f]of[[1.62,.17,"head"],[1.2,.34,"body"],[.6,.3,"legs"]]){let d=nm(Vs,Xi,{x:c.x,y:c.y+h,z:c.z},u);d>t&&d<n&&(n=d,i=l,r=f)}}let a=null;for(let l of p.vehicles){if(l===p.inCar())continue;let c=nm(Vs,Xi,{x:l.pos.x,y:.9,z:l.pos.z},Math.max(l.m.W,1.6)*.75);c>t&&c<n&&(n=c,a=l,i=null)}return{t:n,ped:i,part:r,car:a,point:Vs.clone().addScaledVector(Xi,n)}}function OM(s){p.ammo[p.weapon]--,p.lastShot={t:p.t,x:p.playerPos().x,z:p.playerPos().z};let e=hm(s.spread*(p.mouse.r?.4:1.6)),t=new T;(p.playerChar().bones.RightHand||p.playerChar().root).getWorldPosition(t),p.fx.tracer(t,e.point),p.audio.gunshot(0,p.weapon==="smg"),p.shake=Math.max(p.shake||0,.12),p.fx.emit(t,16760944,.35,.06,new T,0,1,!0);let n=p.playerPos();if(e.ped){let i=s.dmg*(e.part==="head"?3:e.part==="legs"?.7:1);e.ped.ch.health-=i;for(let r=0;r<5;r++)p.fx.emit(e.point,7997962,.25,.4,new T(Te(-1,1),Te(0,2),Te(-1,1)),1.5,.8);e.ped.ch.health<=0?(e.ped.ch.die(Xi.clone()),p.wanted.crime(e.ped.cop?"copAssault":"murder",n,{weapon:!0}),e.ped.cop&&(p.profile.stats.cops++,p.wanted.escalate(1))):(e.ped.fleeT=8,e.ped.threat={x:n.x,z:n.z},p.wanted.crime(e.ped.cop?"copAssault":"assault",n,{weapon:!0}))}else if(e.car){e.car.damage(s.dmg*1.2);for(let i=0;i<3;i++)p.fx.emit(e.point,16765056,.12,.25,new T(Te(-3,3),Te(0,3),Te(-3,3)),0,1,!0);e.car.mode==="ai"&&Math.random()<.3&&p.npcs.loosen(e.car),e.car.m.police?p.wanted.crime("copAssault",n,{weapon:!0}):p.wanted.crime("gunfire",n,{weapon:!0})}else{for(let i=0;i<4;i++)p.fx.emit(e.point,14207144,.18,.35,new T(Te(-1.5,1.5),Te(0,2),Te(-1.5,1.5)),2,.7);p.wanted.crime("gunfire",n,{weapon:!0})}p.npcs.scare(n,55)}function FM(){let s=p.playerChar();p.punchT=.18;let e={x:Math.sin(s.yaw),z:Math.cos(s.yaw)};for(let t of[...p.npcs.peds,...p.npcs.cops,...p.npcs.gang]){if(t.ch.dead)continue;let n=t.ch.pos.x-s.pos.x,i=t.ch.pos.z-s.pos.z,r=Math.hypot(n,i);if(r<1.8&&(n*e.x+i*e.z)/r>.4){p.audio.punch(),t.ch.health-=34,t.ch.pos.x+=n/r*.6,t.ch.pos.z+=i/r*.6,t.ch.health<=0?(t.ch.die(new T(n,0,i).normalize()),p.wanted.crime(t.cop?"copAssault":"murder",s.pos)):(t.fleeT=8,t.threat={x:s.pos.x,z:s.pos.z},p.wanted.crime(t.cop?"copAssault":"assault",s.pos));return}}}function BM(s,e){let t=p.inCar(),n=p.keys,i=n.has("KeyW")?1:0,r=n.has("KeyS")?1:0;t.throttle=i?1:r?-1:0,t.brake=0,r&&t.speed>1&&(t.throttle=0,t.brake=1),i&&t.speed<-1&&(t.throttle=0,t.brake=1);let o=(n.has("KeyA")?1:0)-(n.has("KeyD")?1:0);t.steer=Nt(t.steer,o,1-Math.exp(-(o?6:9)*s)),t.handbrake=n.has("Space"),p.keysOnce.has("KeyE")&&p.audio.horn(),p.keysOnce.has("KeyR")&&p.hud.radio(p.audio.nextStation());let a=t.m.boat?t.boatPhysics(s,p.t):t.physics(s,p.world.col);if(t.m.boat&&Math.abs(t.speed)>4&&Math.random()<.6){let l=new T(t.pos.x-Math.sin(t.heading)*t.lenHalf,gn+.1,t.pos.z-Math.cos(t.heading)*t.lenHalf);p.fx.emit(l,16777215,.9,1.4,new T(Te(-1,1),.6,Te(-1,1)),3,.55)}if(a>4){p.audio.crash(a/14),p.shake=Math.min(1,a/15);for(let l=0;l<4;l++)p.fx.emit(t.pos.clone().add(new T(Math.sin(t.heading)*2,.8,Math.cos(t.heading)*2)),16765056,.1,.3,new T(Te(-4,4),Te(1,4),Te(-4,4)),0,1,!0)}if(t.trackerT>0&&(t.trackerT-=s,t.trackerT<=0&&t===p.inCar()&&(p.hud.note("This car had a tracker. Police have its location."),p.wanted.crime("theft",t.pos,{forceReport:!0}))),p.keysOnce.has("KeyF")&&Cf(),p.hud.reticle(null),!t.m.boat&&(t.slip>4.5||t.handbrake&&Math.abs(t.speed)>6)){for(let l of t.wheels)if(!l.front){let c=new T;l.g.getWorldPosition(c),p.fx.skid(c.x,c.z,t.heading),Math.random()<.35&&p.fx.emit(c.setY(.3),14540253,.8,1.2,new T(Te(-.5,.5),Te(.3,1),Te(-.5,.5)),3,.35)}}a>18&&p.damagePlayer((a-18)*2.5)}function kM(s){let e=p.vehicles;for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let i=e[t],r=e[n],o=r.pos.x-i.pos.x,a=r.pos.z-i.pos.z;if(Math.abs(o)>8||Math.abs(a)>8)continue;let l=i.mode==="ai",c=r.mode==="ai";if(!(l&&c))for(let h of[i.lenHalf-i.r,-(i.lenHalf-i.r)])for(let u of[r.lenHalf-r.r,-(r.lenHalf-r.r)]){let f=i.pos.x+Math.sin(i.heading)*h,d=i.pos.z+Math.cos(i.heading)*h,x=r.pos.x+Math.sin(r.heading)*u,y=r.pos.z+Math.cos(r.heading)*u,g=x-f,m=y-d,_=Math.hypot(g,m),M=i.r+r.r;if(_<M&&_>.001){let v=g/_,U=m/_,C=M-_,L=l?50:i.m.mass,I=c?50:r.m.mass,E=L+I;i.pos.x-=v*C*I/E,i.pos.z-=U*C*I/E,r.pos.x+=v*C*L/E,r.pos.z+=U*C*L/E;let b=(r.vel.x-i.vel.x)*v+(r.vel.y-i.vel.y)*U;if(b<0){let z=-b*1.3;l||(i.vel.x-=v*z*I/E,i.vel.y-=U*z*I/E),c||(r.vel.x+=v*z*L/E,r.vel.y+=U*z*L/E),-b>3&&(i.damage(b*b*.9),r.damage(b*b*.9),(i===p.inCar()||r===p.inCar())&&(p.audio.crash(-b/14),p.shake=Math.min(1,-b/14),(i===p.inCar()?r:i).m.police&&p.wanted.level===0&&p.wanted.crime("copAssault",p.playerPos()))),-b>4&&(l&&(p.npcs.loosen(i),i.vel.set(-v*-b*.4,-U*-b*.4)),c&&(p.npcs.loosen(r),r.vel.set(v*-b*.4,U*-b*.4)))}}}}for(let t of e){let n=Math.hypot(t.vel.x,t.vel.y);if(n<5)continue;let i=Math.cos(t.heading),r=Math.sin(t.heading),o=l=>{let c=l.pos.x-t.pos.x,h=l.pos.z-t.pos.z;if(Math.abs(c)>4||Math.abs(h)>4)return!1;let u=c*i-h*r,f=c*r+h*i;return Math.abs(u)<t.m.W/2+.35&&Math.abs(f)<t.m.L/2+.35};for(let l of[...p.npcs.peds,...p.npcs.cops,...p.npcs.gang])l.ch.dead||!o(l.ch)||(l.ch.die(new T(t.vel.x,0,t.vel.y).normalize()),l.ch.pos.x+=t.vel.x*.12,l.ch.pos.z+=t.vel.y*.12,t.vel.multiplyScalar(.92),p.audio.punch(),t===p.inCar()&&(p.wanted.crime(l.cop?"copAssault":"hitPed",t.pos),p.npcs.scare(t.pos,40)));let a=p.playerChar();!p.inCar()&&!a.dead&&t.mode!=="player"&&o(a)&&(p.damagePlayer(n*3,t.pos),a.pos.x+=t.vel.x*.15,a.pos.z+=t.vel.y*.15,t.vel.multiplyScalar(.8))}for(let t of e)t.health<250&&t.health>0&&Math.random()<.15&&p.fx.emit(t.pos.clone().add(new T(Math.sin(t.heading)*t.lenHalf*.6,1.1,Math.cos(t.heading)*t.lenHalf*.6)),3355443,.8,1.6,new T(0,2,0),3,.45),t.health<=0&&!t.exploded&&(t.burnT=(t.burnT??2.5)-s,Math.random()<.5&&p.fx.emit(t.pos.clone().setY(1.2),16742944,1,.6,new T(0,3,0),2,.9,!0),t.burnT<=0&&(t.exploded=!0,t.paint.color.set(1118481),t.paint.metalness=0,t.paint.roughness=1,p.explode(t.pos.clone()),t===p.inCar()?um():t.mode==="ai"&&p.npcs.loosen(t),t.vel.multiplyScalar(.2)))}function HM(s){let e=p.player(),t=p.playerPos(),n=null;Zo=null;for(let i of p.world.pois){if(!i.mpos)continue;let r=Math.hypot(t.x-i.mpos.x,t.z-i.mpos.z);if(i.marker.visible=r<120&&!(Ft&&Ft.store===i),i.marker.userData.mat.uniforms.uT.value=p.t,!(r<i.marker.userData.r+.6)){Ft&&Ft.store===i&&vf();continue}if(i.type==="store"&&!p.inCar()){if(i.cooldown>p.t){n="The clerk is still shaking. Come back later.";continue}if(p.weapon!=="fists")if(n="<b>Hold E</b> to rob the till. Keep aiming (<b>RMB</b>) so the clerk can't hit the panic button.",p.keys.has("KeyE")){if(Ft||(Ft={store:i,t:0,threat:!0,alarm:!1}),Ft.t+=s/6,p.mouse.r||(Ft.threat=!1),!Ft.threat&&!Ft.alarm&&Ft.t>.35&&(Ft.alarm=!0,p.audio.alarm(),p.wanted.crime("robbery",t,{cctv:!0,weapon:!0})),p.hud.progress(Ft.t,Ft.threat?"Bagging cash. Clerk is cooperating.":"Bagging cash. Alarm tripped!"),Ft.t>=1){let a=Math.round(Te(Ft.threat?1400:700,Ft.threat?3200:1800)/10)*10;p.cash+=a,p.audio.cash(),p.hud.note(`+$${a.toLocaleString()} bagged`),Ft.alarm||p.wanted.crime("robbery",t,{cctv:!0,weapon:!0}),i.cooldown=p.t+300,p.missions.onEvent("robbery",i),p.npcs.scare(t,40),Ft=null,p.hud.progress(null)}}else Ft&&vf();else{Zo=i,n='<b>Kwik Stop</b><br><b>4</b> Snack $15 \xB7 <b>5</b> Armor $250<br><b>6</b> Ammo $200 \xB7 <b>7</b> ATM: deposit cash<br><span style="opacity:.7">Draw a gun to rob it instead.</span>';let a=(l,c)=>{let h=p.cash>=l?"cash":p.bank>=l?"bank":null;if(!h){p.hud.note("Not enough money.");return}p[h]-=l,c(),p.audio.cash()};p.keysOnce.has("Digit4")&&a(15,()=>{e.ch.health=Math.min(100,e.ch.health+35),p.hud.note("Mango smoothie. +35 health")}),p.keysOnce.has("Digit5")&&a(250,()=>{e.ch.armor=100,p.hud.note("Body armor equipped.")}),p.keysOnce.has("Digit6")&&a(200,()=>{p.ammo.pistol+=48,p.ammo.smg+=120,p.hud.note("Ammo restocked.")}),p.keysOnce.has("Digit7")&&(p.bank+=p.cash,p.hud.note(`Deposited $${Math.floor(p.cash).toLocaleString()}.`),p.cash=0,p.audio.cash(),p.persist())}}if(i.type==="respray"&&p.inCar()){let a=p.inCar();p.wanted.status==="seen"?n="Spray Bros won't touch it with cops watching.":Math.abs(a.speed)<3?p.cash+p.bank<500?n="A respray is $500.":a.justSprayed||(a.justSprayed=!0,p.cash>=500?p.cash-=500:p.bank-=500,p.hud.fade(!0),setTimeout(()=>{a.paint.color.setHSL(Math.random(),.7,.55),a.health=1e3,a.identified=!1,a.resprayed=!0,a.trackerT=0,a.exploded=!1,p.wanted.desc.vehicle=null,p.wanted.level?(p.wanted.reset(),p.hud.note("New paint, new plates. Heat is off.")):p.hud.note("Fresh paint. $500"),p.hud.fade(!1),p.audio.cash()},600)):n="Slow down to pull in."}i.type==="clothes"&&!p.inCar()&&(n="<b>Thread Haus</b><br>Press <b>E</b> for a new fit ($150). Clears your clothing description.",p.keysOnce.has("KeyE")&&(p.cash+p.bank<150?p.hud.note("Not enough money."):(p.cash>=150?p.cash-=150:p.bank-=150,p.hud.fade(!0),setTimeout(()=>{e.ch.setTint(new ue().setHSL(Math.random(),.5,.7)),p.wanted.desc.clothes=!1,p.wanted.desc.face=p.mask?p.wanted.desc.face:!1,p.wanted.level&&p.wanted.status!=="seen"&&(p.wanted.level--,p.wanted.level||p.wanted.reset()),p.hud.fade(!1),p.hud.note("New look. Witnesses won't recognise those clothes.")},500)))),i.type==="safe"&&!p.inCar()&&(n=`<b>${i.name}</b><br>Press <b>E</b> to sleep and save.`,p.keysOnce.has("KeyE")&&(p.wanted.level?p.hud.note("Not with the cops looking for you."):(p.hud.fade(!0),setTimeout(()=>{p.hours=(p.hours+7)%24,e.ch.health=100,p.persist(),p.hud.fade(!1),p.hud.big("SAVED",`Woke up at ${p.clockStr()}`,"#2ad4c4",2.5)},800))))}return Ft&&!p.keys.has("KeyE")&&vf(),n}function vf(){Ft&&(Ft.t>.2&&!Ft.alarm&&(p.audio.alarm(),p.wanted.crime("robbery",p.playerPos(),{cctv:!0})),Ft=null,p.hud.progress(null))}var jo=0,Qn=null;function um(){if(Qn)return;let s=p.playerChar();s.health=0,Qn="wasted",jo=0,p.inCar()||s.die(),p.audio.wasted(),p.hud.big("WASTED","","#d61f1f",5),p.missions.fail("You died.")}function VM(){Qn||(Qn="busted",jo=0,p.audio.wasted(),p.hud.big("BUSTED","","#ffffff",5),p.missions.fail("You got arrested."))}function GM(){let s=p.player(),e=s.ch,t=Qn;Qn=null;let n=p.world.pois.find(r=>r.type===(t==="busted"?"police":"hospital"));s.car&&(s.car.mode="parked",s.car.role="free",s.car=null),e.dead=!1,e.root.quaternion.identity(),e.root.visible=!0,e.health=100,e.armor=0,e.pos.set(n.pos.x-1,0,n.pos.z),e.yaw=-Math.PI/2;let i=Math.floor(p.cash);p.cash=0,t==="busted"?(p.ammo.pistol=Math.floor(p.ammo.pistol/2),p.ammo.smg=Math.floor(p.ammo.smg/2)):p.bank=Math.max(0,p.bank-500),p.wanted.reset();for(let r of p.npcs.cops)r.ch.remove();p.npcs.cops.length=0;for(let r of p.npcs.policeCars)r.mode="parked",r.role="parked";p.npcs.policeCars.length=0,p.hours=(p.hours+2)%24,p.camYaw=-Math.PI/2,p.hud.note(t==="busted"?`Released from Solana PD. Lost $${i.toLocaleString()} and half your ammo.`:`Solana General patched you up. Lost $${i.toLocaleString()} cash and a $500 bill.`,6),p.hud.fade(!1),p.persist()}var eo=0;function WM(s){if(!p.wanted.level||Qn){eo=0;return}let e=p.playerPos(),t=!1;if(p.inCar()){let n=p.inCar();if(Math.abs(n.speed)<1.5)for(let i of p.npcs.policeCars)i.health>0&&Math.hypot(i.pos.x-e.x,i.pos.z-e.z)<6.5&&(t=!0)}else if(p.playerChar().speedAnim<1.6)for(let i of p.npcs.cops)!i.ch.dead&&Math.hypot(i.ch.pos.x-e.x,i.ch.pos.z-e.z)<2.6&&(t=!0);eo=t?eo+s:Math.max(0,eo-s*2),t&&eo>.5&&p.hud.help('Police: <b>"Hands where I can see them!"</b>'),eo>(p.inCar()?3:1.6)&&VM()}var en=null;function XM(){if(p.wanted.level){p.hud.note("Can't switch while wanted.");return}if(p.missions.active){p.hud.note("Finish or fail the job first.");return}if(hi||Ft)return;let s=1-p.cur,e=St.position.clone();en={t:0,to:s,from:e,mid:!1},p.audio.tone("sine",300,1200,.5,.15)}function qM(s){en.t+=s;let e=.9,t=.9,n=1,i=p.players[en.to],r=i.car?i.car.pos:i.ch.pos,o=en.from,a=new T(o.x,260,o.z),l=new T(r.x,260,r.z),c=h=>h*h*(3-2*h);if(en.t<e)St.position.lerpVectors(o,a,c(en.t/e));else if(en.t<e+t)St.position.lerpVectors(a,l,c((en.t-e)/t)),en.mid||(en.mid=!0,p.cur=en.to,p.hud.area(Rl(r.x,r.z)));else{let h=c(Math.min(1,(en.t-e-t)/n)),u=new T(r.x-Math.sin(p.camYaw)*4,r.y+2.2,r.z-Math.cos(p.camYaw)*4);if(St.position.lerpVectors(l,u,h),h>=1){en=null,p.playerChar().attachWeapon(p.weapon);return}}St.lookAt(en.t<e?new T(o.x,0,o.z):en.t<e+t?St.position.clone().setY(0):new T(r.x,1.2,r.z)),en.t<e+t&&en.t>e*.6&&St.lookAt(St.position.x,0,St.position.z+.01)}var im=-9,_f=new T,Xl=new T;function YM(s){let t=p.mouse;ui||(p.camYaw-=t.dx*.0024,p.camPitch=$e(p.camPitch+t.dy*.0024,-.7,1.2),Math.abs(t.dx)+Math.abs(t.dy)>0&&(im=p.t)),p.keys.has("ArrowLeft")&&(p.camYaw+=s*2),p.keys.has("ArrowRight")&&(p.camYaw-=s*2),t.dx=t.dy=0;let n=p.inCar(),i=p.playerChar(),r,o=62,a=0;if(n){if(_f.set(n.pos.x,1.3+n.m.L*.08,n.pos.z),p.t-im>1.4){let y=(Math.abs(n.speed)>1,n.speed<-2?n.heading+Math.PI:n.heading);p.camYaw=bs(p.camYaw,y,1-Math.exp(-2.6*s)),p.camPitch=Nt(p.camPitch,.16,1-Math.exp(-2*s))}r=5.4+n.m.L*.45,o=62+$e(Math.abs(n.speed),0,55)*.32}else{let y=p.mouse.r&&p.weapon!=="fists";_f.set(i.pos.x,i.pos.y+(y?1.6:1.55),i.pos.z),r=y?1.7:3.7,a=y?.6:.4,o=y?48:62}p._camDist=Nt(p._camDist||r,r,1-Math.exp(-8*s));let l=Math.cos(p.camPitch),c=new T(Math.sin(p.camYaw)*l,-Math.sin(p.camPitch),Math.cos(p.camYaw)*l),h=new T(-Math.cos(p.camYaw),0,Math.sin(p.camYaw));p._camRight=Nt(p._camRight||a,a,1-Math.exp(-8*s));let u=_f.clone().addScaledVector(h,p._camRight),f=p._camDist,d=c.clone().negate(),x=p.world.col.ray(u,d,f+.3);x<f+.3&&(f=Math.max(.6,x-.35)),Xl.copy(u).addScaledVector(d,f),Xl.y=Math.max(Xl.y,.35),St.position.copy(Xl),p.shake>0&&(St.position.x+=Te(-1,1)*p.shake*.25,St.position.y+=Te(-1,1)*p.shake*.25,p.shake=Math.max(0,p.shake-s*2.5)),St.lookAt(u.clone().addScaledVector(c,30)),St.fov=Nt(St.fov,o,1-Math.exp(-6*s)),St.updateProjectionMatrix(),p.camFwd.copy(c)}var sm=performance.now(),Mf=0,bf=0,wf=0;function fm(s){requestAnimationFrame(fm);let e=Math.min(.05,(s-sm)/1e3);if(sm=s,p.t+=e,p.state==="title"||p.state==="title-pause"){let l=[[[760,12,-160],[700,16,-60],[660,10,40]],[[870,18,30],[980,10,12],[1250,30,0]],[[60,40,160],[20,26,-40],[-30,60,-120]],[[805,6,-380],[830,8,-470],[1e3,30,-560]],[[1180,30,230],[1230,22,300],[1255,8,350]]],c=Math.floor(p.t/9)%l.length,h=p.t%9/9,u=l[c];St.position.set(Nt(u[0][0],u[1][0],h),Nt(u[0][1],u[1][1],h),Nt(u[0][2],u[1][2],h)),St.lookAt(u[2][0],u[2][1],u[2][2]),St.fov=50,St.updateProjectionMatrix();let f=Math.min(h,1-h)*9;ct("fade").style.opacity=Math.max(0,1-f*1.5).toFixed(2),p.world.setTime(19,St.position),p.world.update(e,p.t),p.props.update(p.t),p.npcs.update(e*.6);for(let d of p.vehicles)d.syncVisual(e,p.night,d._braking);p.fx.update(e),rm(e),p.keysOnce.clear(),p.mouse.lOnce=!1;return}if(p.state==="map"){p.hud.drawBigMap(),p.keysOnce.has("KeyM")&&Ef(!1),p.keysOnce.clear();return}if(p.state==="pause"){p.keysOnce.clear();return}if(p.state!=="play")return;let t=p.keys.has("KeyV")&&p.focus>1&&!Qn;p.slowmo=Nt(p.slowmo,t?.3:1,1-Math.exp(-8*e)),p.focus=$e(p.focus+(t?-22:5)*e,0,100);let n=e*p.slowmo;p.hours=(p.hours+n/30)%24;let i=p.world.setTime(p.hours,p.playerPos());p.night=i.night,p.dusk=i.dusk,p.world.update(n,p.t),p.props.update(p.t),!Qn&&!en&&!p.director.active&&(p.keysOnce.has("KeyM")&&Ef(!0),(p.keysOnce.has("KeyP")||ui&&p.keysOnce.has("Backspace"))&&$l(!ui),p.keysOnce.has("KeyC")&&!ui&&XM(),p.keysOnce.has("KeyH")&&!p.inCar()&&(p.mask=!p.mask,p.audio.click(),p.hud.note(p.mask?"Mask on. Cameras and witnesses can't ID your face.":"Mask off."),$M(p.playerChar(),p.mask))),p.dt=n,p._lookDelta=(Math.abs(p.mouse.dx)+Math.abs(p.mouse.dy))*.01,p.weather.update(n,St.position,p.audio),Wt.uFlash.value=p.weather.flash;let r=p.director.update(e);r||(en?qM(e):Qn?(jo+=e,p.playerChar().updateDeath(e),jo>3.5&&p.hud.fade(!0),jo>4.3&&GM()):p.inCar()?BM(n,e):UM(n,e));let o=p.players[1-p.cur];o.car||o.ch.animate(n,0);for(let l of p.players)l.car&&l.ch.pos.copy(l.car.pos);p.npcs.update(n),kM(n),p.wanted.update(n),WM(n);for(let l of p.vehicles)l.syncVisual(n,p.night,l===p.inCar()?l.brake>0||p.keys.has("KeyS")&&l.speed>.5:l._braking),l.alarm>0&&(l.alarm-=n,l.headMat.color.setScalar(Math.floor(p.t*4)%2?5:.3));p.fx.update(n);let a=null;if(!Qn&&!en){if(a=r?null:p.missions.update(n)||HM(n),!a&&!p.inCar()&&!hi){let l=cm(p.playerChar().pos,4.6);l&&(a=l.mode==="ai"||l.driver&&l.mode!=="player"?`Press <b>F</b> to carjack the ${l.m.name}.`:l.locked&&l.mode==="parked"&&l.role!=="free"&&l.role!=="player"?`Press <b>F</b> to break into the ${l.m.name}.`:`Press <b>F</b> to drive the ${l.m.name}.`)}p.feed.update(n)}if(p.hud.shop(null),p.hud.help(a),Mf-=e,Mf<0){Mf=.8;let l=p.playerPos();p.waypoint?Math.hypot(p.waypoint.x-l.x,p.waypoint.z-l.z)<12?(p.waypoint=null,p.route=null):p.route=[...ff(uf(l.x,l.z,p.waypoint.x,p.waypoint.z),l.x,l.z),p.waypoint]:p.route=null}if(bf-=e,bf<0){bf=1;let l=p.playerPos();p.hud.area(Rl(l.x,l.z))}if(wf-=e,wf<0&&(wf=20,p.persist()),!en&&!r&&YM(e),r||p.tutorial.update(),ZM(n),p.mouse.r&&!p.inCar()&&p.weapon!=="fists"){let l=hm(0);p.retHit=!!l.ped}else p.retHit=!1;p.hud.update(e),p.audio.update({inCar:!!p.inCar(),speed:p.inCar()?.speed||0,throttle:p.inCar()?p.inCar().throttle>0:!1,slip:p.inCar()?.slip||0,sirenDist:p.npcs.policeCars.reduce((l,c)=>Math.min(l,c.pos.distanceTo(St.position)),999),beach:$e((p.playerPos().x-652)/120,0,1),heliDist:p.npcs.heli?p.npcs.heli.g.position.distanceTo(St.position):999,slowmo:p.slowmo<.8}),to.uniforms.uWasted.value=Nt(to.uniforms.uWasted.value,Qn?1:p.hurtT>0?.35:0,1-Math.exp(-4*e)),p.hurtT=(p.hurtT||0)-e,to.uniforms.uSlow.value=1-(p.slowmo-.3)/.7,rm(e),p.keysOnce.clear(),p.mouse.lOnce=!1}function rm(s){p.noRender||(to.uniforms.uTime.value=p.t,to.uniforms.uDusk.value=p.dusk,Yl.strength=.4+p.night*.35+p.dusk*.15,Yl.threshold=3-p.night*1.9-p.dusk*.6,Si.toneMappingExposure=.72+p.night*.4+p.dusk*.14,Ws.render(s))}function $M(s,e){if(s.maskMesh&&(s.maskMesh.parent?.remove(s.maskMesh),s.maskMesh=null),!e)return;let t=s.bones.Head;if(!t)return;let n=new T;t.getWorldScale(n);let i=new ge(new Ue(.2,.11,.2),new Ge({color:1381658,roughness:.9}));i.scale.setScalar(1/n.x),i.position.set(0,.06/n.x,.04/n.x),t.add(i),s.maskMesh=i}var ql=["fists","pistol","smg"];p.wheelVec={x:0,y:0};function KM(){let s=p.keys.has("Tab")&&!p.inCar();if(s&&!p.wheelOpen&&(p.wheelOpen=!0,p.wheelVec={x:0,y:0},ct("wheel").style.display="flex"),p.wheelOpen){let e=p.wheelVec,t=ql.indexOf(p.weapon);if(Math.hypot(e.x,e.y)>25){let n=Math.atan2(e.y,e.x);t=n<-Math.PI/6&&n>-5*Math.PI/6?1:Math.abs(n)<Math.PI/2?2:0}p.wheelSel=t,document.querySelectorAll("#wheel .ws").forEach((n,i)=>n.classList.toggle("on",i===t)),document.querySelectorAll("#wheel .ammo").forEach((n,i)=>n.textContent=i===0?"\u221E":p.ammo[ql[i]]),p.slowmo=Math.min(p.slowmo,.35),s||(p.wheelOpen=!1,ct("wheel").style.display="none",ql[p.wheelSel]!==p.weapon&&Jo(ql[p.wheelSel]),p._wheelUsed=!0)}}function ZM(s){for(let e of p.vehicles){if(e.m.boat)continue;let t=Cl(e.pos.x,e.pos.z)?-1:Jr(e.pos.x,e.pos.z);if(t>.7){if(!e.flooded){e.flooded=!0,e.health=0,e.exploded=!0,e.mode="parked",e.ai&&p.npcs.loosen?.(e),p.audio.burst("lowpass",400,1.5,.6);for(let n=0;n<10;n++)p.fx.emit(new T(e.pos.x,gn+.2,e.pos.z),16777215,1,1.2,new T(Te(-2,2),Te(1,3),Te(-2,2)),2,.7)}e.vel.multiplyScalar(Math.exp(-2.5*s)),e.pos.x+=e.vel.x*s,e.pos.z+=e.vel.y*s,e.pos.y=Math.max(Zr(e.pos.x,e.pos.z)+.2,e.pos.y-s*.7),e===p.inCar()&&(Cf(!0),p.hud.note("The car is sinking. Swim for it."))}else t>.05&&e.vel.multiplyScalar(Math.exp(-1.2*s))}}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
