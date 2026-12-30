(()=>{var eu=0,$l=1,tu=2;var Ls=1,nu=2,Gn=3,ni=0,Nt=1,ft=2,ci=0,Xi=1,Nn=2,Cl=3,Ll=4,iu=5,Ii=100,ru=101,su=102,ou=103,au=104,lu=200,cu=201,uu=202,hu=203,Mo=204,wo=205,du=206,fu=207,pu=208,mu=209,gu=210,xu=211,vu=212,yu=213,_u=214,Yo=0,Gr=1,Qo=2,qi=3,jo=4,Jo=5,Ko=6,Zo=7,ea=0,bu=1,Mu=2,ui=0,wu=1,Tu=2,Eu=3,Iu=4,Au=5,Su=6,Ru=7;var Ol=300,Zi=301,er=302,Nr=303,ta=304,Os=306,un=1e3,Cn=1001,To=1002,en=1003,Pu=1004;var Gs=1005;var gt=1006,na=1007;var Un=1008,Gl=1008,yn=1009,Nl=1010,zl=1011,zr=1012,ia=1013,zn=1014,zt=1015,rn=1016,ra=1017,sa=1018,kr=1020,kl=35902,Vl=1021,Bl=1022,_n=1023,Xl=1024,ql=1025,Sr=1026,Vr=1027,Fi=1028,oa=1029,Ns=1030,aa=1031;var la=1033,zs=33776,ks=33777,Vs=33778,Bs=33779,ca=35840,ua=35841,ha=35842,da=35843,fa=36196,pa=37492,ma=37496,ga=37808,xa=37809,va=37810,ya=37811,_a=37812,ba=37813,Ma=37814,wa=37815,Ta=37816,Ea=37817,Ia=37818,Aa=37819,Sa=37820,Ra=37821,Xs=36492,Pa=36494,Ua=36495,Wl=36283,Ha=36284,Fa=36285,Da=36286;var hs=2300,Eo=2301,bo=2302,El=2400,Il=2401,Al=2402;var Uu=3200,Hu=3201;var $a=0,Fu=1,Hn="",Rt="srgb",ii="srgb-linear",ds="linear",ht="srgb";var Bi=7680;var Sl=519,Du=512,$u=513,Cu=514,Yl=515,Lu=516,Ou=517,Gu=518,Nu=519,Io=35044,Fn=35048;var Ql="300 es",Ln=2e3,fs=2001;var ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ka=Math.PI/180,Ao=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function id(i,e){return(i%e+e)%e}function Za(i,e,t){return(1-t)*i+t*e}function $n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=r[0],g=r[3],m=r[6],M=r[1],T=r[4],w=r[7],F=r[2],y=r[5],I=r[8];return s[0]=o*x+a*M+l*F,s[3]=o*g+a*T+l*y,s[6]=o*m+a*w+l*I,s[1]=c*x+h*M+u*F,s[4]=c*g+h*T+u*y,s[7]=c*m+h*w+u*I,s[2]=d*x+f*M+p*F,s[5]=d*g+f*T+p*y,s[8]=d*m+f*w+p*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(r*c-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=d*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(el.makeScale(e,t)),this}rotate(e){return this.premultiply(el.makeRotation(-e)),this}translate(e,t){return this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},el=new Qe;function jl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zu(){let i=Rr("canvas");return i.style.display="block",i}var Sc={};function qs(i){i in Sc||(Sc[i]=!0,console.warn(i))}function ku(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Vu(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bu(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Rc=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pc=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rd(){let i={enabled:!0,workingColorSpace:ii,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ht&&(r.r=ti(r.r),r.g=ti(r.g),r.b=ti(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hn?ds:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ii]:{primaries:e,whitePoint:n,transfer:ds,toXYZ:Rc,fromXYZ:Pc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Rc,fromXYZ:Pc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var st=rd();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pr,So=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=Rr("canvas")),pr.width=e.width,pr.height=e.height;let r=pr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ti(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sd=0,Pr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(tl(r[o].image)):s.push(tl(r[o]))}else s=tl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?So.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var od=0,Wt=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,r=Cn,s=gt,o=Un,a=_n,l=yn,c=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Ei(),this.name="",this.source=new Pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ol)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case To:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case To:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Ol;Wt.DEFAULT_ANISOTROPY=1;var it=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,w=(f+1)/2,F=(m+1)/2,y=(h+d)/4,I=(u+x)/4,P=(p+g)/4;return T>w&&T>F?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=y/n,s=I/n):w>F?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=y/r,s=P/r):F<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(F),n=I/s,r=P/s),this.set(n,r,s,t),this}let M=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ro=class extends ri{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Wt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Pr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lt=class extends Ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ps=class extends Wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Po=class extends Wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let g=1-a,m=l*d+c*f+h*p+u*x,M=m>=0?1:-1,T=1-m*m;if(T>Number.EPSILON){let F=Math.sqrt(T),y=Math.atan2(F,m*M);g=Math.sin(g*y)/F,a=Math.sin(a*y)/F}let w=a*M;if(l=l*g+d*w,c=c*g+f*w,h=h*g+p*w,u=u*g+x*w,g===1-a){let F=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=F,c*=F,h*=F,u*=F}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),d=l(n/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nl.copy(this).projectOnVector(e),this.sub(nl)}reflect(e){return this.sub(nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new V,Uc=new hn,vn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,An):An.fromBufferAttribute(s,o),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ks.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ks.copy(n.boundingBox)),Ks.applyMatrix4(e.matrixWorld),this.union(Ks)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),Zs.subVectors(this.max,rs),mr.subVectors(e.a,rs),gr.subVectors(e.b,rs),xr.subVectors(e.c,rs),vi.subVectors(gr,mr),yi.subVectors(xr,gr),Ni.subVectors(mr,xr);let t=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Ni.z,Ni.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Ni.z,0,-Ni.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Ni.y,Ni.x,0];return!il(t,mr,gr,xr,Zs)||(t=[1,0,0,0,1,0,0,0,1],!il(t,mr,gr,xr,Zs))?!1:(eo.crossVectors(vi,yi),t=[eo.x,eo.y,eo.z],il(t,mr,gr,xr,Zs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yn=[new V,new V,new V,new V,new V,new V,new V,new V],An=new V,Ks=new vn,mr=new V,gr=new V,xr=new V,vi=new V,yi=new V,Ni=new V,rs=new V,Zs=new V,eo=new V,zi=new V;function il(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){zi.fromArray(i,s);let a=r.x*Math.abs(zi.x)+r.y*Math.abs(zi.y)+r.z*Math.abs(zi.z),l=e.dot(zi),c=t.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ad=new vn,ss=new V,rl=new V,si=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ad.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ss.subVectors(e,this.center);let t=ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ss,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ss.copy(e.center).add(rl)),this.expandByPoint(ss.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new V,sl=new V,to=new V,_i=new V,ol=new V,no=new V,al=new V,Ur=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){sl.copy(e).add(t).multiplyScalar(.5),to.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(sl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(to),a=_i.dot(this.direction),l=-_i.dot(to),c=_i.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(sl).addScaledVector(to,d),f}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let n=Qn.dot(this.direction),r=Qn.dot(Qn)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,r,s){ol.subVectors(t,e),no.subVectors(n,e),al.crossVectors(ol,no);let o=this.direction.dot(al),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,e);let l=a*this.direction.dot(no.crossVectors(_i,no));if(l<0)return null;let c=a*this.direction.dot(ol.cross(_i));if(c<0||l+c>o)return null;let h=-a*_i.dot(al);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,d,f,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,d,f,p,x,g)}set(e,t,n,r,s,o,a,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/vr.setFromMatrixColumn(e,0).length(),s=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ld,e,cd)}lookAt(e,t,n){let r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),bi.crossVectors(n,an),bi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),bi.crossVectors(n,an)),bi.normalize(),io.crossVectors(an,bi),r[0]=bi.x,r[4]=io.x,r[8]=an.x,r[1]=bi.y,r[5]=io.y,r[9]=an.y,r[2]=bi.z,r[6]=io.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],M=n[3],T=n[7],w=n[11],F=n[15],y=r[0],I=r[4],P=r[8],E=r[12],_=r[1],U=r[5],N=r[9],$=r[13],L=r[2],z=r[6],C=r[10],Y=r[14],B=r[3],Q=r[7],G=r[11],q=r[15];return s[0]=o*y+a*_+l*L+c*B,s[4]=o*I+a*U+l*z+c*Q,s[8]=o*P+a*N+l*C+c*G,s[12]=o*E+a*$+l*Y+c*q,s[1]=h*y+u*_+d*L+f*B,s[5]=h*I+u*U+d*z+f*Q,s[9]=h*P+u*N+d*C+f*G,s[13]=h*E+u*$+d*Y+f*q,s[2]=p*y+x*_+g*L+m*B,s[6]=p*I+x*U+g*z+m*Q,s[10]=p*P+x*N+g*C+m*G,s[14]=p*E+x*$+g*Y+m*q,s[3]=M*y+T*_+w*L+F*B,s[7]=M*I+T*U+w*z+F*Q,s[11]=M*P+T*N+w*C+F*G,s[15]=M*E+T*$+w*Y+F*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+s*l*u-r*c*u-s*a*d+n*c*d+r*a*f-n*l*f)+x*(+t*l*f-t*c*d+s*o*d-r*o*f+r*c*h-s*l*h)+g*(+t*c*u-t*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+m*(-r*a*h-t*l*u+t*a*d+r*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],M=u*g*c-x*d*c+x*l*f-a*g*f-u*l*m+a*d*m,T=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,w=h*x*c-p*u*c+p*a*f-o*x*f-h*a*m+o*u*m,F=p*u*l-h*x*l-p*a*d+o*x*d+h*a*g-o*u*g,y=t*M+n*T+r*w+s*F;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/y;return e[0]=M*I,e[1]=(x*d*s-u*g*s-x*r*f+n*g*f+u*r*m-n*d*m)*I,e[2]=(a*g*s-x*l*s+x*r*c-n*g*c-a*r*m+n*l*m)*I,e[3]=(u*l*s-a*d*s-u*r*c+n*d*c+a*r*f-n*l*f)*I,e[4]=T*I,e[5]=(h*g*s-p*d*s+p*r*f-t*g*f-h*r*m+t*d*m)*I,e[6]=(p*l*s-o*g*s-p*r*c+t*g*c+o*r*m-t*l*m)*I,e[7]=(o*d*s-h*l*s+h*r*c-t*d*c-o*r*f+t*l*f)*I,e[8]=w*I,e[9]=(p*u*s-h*x*s-p*n*f+t*x*f+h*n*m-t*u*m)*I,e[10]=(o*x*s-p*a*s+p*n*c-t*x*c-o*n*m+t*a*m)*I,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*f-t*a*f)*I,e[12]=F*I,e[13]=(h*x*r-p*u*r+p*n*d-t*x*d-h*n*g+t*u*g)*I,e[14]=(p*a*r-o*x*r-p*n*l+t*x*l+o*n*g-t*a*g)*I,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*d+t*a*d)*I,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,p=s*u,x=o*h,g=o*u,m=a*u,M=l*c,T=l*h,w=l*u,F=n.x,y=n.y,I=n.z;return r[0]=(1-(x+m))*F,r[1]=(f+w)*F,r[2]=(p-T)*F,r[3]=0,r[4]=(f-w)*y,r[5]=(1-(d+m))*y,r[6]=(g+M)*y,r[7]=0,r[8]=(p+T)*I,r[9]=(g-M)*I,r[10]=(1-(d+x))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=vr.set(r[0],r[1],r[2]).length(),o=vr.set(r[4],r[5],r[6]).length(),a=vr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Sn.copy(this);let c=1/s,h=1/o,u=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ln){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(a===Ln)f=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===fs)f=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ln){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(o-s),d=(t+e)*c,f=(n+r)*h,p,x;if(a===Ln)p=(o+s)*u,x=-2*u;else if(a===fs)p=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new V,Sn=new je,ld=new V(0,0,0),cd=new V(1,1,1),bi=new V,io=new V,an=new V,Hc=new je,Fc=new hn,tn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ud=0,Dc=new V,yr=new hn,jn=new je,ro=new V,os=new V,hd=new V,dd=new hn,$c=new V(1,0,0),Cc=new V(0,1,0),Lc=new V(0,0,1),Oc={type:"added"},fd={type:"removed"},_r={type:"childadded",child:null},ll={type:"childremoved",child:null},Et=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new tn,n=new hn,r=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new Qe}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis($c,e)}rotateY(e){return this.rotateOnAxis(Cc,e)}rotateZ(e){return this.rotateOnAxis(Lc,e)}translateOnAxis(e,t){return Dc.copy(e).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($c,e)}translateY(e){return this.translateOnAxis(Cc,e)}translateZ(e){return this.translateOnAxis(Lc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ro.copy(e):ro.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(os,ro,this.up):jn.lookAt(ro,os,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(jn),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oc),_r.child=e,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fd),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oc),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,e,hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Et.DEFAULT_UP=new V(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new V,Jn=new V,cl=new V,Kn=new V,br=new V,Mr=new V,Gc=new V,ul=new V,hl=new V,dl=new V,fl=new it,pl=new it,ml=new it,Ti=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rn.subVectors(e,t),r.cross(Rn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Rn.subVectors(r,t),Jn.subVectors(n,t),cl.subVectors(e,t);let o=Rn.dot(Rn),a=Rn.dot(Jn),l=Rn.dot(cl),c=Jn.dot(Jn),h=Jn.dot(cl),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return fl.setScalar(0),pl.setScalar(0),ml.setScalar(0),fl.fromBufferAttribute(e,t),pl.fromBufferAttribute(e,n),ml.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(fl,s.x),o.addScaledVector(pl,s.y),o.addScaledVector(ml,s.z),o}static isFrontFacing(e,t,n,r){return Rn.subVectors(n,t),Jn.subVectors(e,t),Rn.cross(Jn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Rn.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;br.subVectors(r,n),Mr.subVectors(s,n),ul.subVectors(e,n);let l=br.dot(ul),c=Mr.dot(ul);if(l<=0&&c<=0)return t.copy(n);hl.subVectors(e,r);let h=br.dot(hl),u=Mr.dot(hl);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(br,o);dl.subVectors(e,s);let f=br.dot(dl),p=Mr.dot(dl);if(p>=0&&f<=p)return t.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Mr,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Gc.subVectors(s,r),a=(u-h)/(u-h+(f-p)),t.copy(r).addScaledVector(Gc,a);let m=1/(g+x+d);return o=x*m,a=d*m,t.copy(n).addScaledVector(br,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},so={h:0,s:0,l:0};function gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=st.workingColorSpace){if(e=id(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=gl(o,s,e+1/3),this.g=gl(o,s,e),this.b=gl(o,s,e-1/3)}return st.toWorkingColorSpace(this,r),this}setStyle(e,t=Rt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=Xu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return st.fromWorkingColorSpace(qt.copy(this),e),Math.round(Ke(qt.r*255,0,255))*65536+Math.round(Ke(qt.g*255,0,255))*256+Math.round(Ke(qt.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(qt.copy(this),t);let n=qt.r,r=qt.g,s=qt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Rt){st.fromWorkingColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,r=qt.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(so);let n=Za(Mi.h,so.h,t),r=Za(Mi.s,so.s,t),s=Za(Mi.l,so.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Ge;Ge.NAMES=Xu;var pd=0,On=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=Xi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=wo,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mo&&(n.blendSrc=this.blendSrc),this.blendDst!==wo&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},oi=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ei=md();function md(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function gd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ke(i,-65504,65504),ei.floatView[0]=i;let e=ei.uint32View[0],t=e>>23&511;return ei.baseTable[t]+((e&8388607)>>ei.shiftTable[t])}function xd(i){let e=i>>10;return ei.uint32View[0]=ei.mantissaTable[ei.offsetTable[e]+(i&1023)]+ei.exponentTable[e],ei.floatView[0]}var Ai=class{static toHalfFloat(e){return gd(e)}static fromHalfFloat(e){return xd(e)}},St=new V,oo=new Oe,vd=0,xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Io,this.updateRanges=[],this.gpuType=zt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Io&&(e.usage=this.usage),e}};var ms=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gs=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},yd=0,gn=new je,xl=new Et,wr=new V,ln=new vn,as=new vn,Ct=new V,mt=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jl(e)?gs:ms)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ln.setFromBufferAttribute(s),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];as.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(ln.min,as.min),ln.expandByPoint(Ct),Ct.addVectors(ln.max,as.max),ln.expandByPoint(Ct)):(ln.expandByPoint(as.min),ln.expandByPoint(as.max))}ln.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Ct.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ct));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ct.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(e,c),Ct.add(wr)),r=Math.max(r,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new V,l[P]=new V;let c=new V,h=new V,u=new V,d=new Oe,f=new Oe,p=new Oe,x=new V,g=new V;function m(P,E,_){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,_),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,E),p.fromBufferAttribute(s,_),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let U=1/(f.x*p.y-p.x*f.y);isFinite(U)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(U),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(U),a[P].add(x),a[E].add(x),a[_].add(x),l[P].add(g),l[E].add(g),l[_].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,E=M.length;P<E;++P){let _=M[P],U=_.start,N=_.count;for(let $=U,L=U+N;$<L;$+=3)m(e.getX($+0),e.getX($+1),e.getX($+2))}let T=new V,w=new V,F=new V,y=new V;function I(P){F.fromBufferAttribute(r,P),y.copy(F);let E=a[P];T.copy(E),T.sub(F.multiplyScalar(F.dot(E))).normalize(),w.crossVectors(y,E);let U=w.dot(l[P])<0?-1:1;o.setXYZW(P,T.x,T.y,T.z,U)}for(let P=0,E=M.length;P<E;++P){let _=M[P],U=_.start,N=_.count;for(let $=U,L=U+N;$<L;$+=3)I(e.getX($+0)),I(e.getX($+1)),I(e.getX($+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new xt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nc=new je,ki=new Ur,ao=new si,zc=new V,lo=new V,co=new V,uo=new V,vl=new V,ho=new V,kc=new V,fo=new V,et=class extends Et{constructor(e=new mt,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ho.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(vl.fromBufferAttribute(u,e),o?ho.addScaledVector(vl,h):ho.addScaledVector(vl.sub(t),h))}t.add(ho)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ki.copy(e.ray).recast(e.near),!(ao.containsPoint(ki.origin)===!1&&(ki.intersectSphere(ao,zc)===null||ki.origin.distanceToSquared(zc)>(e.far-e.near)**2))&&(Nc.copy(s).invert(),ki.copy(e.ray).applyMatrix4(Nc),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),T=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let w=M,F=T;w<F;w+=3){let y=a.getX(w),I=a.getX(w+1),P=a.getX(w+2);r=po(this,m,e,n,c,h,u,y,I,P),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let M=a.getX(g),T=a.getX(g+1),w=a.getX(g+2);r=po(this,o,e,n,c,h,u,M,T,w),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let w=M,F=T;w<F;w+=3){let y=w,I=w+1,P=w+2;r=po(this,m,e,n,c,h,u,y,I,P),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let M=g,T=g+1,w=g+2;r=po(this,o,e,n,c,h,u,M,T,w),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function _d(i,e,t,n,r,s,o,a){let l;if(e.side===Nt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===ni,a),l===null)return null;fo.copy(a),fo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fo);return c<t.near||c>t.far?null:{distance:c,point:fo.clone(),object:i}}function po(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,lo),i.getVertexPosition(l,co),i.getVertexPosition(c,uo);let h=_d(i,e,t,n,lo,co,uo,kc);if(h){let u=new V;Ti.getBarycoord(kc,lo,co,uo,u),r&&(h.uv=Ti.getInterpolatedAttribute(r,a,l,c,u,new Oe)),s&&(h.uv1=Ti.getInterpolatedAttribute(s,a,l,c,u,new Oe)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};Ti.getNormal(lo,co,uo,d.normal),h.face=d,h.barycoord=u}return h}var Gt=class i extends mt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2));function p(x,g,m,M,T,w,F,y,I,P,E){let _=w/I,U=F/P,N=w/2,$=F/2,L=y/2,z=I+1,C=P+1,Y=0,B=0,Q=new V;for(let G=0;G<C;G++){let q=G*U-$;for(let ee=0;ee<z;ee++){let ie=ee*_-N;Q[x]=ie*M,Q[g]=q*T,Q[m]=L,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[m]=y>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(ee/I),u.push(1-G/P),Y+=1}}for(let G=0;G<P;G++)for(let q=0;q<I;q++){let ee=d+q+z*G,ie=d+q+z*(G+1),W=d+(q+1)+z*(G+1),re=d+(q+1)+z*G;l.push(ee,ie,re),l.push(ie,W,re),B+=6}a.addGroup(f,B,E),f+=B,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=tr(i[t]);for(let r in n)e[r]=n[r]}return e}function bd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var qu={clone:tr,merge:Yt},Md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,at=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xs=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Ln}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new V,Vc=new Oe,Bc=new Oe,Tt=class extends xs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,Vc,Bc),t.subVectors(Bc,Vc)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ka*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tr=-90,Er=1,Uo=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tt(Tr,Er,e,t);r.layers=this.layers,this.add(r);let s=new Tt(Tr,Er,e,t);s.layers=this.layers,this.add(s);let o=new Tt(Tr,Er,e,t);o.layers=this.layers,this.add(o);let a=new Tt(Tr,Er,e,t);a.layers=this.layers,this.add(a);let l=new Tt(Tr,Er,e,t);l.layers=this.layers,this.add(l);let c=new Tt(Tr,Er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vs=class extends Wt{constructor(e=[],t=Zi,n,r,s,o,a,l,c,h){super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ho=class extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new vs(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gt(5,5,5),s=new at({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:ci});s.uniforms.tEquirect.value=t;let o=new et(r,s),a=t.minFilter;return t.minFilter===Un&&(t.minFilter=gt),new Uo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},cn=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Td={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Td)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ys=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ai=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_s=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Io,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jt=new V,Wi=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var nn=class extends Wt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=en,h=en,u,d){super(null,o,a,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kt=class extends xt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ir=new je,Xc=new je,mo=[],qc=new vn,Ed=new je,ls=new et,cs=new si,Dr=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ed)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ir),qc.copy(e.boundingBox).applyMatrix4(Ir),this.boundingBox.union(qc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ir),cs.copy(e.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),e.ray.intersectsSphere(cs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ir),Xc.multiplyMatrices(n,Ir),ls.matrixWorld=Xc,ls.raycast(e,mo);for(let o=0,a=mo.length;o<a;o++){let l=mo[o];l.instanceId=s,l.object=this,t.push(l)}mo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new nn(new Float32Array(r*this.count),r,this.count,Fi,zt));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yl=new V,Id=new V,Ad=new Qe,xn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yl.subVectors(n,t).cross(Id.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(yl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ad.getNormalMatrix(e),r=this.coplanarPoint(yl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new si,go=new V,Si=class{constructor(e=new xn,t=new xn,n=new xn,r=new xn,s=new xn,o=new xn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],p=r[9],x=r[10],g=r[11],m=r[12],M=r[13],T=r[14],w=r[15];if(n[0].setComponents(l-s,d-c,g-f,w-m).normalize(),n[1].setComponents(l+s,d+c,g+f,w+m).normalize(),n[2].setComponents(l+o,d+h,g+p,w+M).normalize(),n[3].setComponents(l-o,d-h,g-p,w-M).normalize(),n[4].setComponents(l-a,d-u,g-x,w-T).normalize(),t===Ln)n[5].setComponents(l+a,d+u,g+x,w+T).normalize();else if(t===fs)n[5].setComponents(a,u,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(go.x=r.normal.x>0?e.max.x:e.min.x,go.y=r.normal.y>0?e.max.y:e.min.y,go.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $r=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wc=new je,Rl=new Ur,xo=new si,vo=new V,bs=class extends Et{constructor(e=new mt,t=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(r),xo.radius+=s,e.ray.intersectsSphere(xo)===!1)return;Wc.copy(r).invert(),Rl.copy(e.ray).applyMatrix4(Wc);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);vo.fromBufferAttribute(u,g),Yc(vo,g,l,r,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)vo.fromBufferAttribute(u,p),Yc(vo,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Yc(i,e,t,n,r,s,o){let a=Rl.distanceSqToPoint(i);if(a<t){let l=new V;Rl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Yi=class extends Wt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qi=class extends Wt{constructor(e,t,n=zn,r,s,o,a=en,l=en,c,h=Sr){if(h!==Sr&&h!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],d=n[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Oe:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],s=[],o=[],a=new V,l=new je;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ke(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Ke(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Kl(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var yo=new V,_l=new Kl,bl=new Kl,Ml=new Kl,Ms=class extends Fo{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(yo.subVectors(r[0],r[1]).add(r[0]),c=yo);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(yo.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=yo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),_l.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),bl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),Ml.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),bl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ml.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(_l.calc(l),bl.calc(l),Ml.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var ws=class i extends mt{constructor(e=[new Oe(0,-.5),new Oe(.5,0),new Oe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ke(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/t,u=new V,d=new Oe,f=new V,p=new V,x=new V,g=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let M=0;M<=t;M++){let T=n+M*h*r,w=Math.sin(T),F=Math.cos(T);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*w,u.y=e[y].y,u.z=e[y].x*F,o.push(u.x,u.y,u.z),d.x=M/t,d.y=y/(e.length-1),a.push(d.x,d.y);let I=l[3*y+0]*w,P=l[3*y+1],E=l[3*y+0]*F;c.push(I,P,E)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let w=T+M*e.length,F=w,y=w+e.length,I=w+e.length+1,P=w+1;s.push(F,y,P),s.push(I,P,y)}this.setIndex(s),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ts=class i extends mt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new V,h=new Oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Cr=class i extends mt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,x=[],g=n/2,m=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(f,2));function M(){let w=new V,F=new V,y=0,I=(t-e)/n;for(let P=0;P<=s;P++){let E=[],_=P/s,U=_*(t-e)+e;for(let N=0;N<=r;N++){let $=N/r,L=$*l+a,z=Math.sin(L),C=Math.cos(L);F.x=U*z,F.y=-_*n+g,F.z=U*C,u.push(F.x,F.y,F.z),w.set(z,I,C).normalize(),d.push(w.x,w.y,w.z),f.push($,1-_),E.push(p++)}x.push(E)}for(let P=0;P<r;P++)for(let E=0;E<s;E++){let _=x[E][P],U=x[E+1][P],N=x[E+1][P+1],$=x[E][P+1];(e>0||E!==0)&&(h.push(_,U,$),y+=3),(t>0||E!==s-1)&&(h.push(U,N,$),y+=3)}c.addGroup(m,y,0),m+=y}function T(w){let F=p,y=new Oe,I=new V,P=0,E=w===!0?e:t,_=w===!0?1:-1;for(let N=1;N<=r;N++)u.push(0,g*_,0),d.push(0,_,0),f.push(.5,.5),p++;let U=p;for(let N=0;N<=r;N++){let L=N/r*l+a,z=Math.cos(L),C=Math.sin(L);I.x=E*C,I.y=g*_,I.z=E*z,u.push(I.x,I.y,I.z),d.push(0,_,0),y.x=z*.5+.5,y.y=C*.5*_+.5,f.push(y.x,y.y),p++}for(let N=0;N<r;N++){let $=F+N,L=U+N;w===!0?h.push(L,L+1,$):h.push(L+1,L,$),P+=3}c.addGroup(m,P,w===!0?1:2),m+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Es=class i extends mt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),h(),this.setAttribute("position",new Ye(s,3)),this.setAttribute("normal",new Ye(s.slice(),3)),this.setAttribute("uv",new Ye(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let T=new V,w=new V,F=new V;for(let y=0;y<t.length;y+=3)f(t[y+0],T),f(t[y+1],w),f(t[y+2],F),l(T,w,F,M)}function l(M,T,w,F){let y=F+1,I=[];for(let P=0;P<=y;P++){I[P]=[];let E=M.clone().lerp(w,P/y),_=T.clone().lerp(w,P/y),U=y-P;for(let N=0;N<=U;N++)N===0&&P===y?I[P][N]=E:I[P][N]=E.clone().lerp(_,N/U)}for(let P=0;P<y;P++)for(let E=0;E<2*(y-P)-1;E++){let _=Math.floor(E/2);E%2===0?(d(I[P][_+1]),d(I[P+1][_]),d(I[P][_])):(d(I[P][_+1]),d(I[P+1][_+1]),d(I[P+1][_]))}}function c(M){let T=new V;for(let w=0;w<s.length;w+=3)T.x=s[w+0],T.y=s[w+1],T.z=s[w+2],T.normalize().multiplyScalar(M),s[w+0]=T.x,s[w+1]=T.y,s[w+2]=T.z}function h(){let M=new V;for(let T=0;T<s.length;T+=3){M.x=s[T+0],M.y=s[T+1],M.z=s[T+2];let w=g(M)/2/Math.PI+.5,F=m(M)/Math.PI+.5;o.push(w,1-F)}p(),u()}function u(){for(let M=0;M<o.length;M+=6){let T=o[M+0],w=o[M+2],F=o[M+4],y=Math.max(T,w,F),I=Math.min(T,w,F);y>.9&&I<.1&&(T<.2&&(o[M+0]+=1),w<.2&&(o[M+2]+=1),F<.2&&(o[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,T){let w=M*3;T.x=e[w+0],T.y=e[w+1],T.z=e[w+2]}function p(){let M=new V,T=new V,w=new V,F=new V,y=new Oe,I=new Oe,P=new Oe;for(let E=0,_=0;E<s.length;E+=9,_+=6){M.set(s[E+0],s[E+1],s[E+2]),T.set(s[E+3],s[E+4],s[E+5]),w.set(s[E+6],s[E+7],s[E+8]),y.set(o[_+0],o[_+1]),I.set(o[_+2],o[_+3]),P.set(o[_+4],o[_+5]),F.copy(M).add(T).add(w).divideScalar(3);let U=g(F);x(y,_+0,M,U),x(I,_+2,T,U),x(P,_+4,w,U)}}function x(M,T,w,F){F<0&&M.x===1&&(o[T]=M.x-1),w.x===0&&w.z===0&&(o[T]=F/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Is=class i extends Es{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var As=class i extends Es{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Pt=class i extends mt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let M=m*d-o;for(let T=0;T<c;T++){let w=T*u-s;p.push(w,-M,0),x.push(0,0,1),g.push(T/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let T=M+c*m,w=M+c*(m+1),F=M+1+c*(m+1),y=M+1+c*m;f.push(T,w,y),f.push(w,F,y)}this.setIndex(f),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ss=class i extends mt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,d=new V,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let M=[],T=m/n,w=0;m===0&&o===0?w=.5/t:m===n&&l===Math.PI&&(w=-.5/t);for(let F=0;F<=t;F++){let y=F/t;u.x=-e*Math.cos(r+y*s)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(r+y*s)*Math.sin(o+T*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(y+w,1-T),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let T=h[m][M+1],w=h[m][M],F=h[m+1][M],y=h[m+1][M+1];(m!==0||o>0)&&f.push(T,w,y),(m!==n-1||l<Math.PI)&&f.push(w,F,y)}this.setIndex(f),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var li=class i extends mt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new V,u=new V,d=new V;for(let f=0;f<=n;f++)for(let p=0;p<=r;p++){let x=p/r*s,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=r;p++){let x=(r+1)*f+p-1,g=(r+1)*(f-1)+p-1,m=(r+1)*(f-1)+p,M=(r+1)*f+p;o.push(x,g,M),o.push(g,m,M)}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Rs=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ji=class extends On{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Do=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _o(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ji=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Co=class extends Ji{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Il:s=e,a=2*t-n;break;case Al:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Il:o=e,l=2*n-t;break;case Al:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,M=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*x+.5*p,w=f*g-f*x;for(let F=0;F!==a;++F)s[F]=m*o[h+F]+M*o[c+F]+T*o[l+F]+w*o[u+F];return s}},Lo=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Oo=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_o(t,this.TimeBufferType),this.values=_o(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_o(e.times,Array),values:_o(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Co(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hs:t=this.InterpolantFactoryMethodDiscrete;break;case Eo:t=this.InterpolantFactoryMethodLinear;break;case bo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return Eo;case this.InterpolantFactoryMethodSmooth:return bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Sd(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===bo,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Eo;var Ri=class extends dn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=hs;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};Go.prototype.ValueTypeName="color";var No=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};No.prototype.ValueTypeName="number";var zo=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ps=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}};Ps.prototype.ValueTypeName="quaternion";Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends dn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=hs;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};ko.prototype.ValueTypeName="vector";var Us={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Vo=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},Wu=new Vo,Ui=class{constructor(e){this.manager=e!==void 0?e:Wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zn={},Pl=class extends Error{constructor(e,t){super(e),this.response=t}},Bo=class extends Ui{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Us.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Zn[e]!==void 0){Zn[e].push({onLoad:t,onProgress:n,onError:r});return}Zn[e]=[],Zn[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Zn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){M();function M(){u.read().then(({done:T,value:w})=>{if(T)m.close();else{x+=w.byteLength;let F=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let y=0,I=h.length;y<I;y++){let P=h[y];P.onProgress&&P.onProgress(F)}m.enqueue(w),M()}},T=>{m.error(T)})}}});return new Response(g)}else throw new Pl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Us.add(e,c);let h=Zn[e];delete Zn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Zn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Zn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Xo=class extends Ui{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Us.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Rr("img");function l(){h(),Us.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Hs=class extends Ui{constructor(e){super(e)}load(e,t,n,r){let s=this,o=new nn,a=new Bo(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(h){if(r!==void 0)r(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:Cn,o.wrapT=c.wrapT!==void 0?c.wrapT:Cn,o.magFilter=c.magFilter!==void 0?c.magFilter:gt,o.minFilter=c.minFilter!==void 0?c.minFilter:gt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=Un),c.mipmapCount===1&&(o.minFilter=gt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,r),o}},Hi=class extends Ui{constructor(e){super(e)}load(e,t,n,r){let s=new Wt,o=new Xo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Lr=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Fs=class extends Lr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wl=new je,Qc=new V,jc=new V,qo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Qc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qc),jc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jc),t.updateMatrixWorld(),wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Jc=new je,us=new V,Tl=new V,Ul=class extends qo{constructor(){super(new Tt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Oe(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),us.setFromMatrixPosition(e.matrixWorld),n.position.copy(us),Tl.copy(n.position),Tl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Tl),n.updateMatrixWorld(),r.makeTranslation(-us.x,-us.y,-us.z),Jc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc)}},Ds=class extends Lr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Ul}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ki=class extends xs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hl=class extends qo{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends Lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Hl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Pn=class extends mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Wo=class extends Tt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Zl="\\[\\]\\.:\\/",Rd=new RegExp("["+Zl+"]","g"),ec="[^"+Zl+"]",Pd="[^"+Zl.replace("\\.","")+"]",Ud=/((?:WC+[\/:])*)/.source.replace("WC",ec),Hd=/(WCOD+)?/.source.replace("WCOD",Pd),Fd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ec),Dd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ec),$d=new RegExp("^"+Ud+Hd+Fd+Dd+"$"),Cd=["material","materials","bones","map"],Fl=class{constructor(e,t,n){let r=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rd,"")}static parseTrackName(e){let t=$d.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Cd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Fl;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u1=new Float32Array(1);var $s=class extends _s{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Kc=new je,Cs=class{constructor(e,t,n=0,r=1/0){this.ray=new Ur(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kc),this}intersectObject(e,t=!0,n=[]){return Dl(e,this,n,t),n.sort(Zc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Dl(e[r],this,n,t);return n.sort(Zc),n}};function Zc(i,e){return i.distance-e.distance}function Dl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Dl(s[o],e,t,!0)}}function tc(i,e,t,n){let r=Ld(n);switch(t){case Vl:return i*e;case Xl:return i*e;case ql:return i*e*2;case Fi:return i*e/r.components*r.byteLength;case oa:return i*e/r.components*r.byteLength;case Ns:return i*e*2/r.components*r.byteLength;case aa:return i*e*2/r.components*r.byteLength;case Bl:return i*e*3/r.components*r.byteLength;case _n:return i*e*4/r.components*r.byteLength;case la:return i*e*4/r.components*r.byteLength;case zs:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vs:case Bs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ua:case da:return Math.max(i,16)*Math.max(e,8)/4;case ca:case ha:return Math.max(i,8)*Math.max(e,8)/2;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case va:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ya:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xs:case Pa:case Ua:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wl:case Ha:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fa:case Da:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ld(i){switch(i){case yn:case Nl:return{byteLength:1,components:1};case zr:case zl:case rn:return{byteLength:2,components:1};case ra:case sa:return{byteLength:2,components:4};case zn:case ia:case zt:return{byteLength:4,components:1};case kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function xh(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function kd(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jd=`#ifdef USE_BATCHING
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
#endif`,Kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nf=`#ifdef USE_IRIDESCENCE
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
#endif`,rf=`#ifdef USE_BUMPMAP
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ff=`#define PI 3.141592653589793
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
} // validated`,pf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mf=`vec3 transformedNormal = objectNormal;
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
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_f="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uf=`#ifdef USE_GRADIENTMAP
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
}`,Hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$f=`uniform bool receiveShadow;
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
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zf=`PhysicalMaterial material;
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
#endif`,kf=`struct PhysicalMaterial {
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
}`,Vf=`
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zf=`#if defined( USE_POINTS_UV )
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
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dp=`#ifdef USE_NORMALMAP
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
#endif`,fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sp=`float getShadowMask() {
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
}`,Rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,jp=`#if DEPTH_PACKING == 3200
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
}`,Jp=`#define DISTANCE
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
}`,Kp=`#define DISTANCE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,rm=`uniform vec3 diffuse;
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
}`,sm=`#define LAMBERT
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
}`,om=`#define LAMBERT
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
}`,am=`#define MATCAP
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
}`,lm=`#define MATCAP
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
}`,cm=`#define NORMAL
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
}`,um=`#define NORMAL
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
}`,hm=`#define PHONG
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
}`,dm=`#define PHONG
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
}`,fm=`#define STANDARD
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
}`,pm=`#define STANDARD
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
}`,mm=`#define TOON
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
}`,gm=`#define TOON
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
}`,xm=`uniform float size;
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
}`,vm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,_m=`uniform vec3 color;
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
}`,bm=`uniform float rotation;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Vd,alphahash_pars_fragment:Bd,alphamap_fragment:Xd,alphamap_pars_fragment:qd,alphatest_fragment:Wd,alphatest_pars_fragment:Yd,aomap_fragment:Qd,aomap_pars_fragment:jd,batching_pars_vertex:Jd,batching_vertex:Kd,begin_vertex:Zd,beginnormal_vertex:ef,bsdfs:tf,iridescence_fragment:nf,bumpmap_pars_fragment:rf,clipping_planes_fragment:sf,clipping_planes_pars_fragment:of,clipping_planes_pars_vertex:af,clipping_planes_vertex:lf,color_fragment:cf,color_pars_fragment:uf,color_pars_vertex:hf,color_vertex:df,common:ff,cube_uv_reflection_fragment:pf,defaultnormal_vertex:mf,displacementmap_pars_vertex:gf,displacementmap_vertex:xf,emissivemap_fragment:vf,emissivemap_pars_fragment:yf,colorspace_fragment:_f,colorspace_pars_fragment:bf,envmap_fragment:Mf,envmap_common_pars_fragment:wf,envmap_pars_fragment:Tf,envmap_pars_vertex:Ef,envmap_physical_pars_fragment:Cf,envmap_vertex:If,fog_vertex:Af,fog_pars_vertex:Sf,fog_fragment:Rf,fog_pars_fragment:Pf,gradientmap_pars_fragment:Uf,lightmap_pars_fragment:Hf,lights_lambert_fragment:Ff,lights_lambert_pars_fragment:Df,lights_pars_begin:$f,lights_toon_fragment:Lf,lights_toon_pars_fragment:Of,lights_phong_fragment:Gf,lights_phong_pars_fragment:Nf,lights_physical_fragment:zf,lights_physical_pars_fragment:kf,lights_fragment_begin:Vf,lights_fragment_maps:Bf,lights_fragment_end:Xf,logdepthbuf_fragment:qf,logdepthbuf_pars_fragment:Wf,logdepthbuf_pars_vertex:Yf,logdepthbuf_vertex:Qf,map_fragment:jf,map_pars_fragment:Jf,map_particle_fragment:Kf,map_particle_pars_fragment:Zf,metalnessmap_fragment:ep,metalnessmap_pars_fragment:tp,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:rp,morphtarget_pars_vertex:sp,morphtarget_vertex:op,normal_fragment_begin:ap,normal_fragment_maps:lp,normal_pars_fragment:cp,normal_pars_vertex:up,normal_vertex:hp,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:xp,packing:vp,premultiplied_alpha_fragment:yp,project_vertex:_p,dithering_fragment:bp,dithering_pars_fragment:Mp,roughnessmap_fragment:wp,roughnessmap_pars_fragment:Tp,shadowmap_pars_fragment:Ep,shadowmap_pars_vertex:Ip,shadowmap_vertex:Ap,shadowmask_pars_fragment:Sp,skinbase_vertex:Rp,skinning_pars_vertex:Pp,skinning_vertex:Up,skinnormal_vertex:Hp,specularmap_fragment:Fp,specularmap_pars_fragment:Dp,tonemapping_fragment:$p,tonemapping_pars_fragment:Cp,transmission_fragment:Lp,transmission_pars_fragment:Op,uv_pars_fragment:Gp,uv_pars_vertex:Np,uv_vertex:zp,worldpos_vertex:kp,background_vert:Vp,background_frag:Bp,backgroundCube_vert:Xp,backgroundCube_frag:qp,cube_vert:Wp,cube_frag:Yp,depth_vert:Qp,depth_frag:jp,distanceRGBA_vert:Jp,distanceRGBA_frag:Kp,equirect_vert:Zp,equirect_frag:em,linedashed_vert:tm,linedashed_frag:nm,meshbasic_vert:im,meshbasic_frag:rm,meshlambert_vert:sm,meshlambert_frag:om,meshmatcap_vert:am,meshmatcap_frag:lm,meshnormal_vert:cm,meshnormal_frag:um,meshphong_vert:hm,meshphong_frag:dm,meshphysical_vert:fm,meshphysical_frag:pm,meshtoon_vert:mm,meshtoon_frag:gm,points_vert:xm,points_frag:vm,shadow_vert:ym,shadow_frag:_m,sprite_vert:bm,sprite_frag:Mm},Se={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},kn={basic:{uniforms:Yt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Yt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Yt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Yt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Yt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Yt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Yt([Se.points,Se.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Yt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Yt([Se.common,Se.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Yt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Yt([Se.sprite,Se.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Yt([Se.common,Se.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Yt([Se.lights,Se.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};kn.physical={uniforms:Yt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Ca={r:0,b:0,g:0},nr=new tn,wm=new je;function Tm(i,e,t,n,r,s,o){let a=new Ge(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function p(T){let w=T.isScene===!0?T.background:null;return w&&w.isTexture&&(w=(T.backgroundBlurriness>0?t:e).get(w)),w}function x(T){let w=!1,F=p(T);F===null?m(a,l):F&&F.isColor&&(m(F,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,w){let F=p(w);F&&(F.isCubeTexture||F.mapping===Os)?(h===void 0&&(h=new et(new Gt(1,1,1),new at({name:"BackgroundCubeMaterial",uniforms:tr(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),nr.copy(w.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),h.material.uniforms.envMap.value=F,h.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(nr)),h.material.toneMapped=st.getTransfer(F.colorSpace)!==ht,(u!==F||d!==F.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=F,d=F.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):F&&F.isTexture&&(c===void 0&&(c=new et(new Pt(2,2),new at({name:"BackgroundMaterial",uniforms:tr(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=F,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=st.getTransfer(F.colorSpace)!==ht,F.matrixAutoUpdate===!0&&F.updateMatrix(),c.material.uniforms.uvTransform.value.copy(F.matrix),(u!==F||d!==F.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=F,d=F.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,w){T.getRGB(Ca,Jl(i)),n.buffers.color.setClear(Ca.r,Ca.g,Ca.b,w,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),l=w,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,m(a,l)},render:x,addToRenderList:g,dispose:M}}function Em(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(_,U,N,$,L){let z=!1,C=u($,N,U);s!==C&&(s=C,c(s.object)),z=f(_,$,N,L),z&&p(_,$,N,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,w(_,U,N,$),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,U,N){let $=N.wireframe===!0,L=n[_.id];L===void 0&&(L={},n[_.id]=L);let z=L[U.id];z===void 0&&(z={},L[U.id]=z);let C=z[$];return C===void 0&&(C=d(l()),z[$]=C),C}function d(_){let U=[],N=[],$=[];for(let L=0;L<t;L++)U[L]=0,N[L]=0,$[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:$,object:_,attributes:{},index:null}}function f(_,U,N,$){let L=s.attributes,z=U.attributes,C=0,Y=N.getAttributes();for(let B in Y)if(Y[B].location>=0){let G=L[B],q=z[B];if(q===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(q=_.instanceColor)),G===void 0||G.attribute!==q||q&&G.data!==q.data)return!0;C++}return s.attributesNum!==C||s.index!==$}function p(_,U,N,$){let L={},z=U.attributes,C=0,Y=N.getAttributes();for(let B in Y)if(Y[B].location>=0){let G=z[B];G===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(G=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(G=_.instanceColor));let q={};q.attribute=G,G&&G.data&&(q.data=G.data),L[B]=q,C++}s.attributes=L,s.attributesNum=C,s.index=$}function x(){let _=s.newAttributes;for(let U=0,N=_.length;U<N;U++)_[U]=0}function g(_){m(_,0)}function m(_,U){let N=s.newAttributes,$=s.enabledAttributes,L=s.attributeDivisors;N[_]=1,$[_]===0&&(i.enableVertexAttribArray(_),$[_]=1),L[_]!==U&&(i.vertexAttribDivisor(_,U),L[_]=U)}function M(){let _=s.newAttributes,U=s.enabledAttributes;for(let N=0,$=U.length;N<$;N++)U[N]!==_[N]&&(i.disableVertexAttribArray(N),U[N]=0)}function T(_,U,N,$,L,z,C){C===!0?i.vertexAttribIPointer(_,U,N,L,z):i.vertexAttribPointer(_,U,N,$,L,z)}function w(_,U,N,$){x();let L=$.attributes,z=N.getAttributes(),C=U.defaultAttributeValues;for(let Y in z){let B=z[Y];if(B.location>=0){let Q=L[Y];if(Q===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){let G=Q.normalized,q=Q.itemSize,ee=e.get(Q);if(ee===void 0)continue;let ie=ee.buffer,W=ee.type,re=ee.bytesPerElement,ae=W===i.INT||W===i.UNSIGNED_INT||Q.gpuType===ia;if(Q.isInterleavedBufferAttribute){let j=Q.data,ue=j.stride,we=Q.offset;if(j.isInstancedInterleavedBuffer){for(let Ee=0;Ee<B.locationSize;Ee++)m(B.location+Ee,j.meshPerAttribute);_.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ee=0;Ee<B.locationSize;Ee++)g(B.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Ee=0;Ee<B.locationSize;Ee++)T(B.location+Ee,q/B.locationSize,W,G,ue*re,(we+q/B.locationSize*Ee)*re,ae)}else{if(Q.isInstancedBufferAttribute){for(let j=0;j<B.locationSize;j++)m(B.location+j,Q.meshPerAttribute);_.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let j=0;j<B.locationSize;j++)g(B.location+j);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let j=0;j<B.locationSize;j++)T(B.location+j,q/B.locationSize,W,G,q*re,q/B.locationSize*j*re,ae)}}else if(C!==void 0){let G=C[Y];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(B.location,G);break;case 3:i.vertexAttrib3fv(B.location,G);break;case 4:i.vertexAttrib4fv(B.location,G);break;default:i.vertexAttrib1fv(B.location,G)}}}}M()}function F(){P();for(let _ in n){let U=n[_];for(let N in U){let $=U[N];for(let L in $)h($[L].object),delete $[L];delete U[N]}delete n[_]}}function y(_){if(n[_.id]===void 0)return;let U=n[_.id];for(let N in U){let $=U[N];for(let L in $)h($[L].object),delete $[L];delete U[N]}delete n[_.id]}function I(_){for(let U in n){let N=n[U];if(N[_.id]===void 0)continue;let $=N[_.id];for(let L in $)h($[L].object),delete $[L];delete N[_.id]}}function P(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:F,releaseStatesOfGeometry:y,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Im(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];t.update(p,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Am(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(I){return!(I!==_n&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let P=I===rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==yn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==zt&&!P)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=p>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:w,vertexTextures:F,maxSamples:y}}function Sm(i){let e=this,t=null,n=0,r=!1,s=!1,o=new xn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||r;return r=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!r||p===null||p.length===0||s&&!g)s?h(null):c();else{let M=s?0:n,T=M*4,w=m.clippingState||null;l.value=w,w=h(p,d,T,f);for(let F=0;F!==T;++F)w[F]=t[F];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,w=f;T!==x;++T,w+=4)o.copy(u[T]).applyMatrix4(M,a),o.normal.toArray(g,w),g[w+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Rm(i){let e=new WeakMap;function t(o,a){return a===Nr?o.mapping=Zi:a===ta&&(o.mapping=er),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nr||a===ta)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ho(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Xr=4,Yu=[.125,.215,.35,.446,.526,.582],sr=20,nc=new Ki,Qu=new Ge,ic=null,rc=0,sc=0,oc=!1,rr=(1+Math.sqrt(5))/2,Br=1/rr,ju=[new V(-rr,Br,0),new V(rr,Br,0),new V(-Br,0,rr),new V(Br,0,rr),new V(0,rr,-Br),new V(0,rr,Br),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Pm=new V,Ga=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Pm}=s;ic=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ic,rc,sc),this._renderer.xr.enabled=oc,e.scissorTest=!1,La(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zi||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ic=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gt,minFilter:gt,generateMipmaps:!1,type:rn,format:_n,colorSpace:ii,depthBuffer:!1},r=Ju(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ju(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Um(s)),this._blurMaterial=Hm(s,e,t)}return r}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,nc)}_sceneToCubeUV(e,t,n,r,s){let l=new Tt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Qu),u.toneMapping=ui,u.autoClear=!1;let p=new oi({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),x=new et(new Gt,p),g=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,g=!0):(p.color.copy(Qu),g=!0);for(let M=0;M<6;M++){let T=M%3;T===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):T===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));let w=this._cubeSize;La(r,T*w,M>2?w:0,w,w),u.setRenderTarget(r),g&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Zi||e.mapping===er;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ku());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;La(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,nc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ju[(r-s-1)%ju.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new et(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*sr-1),x=s/p,g=isFinite(s)?1+Math.floor(h*x):sr;g>sr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${sr}`);let m=[],M=0;for(let I=0;I<sr;++I){let P=I/x,E=Math.exp(-P*P/2);m.push(E),I===0?M+=E:I<g&&(M+=2*E)}for(let I=0;I<m.length;I++)m[I]=m[I]/M;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=p,d.mipInt.value=T-n;let w=this._sizeLods[r],F=3*w*(r>T-Xr?r-T+Xr:0),y=4*(this._cubeSize-w);La(t,F,y,3*w,2*w),l.setRenderTarget(t),l.render(u,nc)}};function Um(i){let e=[],t=[],n=[],r=i,s=i-Xr+1+Yu.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Xr?l=Yu[o-i+Xr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,m=1,M=new Float32Array(x*p*f),T=new Float32Array(g*p*f),w=new Float32Array(m*p*f);for(let y=0;y<f;y++){let I=y%3*2/3-1,P=y>2?0:-1,E=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];M.set(E,x*p*y),T.set(d,g*p*y);let _=[y,y,y,y,y,y];w.set(_,m*p*y)}let F=new mt;F.setAttribute("position",new xt(M,x)),F.setAttribute("uv",new xt(T,g)),F.setAttribute("faceIndex",new xt(w,m)),e.push(F),r>Xr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ju(i,e,t){let n=new Lt(i,e,t);return n.texture.mapping=Os,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function La(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Hm(i,e,t){let n=new Float32Array(sr),r=new V(0,1,0);return new at({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:gc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Ku(){return new at({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Zu(){return new at({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function gc(){return`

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
	`}function Fm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Nr||l===ta,h=l===Zi||l===er;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ga(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Ga(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Dm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function $m(i,e,t,n){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let T=0,w=M.length;T<w;T+=3){let F=M[T+0],y=M[T+1],I=M[T+2];d.push(F,y,y,I,I,F)}}else if(p!==void 0){let M=p.array;x=p.version;for(let T=0,w=M.length/3-1;T<w;T+=3){let F=T+0,y=T+1,I=T+2;d.push(F,y,y,I,I,F)}}else return;let g=new(jl(d)?gs:ms)(d,1);g.version=x;let m=s.get(u);m&&e.remove(m),s.set(u,g)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Cm(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*o),t.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,s,d*o,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*x[M];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Lm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Om(i,e,t){let n=new WeakMap,r=new it;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let w=a.attributes.position.count*T,F=1;w>e.maxTextureSize&&(F=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let y=new Float32Array(w*F*4*u),I=new ps(y,w,F,u);I.type=zt,I.needsUpdate=!0;let P=T*4;for(let _=0;_<u;_++){let U=g[_],N=m[_],$=M[_],L=w*F*4*_;for(let z=0;z<U.count;z++){let C=z*P;f===!0&&(r.fromBufferAttribute(U,z),y[L+C+0]=r.x,y[L+C+1]=r.y,y[L+C+2]=r.z,y[L+C+3]=0),p===!0&&(r.fromBufferAttribute(N,z),y[L+C+4]=r.x,y[L+C+5]=r.y,y[L+C+6]=r.z,y[L+C+7]=0),x===!0&&(r.fromBufferAttribute($,z),y[L+C+8]=r.x,y[L+C+9]=r.y,y[L+C+10]=r.z,y[L+C+11]=$.itemSize===4?r.w:1)}}d={count:u,texture:I,size:new Oe(w,F)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Gm(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var vh=new Wt,eh=new Qi(1,1),yh=new ps,_h=new Po,bh=new vs,th=[],nh=[],ih=new Float32Array(16),rh=new Float32Array(9),sh=new Float32Array(4);function Wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=th[r];if(s===void 0&&(s=new Float32Array(r),th[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function za(i,e){let t=nh[e];t===void 0&&(t=new Int32Array(e),nh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Nm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function Bm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Ft(t,n))return;sh.set(n),i.uniformMatrix2fv(this.addr,!1,sh),Dt(t,n)}}function Xm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Ft(t,n))return;rh.set(n),i.uniformMatrix3fv(this.addr,!1,rh),Dt(t,n)}}function qm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Ft(t,n))return;ih.set(n),i.uniformMatrix4fv(this.addr,!1,ih),Dt(t,n)}}function Wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Jm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function t0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(eh.compareFunction=Yl,s=eh):s=vh,t.setTexture2D(e||s,r)}function n0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||_h,r)}function i0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||bh,r)}function r0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||yh,r)}function s0(i){switch(i){case 5126:return Nm;case 35664:return zm;case 35665:return km;case 35666:return Vm;case 35674:return Bm;case 35675:return Xm;case 35676:return qm;case 5124:case 35670:return Wm;case 35667:case 35671:return Ym;case 35668:case 35672:return Qm;case 35669:case 35673:return jm;case 5125:return Jm;case 36294:return Km;case 36295:return Zm;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return r0}}function o0(i,e){i.uniform1fv(this.addr,e)}function a0(i,e){let t=Wr(e,this.size,2);i.uniform2fv(this.addr,t)}function l0(i,e){let t=Wr(e,this.size,3);i.uniform3fv(this.addr,t)}function c0(i,e){let t=Wr(e,this.size,4);i.uniform4fv(this.addr,t)}function u0(i,e){let t=Wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function h0(i,e){let t=Wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function d0(i,e){let t=Wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f0(i,e){i.uniform1iv(this.addr,e)}function p0(i,e){i.uniform2iv(this.addr,e)}function m0(i,e){i.uniform3iv(this.addr,e)}function g0(i,e){i.uniform4iv(this.addr,e)}function x0(i,e){i.uniform1uiv(this.addr,e)}function v0(i,e){i.uniform2uiv(this.addr,e)}function y0(i,e){i.uniform3uiv(this.addr,e)}function _0(i,e){i.uniform4uiv(this.addr,e)}function b0(i,e,t){let n=this.cache,r=e.length,s=za(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||vh,s[o])}function M0(i,e,t){let n=this.cache,r=e.length,s=za(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||_h,s[o])}function w0(i,e,t){let n=this.cache,r=e.length,s=za(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||bh,s[o])}function T0(i,e,t){let n=this.cache,r=e.length,s=za(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||yh,s[o])}function E0(i){switch(i){case 5126:return o0;case 35664:return a0;case 35665:return l0;case 35666:return c0;case 35674:return u0;case 35675:return h0;case 35676:return d0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return x0;case 36294:return v0;case 36295:return y0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return T0}}var lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s0(t.type)}},cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E0(t.type)}},uc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},ac=/(\w+)(\])?(\[|\.)?/g;function oh(i,e){i.seq.push(e),i.map[e.id]=e}function I0(i,e,t){let n=i.name,r=n.length;for(ac.lastIndex=0;;){let s=ac.exec(n),o=ac.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){oh(t,c===void 0?new lc(a,i,e):new cc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new uc(a),oh(t,u)),t=u}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);I0(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function ah(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var A0=37297,S0=0;function R0(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var lh=new Qe;function P0(i){st._getMatrix(lh,st.workingColorSpace,i);let e=`mat3( ${lh.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case ds:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ch(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+R0(i.getShaderSource(e),o)}else return r}function U0(i,e){let t=P0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function H0(i,e){let t;switch(e){case wu:t="Linear";break;case Tu:t="Reinhard";break;case Eu:t="Cineon";break;case Iu:t="ACESFilmic";break;case Su:t="AgX";break;case Ru:t="Neutral";break;case Au:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oa=new V;function F0(){st.getLuminanceCoefficients(Oa);let i=Oa.x.toFixed(4),e=Oa.y.toFixed(4),t=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function $0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ws(i){return i!==""}function uh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var L0=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(L0,G0)}var O0=new Map;function G0(i,e){let t=Je[e];if(t===void 0){let n=O0.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hc(t)}var N0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(i){return i.replace(N0,z0)}function z0(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function k0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ls?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(e="SHADOWMAP_TYPE_VSM"),e}function V0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zi:case er:e="ENVMAP_TYPE_CUBE";break;case Os:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case er:e="ENVMAP_MODE_REFRACTION";break}return e}function X0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ea:e="ENVMAP_BLENDING_MULTIPLY";break;case bu:e="ENVMAP_BLENDING_MIX";break;case Mu:e="ENVMAP_BLENDING_ADD";break}return e}function q0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function W0(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=k0(t),c=V0(t),h=B0(t),u=X0(t),d=q0(t),f=D0(t),p=$0(s),x=r.createProgram(),g,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ws).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ws).join(`
`),m.length>0&&(m+=`
`)):(g=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),m=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?Je.tonemapping_pars_fragment:"",t.toneMapping!==ui?H0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,U0("linearToOutputTexel",t.outputColorSpace),F0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ws).join(`
`)),o=hc(o),o=uh(o,t),o=hh(o,t),a=hc(a),a=uh(a,t),a=hh(a,t),o=dh(o),a=dh(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=M+g+o,w=M+m+a,F=ah(r,r.VERTEX_SHADER,T),y=ah(r,r.FRAGMENT_SHADER,w);r.attachShader(x,F),r.attachShader(x,y),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(U){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(x).trim(),$=r.getShaderInfoLog(F).trim(),L=r.getShaderInfoLog(y).trim(),z=!0,C=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,F,y);else{let Y=ch(r,F,"vertex"),B=ch(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+N+`
`+Y+`
`+B)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):($===""||L==="")&&(C=!1);C&&(U.diagnostics={runnable:z,programLog:N,vertexShader:{log:$,prefix:g},fragmentShader:{log:L,prefix:m}})}r.deleteShader(F),r.deleteShader(y),P=new qr(r,x),E=C0(r,x)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,A0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=F,this.fragmentShader=y,this}var Y0=0,dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fc(e),t.set(e,n)),n}},fc=class{constructor(e){this.id=Y0++,this.code=e,this.usedTimes=0}};function Q0(i,e,t,n,r,s,o){let a=new Hr,l=new dc,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,_,U,N,$){let L=N.fog,z=$.geometry,C=E.isMeshStandardMaterial?N.environment:null,Y=(E.isMeshStandardMaterial?t:e).get(E.envMap||C),B=Y&&Y.mapping===Os?Y.image.height:null,Q=p[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let G=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,q=G!==void 0?G.length:0,ee=0;z.morphAttributes.position!==void 0&&(ee=1),z.morphAttributes.normal!==void 0&&(ee=2),z.morphAttributes.color!==void 0&&(ee=3);let ie,W,re,ae;if(Q){let Le=kn[Q];ie=Le.vertexShader,W=Le.fragmentShader}else ie=E.vertexShader,W=E.fragmentShader,l.update(E),re=l.getVertexShaderID(E),ae=l.getFragmentShaderID(E);let j=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),we=$.isInstancedMesh===!0,Ee=$.isBatchedMesh===!0,Te=!!E.map,de=!!E.matcap,_e=!!Y,O=!!E.aoMap,Fe=!!E.lightMap,Ue=!!E.bumpMap,ye=!!E.normalMap,Me=!!E.displacementMap,We=!!E.emissiveMap,He=!!E.metalnessMap,D=!!E.roughnessMap,A=E.anisotropy>0,ne=E.clearcoat>0,le=E.dispersion>0,he=E.iridescence>0,ce=E.sheen>0,be=E.transmission>0,ge=A&&!!E.anisotropyMap,xe=ne&&!!E.clearcoatMap,De=ne&&!!E.clearcoatNormalMap,me=ne&&!!E.clearcoatRoughnessMap,Ie=he&&!!E.iridescenceMap,Pe=he&&!!E.iridescenceThicknessMap,Ve=ce&&!!E.sheenColorMap,Ae=ce&&!!E.sheenRoughnessMap,Ze=!!E.specularMap,X=!!E.specularColorMap,b=!!E.specularIntensityMap,v=be&&!!E.transmissionMap,S=be&&!!E.thicknessMap,H=!!E.gradientMap,k=!!E.alphaMap,te=E.alphaTest>0,J=!!E.alphaHash,fe=!!E.extensions,pe=ui;E.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(pe=i.toneMapping);let ze={shaderID:Q,shaderType:E.type,shaderName:E.name,vertexShader:ie,fragmentShader:W,defines:E.defines,customVertexShaderID:re,customFragmentShaderID:ae,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ee,batchingColor:Ee&&$._colorsTexture!==null,instancing:we,instancingColor:we&&$.instanceColor!==null,instancingMorph:we&&$.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ii,alphaToCoverage:!!E.alphaToCoverage,map:Te,matcap:de,envMap:_e,envMapMode:_e&&Y.mapping,envMapCubeUVHeight:B,aoMap:O,lightMap:Fe,bumpMap:Ue,normalMap:ye,displacementMap:d&&Me,emissiveMap:We,normalMapObjectSpace:ye&&E.normalMapType===Fu,normalMapTangentSpace:ye&&E.normalMapType===$a,metalnessMap:He,roughnessMap:D,anisotropy:A,anisotropyMap:ge,clearcoat:ne,clearcoatMap:xe,clearcoatNormalMap:De,clearcoatRoughnessMap:me,dispersion:le,iridescence:he,iridescenceMap:Ie,iridescenceThicknessMap:Pe,sheen:ce,sheenColorMap:Ve,sheenRoughnessMap:Ae,specularMap:Ze,specularColorMap:X,specularIntensityMap:b,transmission:be,transmissionMap:v,thicknessMap:S,gradientMap:H,opaque:E.transparent===!1&&E.blending===Xi&&E.alphaToCoverage===!1,alphaMap:k,alphaTest:te,alphaHash:J,combine:E.combine,mapUv:Te&&x(E.map.channel),aoMapUv:O&&x(E.aoMap.channel),lightMapUv:Fe&&x(E.lightMap.channel),bumpMapUv:Ue&&x(E.bumpMap.channel),normalMapUv:ye&&x(E.normalMap.channel),displacementMapUv:Me&&x(E.displacementMap.channel),emissiveMapUv:We&&x(E.emissiveMap.channel),metalnessMapUv:He&&x(E.metalnessMap.channel),roughnessMapUv:D&&x(E.roughnessMap.channel),anisotropyMapUv:ge&&x(E.anisotropyMap.channel),clearcoatMapUv:xe&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:De&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(E.sheenRoughnessMap.channel),specularMapUv:Ze&&x(E.specularMap.channel),specularColorMapUv:X&&x(E.specularColorMap.channel),specularIntensityMapUv:b&&x(E.specularIntensityMap.channel),transmissionMapUv:v&&x(E.transmissionMap.channel),thicknessMapUv:S&&x(E.thicknessMap.channel),alphaMapUv:k&&x(E.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ye||A),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!z.attributes.uv&&(Te||k),fog:!!L,useFog:E.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ue,skinning:$.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ee,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Te&&E.map.isVideoTexture===!0&&st.getTransfer(E.map.colorSpace)===ht,decodeVideoTextureEmissive:We&&E.emissiveMap.isVideoTexture===!0&&st.getTransfer(E.emissiveMap.colorSpace)===ht,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ft,flipSided:E.side===Nt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:fe&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&E.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function m(E){let _=[];if(E.shaderID?_.push(E.shaderID):(_.push(E.customVertexShaderID),_.push(E.customFragmentShaderID)),E.defines!==void 0)for(let U in E.defines)_.push(U),_.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(M(_,E),T(_,E),_.push(i.outputColorSpace)),_.push(E.customProgramCacheKey),_.join()}function M(E,_){E.push(_.precision),E.push(_.outputColorSpace),E.push(_.envMapMode),E.push(_.envMapCubeUVHeight),E.push(_.mapUv),E.push(_.alphaMapUv),E.push(_.lightMapUv),E.push(_.aoMapUv),E.push(_.bumpMapUv),E.push(_.normalMapUv),E.push(_.displacementMapUv),E.push(_.emissiveMapUv),E.push(_.metalnessMapUv),E.push(_.roughnessMapUv),E.push(_.anisotropyMapUv),E.push(_.clearcoatMapUv),E.push(_.clearcoatNormalMapUv),E.push(_.clearcoatRoughnessMapUv),E.push(_.iridescenceMapUv),E.push(_.iridescenceThicknessMapUv),E.push(_.sheenColorMapUv),E.push(_.sheenRoughnessMapUv),E.push(_.specularMapUv),E.push(_.specularColorMapUv),E.push(_.specularIntensityMapUv),E.push(_.transmissionMapUv),E.push(_.thicknessMapUv),E.push(_.combine),E.push(_.fogExp2),E.push(_.sizeAttenuation),E.push(_.morphTargetsCount),E.push(_.morphAttributeCount),E.push(_.numDirLights),E.push(_.numPointLights),E.push(_.numSpotLights),E.push(_.numSpotLightMaps),E.push(_.numHemiLights),E.push(_.numRectAreaLights),E.push(_.numDirLightShadows),E.push(_.numPointLightShadows),E.push(_.numSpotLightShadows),E.push(_.numSpotLightShadowsWithMaps),E.push(_.numLightProbes),E.push(_.shadowMapType),E.push(_.toneMapping),E.push(_.numClippingPlanes),E.push(_.numClipIntersection),E.push(_.depthPacking)}function T(E,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),E.push(a.mask)}function w(E){let _=p[E.type],U;if(_){let N=kn[_];U=qu.clone(N.uniforms)}else U=E.uniforms;return U}function F(E,_){let U;for(let N=0,$=h.length;N<$;N++){let L=h[N];if(L.cacheKey===_){U=L,++U.usedTimes;break}}return U===void 0&&(U=new W0(i,_,E,s),h.push(U)),U}function y(E){if(--E.usedTimes===0){let _=h.indexOf(E);h[_]=h[h.length-1],h.pop(),E.destroy()}}function I(E){l.remove(E)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:w,acquireProgram:F,releaseProgram:y,releaseShaderCache:I,programs:h,dispose:P}}function j0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function J0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ph(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,d,f,p,x,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?r.push(m):t.push(m)}function l(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?r.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||J0),n.length>1&&n.sort(d||ph),r.length>1&&r.sort(d||ph)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function K0(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new mh,i.set(n,[o])):r>=s.length?(o=new mh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Z0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ge};break;case"SpotLight":t={position:new V,direction:new V,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function eg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tg=0;function ng(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ig(i){let e=new Z0,t=eg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let r=new V,s=new je,o=new je;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,M=0,T=0,w=0,F=0,y=0,I=0;c.sort(ng);for(let E=0,_=c.length;E<_;E++){let U=c[E],N=U.color,$=U.intensity,L=U.distance,z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=N.r*$,u+=N.g*$,d+=N.b*$;else if(U.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(U.sh.coefficients[C],$);I++}else if(U.isDirectionalLight){let C=e.get(U);if(C.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,B=t.get(U);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=U.shadow.matrix,M++}n.directional[f]=C,f++}else if(U.isSpotLight){let C=e.get(U);C.position.setFromMatrixPosition(U.matrixWorld),C.color.copy(N).multiplyScalar($),C.distance=L,C.coneCos=Math.cos(U.angle),C.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),C.decay=U.decay,n.spot[x]=C;let Y=U.shadow;if(U.map&&(n.spotLightMap[F]=U.map,F++,Y.updateMatrices(U),U.castShadow&&y++),n.spotLightMatrix[x]=Y.matrix,U.castShadow){let B=t.get(U);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=z,w++}x++}else if(U.isRectAreaLight){let C=e.get(U);C.color.copy(N).multiplyScalar($),C.halfWidth.set(U.width*.5,0,0),C.halfHeight.set(0,U.height*.5,0),n.rectArea[g]=C,g++}else if(U.isPointLight){let C=e.get(U);if(C.color.copy(U.color).multiplyScalar(U.intensity),C.distance=U.distance,C.decay=U.decay,U.castShadow){let Y=U.shadow,B=t.get(U);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,B.shadowCameraNear=Y.camera.near,B.shadowCameraFar=Y.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=U.shadow.matrix,T++}n.point[p]=C,p++}else if(U.isHemisphereLight){let C=e.get(U);C.skyColor.copy(U.color).multiplyScalar($),C.groundColor.copy(U.groundColor).multiplyScalar($),n.hemi[m]=C,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==p||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==m||P.numDirectionalShadows!==M||P.numPointShadows!==T||P.numSpotShadows!==w||P.numSpotMaps!==F||P.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=w+F-y,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=I,P.directionalLength=f,P.pointLength=p,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=m,P.numDirectionalShadows=M,P.numPointShadows=T,P.numSpotShadows=w,P.numSpotMaps=F,P.numLightProbes=I,n.version=tg++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){let T=c[m];if(T.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),u++}else if(T.isSpotLight){let w=n.spot[f];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),f++}else if(T.isRectAreaLight){let w=n.rectArea[p];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(g),o.identity(),s.copy(T.matrixWorld),s.premultiply(g),o.extractRotation(s),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),p++}else if(T.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(g),d++}else if(T.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function gh(i){let e=new ig(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function rg(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new gh(i),e.set(r,[a])):s>=o.length?(a=new gh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,og=`uniform sampler2D shadow_pass;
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
}`;function ag(i,e,t){let n=new Si,r=new Oe,s=new Oe,o=new it,a=new Do({depthPacking:Hu}),l=new $o,c={},h=t.maxTextureSize,u={[ni]:Nt,[Nt]:ni,[ft]:ft},d=new at({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:sg,fragmentShader:og}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new mt;p.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new et(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ls;let m=this.type;this.render=function(y,I,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;let E=i.getRenderTarget(),_=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ci),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let $=m!==Gn&&this.type===Gn,L=m===Gn&&this.type!==Gn;for(let z=0,C=y.length;z<C;z++){let Y=y[z],B=Y.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let Q=B.getFrameExtents();if(r.multiply(Q),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Q.x),r.x=s.x*Q.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Q.y),r.y=s.y*Q.y,B.mapSize.y=s.y)),B.map===null||$===!0||L===!0){let q=this.type!==Gn?{minFilter:en,magFilter:en}:{};B.map!==null&&B.map.dispose(),B.map=new Lt(r.x,r.y,q),B.map.texture.name=Y.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let G=B.getViewportCount();for(let q=0;q<G;q++){let ee=B.getViewport(q);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),N.viewport(o),B.updateMatrices(Y,q),n=B.getFrustum(),w(I,P,B.camera,Y,this.type)}B.isPointLightShadow!==!0&&this.type===Gn&&M(B,P),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(E,_,U)};function M(y,I){let P=e.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Lt(r.x,r.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(I,null,P,d,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(I,null,P,f,x,null)}function T(y,I,P,E){let _=null,U=P.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)_=U;else if(_=P.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let N=_.uuid,$=I.uuid,L=c[N];L===void 0&&(L={},c[N]=L);let z=L[$];z===void 0&&(z=_.clone(),L[$]=z,I.addEventListener("dispose",F)),_=z}if(_.visible=I.visible,_.wireframe=I.wireframe,E===Gn?_.side=I.shadowSide!==null?I.shadowSide:I.side:_.side=I.shadowSide!==null?I.shadowSide:u[I.side],_.alphaMap=I.alphaMap,_.alphaTest=I.alphaTest,_.map=I.map,_.clipShadows=I.clipShadows,_.clippingPlanes=I.clippingPlanes,_.clipIntersection=I.clipIntersection,_.displacementMap=I.displacementMap,_.displacementScale=I.displacementScale,_.displacementBias=I.displacementBias,_.wireframeLinewidth=I.wireframeLinewidth,_.linewidth=I.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let N=i.properties.get(_);N.light=P}return _}function w(y,I,P,E,_){if(y.visible===!1)return;if(y.layers.test(I.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&_===Gn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,y.matrixWorld);let $=e.update(y),L=y.material;if(Array.isArray(L)){let z=$.groups;for(let C=0,Y=z.length;C<Y;C++){let B=z[C],Q=L[B.materialIndex];if(Q&&Q.visible){let G=T(y,Q,E,_);y.onBeforeShadow(i,y,I,P,$,G,B),i.renderBufferDirect(P,null,$,G,y,B),y.onAfterShadow(i,y,I,P,$,G,B)}}}else if(L.visible){let z=T(y,L,E,_);y.onBeforeShadow(i,y,I,P,$,z,null),i.renderBufferDirect(P,null,$,z,y,null),y.onAfterShadow(i,y,I,P,$,z,null)}}let N=y.children;for(let $=0,L=N.length;$<L;$++)w(N[$],I,P,E,_)}function F(y){y.target.removeEventListener("dispose",F);for(let P in c){let E=c[P],_=y.target.uuid;_ in E&&(E[_].dispose(),delete E[_])}}}var lg={[Yo]:Gr,[Qo]:Ko,[jo]:Zo,[qi]:Jo,[Gr]:Yo,[Ko]:Qo,[Zo]:jo,[Jo]:qi};function cg(i,e){function t(){let v=!1,S=new it,H=null,k=new it(0,0,0,0);return{setMask:function(te){H!==te&&!v&&(i.colorMask(te,te,te,te),H=te)},setLocked:function(te){v=te},setClear:function(te,J,fe,pe,ze){ze===!0&&(te*=pe,J*=pe,fe*=pe),S.set(te,J,fe,pe),k.equals(S)===!1&&(i.clearColor(te,J,fe,pe),k.copy(S))},reset:function(){v=!1,H=null,k.set(-1,0,0,0)}}}function n(){let v=!1,S=!1,H=null,k=null,te=null;return{setReversed:function(J){if(S!==J){let fe=e.get("EXT_clip_control");J?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),S=J;let pe=te;te=null,this.setClear(pe)}},getReversed:function(){return S},setTest:function(J){J?j(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(J){H!==J&&!v&&(i.depthMask(J),H=J)},setFunc:function(J){if(S&&(J=lg[J]),k!==J){switch(J){case Yo:i.depthFunc(i.NEVER);break;case Gr:i.depthFunc(i.ALWAYS);break;case Qo:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Jo:i.depthFunc(i.GEQUAL);break;case Ko:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}k=J}},setLocked:function(J){v=J},setClear:function(J){te!==J&&(S&&(J=1-J),i.clearDepth(J),te=J)},reset:function(){v=!1,H=null,k=null,te=null,S=!1}}}function r(){let v=!1,S=null,H=null,k=null,te=null,J=null,fe=null,pe=null,ze=null;return{setTest:function(Le){v||(Le?j(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Le){S!==Le&&!v&&(i.stencilMask(Le),S=Le)},setFunc:function(Le,nt,pt){(H!==Le||k!==nt||te!==pt)&&(i.stencilFunc(Le,nt,pt),H=Le,k=nt,te=pt)},setOp:function(Le,nt,pt){(J!==Le||fe!==nt||pe!==pt)&&(i.stencilOp(Le,nt,pt),J=Le,fe=nt,pe=pt)},setLocked:function(Le){v=Le},setClear:function(Le){ze!==Le&&(i.clearStencil(Le),ze=Le)},reset:function(){v=!1,S=null,H=null,k=null,te=null,J=null,fe=null,pe=null,ze=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,T=null,w=null,F=null,y=null,I=new Ge(0,0,0),P=0,E=!1,_=null,U=null,N=null,$=null,L=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,Y=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),C=Y>=1):B.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),C=Y>=2);let Q=null,G={},q=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),ie=new it().fromArray(q),W=new it().fromArray(ee);function re(v,S,H,k){let te=new Uint8Array(4),J=i.createTexture();i.bindTexture(v,J),i.texParameteri(v,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(v,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<H;fe++)v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY?i.texImage3D(S,0,i.RGBA,1,1,k,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(S+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return J}let ae={};ae[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(qi),Ue(!1),ye($l),j(i.CULL_FACE),O(ci);function j(v){h[v]!==!0&&(i.enable(v),h[v]=!0)}function ue(v){h[v]!==!1&&(i.disable(v),h[v]=!1)}function we(v,S){return u[v]!==S?(i.bindFramebuffer(v,S),u[v]=S,v===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=S),v===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=S),!0):!1}function Ee(v,S){let H=f,k=!1;if(v){H=d.get(S),H===void 0&&(H=[],d.set(S,H));let te=v.textures;if(H.length!==te.length||H[0]!==i.COLOR_ATTACHMENT0){for(let J=0,fe=te.length;J<fe;J++)H[J]=i.COLOR_ATTACHMENT0+J;H.length=te.length,k=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,k=!0);k&&i.drawBuffers(H)}function Te(v){return p!==v?(i.useProgram(v),p=v,!0):!1}let de={[Ii]:i.FUNC_ADD,[ru]:i.FUNC_SUBTRACT,[su]:i.FUNC_REVERSE_SUBTRACT};de[ou]=i.MIN,de[au]=i.MAX;let _e={[lu]:i.ZERO,[cu]:i.ONE,[uu]:i.SRC_COLOR,[Mo]:i.SRC_ALPHA,[gu]:i.SRC_ALPHA_SATURATE,[pu]:i.DST_COLOR,[du]:i.DST_ALPHA,[hu]:i.ONE_MINUS_SRC_COLOR,[wo]:i.ONE_MINUS_SRC_ALPHA,[mu]:i.ONE_MINUS_DST_COLOR,[fu]:i.ONE_MINUS_DST_ALPHA,[xu]:i.CONSTANT_COLOR,[vu]:i.ONE_MINUS_CONSTANT_COLOR,[yu]:i.CONSTANT_ALPHA,[_u]:i.ONE_MINUS_CONSTANT_ALPHA};function O(v,S,H,k,te,J,fe,pe,ze,Le){if(v===ci){x===!0&&(ue(i.BLEND),x=!1);return}if(x===!1&&(j(i.BLEND),x=!0),v!==iu){if(v!==g||Le!==E){if((m!==Ii||w!==Ii)&&(i.blendEquation(i.FUNC_ADD),m=Ii,w=Ii),Le)switch(v){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFunc(i.ONE,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}else switch(v){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ll:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}M=null,T=null,F=null,y=null,I.set(0,0,0),P=0,g=v,E=Le}return}te=te||S,J=J||H,fe=fe||k,(S!==m||te!==w)&&(i.blendEquationSeparate(de[S],de[te]),m=S,w=te),(H!==M||k!==T||J!==F||fe!==y)&&(i.blendFuncSeparate(_e[H],_e[k],_e[J],_e[fe]),M=H,T=k,F=J,y=fe),(pe.equals(I)===!1||ze!==P)&&(i.blendColor(pe.r,pe.g,pe.b,ze),I.copy(pe),P=ze),g=v,E=!1}function Fe(v,S){v.side===ft?ue(i.CULL_FACE):j(i.CULL_FACE);let H=v.side===Nt;S&&(H=!H),Ue(H),v.blending===Xi&&v.transparent===!1?O(ci):O(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),o.setFunc(v.depthFunc),o.setTest(v.depthTest),o.setMask(v.depthWrite),s.setMask(v.colorWrite);let k=v.stencilWrite;a.setTest(k),k&&(a.setMask(v.stencilWriteMask),a.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),a.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass)),We(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(v){_!==v&&(v?i.frontFace(i.CW):i.frontFace(i.CCW),_=v)}function ye(v){v!==eu?(j(i.CULL_FACE),v!==U&&(v===$l?i.cullFace(i.BACK):v===tu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),U=v}function Me(v){v!==N&&(C&&i.lineWidth(v),N=v)}function We(v,S,H){v?(j(i.POLYGON_OFFSET_FILL),($!==S||L!==H)&&(i.polygonOffset(S,H),$=S,L=H)):ue(i.POLYGON_OFFSET_FILL)}function He(v){v?j(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function D(v){v===void 0&&(v=i.TEXTURE0+z-1),Q!==v&&(i.activeTexture(v),Q=v)}function A(v,S,H){H===void 0&&(Q===null?H=i.TEXTURE0+z-1:H=Q);let k=G[H];k===void 0&&(k={type:void 0,texture:void 0},G[H]=k),(k.type!==v||k.texture!==S)&&(Q!==H&&(i.activeTexture(H),Q=H),i.bindTexture(v,S||ae[v]),k.type=v,k.texture=S)}function ne(){let v=G[Q];v!==void 0&&v.type!==void 0&&(i.bindTexture(v.type,null),v.type=void 0,v.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function ce(){try{i.texSubImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function be(){try{i.texSubImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function ge(){try{i.compressedTexSubImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function xe(){try{i.compressedTexSubImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function De(){try{i.texStorage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function me(){try{i.texStorage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Ie(){try{i.texImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Pe(){try{i.texImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Ve(v){ie.equals(v)===!1&&(i.scissor(v.x,v.y,v.z,v.w),ie.copy(v))}function Ae(v){W.equals(v)===!1&&(i.viewport(v.x,v.y,v.z,v.w),W.copy(v))}function Ze(v,S){let H=c.get(S);H===void 0&&(H=new WeakMap,c.set(S,H));let k=H.get(v);k===void 0&&(k=i.getUniformBlockIndex(S,v.name),H.set(v,k))}function X(v,S){let k=c.get(S).get(v);l.get(S)!==k&&(i.uniformBlockBinding(S,k,v.__bindingPointIndex),l.set(S,k))}function b(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,G={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,T=null,w=null,F=null,y=null,I=new Ge(0,0,0),P=0,E=!1,_=null,U=null,N=null,$=null,L=null,ie.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:ue,bindFramebuffer:we,drawBuffers:Ee,useProgram:Te,setBlending:O,setMaterial:Fe,setFlipSided:Ue,setCullFace:ye,setLineWidth:Me,setPolygonOffset:We,setScissorTest:He,activeTexture:D,bindTexture:A,unbindTexture:ne,compressedTexImage2D:le,compressedTexImage3D:he,texImage2D:Ie,texImage3D:Pe,updateUBOMapping:Ze,uniformBlockBinding:X,texStorage2D:De,texStorage3D:me,texSubImage2D:ce,texSubImage3D:be,compressedTexSubImage2D:ge,compressedTexSubImage3D:xe,scissor:Ve,viewport:Ae,reset:b}}function ug(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,A){return f?new OffscreenCanvas(D,A):Rr("canvas")}function x(D,A,ne){let le=1,he=He(D);if((he.width>ne||he.height>ne)&&(le=ne/Math.max(he.width,he.height)),le<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ce=Math.floor(le*he.width),be=Math.floor(le*he.height);u===void 0&&(u=p(ce,be));let ge=A?p(ce,be):u;return ge.width=ce,ge.height=be,ge.getContext("2d").drawImage(D,0,0,ce,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ce+"x"+be+")."),ge}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(D,A,ne,le,he=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ce=A;if(A===i.RED&&(ne===i.FLOAT&&(ce=i.R32F),ne===i.HALF_FLOAT&&(ce=i.R16F),ne===i.UNSIGNED_BYTE&&(ce=i.R8)),A===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ce=i.R8UI),ne===i.UNSIGNED_SHORT&&(ce=i.R16UI),ne===i.UNSIGNED_INT&&(ce=i.R32UI),ne===i.BYTE&&(ce=i.R8I),ne===i.SHORT&&(ce=i.R16I),ne===i.INT&&(ce=i.R32I)),A===i.RG&&(ne===i.FLOAT&&(ce=i.RG32F),ne===i.HALF_FLOAT&&(ce=i.RG16F),ne===i.UNSIGNED_BYTE&&(ce=i.RG8)),A===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ce=i.RG8UI),ne===i.UNSIGNED_SHORT&&(ce=i.RG16UI),ne===i.UNSIGNED_INT&&(ce=i.RG32UI),ne===i.BYTE&&(ce=i.RG8I),ne===i.SHORT&&(ce=i.RG16I),ne===i.INT&&(ce=i.RG32I)),A===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),ne===i.UNSIGNED_INT&&(ce=i.RGB32UI),ne===i.BYTE&&(ce=i.RGB8I),ne===i.SHORT&&(ce=i.RGB16I),ne===i.INT&&(ce=i.RGB32I)),A===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),ne===i.UNSIGNED_INT&&(ce=i.RGBA32UI),ne===i.BYTE&&(ce=i.RGBA8I),ne===i.SHORT&&(ce=i.RGBA16I),ne===i.INT&&(ce=i.RGBA32I)),A===i.RGB&&ne===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),A===i.RGBA){let be=he?ds:st.getTransfer(le);ne===i.FLOAT&&(ce=i.RGBA32F),ne===i.HALF_FLOAT&&(ce=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(ce=be===ht?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function w(D,A){let ne;return D?A===null||A===zn||A===kr?ne=i.DEPTH24_STENCIL8:A===zt?ne=i.DEPTH32F_STENCIL8:A===zr&&(ne=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zn||A===kr?ne=i.DEPTH_COMPONENT24:A===zt?ne=i.DEPTH_COMPONENT32F:A===zr&&(ne=i.DEPTH_COMPONENT16),ne}function F(D,A){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==en&&D.minFilter!==gt?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function y(D){let A=D.target;A.removeEventListener("dispose",y),P(A),A.isVideoTexture&&h.delete(A)}function I(D){let A=D.target;A.removeEventListener("dispose",I),_(A)}function P(D){let A=n.get(D);if(A.__webglInit===void 0)return;let ne=D.source,le=d.get(ne);if(le){let he=le[A.__cacheKey];he.usedTimes--,he.usedTimes===0&&E(D),Object.keys(le).length===0&&d.delete(ne)}n.remove(D)}function E(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let ne=D.source,le=d.get(ne);delete le[A.__cacheKey],o.memory.textures--}function _(D){let A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(A.__webglFramebuffer[le]))for(let he=0;he<A.__webglFramebuffer[le].length;he++)i.deleteFramebuffer(A.__webglFramebuffer[le][he]);else i.deleteFramebuffer(A.__webglFramebuffer[le]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[le])}else{if(Array.isArray(A.__webglFramebuffer))for(let le=0;le<A.__webglFramebuffer.length;le++)i.deleteFramebuffer(A.__webglFramebuffer[le]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let le=0;le<A.__webglColorRenderbuffer.length;le++)A.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[le]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ne=D.textures;for(let le=0,he=ne.length;le<he;le++){let ce=n.get(ne[le]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove(ne[le])}n.remove(D)}let U=0;function N(){U=0}function $(){let D=U;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),U+=1,D}function L(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function z(D,A){let ne=n.get(D);if(D.isVideoTexture&&Me(D),D.isRenderTargetTexture===!1&&D.version>0&&ne.__version!==D.version){let le=D.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(ne,D,A);return}}t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+A)}function C(D,A){let ne=n.get(D);if(D.version>0&&ne.__version!==D.version){W(ne,D,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+A)}function Y(D,A){let ne=n.get(D);if(D.version>0&&ne.__version!==D.version){W(ne,D,A);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+A)}function B(D,A){let ne=n.get(D);if(D.version>0&&ne.__version!==D.version){re(ne,D,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+A)}let Q={[un]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[To]:i.MIRRORED_REPEAT},G={[en]:i.NEAREST,[Pu]:i.NEAREST_MIPMAP_NEAREST,[Gs]:i.NEAREST_MIPMAP_LINEAR,[gt]:i.LINEAR,[na]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},q={[Du]:i.NEVER,[Nu]:i.ALWAYS,[$u]:i.LESS,[Yl]:i.LEQUAL,[Cu]:i.EQUAL,[Gu]:i.GEQUAL,[Lu]:i.GREATER,[Ou]:i.NOTEQUAL};function ee(D,A){if(A.type===zt&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===gt||A.magFilter===na||A.magFilter===Gs||A.magFilter===Un||A.minFilter===gt||A.minFilter===na||A.minFilter===Gs||A.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Q[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Q[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Q[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,G[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,G[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,q[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===en||A.minFilter!==Gs&&A.minFilter!==Un||A.type===zt&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ie(D,A){let ne=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",y));let le=A.source,he=d.get(le);he===void 0&&(he={},d.set(le,he));let ce=L(A);if(ce!==D.__cacheKey){he[ce]===void 0&&(he[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),he[ce].usedTimes++;let be=he[D.__cacheKey];be!==void 0&&(he[D.__cacheKey].usedTimes--,be.usedTimes===0&&E(A)),D.__cacheKey=ce,D.__webglTexture=he[ce].texture}return ne}function W(D,A,ne){let le=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(le=i.TEXTURE_3D);let he=ie(D,A),ce=A.source;t.bindTexture(le,D.__webglTexture,i.TEXTURE0+ne);let be=n.get(ce);if(ce.version!==be.__version||he===!0){t.activeTexture(i.TEXTURE0+ne);let ge=st.getPrimaries(st.workingColorSpace),xe=A.colorSpace===Hn?null:st.getPrimaries(A.colorSpace),De=A.colorSpace===Hn||ge===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let me=x(A.image,!1,r.maxTextureSize);me=We(A,me);let Ie=s.convert(A.format,A.colorSpace),Pe=s.convert(A.type),Ve=T(A.internalFormat,Ie,Pe,A.colorSpace,A.isVideoTexture);ee(le,A);let Ae,Ze=A.mipmaps,X=A.isVideoTexture!==!0,b=be.__version===void 0||he===!0,v=ce.dataReady,S=F(A,me);if(A.isDepthTexture)Ve=w(A.format===Vr,A.type),b&&(X?t.texStorage2D(i.TEXTURE_2D,1,Ve,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Ve,me.width,me.height,0,Ie,Pe,null));else if(A.isDataTexture)if(Ze.length>0){X&&b&&t.texStorage2D(i.TEXTURE_2D,S,Ve,Ze[0].width,Ze[0].height);for(let H=0,k=Ze.length;H<k;H++)Ae=Ze[H],X?v&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,Ae.width,Ae.height,Ie,Pe,Ae.data):t.texImage2D(i.TEXTURE_2D,H,Ve,Ae.width,Ae.height,0,Ie,Pe,Ae.data);A.generateMipmaps=!1}else X?(b&&t.texStorage2D(i.TEXTURE_2D,S,Ve,me.width,me.height),v&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me.width,me.height,Ie,Pe,me.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,me.width,me.height,0,Ie,Pe,me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){X&&b&&t.texStorage3D(i.TEXTURE_2D_ARRAY,S,Ve,Ze[0].width,Ze[0].height,me.depth);for(let H=0,k=Ze.length;H<k;H++)if(Ae=Ze[H],A.format!==_n)if(Ie!==null)if(X){if(v)if(A.layerUpdates.size>0){let te=tc(Ae.width,Ae.height,A.format,A.type);for(let J of A.layerUpdates){let fe=Ae.data.subarray(J*te/Ae.data.BYTES_PER_ELEMENT,(J+1)*te/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,J,Ae.width,Ae.height,1,Ie,fe)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,Ae.width,Ae.height,me.depth,Ie,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,H,Ve,Ae.width,Ae.height,me.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?v&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,Ae.width,Ae.height,me.depth,Ie,Pe,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,H,Ve,Ae.width,Ae.height,me.depth,0,Ie,Pe,Ae.data)}else{X&&b&&t.texStorage2D(i.TEXTURE_2D,S,Ve,Ze[0].width,Ze[0].height);for(let H=0,k=Ze.length;H<k;H++)Ae=Ze[H],A.format!==_n?Ie!==null?X?v&&t.compressedTexSubImage2D(i.TEXTURE_2D,H,0,0,Ae.width,Ae.height,Ie,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,H,Ve,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?v&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,Ae.width,Ae.height,Ie,Pe,Ae.data):t.texImage2D(i.TEXTURE_2D,H,Ve,Ae.width,Ae.height,0,Ie,Pe,Ae.data)}else if(A.isDataArrayTexture)if(X){if(b&&t.texStorage3D(i.TEXTURE_2D_ARRAY,S,Ve,me.width,me.height,me.depth),v)if(A.layerUpdates.size>0){let H=tc(me.width,me.height,A.format,A.type);for(let k of A.layerUpdates){let te=me.data.subarray(k*H/me.data.BYTES_PER_ELEMENT,(k+1)*H/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,k,me.width,me.height,1,Ie,Pe,te)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ie,Pe,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,me.width,me.height,me.depth,0,Ie,Pe,me.data);else if(A.isData3DTexture)X?(b&&t.texStorage3D(i.TEXTURE_3D,S,Ve,me.width,me.height,me.depth),v&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ie,Pe,me.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,me.width,me.height,me.depth,0,Ie,Pe,me.data);else if(A.isFramebufferTexture){if(b)if(X)t.texStorage2D(i.TEXTURE_2D,S,Ve,me.width,me.height);else{let H=me.width,k=me.height;for(let te=0;te<S;te++)t.texImage2D(i.TEXTURE_2D,te,Ve,H,k,0,Ie,Pe,null),H>>=1,k>>=1}}else if(Ze.length>0){if(X&&b){let H=He(Ze[0]);t.texStorage2D(i.TEXTURE_2D,S,Ve,H.width,H.height)}for(let H=0,k=Ze.length;H<k;H++)Ae=Ze[H],X?v&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,Ie,Pe,Ae):t.texImage2D(i.TEXTURE_2D,H,Ve,Ie,Pe,Ae);A.generateMipmaps=!1}else if(X){if(b){let H=He(me);t.texStorage2D(i.TEXTURE_2D,S,Ve,H.width,H.height)}v&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Pe,me)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Ie,Pe,me);g(A)&&m(le),be.__version=ce.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function re(D,A,ne){if(A.image.length!==6)return;let le=ie(D,A),he=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ne);let ce=n.get(he);if(he.version!==ce.__version||le===!0){t.activeTexture(i.TEXTURE0+ne);let be=st.getPrimaries(st.workingColorSpace),ge=A.colorSpace===Hn?null:st.getPrimaries(A.colorSpace),xe=A.colorSpace===Hn||be===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let De=A.isCompressedTexture||A.image[0].isCompressedTexture,me=A.image[0]&&A.image[0].isDataTexture,Ie=[];for(let k=0;k<6;k++)!De&&!me?Ie[k]=x(A.image[k],!0,r.maxCubemapSize):Ie[k]=me?A.image[k].image:A.image[k],Ie[k]=We(A,Ie[k]);let Pe=Ie[0],Ve=s.convert(A.format,A.colorSpace),Ae=s.convert(A.type),Ze=T(A.internalFormat,Ve,Ae,A.colorSpace),X=A.isVideoTexture!==!0,b=ce.__version===void 0||le===!0,v=he.dataReady,S=F(A,Pe);ee(i.TEXTURE_CUBE_MAP,A);let H;if(De){X&&b&&t.texStorage2D(i.TEXTURE_CUBE_MAP,S,Ze,Pe.width,Pe.height);for(let k=0;k<6;k++){H=Ie[k].mipmaps;for(let te=0;te<H.length;te++){let J=H[te];A.format!==_n?Ve!==null?X?v&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,te,0,0,J.width,J.height,Ve,J.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,te,Ze,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?v&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,te,0,0,J.width,J.height,Ve,Ae,J.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,te,Ze,J.width,J.height,0,Ve,Ae,J.data)}}}else{if(H=A.mipmaps,X&&b){H.length>0&&S++;let k=He(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,S,Ze,k.width,k.height)}for(let k=0;k<6;k++)if(me){X?v&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Ie[k].width,Ie[k].height,Ve,Ae,Ie[k].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Ze,Ie[k].width,Ie[k].height,0,Ve,Ae,Ie[k].data);for(let te=0;te<H.length;te++){let fe=H[te].image[k].image;X?v&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,te+1,0,0,fe.width,fe.height,Ve,Ae,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,te+1,Ze,fe.width,fe.height,0,Ve,Ae,fe.data)}}else{X?v&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Ve,Ae,Ie[k]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Ze,Ve,Ae,Ie[k]);for(let te=0;te<H.length;te++){let J=H[te];X?v&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,te+1,0,0,Ve,Ae,J.image[k]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,te+1,Ze,Ve,Ae,J.image[k])}}}g(A)&&m(i.TEXTURE_CUBE_MAP),ce.__version=he.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function ae(D,A,ne,le,he,ce){let be=s.convert(ne.format,ne.colorSpace),ge=s.convert(ne.type),xe=T(ne.internalFormat,be,ge,ne.colorSpace),De=n.get(A),me=n.get(ne);if(me.__renderTarget=A,!De.__hasExternalTextures){let Ie=Math.max(1,A.width>>ce),Pe=Math.max(1,A.height>>ce);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,ce,xe,Ie,Pe,A.depth,0,be,ge,null):t.texImage2D(he,ce,xe,Ie,Pe,0,be,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ye(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,he,me.__webglTexture,0,Ue(A)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,he,me.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(D,A,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let le=A.depthTexture,he=le&&le.isDepthTexture?le.type:null,ce=w(A.stencilBuffer,he),be=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=Ue(A);ye(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,ce,A.width,A.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,ce,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ce,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,D)}else{let le=A.textures;for(let he=0;he<le.length;he++){let ce=le[he],be=s.convert(ce.format,ce.colorSpace),ge=s.convert(ce.type),xe=T(ce.internalFormat,be,ge,ce.colorSpace),De=Ue(A);ne&&ye(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,xe,A.width,A.height):ye(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,xe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,xe,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(A.depthTexture);le.__renderTarget=A,(!le.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),z(A.depthTexture,0);let he=le.__webglTexture,ce=Ue(A);if(A.depthTexture.format===Sr)ye(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(A.depthTexture.format===Vr)ye(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function we(D){let A=n.get(D),ne=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let le=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),le){let he=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,le.removeEventListener("dispose",he)};le.addEventListener("dispose",he),A.__depthDisposeCallback=he}A.__boundDepthTexture=le}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");ue(A.__webglFramebuffer,D)}else if(ne){A.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[le]),A.__webglDepthbuffer[le]===void 0)A.__webglDepthbuffer[le]=i.createRenderbuffer(),j(A.__webglDepthbuffer[le],D,!1);else{let he=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=A.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ce)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),j(A.__webglDepthbuffer,D,!1);else{let le=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(D,A,ne){let le=n.get(D);A!==void 0&&ae(le.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&we(D)}function Te(D){let A=D.texture,ne=n.get(D),le=n.get(A);D.addEventListener("dispose",I);let he=D.textures,ce=D.isWebGLCubeRenderTarget===!0,be=he.length>1;if(be||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=A.version,o.memory.textures++),ce){ne.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer[ge]=[];for(let xe=0;xe<A.mipmaps.length;xe++)ne.__webglFramebuffer[ge][xe]=i.createFramebuffer()}else ne.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ge=0;ge<A.mipmaps.length;ge++)ne.__webglFramebuffer[ge]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(be)for(let ge=0,xe=he.length;ge<xe;ge++){let De=n.get(he[ge]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ye(D)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ge=0;ge<he.length;ge++){let xe=he[ge];ne.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[ge]);let De=s.convert(xe.format,xe.colorSpace),me=s.convert(xe.type),Ie=T(xe.internalFormat,De,me,xe.colorSpace,D.isXRRenderTarget===!0),Pe=Ue(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Ie,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),j(ne.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),ee(i.TEXTURE_CUBE_MAP,A);for(let ge=0;ge<6;ge++)if(A.mipmaps&&A.mipmaps.length>0)for(let xe=0;xe<A.mipmaps.length;xe++)ae(ne.__webglFramebuffer[ge][xe],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,xe);else ae(ne.__webglFramebuffer[ge],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(A)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ge=0,xe=he.length;ge<xe;ge++){let De=he[ge],me=n.get(De);t.bindTexture(i.TEXTURE_2D,me.__webglTexture),ee(i.TEXTURE_2D,De),ae(ne.__webglFramebuffer,D,De,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,0),g(De)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ge=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,le.__webglTexture),ee(ge,A),A.mipmaps&&A.mipmaps.length>0)for(let xe=0;xe<A.mipmaps.length;xe++)ae(ne.__webglFramebuffer[xe],D,A,i.COLOR_ATTACHMENT0,ge,xe);else ae(ne.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,ge,0);g(A)&&m(ge),t.unbindTexture()}D.depthBuffer&&we(D)}function de(D){let A=D.textures;for(let ne=0,le=A.length;ne<le;ne++){let he=A[ne];if(g(he)){let ce=M(D),be=n.get(he).__webglTexture;t.bindTexture(ce,be),m(ce),t.unbindTexture()}}}let _e=[],O=[];function Fe(D){if(D.samples>0){if(ye(D)===!1){let A=D.textures,ne=D.width,le=D.height,he=i.COLOR_BUFFER_BIT,ce=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(D),ge=A.length>1;if(ge)for(let xe=0;xe<A.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let xe=0;xe<A.length;xe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let De=n.get(A[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,De,0)}i.blitFramebuffer(0,0,ne,le,0,0,ne,le,he,i.NEAREST),l===!0&&(_e.length=0,O.length=0,_e.push(i.COLOR_ATTACHMENT0+xe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(_e.push(ce),O.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let xe=0;xe<A.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let De=n.get(A[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ue(D){return Math.min(r.maxSamples,D.samples)}function ye(D){let A=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Me(D){let A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function We(D,A){let ne=D.colorSpace,le=D.format,he=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ne!==ii&&ne!==Hn&&(st.getTransfer(ne)===ht?(le!==_n||he!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),A}function He(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=C,this.setTexture3D=Y,this.setTextureCube=B,this.rebindTextures=Ee,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ye}function hg(i,e){function t(n,r=Hn){let s,o=st.getTransfer(r);if(n===yn)return i.UNSIGNED_BYTE;if(n===ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nl)return i.BYTE;if(n===zl)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===ia)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===zt)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===Vl)return i.ALPHA;if(n===Bl)return i.RGB;if(n===_n)return i.RGBA;if(n===Xl)return i.LUMINANCE;if(n===ql)return i.LUMINANCE_ALPHA;if(n===Sr)return i.DEPTH_COMPONENT;if(n===Vr)return i.DEPTH_STENCIL;if(n===Fi)return i.RED;if(n===oa)return i.RED_INTEGER;if(n===Ns)return i.RG;if(n===aa)return i.RG_INTEGER;if(n===la)return i.RGBA_INTEGER;if(n===zs||n===ks||n===Vs||n===Bs)if(o===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===zs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===zs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ks)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ca||n===ua||n===ha||n===da)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ca)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ua)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ha)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===da)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fa||n===pa||n===ma)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===fa||n===pa)return o===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ma)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ga||n===xa||n===va||n===ya||n===_a||n===ba||n===Ma||n===wa||n===Ta||n===Ea||n===Ia||n===Aa||n===Sa||n===Ra)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ga)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xa)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===va)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ya)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_a)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ba)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ma)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wa)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ta)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ea)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sa)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ra)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xs||n===Pa||n===Ua)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Xs)return o===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ua)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===Ha||n===Fa||n===Da)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Xs)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ha)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Da)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fg=`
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

}`,pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Wt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new at({vertexShader:dg,fragmentShader:fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Pt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mc=class extends ri{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=new pc,g=t.getContextAttributes(),m=null,M=null,T=[],w=[],F=new Oe,y=null,I=new Tt;I.viewport=new it;let P=new Tt;P.viewport=new it;let E=[I,P],_=new Wo,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let re=T[W];return re===void 0&&(re=new Fr,T[W]=re),re.getTargetRaySpace()},this.getControllerGrip=function(W){let re=T[W];return re===void 0&&(re=new Fr,T[W]=re),re.getGripSpace()},this.getHand=function(W){let re=T[W];return re===void 0&&(re=new Fr,T[W]=re),re.getHandSpace()};function $(W){let re=w.indexOf(W.inputSource);if(re===-1)return;let ae=T[re];ae!==void 0&&(ae.update(W.inputSource,W.frame,c||o),ae.dispatchEvent({type:W.type,data:W.inputSource}))}function L(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",z);for(let W=0;W<T.length;W++){let re=w[W];re!==null&&(w[W]=null,T[W].disconnect(re))}U=null,N=null,x.reset(),e.setRenderTarget(m),f=null,d=null,u=null,r=null,M=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",L),r.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(F),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,j=null,ue=null;g.depth&&(ue=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=g.stencil?Vr:Sr,j=g.stencil?kr:zn);let we={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(we),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Lt(d.textureWidth,d.textureHeight,{format:_n,type:yn,depthTexture:new Qi(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Lt(f.framebufferWidth,f.framebufferHeight,{format:_n,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(W){for(let re=0;re<W.removed.length;re++){let ae=W.removed[re],j=w.indexOf(ae);j>=0&&(w[j]=null,T[j].disconnect(ae))}for(let re=0;re<W.added.length;re++){let ae=W.added[re],j=w.indexOf(ae);if(j===-1){for(let we=0;we<T.length;we++)if(we>=w.length){w.push(ae),j=we;break}else if(w[we]===null){w[we]=ae,j=we;break}if(j===-1)break}let ue=T[j];ue&&ue.connect(ae)}}let C=new V,Y=new V;function B(W,re,ae){C.setFromMatrixPosition(re.matrixWorld),Y.setFromMatrixPosition(ae.matrixWorld);let j=C.distanceTo(Y),ue=re.projectionMatrix.elements,we=ae.projectionMatrix.elements,Ee=ue[14]/(ue[10]-1),Te=ue[14]/(ue[10]+1),de=(ue[9]+1)/ue[5],_e=(ue[9]-1)/ue[5],O=(ue[8]-1)/ue[0],Fe=(we[8]+1)/we[0],Ue=Ee*O,ye=Ee*Fe,Me=j/(-O+Fe),We=Me*-O;if(re.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(We),W.translateZ(Me),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ue[10]===-1)W.projectionMatrix.copy(re.projectionMatrix),W.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let He=Ee+Me,D=Te+Me,A=Ue-We,ne=ye+(j-We),le=de*Te/D*He,he=_e*Te/D*He;W.projectionMatrix.makePerspective(A,ne,le,he,He,D),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Q(W,re){re===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(re.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let re=W.near,ae=W.far;x.texture!==null&&(x.depthNear>0&&(re=x.depthNear),x.depthFar>0&&(ae=x.depthFar)),_.near=P.near=I.near=re,_.far=P.far=I.far=ae,(U!==_.near||N!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),U=_.near,N=_.far),I.layers.mask=W.layers.mask|2,P.layers.mask=W.layers.mask|4,_.layers.mask=I.layers.mask|P.layers.mask;let j=W.parent,ue=_.cameras;Q(_,j);for(let we=0;we<ue.length;we++)Q(ue[we],j);ue.length===2?B(_,I,P):_.projectionMatrix.copy(I.projectionMatrix),G(W,_,j)};function G(W,re,ae){ae===null?W.matrix.copy(re.matrixWorld):(W.matrix.copy(ae.matrixWorld),W.matrix.invert(),W.matrix.multiply(re.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(re.projectionMatrix),W.projectionMatrixInverse.copy(re.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ao*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let q=null;function ee(W,re){if(h=re.getViewerPose(c||o),p=re,h!==null){let ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let j=!1;ae.length!==_.cameras.length&&(_.cameras.length=0,j=!0);for(let Ee=0;Ee<ae.length;Ee++){let Te=ae[Ee],de=null;if(f!==null)de=f.getViewport(Te);else{let O=u.getViewSubImage(d,Te);de=O.viewport,Ee===0&&(e.setRenderTargetTextures(M,O.colorTexture,O.depthStencilTexture),e.setRenderTarget(M))}let _e=E[Ee];_e===void 0&&(_e=new Tt,_e.layers.enable(Ee),_e.viewport=new it,E[Ee]=_e),_e.matrix.fromArray(Te.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Te.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(de.x,de.y,de.width,de.height),Ee===0&&(_.matrix.copy(_e.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),j===!0&&_.cameras.push(_e)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let Ee=u.getDepthInformation(ae[0]);Ee&&Ee.isValid&&Ee.texture&&x.init(e,Ee,r.renderState)}}for(let ae=0;ae<T.length;ae++){let j=w[ae],ue=T[ae];j!==null&&ue!==void 0&&ue.update(j,re,c||o)}q&&q(W,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),p=null}let ie=new xh;ie.setAnimationLoop(ee),this.setAnimationLoop=function(W){q=W},this.dispose=function(){}}},ir=new tn,pg=new je;function mg(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Jl(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,M,T,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,w)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,M,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Nt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Nt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),T=M.envMap,w=M.envMapRotation;T&&(g.envMap.value=T,ir.copy(w),ir.x*=-1,ir.y*=-1,ir.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),g.envMapRotation.value.setFromMatrix4(pg.makeRotationFromEuler(ir)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=T*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function gg(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,T){let w=T.program;n.uniformBlockBinding(M,w)}function c(M,T){let w=r[M.id];w===void 0&&(p(M),w=h(M),r[M.id]=w,M.addEventListener("dispose",g));let F=T.program;n.updateUBOMapping(M,F);let y=e.render.frame;s[M.id]!==y&&(d(M),s[M.id]=y)}function h(M){let T=u();M.__bindingPointIndex=T;let w=i.createBuffer(),F=M.__size,y=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,F,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,w),w}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let T=r[M.id],w=M.uniforms,F=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,I=w.length;y<I;y++){let P=Array.isArray(w[y])?w[y]:[w[y]];for(let E=0,_=P.length;E<_;E++){let U=P[E];if(f(U,y,E,F)===!0){let N=U.__offset,$=Array.isArray(U.value)?U.value:[U.value],L=0;for(let z=0;z<$.length;z++){let C=$[z],Y=x(C);typeof C=="number"||typeof C=="boolean"?(U.__data[0]=C,i.bufferSubData(i.UNIFORM_BUFFER,N+L,U.__data)):C.isMatrix3?(U.__data[0]=C.elements[0],U.__data[1]=C.elements[1],U.__data[2]=C.elements[2],U.__data[3]=0,U.__data[4]=C.elements[3],U.__data[5]=C.elements[4],U.__data[6]=C.elements[5],U.__data[7]=0,U.__data[8]=C.elements[6],U.__data[9]=C.elements[7],U.__data[10]=C.elements[8],U.__data[11]=0):(C.toArray(U.__data,L),L+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,T,w,F){let y=M.value,I=T+"_"+w;if(F[I]===void 0)return typeof y=="number"||typeof y=="boolean"?F[I]=y:F[I]=y.clone(),!0;{let P=F[I];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return F[I]=y,!0}else if(P.equals(y)===!1)return P.copy(y),!0}return!1}function p(M){let T=M.uniforms,w=0,F=16;for(let I=0,P=T.length;I<P;I++){let E=Array.isArray(T[I])?T[I]:[T[I]];for(let _=0,U=E.length;_<U;_++){let N=E[_],$=Array.isArray(N.value)?N.value:[N.value];for(let L=0,z=$.length;L<z;L++){let C=$[L],Y=x(C),B=w%F,Q=B%Y.boundary,G=B+Q;w+=Q,G!==0&&F-G<Y.storage&&(w+=F-G),N.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=w,w+=Y.storage}}}let y=w%F;return y>0&&(w+=F-y),M.__size=w,M.__cache={},this}function x(M){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),T}function g(M){let T=M.target;T.removeEventListener("dispose",g);let w=o.indexOf(T.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function m(){for(let M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Na=class{constructor(e={}){let{canvas:t=zu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,M=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,F=!1;this._outputColorSpace=Rt;let y=0,I=0,P=null,E=-1,_=null,U=new it,N=new it,$=null,L=new Ge(0),z=0,C=t.width,Y=t.height,B=1,Q=null,G=null,q=new it(0,0,C,Y),ee=new it(0,0,C,Y),ie=!1,W=new Si,re=!1,ae=!1,j=new je,ue=new je,we=new V,Ee=new it,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function _e(){return P===null?B:1}let O=n;function Fe(R,K){return t.getContext(R,K)}try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",k,!1),t.addEventListener("webglcontextrestored",te,!1),t.addEventListener("webglcontextcreationerror",J,!1),O===null){let K="webgl2";if(O=Fe(K,R),O===null)throw Fe(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ue,ye,Me,We,He,D,A,ne,le,he,ce,be,ge,xe,De,me,Ie,Pe,Ve,Ae,Ze,X,b,v;function S(){Ue=new Dm(O),Ue.init(),X=new hg(O,Ue),ye=new Am(O,Ue,e,X),Me=new cg(O,Ue),ye.reverseDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),We=new Lm(O),He=new j0,D=new ug(O,Ue,Me,He,ye,X,We),A=new Rm(w),ne=new Fm(w),le=new kd(O),b=new Em(O,le),he=new $m(O,le,We,b),ce=new Gm(O,he,le,We),Ve=new Om(O,ye,D),me=new Sm(He),be=new Q0(w,A,ne,Ue,ye,b,me),ge=new mg(w,He),xe=new K0,De=new rg(Ue),Pe=new Tm(w,A,ne,Me,ce,f,l),Ie=new ag(w,ce,ye),v=new gg(O,We,ye,Me),Ae=new Im(O,Ue,We),Ze=new Cm(O,Ue,We),We.programs=be.programs,w.capabilities=ye,w.extensions=Ue,w.properties=He,w.renderLists=xe,w.shadowMap=Ie,w.state=Me,w.info=We}S();let H=new mc(w,O);this.xr=H,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=Ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(C,Y,!1))},this.getSize=function(R){return R.set(C,Y)},this.setSize=function(R,K,se=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=R,Y=K,t.width=Math.floor(R*B),t.height=Math.floor(K*B),se===!0&&(t.style.width=R+"px",t.style.height=K+"px"),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(C*B,Y*B).floor()},this.setDrawingBufferSize=function(R,K,se){C=R,Y=K,B=se,t.width=Math.floor(R*se),t.height=Math.floor(K*se),this.setViewport(0,0,R,K)},this.getCurrentViewport=function(R){return R.copy(U)},this.getViewport=function(R){return R.copy(q)},this.setViewport=function(R,K,se,oe){R.isVector4?q.set(R.x,R.y,R.z,R.w):q.set(R,K,se,oe),Me.viewport(U.copy(q).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(ee)},this.setScissor=function(R,K,se,oe){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,K,se,oe),Me.scissor(N.copy(ee).multiplyScalar(B).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(R){Me.setScissorTest(ie=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){G=R},this.getClearColor=function(R){return R.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,se=!0){let oe=0;if(R){let Z=!1;if(P!==null){let ve=P.texture.format;Z=ve===la||ve===aa||ve===oa}if(Z){let ve=P.texture.type,Re=ve===yn||ve===zn||ve===zr||ve===kr||ve===ra||ve===sa,$e=Pe.getClearColor(),Ce=Pe.getClearAlpha(),Xe=$e.r,Be=$e.g,Ne=$e.b;Re?(p[0]=Xe,p[1]=Be,p[2]=Ne,p[3]=Ce,O.clearBufferuiv(O.COLOR,0,p)):(x[0]=Xe,x[1]=Be,x[2]=Ne,x[3]=Ce,O.clearBufferiv(O.COLOR,0,x))}else oe|=O.COLOR_BUFFER_BIT}K&&(oe|=O.DEPTH_BUFFER_BIT),se&&(oe|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",k,!1),t.removeEventListener("webglcontextrestored",te,!1),t.removeEventListener("webglcontextcreationerror",J,!1),Pe.dispose(),xe.dispose(),De.dispose(),He.dispose(),A.dispose(),ne.dispose(),ce.dispose(),b.dispose(),v.dispose(),be.dispose(),H.dispose(),H.removeEventListener("sessionstart",Wn),H.removeEventListener("sessionend",vt),Bt.stop()};function k(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function te(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let R=We.autoReset,K=Ie.enabled,se=Ie.autoUpdate,oe=Ie.needsUpdate,Z=Ie.type;S(),We.autoReset=R,Ie.enabled=K,Ie.autoUpdate=se,Ie.needsUpdate=oe,Ie.type=Z}function J(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function fe(R){let K=R.target;K.removeEventListener("dispose",fe),pe(K)}function pe(R){ze(R),He.remove(R)}function ze(R){let K=He.get(R).programs;K!==void 0&&(K.forEach(function(se){be.releaseProgram(se)}),R.isShaderMaterial&&be.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,se,oe,Z,ve){K===null&&(K=Te);let Re=Z.isMesh&&Z.matrixWorld.determinant()<0,$e=Jh(R,K,se,oe,Z);Me.setMaterial(oe,Re);let Ce=se.index,Xe=1;if(oe.wireframe===!0){if(Ce=he.getWireframeAttribute(se),Ce===void 0)return;Xe=2}let Be=se.drawRange,Ne=se.attributes.position,rt=Be.start*Xe,ct=(Be.start+Be.count)*Xe;ve!==null&&(rt=Math.max(rt,ve.start*Xe),ct=Math.min(ct,(ve.start+ve.count)*Xe)),Ce!==null?(rt=Math.max(rt,0),ct=Math.min(ct,Ce.count)):Ne!=null&&(rt=Math.max(rt,0),ct=Math.min(ct,Ne.count));let At=ct-rt;if(At<0||At===1/0)return;b.setup(Z,oe,$e,se,Ce);let wt,ot=Ae;if(Ce!==null&&(wt=le.get(Ce),ot=Ze,ot.setIndex(wt)),Z.isMesh)oe.wireframe===!0?(Me.setLineWidth(oe.wireframeLinewidth*_e()),ot.setMode(O.LINES)):ot.setMode(O.TRIANGLES);else if(Z.isLine){let ke=oe.linewidth;ke===void 0&&(ke=1),Me.setLineWidth(ke*_e()),Z.isLineSegments?ot.setMode(O.LINES):Z.isLineLoop?ot.setMode(O.LINE_LOOP):ot.setMode(O.LINE_STRIP)}else Z.isPoints?ot.setMode(O.POINTS):Z.isSprite&&ot.setMode(O.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))ot.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ke=Z._multiDrawStarts,Ot=Z._multiDrawCounts,ut=Z._multiDrawCount,In=Ce?le.get(Ce).bytesPerElement:1,fr=He.get(oe).currentProgram.getUniforms();for(let on=0;on<ut;on++)fr.setValue(O,"_gl_DrawID",on),ot.render(ke[on]/In,Ot[on])}else if(Z.isInstancedMesh)ot.renderInstances(rt,At,Z.count);else if(se.isInstancedBufferGeometry){let ke=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ot=Math.min(se.instanceCount,ke);ot.renderInstances(rt,At,Ot)}else ot.render(rt,At)};function Le(R,K,se){R.transparent===!0&&R.side===ft&&R.forceSinglePass===!1?(R.side=Nt,R.needsUpdate=!0,Qt(R,K,se),R.side=ni,R.needsUpdate=!0,Qt(R,K,se),R.side=ft):Qt(R,K,se)}this.compile=function(R,K,se=null){se===null&&(se=R),m=De.get(se),m.init(K),T.push(m),se.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),R!==se&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();let oe=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ve=Z.material;if(ve)if(Array.isArray(ve))for(let Re=0;Re<ve.length;Re++){let $e=ve[Re];Le($e,se,Z),oe.add($e)}else Le(ve,se,Z),oe.add(ve)}),m=T.pop(),oe},this.compileAsync=function(R,K,se=null){let oe=this.compile(R,K,se);return new Promise(Z=>{function ve(){if(oe.forEach(function(Re){He.get(Re).currentProgram.isReady()&&oe.delete(Re)}),oe.size===0){Z(R);return}setTimeout(ve,10)}Ue.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let nt=null;function pt(R){nt&&nt(R)}function Wn(){Bt.stop()}function vt(){Bt.start()}let Bt=new xh;Bt.setAnimationLoop(pt),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(R){nt=R,H.setAnimationLoop(R),R===null?Bt.stop():Bt.start()},H.addEventListener("sessionstart",Wn),H.addEventListener("sessionend",vt),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(K),K=H.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,K,P),m=De.get(R,T.length),m.init(K),T.push(m),ue.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W.setFromProjectionMatrix(ue),ae=this.localClippingEnabled,re=me.init(this.clippingPlanes,ae),g=xe.get(R,M.length),g.init(),M.push(g),H.enabled===!0&&H.isPresenting===!0){let ve=w.xr.getDepthSensingMesh();ve!==null&&Li(ve,K,-1/0,w.sortObjects)}Li(R,K,0,w.sortObjects),g.finish(),w.sortObjects===!0&&g.sort(Q,G),de=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,de&&Pe.addToRenderList(g,R),this.info.render.frame++,re===!0&&me.beginShadows();let se=m.state.shadowsArray;Ie.render(se,R,K),re===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=g.opaque,Z=g.transmissive;if(m.setupLights(),K.isArrayCamera){let ve=K.cameras;if(Z.length>0)for(let Re=0,$e=ve.length;Re<$e;Re++){let Ce=ve[Re];gi(oe,Z,R,Ce)}de&&Pe.render(R);for(let Re=0,$e=ve.length;Re<$e;Re++){let Ce=ve[Re];Oi(g,R,Ce,Ce.viewport)}}else Z.length>0&&gi(oe,Z,R,K),de&&Pe.render(R),Oi(g,R,K);P!==null&&I===0&&(D.updateMultisampleRenderTarget(P),D.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(w,R,K),b.resetDefaultState(),E=-1,_=null,T.pop(),T.length>0?(m=T[T.length-1],re===!0&&me.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Li(R,K,se,oe){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||W.intersectsSprite(R)){oe&&Ee.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ue);let Re=ce.update(R),$e=R.material;$e.visible&&g.push(R,Re,$e,se,Ee.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||W.intersectsObject(R))){let Re=ce.update(R),$e=R.material;if(oe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ee.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ee.copy(Re.boundingSphere.center)),Ee.applyMatrix4(R.matrixWorld).applyMatrix4(ue)),Array.isArray($e)){let Ce=Re.groups;for(let Xe=0,Be=Ce.length;Xe<Be;Xe++){let Ne=Ce[Xe],rt=$e[Ne.materialIndex];rt&&rt.visible&&g.push(R,Re,rt,se,Ee.z,Ne)}}else $e.visible&&g.push(R,Re,$e,se,Ee.z,null)}}let ve=R.children;for(let Re=0,$e=ve.length;Re<$e;Re++)Li(ve[Re],K,se,oe)}function Oi(R,K,se,oe){let Z=R.opaque,ve=R.transmissive,Re=R.transparent;m.setupLightsView(se),re===!0&&me.setGlobalState(w.clippingPlanes,se),oe&&Me.viewport(U.copy(oe)),Z.length>0&&En(Z,K,se),ve.length>0&&En(ve,K,se),Re.length>0&&En(Re,K,se),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function gi(R,K,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[oe.id]===void 0&&(m.state.transmissionRenderTarget[oe.id]=new Lt(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?rn:yn,minFilter:Un,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let ve=m.state.transmissionRenderTarget[oe.id],Re=oe.viewport||U;ve.setSize(Re.z*w.transmissionResolutionScale,Re.w*w.transmissionResolutionScale);let $e=w.getRenderTarget();w.setRenderTarget(ve),w.getClearColor(L),z=w.getClearAlpha(),z<1&&w.setClearColor(16777215,.5),w.clear(),de&&Pe.render(se);let Ce=w.toneMapping;w.toneMapping=ui;let Xe=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),m.setupLightsView(oe),re===!0&&me.setGlobalState(w.clippingPlanes,oe),En(R,se,oe),D.updateMultisampleRenderTarget(ve),D.updateRenderTargetMipmap(ve),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Ne=0,rt=K.length;Ne<rt;Ne++){let ct=K[Ne],At=ct.object,wt=ct.geometry,ot=ct.material,ke=ct.group;if(ot.side===ft&&At.layers.test(oe.layers)){let Ot=ot.side;ot.side=Nt,ot.needsUpdate=!0,xi(At,se,oe,wt,ot,ke),ot.side=Ot,ot.needsUpdate=!0,Be=!0}}Be===!0&&(D.updateMultisampleRenderTarget(ve),D.updateRenderTargetMipmap(ve))}w.setRenderTarget($e),w.setClearColor(L,z),Xe!==void 0&&(oe.viewport=Xe),w.toneMapping=Ce}function En(R,K,se){let oe=K.isScene===!0?K.overrideMaterial:null;for(let Z=0,ve=R.length;Z<ve;Z++){let Re=R[Z],$e=Re.object,Ce=Re.geometry,Xe=Re.group,Be=Re.material;Be.allowOverride===!0&&oe!==null&&(Be=oe),$e.layers.test(se.layers)&&xi($e,K,se,Ce,Be,Xe)}}function xi(R,K,se,oe,Z,ve){R.onBeforeRender(w,K,se,oe,Z,ve),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(w,K,se,oe,R,ve),Z.transparent===!0&&Z.side===ft&&Z.forceSinglePass===!1?(Z.side=Nt,Z.needsUpdate=!0,w.renderBufferDirect(se,K,oe,Z,R,ve),Z.side=ni,Z.needsUpdate=!0,w.renderBufferDirect(se,K,oe,Z,R,ve),Z.side=ft):w.renderBufferDirect(se,K,oe,Z,R,ve),R.onAfterRender(w,K,se,oe,Z,ve)}function Qt(R,K,se){K.isScene!==!0&&(K=Te);let oe=He.get(R),Z=m.state.lights,ve=m.state.shadowsArray,Re=Z.state.version,$e=be.getParameters(R,Z.state,ve,K,se),Ce=be.getProgramCacheKey($e),Xe=oe.programs;oe.environment=R.isMeshStandardMaterial?K.environment:null,oe.fog=K.fog,oe.envMap=(R.isMeshStandardMaterial?ne:A).get(R.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",fe),Xe=new Map,oe.programs=Xe);let Be=Xe.get(Ce);if(Be!==void 0){if(oe.currentProgram===Be&&oe.lightsStateVersion===Re)return ns(R,$e),Be}else $e.uniforms=be.getUniforms(R),R.onBeforeCompile($e,w),Be=be.acquireProgram($e,Ce),Xe.set(Ce,Be),oe.uniforms=$e.uniforms;let Ne=oe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ne.clippingPlanes=me.uniform),ns(R,$e),oe.needsLights=Zh(R),oe.lightsStateVersion=Re,oe.needsLights&&(Ne.ambientLightColor.value=Z.state.ambient,Ne.lightProbe.value=Z.state.probe,Ne.directionalLights.value=Z.state.directional,Ne.directionalLightShadows.value=Z.state.directionalShadow,Ne.spotLights.value=Z.state.spot,Ne.spotLightShadows.value=Z.state.spotShadow,Ne.rectAreaLights.value=Z.state.rectArea,Ne.ltc_1.value=Z.state.rectAreaLTC1,Ne.ltc_2.value=Z.state.rectAreaLTC2,Ne.pointLights.value=Z.state.point,Ne.pointLightShadows.value=Z.state.pointShadow,Ne.hemisphereLights.value=Z.state.hemi,Ne.directionalShadowMap.value=Z.state.directionalShadowMap,Ne.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ne.spotShadowMap.value=Z.state.spotShadowMap,Ne.spotLightMatrix.value=Z.state.spotLightMatrix,Ne.spotLightMap.value=Z.state.spotLightMap,Ne.pointShadowMap.value=Z.state.pointShadowMap,Ne.pointShadowMatrix.value=Z.state.pointShadowMatrix),oe.currentProgram=Be,oe.uniformsList=null,Be}function ts(R){if(R.uniformsList===null){let K=R.currentProgram.getUniforms();R.uniformsList=qr.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function ns(R,K){let se=He.get(R);se.outputColorSpace=K.outputColorSpace,se.batching=K.batching,se.batchingColor=K.batchingColor,se.instancing=K.instancing,se.instancingColor=K.instancingColor,se.instancingMorph=K.instancingMorph,se.skinning=K.skinning,se.morphTargets=K.morphTargets,se.morphNormals=K.morphNormals,se.morphColors=K.morphColors,se.morphTargetsCount=K.morphTargetsCount,se.numClippingPlanes=K.numClippingPlanes,se.numIntersection=K.numClipIntersection,se.vertexAlphas=K.vertexAlphas,se.vertexTangents=K.vertexTangents,se.toneMapping=K.toneMapping}function Jh(R,K,se,oe,Z){K.isScene!==!0&&(K=Te),D.resetTextureUnits();let ve=K.fog,Re=oe.isMeshStandardMaterial?K.environment:null,$e=P===null?w.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ii,Ce=(oe.isMeshStandardMaterial?ne:A).get(oe.envMap||Re),Xe=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Be=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ne=!!se.morphAttributes.position,rt=!!se.morphAttributes.normal,ct=!!se.morphAttributes.color,At=ui;oe.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(At=w.toneMapping);let wt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ot=wt!==void 0?wt.length:0,ke=He.get(oe),Ot=m.state.lights;if(re===!0&&(ae===!0||R!==_)){let jt=R===_&&oe.id===E;me.setState(oe,R,jt)}let ut=!1;oe.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Ot.state.version||ke.outputColorSpace!==$e||Z.isBatchedMesh&&ke.batching===!1||!Z.isBatchedMesh&&ke.batching===!0||Z.isBatchedMesh&&ke.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&ke.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&ke.instancing===!1||!Z.isInstancedMesh&&ke.instancing===!0||Z.isSkinnedMesh&&ke.skinning===!1||!Z.isSkinnedMesh&&ke.skinning===!0||Z.isInstancedMesh&&ke.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ke.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ke.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ke.instancingMorph===!1&&Z.morphTexture!==null||ke.envMap!==Ce||oe.fog===!0&&ke.fog!==ve||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==me.numPlanes||ke.numIntersection!==me.numIntersection)||ke.vertexAlphas!==Xe||ke.vertexTangents!==Be||ke.morphTargets!==Ne||ke.morphNormals!==rt||ke.morphColors!==ct||ke.toneMapping!==At||ke.morphTargetsCount!==ot)&&(ut=!0):(ut=!0,ke.__version=oe.version);let In=ke.currentProgram;ut===!0&&(In=Qt(oe,K,Z));let fr=!1,on=!1,is=!1,bt=In.getUniforms(),pn=ke.uniforms;if(Me.useProgram(In.program)&&(fr=!0,on=!0,is=!0),oe.id!==E&&(E=oe.id,on=!0),fr||_!==R){Me.buffers.depth.getReversed()?(j.copy(R.projectionMatrix),Vu(j),Bu(j),bt.setValue(O,"projectionMatrix",j)):bt.setValue(O,"projectionMatrix",R.projectionMatrix),bt.setValue(O,"viewMatrix",R.matrixWorldInverse);let Zt=bt.map.cameraPosition;Zt!==void 0&&Zt.setValue(O,we.setFromMatrixPosition(R.matrixWorld)),ye.logarithmicDepthBuffer&&bt.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&bt.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,on=!0,is=!0)}if(Z.isSkinnedMesh){bt.setOptional(O,Z,"bindMatrix"),bt.setOptional(O,Z,"bindMatrixInverse");let jt=Z.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),bt.setValue(O,"boneTexture",jt.boneTexture,D))}Z.isBatchedMesh&&(bt.setOptional(O,Z,"batchingTexture"),bt.setValue(O,"batchingTexture",Z._matricesTexture,D),bt.setOptional(O,Z,"batchingIdTexture"),bt.setValue(O,"batchingIdTexture",Z._indirectTexture,D),bt.setOptional(O,Z,"batchingColorTexture"),Z._colorsTexture!==null&&bt.setValue(O,"batchingColorTexture",Z._colorsTexture,D));let mn=se.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&Ve.update(Z,se,In),(on||ke.receiveShadow!==Z.receiveShadow)&&(ke.receiveShadow=Z.receiveShadow,bt.setValue(O,"receiveShadow",Z.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(pn.envMap.value=Ce,pn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&K.environment!==null&&(pn.envMapIntensity.value=K.environmentIntensity),on&&(bt.setValue(O,"toneMappingExposure",w.toneMappingExposure),ke.needsLights&&Kh(pn,is),ve&&oe.fog===!0&&ge.refreshFogUniforms(pn,ve),ge.refreshMaterialUniforms(pn,oe,B,Y,m.state.transmissionRenderTarget[R.id]),qr.upload(O,ts(ke),pn,D)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(qr.upload(O,ts(ke),pn,D),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&bt.setValue(O,"center",Z.center),bt.setValue(O,"modelViewMatrix",Z.modelViewMatrix),bt.setValue(O,"normalMatrix",Z.normalMatrix),bt.setValue(O,"modelMatrix",Z.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let jt=oe.uniformsGroups;for(let Zt=0,Ja=jt.length;Zt<Ja;Zt++){let Gi=jt[Zt];v.update(Gi,In),v.bind(Gi,In)}}return In}function Kh(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function Zh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,K,se){let oe=He.get(R);oe.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),He.get(R.texture).__webglTexture=K,He.get(R.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:se,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,K){let se=He.get(R);se.__webglFramebuffer=K,se.__useDefaultFramebuffer=K===void 0};let ed=O.createFramebuffer();this.setRenderTarget=function(R,K=0,se=0){P=R,y=K,I=se;let oe=!0,Z=null,ve=!1,Re=!1;if(R){let Ce=He.get(R);if(Ce.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(O.FRAMEBUFFER,null),oe=!1;else if(Ce.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(Ce.__hasExternalTextures)D.rebindTextures(R,He.get(R.texture).__webglTexture,He.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ne=R.depthTexture;if(Ce.__boundDepthTexture!==Ne){if(Ne!==null&&He.has(Ne)&&(R.width!==Ne.image.width||R.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}let Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Re=!0);let Be=He.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Be[K])?Z=Be[K][se]:Z=Be[K],ve=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?Z=He.get(R).__webglMultisampledFramebuffer:Array.isArray(Be)?Z=Be[se]:Z=Be,U.copy(R.viewport),N.copy(R.scissor),$=R.scissorTest}else U.copy(q).multiplyScalar(B).floor(),N.copy(ee).multiplyScalar(B).floor(),$=ie;if(se!==0&&(Z=ed),Me.bindFramebuffer(O.FRAMEBUFFER,Z)&&oe&&Me.drawBuffers(R,Z),Me.viewport(U),Me.scissor(N),Me.setScissorTest($),ve){let Ce=He.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce.__webglTexture,se)}else if(Re){let Ce=He.get(R.texture),Xe=K;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ce.__webglTexture,se,Xe)}else if(R!==null&&se!==0){let Ce=He.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ce.__webglTexture,se)}E=-1},this.readRenderTargetPixels=function(R,K,se,oe,Z,ve,Re){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=He.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&($e=$e[Re]),$e){Me.bindFramebuffer(O.FRAMEBUFFER,$e);try{let Ce=R.texture,Xe=Ce.format,Be=Ce.type;if(!ye.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-oe&&se>=0&&se<=R.height-Z&&O.readPixels(K,se,oe,Z,X.convert(Xe),X.convert(Be),ve)}finally{let Ce=P!==null?He.get(P).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(R,K,se,oe,Z,ve,Re){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=He.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&($e=$e[Re]),$e)if(K>=0&&K<=R.width-oe&&se>=0&&se<=R.height-Z){Me.bindFramebuffer(O.FRAMEBUFFER,$e);let Ce=R.texture,Xe=Ce.format,Be=Ce.type;if(!ye.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ne),O.bufferData(O.PIXEL_PACK_BUFFER,ve.byteLength,O.STREAM_READ),O.readPixels(K,se,oe,Z,X.convert(Xe),X.convert(Be),0);let rt=P!==null?He.get(P).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,rt);let ct=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ku(O,ct,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ne),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ve),O.deleteBuffer(Ne),O.deleteSync(ct),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,K=null,se=0){let oe=Math.pow(2,-se),Z=Math.floor(R.image.width*oe),ve=Math.floor(R.image.height*oe),Re=K!==null?K.x:0,$e=K!==null?K.y:0;D.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,se,0,0,Re,$e,Z,ve),Me.unbindTexture()};let td=O.createFramebuffer(),nd=O.createFramebuffer();this.copyTextureToTexture=function(R,K,se=null,oe=null,Z=0,ve=null){ve===null&&(Z!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=Z,Z=0):ve=0);let Re,$e,Ce,Xe,Be,Ne,rt,ct,At,wt=R.isCompressedTexture?R.mipmaps[ve]:R.image;if(se!==null)Re=se.max.x-se.min.x,$e=se.max.y-se.min.y,Ce=se.isBox3?se.max.z-se.min.z:1,Xe=se.min.x,Be=se.min.y,Ne=se.isBox3?se.min.z:0;else{let mn=Math.pow(2,-Z);Re=Math.floor(wt.width*mn),$e=Math.floor(wt.height*mn),R.isDataArrayTexture?Ce=wt.depth:R.isData3DTexture?Ce=Math.floor(wt.depth*mn):Ce=1,Xe=0,Be=0,Ne=0}oe!==null?(rt=oe.x,ct=oe.y,At=oe.z):(rt=0,ct=0,At=0);let ot=X.convert(K.format),ke=X.convert(K.type),Ot;K.isData3DTexture?(D.setTexture3D(K,0),Ot=O.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(D.setTexture2DArray(K,0),Ot=O.TEXTURE_2D_ARRAY):(D.setTexture2D(K,0),Ot=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,K.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,K.unpackAlignment);let ut=O.getParameter(O.UNPACK_ROW_LENGTH),In=O.getParameter(O.UNPACK_IMAGE_HEIGHT),fr=O.getParameter(O.UNPACK_SKIP_PIXELS),on=O.getParameter(O.UNPACK_SKIP_ROWS),is=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,wt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,wt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Xe),O.pixelStorei(O.UNPACK_SKIP_ROWS,Be),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ne);let bt=R.isDataArrayTexture||R.isData3DTexture,pn=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){let mn=He.get(R),jt=He.get(K),Zt=He.get(mn.__renderTarget),Ja=He.get(jt.__renderTarget);Me.bindFramebuffer(O.READ_FRAMEBUFFER,Zt.__webglFramebuffer),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ja.__webglFramebuffer);for(let Gi=0;Gi<Ce;Gi++)bt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,He.get(R).__webglTexture,Z,Ne+Gi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,He.get(K).__webglTexture,ve,At+Gi)),O.blitFramebuffer(Xe,Be,Re,$e,rt,ct,Re,$e,O.DEPTH_BUFFER_BIT,O.NEAREST);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||He.has(R)){let mn=He.get(R),jt=He.get(K);Me.bindFramebuffer(O.READ_FRAMEBUFFER,td),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,nd);for(let Zt=0;Zt<Ce;Zt++)bt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mn.__webglTexture,Z,Ne+Zt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mn.__webglTexture,Z),pn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,jt.__webglTexture,ve,At+Zt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,jt.__webglTexture,ve),Z!==0?O.blitFramebuffer(Xe,Be,Re,$e,rt,ct,Re,$e,O.COLOR_BUFFER_BIT,O.NEAREST):pn?O.copyTexSubImage3D(Ot,ve,rt,ct,At+Zt,Xe,Be,Re,$e):O.copyTexSubImage2D(Ot,ve,rt,ct,Xe,Be,Re,$e);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else pn?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Ot,ve,rt,ct,At,Re,$e,Ce,ot,ke,wt.data):K.isCompressedArrayTexture?O.compressedTexSubImage3D(Ot,ve,rt,ct,At,Re,$e,Ce,ot,wt.data):O.texSubImage3D(Ot,ve,rt,ct,At,Re,$e,Ce,ot,ke,wt):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ve,rt,ct,Re,$e,ot,ke,wt.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ve,rt,ct,wt.width,wt.height,ot,wt.data):O.texSubImage2D(O.TEXTURE_2D,ve,rt,ct,Re,$e,ot,ke,wt);O.pixelStorei(O.UNPACK_ROW_LENGTH,ut),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,In),O.pixelStorei(O.UNPACK_SKIP_PIXELS,fr),O.pixelStorei(O.UNPACK_SKIP_ROWS,on),O.pixelStorei(O.UNPACK_SKIP_IMAGES,is),ve===0&&K.generateMipmaps&&O.generateMipmap(Ot),Me.unbindTexture()},this.copyTextureToTexture3D=function(R,K,se=null,oe=null,Z=0){return qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,K,se,oe,Z)},this.initRenderTarget=function(R){He.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),Me.unbindTexture()},this.resetState=function(){y=0,I=0,P=null,Me.reset(),b.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var ka=class extends Hs{constructor(e){super(e),this.type=rn}parse(e){let o=function(P,E){switch(P){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(E||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(E||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(E||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(E||""))}},u=function(P,E,_){E=E||1024;let N=P.pos,$=-1,L=0,z="",C=String.fromCharCode.apply(null,new Uint16Array(P.subarray(N,N+128)));for(;0>($=C.indexOf(`
`))&&L<E&&N<P.byteLength;)z+=C,L+=C.length,N+=128,C+=String.fromCharCode.apply(null,new Uint16Array(P.subarray(N,N+128)));return-1<$?(_!==!1&&(P.pos+=L+$+1),z+C.slice(0,$)):!1},d=function(P){let E=/^#\?(\S+)/,_=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,N=/^\s*FORMAT=(\S+)\s*$/,$=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},z,C;for((P.pos>=P.byteLength||!(z=u(P)))&&o(1,"no header found"),(C=z.match(E))||o(3,"bad initial token"),L.valid|=1,L.programtype=C[1],L.string+=z+`
`;z=u(P),z!==!1;){if(L.string+=z+`
`,z.charAt(0)==="#"){L.comments+=z+`
`;continue}if((C=z.match(_))&&(L.gamma=parseFloat(C[1])),(C=z.match(U))&&(L.exposure=parseFloat(C[1])),(C=z.match(N))&&(L.valid|=2,L.format=C[1]),(C=z.match($))&&(L.valid|=4,L.height=parseInt(C[1],10),L.width=parseInt(C[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||o(3,"missing format specifier"),L.valid&4||o(3,"missing image size specifier"),L},f=function(P,E,_){let U=E;if(U<8||U>32767||P[0]!==2||P[1]!==2||P[2]&128)return new Uint8Array(P);U!==(P[2]<<8|P[3])&&o(3,"wrong scanline width");let N=new Uint8Array(4*E*_);N.length||o(4,"unable to allocate buffer space");let $=0,L=0,z=4*U,C=new Uint8Array(4),Y=new Uint8Array(z),B=_;for(;B>0&&L<P.byteLength;){L+4>P.byteLength&&o(1),C[0]=P[L++],C[1]=P[L++],C[2]=P[L++],C[3]=P[L++],(C[0]!=2||C[1]!=2||(C[2]<<8|C[3])!=U)&&o(3,"bad rgbe scanline format");let Q=0,G;for(;Q<z&&L<P.byteLength;){G=P[L++];let ee=G>128;if(ee&&(G-=128),(G===0||Q+G>z)&&o(3,"bad scanline data"),ee){let ie=P[L++];for(let W=0;W<G;W++)Y[Q++]=ie}else Y.set(P.subarray(L,L+G),Q),Q+=G,L+=G}let q=U;for(let ee=0;ee<q;ee++){let ie=0;N[$]=Y[ee+ie],ie+=U,N[$+1]=Y[ee+ie],ie+=U,N[$+2]=Y[ee+ie],ie+=U,N[$+3]=Y[ee+ie],$+=4}B--}return N},p=function(P,E,_,U){let N=P[E+3],$=Math.pow(2,N-128)/255;_[U+0]=P[E+0]*$,_[U+1]=P[E+1]*$,_[U+2]=P[E+2]*$,_[U+3]=1},x=function(P,E,_,U){let N=P[E+3],$=Math.pow(2,N-128)/255;_[U+0]=Ai.toHalfFloat(Math.min(P[E+0]*$,65504)),_[U+1]=Ai.toHalfFloat(Math.min(P[E+1]*$,65504)),_[U+2]=Ai.toHalfFloat(Math.min(P[E+2]*$,65504)),_[U+3]=Ai.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let m=d(g),M=m.width,T=m.height,w=f(g.subarray(g.pos),M,T),F,y,I;switch(this.type){case zt:I=w.length/4;let P=new Float32Array(I*4);for(let _=0;_<I;_++)p(w,_*4,P,_*4);F=P,y=zt;break;case rn:I=w.length/4;let E=new Uint16Array(I*4);for(let _=0;_<I;_++)x(w,_*4,E,_*4);F=E,y=rn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:M,height:T,data:F,header:m.string,gamma:m.gamma,exposure:m.exposure,type:y}}setDataType(e){return this.type=e,this}load(e,t,n,r){function s(o,a){switch(o.type){case zt:case rn:o.colorSpace=ii,o.minFilter=gt,o.magFilter=gt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,s,n,r)}};var xc="./assets/surfaces/grass_ground.jpg";var Mh="./assets/surfaces/wooden_floor_02.jpg";var wh="./assets/surfaces/rough_linen.jpg";var Th="./assets/surfaces/stacked_stone_wall.jpg";var Va={planks:Mh,cloth:wh,stone:Th};var Ys=new V;function bn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Ys.copy(e),Ys[n]=0,Ys.normalize();let c=.5*o/(o+a),h=1-Ys.angleTo(i)/l;return Math.sign(Ys[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Ba=class extends Gt{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new V,l=new V,c=new V(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,p=new V,x=.5/r;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*s,h[g+1]=c.y*Math.sign(a.y)+l.y*s,h[g+2]=c.z*Math.sign(a.z)+l.z*s,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:p.set(1,0,0),d[m+0]=bn(p,l,"z","y",s,n),d[m+1]=1-bn(p,l,"y","z",s,t);break;case 1:p.set(-1,0,0),d[m+0]=1-bn(p,l,"z","y",s,n),d[m+1]=1-bn(p,l,"y","z",s,t);break;case 2:p.set(0,1,0),d[m+0]=1-bn(p,l,"x","z",s,e),d[m+1]=bn(p,l,"z","x",s,n);break;case 3:p.set(0,-1,0),d[m+0]=1-bn(p,l,"x","z",s,e),d[m+1]=1-bn(p,l,"z","x",s,n);break;case 4:p.set(0,0,1),d[m+0]=1-bn(p,l,"x","y",s,e),d[m+1]=1-bn(p,l,"y","x",s,t);break;case 5:p.set(0,0,-1),d[m+0]=bn(p,l,"x","y",s,e),d[m+1]=1-bn(p,l,"y","x",s,t);break}}};function Ih(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new mt,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Eh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=Eh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Eh(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new xt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var It=Math.PI,Ut=It/2,di=V,bg=i=>new Ge(i),sn=(i,e,t,n=0,r=0,s=0)=>new je().makeRotationFromEuler(new tn(r,n,s,"YXZ")).setPosition(i,e,t),kt=3157550,$t=12948832,or=7358765,fn=1512983,Mn=16775662,Ah=14732212,Mg=12026709,fi=7750437;function wn(i,e,t,n=!0){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let s=new Yi(r);return s.colorSpace=Rt,n&&(s.wrapS=s.wrapT=un),s.anisotropy=4,s}function wg(i){let e=wn(256,256,(u,d,f)=>{let p=u.createImageData(d,f);for(let x=0;x<p.data.length;x+=4)p.data[x]=p.data[x+1]=p.data[x+2]=i()*255,p.data[x+3]=255;u.putImageData(p,0,0)}),t=(u,d)=>{for(let[f,p,x]of d)u.globalAlpha=x,u.drawImage(e.image,0,0,f,p,0,0,u.canvas.width,u.canvas.height);u.globalAlpha=1},n=wn(512,512,(u,d,f)=>{u.fillStyle="#fff",u.fillRect(0,0,d,f),t(u,[[14,25,.27],[70,110,.18],[230,250,.15],[256,256,.13]]),u.fillStyle="#33291f37";for(let p=0;p<4500;p++)u.fillRect(d*i(),f*i(),.25+i()*4,i()*1.1)}),r=wn(1024,512,(u,d,f)=>{u.fillStyle="#fafafa",u.fillRect(0,0,d,f),t(u,[[5,66,.29],[12,128,.16],[26,256,.2],[220,256,.11]]);for(let p=0;p<760;p++){let x=p*f/760;u.beginPath(),u.moveTo(0,x);for(let g=0;g<=d;g+=8){let m=g*2*It/d;u.lineTo(g,x+1.6*Math.sin(2*m+Math.cos(.074*x))+.35*Math.sin(5*m+x*.13)+i()*.25+Math.exp(-((x-210)**2)/1e3)*13*Math.sin(m*2))}u.lineWidth=i()*.9+.2,u.strokeStyle=i()<.5?"#2b1f1527":"#ffffff55",u.stroke()}for(let p=0;p<94;p++){let x=d*i(),g=i()*f,m=1+i()**5*7;for(let M=1;M<=6;M++)u.beginPath(),u.ellipse(x,g,m*M,m*.25*M,.03,0,It*2),u.strokeStyle="#3e2d2033",u.stroke(),M===1&&(u.fillStyle="#291c1244",u.fill())}}),s=wn(1024,1024,(u,d,f)=>{for(let p=0;p<20;p++){let x=p*f/20,g=-i()*620;for(;g<d;){let m=470+i()*440;u.drawImage(r.image,0,i()*442,1024,62,g,x,m,52),u.fillStyle="rgba(61,35,20,"+i()*.22+")",u.fillRect(g,x,m,52),u.fillStyle="#190f09ac",u.fillRect(g,x,1.2,52),u.fillRect(g,x,m,1.3),u.fillStyle="#ffeddc80",u.fillRect(g,x+1.3,m,1),g+=m}}}),o=wn(256,256,(u,d,f)=>{u.fillStyle="#fff",u.fillRect(0,0,d,f),t(u,[[15,19,.12],[38,64,.12],[256,256,.31]]),u.fillStyle="#4531232c";for(let p=1;p<d;p+=3)u.fillRect(p,0,1,f),u.fillRect(0,p,d,1)}),a=wn(1024,768,(u,d,f)=>{u.fillStyle="#d4bca2",u.fillRect(0,0,d,f);for(let p=0;p<6;p++)u.strokeStyle=p===1?"#775e4a":"#e9d1b6",u.lineWidth=p===1?5:2,u.strokeRect(18+p*6,18+p*6,d-36-p*12,f-36-p*12);u.save(),u.rect(60,60,d-120,f-120),u.clip();for(let p=0;p<11;p++){let x=-50+p*88;u.strokeStyle=p%3===0?"#8e7863":"#b2987e",u.lineWidth=2.5,u.beginPath();for(let g=0;g<11;g++)u.lineTo(50+g*92,x+g%2*45+i()*7);u.stroke()}u.restore(),u.globalAlpha=.22,u.globalCompositeOperation="multiply",u.fillStyle=u.createPattern(e.image,"repeat"),u.fillRect(0,0,d,f),u.globalAlpha=.52,u.fillStyle=u.createPattern(o.image,"repeat"),u.fillRect(0,0,d,f)}),l=wn(128,128,u=>{let d=u.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,"#000e"),d.addColorStop(.45,"#000a"),d.addColorStop(1,"#0000"),u.fillStyle=d,u.fillRect(0,0,128,128)},!1),c=wn(128,128,u=>{let d=u.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,"#ffffffe8"),d.addColorStop(.15,"#ffca8970"),d.addColorStop(.4,"#ffa75227"),d.addColorStop(1,"#ffaf5b00"),u.fillStyle=d,u.fillRect(0,0,128,128)},!1),h=wn(512,640,(u,d,f)=>{u.fillStyle="#f6ecdb",u.fillRect(0,0,d,f),u.fillStyle="#b04b25",u.beginPath(),u.arc(314,206,101,0,It*2),u.fill();for(let p=0;p<4;p++){u.fillStyle=["#e1b084","#b2825c","#68483f","#2c4143"][p],u.beginPath(),u.moveTo(0,f);for(let x=0;x<=d;x+=4)u.lineTo(x,270+p*60+Math.sin(x*.012+p*4)*55+Math.cos(x*.033)*14+i()*6);u.lineTo(d,f),u.fill()}u.globalCompositeOperation="multiply",u.globalAlpha=.3,u.drawImage(o.image,0,0,d,f)});return{stone:n,grain:r,deck:s,cloth:o,rug:a,shadow:l,glow:c,art:h}}function Sh(i,e,t){let n=5081,r=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,s=wg(r),o=[],a=[],l=[],c=[],h=(b,v,S,H)=>o.push([b-S*.5,b+S*.5,v-H*.5,v+H*.5]),u=(b,v,S,H,k,te)=>{let J={x:b,y:v,z:S,label:H,id:k,run:te};return a.push(J),J},d=(b={})=>new Rs({vertexColors:!0,roughness:.8,...b}),f=(b={})=>new oi({vertexColors:!0,...b}),p={paint:d(),frame:d({metalness:.49,roughness:.32}),trim:d({metalness:.45,roughness:.28}),stone:d({map:s.stone,bumpMap:s.stone,bumpScale:.0025}),oak:d({map:s.grain,bumpMap:s.grain,bumpScale:.0015,roughness:.42}),floor:d({map:s.deck,bumpMap:s.deck,bumpScale:.002,roughness:.39}),deck:d({map:s.deck,bumpMap:s.deck,bumpScale:.002}),fabric:d({map:s.cloth,bumpMap:s.cloth,bumpScale:.0018,roughness:1}),porcelain:d({roughness:.19}),rug:d({map:s.rug,roughness:1}),green:d({roughness:.47,side:ft}),shadow:f({map:s.shadow,transparent:!0,depthWrite:!1,opacity:.9,polygonOffset:!0,polygonOffsetFactor:-1}),art:d({map:s.art}),light:f(),ember:f(),halo:f({map:s.glow,transparent:!0,blending:Nn,depthWrite:!1,side:ft})};function x(b,v,S,H,k){let te=new Image;te.onload=()=>{let J=v.image,fe=J.getContext("2d");fe.save(),fe.filter="grayscale(1) contrast("+S+") brightness("+H+")",fe.globalAlpha=k,fe.drawImage(te,0,0,J.width,J.height),fe.restore(),v.needsUpdate=!0},te.src=b}x(Va.planks,s.deck,1.03,1.32,.89),x(Va.cloth,s.cloth,1.43,1.18,.72),x(Va.stone,s.stone,.66,2.03,.47);let g=i,m=new je,M=new Map;function T(b,v,S,H,k){let te=g.id+":"+v;if(M.has(te)||M.set(te,{parent:g,material:p[v],key:v,geoms:[]}),!b.index){let vt=new Uint16Array(b.attributes.position.count);for(let Bt=0;Bt<vt.length;Bt++)vt[Bt]=Bt;b.setIndex(new xt(vt,1))}let J=b.attributes.position,fe=b.attributes.uv,pe=b.attributes.normal,ze=new Float32Array(J.count*3),Le=bg(S),nt=k||{stone:.76,oak:.53,floor:.26,deck:.35,fabric:2.75}[v],pt=r(),Wn=r();for(let vt=0;vt<J.count;vt++)if(Le.toArray(ze,vt*3),nt){let Bt=J.getX(vt),Li=J.getY(vt),Oi=J.getZ(vt),gi=Math.abs(pe.getX(vt))>.6?Oi:Bt,En=Math.abs(pe.getY(vt))>.6?Oi:Li;fe.setXY(vt,pt+gi*nt,Wn+En*nt*(v==="oak"?2:1))}b.setAttribute("color",new xt(ze,3)),b.applyMatrix4(H),b.applyMatrix4(m),M.get(te).geoms.push(b)}function w(b,v,S,H,k,te=0,J=0){let fe=m;m=fe.clone().multiply(sn(b,v,S,H,te,J)),k(),m=fe}function F(b){let v=m,S=g;m=new je,g=new cn,S.add(g),b();let H=g;return g=S,m=v,H}let y=(b,v,S,H,k,te,J=Mn,fe="paint",pe=0,ze=0,Le=0,nt=0)=>T(pe?new Ba(H,k,te,pe>.035?2:1,pe):new Gt(H,k,te),fe,J,sn(b,v,S,ze,Le,nt)),I=(b,v,S,H,k,te,J="paint",fe=H,pe=0,ze=0,Le=18)=>T(new Cr(fe,H,k,Le),J,te,sn(b,v,S,0,pe,ze));function P(b,v,S,H,k,te,J,fe,pe="paint",ze=J,Le=8){let nt=new di(H-b,k-v,te-S),pt=new je().makeRotationFromQuaternion(new hn().setFromUnitVectors(new di(0,1,0),nt.clone().normalize())).setPosition((b+H)/2,(v+k)/2,(S+te)/2);T(new Cr(ze,J,nt.length(),Le),pe,fe,pt)}let E=(b,v,S,H,k,te,J,fe="paint",pe=0,ze=0,Le=0)=>T(new Ss(1,16,10).scale(H,k,te),fe,J,sn(b,v,S,pe,ze,Le)),_=(b,v,S,H,k,te,J,fe=-Ut,pe=0)=>T(new Pt(H,k),J,te,sn(b,v,S,pe,fe)),U=(b,v,S,H,k=.007)=>_(b,k,v,S,H,Mn,"shadow"),N=(b,v,S,H,k,te=0,J=0)=>_(b,v,S,H,k,Mn,"halo",te,J);function $(b,v,S,H,k){let te=new Ds(H,0,k,2);return te.position.set(b,v,S).applyMatrix4(m),i.add(te),te}y(0,-.235,0,20,.38,14,12170925,"stone"),y(0,-.028,0,20,.056,14,13738613,"floor");for(let b=0;b<4;b++)w(0,0,0,-b*Ut,()=>{let v=b%2?7:10,S=b%2?10:7,H=b%2?7/3:2.5;y(0,.046,-S,v*2+.115,.092,.142,fn,"frame"),y(0,3.91,-S,v*2+.125,.18,.153,fn,"frame"),y(0,.087,-S+.079,v*2,.012,.041,9864824,"frame");for(let k=-v;k<v-.05;k+=H){let te=k===-v?.126:.063;if(y(k,1.99,-S,te,4,.104,fn,"frame"),!(b===0&&(Math.abs(k)<.1||Math.abs(k+2.5)<.1))){y(k,1.98,-S,te+.035,3.82,.039,1776153,"frame");for(let J of[.24,3.69])y(k,J,-S+.05,te+.009,.114,.02,kt,"frame"),I(k,J,-S+.064,.012,.012,9603709,"frame",.012,Ut)}}y(0,4.13,-S-.12,v*2+.48,.278,.163,kt,"frame"),y(0,4.22,-S-.26,v*2+.53,.045,.176,4078906,"frame"),y(0,4.017,-S-.295,v*2+.51,.071,.222,1907998,"frame"),y(0,4.064,-S-.385,v*2+.72,.161,.043,3026990,"frame"),y(-v+.11,1.79,-S-.284,.13,4.42,.13,kt,"frame");for(let k of[.2,2,3.75])y(-v+.11,k,-S-.212,.158,.042,.31,5723217,"frame");b!==0&&y(0,-.342,-S-.22,v*2,.05,.22,3552307,"stone")});for(let b of[-1,1])y(0,4.088,b*5.265,20.32,.22,3.53,11895123,"floor"),y(b*7.54,4.088,0,5.08,.22,7.01,11895123,"floor"),y(b*5,4,0,.099,.15,7,fn,"frame"),y(0,4,b*3.5,10,.144,.12,fn,"frame"),y(b*2.5,3.97,0,.081,.107,7,kt,"frame"),y(0,3.97,b*7/6,10,.101,.069,kt,"frame"),y(0,4.195,b*5.265,20.32,.035,3.53,6315609,"stone"),y(b*7.54,4.195,0,5.08,.035,7.01,6315609,"stone");y(0,3.97,0,.091,.125,7,kt,"frame");for(let b of[-1,1]){for(let v=-8.8;v<=9;v+=2.2)I(v,3.966,b*5.56,.108,.026,fn,"frame"),I(v,3.95,b*5.56,.079,.012,Mn,"light"),N(v,3.945,b*5.56,.63,.63,Ut);for(let v of[-2.6,0,2.6])I(b*8.24,3.966,v,.108,.026,fn,"frame"),I(b*8.24,3.95,v,.079,.012,Mn,"light")}for(let b of[1,3])y(-3.75,b,-7,2.55,.052,.118,kt,"frame");for(let b of[.019,3.82])y(2.5,b,-6.904,5.1,.034,.131,6445909,"frame");for(let b=-21;b<=21;b++){let v=b*.468;if(Math.abs(v)>5.05)y(v,4.223,0,.02,.052,14.412,4868164,"frame");else for(let S of[-1,1])y(v,4.223,5.377*S,.02,.052,3.63,4868164,"frame")}y(-6.327,4.274,-3.946,1.008,.149,.91,4407102,"frame"),I(-6.327,4.51,-3.946,.221,.58,kt,"frame");for(let b=0;b<4;b++)I(-6.327,4.743+b*.057,-3.946,.292,.03,5722700,"frame",.27);I(-6.327,4.951,-3.946,.349,.073,kt,"frame",.32);let L=(b,v,S,H)=>{let k=F(()=>{for(let te of[-1,1]){y(te*1.211,v,-6.915,.072,S,.061,kt,"frame"),y(0,v+.5*te*(S-.074),-6.915,2.48,.074,.058,kt,"frame");let J=-6.915+te*.095,fe=S>3?.59:.26;I(-1.21,H,J,.017,fe,$t,"trim");for(let pe of[-1,1])I(-1.21,H+pe*(fe*.5-.025),-6.915+te*.06,.013,.074,$t,"trim",.013,Ut)}});c.push(()=>k.position.x=b+(S>3?e.door:e.window)*2.5)};L(1.25,1.95,3.8,1.16),L(-3.75,2,2,1.54),u(1.25,1.18,-6.88,"Slide door","door"),u(-3.75,1.51,-6.88,"Slide window","window"),y(0,-.116,-8.52,20,.186,3.04,12292199,"deck"),y(0,-.26,-8.52,19.89,.171,2.82,5722957,"stone");for(let b=0;b<2;b++)y(0,-.176-b*.115,-10.2-b*.27,20,.096,.303,10648148,"deck");y(0,-.013,-7.19,20,.014,.104,3420976,"frame");for(let b=-10;b<10;b+=.132)y(b,-.004,-7.19,.015,.007,.102,8946301,"frame");y(7.5,3.937,-8.55,5.28,.194,3.33,12290396,"floor"),y(7.5,4.021,-8.55,5.36,.122,3.41,kt,"frame");for(let b of[5.04,9.96])y(b,1.95,-10,.119,3.94,.119,fn,"frame");let z=d({map:s.cloth,roughness:1,side:ft,color:13876641,vertexColors:!1});y(0,3.893,-6.635,19.861,.084,.114,4471091,"frame");for(let b of[-9.69,9.69,-2.42,2.42]){let v=new Pt(1,3.78,72,12),S=v.attributes.position,H=v.attributes.uv,k=S.array.slice();for(let J=0;J<S.count;J++)H.setXY(J,H.getX(J)*4,H.getY(J)*6);let te=new et(v,z);i.add(te),te.position.set(b,1.97,-6.61),te.frustumCulled=!1,c.push(J=>{let fe=(Math.abs(b)>5?.74:.393)+e.curtain*(Math.abs(b)>5?5.041:2.061),pe=(e.door*.6+e.window*.4)*Math.min(1,Math.abs(e.wz)+.25)*e.curtainWind;for(let ze=0;ze<S.count;ze++){let Le=k[ze*3]+.5,nt=k[ze*3+1],pt=.5-nt/3.78,Wn=9*Le*2*It+.25*Math.sin(3*pt+Le*16+J),vt=pt**2*(Math.sin(J*2.61+Le+b)*.28+.48)*pe;S.setXYZ(ze,-Math.sign(b)*(Le*fe*(1+.029*pt)+.024*pt*Math.sin(Wn)),nt+vt*vt*.22,.105*Math.sin(Wn)+.03*Math.cos(7*Le+pt*4+J)+vt)}S.needsUpdate=!0,v.computeVertexNormals()})}u(2.31,1.36,-6.54,"Adjust curtains","curtain");let C=new at({transparent:!0,depthWrite:!1,side:ft,blending:Nn,uniforms:{stamp:{value:0},strength:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
    varying vec2 v;
    uniform float stamp, strength;
    float hash(vec2 p){
     vec3 a=fract(p.xyx*vec3(.103,.109,.097));a+=dot(a,a.yzx+31.32);return fract((a.x+a.y)*a.z);
    }
    float val(vec2 p){
     vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
              mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    float flame(vec2 p){
     return val(p)*.61+val(p*2.25+2.1)*.28+val(p*4.43)*.11;
    }
    void main(){
     float t=stamp;
     float y=v.y, x=v.x;
     vec2 u=vec2(x*14.5,2.16*y-1.85*t);
     float domain=flame(vec2(5.*x+t*.5,2.96*y-t*1.25));
     u.x+=y*(domain-.5)*4.1+.19*sin(13.*x-3.*y+t*4.3);
     float f=flame(u+vec2(domain*1.38,.6*domain));
     float g=flame(u*vec2(1.88,2.)+vec2(5.,-.8*t));
     float heat=f*.64+g*.19+.19*domain+.11-y*.51-.254*pow(abs(2.*x-1.),3.);
     float a=smoothstep(.344,.573,heat)*smoothstep(.0,.11,y)*(1.-smoothstep(.76,1.,y));
     a*=1.-smoothstep(.76,1.,abs(x*2.-1.));
     vec3 c=mix(vec3(1.,.043,.001),vec3(1.,.266,.014),smoothstep(.32,.573,heat));
     c=mix(c,vec3(1.,.71,.31),smoothstep(.574,.777,heat));
     gl_FragColor=vec4(c*strength*2.031,a);
    }`}),Y=new di(-6.3,0,-3.9),B=.54,Q;w(Y.x,0,Y.z,B,()=>{U(-.32,.1,4.79,2.58),y(-.315,1.99,-.144,3.21,3.99,.82,2630432,"stone"),y(-.285,.171,.27,3.76,.289,1.19,4867649,"stone",.027),y(-.28,.355,.207,3.79,.113,1.403,9601908,"stone",.011);let b=[11773076,12892326,10918280,11969675,9143164,10456960,13287344];for(let v=0;v<17;v++){let S=.212,H=.412+v*S;for(let k=v<5?[-1.188,1.06]:[-1.917],te=v<5?[-1.05,1.313]:[1.313],J=0;J<k.length;J++){let fe=k[J];for(;fe<te[J]-.01;){let pe=Math.min(.29+r()*.61,te[J]-fe);te[J]-fe-pe<.16&&(pe=te[J]-fe);let ze=.145+r()*.044;y(fe+pe*.5,H+S*.5,.271+ze*.5,pe-.008,S-.011,ze,b[Math.floor(r()*b.length)],"stone",.008),fe+=pe}}for(let k of[-1,1])y(k===-1?-1.94:1.33,H+S*.5,-.037,.129+r()*.019,S-.007,1.01,b[Math.floor(r()*b.length)],"stone",.006)}y(-.27,1.519,.454,3.6,.123,.592,9265470,"oak",.014),y(-.26,1.444,.49,3.53,.027,.4,3877921,"frame"),y(0,.92,.31,2.08,1.004,.11,1052173),y(0,.46,.58,2.08,.102,.604,1644053,"frame"),y(0,1.404,.484,2.08,.1,.339,fn,"frame");for(let v of[-1.007,1.007])y(v,.932,.521,.066,.915,.391,fn,"frame");for(let v=0;v<22;v++)y(-.955+v*.091,.915,.368,.076,.96,.017,2628374,"frame");for(let v=0;v<8;v++)y(-.86+v*.246,.546,.649,.028,.065,.393,fn,"frame");for(let v=0;v<126;v++){let S=r()<.64?4657155:11284745;T(new Is(.023+r()*.031,0).scale(1,.73,.8),"ember",S,sn(r()*1.731-.864,.567+r()*.056,.46+r()*.301,r()*5,r()*5))}for(let v=-.8;v<.89;v+=.17)y(v,.665,.824,.019,.201,.014,2629143,"frame",0,0,.163);y(0,.715,.839,1.88,.027,.033,2694938,"frame"),y(0,.574,.81,1.916,.073,.04,1709331,"frame");for(let v=0;v<5;v++)P(-.8+v*.152,.6+r()*.044,.56+r()*.14,.9-v*.11,.68+v*.027,.55+r()*.192,.075,3351065,"stone",.055);y(-1.573,.93,.37,.642,1.03,.16,1710359,"frame");for(let v=0;v<6;v++)for(let S=0;S<4;S++){if(v===5&&r()<.5)continue;let H=-1.8+S*.149+v%2*.039,k=.499+v*.139+r()*.021,te=.548+r()*.07,J=.064+r()*.014;I(H,k,te,J,.364,4930863,"stone",J,Ut,0,9),I(H,k,te+.182,J*.86,.006,r()>.5?16041355:12488802,"oak",J*.85,Ut,0,9),I(H,k,te+.186,J*.43,.005,11368275,"oak",J*.47,Ut,0,9)}for(let v=0;v<2;v++){let S=new et(new Pt(1.91-v*.12,.841-v*.177),C);S.applyMatrix4(m.clone().multiply(sn(0,.961-.062*v,.519+v*.22,v?It:0))),i.add(S)}Q=$(0,.94,.999,16746811,6.9);for(let v of[-1.53,-1.33,-1.116]){let S=.1+r()*.23;I(v,1.59+S*.5,.531,.04,S,$t,"trim",.027),I(v,1.59+S+.076,.53,.048,.152,Ah,"porcelain")}T(new li(.177,.039,12,32),"porcelain",6708050,sn(1,1.8,.56)),y(1,1.609,.56,.32,.062,.148,5260860,"porcelain",.023)}),h(-6.4,-3.68,3.39,2.198),u(Q.position.x,1,Q.position.z,"Fireplace","fire"),c.push(b=>{let v=e.fire*(e.insideLevel>.5?0:1),S=.94+.08*Math.sin(12*b)+.059*Math.sin(22*b+.4)+.075*Math.sin(4.31*b);C.uniforms.stamp.value=b,C.uniforms.strength.value=v,p.ember.color.setScalar(.066+2.76*v*S),Q.intensity=v*S*10.1});function G(b,v,S,H,k=1){let te=[[.03,0],[.095,0],[.12,.045],[.134,.12],[.129,.177],[.08,.211],[.048,.27],[.042,.334],[.037,.349],[.031,.349],[.029,.293]];T(new ws(te.map(([J,fe])=>new Oe(J*k,fe*k)),20),"porcelain",H,sn(b,v,S))}function q(b,v,S,H,k=0,te=0,J=.62){w(b,v,S,k,()=>{y(0,0,0,J,.57,.243,H,"fabric",.117),y(0,0,0,J+.02,.582,.038,H,"fabric",.018)},-.24,te)}function ee(b,v,S,H=14865854){w(b,0,v,S,()=>{U(0,0,1.67,1.69,.037);for(let k of[-1,1])P(k*.454,.056,-.46,k*.454,.63,.377,.033,fi,"oak"),P(k*.454,.028,.458,k*.454,.91,-.48,.038,fi,"oak"),y(k*.454,.624,0,.113,.066,.854,Mg,"oak",.024,0,-.053);y(0,.281,0,.897,.104,.92,fi,"oak",.033),y(0,.404,.062,.838,.193,.813,H,"fabric",.073,0,-.05),y(0,.637,-.367,.883,.693,.213,H,"fabric",.093,0,-.188),y(0,.577,-.157,.616,.231,.203,12023622,"fabric",.091)})}y(-1.82,.011,.039,6.48,.022,4.88,Mn,"rug");for(let b=0;b<218;b++){let v=-4.99+b*.0291;for(let S of[-1,1])y(v,.023,.039+S*2.46,.009,.005,.14+r()*.06,11509126,"fabric",0,r()*.111)}w(-1.8,0,.972,It,()=>{U(.03,.13,5.45,2.46,.028),U(-1.24,.044,2.683,1.706,.028),U(1.28,.044,2.657,1.721,.028),U(-1.617,.492,1.74,3.16,.028),y(0,.144,-.015,4.1,.2,1.006,fi,"oak",.026),y(0,.272,-.027,4.39,.211,1.116,11966583,"fabric",.063),y(-1.607,.207,.78,1.159,.306,1.066,11901307,"fabric",.051),y(0,.529,-.531,4.35,.623,.228,13413770,"fabric",.087);for(let b=0;b<4;b++){let v=-1.467+b*.98;y(v,.399,b===0?.515:.082,.979,.194,b===0?1.75:.916,14994608,"fabric",.081),y(v,.742,-.287,.975,.641,.27,15389106,"fabric",.124,0,-.152)}for(let b of[-1,1])y(b*2.061,.505,-.014,.297,.492,1.128,14139298,"fabric",.092);q(1.629,.739,-.04,10052163,-.274,-.18),q(1.157,.679,.131,4939092,-.09,.224,.55),q(-1.573,.77,.007,11035191,.26,.14),q(-1.113,.708,.139,16772577,.13,-.203,.51),y(-1.474,.513,.976,.937,.052,.863,6975848,"fabric",.021),y(-1.474,.334,1.404,.947,.387,.039,6975848,"fabric",.014);for(let b=0;b<57;b++)y(-1.924+b*.016,.136,1.41,.007,.089+r()*.058,.009,9013620,"fabric")}),h(-1.8,1,4.27,1.088),h(-.236,.35,1.056,1.511),u(-1.794,.67,.787,"Sit on sofa","couch"),ee(-4.551,-.803,1.912),h(-4.55,-.803,.944,.98),ee(2.637,.558,-1.98,12487005),h(2.637,.558,.959,.98),U(-1.872,-1.266,2.931,1.64,.033),U(-2.409,-1.277,1.308,1.281,.034),U(-1.391,-1.241,1.309,1.251,.034),y(-1.897,.183,-1.251,1.75,.318,.733,fi,"oak",.021),y(-1.89,.346,-1.25,2.34,.103,1.073,12285772,"oak",.039),y(-2.525,.407,-1.25,.733,.043,1.02,15326926,"stone",.017),h(-1.89,-1.25,2.267,1.002);function ie(b,v,S,H,k,te,J=0){w(b,v,S,J,()=>{y(0,.029,0,H,.059,k,te),y(.012,.029,.003,H-.019,.046,k,14731428)})}ie(-2.469,.429,-1.119,.292,.378,2111029,-.126),ie(-2.487,.488,-1.115,.271,.349,10896172,.114),U(-2.46,-1.121,.631,.719,.431),U(-2.69,-1.489,.396,.398,.431),U(-1.288,-1.071,.437,.447,.399);let W=wn(256,320,(b,v,S)=>{b.fillStyle="#8b3925",b.fillRect(0,0,v,S),b.strokeStyle="#ce9967",b.lineWidth=2,b.strokeRect(14,14,v-28,S-28),b.textAlign="center",b.font="26px Georgia,serif",b.fillStyle="#e6bf83",b.fillText("HIGH COUNTRY",v*.5,67),b.font="13px Georgia,serif",b.fillText("COLORADO  /  VOL. 03",v*.5,89),b.beginPath(),b.arc(170,151,29,0,2*It),b.fill(),b.beginPath(),b.moveTo(25,207),b.lineTo(81,136),b.lineTo(133,195),b.lineTo(156,169),b.lineTo(227,207),b.stroke(),b.font="11px Georgia,serif",b.fillText("FIELD NOTES",v*.5,254),b.globalAlpha=.24,b.globalCompositeOperation="multiply",b.drawImage(s.cloth.image,0,0,v,S)},!1);p.jacket=d({map:W,roughness:.52}),_(-2.487,.5476,-1.115,.267,.347,Mn,"jacket",-Ut,.114),G(-2.69,.43,-1.489,5202266,.826),I(-1.289,.403,-1.069,.13,.012,7488811,"oak"),I(-1.289,.413,-1.069,.105,.006,$t,"trim");let re=[[-1.29,.417,-1.07],[-1.78,.398,-1.426],[5.78,.616,-4.27],[-6.087,.98,2.698],[7.61,.582,4.85]],ae=null;function j(b,v,S){let H=S,k=u(...re[S],"Pick up "+v,"pickup",()=>{if(!(ae&&ae!==k))if(!ae)ae=k,k.label="Place "+v;else{let te=new di(0,-.34,-.896).applyQuaternion(t.quaternion).add(t.position),J=1/0;for(let fe=0;fe<re.length;fe++){if(l.some(ze=>ze.a!==k&&ze.spot()===fe))continue;let pe=te.distanceTo(new di(...re[fe]));pe<J&&(H=fe,J=pe)}k.label="Pick up "+v,ae=null}});l.push({a:k,spot:()=>H}),c.push(()=>{ae===k?(b.position.set(.262,-.258,-.601).applyQuaternion(t.quaternion).add(t.position),b.rotation.y=t.rotation.y):b.position.set(...re[H]),k.x=b.position.x,k.y=b.position.y+.09,k.z=b.position.z})}let ue=F(()=>{I(0,.077,0,.074,.151,15324342,"porcelain",.094),I(0,.154,0,.085,.003,3613210,"porcelain"),T(new li(.057,.012,8,19),"porcelain",15717558,sn(.092,.086,0)),T(new li(.09,.005,8,24),"porcelain",16772555,sn(0,.156,0,0,Ut))}),we=new $r({size:.096,transparent:!0,map:s.glow,color:14805493,opacity:.243,depthWrite:!1,blending:Nn}),Ee=new mt,Te=new xt(new Float32Array(72),3);Ee.setAttribute("position",Te),ue.add(new bs(Ee,we)),c.push(b=>{for(let v=0;v<Te.count;v++){let S=(b*.38+v/Te.count)%1;Te.setXYZ(v,.027*Math.cos(v)+.075*S*Math.cos(b*2-S*8),.172+.391*S,Math.sin(v*1.83)*.03+Math.sin(b*2+S*5)*.05*S)}Te.needsUpdate=!0}),j(ue,"coffee",0),j(F(()=>G(0,0,0,10312763,.76)),"vase",1);function de(b,v,S=1,H=0,k=10060144,te=0){let J=.484*S;U(b,v,1.06*S,.91*S,H+.007),I(b,H+J*.5,v,.212*S,J,k,"stone",.269*S,0,0,28),I(b,H+J*.962,v,.271*S,J*.086,k,"stone",.272*S,0,0,32),I(b,H+J,v,.242*S,.013,2893087,"stone");let fe=F(()=>{for(let pe=0;pe<23;pe++){let ze=pe*2.39996+r()*.32,Le=(.069+.319*r())*S,nt=S*(.171+1.17*(1-pe/27))*(1.086-r()*.326),pt=S*(.463+r()*.265),Wn=pt*(te?.181:.262),vt=.218+pe*.054+r()*.366,Bt=(r()-.5)*S*.149,Li=(r()-.5)*S*.128,Oi=[3690795,5336628,5404740,6653002,2905135,3825969][pe%6];w(Bt,0,Li,ze,()=>{P(0,-.025,0,Le*.45,nt*.67,0,.012*S,4937004,"green",.008*S,5),P(Le*.45,nt*.67,0,Le,nt,0,.008*S,6323261,"green",.005*S,5);let gi=new Pt(1,1,7,4),En=gi.attributes.position;for(let xi=0;xi<En.count;xi++){let Qt=En.getX(xi)+.5,ts=En.getY(xi)*2,ns=Wn*Math.sin(It*Qt)**.68*ts;En.setXYZ(xi,Le+pt*(Math.sin(vt)*Qt+Qt*Qt*.255),nt+pt*(Math.cos(vt)*Qt-Qt*Qt*.54)-Math.abs(ns)*.25+.014*S*Math.cos(Qt*17+pe)*ts,ns+pt*Qt*Qt*.173)}gi.computeVertexNormals(),T(gi,"green",Oi,sn(0,0,0)),P(Le,nt,0,Le+pt*Math.sin(vt)*.31,nt+pt*(Math.cos(vt)*.31-.05),.015*pt,.006*S,9150290,"green",.001*S,4)})}});fe.position.set(b,H+J,v),c.push(pe=>{let ze=(e.door+e.window)*(.015+Math.abs(e.wx)*.038);fe.rotation.z=ze*(.65+Math.sin(b+pe*2.3)),fe.rotation.x=ze*(.5+Math.sin(v+pe*1.8))})}de(-8.553,-5.893,1.422),de(-4.614,-5.191,1.079,0,10118221),de(6.423,-5.734,1.26,0,13153697,1),de(3.611,1.904,.842),de(8.522,5.342,1.271,0,6644833,1),de(-8.541,.088,.833,0,14076858),de(-3.62,5.33,.733);function _e(b,v,S=1.641){U(b,v,.851,.811),I(b,.027,v,.206,.052,or,"trim"),I(b,S*.5,v,.022,S,$t,"trim"),I(b,S-.192,v,.036,.232,or,"trim"),I(b,S,v,.31,.373,16637364,"light",.255,0,0,40);for(let H of[-1,1])I(b,S+.184*H,v,.281-.026*H,.013,$t,"trim",.281-.026*H,0,0,40);N(b,S,v,1.471,1.351),N(b,S,v,1.437,1.351,0,Ut),u(b,1.36,v,"Interior lights","lights")}_e(-4.875,.368),_e(5.39,-5.593,1.718),_e(3.697,5.174,1.646),_e(-8.729,-1.79,1.69);let O=$(-4.71,1.551,.346,16757100,8.39),Fe=$(3.79,2.73,-3.072,16763278,12.18);U(4.047,-6.116,2.531,1.108),y(4.085,.202,-6.196,1.971,.354,.622,fi,"oak",.025),y(4.085,.414,-6.196,2.071,.188,.697,13019784,"fabric",.068),q(4.781,.689,-6.341,7831400,-.111,-.641,.456),h(4.077,-6.174,2.01,.626),u(4.021,.737,-6.146,"Sit by window","bench"),I(5.76,.291,-4.489,.14,.535,8476227,"oak",.26),I(5.76,.579,-4.489,.343,.065,13744284,"stone",.343,0,0,32),U(5.76,-4.489,.689,.67),ie(5.674,.615,-4.521,.262,.311,5270376,.293),y(4.313,.434,-3.847,1.771,.771,.472,7816484,"oak",.026);for(let b=0;b<28;b++)y(3.477+.0612*b,.439,-3.598,.038,.67,.037,11629896,"oak");U(4.289,-3.861,2.469,1.053),y(4.313,.847,-3.847,1.892,.061,.551,13418414,"stone",.008);let Ue=wn(512,256,()=>{},!1);p.screen=f({map:Ue}),w(4.067,1.077,-3.851,-.23,()=>{y(0,0,0,.696,.369,.086,fn,"porcelain",.032),_(0,0,.045,.649,.322,Mn,"screen",0)},-.151);let ye=-1;c.push(b=>{if(b-ye<.78)return;ye=b;let v=Ue.image.getContext("2d");v.fillStyle="#112325",v.fillRect(0,0,512,256),v.fillStyle="#9db6b1",v.font="600 19px monospace",v.fillText("MESA  /  WEATHER",22,36),v.fillText(e.clock||"19:30",421,36),v.fillStyle="#f0e8cb",v.font="86px monospace",v.fillText(Math.round(e.temp)+"\xB0C",19,139),v.font="24px monospace",v.fillStyle="#abc9bd",v.fillText("WIND "+Math.round(e.wind*110)+" km/h",292,91),v.fillText("RAIN "+Math.round(e.rain*90)+" mm/h",292,132);for(let S=0;S<57;S++){let H=9+(Math.sin(S*.35+b*.091)+1.13)*15*e.rain+Math.abs(Math.sin(S*2.34))*20*e.wind;v.fillStyle=S===56?"#f8b262":"#77b2b9",v.fillRect(22+S*8.29,226-H,5,H)}Ue.needsUpdate=!0}),G(4.824,.879,-3.849,10708036,.846),h(4.316,-3.849,1.806,.489),u(4.02,1.079,-3.777,"Weather station","station"),w(.04,0,4.544,It,()=>{U(0,0,5.021,1.002),y(0,1.183,-.208,4.284,2.324,.093,5650724,"oak");for(let v of[-2.112,-1.082,1.082,2.112])y(v,1.21,.003,.05,2.392,.502,10116664,"oak");for(let v of[.114,.523,.894,2.384])y(0,v,0,4.273,.056,.531,10379574,"oak");for(let v of[-1,1]){for(let S of[1.281,1.737,2.081])y(v*1.592,S,0,1.041,.041,.528,10184515,"oak");for(let S of[.145,.556,.932,1.309,1.765,2.112]){if(r()<.291){G(v*1.589,S,.034,14334615,.642);continue}let H=-.441;for(;H<.32;){let k=.037+r()*.049,te=.161+r()*.082,J=[6509122,7492681,4416101,7427654,11167820,12494727,8290932,3551790,14665387][Math.floor(r()*9)];y(v*1.589+H+k*.5,S+te*.5,.057,k-.003,te,.253,J),r()<.74&&y(v*1.589+H+k*.5,S+te*.79,.185,k*.72,.016,.004,14202506),H+=k}}y(v*.734,.457,.043,.428,.706,.446,9591605,"oak",.015),y(v*.734,.457,.27,.397,.673,.015,2763049);for(let[S,H]of[[.343,.156],[.651,.071]])I(v*.734,S,.287,H,.018,6182217,"trim",H,Ut,0,24),I(v*.734,S,.307,H*.89,.034,1185046,"frame",H*.93,Ut,0,24),I(v*.734,S,.327,H*.372,.024,8811871,"trim",H*.372,Ut)}y(0,.327,.061,.876,.229,.506,5854800,"frame",.018),y(0,.327,.319,.842,.181,.013,11906719,"trim");for(let v of[-.343,-.242,.302])I(v,.326,.342,v>.2?.064:.037,.042,kt,"trim",v>.2?.064:.037,Ut);y(.027,.339,.328,.291,.069,.013,2634034),_(.013,.349,.336,.238,.009,10479863,"light",0),y(0,.984,0,.837,.113,.435,11566939,"oak",.011),I(-.107,1.052,0,.194,.026,1513498,"frame",.194,0,0,40),I(-.107,1.067,0,.069,.01,$t),P(.263,1.108,-.103,.029,1.078,.041,.009,$t,"trim"),y(0,1.739,-.119,.958,1.136,.053,2762018,"frame"),y(0,1.739,-.087,.911,1.094,.017,16115148),_(0,1.739,-.076,.723,.882,Mn,"art",0),I(1.386,2.721,-.028,.322,.098,or,"trim",.322,Ut,0,44),I(1.386,2.721,.028,.297,.021,15587775,"porcelain",.297,Ut,0,48);for(let v=0;v<12;v++){let S=v*It/6;y(1.386+.257*Math.sin(S),2.721+.257*Math.cos(S),.046,.013,.036,.009,kt,"frame",0,0,0,-S)}let b=new di(1.386,2.721,.053).applyMatrix4(m);for(let v=0;v<3;v++){let S=F(()=>y(0,v===0?.075:.11,0,v===2?.005:.012,v===0?.151:.218,.008,v===2?9845018:kt,"frame"));S.position.copy(b),S.position.z-=.008*v,S.rotation.y=It,c.push(H=>S.rotation.z=-2*It*(v===0?e.time/12:v===1?e.time:H/60%1))}}),h(.039,4.544,4.31,.566),u(.046,.89,4.188,"Stereo","stereo"),w(6.117,0,4.183,It,()=>{U(0,.012,3.792,3.923,.039),y(0,.021,.036,3.679,.032,3.231,Mn,"rug"),y(0,1.116,-1.323,3.972,2.23,.146,6833449,"oak");for(let b=0;b<61;b++)y(-1.951+b*.065,1.114,-1.204,.036,2.231,.066,12223569,"oak");y(0,.668,-1.129,2.459,1.023,.177,10786440,"fabric",.074),y(0,.191,.049,2.326,.304,2.311,fi,"oak",.032),y(0,.418,.062,2.185,.287,2.261,15260617,"fabric",.097),y(0,.577,.402,2.387,.258,1.781,16183012,"fabric",.126);for(let b of[1,-1])y(b*.527,.769,-.81,.987,.364,.51,Mn,"fabric",.175,0,-.237),q(b*.445,.853,-.551,12231558,b*.166,.046,.671),y(b*1.529,.292,-.688,.599,.503,.605,9659457,"oak",.024),y(b*1.529,.553,-.688,.633,.047,.638,14601403,"stone"),y(b*1.529,.379,-.375,.14,.024,.031,$t,"trim");y(.097,.731,.841,2.421,.096,.681,5594965,"fabric",.039),y(1.286,.549,.846,.057,.414,.681,5594965,"fabric",.026),G(-1.522,.578,-.73,14991010,.879),ie(1.533,.578,-.732,.239,.289,9863281,-.21),y(0,1.731,-1.137,.774,.928,.077,fn,"frame"),_(0,1.731,-1.096,.719,.874,Mn,"art",0)}),h(6.113,4.189,2.299,2.276),h(6.113,5.213,3.866,.649),u(6.112,.713,3.307,"Lie down","bed"),w(-7.179,0,5.587,It,()=>{U(0,-.015,4.971,1.543),y(0,1.031,-.33,4.19,2.054,.137,9402978,"stone"),y(.369,.459,.078,3.501,.893,.649,fi,"oak");for(let b=0;b<6;b++){let v=-1.059+.57*b;y(v,.484,.411,.561,.793,.042,12355160,"oak",.006),y(v,.779,.449,.219,.017,.039,$t,"trim"),y(v,1.911,.014,.562,.677,.623,7693912,"oak",.006)}y(.363,.933,.065,3.534,.079,.889,15127739,"stone",.009),y(.36,1.565,.197,3.398,.019,.013,16771259,"light"),y(-1.694,1.145,.06,.817,2.285,.899,3421495,"frame",.029);for(let b of[-1,1])y(-1.694+.191*b,1.494,.521,.381,1.493,.033,10131085,"frame",.008),y(-1.694+.05*b,1.431,.551,.024,.633,.049,$t,"trim",.008);y(-1.694,.383,.521,.764,.679,.033,10131085,"frame",.008),y(-1.694,.621,.563,.598,.026,.053,$t,"trim",.007),y(.681,.982,.113,.798,.017,.533,9275778,"frame",.007),y(.681,.996,.113,.754,.017,.498,2565667,"frame",.008),I(.694,1.113,-.166,.026,.291,$t,"trim"),P(.694,1.257,-.164,.694,1.257,.084,.019,$t,"trim"),I(.694,1.225,.089,.023,.079,$t,"trim"),y(-.708,.978,.117,.792,.019,.568,2105117,"porcelain");for(let b of[-.903,-.531])for(let v of[-.016,.259])T(new li(.119,.002,5,22),"frame",10655879,sn(b,.989,v,0,Ut));for(let b=0;b<4;b++){let v=1.38+b*.17,S=r()*.14+.156;I(v,.977+S/2,.173,.068,S,14538175,"porcelain"),I(v,.986+S,.173,.076,.024,fi,"oak")}}),h(-7.121,5.531,4.134,.973),U(-7.144,2.686,5.022,1.837),y(-7.149,.472,2.621,3.953,.883,.893,8538150,"oak",.011),y(-7.149,.929,2.6,4.061,.101,1.18,16048067,"stone",.013);for(let b=0;b<73;b++)y(-9.07+b*.053,.486,2.163,.033,.81,.042,11962200,"oak");for(let b of[-8.241,-7.187,-6.133]){U(b,1.637,.672,.682),I(b,.722,1.637,.262,.071,12355676,"oak",.253),I(b,.791,1.637,.24,.084,11965813,"fabric",.236),T(new li(.188,.016,6,21),"trim",$t,sn(b,.287,1.637,0,Ut));for(let v=0;v<3;v++){let S=Math.cos(v*2*It/3),H=Math.sin(v*2*It/3);P(b+.246*S,.023,1.637+.246*H,b+.125*S,.687,1.637+.125*H,.018,kt,"frame")}I(b,3.247,2.67,.006,1.454,kt,"frame"),I(b,2.51,2.67,.211,.278,4735033,"frame",.084,0,0,28),I(b,2.371,2.67,.208,.009,16768409,"light"),N(b,2.347,2.67,1.41,.917)}h(-7.149,2.609,4.056,1.172),h(-7.158,1.631,2.736,.492),I(-7.378,1.052,2.562,.107,.133,Ah,"porcelain",.261);for(let b=0;b<8;b++){let v=2*b*It/7;E(-7.378+.182*Math.sin(v),1.143+r()*.037,2.562+.14*Math.cos(v),.073,.065,.068,b%2?12478503:9015353,"porcelain")}de(-8.671,2.584,.366,.985,9211255,1);let Me=F(()=>{ee(6.102,-8.654,2.618,12104864),ee(8.462,-8.627,-2.58,12104864),I(7.298,.267,-8.528,.234,.476,9790012,"oak",.147),I(7.298,.527,-8.528,.49,.061,14074780,"stone",.49,0,0,26),G(7.338,.56,-8.511,6776148,.738)});h(6.102,-8.654,1,1),h(8.462,-8.627,1,1),c.push(b=>{let v=Math.max(0,e.level-.16);Me.position.y=v+.054*Math.min(v,1)*Math.sin(2.43*b),Me.position.x=(Math.min(v,1)*.57+Math.max(e.wind-.824,0)*2)*e.wx,Me.position.z=Math.min(v,1)*Math.min(0,e.wz)});let We=F(()=>{I(0,-.141,0,.006,.282,$t,"trim"),I(0,-.289,0,.174,.024,or,"trim");for(let b=0;b<6;b++){let v=b*It/3,S=.135*Math.cos(v),H=.135*Math.sin(v),k=.279+.034*b;I(S,-.356,H,.003,.167,or,"trim"),I(S,-.431-k*.5,H,.021,k,$t,"trim",.021,0,0,12)}I(0,-.641,0,.003,.691,or,"trim"),I(0,-.618,0,.063,.039,$t,"trim"),y(0,-1.041,0,.091,.169,.01,or,"trim",.004)});We.position.set(5.29,3.883,-9.782),c.push(b=>{We.rotation.z=-.347*e.wx*(.77+.42*Math.sin(3.31*b)),We.rotation.x=.33*e.wz*(.81+.38*Math.sin(3.77*b));let v=e.broken?Math.min(1,e.breakAge/.91):0;We.position.y=3.883-3.73*v*v+.17*v,We.rotation.x+=v*1.36,We.rotation.y=v>=1?.71:b*.27});let He=F(()=>{P(-1.2,0,.07,-.33,.16,-.04,.059,6308651,"oak",.046),P(-.33,.16,-.04,1.17,.04,.16,.045,6308651,"oak",.015);for(let v=0;v<12;v++){let S=-.94+.153*v,H=v%2?1:-1,k=.26+Math.sin(v*6.14+1)*.16,te=.16-.095*Math.abs(S+.25);P(S,te,.08,S+.32,.14+.12*Math.abs(Math.sin(v*4.5)),H*k,.022,6308651,"oak",.007);for(let J=0;J<8;J++){let fe=H*(.04+J*k/8),pe=S+J*.04;P(pe,te+.05,fe,pe+.14,.2+.13*Math.cos(v+J*3),fe+.08*H,.017,J%3?4280618:6517049,"green",.001,4)}}});c.push(b=>{if(He.visible=e.broken,!e.broken)return;let v=Math.min(1,e.breakAge/.87),S=Math.min(1,Math.max(0,e.level-.1));He.position.set(-4.95+v*1.3+S*Math.sin(b*.61),Math.max(.02,e.level+.008)+4.43*(1-v*v),-11.1+v*2.83+S*Math.sin(b*.72)),He.rotation.set(.24*(1-v),.84-.46*v,.56*(1-v))});let D={value:0},A=new Ge(1,.49,.226),ne=[[-4.84,1.35,.29,1.13],[5.39,1.691,-5.593,.77],[3.697,1.65,5.174,.861],[-8.729,1.69,-1.79,.614],[-7.1,2.277,2.65,2.8],[0,3.181,4.36,2.34],[-7.63,3.499,5.4,1.507],[7.489,3.59,4.269,1.621],[.08,2.974,-5.628,1.326]];for(let b of Object.values(p))b.isMeshStandardMaterial&&(b.onBeforeCompile=v=>{v.uniforms.lumens=D,v.vertexShader=`attribute vec3 indirect; varying vec3 bounce;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bounce=indirect;`),v.fragmentShader=`uniform float lumens; varying vec3 bounce;
`+v.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse += diffuseColor.rgb * bounce * lumens;`)});let le=wn(1024,256,b=>{b.fillStyle="#000",b.fillRect(0,0,1024,256)},!1);le.colorSpace=Hn,le.anisotropy=1,le.generateMipmaps=!1,le.minFilter=gt;let he={footfalls:{value:le},covering:{value:new it},weatherTime:{value:0},deckLight:{value:new Ge}},ce=0,be=0,ge=1,xe=0,De=0,me=-99,Ie=-99;function Pe(b,v){let S=le.image.getContext("2d"),H=t.position.x,k=t.position.z,te=Math.hypot(H-ce,k-be);te>.462&&(!e.free&&t.position.y<2.36&&t.position.y>.807&&te<1.288&&Math.abs(H)<9.965&&k<-5.1&&k>-10.19&&(e.wet>.084||e.snow>.047)&&(S.save(),S.translate(512+H*51.2,128+(k+7.5)*51.2),S.rotate(Math.atan2(k-be,H-ce)+Ut),ge=-ge,S.translate(ge*5.82,0),S.rotate(ge*.144),S.fillStyle="#ffffffaa",S.beginPath(),S.ellipse(0,-2.61,2.868,4.422,0,0,2*It),S.fill(),S.beginPath(),S.ellipse(0,4.35,2.393,2.793,0,0,2*It),S.fill(),S.restore(),le.needsUpdate=!0,me=v),ce=H,be=k),v-me<82&&v-Ie>.51&&(S.fillStyle="rgba(0,0,0,"+(.035+e.rain*.055)+")",S.fillRect(0,0,1024,256),Ie=v,le.needsUpdate=!0);let J=e.rain*Math.max(0,e.wz);xe+=b*(J*e.door*(1-xe)-xe*.052),De+=b*(J*Math.max(e.window,e.broken?.27:0)*(1-De)-De*.068),he.covering.value.set(e.wet,e.snow,xe,De),he.weatherTime.value=v,he.deckLight.value.setRGB(.19,.264,.31).multiplyScalar(.124+.67*e.day+1.75*e.flash)}function Ve(b,v){Object.assign(b.uniforms,he),b.vertexShader=`varying vec3 woodPos;
`+b.vertexShader.replace("#include <project_vertex>",`woodPos=position;
#include <project_vertex>`),b.fragmentShader=`
   varying vec3 woodPos;
   uniform sampler2D footfalls;
   uniform vec4 covering;
   uniform vec3 deckLight;
   `+b.fragmentShader.replace("#include <roughnessmap_fragment>",`
   #include <roughnessmap_fragment>
   float moisture=0., snowLevel=0.;
   if (woodPos.y<=.001&&woodPos.z< -4.81) {
    vec2 foot=vec2(.5+woodPos.x*.05,.5-(woodPos.z+7.5)*.2);
    float track=texture2D(footfalls,foot).r;
    float rough=texture2D(map,woodPos.xz*.22).g;
    ${v?`
     float openSky=1.-smoothstep(4.69,5.62,woodPos.x);
     moisture=covering.x*(.191+.809*openSky);
     snowLevel=smoothstep(.1,1.,covering.y*2.61+rough*.52-.36)*openSky;
     moisture=clamp(moisture*(.873+.31*rough),0.,1.);
     diffuseColor.rgb*=1.-.56*moisture;
     roughnessFactor=mix(.71,.128,moisture);
    `:`
     float port=length((woodPos.xz-vec2(1.25,-7.02))*vec2(.638,.651));
     float hatch=length((woodPos.xz-vec2(-3.75,-7.21))*vec2(.81,.96));
     float fog=covering.z*(1.-smoothstep(.18,.941,port-.223*rough))+covering.w*(1.-smoothstep(.12,.91,hatch-.28*rough));
     moisture=smoothstep(.19,.781,fog);
     roughnessFactor=mix(roughnessFactor,.101,moisture);
     diffuseColor.rgb*=1.-.399*moisture;
    `}
    snowLevel*=1.-smoothstep(.0,.71,track);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.57,.632,.679)*(1.+rough*.156),snowLevel);
    diffuseColor.rgb*=1.-.46*track*covering.x;
    roughnessFactor=mix(roughnessFactor,.81,snowLevel);
   }
   `).replace("#include <opaque_fragment>",`
   float skySpec=pow(clamp(1.-dot(normal,normalize(vViewPosition)),0.,1.),3.);
   outgoingLight+=deckLight*skySpec*moisture*(1.-snowLevel);
   #include <opaque_fragment>
   `)}for(let b of[p.deck,p.floor]){let v=b.onBeforeCompile;b.onBeforeCompile=S=>{v(S),Ve(S,b===p.deck)},b.customProgramCacheKey=()=>b===p.deck?"deck":"floor"}function Ae(b){let{position:v,normal:S}=b.geometry.attributes,H=new Float32Array(v.count*3),k=new di,te=new di,J=new di;for(let fe=0;fe<v.count;fe++){k.fromBufferAttribute(v,fe).applyMatrix4(b.matrixWorld),te.fromBufferAttribute(S,fe).transformDirection(b.matrixWorld);let pe=.053;for(let ze=0;ze<ne.length;ze++){let Le=ne[ze];J.set(Le[0],Le[1],Le[2]).sub(k);let nt=.56+J.lengthSq();nt<39&&(pe+=Le[3]*(.29+.72*Math.max(0,te.dot(J.normalize())))/nt)}H[fe*3]=pe*A.r,H[fe*3+1]=pe*A.g,H[fe*3+2]=pe*A.b}b.geometry.setAttribute("indirect",new xt(H,3))}for(let{parent:b,material:v,key:S,geoms:H}of M.values()){let k=H.length===1?H[0]:Ih(H,!1),te=new et(k,v);b.add(te),te.receiveShadow=v.isMeshStandardMaterial,te.castShadow=b===i&&["floor","oak","stone","fabric","frame"].includes(S),v.isMeshStandardMaterial&&(te.updateWorldMatrix(!0,!1),Ae(te))}M.clear();let Ze=Tg(i,e,r);function X(b,v){Ze(b,v),Pe(b,v);for(let H=0;H<c.length;H++)c[H](v);let S=e.outage?0:e.lights;D.value=S,p.light.color.setRGB(.095+3.1*S,.076+2.31*S,.052+1.36*S),p.halo.color.setScalar(S*.63),O.intensity=3.35*S,Fe.intensity=8.75*S,p.screen.color.setScalar(.497+S*.647)}return{update:X,colliders:o,actions:a}}function Tg(i,e,t){let n={stamp:{value:0},wind:{value:new Oe},wet:{value:0},fall:{value:0},spill:{value:0},splash:{value:0},flood:{value:0},hail:{value:0},glow:{value:new Ge},density:{value:1}},r=`
  uniform vec2 wind;
  uniform float stamp, wet, fall, spill, splash, flood, hail, density;
  uniform vec3 glow;
  varying vec2 st;
  varying float alpha;
  float chaos(float x){return fract(sin(x)*13837.531);}
 `;function s(c,h,u,d){let f=new Pn,p=new Pt(1,1);f.setIndex(p.index),f.setAttribute("position",p.attributes.position),f.setAttribute("uv",p.attributes.uv);let x=new Float32Array(c*4);for(let M=0;M<c;M++)x.set(h(M),M*4);f.setAttribute("data",new Kt(x,4)),f.instanceCount=c;let g=new at({vertexShader:"attribute vec4 data;"+r+u,fragmentShader:r+d,uniforms:n,transparent:!0,depthWrite:!1,side:ft,blending:Nn});g.forceSinglePass=!0;let m=new et(f,g);return m.frustumCulled=!1,i.add(m),m}let o=s(666,c=>{let h,u,d=c%4;return d===0&&(h=-9.94+t()*14.83,u=-7.425),d===1&&(h=-9.97+t()*19.94,u=7.425),d===2&&(h=t()<.5?10.427:-10.427,u=t()*13.5-6.75),d===3&&(h=t()<.68?-9.94+t()*14.86:4.81+t()*5.28,u=h>=4.81?-10.191:-7.425),c%9===0&&(h=[-7.65,-1.87,1.514,2.79,4.53][c%5]+(t()-.5)*.263,u=-7.428),[h,u,t(),c%9===0?t()*.26:t()]},`
  void main(){
   float x=data.x,z=data.y,q=data.z, e=data.w;
   float drain=clamp(spill*1.12-.35,0.,1.);
   float burst=smoothstep(e,e+.19,drain)*smoothstep(.04,.64,.47+.49*sin(.67*stamp+13.*x+3.*z));
   float sparse=.3+.7*wet;
   float live=smoothstep(e-.05,e+.1,wet)*sparse;
   if(live<.001){gl_Position=vec4(-3.,0.,0.,1.);return;}
   float t=fract(stamp*(.69+q*.46)+q*761.);
   float deck=step(z,-6.)*step(-10.11,z)*step(abs(x),10.);
   float bottom=max(flood,mix(-.38,-.021,deck));
   float y0=mix(3.99,3.867,step(z,-10.));
   float len=mix(.032+t*.19,2.61,burst);
   float y=mix(y0,bottom,t*t+position.y*len*.206);
   float dx=clamp((y0-y)*.235,0.,1.);
   vec3 p=vec3(x,clamp(y,min(bottom,y0),y0),z);
   p.xz+=wind*(dx*dx*.25)+vec2(.009,.012)*sin(stamp*12.+30.*q-dx*21.)*dx;
   p.xz=mix(p.xz,data.xy,smoothstep(.45,.9,dot(wind,wind))*dx*.68);
   vec4 camera=viewMatrix*vec4(p,1.);
   camera.x+=position.x*(.004+.008*q+burst*(.015+e*.043));
   alpha=live*(.084+q*.223)*step(y,y0)*step(bottom,y);
   st=uv;gl_Position=projectionMatrix*camera;
  }`,`
  void main(){
   float c=1.-smoothstep(.06,.51,abs(st.x-.5));
   c*=smoothstep(.0,.12,st.y)*(1.-smoothstep(.73,1.,st.y));
   gl_FragColor=vec4(glow,c*alpha);
  }`),a=s(1900,c=>{let h=c%5,u=t()*20-10,d=t()*14-7,f=4.226;return h===0||h===1?(u=t()*14.89-9.95,d=-7.455-t()*2.52,f=-.018):h===2?(u=t()*9.91-4.95,d=t()*6.89-3.445,f=4.006):h===3&&t()<.34?(u=t()*4.89+5,d=-7.4-t()*2.67,f=4.088):Math.abs(u)<5&&Math.abs(d)<3.5&&(f=4.006),[u,f,d,t()]},`
  void main(){
   float seed=data.w;
   float life=stamp*(1.7+seed*1.73)+seed*710.;
   float cycle=floor(life),u=fract(life);
   float hash=chaos(cycle*3.624+seed*711.);
   alpha=smoothstep(hash-.21,hash+.08,splash*fall*.963)*(1.-u)*step(flood,data.y);
   if(alpha<.001){gl_Position=vec4(3.,0.,0.,1.);return;}
   float t=chaos(hash*2.46+71.*seed);
   vec3 p=data.xyz;
   vec2 dir=vec2(cos(seed*139.),sin(seed*139.));
   p.xz+=dir*(.123*t+.078*u)+wind*u*.107;
   p.y+=(.025+.097*t+hail*.137)*u*(4.-4.*u);
   vec4 camera=viewMatrix*vec4(p,1.);
   float radius=mix(.024,.035,hail)*(.67+t);
   camera.xy+=position.xy*radius*vec2(.77,1.32);
   alpha*=.25+hail*.23+t*.33;
   st=uv;gl_Position=projectionMatrix*camera;
  }`,`
  void main(){
   float c=1.-smoothstep(.15,.5,length(st-.5));
   gl_FragColor=vec4(glow,alpha*c);
  }`),l=.2*e.rain;return(c,h)=>{let u=e.precip==="Snow"?0:e.rain;l+=(u-l)*(1-Math.exp(-c*(u>l?1.72:.171))),n.wind.value.set(e.wx,e.wz),n.stamp.value=h,n.wet.value=Math.min(1,(l*.85+.034*e.wet)*e.runoff),n.fall.value=u*e.density,n.spill.value=l*e.overflow*e.runoff,n.splash.value=e.splash,n.flood.value=e.level,n.hail.value=e.precip==="Hail"?1:0,n.glow.value.setRGB(.61,.793,1).multiplyScalar(.184+e.day*.771+e.flash*1.79),o.visible=n.wet.value>.005&&e.level<4,a.visible=u*e.splash>.006&&e.level<4.23;let d=[.43,.71,.88,1][e.quality];o.geometry.instanceCount=Math.floor(666*d),a.geometry.instanceCount=Math.floor(1900*d)}}var Rh="./assets/surfaces/foliage.webp";var Ph="./assets/surfaces/fir_bark.jpg";var Uh="./assets/surfaces/rock_face_03.jpg";var Dn=2*Math.PI,Hh=i=>Math.max(0,Math.min(1,i)),$i=(i,e,t)=>i+(e-i)*t,Qs=i=>i*i*(3-2*i),Tn=(i,e,t)=>Qs(Hh((t-i)/(e-i)));function Xa(i){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}var Di=Float32Array.from({length:65536},Xa(392822));function Vn(i,e){let t=Math.floor(i),n=Math.floor(e),r=(t&255)+((n&255)<<8),s=(t+1&255)+((n&255)<<8);return i=Qs(i-t),e=Qs(e-n),$i($i(Di[r],Di[s],i),$i(Di[r+256&65535],Di[s+256&65535],i),e)}function Bn(i,e,t=4){let n=.55,r=0;for(let s=0;s<t;s++){r+=n*Vn(i,e),n*=.51;let o=i*1.6+e*1.27;e=1.6*e-1.27*i+8,i=o+9}return r}var Ht=(i,e,t)=>new V(i,e,t);function Sg(i=512){let e=new Uint8Array(i*i*4),t=Xa(2221);for(let r=0,s=0;r<i;r++)for(let o=0;o<i;o++){let a=o/i,l=r/i,c=0,h=4,u=.42;for(let d=0;d<7;d++){let f=a*h,p=l*h,x=Qs(f-Math.floor(f)),g=Qs(p-Math.floor(p)),m=Math.floor(f),M=Math.floor(p),T=(m+1)%h,w=(M+1)%h;c+=u*$i($i(Di[(m+M*256)%65536],Di[(T+M*256)%65536],x),$i(Di[(m+w*256)%65536],Di[(T+w*256)%65536],x),g),u*=.62,h*=2}e[s++]=Hh(c*.88+.17*t())*255,e[s++]=t()*255,e[s++]=t()*255,e[s++]=255}let n=new nn(e,i,i);return n.wrapS=n.wrapT=un,n.generateMipmaps=!0,n.magFilter=gt,n.minFilter=Un,n.needsUpdate=!0,n}function Rg(){let i=new Hi().load(Rh);return i.colorSpace=Rt,i.anisotropy=1,i}var ar=`
  uniform vec3 uSun, uBolt, uSky, uMist;
  uniform vec2 uWind;
  uniform float uDay,uFlash,uTime,uCloud,uWet,uSnow,uFog,uTrees,uGrass,uLevel,uRain,uSunGain,uMoonGain;
  uniform sampler2D uNoise;
  vec3 lighting(vec3 n,float scatter){
    float sun=max(0.,dot(uSun,n));
    float bolt=max(.0,dot(uBolt,n));
    vec3 sky=mix(vec3(.031,.057,.123)*(.27+.73*uMoonGain),vec3(.36,.425,.47),uDay)*(.48+.52*max(0.,n.y))*(1.-.36*uCloud);
    vec3 sunlight=mix(vec3(1.,.38,.10),vec3(1.,.93,.76),smoothstep(-.045,.49,uSun.y));
    vec3 dir=sunlight*uSunGain*uDay*(1.-uCloud*.91)*(sun+.23*scatter);
    vec3 rim=vec3(.58,.79,1.0)*uFlash*(.24+.7*bolt+scatter*.18);
    return sky+dir+rim;
  }
  vec3 haze(vec3 c,vec3 p){
    float d=distance(cameraPosition,p);
    float h=exp(-max(0.,p.y-6.)*.018);
    float g=d*uFog*(.61+.39*h);
    float mist=smoothstep(27.,200.,d)*(.23+.17*uCloud)*h;
    return mix(c,uMist,1.-exp(-g*g-mist));
  }
`,Qr=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function Pg(i){let e=i===6,t=i===3,n=i===2,r=i===5,s=i===1;function o(l,c){return n||t?c+15.5+2.5*Math.sin(l*.25)+l*l*.005:r||e?5e3:Math.abs(c+21.5-2.5*Math.sin(.165*l)-1.4*Math.sin(.286*l+.7))-(2.2+.75*Math.sin(l*.398+.63))}function a(l,c){if(r)return Math.max(Math.abs(l),Math.abs(c))<=19?-.38:-78;let h=Math.hypot(l,c),u=Tn(11,19,h),d=o(l,c),f=Bn(l*.31,c*.31,3)-.48,p=-.38+.31*f+.13*(Vn(l*1.5,c*1.5)-.5);p=$i(-.38,p,Tn(0,1.6,Math.max(Math.abs(l)-10,Math.abs(c)-7,-.2)));let x=Bn(l*.037,c*.037,4),g=3*(x-.41)+.25;if(e&&(g*=.64),p+=u*Math.max(-.06,g)*Tn(0,7,d),d<1.1&&(p=$i(-1.85-.3*f,p,Tn(-1.65,1.1,d))),h<29)return p;if(e)return p+Tn(30,135,h)*(21*(Bn(.013*l,.013*c)-.13));if(t&&c<-15)return Math.min(p,-2.1);let m=Math.max(0,Bn(l*.028,c*.028)-.33)*16,M=Tn(30,60,h);if(p+=m*M*Tn(159,78,h)*Tn(0,7,d),n&&c<-12&&h<59)return p;let T=h+25*(x-.48),w=l/h,F=.47+.53*Tn(.04,.77,Math.abs(w+.06)),y=Bn(l*.018+71,c*.018+19,5),I=1-Math.abs(y-.5)*1.9,P=Tn(55,136,T)*(21+67*(x-.47)+14*I)*F;P*=.8+.2*Math.cos((T-109)*.14);let E=Tn(119,209,T)*(21+28*I*I+59*(Bn(l*.023+812,c*.025+83,5)-.49)),_=Tn(207,358,h)*(108+49*I*I+112*(x-.49));return p+.44*P+.18*E+.094*_}return{river:o,height:a}}function Ug(){let i=[],e=[];for(let r=0;r<2;r++){let s=i.length/3;for(let o=-9;o<=1;o++)for(let a=0;a<=752;a++){let l=a*Dn/752,c=Math.sin(l),h=-Math.cos(l),u=c+r*10,d=h+r*17,f=1-Math.abs(o)/9,p=1-Math.abs(Bn(u*5.6+31,d*5.6,6)-.49)*2.09,x=Bn(u*2.7,d*2.7)-.48,g=Bn(u*22+f*.9,d*22+f,5)-.5,m=22+22*p+38*x+11*g,M=1-Math.abs(Vn(u*49,d*44)-.52)*2.3;m+=4.94*M+2.4*(Vn(d*152,u*143)-.5);let T=194+r*85+59*x+10*g+o*5.7,w=m*(1+r*.55)*Math.pow(f,1.04)-7.4+g*8.9;o>0&&(w-=21),i.push(T*c,w,T*h);let F=i.length/3-1;a&&o>-9&&e.push(F-752-2,F-752-1,F,F-752-2,F,F-1)}}let n=new mt;return n.setAttribute("position",new Ye(i,3)),n.setIndex(e),n.computeVertexNormals(),n}function Hg(i,e){let t=[],n=[],r=[],s=[];for(let l=-96;l<=96;l++){let c=Math.abs(l),h=Math.min(22,c*.4),u=Math.max(0,c-55);s.push(Math.sign(l)*(h+Math.expm1(u*.0988)*10))}e&&s.splice(0,s.length,-19,19);let o=s.length;for(let l=0;l<o;l++)for(let c=0;c<o;c++){let h=s[c],u=s[l],d=l*o+c,f=i(h,u);t.push(h,f,u),n.push(h*.2,u*.2),c&&l&&r.push(d-o-1,d-1,d,d-o-1,d,d-o)}let a=new mt;return a.setAttribute("position",new Ye(t,3)),a.setAttribute("uv",new Ye(n,2)),a.setIndex(r),a.computeVertexNormals(),a}function Fg(i){return new at({uniforms:i,vertexShader:`
    varying vec3 pos, norm;
    void main(){
      pos=position;norm=normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,fragmentShader:ar+`
    varying vec3 pos,norm;
    uniform float uCity, uSnowline, uTropical;
    uniform sampler2D uGround,uRock,uContact;
    void main(){
      vec2 uv=pos.xz+vec2(.6,1.)*pos.y;
      vec3 grain=texture2D(uNoise,uv*.16).rgb;
      float fine=texture2D(uNoise,uv*.86).r;
      float med=texture2D(uNoise,uv*.041).r;
      float rock=texture2D(uNoise,(pos.xz+pos.y*.25)*.013).r;
      float d=length(pos.xz);
      float a=smoothstep(10.,180.,d);
      float gravel=(grain.r-.5)*.52+(med-.5)*.44+(grain.g-.5)*.2;
      vec3 n=normalize(norm+vec3(grain.b-.5,0.,grain.g-.5)*mix(.72,.19,smoothstep(5.,40.,d)));
      float snow=smoothstep(uSnowline-2.,uSnowline+4.,pos.y+(med-.5)*14.+(rock-.5)*19.+(norm.y-.85)*19.);
      snow=mix(snow,1.,smoothstep(.12,.71,uSnow+.42*(med-.5)+.23*(norm.y-.77)));
      float cliff=smoothstep(.06,.43,1.-norm.y+gravel*.40);
      float soil=smoothstep(.55,.68,med+gravel*.42);
      vec3 dirt=vec3(.137,.094,.054);
      vec3 turf=mix(vec3(.041,.080,.022),vec3(.218,.248,.068),smoothstep(.26,.71,med+.16*gravel));
      turf=mix(turf,vec3(.044,.118,.049),uTropical*.57);
      vec3 col=mix(turf,dirt,max(soil,1.-smoothstep(-.59,-.38,pos.y))*.89);
      vec3 photo=texture2D(uGround,pos.xz*.15).rgb;
      col=mix(col,col*(.36+photo.g*3.86)+photo*vec3(.105,.34,.098),.94);
      col=mix(col,vec3(.026,.063,.048)*(.6+rock),smoothstep(41.,112.,d));
      float stoneShade=rock+.25*grain.r+.14*med;
      vec2 wall=vec2(pos.x-pos.z*.38,-pos.y*.92+pos.z*.19);
      vec3 rockface=texture2D(uRock,wall*.039).rgb;
      vec3 mountains=mix(vec3(.047,.064,.09),vec3(.31,.32,.355),smoothstep(.46,.94,stoneShade))*(.41+5.01*rockface.g);
      float deposition=smoothstep(.096,.256,rockface.g+.172*(n.y-.65)+.019*(med-.5));
      snow*=mix(1.,deposition,smoothstep(12.,24.,pos.y));
      n=normalize(n+vec3(rockface.r-.18,rockface.g-.19,rockface.b-.18)*1.28*smoothstep(8.,26.,pos.y));
      col=mix(col,mountains,max(cliff,smoothstep(10.,19.,pos.y+(rock-.5)*11.)));
      if(uCity>.5){
        vec2 tile=fract(pos.xz*.64);
        col=vec3(.18,.158,.143)*(.57+.40*smoothstep(.004,.015,min(tile.x,tile.y)));snow*=.7;
      }
      col*=max(.065,.93+gravel*1.8+(fine-.5)*.98);
      col*=1.-uWet*(.36+.19*grain.r);
      col=mix(col,vec3(.78,.846,.902)*(.77+.26*rock+.12*grain.r),snow);
      // A little contact occlusion along the foundation.
      float ao=smoothstep(.0,1.1,max(abs(pos.x)-10.,abs(pos.z+.94)-8.));
      col*=.46+.54*ao;
      vec2 contactUV=pos.xz/96.+.5;
      float contact=texture2D(uContact,clamp(contactUV,.0,1.)).r;
      col*=mix(contact,1.,smoothstep(43.,48.,max(abs(pos.x),abs(pos.z))));
      col*=1.-smoothstep(7.,25.,pos.y)*(.67-.59*abs(dot(n,normalize(vec3(.51,.82,.61)))));
      col*=1.+smoothstep(14.,35.,pos.y)*(rockface.g-.18)*1.18;
      vec3 view=normalize(cameraPosition-pos);
      vec3 highlight=(uSky*.033+vec3(.083,.088,.1)*uFlash)*uWet*pow(1.-max(.0,dot(view,n)),2.);
      vec3 lit=col*lighting(n,0.)+highlight;
      gl_FragColor=vec4(haze(lit,pos),1.);
    `+Qr+"}"})}function vc(i,e){let t=e==="blade",n=e==="card";return new at({uniforms:i,side:ft,defines:{BLADE:+t,CARD:+n},vertexShader:ar+`
    attribute vec3 tint;
    varying vec3 lit;
    varying vec2 vTex;
    varying float frost;
    #if BLADE
      attribute vec4 tuft;
      attribute vec2 side;
    #else
      attribute vec3 flex;
    #endif
    void main(){
      vec3 p=position;
      float accent=1.;
      #if BLADE
        float h=position.y;
        mat2 spin=mat2(side.x,side.y,-side.y,side.x);
        vec2 across=spin*normal.xz;
        p.xz=tuft.xz+spin*uv+position.x*across;
        p.y=tuft.y+tuft.w*h*normal.y;
        p.xz+=h*h*vec2(-across.y,across.x)*tuft.w*26.;
        vec2 player=tuft.xz-cameraPosition.xz;
        float press=(1.-smoothstep(.03,.36,length(player)))*(1.-smoothstep(1.9,2.5,cameraPosition.y-tuft.y));
        p.xz+=player*h*press*.86;p.y-=tuft.w*press*h*.7;
        vec3 hinge=vec3(tuft.xz,-tuft.w*h*h*.81);
        accent=.52+.81*h;
      #else
        vec3 hinge=flex;
      #endif
      vec2 root=hinge.xy;
      float k=dot(root,vec2(.84,.51))*.48;
      float w=sin(k-uTime*2.69)*.33+sin(.5*k+root.y*.6-uTime*3.47)*.17;
      float wave=sin(dot(root,uWind)*.53-uTime*2.65+sin(k*.35))* .31;
      float sh=hinge.z<0.?uGrass:uTrees;
      float wig=sin(p.x*5.6+p.z*4.1+uTime*6.7)*.08;
      float leverage=abs(hinge.z)*sh*(.6+w*.37+wave+wig);
      p.xz+=leverage*(uWind+vec2(.07,.09)*w);
      p.y-=abs(leverage)*length(uWind)*.29;
      if(hinge.z<0.) p.y-=abs(hinge.z)*(.09*uWet+.26*uSnow);
      vTex=uv;
      #if BLADE
        vec3 n=normalize(vec3(across.x*45.,.85,across.y*45.));
      #elif CARD
        vec3 n=normalize(vec3((p.x-root.x)*.27,.76,(p.z-root.y)*.27));
      #else
        vec3 n=normal;
      #endif
      vec3 c=tint*accent;
      frost=smoothstep(.1,.88,uSnow*.89+(n.y-.7)*.65);
      #if CARD
        frost*=hinge.z<0.?.89:.47;
      #elif !BLADE
        frost*=.11;
      #endif
      float flash=uFlash*.25;
      c*=mix(vec3(1.),vec3(.71,.78,.82),uWet);
      c=mix(c,vec3(.68,.77,.86)*accent,frost);
      #if BLADE
        float spec=pow(max(0.,dot(normalize(cameraPosition-p),reflect(-uSun,n))),24.)*uWet;
        c+=vec3(.29,.36,.29)*spec*(.3+uDay);
      #endif
      vec3 color=c*lighting(n,.52);
      lit=haze(color,p);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`
      uniform sampler2D uAtlas,uNoise,uBark;
      varying vec3 lit;
      varying vec2 vTex;
      varying float frost;
      void main(){
        vec3 c=lit;
        #if CARD
          vec4 a=texture2D(uAtlas,vTex,-.38);
          if(a.a<.32)discard;
          c*=mix(vec3(.31)+1.04*a.rgb/(.62+.38*a.a),vec3(.47)+.85*a.rgb,frost);
        #elif !BLADE
          vec3 bark=texture2D(uNoise,vTex).rgb;
          vec3 detail=texture2D(uBark,vTex*vec2(.52,4.1)).rgb;
          c*=vec3(.69,.73,.72)+detail*5.13+.22*(bark.g-.5);
        #endif
        gl_FragColor=vec4(c,1.);
      `+Qr+"}"})}function Dg(i,e,t,n,r){let{height:s,river:o}=t,a=n===6,l=n===5,c=n===3,h=n===4,u=n===1||h,d=vc(e,"card"),f=vc(e,"wood"),p=vc(e,"blade");class x{constructor(){this.verts=[],this.uv=[],this.color=[],this.flex=[],this.indices=[]}add(z,C,Y,B,Q,G,q){this.verts.push(z.x,z.y,z.z),this.color.push(C[0],C[1],C[2]),this.uv.push(Y,B),this.flex.push(Q,G,q)}quad(z,C,Y,B,Q,G,q,ee,ie,W,re=1){let ae=Q%4*.25,j=Q<4?.5:0,ue=this.verts.length/3,we=G.map(Ee=>Ee*re);this.add(z,we,ae,j,q,ee,ie),this.add(C,we,ae+.25,j,q,ee,ie),this.add(Y,G,ae+.25,j+.5,q,ee,W),this.add(B,G,ae,j+.5,q,ee,W),this.indices.push(ue,ue+1,ue+2,ue,ue+2,ue+3)}vertical(z,C,Y,B,Q,G,q,ee,ie,W,re=1){let ae=B*.5*Math.cos(q),j=B*.5*Math.sin(q);this.quad(Ht(z-ae,C,Y-j),Ht(z+ae,C,Y+j),Ht(z+ae,C+Q,Y+j),Ht(z-ae,C+Q,Y-j),G,ee,z,Y,ie,W,re)}log(z,C,Y,B,Q,G,q,ee,ie){let W=C.clone().sub(z).normalize(),re=Ht(.415,0,.888).cross(W).normalize(),ae=re.clone().cross(W),j=this.verts.length/3;for(let ue=0;ue<=G;ue++){let we=Dn*ue/G,Ee=re.clone().multiplyScalar(Math.sin(we)).addScaledVector(ae,Math.cos(we)),Te=Q.map(_e=>_e*(.7+.58*r()));this.add(z.clone().addScaledVector(Ee,Y),Te,1.5*ue/G,z.y*.077,q.x,q.z,ee),this.add(C.clone().addScaledVector(Ee,B),Te,1.5*ue/G,C.y*.077,q.x,q.z,ie);let de=j+ue*2;ue&&this.indices.push(de-2,de,de-1,de,de+1,de-1)}}bake(z){if(!this.indices.length)return;let C=new mt;for(let[Y,B,Q]of[["position",this.verts,3],["uv",this.uv,2],["tint",this.color,3],["flex",this.flex,3]])C.setAttribute(Y,new Ye(B,Q));return C.setIndex(this.indices),z===f&&C.computeVertexNormals(),i(new et(C,z))}}let g=new x,m=new x,M=new x,T=new x,w=new x,F=[];function y(L,z,C,Y){let B=s(L,z)-.12,Q=Math.hypot(L,z);if(B<-.69||o(L,z)<.64||Math.abs(L)<11.1&&z>-11.2&&z<8.6)return;Q<51&&(t.shade(L,z,C*.49,.48),t.shade(L,z,C*.143,.67)),Q<61&&t.solids.push([L,z,Math.max(.23,C*.016+.17)]);let G=Y===2,q=G?h?[.091,.195,.067]:[.181,.242,.092]:Y===1?[.042,.092,.057]:[.064,.114,.069],ee=.66+.65*r();Q>85&&(ee*=.73);let ie=q.map(Fe=>Fe*ee),W=Math.atan2(L,-z)+(r()-.5)*.92,re=C*(G?.72:Y===0?.533:.68)*(.78+.38*r()),ae=C*(.077+r()*.069);if(Q>26||F.length>40){let Fe=Q>93?T:M;Fe.vertical(L,B,z,re,C,Y,W,ie,0,ae,.5),Q<55&&Fe.vertical(L,B,z,re,C,Y,W+Math.PI*.5,ie,0,ae,.5);return}for(let Fe of F)if(Math.hypot(Fe[0]-L,Fe[1]-z)<1.55)return;F.push([L,z]);let j=G&&!h?[.45,.426,.348]:[.126,.093,.069],ue=Ht(L,B,z),we=(r()-.5)*.055*C,Ee=(r()-.5)*.055*C,Te=Fe=>Ht(L+Fe*we,B+C*Fe,z+Fe*Ee),de=C*(G?.013:.016);for(let Fe=0;Fe<5;Fe++){let Ue=Fe*.2,ye=(Fe+1)*.2;g.log(Te(Ue),Te(ye),de*(1-.96*Ue),de*(1-.96*ye),j,8,ue,ae*Ue*Ue,ae*ye*ye)}for(let Fe=0;Fe<6;Fe++){let Ue=Dn*r(),ye=Te(.027+r()*.031),Me=2.4*r()*de+1.3*de,We=Ht(L+Math.cos(Ue)*Me,B+.119,z+Math.sin(Ue)*Me);g.log(ye,We,de*.57,de*.12,j,5,ue,0,0)}let _e=G?28:94,O=G?.29:.095+.18*r();for(let Fe=0;Fe<_e;Fe++){let Ue=2.399963*Fe+r()*.75,ye=O+(1-O)*Fe/_e,Me=Te(ye),We=Math.cos(Ue),He=Math.sin(Ue),D=(.53+r()*.48)*re*(G?.38:.505)*Math.pow(1-ye,.71);G&&(D*=1.52);let A=G?.29+r()*.99:(r()-.46)*.48+(ye-.51)*.53,ne=Ht(Me.x+We*D,Me.y+A*D,Me.z+He*D),le=ae*ye*ye;if(!G&&Fe<6&&r()<.54){ne.lerp(Me,.46),g.log(Me,ne,de*.16,.005,j,4,ue,le,le);continue}(G||Fe%3===0)&&g.log(Me,ne,de*(G?.2:.145),.004,j,4,ue,le,le+.018);let he=(.65+r()*.49)*(.66+.49*ye),ce=ie.map(be=>be*he);if(G){let be=(.18+.15*r())*C;for(let ge=0;ge<3;ge++){let xe=ge*1.047+Ue,De=Math.cos(xe)*be*.55,me=Math.sin(xe)*be*.55,Ie=be*(.36+.15*r()),Pe=ne;m.quad(Ht(Pe.x-De,Pe.y-Ie,Pe.z-me),Ht(Pe.x+De,Pe.y-Ie,Pe.z+me),Ht(Pe.x+De,Pe.y+Ie,Pe.z+me),Ht(Pe.x-De,Pe.y+Ie,Pe.z-me),4,ce,L,z,le,le+.1,.71)}}else{let be=.94*D+.022*C;for(let ge=0;ge<2;ge++){let xe=r()*.54+ge*1.37,De=-He*be*Math.cos(xe)*.7,me=be*Math.sin(xe)*.52,Ie=We*be*Math.cos(xe)*.7,Pe=Ht(De,me,Ie);m.quad(Me.clone().sub(Pe),ne.clone().sub(Pe),ne.clone().add(Pe),Me.clone().add(Pe),3,ce,L,z,le,le+.063,.83)}}}}if(!l){let L=a?[[14,-19,12,2],[-22,-17,11,2],[-15,13,12,2]]:[[-9.6,-13.6,13.5,0],[8.8,-15.8,11.8,1],[12.7,-9.9,10,2],[-13.9,-6.2,9,2],[-10.8,-19.4,7,0],[15.8,4.2,12.9,0],[11.7,10.2,8,1],[-2.7,16.8,9.5,2],[-16.7,.2,14,0],[-12.7,8,10,1],[5.3,13.7,12,0],[-17,-12,11,1]];for(let[C,Y,B,Q]of L)y(C,Y,B,h?2:Q);let z=a?295:u?7650:7100;for(let C=0;C<z;C++){let Y=r()*Dn,B=13+Math.pow(r(),.72)*(u?208:248),Q=Math.sin(Y)*B,G=Math.cos(Y)*B;if(G<0&&Math.abs(Q)<.5*B&&B<(u?24:47)||c&&G<-12||!u&&Math.abs(Q)<B*.33&&G<0&&B<65&&r()<.8)continue;let q=3.75+7.92*r()+1.4*Math.cos(Q*.23);q*=u?1.29:1,B>84&&(q*=.57),!(s(Q,G)>18||Vn(Q*.053,G*.053)<(u?.17:.26))&&y(Q,G,q,h||a||r()<(u?.1:.18)?2:Math.round(r()))}if(!a&&!c){let C=Xa(53119);for(let Y=0;Y<2300;Y++){let B=C()*Dn,Q=43+C()*69,G=Q*Math.cos(B),q=Q*Math.sin(B);Vn(G*.075,q*.075)>.23&&y(G,q,3+6*C(),h?2:+(C()<.5))}}for(let C=0;C<(u?5400:4600);C++){let Y=r()*Dn,B=9+Math.pow(r(),1.36)*35,Q=B*Math.cos(Y),G=B*Math.sin(Y),q=s(Q,G);if(q<-.63||Math.abs(Q)<10.24&&G<7.3&&G>-10.5||c&&G<-14)continue;let ee=(.13+.38*r())*(.61+Vn(Q*.3,G*.3)*.94),ie=.56+Vn(Q*.347+12,G*.323)*.67,W=5,re=[.111*ie,.151*ie,.048*ie];u&&r()<.34||h&&r()<.7?(ee*=1.85,W=7,re=[.089,.182,.063]):r()<.057&&n!==7&&(B<22||a)&&(ee*=.82,W=6,re=r()<.5?[.68,.37,.065]:[.48,.41,.766]),(W===5||W===7)&&t.shade(Q,G,ee*.9,.43);let ae=Math.atan2(Q,-G)+(r()-.5)*1.2;w.vertical(Q,q-.045,G,ee*1.44,ee,W,ae,re,0,-ee*.83,.27),B<22&&w.vertical(Q,q-.039,G,ee*1.23,ee*.91,W,ae+1.571,re,0,-ee*.83,.28)}for(let C=0;C<10;C++){let Y=Dn*r(),B=14+14*r(),Q=B*Math.cos(Y),G=B*Math.sin(Y),q=Q+2+r()*2,ee=G+(r()-.5)*5,ie=Ht(Q,s(Q,G)+.14,G),W=Ht(q,s(q,ee)+.12,ee);Math.min(ie.y,W.y)<-.55||Math.abs(Q)<7&&G<0||g.log(ie,W,.21,.14,[.105,.069,.035],7,ie,0,0)}}let I=g.bake(f),P=m.bake(d),E=M.bake(d),_=T.bake(d),U=w.bake(d),N,$=l?0:4200;if(!l){let L=[],z=[],C=[];for(let ee=0;ee<$;){let ie=(r()-.5)*49,W=(r()-.5)*44;if(Math.abs(ie)<10.08&&W<7.08&&W>-10.68||o(ie,W)<0||c&&W<-13.9)continue;let re=s(ie,W);if(re<-.57)continue;let ae=Vn(ie*.62,W*.62),j=.89+.42*r(),ue=Vn(ie*.29,W*.29),we=(.12+.24*r())*(.53+.86*ae),Ee=r()*Dn;L.push(ie,re-.031,W,we),z.push(Math.cos(Ee),Math.sin(Ee)),C.push((.081+.14*ue)*j,(.174+.147*ue)*j,(.038+.047*r())*j),ee++}let Y=new Pn,B=[],Q=[],G=[],q=[];for(let ee=0;ee<9;ee++){let ie=ee*5,W=ee*2.39996,re=.005+r()*.008,ae=.56+r()*.58,j=(r()-.5)*.3,ue=(r()-.5)*.3;B.push(-1,0,0,1,0,0,-.68,.54,0,.68,.54,0,.01,1,0),q.push(ie,ie+1,ie+2,ie+2,ie+1,ie+3,ie+2,ie+3,ie+4);for(let we=0;we<5;we++)Q.push(Math.cos(W)*re,ae,Math.sin(W)*re),G.push(j,ue)}Y.setAttribute("position",new Ye(B,3)),Y.setAttribute("normal",new Ye(Q,3)),Y.setAttribute("uv",new Ye(G,2)),Y.setIndex(q),Y.setAttribute("tuft",new Kt(new Float32Array(L),4)),Y.setAttribute("side",new Kt(new Float32Array(z),2)),Y.setAttribute("tint",new Kt(new Float32Array(C),3)),Y.instanceCount=$,N=i(new et(Y,p)),N.frustumCulled=!1}for(let L of[d,f,p])[N,I,P,E,_,U].some(z=>z?.material===L)||L.dispose();return{grass:N,bark:I,near:P,mid:E,far:_,weeds:U,max:$}}function $g(i){let r=new Float32Array(11025),s=new Float32Array(11025),o=new Float32Array(11025),a=new Pt(.4*104,.4*104,104,104);a.rotateX(-Math.PI*.5);let l=[];for(let p=1;p<105;p++)for(let x=1;x<105;x++){let g=p*105+x;l.push(g-105-1,g-1,g,g-105-1,g,g-105)}a.setIndex(l);let c=a.getAttribute("position");c.setUsage(Fn);let h=new xt(s,1).setUsage(Fn);a.setAttribute("water",h);let u=0;for(let p=0;p<11025;p++){let x=c.getX(p),g=c.getZ(p);r[p]=Math.abs(x)<10&&g>-10&&g<7?3:i(x,g)}function d(p,x){let g=r[p]+s[p]-(r[x]+s[x]),m=g>0?Math.min(s[p]*.224,g*.166):Math.max(-s[x]*.224,g*.166);o[p]-=m,o[x]+=m}function f(p,x){if(u+=x,u<.083)return;u=0;let m=p.rain*(p.precip==="Snow"?.07:1)*58e-5*p.puddles,M=(3e-5+p.absorption*1e-4)*(.61+1.4*(1-p.wet));o.fill(0);for(let T=0;T<11025;T++)T>=105&&d(T,T-105),T%105&&d(T,T-1);for(let T=0;T<11025;T++){let w=Math.max(0,s[T]+o[T]+m-M);(T<105||T>=10920||T%105===0||T%105===104||r[T]<p.level||r[T]>2.99||!p.puddles)&&(w=0),s[T]=Math.min(.13,w*(1-.014*p.drainage)),c.setY(T,r[T]+s[T]+.002)}c.needsUpdate=!0,h.needsUpdate=!0}return{geom:a,advance:f}}function yc(i,e){let t=e==="inside",n=e==="puddle";return new at({uniforms:i,side:ft,transparent:!0,depthWrite:!0,forceSinglePass:!0,defines:{PUDDLE:+n,INDOOR:+t},vertexShader:ar+`
      uniform float uWaves,uOcean,uInside;
      varying vec3 point;
      varying float film;
      #if PUDDLE
        attribute float water;
      #endif
      void main(){
        vec3 p=position;
        #if PUDDLE
          film=water;
        #else
          float speed=uTime*2.6;
          float chop=(.44*sin(p.x*.7+p.z*1.4+speed)+.31*sin(p.z*2.4-speed)+.22*cos(p.x*1.8-p.z*.32+.69*speed));
          float swell=uOcean*smoothstep(15.,41.,-p.z)*(.49*sin(p.z*.23+uTime*1.4)+.24*sin(p.z*.41+p.x*.074+uTime));
          #if INDOOR
            p.y=uInside+chop*.012*uWaves;
          #else
            p.y=uLevel+uWaves*(swell+.036*chop*(length(uWind)+.21));
          #endif
          film=1.;
        #endif
        point=p;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:ar+`
      uniform sampler2D uMirror;
      uniform mat4 uMirrorMatrix;
      uniform float uMirrorGain,uWaterAlpha,uWaves,uOcean,uCity;
      uniform vec3 uStep;
      varying vec3 point;
      varying float film;
      vec2 rings(vec2 p,float t){
        vec2 cell=floor(p),uv=fract(p);
        vec3 rnd=texture2D(uNoise,(mod(cell,512.)+.5)/512.).rgb;
        vec2 off=uv-(rnd.gb*.6+.2);
        float phase=fract(t+rnd.g*9.+rnd.b*4.);
        float r=length(off),d=r-phase*.47;
        float crest=sin(d*92.)*exp(-abs(d)*24.)*(1.-smoothstep(.21,.58,r))*(1.-phase);
        return step(rnd.b,uRain*.95)*crest*off/(r+.001);
      }
      void main(){
        #if PUDDLE
          float edge=.0045+.012*texture2D(uNoise,point.xz*.84).r;
          if(film<edge||point.y<uLevel+.009)discard;
        #endif
        #if !INDOOR
          if(abs(point.x)<9.99&&abs(point.z)<6.99)discard;
          if(uCity>.5&&max(abs(point.x),abs(point.z))>19.)discard;
        #endif
        vec2 uv=point.xz;
        float distanceTo=distance(cameraPosition,point);
        vec2 flow=uWind*uTime*.049+vec2(uTime*.12,0.);
        float rough=(.017+.041*length(uWind)+.045*uOcean)*uWaves;
        vec2 wave=vec2(texture2D(uNoise,uv*.39+flow).r,texture2D(uNoise,uv.yx*.47-flow*.74).r)-.50;
        wave+=.23*(texture2D(uNoise,uv*.013+flow*.12).gb-.50);
        vec2 ring=vec2(0.);
        #if !INDOOR
          if(uRain>.01&&distanceTo<57.)ring=(rings(uv*2.15,uTime*1.9)+rings(uv*3.79+vec2(35.,62.),uTime*2.18))*(1.-smoothstep(20.,57.,distanceTo));
        #endif
        float age=uTime-uStep.z;
        if(age<1.85){
          vec2 p=uv-uStep.xy;
          float d=length(p),e=d-age*.91;
          ring+=.59*p/(d+.001)*exp(-abs(e)*11.)*sin(37.*e)*(1.-age/1.85);
        }
        vec2 distortion=wave*rough*2.8+ring*.22;
        vec3 n=normalize(vec3(distortion.x,1.,distortion.y));
        vec3 v=normalize(cameraPosition-point);
        float fresnel=pow(1.-clamp(abs(dot(n,v)),0.,1.),3.0);
        vec3 refl=reflect(-v,n);
        vec3 env=uSky*(.43+.46*max(0.,refl.y));
        vec4 projected=uMirrorMatrix*vec4(point,1.);
        vec2 coord=projected.xy/max(.0001,projected.w)*.5+.5;
        coord+=distortion*vec2(.17,.41);
        float blend=smoothstep(.003,.053,min(min(coord.y,1.-coord.y),min(coord.x,1.-coord.x)));
        env=mix(env,texture2D(uMirror,clamp(coord,.002,.998)).rgb,blend*uMirrorGain);
        vec3 body=vec3(.025,.089,.092)*(.21+.63*uDay+.49*uFlash);
        vec3 c=mix(body,env,.17+.80*fresnel);
        c+=vec3(1.,.78,.41)*pow(max(0.,dot(refl,uSun)),222.)*.78*uDay*(1.-uCloud);
        c+=vec3(.57,.84,1.)*pow(max(0.,dot(refl,uBolt)),66.)*uFlash;
        c+=length(ring)*vec3(.08,.12,.13)*(.31+uDay);
        float alpha=clamp(.74*uWaterAlpha+.26*fresnel,.08,1.);
        #if PUDDLE
          alpha*=smoothstep(edge,edge+.017,film);
        #endif
        if(cameraPosition.y<point.y){
          c=mix(uSky,vec3(.046,.295,.304)*(.22+uDay),.61+.25*wave.x);
          alpha*=.67;
        }
        gl_FragColor=vec4(haze(c,point),alpha);
      `+Qr+"}"})}function Cg(){let e=[],t=[];function n(s){return s*1.08+Math.sign(s)*Math.pow(Math.max(0,Math.abs(s)-28),2.46)*1.77}for(let s=-76/2;s<=76/2;s++)for(let o=-76/2;o<=76/2;o++){let a=e.length/3;e.push(n(o),0,n(s)),o>-76/2&&s>-76/2&&t.push(a-76-2,a-1,a,a-76-2,a,a-76-1)}let r=new mt;return r.setAttribute("position",new Ye(e,3)),r.setIndex(t),r}function Lg(i,e,t){let n=new Tt,r=new Lt(360,202,{depthBuffer:!0}),s=Ht(),o=Ht(),a=Ht(0,1,0),l=new xn,c=new it,h=new it;t.uMirror.value=r.texture;let u=-1,d=-1,f=[];function p(x,g,m){let M=i.level;if(g.getWorldDirection(s),!e||i.quality===0||g.position.y<M+.03||s.y>.625||i.reflection<=.001){t.uMirrorGain.value=0;return}if(d!==i.quality&&(r.setSize([224,288,448,608][i.quality],[126,162,252,342][i.quality]),d=i.quality,u=-1),t.uTime.value-u<[.5,.151,.078,.027][i.quality]&&i.flash<.035&&t.uMirrorGain.value>0)return;u=t.uTime.value,n.position.copy(g.position),n.position.y=2*M-g.position.y,s.y=-s.y,o.copy(n.position).add(s),n.up.set(0,1,0).applyQuaternion(g.quaternion),n.up.y=-n.up.y,n.lookAt(o),n.updateMatrixWorld(),n.projectionMatrix.copy(g.projectionMatrix),l.set(a,-M).applyMatrix4(n.matrixWorldInverse),c.set(l.normal.x,l.normal.y,l.normal.z,l.constant);let T=n.projectionMatrix.elements;h.set(Math.sign(c.x)/T[0],Math.sign(c.y)/T[5],-1,(1+T[10])/T[14]),c.multiplyScalar(2/c.dot(h)),T[2]=c.x,T[6]=c.y,T[10]=c.z+1,T[14]=c.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),t.uMirrorMatrix.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),t.uMirrorGain.value=Math.min(1,i.reflection);for(let y of m)y?.visible&&(y.visible=!1,f.push(y));let w=x.getRenderTarget(),F=x.shadowMap.autoUpdate;x.shadowMap.autoUpdate=!1;try{x.setRenderTarget(r),x.clear(),x.render(e,n)}finally{for(x.setRenderTarget(w),x.shadowMap.autoUpdate=F;f.length;)f.pop().visible=!0}}return{draw:p,dispose:()=>r.dispose()}}function Yr(i,e,t,n,r=!1){if(!n.length){e.dispose(),t.dispose();return}let s=new Dr(e,t,n.length),o=new Et,a=new Ge;for(let l=0;l<n.length;l++){let[c,h,u,d,f,p,x,g,m=0,M=0]=n[l];o.position.set(c,h,u),o.scale.set(d,f,p),o.rotation.set(m,x,M),o.updateMatrix(),s.setMatrixAt(l,o.matrix),g&&s.setColorAt(l,a.set(g))}return r&&(s.instanceMatrix.setUsage(Fn),s.frustumCulled=!1),i(s)}function Og(i,e,{river:t,height:n,shade:r,solids:s},o,a){if(o===5)return;let l=new As(1,1),c=l.attributes.position;for(let f=0;f<c.count;f++){let p=c.getX(f),x=c.getY(f),g=c.getZ(f),m=1+.32*(Bn(p*2+x,g*2-x)-.5);c.setXYZ(f,p*m+.18*x,Math.min(.77,x)*m,g*m)}l.computeVertexNormals();let h=new at({uniforms:e,vertexShader:`
    varying vec3 point,norm,tint;
    void main(){
      vec4 p=instanceMatrix*vec4(position,1.);
      point=p.xyz; norm=normalize(mat3(instanceMatrix)*normal);
      tint=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,fragmentShader:ar+`
      varying vec3 point,norm,tint;
      uniform sampler2D uRock;
      void main(){
        vec2 uv=abs(norm.y)>.72?point.xz:(abs(norm.x)>abs(norm.z)?point.zy:point.xy);
        vec3 a=texture2D(uNoise,uv*.31).rgb;
        float b=texture2D(uNoise,uv*1.4).r;
        float detail=b+a.r*.68+a.g*.25;
        vec3 n=normalize(norm+vec3(a.g-.5,a.r-.5,a.b-.5)*.63);
        vec3 c=mix(tint,vec3(.121,.172,.063),smoothstep(.52,.68,a.r)*smoothstep(.13,.64,n.y));
        vec3 rock=texture2D(uRock,uv*.41).rgb;
        c*=max(.49,detail*1.08+.06)*(.48+rock.g*4.1);
        c*=1.-uWet*(.31+.26*a.r);
        c=mix(c,vec3(.78,.87,.94),smoothstep(.0,.56,n.y+uSnow+b*.28-1.2));
        vec3 eye=normalize(cameraPosition-point);
        float shine=.073*pow(1.-max(0.,dot(eye,n)),3.)*uWet;
        gl_FragColor=vec4(haze(c*lighting(n,.0)+shine*uSky,point),1.);
      `+Qr+"}"}),u=[];function d(f,p,x,g=.78){let m=n(f,p);r(f,p,x*1.81,.91),x*g>.43&&s.push([f,p,x*.88]);let M=[9537396,9405549,7435894,6709593,8222574];u.push([f,m+x*.08,p,x,x*g,x*(.65+a()*.61),a()*Dn,M[Math.floor(a()*M.length)],a()*.35,a()*.37])}for(let f=0;f<335;f++){let p=a()*Dn,x=8+a()*36,g=x*Math.cos(p),m=x*Math.sin(p);if(Math.abs(g)<10.53&&m>-11&&m<7.5)continue;let M=.08+.27*a()**4;Math.abs(t(g,m))<2||o===3&&m<-12?M*=3.42:a()<.07&&Math.abs(g)>6&&o!==6&&(M*=6),d(g,m,M),f%4===0&&d(g+M*.81,m+M*.46,M*.53)}for(let f=0;f<95;f++){let p=(a()-.5)*61,x=-23+a()*6;Math.abs(t(p,x))<.84&&d(p,x,.21+a()*.49)}if(o===4){for(let f=0;f<21;f++)d(-10+a()*12,-30+a()*2.5,1.65+a()*1.8,1.87+a()*1.3);for(let f=0;f<14;f++)d(-4+(f%2===0?-1:1)*(2.9+a()*1.8),-24.7-a()*2,1.33+a()*1.47,1+a()*1.4)}return Yr(i,l,h,u)}function Gg(i,e,t){let n=[],r=[],s=[],o=new at({uniforms:e,vertexShader:`
    varying vec3 pos,norm,base;
    void main(){
      vec4 p=instanceMatrix*vec4(position,1.);pos=p.xyz;
      norm=normal;base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,fragmentShader:ar+`
      varying vec3 pos,norm,base;
      void main(){
        vec2 uv=vec2(dot(pos.xz,vec2(1.)),pos.y)*vec2(.60,.31);
        vec3 rnd=texture2D(uNoise,(floor(uv)+.5)/512.).gbb;
        vec2 f=fract(uv);
        float glass=smoothstep(.06,.12,f.x)*(1.-smoothstep(.88,.96,f.x))*smoothstep(.12,.20,f.y)*(1.-smoothstep(.78,.94,f.y));
        glass*=1.-abs(norm.y);
        vec3 windows=mix(uSky*.42,vec3(.008,.021,.033),.39+rnd.g*.3);
        windows+=mix(vec3(1.,.605,.28),vec3(.52,.78,1.),rnd.r)*step(.73,rnd.g)*(.74-.56*uDay);
        vec3 color=mix(base*lighting(norm,.13),windows,glass);
        gl_FragColor=vec4(haze(color,pos),1.);
      `+Qr+"}"});for(let c=-15;c<=15;c++)for(let h=-15;h<=15;h++){if(!c&&h>=-2&&h<=1)continue;let u=c*39,d=h*39,f=21+t()**2*(c===0&&h<0?46:145),p=17+10*t(),x=17+10*t();n.push([u,-78+f*.5,d,p,f,x,0,[5331301,8417637,7563364,5003363][Math.floor(t()*4)]]),r.push([u,-78+f+2,d,p*.51,4,x*.47,0,5461338]),t()<.22&&r.push([u,-78+f+8,d,.45,10,.45,0,5198422])}r.push([0,-39.45,0,38,78,38,0,5394520],[0,-78.5,0,1300,.8,1300,0,3290682]);for(let c=0;c<490;c++)s.push([390*t()-195,-77,(Math.floor(t()*10)-4.5)*39+(c%2?2:-2),2,.6,1,0,c%2?16758649:15673354]);Yr(i,new Gt,o,n),Yr(i,new Gt,new ji,r);let a=Yr(i,new Gt,new oi,s,!0),l=a.instanceMatrix.array;return c=>{for(let h=0;h<s.length;h++)l[16*h+12]=((s[h][0]+195+c*(h%2?1:-1)*(6+h%8))%390+390)%390-195;a.instanceMatrix.needsUpdate=!0}}function Ng(i,e,{height:t},n,r){if(n===5)return Gg(i,e,r);let s=[];if(n===6){let o=function(a,l){let c=t(a,l);s.push([a,c+2,l,13,4.5,8,0,10305836],[a,c+1.65,l+4.05,3,3.3,.12,0,4404263]);for(let h of[-1,1])s.push([a,c+5.39,l+h*2.32,14,.46,5.2,0,4606284,h*.41])};for(let a=-15;a<=15;a++){let l=a*2.6,c=-21.3+a*.3,h=t(l,c);s.push([l,h+.58,c,.12,1.18,.12,.114,7493435]);for(let u=0;u<2;u++)s.push([l+1.29,h+.48+.43*u,c+.15,2.63,.11,.073,-.114,8676165])}o(20,-59),o(36,-71)}if(n===3){s.push([-21,1.3,-145,23,3.8,7,.2,4737872],[-28,4.6,-143,5,4.6,4,.2,12503760],[-29,8.2,-143,.29,5,.29,.2,3816248]);for(let o=0;o<5;o++)s.push([-24+o*2.7,3.94,-144.7-o*.54,2.55,1.8,5,.2,o%2?9189669:3557476]);s.push([-26.5,6.53,-144,6.4,1.1,3.4,.2,4674399],[-27,7.29,-144,6.5,.45,3.6,.2,12371147],[-22,.12,-145,24,1.38,7.12,.2,8862771],[-12.1,4.5,-146,.24,4.8,.24,.2,8882576]);for(let o of s)o[2]-=70,o[0]-=22}if(n===4){let o=new et(new Pt(3.27,6.22),new at({uniforms:e,transparent:!0,side:ft,depthWrite:!1,vertexShader:`
        varying vec2 p;
        void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
      `,fragmentShader:ar+`
        varying vec2 p;
        void main(){
          float a=texture2D(uNoise,p*vec2(2.,.34)+vec2(0.,uTime*.76)).r;
          float stream=texture2D(uNoise,vec2(p.x*1.7,.68)).r;
          float alpha=smoothstep(.34,.68,a)*smoothstep(.24,.64,stream)*1.5;
          alpha*=smoothstep(.01,.14,min(p.x,1.-p.x))*smoothstep(0.,.08,min(p.y,1.-p.y));
          gl_FragColor=vec4(vec3(.59,.80,.81)*(.18+uDay+.46*uFlash),alpha);
        }`}));o.position.set(-4,2.27,-24.5),o.rotation.x=-.39,i(o)}if(s.length){let o=Yr(i,new Gt,new ji,s);if(n===3)return a=>{o.position.y=.24*Math.sin(a),o.position.x=Math.sin(a*.009)*38}}}function zg(i,e,t,n){let s=new Ts(1,6),o=Array.from({length:132},(u,d)=>[(t()-.5)*38,0,(t()-.5)*38,d<13?.26:.058,d<13?.018:.025,1,t()*Dn,d<13?4205848:n===7?7956545:t()<.5?11379255:7110178]),a=Yr(i,s,new ji({side:ft}),o,!0),l=new Et,c=0,h=0;return(u,d,f)=>{c+=f.wx*d,h+=f.wz*d,a.count=Math.min(132,Math.floor(34+f.leaves*(22+Math.hypot(f.wx,f.wz)*83)));for(let p=0;p<a.count;p++){let[x,,g,m,M,,T]=o[p],w=p<34;x=((x+19+c*(w?.49:8)+Math.sin(u*1.7+T))%38+38)%38-19,g=((g+19+h*(w?.49:8)+Math.cos(u+T))%38+38)%38-19;let F=Math.abs(x)<10.1&&Math.abs(g)<7.2,y=w?f.level+.027+.018*Math.sin(2*u+x):((T*19-.88*u)%12+12)%12;F&&y<4.15&&(y=w?-3:4.16),!w&&Math.abs(x)<10.6&&g>-11&&g<-7&&y<3.2&&(y=4.27),l.position.set(x,y,g),l.rotation.set(-1.57+(w?.21:1.35)*Math.cos(u+T),T+u*(w?.24:1.85),Math.sin(T+u*2)*.3),l.scale.set(m,M,1),l.updateMatrix(),a.setMatrixAt(p,l.matrix)}a.instanceMatrix.needsUpdate=!0}}function kg(i,e,t,n){let s=new Et,o=new V,a=new V,l=new Pt(.127,.305).rotateX(-Math.PI*.5),c=new Kt(new Float32Array(44).fill(-1e4),1);c.setUsage(Fn),l.setAttribute("birth",c);let h=new at({uniforms:e,depthWrite:!1,transparent:!0,vertexShader:`
      attribute float birth;
      uniform float uTime;
      varying float age;
      varying vec2 p;
      void main(){
        vec4 v=instanceMatrix*vec4(position,1.);
        age=uTime-birth;
        p=(uv-.5)*2.;
        gl_Position=projectionMatrix*viewMatrix*v;
      }`,fragmentShader:`
      uniform float uWet,uSnow,uRain;
      varying float age;
      varying vec2 p;
      void main(){
        float t=age/(38.-20.*uRain);
        float shape=1.-smoothstep(.72,1.,length(p*vec2(.94,.87)));
        shape*=.58+.42*step(.17,fract(p.y*6.));
        float opacity=shape*max(uWet*.64,uSnow*.37)*(1.-smoothstep(.1,1.,t));
        gl_FragColor=vec4(mix(vec3(.022,.013,.009),vec3(.027,.045,.073),uSnow),opacity);
      `+Qr+"}"}),u=i(new Dr(l,h,44));u.instanceMatrix.setUsage(Fn),u.frustumCulled=!1,u.renderOrder=-5,u.count=0;let d=0;return(f,p)=>{let x=n.position,g=Math.hypot(x.x-o.x,x.z-o.z);if(g<.61||(o.copy(x),g>1.7||p.free||Math.abs(x.x)<10.17&&x.z>-10.72&&x.z<7.05))return;let m=t(x.x,x.z);if(Math.abs(x.y-m-(p.eye??1.66))>.36)return;n.getWorldDirection(a),a.y=0,a.normalize();let M=d%2?.105:-.105,T=x.x+M*a.z,w=x.z-M*a.x;if(e.uStep.value.set(T,w,f),m<p.level-.12||Math.max(p.wet,e.uSnow.value)<.07)return;let F=t(T+.11,w)-t(T-.11,w),y=t(T,w+.11)-t(T,w-.11);s.position.set(T,t(T,w)+.014,w),s.rotation.set(-Math.atan(y/.22),Math.atan2(a.x,a.z),Math.atan(F/.22),"XZY"),s.updateMatrix(),u.setMatrixAt(d,s.matrix),c.setX(d,f),u.count=Math.min(44,u.count+1),d=(d+1)%44,u.instanceMatrix.needsUpdate=c.needsUpdate=!0}}function Fh(i,e,t,n){let r=new Hi().load(Ph);r.wrapS=r.wrapT=un,r.colorSpace=Rt;let s=new Hi().load(Uh);s.wrapS=s.wrapT=un,s.colorSpace=Rt;let o=new nn(new Uint8Array(512*512),512,512,Fi);o.magFilter=o.minFilter=gt;let a=new Hi().load(xc);a.wrapS=a.wrapT=un,a.colorSpace=Rt,a.anisotropy=2;let l={};for(let[$,L]of Object.entries({uGround:a,uBark:r,uRock:s,uContact:o,uNoise:Sg(),uAtlas:Rg(),uSun:e.sunDir,uBolt:e.boltDir,uSky:e.skyColor,uMist:e.skyColor,uWind:new Oe,uSunGain:1,uMoonGain:1,uDay:1,uFlash:0,uTime:0,uCloud:0,uWet:0,uSnow:0,uFog:.003,uTrees:1,uGrass:1,uLevel:-.65,uRain:0,uCity:0,uOcean:0,uTropical:0,uSnowline:38,uInside:-.1,uWaves:1,uWaterAlpha:1,uStep:Ht(0,0,-1e4),uMirror:null,uMirrorMatrix:new je,uMirrorGain:0}))l[$]={value:L};let c=Lg(e,n,l),h=-1,u,d,f,p,x,g,m,M,T,w,F=[];function y($){return i.add($),F.push($),$}function I(){let $=new Set;for(let L of F)i.remove(L),L.geometry.dispose(),$.add(L.material),L.isInstancedMesh&&L.dispose();for(let L of $)L.dispose();F=[]}function P(){I(),h=e.env;let $=Xa(948612+h*413);u=Pg(h),u.solids=[];let L=o.image.data;L.fill(255),u.shade=(C,Y,B,Q)=>{C=(C/96+.5)*512,Y=(Y/96+.5)*512,B*=512/96;let G=B*B;for(let q=Math.max(0,Math.floor(Y-B));q<Math.min(512,Y+B);q++)for(let ee=Math.max(0,Math.floor(C-B));ee<Math.min(512,C+B);ee++){let ie=((ee-C)**2+(q-Y)**2)/G;ie<1&&(L[q*512+ee]*=1-Q*(1-ie)*(1-ie))}},o.needsUpdate=!0,l.uCity.value=+(h===5),l.uOcean.value=+(h===3),l.uTropical.value=+(h===4),l.uSnowline.value=[37,44,40,620,600,100,150,18][h];let z=y(new et(Hg(u.height,h===5),Fg(l)));[3,5,6].includes(h)||y(new et(Ug(),z.material)),z.name="Rocky Mountain basin",g=Dg(y,l,u,h,$),Og(y,l,u,h,$),M=Ng(y,l,u,h,$),m=zg(y,l,$,h),T=kg(y,l,u.height,t),l.uStep.value.z=-1e4,x=$g(u.height),d=y(new et(Cg(),yc(l,"flood"))),f=y(new et(new Pt(20,14,30,22).rotateX(-Math.PI*.5),yc(l,"inside"))),p=y(new et(x.geom,yc(l,"puddle")));for(let C of[d,f,p])C.frustumCulled=!1,C.renderOrder=-3;if(w=[d,f,p,g.grass,g.weeds],n){let C=n.getObjectByName("home");C&&e.quality<2&&w.push(C)}}function E($,L){h!==e.env&&P();let z=e.quality;l.uDay.value=e.day,l.uFlash.value=e.flash,l.uCloud.value=Math.min(1,e.cloud*(e.darkness??1)),l.uSunGain.value=e.sun??1,l.uMoonGain.value=(e.moon??1)*(e.phase??1),l.uWet.value=e.wet,l.uSnow.value=h===7?Math.max(.84,e.snow):e.snow,l.uWind.value.set(e.wx,e.wz),l.uSun.value=e.sunDir,l.uBolt.value=e.boltDir,l.uSky.value=e.skyColor,l.uMist.value=n?.fog?.color||e.skyColor,l.uFog.value=n?.fog?.density??.003,l.uTrees.value=e.tree,l.uGrass.value=e.grass,l.uTime.value=L,l.uLevel.value=e.level,l.uInside.value=e.insideLevel,l.uRain.value=e.precip==="Snow"?0:e.rain,l.uWaves.value=e.waves,l.uWaterAlpha.value=e.waterAlpha,g.grass&&(g.grass.geometry.instanceCount=[540,1640,2600,g.max][z]),g.far&&(g.far.visible=z>0||e.fog<.35),g.bark&&(g.bark.castShadow=z>=2),x.advance(e,$),f.visible=e.insideLevel>.004,d.visible=h!==5||e.level>-.38,p.visible=e.wet>.005&&e.puddles>0&&e.level<.3,M?.(L),m(L,$,e),T(L,e)}function _($,L){if(d.visible||p.visible){let z=n?.getObjectByName("home");z&&(w[5]=e.quality<2?z:null),c.draw($,L,w)}}function U(){I(),c.dispose();for(let $ of["uNoise","uAtlas","uGround","uRock","uContact","uBark"])l[$].value.dispose()}P();function N($,L){if(e.env!==h&&P(),h===5&&(Math.abs($)>18.68||Math.abs(L)>18.68))return!1;if(Math.abs($)<=10.05&&Math.abs(L)<=10.01)return!0;let z=u.solids;for(let C=0;C<z.length;C++){let[Y,B,Q]=z[C];if(($-Y)**2+(L-B)**2<Q*Q&&($-Y)**2+(L-B)**2<(t.position.x-Y)**2+(t.position.z-B)**2)return!1}return!0}return{update:E,reflect:_,dispose:U,canWalk:N,height:($,L)=>u.height($,L)}}var Vt=Math.random,pi=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),bc=i=>(i=pi(i),i*i*(3-2*i)),qa=i=>i*i*i,jr=.04,_c=2600,lr=4900,Wa=new Int32Array(24e3),Vg=`
attribute vec4 line; // start, end
attribute vec4 bead; // radius, eccentricity or tip width, strength, type
varying vec2 q;
varying vec4 b;
varying vec2 tangent;
void main(){
  vec2 axis=line.zw-line.xy;
  bool streak=bead.w<0.;
  float len=length(axis);
  vec2 dir=streak?axis/max(.00001,len):vec2(0.,-1.);
  vec2 side=vec2(-dir.y,dir.x);
  vec2 st=position.xy*(streak?1.:1.16);
  float r=bead.x;
  vec2 offset=dir*st.y*(streak?len*.5+r:r*bead.y)+side*st.x*r;
  gl_Position=projectionMatrix*modelViewMatrix*vec4((line.xy+line.zw)*.5+offset,0.,1.);
  q=st;
  tangent=dir;
  b=bead;
}`,Bg=`
varying vec2 q;
varying vec4 b;
varying vec2 tangent;
void main(){
  // Spherical cap, gradually drawn into a rivulet by gravity.
  vec2 p=q;
  bool streak=b.w<0.;
  if(streak) {
    p.x/=mix(1.,b.y,p.y*.5+.5);
    p.y=sign(p.y)*max(0.,abs(p.y)-.73)*3.7;
  } else {
    p.x*=1.-q.y*.14*(b.y-1.)+.05*sin(8.*q.y+b.w);
    p.y+=.035*sin(q.x*5.+b.w);
  }
  float rr=dot(p,p);
  float aa=clamp(fwidth(rr)*.55,.015,.75);
  float coverage=(1.-smoothstep(1.-aa,1.+aa,rr))*b.z;
  if(coverage<.005) discard;
  // Gradient of the surface cap. Stretching reduces the longitudinal slope.
  vec2 normal=p.x*vec2(-tangent.y,tangent.x)+p.y*tangent*(streak?.2:inversesqrt(b.y));
  float h=sqrt(max(0.,1.-rr));
  if(streak) normal*=.75;
  gl_FragColor=vec4(.5+normal*.435,streak?.07+h*.17:.29+.69*h,coverage);
}`,Mc=class{constructor(e,t,n,r,s,o){this.mesh=s,this.w=e,this.h=t,this.roof=o,this.cols=Math.ceil(e/jr)+4;let a=this.cols*(Math.ceil(t/jr)+4);this.path=new Float32Array(a),this.pathX=new Float32Array(a),this.size=0,this.clock=0,this.tail=0,this.mark=0,this.segments=0,this.pulses=0,this.initial=!0,this.records=new Array(_c),this.history=new Float32Array(lr*6);let l=this.data=new Float32Array((_c+lr)*8),c=this.buf=new $s(l,8,1).setUsage(Fn),h=new Pn;h.setAttribute("position",new Ye([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,1,2,0,2,3]),h.setAttribute("line",new Wi(c,4,0)),h.setAttribute("bead",new Wi(c,4,4)),this.stamp=new et(h,r),this.stamp.frustumCulled=!1,this.stamp.quaternion.copy(s.quaternion),n.add(this.stamp)}put(e,t,n,r=0){if(this.size>=this.limit)return;let s=this.records[this.size]??(this.records[this.size]={});s.x=e,s.y=t,s.r=n,s.v=r,s.u=0,s.next=-1,s.seed=Vt()*6.283,s.stick=.78+Vt()*.58,s.stop=0,++this.size}retire(e){let t=this.records[e];this.records[e]=this.records[--this.size],this.records[this.size]=t}drawTrail(e,t,n,r){let s=this.history,o=this.tail*6;s[o++]=t,s[o++]=n,s[o++]=e.x,s[o++]=e.y,s[o++]=r,s[o]=this.clock,this.tail=(this.tail+1)%lr,this.segments=Math.min(lr,this.segments+1)}step(e,t){this.clock+=e;let n=this.normal,r=this.right,s=t.wx*r.x+t.wz*r.z,o=this.roof?1.2:pi(.9-.8*(n.x*t.wx+n.z*t.wz),.25,1.6),a=this.rain*o,l=this.w*this.h,c=t.glassDensity*a*(1-t.repel*.28),h=.6+.5*t.dropSize,u=(5.65+t.adhesion*1.95)*h,d=(2.23+t.adhesion*2.38)*(1-t.repel*.55)*(this.roof?1.17:1),p=.21+(.7+.3*t.day+.25*t.wind)*(.75+.25*pi(t.temp*.04))*(1-pi(this.rain*1.8))*.58+t.repel*.36;this.limit=Math.max(1,Math.min(_c,Math.floor(l*[124,206,278,330][t.quality]*this.lod))),this.size=Math.min(this.size,this.limit),this.pulses+=l*c*this.lod*(this.initial?132:e*(10+23*a));let x=this.initial;this.initial=!1;for(let y=Math.min(this.limit-this.size,this.pulses|0);y>0;y--){let I=(.7+Vt()**2.1*5.95)*h,P=!x&&Vt()<a*a*.18;this.put(Vt()*this.w,P?this.h:Vt()*this.h,P?u*.9:I,x&&I>d?.28*Vt():0)}this.pulses%=1;let g=this.cols,m=this.h,M=this.w;Wa.fill(-1,0,this.path.length+g);let T=s*(this.roof?.135:.049),w=this.roof?.45:1,F=this.clock;for(let y=0;y<this.size;y++){let I=this.records[y],P=I.x,E=I.y,_=2+(P/jr|0)+(2+(E/jr|0))*g,U=I.r+e*(a*.3-p),N=d*I.stick;if(I.stop>0&&(I.stop-=e),U>N*(I.v>.018?.59:1)&&I.stop<=0&&t.slide>0){let Y=(U/N-.48)*w;I.v=pi(I.v+e*(3.35*Y-I.v*3.9),0,1.74);let B=_-g,Q=P;for(let q=B-1;q<=B+1;q++)this.path[q]>.01&&F-this.path[q]<1.6*t.trails&&Math.abs(this.pathX[q]-P)<.023&&(Q=this.pathX[q]);I.u+=e*pi((Q-P)*105+14*(T-I.u)+1.16*Math.sin(I.seed+28*E)+1.45*(Vt()-.5),-3.7,3.7),this.path[_]=F,this.pathX[_]=P,I.x+=I.u*e*t.slide;let G=I.v*e*t.slide;if(I.y-=G,G>5e-4&&t.trails>.01&&this.drawTrail(I,P,E,73e-5*U*(.65+.08*Math.sin(I.seed+29*E))),U-=G*(2.8+1.25*t.repel),Vt()<G*4&&U>2.6){let q=U*(.13+.18*Vt());this.put(P+(Vt()-.5)*.009,E,q),U=Math.cbrt(qa(U)-qa(q))}Vt()<G*1.45&&U<N*1.25&&(I.stop=.06+Vt()*.4)}else I.v*=Math.exp(-e*18),I.u*=.65;if(U<.45||I.y<=0||I.x<0||I.x>M||I.y>m){this.retire(y--);continue}I.r=Math.min(u,U);let L=2+(I.x/jr|0)+(2+(I.y/jr|0))*g,z=t.merging*.001,C=!1;if(z>0)for(let Y=L-g;Y<=L+2*g&&!C;Y+=g)for(let B=Y-1;B<=Y+1&&!C;B++)for(let Q=Wa[B];Q>=0;Q=this.records[Q].next){let G=this.records[Q],q=G.x-I.x,ee=G.y-pi(G.y,I.y,E);if(q*q+ee*ee<(z*(I.r+G.r))**2){let ie=qa(I.r),W=qa(G.r),re=ie/(ie+W);G.x-=q*re,G.y=Math.min(I.y,G.y)+Math.abs(I.y-G.y)*.18,G.r=Math.min(u,Math.cbrt(ie+W)),G.u+=(I.u-G.u)*re-q*4,G.v+=(I.v-G.v)*re+.08,G.stop=0,G.stick=Math.max(.48,G.stick*.96),this.retire(y--),C=!0;break}}C||(I.next=Wa[L],Wa[L]=y)}}upload(e,t){let n=this.history,r=this.data,s=0,o=1/(.001+e.trails*(.86+this.rain*1.85)*(1-e.repel*.6));for(let a=1;a<=this.segments;a++){let l=(this.tail+lr-a)%lr*6,c=Math.max((this.clock-n[l+5])*o,a/lr);if(c>=1){this.segments=a-1;break}n[l+4]<=0||(r[s++]=n[l],r[s++]=n[l+1],r[s++]=n[l+2],r[s++]=n[l+3],r[s++]=n[l+4]*(1.13-c*.62),r[s++]=1.08,r[s++]=(.86+.12*this.rain)*(1-c*c),r[s++]=-1)}for(let a=0;a<this.size;a++){let l=this.records[a],c=l.r*.001;r[s++]=l.x,r[s++]=l.y,r[s++]=l.x,r[s++]=l.y,r[s++]=c,r[s++]=1+Math.min(1.9,l.v*1.53)+.055*Math.sin(l.seed),r[s++]=pi(l.r-.4),r[s++]=l.seed}if(this.stamp.geometry.instanceCount=s/8,this.stamp.visible=!!s,this.buf.clearUpdateRanges(),this.buf.addUpdateRange(0,s),this.buf.needsUpdate=!0,this.mask&&this.mark>0&&(this.decay+=t,this.decay>.13)){let a=this.mask.image.data,l=Math.ceil(this.decay*(2+11*e.condensation)),c=Math.ceil(this.decay*(2+this.rain*44));this.mark=0;for(let h=0;h<a.length;h+=4)a[h]=Math.max(0,a[h]-l),a[h+1]=Math.max(0,a[h+1]-c),a[h+2]=Math.max(0,a[h+2]-1),this.mark|=a[h]|a[h+1]|a[h+2];this.mask.needsUpdate=!0,this.decay=0}}brush(e,t,n){if(this.elapsed=1/15,n==="spray"){for(let p=0;p<65;p++){let x=Math.sqrt(Vt())*.145,g=Vt()*6.283,m=e+x*Math.cos(g),M=t+x*Math.sin(g);m>0&&m<this.w&&M>0&&M<this.h&&(this.size>=this.limit&&this.retire(Vt()*this.size|0),this.put(m,M,.65+Vt()**3*6.85))}return}let r=n==="squeegee",s=n==="finger",o=r?.19:s?.034:.069;if(r){for(let p=0;p<this.size;p++){let x=this.records[p];(x.x-e)**2+(x.y-t)**2<o**2&&this.retire(p--)}for(let p=0;p<this.history.length;p+=6)(this.history[p]-e)**2+(this.history[p+1]-t)**2<o**2&&(this.history[p+4]=0)}let a=Math.round(this.w*160),l=Math.round(this.h*160);this.mask||(this.mask=new nn(new Uint8Array(a*l*4),a,l),this.mask.minFilter=this.mask.magFilter=gt);let c=this.mask.image.data,h=Math.max(0,Math.floor((e-o)*160)),u=Math.min(a,Math.ceil((e+o)*160)),d=Math.max(0,Math.floor((t-o)*160)),f=Math.min(l,Math.ceil((t+o)*160));for(let p=d;p<f;p++)for(let x=h;x<u;x++){let g=(x/160-e)/o,m=(p/160-t)/o,M=Math.sqrt((s?1.6:1)*g*g+m*m),T=bc((1-M)*4),w=(p*a+x)*4;r?c[w+1]=Math.max(c[w+1],T*255):(c[w]=Math.max(c[w],T*255),c[w+2]=s?T*(190+61*Math.sin(10*M)):c[w+2]*(1-T))}this.mask.needsUpdate=!0,this.mark=255,this.decay=0}};function Xg(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=1739,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296;e.fillStyle="#808000",e.fillRect(0,0,1024,1024),e.translate(512,512),e.lineJoin="round",e.lineCap="round";let r=[],s=2*Math.PI;for(let a=0;a<16;a++){let l=s*(a+.74*n())/16,c=[[0,0]];for(let h of[9,23,46,84,139,212,340,465]){let u=h*(.78+n()*.22);l+=.24*(n()-.5),c.push([u*Math.cos(l),u*Math.sin(l)])}r.push(c)}function o(a,l,c,h){let u=l[0]-a[0],d=l[1]-a[1],f=new Path2D;f.moveTo(...a);for(let p=1;p<5;p++){let x=(n()-.5)*.135;f.lineTo(a[0]+u*p/5-d*x,a[1]+d*p/5+u*x)}f.lineTo(...l),e.strokeStyle="#3a8e32",e.lineWidth=c*2.15,e.stroke(f),e.strokeStyle="rgb(211,97,"+Math.floor(255*h)+")",e.lineWidth=c,e.stroke(f)}for(let a=0;a<r.length;a++){let l=r[a],c=r[(a+1)%r.length];for(let h=1;h<=5;h++){let u=102/(1+.22*h*h);e.fillStyle="rgb("+Math.floor(128+u*(2*n()-1))+","+Math.floor(128+u*(2*n()-1))+",0)",e.beginPath(),e.moveTo(...l[h-1]),e.lineTo(...l[h]),e.lineTo(...c[h]),e.lineTo(...c[h-1]),e.closePath(),e.fill()}}for(let a=0;a<r.length;a++){let l=r[a],c=r[(a+1)%r.length],h=4+Math.floor(n()*5);for(let u=1;u<=h;u++){let d=2.38-1.54*u/h;if(o(l[u-1],l[u],d,.56+.44*n()),u<h&&n()<.94-.145*u&&o(l[u],c[u],.74*d,.44+.5*n()),u>2&&n()<.48){let f=l[u-1],p=l[u],x=n()>.5?1:-1;o(f,[p[0]+(p[1]-f[1])*.48*x,p[1]-(p[0]-f[0])*.48*x],d*.53,.47)}}}return new Yi(i)}var qg=`
varying vec3 wp;
varying vec2 uvGlass;
varying vec4 clipCoord;
varying vec3 vRight,vUp;
void main() {
  vRight=modelMatrix[0].xyz;
  vUp=modelMatrix[1].xyz;
  wp=(modelMatrix*vec4(position,1.)).xyz;
  uvGlass=uv;
  gl_Position=clipCoord=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`,Wg=`
varying vec3 wp;
varying vec2 uvGlass;
varying vec4 clipCoord;
varying vec3 vRight,vUp;
uniform sampler2D outsideMap,depthMap,mirrorMap,waterMap,handMap;
uniform mat4 mirrorVP;
uniform vec3 wall,sky,sun,bolt;
uniform vec2 px,planes,dim;
uniform float seed,t,film,wet,rain,density,scale,repel,schlick,refraction,glare,roughness,fogged,
  dirt,transmission,quality,flash,day,lights,focus,focusD,level,insideLevel,frost,wind,waves;
uniform bool mips,brush,roof,depthEnabled,broken;
uniform sampler2D damageMap;

float sat(float x){return clamp(x,0.,1.);}
vec3 hash3(vec2 p) {
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yxz+33.33);
  return fract((q.xxy+q.yzz)*q.zyx);
}
float hash(vec2 p) { return hash3(p).x; }
float valueNoise(vec2 p){
  vec2 f=fract(p),i=floor(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
vec2 keep(vec2 p){
  return clamp(1.-abs(fract(p*.5)*2.-1.),.001,.999);
}
float distAt(vec2 p){
  return planes.x*planes.y/(planes.y-texture2D(depthMap,p).r*(planes.y-planes.x));
}
vec3 backdrop(vec2 uv,float blur) {
  if(blur<.48) return texture2D(outsideMap,uv).rgb;
  vec2 stepUV=px*blur;
  float lod=mips?max(0.,log2(blur*.92)):0.;
  vec3 col=textureLod(outsideMap,uv,lod).rgb*2.;
  col+=textureLod(outsideMap,uv+stepUV*vec2(.89,.36),lod).rgb;
  col+=textureLod(outsideMap,uv-stepUV*vec2(.89,.36),lod).rgb;
  col+=textureLod(outsideMap,uv+stepUV*vec2(.36,-.89),lod).rgb;
  col+=textureLod(outsideMap,uv-stepUV*vec2(.36,-.89),lod).rgb;
  return col*(1./6.);
}
// Microdroplets change gradually in place with exposure. Large mobile beads
// clear a channel through this detail, which grows back as the coating dries.
vec4 micro(vec2 p,float pitch,float densityFactor,float dx,float variation){
  vec2 u=p/pitch;
  vec3 h=hash3(floor(u)+variation);
  vec2 local=fract(u)-(.203+h.xy*.594);
  float age=fract(h.z*19.+t*.047*(.24+h.y)*rain);
  float size=mix(.037,.167,h.z*h.z)*(.82+.18*scale);
  size*=smoothstep(0.,.22,age)*(1.-smoothstep(.92,1.,age));
  float r=max(size,.005);
  vec2 q=local/r;
  q.y*=.78+.24*h.z;
  q.x+=.08*q.y*(h.y-.5);
  float a=dot(q,q);
  float aa=clamp(dx/(pitch*r),.02,.99);
  float coverage=(1.-smoothstep(1.-aa,1.+aa,a))*sat(size*pitch*1.55/dx);
  coverage*=smoothstep(0.,.22,densityFactor-h.x*.27-h.z*.36);
  return vec4(q,sqrt(max(0.,1.-a)),coverage);
}
vec2 ripple(vec2 p,float s){
  vec2 u=p*4.16+s;
  float cycle=t*(.87+1.46*hash(floor(u)))+hash(floor(u)+13.)*9.;
  vec3 h=hash3(floor(u)+floor(cycle)*.91);
  float age=fract(cycle);
  vec2 q=fract(u)-.5-(h.xy-.5)*.45;
  float r=length(q);
  float d=(r-age*(.23+.23*h.x));
  float amplitude=exp(-d*d*235.)*(1.-age)*smoothstep(0.,.08,rain-h.z*1.3);
  return q*amplitude*cos(d*64.)/max(.02,r);
}
// Wet aspen leaves caught against the overhead seam. Shape is evaluated
// in the skylight plane so it retains its silhouette under camera movement.
float leafAt(vec2 metric){
  vec2 u=metric*.86;
  vec3 h=hash3(floor(u));
  if(h.x>.19*wet*wind) return 0.;
  vec2 p=(fract(u)-(.16+h.yz*.64))*14.;
  p.y+=min(h.z*.6,t*.024*rain);
  float a=h.z*16.;
  p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
  float w=.43*pow(max(0.,1.-abs(p.y)*1.6),.6)*(1.-p.y*.48);
  float body=(1.-smoothstep(w-.022,w+.022,abs(p.x)+.013*sin(p.y*77.)))*step(abs(p.y),.62);
  float stem=(1.-smoothstep(.009,.018,abs(p.x)))*step(abs(p.y+.44),.54);
  return max(stem,body*(.84+.14*cos(53.*(abs(p.x)*.85-p.y))));
}
void main(){
  vec2 suv=clipCoord.xy/clipCoord.w*.5+.5;
  vec3 N=normalize(cross(vRight,vUp));
  vec3 toEye=cameraPosition-wp;
  float dist=length(toEye);
  vec3 view=toEye/dist;
  float cosV=abs(dot(N,view));
  vec2 edge=min(uvGlass,1.-uvGlass)*dim;
  float rim=min(edge.x,edge.y);
  vec2 p=uvGlass*dim+vec2(seed,seed*.66);
  float dx=max(.00002,length(fwidth(p))*.69);
  bool inside=dot(view,N)>0.;
  float facing=inside?1.:-1.;
  float skyGlint=max(0.,dot(sun,-view));
  float sunPeak=pow(skyGlint,190.);
  float flashPeak=max(0.,dot(bolt,-view));
  vec3 weather=vec3(.033,.042,.066)+sky*.69+vec3(.17,.21,.24)*day+
      flash*vec3(.63,.79,1.)*(.22+flashPeak*.65);
  vec3 warm=vec3(.38,.18,.063)*lights;
  float light=max(.03,dot(weather,vec3(.30,.44,.26)));
  vec3 finger=brush?texture2D(handMap,uvGlass).rgb:vec3(0.);
  float fine=hash(floor(p*720.));
  float frostEdge=(1.-smoothstep(.08,.62,rim))*.53*frost;
  float mistPatch=valueNoise(p*4.7);
  float fog=sat(fogged*(.66+mistPatch*.40+fine*.18)+frostEdge*(mistPatch+.4+fine*.65));
  fog=sat(fog*(1.-finger.r)+finger.b*(.13+.31*fine));
  float focusMix=focus==0.?1.-smoothstep(.34,1.32,dist):focus==1.?1.:
        focus==2.?0.:focus==3.?1.-smoothstep(.09,.85,abs(focusD-dist)/max(.15,dist)):1.;
  float softness=focus==4.?0.:(1.-focusMix)*smoothstep(.3,7.,dist)*.41;
  if(focus==2.)softness=.70;
  float blur=focus==4.?0.:focusMix*(focus==1.?6.8:8.8);
  if(focus==3.||focus==1.||focus==0.) {
    if(depthEnabled&&blur>.1){
      float target=focus==3.?focusD:dist;
      blur*=sat(1.-target/(distAt(suv)*dist/clipCoord.w));
    }
  }
  blur=max(blur,fog*12.+max(0.,roughness-1.)*.94)*(.001/px.y);
  vec4 body=texture2D(waterMap,suv);
  // The target has alpha-weighted RGB because its stamps were blended.
  vec3 cap=body.rgb/max(.001,body.a);
  vec2 g=(cap.xy-.5)/.435;
  float run=1.-smoothstep(.245,.29,cap.b);
  float h=sat((cap.b-.29)/.69);
  float w=body.a;
  float filmD=film*(1.-finger.g);
  float trail=w*run;
  float pinned=filmD*density*(1.-trail*.96);
  if(dx<.02&&pinned>.01) {
    vec4 small=micro(p,.028,pinned,dx,1.);
    if(dx<.007){
      vec4 m=micro(p.yx,.0106,pinned*.9,dx,13.);
      if(m.w>small.w)small=m.yxzw;
    }
    if(dx<.0025&&quality>0.){
      vec4 pin=micro(p,.0039,pinned*.79,dx,8.);
      if(pin.w>small.w)small=pin;
    }
    if(small.w>w){
      g=small.xy;h=small.z;w=small.w;run=0.;
    }
  }
  w*=1.-softness;
  // Submersion, meniscus and refracted underwater bands, in world coordinates.
  float surface=level-wp.y;
  float submerged=0.,meniscus=0.;
  vec2 waterBend=vec2(0.);
  if(surface>-.14 && inside && wp.y>insideLevel){
    float levelY=surface+waves*(.016*sin(p.x*5.+t*2.)+.009*sin(p.x*16.-t*3.)+.004*sin(p.x*37.+t*4.));
    submerged=smoothstep(-.004,.002,levelY);
    meniscus=exp(-abs(levelY)*295.);
    waterBend=(.002*submerged+.002*meniscus)*vec2(sin(wp.y*17.+t)+cos(p.x*13.+t*1.7),sin(p.x*8.-t*1.6));
    w*=1.-submerged;
  }
  vec2 lens=(viewMatrix*vec4(vRight*g.x+vUp*g.y,0.)).xy;
  vec2 aspect=vec2(px.x/px.y,1.);
  float sheet=smoothstep(.61,1.1,rain)*density*(1.-repel*.62)*filmD;
  vec2 drag=vec2(0.);
  if(sheet>.01){
    float linear=p.x+.004*sin(8.*p.y+3.*t);
    drag=.003*vec2(sin(287.*linear+sin(p.y*18.+t*4.))+.7*cos(403.*linear+t),sin(88.*p.x+21.*p.y+8.*t))*sheet;
  }
  vec2 rings=vec2(0.);
  if(roof&&rain>.001) {
    mat2 rot=mat2(.8,.6,-.6,.8);
    rings=ripple(p,0.)+ripple(rot*p*1.24,3.52)*rot;
    drag+=.009*rings;
  }
  vec2 shift=(viewMatrix*vec4(N,0.)).xy;
  vec2 offset=refraction*aspect*(shift*.0018*facing+drag+waterBend);
  float fracture=0.;
  vec2 shard=vec2(0.);
  if(broken){
    vec2 impact=(uvGlass-vec2(.425,.42))*dim/1.48;
    vec3 splinter=texture2D(damageMap,.5+impact).rgb;
    float intact=1.-smoothstep(.365,.499,length(impact));
    fracture=splinter.b*intact;
    shard=(splinter.rg-vec2(128./255.))*intact;
    offset+=shard*aspect*refraction*.058*facing;
  }
  vec2 uv=keep(suv+offset);
  vec3 base=backdrop(uv,blur);
  vec3 droplet=base;
  if(w>.004){
    // Curvature reverses the view through the cap, forming a small inverted
    // image of the scene. The thin ends of a streak refract less than its head.
    vec2 bend=refraction*lens*aspect*mix(.235-h*.063,.041,run);
    vec2 wetUV=keep(uv-bend);
    if(depthEnabled && distAt(wetUV)<clipCoord.w-.06) wetUV=uv;
    droplet=textureLod(outsideMap,wetUV,mips?max(0.,fog*3.+.65-h*.4):0.).rgb;
    float edgeL=1.-h;
    vec2 slope=g*mix(sqrt(max(.0,1.-h*h))/max(.02,length(g)),1.,run);
    float lower=smoothstep(.04,.90,-slope.y);
    float glint=exp(-46.*dot(slope-vec2(-.23,.65),slope-vec2(-.23,.65)));
    float gleam=exp(-145.*pow(abs(length(slope)-.809),2.))*lower;
    float dark=smoothstep(.54,1.,length(slope))*(.70+.07*slope.y);
    droplet*=1.-dark;
    droplet+=weather*(glint*1.19+gleam*.91+lower*.18+edgeL*.047+
       sunPeak*max(0.,g.x)*glare*1.34)*(.89+.6*flash);
    droplet+=warm*glint*.68;
    droplet=mix(droplet,droplet*.77+base*.15,run);
    base=mix(base,droplet,w*mix(.94,.79,run));
  }
  vec3 glareLight=weather*(.014+.046*sunPeak*glare);
  vec3 ambient=inside?warm*.051+weather*.032:weather*(.27+.31*view.y);
  float alignment=1.-step(.03,abs(1.+dot(wall,N)));
  vec3 reflection=ambient;
  if(alignment>.5){
    vec4 projected=mirrorVP*vec4(wp,1.);
    vec2 proj=projected.xy/projected.w*.5+.5;
    vec2 mUV=proj+vec2(-1.,1.)*(lens*w+shard)*aspect*.093*refraction;
    vec4 reflected=texture2D(mirrorMap,clamp(mUV,.001,.999));
    if(quality>0.){
      vec2 doublePane=shift*.004*facing+px*vec2(1.,2.)*roughness;
      vec4 indirect=texture2D(mirrorMap,mUV+doublePane);
      reflected=mix(reflected,indirect,.19+roughness*.07);
    }
    float bounds=min(min(proj.x,1.-proj.x),min(proj.y,1.-proj.y));
    reflection=mix(ambient,reflected.rgb+ambient*(1.-reflected.a),smoothstep(.0,.057,bounds)*step(.0,projected.w));
  }
  float f0=inside?mix(.22,.083,day):.13;
  float F=sat(schlick*(f0+(1.-f0)*pow(1.-cosV,4.4)+w*.078)/(1.+flash*.43));
  float luma=dot(reflection,vec3(.22,.70,.08));
  float loss=(1.-smoothstep(.02,.065,rim))*(.31+.11*roughness);
  vec3 tint=vec3(.974,.997,.99)-vec3(.69,.33,.45)*loss;
  vec3 col=base*tint*(1.-F*.83)*transmission;
  col+=reflection*F+glareLight*glare*(.22+.83*max(.0,luma));
  col+=glare*sunPeak*vec3(1.,.71,.4)*(.06+.24*w);
  if(dirt>.02||finger.b>.0){
    float scratches=pow(max(0.,sin(p.x*930.+p.y*181.+7.*mistPatch)),81.)*smoothstep(.59,.9,mistPatch);
    col+=weather*dirt*(.018+.06*fine+.088*scratches)*(.5+sunPeak*1.8);
  }
  col=mix(col,col*.72+weather*(.43+.15*fine),fog);
  if(broken){
    float glimmer=.56+.44*abs(dot(normalize(view+vec3(.003)),vRight));
    col*=1.-.61*fracture;
    col+=(weather*glimmer+warm*.24+reflection*.29)*fracture;
    col+=weather*length(shard)*.11;
  }
  if(submerged+meniscus>.001){
    float a=sat(.33+surface*.39);
    vec3 blue=vec3(.013,.14,.18)*(light+.036);
    float glisten=pow(sat(.50+.25*sin(39.*(p.x-.5*p.y)+t)+.25*cos(24.*p.y-t*2.)),4.);
    col=mix(col,blue*(1.+glisten*.39)+col*vec3(.18,.55,.64),a*submerged);
    col+=meniscus*weather*.37;
  }
  if(roof){
    col+=weather*length(rings)*.14;
    float leaf=leafAt(p);
    col=mix(col,vec3(.15,.064,.013)*light,leaf);
  }
  gl_FragColor=vec4(max(col,vec3(.0)),1.);
}
`;function Dh(i,e,t,n){let r=(...N)=>new V(...N),s=(...N)=>new Oe(...N),o=N=>({value:N}),a=new ai,l=new Lt(64,64,{depthBuffer:!1,stencilBuffer:!1}),c=new at({vertexShader:Vg,fragmentShader:Bg,transparent:!0,side:ft,depthTest:!1,depthWrite:!1,forceSinglePass:!0}),h=[],u=[],d=null,f={waterMap:o(l.texture),px:o(s()),planes:o(s(t.near,t.far)),outsideMap:o(n.background),mirrorVP:o(n.matrix),mirrorMap:o(n.reflection),depthMap:o(n.depth),depthEnabled:o(!!n.depth),mips:o(!!n.background.generateMipmaps),wall:o(n.wall),sky:o(e.skyColor),sun:o(e.sunDir),bolt:o(e.boltDir)};for(let N of["t","film","rain","density","scale","repel","schlick","refraction","glare","roughness","dirt","transmission","quality","flash","day","lights","focus","focusD","level","insideLevel","frost","fogged","wet","wind","waves"])f[N]=o(0);function p(N,$,L,z,C,Y=0,B="",Q=!1){let G=new at({uniforms:{...f,handMap:o(null),brush:o(!1),dim:o(s(z,C)),broken:o(!1),damageMap:o(null),seed:o(h.length*3.713),roof:o(Q)},vertexShader:qg,fragmentShader:Wg,side:ft,depthTest:!0,depthWrite:!0}),q=new et(new Pt(z,C),G);q.position.set(N,$,L),q.rotation.set(Q?Math.PI/2:0,Y,0),q.name=B||(Q?"Skylight":"Double glazing"),q.renderOrder=40,i.add(q);let ee=new Mc(z,C,a,c,q,Q);ee.normal=r(0,0,1).applyQuaternion(q.quaternion),ee.up=r(0,1,0).applyQuaternion(q.quaternion),ee.right=r(1,0,0).applyQuaternion(q.quaternion),ee.slide=B,ee.center=N,ee.box=new vn().setFromObject(q),ee.box.expandByScalar(.01),ee.elapsed=0,ee.last=-1,h.push(ee),u.push(q)}for(let N=0;N<8;N++){let $=-8.75+2.5*N;N===2?(p($,.5,-7,2.5,1),p($,3.5,-7,2.5,1),p($,2,-6.915,2.5,2,0,"window")):N===4?p($,1.95,-6.915,2.5,3.8,0,"door"):p($,2,-7,2.5,4),p($,2,7,2.5,4,Math.PI)}for(let N=0;N<6;N++)for(let $ of[-1,1])p($*10,2,-7+7/3*(N+.5),7/3,4,-$*Math.PI*.5);for(let N=0;N<4;N++)for(let $=-1;$<=1;$++)p(-3.75+N*2.5,4,7/3*$,2.5,7/3,0,"",!0);let x=0,g=-1,m=0,M=!1,T=new je,w=new Si,F=new Ge,y=new Cs,I=r(),P=null;function E(){for(let N of h)N.size=N.segments=N.mark=N.tail=0,N.initial=!1,N.elapsed=1/15,N.path.fill(0),N.mask&&(N.mask.image.data.fill(0),N.mask.needsUpdate=!0);g=0,m=1.5}function _(N,$){if($==="clean")return E(),!0;if(!N)return P=null,!1;y.setFromCamera(N,t);let L=y.intersectObjects(u,!1)[0];if(!L)return!1;let z=h[u.indexOf(L.object)];if($==="squeegee"&&I.subVectors(t.position,L.point).dot(z.normal)>0)return!1;let C=z.w*L.uv.x,Y=z.h*L.uv.y,B=performance.now();if(P&&P.a===z&&$===P.tool&&B-P.now<270){let Q=P.x-C,G=P.y-Y,q=Math.hypot(Q,G),ee=Math.min(24,Math.ceil(q/($==="finger"?.02:$==="spray"?.112:.04)));for(let ie=1;ie<ee;ie++)z.brush(C+Q*ie/ee,Y+G*ie/ee,$)}return z.brush(C,Y,$),P={x:C,y:Y,a:z,tool:$,now:B},!0}function U(N,$,L){let z=e.quality|0,C=n.background.image.width,Y=n.background.image.height,B=[.82,1,1.18,1.46][z];l.setSize(Math.min(3072,Math.ceil(C*B)),Math.min(2400,Math.ceil(Y*B))),f.px.value.set(1/C,1/Y),f.outsideMap.value=n.background,f.mirrorMap.value=n.reflection,f.mirrorVP.value=n.matrix,f.wall.value=n.wall,f.depthMap.value=n.depth,f.depthEnabled.value=!!n.depth,f.mips.value=!!n.background.generateMipmaps,f.sky.value=e.skyColor,f.sun.value=e.sunDir,f.bolt.value=e.boltDir,e.autoClean&&!M&&E(),M=e.autoClean,m=Math.max(0,m-N);let Q=e.autoClean||m>0?0:e.rain*(e.precip==="Snow"?.02:e.precip==="Hail"?.32:e.precip==="Sleet"?.55:1),G=Math.sqrt(Q)*(1-e.repel*.45);g<0&&(g=G),g+=(G-g)*(1-Math.exp(-N*(g>G?.094+.08*e.repel:.39+Q*.35)));let q=bc((1-e.glassTemp)/20)*e.wet*.24;f.fogged.value=(e.autoClean?0:1-m/1.5)*pi(e.condensation+q),f.rain.value=Q,f.film.value=g,f.density.value=e.glassDensity,f.scale.value=e.dropSize,f.t.value=$,f.quality.value=z,f.schlick.value=e.reflection,f.repel.value=e.repel,f.refraction.value=e.refraction,f.glare.value=e.glare,f.roughness.value=e.roughness,f.dirt.value=e.autoClean?0:1-e.cleanliness,f.transmission.value=e.transmission,f.day.value=e.day,f.flash.value=e.flash,f.lights.value=e.lights+.68*e.fire,f.focus.value=["Auto","Glass","Landscape","Manual","Off"].indexOf(e.focus),f.focusD.value=e.distance,f.frost.value=bc((-e.glassTemp+2)/12)*(e.snow+.26*e.wet),f.level.value=e.level,f.insideLevel.value=e.insideLevel,f.wet.value=e.wet,f.wind.value=e.wind,f.waves.value=e.waves,T.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),w.setFromProjectionMatrix(T);let ee=t.position,ie=Math.abs(ee.x)>10||Math.abs(ee.z)>7||ee.y>4.01;x=0;for(let j of h){let ue=j.mesh;if(j.stamp.visible=!1,j.slide&&(j.slide==="window"&&(e.broken&&!d&&(d=Xg()),ue.material.uniforms.broken.value=!!e.broken,ue.material.uniforms.damageMap.value=d),ue.position.x=j.center+e[j.slide]*2.5,ue.updateMatrixWorld(),j.box.setFromObject(ue).expandByScalar(.01)),!w.intersectsBox(j.box)||ie&&I.subVectors(ee,ue.position).dot(j.normal)>0)continue;let we=j.box.distanceToPoint(ee);we>30||(j.rain=Q,j.lod=1/(1+Math.max(0,we-1.4)**2*[.26,.126,.082,.056][z]),j.last!==-1&&$-j.last>13&&(j.size=j.segments=j.tail=0,j.path.fill(0),j.initial=m<=0),j.last=$,j.elapsed+=N,j.initial||j.elapsed>=1/(we<3?60:we<7?28:16)?(j.step(Math.min(.065,j.elapsed),e),j.upload(e,j.elapsed),j.elapsed=0):j.stamp.visible=j.stamp.geometry.instanceCount>0,j.stamp.position.copy(ue.position).addScaledVector(j.right,-j.w*.5).addScaledVector(j.up,-j.h*.5),ue.material.uniforms.brush.value=j.mark>0,ue.material.uniforms.handMap.value=j.mask||null,x+=j.size)}let W=L.getRenderTarget(),re=L.getClearAlpha();L.getClearColor(F);let ae=L.autoClear;L.autoClear=!1,L.setRenderTarget(l),L.setClearColor(0,0),L.clear(!0,!1,!1),(x||g>.001)&&L.render(a,t),L.setRenderTarget(W),L.autoClear=ae,L.setClearColor(F,re)}return{update:U,count:()=>x,interact:_}}var{sin:$h,cos:wc,PI:Yg,pow:Qg,random:Mt,exp:js,max:Tc,min:cr}=Math,Jr=V,Ch=i=>Tc(0,cr(1,i)),Xn=i=>new Ge(i),jg=`
varying vec3 ray;
void main(){ray=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}
`,Jg=`
varying vec3 ray;
uniform sampler2D tex;
uniform vec3 sun,fogColor,zenith,bolt,tint;
uniform vec2 offset;
uniform float light,day,cloud,thickness,darkness,front,haze,height,speed,phase,moon,glare,flash,detail,turb,after;
float noise(vec2 p){vec2 i=floor(p);vec2 u=fract(p); u=u*u*(3.-2.*u);return texture2D(tex,(i+u+.5)/256.).r;}
float fb(vec2 p){
 mat2 a=mat2(1.72,-1.21,1.21,1.72);
 float n=0.,f=.54;
 for(int i=0;i<7;i++){n+=f*noise(p);p=a*p+6.4;f*=.506;if(float(i)>detail+1.5)break;}
 return n;
}
void main(){
 vec3 d=normalize(ray);
 float alt=max(.001,d.y), mu=dot(d,sun),su=max(0.,mu);
 float dusk=exp(-15.*abs(sun.y-.027)), glow=pow(su,6.);
 vec3 sol=mix(vec3(1.,.88,.68),vec3(1.,.38,.128),dusk);
 vec3 horizon=mix(fogColor,mix(vec3(.29,.48,.76),vec3(1.42,.41,.116),dusk*glow)*day,day*.23);
 vec3 sky=mix(horizon,zenith,smoothstep(.02,.74,alt));
 sky+=sol*(.3*glow+glare*.95*pow(su,88.)+36.*smoothstep(.99993,.99998,su))*light*day;
 vec3 md=normalize(vec3(-sun.x+.32,abs(sun.y)*.35+.29,-.93));float ml=max(0.,dot(d,md));
 vec2 mp=vec2(dot(d-md,normalize(cross(md,vec3(0,1,0)))),d.y-md.y)*82.;
 float mf=smoothstep(.05,-.05,length(mp)-1.)*smoothstep(.98,1.,length(mp+vec2(phase*2.,0.)));
 sky+=moon*(1.-day)*vec3(.6,.79,1.)*(mf*4.+.13*pow(ml,390.)+.038*pow(ml,38.));
 vec2 stars=d.xz/(alt+.28)*600.;float bright=texture2D(tex,(floor(stars)+.5)/256.).g;
 sky+=smoothstep(.997,1.,bright)*(1.-day)*min(1.,alt*5.)*.7*max(0.,1.-length(fract(stars)-.5)*2.25);
 // Project the view through multiple independently advected cloud layers.
 vec2 p=d.xz*(height*1.35+.3)/(alt+.086)+offset;
 float warp=noise(p*.63+speed*.06)-.5;
 p+=warp*turb*.93;
 float den=fb(p),sunDen=fb(p+sun.xz*.19+vec2(.08));
 float low=fb(p*1.38+offset*1.7+vec2(4.1,speed*.07));
 float cover=cloud+(front-.5)*(.5+d.z*.4);
 float body=smoothstep(.67-cover*.49,.87-cover*.48,den+.1*warp);
 float scud=smoothstep(.62-cover*.24,.87-cover*.25,low);
 float aa=1.-exp(-max(.01,thickness)*(body*2.85+scud*1.73));
 vec3 dark=mix(vec3(.008,.013,.026),vec3(.062,.093,.141),day);
 vec3 cloudlight=mix(vec3(.042,.058,.095),vec3(1.15,1.23,1.31),day);
 float diffuse=clamp(.64+(den-sunDen)*1.57-.38*body-.19*scud+.3*(1.-den),.03,1.);
 diffuse*=1.-.7*min(1.,darkness*cloud);
 vec3 vapor=mix(dark,cloudlight,diffuse*diffuse);
 vapor+=sol*day*(.08+glow)*(.21+1.56*dusk)*max(.0,.8-body*.49-scud*.57);
 vapor=mix(vapor,dark,scud*.48);
 sky=mix(sky,vapor,aa); sky*=mix(vec3(1.),vec3(1.37,.67,.39),dusk*glow);
 float arc=length(d-bolt);
 sky+=tint*flash*(.021+(.11+.23*low)/(1.+13.*arc*arc)+.42*exp(-arc*6.));
 float shaft=fb(vec2(atan(d.x,d.z)*18.+offset.x,alt*2.9+speed*.1));
 float mist=clamp((.22+haze)*exp(-alt*5.7)+(shaft-.35)*smoothstep(.38,0.,alt)*cloud*1.45,.0,1.);
 sky=mix(sky,fogColor,max(mist,1.-smoothstep(.0,.09,alt)));
 sky+=after*(vec3(.61,.19,.05)*exp(-abs(mu+.743)*177.)+vec3(.16,.37,.66)*exp(-abs(mu+.765)*172.));
 gl_FragColor=vec4(max(sky,0.),1.);
}`;function Kg(i,e){let n=new mt,r=new Float32Array(3200*18),s=new Float32Array(3200*18),o=new Float32Array(3200*18);for(let[d,f]of[["position",r],["other",s],["params",o]])n.setAttribute(d,new xt(f,3).setUsage(Fn));let a={energy:{value:0},color:{value:new Ge}},l=new et(n,new at({depthWrite:!1,side:ft,blending:Nn,transparent:!0,uniforms:a,vertexShader:`
 attribute vec3 other,params;varying vec2 v;
 void main(){vec4 a=projectionMatrix*viewMatrix*vec4(position,1.);vec4 b=projectionMatrix*viewMatrix*vec4(other,1.);
 vec2 n=normalize(vec2(b.y*a.w-a.y*b.w,a.x*b.w-b.x*a.w)+vec2(0.00001));v=params.xy;
 a.xy+=n*(params.z*a.w);gl_Position=a;}`,fragmentShader:`
 uniform float energy;uniform vec3 color;varying vec2 v;
 void main(){float r=abs(v.x);vec3 c=color*(.68*exp(-5.*r)+.16*exp(-1.7*r))+vec3(9.)*exp(-r*r*172.);
 gl_FragColor=vec4(c*energy*v.y*(1.-r),1.);}`}));l.forceSinglePass=!0,l.renderOrder=1,l.frustumCulled=!1,n.setDrawRange(0,0),i.add(l);let c=0;function h(d,f,p){if(!(c>=3200*18))for(let x=0;x<6;x++){let g=[1,1,0,1,0,0][x],m=[1,-1,1,-1,-1,1][x];(g?d:f).toArray(r,c),(g?f:d).toArray(s,c),o[c++]=m,o[c++]=p,o[c++]=m*(g?1:-1)*(.0048+.021*p)}}function u(d,f,p,x,g){if(c>=3200*18)return;if(p<1)return h(d,f,x);let m=d.distanceTo(f),M=d.clone().lerp(f,.42+Mt()*.16).addScaledVector(new Jr(Mt()-.5,Mt()-.5,Mt()-.5),m*.37);if(u(d,M,p-1,x,g),u(M,f,p-1,x,g),g<3&&p>2&&Mt()<e.branches*.43){let T=M.clone().addScaledVector(new Jr(Mt()-.5,-.18-Mt()*.39,Mt()-.5),m*1.24);u(M,T,cr(6,p),x*(.45+Mt()*.33),g+1)}}return{build(d,f,p){let x=cr(530,f),g=d.clone().multiplyScalar(x);g.y=0;let m=g.clone().add(new Jr((Mt()-.5)*.23,.45+Mt()*.22,(Mt()-.5)*.24).multiplyScalar(x));c=0,p==="Horizontal"&&(g.y=x*.39,g.add(new Jr(d.z,0,-d.x).multiplyScalar(x*.69)),m.y=x*.28),p==="Fork"&&u(m,g.clone().add(new Jr(-d.z,0,d.x).multiplyScalar(x*.31)),7,.65,0),p==="Horizon"&&(m.y*=.48),["Sheet","Cloud"].includes(p)||u(m,g,8,1,0);for(let M in n.attributes)n.attributes[M].needsUpdate=!0;n.setDrawRange(0,c/3)},set(d){a.color.value.set(e.boltColor),a.energy.value=d,l.visible=!0,n.setDrawRange(0,d>.01?c/3:0)}}}function Lh(i,e,t,n){let r=new Uint8Array(131072);for(let $=0;$<r.length;$++)r[$]=Mt()*256;let s=new nn(r,256,256,Ns);s.wrapS=s.wrapT=un,s.magFilter=s.minFilter=gt,s.needsUpdate=!0;let o={};for(let $ of"tex sun fogColor zenith bolt tint offset light day cloud thickness darkness front haze height speed phase moon glare flash detail turb after".split(" "))o[$]={value:0};o.tex.value=s,o.bolt.value=e.boltDir,o.sun.value=e.sunDir,o.offset.value=new Oe,o.zenith.value=Xn(0),o.tint.value=Xn(0),o.fogColor.value=e.skyColor;let a=new et(new Gt(2,2,2),new at({vertexShader:jg,fragmentShader:Jg,uniforms:o,depthWrite:!1,side:Nt}));a.renderOrder=999,a.frustumCulled=!1,i.add(a);let l=new Fs(14609919,9077109),c=new Or,h=new Or;i.add(l,c,h);for(let $ of[c,h])$.castShadow=!0,Object.assign($.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:95}),$.shadow.mapSize.set(1024,1024),$.shadow.bias=-27e-5,$.shadow.normalBias=.024,$.shadow.autoUpdate=!1,$.shadow.needsUpdate=!0;let u=Kg(i,e),d=new Jr,f=Xn(3706064),p=Xn(463655),x=Xn(5992587),g=Xn(16756599),m=Xn(11850475),M=Xn(7835560),T=Xn(1122618),w=Xn(12507903),F=2,y=9,I=0,P=0,E=-100,_=-1;function U($=!1,L,z){t.getWorldDirection(d);let C=Math.atan2(d.x,-d.z)+($?(Mt()-.5)*.45:(Mt()-.5)*(Mt()<.55?1.8:6.28));d.set($h(C),0,-wc(C));let Y=L??cr(e.minDist,e.maxDist)+Mt()*Math.abs(e.maxDist-e.minDist),B=z||(e.kind!=="Mixed"?e.kind:$?"Fork":Mt()<e.cloudChance?Mt()<.5?"Sheet":"Cloud":["Fork","Ground","Horizontal","Horizon","Ground"][Math.floor(Mt()*5)]);e.boltDir.copy(d),e.boltDir.y=.26,e.boltDir.normalize(),h.position.copy(d),h.position.y=.68,h.position.multiplyScalar(36),h.shadow.needsUpdate=!0,u.build(d,Y,B),P=e.intensity*cr(2,1.5/(.65+Y/2450))*(B==="Horizon"?.34:B==="Sheet"?.6:1),I=Mt()<e.repeat?1+(Mt()<.3?1:0):0,F=0,n.thunder(Y,C,B),y=60*(.55+Mt()*.9)/Tc(.01,e.frequency)}function N($,L){e.enabled&&e.frequency>0&&(y=cr(y,81/e.frequency),(y-=$)<=0&&U());let z=F/e.duration,C=js(-z*16)+.19*js(-z*4);for(let ie=1;ie<=I;ie++)z>.19*ie&&(C+=.81*js(-23*(z-.19*ie)));e.flash=e.flashes==="Off"?0:P*(e.flashes==="Reduced"?.11*js(-z*4):C),F+=$,u.set(Math.pow(e.flash,.71)*1.45),h.intensity=e.flash*2.72,h.color.set(e.boltColor);let Y=(e.time-6.75)*Yg/13,B=$h(Y),Q=js(-Qg((B-.085)*6,2));e.sunDir.set(-.3*wc(Y)-.16,B,wc(Y)-.27).normalize(),e.day=Ch((B+.205)*3.05);let G=Ch(e.cloud*e.darkness*.96),q=e.day;e.skyColor.copy(m).lerp(M,G).lerp(g,Q*.47*(1-G*.72)).lerp(T,1-q),e.skyColor.r+=e.flash*.13,e.skyColor.g+=e.flash*.17,e.skyColor.b+=e.flash*.25,i.fog.color.copy(e.skyColor),i.fog.density=(78e-5+.015*e.fog*e.fog+.004*e.rain*e.rain+.0018*e.fog)/e.visibility,o.zenith.value.copy(f).lerp(x,G).lerp(p,1-q),o.offset.value.x-=e.wx*$*e.cloudSpeed*.033,o.offset.value.y-=e.wz*$*e.cloudSpeed*.033,o.tint.value.copy(h.color);let ee={cloud:e.cloud,light:e.sun,day:q,height:e.cloudHeight,thickness:e.thickness,darkness:e.darkness,front:e.front,haze:e.fog,speed:L*.14*e.cloudSpeed,phase:e.phase,moon:e.moon,glare:e.glare,flash:e.flash,detail:e.quality,turb:e.turbulence,after:e.wet*(1-e.cloud)*q*.36};for(let ie in ee)o[ie].value=ee[ie];c.position.copy(e.sunDir).multiplyScalar(38),c.position.y=Tc(4,Math.abs(c.position.y)),c.color.set(16774627).lerp(g,Q).lerp(w,1-q),c.intensity=q*(2.55-2.31*G)*e.sun+.13*e.moon*e.phase*(1-q),l.color.set(14938111).lerp(w,G*.7).lerp(g,Q*.17),l.intensity=.13+.09*e.moon*(1-G)+q*(1.33-.59*G)+e.flash*.98,(L-E>.75||Math.abs(_-e.time)>.15)&&(_=e.time,E=L,c.shadow.needsUpdate=!0)}return{update:N,strike:U,hemi:l,sun:c,bolt:h,mesh:a,soon(){y=cr(y,1.5+Mt()*4)}}}var Zg=`
attribute vec4 seed;
uniform float t,fall,breeze,variation,rain,dropSize,day,flash,door,opening,ice,snow,splash,level,daylight;
uniform vec2 shift,drift;
uniform sampler2D terrain;
varying vec3 alphaUV;
varying vec3 tint;
varying vec3 wp;
float ground(vec2 p){
 float h=texture2D(terrain,p/96.+.5).r;
 if(abs(p.x)<10.0&&p.y>-10.&&p.y<-7.)h=0.;
 if(abs(p.x)<10.05&&abs(p.y)<7.05)h=4.04;
 if(p.x>5.&&p.x<10.1&&p.y>-10.1&&p.y<-7.)h=3.56;
 return max(h,level);
}
void main(){
 float flake=step(seed.w,snow);
 float hail=step(1.01-ice,seed.w);
 float nearfield=step(.41,fract(seed.z*71.47));
 float span=mix(66.,31.,nearfield);
 float speed=(.77+.4*fract(seed.w*831.))*mix(1.,.197,flake);
 vec3 p;
 p.xz=mod(seed.xy*span+shift-cameraPosition.xz+span*.5,span)-span*.5+cameraPosition.xz;
 p.xz+=flake*vec2(sin(t+seed.z*350.),cos(t*1.123+seed.x*95.))*.39;
 float h=ground(p.xz);
 float phase=fract(seed.z-fall*speed/19.);
 p.y=phase*19.+max(-.6,cameraPosition.y-10.);
 vec3 vel=vec3(drift.x,-speed*9.,drift.y);
 float alpha=(.24+.64*seed.w)*mix(.68,1.,nearfield);
 float size=(.0031+.0030*seed.w)*dropSize;
 vec3 eye=normalize(cameraPosition-p);
 vec3 right=normalize(cross(eye,vel));
 vec3 motion=vel*(.015+.020*seed.z);
 if(flake+hail>.5){
  motion=normalize(cross(right,eye))*size*4.2;
  size*=2.2;alpha*=1.46;
 }
 if(breeze>.5){
  float age=fract(seed.z+t*(2.6+seed.w*1.6));
  p.y=h+.004+(age-age*age)*(.13+.36*hail)*seed.w*dropSize;
  p.xz+=age*(drift*.012+vec2(seed.z-.5,seed.w-.5)*.21);
  motion=vec3(.001,.019+.033*hail,.0);
  size*=1.38;
  alpha*=(1.-age)*splash*1.34*(1.-flake);
  if((abs(p.x)<10.1&&abs(p.z)<7.1)||(p.x>5.&&p.x<10.2&&p.z>-10.2&&p.z<-7.))alpha=0.;
 }else if(p.y<h){
  // A ray can reach the interior only after passing through the clear part of an opening.
  float along=(p.z+7.)/max(.01,drift.y);
  float x0=p.x-along*drift.x, y0=p.y-along*vel.y;
  bool allowed=(x0>.04&&x0<door*2.5-.03&&y0<3.86)||(x0> -4.96&&x0<-5.+opening*2.5-.03&&y0>1.04&&y0<2.96);
  if(!allowed||along<0.||along>.36||p.y<.04||drift.y<.2||abs(p.z)>7.||abs(p.x)>10.)alpha=0.;
 }
 float dist=distance(cameraPosition,p);
 float width=max(size,.00064*dist);
 alpha*=smoothstep(.36,1.94,dist)*clamp(size/width,.2,1.)*(1.-smoothstep(.38,.51,length(p.xz-cameraPosition.xz)/span));
 wp=p+right*position.x*width+motion*position.y;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 alphaUV=vec3(position.xy,alpha);
 tint=vec3(.55,.69,.83)*(.41+.68*day)+.35*daylight*vec3(1.,.63,.27)+vec3(.61,.86,1.)*flash;
}`,e1=`
uniform float door,opening;
varying vec3 alphaUV,tint,wp;
void main(){
 if(alphaUV.z<.003)discard;
 if(wp.y<4.04&&abs(wp.x)<10.&&abs(wp.z)<7.){
  if(wp.z> -3.||wp.y<.02||(door<.01&&opening<.01))discard;
 }
 float a=alphaUV.z*(1.-abs(alphaUV.x))*(1.-alphaUV.y*alphaUV.y);
 gl_FragColor=vec4(tint,a*.67);
}`;function Oh(i,e,t,n){let r=new cn;i.add(r);let s=new Float32Array(256*256),o=new nn(s,256,256,Fi,zt),a={terrain:{value:o},shift:{value:new Oe},drift:{value:new Oe}};for(let d of"t fall variation rain dropSize day flash door opening ice snow splash level daylight".split(" "))a[d]={value:0};function l(d,f){let p=new Pn;p.setAttribute("position",new Ye([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),p.setIndex([0,1,2,1,3,2]);let x=new Float32Array(d*4);for(let M=0;M<x.length;M++)x[M]=Math.random();p.setAttribute("seed",new Kt(x,4));let g=new at({uniforms:{...a,breeze:{value:+f}},vertexShader:Zg,fragmentShader:e1,transparent:!0,depthWrite:!1,side:ft,forceSinglePass:!0}),m=new et(p,g);return m.renderOrder=2,m.frustumCulled=!1,r.add(m),p}let c=l(64e3,!1),h=l(16500,!0),u=-1;return{group:r,get count(){return c.instanceCount+h.instanceCount},update(d,f){if(u!==e.env){u=e.env;for(let y=0;y<256;y++)for(let I=0;I<256;I++)s[y*256+I]=n.height((I-127.5)*.375,(y-127.5)*.375);o.needsUpdate=!0}let p=a,x=e.precip==="Snow"?1:e.precip==="Sleet"?.46:0,g=e.precip==="Hail"?1:e.precip==="Sleet"?.31:0,m=Math.floor([9200,19300,26200,32e3][e.quality]*e.rain*e.density*(1-.49*x));c.instanceCount=m,h.instanceCount=e.splash===0?0:Math.floor(m*.24),r.children.forEach(y=>y.visible=m>0);let M=e.rainHeading*Math.PI/180,T=Math.cos(M),w=Math.sin(M);p.drift.value.set(e.wx*T+e.wz*w,e.wz*T-e.wx*w).multiplyScalar(16*e.angle),p.shift.value.addScaledVector(p.drift.value,d*e.speed),p.fall.value+=d*e.speed*9;let F={t:f,day:e.day,daylight:Math.max(0,e.sunDir.y)*(1-e.cloud),rain:e.rain,dropSize:e.dropSize,level:e.level,door:e.door,opening:e.window,flash:e.flash,snow:x,ice:g,splash:e.splash};for(let y in F)p[y].value=F[y]}}}var t1="varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",n1=`
varying vec2 v;
uniform sampler2D src;
uniform vec2 pixel;
uniform float exposure,fade,warmth,glow,time,under,quality;
float luma(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 aa(vec2 uv){
 vec3 m=texture2D(src,uv).rgb;
 vec3 a=texture2D(src,uv+pixel*.5).rgb,b=texture2D(src,uv-pixel*.5).rgb,
 c=texture2D(src,uv+pixel*vec2(.5,-.5)).rgb,d=texture2D(src,uv+pixel*vec2(-.5,.5)).rgb;
 float lo=min(min(luma(a),luma(b)),min(luma(c),luma(d))),hi=max(max(luma(a),luma(b)),max(luma(c),luma(d)));
 if(hi-lo>max(.04,hi*.16)){
  vec2 dir=vec2(luma(a+d-b-c),luma(b+d-a-c));
  dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+.07*hi+.018),vec2(-3.),vec2(3.))*pixel;
  vec3 e=.5*(texture2D(src,uv+dir*.265).rgb+texture2D(src,uv-dir*.265).rgb);
  return mix(m,e,.46);
 }
 return m;
}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){
 vec2 uv=v+under*.004*vec2(sin(v.y*38.+time*1.8),cos(v.x*31.+time));
 vec3 c=quality<.5?texture2D(src,uv).rgb:aa(uv);
 if(glow>.0){
  vec3 a=textureLod(src,uv,3.).rgb,b=textureLod(src,uv,5.).rgb;
  c+=glow*(max(a-.55,0.)*.38+max(b-.38,0.)*.37);
 }
 c*=mix(vec3(.82,.98,1.22),vec3(1.19,1.,.78),warmth);
 c=mix(c,c*vec3(.21,.56,.58)+vec3(.005,.048,.063),under);
 c=aces(max(c,0.)*exposure*(1.02-.49*dot(v-.5,v-.5)));
 c=pow(c,vec3(.454545));
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.545)-.5)/255.;
 gl_FragColor=vec4(c*fade,1.);
}`;function Gh(i,e,t,n){let r=new Na({canvas:i,alpha:!1,antialias:!1,powerPreference:"high-performance",stencil:!1}),s=new ai,o=new ai,a=new cn,l=new ai;s.fog=new ys(7443381,.0028),s.add(o,a),o.name="home",r.autoClear=!1,r.info.autoReset=!1,r.shadowMap.type=Ls;let c,h=!1;function u(){!h&&t.quality>=2&&g===rn&&(h=!0,new ka().load(window.roomFiles?.["misty_pines_1k.hdr"]||"./assets/light/misty_pines_1k.hdr",Te=>{Te.mapping=Nr,c=Te},void 0,()=>{console.warn("HDR image unavailable. Keeping the dynamic sky lighting.")})),s.environment=o.environment=t.quality>=2&&c?c:null,s.environmentIntensity=o.environmentIntensity=.025+.19*t.day*(1-.45*t.cloud)}let d=Lh(s,t,e,n);d.update(0,0);let f=Sh(o,t,e),p=Fh(a,t,e,s),x=Oh(s,t,e,p),g=r.extensions.has("EXT_color_buffer_float")?rn:yn,m={type:g,generateMipmaps:!0,minFilter:Gl},M=new Lt(1,1,{...m,depthTexture:new Qi(1,1,zn)}),T=new Lt(1,1,m),w=new Lt(1,1,{type:g}),F={background:M.texture,depth:M.depthTexture,reflection:w.texture,matrix:new je,wall:new V},y=Dh(l,t,e,F),I=(Te,de,_e=!1)=>new et(new Pt(2,2),new at({uniforms:Te,vertexShader:t1,fragmentShader:de,depthTest:_e,depthWrite:_e,depthFunc:Gr})),P=I({src:{value:M.texture},z:{value:M.depthTexture}},"varying vec2 v;uniform sampler2D src,z;void main(){gl_FragColor=texture2D(src,v);gl_FragDepth=texture2D(z,v).x;}",!0),E={src:{value:T.texture},pixel:{value:new Oe}};for(let Te of["under","time","exposure","warmth","glow","fade","quality"])E[Te]={value:0};let _=I(E,n1),U=new Ki(-1,1,1,-1,0,1),N=0,$=1,L=-10,z=new V,C=new V,Y=new V,B=new V,Q=new Tt,G=new hn,q=[d.hemi,d.sun,d.bolt].map(Te=>{let de=Te.clone();return de.castShadow=!1,o.add(de),de}),ee=[d.hemi,d.sun,d.bolt];q.forEach(Te=>Te.visible=!1);let ie={fps:0,ms:0,calls:0,triangles:0,glass:0,drops:0,mirror:0,sky:0,scale:1};function W(Te){e.getWorldDirection(Y);let de=e.position,_e=Math.abs(Y.x),O=Y.y,Fe=Math.abs(Y.z);C.set(0,0,0),O>Math.max(_e,Fe)*.84?C.y=1:_e>Fe?C.x=Math.sign(Y.x):C.z=Math.sign(Y.z)||1;let Ue=(C.y?4:C.x?10:7)-de.dot(C);if(Ue<0||Math.abs(de.x)>10.02||Math.abs(de.z)>7.02||de.y>4.03||!t.reflection){F.wall.set(0,0,0);return}Te-L<[.24,.13,.072,.043][t.quality]&&C.equals(F.wall)&&de.distanceToSquared(z)<.006&&e.quaternion.angleTo(G)<.09&&t.flash<.05||(L=Te,z.copy(de),G.copy(e.quaternion),F.wall.copy(C),Q.position.copy(de).addScaledVector(C,Ue*2),Q.up.copy(B.set(0,1,0).applyQuaternion(e.quaternion).reflect(C)),Q.lookAt(Y.reflect(C).add(Q.position)),Q.fov=Math.min(120,e.fov*1.14),Q.near=Math.max(.045,Ue*.79),Q.far=55,Q.aspect=e.aspect,Q.updateProjectionMatrix(),Q.updateMatrixWorld(),F.matrix.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),q.forEach((ye,Me)=>{ye.visible=!0,ye.color.copy(ee[Me].color),ye.intensity=ee[Me].intensity,ye.position.copy(ee[Me].position)}),r.setRenderTarget(w),r.setClearColor(0,0),r.clear(),r.render(o,Q),q.forEach(ye=>ye.visible=!1))}let re=-1;function ae(){let Te=t.quality;Te!==re&&(re=Te,$=1,d.sun.shadow.needsUpdate=d.bolt.shadow.needsUpdate=!0);let de=Math.min([950,1400,1900,2560][Te]/innerWidth,devicePixelRatio)*t.resolution*(t.adaptive?$:1),_e=Math.max(240,Math.round(innerWidth*de)),O=Math.max(140,Math.round(innerHeight*de));(_e!==i.width||O!==i.height)&&(r.setSize(_e,O,!1),T.setSize(_e,O),M.setSize(_e,O),E.pixel.value.set(1/_e,1/O),L=-10);let Fe=Math.ceil(_e*[.27,.4,.54,.68][Te]*t.mirrorQuality);w.setSize(Fe,Math.round(Fe*O/_e)),(e.fov!==t.fov||e.aspect!==innerWidth/innerHeight)&&(e.fov=t.fov,e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix()),ie.scale=de}function j(Te,de){r.info.reset(),ae();let _e=e.position,O=t.shadows&&t.quality>=1;r.shadowMap.enabled!==O&&(r.shadowMap.enabled=O,d.bolt.shadow.needsUpdate=d.sun.shadow.needsUpdate=O),e.updateMatrixWorld();let Fe=performance.now();d.update(Te,de),u(),ie.sky=performance.now()-Fe;let Ue=t.lights;t.outage&&(t.lights=0),f.update(Te,de),p.update(Te,de),x.update(Te,de),N++,Fe=performance.now(),W(de),x.group.visible=!1,p.reflect(r,e),x.group.visible=!0,ie.mirror=performance.now()-Fe,y.update(Te,de,r),r.setRenderTarget(M),r.clear(),r.render(s,e),r.setRenderTarget(T),r.clear(),r.render(P,U),r.render(l,e),E.under.value=+(_e.y<(Math.abs(_e.x)<10&&Math.abs(_e.z)<7&&_e.y<4?t.insideLevel:t.level)),E.time.value=de,E.exposure.value=t.exposure*(1+.23*(1-t.day))/(1+.25*t.flash),E.glow.value=t.bloom,E.warmth.value=t.warmth,E.fade.value=t.fade,E.quality.value=t.quality,r.setRenderTarget(null),r.render(_,U),t.lights=Ue,ie.calls=r.info.render.calls,ie.triangles=r.info.render.triangles,ie.drops=x.count,ie.glass=y.count()}let ue=0,we=0;function Ee(Te){ue+=Te,we++,ue>2100&&we>=5&&(ie.ms=ue/we,ie.fps=1e3/ie.ms,ue=we=0,t.adaptive&&($=Math.max(.56,Math.min(1,$+(ie.fps<26?-.09:ie.fps>49?.045:0)))))}return{render:j,measure:Ee,scene:s,sky:d,house:f,land:p,glass:y,rain:x,stats:ie,renderer:r}}var lt=Math.random,Ec=i=>Math.max(0,Math.min(1,i)),Nh=(i,e=20)=>i/(331.3+.606*e);function zh(i,e){let t,n,r,s,o,a,l,c,h=0,u=!1,d=0,f=0,p=0,x={},g={},m=[],M={},T=[],w="rain roof window wind forest water crack bass roll fire wildlife room music".split(" "),F=(G,q,ee)=>Math.hypot(e.position.x-G,e.position.y-q,e.position.z-ee),y=(G,q)=>{let ee=t.createGain();return ee.gain.value=G,q&&ee.connect(q),ee},I=(G,q,ee=.22)=>G.setTargetAtTime(q,t.currentTime,ee);function P(G,q){let ee=e.rotation.y;return Math.sin(Math.atan2(G-e.position.x,e.position.z-q)+ee)}function E(G,q,ee="bandpass"){let ie=t.createBiquadFilter();return ie.type=ee,ie.frequency.value=G,ie.Q.value=q,ie}function _(G,q=1,ee=!1){let ie=t.createBufferSource();return ie.buffer=G,ie.playbackRate.value=q,ie.loop=ee,ie}function U(G,q,ee){let ie=t.createBuffer(q,t.sampleRate*G,t.sampleRate);for(let W=0;W<q;W++){let re=ie.getChannelData(W);for(let ae=0;ae<re.length;ae++)re[ae]=(lt()*2-1)*(ee?Math.pow(1-ae/re.length,ee):1)}return ie}async function N(G){try{let q=window.roomFiles?.[G+".ogg"]||"./assets/audio/"+G+".ogg",ee=await(await fetch(q)).arrayBuffer(),ie=g[G]=await t.decodeAudioData(ee);if(++p,!M[G])return;let W=_(ie,.95+.075*lt(),!0),re=t.createStereoPanner(),ae=E(6e3,.15,"lowpass"),j=y(0,M[G]);W.connect(ae).connect(re).connect(j),W.start(0,lt()*ie.duration),x[G]={a:W,p:re,f:ae,g:j}}catch(q){console.warn("Audio unavailable",G,q)}}function $(){if(t){t.state==="suspended"&&t.resume();return}let G=t=new AudioContext({latencyHint:"playback"});G.resume(),r=G.createDynamicsCompressor(),r.threshold.value=-12,r.knee.value=12,r.ratio.value=9,r.attack.value=.005,r.release.value=.26,r.connect(G.destination),n=y(0,r);for(let q of w)M[q]=y(i["vol_"+q],n);s=G.createConvolver(),s.buffer=U(3.8,2,4),o=y(.27,n),s.connect(o),l=U(3.1,1),c=U(6.9,2);for(let q of["thunder","rain","window","roof","thunder2","forest","water","wind","rolling"])N(q);for(let[q,ee,ie]of[["room",190,1.4],["fire",510,.33],["rain",2600,.3],["wind",215,1.2],["water",910,.3]]){let W=_(c,1+lt()*.38,!0),re=E(ee,ie),ae=y(0,M[q]);W.connect(re).connect(ae),W.start(0,lt()*5),x[q+"Base"]={a:W,g:ae,f:re}}B(.01,0)}function L(G,q,ee,ie,W,re,ae,j=0,ue=.004,we=0,Ee=0){if(d>=130||W<2e-5)return;let Te=y(0),de=t.createStereoPanner();de.pan.value=Math.max(-1,Math.min(1,re)),ae?G.connect(ae).connect(Te):G.connect(Te);let _e=Te.gain;_e.setValueAtTime(0,ee),_e.linearRampToValueAtTime(W,ee+ue),_e.setValueAtTime(W,ee+Ee+ue),_e.exponentialRampToValueAtTime(1e-5,ee+ie),Te.connect(de).connect(M[q]);let O=j?y(j,s):null;O&&de.connect(O),d++,G.onended=()=>{d--,G.disconnect(),Te.disconnect(),de.disconnect(),ae?.disconnect(),O?.disconnect()},G.buffer?G.start(ee,we):G.start(ee),G.stop(ee+ie+.02)}function z(G,q,ee,ie,W,re,ae,j=.003){d>=110||L(_(l),G,ae,ie,W,re,E(q,ee),0,j,lt()*.49)}function C(G,q,ee,ie,W,re,ae){if(d>=110)return;let j=t.createOscillator();j.frequency.value=q,j.frequency.exponentialRampToValueAtTime(ee,ae+ie*.78),L(j,G,ae,ie,W,re,null)}function Y(G,q,ee,ie=!1){if(!t||m.length>23||d>115)return;let W=ie?0:i.physical?Nh(G,i.temp):i.delay,re=t.currentTime+W,ae=Math.sin(q+e.rotation.y)*.88,j=1/(1+G/1380),ue=.19+.89*j,we=320+11100*j**2,Ee=g[++h%2?"thunder":"thunder2"]||g.thunder,Te=i.thunderLength;T.push({metres:G,delay:W,scheduled:re,clock:t.currentTime,type:ee}),T.length>20&&T.shift(),m.push({at:re,near:j}),z("crack",420+2700*j,.31,.42,.68*j**2,ae,re),z("crack",1250,.5,.95,.37*j**2,ae,re+.06),Ee&&L(_(Ee,.83+lt()*.31),"crack",re,Te,.98*ue,ae,E(we,.28,"lowpass"),.34,.013,0,Math.min(Te*.34,4)),C("bass",87,31,1.6,.089*ue,ae*.4,re+.051),z("bass",84,.65,2.53,1.94*ue,ae*.67,re+.037,.093),g.rolling&&L(_(g.rolling,.76+.34*lt()),"roll",re+.13,Te,.66*ue,-ae*.52,E(we*.68,.24,"lowpass"),.47,.34,lt()*3,Te*.4);for(let de=1;de<=7;de++){let _e=G+(de+lt()*.65)*Te*24,O=Nh(_e-G,i.temp);z("roll",64+160*lt(),.71,2.45,(1.18-de*.128)*ue,Math.sin(q+e.rotation.y+de*.24),re+O,.12+lt()*.36)}for(let de=1;de<=3;de++){let _e=re+i.echoTime*(de+lt()*.26);z("roll",109+de*24,.8,2.48,ue*i.echo*.9/de,de%2?-.85:.64,_e,.15)}if(j>.48)for(let de=0;de<3;de++)z("room",620+de*145,9,.22,i.shake*j*.33,ae,re+.08+de*.075)}function B(G,q){if(!t)return;let ee=t.currentTime,ie=e.position,W=Math.abs(ie.x),re=Math.abs(ie.z),ae=W>10||re>7||ie.y>4,j=ae?1:Ec((i.broken?.12:0)+i.door*(.5+2/(F(1.25,1,-7)+1))+i.window*(.34+1/(F(-3.75,2,-7)+1))),ue=ae?.07:1/(1+Math.min(10-W,7-re)*.7),we=Math.pow(i.rain,.71)*(i.precip==="Snow"?.075:1),Ee=Math.hypot(i.wx,i.wz),Te=i.fire/(1+.23*F(-6,1,-4)),de=ae?.04:W<5&&re<3.5?1:.63;I(n.gain,i.muted?0:i.master*i.fade,.14),I(o.gain,i.reverb*i.vol_roll*.45);for(let ye of w)I(M[ye].gain,i["vol_"+ye]);let _e=(ye,Me,We,He=0,D)=>{let A=x[ye];A&&(I(A.g.gain,Me),We&&I(A.f.frequency,We),A.p&&I(A.p.pan,He),D&&I(A.a.playbackRate,D,.8))},O=1450+j*12700+(i.broken?1100:0);_e("rain",we*(.39+j*.7),O),_e("window",we*(.13+.52*ue)*(1+.5*Ee),7300,P(ie.x>0?10:-10,ie.z)*.31,.84+i.dropSize*.18),_e("roof",de*we*(i.precip==="Hail"?.78:.32),4500,0,.85+.12*Math.sin(.051*q)),_e("wind",Ee*(.15+.64*j),O*.66,Math.sin(q*.24)*.25,.76+Ee*.28),_e("forest",Ee*(.08+.32*j)*(i.env===5?.08:1),O),_e("water",(.11+j*.36)*(we+i.wet*.39+Ec(i.level+.53)+(i.env===3?.67:0)),O,P(-6,-15)*.5),_e("fireBase",Te*.033,342+95*Math.sin(q*2)),_e("roomBase",ae?0:.006),_e("rainBase",we*(.055+.141*j),1600+1400*j),_e("windBase",Ee*(.048+.07*j),130+Ee*130),_e("waterBase",.009*we),a&&(a.p.pan.value=P(0,4.2)*.78,I(a.g.gain,1/(1+.14*F(0,1,4.2))));for(let ye=m.length-1;ye>=0;ye--)m[ye].at<=ee&&(i.vibration=m[ye].near*i.shake,m.splice(ye,1));if(i.vibration*=Math.exp(-4.8*G),(f-=G)>0)return;f=.077;let Fe=ee+lt()*.064,Ue=lt()*2-1;if(lt()<we*.95){let ye=i.precip==="Hail";z("window",1200+2600*lt(),1.5,.08,ue*(ye?.21:.058),Ue,Fe),C("roof",728+lt()*700,479,.087,de*(ye?.028:.003),Ue,Fe)}if(i.broken&&!u&&(z("room",2140,.68,.34,.14,P(-3,-7),Fe),z("room",131,.72,.58,.36,P(-3,-7),Fe+.83),C("room",1155,991,1.28,.034,P(5,-9.7),Fe+.88)),u=i.broken,!i.broken&&lt()<.021*Ee&&i.env!==5){let ye=[659,740,880,988][Math.floor(lt()*4)];C("room",ye,ye*.999,2.24,.0125*(.12+j),P(5.29,-9.78),Fe)}if(lt()<.12*i.wet&&C("water",450+lt()*385,1200+lt()*400,.12,.006+j*.009,Ue,Fe),lt()<Te*.74&&z("fire",1500+lt()*3200,.4,.025+.132*lt(),Te*(.025+.115*lt()),P(-6,-4),Fe),lt()<.027*Ee*Ee&&z("room",247,8,.61,.081*(1-j),Ue,Fe,.13),lt()<.002*Ec(1-i.rain*2)&&i.env!==5){let ye=i.day>.48?1840+lt()*1500:458+lt()*370;for(let Me=0;Me<4;Me++)C("wildlife",ye*(.94+.15*lt()),ye*(Me%2?1.25:.79),.21,.004+.009*j,Ue,Fe+Me*.16)}}function Q(G){$(),a&&(a.a.pause(),URL.revokeObjectURL(a.a.src),a.src.disconnect(),a.p.disconnect(),a.g.disconnect());let q=new Audio(URL.createObjectURL(G)),ee=t.createMediaElementSource(q),ie=t.createStereoPanner(),W=y(1,M.music);return ee.connect(ie).connect(W),q.loop=!0,a={a:q,p:ie,g:W,src:ee},q.play()}return{start:$,update:B,thunder:Y,history:T,file:Q,toggleMusic(){a&&(a.a.paused?a.a.play():a.a.pause())},status(){return{loaded:p,voices:d,pending:m.length,state:t?.state,clock:t?.currentTime}}}}var Ic=["Colorado Mountain Valley","Pacific Northwest","Lakeside Retreat","Ocean Cliff","Tropical Rainforest","City Penthouse","Rolling Countryside","Snowy Mountain Cabin"],Kr=[["Valley lounge",-.4,1.37,.68,-3.36,1.5,-7],["Couch",-1.8,1.14,.95,-2.34,1.54,-7],["Window seat",4,1.1,-6,2.8,1.23,-11],["Main window",-1.46,1.63,-6.52,-1.74,1.7,-12],["Floor level",-1.15,.21,-6.54,-1,.55,-9],["By the fire",-3.17,1.18,-1.27,-6.1,1.31,-4],["Skylight",.8,.77,-1,.81,5,-1.45],["Bed",6.09,1.03,4.84,2.08,1.47,-5],["Kitchen",-7,1.55,4,-7,1.27,-6],["Deck",1.25,1.57,-8.82,-2,1.16,-20],["Garden",-5.9,1.78,-18.3,.6,1.7,0],["Stream",-2,1.24,-17,-5,-.68,-25],["Rooftop",-5,5.43,5,1,3,-12],["Aerial",18,14.5,-23,.4,.13,0],["Panorama",1.7,2,-6.12,1,2.33,-13],["Macro droplets",-1.2,1.48,-6.85,-1.26,1.48,-7.6],["Underwater",-1.2,1.17,-5.9,-1.65,1.5,-10],["Firelight in glass",-3.8,1.44,5.55,-4.08,1.39,7],["Meadow",-4,.23,-11.2,-8,.56,-15]],i1=[["Gentle Morning Drizzle",.14,.055,.58,.32,0,7.9,10],["Light Summer Rain",.25,.13,.39,.06,0,15,23],["Cozy Afternoon Rain",.36,.14,.65,.21,0,16,14],["Steady Mountain Rain",.51,.18,.78,.23,.8,14.2,10,3400],["Heavy Forest Rain",.77,.33,.89,.47,1.7,12.7,9,1700],["Distant Rolling Thunder",.09,.21,.74,.14,3.6,18.2,19,4300],["Approaching Thunderstorm",.03,.31,.69,.16,2.2,17.84,17,5600],["Summer Thunderstorm",.62,.4,.77,.12,4,16.6,22,450],["Midnight Lightning Storm",.74,.42,.85,.2,5,0,8,420],["Torrential Downpour",.92,.47,.9,.51,3.6,13.5,14,600],["Extreme Cloudburst",1,.71,1,.49,9,18.6,8,125],["Hurricane-Strength Wind",.85,1,.97,.49,5,14.5,14,350],["Nearly Horizontal Rain",.8,.88,.89,.22,2,17.2,17,650],["Flash Flood",1,.48,.93,.28,6,17,9,230],["Foggy Woodland Rain",.34,.086,.7,.97,0,8.4,8],["Golden Hour Shower",.28,.12,.27,.03,0,18.94,19],["Sunset Thunderstorm",.54,.26,.59,.12,3.8,19.5,14,550],["Moonlit Rain",.31,.12,.21,.07,0,22.6,8],["Rain Against Glass",.75,.48,.73,.15,1,11.84,11,2400],["Fireplace and Heavy Rain",.82,.21,.88,.24,1,20.1,5,2150],["Peaceful Sleep Storm",.41,.09,.72,.14,.86,22,9,4200],["Mountain Valley Lightning",.29,.25,.64,.06,6,19.68,14,650],["Dark Supercell",.69,.68,.98,.32,8,17,10,110],["After the Storm",0,.067,.23,.19,0,17.4,14],["Clear Starry Night",0,.04,.02,0,0,.7,9],["Clear Mountain Day",0,.048,.14,.02,0,12.6,23],["Winter Silence",.58,.12,.66,.32,0,14,-7],["Hail on the Roof",.74,.39,.78,.21,2.6,15.5,4,1100]],ur=i1.map(([i,e,t,n,r,s,o,a,l=800],c)=>({name:i,rain:e,wind:t,cloud:n,fog:r,frequency:s,time:o,temp:a,minDist:l,maxDist:l+(l>3e3?4300:1650),precip:c===26?"Snow":c===27?"Hail":"Rain",direction:c===12?64:c===18?0:26,angle:c===12?1.77:1,fire:c===19?1:.8,lights:c===20?.17:c===19?.35:.78,flood:c===13?"Rise":"Hold",flow:c===13?.063:.035,darkness:c===22?1.5:.9})),Qa={Weather:[["rain","Rainfall",.54],["wind","Wind speed",.26],["cloud","Cloud cover",.59],["fog","Valley fog",.12],["temp","Air temperature",14,-20,40,1,"\xB0C"],["precip","Precipitation","Rain",["Rain","Snow","Hail","Sleet"]],["cloudHeight","Cloud height",1,.25,3],["thickness","Cloud thickness",1,0,2],["darkness","Cloud darkness",.9,0,1.5],["cloudSpeed","Cloud speed",1,0,4],["front","Storm front",.5],["visibility","Visibility",1,.15,3]],Rain:[["dropSize","Drop size",1.2,.3,2],["density","Rain density",1,0,2],["speed","Fall speed",1,.2,2],["angle","Wind drift",1,0,2],["rainHeading","Rain offset",0,-180,180,1,"\xB0"],["splash","Splashes",1,0,2],["runoff","Roof runoff",1,0,2],["overflow","Gutter overflow",1,0,2],["wet","Wetness",.54],["drying","Drying speed",1,0,5]],Glass:[["glassDensity","Droplet density",1,0,2],["adhesion","Adhesion",1,.1,2],["merging","Merging",1,0,2],["slide","Sliding speed",1,0,2],["trails","Trail persistence",1,.1,2],["repel","Repellency",.15],["condensation","Condensation",.06],["glassTemp","Pane temperature",5,-20,40,1,"\xB0C"],["cleanliness","Cleanliness",.95],["autoClean","Auto cleaning",!1],["transmission","Transmission",.97],["reflection","Reflections",1,0,2],["refraction","Refraction",1,0,2],["roughness","Roughness",1,0,2]],Lightning:[["flashes","Light flashes","Reduced",["Reduced","Off","Full"]],["enabled","Automatic strikes",!0],["kind","Discharge","Mixed",["Mixed","Ground","Cloud","Sheet","Horizon","Fork","Horizontal"]],["frequency","Strikes per minute",3.8,0,18,.1],["intensity","Intensity",1,0,2],["minDist","Near limit",550,100,1e4,50," m"],["maxDist","Far limit",2200,100,1e4,50," m"],["branches","Branching",1,0,2],["boltColor","Lightning color","#b7d6ff"],["duration","Flash duration",1,.35,2],["cloudChance","Cloud fraction",.28],["repeat","Return strokes",.58]],Thunder:[["vol_crack","Initial crack",.84],["vol_bass","Deep boom",.8],["vol_roll","Rolling thunder",.85],["thunderLength","Rolling duration",17,7,30,1," s"],["echo","Valley echo",.63],["echoTime","Echo interval",1.65,.4,4.5,.05," s"],["reverb","Mountain reverb",.55],["physical","Speed of sound",!0],["delay","Manual delay",3,0,32,.1," s"],["shake","Window vibration",.45]],Wind:[["direction","Heading",26,-180,180,1,"\xB0"],["gust","Gust strength",.32],["gustRate","Gust frequency",1,.1,3],["turbulence","Turbulence",.74,0,2],["tree","Tree sway",1,0,2],["grass","Grass movement",1,0,2],["leaves","Loose leaves",1,0,2],["curtainWind","Curtain movement",1,0,2]],Water:[["level","Exterior waterline",-.65,-.65,6,.01," m"],["flood","Flood control","Hold",["Hold","Natural","Rise","Drain"]],["flow","Rise or fall speed",.035,.005,.5,.005," m/s"],["sealed","Reinforced glass",!0],["drainage","Drainage",1,0,2],["absorption","Soil absorption",1,0,2],["puddles","Puddle depth",1,0,2],["waterAlpha","Water opacity",1,0,2],["waves","Surface waves",1,0,2]],Time:[["time","Local hour",19.5,0,23.99,.01],["timeScale","Clock speed",0,0,1200,1,"\xD7"],["sun","Sun brightness",1,0,2],["moon","Moonlight",1,0,2],["phase","Moon phase",.93],["warmth","Color warmth",.5],["lights","Interior lights",.78],["fire","Fireplace",.8]],Environment:[["doorOpen","Sliding door",!1],["windowOpen","Open window",!1],["curtain","Curtains",0],["outage","Power outage",!1],["damage","Storm damage",!1],["snow","Snow cover",0]],Camera:[["fov","Field of view",65,30,98,1,"\xB0"],["focus","Focus","Auto",["Auto","Glass","Landscape","Manual","Off"]],["distance","Focus distance",1,.1,100,.1," m"],["walk","Walking speed",2.6,.5,6,.1," m/s"],["eye","Eye height",1.66,1,2.15,.01," m"],["sensitivity","Look sensitivity",1,.3,2],["head","Head motion",!1],["free","Free camera",!1],["cinema","Cinematic tour",!1]],Audio:[["master","Master volume",.72],["vol_rain","Rain",.77],["vol_roof","Overhead rain",.6],["vol_window","Window impacts",.75],["vol_wind","Wind",.64],["vol_forest","Trees",.6],["vol_water","Water",.72],["vol_fire","Fireplace",.68],["vol_wildlife","Wildlife",.6],["vol_room","Room tone",.52],["vol_music","Stereo music",.5],["muted","Mute",!1],["audioOnly","Audio only",!1],["wake","Keep screen awake",!1]],Graphics:[["adaptive","Adaptive resolution",!0],["resolution","Render scale",1,.5,1.5,.05,"\xD7"],["mirrorQuality","Mirror resolution",1,.5,1.5,.1,"\xD7"],["glare","Glare",1,0,2],["bloom","Bloom",.35,0,1.5],["exposure","Exposure",1,.35,2.8],["shadows","Dynamic shadows",!0],["autoHide","Hide on idle",!0],["diagnostics","Diagnostics",!1],["lowPower","Low power",!1]]},mi=Object.fromEntries(Object.values(Qa).flat().map(i=>[i[0],i[2]]));Object.assign(mi,{env:0,quality:1,name:ur[16].name,cycle:0});var kh=()=>({...mi,day:.7,sunDir:new V,boltDir:new V(0,.3,-1),skyColor:new Ge,wx:.11,wz:.22,flash:0,door:0,window:0,insideLevel:-.1,vibration:0,fade:1,broken:!1,breakAge:0}),Ac=i=>[Math.floor(i)%24,Math.floor(i*60+1e-4)%60].map(e=>String(e).padStart(2,"0")).join(":"),{sin:Ci,min:Vh,max:Ya,exp:r1,PI:s1}=Math,qn=(i,e=0,t=1)=>Ya(e,Vh(i,t));function Bh(i){let e=null,t=0,n=0,r=0,s=-1,o,a,l,c=["rain","wind","cloud","fog","frequency","minDist","maxDist","direction","darkness","temp"];function h(p,x=!1){i.cycle=0,e={},t=0;for(let g in p)g in mi&&(!x&&typeof p[g]=="number"&&!["env","quality","cycle"].includes(g)?e[g]=[i[g],p[g]]:i[g]=p[g]);p.precip==="Snow"&&i.snow===0&&(i.snow=.34)}function u(){o=[25,6,0,3,7,Math.random()>.5?9:22,5,23,25].map(p=>ur[p]),l=.78+.27*Math.random(),a=Math.random()*270-135}function d(p){p&&(i.precip="Rain",i.enabled=!0,i.glassTemp=5),i.cycle=p,s=-1,e=null,u(),i.name=p===-1?"Continuous weather":p===-2?"Endless thunderstorm":"Storm passage"}function f(p,x){if(e){t+=p;let F=qn(t/2.5);F=F*F*(3-2*F);for(let y in e){let[I,P]=e[y];i[y]=I+(P-I)*F}F===1&&(e=null)}if(i.cycle){o||u(),s<0&&(s=0),s+=p;let F=i.cycle<0?1800:i.cycle*60,y=i.cycle===-2?4.25+.68*Ci(x*.018):Vh(7.99999,8*s/F),I=Math.floor(y),P=y-I;P=P*P*(3-2*P);for(let E of c){let _=o[I][E]*(1-P)+o[I+1][E]*P;E==="direction"&&(_=a+35*Ci(y*.68)),(E==="rain"||E==="wind")&&(_=qn(_*l)),i[E]+=(_-i[E])*(1-r1(-p*.38))}s>F&&i.cycle!==-2&&(s=0,i.cycle>0?(i.cycle=0,i.name="After the Storm"):u())}i.time=(i.time+p*i.timeScale/3600)%24,i.clock=Ac(i.time),r+=p*i.gustRate,n=Ya(0,n-p*.31);let g=i.direction*s1/180+i.turbulence*(.18*Ci(x*.27)+.09*Ci(x*1.2)),m=qn(i.wind*(1+i.gust*(.55*Ci(r)+.36*Ci(r*2.31)+.28*Ci(r*.279)))+n);i.wx=m*Ci(g),i.wz=m*Math.cos(g),i.damage?(i.broken||m>.89||i.precip==="Hail"&&i.rain>.65)&&(i.broken=!0,i.breakAge+=p):(i.broken=!1,i.breakAge=0),i.door=qn(i.door+p*(i.doorOpen?.95:-.95)),i.window=qn(i.window+p*(i.windowOpen?.92:-.92));let M=i.precip==="Snow";i.snow=qn(i.snow+p*(M?i.rain*.011:i.precip==="Hail"?i.rain*.002:-Ya(0,i.temp)*27e-5)),i.wet=qn(i.wet+p*(i.rain*(M?.003:.042)*(1-i.wet)-.0045*i.drying*(.15+i.day+m+Ya(0,i.temp)*.021)*i.wet));let T=i.flood==="Rise"?i.flow:i.flood==="Drain"?-i.flow:i.flood==="Natural"?i.flow*(i.wet*i.rain-.23*i.absorption-.23*i.drainage):0;i.level=qn(i.level+T*p,-.65,6);let w=i.door>.2||(i.window>.2||i.broken)&&i.level>1||!i.sealed;(w||i.insideLevel>-.1)&&(i.insideLevel=qn(i.insideLevel+p*qn((w?i.level:-.1)-i.insideLevel,-.27,.46),-.1,6))}return{update:f,apply:h,cycle:d,gust:()=>n=1,interrupt(p){e&&delete e[p],c.includes(p)&&(i.cycle=0)}}}var{min:qh,max:o1,sin:hr,cos:ja,exp:Xh,PI:a1}=Math,Js=(i,e,t)=>o1(e,qh(t,i));function Wh(i,e,t){let n=0,r=0,s=0,o=!0,a=0,l=0,c=!1,h=new V,u=e.position,d=new Set,f={x:0,y:0},p=new V,x=new V,g=[new V(-.72,1.37,.13),new V(-.23,1.5,-1.94),new V(-1.22,1.42,-4.12),new V(-1.22,1.53,-6.74),new V(.98,1.56,-5.72),new V(1.71,1.52,-3.5),new V(1.1,1.32,-1.08)],m=new Ms(g,!0);function M(_,U){let N=U??Kr[_];n=_,h.set(0,0,0),o=!0,i.cinema=!1,u.fromArray(N,1),e.lookAt(...N.slice(4)),r=e.rotation.y,s=e.rotation.x,i.free=[12,13].includes(_),e.updateMatrixWorld()}function T(_,U){i.cinema=!1,r-=_*.0033*i.sensitivity,s=Js(s-U*.0033*i.sensitivity,-1.551,1.551)}function w(_,U){if(Math.abs(_)>43||Math.abs(U)>43||t.land.canWalk&&!t.land.canWalk(_,U))return!1;let N=_>.15&&_<2.5*i.door-.15;if(Math.abs(_)<10.14&&(Math.abs(U+7)<.13&&!N||Math.abs(U-7)<.13)||Math.abs(U)<7.14&&Math.abs(Math.abs(_)-10)<.13)return!1;for(let[$,L,z,C]of t.house.colliders)if($-=.108,L+=.108,z-=.108,C+=.108,_>$&&_<L&&U>z&&U<C&&!(u.x>$&&u.x<L&&u.z>z&&u.z<C))return!1;return!0}function F(){!i.free&&o&&((n===0||n===1)&&u.set(-1.72,i.eye,-.07),n===7&&u.set(6.1,i.eye,2.53),n===2&&u.set(3.47,i.eye,-5.43)),o=!1,n=-1}function y(_,U){let N=+d.has("d")-d.has("a")+f.x,$=+d.has("w")-d.has("s")-f.y,L=i.free?+d.has(" ")-d.has("q"):0;if(Math.abs(N)+Math.abs($)+Math.abs(L)>.04&&(i.cinema=!1,F()),i.cinema)c||(l=0),l=(l+_/104)%1,m.getPointAt(l,u),e.lookAt(-2.88+hr(l*2*a1)*2.2,1.47+.43*hr(U*.062),-10),r=e.rotation.y,s=e.rotation.x,o=!1,n=-1;else{d.has("arrowleft")&&T(-_*360,0),d.has("arrowright")&&T(_*360,0),d.has("arrowup")&&T(0,-_*330),d.has("arrowdown")&&T(0,_*330);let C=i.walk*(d.has("shift")?2:1),Y=i.free?s:0;p.set(ja(r)*N-hr(r)*$*ja(Y),L+hr(Y)*$,-hr(r)*N-ja(r)*$*ja(Y)).clampLength(0,1).multiplyScalar(C),h.lerp(p,1-Xh(-_*13));let B=Math.ceil(h.length()*_/.07)||1;for(let Q=0;Q<B;Q++){let G=u.x+h.x*_/B,q=u.z+h.z*_/B;i.free?u.set(Js(G,-95,95),Js(u.y+h.y*_/B,-.5,80),Js(q,-95,95)):o||(w(G,u.z)&&(u.x=G),w(u.x,q)&&(u.z=q))}if(!i.free&&!o){let Q=Math.abs(u.x)<10&&u.z>-10.63&&u.z<7?-Js((-u.z-10)/.63,0,1)*.38:t.land.height(u.x,u.z);a+=_*h.length()*3.7,u.y+=(Q+i.eye+(i.head?hr(a)*qh(1,h.length())*.022:0)-u.y)*(1-Xh(-_*12))}e.rotation.set(s+i.vibration*.003*hr(U*52),r,0,"YXZ")}c=i.cinema,e.updateMatrixWorld()}function I(){e.getWorldDirection(x);let _=1.98,U;for(let N of t.house.actions){if(N.label.startsWith("Place "))return N;p.set(N.x,N.y,N.z).sub(u);let $=p.length(),L=x.dot(p.normalize());if(L<-.1&&$>.92||$>2.43||o&&[0,1,2,7].includes(n)&&["couch","bed","bench"].includes(N.id))continue;let z=$*(1.22-L*.53);z<_&&(_=z,U=N)}return U}function P(_){return[_,...u.toArray(),...e.getWorldDirection(p).add(u).toArray()]}function E(){d.clear(),f.x=f.y=0}return{keys:d,joy:f,turn:T,place:M,update:y,stand:F,save:P,closest:I,release:E,get view(){return n}}}var l1={logo:"M2 14Q-1 8 6 7Q11 -1 17 7Q24 6 22 14H19M6 13L3 19M11 12L6 22M15 13L12 19M19 17L17 21",storm:"M6 15A5 5 0 1 1 7 5A6 6 0 0 1 18 8A4 4 0 0 1 19 16M6 18L4 21M17 19L16 21M13 11L9 17H13L10 22",moon:"M20.5 14A9 9 0 0 1 10 3A9.1 9.1 0 1 0 20.5 14ZM18 2V8M15 5H21",mute:"M11 4L5 9H2V15H5L11 20ZM16 10L22 16M16 16L22 10",sound:"M11 4L5 9H2V15H5L11 20ZM15 8Q19 12 15 16M18 5Q25 12 18 19",camera:"M3 6H7L9 3H15L17 6H21Q22 6 22 8V18Q22 20 20 20H4Q2 20 2 18V8Q2 6 3 6ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13Z",sun:"M17 12A5 5 0 1 0 7 12A5 5 0 1 0 17 12M12 1V4M12 20V23M1 12H4M20 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4",full:"M3 9V4H9M15 4H21V9M3 15V20H9M15 20H21V15",bolt:"M14 2L4 13H11L9 22L20 10H13Z",adjust:"M3 6H7M11 6H21M3 12H13M17 12H21M3 18H6M10 18H21M7 4V8H11V4ZM13 10V14H17V10ZM6 16V20H10V16Z",close:"M5 5L19 19M5 19L19 5",reset:"M3 9A9 9 0 1 1 4 17M3 4V10H9",star:"M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8Z",up:"M5 15L12 8L19 15",hide:"M2 4L22 21M10 5Q17 4 22 12Q21 15 19 16M14 19Q7 20 2 12L5 8M10 11Q9 15 13 15",save:"M4 16V21H20V16M12 3V16M7 11L12 16L17 11",play:"M6 4L20 12L6 20Z",help:"M22 12A10 10 0 1 0 2 12A10 10 0 1 0 22 12ZM9 9C9 5 16 5 15 9C15 11 12 11 12 14M12 17V17.2"},es=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+l1[i]+'"/></svg>',tt=i=>document.getElementById(i);function _t(i,e,t,n){let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),i.append(r),r}function qe(i,e,t,n,r="",s=!0){let o=_t(i,"button",r);return o.title=e,o.setAttribute("aria-label",e),n&&(o.innerHTML=es(n)),s&&o.append(document.createTextNode(e)),o.onclick=()=>t(o),o}function Zr(i,e,t,n){let r=_t(i,"select");for(let s=0;s<e.length;s++)r.add(new Option(e[s],s));return r.selectedIndex=t,r.onchange=()=>n(r.selectedIndex),r}async function Yh(){let i,e={custom:[],positions:[],stars:[]};try{i=await new Promise((r,s)=>{let o=indexedDB.open("RainRoom",1);o.onupgradeneeded=()=>o.result.createObjectStore("scenes"),o.onerror=()=>s(o.error),o.onsuccess=()=>r(o.result)});let n=await new Promise((r,s)=>{let o=i.transaction("scenes").objectStore("scenes").get("options");o.onsuccess=()=>r(o.result),o.onerror=s});n&&Object.assign(e,n)}catch{}async function t(){return new Promise((n,r)=>{if(!i)return r();let s=i.transaction("scenes","readwrite");s.objectStore("scenes").put(e,"options"),s.oncomplete=n,s.onerror=r,s.onabort=r})}return{records:e,save:t}}function Qh(i,e,t,n,r,s,o){let a=tt("world"),l=tt("tray"),c=tt("dock"),h=tt("options"),u=tt("sections"),d=tt("ui"),f=o.records,p="",x=null,g=null,m="",M=!0,T=!1,w=0,F,y=performance.now(),I,P=-100,E,_,U,N=.5,$=!1,L=0,z=[],C=!1,Y,B=-1,Q=()=>Object.fromEntries(Object.keys(mi).map(X=>[X,i[X]])),G=(X,b=2600)=>{T||(clearTimeout(_),tt("toast").textContent=X,tt("toast").hidden=!1,_=setTimeout(()=>tt("toast").hidden=!0,b))},q=X=>(f.settings={...Q(),wake:!1,audioOnly:!1,cinema:!1,free:!1},o.save().then(()=>X&&G(X)).catch(()=>G("Browser storage unavailable. Changes last until you close this tab.")));function ee(){clearTimeout(Y),Y=setTimeout(()=>q(),620)}function ie(){y=performance.now(),T||d.classList.remove("quiet")}function W(X){T=X,d.classList.toggle("quiet",X),X||ie(),X&&re()}function re(){l.hidden=!0,d.classList.remove("active"),r.release(),document.activeElement?.closest("#tray")&&a.focus({preventScroll:!0})}function ae(X,b,v){let S=qe(c,b,v,X,"",!1);return S.id="quick-"+X,S}tt("logo").innerHTML=es("logo"),tt("expand").innerHTML=es("up"),tt("close").innerHTML=es("close"),tt("close").onclick=re;let j=ae("mute","Enable sound",Ee);j.id="listen";function ue(){let X=M?"Enable sound":i.muted?"Unmute":"Mute";j.classList.toggle("start",M),j.title=M?"Enable sound":X+" (M)",j.setAttribute("aria-label",j.title),j.innerHTML=es(i.muted&&!M?"mute":"sound")+(M?X:"")}function we(){s.start(),M&&(M=!1,i.muted=!1,ue())}function Ee(){M?we():(i.muted=!i.muted,ue()),ee()}ue();function Te(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>G("Fullscreen is unavailable here"))}function de(){we(),t.sky.strike(!0)}function _e(){we(),s.thunder(310+1200*Math.random(),Math.random()*3-1.5,"Preview",!0)}ae("camera","Cameras (P)",()=>De("Camera")),ae("bolt","Lightning (L)",de),ae("adjust","Controls (O)",()=>De("Weather")),_t(c,"i"),ae("full","Fullscreen (F)",Te),ae("hide","Hide controls (H)",()=>W(!0)),tt("weather").onclick=()=>De("Weather");for(let X of[...Object.keys(Qa),"Help"])qe(u,X,()=>De(X)).setAttribute("role","tab");function O(X,b){n.interrupt(X),i[X]=b,X==="wake"&&ce(),X==="eye"&&r.stand(),X==="muted"&&(M&&!b&&we(),ue()),X==="flashes"&&b==="Full"&&G("Full lightning can cause rapid flashes"),X==="audioOnly"&&(tt("curtain").style.opacity=b?1:0,we(),b&&(re(),W(!0))),X==="time"&&(i.timeScale=0),X==="minDist"&&i.minDist>i.maxDist&&(i.maxDist=i.minDist),X==="maxDist"&&i.maxDist<i.minDist&&(i.minDist=i.maxDist),X==="level"&&(i.flood="Hold"),X==="flood"&&n.interrupt("flow"),X==="damage"&&!b&&(i.broken=!1,i.breakAge=0),(X==="rain"||X==="wind"||X==="cloud"||X==="precip")&&(i.name="Custom weather"),ee(),He()}function Fe(X,b=!1){n.apply(X,b),X.frequency>0&&t.sky.soon(),ie(),ue(),He(),clearTimeout(Y),Y=setTimeout(()=>q(),b?100:2900)}function Ue(X){let b=ur[X];X===20&&i.flashes!=="Off"&&(i.flashes="Reduced"),X===20?(i.damage=!1,i.level=-.65,i.insideLevel=-.1,i.outage=!1,i.doorOpen=!1,i.windowOpen=!1,i.kind="Mixed",i.intensity=.45):i.name===ur[20].name&&(i.intensity=1),X===23&&(i.wet=.91),X===26?i.glassTemp=-5:i.glassTemp<0&&(i.glassTemp=5),Fe(b)}function ye(X,b){r.place(X,b),B=X,X===16&&i.level<1.32&&(i.level=1.58,i.flood="Hold",i.sealed=!0,i.doorOpen=i.windowOpen=!1),re(),D(""),G((b??Kr[X])[0],1450)}function Me(){ye((Math.max(-1,r.view)+1)%Kr.length)}function We([X,b,v,S=0,H=1,k=.01,te=""]){let J=_t(h,"div","row"),fe=_t(J,"label","",b),pe,ze,Le=Array.isArray(S);Le?pe=Zr(J,S,S.indexOf(i[X]),nt=>O(X,S[nt])):(pe=_t(J,"input"),typeof v=="boolean"?(pe.type="checkbox",pe.onchange=()=>O(X,pe.checked)):typeof v=="string"?(pe.type="color",pe.oninput=()=>O(X,pe.value)):(pe.type="range",Object.assign(pe,{min:S,max:H,step:k}),ze=_t(J,"output"),pe.oninput=()=>O(X,pe.valueAsNumber))),fe.htmlFor=pe.id="value-"+X,qe(J,"Reset "+b,()=>O(X,v),"reset","reset",!1),z.push(()=>{Le?pe.selectedIndex=S.indexOf(i[X]):pe.type==="checkbox"?pe.checked=i[X]:pe.type==="color"?pe.value=i[X]:((document.activeElement!==pe||Math.abs(pe.valueAsNumber-i[X])>k*.52)&&(pe.value=i[X]),ze.textContent=X==="time"?Ac(i.time):S===0&&H===1?Math.round(100*i[X])+"%":parseFloat(i[X].toFixed(k===.005?3:2))+te)})}function He(){for(let X of z)X()}function D(X){m=X,a.classList.toggle("tool",!!X),tt("brush").hidden=!m,tt("brush").textContent={wipe:"Wipe",finger:"Fingerprint",spray:"Spray",squeegee:"Squeegee"}[X]+"  \xB7  Done \xD7",X&&(re(),document.exitPointerLock?.(),ie())}tt("brush").onclick=()=>D("");function A(){i.audioOnly&&O("audioOnly",!1),t.capture=()=>a.toBlob(X=>{if(!X)return G("Capture unavailable");let b=document.createElement("a");b.href=URL.createObjectURL(X),b.download="Rain-Room-"+Date.now()+".png",b.click(),setTimeout(()=>URL.revokeObjectURL(b.href),1e4)})}function ne(X){let b=X==="view",v=b?f.positions:f.custom,S=_t(h,"div","pick"),H=_t(S,"input");if(H.type="text",H.maxLength=45,H.placeholder=b?"Name this view":"Name this preset",H.setAttribute("aria-label",H.placeholder),qe(S,"Save",()=>{let k=H.value.trim();if(!k)return H.focus();let te=v.findIndex(fe=>(b?fe[0]:fe.name)===k),J=b?r.save(k):{...Q(),name:k,cycle:0,wake:!1,audioOnly:!1,cinema:!1,free:!1};te>=0?v[te]=J:v.push(J),b||(i.name=k),q(b?"Camera saved":"Preset saved"),De(p)},"save","primary"),v.length){let k=_t(h,"div","pick"),te=Zr(k,v.map(J=>b?J[0]:J.name),v.length-1,()=>{});te.setAttribute("aria-label",b?"Saved views":"Saved weather"),qe(k,"Load",()=>{let J=v[te.selectedIndex];b?ye(-1,J):(Fe(J,!0),De(p))}),qe(k,"Remove",()=>{v.splice(te.selectedIndex,1),q("Removed"),De(p)})}}function le(){Fe({...mi},!0),i.door=i.window=0,i.insideLevel=-.1,r.place(0),he(0),D(""),ce(),tt("curtain").style.opacity=0,De("Weather")}function he(X){w=X?Date.now()+X*6e4:0,i.fade=1,L=0}async function ce(){try{if(!i.wake){await F?.release(),F=null;return}document.hidden||(F=await navigator.wakeLock.request("screen"))}catch{i.wake=!1,G("No screen wake lock available")}}let be=X=>_t(h,"h3","",X),ge=(X,b)=>_t(h,"p",b,X),xe=()=>_t(h,"div","buttons");function De(X){document.exitPointerLock?.(),W(!1),r.release(),p=X,l.hidden=!1,d.classList.add("active"),h.replaceChildren(),h.scrollTop=0,z=[];for(let b of u.children){let v=b.textContent===X;b.classList.toggle("on",v),b.setAttribute("aria-selected",String(v))}if(X==="Weather"){be("Weather presets");let b=_t(h,"div","pick"),v=ur.map(pe=>pe.name),S=Zr(b,v,v.indexOf(i.name),pe=>{Ue(pe),De(X)});S.setAttribute("aria-label","Weather presets"),S.selectedIndex<0&&(S.add(new Option(i.name,-1,!0,!0)),S.lastChild.disabled=!0);let H=qe(b,"Favorite preset",()=>{let pe=f.stars.indexOf(i.name);pe===-1?f.stars.push(i.name):f.stars.splice(pe,1),q(),De(X)},"star",f.stars.includes(i.name)?"on":"",!1);H.disabled=!v.includes(i.name);let k=_t(h,"div","line");for(let pe of f.stars)v.includes(pe)&&qe(k,pe,()=>{Ue(v.indexOf(pe)),De(X)});let te=xe();qe(te,"Random",()=>{Ue(Math.floor(Math.random()*ur.length)),De(X)}),qe(te,"Relax",()=>{we(),Ue(20),i.cinema=!1,ye(1),W(!0)},"moon"),qe(te,"Save photo",A,"camera"),be("Storm cycle");let J=_t(h,"div","pick"),fe=[0,5,15,30,60,120,-1,-2];Zr(J,["Fixed weather","5 minutes","15 minutes","30 minutes","1 hour","2 hours","Continuous weather","Endless thunderstorm"],fe.indexOf(i.cycle),pe=>{n.cycle(fe[pe]),pe||(i.name="Custom weather"),ee()}).setAttribute("aria-label","Storm duration"),ge("Full lightning can cause rapid flashes. Choose Reduced or Off in Lightning before trying intense storms.","warning"),be("Conditions")}else if(X==="Lightning"){ge("Full lightning can cause rapid flashes. Off keeps thunder audible without lighting the scene.","warning");let b=xe();qe(b,"Strike ahead",de,"bolt","primary"),qe(b,"Thunder alone",_e)}else if(X==="Thunder"){let b=xe();qe(b,"Preview rumble",_e,"sound"),qe(b,"Strike ahead",de,"bolt"),ge("Preview plays immediately. Strikes use distance and air temperature while Speed of sound is on. Turn it off to set your own delay.");let v=ge("");z.push(()=>{let S=s.history.at(-1);v.textContent=S?S.type+" \xB7 "+Math.round(S.metres)+" m \xB7 "+S.delay.toFixed(2)+" seconds":""})}else if(X==="Environment"){be("Location");let b=_t(h,"div","grid");Ic.forEach((S,H)=>qe(b,S,()=>{O("env",H),H===7?Ue(26):i.precip==="Snow"&&Ue(3),De(X)},null,H===i.env?"on":"")),be("House");let v=xe();qe(v,"Fireplace",()=>me("fire")),qe(v,"Lights",()=>me("lights")),qe(v,"Stereo",()=>De("Audio"))}else if(X==="Camera"){be("Viewpoints");let b=_t(h,"div","grid");Kr.forEach(([S],H)=>{qe(b,S,()=>ye(H),null,H===r.view?"on":"").prepend(_t(document.createElement("div"),"small","",String(H+1).padStart(2,"0")))}),ge("Underwater raises the water outside the windows. Use Water to drain it."),ne("view");let v=xe();qe(v,"Save photo",A,"camera"),qe(v,"Stand up",()=>{r.stand(),re()}),be("Movement")}else if(X==="Glass"){be("Draw on the window");let b=_t(h,"div","grid");for(let[S,H]of Object.entries({wipe:"Wipe fog",finger:"Fingerprint",spray:"Spray water",squeegee:"Squeegee"}))qe(b,H,()=>{S==="wipe"&&i.condensation<.34&&O("condensation",.76),D(S)});let v=xe();qe(v,"Clear all panes",()=>t.glass.interact(null,"clean")),qe(v,"Macro view",()=>ye(15)),ge("Drag across the glass. Use the squeegee from the deck. Choose Done to look around again.")}else if(X==="Wind")qe(xe(),"Send a gust",n.gust);else if(X==="Water"){let b=xe();qe(b,"Flood",()=>{O("flood","Rise"),O("flow",.12)}),qe(b,"Pause",()=>O("flood","Hold")),qe(b,"Drain",()=>O("flood","Drain")),b=xe(),qe(b,"Drain now",()=>{O("level",-.65),i.insideLevel=-.1}),qe(b,"Window view",()=>ye(16)),ge("Reinforced glass keeps the closed house dry. Open a door or window below the waterline to let water in.");let v=ge("");z.push(()=>v.textContent="Interior depth  "+Math.max(0,i.insideLevel).toFixed(2)+" m")}else if(X==="Time"){let b=xe();qe(b,"Local time",()=>{let v=new Date;O("time",v.getHours()+v.getMinutes()/60),O("timeScale",1)}),qe(b,"Freeze",()=>O("timeScale",0)),qe(b,"Day in 5 min",()=>O("timeScale",288)),b=xe(),qe(b,"Dawn",()=>{O("time",6),O("timeScale",60)}),qe(b,"Sunset",()=>{O("time",18.7),O("timeScale",60)})}else if(X==="Audio"){be("Sleep timer");let b=[0,15,30,45,60,120,240,480],v=_t(h,"div","pick");Zr(v,["Unlimited",...b.slice(1).map(H=>H<60?H+" min":H/60+" hr")],0,H=>he(b[H])).setAttribute("aria-label","Sleep timer");let S=ge("");z.push(()=>S.textContent=w?"Fades out in "+Math.max(0,Math.ceil((w-Date.now())/6e4))+" min. Tap the scene to wake.":"Audio continues with the interface hidden. Tap the scene to return."),v=xe(),qe(v,"Local music",()=>tt("music").click(),"play"),qe(v,"Play / pause",()=>s.toggleMusic()),qe(xe(),M?"Enable audio":"Thunder mixer",()=>{M?(we(),De("Audio")):De("Thunder")},"sound"),be("Mix")}else if(X==="Graphics"){be("Render quality");let b=_t(h,"div","pick");Zr(b,["Performance","Balanced","High","Ultra"],i.quality,S=>{O("quality",S),i.shadows=S>0,He()}).setAttribute("aria-label","Quality");let v=ge("");z.push(()=>v.textContent=t.stats.fps?(t.stats.fps<28?"Try Performance with adaptive resolution.":t.stats.fps>52?"The current quality is running smoothly.":"Balanced is recommended for integrated graphics.")+"  "+t.stats.fps.toFixed(1)+" FPS":"Measuring frame rate\u2026")}else if(X==="Help"){be("Explore"),ge("Drag to look around. Double-click for mouse look. Press Escape to release it. Walk with WASD, hold Shift for speed and use E near an object. Space stands up. Free camera uses Space to rise and Q to descend."),ge("On touchscreens, move with the left stick, drag to look and tap E to interact. Tap an empty part of the view to bring controls back."),be("Shortcuts");for(let[v,S]of[["O","Weather controls"],["P / C","Camera menu / next view"],["F / H","Fullscreen / hide interface"],["R / G","Toggle rain / gust"],["L / T","Strike / preview thunder"],["B / I","Fireplace / lights"],["M","Mute or unmute"],["Esc","Close controls"]]){let H=_t(h,"div","row");_t(H,"label","",S),_t(H,"output","",v)}be("Open the house"),ge("Find the sliding door at the middle of the valley wall, just right of the central frame. The opening window is left of center. Environment operates both remotely. The Coffee table and kitchen have small movable objects."),be("Local storage"),ge("Settings, custom weather and camera positions stay in IndexedDB on this device. The stereo plays files locally. Browser sleep and background policies may interrupt playback.");let b=xe();qe(b,"Reset all settings",le)}for(let b of Qa[X]??[])We(b);if(X==="Weather"){be("Saved weather"),ne("preset");let b=xe();qe(b,"Save settings",()=>q("Settings saved")),qe(b,"Reset all",le)}X==="Environment"&&(ge("With Storm damage on, hail or a strong gust can crack the sliding window, knock down a branch and break the wind chime. Switch it off to repair everything."),qe(xe(),"Repair house",()=>O("damage",!1))),X==="Camera"&&ge("Free camera uses Space and Q for height. The tour follows a smooth path inside the living room."),He()}function me(X){switch(X){case"door":O("doorOpen",!i.doorOpen);break;case"window":O("windowOpen",!i.windowOpen);break;case"curtain":O("curtain",i.curtain>.4?0:1);break;case"fire":O("fire",i.fire>.01?0:.87);break;case"lights":O("outage",!1),O("lights",i.lights>.01?0:.8);break;case"couch":ye(1);break;case"bench":ye(2);break;case"bed":ye(7);break;case"station":De("Weather");break;case"stereo":De("Audio");break;default:G("Move closer to a door, seat, light or object")}}function Ie(){let X=r.closest();X?.run?(X.run(),G(X.label.startsWith("Place ")?"Carrying \xB7 E to place on a nearby surface":"Placed",1450)):me(X?.id)}tt("interact").onclick=tt("touchE").onclick=Ie,tt("music").onchange=()=>{let X=tt("music").files[0];X&&(we(),s.file(X).then(()=>G("Playing "+X.name)).catch(()=>G("Chrome could not play this file")))};function Pe(){(i.fade<1||L)&&(he(0),W(!1),tt("curtain").style.opacity=0),i.audioOnly&&l.hidden&&(i.audioOnly=!1,tt("curtain").style.opacity=0,W(!1))}function Ve(X){!t.glass.interact({x:X.clientX/innerWidth*2-1,y:1-X.clientY/innerHeight*2},m)&&m==="squeegee"&&G("Use the squeegee from outside")}a.onpointerdown=X=>{if(ie(),Pe(),T){W(!1);return}if(!l.hidden){re();return}M&&we(),!$&&X.button===0&&(g={x:X.clientX,y:X.clientY,id:X.pointerId},a.setPointerCapture(X.pointerId),m&&Ve(X))},a.ondblclick=()=>{!m&&!$&&a.requestPointerLock?.()?.catch(()=>G("Drag to look instead"))},a.onpointerup=a.onpointercancel=()=>{g=null,t.glass.interact(null)},document.addEventListener("pointerlockchange",()=>{$=document.pointerLockElement===a,tt("focus").hidden=!$,g=null}),document.addEventListener("pointermove",X=>{ie(),$&&r.turn(X.movementX,X.movementY),g&&X.pointerId===g.id&&(m?Ve(X):r.turn(X.clientX-g.x,X.clientY-g.y),g.x=X.clientX,g.y=X.clientY)});let Ae=tt("pad");Ae.onpointerdown=X=>{Ae.setPointerCapture(X.pointerId),x=X.pointerId,Ae.onpointermove(X)},Ae.onpointermove=X=>{if(X.pointerId!==x)return;let b=Ae.getBoundingClientRect(),v=X.clientX-b.x-48,S=X.clientY-b.y-48,H=1/Math.max(35,Math.hypot(v,S));r.joy.x=v*H,r.joy.y=S*H,Ae.firstChild.style.transform="translate("+v*H*32+"px,"+S*H*32+"px)"},Ae.onpointerup=Ae.onpointercancel=()=>{r.release(),x=null,Ae.firstChild.style.transform=""},document.addEventListener("keydown",X=>{if(X.ctrlKey||X.metaKey||X.altKey)return;let b=X.key.toLowerCase();if(b==="escape"){re(),D(""),W(!1),Pe();return}if(!(X.target.tagName==="INPUT"||X.target.tagName==="SELECT"||X.target.tagName==="BUTTON"&&(b===" "||b==="enter"))&&!X.repeat){if((b===" "||b.startsWith("arrow"))&&X.preventDefault(),ie(),Pe(),M&&!["m","h","f","o","p"].includes(b)&&we(),b==="o"||b==="p"){!l.hidden&&p===(b==="p"?"Camera":"Weather")?re():De(b==="p"?"Camera":"Weather");return}switch(r.keys.add(b),b){case"h":W(!T);break;case"f":Te();break;case"c":Me();break;case"e":Ie();break;case" ":r.stand();break;case"r":i.rain?(N=i.rain,O("rain",0)):O("rain",N);break;case"g":n.gust();break;case"l":de();break;case"t":_e();break;case"m":Ee();break;case"b":me("fire");break;case"i":me("lights");break;case"?":De("Help");break}}}),document.addEventListener("keyup",X=>r.keys.delete(X.key.toLowerCase())),window.addEventListener("blur",()=>{r.release(),g=null,t.glass.interact(null)}),document.addEventListener("visibilitychange",()=>{!document.hidden&&i.wake&&ce()});function Ze(X){if(w&&(i.fade=Math.max(0,Math.min(1,(w-Date.now())/45e3)),i.fade||(tt("curtain").style.opacity=1),i.fade||(W(!0),L=1,w=0,i.wake&&(i.wake=!1,ce()))),X-P<115)return;P=X;let b=i.autoHide&&!M&&l.hidden&&!m&&X-y>9e3;if(d.classList.toggle("quiet",T||b),T||b)return;tt("preset").textContent=i.name,tt("place").textContent=Ic[i.env],tt("hour").textContent=i.clock,tt("temperature").textContent=Math.round(i.temp)+"\xB0C";let v=i.rain>.02?"storm":i.day>.45?"sun":"moon";v!==I&&(tt("condition").innerHTML=es(v),I=v),l.hidden||He();let S=r.closest();tt("interact").hidden=!l.hidden||!!m||!S||i.audioOnly||r.view===0&&S.id==="pickup"&&!S.label.startsWith("Place "),S&&(tt("interact").textContent="E  \xB7  "+S.label);let H=t.stats;if(tt("stats").hidden=!i.diagnostics,i.diagnostics){let k=performance.memory;tt("stats").textContent=["FPS  "+H.fps.toFixed(1)+"    "+H.ms.toFixed(1)+" ms",a.width+" \xD7 "+a.height+"    "+H.calls+" draws",H.triangles.toLocaleString()+" triangles",H.drops.toLocaleString()+" particles \xB7 "+H.glass+" beads","CPU submission \xB7 mirrors "+H.mirror.toFixed(2)+" ms","Sky update "+H.sky.toFixed(2)+" ms",t.renderer.info.memory.textures+" textures"+(k?" \xB7 JS "+Math.round(k.usedJSHeapSize/1048576)+" MB":""),"Audio layers "+s.status().loaded+"/9 \xB7 "+s.status().pending+" strikes queued"].join(`
`)}}return{update:Ze,open:De,close:re,apply:Fe,preset:Ue,view:ye,launch:we,toast:G,hide:W,change:O,snapshot:Q,get sleeping(){return!!L}}}var dr=i=>document.getElementById(i);async function c1(){let i=kh(),e=await Yh(),t=e.records.settings;if(t)for(let m of Object.keys(mi))typeof t[m]==typeof mi[m]&&(i[m]=t[m]);i.wake=i.audioOnly=i.cinema=i.free=!1,matchMedia("(prefers-reduced-motion: reduce)").matches&&(i.flashes="Off",i.head=!1);let n=dr("world"),r=!1;n.addEventListener("webglcontextlost",m=>{m.preventDefault(),r=!0,dr("loading").hidden=!1,dr("prepare").textContent="Restoring graphics\u2026"}),n.addEventListener("webglcontextrestored",()=>location.reload());let s=new Tt(i.fov,innerWidth/innerHeight,.035,1800);s.rotation.order="YXZ";let o=zh(i,s),a=Bh(i);i.cycle&&a.cycle(i.cycle);let l=Gh(n,s,i,o),c=Wh(i,s,l);c.place(0);let h=Qh(i,s,l,a,c,o,e),u=0,d=0,f={s:i,camera:s,g:l,w:a,player:c,ui:h,sound:o,store:e};function p(m){if(r)return;let M=u?Math.max(1,m-u):16,T=Math.min(.086,M*.001);i.lowPower&&M<47&&!l.capture||(u=m,d+=T,i.env===5&&!i.free&&Math.max(Math.abs(s.position.x),Math.abs(s.position.z))>18.65&&c.place(0),a.update(T,d),c.update(T,d),h.update(m),o.update(T,d),!document.hidden&&(!i.audioOnly&&!h.sleeping||l.capture)?(l.render(T,d),l.capture&&(l.capture(),l.capture=null),M<2e3&&l.measure(M)):i.audioOnly&&!document.hidden&&l.sky.update(T,d))}let x=new URLSearchParams(location.search).has("inspect");x&&Object.assign(window,{room:f,advance:p});function g(m){p(m),x||requestAnimationFrame(g)}document.addEventListener("visibilitychange",()=>u=0),dr("prepare").textContent="Lighting the house",requestAnimationFrame(m=>{try{g(m),dr("loading").hidden=!0,document.body.dataset.ready="1"}catch(M){jh(M)}})}function jh(i){console.error(i),dr("loading").hidden=!1,dr("prepare").textContent="Could not open the scene. Enable WebGL 2 in Chrome, then reload. "+i.message}c1().catch(jh);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
