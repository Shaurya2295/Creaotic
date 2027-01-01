(function(){var e=Object.defineProperty,t=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},n=(t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r},r=Uint8Array,i=Uint16Array,a=Int32Array,o=new r([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),s=new r([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),c=new r([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),l=function(e,t){for(var n=new i(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var o=new a(n[30]),r=1;r<30;++r)for(var s=n[r];s<n[r+1];++s)o[s]=s-n[r]<<5|r;return{b:n,r:o}},u=l(o,2),d=u.b,f=u.r;d[28]=258,f[258]=28;for(var p=l(s,0),m=p.b,h=p.r,g=new i(32768),_=0;_<32768;++_){var v=(_&43690)>>1|(_&21845)<<1;v=(v&52428)>>2|(v&13107)<<2,v=(v&61680)>>4|(v&3855)<<4,g[_]=((v&65280)>>8|(v&255)<<8)>>1}for(var y=(function(e,t,n){for(var r=e.length,a=0,o=new i(t);a<r;++a)e[a]&&++o[e[a]-1];var s=new i(t);for(a=1;a<t;++a)s[a]=s[a-1]+o[a-1]<<1;var c;if(n){c=new i(1<<t);var l=15-t;for(a=0;a<r;++a)if(e[a])for(var u=a<<4|e[a],d=t-e[a],f=s[e[a]-1]++<<d,p=f|(1<<d)-1;f<=p;++f)c[g[f]>>l]=u}else for(c=new i(r),a=0;a<r;++a)e[a]&&(c[a]=g[s[e[a]-1]++]>>15-e[a]);return c}),b=new r(288),_=0;_<144;++_)b[_]=8;for(var _=144;_<256;++_)b[_]=9;for(var _=256;_<280;++_)b[_]=7;for(var _=280;_<288;++_)b[_]=8;for(var x=new r(32),_=0;_<32;++_)x[_]=5;var S=y(b,9,0),C=y(b,9,1),ee=y(x,5,0),w=y(x,5,1),te=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},T=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},ne=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},E=function(e){return(e+7)/8|0},D=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new r(e.subarray(t,n))},O=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],k=function(e,t,n){var r=Error(t||O[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,k),!n)throw r;return r},A=function(e,t,n,i){var a=e.length,l=i?i.length:0,u=a*8,f=!n,p=t.i,h=f||p!=2,g=t.f||0,_=t.p||0,v=t.b||0,b=t.l,x=t.d,S=t.m,ee=t.n;if(!a||g&&!b)return f?new r(0):n.subarray(0,t.b||0);f&&(n=new r(a*3));var O=function(e){var t=n.length;if(e>t){var i=new r(Math.max(t*2,e));i.set(n),n=i}};do{if(!b){g=T(e,_,1);var A=T(e,_+1,3);if(_+=3,!A){var re=E(_)+4,j=e[re-4]|e[re-3]<<8,ie=re+j;if(ie>a){p&&k(0);break}h&&O(v+j),n.set(e.subarray(re,Math.min(ie,re+n.length-v)),v),t.b=v+=j,t.p=_=ie*8,t.f=g;continue}else if(A==1)b=C,x=w,S=9,ee=5;else if(A==2){var ae=T(e,_,31)+257,oe=T(e,_+10,15)+4,se=ae+T(e,_+5,31)+1;_+=14;for(var ce=new r(se),le=new r(19),M=0;M<oe;++M)le[c[M]]=T(e,_+M*3,7);_+=oe*3;for(var ue=te(le),de=(1<<ue)-1,fe=y(le,ue,1),M=0;M<se;){var pe=fe[T(e,_,de)];_+=pe&15;var re=pe>>4;if(re<16)ce[M++]=re;else{var me=0,he=0;for(re==16?(he=3+T(e,_,3),_+=2,me=ce[M-1]):re==17?(he=3+T(e,_,7),_+=3):re==18&&(he=11+T(e,_,127),_+=7);he--;)ce[M++]=me}}var ge=ce.subarray(0,ae),N=ce.subarray(ae);S=te(ge),ee=te(N),b=y(ge,S,1),x=y(N,ee,1)}else k(1);if(_>u){p&&k(0);break}}h&&O(v+131072);for(var _e=(1<<S)-1,ve=(1<<ee)-1,ye=_;;ye=_){var me=b[ne(e,_)&_e],be=me>>4;if(_+=me&15,_>u){p&&k(0);break}if(me||k(2),be<256)n[v++]=be;else if(be==256){ye=_,b=null;break}else{var xe=be-254;if(be>264){var M=be-257,Se=o[M];xe=T(e,_,(1<<Se)-1)+d[M],_+=Se}var Ce=x[ne(e,_)&ve],we=Ce>>4;Ce||k(3),_+=Ce&15;var N=m[we];if(we>3){var Se=s[we];N+=ne(e,_)&(1<<Se)-1,_+=Se}if(_>u){p&&k(0);break}h&&O(v+131072);var Te=v+xe;if(v<N){var Ee=l-N,De=Math.min(N,Te);for(Ee+v<0&&k(3);v<De;++v)n[v]=i[Ee+v]}for(;v<Te;++v)n[v]=n[v-N]}}t.l=b,t.p=ye,t.b=v,t.f=g,b&&(g=1,t.m=S,t.d=x,t.n=ee)}while(!g&&(h||v<n.length));return v!=n.length&&f?D(n,0,v):n.subarray(0,v)},re=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},j=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},ie=function(e,t){for(var n=[],a=0;a<e.length;++a)e[a]&&n.push({s:a,f:e[a]});var o=n.length,s=n.slice();if(o<=1){var c=o&&n[0].s,l=new r(c+1);return l[c]=1,{t:l,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var u=n[0],d=n[1],f=0,p=1,m=2;for(n[0]={s:-1,f:u.f+d.f,l:u,r:d};p!=o-1;)u=n[n[f].f<n[m].f?f++:m++],d=n[f!=p&&n[f].f<n[m].f?f++:m++],n[p++]={s:-1,f:u.f+d.f,l:u,r:d};for(var h=s[0].s,a=1;a<o;++a)s[a].s>h&&(h=s[a].s);var g=new i(h+1),_=ae(n[p-1],g,0);if(_>t){var a=0,v=0,y=_-t,b=1<<y;for(s.sort(function(e,t){return g[t.s]-g[e.s]||e.f-t.f});a<o;++a){var x=s[a].s;if(g[x]>t)v+=b-(1<<_-g[x]),g[x]=t;else break}for(v>>=y;v>0;){var S=s[a].s;g[S]<t?v-=1<<t-g[S]++-1:++a}for(;a>=0&&v;--a){var C=s[a].s;g[C]==t&&(--g[C],++v)}_=t}return{t:new r(g),l:_}},ae=function(e,t,n){return e.s==-1?Math.max(ae(e.l,t,n+1),ae(e.r,t,n+1)):t[e.s]=n},oe=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new i(++t),r=0,a=e[0],o=1,s=function(e){n[r++]=e},c=1;c<=t;++c)if(e[c]==a&&c!=t)++o;else{if(!a&&o>2){for(;o>138;o-=138)s(32754);o>2&&(s(o>10?o-11<<5|28690:o-3<<5|12305),o=0)}else if(o>3){for(s(a),--o;o>6;o-=6)s(8304);o>2&&(s(o-3<<5|8208),o=0)}for(;o--;)s(a);o=1,a=e[c]}return{c:n.subarray(0,r),n:t}},se=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},ce=function(e,t,n){var r=n.length,i=E(t+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},le=function(e,t,n,r,a,l,u,d,f,p,m){re(t,m++,n),++a[256];for(var h=ie(a,15),g=h.t,_=h.l,v=ie(l,15),C=v.t,w=v.l,te=oe(g),T=te.c,ne=te.n,E=oe(C),D=E.c,O=E.n,k=new i(19),A=0;A<T.length;++A)++k[T[A]&31];for(var A=0;A<D.length;++A)++k[D[A]&31];for(var ae=ie(k,7),le=ae.t,M=ae.l,ue=19;ue>4&&!le[c[ue-1]];--ue);var de=p+5<<3,fe=se(a,b)+se(l,x)+u,pe=se(a,g)+se(l,C)+u+14+3*ue+se(k,le)+2*k[16]+3*k[17]+7*k[18];if(f>=0&&de<=fe&&de<=pe)return ce(t,m,e.subarray(f,f+p));var me,he,ge,N;if(re(t,m,1+(pe<fe)),m+=2,pe<fe){me=y(g,_,0),he=g,ge=y(C,w,0),N=C;var _e=y(le,M,0);re(t,m,ne-257),re(t,m+5,O-1),re(t,m+10,ue-4),m+=14;for(var A=0;A<ue;++A)re(t,m+3*A,le[c[A]]);m+=3*ue;for(var ve=[T,D],ye=0;ye<2;++ye)for(var be=ve[ye],A=0;A<be.length;++A){var xe=be[A]&31;re(t,m,_e[xe]),m+=le[xe],xe>15&&(re(t,m,be[A]>>5&127),m+=be[A]>>12)}}else me=S,he=b,ge=ee,N=x;for(var A=0;A<d;++A){var Se=r[A];if(Se>255){var xe=Se>>18&31;j(t,m,me[xe+257]),m+=he[xe+257],xe>7&&(re(t,m,Se>>23&31),m+=o[xe]);var Ce=Se&31;j(t,m,ge[Ce]),m+=N[Ce],Ce>3&&(j(t,m,Se>>5&8191),m+=s[Ce])}else j(t,m,me[Se]),m+=he[Se]}return j(t,m,me[256]),m+he[256]},M=new a([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),ue=new r(0),de=function(e,t,n,c,l,u){var d=u.z==null?e.length:u.z,p=new r(c+d+5*(1+Math.ceil(d/7e3))+l),m=p.subarray(c,p.length-l),g=u.l,_=(u.r||0)&7,v=u.w||0;if(t){_&&(m[0]=u.r>>3);for(var y=M[t-1],b=y>>13,x=y&8191,S=(1<<n)-1,C=u.p||new i(32768),ee=u.h||new i(S+1),w=Math.ceil(n/3),te=2*w,T=function(t){return(e[t]^e[t+1]<<w^e[t+2]<<te)&S},ne=new a(25e3),O=new i(288),k=new i(32),A=0,re=0,j=u.i||0,ie=0,ae=v;j+2<d;++j){var oe=T(j),se=j&32767,ue=ee[oe];if(C[se]=ue,ee[oe]=se,v<=j){var de=d-j;if((A>7e3||ie>24576)&&(de>423||!g)){_=le(e,m,0,ne,O,k,re,ie,ae,j-ae,_),ie=A=re=0,ae=j;for(var fe=0;fe<286;++fe)O[fe]=0;for(var fe=0;fe<30;++fe)k[fe]=0}var pe=2,me=0,he=x,ge=se-ue&32767;if(de>2&&oe==T(j-ge))for(var N=Math.min(b,de)-1,_e=Math.min(32767,j),ve=Math.min(258,de);ge<=_e&&--he&&se!=ue;){if(e[j+pe]==e[j+pe-ge]){for(var ye=0;ye<ve&&e[j+ye]==e[j+ye-ge];++ye);if(ye>pe){if(pe=ye,me=ge,ye>N)break;for(var be=Math.min(ge,ye-2),xe=0,fe=0;fe<be;++fe){var Se=j-ge+fe&32767,Ce=Se-C[Se]&32767;Ce>xe&&(xe=Ce,ue=Se)}}}se=ue,ue=C[se],ge+=se-ue&32767}if(me){ne[ie++]=268435456|f[pe]<<18|h[me];var we=f[pe]&31,Te=h[me]&31;re+=o[we]+s[Te],++O[257+we],++k[Te],v=j+pe,++A}else ne[ie++]=e[j],++O[e[j]]}}for(j=Math.max(j,v);j<d;++j)ne[ie++]=e[j],++O[e[j]];_=le(e,m,g,ne,O,k,re,ie,ae,j-ae,_),g||(u.r=_&7|m[_/8|0]<<3,_-=7,u.h=ee,u.p=C,u.i=j)}else{for(var Ee=Math.max(d,v+g),j=v;j<Ee;j+=65535){var De=j+65535;De>=d&&(m[_/8|0]=g,De=d),_=ce(m,_+1,e.subarray(j,De))}u.i=d}return D(p,0,c+E(_)+l)},fe=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),pe=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=fe[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},me=function(e,t,n,i,a){if(!a&&(a={l:1},t.dictionary)){var o=t.dictionary.subarray(-32768),s=new r(o.length+e.length);s.set(o),s.set(e,o.length),e=s,a.w=o.length}return de(e,t.level==null?6:t.level,t.mem==null?a.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,i,a)},he=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},ge=function(e,t){return e[t]|e[t+1]<<8},N=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},_e=function(e,t){return N(e,t)+N(e,t+4)*4294967296},ve=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},ye=function(e,t,n){for(;n;++t)n-=e[t]=n%256,n/=256},be=function(){function e(e,t){if(typeof e==`function`&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,z:0},this.b=new r(98304),this.o.dictionary){var n=this.o.dictionary.subarray(-32768);this.b.set(n),this.s.z=this.s.w=n.length}}return e.prototype.p=function(e,t){this.ondata(me(e,this.o,0,0,this.s),t)},e.prototype.push=function(e,t){this.ondata||k(5),this.s.l&&k(4);var n=e.length+this.s.z;if(n>this.b.length){if(n>2*this.b.length-32768){var i=new r(n&-32768);i.set(this.b.subarray(0,this.s.z)),this.b=i}var a=this.b.length-this.s.z;this.b.set(e.subarray(0,a),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(a),32768),this.s.z=e.length-a+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2),t&&(this.s=this.o={l:1},this.b=ue)},e.prototype.flush=function(e){if(this.ondata||k(5),this.s.l&&k(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,e){var t=new r(6);t[0]=this.s.r>>3;var n=ce(t,(this.s.r&7)+1,ue);this.s.r=0,this.ondata(t.subarray(0,n>>3),!1)}},e}();function xe(e,t){return me(e,t||{},0,0)}function Se(e,t){return A(e,{i:2},t&&t.out,t&&t.dictionary)}var Ce=typeof TextEncoder<`u`&&new TextEncoder,we=typeof TextDecoder<`u`&&new TextDecoder;try{we.decode(ue,{stream:!0})}catch{}var Te=function(e){for(var t=``,n=0;;){var r=e[n++],i=(r>127)+(r>223)+(r>239);if(n+i>e.length)return{s:t,r:D(e,n-1)};i?i==3?(r=((r&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|r>>10,56320|r&1023)):i&1?t+=String.fromCharCode((r&31)<<6|e[n++]&63):t+=String.fromCharCode((r&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(r)}};function Ee(e,t){if(t){for(var n=new r(e.length),i=0;i<e.length;++i)n[i]=e.charCodeAt(i);return n}if(Ce)return Ce.encode(e);for(var a=e.length,o=new r(e.length+(e.length>>1)),s=0,c=function(e){o[s++]=e},i=0;i<a;++i){if(s+5>o.length){var l=new r(s+8+(a-i<<1));l.set(o),o=l}var u=e.charCodeAt(i);u<128||t?c(u):u<2048?(c(192|u>>6),c(128|u&63)):u>55295&&u<57344?(u=65536+((u&1023)<<10)|e.charCodeAt(++i)&1023,c(240|u>>18),c(128|u>>12&63),c(128|u>>6&63),c(128|u&63)):(c(224|u>>12),c(128|u>>6&63),c(128|u&63))}return D(o,0,s)}function De(e,t){if(t){for(var n=``,r=0;r<e.length;r+=16384)n+=String.fromCharCode.apply(null,e.subarray(r,r+16384));return n}else if(we)return we.decode(e);else{var i=Te(e),a=i.s,n=i.r;return n.length&&k(8),a}}var Oe=function(e){return e==1?3:e<6?2:+(e==9)},ke=function(e,t){return t+30+ge(e,t+26)+ge(e,t+28)},Ae=function(e,t,n){return t?De(e):n?n(e):De(e,!0)},je=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)},Me=function(e,t,n){var r=ge(e,t+28),i=ge(e,t+30),a=Ae(e.subarray(t+46,t+46+r),ge(e,t+8)&2048,n),o=t+46+r,s=Ne(e,o,i,N(e,t+20),N(e,t+24),N(e,t+42)),c=s[0],l=s[1],u=s[2];return[ge(e,t+10),je(N(e,t+12)),c,l,a,o+i+ge(e,t+32),N(e,t+38),u]},Ne=function(e,t,n,r,i,a){var o=r==4294967295,s=i==4294967295,c=a==4294967295,l=t+n;if(o+s+c){for(;t+4<l;t+=4+ge(e,t+2))if(ge(e,t)==1)return[o?_e(e,t+4+8*s):r,s?_e(e,t+4):i,c?_e(e,t+4+8*(s+o)):a,1]}return[r,i,a,0]},Pe=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;t+=r+4}return t>65535&&k(9),t},Fe=function(e,t,n){return Math.max(e,t,n)>4294967295?n<0?20:28:0},Ie=function(e,t,n,i,a,o,s,c){var l=i.length,u=c&&c.length,d=n.extra,f=n.size;d&&d[1]&&k(9),ve(e,t,s>=0?33639248:67324752),t+=4,s>=0&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(o<0&&8),e[t++]=a&&8,e[t++]=n.compression,e[t++]=n.compression>>8;var p=new Date(n.mtime==null?Date.now():n.mtime),m=p.getFullYear()-1980;if((m<0||m>119)&&k(10),ve(e,t,m<<25|p.getMonth()+1<<21|p.getDate()<<16|p.getHours()<<11|p.getMinutes()<<5|p.getSeconds()>>1),t+=4,o>=0){var h=Fe(f,o,s);if(h){var g=new r(h-4);d=he(d||{},{1:g}),ye(g,0,f),ye(g,8,o),s>=0&&(ye(g,16,s),s=4294967295),f=o=4294967295}ve(e,t,n.crc),ve(e,t+4,o),ve(e,t+8,f)}for(var _ in ve(e,t+12,l),ve(e,t+14,Pe(d)),t+=16,s>=0&&(ve(e,t,u),ve(e,t+6,n.attrs),ve(e,t+10,s),t+=14),e.set(i,t),t+=l,d){var v=d[_],y=v.length;ve(e,t,+_),ve(e,t+2,y),e.set(v,t+4),t+=4+y}return u&&(e.set(c,t),t+=u),t},Le=function(e,t){return e>65535||t>4294967295?98:22},Re=function(e,t,n,r,i,a){(r>65535||a>4294967295)&&(ve(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,ye(e,t+24,r),ye(e,t+32,r),ye(e,t+40,i),ye(e,t+48,a),ve(e,t+56,117853008),ye(e,t+64,t+n),e[t+72]=1,r=65535,i=a=4294967295,t+=76),ve(e,t,101010256),ve(e,t+8,r),ve(e,t+10,r),ve(e,t+12,i),ve(e,t+16,a)},ze=function(){function e(e){this.filename=e,this.c=pe(),this.size=0,this.compression=0}return e.prototype.process=function(e,t){this.ondata(null,e,t)},e.prototype.push=function(e,t){this.ondata||k(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},e}(),Be=function(){function e(e,t){var n=this;t||={},ze.call(this,e),this.d=new be(t,function(e,t){n.ondata(null,e,t)}),this.compression=8,this.flag=Oe(t.level)}return e.prototype.process=function(e,t){try{this.d.push(e,t)}catch(e){this.ondata(e,null,null)}},e.prototype.push=function(e,t){ze.prototype.push.call(this,e,t)},e}(),Ve=function(){function e(e){this.ondata=e,this.u=[],this.d=1}return e.prototype.add=function(e){var t=this;this.ondata||k(5);try{this.d&2&&k(4+(this.d&1)*8);var n=Ee(e.filename),i=n.length,a=e.comment,o=a&&Ee(a),s=o?o.length:0,c=i!=e.filename.length||o&&a.length!=s,l=i+Pe(e.extra)+30;i>65535&&k(11),s>65535&&k(15);var u=new r(l);Ie(u,0,e,n,c,-1,-1);var d=[u],f=function(){for(var e=0,n=d;e<n.length;e++){var r=n[e];t.ondata(null,r,!1)}d=[]},p=this.d;this.d=0;var m=this.u.length,h=he(e,{f:n,u:c,o,t:function(){e.terminate&&e.terminate()},r:function(){if(f(),p){var e=t.u[m+1];e?He(e.r):t.d=1}p=1}}),g=0;e.ondata=function(n,i,a){if(n)t.ondata(n,i,a),t.terminate();else if(g+=i.length,d.push(i),a){var o=Math.max(g,e.size)>4294967295,s=new r(o?24:16);ve(s,0,134695760),ve(s,4,e.crc),ye(s,8,g),ye(s,o?16:12,e.size),d.push(s),h.c=g,h.b=l+g+s.length,h.crc=e.crc,h.size=e.size,p&&h.r(),p=1}else p&&f()},this.u.push(h)}catch(e){this.ondata(e,null,null)}},e.prototype.end=function(){var e=this;if(this.d&2){this.ondata(k(4+(this.d&1)*8,0,1),null,null);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},e.prototype.e=function(){for(var e=0,t=0,n=0,i=0,a=0,o=this.u;a<o.length;a++){var s=o[a];n+=46+s.f.length+Pe(s.extra)+Fe(s.size,s.c,i)+(s.o?s.o.length:0),i+=s.b}for(var c=new r(n+Le(this.u.length,i)),l=0,u=this.u;l<u.length;l++){var s=u[l];e=Ie(c,e,s,s.f,s.u,s.c,t,s.o),t+=s.b}Re(c,e,i,this.u.length,n,t),this.ondata(null,c,!0),this.d=2},e.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++)t[e].t();this.d=2},e}(),He=typeof queueMicrotask==`function`?queueMicrotask:typeof setTimeout==`function`?setTimeout:function(e){e()};function Ue(e,t){for(var n=Object.create(null),i=e.length,a=i-22;N(e,a)!=101010256;--a)(a<0||i-a>65558)&&k(13);var o=ge(e,a+8),s=N(e,a+16);if(N(e,a-20)==117853008){var c=_e(e,a-12);N(e,c)==101075792&&(o=N(e,c+32),s=_e(e,c+48))}if(!o)return n;for(var l=t&&t.filter,u=t&&t.filenameDecoder,d=0;d<o;++d){var f=Me(e,s,u),p=f[0],m=f[1],h=f[2],g=f[3],_=f[4],v=f[5],y=f[6],b=f[7],x=ke(e,b);s=v,(s>i||x+h>i||p==8&&g>h*1032)&&k(13),(!l||l({name:_,compression:p,mtime:m,attrs:y,size:h,originalSize:g}))&&(p?p==8?n[_]=Se(e.subarray(x,x+h),{out:new r(g)}):k(14,`unknown compression type `+p):n[_]=D(e,x,x+h))}return n}var We=n({Zstd:()=>Pt});function Ge(e,t){for(var n=[],r=+!t,i=0,a=0;e.length;){var o=ut(e,r||t);if(typeof o==`object`){for(r?(t=null,o.w.length==o.u&&(n.push(t=o.w),a+=o.u)):(n.push(t),o.e=0);!o.l;){var s=wt(e,o,t);s||st(5),t?o.e=o.y:(n.push(s),a+=s.length,at(o.w,0,s.length),o.w.set(s,o.w.length-s.length))}i=o.b+o.c*4}else i=o;e=e.subarray(i)}return Tt(n,a)}async function Ke(e={}){var t=e,n=(e,t)=>{throw t},r=console.log.bind(console),i=console.error.bind(console),a,o=!1,s,c=e=>e.startsWith(`file://`),l=!1;function u(){return $t.buffer}function d(){if(!S?.buffer?.resizable){var e=u();S=new Int8Array(e),_e=new Int16Array(e),t.HEAPU8=te=new Uint8Array(e),be=new Uint16Array(e),ve=new Int32Array(e),w=new Uint32Array(e),ht=new Float32Array(e),gt=new Float64Array(e),ye=new BigInt64Array(e),xe=new BigUint64Array(e)}}function f(){l=!0,rn.A()}function p(e){throw e=`Aborted(${e})`,i(e),o=!0,e+=`. Build with -sASSERTIONS for more info.`,l&&Kt(),new WebAssembly.RuntimeError(e)}var m;let h=()=>``;function g(e){if(e==m&&a)return new Uint8Array(a);throw`both async and sync fetching of the wasm failed`}async function _(e){if(!a)try{return await(void 0)(e)}catch{}return g(e)}async function v(e,t){try{var n=await _(e);return await WebAssembly.instantiate(n,t)}catch(e){i(`failed to asynchronously prepare wasm: ${e}`),p(e)}}async function y(e,t,n){if(!e&&!c(t))try{var r=fetch(t,{credentials:`same-origin`});return await WebAssembly.instantiateStreaming(r,n)}catch(e){i(`wasm streaming compile failed: ${e}`),i(`falling back to ArrayBuffer instantiation`)}return v(t,n)}function b(){return{a:nn}}class x{name=`ExitStatus`;constructor(e){this.message=`Program terminated with exit(${e})`,this.status=e}}var S,C=()=>Qt,ee=e=>{var t=e.getArg(C(),0);return Xt(t)},w,te,T=globalThis.TextDecoder&&new TextDecoder,ne=(e,t,n,r)=>{var i=t+n;if(r)return i;for(;e[t]&&!(t>=i);)++t;return t},E=(e,t=0,n,r)=>{var i=ne(e,t,n,r);if(i-t>16&&e.buffer&&T)return T.decode(e.subarray(t,i));for(var a=``;t<i;){var o=e[t++];if(!(o&128)){a+=String.fromCharCode(o);continue}var s=e[t++]&63;if((o&224)==192){a+=String.fromCharCode((o&31)<<6|s);continue}var c=e[t++]&63;if(o=(o&240)==224?(o&15)<<12|s<<6|c:(o&7)<<18|s<<12|c<<6|e[t++]&63,o<65536)a+=String.fromCharCode(o);else{var l=o-65536;a+=String.fromCharCode(55296|l>>10,56320|l&1023)}}return a},D=(e,t,n)=>e?E(te,e,t,n):``,O=e=>Jt(e),k=e=>qt(e),A=()=>Yt(),re=e=>{var t=A(),n=O(4),r=O(4);Zt(e,n,r);var i=w[n>>2],a=w[r>>2],o=D(i);Wt(i);var s;return a&&(s=D(a),Wt(a)),k(t),[o,s]},j=e=>re(ee(e));function ie(e){return this.fromWireType(w[e>>2])}var ae=e=>{for(;e.length;){var t=e.pop();e.pop()(t)}},oe={},se={},ce={};class le extends Error{constructor(e){super(e),this.name=`BindingError`}}var M=e=>{throw new le(e)},ue={};function de(e,t,n={}){var r=t.name;if(e||M(`type "${r}" must have a positive integer typeid pointer`),ce[e]){if(n.ignoreDuplicateRegistrations)return;M(`Cannot register type '${r}' twice`)}if(ce[e]=t,delete ue[e],se[e]){var i=se[e];delete se[e],i.forEach(e=>e())}}function fe(e,t,n={}){return de(e,t,n)}class pe extends Error{constructor(e){super(e),this.name=`InternalError`}}var me=e=>{throw new pe(e)},he=(e,t,n)=>{e.forEach(e=>ue[e]=t);function r(t){var r=n(t);r.length!==e.length&&me(`Mismatched type converter count`);for(var i=0;i<e.length;++i)fe(e[i],r[i])}var i=Array(t.length),a=[],o=0;for(let[e,n]of t.entries())ce[n]?i[e]=ce[n]:(a.push(n),(se[n]??=[]).push(()=>{i[e]=ce[n],++o,o===a.length&&r(i)}));a.length===0&&r(i)},ge=(e,t)=>te.fill(0,e,e+t),N=e=>{for(var t=``;;){var n=te[e++];if(!n)return t;t+=String.fromCharCode(n)}},_e,ve,ye,be,xe,Se=(e,t,n)=>{switch(t){case 1:return n?e=>S[e]:e=>te[e];case 2:return n?e=>_e[e>>1]:e=>be[e>>1];case 4:return n?e=>ve[e>>2]:e=>w[e>>2];case 8:return n?e=>ye[e>>3]:e=>xe[e>>3];default:throw TypeError(`invalid integer width (${t}): ${e}`)}},Ce=!1,we=()=>{},Te=e=>{e.smartPtr?e.smartPtrType.rawDestructor(e.smartPtr):e.ptrType.registeredClass.rawDestructor(e.ptr)},Ee=e=>{--e.count.value,e.count.value===0&&Te(e)},De=e=>globalThis.FinalizationRegistry?(Ce=new FinalizationRegistry(e=>{Ee(e.$$)}),De=e=>{var t=e.$$;if(t.smartPtr){var n={$$:t};Ce.register(e,n,e)}return e},we=e=>Ce.unregister(e),De(e)):(De=e=>e,e),Oe=[],ke=e=>({count:e.count,deleteScheduled:e.deleteScheduled,preservePointerOnDelete:e.preservePointerOnDelete,ptr:e.ptr,ptrType:e.ptrType,smartPtr:e.smartPtr,smartPtrType:e.smartPtrType}),Ae=e=>{M((function(e){return e.$$.ptrType.registeredClass.name})(e)+` instance already deleted`)};function je(){}function Me(e,t,n,r,i,a,o,s){this.name=e,this.constructor=t,this.instancePrototype=n,this.rawDestructor=r,this.baseClass=i,this.getActualType=a,this.upcast=o,this.downcast=s,this.pureVirtualFunctions=[]}var Ne=e=>{if(e===null)return`null`;var t=typeof e;return t===`object`||t===`array`||t===`function`?e.toString():``+e},Pe=(e,t,n)=>{for(;t!==n;)t.upcast||M(`Expected null or instance of ${n.name}, got an instance of ${t.name}`),e=t.upcast(e),t=t.baseClass;return e};function Fe(e,t){if(t===null)return this.isReference&&M(`null is not a valid ${this.name}`),0;t.$$||M(`Cannot pass "${Ne(t)}" as a ${this.name}`),t.$$.ptr||M(`Cannot pass deleted object as a pointer of type ${this.name}`);var n=t.$$.ptrType.registeredClass;return Pe(t.$$.ptr,n,this.registeredClass)}var Ie=[],Le=[0,1,,1,null,1,!0,1,!1,1],Re={toValue:e=>(e||M(`Cannot use deleted val. handle = ${e}`),Le[e]),toHandle:e=>{switch(e){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let t=Ie.pop()||Le.length;return Le[t]=e,Le[t+1]=1,t}}}};function ze(e,t){var n;if(t===null)return this.isReference&&M(`null is not a valid ${this.name}`),this.isSmartPointer?(n=this.rawConstructor(),e!==null&&e.push(this.rawDestructor,n),n):0;(!t||!t.$$)&&M(`Cannot pass "${Ne(t)}" as a ${this.name}`),t.$$.ptr||M(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&t.$$.ptrType.isConst&&M(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);var r=t.$$.ptrType.registeredClass;if(n=Pe(t.$$.ptr,r,this.registeredClass),this.isSmartPointer)switch(t.$$.smartPtr===void 0&&M(`Passing raw pointer to smart pointer is illegal`),this.sharingPolicy){case 0:t.$$.smartPtrType===this?n=t.$$.smartPtr:M(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:n=t.$$.smartPtr;break;case 2:if(t.$$.smartPtrType===this)n=t.$$.smartPtr;else{var i=t.clone();n=this.rawShare(n,Re.toHandle(()=>i.delete())),e!==null&&e.push(this.rawDestructor,n)}break;default:M(`Unsupported sharing policy`)}return n}var Be=(e,t,n)=>{if(t===n)return e;if(n.baseClass===void 0)return null;var r=Be(e,t,n.baseClass);return r===null?null:n.downcast(r)},Ve=(e,t)=>{for(t===void 0&&M(`ptr should not be undefined`);e.baseClass;)t=e.upcast(t),e=e.baseClass;return t},He=new Map,Ue=(e,t)=>(t=Ve(e,t),He.get(t)),We=(e,t)=>((!t.ptrType||!t.ptr)&&me(`makeClassHandle requires ptr and ptrType`),!!t.smartPtrType!=!!t.smartPtr&&me(`Both smartPtrType and smartPtr must be specified`),t.count={value:1},De(Object.create(e,{$$:{value:t,writable:!0}}))),Ge={};function Ke(e){var t=this.getPointee(e);if(!t)return this.destructor(e),null;var n=Ue(this.registeredClass,t);if(n!==void 0){if(n.$$.count.value===0)return n.$$.ptr=t,n.$$.smartPtr=e,n.clone();var r=n.clone();return this.destructor(e),r}function i(){return this.isSmartPointer?We(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:t,smartPtrType:this,smartPtr:e}):We(this.registeredClass.instancePrototype,{ptrType:this,ptr:e})}var a=Ge[this.registeredClass.getActualType(t)];if(!a)return i.call(this);var o=this.isConst?a.constPointerType:a.pointerType,s=Be(t,this.registeredClass,o.registeredClass);return s===null?i.call(this):this.isSmartPointer?We(o.registeredClass.instancePrototype,{ptrType:o,ptr:s,smartPtrType:this,smartPtr:e}):We(o.registeredClass.instancePrototype,{ptrType:o,ptr:s})}function qe(e,t){if(t===null)return this.isReference&&M(`null is not a valid ${this.name}`),0;t.$$||M(`Cannot pass "${Ne(t)}" as a ${this.name}`),t.$$.ptr||M(`Cannot pass deleted object as a pointer of type ${this.name}`),t.$$.ptrType.isConst&&M(`Cannot convert argument of type ${t.$$.ptrType.name} to parameter type ${this.name}`);var n=t.$$.ptrType.registeredClass;return Pe(t.$$.ptr,n,this.registeredClass)}function Je(e,t,n,r,i,a,o,s,c,l,u){this.name=e,this.registeredClass=t,this.isReference=n,this.isConst=r,this.isSmartPointer=i,this.pointeeType=a,this.sharingPolicy=o,this.rawGetPointee=s,this.rawConstructor=c,this.rawShare=l,this.rawDestructor=u,!i&&t.baseClass===void 0?r?this.toWireType=Fe:this.toWireType=qe:(this.toWireType=ze,i&&(this.usesDestructor=!0))}var Ye=(e,t)=>Object.defineProperty(t,"name",{value:e}),Xe=e=>en.get(e),Ze=(e,t)=>{e=N(e);var n=(function(){return Xe(t)})();return typeof n!=`function`&&M(`unknown function pointer with signature ${e}: ${t}`),n},Qe=(e,t,n)=>{if(e[t].overloadTable===void 0){var r=e[t];e[t]=function(...r){return e[t].overloadTable[r.length]||M(`Function '${n}' called with an invalid number of arguments (${r.length}) - expects one of (${e[t].overloadTable})!`),e[t].overloadTable[r.length].apply(this,r)},e[t].overloadTable=[],e[t].overloadTable[r.argCount]=r}},$e=Object.hasOwn,et=(e,n,r)=>{$e(t,e)?((r===void 0||t[e].overloadTable!==void 0&&t[e].overloadTable[r]!==void 0)&&M(`Cannot register public name '${e}' twice`),Qe(t,e,e),t[e].overloadTable[r]&&M(`Cannot register multiple overloads of a function with the same number of arguments (${r})!`),t[e].overloadTable[r]=n):(t[e]=n,t[e].argCount=r)},tt=e=>{e=e.replace(/[^a-zA-Z0-9_]/g,`$`);var t=e.charCodeAt(0);return t>=48&&t<=57?`_${e}`:e},nt=(e,n,r)=>{$e(t,e)||me(`Replacing nonexistent public symbol`),t[e].overloadTable!==void 0&&r!==void 0?t[e].overloadTable[r]=n:(t[e]=n,t[e].argCount=r)};class rt extends Error{}var it=e=>{var t=Ht(e),n=N(t);return Wt(t),n},at=(e,t)=>{var n=[],r={};throw t.forEach(function e(t){if(!r[t]&&!ce[t]){if(ue[t]){ue[t].forEach(e);return}n.push(t),r[t]=!0}}),new rt(`${e}: `+n.map(it).join([`, `]))};function ot(e){for(var t=1;t<e.length;++t)if(e[t]!==null&&e[t].argStackAlloc)return!0;return!1}var st={fffd1:function(e,t,n,r,i,a,o,s){return function(e){var t=[];n(r,s(t,e)),i(t)}},fffn1:function(e,t,n,r,i,a,o,s){return function(e){n(r,s(null,e))}},fffs1:function(e,t,n,r,i,a,o,s,c,l){return function(e){var t=s();n(r,l(null,e)),c(t)}},ftfd1:function(e,t,n,r,i,a,o,s){return function(e){var t=[],o=n(r,s(t,e));return i(t),a(o)}},ftfd2:function(e,t,n,r,i,a,o,s,c){return function(e,t){var o=[],l=n(r,s(o,e),c(o,t));return i(o),a(l)}},ftfd4:function(e,t,n,r,i,a,o,s,c,l,u){return function(e,t,o,d){var f=[],p=n(r,s(f,e),c(f,t),l(f,o),u(f,d));return i(f),a(p)}},ftfd5:function(e,t,n,r,i,a,o,s,c,l,u,d){return function(e,t,o,f,p){var m=[],h=n(r,s(m,e),c(m,t),l(m,o),u(m,f),d(m,p));return i(m),a(h)}},ftfn0:function(e,t,n,r,i,a){return function(){return a(n(r))}},ftfn1:function(e,t,n,r,i,a,o,s){return function(e){return a(n(r,s(null,e)))}},ftfn2:function(e,t,n,r,i,a,o,s,c){return function(e,t){return a(n(r,s(null,e),c(null,t)))}},ftfn4:function(e,t,n,r,i,a,o,s,c,l,u){return function(e,t,i,o){return a(n(r,s(null,e),c(null,t),l(null,i),u(null,o)))}},ftfn5:function(e,t,n,r,i,a,o,s,c,l,u,d){return function(e,t,i,o,f){return a(n(r,s(null,e),c(null,t),l(null,i),u(null,o),d(null,f)))}},ftfs1:function(e,t,n,r,i,a,o,s,c,l){return function(e){var t=s(),i=n(r,l(null,e));return c(t),a(i)}},ftfs2:function(e,t,n,r,i,a,o,s,c,l,u){return function(e,t){var i=s(),o=n(r,l(null,e),u(null,t));return c(i),a(o)}},ftfs4:function(e,t,n,r,i,a,o,s,c,l,u,d,f){return function(e,t,i,o){var p=s(),m=n(r,l(null,e),u(null,t),d(null,i),f(null,o));return c(p),a(m)}},ftfs5:function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){return function(e,t,i,o,m){var h=s(),g=n(r,l(null,e),u(null,t),d(null,i),f(null,o),p(null,m));return c(h),a(g)}},ttfd1:function(e,t,n,r,i,a,o,s){return function(e){var t=[],c=n(r,o(t,this),s(t,e));return i(t),a(c)}},ttfd2:function(e,t,n,r,i,a,o,s,c){return function(e,t){var l=[],u=n(r,o(l,this),s(l,e),c(l,t));return i(l),a(u)}},ttfd4:function(e,t,n,r,i,a,o,s,c,l,u){return function(e,t,d,f){var p=[],m=n(r,o(p,this),s(p,e),c(p,t),l(p,d),u(p,f));return i(p),a(m)}},ttfn0:function(e,t,n,r,i,a,o){return function(){return a(n(r,o(null,this)))}},ttfn1:function(e,t,n,r,i,a,o,s){return function(e){return a(n(r,o(null,this),s(null,e)))}},ttfn2:function(e,t,n,r,i,a,o,s,c){return function(e,t){return a(n(r,o(null,this),s(null,e),c(null,t)))}},ttfn4:function(e,t,n,r,i,a,o,s,c,l,u){return function(e,t,i,d){return a(n(r,o(null,this),s(null,e),c(null,t),l(null,i),u(null,d)))}},ttfs1:function(e,t,n,r,i,a,o,s,c,l){return function(e){var t=s(),i=n(r,o(null,this),l(null,e));return c(t),a(i)}},ttfs2:function(e,t,n,r,i,a,o,s,c,l,u){return function(e,t){var i=s(),d=n(r,o(null,this),l(null,e),u(null,t));return c(i),a(d)}},ttfs4:function(e,t,n,r,i,a,o,s,c,l,u,d,f){return function(e,t,i,p){var m=s(),h=n(r,o(null,this),l(null,e),u(null,t),d(null,i),f(null,p));return c(m),a(h)}}};function ct(e){for(var t=1;t<e.length;++t)if(e[t]?.usesDestructor)return!0;return!1}function lt(e,t,n,r,i,a){var o=t.length;o<2&&M(`argTypes array size mismatch! Must at least get return value and receiver (this) types!`);var s=t[1]!==null&&n!==null,c=ct(t),l=ot(t),u=l&&!a&&!c;l&&!u&&(c=!0);var d=!t[0].isVoid,f=o-2,p=t[0],m=t[1],h=[e,M,r,i,ae,p.fromWireType.bind(p),m?.toWireType.bind(m)];u&&h.push(A,k);for(var g=2;g<o;++g){var _=t[g];h.push(_.toWireType.bind(_))}var v=st[`${s?`t`:`f`}${d?`t`:`f`}${a?`t`:`f`}${u?`s`:c?`d`:`n`}${f}`];return Ye(e,v(...h))}var ut=e=>{e=e.trim();let t=e.indexOf(`(`);return t===-1?e:e.slice(0,t)},dt=(e,t)=>{for(var n=[],r=0;r<e;r++)n.push(w[t+r*4>>2]);return n},ft=[],pt=e=>{if(e>9&&--Le[e+1]===0){var t=Le[e];Le[e]=void 0;var n=ft[e];n&&(ft[e]=void 0,n(t)),Ie.push(e)}},mt={name:`emscripten::val`,fromWireType:e=>{var t=Re.toValue(e);return pt(e),t},toWireType:(e,t)=>Re.toHandle(t),readValueFromPointer:ie},ht,gt,_t=(e,t)=>{switch(t){case 4:return function(e){return this.fromWireType(ht[e>>2])};case 8:return function(e){return this.fromWireType(gt[e>>3])};default:throw TypeError(`invalid float width (${t}): ${e}`)}},vt=e=>{for(var t=0,n=0;n<e.length;++n){var r=e.codePointAt(n);r<=127?t++:r<=2047?t+=2:r<=65535?t+=3:(t+=4,n++)}return t},yt=(e,t,n,r)=>{if(!(r>0))return 0;for(var i=n,a=n+r-1,o=0;o<e.length;++o){var s=e.codePointAt(o);if(s<=127){if(n>=a)break;t[n++]=s}else if(s<=2047){if(n+1>=a)break;t[n++]=192|s>>6,t[n++]=128|s&63}else if(s<=65535){if(n+2>=a)break;t[n++]=224|s>>12,t[n++]=128|s>>6&63,t[n++]=128|s&63}else{if(n+3>=a)break;t[n++]=240|s>>18,t[n++]=128|s>>12&63,t[n++]=128|s>>6&63,t[n++]=128|s&63,o++}}return t[n]=0,n-i},bt=(e,t,n)=>yt(e,te,t,n),xt=globalThis.TextDecoder?new TextDecoder(`utf-16le`):void 0,St=(e,t,n)=>{var r=e>>1,i=ne(be,r,Math.floor(t/2),n);if(i-r>16&&xt)return xt.decode(be.subarray(r,i));for(var a=``,o=r;o<i;++o){var s=be[o];a+=String.fromCharCode(s)}return a},Ct=(e,t,n)=>{for(var r=``,i=e>>2,a=0;!(a*4+4>t);a++){var o=w[i+a];if(!o&&!n)break;r+=String.fromCodePoint(o)}return r},wt=e=>e.length*2,Tt=e=>{for(var t=0,n=0;n<e.length;++n)e.codePointAt(n)>65535&&n++,t+=4;return t},Et=(e,t,n=2147483647)=>{if(n<2)return 0;n-=2;for(var r=t,i=n<e.length*2?Math.floor(n/2):e.length,a=0;a<i;++a){var o=e.charCodeAt(a);_e[t>>1]=o,t+=2}return _e[t>>1]=0,t-r},Dt=(e,t,n=2147483647)=>{if(n<4)return 0;for(var r=t,i=r+n-4,a=0;a<e.length;++a){var o=e.codePointAt(a);if(o>65535&&a++,ve[t>>2]=o,t+=4,t+4>i)break}return ve[t>>2]=0,t-r},Ot=e=>{if(e instanceof x||e==`unwind`)return s;n(0,e)},kt=()=>!0,At=e=>{s=e,kt()||(o=!0),n(0,new x(e))},jt=()=>{if(!kt())try{Vt(s)}catch(e){Ot(e)}},Mt=(e,...t)=>{if(!o)try{return e(...t)}catch(e){Ot(e)}finally{jt()}},Nt=new Map,Pt=()=>performance.now(),Ft=(e,t)=>Math.ceil(e/t)*t,It=()=>2147483648,Lt=e=>{var t=(e-$t.buffer.byteLength+65535)/65536|0;try{return $t.grow(t),d(),1}catch{}},Rt=e=>e<-9007199254740992||e>9007199254740992?NaN:Number(e),zt=[null,[],[]],Bt=(e,t)=>{var n=zt[e];!t||t===10?((e===1?r:i)(E(n)),n.length=0):n.push(t)},Vt=e=>{s=e,At(e)};(()=>{let e=je.prototype;Object.assign(e,{isAliasOf(e){if(!(this instanceof je)||!(e instanceof je))return!1;var t=this.$$.ptrType.registeredClass,n=this.$$.ptr;e.$$=e.$$;for(var r=e.$$.ptrType.registeredClass,i=e.$$.ptr;t.baseClass;)n=t.upcast(n),t=t.baseClass;for(;r.baseClass;)i=r.upcast(i),r=r.baseClass;return t===r&&n===i},clone(){if(this.$$.ptr||Ae(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var e=De(Object.create(Object.getPrototypeOf(this),{$$:{value:ke(this.$$)}}));return e.$$.count.value+=1,e.$$.deleteScheduled=!1,e},delete(){this.$$.ptr||Ae(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&M(`Object already scheduled for deletion`),we(this),Ee(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Ae(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&M(`Object already scheduled for deletion`),Oe.push(this),Oe.length,this.$$.deleteScheduled=!0,this}});let t=Symbol.dispose;t&&(e[t]=e.delete)})(),Object.assign(Je.prototype,{getPointee(e){return this.rawGetPointee&&(e=this.rawGetPointee(e)),e},destructor(e){this.rawDestructor?.(e)},readValueFromPointer:ie,fromWireType:Ke}),t.wasmBinary&&(a=t.wasmBinary),t.UTF8ToString=D,t.stringToUTF8=bt,t.lengthBytesUTF8=vt;var Ht,Ut,Wt,Gt,Kt,qt,Jt,Yt,Xt,Zt,Qt,$t,en;function tn(e){Ht=e.B,Ut=t._malloc=e.C,Wt=t._free=e.D,Gt=e.F,Kt=e.G,qt=e.H,Jt=e.I,Yt=e.J,Xt=e.K,Zt=e.L,$t=e.z,en=e.E,Qt=e.M}var nn={t:e=>{var t=new WebAssembly.Exception(C(),[e],{traceStack:!0});throw t.message=j(t),t},x:()=>p(``),f:e=>{var t=oe[e];delete oe[e];let{rawConstructor:n,rawDestructor:r,valueSize:i,isTrivial:a,fields:o}=t;var s=o.map(e=>e.getterReturnTypeID).concat(o.map(e=>e.setterArgumentTypeID));he([e],s,e=>{var s={};for(var[c,l]of o.entries()){let t=e[c],n=e[c+o.length],{getter:r,getterContext:i,setter:a,setterContext:d}=l;var u=!n.usesDestructor&&!n.argStackAlloc?(e,t)=>a(d,e,n.toWireType(null,t)):(e,t)=>{var r=[];a(d,e,n.toWireType(r,t)),ae(r)};s[l.fieldName]={read:e=>t.fromWireType(r(i,e)),write:u,optional:t.optional}}return[{name:t.name,fromWireType:e=>{var t={};for(var n in s)t[n]=s[n].read(e);return r(e),t},toWireType:(e,t)=>{for(var o in s)if(!(o in t)&&!s[o].optional)throw TypeError(`Missing field: "${o}"`);var c;for(o in a&&!e?(c=O(i),ge(c,i)):(c=n(),e&&e.push(r,c)),s)s[o].write(c,t[o]);return c},readValueFromPointer:ie,usesDestructor:!a,argStackAlloc:a}]})},i:(e,t,n,r,i)=>{t=N(t);let a=r===0n,o=e=>e;if(a){let e=n*8;o=t=>BigInt.asUintN(e,t),i=o(i)}fe(e,{name:t,fromWireType:o,toWireType:(e,t)=>(typeof t==`number`&&(t=BigInt(t)),t),readValueFromPointer:Se(t,n,!a)})},l:(e,t,n,r)=>{t=N(t),fe(e,{name:t,fromWireType:function(e){return!!e},toWireType:function(e,t){return t?n:r},readValueFromPointer:function(e){return this.fromWireType(te[e])}})},o:(e,t,n,r,i,a,o,s,c,l,u,d,f)=>{u=N(u),a=Ze(i,a),s&&=Ze(o,s),l&&=Ze(c,l),f=Ze(d,f);var p=tt(u);et(p,function(){at(`Cannot construct ${u} due to unbound types`,[r])}),he([e,t,n],r?[r]:[],t=>{t=t[0];var n,i;r?(n=t.registeredClass,i=n.instancePrototype):i=je.prototype;var o=Ye(u,function(...e){if(Object.getPrototypeOf(this)!==c)throw new le(`Use 'new' to construct ${u}`);if(d.constructor_body===void 0)throw new le(`${u} has no accessible constructor`);var t=d.constructor_body[e.length];if(t===void 0)throw new le(`Tried to invoke ctor of ${u} with invalid number of parameters (${e.length}) - expected (${Object.keys(d.constructor_body).toString()}) parameters instead!`);return t.apply(this,e)}),c=Object.create(i,{constructor:{value:o}});o.prototype=c;var d=new Me(u,o,c,f,n,a,s,l);d.baseClass&&(d.baseClass.__derivedClasses??=[],d.baseClass.__derivedClasses.push(d));var m=new Je(u,d,!0,!1,!1),h=new Je(u+`*`,d,!1,!1,!1),g=new Je(u+` const*`,d,!1,!0,!1);return Ge[e]={pointerType:h,constPointerType:g},nt(p,o),[m,h,g]})},b:(e,t,n,r,i,a,o,s)=>{var c=dt(n,r);t=N(t),t=ut(t),a=Ze(i,a),he([],[e],e=>{e=e[0];var r=`${e.name}.${t}`;function i(){at(`Cannot call ${r} due to unbound types`,c)}t.startsWith(`@@`)&&(t=Symbol[t.substring(2)]);var l=e.registeredClass.constructor;return l[t]===void 0?(i.argCount=n-1,l[t]=i):(Qe(l,t,r),l[t].overloadTable[n-1]=i),he([],c,i=>{var c=lt(r,[i[0],null].concat(i.slice(1)),null,a,o,s);if(l[t].overloadTable===void 0?(c.argCount=n-1,l[t]=c):l[t].overloadTable[n-1]=c,e.registeredClass.__derivedClasses)for(let n of e.registeredClass.__derivedClasses)n.constructor[t]??=c;return[]}),[]})},n:(e,t,n,r,i,a)=>{var o=dt(t,n);i=Ze(r,i),he([],[e],e=>{e=e[0];var n=`constructor ${e.name}`;if(e.registeredClass.constructor_body===void 0&&(e.registeredClass.constructor_body=[]),e.registeredClass.constructor_body[t-1]!==void 0)throw new le(`Cannot register multiple constructors with identical number of parameters (${t-1}) for class '${e.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return e.registeredClass.constructor_body[t-1]=()=>{at(`Cannot construct ${e.name} due to unbound types`,o)},he([],o,r=>(r.splice(1,0,null),e.registeredClass.constructor_body[t-1]=lt(n,r,null,i,a),[])),[]})},e:(e,t,n,r,i,a,o,s,c)=>{var l=dt(n,r);t=N(t),t=ut(t),a=Ze(i,a),he([],[e],e=>{e=e[0];var r=`${e.name}.${t}`;t.startsWith(`@@`)&&(t=Symbol[t.substring(2)]),s&&e.registeredClass.pureVirtualFunctions.push(t);function i(){at(`Cannot call ${r} due to unbound types`,l)}var u=e.registeredClass.instancePrototype,d=u[t];return d===void 0||d.overloadTable===void 0&&d.className!==e.name&&d.argCount===n-2?(i.argCount=n-2,i.className=e.name,u[t]=i):(Qe(u,t,r),u[t].overloadTable[n-2]=i),he([],l,i=>{var s=lt(r,i,e,a,o,c);return u[t].overloadTable===void 0?(s.argCount=n-2,u[t]=s):u[t].overloadTable[n-2]=s,[]}),[]})},y:e=>fe(e,mt),h:(e,t,n)=>{t=N(t),fe(e,{name:t,fromWireType:e=>e,toWireType:(e,t)=>t,readValueFromPointer:_t(t,n)})},c:(e,t,n,r,i)=>{t=N(t);let a=r===0,o=e=>e;if(a){var s=32-8*n;o=e=>e<<s>>>s,i=o(i)}fe(e,{name:t,fromWireType:o,toWireType:(e,t)=>t,readValueFromPointer:Se(t,n,r!==0)})},a:(e,t,n)=>{var r=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,Uint8ClampedArray,BigInt64Array,BigUint64Array][t];function i(e){var t=w[e>>2],n=w[e+4>>2];return new r(S.buffer,n,t)}n=N(n),fe(e,{name:n,fromWireType:i,readValueFromPointer:i},{ignoreDuplicateRegistrations:!0})},k:(e,t)=>{t=N(t),fe(e,{name:t,fromWireType(e){var t=w[e>>2],n=D(e+4,t,!0);return Wt(e),n},toWireType(e,t){t instanceof ArrayBuffer&&(t=new Uint8Array(t));var n,r=typeof t==`string`;r||ArrayBuffer.isView(t)&&t.BYTES_PER_ELEMENT==1||M(`Cannot pass non-string to std::string`),n=r?vt(t):t.length;var i=Ut(4+n+1),a=i+4;return w[i>>2]=n,r?bt(t,a,n+1):te.set(t,a),i},readValueFromPointer:ie})},g:(e,t,n)=>{n=N(n);var r,i,a;t===2?(r=St,i=Et,a=wt):(r=Ct,i=Dt,a=Tt),fe(e,{name:n,fromWireType:e=>{var n=w[e>>2],i=r(e+4,n*t,!0);return Wt(e),i},toWireType:(e,r)=>{typeof r!=`string`&&M(`Cannot pass non-string to C++ string type ${n}`);var o=a(r),s=Ut(4+o+t);return w[s>>2]=o/t,i(r,s+4,o+t),s},readValueFromPointer:ie})},j:(e,t,n,r,i,a,o,s)=>{oe[e]={name:N(t),rawConstructor:Ze(n,r),rawDestructor:Ze(i,a),valueSize:o,isTrivial:!!s,fields:[]}},d:(e,t,n,r,i,a,o,s,c,l)=>{oe[e].fields.push({fieldName:N(t),getterReturnTypeID:n,getter:Ze(r,i),getterContext:a,setterArgumentTypeID:o,setter:Ze(s,c),setterContext:l})},m:(e,t)=>{t=N(t),fe(e,{isVoid:!0,name:t,fromWireType:()=>{},toWireType:()=>{}})},w:()=>{},p:(e,t)=>{if(Nt.has(e)&&(clearTimeout(Nt.get(e)),Nt.delete(e)),!t)return 0;var n=setTimeout(()=>{Nt.delete(e),Mt(Gt,e,Pt())},t);return Nt.set(e,n),0},u:e=>{var t=te.length;e>>>=0;var n=It();if(e>n)return!1;for(var r=1;r<=4;r*=2){var i=t*(1+.2/r);if(i=Math.min(i,e+100663296),Lt(Math.min(n,Ft(Math.max(e,i),65536))))return!0}return!1},s:()=>52,q:function(e,t){return t=Rt(t),70},r:(e,t,n,r)=>{for(var i=0,a=0;a<n;a++){var o=w[t>>2],s=w[t+4>>2];t+=8;for(var c=0;c<s;c++)Bt(e,te[o+c]);i+=s}return w[r>>2]=i,0},v:At},rn;return rn=await(async function(){var e=b();m??=h();var t=await y(a,m,e);return t.module,(function(e){return rn=e.exports,tn(rn),d(),rn})(t.instance)})(),await(async function(){!o&&f()})(),t}function qe(e){let t=new Uint8Array(171235),n=0,r=0,i=0,a=-1;for(let o=0,s=e.length;o<s;o++){let s=e.charCodeAt(o);if(s>127)continue;let c=Dt[s];if(!(c<0))if(a<0)a=c;else{a+=c*91,r|=a<<i,i+=(a&8191)>88?13:14;do t[n++]=r,r>>>=8,i-=8;while(i>7);a=-1}}return a>=0&&(t[n++]=(r|a<<i)&255),t}function Je(){return kt??=Ge(qe(Ot)),Et({wasmBinary:kt,locateFile:()=>``})}function Ye(){kt=void 0}function Xe(e,t){if(!Number.isInteger(e)||e<0||e>Nt)throw Error(`${t} length ${e} is outside the WASM32-safe range`)}function Ze(e){if(e.length===0)return new Uint8Array;if(e.length===1)return e[0];let t=0;for(let n of e)t+=n.length;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.length;return n}var Qe,$e,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,Dt,Ot,kt,At,jt,Mt,Nt,Pt,Ft=t((()=>{Qe=ArrayBuffer,$e=Uint8Array,et=Uint16Array,tt=Int16Array,nt=Int32Array,rt=function(e,t,n){if($e.prototype.slice)return $e.prototype.slice.call(e,t,n);(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length);var r=new $e(n-t);return r.set(e.subarray(t,n)),r},it=function(e,t,n,r){if($e.prototype.fill)return $e.prototype.fill.call(e,t,n,r);for((n==null||n<0)&&(n=0),(r==null||r>e.length)&&(r=e.length);n<r;++n)e[n]=t;return e},at=function(e,t,n,r){if($e.prototype.copyWithin)return $e.prototype.copyWithin.call(e,t,n,r);for((n==null||n<0)&&(n=0),(r==null||r>e.length)&&(r=e.length);n<r;)e[t++]=e[n++]},ot=[`invalid zstd data`,`window size too large (>2046MB)`,`invalid block type`,`FSE accuracy too high`,`match distance too far back`,`unexpected EOF`],st=function(e,t,n){var r=Error(t||ot[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,st),!n)throw r;return r},ct=function(e,t,n){for(var r=0,i=0;r<n;++r)i|=e[t++]<<(r<<3);return i},lt=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},ut=function(e,t){var n=e[0]|e[1]<<8|e[2]<<16;if(n==3126568&&e[3]==253){var r=e[4],i=r>>5&1,a=r>>2&1,o=r&3,s=r>>6;r&8&&st(0);var c=6-i,l=o==3?4:o,u=ct(e,c,l);c+=l;var d=s?1<<s:i,f=ct(e,c,d)+(s==1&&256),p=f;if(!i){var m=1<<10+(e[5]>>3);p=m+(m>>3)*(e[5]&7)}p>2145386496&&st(1);var h=new $e((t==1?f||p:t?0:p)+12);return h[0]=1,h[4]=4,h[8]=8,{b:c+d,y:0,l:0,d:u,w:t&&t!=1?t:h.subarray(12),e:p,o:new nt(h.buffer,0,3),u:f,c:a,m:Math.min(131072,p)}}else if((n>>4|e[3]<<20)==25481893)return lt(e,4)+8;st(0)},dt=function(e){for(var t=0;1<<t<=e;++t);return t-1},ft=function(e,t,n){var r=(t<<3)+4,i=(e[t]&15)+5;i>n&&st(3);for(var a=1<<i,o=a,s=-1,c=-1,l=-1,u=a,d=new Qe(512+(a<<2)),f=new tt(d,0,256),p=new et(d,0,256),m=new et(d,512,a),h=512+(a<<1),g=new $e(d,h,a),_=new $e(d,h+a);s<255&&o>0;){var v=dt(o+1),y=r>>3,b=(1<<v+1)-1,x=(e[y]|e[y+1]<<8|e[y+2]<<16)>>(r&7)&b,S=(1<<v)-1,C=b-o-1,ee=x&S;if(ee<C?(r+=v,x=ee):(r+=v+1,x>S&&(x-=C)),f[++s]=--x,x==-1?(o+=x,g[--u]=s):o-=x,!x)do{var w=r>>3;c=(e[w]|e[w+1]<<8)>>(r&7)&3,r+=2,s+=c}while(c==3)}(s>255||o)&&st(0);for(var te=0,T=(a>>1)+(a>>3)+3,ne=a-1,E=0;E<=s;++E){var D=f[E];if(D<1){p[E]=-D;continue}for(l=0;l<D;++l){g[te]=E;do te=te+T&ne;while(te>=u)}}for(te&&st(0),l=0;l<a;++l){var O=p[g[l]]++;m[l]=(O<<(_[l]=i-dt(O)))-a}return[r+7>>3,{b:i,s:g,n:_,t:m}]},pt=function(e,t){var n=0,r=-1,i=new $e(292),a=e[t],o=i.subarray(0,256),s=i.subarray(256,268),c=new et(i.buffer,268);if(a<128){var l=ft(e,t+1,6),u=l[0],d=l[1];t+=a;var f=u<<3,p=e[t];p||st(0);for(var m=0,h=0,g=d.b,_=g,v=(++t<<3)-8+dt(p);v-=g,!(v<f);){var y=v>>3;if(m+=(e[y]|e[y+1]<<8)>>(v&7)&(1<<g)-1,o[++r]=d.s[m],v-=_,v<f)break;y=v>>3,h+=(e[y]|e[y+1]<<8)>>(v&7)&(1<<_)-1,o[++r]=d.s[h],g=d.n[m],m=d.t[m],_=d.n[h],h=d.t[h]}++r>255&&st(0)}else{for(r=a-127;n<r;n+=2){var b=e[++t];o[n]=b>>4,o[n+1]=b&15}++t}var x=0;for(n=0;n<r;++n){var S=o[n];S>11&&st(0),x+=S&&1<<S-1}var C=dt(x)+1,ee=1<<C,w=ee-x;for(w&w-1&&st(0),o[r++]=dt(w)+1,n=0;n<r;++n){var S=o[n];++s[o[n]=S&&C+1-S]}var te=new $e(ee<<1),T=te.subarray(0,ee),ne=te.subarray(ee);for(c[C]=0,n=C;n>0;--n){var E=c[n];it(ne,n,E,c[n-1]=E+s[n]*(1<<C-n))}for(c[0]!=ee&&st(0),n=0;n<r;++n){var D=o[n];if(D){var O=c[D];it(T,n,O,c[D]=O+(1<<C-D))}}return[t,{n:ne,b:C,s:T}]},mt=ft(new $e([81,16,99,140,49,198,24,99,12,33,196,24,99,102,102,134,70,146,4]),0,6)[1],ht=ft(new $e([33,20,196,24,99,140,33,132,16,66,8,33,132,16,66,8,33,68,68,68,68,68,68,68,68,36,9]),0,6)[1],gt=ft(new $e([32,132,16,66,102,70,68,68,68,68,36,73,2]),0,5)[1],_t=function(e,t){for(var n=e.length,r=new nt(n),i=0;i<n;++i)r[i]=t,t+=1<<e[i];return r},vt=new $e(new nt([0,0,0,0,16843009,50528770,134678020,202050057,269422093]).buffer,0,36),yt=_t(vt,0),bt=new $e(new nt([0,0,0,0,0,0,0,0,16843009,50528770,117769220,185207048,252579084,16]).buffer,0,53),xt=_t(bt,3),St=function(e,t,n){var r=e.length,i=t.length,a=e[r-1],o=(1<<n.b)-1,s=-n.b;a||st(0);for(var c=0,l=n.b,u=(r<<3)-8+dt(a)-l,d=-1;u>s&&d<i;){var f=u>>3,p=(e[f]|e[f+1]<<8|e[f+2]<<16)>>(u&7);c=(c<<l|p)&o,t[++d]=n.s[c],u-=l=n.n[c]}(u!=s||d+1!=i)&&st(0)},Ct=function(e,t,n){var r=6,i=t.length+3>>2,a=i<<1,o=i+a;St(e.subarray(r,r+=e[0]|e[1]<<8),t.subarray(0,i),n),St(e.subarray(r,r+=e[2]|e[3]<<8),t.subarray(i,a),n),St(e.subarray(r,r+=e[4]|e[5]<<8),t.subarray(a,o),n),St(e.subarray(r),t.subarray(o),n)},wt=function(e,t,n){var r,i=t.b,a=e[i],o=a>>1&3;t.l=a&1;var s=a>>3|e[i+1]<<5|e[i+2]<<13,c=(i+=3)+s;if(o==1)return i>=e.length?void 0:(t.b=i+1,n?(it(n,e[i],t.y,t.y+=s),n):it(new $e(s),e[i]));if(!(c>e.length)){if(o==0)return t.b=c,n?(n.set(e.subarray(i,c),t.y),t.y+=s,n):rt(e,i,c);if(o==2){var l=e[i],u=l&3,d=l>>2&3,f=l>>4,p=0,m=0;u<2?d&1?f|=e[++i]<<4|(d&2&&e[++i]<<12):f=l>>3:(m=d,d<2?(f|=(e[++i]&63)<<4,p=e[i]>>6|e[++i]<<2):d==2?(f|=e[++i]<<4|(e[++i]&3)<<12,p=e[i]>>2|e[++i]<<6):(f|=e[++i]<<4|(e[++i]&63)<<12,p=e[i]>>6|e[++i]<<2|e[++i]<<10)),++i;var h=n?n.subarray(t.y,t.y+t.m):new $e(t.m),g=h.length-f;if(u==0)h.set(e.subarray(i,i+=f),g);else if(u==1)it(h,e[i++],g);else{var _=t.h;if(u==2){var v=pt(e,i);p+=i-(i=v[0]),t.h=_=v[1]}else _||st(0);(m?Ct:St)(e.subarray(i,i+=p),h.subarray(g),_)}var y=e[i++];if(y){y==255?y=(e[i++]|e[i++]<<8)+32512:y>127&&(y=y-128<<8|e[i++]);var b=e[i++];b&3&&st(0);for(var x=[ht,gt,mt],S=2;S>-1;--S){var C=b>>(S<<1)+2&3;if(C==1){var ee=new $e([0,0,e[i++]]);x[S]={s:ee.subarray(2,3),n:ee.subarray(0,1),t:new et(ee.buffer,0,1),b:0}}else C==2?(r=ft(e,i,9-(S&1)),i=r[0],x[S]=r[1]):C==3&&(t.t||st(0),x[S]=t.t[S])}var w=t.t=x,te=w[0],T=w[1],ne=w[2],E=e[c-1];E||st(0);var D=(c<<3)-8+dt(E)-ne.b,O=D>>3,k=0,A=(e[O]|e[O+1]<<8)>>(D&7)&(1<<ne.b)-1;O=(D-=T.b)>>3;var re=(e[O]|e[O+1]<<8)>>(D&7)&(1<<T.b)-1;O=(D-=te.b)>>3;var j=(e[O]|e[O+1]<<8)>>(D&7)&(1<<te.b)-1;for(++y;--y;){var ie=ne.s[A],ae=ne.n[A],oe=te.s[j],se=te.n[j],ce=T.s[re],le=T.n[re];O=(D-=ce)>>3;var M=1<<ce,ue=M+((e[O]|e[O+1]<<8|e[O+2]<<16|e[O+3]<<24)>>>(D&7)&M-1);O=(D-=bt[oe])>>3;var de=xt[oe]+((e[O]|e[O+1]<<8|e[O+2]<<16)>>(D&7)&(1<<bt[oe])-1);O=(D-=vt[ie])>>3;var fe=yt[ie]+((e[O]|e[O+1]<<8|e[O+2]<<16)>>(D&7)&(1<<vt[ie])-1);if(O=(D-=ae)>>3,A=ne.t[A]+((e[O]|e[O+1]<<8)>>(D&7)&(1<<ae)-1),O=(D-=se)>>3,j=te.t[j]+((e[O]|e[O+1]<<8)>>(D&7)&(1<<se)-1),O=(D-=le)>>3,re=T.t[re]+((e[O]|e[O+1]<<8)>>(D&7)&(1<<le)-1),ue>3)t.o[2]=t.o[1],t.o[1]=t.o[0],t.o[0]=ue-=3;else{var pe=ue-(fe!=0);pe?(ue=pe==3?t.o[0]-1:t.o[pe],pe>1&&(t.o[2]=t.o[1]),t.o[1]=t.o[0],t.o[0]=ue):ue=t.o[0]}for(var S=0;S<fe;++S)h[k+S]=h[g+S];k+=fe,g+=fe;var me=k-ue;if(me<0){var he=-me,ge=t.e+me;he>de&&(he=de);for(var S=0;S<he;++S)h[k+S]=t.w[ge+S];k+=he,de-=he,me=0}for(var S=0;S<de;++S)h[k+S]=h[me+S];k+=de}if(k!=g)for(;g<h.length;)h[k++]=h[g++];else k=h.length;n?t.y+=k:h=rt(h,0,k)}else if(n){if(t.y+=f,g)for(var S=0;S<f;++S)h[S]=h[g+S]}else g&&(h=rt(h,g));return t.b=c,h}st(2)}},Tt=function(e,t){if(e.length==1)return e[0];for(var n=new $e(t),r=0,i=0;r<e.length;++r){var a=e[r];n.set(a,i),i+=a.length}return n},Et=Ke,Dt=new Int8Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,62,90,63,64,65,66,-1,67,68,69,70,71,-1,72,73,52,53,54,55,56,57,58,59,60,61,74,75,76,77,78,79,80,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,81,-1,82,83,84,85,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,86,87,88,89,-1]),Ot='v7#a#AUM"?h=,aY}^JmBjm"ov(7(0D>2gEZ%aYqgyCz|gw)~?(;;!`;>~JX|ln5L!}^eibs8T[W,Av^,SkDT,sa("~!Tp;m+9LyrT_zOKBOKY<U)k+LAv_:j4&[wZ]iwXL<K1LTUul25{t3Cada8XP2kdFkq_>aQ``;m>dX6Cd$xWMXvqci`IezIBs.X:%]!TJ/<lM*?l0a`z;RC&`@^phj~Vxj,dzA+t0k+GFAmj,=jZwhLQNrtNZ,we>xayS9/UMeYxcirL:xdf*Z4qS~Fmu?SZB1&(;{eaNyP>g$Y^8S?iqE$q<KyA8MbHWOG(BV^8LWRAfc^p#JXAf:SYbI(`6Zsp?p[FedqeCn$7*6QwWu9~vm{vh]91#IXjQ[8^jKw`#7Uw&t,H,cu[<HNa,f*:xM=6e/wQ%DL8v}mIZ`ofv1gg>$US+5D$ocLr<#cNq#e^ZTT?i6lxedpq_IYTTU7GP^[&Y+tV=eob!k!./;ciOxo{<@`9%|^b,4wf}A!4)sr7nOd2Po=PWEXI^WS&YQv{QRoA+4rVp%`G5^={[}s"U0)#&i5~b*YIK#9]8GTrIFB5{"7)Ww(a}n1v]Z3B;06auu2I6$)by]i./V0TT,O4cN}g|^dco0^?F$R%%4=@AlEX$U=lR9|`t79.)Q.Jf>$ebN;jq83?PIGj%G$PaBG*{HZ/JB!!smd?K"wSmCf9adip*Cx7ZJXzX4>Yan*FdN|WQYp/j,YbNkR2d{/(S?yEpA{@>v&_=A(g8:eyQF8?5sHP_:gclkXa/zgtuMbq[f`)Ge,,ak{i=BS2*:x%kdHGiC!8Q0*f79c!SFrUAp|?M4%N8$D@#O]pJblIl53AX,wQ.KT#rMIi5#*2^xnmM*w<71&(;>mT?C!.<:S|G&t/(7V/C){.J?M9i9tV7!a6|e!x5*=+=ER1d_p0&#p`{:g:$sa[{C{j([M@X724S(GoCV^]#XaeYZLU$S1W|rP^tmm)94:gu9td}Ir}0Z7E8[cC4bsD;06Rt@#Oe8Emg=K1v6g86UY@74G7U@KQu@fz#BCLgxytKT}ew.{?cGRO`qOF5&+ZOTV7g;#{=j9muet>UAdmc&O|e72`PQH^9Nny]:?540>u+I;;$fpI;NsB8Mb|u#&w8]!AYBZ7x%l7:pvioclpH=h,jU$/yeSu=WA$`P#*#q!_T*K+C0>oMBMAGc%Vgf6Iz=50aR]*XlkPEO}Qn&dGlm:Z^D)4+aqGO+](M~8FNrOA;oe.j]vJ(jD43CRgo;sCH}zHi<$bt+bPp7U{<<e?[W92>)BEO1gdH4:Lj7yUEmOJ(r7ioD4AbE!_98QYX6`5lIleMUYeLn08ZT"?4Zj9d^0/jNw.{_7YpIUA;06p),psB=JgO|[~hg^i*h#@O]4H:N)8n"3~^z,6E0^|a+7_!|)9!=7`TjlZ8}yiYQ5)e^`[SF~AT|((6gwM,k4,3AAq"9J+&!J"niT}<J<++gceM@MTOKF9R(y%Ft^y0Ch~m`:>HU7[UTTFgHi)x6QFSn5cysmR5E>o5Hx/2kCvS!w614U8fFEBtdHUu`H,Bs5LHNMCY4;b*+LWNyXG1.EWNl53Ba7TDf]8GZqqJE!I6*kJw/^4]*%~5$&Hx;!OT^hn0"d4cz>ler<~42.3(IWz8x05hJ9eRB2S??hV82CfK7X2vh/6A`qI0uMUb5t"L%J;(1ErZ;Tk&4nk)*k:V;(xw&T(X@J5t&T9nqCGYBC$c4]*%>O^[cqIzmIwB?y~Kf`Zkn,Dq?dpY7V~:4p^>,)xUb{g1ahZn/=Py=jO1tb}H!EDV]vS~Qf8Z,XXOKF^(|3W?{K*4~O1WKFzLpUnBVOM2b<.Z;y=H4j|dhI)O9Sb`C<QIn@j6[W,gCApFi?"X[w#($zNGxd]A0wlm9%|$800rfOoA#D(fp`Ou<Krl(w1z3jPx!|Z1^"vc`1D5CJP{!d%"c1KT^hftYdvgNr/=Py>,BW)p]x^V<:Fg7:p?ZkjSj2rG>p/fnc6oA{c)JwVJ%2$J[cy0[.*Gtoc[.E*1u7t<SFFYlSTTu9E!qbN<M(1gKK6J{*mHF8LAACpSy5<Eg<2T4&+Q%&dP]&zfbnQ0oBI~h!NLg7:6w58~)i`tO(BrC5R#9>69%/Tua_b.(J^O_]E"5I$Bpr+jBt]OmHxP@,oE}4FLantK$Dp*+bQfw]PCg]6Mv`U0;@#D#&v,>uK1r]AC0sK3iC6JY_>yZff_zg2(z*/#m3&|)PdmZPwlSdv(uk6@8e==i(/]Tm@3n$b]j8%PFAXth~)EL5e.[XWV{ia7kJZEXctm9|n#IXF}zSdx(iL,!9T#m717og%Y4v2Rq$~"c(e>`2SgVS`^>6P5h[fe8N.V&7NrE^Z1H8<f+Fu&S:L=d_%It^eb@ri}g,[8ri4m<<VS53T<n^b89R}<Jaih57_<m3YqHV.M7yo6g9wU42L]J(36l,vpD{C}V1L23K#DZRf,bEa,B*VN]a==AZLWJ[mnTvpZM(lmX,3i!jtk~:ViNW<e$.+bV<)_%&ZLz>BCoafMZes[]Yglo&kipxyI#N|pU%vefw<%7oIywzA|!of93:O:*2*{&q,O/i?w=<0XsgAz.m_uTFtiD(6Q``tX8#NCgc%&vp|$kxmcXEb8&n*+vle[Nrm=69+&=+@fj1DzP,79[~qcIxfCw3UDnKlzT,N}gh+~;N#mmmW7Evw3)$1En5L]s6E]E;Eq<3GPM9lo[{bh6F?=9&;e{!;OD_ghI(Ovf7D;GfZE6jx;F%$RL=n<cqs,p^aPHNPudnbIilc`Vk>XqmPhBP2f}H%#xLA&,MU^9SHNm5Zr9}*7gaGbb}K#dC[g+cghWxiLZe#>Ppz4wA!#1&%/iC7&rcsF}ymsAd+F>X9Qb(blaK1vDV^_s[TV:E1v3O/RIG3<Pe@h!0Q90)=}<<Sh6DbI/RcTF57%k5b*X~vlYj:gL,B&P_D9o=M9?Sbo;UJJ&eT)2`W8mFW%*/Duqk~%7#$RkTwFS~RdMf/s69b_d]IrJ[<]Tar6$<w%Ahq<OFb_I+B>gl!"B&&28%x>O;4pN"NqMtanML*nP&>Xp<MY$hci2N;Hm[AhZP6nML[^59w]9T:#N|4IOr+5FCs3{p^q1ep?ewD*%L|6=>f_@/I5K,<%)=5:P{Q.f}Cy#uF%sx%0I~=@@6M5s~R<f^oJr;u8R|8#_e1k$B$HNvMHRd=g+q}bGD,S^?`3MGKKqFfMlJ}b*CcwRd=VBx&C!A:Loi~)yP)r9BqFgJoi9)cx[h5):,[h6X*C{i(vdEURG)Nv}VpFxt^K+Q@)FvL<*(Dv}VpFJl^KrRXl__+~^3TJ@))XD.z8}hX*G^}h*BROjv}.qa;VhRu)(v9YJGXlX)7Ec|A@.Y7r|ZD#:VpM`B_KAK/("6IDURr?<V`K!I.s"6lu41(_*U=VIs(vqFV!o?l6!rh`pF1Koi;):,h|H;^K7Joi^?7Y!r|TqF8NXlW)7E8kV)P.7kT)8x7kR)7E&<y_s,P2y_9):Vyh@)kwKf:_1)=VV1(v3GV!1?7Y#rN[pFFKoi]?+H!rD?pF.Joi&)z8g|m!^K@S@)**G^{hJ*yP|h3B|MeO!p6rb,(v1Enf"60D|vU8Q2i/_uL<?(Hvi|!kaXxGD1KCsI`h}4$DAX|5@@<VyRJjpRIb(r>eR1Fk@o=kk)lmd|jD32QT`K%HQ!_0g#!/Lv+Q`=ssR2+(qXMF=ga:!<&k0X7I^*AQkE8jCS&To#;4qxgSm:qaR2/(m5ux@Sq!=8%k%X.JF?^Hi#$/vvaU%/1Eo#]4.vdLgu"6SF"p:6cvi#_4iF2S.{/*$F&gj#{4yF@XSG4b#f*k]XaLPxTPRJu/~v~XVNJb*kDYfMnJG[j#E5fGMz,z$<x/Yw"Mgo2e($a?fBXQ#nV[e#L5AH*4:]SQ<hs?HvMF66EkjSg)+*jC]Ud5qI*(_uYa_g3x,kWYJOlvfD|!9fz/kwdb*/#^pn!")D^Locs<fzU1(u)<}Kz;vP0(0b+{fTrinA;El,k=;*:ACEy{m=)uJEU%E^[YUErPz(cjnf|^D<Q>iElJ)W(C@vU,+nM@A#zVB2&EsEZ<8(TB`DO!J$DyUrTy?5bHwRD+CE#SJM`ijV?;RH8;7w_:uzs`[!BpzU4S#io8Tz"cM);{~{9^y$c={<G$dbrrA_Ej~8?S^ZN*(Z9/~z"<4J7fYx@,A6hCefxrleYx{C0jCTbT99v)u9jg5wqJT`zo@A0o{Sb)UWT[MLM_XilC#T%%1yv]$]Aqb8QH6^`p3E~lajJK60imt;W#Ig"zdThxWNm+AkNqu<S=F@*mGR=eX[9=~mA9O*Y.1VFT=xM.r$Rmfh@Zi3~!2_XN>;Yswz^jpy{/OT&.^SM[vjCRexd!toS_^S|2oaJ8nx);DO^SBy|i*$+F*;<;dUFrh.!9;Gg3;?ZEDB/HR%vt,f4I/Hs$"t{BDQFRB?]HbxAfo,]QAi8p:hA)+8)y]QB?wYpIv_mY3PUMQx{B2j["Vc]QAi9zcM:izK/wVx*$lvVxtI_D]QAix*XxtIDm=`RfiRvhPGF:eMjP~B<5%MLww*?F:*9H,_M_fx156/uXgxR;R<j!yp2Ku%,%9Y*iTz!HBu,g]=f5g&eMND>wih]=*/!HtKnS<i%i2K&9IwPo4xr9IwUJ+9Sy>eJZR{sLoIE?tQ<B~AJm:jOry5O98f;hDC,z"`}$cZIxMxUn<[8^s#^S3$Z|~!?xY<@vY0;w|@W9]74LI0e,Mh0#IXC>vqpq/)8^r(~g$n:e<$rNzRz>[v!5=>anx}<eh7aOy8Br45e]25I`Nz~%I5g,J_t^>z`io*{=`}uOW<9#wqq5?GFTiYz>Zzj$n!LY1g5HWiM8jZUX9JewO?X/]js)F$sEt6j,iNtxmcI*uKprZe(wo,#{GV%0iC9c$jgrA_v;HsEGhR`A!I(G+HPQ26"U_!cbiVfT=W82T$H]86aiYnxM6y!,yM@_MR%xPu77P^d]B)+nbAW~pv$4oztq4;2z2EW8HXzOoy;${Y?6a=bty4.6NC~pbPR<TmTul?a?Cf<T}kQ$;lc=:#IW~GaC8wYNT?]WwD/[CvgOMs)V+Far^P28_o`uSI6yTqb;Tb66J}<+8exny^f,k^=zKhK$((e}BRlP9#3paFVE%f0yN$93.{wCirR!#XV7Q*$&Gsw]cr"9TVR;ul@b1gx5H9|`d!wKBJj;KwIq>uOy"(2^MmBEj^UVD^|`^_?ikj@Ma^Kie:w~Ya4wS`4Cr)Vm(+I+.J{<C;06NQ9%_c8Z"Uk{^6j,0rH_BlzV[uhsC;Ke(?Rer<V)}7dWe]bph%pQv8=Q):6,4w6pLfgi&B*[}(;lI5/L8@"Y?)g>p^a9@g<9Hee|<y(dAvKP*6`P)o3$lMM:Op7Udhy*U,bhY(6|qn#<$%yF:x)es%QlkQ@QRj(Sfj74a.a>u295wVMkn?{xS5%;Db@|RQQp|df%vn1VbZWcgY<w0aG#Cd#c970<{Ir<jfbIY,e%ky;}e=9ql{dJO^I+Y_I+S~Hq2of./&Z[aQJccI2rb:16H{%/}yW]u/`Skhz$vO,%A_;cdyC_shhq1`?lrd!qy0^sF}DGNx]!Zw0s:Z^/Lq=I]V9vfhbXHWu<1<Q[P]BiUVy!:9*s1eLk:;e]iFT1gV!`tiJ[Yap!xjRvf%QSN2^1PYm.L2WT#}r6@VGsW`T1Tg8l_8N>mXcz~61{9#9&a56x~o9jmr_8j&{:ky/e+#59O!yIg/hR#xBw{?>7ahVnR6lH=c6a`anNvEG#[+4)DDy48TX0|jSuvj,W)$MvGu`XtJS40Mf7z|VX*tI12%hs6C3B;Fr_{RB2k,2o$QhOJw9~NHKCMYKi9kOpuL>@s!lTFY$KJ1obbE6B2/o&O).<"v,mNIi&$geCI)]OG!E*]ie7@j8q3lGdZPO!R;dsGmSHc)]"#`Sd]9A/fM04u}GS<eBb;ef7bhrCI]3*HfW{Phyh>cLronTvq+zn8W|9)QxcLraxm8y)dD0&LFD27dDbk/#X*Q5cLruVAJUO0&CQ!#1Of~5Y0c%0G2;:fN2p71B.<$XD]hcS4i_9)Q^4w2A!pRB2p@rP#agcYb$f6IZbAkxP$,uNIzlMa}eZDdG0s4FNLO{WwD&Ytz{ECYSGRQ_:KO{W|+U27dxbMoH[$Ww/|FW"(Ct}46l,AWR8bGP~[E9UpF8$bgV7H&3+Yu,&!XS7S!X^.J48[Yg@KT7iDPFw%w3jxl[Kh&4:]!pQF~oHUvp)J(FPF6M@cbWfk7"1(y.J^<^7(cLB;7,1QqV2O0Dm}03rLB[n6FV6+3D9IWu0Z+,+U0yeG`{YdM}FP_Mmd6A*X[HdIR^LZYx82>NHuet%<An*:];*d%^m.ie1<$7%Hfb{"R(,uWLB`f[hP;KT<5f:B7kl=1R72*3x3eTO7PzA8h[rbNK{<AI)?:6H<]eH;]yr05^ex%DhsKlokn8X3)(2xIicX,qb&E@#77[I*SF^L2:d#O5;kSF^HPSh.#O74{k41jZ{KCHZ,&hw8:g!!HG6Vdf:+V+=jr99v3Kv{yHXjkPIX;+wd`;EBbxwm93W^(}K)rxo7+)|$yfiWBLP=O~S2!J`pIh!lXRn7zki7&Zq>OmH0v.3Wpf$2>0ueFc`@.:!rk]Ic7zWoAz}Jl?i%#pk@"T^a)J(rs@3Z9=h0jyLmI#XVjTvuygQLNsla)Qm?%wR6%Op6*g7e,WdlI=4m@6Qai@/2da8A$oygQE:Yu`Q$Y|:zufCSjX,#B?DsrL.!K$+aNZ:*KM^]fWeD)v+.g8,,Skn<r(Q:D3Qy0CU29O!Jz?8Qq,(r9*;:en?l>x2bs}0hNCI:]3,h2*n#SeZIGxLpr5nEQ662EQ|TW$,6W(wP;^e<$C}%n{c*20qrtGZ{|H8,2MCasFGIdm77Cy4kH7K&w]Smg.=l)B*n:k1K#j}iwJR:SI&q&a<A_F`59Xt>**&:@msG_SrQvW?^k<$vB1O&{@/^Kt,4PdJ`?Rw9zQq8dvVcp)rNY1)i}<6(*p^v.heX&D`=@AzGv6gjvpZZE/2Z1Oa$u=2S_7Sx]7]>mkK<m;2f,LK@f|Unu<N&Im(g2chsrS,KeW+ve6RNoS~v6~97h9wzl4%,Q`+Zl_8p6HZ|!?u~%W!/mCM9S=*?8Ss4ErwG%m)/j@fLXgH2XFfy>AEW=~WRIRbZv4{dh/AXY:%nv>df8Zf`P#;){)p!7O8%w^[^{7h[hd`BuxH3>v77[C<9x%o,rn$mbeJg%sy=<s=V<(oU1SD3$b8wSCn@ScElgZw*H=ev?%be#a,I+HV^{T=8),pm0RC:4M+VRT1"_LPJ[qF?=|.Vge+Pqdur8]/v;tPHF8HsPh.!.dh8Hk9v"n<Re:TB!i.1;UAy]OHmH?SQ*@W82O`i*(p)c:;mpB&6z%Zag`#ta~pV<5Qd@5,lL7r5!;%Vd$ni?a=Syn0@#?*U</S1T_]XymoI=:!5:B>*}"MPGWQ8s8dc_"ULhZPbYV<azN^9h(5;$JZ~!GvBy_C:dquf(..=p@S9x9z;p:qtUA_1^OgjoGnk`;jzOIT9*i[`Py;:ciry&6TUlf>ic|g$uNEP%NvlQ+lh9i6tJ$HS|}qLCf`}[b>h,b7SRsum<,9M@oPl!|cTgM1;=r6Q_Ufaze9y*#j*7D>b8OORsr6|^&x`jg9;"B&6^AZO=K68qTsRn85dTFw9gOZ[u;er0qPf`daVJ.r4@Iy0G:YU(;e(7m]byi;&wLtOE|9a@eA;=SF;i|)}x4:iu#!`PgwZ0dd1l_?01FL[D`g}`Y^@Hz>:e[!.l89koVu18Vt!C>|S)N(rTy&,,%p=[bl89xd:#mH3O[hc7,"42ye%qP:rgb_^n}qt.&[`$GL+UoU+yOpmP`:2Ih5ZD?XYPCtb3bl_83K_[KTO1Fy4OVkfvsq_.mmaP#ms0f,XQq].Jc7`)"|gB0,Vpi1nqn^6Q`:>@.5n99,frWZq[b~Z,i5oGxlz1_`Y91cl>X1r]EP3g/MH;SiwQ#5P;D}Na}eW1yH0_4}MWVF69A&h8M@ShV%i>e7T:B&kgO1qlyzX;>Y+wY9A&5:@)FoHg?>8*U8S:5B_4N,4W;XA>5M8G2*|oclQ.O51Ue`Dq<u!5+_]#Wh]OMJn"5:949:!9^DCPdF|"W7aib]<7FraDLYcT/kB2B.F*sE+f/$e]97Iw[87r^d57K54::EVP$zaKCJTeN/2Ig5lrC~2IjXU7OZC(Na1Pbg!=TU<2VrNe:d0$b.`2r;cT0F;Sr@A_x|8m"&@fF1pzeWyoeroVful.T%1aGBmLh^kp^io>OFp=]<@bO|D%CuV8*|D(W`%I]%r@b8JiExOZFsD_z;;f1im&ft2c<$X1BKZ_Z7M9j:g]vl4rc1my5.1%=2_dO%~{51f0==%pw7Z23SEsM|#v={2OF!A/w6d6}kj|8#%PM;O{|39w.iR;!y9eMz1H/Eti5R#*:.0^Qp~&6S{4;[Txk7M_@)an3$=A2ir[>vF~rm(1H&4:7Sj%syt%a/QP{8|A;VYhXSe3prpzI(elJme2:)9J[1Rv:RlPgxlfoa5)BL$vWj?KEma7mjj>R7(C9Gt}=MSj&MAhHFzX=||,oYD9y)(Ww)|a[9..U=$.#)8nACg,L%,FR0*g#/mh^f{eP8"AClVKtDf4peAva%,N;6%c_V?=E]PEWeY/RM3T+JS<.=ul[wZb,JgO4xtT?yD9WMa~Zx!0M%%D!I!!2eMnsv`fWC$[5l$NuDq4z|HNK]]heiwDZB2?mc3>sOFJ6NkjIm/f2]cr7:>Nbl;w^9O86X_i+Fw>yI..EEAiASB2@Dq%QU>KF#K9;@IYc6AhB;Sw3*jN_y_MmCe"(5^4)CNBmi|>}|qZu6NL<dHr)p2bMc*J?BgKyygI9WWdq"O&n}TagKWi6l8vL92Y._MV3x::LqvI6]v1?CQ%+&_[wcdY)0V${XNYOPxSxEF,@IxB>[BV/hdPP]rybpurZa$Su*h^rme(Mr1~3jlp/jy]oE}w;H+4AfRB{wM!nuj3VM~x`v7$ayNl{p66fxBb$2fRESoz?PNT#iIkL*$jnG=M5wKS*wgJ1.OFAu6.b2:inH74FNOb>Glw9zS0q0nvfM!pO[p,q5+_o|.K|`Im7TJ&s54N/r=)1f42AQ(d.E?X{VH~#mV3DGJYL5r}8EODF_59{JPxHeadBJ1q"8vV:cH8f8SDBeex<1V3yrT_cj}2kGM%K*$!AnL=W6;WP5VzFl(Z^57T+3b<#Xkz16A11%[5jf6L{5O[T_VH!l$MLU?+&GnxmG;SG`#+lPa<6u.G+Z/6yNS)MntS.W#K#S;;%ZqU}JtnjwvPWFSL&:^z?k;p^&8=~2Ts&}z}]r1&Q}BXk;Y_!7eYaCH:Dr[X3EFw3x$z1EXp>g2cv]5oAZ(S":H8y,n^>KOu:gqMOdX%W1D*!d3lYdvg5l0~2+KXWoW~J.;8y3E&"w~[g,GTJ&br1+$xf<+=?Ktz6m6Xr^vU?%qb;5n@Wr|bmUAG`+{8v6@VkmD[Ib@`HHUev&4OK_HP!=[ZVH)[gY4T+Z"o{{nd,[JUuBsQl%<TWHwx,GyZ,x[/bV[$exTw;;yc{cXhFY&w20%Z>Mh0La_c[z6ujzQ7$Iy/TuZXdY"N9Y7q6aDdH5N%4%:OoG0,s0=8_nSG8un+z5Z7zUrQmG1Y5ozoqT}hf018BbMFM?zckhx)H;gFq#1>Si;X)SQdy=4s:=3,H4O8K@jIf+WhEWK5lCZoT)w>,.LN_t#q@kt7[v5TQ5i;gy]5Zx6K5]I8fydPK?y!PxbD%Y;LJwU2vZ^a[${.H{(vBZ$f&IE3L@[pl{I}+*4oQ62QM|N;sZ+;oq[I3IV8qq;&DCPd9zq@Eq2rmP=MHC^_s*WWu&uBftwuB*i5!:F29YqR64CbfR,S]&/FD:HrblErTln;kblHlUKQ2M"`AMsUoS]_s4=dlsF3OUPI<|y8RXBPI;;flS!?zJ7xU2vMlmCC`yLi:FQw),|d<IWmw>T:,ZtzNey0+3DwO:vi6oCp.rt"$YG=>KO%(vo2K9!?wVtbJwCM5w@mozT`YJnScI:+k7LN$ds7Q{u"Wf%d|qJ@1:n>2L}#a=+ZEp1_<a6h^^[[]pBK.,023DlK/L4R6d0#0]Z>q0UN4+&7Z`2oR7Ub6Lpw:a?1|vh?i]2R1r5ex6CYp3DUc%P#b8^kFd>&[%;@!clyYWw&=sa%gts5S;A_8#{T_&!}<<!(D@O;5WY!lP$atmo$fGK9^u16ogop6$"w?X+1*D*w5hTn{`?%m^B$ePj4G,pU"HvE^y/I+0eQ96x`4eOxBh8v^p&2QwlU"vPSV@Xq]Hc*%`U9e@I%7@S.{6]{RZzYKw>kpZf9zg=7p#zm.5|Ps_TX71,D5RDljk&tbEtG:R>dVtOBbtpnGD`J@Hlf{>hO(FzY7W0d8_tZmZ/S0vC3w04[1g6.bS<U=KX3@v}1`[7^><Xn8mcIteM%g8%7^`Xp`ONHqp$GV7;cR?LT,1;pX+M|h_N$NSut6k4l7dO;bcd1VW6q6MsenY]nFw~rq!$&%w&U]R?tvVaCIv,JQ1D_H*!zbZ5&)`Sip5D*UTq$H5{TJR^L4R}kX,H;7,LrGwY/#]t$yKn$gz.q08dH(&VaShOXOy!u,pX+%Y0deJ*wb76WDrY4?k!{EbMtD+6MRmqU?M`a~X:kRuXXelsSyZZ9S+Zrdqk?wlpor/fS6q.IctRpilyor6~eF&olm:!Lm;dfF{c&;d]{p?Re"v+.G;+b2/ak{b}7(Qlu/6`+:=B_!oLN3/w:s{0^6U[O^|DZJ+P[D#OUH:5aw?xy[OhT(<2o9VJ[V:iV!>B_aciaw(E]OpCJBsn.2S|q"v?[Q:Qbs4a8r/Vh,[S$6k:M4:|>B?CE:7Y_l>W(6<"=JSh0P,Wh3]d5V(`(e;TONHRpI[be,6|2+fDKU`wG8$6w[f/O5;1vmjxl+NVoA3RzYm@Mz!!qHdiOS%P))~)H>|JR]Ldoy58/X,@d0FS~88.<rhPb~;P%m)#x%p,$B|4#^&$5QVHZ{=FdGq?Yw?.{`py5I;<OW8s^G=6SHf#y]<xVczp_]OcNfAMMX:2TSy*3R)gu36>/zv*>|^HDx`TJOCsazj?(we$q|O+F%>bTw(W0`,SR(?LKs&R&y#Hr/=0)md~BqJ69,D_R#+*#W2~yI5Qe*2;=T.JfE!wRV(*eAv:NtpTM4xB.vD1B5{Og=K)]y"Yxne8v>|{hPx,.dW]w?rQ=^km%8:xL)<^?mS5d_<HJ#0HMq5,Oi!8oR:S+R$$gf]w?;y2EO8>cMsl#1s{q*k!{BSAg1sb4Xy8j|C8MA:*#O]yL2$`PQ&`gHJ,bd[ulaF*,?Kv8}pIlc@dIVXo:j#/X<z^hMY:c7&nBTD=d9ef{j,z2.T(8tci16CJFkUv8]E4Y(Ddk?L9|c!rhcu<Mul>x[v%0mVf"BXjz0A]XlwbNxjaBZF):26Hf;7vW4:h7cgs7,f>V.:dQc2Nb=G1i_4T=T,ldws"DIv]4i0k_pZgC83;45NTP/!g/GktP&*Tfi|l025jY:+ywlca1n0!TefoSc9S=c*Ut)jz<:o?iwef6doEn8l~8*cvcb7vt#:faJI2o;{gZN!"Rcpe+01[#G]bp$)=4P161GB%rTK$i7d=j,YX;lv*AcC[CmQv0iR=nIK$0A%/OKP%0t0/&g(i9b7Jddp5wn~57ZdcET12o~G]]}B9X2V.qw%TY,>#,7%#QD216jLcDX3.Z$guVTTTqntED!gE~ShSnlPU2o%b8~UyICV{V`?[w+M7GRvE(mb,([;@KDq:e:jy]YZe9NjyTHCZehMC|HsVtY,bP<Q4DgJ5_@N/R1>M7U,n(xIi7d>3)iY9.55b=)`?x3~4b&5mANh~1B.u6{w}7T@3pt_cp.RDe*qTe>e1_qZ|!Fso/K^by0nIIh!>wYHWc1sbeJz%w_D[<0cs$/,^f`:<?{]4$M|y`W87.9|dp(vsq2>o?nO;lqcM5gqyghPF{qr#dDz4higf,dymo#wUzv@&h*;VhQKn1R{NZd=F6xuVd4ky6ejb5E2PYy$TbGr1%":qhZMc:>7(d<.![JXC(<rR5jJNl$>N1bCK5sQW6dFk({x$o~0ec[$m@K4V0&GISo*BkZZ/|#Hc*rccFbxX_P%dd>1o&g87$m@1]C~v_^;)8*)ivuS^K9{e29Fk9#ZR&JNx*Uz^`S08B<rnzCq3gi8,_HL^+HD?8`qI@4h6vcI>bSNp]&h_}@+NWJ$a:D)c{`:{[c7k?1*&Vvw%yG}?>K{jybIW(,|dyrs6`3$Xjk&WGd0m$<!Q.D4r@7`v[t|`x.Va>Rhb{N%Phs`(da`!9w@Yz$~}ca/Xn2Q?=Vh!S7Z}=@GIG:36G"cpzLq%YBY8O^ayy{&5:Mo[Y5.8d_rVV+dh_,ee%Hx*}^!I{NZmsi~Wh9g7%RecTFtX<YW~?}>p[gds&:gXZdQCPwO"oM|R|eJynQq^C2L(s2]>7f*;c%wDP5:1K"_Y=PLeNaAS,BsSqmsy``~d17Kr<#Zt{VpMLA`2Dn>T;$7_V&{ywv%*=?C_!z&ZwDBw3}*W[9.4/?_o&r@]}L,3&fy=vjE/`%r5:*K3|[V[z&OTE7U`zh.!RkpsoOn8wE8tgp1*n/E].z}Id=zdSqfs[a`L,=g%2?3kP2dWn|K<LE&jWp4}|E;a.cl_,|8us<g}3GgSj4b{aOWh)/m(w`w8Yd8NDd~T?0}XdV97gcy?=<QpJJg#MD"M5*e<X624z5:2MY4M{`x3wtCT+*KjQTV8K8/RJkNJOkx0:`K7|XnVY*A&a3dgcrSEQN>ox59K94O{)Y.Es]T0M^"j*Ie&5m?nA`:*E]:r23+XB*bEC@wl?5gAv+Rcc,$]&lo(YZEROZvY+TfDb,a~QS{t.o)wM8R>fl.uV&DyTA`@3my/ex%k+{TlSk5~4"=0"2DFN67bOd9"a2`m6<<a<nXz$2^Pt42=l@iEZR{Q2n0R$Py%v5T,#GrC;`Hq$oD&iPak&,(}wK1fNAhGHlPiR&)R;f5:sC//=)/59B/f7L]>c);iZjyKx;=e@n9!6r<{,Bfz>K$3+T77Sx|j5mcXEHs05|$w!PndISS/3&_M0Hj=|m]jyY:6d3xUg&Nn#3jRMsmTgHiDPAxDwdKkr#w80r!Jq7UU<1*;p}*=l)=jZ3FGS+R"7DI$AL,bh"`a+|s7eni!#2J>fc>[gw|u~Y+)lH`3L2F]CLi[G>la#Ws`{v"9#O[*Nt7^1^7q!C22cVfsSQ5T>2ZmZ6!*M~dZmw<WeZ7<n,EbY=<QYI05ZjMpcb7F38UxwswkMyHYnBGx+,tKbB8M6~YuU(6)S_LX{69]clMRobJfcsO]d/7la7.02#b+:/Yn%AekLnO5aSTVn2,d@D@z;QpF,sbLJrfhX8?Ka}zA*WogG|G8:,Nd&{+Ob0N?a+q5Ef6&VmcTfMP~/+ZB8yzsH1PBpAe6g(w_!|duSYfgmJPVP8:dl[GpwSzMegZVG5qB4gam>+m1UH,3&k&Yo*kP92xiM/SQu:7}LK9w;"ydNF:bD_J=Tp&T25:%PL|q>?MPouZhlh+j&:q>lC2*nJk@chxi7T#fu/Fbl.+6:FEfJ!4Pb8|Mbn~Q8y+7dXq.NeFO`5,S`sbXRY7FqV?/2yN14(X1,L;sZ=d5?v+08ai%z}V34s@A/tO&8Nf16NTBl(:iN5|iurFVIc5j~!x2b=|*`u[WHJw;|[xty7d&OYD/ZLa$!4r[Tk[WH;Xr48o.O;Y3MBp5q!22&0Q#R|2SonW0`N,$7Dhc_lr{pEj,)_wr]^xQuOo{,gCcjN1NbP9Pj.p<dH1jFFQOnG0*ZtuYOE3E9266|y<M}Yo~.Q1NYd*kZw_<XE4f7762,05GZW|k>Ah:2CUj2=1k:+yJyfJDb@1?|v]%oL,Fa6<{+tiNTk>t&G2(Zws7mn7Po(bs3rz=T:bcY+:yyse9iRzmjN1V8]I763E+<SI2Sw~(/>&~ihs<Se=ZT><Gk9cS[M#ut^#~H{f*l?fK;3Z`f=O*KI+9xr7mxrRkbuZmzt:H_e%CxV0jGJq#?`3Jxij3Hhm>!NbZVvTkv!d46N_+3U=0oP!nSOYLDPO${Iso[N(P1EzM5w<RhrOra(}@Sn*R2qzj^#MScG[16a^cg<vd4!<?&t[P%kLB55ESQ[B_V~%Ht7$@uPxMf4as*AqB&B>B_*;Hn$r^mozEY$+*53J{/#B!tJRq):$^]Z[WC?H1gc2jtoea2H8m0qbsZf3L9wBUbrtqS6(C<tJSuD!ATiCFiBm)EK)C<TF1cfD{48gH2syA/p)h}0`Ic/D6?tOB6=*$Sdz$QxbpyK8KWl&E/=F@TyHdoK@&2AU}Wgr~+L7>/[R2lPJph^vnTxLTOLE~y_<*5]^mG7cO0qLrOLiyu&QzBK}[Zwu#n|dE:z@3+<@xY0ckjl=4Y=xDzcj5E###>p[3i0NfbLmmwwSvwFzaY2%mv"oBlvx~Y023@B:pxOO2/x`n7x$}/l5{53h{r{4_5aQMrx74S@l~c6!_NElSUoz7859@byYy4AlwuEq6@BJIlbl640J?5+!KMw+{w2uW0[5??aD,q7u8S~7AeG*I0`dkNtl<Y^cP5L%!Rhl$_r4qOQ3t&#ttz}UO&F`2[WKjGeOgbYOc[IU4tITj@pN.z#PFkabr67wCzjda976gM@dD:4U*wGklNBbsSkeOy{SN%9x_yFzaoguOC%c}R$FM].i.0sqJ{wMY`n/V`8g8R)zsyxRHz<H=c`KxY#7{%o%ozB/W3L!_K?y#7IY6o=1z?DzpJ1n%Nb&Vam5{59ERat7*YycZzS?_MMbA2)Ge[gOKm`2WY(N9OOfcR@`W89=Yv|TTgD6?X:ZX]rC1Kuc8=OXP_EhH%TTA`/s6+To}keYaCh@0NfC[cn4}Ll82/DGx;"y&OvY;E$+F2Iddz7wVhHPX[|n2.dUc[R3$5qWD8@#Hzr@BG6=zl;*b=@<7zN]/}vl2q0O.fk2(2_geVE(G9kiD#f7I>PZ*NV{OfotZmy<Q)^<Ga~4uxA;?8!oJwFHLN2.ozCbf2nS"8*oa?ZwZ+hSB6UHshG_F?/xzT|%|gxGe&8:d[^[<"0c4DtUGU;S$GlS2uqZpOW+/M[0OkabhxTYHD4tqLmCTB/gL9r|b%U2dQ1o/rP[B8Wc9z%29=>Cwjul.]UwA{c:<ZYOKm_ga7F,2dFdhYWdNh`[(iM}W.S+]{#v7og7:cyq!9}#*{fh_l/s*K$esm$>jTCdOpEc&:xcH3Y0:erN+ZUX`>54^cr/)b>csxj@jTFos&,=[+^qd5Po{Mi*3mEomcMwwz]CUz<MEZ9Xm5$j9Y3inHa%H|=HUJuZ%?zQlyN3|5xLdcn4>/ko]o)XoJM.S`]oyLq~2QF31auORz_7.rSz^Oh1P35:Bzz0Ap%SV:s;S+K@90;>x@13ZC?HfQY[}59znd7ST`fGVq{.FF|XjhF*:.96oNb7@h,Hw=(o|.+VK|i>qr>^i%s[[3yrS_(&`{#=(o|.u%Fpf9}L"I]zf8x<09Ld&Vy)"bAV^z}5Eo1ao/52W#4D0wTD]/`2{#854O`dnzu$4Td1H0~n&H(kETV?Lv/d<u)M.e|Op.iftwI@zy=eG5U,r659X5GS9xhd[z)+#Wl3Y1l&2zp02.s3]&@+S;.5ej6tQdv.@nR%8rQV>ZmZS.nMLk.xO>j^puU_u%Y0%ZEK}MY34MK{N?iMp!@G{%n^Sn1+}#"X/xtd<Z7p5IVX+GE3yz$R%!p:|][?cl0!KeSW0>liP8ISUch,FN<IcHp@Rhn9zSG`E|uG>?/2_W"qUXdORg,r5.}UD]u%Ck##T&vbn|gYEKWJtD@mb;t08o|cuMJUWfO?C:1``,e3321IEy{E@7@5}MBM%Pv0q0iSKwl5/YCzd&&DH6Y@Vc$OQD4dlxuGZwY0uMWD`chX:Jbky`+q$dQ0h5KexE74@coO1@vbAGNHLatzgcNzW0>5^La0EwYM#4&EYHJwO6+!xV_c0c@M,5u&I_JY0v67/OMa7age+mBN#Og{hX(e4f;1GSoOmM"kfk4o#i]VUqVnnf"3}?kN$i0z8,7;4M:;,mp7B<kE@DR7U>ZgcDZQ~M6L>5f58w0Qao|2ps?!5/un}%O_l&oGp[DBSJac9tvSmrSZUXLH<T~L/rc7SH~E>15b`dhz*k9x=cxr}>9;M)eO#!}CB6o$ep^O4?U2MT?}02Nb~kJ;=[.8Pb.Etqk&pa!ve>B{gm]m:5dO?_P5WQ6Y8EV=E84CxIJgv5~g5uDN9c@<t`wLTLz+b)n5{S:;]&WZLd>V?_jXDC^V^QXcAe;d*;l5,u0He1!CdEZ`4I~jlL[/2*zP6qI38`a,^mJj0qPaf9/;cgCBZ!+uKEAzTaM=~Hkf~[IEAz%w=HH|*LphW>Tu;HG%{B+V]8eU^H`N.HzT.Hd1rP591P59|eW>G?Ya}%D`59@CNu!"a?Rc]Ee&X04UQVBc/[f]qc0Nm8lq:N*Ka3vb)3<^~^AbcH}Oz/!3.17Z?:aOeDwV_kcS[cd{YHpO48zHVg(Y|ar)=>.5hh&mrZL0,R}X!]S5`7HlB,5:F;=S+RtAFyL,+a~XR!Tax;$n%Q3~FgGB52XW9cWm42vBWjTv;v<$,V+mJC^0gr(;7;oz{IHmXqikxm@&cb"y~o"y.rcVM$"aD{/qUrsxQ*R5XVNCs+kEPO;=1)m9VU9H=ZVj#tSCkK]{=IFj^R%2D5HT45;!<,ciOE&Q%mGyk]x;/N./)F=hv*]O;jtJp=5)vNX]zaEm:wEYP|WTz1iRL}gYU}.,ARB2m/k05Mu0WL%ipEjY};d0eldI&?Mfb!8Lz=:i9dh.ogK*=3!|dx6%$iPuLL`?"S_7*$*x/I/L$Bm#Pj;yIvK]f7ctY0]qMbw?F2Eb,Y^2fkZu]3d.Mv^nZu|kkI}&SFFyD>3fY&7hd_FWGqiYe;K!:IR<f5n">CnhoIsX)Wl=rP5tD!}wB)AW,DTuHin=^qSK}A%@GW<"h,<"6kwtT1>97SJ|T;TtEAahLT79LJ6Bf7^H?/NWa>gm^^rR,^18_z#,.]<Lm<IHKS=<"O/dvk9V$j]33!c"!B/18Sj#AIDb#jdkc!Dbw?/^s8@rv_/=OK4w>)n]Sn0$l3bS8{Xq~BIP2<sxD/l5bCt$ODo&$.{b^de|H3wPs&[jH@fN&&:a"}iSJN@Zo%<<^5mm(h80OxPy3(SIK)VMXX(1D![L]ncjS0]1f,J_9dT@[vJa6%0hqk@g5=,Uriu`cK`m5u9u.R<#|&j(Bq*e0R3y+Mwp7i7lwUe`hwH:Gsq!m%Zr$Sc!]gvxU!<l5pMti%BCs)*c6ZqosL(GM==IU;U^4<j52a3,FAfL*.1kZh|(HFl5o6`iWyYqg>Yg2O6jcIrYa+,/~!!L]#q*8Vce:5Za~F=!.V!c1t1}KaHJOruJ/LpE_e0I3$fismASkxY,9T7!byynipg[=3P}|%;QB{;umRcGV,eburXA;XlPxP|!f]qO+gm7%u"`*y7U!s%YOE^/tQ,I?=jby%Ox"Bx6|vILRx6cQ/rPJ%C+Av1aA}eY^:anL;MX!?#i>B.^4Qq~7Ry2_8Y!MSGB&L2*:RD;%w{:w>oG%d0Va>oHJ%?`w+z&HpX1D7KTK%ahxjqX2D}[WTEqRM8rrSQr&7C&l5sHU9Rn[^@2(WoH_SIYQYqGwOquAS}kQAoIBC*hE)svHHY2Hzn=.B|LV7rNm<K:~trCYzJR)ykX#*/FzXIA%I.+|jgAg$UIZtc`3^;&W5R#zO!=g4w%NxYgOSKH?U)SV2tTC|~RN5Qomseyl?i$iDRoGO1IA?G_Wm>XF^sl(rfZ[HNdT:oiU$k&#>^zRi`k;9lRFJ(T3Wgv&]=/y;jby>_3CC<:k*u!*F`F<k54N@nm,qRmdv^6c&}[<9jDG},i0H7z{s{ZiU5Ke0[ZB9Jt4MLMx[?~//(qvLRGhgp;d6Spw48o^"xEj%?"0>!!~P}(O_#WC`3(JFQ=#&NkA{MpIEiUQF!0D(NneuaC2zLx<$u},?iV,|b7`eSN9??(Si21.ZZT<[~s{{HIB{Ba,/]dF@gnqns?05Sj#1e:$9N{ng>sean/eA9GxFQQj0rk"96^&I4(H(|/U,Xp,ZDF6oc.z)g@x}Fo`g_`<W?l(r](P=[5>0nK0S|3s;T*(3>XKa[T*fNW)KBK`R4AG`{dReJx`>b>UK>Ft!tB@DgK:;}q$:^Pzjc?fc}one"u8w1F#q18Ka+K5$Z@"!^Wf%I0Lu&<YdPpshP)VRMe%tcIJ8c3[~/zryd!^G&c#5a7Aq)qT,+jzLs}q/=04CXk/n2hC"WP$eg6X;Qy~!b#`[YtK7(s/5@c,bd.bbh|?dM:lV~f"SgMu2jove"SHoo`?%*2HMQTU;kbW8v|SJPcY!lVaiJq=LJ4Iss`M1gP0Tn@3muAM%F&.fVi:#N}!cnkTP%h2dl$vKH(WrQEqbMqYD~34rtr_p<K",J}7{SWnj=UxUz92G=2#+Rs3?:k:#)r~qt390lDlDJ5MZOmur[uIm(5u*2^Z4PA*NOcTRv&gokv3T`(yCtqUH[r`M*+$uB~38X)9bF$j<+gQsGc6kr(%YF8+{f}xn4`X:"d{ojwpN`;`wWr;]F^TKow{&E}.wAZ}vvu.xbn%}*c@bQyYF(7:%VWO`_=v4@#!}Zp._`F0?lR@A^5Gd7N5Fi8VAp~#Jv6E;wB78#eVbGdPHV1#}9>k$j{NRXKMu?serA{`]zX[:y78(g^^[0:}n[2I@b=isL&0$tY$/|tQ~<;E=aC*]yN2%@S"}MwZ81((<3M80R~G.Er=pegkS/@OZeXOh4Wy(54e,c(|>W9saK(`>Ju4QNNOPAXAuT8?jREH//CM0MJvx5FTTfkl|GhJfFL&;@CMZmcPG*r@:?7!IM[;amvlQy9/N//Qe<)~G@m=V|75H>O^(dIB374q>//vYKbXh6/Y+$]X7`BSW^T|_7;z;vYKbg214e1x2<cQD_&A@wE.rJeHIsTX}2r{0w)_[0S)UPL[Kd$2)xau5RGpUASyBvjX*0:w/9+@j9$Ogh$<`ZmGV5xb<y_/e,]8GQ$N|cwqI<VZX/r7R9hK@9R@CVCKk[s.?+iKK4e"Lx|5aNM<&VO0/VV61$=$s|txG[p2GBdl7p$v;@)*w,=1HKx:.,v;v{0,Qk+m17s^0;#nRYohET{%K|05qXQTmho3z!),jore&8=C>`13pu4[,U~z]R>5"fjy++}&A<G"ukPFfE3_)w)HHqQL:o9)(o>8*5=lYXVQLM)tH_!94Zlg`zZ@$_RGnU(8gYQJ5Ij}AMMC&{)s(4)he@(|M,{5Jpp=1r^II^v#CHumuAk`QzgkWwffeP{>MA]W?&ZLD|a2wGljkf$=,MGLgoSCm0uIf8)z2Z!G)6cFgz|/6F]Qm!Z&g}n6*~m;F0N"ETwObKfX{$1bK"ow^o|YpzA+QKz]y;dhjYE#WrY<H%c;fwG{O.DK8;W@JzpWoXh>pC1F()]yQfSMNnf}O`MyBh~wfLk|/M^X%e]O{RV=W.{)OBY44aPlz8Ac8g*xo9MEq!$6dB9(Z*$g*9}V$mGxD~vx=~w>hSI7Z<.~68"sGAtQ~!ooUY7.ARIn;%=y,RLf,KXR:e/#mZVx><z<1$=xQ~le:vmaPJi8N4I>Ios[pxywXD`d!hd3kz<0@z>jDv20$Zn?[ZKl0%E@!ly`pC)#%h/Y{%b*lcc<)xwK,i;T6NL&V7:Ko(Mwd4{zS5;%[Z:(+x,>?|Id0$a}:#7H@oh^`FO;VSPOWRPqy.Dx[`fk2^+q$Kk~EgYy|Z*_1EzI)R)N?E@t|gE`]DN.T>QcWc4^PYQ?9u=Mj(!8VxW:%NXOoG#fMz=q^+NA<n<Ob>M8Cy5(m7Uf1$#q^[:IL/zR)qt#U[L$f~uRbx{.]P;F~0BoZ|Gm}QZkzaUw%]W8``NITpahG.qvV%bW#E73Sw`I;lz%Eedd^/9j)0O(q?@/&2Pe{%QkgMNWNUg8{L1C>X,&ax]/!*x*_Pd,os&^#CZ880`{%6%MNbY.iVhm6wB8>cd?P+a+(QMVHNxzk3B+ycFu)tjVcuEHO<0U}{aa4*W]g=mlC`[@DfL4@7e6J9C4IU=`>RLSRA&q&~=jnnbDem$6S_O*qA1l_yU!$e4Dn1WIB{m1!T1#7eY<PVcysh`=eIfZav?vY#7udgT{[/L3~"]McFR@{F;lfnNxejI&5.;7Re@K1;FSf(+A7DL]?OnUxpfyq<Kj|(p%7tWko`&?F`ip(q{)~*]`6o]p(WBxb_>_PS*1w/bl}>md%:>a<g;Vsdnx/Y1Cf%|kW)3&#mNu0(URc&6o&}hJak#(M`%fUn/(wYnT0s>d}A<A#H|aYy]Hay^X(7GDR:%tsL>0;lk=7m]X(n35+DRSZf&v&^oiAkd@U;=cMthw3o9F+$X#|O`UTZ#HbA;X(9_~,>~{Q1HJRkph#W06x%[MK~ObHmIS0Y5*#%O9"P,p?5hK>7iX_g$Gk^4HbiS@$rH@f|u8YOWow8A%+M6eee%)7rd2jXOV8TUz#)ZGb#i3WOc{#9aC5Zj?uWE[Im[Y8omb)7Z!w_"*#M/[k;NeR";,TJneX2GDeq#d!|`(zy(2d4nvh]ZCv+X68X7cA4B!FTSE8B6F,i<|/!VMR*WA[K].%Q_D+9?gEvB/4;T,_{BGs}Uo1"8qee`^s,%<avBiTBlImQOXEtk]yve]S9uwUziM;UW5mwnVc~j^dM61v?I6W&K^2p={4Z*1A_MN$%b8NXPFAH2QkNM5v?D&1"15d&:zegD~(zP+JL9iw/,S>t)HB[A1J@RYX/|H#5,WR~.b{6dv0fE>!MC|4I^auZ7OoXVcevPmSd8Q{RgP9pLM._]MR};=51??F+ecB>tz@,O$ST$c`<69x.9|%|[e5_PpY!I&SBT]aA!KP[Zxp"a3<q]P#4?P!u#K0]Rc8a0(W}WE,&nq2rqqjpjVvU8Y:AMVN.,%LK!/`KH%CM>8!3i$XKeq7Hyvl3f"X%Mz|a*3OR$a9l8UOk;F~L"ymZe1LHNCnE0L5lqs^=^#DeJ*h0F;XoPOTdZyt$}(iqTDnys)o#sPeVfWrsdv4#~;M^!Z;"bVe)m!MN+HLlx=MSc./u7BXMRdN,Uz"T/y]wU;P3D$8Xj`tYr[ciyW;nJta[:cCgh.[{DA1RXB<zb@8}=`bjvJRT6eQmO2On7*h&abfodC8=>/xEmi.?4fZz(DX4sC#&l=sh]ELmJxNXjvpky+=k_WSDA"5BFRK66<]BMI53R)2@5@.>g9ueTajqXU1u6}KQbYrtsqWV3bQ@i;*IJn<2n0#jB){&iPR|1H<LDIYlOd<HFpM)0(46r7/_6ph[,9?Cmc@+UEdxx)_Vp*[,NUPq,5a!/%2RGO[a@}E?Dj0<fe$H?rPutXpd:0v&,>;8oKqawncz{9u"mH,ZHO+Uui~b5>Y,lh2BX0{kVcAABU<UJsX!vDhw:/`($(A3X|O&<{%y$^S?j6|T8i$caqhwunpWhX^CS6j}D{Zx;3D@`Pw:n6w&|iR,l9O;4KeRnv^%d#}Z6Us=D8]Qf:dJ.#TwQM6/+k~`IKrhiBEfghxcxjF!~~5A4!IXh[/J)C2"Dal_hFEg3piv.6qK7BR*uBm6D=>F1m4L)=]id[9")|Z.HMrooz?EwvORzPS"Xu>[/6P!Fxx0WiY&T?0vp|7%$/%4f4lP.$/STjVBWEQN,%R$sM"%W9}:EHn2$KG7Q(1>E,2y"xAhFQz5Z8C;q_3yKuaqSSUzq`J&Yu:JVVtV:W4z}>U!V)w#[VRIz;3RTMg%v(E,(n]dF(Gal`Q{{lz@{$wMOy.|VRybW_8YM$`LfL2RP(cWt#rdDU_v9qq@}|;XqX{:&/^U4aSa:9O,%X9Scp}4WnvOQj([=_6=,}1b{`Of+S,P2dUNZGAg`/xqkSw3^pO2"%JD"n#RH"ivg28{2_LImGu1/;=qr^WXN?zm~:%*q"zV]1P.fMd,Bc[x=XvS/Vi{4nEFumBUgPg~wz24LAv?,p>1M0(K@ITQpMZ{G$fKCp6y8Wq_Xh7K4P8cPg?qBWAE#&}F8O$E^_AuY[+KVTal/0u.yh<:sVi)>Riea0~h8p18bh*xNe1Pw5sJ~Wv{*gLG6Qr:FEPD3JKJH[@nV<Xb`k?c$^9l:=aPOak8pKlwS3n,0:;@MaFQ=8ZcI=b>K@*"%|qPuodIU2EhGB>Y$pEP@8ZVH|>jg+awV+P@~3XU3p3(8Io!80pxyhn*&P(HLMpbfTnX~F<BMc"941K7Jm)N)@6dXC[ch*<u]ME<7VrztK58X@>hN5Gmy8*7,|)98wY;oH7X[=DAT(BC%tN0IBa:)mhwuqj55j^jl&4UUH:[!V.>N80j&fEWC8&(Sg4u~sPB1~I5pX(fBu%QI|"T6QL4_iJ)nTGA!KE%O>Fu%<03(5M>v)O2Kfpb6sPxFqi]Z~+!ma7IunnvNB_K0]|vM1?bYkMNYy[I!=NB_64k/Z}_4+@$>#::|}_zl:u|2)b[}VSc.;o&S6G#=)X4)pHuvOR1Ns%50O@ik*m5{]nW!8&Yxw|j`Wb<.w]G_8sT1nhU`x;/g9f/4A9r2>af($+k9)Lc#uPl33w_g?]C"hs!Sz7yB^noZ|;,[b5Oj;ETqb`Ba##|>?S|6knFHf+_z`H?4MuW01*DPo3KKJwQ*?+n51<b=!.Th}foi`~D4PDnyF%zzffA<(6Y5o]hrx#==%GJ}O@`<R={P*C.1t!fDImVv0HG67=_IE~4bLrt]l*MgC]335>/;"Bh30ezLHm`TO8k5]c9n.)x/+M8lt0xb`&AU:FdKkh8R/byMlX{dY9$@b53R](X!L:;C%~aWeg@tdLiDkMCB*~xF:JtfE"7YceJIhLamB;m03}XAi$2iPq;{=olK{7!(sycPqu}5W15!2)0Q/PLBjzCRpRO&i1*#^P>|;9"dns&@M^qi97>WWfO*C]i9~(O_Tt9z#bze+dPyVYOOA%Y&@>wOm`kF}4)>OhSJ/EW,G~H0.K*dd$@5pn5LlO$U#m,/(].O<J(c@Bp1LRy4m"1,m[$Bm8AyZUOTT&99Ws4(zx.M[#g*|X&HMCDEYp5_4Ie3}.="O7"iA#ef(rEP,FrvpRe4P%ie<Yiu#c}dlbMW{eEk>cj#V|U2C=)a$lo:t}&p:DM=^kSM1rifN~#x~.!+:tklz#2IO9JnR|j[Hmb2JP~JYC`EI7?FELhlp2nwu="GbaL}8I?0(t}B}q8krqagT>br|Z&Ovlv&xV`m&es}:^?Few$hR$ausI?`MR%mg`ZaX$u&9/Hj>+5S>K:^yI[ajJzv+p)wXZP<`j7EYnam(2D;G_!SG*=@%,5Nst?SxuGdEF.}%i)}U&=LB+0C]uvAsEY7EyM}$MgFE=&SzsCzDR4Z~GKuxOd}Ki?&Y~=r7BE8z)0#=CKQ#%az%h(GHyLiENy0I!`RQjK%g+mgVK7HBlQ$9queWFp)jtfUU=.])>sOxK_5W.#qpNki$$R1LN0k9^Mc3ot0cXu[3[hO3viW7;;xzUDcY:sBrXK0a.A<*d4>@KwjtPicyIQyrtfq:cV)`BF}ek5vp!1%~Lz<$dHc@>,EsN(gi<,Fa)(?JP2IdHZL:HA)zC>tv6:l/2lr?|pvi*hUyxCzuHeg~xI8^V;@h?!0hrS,0hd3>>`+(!lBO1k2hUNlK+ey=<wa{c,x*#3/$?kP,^(pMB/%<DNr9?7y+^>Yp!m30<~]E@s*@*x.?^0v[cCk*lof|x$meiao|ztw55{3@paRqy.D*`SMysf5gFcV~`SI~c]mpp/iDm$K`%yD2RC`::8MUOz"Vlv1K835<.*JgwNC_E$,B#*OY]l(*xFg2>/^.`8~}v7{](LG1tWC}3h2%;<2!b#sLNozqRBmCZN^Bcpk."5A+=oH;=sEIOe?/V`eTv^b,EhuwWD6!!r,1hNGG7GU&Z!/o!mD|,kMZkP>0uQZ(,y7.IdR_iRi^I[7AMs5Vv#$9{Ur0C>VTIMl<rrx+)>sC.)eo>H%5)]cj&U1NcK*`IX`R2??Z+fU]=8R#a$$A`@iSvx#)*Y:9G0C_N1K]`}C#7T,5:ou6y(S{xEGH0g&wT9IBl<SOKTp2yj7:wSj00JOcl>U8bYZMB<#yeSltq6e5]:anw>p}t8cvJlhT=zuu|zD$JSat8:dXpLVG_x;%@(+Ll!?]f0SPigjetr~#d2I&:*6G}f[)U;i8.`#TQd]ez"^9?b1as)r9}uNg?Q>_sGDyHw76<Zj3zn!dUS6DU}_|!@A9/~v?kq}[O::D3d;:ji{PNjSPE.oa_>pw&873a@sINq/ETv1t!h,U[xLjaba#R"c{T!M}`Nes02Wf}8tCLNd1+"sAQQ7a}p<[Fj4#=$)RF!;z{>eP+KJrm+?8&=WX23N?i$lXVtX/Z?OqH@a6gYQGE{%*"!~]2WF!l|!HI&LcS(m8P{34<[>)+^8k)q"e<g+^q{!G%"9a"8$"o(Ux~mB8.^MNq{dFDZ*RXp/"ogw"$TmCi[R76%F#_A$U*`/NWp/mo3DnHm6,2RsS$U609ii;rb;VZ48z3$|e=/S<+2m4L=3e#F8]J+%I5`tzj3OJLGJ1pVWBctjB)>Ws`7FdvXZ8LgE#m1@z*>+c9(9Z/K<i51{,&lRS<NzVdCK="0`voy;h<fjo^=Htot]jTMxNffLoz@E(W~(VCqG]#H}Nt<S[MR`>4O4+1GfjgIxdGiR+EXvC!+CvflzoQh:m1@?nPP0`r5`:V~/?rJFdh}GX{Wl5)4S.z.F~sB4;vaYS)ift|E0waXdAT;Cgr#R^](ip|"A13|f@t:BTT=BPXr*[nm<J/ilwD"QBu"5h*+krg.o!86S6d>I,Wh~A_YFi29k"SIiSV+2o+1VJ0lPmlL5F5.*g!fDjwGq7Xx#2U_Jx.hk&$n%"MnCt;4*NYpxlVQG8OP/2@sESt1.T54T@p`qRdlg?%n!7NDs>lNJzDGQ~9g,2nQnNX@+KjW0aw;<S]=%yFEqzikzS?uE(,qYrDa#HFSG{q#q6?%v(k.7Fa$SYVTNwdts(|#Dy>"YI<(kz#(+1G2]fg)nFt.W=&tkKDh1jk<N9N?2yt}Z)x+1bD/e=umNpCQPJTP{69v:udGDja0#/^,r2v4u#caBv5FQo+_[A=sx6Jr0j*Xo"XvP:muM%53F9eG2GeDkN{"!E}tmUw/pfEF`5FF{[/rEdIS}.ZNMQCbO8?rQ.,9Mfdo8Th%o_~:#jQ%SHe{z|x1Itj9_Z|_63XS}kw89C8ZZOE2<Pm2)j`C)sTO=]lpP_Z/0ORw|"V)Bg3{X)^?L2^;P2O,h3,H|%<?B+cD%X4GGIL]jT#,{V!YKA.A.7O+7vXxeuy~2;5$~k*qkW:?VFG%`x4:ZRuW5"qnS~.{.]_O*2/%oPE_QCVN|N(dIsV,;O8Fnm<t^_?a2W4Vs|=]8m;82gF[#]8&|/xNUELg4B[o%5OQM?w1@7sBcruTIH*cqk_(8M2qx&3FE@o^im4@1Z#nnZ)ct4rLP+jHz}O88>,]cwBzDhZHtcNSi8!3?zL#Mmi}^6"M||IZim:#n!1,z(;8wNdmhw7yb2tYO3[R!9zzMr<EQJC<=qbe&AK6xPCV4#)l3~%a)7:=W$Hq=@$p;5}MVtgV*7t,_]Yg`8,^^l$,<8"M|4GjP1w93/O/dd"nd7A/5UmqtA"r.6M#lC8G9GnEuT^UmYQ5}sC`i!oZSJ)bxaha6~Md]`v$qI,S%Am}nGj/xJ(hI0N3iV(I!NK[5?=n|`#39B@*b%^z4jF=mLy/kU6uninS=:Mg0,u0[Pla+iKA4/SV^2N9Q3}J#;a6Gk#],74C$Usr$`Pgf?gFd~jEjA`KvHIYWEYmG`UZCM>i>KFf_IU3.og<Nh1%J^?>|Bt49X=LSUcMc>?j*}uMVY9*XfbTFHjQdOfV`oeiaX9ZM8K>H&fy!eBAR+WwhNw}AK+eyykdJQrF!u"0%98>!|+[F1vdFPVrV71y?YQ}c(G8GO,Nm}/@cPfg^!)9Z&PX>iiaV&vyI5>e//tu~FCgf/$bolkYA_K8<:Y7;}U*~fbBBPd$%<q>6#:PLs#liL(J+[e^IV,9B[}]~<Q0>:DYu3o2Ob&PM.kC6b2Pop}f%>kZtw7o$yocp+fHJF`B{dcv&#+q>TP.c{JQ,QVm<_M&4*r>Jv`CG,nRMh87Htwe%m"J+H(v!06@e_^+J`3loQP``tp~6k`17~ki@EE21se6)^2J#=_t:3K*gGo6i8+&_Hp/o,3(2$h;6k^6$6_T{]L4Cw@3fvTt938W|(S(r*e%JZ=~;a<XF23e?rgc4V@rsP(83PQ#7>+z>0}XVbi%^/{vRLpzD5+6LoKx|?`u8lZGs{K$l+=gB|v$i+xh``yl1HS~#V!<O2XG}i^%;M0JR%t"uumH^|LcXFP0lY6^CnO=m$zmTvh=8[}Kj98"aPb5!i}}FoiI(VOl%vFk[uGCz}uVw9f!YIr)BbY`96ddt:ID8(~`Ev?O`_n@!Lw%ek#g9k,|/LWS@JB5)XsiT%XR{Bfkt/El3G[xEwLZ!a~)cQ:|wpD1Lp^;dvQ/!BEkU@1m0dqr1?U;&x&HGK!|0bEsj)l_hWU&.XuiY#:j:/,}(eXBqx;h&6Fz?aKiv9.F%Jl7wRFRM*TKoF(Ik<X).t(`L+$ktnq|G~{l3nJs=CtzFSL{N^q*(8?<VZqM%^.y1o_5hPJJdZZ0/Zxxf(XEW94xIi,EH_72JAB2N!ixdSF6K24<dvVBo{(?c;/n/DMJD}{W~kYtD+V;sGcKy@kbt&p@{}*O4mW[ue^}*y$E.K]@F)NRc<R*3z4PO>1npmN}58Q8ZH35ksslz*a`SDG:krWHjI`s~/ZGl@y(QXB=IdGak;e6g(MvZ`%Ql7e;.EEs+61=X~*M`,HTCwis=hk=YqHEb_I)q8Qid<R5`m%l0ZLQ&mBB1_>jgp?@4m!z!8m}7wIqZ@75]<n?!^Fy#D6@Ock$z3T2f73+pa%Cr[Ho30$ZW~0^5,NQ#JQ,LI}~KjK?Nq0xftx`69u2{F,[HJp4<xZ#T<4eUZKq#B.WmX,(AU9u>Z~.g";b^#@lUkd3Q@roo2UE84&4CK%h~B1%uV4b[F5D{}XUU1o/erzS?1!W$}eFyOd*4xdvWrE3~a<s>;jh;_$`vq|58Hm"Jo4u^Z_&+yM<xZ(+iYbeDSlRh]0#]4}t~1bb.DeSIq/(wJI*(O3&P<%||/}vcMis,M,VOhnY80v2[3A^GtSW3F$!2;7sO[qVo`mec9$y.2:HzH`9T`TuSMubJ<xjI>K}Lwy;!/dzm8!%=,e]u4rLmi1Q>F+ebJy=0(_+:oTPj(m*_!b!qk*"?r<J(ArUoH|hz1&`pn;XYF{!:Xc.^C~"8~z`v5[cqm0W(o4vo6w+uY|pP&z3zVV:z+)^&ba)dz8?x"/h^Jdw}/$M#Jv7uHxw:R%:,f#SdKB[;z$^#Tw+U$Cd67.^!rp30k)SVsY|1Gu:BR~=:1|Mx`^tyaS:QP!Kw~2h`P(|rKRWjBW4UcG4>HGkX"LyBu+/s2I`sbr$_V712aWN/?nDf)B0Idcwf}>,~:]0/]`R2L%f,?7aGQz/8K+MUh!E`|`DY~K;j*~Q%1LRi,F>!G45[,BM/)~{}XjUmrtpQtSgs(C%=h?2raM_{wR@q1iP`(+M(JVcX_Q+jK]0G;m=h8;wYy5xwwt@*xq}YiE9;+Tu;4WC/Hv<ZF7AY,%?3k?b$+u4TMnu<(zg+V.t1btQkN@BBFUKS(~SSv)9">>3IO,S@2)%(,I?5xI["R[=HXk."d[^8cln{H_,|M`9(VXq^=5(.xVrrlo3`m%i?HOM{RVaNUrHOw@,c#^T;Dpu|a9=WB&QkBx&m"2AjqWZ2ib&[8Qe1"f[s9:}ikTNhQZfENo=r=MM"s*&9vmU+tJ<}0f#NKEQS%mqV4?J%oqJ+EpG?=cr#t|*</^v_Ww,43$n;)z;G"_rGFNY`YUpzSTib]37@2N,>`q~a&dcGyLOh|~Oaqos`p@y^[MLkb(f|uig:W|"];3D15+<coG2o)K6I}byq`C$ZM;>woEZXDR5hFvFS*:}sf,YWmgz.viNNl4Z;0VZ_4+Jxrai=+7o]1Gu#_dM#ArApRgfd+qI~C%MXoL?m//}4S[Tg8if%5BPWQ^TjU1vPI8^.b3t)3jQa%LjthV.d?*xI<r3L3n8;fL5.,<Wdk)^iKF[~lw)g%~*Q7F0+3Iuv2!}fm@$95i#PS>lK6nIBc*l70w^nczH5C[I4E^Q|{veJei%qH>aRK=%5wXxv4:qmJewQz[^[w>7FaYF[2mxQoFp{2#=9e72Os_Vz].LIEj/|D{bTyT3_h[?yT4Z({|~Jc6!f@LB:$SbvEYzS4h`.yQ`ki9x!8RQ:zRHDa,o#k&nh1~drE+y"vByk[RdBlm(8=+k1=>iAR&RYK.8Ok[ikQ9K&qIPzh#ij]y%0!yMuf_JPc{(9Ut%pLm,B9K<_!#q#1Btu;}EuWw[9*Q;3.OQSKw$XL94mnQX3>.a<(/jH>Y]Z8sO=F;wBV5ZCSN^V=1*XsKA^XcQB_:|#K?(O>s3~lri|99lr!DP=J_A+9TicMG]O+W*oC?sdEz:ze{W8P<?OD#DFfkUPXFkV.Dc]cm43+V[}%to9o[0v%$NRyHx"DgWOntNnDcz|XxBMECds;|Umei|4SiS9jQQdmZ/fed6Kr?F7ND.VnL~nA<5a46vhSRpWuTmD&V[g$fIr*]W!)?uGiA|!@?@ieHPy1Jh_MT#4tEsd,PDon;JoV@}qAkodTt:JajE=8WV[bM>aO$st0S1IU+;`_qufSvYr0*,8TNy6g.!sfI(^os48}DmyBdK7+bSo+47?+^BM*G<"qFpWV;L<qu6v1PTt6*TL;l#Gcj19[%>sw6m8taV1X,Xh>5J9qry<X;1zY{/W;%AhV,K`m62yfrq4+V~WB?AU<f}XST)z9|Zl:!do]$Z5{Xn1.BnKH,901/iz8^h9GQ}ApU.)?_2c)c4O=V4EU=gMu3FG8^QOXu3:DhjcdSAFTgQgA5EF@,5>FdK@I=u{DjKCgjpzSO+(ZGPajMcsd|v&>:BTv&G2tR9}=d{e#V#7)zrvr;,)dZy.H{B8KMwF3<G|i!VcIMLP/$x]zq6a<ZkMfC33Dle}CeWhh,uZ,1cBd;x5E$|m]T/`=Bb(K+0(!$yXge7[rF_XmrRG)Hhx[9tvHt&sTm}?D~.cS@4UZQn]|_,1h5;(s<e;|{zs`hV,qaWUb>vR{2kJj)A]wJi+"Y$q}/#i):.%n!=2[%7XrQfQ6fxa,OsgtV1>t[b);+Nca}J5Y%Jd1~_ZQ*3;TxP^J,Rq0yX,RtSbWgzEPR|pTF2u*OCVG^c]5=/>rUYx9{o28B/V/Drj7,b^T*=/S&="%FC;c6HIi)5X.6)<VGJk21@9|u{mQb_BnJ2B::{wf}42P@}l^6+?n#VB~YZUWwmcHeuQ&*C$rF$wNv_Ln^ZN,+)C(2"sCyk06@%S]uxhsyjqI8WmD^CIq`WGUa2[=36d#>],Fm+fr=^d(e|dNaeavaqVl@7Rk[79PqL(qM*zo;vqY:o@T`)qs/FG5sRPwY+{0CJ&0W07[f+N/<4C?>KO>#U,[he[I`8rfJ:Kr.X61Zp{g?)T6Ca9z1@}i}0cT*fmoG=z=^}OX*u+Z/Z7{){a:*bDpZv`U:2M0m:;A`+V?IDM|JpvW/WqOx[Ww@e8&3Q.>8?Tl2L`hz?pwi41LjfpeFc`/9S&qWx}nX#J@%/>%Ac:a.zRUqPRZ^M|"$NgZ.&*!T1IVZGB[`.;x_XHj=,%tQW0RzO&7.d?M0j:Yq>Dwe]9uP!y3O{fdirfmi/RODS"!;k*^r.I5_]OBdQJcsxSm|E(1YQ(B?{GlgW_>sZDuELKxx|(7/Vta;l+%[Nzn<e?$t>hQvv=?Q4=Eu6HwXHQZ"yRSXK,bu(,YBA}IGbstMwA{$#72:02r(G`_{CJ<,qF`<*~+hs86_o5Tv<?kEdd<pq=w#C.[1z..N{8B%sMdJ{M>KXp>(ivJDr8bp}/58=MCiLZif4"Ypg6ng20LNl2*N{9i!?HqqNQwU81>M,~YLOpb#2/YQ$qGtf_ZAU*1d9psarT{EP{EyA5f,s.;p%p(hQVl!NVtLP)^gTK`MvQH!HvumwXL%7n+$]aEu|J(X[taM4`<;6Z5Y1liz/<?VYe%h>Kk(dIek.UxNuWuVy~~FDBxi!/q!u)mu/x|4}p5FuC{hb)S_`J*5/`g`K_1F,}&nc$OOop[F:vBIytvUAm~ol]j()]rJ^=+q&k]TF|7`hC=H7u%2Z7#Ne%5Uj.eZ>685kIgI]c#N`K7=[=C}jqG{k2&2yqxl=J#c?Rh:aZUTwPcqLi9PSCoR?9QZ40cr>{#v(tJPB^MH},2c"/$K5+R!z7ZXex,Kb|iXe?@08uU]$([&_WxVb}gbKA!)/Ob}l9{3{>sR"DLkC7Yf4Y46tFH>>;Y1vU/J<z6^T&kS[Zw[?;DXoin]7e8{`dQ562rsQe|C:t?5Ly*G!<#7&}M=iB#3tyqu*@W9a0PMQ2kMP/,[q`E=YktD"]ZWCI*k*YB5`.m^zq+=t@/Al^Xr5O$mvG>([N:eG5%DIFb+>et7Hi^QbIFOP;)d~1&hGJR#)!R8BJT_Ic)JwVYWA!a_WxuIl/3WQpX=sdf+[/:S~+lGJW4tWXBvFqW,M{}%NCxnLH_M3S"Ny:{%~NI<;QK0S[kl[TuYd.)%:*J[k:#F}]8%#z7zG`{*1PYx0CcqI5n+];DRXVsg)2fg@}J2ViF@MJK,mO@d5@Q3Jj#Q5&Pt<:A`5W95pbO21@#2kh}Y4Q{JCC.16[g$!D89Iamo7.Z&@4*|z@2ZtR|OG<!Y+M%JYvK,Y%ZZk=09s,ekp`#>g6Kmm<yC>2q=o@%bj=xHa4VD!V^(]&tw.S)11%sEk[[FDHiW*{5wviXB:ujYO<O}URa<YZ!sf`r`VJA)1Kn~e.pkOu3Yd=nH.F;];t+b]O76RNYcaC(R5ye~2Np!m6J~77%6U?/RC?hoqh@4*G>3E#ER}#VzGkF)Qn]v.U2|}6af[T9th*I.J>NB?cd+ttmnC;XUQ<vQun/?4:/a]<RTvY%3NSxN4Hl.>0<l)A#VgM>*W0Qju(qkV(Ax`nEVRxt0=?TfoS!dlV)xp>|1BP"Y/,3mCbI:sn+D.sG.eC2TXI?yS,"lX6JQXSHzu5q^v4o?QKO3!a+d|=KERLoae&hXqt1Fb:A4?Z+zOj**O+z^"dsmk%1{QV0h=iQ?qe#X3+BjeR,1OSiM=K#l#Z!n+>@$KFtN*#ZBO?k6$D_P*U`.n5G+"RUwx~]FZ_)fB01n`o0{$Ww5~F7)`@v>w:U]&cSi55kchG_yi^2`gv+0o7_3y?*4c*7tDbS_aZl$_E7sa|!;^}Wc;.r#!_orD*})H?_5}*>mzTfGf1}J,QnL:|w~:%evbpkOi.b21bBFNI<We7vYC}c!SU{n/Ex:"NP[T3[`(Hh5{HP0t~ehMCk`<|.dOb,`Ux{S1e`|Zzv|~9B!siohs_lc`9F.Wv>+ai(&|EJ}E,4UQ,v}g>OGfZ^XF{H>RVY&0Og);@O=W2};pI:vD:f_m=EU3xdJpQ~.k+eJp8LMb#wY?/d^LB8mP]+aEV,>9.EC=}K5BwKXRc#@XWX.cGOB!=fL~Ah5+avMkMeO2(q=Q1Vsj=dCxqFl5b#o!@,~lZmuj:+F`J)>XuVZeMaZp0btJhBUthx0}!o/I5sdAi}jY3@RrwQ}ot;:NTc`.`4.~iYjaU9fxfi%(dzI5=ppYsB/}{"e~Co9[5|&br{#e;f:pG8{2f(Xk/LFsNTXOKd:|`wJx9)`A8,0RdP%qjcod=@HH7n?ZSG]9*TQ`[Tr4{n^`_~xI]!aNo45|]QfyuD={9iq_$&,2pV7giE!~z?z!}DX>YLRN8(rxD:tjctdHONd21KzM|<5!L5R/4k[+3u~}:tX3|PVUW5KXV$PpZ2.vY{,=2q7A>qFYG`xEs;Q7KBdO@wG;oA{Pb3!qm,q6@Y`3^7LY2@[|@lM75r,TM2vkue?bdSUt>lD3R*iUda<HasNwQTS3m#_^}Dw0d(5J3clv6Evl1w?4)~8M|TV!]RKax{g$WctstZyol|Uj8~v"oNh$`_&nM`DG8B!~I)kgj/m)a9Y&hu=&I7C=(>}PFyL}Kf@cdOef%59?{IYoH>mY7+v9kh]LT[9;Ek*8v11,G$.>Vuz2U3G)j+K9AqCvlV:C[o8tJ0N3@]qrrF;LU;^U%jM]p,LvcRVACk2KR?4Y]__&&&CmLFEvjt=UVvN2OE"36}HATv7odzw#2^R+w{|Kab<dSoP=C*dz8UnC/<hL6N;Qv%#eDr.SWaAksc^U1kz:72gNo).AiETCn8k`];OyD9F]Ytp$F!6yOYC+F8th/y|SlPnewTTC|_iUc%x`,I|9jW?x+=j64^TB>|T@K$)1R@is4NUx,.St]h<[@D|$Ex*5:OcaD9K3Ymm5H9vZ_W=7`6;r$F!grFOl$7S|zd#w*(<KV!ig8;K#6~:dSV<IoM)wxlMg5{!,V*PW/:cs@gZhWcN?Pyvr`rRt%`B`!!W.*DF8M?lhc"?c[78(fYf{24u.v~oW8:e+$PckD+?t&RtN4h$ip4D3hlJQRjwG)cbq!Ixs9C[{{P+(}o3646;mmrQA".S{stST,S@tQacvZ:PRq$0kxf=O`p{^C1DrJ3$5U/O[T3jC3J+8NO}26&~gK_oUtsGr^;3xk1By>_vB~*E<OmkkSdOk{CXyJG&mRZL^Bb4g|M?vXRYR&bs13EsG*4D8CZ.m/a5P,fpCC4c:iAaGGl`3#J5R*PC|[{v..oBGVL0+^&K~i*I?9D19DEZp8}U+YV[E]a<w8fr@O@rVF9FjQ12QFDl2~*!XT6":{_!k3Dl.`S&=c]=}g<K5Aadbh&1$gWcM)}mYP5H,8p%>7}W7xw;[:,e8mqt/FzvF$8:JR?Zjg~JBw3rL5j4=:NZ/<=&PdQVHi331R_?^y`g>^;kM$7,,^Bo[iBukKe0g!JLBc~dA|^s%#YtZ%HHT]Kcch_!wxzUOZ9{l,JkwSx1Q%!0uy#7)*)[C`qr1=+CCc_Zjksf:_!z)&hX5+VD:LRdoO{(TlY+gHa0!dB6]4f1(kJJefNN;<;QW|8_sM~Mq]5qp5xc_suC)sXzJi:oG^Gb(hI~>@I6$dz#CkCM>7eTZ.4b%h}_I!sy@816,9TR!?mc?9dd@1`f"DDX>ZRSP]h]>)y#=#|1WgW0(+<K0k@jh+3*s<rZ`aU&if>i>6Z9Fb`MJ+0$umf=@Z@p<Ga*&u;z<PF4ZOU5,3g}NS1YCxX"97pl(y:z)bH}k$)u55poib]1Kw.m((")@B:txhi|SyJ2KU(7f3R!C$*KL%t3ZYDAGmaD%"hVFfVmBl/DVne.gW2qWV8;I6EWp:Pa3/wjqVG[7YU~C[V0d%HB<yM#_jq`a#k]iF#^[a~C0ecmmg}QM3&bu#H_MoWZ@ckIOB:&Eo<>Yo(Esp]u>6m_7O2OM<)uPv_P<>"qrE^B8sb|rSbtpDB|uSC3Cu9]9Ihx:f}pb?y]5pjSn!tSF&RcZ,LMYO@w=W0^/5aGMq(T?8U/WT|ROU(}g|RemxsTxm45?_piJRH%=]SS_g:@]=`1=hjwM${j7J"/r2q&L.r6qJ#J;L,KP$smleiSW^~c>>FEZVy6@suUnM%NLyi{TNzF,]Z3w1d{c;#Bvgp14jgc2fk3625i.R:oo*~mdj{KTh($=sM(1O!?[Ybg=,+O`FM_)ST7,LlD)aEp2ei>6]G%aLj!CdIk^iv1ttAOJjZVPOXL:d9NBv{+>dU3]^lovGHDML6C<R(Ha.cl|oQC<|X)O+EcT<"S:%5VolKMAG=$+l)_HGKc7OO"pdODPX`WjwsS]naJbmn{F17vY/7a6Y_uqm0qgq"~Hr9z#.M6p4#Q1qxU%(R.Rw&~>c$zLQ(FhsKtW:tM:k|DmRQQU1Qy~N?T`JBXcn_t&hh<Wuhrrc{m)JvGTV5,<C!g"0#8X+u<6,:P=;wkZ7uvNF%S@r]1b$g:{W4EHnO*O=C["4%rwYYKXqY]ph2S6vfs,IZ5d(dRuFRqo;~.Lj?MwTa*6~#[nTGUeBK]s`_!#yyLK}OWU9cF[7B&)j%0F!WI$LZEoP1(pd%%q)z|z:S2e?"elMc*V_*1>UL=`U~#osVgKxbl&3z;uQ@rxgL;PKk.BX9`6rUb&r+5B)RYZ1}uL=L?2@2;xnE$R7i%_B|t!hsDeH+90>@nD57r8$R^J?b]g_{{*)=G/J|~wgZ#z[9O.Y*%[^;6dzKDd_Kgr;i]i$@KoLHl/X+u!=imL4%S=o4|4~li+i1>A2/dI.(vrJw1oKXLft0!=,RJ4vv@Tj(O=c;7PUW?<~w#0)[VL2`g@[)>,2(=`7Mb.}I00eM,B^{cGUiSWEuXr,4|N}2x=N^@@Q.%hgfF16,a1x@+H:na%m1J(S!(/kv8^KqP<k*hhIn:*l6x(iGOKn6LHjLg,V`n>k);Kp`{{G<mm&,Xs0>IJYzx:dHzoDq[,s6vC;Q7|z{2]URrJS3rgT64)=4PPr?=Yg5KTOss0#z}4%(Z*+d10ffyp>Yr7h&kV_TO~eq3"V0)Lg[(Y}dm6]_NGMIcpGhnfi8mZm&H{G.;G!Sy:WX(f_L0S&I*Wxr6m6uY:2kd:n^bZTr(u$j5~;em1FlOysNJ[T7KI5@&P3E[~S:MutHUo>Rxbi:^6@+p(V9:"(aFQ^HU"x"<)#"HF%?yV#oI``^0=.9P;m$J>1kB9L%m}3F(I)UM^s/!qVv?wDA!/}+[%YHjXlhO}5>R=h^Q)KJ!SO<=8tktQR0O7eAR2:x7W=:4,{"Nb!j#<!5sNk<]brn8/!+{N2P0PsDmEzMJ>zW=eDTU2Iu5]PZu^yWkiG#V5Oh3IgJIBWo&BAo4<m&2Cl1?;`)3nOcy_R(t=TA;+p9`,QIIe*P"BtI,g`1*L?}W/pX/p}FB?{"CcV%cq05iU>t)6:<k]d{vWn`/jwJ!I4"giK(#/ZjvmEdQ]o:eVs`GB0<^oa{yUHgfGIrXzgfpBen5;pd"*hkM!*>(i>U6(P!aBqwM7+z8r@o0[d)7%jzgtmqy;C&lFuD"/0fM!_k:1LW8bBZckY.95hJAjFZ[93OustI&;I2?7%,|yBszUo,;^6@#31,yWiJHyWu3km/fCC<t~r~Ii&wzlMp!fcbL<I#r}Gw&b/SU()R%Jy%w{Pv~S?GS8~<|QtJi;_<#:e?[[:u]^j*gGg(,c,Nyut%&]_)zX7LAsP.tMh(3PAL?[/J@!R;2<N1zIid0qQ;Y4`Dsnc[t&^y"N5x|5+XN,a4DK?8uB.qV.Q99roE3(8R2:<4J9^^d)8yL}Xd=yIfCgq!uv?dB84M0%(NgPzovRNl1PI.{;UcQU_wX[19BiX5ak|(4FI74Edt&5n|.0+F#@LYMh"{6]s^gw;_R^zyB=7zGQ#&90em$+Dfy&KG6Ordy6X$[YO=ry=!m3OV[_FK>Q.OJGDnT6O^UIuJ=$)Me99Ot4tVRYzV~.16^P1d2aMy$xc(iFM)A>Gtu>l)C?]=f&U/h[y~LXj2Mu.GXe1_X$sPW%7sh5*p_TSpW[!qPc<.NI4d(]Ho5`xh*oPWZ|5D21Xl$77ICN+]quJ02</+7=wehvYcf2@BvL4sRDnqc8%IxXdvb5:#ohIAtaR?z:"#3e,D05zr=e*rWfp59@xe2.bK$,R%Zlz$D%d)e;&&00KmSbtk(@@@9eQ+XMq>zo@F95y;v%)v]6~khIgtWvBJcS0Lg4%Zub/*tzF{&T~3~QawU=yIHJcm*|SQ5v~#G$`glV<n|0}wdjMW<dO+w>s>Q%z[rl).tR>_9,dDxw~aq!~+N@#$suT$hU9t(2!Sqj(+936B5=V8s"6?534bh;;3sr50qyk3GT{vdZS`gNXI0*84s/IVLXl8&>N_E8wsfG2#!{9c(yL^3H.O]Ar}>=fbvLsd!z1F9GXCiwzOP,s$@&^![Hw(,f8T.3Iz.9*;ss[ykWLV%/BMmuADG_"T#7N7+QPe<n}#niU5slLC2hlfcb+F_"*?)~.X>j.BYB}YKYK{2[t06kM}TYcsw:7A0k=;]asC#H*1YfYV:5}9Tf<ZXlD6Nqjy,vKpx@Q`95LCmrn=wtB,9)%@(9o3tvTWi+v%ElUfwQ]=_nmnxjyEZD@>.1@1lK{dN(=~N;R@o@0DwZOVv>I"4tc(m$.,?"}qd*l5(#7k`Pf~Pez{PV:?hDgz^U#>(#zak[+d<EKQ58+z2H(`?&@k!{SQU2gl{.>s0z^|!M?NbNf8<y!t]8R[Z{jMl[.>|*P,]A)G[u:>cDa1w0X}("To=PJ[+mFN]T3F+uRtSF+*%/LRxF3ilfUiD1u1ss@_N^W|?3^^|+}]DbC_%@Dc6G@%3*J+hwfq^PHjak5c0qo]oBoer).w(7`_}v(Rv)`=jMQQs)u1m9=O1Bm.OY2U=#25hv=}SK<hC"]Lg;Yfv`SQ%c[uL_+2<?qQEcyu4:%Q]I0vT[[$:MH(1U^m&wg_0~<bCmrb*?v<%zc{G<7cO//7^Q@M4:3lqtC|3x&][7Ou[ZjL]59gS6"*`35O&;C@!@%l_EU*kYSSrm%W=~oT1Jh+3T5UpCR&.g`1gh3oJ%.4]x$3PDb7FdP.roz,_7L1Y~*b:SruIqjZ&H?t>;y2ba.5;1u@H#b@GaGAyR]TV1T[Bvk&OQGZ!^wGWP)T%myS3)Pm^bhG3I{m,:/(6ewu`q@eCloX3N|L94H/LxMg:)+KKfWp[y%;nE2Z!@`y!5"vcZT%=18D(PwNkH*q/`6$Y16ZO6Jw#g/T_hSe:YuYX.*Ut6Rwxj|qVVOfS9FJVPwd{UJTU!9#fL1vLO&PD<L"+Z2WG[ywB>JFEu[;6~3nlr:FsvPpLWpK>||M5f_8N4un,iY1u0r#+i@t15d!/XpzqqLJc}o{t,_?/u%JMDyPLCDSi=@hwJ10;I$Vg_v0rXGkWhwVpL?jQm^VNcUL{5L+7~)RDec5LHn"YIcMwuHMwJKILFEx8xS}Lzf[SkKxa?3IUJ40Mqd5qyo>;Fr"=[o/)IX%{Rb[5(U"M?FO|*|?G=rA6G@XVTMC62?aE,_VUa1FCmr;Kj|b1C#{6Kr_WP|wF_:;mNXRRCMA6vL8@z!vTYe?`ldNWJt$@gYY(ej$7.wI&IflL%/oFhoyqts$FMd/)Tx;GKoy(Yudt5|9h^Isuaa[1BulGUvV;uhdQbyH~;msf+aiRojFDTgll?+so=aB)Q[9gI>LvzcNZ@sq[2KjSi^{6teH}{GhYJhofxro]f3rJKw0KX>c{y~~Px_W{9X23lq!]"w=Pfq5?5cZ=T.%dkJoE]l!(~FJ3MOFRbV$Kw`ayFyyY,T$Lw|=*VXZF3L~I48{?BZo[zVYRN)mYD=9nerFg";K!I6w;rJ98YJgLP0]g0|a&2@h%@WISy=Xv;j*|M4h9*PlW0Yw.%A|GR[YX}CG>0YB*wgI>uQE$4($180P/%Z/d&4]Oj=]X{lnZ}wF+$Br,,h49ozB2X)9x?;OOEuoEl5d0&ku]ato638sFUyiPTvHO)"V)SC~A$CgO$IfrkE|GxX=Wn0ZV,{D9me(!*yQ&y!^yU2|IS2PgNl1ZHR/;Qun)3(ime/rJ%D[_EqWxBlIyv`8<zo1Wjs6[`EyKGZl*NSEsD`3xz@0isu^1QJPhmIi)s9n9.&JmT{;?~xT~aY[x8?dPYb:y#EqB=vQl7^5Y2vd77YZ2~[q:tpt=4g{))eqp{]ay>w[VWYI_M>,X+<M?imWlb{yUQvhH1FQ6663l9zEqU>pLA&C4_^<@0i9uhV$gD[zKHSkXqgnXHD=g"3nY:40caO)yIl4|Ikdq0N&*W;$4V{ZW1~$5n^o>gW][i]79o;UyIGx8TH+e7D~(+nVzfw+@hkI0bVH%4!Z04,5@w#2x/*fq%7`gPJLyQ1@=15pLc]ayAgLp|p.]v5,]S$OErlIC@rH`ou(`ja@&Qwf|nB[|dp:dF.`,HlXpC<s;N6Sp>HMhD4o,7mr2&ZO0u<kfq<hkBUHl"*8jfY2%o4xz/2g{@01CF<LZuuwq8UJEN8G`dpP>*%JOUQK~8vKxj$Bd3Db2X=F$.m|R3OeYjMQKUJG5ayuQV]9`W0NZea[=[4?5koj3K42,ITQ1_,}.i#^)S3y+1E"otOZ&D+{P3izM,2jb}OYf:Gc*1@;3h0$O>6Si6#FWqf(OW)zRt+~!e&P>F[{=UhPZGW]|B.s{{3%jh0ip8KM*rfW&ahz0rX2gx`}I;eG<{>%wvr@g8MPZ4,h:zK2%J/Nig1|A.c<jzM)jX=DWIx?T(QCmWCKr0COMsO92"#)8HnLY|3_fE!yhABV,geFr%8O62HR<A%cGIPwsqJa*gbr^ZfIp%L7!gwAdiUVHiVQ1/0Bm:kY<=p?Ph0Yh6Dnx;P;w@A//q4iENZe{c&e1c!~+J6B+1,7@%Z{5ea:^%S)J:v]zdf_.xY?Yp59?)UX7@zXRB3FWSg$7Lk*Tg:L4&F9{j4>v>jy")e}"up/f<`=rF$<F!E9up](*im`z>i]gpP[C4UA;{ZJ8o9<|Z(A]L6/k}:qr;=<lwqR,q7?3UhTePZZh>d8IH(rJq9IyNjCLmr4%,}44k@%%HiZuP{E!NmT<9gNr9.;ex&4]#PM>bp8qo:>j1?wT`OzGB%P_aoHfO*^#>:C%+k4%W(s)ywPpi9U1{{uG!N{}F93]"=r3!U:~9=G&rd^Eq^1N&*26(f&0bw3`8616]`e&1&Q][|pJp@K55G`Gjd(oN81[qqD^pV2K~)1SLxU+$qpcKEu`9p!W$*/WOy=MLY[]:@2mB+)3!IG@!eGmlvA3Sq"/"_5D^}yJd+%3Ppzu8Sbi|^JQj>_]af=mRI}Z11j:o]wbC2*rvhV{$:g,,AmrByrpo7nDB++)o]qdznk#s95E+E%E:@;5QP2g;HY6(e`!X!3>.@Y}Lh0V0[$Uq<$7^;I5HyU16o#NM^l9_,dU3Q4{!.(61j2:;8xN<HKV87rQEW>#H+Q;QYpgO/04`$fZpD$7BY3,:^@:B%+kmv5^yuCookEZ?R5wO%lzYv?x>vi;bnH(n*SqUQewi4inaGO7k_`JvY3way}q;K/]3X/<5teu/*3@)pKoyoy/^p_2P#oT)xS>OU>:_6HJaVO/)+0q"/W_io|pQ]aKV2SzfOYg"dw$p:_PHS9Gedq3_,}Jya?b^UkF?:Yuq/ozm!za1X`W$xLENQXI~yn9$qE@~_!u.]8$_4|UBtk8(v))tr,@li./x,#)NHP<.FT5[(#2AyB+B@NbKYUKw,4%hwO^bSIyr.qVau/)v*[zqV:@IHwXiV`?xs7ZGn%cLItDJK3=H0Sw"~"%AIz+/~zkCj=nT1y2Px6yR1g1<6j/4(lqz}w(!#AUX?+()4C?E;CZ%jCtN7RME<N&+lsH_?J?QnGnuTh?!5P&CB.r9OVX4cqhr!AwoAX]cIs:+3Fr*khH_w9]L@ob}yfL_3n`=Dnb&_NAP*BRyTf62YbxJpnLp#1tIPRU>x;}ynyg4)1+zC<=n=^mv<?y~VN0>&VhHz*$I~9PZd.|o3p4oz0t~tK_79?:[Z/rzwNzHYd~p}!=`=&+RwrfK*Fy{Q+KIF:_lvc:jbbNM+2,s12a!618Xb83ox4N@L<s?fu>>UPl(PgS](6V@zCi[xZ;NF<Vo6312N|9cF=&#Hkzc0s^9B<VA0Xb_alE~_o3}[d|EUk:up0@ql|/Q!]3HYT$22L?ScEdm5!3,(ZeOWtx7"{);i7,oJ!Y/y0(obV*L^xQ;s%c=(X(x~LhE_Ut1GjI?;v==G]E`R|9!<N|GAkbl1j66@Dz]u.$K`9JNF8)T!z86Sn`:>[K61!j~+bp$!Be3]o:RlhUBa1&><1vT5gVTq_kn/bp./q0fmtt8}JgJYx1]N<E.XecYq3e6aHzNOc|:_&C*(zW>c`R8u=WZq|GOZ1H*`c]a<b@kzVA9G*eq]p_>MqtKv0hey_Mmq!EvyPCoQ5vAyG@aJ_;vTc%(KYGEsu^&"t^eWWqgscjZ71duVFhzKlkB=<adE5D]kuIPH7bNZK2O[lq33dM4j~;x8$8vJ$TNk@wmeyx)!54&9|Dx*VQ7/WO!e1IUB>(st|"<}NJaEQ@Vq=Z+O5V&C5G//<$1uNc4r/EAE#jUzeGZ]wc1_:N[|a3/Dayv9Ka{SXOT&V(X2wcDJFL;PNklBdLbmaGf|Co^[WF]lx,"JVB$[02qV$yS0[w}DRj+i}Urv;(fDwTyC)+,_KTeSW4yLoG@=MVJ^J?NM6fNfba>j/t(yl/iw6b&%";dyGSY.@Fkv1l?;YV!U%9leH^%FZz[{4AhT"ACwrUrjf(<)ZXr!lHIiaF)F;/<"lD9f7XaUXquS0MB1T&j79htb$LXq>C54VtOG2wfO;|z;xO{c"czK6`@ltGBf(IaMd;6w?pHPZ=m?Tc15aavOT`IRS4xtYq@<Wx%9W*vHgtryD?1U/8CiVREa]CTU7avM_KG%|*V"2aZbbio9d"zKWhMm_LGmZWrobq;L,vjtbq;L)C7/n6Ai?}m:PO7,{#a?NVMaa@d&gO=s5<NVou/FW)IgTdz6E6>,Jh^Z#(a0Du%&z.>Ps[,slonQHy[`zdh,B)Lwu{3X1Es!!34*mdFGOohxzL{X<w9r8W"FYXIhcjw$mt3t0IbzLOIu,>P@Xq8IMk.LZYEY7_jGgI{_4zR1oNhQUgt~V4R?kX[xuw1=M&:/&:_HSE"N,C;cV2w/ahm%HbMWj)t&rA~|)NgQbHU!1R(`!/):]?@D(XIhGEkO{@NJ4+gICXSC}`eU5vQ&UIXhNZoQqZ=w#kzK6%R[4*)FXw_auY3_=h4ox`!KhH%1aH,wbb{7le&,l7j/(gjhKsdyW}lPl]POE),K:Z,"uTQN&(D(q0:>_PVY0+K*9r*+q%%N{5khY35%0_1[]({<pwHBz4z/Rk(UK.cvJ[CYaHE`B%oeq<Wyxp@E_XP%1/u.+5h(6ER.hUS1y2b..3~CZr#=gU}7spA;bO|*xp73c{}{(j[GBk,923CIvnyoq[;7)Xv4WJBDT5fUSWI?^X~uN5Sh5I:&9RIW"P8d!rj&K.qdK5QY2bcNBw?#"^MQ[3H<ZYh&s%>m2hT6[xdT*loz)/4p_DtNP<,iEB.Pqf[h)%8#pgkvE4H*UFA}D+(jkR19tkf(4I(PT7$cex6b:nn/X(RuI>!uwn%2IpD^PfOO+8w5c^%/<b^o1Eq%]ift8pKgpm7eUbY5ViNrpw3XzUG9"#mlS#Fr%70f;EDGFzV|gTCx"B~iR?9QX|<w$G#_c|F*Mm%eBJ=6x&v/CT2*~LJtwPjctpiNG_$QmQPE<{rJoB"JUIPq73M&^6X(AxPVD<B~9Dx_sU^=cWS"~AeiCNTEEjb]rXm~0q(Lo1("`WLWfF6K)RF<^je4I>wuyQwIdTf^IHCX44%`DKbR+ymsG=/(GI!)|&Tm]L;Bo3=L{`&7{QM4qu^,]#]jc#GD3kA5Fo=kbJXCmn6WOOd<7d$:`!I"o_kzW&gEdpe*Y@wT&zEKi_^C$E|nLl6>_3lRZ=RGAQrsK`j`Z.EZg?Z$c*,Y"S]{MVQEv/W]sJ>Yn<SntF3D@i)f^Zs[)gImoQ`r+&D9XOT&^JN&jS,4=[05|]Uy@b,zzjXlgIJUY`v5VtH=S0La<:qBcS~@]4,*FNQ|"|"NAcuO#w4WOp0_UY~/l[n32R*J"20X,SsDmlV;2T!EiMmMcNwL(+;1K3CS*/LSAo/OBTQDY3r{)?MG&ka@l?CZ]2FuWyB*x&CSoXz|q$H,3gkfeObrC:$bPp]&C+lv{w/XzB_lF+]Uo/lXs^y/2@I#FaL<X0$Kr[=979<g3=jq{.juT)Hu;;fp5w][32}km187v!TpN<aub2&*c!I5Bq^e`&~jc?uYnHe"I;&Pp28n5Kd;94d9[dn8Wg1k.kZ%RSN3)90D*??.[4KEbYCbmTF}qdj]2UT+$[7kG3)p:OU:X/yHx*$.nKp9bZpQ#Qea.rgS+_cC{Y|xIiLjDynmouZJqeqjgNC+9O/],qZgAXi]N3l:[r"/x~DN1e@kDnW<7e],py,^SLic*|qg<z)fq6I_Je^kI5B_J^(#mdxf.)qYQFGvYMioYbJy_FPxl4kzh?_7>MnR5c&Lb)FWTYm+)I`_Gn6Pr>=_45J8M/13xZt2E@f0;yeTksaGzy=>T@rdl6^*5r*iZxmR2)EagKH`3rn!&Y9rEKW4(e|y|iHaF#HN~^cK4S@kA@lTD:E2Pq|uyg>rmKt.(=QxIg|=GvrGrALm7,tY)2fqedr;Uy7o8C1kf89XWK[S*(#X*%[j4R`9UP2_;LjGm9,y":QDNxMY/)~ugpm";AoSV2`#B+UcgVajv1VfR]9kx/#e*6T{H[x2n|T%a:g/iG3}p5.|IDx#nlZ2wNFqEvMKhmwU`_~b}!0Pz>yj#</(bpqzFmK$`:Q+R%v=r9tqh2DYmqqdIx72N[e}Y@Boy>4?&.<ymD$54Y(ewu6`z5N^Bd|FBD4/Z1q!:NnIgdHosX_r0r)I.lfbcPg;Q5Bl?5MX4wF&%Y7rSBNKO]rL5J8nsFb.B*AU]8I.iP?g%@q>l)A6JnLmZd!NR0.gC.4%GCr2^M37="fdjw`rz2G2H/a^l3}5)3NePac1x{d0=:ah7.f)bJ%(kQT>qe:dR@$%`lHdsmhpu}$78%:!xm[MLNG$lQH]|!OivK`w6YFgqi[&8lR2+2%/:kawuom`><@P12uS&c3at]lt/gfph2G.7q!buUYfi0584J&xloxs5]e~2e~;%lxLT]l9SUY],3vy0[nBWsdW(v~50okQ)#;j+UFD(<am;=AK*7[8aSjPMKJJ{V,)Ev]tg]qq`6;@qY#{B7+434<?$3js+@NIzY@~dFsB[_q[;#^c,|P5__DfVS0X&j}V(vkBdO?oTZ9,{NWri%U1%uCXT%>0Lb<.dR<:c*ME/;l9gYD#Fy@:oEPSX564F7upfvcqHCQ(%#X63`N+7aVqNyD(=?}EscOP$n`ra>(`J}~K<;fxv~L#JyGxxlAlVo_m5qSB1SwT]XD@Jn*m&o2.KZvhx&_(VJ|P|!jvL[~xh7Ve#QnG|h8M0kJh4li@C!9r87eFu3~Ko[U],2Vw~[UWb8|z>iG6kqYPT&XN_y~K3##o@5!a|mYW7Z91K,?%e*IKdf%]Din]2.U)|h!I|p:artL!0Wd03}`w{xg&wi}#;efdtGXb9oFfWp8`NrS)AT&JIl!~/L.;SN9pnW`PXneG]R#5RQbB+W{9Z;GOU%,bwzT&.3c/235{_a#P.|%l^!j^cuw*ul681](C"3.K+nW60WHiaH]<dh{R._3B<B8D;bo~R)_[dp[f(`7|q$PE{Ei8~K^nQ:xppqbdJKTLo{!=YUD]`n6!;lZadNSG7b>?fYq9mSf&@e]qh8ko)A:p,eq0ZptDs:~bb+YRj:X{,X=b/c*4UBaIjqifX2sO{cmdmYN"?A)BGl"N#;OHA==ssj7o9kX|J[q22_`JgU6vt]$p@:SpkPi1O4EFoC9DTO7k14}>Q&jO!};C<oSx]zDV74++ZpF(Sz>)$4OnCRC4CX;b)b|pf~Npz`8cqakfwRPFWoz_O7T).1pK!7%OfPFy#V:#@qv!Hn.Yd~tZ#F8kLqCM3Ig#Hv|_`>gO`6[:!g%wy]=9J,p]{^6"a^#7;O)q+sgVAQL5EWO>80Cg02{x#_GnSfPMtyrES&5<F[Hb0!fp%.$%}MK#R,,8:^~9c{Q>D%3`^6B2yTK>Ui6mL`Zcwh/!I^a|V+*1[{e@wT|`w$8!T8q,?O.;:29L9F9|`4>PIFpR0_<_neH1_K}H6$eLs5M[Z+X*"v=r)k~4}v(ZMCb`+$2d+s+cc3%w^o6|Y9|!Ci|e3kSnlS3kvThI<Zto+O2(d1SIrxWwF`(vi5>>@T_EuETiT/@IlMU!/5tM5)Q7foU(V;T?.VPwtu]l81Ek8,4)MR~vk6#4_1VC[y&,B*FN$|N,T*f#bjIEI)Cs0I6t[?ffP!n#vPtiw$;0rEaMNjL$%}O$|nLHaGAS5?=M_I#jnDaxM&c#2+REsvMmJ..Ijppb"Q:yJj:RCCc(R2&N15j]$k{RSCejCIPqq$rlsEdbf/"2eJ9_ZoI.>G#j6KqEYw7iY@jY+"$+1%:21QdS*6G)XqVSqbUMmUbV)y#.%!O$SUO?L}N&RRTFV2M6A^~2Ufcp.zPKl@X>?g`mni8j.z@|P(.%ey[3z_^{T]9&vR&.)l;eOd%3n)BR2sOdt,%j?!5/l#wf#nh%KW4VH$ki<Lq9te40tO{r=YQ5S55&kY:ti4c[^0L+_djE)j_=la?M/8R/c6@6}h.R9oI5tJAJ@|lt1j8w1dGp[=v|vz:a|/cg8lcMP[|KWp#WT{o+V@EvgYOiKwCu357nunBQ0MPVIhFkp5K1=Zy%Nr`ld}wqU)2T|;LT56oz+qsF9ubq}Ed:]GzQ,$mae_$d)9WN;?X+&744}P|G{Yr]rO{|cXk!maL1;D!EZihddCM=1p7z&L{Z2kr`QEmMK|#x#F02!pT2:HmQB2+~PdUD~&TND@<32g$rrdQ*ulg6?uJh(Q<;_9ozuSbb:/46{RRY/(LrFV8ayT;eWTabyN97!|qaj.kv[V{<[ZNfVNsl}:;"NbN^.O;e>0QAN&/cpcxCJ1jD7jNX"zz8ZfXB_5]cEu3w7OgrU}`wQb)fI[iSicK}}eMVuoCoMhD.rhIgxG/E|nya4Y<ZApxt%,HBVO4k%$%Z.YQ38L~Zy3jgjNPqeX@I8akY>7z&1cNFqB?10b}2J+7E]>d.e:"S9):LvH".=>Nf%$phNZP~waaq0KD>;F5**y3$43JTI0Jg"uhN?z($m6_ueXXq&mu_s_$R/03DZN{tE5QqZN8i18DnSHZe{c)BB2?ea}%DM?yr#Q+,opDoX}&j1rytr+z_}uMg@rq/A&L?qfs{Z{W^:jZ=!pGVF9e1*T!_ZRxe&+fZRPOElFJu]y~r9JUCM?beVd>D0&[V6(c54cuz{cbp&`^BB`!M}b?JGl:ZqYpvtG/,Rd_z+!CMX,.5w3#y!kv/DTjwlzC0#|!k4k:KO^<#k3lHPpX7?waOn*0He1%QS&EHH]5w40"E>&sc)nCe+1P&[[9)oUTR3EiP"Ewu7,6,]V?dsN+|TP=nCG@e>FdSd#%`1&O0t91EMg~1n#Y&S[:N<jfoCM_(bJN$^NnGqVtOT$QY$%k79Rd.UT|#mw?U;MVM0@aC_7~`M7Z_vmHGQ>#I8Jg|d|FNH$}I;VWU|FH1)U/L7rfYO5e!hx8P9)S2N).V@Cgc~Z:}<i(r)Iy|!*9]*VW@Uco,tO4>}R2+Jq@5GC!R/&ByS<L+IVZq8eY;Wi+5gzOJS&72nKmWLx{@E|5BjonJJr+4wquKC_n;MyCc0ei9~CmeWrfr2F>kWI9Vetr8K8L_LbzNmKPp"cFR#*wIKbsLmDRMH%c{`S7ZX|3vK.zs!U?y<@Ub^PAGTyZ&_.;BX<Wd84<<1HyZmm0;d]~[M?7B~)8cuuvKiqF6B2XI/]c>MHjkW{k(97>b>V0eA)=21QoBrV)pt/!qfO8M#=KG~&BPUe.,c"5Q5/^7rs>wt`|5t>IDyPyy2rhPJtR4~Yr];q(OJGpkUphe+q/wUijJVu[62w:.Hw%qM&d`SjyUp9J3_(G?el=H2#Tm;$P&X>3p9R,zcxG>e|cgWq3(J{f~MFlfg]lSn(frEZg^loe(^g0Emo3BEsO)lM5b.i[x"vydJ$i>kFdzpm;C!KECad`HMe;fi*TqTUtv;kgL4r;yPwdqT$qaYwBX9PwQ5KcpG%nzV@R8UF[3FWIF41(n:j.FUx;GW5Zz_w.s&VUm^4}7(V2rD5L9Uzr2f&mqm/:;8U%4`p?3dW*SiDq[,+E@Fc*fR2$+}]mRsDErl/4p9f"|KNp:<,.6NJJKh5lyPKqRR;mM[2tso2Qu%#qfkwnMYab@l0}Vf44@LY;/QU21sT%)EmjvJ<;X{DWn0E|N7h~}87ipqK1J;WbTnlx!4<oz)|v3<d.lG8GxAM*)q*%P89{?|6w,$74H{6{S,6)]szz"[|jlyN)f^zOi`?VvDIUcNBXMr${WDB)QZ=pO}!%h/3Gjt229~Wj)+n!CoD$#SUOgJ3r7TlVg";hW_dE^)95/%Z7U^>>CJ^Yp14D)+ne*T@Xq>]zx(4q%|Dq%=`fL|Fiq59Ce[BpCfh`u|.do)_s~(#4.$ql!uJDsG87@*_MUYY|:CXjb8;+2y.6tdLR|@O5%;*4xy0Z,1!4VM5,B4:aen2Qu(ZfJYR/e;I9NXGYqGKHuNeoR+Z?lPI>3?MQ~KJ:1YvSz+[1H<Q~T|^e:B$AY)SX]ZEW34f_r_q^Z8`Tl=qN^ZUSCGv`M8Cn$IFT?jqv_T/CZz4ch#`({I2?ODE8+9HPCkW5&Ol89E[N2{g.s].0fv_#;<|,f7i5l;bG]04:fc|aL?0BC"D|*0f8"Fr*zR1zL+,oBcUKnzKvC4_+AZjub=8,o?5k^KJ;]Sg7aLSc1Jmr$w[L4zS@^vJ&wJzYnq{ChkX]5Kt4~LuJA`u8nK{v(>|.mBAEFSqmVD2e8+$#bs3BWC"D+D"{v;Au:QKPL}lG9t?&+4geDCg$$2lkI?pf~"6Kf{MJg7EP3}tO0k7Z<SU@K:#lF=~Yus(><t|;0w[:3,0EFK<Hg{qbk%@h`$K{e[A9hqvFwxYMf0xAlX.W%wo~?w(E*lifA0pK3NINQl{uq/6,9f!NdVrb+w=l8$6go7O2/mBl1D+Z<Co{Z^]M>1bi0;`!W"SbQ%vr3x])DT6H#99dKY&z~oAS,D+2l?!*/|FUr>H7}TKbkr{$O3c|knx@r&F>X/pAow|QP9sG+9w|]x(zNu%]zk$pG#.Vi^)dvunZP:UrJnK*]o3bQ4xOaQs+`#r{S1bT|Hv]]Q;80eW6QId~pFre~T3:Fo98}^qDUnA7/~C,6m$3axKXb+M47?Ch{%`78ndY/VibB/p4oi<3Q|;#(8an37G<D!/<kOUD<mV0P1M+2}2Bwxbq~ql}r8FgIeSL{)`zq=}HC+xN=HP^TUMtd)%j>.ffy/wHrK|i#1PT$yC:V|jORCe)D|8AbuLrE~hI)5#AeA{D8SI{l,<V`<Ry_kCO)%,vB6^hF#w>>1Qh]uYVD]+r`ID[QGIca|]sNVKs[L!CYMPd*Vt|/K9lyP66Qv.b.La&l~8@#t;`f?gUpcr.#z7@#t;2P5029x]qfS0se*f7QA[s@Bd[71.^.j%T%nJ+:rJ1@;fB{X>x^)IpS>b&X%b%q_]l3Fy?gnQMaHeUy;0R+yYq%3Vx!HMOE#Ec9|K,Fx![W:CG?d%hMjUAosNJ*xPA1[!O2zlZ[RFsC}xo1azAiM)+xbQIJn,{*%)e8~.Lw]<{5zz[z|[YJo]2g*;9e1bh{p@#71])o<rNl.4/6ZUi,M;i;YQ];r<x(03(`6/:lHKeQ9:`wf[kQO0#]8bEj6`K+&U077ohXS3{|dU&+ZR1>8;QrW(4Q+6M+G@TpFUgP9*/oO0C/Gj>=UOuV#;KQ0L&bvb"ZK~R;!%$u>:c1#]r.vOE!G#lV&/5@^#fH]xL#5o1b.xz4%Pj4w*3ZA3DDx7MO"JFG>577du""$[!8TpG3uG!_FfQ^5E^/Rg@!?=qY~I90KN}3NR(L0IaE7Ye`;(}IrC[eMaNi8,EYvb;G3)O_uRYV"5v3shm[m9q}dV53:3(045.eE|#j8;10INGK+99{_uaY,!,u|Fq0mc"Cn0So_Il?&[_GuZC/lLrd0epOVuHPb=6%d`~9Y&t}8"oQw&"+MhyI5uS}Sk?MYjGnfQ$AOMPttHaB+%N=Pj;,ozDziq(oo(#C<7=ihxsq(oPOP#&eFzObS7b!o5>*+4!K;s.W[xW~0MI23wx$iP2B{rMU,z5CD]1cV0/f2jHWgy7dOVf]".%Z";X0}>G,^&&C9R^B.f$(z4W2fH7^_rfOYggER2m/$@NJIn):uv::]mTc+2hP^5<?f^|S4C<Kh:t*tyodP^2d){QI+MoQ;w@o6tp%f#q%TPBzw1#v&gIYdFp?/UY(,N1c&dhx/[icIEIYftvi^oQDF5*yGGhQTzf4m#)M&gyw!"K3^rsGDuxUQ]hFCG`XIh5:mnS/JPNG$(+&(pcyBnzc4QXiMx%dl5Bz)5@ogz"WWbWc5oqs+@@EQ:OtKX]>~.8{LVU&Z1x{q:RrJ^Xq#0a""nf94yF2Z[yZZ3&3U>F;crH>d%S!/+t&u@$wHVbEw$m~zd"U7;5QtCR_0EkO2E!>#b_yVmt_(*N*|MQ=yQ_ZyZAl0EHpaCxZS?|Odd?gz&nV~r(7v/aOb=MV9,J1w$:K@EK>R(x${hQKs$w$aKMQMWLZ#b3?xS|Zg5{c(wn]kI19yi0B(ZSI&rwqjL:@1a1qfr^Lm/7BExEZ|<VijJA.3U"Gl7rI.cgP_aY|1wayT[_3]GOVAeUXEHGIYq(rzKcv5X/?eh"!+t%&SD0B+|SSr]RvxeAl:"Lty?S:4QzK+RJV7*+?69;zR1}VjETLSbFMYV?a"<&+R@{q,`Hx%C&g^3&qYs6M6aaGC/:^E<>hIw77[|Vmmg7kD,>N#:AY>93&g4Hwk/bq.JN&Qvkzh@=gQ?$IH0P5rJozNAa9uL,G/A6Z4&+&vWu]j>>sEttd@8o,)z"No|",eZqdU0,oA;To%76UwS!=Gah2ad;(rgn$3v$oCL,MIbQTYED?^C]dTHCXw+Tnv([|.J[9c9P8i.<k;dnwB(;=$Eahw!j7}%FrlwMR,B)T~4LHvtwnS@*Zjer;*w@?x5&`4D>Oy7;yD!6:#J&"I_P"=Tioe+^%Z6=[c{OF>[dx6KH4X%T%),"^Fv3)s=N,LdzIa)ay*~UO<>Iwwj9UniB;(19dLeO5:,>1]lWh(ET78*%7%M:b0MptAdPUSb(:BW?`1,Frh[+S+t?:$z.3g[#nV*8o>|i$jQZ=2vH<c2E@Xqn8(a/)0UI^O/**_],a9wL#bds1=)5%:S.4*LP!:gOOQf++o`JQ2P@qb+zBaV0uf.[!g"4`bFN`?rXK*Ub:HrTcZ=^w(7UF_y^Cq&FJ"5pI<q3q;o*H)8.BbbD7#<?6*)wls0hK2|1UqKf@d_H>`BnqSw:HpzzQ+KGvWs!K#,YHL)ZNnXg}Mk0E:L;>J.NJaG]>fS+nzHhMF*XeNZ{t3w,0NZU{li:WtI0E"E`tv`qy5tKEcJu"J53{ey.g=R6Yoc:hoco_hvWB3_$Co1rCy4ati5B}cz,YOVvcz3nO>8x`U_;b%SRS6urM*^EVUdM4W]Oy[ks3CNaG~o!Sq|q$+0&NMQ31M&L2NRQ7^6b[&/dD@!mXI>cU(s~avTeQnIhm@:(&%/#n2.i^rShxtO6<5pS`.EK;%*TJliBLNif3VrfG>P8Zb){&KoiGkOR3Z]rv;u)]~0hk#=03,B6VMC}ZO<En`+NkQeUp<m;K#e;,uM(kOXW+ik|S@&Y+8at]2g/X%K=iqWfV2gvF|rL20^$6[|H(5KKS@WN>5[Z=03,9FS+;T%2vzE&>S<=ck[|%k!/+CbiXWD]+TdLX{lWVsCO&QXZ=9S()/&q_HiJ>h4fl=s,X*"VR_s+X*"FR!__v"}}CeST&^4J$dER"(7H741L_Feru0_+5%w_6r7[1OMw$~6)wU{qOnrEsz0CXx`g:0_ZR;rv#5L.;CVJJI)D@,c!;Kh8?1QU&z?*@U;oMUE<{xVEn=MfOojlSZIhQ#QzXhD`QK6jD|oh#uSeJ3H(:hzbq`]<MZw$zquc5s{#8dV!E]Tsj.P;;TUX`!q%1Y+l65^Nn^r9o@GT&rpwhO^.YTU86#G6/3?;m2ohSc5m/M`yZT&duQllvcp%2r@Ib9P6Y,OQPj`cQ}w4V0M.y7k8,eDOw[2=PX}_0EBoQw&l~=YF0"}ioNhX)r"xCdug&s+UF:w%,b]zU/=c2Xcn]2/o3zs4/zv3T>C=_~5ohIBHcN>R{"uK7cF#s8+OyH.)FoQ"}6gaK(i0k]a,z&MJ4tScIsL7Z$MrJ,`VYY)rb%Sn?S*#eD8qfv]KRdTAXTy5)+4;HNFyXj2fYA,T1U7[QeN{U{0FD0![cNPEl"qpDEu9gqSALx@{q9ka3wQEM]}Qx6:khv/MEhjb]0I$e;L5VkRd:qzXbQfHx4+YVHX&M1qq:Mv7X8r<z/W1k#HD%gy[g+ikH{}gO4M%lo/2}d66s=Vgi!G@PXHvHOa}C~j3!xIWc=<|bF~q%R5"Wo2ap1*r`$9y>^o_vfu}V`oiV5y|1XgdF/v9kegguA`L[fE#W;nQ0_C4k|.gJ~C]B>INP>+tyYgImxH1UEwyYm_$vn?kFb/?h{Ei8:f)M;=>;M`bI/DV`guKQET|#L&kk{[~a39ouoXU(tO;X*&$m6aj4)7l_{B6wM?]Jy4o*9KvwTFUIHXEXXkxtEJ!{uQ!_Dhk0A=4rg#>+&$U/W}|St6ME%_T21[ZqW?WtqXKL^1z>ixr@2XOJbEz}Gv_Agv!}qh2xr@V7AGOOx,Mm:gb!*ZCld*|{zvr,%jBQRlj:bCSkgy(k]Sf?0rbG?uF0/BCzSa}#0*:Dl>B{F`Cce7B%;hAWD9shb!0%^,Xdc3"Y{Fh,i])+zL8F3l]?be^]nQk89yQ&~(1Nq0;e4Io,/UU/<n]GKwpQJXO[A?TaWO`!f}G6Y0DdMavOwv"b<m~q=}hM_qZWz07o2.6bQ?"*4^F~"bG/:=aeD6C{)4#n/Pm,[42.sX$3Z=4p5P_VFs/Pa_7C_z_w4@1,o]Gbz.*5z@!d^jQGEX],6)F$9Rc1PIn[)8jS%l//<@5td^sq0VC?R_+8=9c`uOsp(OMe910gx;JG6^W@Q#45=QCz+{kojKP).MGm`5M0>%miR>+GIx6JXwufx.I]%)}C=e]kwfM,s9Oj*&QBj~U&4+8E`yUbBIMQkzw*JREna0O;`!h!SOw$|?x!ah4je?/!z/$gEX7|68^jL:mKK>39N&pss_/|5PBy6;#O92"vf.aPm0N*m<tqZ78?XTQI5MPr{}6RS*zI#*#rWV#!gy`+:^)mVx[y;__(H)~mVxd!}:3rOolxhvFwUPZdA`U/pd9pi%aNV.PO<5REL^F|=fiBh[9VSdUG4IGu$VSU$Y|@E0AUHU%*&pxPJ5}[H(9+Ga[q(Rd8zcNZ.?.%A]f[/bvqtwV3gS0!LV`3?BHYXyU2i)Wcxz[f*qlkUfcpReHgbzv]MaoGtD8Jc]w|^mPS67Mh)!?7C0cm"8S9HOrtaC$Xj$9Wcv^)wD{#Tid`qZ&>_*}1n##X:.(9{&`cv`Qz,UArjp8|#=~Emh2+(:+bd<9:[CHY{lSEvf4U~_msbS=6C|[|~zy2C2w!79Iz6Qs]Hi@%o<m,B$hym[OKMum[GiokjZ*JS33cGRfG}YKD(<*UF+yN5ovDT0P:H)Qp9j.yzK>%OK;@dp(2=iC+f47uK:ZLq8,U2A&KCA]C,L<O@WQ":yb5_)Qwa!GOLC6"n"7f.x*4Od;pg5/)2.ypSlm&QWA*ayjz]FMzvFTPX!~B$}I+MmuW~CuWJtWRIGJo:C{[0DcEvZ[DuGNt_9bLPD]"@>x(aS)EZBg"az`hL7,+CMo"T)N~>qq[b6lVp6Z<g%@k)Dfr.?[JGF"p.Spv{*&]>q#;SUA%49T%dO{VQ1MV?Sh97bNZ^LvT&xL)lqAZ2/ulf1ki3}A/juI`nW>!BRLd&&0V7w/T{gy[ylg,jU&Pn8/DoWn$R^v]7}RQpW4=6t]UgSQ{]!eHgS@2G(prP}0@O%Nd8Gv,~Ks".y.maQJqC/X8Eylo`*^|}p%=s[k=DFV#oJp97Ejbm#h(u$GEbNvi[Zp;bJCFaU*wayn3(^A0(iB6Y<+NX<{Pj<WNv=T+15=Tn#24p:aN$dV,fUeey$U>e[C@R3:ur.{P.sFlw2i(BR%B(6c>E!o3o?AgzYM&Ije%6(SV_yLkz3o=I04&:H2Eb{&=p#KnM1z}Hhg8qrA:9.DaIribC]JKyi2[E6X(dt;_~9c3eGNDV2v25h$:Q!Vn_*r@#)S),Zhv~(lS~}dT&}*bVY0uDK2X8I)e}lk4ozOGv6[b3U{OX5V;T88FyJ)i*Cp/!W}wGi8%)EeSq:J$T^U:[>kfZcS7,:xqX,r1C[z"(Z=j.4nl>@_KAF<=T%CypZ;M*.=|V*w&.?NI;STUHrhrR!<xH}_`Z0B(2`.eD`{Tw|Y22cW<3Qzm8m]gJay:UHT{?0$[26"<3{`1"BVi=<J@s[PW{4UB.Oz5NH;CwC506A0_g"ucPv[F$A)Kz!f:TKfg4G_C!y6E7YL6KG&`H_{#Pm_8K1v3sV0/k4&n167/S>b2%7d^om8T3*8@xbRPL57P(Nyl~vY&ym.z6|0ELPOeIN|iV&;KE,#8v5Fg[tj79KF&dIbvGdp^zNF}Ks[JvqL=SQ*JnPGzf|U$<m8>l>=P+2m=PJM>GUFk;=F9j&8=F9g[Sr4<~r&FtKqk+j*&>?|>58:a*JWS2PK>qi1y:r"MSH/]+u0MLxn$jzqVyx.X_Gjb@Khew+M`&/&Q1X(`qdBJ:Q.;0QL42rQ]ozU"zUj6@Dc*CY]HAD[:8.FkTX`w>p!IXDxR|>`X^`KG+2_4naH>??9A6mY9Dn0a&+!aB?~&oa(3Fr@r.h9,U4sbgc_XMV(<,(|8FQ.c6|s#A1_p8P7P/U,sFW@Ibi?#f`&L%5Tf"cmy`;_TvO&HW)O*4BU{50>%Nc^mBy>jr&>uah7gWD*J%xO#t[zBeT/xelHPc,)B8FJ@ql%wfX8/h!W5K;!%+c/<?a=wZjCY5R;p2_AC?970;#S>c9KQITquOG}GKnt6bjw_9.oK#P%^DRzx[kCP>s0bhvr.xQ27!f75X6Hnloc!g5C!3U?ImyrEQS9I@=V,apHMHFh:RK2Hr6MV=@dMq|uHRO.D/+cqP&T=)U)`b|f&&4t<c{ebW0qVPXLkVgf+G>iW|g~py$i+}X:4Y?Mdn$@pr{x5b)G?rL5kDW:P#*|j9r`TpQHIv6r//>p4">[_k"w$.sn]PhgjjFH}y_]MIG@k;X"qy*#*+?u5*U8F|n{bYGbB*X]C4LquupVM<]B,Q5j3fpaR"{O5dE8Qu/c@z+lPj?lT]X8%h.s/dfxScizdJpxDBbJpxD1fI!{J#FQ5@PbVJjZD:%v}K8c@35,.6l7,j}*JyskXKmcv|tLB<Yf+CXR(ssHQ.W"LeS^[cBg^Q3GSQRT2ICBA|&pkV9i<ymdQK},XS/rhhQ0HJJ,%(3W(OZX_<PE)FzTsMzZ|KwJ}>,:ial}rwBYOduu_#dk,FDS&2%>a~WJ:XF?_HvhvHylY3UuaJHfhx{#);nqK^tMq*ZS{%e?vk<&Ny&4:h([nbdi]Smazlfi];f"cV+)F66r?E;}v;EH>8E"loiPBFqUMNZb)FiKwNzfYBioGCB}!"><f+2YEQJ<5wJ0B~r4p=ZbcNG_tK,o]OXXqj^D(_dFVEs;0NZ9bFkDs(G(w,5[o9OeEMgUYytMuX2jZN3DiiQahhP,<,i!3:Q2vTCDs!=N~%jmQM*!vJuDMn_w_[`!vk)+n@qiS0MD4/aMV:}sI%P"GDR``zr<LB^$v["?"CBOE.QT3%t4L^?Q&5Qn[u2rD"$SY[h,iZ/]nYqkVdeu]3b44.wS:AwaMx,$[VQ<I6m}yZ/y)e)Q[N)A]rz@QEi@+Zu;i;dMP*:2cZ2fvXM:@]ZIEdIi)?tE5o];4t^"%;NnD(BzUE,)M/t!y~QiN"6Ua_(R?@I.toL`?pMkEM>?b+FVukk[I>?qZZqkQH`<idL:@=@CdTfua0"R1GzJc*ZQhWYVD%MhNG_P3#M)QpzzQ|m71euFX@vnhNJTuUAHhWYkW0H9`R^"(f1V1<vF`/7S2.r4,iqv8(xKXMaOhW8<`=j*_#**JY0UpUz7NC1~K%9/ZhENZLRM:4,I6Y0E:]h/>qlEjU$m8M;89ZpUP#D/R*D"uKXV13]4HtNR2BGAe6%tIg#ayW};*vc/:sKeshF"VY_*[{|14XwFw63%,&M4a]gZ}aqyr[Me:+6WC@#W)2#`FHVQ&pS=M4}]Lf7L!te9.VmL37fdqx{^l)x)vx|},H@3UyX_F()}_bxxT8QITM>ai$l1Eg8K{R3:@nhO^=wBz<k#dmZ6`Mgy*9;B2Kf~&#eEeFg1DKe9{#.3&Cgs#=7g^!_90Xl(}7,O*Jg)x#;)%IxYWW(~KSFb.tlJm)zk#vRQh6%oH=l^DdR.kE`(nvq+}<{Ho:W7TH1|M?gC.=*@&D$5XW}^l||=9Jg<I}Gg8^ogj.Ub5JG:^^7S00LZp$.yv6[tel$[#DEh:iidKE<b(C=9o4$goQ39!f%UY~nBevV{RlQeEI9l]WqR{KYGM/|6UPl8p~)l3xu"dB8Oe.Xl|zCcRM2U(@!M`[L0e&`_MSk:VzCB6vNXK0:oN8;oyCxqZgZibR4^h}=;Q/autIXQ.p?aoguh|&;3lL{9o_&;/Z,F8%75K&*QKO<E8j0d#hy_mcj`l7rzb,$7`dyIjS?vgx.5w?,+<QfR<CTRo,T{r,e(@pz*.:%=^Q1C^~2BO_5=j^7f)c6N[2{Zl=;BR4p*&$J/;C64@1_%QOh;dU7<&PU;__u.#3.b98`rK3`5J>T{,Oq0OlizU_rlvsKg9U*d9+6!a)o<+L4c`(/HPiq5<q}$0}:WVJ]W,{EE7?|uq,lW}l|06vhF!=u2|e&j~10O%n,q%c3K}&V!7&~Z}2{Xmu[o%~,<l?81"&&0,^Y*mjeLJ7o|lAvIK_JGT`}wT"Jp2|S;@agL}[TP.VIek9O!4vNfcjM`U7Sozq0%kU:8);U;wMuM#SVFVdewJ/(8QoXd?TT{N1FR_<wMu{FXss5V1N+%N*.mlc|!f)+xzOn7j^{5<2mOaR_$S[.CxDFdo(U#vfdc!p:Jl!=UF]o("`?UzmB}B8#&00xC&;W0b[35]73g<J}$psEn+M+crjePMa.;!A?+FbhtDvfDsW1|S/P*fC@>_DF!wW@~(}5Bl>42_Z|>MZ[,n#l%.@Y]f#dj]*ykMO)q?OymbKr_t&#%k@Vr/?$32jfh32X4!opy0&.q^m:K9T!Thp>`JL[*fX{{)8e.`nMp#90Y]3.;uOEvJ[_ID8,O**s$a<eHF;;*8?XV4c9Fj%DsKSu,l$E}I#{`7pPnw3!3]{?M;pr0rU5*`?Mk%3bvTF/1{9@dPj9qc=1c{O0>9r&a:h2/jGTJHU8cSG<`{gv*wVIp{xlJ^Gn2Os!b2L#W7k7VSNGl(4/{;B`u|JJzYr?Ls9yTiLR?HYK9c16gvNb16alw*/;MbK8B88:t#CoF]Y.V3f3N;sfY!idK30oA87<LaClB~dy4Q1w>)]0(<%bHxexLs%Q%fpy09"{0>lmD2^i0f%|XoJh!QpW/kW&gbN>=HcNSGAini)@Xp&>38Vr:/kyp3K|k>L@u>n8@#.&]fRe+KC}thtN+,xrT_,&K|w>Hsm3yr^UqH=i)}A3K|;pz*h6$03R;uU0_!pfEQw*/w[V.!O)[&l$pf?eW^M6^ch;O#<LH6{lv;@*Dzy.*c9,V#fJ{T~_*SEeyz.0LfFZ*wr>K&5K2Udpm9*8,TJ&v#Xp/GW#ulT;CZ7O.S0O#):)OG+x3@$P{$f!GixgkwepX+)MmHT*"&ki2!9((>dy$e=1VhGr<r^%~/%fQ#O2p*)77em%rXRoP|,`b(QUHF+P1f~T{gjr%HVy49=Z"&K@wDyB1}DqH.,LKeq&"6ITG>wY(<!gL=/wTb4/!jA@R+),vBKOF^5,,12g+4JGDeG1%jA`nc7&zKw(<<2%$!DYRqZ)g(#F<[%.cI{*"fm:Ml*wd0_!uQ%I?gT_,&YD?5/;I|F`pde`[B!y!`C6ihcf[k^0t.iVG6ppO5)]^rAd!YNHel.Hj+,B2px,F@P+"7mkcLFR=T0S!d(<NI_Ca;_#Z(XPJaY[_H%:by+Z@Db!k[6_8vu*{Bm*"7xr,R]cylk2|03aH1;r>rAc_&r$=?o,W0%PvOH6Y0p;#]o3e&>g_5Cev:U6<gT1!oQah;#]:p/;%j^&;%++pa*fAdg2{bv`O:D9;ZGJof&;{N4VOHuM3a%0fh^0Q+2+;&o&zraOG<*ST.)fYvR|*;v<qdZm}p*.6{4{<q%H%3xO+KG&,iY5!waY%wCX4]pryTPd%OO|H@tY,54wk&R5kW24=b(sS_Z~Ozxr+7pd!^L@jqs,e8nl&7iCsY6Xl:DV~MF|y6.#y>K;z1uNn`U>l,X@@|NxN`!hSMNs:pmQ]f|w|7L!?0R3DcVh/wBna2YWOw|B4fux{Qb7mfv!uf.rd%]awTgQA1P$*p@s}f!?K9.]{Hld#`Y<3$e`y]g0(2Ykl%Q3jm)YPM|}yRSnwZ~3y3AJt*!l30[K$x?MGB!9je@g@:cfR!Hi7@Ym3$PhcRJT]JhMZK~06#sr$Dx5x0yb}SSUAIAD_.Uh.QY)cPaL@q3L?xJ2a=[ocrD/<%3]/gjRR%KWU5}pM{ljx)6/#i<[rpI!FMbxhTS5[(uut,kk9~"<OoL.U5S*+Y4$vqIJ5}<d8lqLZBf[=6^uxtQz6v2d5Pf`iC8@.+>bQ+)AQey00@|}eZYY93`@k%j)cI1/:>|cg:A[=87X0ywFKA>@;tgw.Y!2RC1Qc&;4dOzY9gM.7o.]$8[`Vv;%@+f%M]}<qx]8;.%E**K9T:p2Yw`9Qe5U%youl9N9elW5g1H`9bK#Rw:|{|e~dp?+o4A<.R@(Fec[~_&suu!oPdI=5ZK+?MNYL"CAmov&Z{4N;](Y6!x^YwP~YOu3qVn:Z24%77j7(A$4~L#BxZnWi,&LxPiUnGJ7n`PeW0#@(Zu4b/3iQ6b/=hFG=6{!R*4%9=s]v21[rOyfg8[yk+i0w?t2K{l,86H`)8M0EY57HJb&%)(.z?w9`gnY%9%k;Nwj7*o94@YJYzo2HTWNJ0`l%18vK|A.*9$nB9~;Y1?{6^!sU*nMy$cVr4L/TTW/06(x<0[9<t?q]3Kf&{sUzYV8?Ydxf:.fh:}{~f<Nv1AD*Dl,MuNQ.c,qkzepR}6h`^YKo9)`@]NFcy^#w$,~$0eW&si`tyx0<,Nk[=v=gRsD=wOZnQeQI<n]%o.UUpf3|V?!u,Y@/j~Az2nw4xxU8,R8WDll$.d}??sF]lpaZg.0#]s4+3j^r.o,X[9#mmN9IOci34)3g{CY+6z+NSmPp82;^8fU?icUI3RyB;s?#W)9Rb&eZkk9i(;Zs{M<G~,x}VMsIWPL#Qb|X+mdN+a)E%pfo]V%(l0/VgWK/6tf;Ts!"[ErDku?E;wfp<p~Frop$+5`X`d1|g#y!*C9p[?R]2@xNeXTCr3<>&bd$=D%O)H8U*ZR;2(V^Uz8dKGE}P3]:W=wz[1UU"hmN`QsOwK;yx6Knm]d2|t#v`U*_89E[+52;fOQO)+nOUwV0M7J1u=MxcT|rIJmT<Q%H?<Tspi/#U>DcNqdvY5<5cpXNe@|!{z+Yh45e/<%Yqg`?oZK{o59?,ws>4R8r<T7$%cYSE`|sqNb$phyv:2xh%8|~TJC.rZc_(c+?VpyQP,[}T?67VO1i^H3x^hl+s?fu>Q@w?xYm:yb%O>H(O,<)P=HGwt^%j~f1{f+SgnWrEr{$k@cW}9H9KA%p,zJ9f;.K9K{7OT5]WXqb/(Uc;5QO.LhSd$)%faH:@{?FgfZth<M&r0>mkuJX@(].oh]%RlPJ30oe1cVYHUS=hzxuL~oyQpAOh<M1Q/tQc1hvBa=GE7!9[$Q"t@p"9}?T`Ak?oB4fJZ0s6yGhM%c<yR.yumA(,@AoI3nTX,u]wtI$d<:!DrPl1.dlmTRpztC4L4Xdx6FAAAAAAFB/AEt~$&7<05RVf$f^Aq[h~)zvzD;iRx]26+iM|XOW%p%E#72uB|r.1xF,a<#)rwbE+5iVCrel=zTU{HV1GpZI?D^U%^[?nJlise6M:;_/0Yvrq{jucjcUO$?n_zpo?T|7>`};{*Rw7@M8oM,IvORZuqsm%U].xr=S+uMu7r<`9&QO8tGpvy/mfr:w&M`YPPHDj<C(hB`boOu:jEj[>O@|J89MMla*u{Jx6@(a(0g|Dy"Ls|)1K>@HH>v;v.Tp&0.fpwf6F*7D%:0B9rn1I`Z"(wjM_L2jSujH*Csh)_|Sf9c:R#Sxgkr9P,Cg2%v5sY0a%fenZo{K2$yCbQ_Up&@tjojp@oA|p%m}~(vM[j<Ja)K2Ft{gQI%F]XFVtjOG,)w^x;~Cf{bpHACG<E/sIK+$~d?/+i.xApnS+_1<=El?t;9$X[aFac@.?AZ|kWl|jjLkyiFI{)XqcYb9&|F`h=%({!E):bR:t^5y!BK`YRx0I.l7R,t)OW:Z%$!}r]],Mtn596jI3rOOv>Nw^?_cTy,{87~6"WWFFG,D4Aq3F20_"Q$>ZD,[(*aE2WlW>bM"$VPZD5GsZv~gk#&&jW|qD[4clRpQXzu,b~VQ[((AfRZy33f1Q#upnn1?vTRdLn88f9)#f?<iL|m]+v,c$Q>u9q[Y0&+}?$c9jt$.GM{DI1~ZU3Gi2cKJ~eQVi!R}:ZI[za9{?zyro9o3kET<Cvpi9i5&#L(u(1c#0mL]}R`WnZo5daBsn%76QfcXSPx#$j`L}`jYlLDXK0:>>?>+3zLeEP2*9LMVI9iGGZX83w&/PfKG!a:e$!=DoSCA[xDM[&opW"?o9.!Vc>q*?tXs?7oYI3LJ.5[pUQ@>@JU,PR[2y$[BGP(Ccw)@)1P*b*t0g$7}A1Yy&,hfo]Wb^{WdI<8gSQF/>UZDVZU]`(ovv^R7}[Q;W"qehkP^P4]5CnT`o+*4gP2?Q"Qnn+.PwwyJ;VY|Vmg`2fp5T?#w+tB2$n_?|qE&]|3k=_kjWkK]Jg0j+IHcI.u~mydmK(V~o$xEU0_2a_EtootBbd#5Zr|Ol$Q@aY:~ve}z4Py4)Wk/zf*2>0D+lY7x>A,SEdwq1GMgm5W<yZ^&1,1j/MK?tl`dGMh"z:83@D9Vc.3@m;.P+L9Y{"i3~W7r=xD0d:Ri##B{R+1LXEhN2IIm_bw{8P6X(UE>$KGxjC}vf]<&<"/gP]j$^}+bx:Fqdiqar$F=3S]ktua:@nA=O)aq6W+2)fQ(N@@ygF2MYsQW|<vgn"T^[9Lfz(V].pn3}(#cZC$OpiZBCRl6jvB_*7+drPDhm`Eo;gFgDUCZ)kuGK`>it9Q`vh)&])_GUMhmk{".kh0YWUazY2@2pJr5O~AzQxV~`":xZf13Bz|#:)5$=8MNOXI$v"B1MwMGz1Z:G)}b&ai!.mh#s|0Fa^?xFJfBJf}id!1S9,C&xnSqZ+8pYw$Z,/l(0S!dt3`Gf1!1^H|,>pAXhbU[~X<cu~aXAwaJxEoT,5i9g)YVC@wx)s,{I<XTWlE|f{vGw0B@NE~@#O8o)2tYL=}[FUs^%:?qbB:.hZzm6R*o;oS2V]&sLOBoC_O]`6fSxvZ_CN&O,gyH[9R)?wgLnsN#SB{{3oD(bN;NcEN9s^(0#a9jBEFwwC"/0k&I^M]UzE=;DPMK7QvnQ<tGcdgb5{j?#Iycv<Ci,lDm<G<>IGZt+"sf1F]My#38l#IR=pDW<Udk=5M|FtNo}x2Z:xhgLCS%8|i9b"+I:+>FuuV$[.^q]q:p,~y*R7>LqKW"S3}O},UZxda7".DO|aM&<RBk?/FmT/>#E?8_KRYV69Sqq%/>@Y8[=bVC7VPpn`Q*{GY9P`P*|E~4Z}Jyf_]=bQ8f(}n.d8*N[(v9)@`VVN(q82Mjrs?LlZRD{b|&fe2B9XT..fw?]wGC48()MgbII#?C*_cmi9,hBc5:02kz.*I9Ad2ol:iX2,|0Fmzh!(WC=,=xHjg8J?c<}/4&eqYBE~rjr&5ZI9i|o[g8jbojb/u0YVZbk4+*2geE$2Q2b0nqzE}wIx;xD_^xa{OEN=X;~;25LBCaOtCkSf4>q_v>X}8T6q%KP0+#;]$=ulS{8_O,sz5F(q+@Ky&Ws)n$I<5o))n7cyihE;^Xy+hjur0rn|y}vYs+;jGnj_Wa5evp+YEHeMjR+9u}JZesn(Hu0}V,_C77#YH,"Qc=fc!f?F*LnmrFVQ`a,Wf8IMb]S[D2(HJ^=@ac7.Kqahrk5*fGsaLpMh)Td#AV0)NlgKm0rhO?*%mwHTvJw#Lxde55Jz+4^#cV([w5K43IH]1*E8Csl>bJY7[Q<Z:68v2;z4J@=;kx)C/xP+vM%nK*p{BuJLSCRjOLM~dz<g0+^:Y|g0~/+{jemS>^!"n@!Mi$@D^fd54+l$mgf%0;oW4zlK8:?_#%ep~MCgWH>(I`>:hZYFzf07>>1b++,3Ip=)wx[jg1%"TKVc`%cu>jcG!:"ipcZ!G3nfjsdx[/]E!1B;B}})]"@fS)V;1GmrJN;]+J}.xUnSeXmA{>y[9WFnhupoD{6K%E|%IF2!fGfT}"#!ehZG@B~sYF+o$)y`0~q*!0`PMfK,1m<1@>+hjWeQv"`(]AHM`#!1e)*^H8OJY#7c*?B0kdbwsI3B@NU2M(=*30MTzLauY_S*#.~,f+RJu//I$i=G{q<5m:3NUhO$DiI&CR">oUaH<<;mJ<R:=5BLI7^!1Q[ZQQP9=,*z|nWB1I^XgfX{cLeY>DhJD7/2D")*_X%+p,LL>O_>_HZI}z(#ISMo^z},>vjc0K^IQEDM2y._vF@$+YVW9l[[9qG4N3=S>?anQHkX+@tId}SBfFC?h(<Ja]lCU<L;TQ5J8mV/N%b^H:ILF8fNqdj*"pg1Sx.c=UKtI3)AY|,<[;?*g}t|M]9Nx{(v6.n*GA<TX%[V*YYujGaLiH$+C"NEKWR"H;p&o$}&V3.bGl/u0:VYBI0E<YpH<ZKU12(kE|z/yUrltO!.l6`.L]n5JWtGfCEK/Dh$wVnm:WwOo@uptk1KCnvi2ul_x?Y`BDzoI]h^,PQ&G@AOGU3=z05acUGPBJ{OA`"4zB(HM*lL;L17i?;uGYZu:~0L/tPFO_>|$8FPM]j@#l&axHe`cRlh<)L4;wTE`Ul=PQVLZ$"75aJ#t@R7`(Fm7iyC!Yb~]KjfIMv`"Fs_sm9|x~8=seL{#?"D!;`npBiSVNY?}Kxi:Pa0I>fbg=gS)9VK#;R>a.5FF[?M=X.<{{q^vVQfiy@1H?NR],@blc#%0?JvueuObYU2Zu(7#r(8Zg|z2{YHO<7L7}C=S;[KIvQyW`8D4d9UH38ki0D6OUd[]8YMSoLALmiC+aJ_1$oTmDrf9kEl_J;uWnDfP(S:/Olv&3hbkGj.jGvU_?~McIY0*;TpTL#TgQF*K91OjQ=]2_02W5U(9(QtN(ESTvt?fJvK]M(LHM+<IR,cP=[eO3Yb^"cH,lvTfUqK$$d~H7UVU4QCYjWNFprkG,p=MvZ$m{zgL~4hbbOAdiIdb{O*mRE|DI}#m{n/?Fy<)HwVt8s<P#Uz;7/!xx%<z&ze3:g[c$r<"2W^w?7D{=@6%6]rk5g9J<p)]0E#Vx<uG+y6k:!h7Dq#W!u((!0:V05Ds{XE4DM7{uiZo).IZ9i{b;cktjXfj|Y"VGy$/[H,DnW4]6z7k5^~W<G@!HE*GKSa7D>nxFt4VP6;.AizTMRU|~[2Ek9#C8M!l28Ks~lAhY%;wNO5Gy!Y[Sm_ts&.pKuna}KWG`mQY)D[pQhG31QV/bN}^PBQRMqi;wwDqsq8SzD0U(r<mY!~0A%e,Ay}b/stgS&4z8)Vsagt^Vx=4y5@&WP<Q:uVFUM=QuEPyrxE<ts0=BK>=3P5@aWm7SodK`0=5kE[H{M.1rgTy^_P~x!^_QvPV^QkjCl8tS3#Wi"b_ZCdG`%i|0d~rvSq!,Rbb3$?b7pf2g5Vbl>8}qvEt|e`Lo7vpifrP]<M.=?4{6PK*T9M+NO|VHjlwbv^L_.)FURe+Eej|>qh~Yo8_nVtF0xqlYXzYHs.wWl4|^Q6cA#/;8sKmYlc!<J<YC?J@x3/V6K#;YCb=Hmp{3</yzfiB%a@H)}%#kv&rlXDgeDLq9IkkW1mwp$[Z2|H[>]Ny.6rF&g]`+nn#"~ss~c])=f,SUYzkF9O8dBEuyFz{|X[#/Qi)h4>%tTQ`C[F{M*Q[Jt<%<V~#(0=3fEcN@Bo!e5EMj:.|(1>[?l|Yi:7FbB+#1dnBCQr&ZrZ8N3p>SDCZJ#/<h1vMG3fsjuA#*>DP<?Pb}2H@&l&H+*B8OJ}pT%uxFdU!h(gjvh3F;)kP[%lwBdWq}iL?eNQ["F,?,68BhT]sZsB7$B+/_W[/"{`]b#K(N!PO#vg;oB*vG9@Kz4~TlGCvHz5sC/u7`maLW]iy&*q/mR`&GJpZr5v41[nJ@WAEL3~?^M4>J,C?&Ek@@4z*AB?2.B(4COqE5LVh36UXGZS,{kgyD;V7bGnab;o$w!G#J~(+&%OaTGFojzQ`*kOzPt@tUuh!*po8gXf`E{8k`l#xfqv[T)xE@*Pjv@Tv/aLfKn.~X]duE`h$jOW({9tt^v%z@Q^R.g$g)PM7N5m*:jmMi$iu17;P,tRf4,C.iRg**(U}uS{`rq=iqJ}Bgoh!n+<E7LB#.#gT/S~HyY,cY(Gi&Ji=TI`ckf7V#L7WJ_O+|t~6NLhv%MaQ@(ftG$~kNfe.R+>+P<YQ"QZv=VP<=*]_),)_X5wzae~@uimH|DH3qHAeXfv/&^ezsELl__7o&KRUIb/W(cL!H;`=G=b)"D"`j,r)qZD|,;H;+0<VG,LK.7JGk%JxV:cVxf$_(&R43MgzY}%F0x||&jPx%H0`1q3z$q{mT5Y:xI2JNfx"H>yKe)g^gkok{O,5ZF}{l_qq|YeDhN&xzC*{a)W9CPG}YVC.x.2C~I41K~#DwAlh|KM[>WXDAqUrtcmanM%7BbaP9t.{|Qh_r>b<NgPLQ^ULGq3[MV~R+MsxGkdR&4KL1Vr@~Tk~uuJyU8%|+#@iv+KCz(vVH+yfpop4TB4zdJ$s,;,$9oR)nxB3c6YM=9{:gD0"VR_VjmW:=X|`8{jVE|nuy._[O<iw_viOMsL5;WwxT+eNrjbph@iB(O1aLLyT/2@J}mg.92TPRaFE"3r#Al!J5Zi7jx{B4PS%9J_f29)DGSzi+![`j[;vWVgNmo#y{;8N&}s[b=9|T.1onzO>Wr"fdY[>(_%0[yq%8n#<:1Uo*8O.oX_+zM!dFGddBj28jYhmwer3PgpnZc"a{%RJB*K+$ZCIA|x8OZH(b+q>N<>=Yn&;MN+rh:>3f1P}XXf;o]bpS^]aK[P3n;sv8uu9{c^2%EfzN6w[HD+up)$_MiZrEJge8vhX+(|denNwPI.mHt7,5SYUq#bOVE5wi^u.K=vwtQ^MAX!JBb5l|eCUuSF|I3IF#NdrKH=4SK_?RNx$^^zR;LX`p&d%Z:)(POn4kGiowH4barzNCxiJD%=5hs:*LxD.)P=cOyQG;djSr|Yp_]5/;|R*@,Op)]BA(Klj/+#eHU8/1JO9zn{V0$PpN|wJH;+hp{S{D*K`#28Q,M"f>J2cVXuTBVz4561RE{0Vo#aHg4PZ35Y+UO1`#Q!m4VuVDqU3Y1Fo=mtP=RR?BCf5o/7db1B**4hVFYn}!GI|R=C>v!AF,5,>0|*%Bw:>Z;*ACV41+(M#`3Ey.zc,"pSa~yzr}*e^+)"m)Q^xwT<RGrTipitLNhg#gfKfyyR[X(44x!|!6qM.SS"4yv^a]EL.n4N7;IaJH7_0PSZ%X?}nU*Xt+UMH`;t&:%2Z;r8]Nu`Thd@yzk)e,@B{(+1#6S}p:uf{.kGr}(eU5]$DlW:c_96A$&~5zRGi"$h{?ZJLpt[a*8BlkLcVgsJfgIU7+fly{EV`KrN}BF,:&>z(bWJ6O^$qW_Pr).XCp_R*^uj9b],XnOP(PNU7q]1[|bK5@KgKVb)4Ozxvyc5=:4od!u*G@ch)tuSf$d>I6i!61/10du`0nb8LKRZioSa^Rzy}6?`{vCfn`N;JRW<RGrQ5~"UOz{NwJmFE5.(MgDa(7*PjRB1nJmw2[]3Tph&JGx<ah9Nllth6!pXfV<ElU@l!48@rXfXYA/|j=.iC+HjL{ED_$8V);}.7BD5${aTCgSP$}L&+vHJYsgedu1]C!~O}q)<@0dk5bsT**&EQQ=zyjt6!66Y;]8"]@N}ls,Cb#^FQri/J|Uzav@=zuXMh^U)meGGY@HIH;MS!KX4nd+>piYWO;GW(FBZyzBQd,<)?tL<mfZ8k<F!@hQQ/WStN|o~UQD>mw$qrocBCpg/vjL.kgVc`z=#in&1/60XGF"N7:~JCT4laVpR{GrRfp>[a(O?,Sfb*an3616|[_((|XHZn^cuxDr[Q@]]&!(:Y`tt7MBH23o#CX3Eq+iMEVmaq)6vlgNy}MMFe}HXlQ@;QzuWJ#~.y(hTD5uH54N>fr)Q;>FBmdJmnf5lLkFdXU:+7Put]^89=E~/y$M3N_QnN+(LKrp4jLFX+,>Jbt*f#`<Ii",j=l8J?D+"((S;!x3pp/3co=R]>{55V<2VPY(7D!IIXs_ZO>H".bGRnIH1BidSy8~QGbC+sfMX~EPh*W)?~cf"*i;4I#g2mZ+l&]8Lo=s)![vAO`L$1Lk($_b4j`Ti:jPc)8U~7BffzGmeLDw6"x7AE_yu2n>[*%lfjet%$4?6fCJW:!$t+|G4Ib>4_Fz{qOR$uYUn$NHB93`<,y0:XM~))d*!ox:(y>gYc1H@3k2}oEX_~JVe%V$P!<%D=T#<iU,_<Y8SRd|)jp@a+db=L?.ZlAy1Kz(h]/l#Oy(mz;_mjaN]7=I+N[zX>p1F|YU7ev_9V!tANvKnjLioYJ"]#U~z#XuH>VB.S$!q>|q^w?#NdUzTTQdeC~Z1<wOVx}}7=cVGz!#1!u?[!?btLyK<f$BeDCz+$F?X3SMqCc_"=fQP0!T&JuZeAAc,K@B=):_L|Zei(_;Ko_Bkw=EmO9_e$Vbm<7jTE^F*,sJk.d_Mx5r#^eZ}h1H.So~+}WUE~<{!NtWk#G(^^}!?eb{|Y%)OhY^P?%`c}2|Br4t[4O_6^7`jg3)Fz&R}%CdOgq=5C@z5=0+RW|iNXH$(%NtU;<1!f1395iayN=|nJNS;<oI4<5v<u1O.$MrQkha09zV=n@SEjRl8St,V!|a)!,j*}5~p*P8%Lj~!{MxEaNw7$^hoZ|d4(IJq)3W[G&+70Rw:LxRLH#7+6%9zI{}7QMuumEy>s/jdU"mEn1Z$hT222eJ9wEwn^W$63CahTguh,Lh647f6GfR6hj]cvmYm2:WOtbHoF@7^GK45lj?kkyEyUXnbfNCCsG&3rRBN2KvEXi9Ruy+^XM{.ZL+5;IBgSSDyo$l{s#bmi/}$p=z}QrT<y9H,XPTY[+#HY;;d@]Um9FkU_&,.|D5y1,8"HgG.]W3sQ,*Qj4J`MZIx8@Fzhk{Crta=X%U3I&<l!3@Ps5q%9Bl{1F#Ws24D"Owju8Lh}lVO)K?yR$ZztkhQJU>}s]JV$zpYMJ6}]6}J%@@0qEMiZEHA1+B&({=U<~rz>cK:3l!oUpA"s#AV0AW)Stz4l{jPb4<EBYMS7FYJf_0D}4]1j:`LSv9JR<r]>naSGeOwT@)n]q]G$YKS[vhP~8O`g`p)]vpf`;tEZ8hsMP?zyc(tj^E;sup,+2@=o]*a<K9><jBo]NdIrcq2ZakANSht:/p]jk@h*Nb}}6<;7+DVbrHQ60E33ZhxRewDf3<>RQo}s$)7*!^j?0WJw3MGKb0;z05pZR(QS#v2%5RN[eC8gtLvj;Ly+we~AfWX?N?pw&?/cHsOj7tAF]eZsd.}~"!rK_~<8[,<aFj)qD^B@WmxJl&><1*UK~(_1AkR(U5UVDebXT:ub09l)$!!MEh4WsNyJ]JQGBL$+R,K73?^`6u3w(RoM}Bih$hs&3k1e/oH_1UddS)RM3}NRF=+aFG="*7:CXRVzftSrR1+B=zF<sHN>Uk>.6t^2VBB/1te$!X6n3v2`/faL1Rw~zOz2`kK^AJ"cxxLumJ]%kJ}w/w7Z!=u_zqqgKe0)RhfFTKW[lUSFcc<!v4x;dZOJ`+S_,4=0G(B&{LH26inaZ)xFI7GfK]F;<Fue[v+T^)w!$S^$J|rtfaz>LVYIY.H2s:%wA#"oK%*`Uf;s;Se]MX@1Q~y;c9ECX1d~||JOpH:R_!|=;?h[$tPU.uYq?(Yl;Ydn,r=/E$yW7&>2h2ddjZLBbo<U1*TkC9oS5"lHy.S(9j,m.4^+X%:cFd_0]F[:dkq#.$Yv6+!+BYo]dvGFYar1{xo02NIb7W(x6]}<pim]*`*5ggbVyl$|`mF,ST`W/R~+_IG/UjE5^8&su)_uJ;~5%k8)y*{+q0){HLhD}x72C]#nKCgQ8si5~Bv,Ln>DJL4GcFm1,._fU[q|CH;W(/R!!?7Cchie`=_33X$ynQH0;R_j$wJ5G^`3z*(6n+]rVB)AMMxV^d&V~q:2t/S#X{j7}w2N=ka>%9Mq%XB^!s3nvs|lXX,QEf*Q<dtawa$StN_HO%+BvQ31_/)a^,E(xWl{w5v{=kjtXqZ$492~[32N#XR9Yla=6,}[VWQH#C;F$HPRD*+:/fS`IU1?Gnl;t6?L.R@.U:A_|[9=E#Lt;EzhFX;)u0=mzp*%gu"4lXEf8#$)F@X$~+CJo~uOMmHeiue^|VD<6n"TX<[aojFVF|1?U&#*RO!)[LJa6IDmHx]R@<s~;u2erz@xm6L3C7o)A~5:Ef(EABy[oYEhL_%00YOXn#t1(tW~7G[V"?GT$(8,CaBx{>[Zpq)LY8TVOB|G<iRvOehWI&<Y?gpL!/{AK8g/.a"nR&=e%;Y[(ivfzPf(8=Ban,1.u!UvS^FX(2az9aV!Hda5M6gST=^b6hHR.}Or@&L2b,`cb3vgd@93Wt!QyRN(n=f6b{Y(w5+_MZ;tuU+f;r|g(^]LjDU8b.KvY8|cV;#@NDgRklhD>mV`j6}L3*9,0bl+Q|Jl]L0e3atkt:|KJtJ"wk2B,bR>3?]q41y)H#Z9b!Yp/&5lq1(o^hc3i"|4,Y1nFx3_;F6~1)<sp|P%WNc5G>+eAOsWd~_fO$FB{C/g_0mRT;xs[y+}QaK0O?^jR*)n&XQP~R8PXj5bd67b~*g_Pd:zxvM=7F3`hms?mt;0fttQ^hs}eTdqurR9b>QC<.s8kzEk,CW&5us{(xY^q#`4=vU{DAy~G[P`a#mgyD=@cnu?iJtm{f?(y:n+i/^O,?>1j;F%$zWCW<VM_=Xffmrl>*{9)l@$B#U2^!4}#<yU;7$RcR85J?)r>#<;Mi?#fg/34o0cU__G6KphNv.!5mwz,7c!"/m,yN92Nfc9Bx5ZQ_cLU@aj8v8)h.5}@r=tt1J=#~`2:{I`Q?!L1,W?>I^n?S|4$VaEYXb+ZMZQs,b7u5=8s81Uy0<>?j?8jZV}&f,_ty$F]&!pdU=si%X?@/izB19b551C!x>l?mkpw2Bac|<0$vt:cB>.Amo[j,#q"mE=U@HFez.*aH*Qv>pZd,+@#5"sZ?KwK(;[@M1Hl6X>#{ACz&4MJj2S9|,S~>{FUKGJ}B0WCyZC6nlctC7+xg1=)2U=Yim^/i8C3VDWDZ`bQwl6c~G!x{]*Z]1Li]FIF)zr?MS^qET@Xo&:zzs5`4~#(21<Ps.7Sy+P*D?"zjM|oCztv6qEK}0(9WTqLXk{C;Z^fiR^!Up$tcOO~[[9]3~eEyzsCDyX.;"h:q0qo{ULWD0$qP[45x#55f+|+H+Oe5S1TT9J{~RIQRTnh;)v$tL=#N07oD9QQ#|{{(wQb*2{qu8PtYM{]?kDV?07Vl>KwFr/7ODZi@C@j(Lu%j",9Yx(jXid0}1Qfa@,G@n1=c}5":8)7H/,XEY{5sT!.7m(L}:o*+Wh`U:#tRg{BL)>,3!_U7/lyu2~M`sr4%CP1[dryu$SvB0dsPX:eaUe)Lbx]6wSa~>2>::;%JZ+RxFon$w,l<jQz4"RZ$47Cjk{BI(p>jC@C7Cl#|E3+8n|=yi_$lH%&g{#i)f[N,gQm(QCvo;!ap)ThP%cdzHpYEnA2%9hb]#3:SFuw[Nm+ve1PLda+JB~9g]?mnKbNkE)*dZ+b8DV2g83CGHp]L!"{94H@LTtBeY=fHaNQ1jJMa8^[1S<W]rYCmXGGcB^6OMnCLnF5t"r^(3e(50siYyJ"NZ=&E8*]`^fj0nK&dj/AGl=tlnaNF98r9jD]nb@e<f7,%xv8#g$0GNlEZ67H#>/!vV.#EP40Z^}Y^(qwa&%RC}8"0XjGLnsj`N<i#v|<(?{:sm9;bt!">>}RSWYy#]wu|643SP+s^vbipR+=Y<i[rhv++8V9Ri9bNIP(&O5c<T@EYaq/A!RkNyy&GC)0]>,]WBsFyWH8%`,yz];^EF.j6Hy.?]+`VU185Jc_v4A.Tu:9$&`0RC!s!C3y6YYlOvHgIh]/ZQ:xr1vBv_wIu$u];^x,RD!KIb]]zb,`;e/;s9+$3WtUog+bbAW7YFu!C_|1^lxDa.Vm7GK+9i|o;|B88yvh|pDSS{gFld{Yvf:q.vrSzR(2G06.`7yP9~m{wB&t4as*/Vg}M+tJmo*p/}D<*./F!c,>oam/oDzj*Dlpl&u3PaDcLI9|0sU%k%P3~%;PW$4FT#Ay`"/y=Xq]`r!%5"(~G}osS,Rkg4q[aOwE`P3QJ[3C<t3U|f1Hl"NVzkpvxAD+X:H=peC&Fv?Mu3t)IO%,iv02rntl?2No+78*r}q|/9B~|nLK0x2WiE]6Z)5c}OSAi~.=h^o"]T)Ne<Hp"r,pe!|%*ad?.hA)rtzM^^K#ku0<4An4?YG]FI.}`4w4^W6ch&$bRd%]kyfD(x[hHj,?gzhIoxbKWYv7,lHD:[zGVZ^O${?|jRuJj:WGCg}T$OHR0Gg_|^be|2#lLT`lpLXy7379+{Zh7c`Wy.h^d4bZ|u7Ton.lzxa_QC9[MS)@j_f2U__E)E@v3)<CNuZY?`M@OPWhj04qUzCk4EO(+UVjBb__O$cw;UTP%U++=^gcle<Nbw6Z]:ED5]jwn/(R6uRtC}N<R9ZHP]MN_Q]FYa?b*>WmP"e1ESw`:}n87#qH;~.FX785C2c~3BYZ5ndJOoo=!1oZ84R`P@r5WUm[IS!>g#6^rB?kr9,A%>ZDE:ryYpsKd~@U,t4TN32oFl6xKJfOx*fHEmGyV<62e^m<>I%[Ge#?GHpqf^).>t&NYxs`bs(YR<|;#%F!JD<93Oppt$ik8Y)J*>o64`H%@#(S%V(E3~PqlY|kU:CYC0,Ul|Z+MyVj*8OSLwx@^oO;I6?r?%W*s5f)KU!O2+BBw;osU>c7V/v8M2Tw8|b)mCARd_Q*.fTL^6RS?r{Q4@quCEm#H^m*eL.SDV9*34vrfvu]@l0(EmSjQX`G5<T[<hW&7[b@GnG$DRO$Z.i/oL*Q7OF++70*3M|=BQXe(chL;MeUX~^OW,tXD&zvOCh]Y0t^7$qun;,LarN<p{0D`4`<!FB$V=~ph)5Ess(=<,7+O%$9S?c!@Zh?M{w3&IsgJS9P*%k(Qmf9WTG_tlF{IJ%YJx=$s/::iUJG[UQW"d`ra2|*zDD=Sr"fKaZKDkFU86G1bg#^3s*|j7S,fZDPF=,gLsMJiF)j>M,*`*/sCKb+z%)e2,P7"N]Pb*t&oKj;9N7"]mM]:*2X?}RVFRZJd;]%I`C`0fbiq4_n#@rZM3`"OBTfMpo]W[]%vH=}tt>lZ6MzV7Bo&quhzP^Cmi!JXLib53j+vx0ap}0`:D4X7sCOY?C8JKyL!^R/t3viajdQ&E9ZpPh`1gMa!n+q,*!&Dom:RAuDMk1f(aFk[:,17Qz.m"}7_=#T|5O]EkIk[Q@bPk2nOqKxadFYm&/YC`[1ks/6uLo@5Hi^+PH1uPXmo7Ase5P9bVzx7p0xx=4HpVdmWOz=6Vm.}^OH;p0k+[6S)Aow7poR;w^_yJCM)([^q"K*X24a|UU@)Hi@`pV1F?L)[9s=Jp?V7Vq&K?X{y15C`j9k,n>S`k843@`Hb$^oq3]";G%_*0>AvbX9mzW"23)%TYG>Vm3DUY^l?:?;oxC)Qh;a1qwSe,y4jzjjIo`w4@1cR"8BOYc(m.,?|+EV>sr::f4aD,cQ~$]|Z$)7^fqGE4atNJuzDk=uZgRl6_/G>a3mG(es:I5Y(izChSzwTkoDG@}@qgW7wu<D{)m]oE)=VLb2sTO"CX)wGH1b|Y0*,AiYW|$vrywtG`3U:?nXQLV#P94HPg/VIQ_Chhbs0q_!K3qzcvP3sfwmkZjZ%>`Lht"&tT7v=~f7paP"?C_{ut*[Nqc@u*2Wz?A4,?2d;+Rey&yzitC`Z);^(hBswm"%W%uIJ9TqdD&cP!Ezp*3;;*MsZ#Syr;rMy63nb/_*U~mS&pprVY4tJg/~{[5&`QjU8"^_NKSzkz];Bet|<ou`{_<=mh|d/q}wGBJvYIwVkG#C2)%uCS?xP~+$D))L@Owq,zQM&0J!RvCmXrHw!,d*pi1J%oshLoSf/G_X<jzK8"&m?So2,7ZEUY8~QQvT~8Et7Gfs)@Q_(71>;fy(k%Ks+4@@74N#1aUi.Ep!a<Vj=T@G+(B2b2HXD%_d24[pMszi5@QBH<7}QCnrMA5o!dj]gm&8"tExhml;WEnt[6IZ4qS5?].Ke.fHrAX[g0jB&obO;Uf_Rr6T]G(te|DwEX8502RiLNBoJvZ/Y_l*O~jIdL<3:Iodf]X{W?u98milz/RY6jNw1.3FSu83;>OzP#v9[0G|<kN%7$i9%UEcw1!sZWErwt/Ach[t,R?V.x]rQqqV9YO9BN_VriZH5L/p<zY;#:+_a4p^30<~L0%8Xy)LU)61YA1|.LN[%!E={xC2V(g$^U,1zr,?Le#GRn0L#PG@&kc:VJ(;urJf04Wu;i}y~D,ey(Q%f[|feXQufXt|O4Pbf,(t4&g1x3VvodoPzy`Gyw1M|;W:`eQm[XB^FV:u{UpCqB{nj?Bv4o"oW,c>Lm6ncg~0in=1R#$)pfctKNxTV^y6vWP^>R_D%R.P=>af!No5dB0@&IdV?UA4WM)eeq7}Z%mo.tI::w_(e@oSr~eoE1@CISjSOlm$hl^I0)}_XuGZ9Rmc+o}M6MMOmx4k4zV~1_{n=,v6<t&7&E1YqZ)9(8x?nz`O|9Q~Rgt?xDzV(YGXlxwZ:p7_c?I(3CE*@X`cdW$.,rg<SzFo|BMF@"P"wypx8,;L4HO<:VtzI6N/mUS)j~2^:M<z/*6(FAQ`,ot9EJQZxYR9FuX2@(XZDO<<V`Wle0bK8^5x[zjiCY,BD;F@#m/egeXo1%SxA3)rpl$^XT(+b0B)7hlwO`z+%|m/YeQs|7,o:1]M^<Et!}C[bK)>y?o)ICy?7Y`jzV_!m2P):s*>wStzfboIDtF!Ov/%&4R>FZf4MNf#0/+oZtYr&6u,8Lg.%nAey~BB!2MM(v2kd2u<g~Yj^r!*kEwW4+><EV`@B+un{k8REu[M7d~daII0TxjVAdEHUMBcx%SGUMc+%jaLaF<"hYzJ{@0k%cLrjL>+COcJ`A^qM7(m{IkWG;huJqP{_J@{@sd]8`O>w:2gbFx9Cat&@EwaLEd+zg1!W7vr6NK/2:ylbJwhmE,{wG#Az;y;2YKnR`QhDTN"1,]&q,v@Lacquv^k<NCq@iHYD#V;iR<8H#D*/9t5ZEjRj}t_rFL@CW*HnwfsWOz#?eG_e%o9pr3uW]{ugG`gCjRW[Oo>kqVwXaf]9=EetRQ[{b)r*{_7gQU=36(WjA#e)^m^;BGPNT?>&d{WiRr8%hq`t!wB)QutN4ezDa=)T6]3WLab{2F230d48h(Y,`1eo@Tjw5y7|W)W2e(^/uC0c)%N_XDbkI8HZthI*~yJh[i#lur;a*h_o]>Dq{Eg*vK"p|Yok8=ooRt:KZ/.keYRwszqPeSJVZWfbsjsf#`pgy)3cjfmKHU@(M5of!eAxxVS*Qc).[,4m,OnT>?WNvw/apT[cVAMa9wfLtt+Q2|`?FHk?hWm_:?H0D0}PGWy+*c#Pw.PLx%[fuHvQgL%HA(&Dm:F6qw~jht_QeZp0HfG{_Qiw99!6sW|qx!nMW@>N7Nej[fjC%3I|bPETD3)%j,va.c$C)a^k=5<a&qGeV=BuQ1Sf?bL/xPo1VDdBQZE]5vvKW${E{hUg@N?:QFc6X/oNu<vT[Mp:SULNTRneISF9o*`6)^kisT2Ppk;0}TFXZBL=cam};RLq4Pd6<s#mviDq"eF=W..N!+[&bGA:Y(B0CcM.odS`HSqn*P7ev,9t`b6PR*z#U1=3MMr@C"jN#Cj8b;q)i<rNOC9<ii$v15,4o[TyVHd*kKM/h(O$!s+d?T*ic6PJdi7vpWVc6[4)ko;pP2`2Y@CA>$eZ<utnw@jb1V`YQjm}/y.%.q9A46_!(dth]9N!Eun$f.%2"mvNB;"4,qeQ|~ek&GIk8I!B[d9IY|J0xo+kC:.~hwBga2lLe!@J..Tm{!zwbQH9JS%(c#nLQ["^E;#A(fzvkT9Xqz+cBOY:&O+8Lh..B%%$9w}OBV}.e)VK??Lxs]wgeoN26,O<x0XNefr[Sd*t`LnGuN]H*(8wq57KPH,hpz_[%T4Y7U;QWtHQL)t#e>5O.`:@/{`ynS@<LP*hEIhddyY!~j[dzz/J,"5qI1Evd5d[lWUc)Y<Ugv_>rzGBXq>fDle2O8eCZOoDQ_8|ty*5l8tZbQZ3cN&~{f42`lz@$~jd=e&iI|kyfaF>%!e&b9O(PkR"BBKFs~54_sM_<McC8)D.9|;^8#eluzj[uM8:Sw7I!_#5r(gzP.R:af:[@AORRw"x:Kvu!bjiqTL}Fp&uWWYad=]8X=BJaA}?Cx*+N"n^4>mpT,Q~AZTP26NjbW+t.p|a<r[~s%e+lxKNa_Ik3Kw27b9OO7<o<S)}~7%7$G+N;+Tv{zd|``ipN5=l1S7Q#oTr@VXY+AM!+FX!p)BY/T^2%n!G.IDb]SCNw!hX*Q~}cF5f]CIzieH*^)TXyX!gZWitVM$X5e5^6Fm{$]XlA|o0,}f1dbXGiO>kDxRBQO=[Yj@xtGs34Wf6IHARRT:p^}9N[k<jhovtF!d=aSlSXXE~H]KG4tw!}x>ARm+,HgURgp^9<2JHK%:)R+/,T0.63mT~Fg;ijHmjcR:74Ww:,O;Hc[(BN>RX?)UvAY}.lm}1cc22E~AyFj*G!tjSx1QvU]ivU*XJuj^CbgA#oq?ZG1<O!GGw1S7~OWTS,B"I?VH8vjw*2DW~1GCI$;vkYA?vic>KV0QW0pa&OetCOb/?ji"jW6lX"c0;+~#a)sap>KsX{uHqG16wWdxTks*SQaO..XX{i?k!C>fz_oT$>JQnECGj3t7lIz5B.))k9N&XWZI.w9f0SjH!`fQ~AgmT0qB%125ecuvH0m%(Zr:^}nKm8hdxye~z;y^P{cs%Cn_jgL1C||=RXOkl)OyX;mNr>A:jGX%~qkV,L3c;1oIU,p<Xi21R{~}6<+:6Md=u/!8/}<b^+E]>M;]WX33jCuaUaX>YI.QIrCY0_!3v>&$~jyB?93Pj!|xSXGyQD275S!FGvQv)+Em]H)uZzW!&7()}]U"!hruooTC<wbm3nn`S|?FSK<J;>6u+.Or|/[nqqys"Wp.E(>8:Ux~Wsh:O~%ak$]11]pc9=N3y__d$4|4gZoN(vT=qEFj)XBB15cMPQt|G_cWl|GK/Al"TIYRvdM9Oo5.s+]E}cs(r`m`.m/}T3._rLK<KV[qrQ`B2y@Ys8lb[0uR},]F}y]2_ni^I5K;+2JZT`l+C/0)zp,Ey^+QZE=T%Ohz,2B^o31]d>?j$=G5`2+I>7wgvmw[HcugMDd?blviyY9&}g7TG1o[RfL@d6H/2&#KU0`SIhZ6g@gD*V4,`0joZb.~EEh4H)cUU}0ykI=d?J%zRO+0xQlHUmi<M(w|o<Di:9u8p)u|!7f9:!6},YFme[9^dzTdxmW2)u[+I*/Qj:J(l,k{n}!SF][XqlQ63E|bN}=$IX@5d#N_|]7J&xG|SSn7)"1xZEhX1D.k7$I@j#+CPzC%h.zE0KK8RZhLQVwF[D"mG8OH0>!z.)Y5KVZCM{Jt"Z)h)EepZRIo41iQmsn4dI;P()uk~A<08>=%s!rrD4U".rNakp{kdmEGK=dE~_=Pi2CW+P?"$w"eG[v:=xN}gG~Jf>3KPM@l?1Zz;^R%yjop^++m$(^RGwY{We,|P~w5N5s&My7cv/T8aZNGOPS*Hk:eKB_A_VlT>%vePCYs>b#]N*!{exPH[dcU)%8FfoN:behweIjKpk~YZ#dD|X|03lI<b6K.t$8&zTX9V#(@R?*Oxx)/WUc?>PLk<7aRYEV^Qxp=[!i%d5`fr43rX/IppV6|Z$j",<13?uqiHHb`hc[{(XmkcpmMi0:(:(sk+c=j4Jp~t.u2`ALS~:ch4Wp^Xh]DyzQJgWo~"U|`BT5x1Q/PYtUS9ALo.=Ja*%RkS{!D,5z%_O7pPbxDyUu|.T=;o&}UO!qHc!mqk^FOB^5oEv)?h<AKnoxOQ<GlTWS=V}L%3;/tH.[8PixHq{VW?ueWMS?KWVTvoq6:QFr>{JkWMX,>GMe}r*[Vf7:rDJUse%R8kS`fxp,2)he0Ie@%5`Fti.i$m6kUZy:MEq<K@}6u3u{F34*bXjrG=3xXi5=R6<iLw|^|3?/+HyO1*NK$K|MMG4dp]0@+1`~"&H:aJT[i$2&_za^Og/28>gseF;hQ9sZTbb4r0p`bd){J[Bj4c2O22{6(V~1|NI8z_I9pJwi+8R#>|MS]VYumd:Ou;422>b|NE$#6a4]~Cg/WuAKD*KJPe7`B1"?FC~0k.Pn/?R7s9pt*5*=R%dbR/@hLOf:xITUq16C5dNO36ygryeY>PL%PFqs:fs]Q;S$@[nCvVr96/+l8d4,}&m2F@Pz`;^HRNI7VnyJj!7F={DewajrPl8eRo0S40ESl9g/pS8awkNFl65_d4x;%cO5_qJ:<Q64Qj&sywl;<1:Z0@}Xwp2vB8H,UgooNw1vjwQO#"Z)(NkD`h*3~O|d{o]g1@h*mEVQj0EIAzbh{MdFb|+QFl80]6X<cohE`@4j[w;C&1W1BY~sf(rx&@KUl&Wd2Ze*z=q@0p8[5!u3s9+e#%YMg6vaaYoeM1P[W_s5<uvuTQpc?SIFBQfE=gup:eWDTZOTyRiXxHAH4d;)0lo0x59^+WUL.PB^W@zl[0b$+(=K3P,o|2:od#H3dLyeUp{vrTuR3%Fo[d[.qOU[UtY}Sh8d:n^$U!U,JCVwG*z84YV&Pv?LorpKn7jd<]AE!q!KaPfLL}OSQOx4@dd`2p_JVv?:.NK@r7bf@[Bz@+|,`.>8FyxFInwTbh2wCWV3w.xBR=E(.2aC0^zQ^N`dQa`j}UAmsE73PN|64Qrgk%ii:4$DB.%I=Ik:PH3*opreo<I[v;Shm`.CsTb*.w%*c+JZ.+*=JR}G4#jI_>BYJfe2)qZvWLJ,~*L3|TbZ[Z1tSM(=E4]WYW!pDEXKTNH^0(>wci&nzKeQ:OQ+n%D"Zx#_!hkb8A?Y6+LdeL`4WO^2LhQa_!I%qPLx<HK(Ey<w?T72+["om,O7mfd8y(1hDLt"r]q{Z!zhI+P/4]T/y:.e7,G>QGn%Pg6>%1qG`*1Xn0Ddb8k,^[]w6%xemS`[Hif?t$pIM^5lLW<G"^E8B[GRjZpZUOAkk:C)EoIl(LpIO0u3Q]W/4W`|LT:/]84kOo1d:/AP$BBlXa`1MZ[(1En$b2U}m$;t:0Fkd%R@[Fq;YFlZvpHjv/KzH%6YKOuo/{q^d!A#)ezf):cCfTDw({]f4TaN(,=Q7;zf]Xk!Dd^Ir!tWko@Db4vHa[Z/1><<vJ4d";D#7i}y@@dWep:p1NBs)DrtOy]|lS]p6{g9t)tBm53}<[qbjZ[2,&G*oltf#"k?[QxgbLP.rvE(B)gyn:G|t$b0hw,lD]b$?E&m(>KNc.fA=v?DMcE}^LC]oH*pw}P+d`KVr7_*^,(e2am9G#$)7WS2obNYXtaJQuy6L)RU&rvN%ovLa0)bs]|e2xD9ie.,>7[J%rDf0AlSIE1Ulz.RYkt?R*zV0%(t~}Mn3+)o]b*>;kNRWyqYCKWj1V0S(LG#pe9ope0&yR+#R;Z%d0H{9l>Df@c`WX>{z=RvH3iZTgeyO$m5aYjHmx_t+Na4:!3&WoA_AyLQpoM:js%Tdom*TCI|rJD4U~**ai?;:p!<{hHs9u_98?BNAM/F3:tEVJj[GyNd=$V}PP7Vwepraz9?c0{3N~D`=w]Ef]h9E.G%[gh.X,1%tG?K]8W*I*7zQv~s4Zui4wo2BAJ?b8qI]xBw4IUp16APfaMwsxfH_MB*[Lqyjy}LR[uDZWLMR2NJ,pXsD&n$&Gky+^>1[[gq`i>zB;qeokE{O/#fgc`|eK$jNMcV3.7ywBoOmIj;XF$k&S1hawR>Wb*DhQ]+o%k"5XDLGD.u%Zhwt})Tmcf+d/a8`gMU}fn_])9o&[b+>0ek7~D,AcCrP@0&WQ/Uc2:vX/nwUpdX>b/Iu)w@FuhdOt*_JhF8&DD0NmU1MKgB;(3?fcLgFSW",vD1l_ktEn`ffj#UecD7#yURb4O,z(OS4e,ZWgxgD@w=Zlc/Wh$%]Xk{;u/X[WNWZ;EVB/g53zj"Zhz7=gnLOI)C]eM@lM}/""s)7bn_XX1b.._s44u>qirP>NqRpmEJy{TKA*I1~h&,dz,zlo}jr%)YSY?t5*]WC0GUCdfJ^je:@E=IY1IP|*/_=h0zC4o+!4z[{q;{:BodZ~L?#beKp,HqI9KYUd]?RZ"|>{jR=U8p#D4Zda1qT+rECc<NrXO|Tx0a!>/7ZX_dujCUPO42K5mxO*fonq#`<aF`}=f"JN/]f?*Ca/^nMLfMK.=t;1s:<+~L7d"B]WFH!Kd>AUlK/u;=ZGHQ`RY4agc9Z"tl^6!K2F{euzlLd@aBsHQkk/JYxM;gU+4+7Iw&8b#6mESq2*UjV#VdSY3;E=+{1WC"w+pGYFV4FNJSOaCirnch4.&<A`NU|;Z.6yMXCsO*@.B/.WH7,=5>,EdM&>J:MY8uxU]Yj<fykfkph_JSZY?@}B~C@L~sfv5s]eAw?(`.1N,h@gpMmW(.qw$q%!;?od3hO5IwgD]ZLX|(9yk^(PWQWbmX(Zlr*o$d%%Uw:t0pCV#tFqMN)Z.qzdT.19TFe!Cy,DNd)${vQB0CqWxRn+",PcVo:n%YvOAOK~q=98"9+WpOTr%b7w4xUzxyJ"qd!_#kh8qA{9`aoqqE<6cJg8JuN8e+U!DWZ;&MS"$7x]@`R:BKuR`fkl$M/XSVQ]668^hq@m(J~a[KR$jQ??/FrXe}_X<)_Di}lM?#ZNQ%D{n;34)C:[j(}s3j3JxwlRCcb@w{Cy(@g},imm8@|givFz])P&NQnjQQUgr_O[R&ecD@5a<lqC%*?)/mIyvP.x_Vqv&Ra0EYk|8CkGNV#:aKJlmGuBthB)4d_BnQsn5RI*LG9t;#y`cH[e]1J=ulPzYq.:&9+8g^bq}vP=BI4=?ZVGIAj$?BON|hmbkux_zz0B41QMKKA,(BP:ggsaG%`)j?>>`0F=.Lq{VH2cL~tb)ic&k%>DGKOp`RprPHCyRyypC*Y8j#z_?TPr_6Y>q}qC+>cQUC,vQ(RkEy3#zdzYCG|1]fkO2wmbY.LyF7kppYv!0Uoz!3G3)4bI_UZg{oIaFM{Zz)UITtW*~L5rjNpnPe55sMO_/lF34K_pLoCRoMOLcGj:.+|XM:}k5Nx*Vjz1}~@TWje~Ng?GRGCBz~3Jl/&O:7}*K7`LKmB{k4{s4:zq*&1@S^+mt{%pDc=lx%O:GglxT8mcq~(}P]{}bm>#Xll08y@9<i3sIandUbV`uvoYJ];&l<Mr/MhD7KSFcVXMSO_WYpYL*+;T:TY1qP@}V/NE@>pa&T>cOuStX]Wmn<XizzR<Yboiu~ZmfZ,IwE{3C(;>#ScOm+*1Kzk!pX.Ir@^n56st}P0<5,c$CF>$LR}KQmffw.vKC`88l.+2/ne{:d@64_M8xsm]N4kl4YD__L#*JZ`_"l$uW}10HjB^fP9mb(fH~2aoPnjNPm`&Qr+yN]fmDvdzRg6)Oynwg3:DQh3m_v8(e#tMPL9BICghwK=Q/Ca0FqEI!f3`^nsn{zRD@0_/Dp(~JB*}uc,w_4f](Mkp[IC?so@[oj]<MX_NH=M#F+Jd8^z;)[)&}eFtF/R/+s=D)0i?T[ycmKkF=o!.R%,S0L1XdL*_.;rsH@]T|br<w%F$_]_0^nI7y{nI~r(%Dy1lI^@j7Omrl=UHGZOmuR:@Un>C2@kGJ_#UR)Dp1F9]lUw<RW:|wGXz!s)Z0z90"|pg$d|S[TrVrHWrOC:qjzf""i$U&I{hGqJ#yW7P9?qi[wYs0)<K7JeaMtHJxnlmGmnI@^H<4*G2x1Io66gc)<aRKW5yhEoC2VpN+T#MNr`hox1DLpggBwWd67oX~Bb9<;6f7C~a1D(Qjg:siF5>MqA?Ir:HZ*}Y+&[V9m;6%,4J7&(`d2,Bb45sa2*[W&:c>>!2ygoRJi5D{e!dt*0R0>2GGdJ#)~8>U.DaF@b>|V%ySiGD4_@dzWbA`/0sstPFsZ#Qn}eJ~S,zu@#S6],&Zu"()tx)*kcSbgq1=zfHpHx%u,4#*]4S?"4aJMZ4Rww{G"3?%$Am"A*L*<X|}:AZDitWI1[%cacB8JPK+?6IG[2le/F{K&%2*[}G|4`7i_WRx}>J2M+HM!fO{Y}MO<U^+mB<SoxR@Oj]sImsn,YJ^HWdi!PG(ztnTkn?s>t;$j5$5_`LH[JMF:6]p&,Fr2gt6v#C~+M_f2V?bN]!+n)zKdaXzc?PD~uYc:F;Z@hIzq^vqLSqRdsCa3"MEyCE>g<Iiwcx3E=Rr{"oA?Y"=Zj|fD7iyO!E;Eh*f95lD!HVI)N_(}z)1%Z6kM*p#Z$;1|rDgklGvwLK;var<5kPg0@T_Sti/HcPlreyq$RwqbYr:kh`)o#PeO^9%e@4S]BZ=Sru)x?+Fd)%H`NHwr{R@XQJ)oC}BeBJjK6EEuE=+<j0h4e*P=E}bkGKY5F=W[~~6@cw>;Iwr?ohOiVMvPD;k=mQKL3X+NJ.zgg(f$hS0N;*I7udC5nHEt>cSOSK74ku+hy&Th.^)eO&OzLL(6d_&==79p6J%01L!nL]5?%0{<t_B_~fOIT=c/&bn.`@4lIgB>i%iCQ&3]ct.4OecXgVEi"|qi1FaO9#U!?(j,ufvYrCPHcR`y}qDa"YFlt*`B5YqLn`)*{UC~8e[x!2=LTdetEp%hi&##Q[{zRZhJ>?n$*UkQ>=LGUHy!Yd9u~#H.F^=6m0sj;Yyy*w4|&fA0pKJ?VXU/B!#ol%y+l*s|xiHPwGJgp5rE(Y?4_{Y&XlAQvLi(k2OOth`)kSe#r#<b_q|,^bDID#r6RwwW2[QV]D+oKZQ7LW9B)6e@>GR0dGhDrDg|3iA@XmeG(*[!u/7#B<h$.9|KGn8E{0|fBdaW>kNH6Z2$Bca+unj[s[|V#joc(L>E.f=wT84syxZ/g2l@ktI=!kHuKm*`9IMcYfjC11fF1Nkcbji|gKo7Xc;>MDn%*3H,QxW$|3Fer2_+1#;ME]%z_g9$pZqd"`Ci?GQ"*5@E:;Yw[i^mwoWK~][M4i)7E{w[$}g^Q(XGs!s%zzkXhKI`e)D$rqWpp%.fJ;,E[OyPZ{5Hs{]!SuS{E_DM/iw"@9`E&O/>h=ckPraq<o$)s#bpC}2Mos)UQ0X3JY#Z67duS[xsE30Nm{co&X]<tL(2Xi~B(x5_O"iB|`r(;/KH>:)tmD"CKH=[f^LJbbe1pWyXhkh:^Ke36<>=HJ{xdK2NMlFZ%nh0WE2Nnc41.("/8m+Bp6eWqJVfLfAmG#L.,W@4PF{e,M(6r?kUaS.8EmV7mR_?=D^($BRsTj(Enr]i@mtyf;je9:3Bov=jA1@IukTOr~C93!*_a66C(19*p1Px76Mo5Yx#<F5H6UHh<|(fv6l+d3}U_]c=~EC/~fCCQL)rdo16AIHzGnPP@iC{+ID[0t9EHLuM,GK._>"f$r5>FZ&&IsQ}U;}1U4|N4H2/6@D?CdDwHi>V}(s,g8.J0GuJjLP|j*d_hnzn*@wW.{=K)}FIZ.#/f(ExoQ#,f"rO%#Ux3z:KJ./hWpw43#S>}>pcMio6.]PgK]WI7lA:bRXEOCkyLG{5[@oIL!X($wR)FT/UG*a0_@vgeMVC80t:XJ>~<h303it%k|P~jzc4sS(fn:z^Rn7+`clA0I1A9dN4xXrIq5[ZRf,H%sqx1C8&UK6G:4cH^iPJVV>8KOd3U*K:?;i4YT>qcP&ehgAZ,~|!YDiPO8=iotuO00>}eh*)y+vSNf:B_)W?+Q~Uo/pM.a&!.w4COf(miV1h{kNB"[NHkuhfWuE`51ohk],X;()m1}^Ya!9v?m(hKUy$ZCg2Df1wJVY[:neZg}6.B1_N{cSzP#}TWaocX,vec{^)UT~VnhimJq%tQ+z?hG_Yd)~}q^YPR~yI0pB0mMSh15G}Vs"oJ+n?S20fU8M/JQ?["M#Gn:Z@jb:C<S[|)8]K<4DXoh]C@RXJ#Pa&J<T*|aRF"`Hr}t+5aL$iA)9JKZ.G*Rsx0?tNZ(_PQz9O{@VWkZC4m&.}_:$WD/)?iO6]"$|r3WD<FLJtisd[?r;dBkZz,+Faxj^<@a9^nZi6m_}U`e>hRPqWKvuur?rL!CK*~&w&]I`QoozLw+LFGIlXI2o!<Z@Z#1Im}NNsh4QcHf1NGWI(DPP@YfpRA,fNdx31l0TzREKFpq}Txxx3z]M_D{Rw{F#1[M]{:=UmQ^A[Qqc%V!!mluqV!0nN#nB!$f*lS!%F:o~z<r:rb,;@HBs^swKMk10OLB8v+U0=Muc?g5QCevK1TOFZ+QqdJq7uNilrIyPNjIi,kULGv6?1}373eue,+qj}A($dw5}x?lb,Q1z);~7=&P5e3_6TKtQkfEQwI{VsHmWw^.*@yGtcDvhf6ne{!8tO*X`!;L:VjG|EMPBD&#V2k1ucN}2?JMzx:~czliz54`Som[O(!:FDp[%(yjYLR$Dq8g,5?0%?qeIGYK/PpC7Yd`R?&Vbwc2V`&HYX(+2R>kVYXqzX{|dG5/&TxKt$hm<Gy`&;z7#q!+]cls,#bX[5rqU`~u6JBV"O/Q$m*<NQO=ma:9At0NTBQ,I*@&4G[@4Fq[Fu._e5wXNO(hgV8I&?Y7x$6/}j2>T&V$c5A[X+0<^kI,ys.kw$`Fq3"ji$KtT]926[CzBp)b&N?oO&!QWuWyP?KVvJ#Ik>.$MQcN,iu)etm4ME;4@^f?3L63*eO|cWRCD`Ki%s:`HG?4xxg2}|lh%v:$0t1i_rIgTcrOzYifl|Y8F[9m2dH$o5f3F_"gnB<Lo8H@Tu<JpGD_&Au>x5+U`Lc`o?P@?IiW3|I.ghV5&</zbA%%h;$MnU"Rg}C7]5RUEq(Rx7i3>H,bOO^X%zRMgoPr>Cq0l>}La1Voe*w)Wt9UT=WSIMW=~u)V?4IG%C}i@H``.gf<9a7QY!~J@UZE`NTD:g#@e$9h7=9%??0BUM|J1Zs%Cx5!#Y?L{er#.M9>R,fA`{CbX*h.6bcyR7k)PH*g0$oFMtQ="36:+@RD*M6cNTMz]0}.m,~o.7oJAphY)vyf,f@Hl3?YJ<>4j0[>CY;paCrXE0QZt.r8kIIlxw*`:eTEd!#(EST50,Y#P2t5)I5+yishYD@M[]eQww,=>R50>_`T1{w4Y~R5HP)_3vND_tct;Z0nE"SBKS@WYxi:j%23u+VM_uC(sU;Ac*2>Vst]v"Zc[Sx}y0x<?z6VdlCoYy|&AO2PV=yyaxtok7?bLKj#`%#88|FGtrs<,)Q71(l/O*SjPYt#R%TSA[)pe;aax2;vr3F7tp|uFKraIR7d/mw2u4_OhV%n59I@|,3afCA!Mo(y2`fe`RKE9dys#WbZ~`>Lhmhu3u$nXh}VY*<d(>`~Q1*_lE5jSXbg}&yL:yw[lv#zam"hr5$+RA1M}t<z3GJD$5QBS)9QUtA#Nr,DIom<76x5R*MtHJPN/NC*M&L9/79I}U?|v[j~!te`_sWpB!%1FmUK/"MC:(MsP7]:|)CqD}p}T5]uboua;>%%ZwRQioVWo)W)u_@$C/iwdg#BF54MV%#rIr@*O5ym$0Ag=GD.V`7Cm?J^0GIvOcsN~|UI$m2IT[uO$jM3Z=p}sGrWkM:wJj,fg?)n^q0g9Z_fL2][y[K!+903G+,]RBuaQT~2nq9Si<]f&NH=Imp`Sd]{hl^%:H46t7W^s&.z)O_XE3u*sbEWPO(/mY:uif`x]H=[LuO.%8H#7WYDt;IOh/*=]Fv3r~VYmu(t[@:3KN=qPWCI#%Ig%:|7#twMTnU&PY!a6L(N3fN)M$&w}GAL|*4dh/LlqB^%p2.e,WqxD22}3|=+IAUs(hfI#"PbgU{3fQI}u6#/M?G?*L+UXS0U@aZ2{zVe!:za<,#2)]S1sg^Fr<(cG5pPT@8.It$)tjei:93j(G[*,sJM}6kS~6Gv|yR9i_k<t<FrjUa>I>H_[F4$8xG9"sboG6[>D>:[cdIM>fe?8BG4stW:P{.h1;/u1xVH,OXPby!7$hMZ0Xj7c",3=0Rgf{ZEl_@P=[2zA*u*ZOYQwwuQWQ*M1|=a}`vbW8uf"Xl%j$Rlba/)"q+zHzql#^bK`Xy&g9]E6D+3cYICbcu8*|y{!W)Dm7OePj%~8*3=gXin%eJlBx+|/sn3~&Q=Llvc""Kh:99.)nkId]B7aG:%Rq*|@x~,>!Qn%(fS[_l3:GxT%7cs:(M~:KaN{gjSv._UviC?CZ~$SX]:>6`F.LE$g$tS[9;`qDmHA2fZg_N=%Ek.~a5>1OD!|gWMjNMfl|"5SXB)BM.4x_HJ@#Uzd!^Iwv>m6=sU;Coe6p0Q`7t;=FC%ga/Y0CrJ?DtNepnzyVa.+Zr&cF"k)@>COf_Yfo:Gj3h?97IW0/_p^)=}&|0krm2D>^qg*j+){B.?~P|3+B[Cs%2F,lt%f#EL@Uj"m0(tOy6CqhCanzK8njX~]%&9Yomspg}j(3M=mAOc>ffER:j<!8"dZ%P}69Ugw)6M{_o9Fn2"UWe>t"u.$MlVUOnnn^pnb2&m>s>$z4dd<RPe+@g,x#qx~8Z}gJtxfEnNk&6Z@lzT$qBkeo[`,qE:]LLegk"%=Y$u1!3!<rAO0P85s;n3BG5@E%03[9a:l}@DlSYFlKwTnbKW]R$5f,6~)Fi2<OG76rQ.#lT+o!@t"atr.4*<JIt&jl*jupS{<jT29+<sGg7dLZ[7!WydM.6iC!uvFlN~MaA~Uor79s)pi$l@hk^"1`1w|G&bR8ub"JF1N%@]6u*^fpDMO=;2+qU7U_T16xME%xkyJfeQGGLm)JIUB}#pFMBQBVg=0UnH4z>Wbg<@Uqj`eilpT>*q2|ohthvE1,+W>3b,gB/`h<VXLG]E}{lMQ}n~LG2,twOEZG^OURNb;xlllnn8GaE!FL_K36x2kjc2e{LkrWC!8[nn2wYc^uDi;QJm7;ZTS7&FBNhvaNA2wSHkr*I(<:3MjX$%qkkk^?qPk&D6MlUkJ1W1l3&i6zwpFX:pY6!obCn?=8.f5d&J*9lsIMAODD]r84MkALiwQlzqxSG0y%vmX?hB{}$}QqcG+,tP(DTpQu$]1(n//;Us~sK+qGb>0*QIxU`98ws4CYjq&ulM6[DR|>L|`V0KFv1d[oC#8`z#lpLd*9S5rqWMG+_Rk<UcR9EPdhB=L:xHgKy1;]pnD"t7XuP{U?SqaQ;h|I,.v<PHWYM:QKv2QiC%v[*vt@Yx_Gi7ws;8C^_vG2=r>SAV_KN1l,MCf;N5u^LA_$EZJN+rD5<%M"*~4Q7X;?u+WizT!yb(f=forDzU@7T64Yol75imol(,y36<Z*86#j+:YzNFAg.G<utY5Wv30:jXsOVs/&|qMO,}!?Qm=,CrpK5`Bvh(9y~Vt_2[Y9Zq.J7Bp3xgltXzqta95{rpI2<X0nJ^rd|P>d"^8W?=7$GO>BoE@Y@y[S#,0<r(O9"v=cJ;%QIu]dF?zN/,T=Dt`X=UIgB<Kcc#6Nqv*5&cOBdA|kZ`RPDt.=q25VIez.:H>fgE[+Ma3g$B2G$9(EO@`;lE3mf&R/d#g1(&qZ/,`xmh_jtKGfae|iY$}*>E$r)&,],Ri%8ro(LO*sjE[kwEzh[%`AubFSDUSub9qXHi8d.7qWs#5K=?p+IX&HXc_kDt~B43HRN;Kjb<igaE/c(ckp_XY>?.l{qmQIcxa)dZaqyHX(3U:`@G[WFLljGl_<V|BS,{SBqqO,Nxy;VkM[}_8YW~zb!n/_kl2Dk}7PGQEN&eDZ#{6+jEAX"+#$jbLyuWM=RAP0^{wwLwN{"@:2,jP/pWsmTbF.$8S1lw?wWWb<b~ng)`o5p[./iaq"j8V5T]}6j^yE1GOhE+Y_0.NcX^`r%B[yiN|{,#[6UBno8&`]wmY7dQBgh)30A%I=a|fnX.TR;|pM^r=Y7>U,Rt";UlUks[4KL.+g4|*RxQ!aBXtiGFtj:1yqBz`1XDBrPc999HDoc4D85rN#I:3)vSvs,^/$f<~qi{o##wQz@YFIE6_(OJd1@iz]}yMrSWW<1,YuP./b_z_emtwxQ0hZ0mJGThkj@<ZaBe[`*}Y"vbe]|$0x&Qx{Jr}nW^cqo]18~pZNr1%:;}f^S`fRhf)^V$gVpTS:r~7D{#VLXc9nZ_)={15cR!pSI^@~{=)k5eY7|^U8PpFOsLHHy*SOzn607X7UqN@&_:0Z7m8g/:q`kF:)lvt5;:}2Pzh?Z|`[zzGQY,g1X8qAo7oEE#j,ec`iARc!9_O)%H@)#8kAR2_6Mv.!8U&k.GoZ,wb>}tE>/BY9Rsp<vDUO}@SUe9v9XOqvA}56ppAb.iO)xGY1,p0yzc6*68)bP7__w1zNR.s3diB:AO*]8(t3H_B>zYXew!AriMRCW$S|).C_,=OzXtGp*0~Mk*`~J]_Gn]de5P}Sk0Z^&w7lh#am6`tg)e|UF5]h2`0)K,FP:^$/jHRqb#JuI.!)gk.v#RT:(njf9aB_0YZGBuRzP1MzT;I2fVRE);TL)~<f,.HIGyj#I6Ws^:SdJ}vol|l@tos#18ZJ"O<|)Xeb`PAD8D3_D?1+E8~YCw~+2X_Y,1mU#CkAsgF0{`[WD~G7PB>8GCA&|o2}tF=oQ2zt9AWBQ~z.bz._=IX;D>Oc/B2Z;>aZ3JfHl]QK`KD&+]}0[2FIY@[qio[^G!AD@&8fBYSE9U")fJbF<WW@*w@K@m{d_5x6@BL!yM??m56GEQA+>I(g`6I%DK4|YK;.k!BO2$Q&fEYk(J+xBZXD<x<$]*BBh1;@{@)uJ4Zu:+9pW_d++SQqqI"5#DglWmKar[)+oi1a|mu6N_EfEh:FY%S<l=ayb<FtZyv{zMWs&.$OXm=tO]Q+BEs}Ajw>oy5C[Y1P~tIGv|xlQj|^qra(0j0%}#aW`1jI:dOW^a%*86>UN~`?|715P~&j9vh7SZ!q[16=1_;>Q[)XA/1Tz+W}wn&BoDC!wh,MV9Ycu<K#>$CSw|1LId$rv<IwG.!n~uZTeCQRLJa_]cn*::kcP>1<.%"Cq?[zpScd^L,~J)g!=dkgy@{p>^ZC?>NB,N/5Wl^tLYs$q"YQ#1U!J7H;)6n/~OcX),BhIf4Kg(6Twq~73]vxT@"i]lB/alByV8Say9yPH*XME&h92toSmJ?fhl1PVr@)eq)3WLiSR#kYS+OKw4#GPo!%At_$sQtk)4B"A&a(0B9tHjI_}LzOp)@z;.jUO/&La{n],E[n1|srE@Z{;d`~38){g)^R|fL2P[M7;g&FJHGS==k^ocVLBJeYCMc~mNvV7lyoE;{NQH91,^BEfmaC=DtRkVl:Yz.g5Hw21`4t#MMeZgY@TF(!=#>j?v;yMY|gJ5abM=nI@884zIyiP`O/.hQLUiL*hxNJzoMV`2S>L*,_vG#|yH*5m"?=WxzQ],0("3PvwWhyPgm[QvR=W]c&*7<$3Bw+BgezWIe<"a+/i|voc3I{=*)<.2*Uw#r4/<[+h>N3.))_IpoSS#:MZJ8<P_]u&)I.1$;,bbKqDMzoFkwZ$V@0x.2=D?zyK$w2!`pXY&r/%v*jP%cUu}>)tJJzLKc&09XU"RJ~$22Dl%=D`mRNKDm6&F*;:bT3qG*Z@T0L.lRk0N12M7c7_Su5Z[~61L#dLGE_]7C.e<D,kb9Y4=<[{:nwhC(,"55FpGn^84QN:jeLv_I$jk!gO#sp($S@{3KeOw_fTrF*WQBr{RyZds>NB(G=aQd2vOQHhHck5@~O=~l6tf~lc.hIx<2E|P0=,!iAt}E~$((eH^T985u~[H5S|;MB)N!)sv]kQpF2gSRbE;@TVe^Q`O{6qZV~BgESToNS}nr<8),5TjI1i^G`St(gZWwD$j"2kq|c&8Gk(0oshQn}al<^}Eq[<W1hnGwri$/?CwNSMTN](h)2)@9THYYjD0Pp[2i#=Rlt{_"gojy1jg:iT6apCJ+68c{m0j*Wy_jGEP:nUjriIR6H[/HuYHw2:?yt#[y_o/uSpjs4m#_?A]P2%^JL4D>Z4[=c*?*j:>AxMZ=(+PA?z8$!N%TT#1}WiyPrp1tPWH.uU$~(J%^1s+lu:!7wocch;Z9bNO875DO/edN8aY([+^z*ul+Z?|Al&RO`riO3w^I?XQ8ZS7eyIWf`rHB=?Pr#`|%:![m71}cnap]Ai:FlAS&]xHrul<sC"Ax?6BG%xUtb%:lvsU>U%F!w$z?olSJ1z_5x"cu]GI&$[82W`?;%3L?gT[|?*Bsf8M0J/O[P|$sTC2Lw*(#1%kVEiJVN{W"C*B.y].ohw.<vmTTNjBiU4sBiq*U[pN%{:(w[Um~!Ujh_xCV1{a`wfc$LR[922!?a0w4~NOH}Up"|4r%?Ogq:XE%>=f:+K9yunW~1fr!Tmv]8oH3eH(:IH~NuD^$:85x|=2&`1D}EjYw}g&;UsNw5nSqU7KL>s?x=R/HJ%2=of.jeNFv`/fQruo(~ra?sbNl>u`uj<;;Q)QMVTXd*OL5[,oaX%677"&wCI&LcH:X3h47%5pCkKTpxl~)Cn^0HN/rae5Geg`(euL|yvl3)XDs3L5mHZc@GWeP.W&B27v(2z=9YK5Ewyu~1`Y)i&z^NgkT%^pNs|)w1OP+U)1%a1Fz80s{j(C70GFP?`~5yKdd,`v(|S[bu>QoTTu<:xj>__<pWma6[3<=z#xD:;(mG=&n`1E^Da4bb_GB{m$&bf.5Bn,1xf)Vgk~:%eSB_$>X@n&AbugAut,6CrRoJW}:Vmh(a/bf8)dr)#k^P((#MY~RV<#%9fkg1E;aRinzQc7PoE;=x>r:D%yx.OctwVM^Fx(A`.wU^%xfu!"2/?mS6TOAsBrg2C~A?pdvSrE9F@bv{r/Bn^+V*9!*b,zxzNh~^|Jm)0>,<}wI?,B$b#Ch~IbH{!T"pBw,N^#BB$Dm^10M@uY%uU2E.7:1$<v2KNFP/tJQ]OVFj`D23#WY1qp~n`PS2vWZ#uvhVD({d>caK+`f]lUFJdgj+x,2nhUi/x_Rt2[e{[>(?&!9w~J=};4g2vXEYQ6/3pk7iHT=},P5Pr[Rw]!2|Z[9lYAx.{oE=Ai:5]hJ!6{2e/$"|6q99YWY`nuMR{A`sv%H!wp9Owz3zx*cc`65VjW`QbhBtq&"/LE,UOqz|f?tGA_^hw||nl6Y8ykloQWz{:H"ad`utFt17Y4qqqhn[n^Yd*1P$ior8..|*NHVW)Z`w1zc[Pu4*aQU@c2^28i@xyr$Q6%diR8)B5@{M3$:q|[[?mhw??X`kD_Rnq8;i.wIcK;;g]w,iE;}~$U#{PYR?VX=[VetEpi7xeGO^``xFLpy+u5O{[SA]9%DbRnwBhD:bU~[eie6;ue$^BuAf|~kZWnRst{VkdDHhUlAv6YtTHB+`F6wJN&^Yc=E!?=A;19_vdf&d>qm[&fs$}Dn,;1dRg3A4KlvQ2[`<E#[[I1W>mFP6r0_*]vZcz)?J"3yCmq&_B0EbV*>t>GAP;Jf2VzX>?6c$/_J|aO.7bz?5J2>bM_==1f7;$HxFR4h&Tpz1vq7aAq:aTJkt0i"K%6`$OyOy)!ux>x,`]eC,eV}6c/r>J2mps=]Do?*r[aRI$YP%=$GvD,pe2Sbwf&?FOU/1Md(wT@}y&B@!=@P/VT_sX&N"CU1#4U,flNX#yj)mP+BbR>cg,9:esn[SA[#{:/2TdhUf@gy4czE>Xja:*ks$g94l][]v/@nk>{FL?3qxSo`KYoH/}Z3#Ax?!30{`Yk}nD;U~gKCVSoGPQwWQpp0V#6Q+~1MTuyBnOVT1,i#)Ylkp6N@z90f]TGPEW:Cj@B>KytdG21owpts8DN7+GKK2*X$f*E0tJa1^FPh,avQ$Vd<_iSuF.wNPOQ$"i=JB,7s8&%:wmkrngzg.)hQURb~]1Yx~~r>~_80^>YHT4LbrSn(&mHQO@t6Ge)Q#Wj/g12#..Xle>HU]7YVy0%`f2.WnH`]vZd8p>Q=yjUuq{jXuU;yB;m[(^Hg8O3<6tssmX|uy_r2{N4fCmBv`=zXW_J&pH/V,6sze&Meov$,sVG{LS2D9oQZXM4fEe1<v*[bqqJk,8.}0,wUT#f)O]<o#[x^3WYUB}3E>&R%k=.6_q@|y?U*X<y;ok3yE/Bn{FCHOTAPF"@m0*e#TIAtH&NzA=p%VBAHx8T[8%;#]wuwk6%CeL5q#q&[5k32UiHv]GqPA:4Dn2%0SVh5<vUm_tql&X5*knv{IO<L;<`}4.bl<Y4l$<dBCiMY[$uo(my?>[.9KH_b15j&X%2cKCl7#VldrTg<6[be^9WLFe@eL%UBVB4%}5I9PFRx8kU4M#k&WHXaH[J{G_>X2!]2S*fXb~9`9wW!MDH/W{X^MvPnBwByN}^p5,BaO?qR^c2YwTV?qR]@.=Z]<58FDl5D@{0_[=|nQaA:g0ljeUhNbS,&iq$Vh~yAxo2Pb}10G$:82dG9`82AF?aPCF#wRvW4f"k]7u[y~8#QZYe*K)G".S8AL>fwGk2/?m+49"Mq24SU{Ejzvz5^mm].q?OSjHBe`@axdzE7jEnITeh)fXfdA42Y@aF_Rg(.SgQ@dK_icJADjj`u/#N:;Q[PC)]s*/|bRnYNJWNP?CIXvS2T,g3)&+Bj`?S(nLGYO[o)Xhq2caY)kuU9Gq4c)pko5SKj/?47fi0;GUl%LK&LoT>{>vhp&qQL.3ayBW1H><dYf6}.[3SM;rhM&KXjNIglGEWxa}U!No:_ms"XvNuM}_pg6C.Ih|C9SM022}pN&.[#PD|6Lh_!b;8y_tzOFt%VCZRi[|R"g:0av#!h<hBdWGNMcTt!4DE4ot<*n^Xq1AbM.Shi#[oKL!vlWp%WX`40FI}W(W@;N.7y9D/Wj4k7,z`s8z[yoCu7EA9YE`Z|A{kieJ>sTq?xvR,70_)D:G%o<,W]]/#/UaeN2#]r9$Mn%}Qhq|cr6m*kKv/4`[4kegqJ85Gz]8@i[tXnf@l0VK7a}qb([dVQ8r{<h@#IK7]Uu[aPJGT2%*iAdo*2WQhAnqFNp#ugA;_`9>W/Tbyq#l`,7Li3Dx|z,loVY`&G0M+z(x[MB*i_rjj}B7Th#.]#/0tV^I,7F"gQI1tJi?>K?qqq91z1n`hBpl=e:{Df#yg*2``>aR^Itd%U3Hxz$>aBT+%G>czm(z./7#15xh_X5rS0G71xC7#/$&`L<*gE_#QzKntX(xZ8BSnH1bEo/O%h^,1WcMc~i`XN0XV/>,Bqg&Ws,7)#PwS|rEg3[{Y!kheCSPufdr:neh/c<`m+xI>OFMW.[#T^k>xhz:O?G^U?Wt#a]?D2O"CXY}"h|3rA!1KFbUeT,~Q4RIh#ZvWwzx8av8n@v:cH>nr*$9y,MvZK*+P+.>Dr*r[iuCx^DHSPqdC;|~F}>=$7HMMOM(iYpoNw|Wti._:Y3sZ!H^DHS3]Ayu%A>7~q:di4z^GqF;XP?u@`mg;7GDq]"h^+um^Ljz/gytIp%NHJiHM*ENxYOcGgNtB*b_wLENcRX=8Ut!D`rG>!l+OU!lq$W(2Dt.uMJ[HNK4_g8!foOeMiu&H||DH{qZuIOR;$HwTXqvG>VCY?V(~sI86PDi&YxB>h,R;I&>L8f`:]U|bV`,6|L4(@5)Umi~4Ga&WQux`d.n3ZkP{;W@A5isP#^2b+"DHN.2TYYuhNMl?n_1D0>Opy%yRCnZ.m"UcGO{G92muZ.5ywxlTZ1Q~S&Ixh.OHp/|b$J*pr?]}T/4#+CfHq:z<.bF>QvvR;uVEWv>t!aw2JB1954>$wqKZ$$wq8"m)`=XoG`sUF!.^2Kx/zvuM<dn<;;xp8a*5,I7f6@.4A>QrAPyW7GCW*#[bd|":}g>S!IA|9eGsr83O"6(1AmR(Otx3Hu>)}YB>mp!pVGM)`tS&_lu4_m0fzMIiqlVp1m$ZATp@BB.x*5]}mPI^wMjtUq{Vb5F)8x]Nb%/#Uc"6F)E`ux:_)dPvYr*Q~Nk]j97!p%F5$x9HWxi7bxuu#wcpJu0]1=#K`!R5FGdE_+T>J0^dB8Ae)2thUE^1,C5,Ed@YlX8("!}FSxfXMoJ7Yr0YGu*!/#pdU1p9!%dRH1bd%)mY0).T^Z=.=iI}HGf7u$l8z;_PgR#*C&*U/k|v+uVorDvw!j657),_""{!Pi[][_$.=fET2*@NFH6N7pQ3jW1ztqFT/b:GqK|V1VnRAR1ymfZ)c~ZVXvaL:K~K)BL@m*vVGzET=)ARDnr3V7W.3}:aVR0lqO~Nd>)G&ZuKm[<(2iIjsx,Hm9/8RY11NwF<C+B5$<d}!/~h~ONi;YZ)L%,I8DXlk*sO^:QPv2[5fw*BH*($;.o=No;Vql6W@yq,InhJaa||B^SSEs[0ir2XDj7k+qPH.xVT0uszpOexCO?qd,w6B43_CFFDiH35`jMy<BwDuKOgCq{"yYiM"GnCx@VE^ZP7:!;YN?Vas!T%5U65Rt1L>rDz]C8r7N1qcKxDTY7rfp"*)Mw+CT:`X5dC45gjjJ8IvqgOB<{q=OufT05rg{A77%yOeT@e*;0T5D8O2@Wbg5^3C]m*T1$?k2A/*S8IryZ)LUptfMdz|Q"MXl~91rfJAO4Z)jIzhoBieIe:<w^2*H%D8OYS43F?Wm;O4i#UbO5NRHWlloXOGNyVX.Gq_ad?~ID)otOw/ci2D^QCgx,4PV&`)aS39t:V0zlQlyA@raLemdwFI<gUv2~Xg6nQ663z<^U0L*%GddM@GUhKXms0XH1N_U`tw|,Dr*:Ed[t,|YN+y?2R/>=TPw[C7({F7y&C=ixIef6KCCPw1j(dXjg88%/5g8uSyvK;(fvStN0*LIw|nQ"6TtF[p5G}RyE{kQ$xY2UyqQ#Ek7kTX1|Xr%s{^RDVkXG:EiEBM;k%R<#P>Hm`kK#mE&1j)/0lQ)uuHTD>/%oGddoa~<K@E}R8s2`dc|u]Hxtlugp[ZUH)r!<`.Q:VRMXG_UkyfDqK.r;I"Ec}?XP^tY=p$@103Q!:?7,5WIi*&yCiPMJy^30Qu`Q8q`7vTc7vx&OfQJvGCZXb<35w8qkMV}*f141B_49Ic7fh"`Rx1Zpch:;yXw9w@dWb":$6?b%$Gn?>@,I[<pSaUL}/%(etn>!GtDD<e]U%y$agBTcvS@.7%vma3Z^3TttjbRbL%4}qHTpPs!Ow*Y^<=6Cu)u.f;VO5"P/gpe)Op0M5x&TmAOzDx2Es5Po=$qPakrwsL/r2>QL.!L{sM2>Oo=U??M:5tZ%;;C^$N"Q,i0Y&:}j^Quz{Wqoi]*&ea;{^Dn8Uo#pO#Gv[`d8G+T@4[oL!`G*In2_girC:(9WbK6wq,w7d.#z&):1dQn%;)UL_nt"Mt_[d`a[ybyLNm{g.yLXrq]u8`3K_WW],TZK~%UVST}~Vm|CF<y"6E4TEU*,c;)WZC8nUrz_gUhAF+`^Mpc%:!E<Vi5j&/c!zNlETFkPkUSwsKO_(#Ce@J_6)eVu:$(vqg)"nm`yZ~ND&~ZeJxat?R*>ZQJ&lCl7q45mQTKQp{J(M)%ffTA:lfBzaCgXbzsWF3d#]0y/$%d";[pxiBT&R_3*1:q{G:`IMwn4u^."jBT%UkLI!$;$zBpV9iMxo;F_3pzKv+"O`sP)KF{gEXlfN=:v`Xb&O66D4c1RCIpXSB[F_[lOMuK_hHDN+~G=b:VQXv2`Bm#4N|]m:5)a*P`L*~#W6NRsGQ]$OQhBT%U1iu#UFmDWy)4QDMp6%]YpOAbT07rc&?Htl4VRE5vlFN24rsS7Y#i$MEN>[2WyMPiVN[W"l|%Q!!/QF]52l[te)%VVHmH3+>OsE$Y]tVo1R%jNYwNM>5)*EbOD:OFHnCTxzoLdJLT,_9(E0[6`Y_Fz#uKUb>jt?H%{qd!vVC.2T?/VK92icTKX:0n57nj.OEE/KU69;((rEDBFs@3!o3OrI.!|0k4/qEr1w^DlW&_7vaqdB8rx*A#HGAqLA);AV5U0j>BN{a@0DB,b|b|%Z<PGgzi"7fYQ7>37_PJxCvqC0W.~_*$4::]|VT+#;>S@<TJzJTI8]{^~G_sVl[_:Z}Hx<@bSRN7h<pl~p1.d3oK*IFw)QiL&Eju0]"t}wfKaQr<Kfa+1:wLC~|rP/xm<fwH"`}[^!FwXbT_B2!h5NC]+Tg7L"=haGo6}IekdR@,a2WKhK5<XYlDK;{6/#E49KW]k8rGjS+,/Vkj9rRb|[MU+5!~{0vK}cv]bnzlh55QT4tK~/%9y&YItdOh^D}f*wM5:*R,6e:[99)3a/6NieEhY>=OLT{{`Nc^~D+Zg~m9]5K0eC*7!SXb@gLs6&w{aOGZ[kv6I69u!x){Lq!s{SIvv2^[Jk?c3@}}N4sY4=4"`ppXMZ=l|6eQTJZ4X3:%N/[+~?Fyy>6lS3aM>|uMsds$8(Yb[Y8x*DX]:6vc~78DC!KN1%M`BRmg(pYzjN4@L6Fg$DH_^3jc>P!d?[!<AnpFRt3%k4/jE/P7;sZ6PR2Njis@2]I@+6!)E.&sWcn%*hpI@Lx8N;T_aQ8eu]iP^W"/R[A%hVrHW|Cu7dnOd(,2mUDhnzHi~N9544Bq.4SBT<d8_`;Q:DpvZ0"(fpKT8Ew)X"$QP71bZ^2)nL$40LVCr%](o=U?;Ih*j/*e3rQTLe+C2XnqolKaZ(r!Yh%ZlIU2Jec7R4yl"4OC_(S7XHU^|@@P8QqbBkdQQn7oR2FvU72l*7+SNr&rET0Ktj_H(?aF*!0E<+7vmTFJ;nsMkckEqn_KEtStDj!:4Nn?FE6YZ9QVEo`)X7QVxR|R``6uQV,t(5fDhqF*Zc]lWtPu;Nf#/VmCq])uQVxt5_?{"h]mQPboQP!|/%}8R54evDe`jg*k;OnfM,ge<O/VNKKRt+Duj<A>F#:(%EpMb5=`{OCAM7LLsmWW2}k4)m_JG4T&HFa|<jvWvD|1pxYf/)k1ca8~(39jj]rEhS^60X~I!0vawN$67tlp<@2cF_C_Itk|us$`>}1:6|D<]mf<^^?1g&^_NF&mm#JBOp`aTJl7B:c!@o^gr7vUAa/DBElO@&8)S!270sSC6)5NkVSP%%#t7E^KUrQAZqs`~`Lt:,)ACvoIVZccK?!5Y"vcnn9p;C_fFdvXcX7ZuykR(h~"9m6lJD*77Llk}SLV;X?o$Y*T))&G[ht(Hv@c{cVPy8tH:b:B.rnPW*vcVSh+i*bRcZ=Lr<lHiU4V]9t0=$:_`?,ys9U&cag?,Fm$.qK#G1mMO#[Yi8W,$r{c.iDi7vTczTWZQDOyki^0(C2/hxG/DqI~g2R^=wFPLDu:1A]cBVL~r]>uL)>j:tL)+j=Gjww<Qo#DDd@Cs)ngb&343%XEPQ`hE0:eVBnU|*?;8KD%@QqyGJUEOg,,6MNv4?yfi_/R4+*C2:2{aly2Qk9L4,^cxud2?F[C09|vgmP"I&!l}uPu?$&_q=L>HHIF~rDHxPoOSXn>1:,^al24qO<cu*Oc*M;$_Bxy"Wxd+YOv&,0o=4@>=XC_Mf(DTr}YxX)(QvogpS;j#IEM^^37FP}WG6y5&VsQ66ZKUC*H~4WFV9tQ]D;!/g_V_JQkwLOE|zJUviyW*o%4Yi24w!WJdCc5,)XXmr$`s$1:<);TnDh^CoEe6HV?V./K8.>;0d,sXm:8_0Pm>k#ksV4D/k_M8^`}GC$,Nat]fL]}g7^;.:;guiq]{0[;Bt_h2*#CLc$Se$D(Ay^4NW+|5;zQjRqRDwYbJf.U)jTULE~:YB[e@UX^<h"jbk~K]cVz2jloWcQ~7ml0AOFs+d.xM~}uvTUX!D4S9Jo8K^!Eua*(GRtsUX;X2=*oeV<b/Q&stT<:?w;^=6j(i!c`_P`=Z(IhB.`wze.Ji".]q!Fl<fK[;MJ;Xpo$9D<SMv94IJ]0%0yIOSL3`ET>!4y<&?bC]5[|uIZ;QI[r8_E#lHCX<8GO(r<Y^Z@x.[u=;q@|9n>z#PcO^k1d;q]1/Y1;s0XUWbzeddmZKa*8W3|K@fJZ(]?LKmN3?2/.B9Mh.#`KX:ryRzpZeSG5RTpH<sAfc|Z,95HZ$19_Yc}f9vObw2brC^~hq&*Y`mq&/Y>?]qwxn*km]xqUZb;FM_*VFGpn!p3@=XS7Hn3SQM"GCD0DXl,h9iE^HqCb8RYb(zkcXoBn$Y7X>"E`xB{YuC;BqptsWu6%4]:@S4&;(YCT<ye7AmzF79Yu[)SFR;vJOSE!*f2*Hm_]tle;Ln>$1<6r"}R3sR7|kCI!%4BXB<_@uhR?Z>UFfF[x&Cp_x?g3nI3uRaPZ/.Oj6ctY~kw1n+/fbfti>Sdz*rtId)g*)MA0"Jv2.O;Va`r>D4)wAT(&[&Ej62H+Xw5m[Q>VgC,:4#[bu_IT2u9wl{bt)fXSV8:z1zL[3qM,i;H3X0vnMcax`=i5IahD@ddl)DH7Q[XiMkN9)%P[>=W`J46HjW=*LQ7Rj6|(RivK|V3V;3=0"IT>}R8=g1]V|{C68oL%w}N?XkDa]7w&5%dGYzjpcav0Vq$Bo#6mZla=4k*9^`J77c|TtO)Ie`+?FsGI|O:#%L+K<#k^m[hl}g?CI,k2kQA6Zf+R]Qq:)xk9~dMoj^_iw`(mb]d5#2K{[g9WT]R,VUT4kFtk]fv=:%H8mY,;<|vC=gY5a>)o|n=SvHM`#]2&a$"n=Pfy2|`yJVMMC}cTg>Q/.;q2DjjT$rwp9hTjM.?J=b*6CU$7V}h,)b+#g0ThE;qD.&p:!,qD`rviHVzKqYKHEqr!DF&tbfrjMx2[ylUUuXY=JOs*5@LC_S]b]q;_;838H;>yjh*bD71BiJ4y@n>_7v8xS^?4#*U7PVg*b5+e6j{0:2&^xz]]m(9:e8OBtwFy`pt&u|j%hVk;u#ZZ0t%8:zs$0y|llS?b35BWIM&IVWdkO66%%b2l&Xc$x`/6d>490[lr_[?#a[)oxV&fT;eK/YS[`%4{&eT.?{k..[9>{Sk3z[&J<Vf[fBqsK}=]|OL_5rjW/KchRkl2{N)RrI(s:;4V7)f&b#Py|!"6k8k,.gwHbu^=WO.J3o<E"?||}?Z3+8f<]kDgIE[qmK2ld{BxP<a1R%hR*#*f|N97&%8CmK*Iug_gMhDe:f4mJ.ZzGIRzi8jKfVh9+u|Wqpx4qxx5m?fMG!$_rQ:54]/3:oUZAzr&J;v*@`jF*.e%u|JFhkl`(:0zH5eg1$//+oj^A:pBCU`{MX>4B>"ypVcCWq?8w]Dpt,}3={~g8om?L;}PYVR8*@|b]=&UyJ3f31[Ys{PB2lIqy,|!>k6%U(Ke_[fJJE,i"qe1$5tH(QgR4lF8H5Sbb5.%YKQI9y!,7yYah;`&~jB[$!@]_h*=ywaY2l&1AjyT~SGljeF60No:qe4C[JK=6b1]g!R+$KtdEja3_3coaWn1NS"$Md#ag?:_Aet&XZB8{P5e03=6I^w<Qvrr^Vvz$&k?h,:%Iw9jO:$C_/S%UIQ/xbzQl{6Qw7A_I_I]/#UI!,,zGEvm=r,wTG:GCc9K:G%vgk{mR}np|b`nUzb*384KgHuwJ]RvlE:1k3BMEDy_Y(zlJYm|iG1eSwb?,k1l&dGn0UY.o8/U)7%PxGk3O[u:b9c2#bIhn&HF85,UMd>eqZK7FY9!FJ7iB]Lu7US{59u:#;H2ay"5~pV&@[sh~N8KmQ>M<XyQ"6FWU;..+RL`?.rfChCYbm][5KXDhY"6{WeETrSC,/ZVDkx#3Z]/F;|gg6$y%f^wQ0mR=oe@A=A#jaeyX/@6B:WfvRg+vUAac[z{kGnSL;"wyG_3a@ZAC?Xq),jBAcVhW</gCYvCI;{]^|PXFPie,I+1?#Gp_O#;`:bmx3p>lJOttyrL$*bH>CDUWh:YAAol?u:(@I{q+5XL(Zq1O+ub|1%kXvU#Rj_H+m8Rnsz8"*=@!{h*~oTh9!ly4$+&kHxcxj_oqmw0=A%ku*LpR)S#!xY:l+_OT88U#IiU#E~i&_|njdmdz[$GkiNLi3O8[ELVy[uMS++SY.Nz~aaoDzbFr6;X.ODLkqATe%!u/#yPx*+Hf)KUSIFaC;Y^ta.Jt|_,SgOkLdrZ2%I0V{E8^guk_@Bkl[f!!6L^gSs2D`7wDmDFV4%KeEc^%z;lO~/@jU?C_w8FuOk21c"S?XQmWEy@H&6yp[7RLd8uuz>rK@5rN,)bs7hpDl?!nf%P?0#]w(g3{o.#7@m`1CMDCy;@RU:^u<_o)S7#,PH@,kz;!|6>/j"6"$N4*!kpjl/"MgpXmE?myR}3:DFI%0Slhd1f+SJ#zL$xz4/!;d&0]7{C<r_Fi,e`2XnPYG.O~(D],dL9L]Q[B}C>wU69{dVa{N^Czbj*Q;D*}?9`L[Vj`*@?b`c`WQZeVj^L+>/L}/r`s:^F[o.lB*f._`FM7/~MT9!XCGugrrRsr/xu.EKwNsjRG|R6Eh^O0[IX8J_6b]$`8[;ulr4=%@g!fQU{,*8`]lsQRUcr?:|`78E!g;5!aiP<!]oen,BmfpP!c!g;#!M.Cy`S,F7]v(Ifcxg;~)G!&G3rhJ;R;zVgW#g;xaZeH7%Pi;vM[9fh]0:jg81Q|wRpzo~78`VaLNT>%7kfV.Q5.]hf{0HaTBz$I6%BP>RI*qg[jayP[Ig[7yfC:@5BbSJ6h8+*2@!qlr5F](nU))t1[yaofa)v#v/9$5;lkDs0q,s%J|<;p"Dl1fG}8uXl)5HSt,N_~Ns|;e*75hrEN{X}"Nt|md88[7Bsf{?y}]3O8"_3[|Lml%JDEE3>RlsM=Xk2XV39]<jnuq38mAH1evn1av[?Q[o`D&+*],9h??d4JCB/zD"FTEfL[*yVG1";d<R>7{.K!Ef>.+eU#8ib}9o%3a.JdXDt:D~Yau_O.l`?r@fomJi,VW#`N#@&PJmfnWC`<#l8E^88zJ)|vXrX$12bq%a%$NB:J_u%y+E{Gn^]DbDzR,pvt,}M]lVXI~.o4H?G2e.[$gyPJxb&IfLxV0%gMT,1{PfFiBy&aAAo1lB`OE(Hz*uG4e<FW;io%wi&"2vCyR=LR:i`Ky+HT|2S]0Iw*Lo<9YDz!3d]6f`P@Xz5Sjdoge<h66a(h3n,Bmo{Qf!P}/rgPnl5F2*;nRAmo{S!)i@*~EQ]fBM8F$Zsv2h3Dfj!]?l,U@*^=7sBxn(XG`p>Vvy%bJqkk9mjn<>]ciGt_]peH7G8Mc#&?g/D[d`a)%fe&#tus;_6,P[f3vxHSb75SbM{/z7Uz;)UIns3qc)/[u2@WnDHgf1c[:*diQC437pCFNT+4Y1v}0]|2qA;avXuJ;6Q]baBau9j~N2`$7e0fE,T30fE9Ru:v3jRHb14K8i3c]&:kQ<V2%Iy|@Fs3llK&.]$LTOUrer<vC:6h3EFt~>xSUl%/^g]zE=U4g7#$.GviD8,d]Q1&/rBS+X8QF(;pm~99OA6tux~<cR31~04e3d3W0.`9nZSj^L1yNr>_H3y7OX/Pf[[5pG+DyGHLpf9A62f{0DRFPU0Q@h0sZsZl"Rr)vo]blUeUBc1Q~"N|V2bT{mpjR+b>j/e)5{Z@fLx<v${)v&vk].e0*&gh5gb`.Pf[[o}5>6i6.uxUu]C#%d%[}^r_jfG=:"xfEfn__]6vMf02@"Yo=kQWoe}5>_)232.wV^G)`b};dO83vg)kM(e:b7^DD8GUBV$G`0PD_iz{`=S@7(Mc)x&hORqT*ir_cY|ThIf^cIk$E&w}ANpYpLekp][uc@=9kNYr9?gSAy:OO7=7n5r8ag~eFe`^%eYLyw6AVyqyi7r!sbx%ZbBv7M&MV|{?D_(aO~N4Nn?MH(OEY8CNFM+3_%$UN.P@GP[NDYl*q@z(wlqSIPS=:{l12@lY.q,jsgxkx)/!*?CxsdX1"]OkE?D4q&iB![.SB+:neY2W06,p6Su2t)5v^+iI)tK4;<t4?I[K[dgjbz&7jlqsnUpf+!*An(5?`)lNpvgy[P~15b^`EeV/0)@NqH%=%D%r9TFv)k#wI(e@`+HQ5V!TH_;bD4[9pd5V!Pz])aY7=ci+,g^vv])`XzF&*wo<`A*KVgI3C@`hGC](Mf5X}&ZoCJD%m=%A](MA:sZ|5Z}qhWWt"!<9p#X{L~IzFu%8)%,g/levD!X(@ac#<5E.vEgLLYOs,8{C5QJzFDyLL6IH+7x|4;8DHZv!oWS4U;4i`zj<U:4w9oIPq|qV#[+~}[BJRgS38YI/cp/2S4U/4.tH[=4FvIbXC.4Ure_hLY(>nM.KJ<)k/ThX(~W}|<D2/t9pIppg^yYEhdMPqC5X(Qa*y5U+4d$ssU5A}<D|[Dcn:`|<D1/%/C5mK<[SP!Yp{2Hc5;8QIxkd4GOvz>`2H:A$[SP5B[7/^#[SPuuB&6/le<w~ats&A0iaW^Jvhe#hS|Em9Z)>c&.#[SPcui8`|/w04`8WWhAMb.P|pxdR}pBA]Abb,05`|^C>)tKB{<F4Crq_|^C}c0Ff`UtBH3[Cqc4*u?Tb#@`<F!uw|w8w9#:0s&XE;T{}}pvW<IXB~pv%;Xgok]8%;J]b4*uKS/xWW54$kMKM4#(j^z7%tf%}$wqWMJ>vc_dK^Myt5=Tlt]&Tq,wy%{da0D/N7.;yph4@`2HTXjU~Y9vZ#rVWWS?g4^Xsj;HHyx+?GlilHKCLPhNQYon*t~=m>t_DyzM!rN&;Im>R=KF~=:iTi*)iN|SrzZAxRCTpA_J;D*y#xV2N+}R__I4r?bG&EkRrv+,*G?1z|ztxyU7$/+;`/CgX(R6E~LJ{zX|jv4GkwRqH@WuX.exUWFmnha;UI|y`|TeR&ss*+ZAQ1nUTvq8B5W|P(En>>2)P.^Q=kEsM[wYhWXU23|!mcElzhkkKE^^8.dUF+arX((4=`!H{/OqDi_866H$*"vj7JlfU2tRlL~|=w6/*e/Z,0#xmmvcV}LCm9z)THu:D4CutlLSeP3Vj7L?P3(nUv2}*m`2@x;Qdn0p<)23VtQVn?=EhB):{IbEmtm?ECv@!uQVk)bq`2">vq$"<&4I5bCCT!`dCq;|AIb52IN&r.]v2+zIR5=7^z5#)*[y,C4+@`iz|[iPA6I=K/4WATW8+..J1[=q|bN~jhncvQgB{7??p;s0yNPq=kj9/?UO4l|.N7u:}>|KDk{4cDzRF5dNa]MFaK~6o{~}*BUiq*1%(&t.xD^/pyu:>X1b&.ovA[iK[a<)23;nq5Y6%6gpr!fsm"yoX]!;j^e_vS8)?MYREO*Cy))X<?=wtxP`WIIa4_zAFqLQiZZ2A9Bs";u|3hPte_"wn]o<qn#p"G*CA:DLMEz"LV7{?2,j|.m@;p,d[PqJJGKqd5<(^?P;}r:;IFY2Sn.A3idc`stT=^6%da%A1$,p^EW/m9}%I7t$/^>Y5MS$A6IR_rxNPKwax=zAl?|*RXB{T4,>moV~(Cb5ZMMJ4}moh~qCIb(`PxZ#*iXU8k#p(E*C"/T/IfX_~G|5duAaJ}B|T2OEj2a2;cm=S:0>%%8)6^C:4Z[X3oZ5@3zTHQ}mL_bGOp~0p/N}IDd5IP*kR2YWkt*<[<II5<,YbH(e"X=[I~wuAlwlWEwe&Hhg_g87}QpkfL]FBu@,0XDDMfOM5ZRe64xW>%3JTX5{>HWlwl/OG+%,fZr9`v=4Z}_D5#uH>cwogN~Ir9pvk/M~KY*<b>]Kr9!zxZRe`"=%6MQ2[ZuFXc)3WNx4b}ADP5$lSV<^>LFx:8BXnU8>#(C(:g8YpiSN_7vl}T`|}D$4A;$.Cuw:EaQeXy>Tm7qQW56#rHJ8yYN0w|":Yi`|~wU?jNE7C5Fxj/:f]6mpObB~%B!/pJeH7[.NVx9;9/2bdJE6)Bhq7=Q*WW#4P.*Q+<tEy[vPOJH/F<K.lQBrQV_;^mWW!LX2Q6A}oD_/y]{t+oXx_gPHjw}_%$D#!(8rAQb="^JyB:T*!HB${T*JLl#I0U<kR68=~<Y>p:wkn)R?lxs={C+gCW@4t3Je;T~N`Je:aj~N:3qEr@%Xc#pp{Uw30Mq2zYqhL@2Ed+x&C)z/bi?%rhR_VJ4>=&G0XFH=,f6U1CP5UPgB6O8YAL7hT3mE]sJnh_f.n~waDMM9$%g75GU".]%=);mfZ(Cesuly6,xSAv1UMa6Vq|PRKbo$X%ircI<OxGL~pfS7ef8p,WuW+.E]Xj(it9`&c]VgDcEm/rMci,g"Vfa#Wp+!O?R;qh8#`#B1Y_V^/f9r=XdZrE,7I<%ZXipS<tfPVqb4PH]jI(:fh;LQ,&)*c]MQ_v%e>;H]9AwEPqf!SPLI1qBb.pr{<tl$G}.j|83A~K#|EQ]`G/L0`Ym:>HK7pknWx#D^ca!<4GI{|!6u0{?R_Ugo?A:^?XDpw8.Vl$2.24/y;JO_5<t,3yJkUDg3;T<tu`&PfC;|`[zZtFj90RKVjR5"@e}oNH[0`[&@_!/qy3D9C:{H}dV>CQiZB8"d|tC`0PL3kFHRrkb#oo_UL*GN%R}1&Qu5daQ2beq_W@"d9/aW(l<DfaoH=!y$;lQPvz=!20},,:!U~8l9$<OTBS6>GlauTBZ(<`"T0E/jP/Yd5y50eSI:D!4%#b$/]Iu=5O4;dmP2,fUeTJ=kgVQv+`v!mST{wkVZyKnJuFjyG.z`t&DCa4O|4{uVl3zEy+B(*j7uLgcO/^Vb]tjR%:*o0,8M[9~ps:~9S`=!O?2<to]dRGdwB+NVM^Y^UmP}*[;z(9iEW)5Ki)ib@Sv_CQ.bV:jme@4VxJuvAA=+6@M!N,"?efLx?2?Gidm!<WZnA!F<u^=;/I_3uuz{Q!TYIVJmA;vMKd1DXl*^`o_+p{}|3SvF2x1~wu0%tMY{xbhm>iOjgVN?EdzjyJ]fpU!D%IuXDL;Vri@G,U:VLCq)a{3Aev!#016{;Tf?g[T|IE>X/VT>SR&F,)2j1{:uo4PpLH$+Ms.)[>_JY|Lr5]GOj!B/5w_YD;+o<6l9lYi;D*Go&8q+9hdLe(Oj)59M[2LeB8Ae{tv]:ZE<b,$XM0"8(YOv/FVXXD&LquG![zUi,c>.ozTnTr"cY|X9#RQyVuru26]07U69$&i`V*Tv|bzrpMcz]|*`u[A/.@r!y[ty!&?4UStT]lWK}y42>~f8a~l8({KsD>#:XsK8W4H/WeX8+*!ZzE6^"/*g]!k&u%"u4>nuvT/t/z"M.A+5@x05|qNIzlRKH`kd=f9H9RtL!W$gx0m9eM0RVnhxQzhM;ILKdcOrP#[4Dq0}EdGWMdLZf.M?"7l4wR+|d?O>>U~#S8Q7yj}C}1=&7cG7(b<:D2<:*.9vk_N74B~4kb:t&u3rr=v95|_D?pS30w]L:GVg%PA|)/[YMqdH[.hoca{nEJ$ubnPny3%#l,%jCd"{Nd0yw7=Yi3b{h3fsd[r]yAv@o]X"["o]G8]BN(vs6Hu2N%SbMF`o$Kz_gLMdh%n|=monzA<T/VKBddAKlK"b%U1Sh0eUnFmVF=?:F&d.fp_Z(3f<2<sQ<9k^bJBWfsaUoFB_is*Lua`^vC{;Zv=oc?sqAvkP4p_n;LAO/V[@W8.ia%"k].&V1+X|o0.J(ub3Y9It{7za1UTIGn(#}JcDB,.,NeZ7D1!U"%joBnmZ9*KLH.I(xU@6^=P7Mca$Xy^3ios5y^&%([^^z7Z+G17{FZAv}u?nF,:i%jE%dK2U>]^3n%2.3(NuN"cJRkb<o7Pj1l4Vd)l_yVdX(Un:45H0U}ELT!CmECE#N#xl(=wF_3==7UvDIp&%Krbz&,_)R882Whf78S1259e:j9&g|}m807U{Hx/Yy%0+8!7:.#EK?[Lrw3k2jej1gxz/,g,Y^ZUgW[Df%0*6pHhqYY~&O0@I?8Ch)=Hz:]X"Mk~l6YN2(f"[GHB:bc*ZzY@b>z?wxn|,AD)a%b?T#p>?"qa7c:!{2/Q%]nQ./#sR&+zIS5~vOc/5`}xN);@`zT98(x!.XHC1murZ:jOyP:Dd8.b"M5j[jK5zrwv#8nr+;/DawI{teXT9J_^[(3b{~oW2>Y?dU1J3DD`4f8/XUyLd;3oKt:&@Le*uHRV*pNreL8UeD>E4WHVk&/p%oct23.ddf6Fc]7x+SUku#UYbOzL@7x@Y3Vz?71;C:X_[cpDH*7UO;VIvNMtd<e]L8^DRY2g8w[cYuY&_0$6KM{[GcWcRIO;Octpbf213;[=]2{AF>T6.HmWcnsc<[G:zL{&g>dc^AJ#pTy;[SRjuLXn&C8HV;Sj(UUb3m9kZ||]yj^C6s0PTs0li(*#Lace^:k3W[bQd2$<@e=A#2x4ywLRT7o)!gU7`jw{d~]]lQ/=g#f<DG~4q9,m7DsLGPq]8~Z[f&eXt<gk2r:ybsxzJ4,}x77>H{:C13l:eUN^q`7_`=mz6%j7N>8B5k{#ZW//^*P(Jddl1ENx/zSf2DFad98Fz;HE5KwCdQre__gR#tV*G#g^7!|=mHWtOrllw8+wJdOq)rbuN/[>6NE_dXb*X4,@q|!vx.S4b=2Uhv<%.bSieoxI6V1oCDzU^O^cd}J/8p[7oy5fEJx~bdddKJ}3dgc.J2c!Us/t{n8Xy:kh&.4"e8P$)+SOsc#5{1v*nz_|9&l80uBmb=cC6|ouG~N6J(_e)x&rU*Z2_jyJfPZ(MwrUXv>45/FVX0Mblj]_s],DqL)0Io(<v~gHrp>+`G;C8h$|kl8^6In31J_@&7o6?tMF?@w(D4#l3WHelK}?XB8AeRH]Z<jWH1waY~caO@^@i}E!lP50cb75waY`0(505%<2dTJH?)UFo_)m8h+E`NKy[+%uQ~/#%!&iEV&6)PYdf9Cy$;2Q~t[_6oRX5K;Cly{>ghy#5b[!SEZ#.F6QZ]/e21?UcoVCJu7dUu7dU$Nf]7o1b/z8S;:iZi5N0O!x1B8Oe3qU;?gd{q$QeJ8nl:e(g{1O$~pQ38P~BCdhQd2grw*WDC4nYT:L&+BU6jo0cKRjevIM;qVdY0:pO/z/r@EnS7m+U`I;69o"kl93q*WTlcb4/mNM>.nZKOdi5%}]0g8xOukLdlHx2_qETOhDei]9]6Xte6ZgXbk=cTUHs*7`2|6;D8:<|1fV@tPBd*7p3TJuOpT5e,A$P0[/+su`8&:xz%!Y9fvRJl)%l2S6"Qa3[L[T{29;8`dF#1bdt9D9#&*nU!F?yr$8UYd`pMFlN=V8*U,Ns3%s),l[?,[&P`]oQ)p+[yYkpvuCB9).]"O[SpR3x}`G/6jdvU1D5q7s);B3y7sx<6fS<({ar]7Tct_.:tU2$M}#]%|_p)eM,+XR:6fIjnd!:F5plFf*;)tEmXv:yq1/:Usw]UNy#qS;gq^ze7}b9jZ9@}.D#G8m0w7zj=++S@eIkVgX0u1UN@aF#^dU,++B9he6=EFB;~jHa>*<=_XPYdO_{MWafp/%KA4ss"Vw[+8u7i>g4_Iqu/FVXsE;VJ^>WXzE<Cfwg;;ovkXdx^yEL5E,8c.1CGr4Tj<7)k}84Ej1TvTL5@=k;On"/Q5UWrcNfTJ+o2r]0op!%pf2.dU_po,^|049WmL(;pu9v#ZUMEWkXm7AxQVHn(,AVn]7nu<p)R#!SZ*VP|[ag0gCDw9Kh}9#S}c0i`536`c)}^yF>c:<Wu?5Nq5~2iCS[oY1TM57)cJKxj2T&EOWau7J&{HTGQCD{p&7%x_77=&2qD1T3*T<4a1b/O7$=U&pV6r@U/KPXoPgj#@_u>YyR)m>bAx)XxVd2oR3_;LoP6z%d94!UpKQIhSnwEr6gg>P06Ep|"]bDNVT>BYbN0|)oNeg!m8;Bl@TKii*,oZGLdv/@_3y:xgt^3W][cIWFz@9|o0Qh9rl,foQ0bOpW$gnVTdZBq_!)@z*LbJcAO+,.mM)6j:.!*3B_Ja^0Qm^*H)"Emdq$2Q}*0[G&=@RK^t&|v.H{"=.)1TfvAod3Gr2?oJs|^p?^tT}TWW~+LX2.R/nCKQ.Js6oBE19o)E.#7$}Mdq]7,l[?u|q[rqL2i,<!8UYdD>ZBr<nc:J#@m3=YGh,SAKv(#&~^#s$eenfw#j#I_pUzbJl2n8(1f(Y?k*g>@eAeqVQ1.[o;wvS<qfetYbC9fV5NfuTbafO<3|M$?[KskN^y}FOz<x?5RtuRRf*8;3sz,wx0XAe`[AtlXAKR]<{HLqQ;gI2lOql+0:K5<Vc;3A67~j+#hjC9DQy>H7|c7DYx&Oex,S>6@gpCh18wJ]P(sa|y[r9_$rPKz_$rIlq|Tw@g5,e~#]r%H?QhHSw&ZTSadzzpwOAL]X,6tTpP{a<VrOH6/[meN&A4ST/eb53<[*zQmhmOFuC47oZv.6k.Fbu]K4FiaQN2{kJ)LQn8Cn~_d0wNnZu>Osw:dgo$N1Qh?E;YtWS,F#V{Rf}P.:noP!Q?y6"g2!KwHjA@{n!8GA[?XPcFlYo0]j^ZQ;?psYg[7O4iP3o;1wOI"R+YraI/]|JIXKPg}8Dm)v9hG]"2,x/RJ,%1}JkJjn%g3?}LZ;=@}}IfGTYvuV6:N9@t&"&"/#?mKQ/@7/!gJ1#LG}BQ36ms([r`z&&uTmP/%87B(jv#v3~Y9ZO2O1,i4Q]>,I1c&|<03ZKaBC}?.PxkzX,95)rpQs}Fei7!+%7]1gDf9Q;FpZi!r"C]Yq9:rukp$IS,%fT6tK([s6Nh>$P}<0*Dkr1s%%?yOF&eRf`b0Q`2<0eU#8rlKsV&R8J;A^s,rOhtz7hpw6=k&Nw#FRq.5%mi{aJYlk_)1RyAh;9p;jeRD6FxRDTly{dBcHLO)#[xpjaYAheY"66KWA}B]*^t`g56a6^61x0{ztR,#bO&izaq`t|(]L+BuZH>Rw`X,OBVVdmO?B6vCGJzO&?cM7EaE_wggzvDuK9PuGAC6vKG$4v_s+AidqH>{[:o7SCq]&FhQEXFfOeCS?|yE)@FN&4RpnsyH>nOn_7vkZOChq@)G1b|W:D?.b~+zp+(T+%kUYaMZCMEt^:+VtkQH55Dfm8,`t/<[.ae?a`Q)O1kcQ|I592ja{,rW[F@rORbMT=;vy`0>B2&IWg*h.SjhRb.qW=$^@SS6{vc/$)GZ#Q!4V!?$vG</K4ph{k8>~xH$x,`C:Os(O3@~BL6#]n5AaO5)gW7#O5c/!{jP^eJ~Nm8r{Rx4S_31joHA8Gs4p%;]g?!99Aedut0cz_7(x&UYb:#@(0e(|0oTh`tI}m&S8Xm+o{`B8}{Xp)?I8.gB8AeB8Xp8:@1S7ib#ko9RYAIFd?!~p>+_8=;(Q~^5VJ6Ke)fF:?5jdQa{ZH6q>C&NM|bs:f8wVX]~Is0_8iEGT8%xj;gR{B}=O5NYg4NPMEr%6::$6jHg>XOqlSRa9VY<g)M:GZpKX}k[l=ZmcWJ/76SQ:TraYcN0EcZY|t1tVX]3GP*JRuMA07rZ7P/S1&*LT{Td%Ox1N^}*vM{NxM{Nx<W1/+3M{NxM{!CmT%qX]jy<[vG`kK{lyNf?qKI@pffjNZ5Ja$g[R0VTlT1(88!WriYJyy]|G/Kx$K@`d|b^=~O&u2O{3(}q{ME_+(6t:*K2/fM^;/OVr}G(C6LJ>/=6%gB1oY=[=J8!MJ2@2L4<|Op4DYe"1(!irRZi]5*NUJu4UnPYD^g?9<U(k`i#_?%gq$3l?rOKd`?sGc10[cD<,yb#O^k`WQVs_!)pfQXJj6_vCe6S3d2D&UrCwR&yQdKjvK34rS_*Y4TC>XBM?En!:!5#L)@wN@!w!ld_LjqM2J;"lbpU*Fr(%JKZ`2.M.X6X&G6+S/Ta>)*TUOWg~F=v{OMC<=@XL}uL3aqOhaIv&806eSOB.o9,$wW|Gco=Hl8Mrx&p:O,EVw3C_"8n)p:m?i{Q1^Ci,8,aH~qJMGikeN&ioZ=_p}%+LQ0M{8b5&AdXTq)bdA}R>.^E6*VV/[q,}mT3[o8E(QfMm]wgx"%/o%&vkA,=]R<b{a*q:?H3,O,Zac*y0*g7h`T`]_=*}wg0YB_+/9~<gBriR?Q0*>;ni2r3V4@q{pp$8~2EZ9Uf]%/vxe>yr%8=HHqfis&U]T;DlH|A/6?lO=jsfgp8}&k+ja#wj7p{aO1;Cp<zgCdeF|H3bC4DqcxAqab8KBa/GN3Ap1bS}R}_f(k(seUAlwoyI`EA6F_P3O#2.D&+`D&>:.+M&QT&_ys+%SY_[:ep+U{)e.[]6O5ExpCdGW2;Y,4gx^Vo1/O7o2.]1`$I3e_+4=a4QaXUp#W]<eCs93[Fd]6C505yZ6#Wxz^_P>|RfqTLVioC4{ntxC<cDd1muU*fkh?:8Ui[ixsMVe[9J.%f7[RQa@JJgoeb^[h?Pi.gTR1,in%)g+}o!koT/E:X$HZcZHXXS+S]kXV#Y>.A?^Pm03gj!C#PH>:F0?M`ryJX!8,50sbAf%UdvR5r0L{di6a/U?q37avGr^O)ieTJy?znV8x5Zqb)yf]THZUR."kEa6kWUu7~wH11wqYf2]zk&J.m/Q3X0[hso"c{H;Hbu`[Hq6%u&u0w)Cm;l>)(M|^iziR~r&O%(8dR,?Os7KE(y$UnP=1C{?%0@4|U`Ae%YEMs;J)|p=f4N`a^]>s!!Y|2qWb">`>*K"vF`1ZS;|r9b3eplqJD/of`^:iuN`v=L(P4/fp#&Yta9.%%7iI*I0~=)>g?}~:.?+E>%JZm#qWFW^MmSoN^/S3DBqJlWte5]$P>H`Ds*@jp)nf%P?0#]AP:^D+r0R8+%y{w>MvloscHswKtrGA,s9B5k0~Wyex^LRI"p^]mE7CXSKS&.u0&24)}Rxi~Q$DVB@(;"UFJ3)Zx@nP@SC5PsbrQZo+i}%N/$8{P?9Hl5[!QiBpFon{r#%XMrIWi?NDh_k9xi1u0>^4lyu~"Y,yl$6;!=ug#P$`k=)Hj/I8tVTM^|}[C|.TR?PG|FaF4_}L#|Wc)vePa4n8wvI~391&=,hT7cZzzRpG>gWBf>;{*td>@gUe?daWK!Fm^RsyXSZD:G57y?IcT50Yg~3iJ6J4tCu,fs?n;=D4~2B1tuylm3oSo8<;i?*@kkJ|Y>Qx=WV([]uVsgfYUD^S8*XP^ZXH|QoUo8T.aIg|b#F5jqgM$@G:H1B3sqnl;oZ^`w}_crX)><)M$UUe^U;pF9u~S_Xs_[{]yy064{l7k&C&w3S[=V97&fsvq.~xrbU@lG@c1sR5wt7O+CP8o<3yO0=>4?|/f8O8(w4Hl*KL):<Iwqu<$dH3>,_7C,7,$Ppm)m2%ee]5|M1KXUkagwLt=CeZ3LVb.{${fx`_ne}C#0,W!9xM/{n*R)q|"axrg*dqDVL>Z>=_#*Qh7&M@~+^RQ0aF+280t1]*]`@]2h?u9@oCIu1sTr3,szaF6a7q}fR3RL4=3)xF.q)/_*Q5wv~)<b"g,#~{SJZs&,C,GI~28KHZ>8w>ArJR3ETe0z=zeqB[zPiNqA$F@2WqwRs.kJB44rvGxc!YD}%UY.4z:][:hU_2.LE4;HFJcz?V}x!.Qvn,y8>I3}4p4k_4ejLeh%NQVw56j:P;cMV9=L,/6vzEO3PL8bAnBq4[{_e&@:DY>({mO%t=naT9nUd@q^srj`?)DlCpbbB}pvFZ(O{P,6ac=;"^j/KBx/YB3oIQrNL9c<kVKFPK69$EibW4?]IW$=g[<N;+"k.w!ldp!aehTl2j3,=;+7a}Te#8xDF02~X;r&cm%&([LhF^38hfSJ#Z=&xP!eD]8PK|exS./zPVc9ulg&aMh1Rn[3_gch[_WJ(pLyUlvI2g;x8LyERqn+QP>T@=+`_C67js:,dcQu=m;/YXv[&!"zZVwkZx&84kpR`v$MOChks@>jGMu.>j/AzO7X:Qaj(5F%AkTzm9NnhDb{2DkC1v%B@|)r[_1STSIJ(,%h=eyjdZ{(JOag<.nC`?S?97N$a;%9Q7b<>O*3|&bL"}$/Dav2fRk`8j~Osq7rN9c{&oW+W}3zAhoZ^LaELQ~g@(giuraQb[9=>$#x2`7)uL!d%904W#&nAP6eH;>*R&wq:/4KcJo+bD!^:@@=X^<h3a3=3e}(L(7!.#nf&8us&%&8#]nQr,`o?0ofS68PiL&K8w?]>HIha/o{WtNJe=yC_r=gktnf{nSaRN&;I50cb7GK2U>)]Xm%`TN,dU4b?!bYAv<u1H;2Qp:7Fs{4"a1U.Xs[,L&5iKJP{r||j~bk1/*G]X@sSWJf*fZdLJXFp+UT(u*%2,u9tg#|kQ*y%o;,WT|1Y?:fCEvQq<~[>R~@^]j`S!2,$Lu3]g_u~`*}y>"q#`F./ZtVIx{l<|mkcD|m,LT<WVXycTC~LV"U}w]*p>xpqQkjO1uE0,`!meBG)x2fsTlrWPht[??(z;w7*`mZy8trC4a0v%@N>o0`K.7emP`pD2q8V@9=fC4hgX^;uBO(X9jJ#}<Thn/S&vllT&Rtep|S8Qh8_4j|H2DsH]k!dh5z*Hz4;]w!q^vxhQA5h6!)R;|Wz5[!ht*x8!."[=%j|!/xx,xj]|)ME6Bz^VaOO0:6tfAWI#J5:fMf6!P[X2e7V8,xw1~W+NG!JJe195VL7Q+d8yTtjbbmG<i2)`ixU<[Z%SPI4[_"Ko2bvu@^1j8i"G7TV+x_a!,GN&5OA09K;5=IJ(ZG~J_v"b`q3@`"YNlP._z46{,_)&9Dv@Xd.!=s=i%df`Y0QCqVvHm8ssbeB8"&Pe,uAe*d_uX9)wGdG}1g&??y"&W~6$jX&Hn<hat8hF:zoOc`_sG]&j1QS3vkkaqX8iahMaMeL};m|8O<U7k{0,G6rfl2o,OhvCbC309|oo0[1]$t1s?ftWefjcXme$X1_JH+2jk5Ah/ItQ>TF,nK*M+RG/.0j`A1qXD5ff0Oy`sMeO?0>zd`sM5cp,0a7wh<"jG|=YPpvZAVL6EZa<gz`U_.[==f_uRN6TfV5{uPm;a}&ISJlemE?EP[8=rUP,}Q$6ZX_}c!+3Aj"Gd9NS]`A7|b_:K6_S_iLIXyZ81gW^=+`ZZ6".BSE4L;pz4>|2RgQJ8pV8|Cq8IxP{].Qv#x,@Pzd8"`q,Dp^+!>#(n5wvo7@eyQa;doVhaYed:i%)Jvb2Ex8jI[7!TiI[m`|%?F)Jy>q^usg8X>|SC9ZsvbXrc"=v?x9zfP]<#[1PkeKojRcfbknpw*^[U^QIdQC;H$~7xl2cq*Tap0u0iXoXm?88O}O0p0Dkho>091gve%Ci!.:dwh#|CZo8=Y.P<S*"Er/)h08:KxSU>e=&B#+bPcQ@h|6YL*.Rzr,Q.M@z^V(DQ{ZE__u1|bS_JviN^A;)(C4uzK8OYc=51xur3W&U>V)u>TC70dd>qFy.c"ty]]DnPztphQ(Vh&rTe(*6^+5,2HmeIqySVNo7HKqugQeQ8&Ov!r+e/*Lk]Ph=vG_9`K7bJc_w?eh>W[qh<3L"cO($UN%EFjacu*5cV&`(C70d?;Qm,t1rITv3~k3#uHEbFehWStRD(CPCrD34ZP*Ju:_>XV^KBX_sq#{|WO5_=<R7tJ0EsDsJCy{twG8^bDSpY=.Xz13"Wi@XF=W}G<sk;1%`uJ!bMs|voZ1:;X`v1U`o#b>Z&#X^$]$b2tnLqcK~(wt3fEzYB#upK~l:mX",LTX58|6ti0kBv</%yLS/cd)pVL`y9wB!@x;9sx[XQexsrX>h"7:DQ7NF;ghCf0I,fpH_3Lp!@!cT~&G!WbaRfRj.vg8zP^~Bt?m:a8yHJ{!pK^%eC>k0*^Dbq#<[aC&+O}q$}bz4z0$#xSNJVRg/jwl:v`$iLY2jk48%!l&fU)]:Z8G}EyrGC1nBzz7W9{2C2lG!@=lP?@[d||zv&_L6Vfur;ik#3mhnV7!vp:Xr?%2xO.v[xo6%MbK:Ysbuu#_.370c|G9;{:}q+kPr@[S5prhU5Lz~=XY|,|2=_Dx^|6sr&/t]Vq%bVV9E@ekJQhgvkc#p=XejF*Mym72#*dv4?o~pFn![gzh,L_!C~kgV*Z3YlPc1/hJ!$%?th)75wa{ZUpm%MK.k}inDb0:T;O_Vs%9;5OlPR%8<LC^o7xEOnvrtlSe5|o=rY_/l;^[d!@oyA0~s+;4d?mkPFW%Z,@cp,b|TTN=5G:.?gW6Ap_KNeL?[&qX>R02wKQa58cDJ_|?xvNpd)S5U>Q9y%uC6Z^%P,S!DD=4zz[kdP^}qJFUP`C;Oud^xw!Hm&fx59*F8Z2T=p5OpU]x|g/p:f!EikBA>tJldi}4oc1eka|n%I23]}+rpHRpm{}b4<uvs`4+i0Pi;Wr1B5vsF}p:Fm:q<4z*jh{3Dn<WrP~{Nly1_.UwHJe^8`B((V{!G*71[Ae$v)gmiBQ~NyP4Y6bO60]%Pxk:Y,6M<F^+o[b]=d`JFGJ!d4y{dU,67P3"*<O7ELOAP9{#:tUlw]R$x8K^dUvc^Iuh0]@q.jBiYC#47H(yElV`D$+2@CE^e4%k=uJ8p3JI:ovqZ3A$)v%k"j(,23FN0|b5"I{XF|t<KpLJgv}N[`v+Eg[,0b{SR;e]XeMJ["df}l0%sl8D8Ae[S`Pm"z6{T4p*P?0=YM;JOOd1Y5&c2:cZimeeOMd6pAurl}K1wA0/f.UX,sko}{O{3{x}O{36`l&we=ByL&[r4G9#D3tlcP<({XS?nCg3,H;*#)sBQ!dJ;^[[N"pSfnyrZ#pi,Cx@#pj;55szI$x|K3S*le>;vG#:WTrld)WU}y}MQ&%i!S5`p0V4~F0Q+_olV;X}:s__sz?UEJ{,XOIqn5*[JVGaGidU;2F1s`/Uj2QC3@RtdNF>[UEANhKhSQjVRoEfHSn|W>_DjxMgwktEf=t~Q0,AMec!BJ{xBZ&8>oqDXQ2TC93D<`N;IApJ*cRRh))<I,(1*kiz?r4naWj))<I,MZRsv.T66x;&ga{I5#KxaH5bFXoVP&_~ZXb#QQ7xTZf)s7EZ$JG0?k6v{]MP%#)i_p%k%De02gHn+|=WV{(F`!py(&7)o5.ngD#l&hyk9A0y8jk+i]ujbfZ.)s6prZVTWa!jyH1gveJP29)jfL9xJ7,A>Mj,>~aj#TVxRc;G:;Z8,GtErh(fFS41*dB,`|pfVd[3qXb*;UW*2&7.5v=2`8CJ{R1^3c}KpqoSXI*x(w&Hk.Vd,~4ms!Yu"c<(bBQ.;vM<t#w#K:t;)$vhy^ZXbf*KD)O1;xVi~f6mM|BB..<)z)xcK{bD<H|:w0%b?xl(9hU}1FxD&"M"6uOxaUzXge6K!_(`WMg,[xcxo{jqJA&8NVE|8&9,ZmDECt6NyRS^;vM;z/u%<](w&EJo7f]f<Eq"9N_ys9)5N%;3!@!{P8`+U<w;<^={`1zT]*yaB|krp.4{_m#q&Qakj%0Vgt]e(7~::!XO5G]n<S?u<Z7SP2%^+1Vq51Ci8QDK/I:M6WSNId!|Yb_Q7&9:,}i`q89ep5ccF/]W^7!/q/b,X1TX.:v,/3wH:_)G9er";az)!tUtEfd+b|NDCd,W=}%MLaq3V(bNVu`ze{P2D$&iqcr*_z+IhnQrp&%>go9?_fx%iy2(1!Rrf$]N3EWc[pp1.&;4,<:>g(84p(}Tme}D2&%OlCBR}4,D9N(n7]=|[{5>lMSh+g+Ua9k1.dUV.s,C.tf76OlHyTJnSh7p7XpTeX(`|(jq^#[s#o{m<bid>Jbe}i/WSpG!]P[xQ&xdzH.ZS/]fp1.heO3(g4xl%@!ie_F}8vKjaj#Ppt!_4#@|IPtc}Vl1pQP)[hvJkz![LB20iV$iYO50c&WaO!WXHnH@Ob7&F!FEdMaClWa9dtk[FRjve(w`h=ta<rAx8nX;c2xAkAS)s8w{)0cA8#I[Wht&"0c"j!W&WWgPX8xcc2dzJNHJN0C"1B.7DH|>Vug)@eWkaWel9S5C~WnY19DNs/~U8>*s%{38!y0]f=,AkASru/F[XS,PG^RB2$tP,J/m5:[[%uNI>LGOSu&bf[_<GG`U%},02"2M/t>v?|(otSsc0DdMa2M*M[^*wu}#L*Qsx_`sJ3wzpWVW<k`f[I7Bjg>v(%c]fX,z!4%>^5N1gEzb6Q5ea2TkQ(O&;o2SyT/jau?,emPyZczQW}C|8B/%!uS,`%}|#&~"miuO$2[iUMH]f@EOF%Q2DlD&b9dyGK&8oNU<2WRnnKa83~Z9!]Y#.~|lyJ4_3lHhY~T?l{6/BJ<9?p:.;P*+bGX7EN:d[:YcpB6a65rAeB8AeI)@lKwwTCTLKjM`!HU*|,tuM;v],WOsXJztvFAX=LQO;%ZQa8@}rEm?!G?a{;q;0H8;zu2NzxHj9F|8t_wk{RT5z|r[|*`)vXW:ejY]|g0]|t~sFa~*`u[L}u[A/~K&s{4af@^DLN/eLV;[|c$xRb.P1*&@m(=:`.~{mMLz[J/MB&`{rb[vonZw,lo5.<]G8?e_U7B[x=a`V=lDE:lRTQU!ew[:2A<lNeAXY~]2?Gk09eJur1b?E5=6*AMao6%0!IWspR0[zx?Gt#w~:)%(/_|Xaq}:<E7u[)gBswqylD}l`Lyb<&9xOu7Qea53VT{:;DwR!J}at9E$[TddW3xEpVhm}.(H2Gty%*LxB@dR;Jzs$H{q[yy*^`o$&@l@;_;U7TpgNdSsCuje3DdXggGb_*8op5&9:=VIv694qc`}p#9H#Pf~5:uRan{3g2O0~GE9rm0G1|yzx1?M~B*?w5acg2)W{^(}d@()*@NLhm(eLQUtg!9_?fiAv"8u.)[0_3Ju8_?g>"`50sGVcDA.e0F@N")s5,E3lP%qgNL~6~.,L8b_>Zijo3LR~DmB/2>">%WF{@Y<B,ZHV#qva2>9)6^7O[5Sd5G6#=V:6B8AeO6wWl<f4ec90lMTOWD;:)YJBAABt*cAA7F8WHzMM2B%G%;FsvDJVJ1IdKs;P&yEd%*$I1XAAAAAAAAAAAABhR^l^R^1mlwg19^a%n<*1t<,/jjiAb7N$3*$:d,&F&ePD}W5?<z*:N5xQu)U%wg$u@|,R6KT4WN+%8;L):WhjcZF5n<}6nJ}&3}|CB]w5;Znh~?;|d4Olmj_kn}2O.D!{Gmsrc_A7`xHW:&k"nP"z1u9HwD*!OkO96&AWy9M<"N6j{dXZj(6WwP)F^}_bRs.vicIhC9}G**z<SaUfrY"_H|MvgAs+vbF>/~wG%rx2td){y/m<M[]t5rwhQ1vibvQ2m?H!C3+B+}er_RFl}Dv]05v;>0yfSfnh+.1F9ML0w.%Ij*/R%nr=Y&Z+$5)P;;C,X(b40@P5!*ao4sK/M;dHVa?(s3Kl?YhACUu2ZHF9"4v(V@R1pt?~j!KG_O?P+K!gu>w,nG$?ekhV]X,b]I:vTQ4@y"4IY]v>"euY3@6oWf>Q&Mx8=kt/2+"W`H|/M|765B)TetF>(^gH|;:!m,zPt^6sE!"Pk^^&#,#M~`W/7&Z4f@cI:OK/[N2O$;q3{x+?10ot`BYL?@d)HVbc>B}G"+|6En!TtF1!?mNVFY{.0Lmh:K}N$`hLvO[`d6c~12r{i@b#<2QYbf]iC#y!IJ;v=FS@uKiB6ghDk[)2r]yVgT:/!%|jvUY9qL|:cy/|vKX_AR8fEo/z)iha.}Ewdta3i]b4*j3(~,:;we9]HrRGTgxknnQRv]=A^j^(Jf}Dd~7=|]?,gT@_Zbv4%Wl[kj_7(yY#,%X!qbESY~6+M@+I_;WKZuZm9`/>dg3,LR]idGA#{]e7^[y+lJTBR14B<xWrXt+=%dek{AtEGhmh!*D|U]}k,tkgqWv/~_Bt>3*(fL>v)0"j++PI>=ST1q=+[yugq<}_FnZGou_WB7NQMIvyppB{mOZrqIOBMJNr@}{$&(1~%D&[dNVVi.C|fcnu%jbt[s[1[!7Cf0W`_M(<z{2V5W9:0P?Y(2GfXq]a6]guKhpy%tt?Vi_dN1"Wh)OtoU5Hg*e]07[_pYNs2#d?GD|z0"0*7r&__0;.yxC7sG=9az3t#i|C/pbR)f5=1R0HfmQszid|UgmkkQrB7Q[DPEXv<giMo.r2)JWY]G#`]9ghSCVE@5!3@A_{}NKLXE1R{n10^e{A%|83p^{ZxK,4WES.`lYSe*!,H0(Hyg,i`O,##NYCoXgTA4uU`Dbbrms9*+]vMe)3~h]J#v&!+F*u)bq[3o91|E&.sM|~lf?]MSx)"3$v!fC+^s2nwK&g<mMDSYVa!_[PP[>*{cBe70n{&B3=LfbR%0?JrRZ%sI)<:tH6=1ls$f=X.L4T=kgtBcS?[F&YFTqfDO=:hIl9seD*qy!qMhPj^>&:2SaXlrz<vSv!F/2.h9xBB?(8Pt/_"oL.Pu%{~Fr?HIa6nB`Z3hiEqa!1([G,QGk5ue?j:L%Ho%G:JIhlbYrA../VZlBw?IyeZ[Z;3[H2!|B$uUpQ<9Z4&82J4sT::M3MzeSp=qAOpV]}.!<hu?W9JhGlg.gs6=(~d<q1s%0+fvnp`(;J8f"z0Xc#h7ucJU!}3b4X6i/T/#J4};caB#SF4/uRO]$au@Ru{o_O92O$yi~MKF5J=5H{TCC1vW2Z1b>oogOqmWh_Ip+!@Sa;t_WixEiKUC8YJ;U?5B,/Z=~_0^d31M>6~Lg4k8;=Y}$8*yJw*XCrlCv7i1VTD#IaWydywV1!A.]Y+]T;j@j8,8v5^n5::$+o_I3=bK/w2C2Ik<dO+cYeFc{8aq^6h:I)9@h1Z$Pc|G[*=!h}%a,2G~RoAlaO_:kTJWNyZnfEJj?=R>!mv^*qL6#wWQgQM2Ct7{S0#T:`9xacQO33UP7a/qo5qc&a|(A@GA<.bOyup:9Y7QPIoSdf=]`{4ncIk;"lNqp8bV*$yLEv;$n|[!QZss`?Sp|6|*}Fa"w)LUQ#%5h2DD/w?qU?blZ`u[iPHY!J+o[Vf4#|O?]1LRC4I8|4<=&X,wjdfy|_1jj!m*Z!x]/z{*Ou;xYT3/&nWEBS.M$H:we4UYUe<V3S6mp/Mu#80v:lzlhf@G)S,:N#4T"KGe!]7";I}.=$ACd,^w@DHbTQRN43ITnnx")Be1O,.{t0kLBJRH=7N5ZEdF%V|RjX#rz>%/G@~dkd{@e`1lzmT@Z2fcV5;uyO>7A7bYlf!iN`o<p`fI"yJ>0,,PS7j+|E&S@0E.Wk|[u*`E*.y/4t[:(P~Q[P,a,BP1tFtoA!R]OS|xi1$5t^vI)`{64n3:5f+rc:7/7W=$:)+Li2{*FWl>CjlrSo(q59"hudZ@;$>!lPu]mY?M~1c.Vo_Oe{o<B%79J,CS3+e03:GG7[2K"ZSdA:G5d$15H/ugFC]Aet}F8;ZoEEEJW1@(j#W?gr*1Al_lMCaO9x_2Q9bb&3=Np5Dkb`"mv8{,[:X42~:Ei/Xf"K8<:Lh4P)!hm?DioQ5i@EEfnpJlbeM5jnAPYsa8;bA98c<bY(]P`"zT"COsWBkk$u"E}cp9=u}IvV;27?9O/f7>=9nJ(W1T&4qXE[,EU.i2S.1b5Z?zwf&`2i9/WB{X*6fJY;7"BRb!s9i/TZ?C]<Np<o=cx~wvb)zq]Q1n,|v{),["B~(?:[*vhmR_!6^/soy.kt^pY_[l|B{i;mKrXZ>]@RcvPo]k&Z)HW5sMIWE"%*,A?"}c~[R7#;oBmYUY^B^da<e*%Ot1v";LP,bFGJU8ReE&dXjOq6iXtnS:WL`ZXQCV~+o4mJd7~g|@/=Bqv]rs+H}B#1*Hgy{mBkTzb*%l2$~(cf%=/wYaT3PpsQam/bkthX|H;CtZ#3P`4hz#c#Y?J9|^#ejMk2ro#[MjDw=t}(uISA~bc[Y)&.p6;<%L7Si&XZzEFxN5Xsf<zE+5{^U3u>FhEE^@">)(GsW|k.(.mNdCxb~hs9EQdg_J?!zODrv2g:~1G*|GivZlpw*{<[EvKG^w5;mu1nk23F`ZEG3XFBeY#iAL5:^_NFq^BxU0fWOqqLY6d~c$]kPstYNdOkW}"HWe@C12n3g.0@L0^<Fi`QUMDzO7v_Tf:/`8<l)|&$6jY.;SUYV]kf>/P)XRxJ~%1`46cP})A$q*LGKTFn{(oO=7%+GZ*(fR):b,98y}0XZ=>TCmq?Te8d}+JYTN>(0/#dRD}#EMg@C?FD:t0P,K]2f%LyqY7;C4zvNCpY~S=~1l2nqKI<sLMzw8`W$2Ix{JaK{;wWLJjT1q^`[GNVG)AW@wfJ`SjyXesia+(=<(e49y,#J]0VaO>TBa|kR%^6Pvh;{O;ldlo){tFWfE8bJ6U7[|8GdfZxJ;3s8[P3pfZd]upZ.7a%:kOL3WmiZsQ<YyO$+,kqI0N)u_kw9FOO*:S>I7VLgNs~ZohH{b[1_4$Ku=kt/Z;q5WAtM#Eb^Z]qg0m4vZ`pPRPN:M2~B]8kSFgTZ@pV3D|5=n?Apx*y[1ENl5.!Dd=!(u^(ov"s[]BU7*!2h6`)kEzwQjlX~Mn;GIOBQVtI|k_qW*W3I+^d"Ax$:/1WBC5%H8n2)*`L6[>|xz/BMjyyFG?o"+YTa_#:}T#>tyVO8E|=kw;aC6.^q5^A7EWSa6;%aWHdty?WNSn)doQRCi<=Ks#s;Kd(Q%ZLmt>/xFv3>]oM/=9W5a=i@&U5r3lw");}Ad{i+vrpZ;JynrY!UT)|nWJGHvX2if(E~MWRF2fG$XM([cesVy*K)gf^RRxl{.upmkGx+74g7TiDL2_`.&Y4L1fU4Y^yx(on7WP2M,2^j/bT{FgVn)F4Vo;I^13t*,hSZ7^o:~(W98%H(+gQnQ2RO4sfpSf{;PZ4O?Plc;U_`V~Z*F2ZR^cmU/mQg(1eYQvEB6m43B.E<p2jZ[$(7/U0dE{bu9t}Jcf~s4X)_{6QHB9sWi087!oOjh9EMirjX4`)rcCv43Kz4;!?=lH!.rVH.5EMwj^uWJ"_{MrYjSd5$&tE_x##:6qy^1^|CQuJZ,nG9OW*hiaQ*kZJNaT|&mZ#mKD&eq1|qBhG!(wsIzv1rBk%86)*NT`3J@,x=El&NvKSB"?w%V|B{ZcrCZf{_y%MWVs8OAw9viKYa5rL~3OWQc5By3RIy!Yfl=VG<@!UcW*.^px7+^k`Pab,E!>guYWn2<xS)NRRc/CS[~Fg!afv{TREu;![1SXail+53dyBFpK..f%oAn#7m=!:[`jLcSQZQV1U~dAiN%syETP9w&[aIE}+:y!0y`!CWR^ZjND[0ed1~Gq>+aO,Z56#FfR4sFZ(QeAl4ye~kl#*p6a5IjNN4ot#U8r,tx#/Hb2vM/jl7*/`jBh(0>%G^Vj$[<c(WTmAt[@>fKx/kv)~&>7%wR#*FMz_YI8($EknWq&rMT~)RlAF[,+>fO8h]"n$*Cdk:p~qfuwPoN!ZIj2)|IX_B0._+*&C9YqYycooHNb"zRa4rgM_QkQ*kbwwKK`4`J}Ih?.M[7x(VJ`$aej*;k?Vw6@.q%HG2.(D=3c4qpI?`6H!fJ.$TH$w0kNwIzb4wyiZr$pu#446p9<ud0zp{|8#SEC8x*e[Qm$|GC2vD9BTi:_8">beZ_Pq+~^zyKZ@alS)v~rM$n0fJ:%2%d]R^uc?=_SwJ3nBv0EYNtrm5(hH"K/)4FM^HL1gJUt5<81Akg"imBxkQbF21B(k=.q_H@AyTkv@^NS,3r}jUEh#cX|4v:nG=?}f2A/QE9C@r=yJ)`"2V0XQh0c6!^Ky7;NO@xp{a}(4VJ4ikJg#tD0iX8%[Cmaq#/8Mf^="!%>Vbmx_3Y=IM0|^/2X|u}L;(1c.27juk<yN#_f,`2l=R~s#>s^5<3P+HHr!cP!ZNhc9v9tp/|qF~9,gH4isy$*w";@Z#g&qE8yK!a`M$8~7b><*gskfShd[k?;.B;E,uW"(S,IVFYU2%I0HfJ}C65N{EbW(U0RU@Uck6>0bj=[4Zl8L8QYwyO{2UH}<fkfY?aK/p1+*>)m*!d^ptQ&D|tZ,^z:1ToCcOPz8<)qX/5g3hv?wHs)3NU.+L;kbfyg}0EsHRcR{Vc=j>d){7uIaGl^SD{Uw~Rpb`N}_mmt$`kDZNV1ngzsM3{#rh02c99|CSCox|XR~^*EB/W(+GV6,"`iI"M/mViXboD(xBCS`2a4/Ci0*aWtv]Rc"B}AlI3TEP=ki2;,$)zs5cgV?aHsGEBN42.Hf@.?*zVviD$wMWY#Jx+oZgp|/[}VjnDG(?nPU&n:7zvG+h,4")nsW{:`(>^&`$fOiAN$ezPv#~VnwxW!mUNMKm*TNq<7e"qD~;8:>^8csPZRF5Hv!1W:=9qU7nWo[&zR/;>4;^3Q?6lbjd8.kAUv4D(m{$mQG,~X.H2"`6NkK??RQ1?r+.tyK(v1c$ZHbn)7uiogqR/:z2JE]"5xSIQVD[HtyPb}P|2U#&}wobVvgz+aAxf[zZ?%^3F~TFyW4G=cY/BP/gvGs}!qu:^!B1qrO[tg.bb>^&4|f;2maojAlo"NoE6cwIf$s+*&d!4U("gIRlMHJKC~5oW7EfCb7aq=HXSU59$V[>mdhx5S[0/qlWB3VYc4U{H5ihP+dz!lh%WI_q]TMyo3i/>.,Ib2:Q@WYN<gN101?jGy5?EeMf,]*ds=l36;3rq5?JeEiE,>!OGt~TNg*Yfr%`RVYA]=Lzp:>{s~<93iJTrhR:~VQr_{kJUXi99&zRm+jUn=|sEl(d/nR7r|p.tlG:Dv&g(?fpM$|dXAQ32TF~:&QALRH9mQ(o2([Y6hOeoTj>B2I3J@=~2X>e~JT@?];ZgjVN#)V<xH~t7=+:VB!Z=HU>~|p>e_z3G]NU]BDQCRtg$*GsbCLuht+|yH42c0z9M_ONaci%yVHBIc;jMXw7;2/x><4f5w[A^cqC]UQcsi6^L[;j#ehFks>z:H)l&]`h<[.TE_XX/rjyMe{;vHY,nF0Sbo1r$(Zkdv!/w&P:tTm$@,Y5HZ*|["Hp@avH9YJa[Bm9|K/=]Ux?9Od!;Rn8YP%iiw>!4+{Qxh>/)sejdu_|$4Jo=[b(8|Q3g(S4Fuj5P[YgYj#Oo,NtC$neZ`c`N:=t!u&mU|Vj:12orox8.U6^3)L,{V(!*yjJcdzZ*Qy0?RaRWh!g(KjMhOQi:H#$kKw~)!&"dk]KW~z?XP$#K%t^ix%"9M:aAE]FN_5d7{z~R^V@NjffKLn;p<`zeTjpP"V%lHKXcXx8k.#X_|0.i}$pxWE/eP/[E+/g*NYQS)e4m9k+E:7yf|P~2kj9E,~?g/!ywXJLv$z(.emyhjh0igs6FPa&ssT`w<KU_Fhp;g`6TVr5&Y_M2vQFZd8+r0O|YIw?gskVU%D,PZt*Zo+qL/)nc_]dXBW[?nJ|=S*(B3@*{&d|b!5"p9NR]*C";5Q%=>G5+FSi${Qt`k{hLA0,}|ub3@E$V/{U7D"l8uqY0xBBe#}>%$(#J2i}!bC+UFR:BY2h9lof{(pR;/m.oMPjxZRQrR0T;]ZrBHT|mVUi+{0%@>)^3Q{o&/RM&#3z:Gxaqjq&/1,#8L|2Gk!+XidCe=M3AwSU#[+22NI65ym^Krm>pNNXG/lQY.>2V,SiW>>VB?`U,oSzS2~Jy68{nZr2*of0ypv%52^%`~d50FouWR/k{&kjWf!"Z%Agt&C?s..^fW*gr$6D|IyajTH==)9&^p)#b:H#_T$B1r<@%*ed<|59+zt84Vo0Ss/8Dz1!0%g3d|iBT30#VgWnhbJO:W/nMjF*hn`;g{W5#q;?5%hrfK"Hfb4EEX2?P|8A}YijJZTLQL;J=}*DU*SRD^E7qItF3H&d&SHu8gbw3KJ.6:aQ<:nefPdWQ?tE}j`bZojB<:se=1d[u#)T+aXty`*JPa02@(/JB^=/KO(u%8LlQ"pI/D9NgaOFqL6nJxzyd{3Y3Z<gTYV)P2g.o/^=Yw"DWqqljoL}.4Fh^0no.fdX6FI0G![#/0T7Y+}A=._l;:P&$dXYfcSi[:WPdGHs5<v1U^SfI"WEJZ8qwJQYL$xKO=jH:bW}(OKWJJy2/!xvv9~NJ2I;"pR)IB}LO8TTikW?.*e!JR@mV|h0,)DQPZHvHmK&W]+=Js`x}@Mr6p!P5QZn4{$!(~!8T`<{y1m2Ur%t}5uPX]Rp:~(+Is6qGe0Ap%&8dSU?@$=caX;L|GQh]>U,rn&u,]2&NB>h6:a49qoX4o5XL]4{<qf1[|U<=JxFO6cr4p;s051*=[:3YW&yqZ%zW?kt_rb%wWy#v8_DYI8&,!PI1xl*x#C1tJt%WW?Pfwy^{^3k9ay+q?j>=]@Vt+GSl(}MDPtwl^>#TY)R7LoQ;oR&@5Ju8tnHu!Lv)79y0ylMykVg|Qgn?cwjtGVEfpN0N>?ZHtcCz|eDz[Y*hx.x#O5?}Vd)r$eVjGl"@k@5KyjR+Q@i"v/Zb_wg/d8R),F^Kn<+tsu:Lz6no]>U6DZSt[RsI7Wg+LXK&>POc$!MI^&&}t~#cg#>]t8aymbB,.=%N+pRYO]jd@gJ)1b=nJ++3m]";p<vc6}:dl:6?sBZ(o2%EPXSeHPr3OadlAFjJy?1~JTYG7v=.!~Wm2::z^TV0n42(P"nu)1,I<McLM9OsrZbGOC*`/]J^qQmpqUrFUDdcN$M!0gQXLFn%GZ7=jAF+ke3/Q{F8zzoZ"CwM6QF#.jm{W}iHbD7^JFg@,^eS(T/1C6bi=76:^fX,WX<IAUM.b<s1Iw*m9L=&{$JVCkR^y5fU_S7wZ!U[Wt$?zBpQ#`+(OMlE^4n*}p<Tq3]I8W|9bg,lQG)s#XQ8U*V/>yEGNGx`[Z>j%A+C4M7X;2nSFg+S+M8V,du!Z))y"8]aSJ^zI"j~p.w,Pc)Lxl"n|drJHyseu59f}Vfg_.U:yu4:Xl2Dm,F0J%KS5t!kqYDY6Iy`0X>2*abVGtJ_#n+(n}nzE:3|ou,W[B~f@&n0`"un?4>nLO6E8jZmrrY>K$<tVs@@6Ixo]A8F1It!)C5.PNrmUT9LoZs.;M/CFL5z1i0oU*e3yaYgHtNzWyXH$`8>PVeAE1!+9)ksk4ZYqS7G@akcvGTh(#G|#p$9s0Ip9g1TQTum&<xuLgW^1M/>y~U`*"t8?6YA?pVvL5)5!l5+XI0@P5jnWTO0ia&ZX;_TTM<?:0)v*PW)6e9{3uW73en[{<<E%T0/U]^stUo2i0<qY@%&S5#f"4Ur_R`ANI`>/7xBty}7Nv`qmJEU{tF&Pe`m}oY>UrH);w72!OMm4kH,#ofH`~V=>%I<u>,TG,^Sb5o5I0YEaJtQmxZ7mr<z4~aaXlp^<|yNX1<j{;.cUWICSCpDV8U`_u9MVBOr5!@d%ZKWN^!g,8bC&|a~>`>M:Akbp8,QoLuNFX:J7J|Z.IxzWcd*6;U?_ab4T(Jv6}L$3+:bK/>v?j6J3jiyPLYUNLAQvNSeN."R_P1%7^S8?=46ylBu=4C8N,w:&hj4;lRb=z(+3}DRN$bsVf9bmp3|(P?^8,=rPa8M"thgImt4_&y`tRsQ5IHbv.x>Eg{T5@PGYDxL[Wi^h)FF$wd7v`G?IRFK(nu@E8o/2_gp+3rxSR{93y}h:e+*{)reQz1Na5a{=1+4};Ga*)n>%Nd5l;gHuZVgZBz=<#YQwsf;&4mZjOs]);1CnxrRC,j|zTm(Ex:r,_!|P:7Gl$iJ;m^HQQp0`DcLDgJ<1wtS3;Q7fGQ/*bh/rg+T[M@bNso{D19j{P7kx_!0$L(q$@G6o$jL+tb6>kk9%B7)zv)x_*mDt?>h$i>E%U8?JeA)nDcKoRif=w%T!:qs;6IE7n}l>[<fG!vZhe^lU:!D7|Ni9`}3bx#^LKj)NaRZjSr3pL~uzS.YmWWRb%92{^#Y/=xj_n~8;t4/`HaidC|b?Y%zq<Scms6v$N~|^`oPgx}+tFg_c<KJ$?u(f}Xu$`K=C3JM)xxh|v,1(sns1*[n*EE.V]naG>J0m7.Z|No"@Dh.di2n,,3]h]`.4tTb4v2FW36^s.wizf1QoNkng%.87#bBIJ`#Dg~Z2$Sz434!dw?i4LlH(dGXvHdGTnnFVziI|@0H`D7*q0bueUXf0=^a)T:ka{jCNnG`wBE`g+{cd0XcajC=1Cd^%12NH="kg[(cA%E{1~EWJ9dp6T25*rSHk=hAZ_cz5^VV.xw<RwMp.!Dz@e{_O14awnF&.LOvyyAqZ+0q(.Ax`.>Np#a/pkRG2Cdz/v5dPmT6pDAvng|lc*+R*ZOMUIu%9vWYF,?wqbR7}&{iRBrGiY|2O8hod#7:NK?q)0Hy6AuaR5PP;#hjumquHuC_O;WlF8pE)P*:Rr;Noi#VZ`J;)`ZE8P4lQ?R|y]G/sB)m#%ibzl=1g%7OXC4b4t_7]v!noB,Uz64,:a[^!lKBZRcpr8Bq2n9UfAW)2Z|lsf80xQF?sd#mH`+JNExd,2pSs9[z2XI.{M}[SZf0I;pV.f9Km{kM|*,_cit0CEb_FkkKD|IE>#ly*VP]PIG7c9GhXBZq/<E/PrdF;b]kvosE@&<F4`R_3SK4@K#eh)XxUiQh0^p~#d=,QnwU[3ejKx2pWj$5Hvyb]81Y7`L!&F|F`P85`P!eWT4B[Wgf}/vU0OTFzGoyij.Ivf{vwkWeoiq$MKXl7e%gmrO1:ws_U^"+@$m$jd^t4Vr_96^*q&|wS:>3"i]P|R"/K<#[tTrorIcw;/8J"|[Y32}?2QqD&:vJ`d<of_saK`:46K`41Lqf[wQBvy3Z{7Ep:S*t/ua1GB"=+G#_".cr>()NQ&Y]gYMcnzo>MTd:M^;mV#I*njrd?10J@/R,W%@@N6`*T_3+iAn,21<j]`2=OyUf%{l"=~=)zmX$CrKpya.XAK=1#_T_5TFy~(Cz@>+O[LDstLT=OJIGR&lHFGy8!giUBzEJJY:G:eJVzMy[?/.7eW.L)Q=G.YK9<&+PX:wCL1!6^1o?W8sp[ejpf#v~iPx&l]wF+i5J[xZ4CQ4dH!"/X0b[LTL>SS2Fsw?vd*`OJ>;:Yq=inQ=$Pvo#Sgs]^D{PMp$#,>Uj!NeJ2!s6yRKtsFg0*FgCqpfc2RLku@d$Vnk94ZF83:bg8h5{&aX{g/qwh]rLZm=~Zb6/Ht[V&C`YiW#4;leFcJ16AS1&)0K3W8*8P;l6(O5nS/M1,>yi(EK{+ZA/<FwHm3&CjwGl2E!0wce8^MO#k@A&)^R,J#=)+,*7NBv:;GL/cI/.m"&3|fB]XE`R}0ooVH/l<1TsKiERC2MG:7vKH4Az$ac}@G`)b!K]Q.6&{B!Sb~SHY]Ec2+v`@|0zYrF"@jh[wJo&J6:2Ns5T=^MU=jbx:U]>4f7<pdYf,HpEDaAF;0IZf@ze;3>q0/*/a<PT8^.<m#"G^25zR<L<a2;YrQK=q9M$=x0X;3h:)g@E*zmDmxn)1B|}%8`1f]}FPEerWs3To,m{63=E`N[l[_v1Lu8K,?R12Y;_ibY8I/lw27}j_>>p;EYC{*tEHi|~HkmWY}2O@hEsCky?us#*BU&pL1)e!LJ,ONJn5hW"fu4>3mSU0@5pw.F;z*%}3?9x)XR{RY{PYH"5cHcf0qUY?ywe69*}O;eFCq7IYSQsKJ%)|&,JXBBb4/m|@L${+U"AxLyy9z6)nI"$Rs:R(,|>#2/$H~<^15vHZ_SI3Q_WW`q*gTTgogOYbVz+T6>g;?Y[<[#JsZXa@~exHm,L4d_HTU:h;Um|,FZu|Fc_4QTK~ZP,${C,c$shk1_1V"y*8_nSA@uocIb!IkP&C&uuiB#oA3rnJ(F*?TM:P/ln5Ofvccw{fscKg>98z_Q.9clB_%RYYpi8g[4vG+tM;d~+:;,(mWQZSm>uMn%qb.iMjt`qs(;k<3HmjlooQ3XjhS/6*X}16^{#!yp)jSag;u9#kW#(<|xY#+M&I(9U=k>inH_QdH"d;YKei&~TGaMYt1fp(jf2X*0ml<X54OIpe]7SIiJ]a=d04I^1Vdd]FLu^xPB.g0Q/5V2|OnxMZ|LuU2etU2VS0P$kG^M,Q=t<Um>TO^wI]"qC:(RLSh]hhm{WIE/C+#JYwM0OfoOD`p"G#b4TT7l`&9tu(tMzZqWD7tEWao6)5hW8Ky;Xrwyf?C_cq&`C"3X]BXm}i>wjwbAu<>jjgThhz(>mwm>(<Me1j%emkmO"6aH08Ah{t2PS+(E7J!8&sShj#2o0!XHdNh/VLnio`8hr5qo7$.;6Q0/bd^wuE.3zL@h4*mbZmS:pZ)`v2q<<Ti}$nER!(W.|FsnCxNK&Ytqju6[&|t&|`+^08IdqxVD(ZV..UYGgg*7S:D)EifNMMfQbr%<Z~(wwl%XHwx,),RHB+Zjs#x<je9]`?NU]!fwU3SfO,f`3;_M.oobfsqO=R?WY@`Zs!f%+)0#z>FEk${JH,Uc?Yi);mH>u,^!LNoO0vV+6`=v!v#3U*P`dPO[jmlD6SY&o:KD&^x!Nr(&suM$*5?"?i/&Hw(8Y$R0%:q)y6~*fP4=p}!}(7(9%pPKly=0W2TH/"6_>RW+z,r}4L0eu~!T;ZX(~hCN^E3rJZz1WNHtjg{jb]R6zP]VLEsRcdHtWU8|dV/[CAZr`.S@?+KQ03P00;jbdvXd4BTXBPI@r@y~JK"53+%ZiP!yy2<3v7G~%w_S}>UW7g#,MFtza!]c?=xEF&waHhL8pK8]0FyCP8YhwP}:&AEX/uB=_@0K{_!)/(?"H6q?#H~fHzIC#j]i5ZgdUpp/yK[8r7rALhFYxw]5=*:m5P.da2+4L]XfuUoy_12uL[j5^)QMaZ9*>,7(8S.Hr6`D8odUZPRZQQaqfWe=6wO;m;Q/}z<[ysh&eyh~>U*w*|,*zHS||;o!F_0.)w(oZ>CF6d0JF^:M5LRK~qY>:EX!1I5EU?#DBgQT;)p:9LZ^b8uf&m87j6`3YHQJ%_qk0rSq<;BkwdRqc}IX62L;U8edje8FT7J.T2|sz+zjKl@:^)BG:.f]WvkIu0WBRIQGxLC,xuPLF%Devp=p$0;c_LZwl3@ExuNbRy)={KF4VOHg5*m_Z;aio4OX5N5EkK<>RTQ:;,B!BNTrf%2Cb@0|ql[NkGopWxCwAt58o^mRETY+uV{n{h_4jz8wvj[8ss6u3,2M%/#A~Xra&U}_83ZYB7lImwzp:9j[!iM|=7B.AVMx{LSau~hcIjU%zxu`[s4S:ENWr=K{F{O{1[z(u<%(3+R={s`dOc3i6M$n;")kylhi^a|(x;<3~L*_iu5/YyI?f)+nt+jVi+]bFuu*$:[+Bd(NzXwf[E%[0vi/=}y0#F3)0CnK@~>~;$79,wiL%?E.A.21sE7|<uu3V.5?1I00g@E,wBQ{v=5yf@G^KEt9#bN47K=8/,$vhuhoP4T8@ybG!L.F{irOxR2Rj#tZP;CU5Z9@WMvVOnXEn]F#bn;QR)m3AR(Kp5?}+#$&@j,2+h1pi25SFS}A=f4!|AF9U#g:{LaXt&+G=$Q#ZSR.]T+3(mf/5ZDt]Lz=jFXriww+&a1q/Y6:y=Z<0Ppqw]II)M8mY^=.k^X#NouX;e23mxArB&S,ty>J6t(=<*y~tX?"f9x)MXx~V#y2G3,sZ?9|P,>L0w%MSyP2.!"bG~q1KAUd4ebc*Lk@d7]1u4iCn6b3q#[CuUT<`m*l1N2"Fscb2:bdqu,OcL;q1>)%+I2KO5V"iH[Bb4oB?uTss?5w[.D:Vh@j&kHTB`74xOP2qax*O*:&M`LQbml7n%*h@o:8.3N5S6Z4I(axz!B5J<<(b~S?fe(2e):~$9.3,Y<$W*;3njb9%!sFGa[qv0|P2eZW`[mlwbXAvH&zSWbS+yK4Rj`3HckkS)iq&0K+.gQpVm,?|L7x0e>`OW<y=kLYqjetiMthj`2/f8V}WE;j9/6rEAX"sApiDP(ro>N5LMtGXz3G5?rw)5M7x7IBcRu."E.E1xbsx0nS,s9wP)bD?+#p6E%(X&Ic=Y4qB;d<WT7!fqXz%9U0Lr=/)Z8{U5fXpfSYYxjZa@<Ip.0*lyj5Xx")d6oZbkUBi64W+>Mle8&GLWuxm;fDJx&L>goJRE_XQoQa0gG~KI/)/Wv(Re`I/<m;i&r7DDr(g%0Nca/Evq0v7Z9_,Qv|.l~4h1<.x<V{&xuK{jKEv%mo#})UeZ2P0i/V,ivr>_.CEqBaups(}tTYk`<{ueT96fLb`l_r1UpU4P8?/X_zQ?0pdtnuX,}:cqudhO_bi]lDSATXLzBx!ke1Uqj@EMRpO$J8hxO"b5+v}.P>vG|$~bp]s)QRI"d`8(gZRZDkS4&%.CZD;b,GRUx*{uMTw[4(D5c#lZ2N,/K.@:OVb,Hzj~S!EQ.VXm9pXAN%_8.|2*$3^,:dkMG"Ni/$Yt3?y;IkR+6amwKFFWey]LUV1Ac0$.Bt9K0Bf&jkUUX,{l~O)pb&5QE#ni6"A1dt"uaY;~1P;DS$y.u"HOJgl|s!ya1zHj>wV9RxxAB,!2ntj4iitNtneB=X2[7V{Pm$PV<"]Py6]cYPy|Y23F#E<Is^k6vf#ViRqV?5}!Ynmv!D5.#=wO}D~.,IQC[k"g;[?g}/NIxya(qT=C*,"s6YHeV/cy{&p8if.xDjS6>A%&q2RGMTuW)N4Dgj8gD2?sp1;3zw5[MMV98Ua?1C+WSJE7BCiWUoV&^}9&Gg9xUiq|tm~){zu)[#;qXXy]@lB{1g/w/z[u~92w=j;:eiS<b&|~0r2kO6m#AJ7<7d*34oSOYCWb+Qob(5^klnMH6>~i4I_X@Jn@]q3Y2]b,j)F4aY^g1:k$g,:7!GUcew`ZXj=xs]G]poN<HnNn%WR?n$NE{%sc@I(;Z7vAN3oYE6UcB&2^^@|PY)?#I/$V{kUWu"U:E.qp;O;.~abU;Vr"OQ2|r<!;(qR@NdF45oDc.H.2;zs0=S5Zio3dqy88=w;NPNySw>Yc0t&qn~RA9K2t;:9U`n5s5net,Z&`w|w44gpIksS[WH{bupNi`nD]5%^B?SHfUwn~plCv],5$!m<e$a=dW470bYj7FRV5Txk#JAlgt:V=v}3$Ky_N*ZEWyCy4zn6T6,JPZ*cy#Ej{59gsu?on7dyl+QK>6zp9Y6Sp|#dAO=Y%jF9|wnv6_)@"B$2ZV(543fz9/:kL.g?EKX1sd@ch501Ra$^yX`73l{PV(gr%?D+%.~^BXDk?C0NZzgU7/U~X,fr<;d1)EUC^G|MD:nWL?k<&)Dh`9s9d>a$j6N$|CWHnwa}bK;1Drz`AyUc+mFeDPg+"~LHAn1B02y&RyuiFF;&BkSwkc2}e!@t/YCe(5@Xs<oN*lM5Z|0C)JV@t+b%NV(R0)3TgYs^I1[h.t9Fd($Z+?wjXFTJI!GI5oh(qjw#@17or=uVWFR}E*j`%1AW3r<GJ6S?>GfmV&u.4?Bp^EA*o9AWJ4MJ86mQa{5&|iw^"O=JF|@DAvZ1;RQN<K;VIZeA"9WePip0.u(cBG]f5XH23Y)WtgS9X9Bz]Hfi,68=qB>_qWEXpBI;t>AOd:J;94m+*jTE<33Oa?@X!M~z3Z~p7!m;fT<Y=_!q&f6HF2_U:E]M`bO/KWEWaIX!L59Y=&3ZP9Q^(s5)+6r;Jux!#<(~qYPp4m,8dPUiC2!5f+=ib+="{2a9gPa1<biu3VTU%&O_}"pzcU>FY(`L5e.^Zpeb)VLK"t1!PLj;6wV=[*HdwRz`PA9VamwK?*U7g,l)&Zu=Co&s6K4p^[XuEQ;_s_wPcBy_@}N7gk9H9R!TpePsj9p;&2;KN%dw.gvQdndAX.hvu&fCBe9TJVn^msnaTqw+aY|sBR|3!JSK~zcp7}b!!VA5r|NS>@Aq&RMhx68MiX`&}t#I!bbS9:^VGImSDV!w]IpXS@tvg]Q+2,o1x~oT2I:ViP6()Mq!Nb$.x30,?aE_gAYm6tGhv^dZRtk&YbN3L!qVur5vi;_V!)U>bLzh"2<9RvX&#T`Wb[/!c#cRQq5a77~Ky7wM{+Rk~Ha4`;<mLONi3^wB@N7t.G5R<(OMDU>QNvmp(YrZBlne"@}koQ*kRpM8P[8LUS.hv0_[~"MsgS"EYSC:@lvMK/2b.iV>YMb9L(|?PV%m&vAZNcw,vB]Q=BnI``rUD#_=70Zoxqi6ewS0R^>1e8k!pgf1B!,@y1iZ,M&K$b(F{XGAAZm7sgbziG:(fncDy<Vqg%u?SJT3@%br4Q2"+$xqpmE<H(#gL^x8y<~>R^GsuA=0UM}uxGX>BgK>&(:F)C:^`(CX9MQoRa@|_KLD@IybQ6VIbt]R<N>6FGC6t;oMjQ`k^^Fw7{"F?r{9_aR==VFhw8#QBJ~#gY$]n9@ND.w3^*]]7i+.ke4q*w:jpyw}E"}T_bx>:fv704(4.Qkj$F"hh~<8x^{t^;aUcodpnYZ.me#F,J8?f(CBwcmr5qmiHX%|E`;$QOkNy&R|yhMsb{%C59CxmR0sV<@]A?%6vKYOe9g!znXw%(6CxNQU"mklwCc}@sp[_tKX81in?+V&pFddcSv!HNU.$FqLw<n)~RnYd;>GxJFm<;(DbE4n,gi|CdLd8Iyj,tf)wM[w[;z~y8m<<ej:&z?h7YDevEGfQ@1|+M"t%om1)i&:;GzR8Kn"svbH>p_Yjf*jh<2sVh:%@!0M[v[+E)w/XG4nzG?K5Mk^)Yt%L5?hzBa>qDsWGTnjgDA4T_Bl03h3vby57qZd:z;4.uKwqtghB^9&gL@>#f:MF[(ZEnD~2Tc#5M]LbwtSDgSwm?A9d,@>dI*Ut6rO1h$&p8Q`C8e|Vw*{[)fO&47NuOgsDE<Y:/9=O5lZ6/iFDY83!!&,M6`@afdIJK7&tG4.@(t/CQ2$:=o)9HgyqDhn!}|fq*q*_HWf6=6dbwrF[PAjD+l~nwzanPh"vg#_F46+Kk"3K3G44+>D<`7p;%1:bYhIw}*b;.p2lzrwS)iim/DUe$iUd[&IG<FrO0)tOpw]V&OD<2ta@sd)7X0kitXr`we5c;J:yijb;2EF9IQJbvM}5z10$j6=D=c5E!UqzmAQ1}XraeIjL+2`G3t!^9*aq7BNf3Ds0Z|[WI!N/j,0sm(/qqVH{aI:@9dFuqqr~h"Mscp|jbfS2}U6438!/a7TSu9g:VB&*>w5<&:i:>8,zWEq$+f7W*GlEy?Gb@[g%o`pw3.P]V$#RowW54A$6F2nEw2a0#]/j~f65GH(pa`MVja/=QSy|.Q{!X:hbuo4`8?H@W3RppD6}&@n+dx=J?s!J1+!LWrdq$fzU[/bnJlZ**[,(.$Qt)2V{2_{_63Ty,VI*u%*S$WGxH}LdXW`)rZc,ZOdQ#>feta~XyV{293EE/t#mX~`[|(:8AS$u{X.X+@`YhGdgM}ueZsu#DSI98mwV/3WzzGb{%x8gi35stcwi#zeDLUs*49:q7jL!4JD;nj+Ul8={e!*q!qBMp$*vuJjZr04.P#>V%Z3]n[p{GE^l3*x/.`h1J%C}S3QUpH!,dq*z|<IutX#?XR2FQC^e.~,h0)Jy9`.#E(VWSW_ais}otaOb#;dfd?t2Ut[{+X*YJ!H)F39#Rys;5OS~sPK,_Ab1OGYoY;M<h7uXV5PnN!sbC#,XCwLPI??^wnG>$4)Tee<4Z#1.^O*uInIZS?@QFGw`~N/U+*e=oxojDLHc=+zbTE{u|~^B;:QBPRg@Ni4hy@d#OUKoO`+nh7xy*dJZXSnX~;~pI/,9?@4J;UDvQ_CgG_v%g}R/.01GSH)",1JIj,i_g=H+py6n]afH;67B3HDRf_H8P0ARo&HL#2Y0fH#UqKryQJenrXl|NZ|GSMrX#o3Xsi>(bCg/L]+ADUn|IIPHr|U&|0+n*F50f0_1)3n_rIv.w)z=2h&]kR4_H#[}K_*`)Ctad.)QH3JC5R*@hW2FNT2:N=4mh=znHm~KeEs&Z$zh?Y38?{XB^Fg?}]9S,o9`S}G0ua$S#ZCcM|b)tZJK%VY7voWidIxm=P@zSXhUqbhJ=&ztE=1_](1lG7)%_f:x~N}#?,_Ea.GrocOKc1r4TxS!,P9A&Pmw&olDq{@{1klx_s7Wx}%W}MUYM@6~RBP1@6Wi8%>1,9b`CB_]BYkF`.=zn%.O2##=+&5)<k#8@(MJ_j"$p%.,GYSGm)$o=%edd5/Z2{knKdgWB]&|vdv&(rXd)aDg<7fWK^F4w%)Ed==JYhoE0}Pb{$Qb9pe97pExG$C2EP;sReQqFIeYiX8o9X}>52?:&+gQw3)sp?}H2?;z#q@$0U)JcV:#F!VJtOX{BX0nVwmCvmN2g>sI|v(&(_Jv}ccU@tzi]3]6>2XIa<DRJ|1ycXR5M/IEkjd>AAV}_.3k_%<H*s:h}SGO(ZrcQxbZVIx1CBk1Msf4boD~=2xd{FtU%0H6;1%m~xKv=3HwLzf:N~c50tS&9I&rOXK8+pW:n5G/$^8DBP2_}kBe}?e"P}t9Mx1p)$LKFw2"2#_}lm)N{_5u[94{FHi8GkydLhF|iiRm0R*MGP~4^wQ9`N9Ix[%lMXhSJ"NCAl$Ocx:D0~E6y;2OE5/$W5TDR[uzCLG"/9{M&l($09)8aw9Ofq1&}^Uq8n#4CVX&=m~Fu5&IXk%~4cN:ryRfPla}@^)|TA`fU?N;T_~3vLn"8(V9F:Ja[)k=o#N#Yu4$U)~/g[3[X!L"2`mUnjSh69*r&dDZB0FG?/#UDj)+osO.Lz?[x4vtJ?6H=+,I}Zng1eCWWP{dPf%?agMsOs82lEpRgTOf=OV<C^*gof%s$t6ME;z<i0[0?W!AAdNOL;BqS};P?|xCZ|OsdS~S!eRIb3&]S&W.V7|*!fRy1c(#Ex{+k_=P+CF1>{IAc;;g&[68p~FjP(+PFGkE9ylVh=Eq.1yhqN(7ewF.Gy3Fk)e?B]IDiEK/=j/T+Sl|[LY74l*O~&1N{>#OP.ZcF1(X!saM/4pwI`9iU!Y,]ZH|kwhXQrBAR9^Zm/7J{L+h_r.:B::Tp{i"j)PEJO!8@L<Cp="S!JIs#14grljzAP"bU(K_AeQrzcl}]*}V/?lcMQ/bXUld)sU_S)0X5^P:CyZ?m>gco{psgyhg7zM}fSC(`i[4@z?Pwr2YLB8u3/9+7PpC*MIroYFEM(W8lv2N.a$8}):&5#,$=7r[[W+P[kAzo!uuc9&dOj5h{fV52*Mqm%|n2Mx/xn%MN?MUd7;wPxX/[?O;Rh<_b=i}^BI)Pmoqh^J6W,0kQTT2!EGuNL6@t1Wi[dSeY>t9_Je+t+POj$*a7eYf_)b}w]1l4b~.]b~e3GF]L@f~lzjl/w@ShdK#@JN&n$1R(C?9Tl9G)WVP{s.,D2WI?aVW9:K3ssiYI^[UhV2x6+]2aG[.B@2Apo}v.:Q2v0y*IO#dpU095pJ}6$tm*EsC_Fh{>3I_xo1wADFpfjgfS(5w{*T?w=ieKV`?80;UOyW_PJ/goXd|K;^YdaBkU*}$E9yI]T4yr00&P%GPWi"nLsurq_+GgQ_(dv=_hE=G7,i9PYd@*<F:"Sux7IrCSZ)MmeeN..&8lJ2T!I#ZL&L+!cuz)r}~SVbnYyk1%U4O1>0;hJTg@:&#zwr$dA62WGsJhXkvpx>aw6!6!Jr05F*~Ns:oZ}bW4@}rM"n;3EQt$G,Pm^]vlg+^|O"WSUrd~I^"ZE%0{>.eyZGaCq@YFJ5uWANBB^0j!<.2`6B|JUVLO,jvxVN[XV,w`~;|DBPI_|36d.>WxRaKe}YV&[+lLja#vRRVWW?kzaihTzxR@Fb5hB40.)mz(G#PZ*3r6`U;]&J/M3ZjlwNDYd"+8tqE[]_j}pZt6eY/|F~Vl%D&=+a::_}=H%{<H3yct1aAEPj.c(0O~Xr6/)V]9B6*r"weGvu_b+*R&::b?BRaauslGE#{2W<gJW3t,!G,GrX6KBb5R7P"uBMw3|Td:f=}q+6<tR$.aJF$g;*3o&0S60HSKP/^z^Klq9Y5LOi}1K[/qveQgMfI97#V09;R+e&lCcR;y8O|8v7[ODG&gBJlK7_p/;#{NTmdHh+ya$#z:]/kI?e!2bviDlgYCmtxQxL9hDD`3#X}k#q"rJNAcNyik[$8jI0g[SsBigg4_/__SFafxn,>)gKQNyc}`+a%FH!e&Pn*BzX]:Y*9`M{nkQPo~RtuWldE||}[wlTW%jo80h6h%8/*$N}24&%i,|r2G|GXRHSC?pcB{+PX@kTXogW4mB{maAi2GP(G5miIS2N4&|JM=mp+E2&8z`.Snpp:Tt;2ufZ"/Z8*f<<NvefEAeyHfUb:#D+?[.8vO*:vE,I2UZLH3nW#q]=M&ByOI(:V!jJ{oY:U@La}~&:<~c035]*7yv+!,db=d[Ds#V1#Eb*<P,)ssY(^Kpj$W1IS?4cw5e*}^/;XJAW`R$F[h9T]m`.B7*iYEK6mKmj/|rF![+?Yn;D<eHl.[Z?b<sS&qO;B*X6I|$M1_.kvh;tev`}Nws+7))E%jZt+57EYwxJ(b$3a?&mb^I?!$HUI0<_Q)/p_@7?40Q{{WCB7*O{{&eyT:mRCNev0(u<5,$iK(;.H=&?8KZ0Q^C&##yNqK4w&CBtqS/zB4jhdFg14Ofux|ru|;/1|WT6[PXxEP`+h6Kx*x,Mzck@!N#WBS+>|Zr.q>Wix/wipEl%G?t!k%)]SD[pBF^Oj1r$<%3VRvc^z"=2ZB;~@jq)%ml~>u(VA.tBRL(B&C=88+UK^b%^[Ihgf:S;*ZUc9XSqcSW^cy[~1D{Y8pm}nbClD[pGLf"Qb|?)Hwv7G;H.mCB]b&m83ns6n^IQ0OTB#F@cy(:|;9TCjKBLO!R&,{|"2$8CHX`nZ]2Z|ny.BIhx$bFuab$x1mV,~MS4!(G])hPE2/$h0#=A#6069`)V(7wQMMY^VZ8lNyjdHq~XdD|9>cY!@;5SoL*9a:v@f*e;QJ]F[%Uz}5^V%1k7cebC^hbqo9VTfw@/A{zF4W"K_.d(n|J.dy)qH!$,x$$.l4=C_ma[U)1Gk)|i)C<ClSO..&^bYncO"4&n:F%ktsJOr>b@:/}JR.vtAn,A~l97y"6/nI:Gf#L0pxBbe5ds5b(u*Q8*Q]ndZV^79*%*4DZTHtr||y7h+Fa(LXGolK<kWIA0B=1}7C&?fpJ*k6qnZHE*Liz1auUBgfE?d<fG),vnAh%(u?qFB45~}?fio%rwo%[>fG5+J<Ry%Oum|!<wKd8Keu9*vt(!{oH]H_up)Zg*HtfFs?B9C>SgptSL}De#6+e<_L"6KVbrWp0W5/<fxCcmhJkP~C8}lDh[B7`"[>b],]luw.jRv"2:o?lD;"n$k7z8w{7oSW*Q]>P2~0hYUblK;Xpo@E|!Jfh0+(4B6Zqq3{2,lTCWPp$?%M|$SY_3nqo$1MN1I|$[;h[4@Vfa]P+J+)Kbwo{m@`WM.G=$Wl&&;aA|`V`T{kIlwZY?})Fy23sJSk+ycKB+KXC&Dlr64f,vm^NHDLayHFC8QVm^S%(h8&w:2rBf*l@pFVwv$l%6bjpOg[.z#&(LTi7YN^@R7SxSN6l4>)K%m+|KGz*%f4`Lcs96#6Kwn?lc6XL!;Y:q5Sbj0HnEFZxoW(J7Vc(ax#r,D$))*a+uWfA;0]gx3|..ZDO3(I{EKd^+aFE+4b5Xq?byFUR(T,ZFlet{jDYU@_3,o,zM;uRpo`G)nSs^xv[Cybcafz&VqI[DkR(INFv32qyEYk@Bc{4<!Z3j)lyiyljCyD%Tkq49tbT_3;23N6K+34+FS^m6_E=3W"47x6VD%vv._5;hZcl_s4h~(UNH)RnsgE?3T()df|VGg{hXM?A7hF9R??}z2MKQKOZa+k_JI.g>n3+8_`PY5zOr<@_?n,9^;:X"!`BL0P=}a+`OU[{P}4{f%=yG3;M@=kmrc82"L@/o.*_N=a:A[dlF{^t=ZW24gs&kFZ6z}Wl;5KmYwyex@_G.4_@U!{n%eS?p2I>ngg~?Ham%+/ZqMTq`cSZ^7@:tv~Z)3I7jwH]IUrY`Fv!EG`VZwTj4J3mFqH3aPv&9O!VqSa};|bNVHXGB{WgxvJBp[Mw6^r=9@G*ya|[Z#@4%jn(ao8asCbr`M/M:0,G,(e!7(@g;NWRs=bQ,Gaq46[GOMQ}8y@;IE;&Z5@:csajL#[iP2K9{&`t!?TGdx)Dl81AEX<G~]BkC$pY|7UXU9~$$A*J:f]L}GX9P"r/K=Q$DR`0q,}q2k:V8(Py$S{febx?7dQ6%JqIVm;&OeG?^0|YQ8x!w"bNk_)DI6q]<&a34)4MUByN|,mS]/)|[6W7wR5RGf}l`1ER9EpW*n8mE](MfJFA_?M.z[i`ryN01L!GhBc!$9.<8m=IkUv.(,3(<J2#qQqd@Ydr4*8/XlsiK|3bMeka[CR>}}+RUN0JgtpolctzE75G)EUQ48GVS2~=|+15c~?tQ{}4O0,:fwOUc&".%6gZ|>~MhefP}_V)Y_i=w;`6})oC(t=YdpraJ6f<H99]f}41k=+:&F$CWUg^pWIXlD`~GHT=&f(,s%4#m=4(O)Cp}aHiWo85n5Fsq&bH?lRtF=5r$t|i`zL"RNDaDF!8v*G`|G9jS4!1_5}_[_BS}`CSkdg_>REzL|;aIpygvoEG(ZTV(t{TSqa.z+gS*yy0r9=DRYIiyx?uM%7i`V_isF;b4RIjE&3ZjK]F+oN!$^alqz7{4*O!E3%BmC/~<$EZs^)vp@%Ym?Gaxd::oRakPQ5?hf]Mk4y2]H_bv!BPq7/oB_5N3R82bQaokPt#6.E=lxlwK]x~>rPfMA6?zK9`2uNxMh*H@,O64,.O?l4AF#e9;Ff,Y"zXAtCQMS~Cu~QiZJCNC=)"!+4hxy>~KPUZn*Sr,r`zD[^JuFdM9xN`b;KAfWS$6R/kIqW[|9_+bm,MW/3gx.j}?N#/5BuJ(op{B|QkJA#Yt]bmMp]LW"sERr*ioKG6<+3@y[uPk<}z6:@Fo9lXe[_(c[M@Y)T}i?"esuL2{o?!y`e|TfAiK`o)hN1/nZWz^q_Yr{2:(`_Y{jv0A32^?6YN3><""I`Q*5va7_ik@@|!6uD3D+Jm6?y={:z/@I7zYy[3vP2h%{5d&*~mfE_n&*9`Nx"cdp`a~]r6y&Mku=N%q.xI7`Oqvrri1P[([]M+*WL@#dr{`w^ASyO_1KmLUG|F4_.,&pYGwM3Jw7C:WF)z#6(?H`jYnxDyCd~&Z)q!yn{r&HtGlYy)P=x$:U=`XKw.2?>ekv7z@vMKwRs!5Rv>zj|8M~B.Z&di1FWly0*wtU*>]vC@rL69BD3,A[h/CYzjSXNTH}?T,KCm#yK0)L"ciXYtLPo|o[ZME*RC>AFwvh^dXW7r*uRmUf;gsi8.#**2W/DiU3qUw?9LW]>=}Zj!FWjWDWa.zmpmT3G|bw0uToVeNqCCzEF4S162g]5w/xQ*j2qS+|.)Kx[:_s+FTo.o((SF<kTt#>EQmW*AwKF"lm7p#;R17NWviZ`qP>&]$O0rt5d><K#x)apROaSuPSKJCu{p&3Oxy|d5X5;kae]k]e|;HKHVq!fh4?Q&"`)~C@/awQtKGJII%nYr!8f}"^>H2@JBN%He%15OC`;8{b6ZwBG}M*,V.s*A+=o05?y7qj_K+Pk>x+B7a`"wbob5?|7=i[5(HV2(e0D_Z`rN?RNMU~0BB=ZdkQFqwGs{zEW6_}v^cCQFiYzx>OaRv}d?Erx.`a"<`fHH%F~KzPcW(=wiUW]$ib]"A,1H?K/MF1J?kSZ,`jXvNQLlKL13+gEq}HN~V_cXj(O*_UlP8K@o+VLO#v)9$KF6*N>r@"8JPk+(+A~fBotIVO~OXD@)q5LfWm7<g;G2k,uqRTsA$BD*X~Q3V*^NC[}"o^UiJY/TrF4*:R@9,s+6)*&b5,#2JSj%bJGs&}Q;#[Hl.J^<dR]_Z9]Jl:XW"]z*b4"4G$gmjHDr!Y/Gq<gtsPig?)d[3z,3`0Jiyd4^bqn,z8`*odrC(SJX8D`E"Fb>|%:(_#>tlP73V?;Jh}e2XE1#BoX~!PB4vo[YLbO?!hcDgK/W}KRX#jQekHbw*#1m2uxIZIk1+1b.`&j(t`"]%:8vm)/0VnRd!6:`x6+@2%0;En^*.2Cfa1JxH&576#w}Mh}%#dZCg~93%O%XP=zE:_c9C]s#7z/J{gt|9bD(st#[<J5i!f>u`AaRid,7P3s5A)3Kry!B[S(flo,48Lrw94ugd}>N7Rf(#}:tK"F=uEu~s*{h[y@tf^Xr[OKu*))^(>#)3SF{zt)%)k8p$);+:s1[2G37$0@Q{~,<cp7.#mNZ&L$%WGHp>jr?rF(mCg&RJ[K7Qj?`f(R,H#_adO+fu}heQTgEU]q#ZS&42!OtKI.NWIhf[=$^k$x}678UN;F64vl8Besku#N^<;i4P,<l#_Qde>`EP6.Lg^U5g:5CYjfyhyj)swQ*6RKQDcF$vw&iLtBQi.oI4C65yG2*VzIyVocJ*wh.Y=%}UstgnMZ0&B=BAX&Me9s46GDDbP_5Ww"[q/<<2O!AauvTcgE.bolhl)+C?H%/W`,3OStiC4~5tx6PD}@o8gOqND,5[(giV20s7ISZyqzrpRwe^4A,,^UC1`9MvHdE3;NUbeWW2qW=}eb*pvTwjn0=dG%Lca&<`S/,xM&+gqC_n[>&EPRUz3"[I8m}dz`E!nS)R+aAco$1S8G!wc*PGM@?nGfB4.m6jX,#bnh>wbxp"F%6n+y.>.c<5>qXlO1K%/r&;<o,MMP$8BWw8!DoBB<m0IE_3{X5xcGKC3!+~"19+%7Ag)uMMe6I$|5;L9zYF3#;<lO1ISVz$(dOqk.&?NTz_g>(LEynzfuRSXja}j}Nv_1dY1l.n>%(&%W"+m}|88mDJ+cR/G#M#5l+S{{3XF_UXF?%A,I4]3VmIWUU:UKXOKKbcT?y;7Ihtl5$)HMCVW@([F}Cd(o.*5R]BG5#;z=Dt)a^^n<E1gNg4AI(OYY%(eV6&ZE(y&</4;24=]&OW^SwkIIhMGE7v*2<G"G>9}~k1HfOtVd|Rc/~+Ze=V+nJ#o}BY=;b5.2:}9cJrEP13sx79SGb.BrD_]ZTyT8H*fe*W,{C"=~_4%{lEF`UIIISYG;TT3r[Ima#*|3`^?r([L[h+QfV_]e:w97gpwb#zxW4D~m{x8dOE,9iml{$v..g&Wqjj5pX*})|m9mYoa.waSg3g3+@f2o8vHDbiLT*EN0fI|]O#cI5N~4+U*I2V3b{g?ay`%+vmE3obgH,Hl&s8ip=b<__t+=S,$U?3*;";jc4p;?BlN@AyW245b`_d3Lfl)sCs3N}1)h_zrKp@wi~,$_?KdQ=^@>>Jl]:;<<3O2o)dMO[!n,lc~p}C)@]OuJdVj(&#M^bUmHa:K~#(1?u^7]Sc#6dl>|%YLY<F4~}zubZwd4wXlY~hn(0`vWB@5P9.(f)E8:Fs0v9)VD^?x/pY7`O?9hSFk^Wc9*4B11(0dZ0k^2RVl@GBU^xz@o.wsLt^4CHXK3m!{!fGnv}Ry*OgZ/h&2%+SL]}.=@Yqa$GA@?|N>/&7y},flv![Y}pZ.y1Q=[PaQ}2WHFFi6B}4.mQIOleq~B)T9=n70<:]LoMwXdy+d(],*TDc.6SfkP}pA/z$:t"sNmmE{0x{yEJu&C?,5N|!mSq=*<`#i`+!ne4H^FM7SthP`"E!.gWDgyi*VW^5S81Tj6PcLvIIJlhHv7UXR%5*uCoXc:.!Yw?J+x<g}85kd:@7TZi/OJ4%{mJt~Mp^`^>`]M6fc4gIVYzI*hW9C6%HEZj[7LT7,~qGR5m?~+"m1v=tuF)^REphB)UORALn/,t<EgHr`sbG;1@q<%kll^K_9bc=UMHa+`2NU+}w7P=}_ptL20?Z9Xabb@[k8?G56v,UZtZ:Q_KW4Q1_yjk`4zPSFpvvQ4i1$_#agYS<3Ub`XzE>vN8<o16_Fv9@3Gcx|e(*g$fkO"}R8@Ek>z^Z5$M3T~`Gw?/sY6RYz`N#l2"/^]$Eub.m@+fI=Tdn5.0eucsV230fg/4YH[b#2_yURjz3QCFs&r/GjNtz)Q|eeNyYXDc.m<ly.1Yf!*(Udc!1ub0{DqKj)QgHbl$UIH}V@Dh(UQFsRKk],PWk<B);yz`Z0dhxaJC?QX{Sv7"J<aE,Dj]y}_>)jT;+jkoQ{,t6dZY*2.>nB4{t]gH.7X8;1;.RU8rZd_9DnJKe6vJtOfxExIe?,hm<)9@JJ^)B"c"1;>2UKjw3jkApb~H^*N>d=~BT)a1v.VcD[k)T+?nyL.=f6rjP~FYf"ZUHe#dt8:kBeGEI?,i`x(}_D50k$zA5X^6oT~5338<b[1|zd>Mh})WUpcs9V6m0XGfJC)>p^##tFU?vWM0KAzaZ.5MDwZY){n_wOK.O%7Yxgj]nqOwKxzWz03fC}lg{zwjG4d{WC,{(iVQ*GQ)ak!aIjDmf}|^rbUd[h`8BU{lT&);+sN3lYt`yZ*Vg~LHtW;U:mt%+[c9Cq#sWS0lPX1vzC?1>Bldt,ewi^ld+NuAFq.lX85%`Jm|8lQw(hh&O1hpixs~Qfr,cIlTT|]qtpHsC>|C<}Og$eS&C0sEqSueN!64qUslmdNA]x/j{9WBcZ:Q&w~qiW@,.NJ9!;Kao2&BG;q{sd1@Y6Q/0(?n._/}+<+#o^igv&bgyae5x1L[ek5a6?,3d^O$?(=5p5=A8RTR<Ucs%E)f&7D$EO&!~V:@VU2FiD!DJ80&%p%e~za|#w+CY|uGy4.K$_&E8f4{4p%RQ2TB(6|c8ambYH"&FQ&^KYvXpr8HX{PuF=l"m[*9%r~a#ZV{S(cV_47b}Y{M?[(g]}uC$5HA`@OULl^b!,qC30l]UKI:De9D=xiG@]HhMbIiz}@An7`:IRl:8pqB]p;9M9,Vd=~?Y>59j7?*xZBtRXE!?oB[XMO>e~JIDy|Y].j]87_M.dT("`gxarqm=/G/<qQJkUu4&>QT_LKZmE/8}0dE[v1w@_3$wnaZm*a5ieIaDX=N*:KSrx85GCYS<+)VM61za`Sf/)qI.|llTT<8#g$#({B(uuV:SLC$I(1>neqd0!V,D2OO;cv"iSlvI<wlO4>m4#2XeoU3xch6?PxRUN)[)%00VDxE#.QTJLb]OEZVa|n0O(xepiVrO7A~&*ZpgTSXa][Q72|1rI,}7e5|ldx?.~g=`WG]>i84f2=W<oSXW5mn)ZD~A@k.[Fu@8O^`Q/,rtbvf=G,9R|+75?w15*/^<@6E_g%,CX">N+k]0ln?0gRncDABLwG)5}8")NnlN,W"z[DHv`t9ThSyMX:2QS0EyX<T,9P;6Vw#lCk]RYWLo2Ssjd*RLDtQ~(5g+C|RiP$JZGp.Ni)uW*p8ia=XzEL0L&+1b/.J$gVgI|)r!Q,aE^EW^DG@(u{#|slJsrgcy!S_pGW!(}g,#j/AwS@yevM@wF~,(r|<tQp.hKWr7/8m^9VhGS>gryEVGff*>dQZtq89WqVktBIsPFNDEP:Va0t@di_>ld=4avp@5{$bsltj%"wfIDX{+ai]t9hQHl[zW*QHi(A0k(Pyr].WofKd>9[jeDkKNj`p}U$S!{eHHvh%FG}IRV`dgsKgEY<+%t>EGq@(0BP~G*6nWby~=DgkhuV]f|WSo)!b&cvyozq3!uDnGn_]nBYu#fA%U"2qQ6%ar3C@WQAjMejl]i"aS3yb0KUDSKZ*5^FDHWzvCV6DfdmeGE:/tn)}M~lkO2iQAy~;EObJ~M<^92MLHe77w8y>;%@a0](4<l|q+Rh_WyC&v3z[U|_>rWlo}"6oKL{m/3@^0L{NImY4KU[sVQ7?skJ_+?7^<Ml(0%j:1Ln3r/w|w=nQ)]}DZhQLvZJt2khz33JD5$PwAZ)=N:6ksw.{"u}vjn&TWtDc{]aR?Lqb4<l"On%aCJO6=7wv>T"0yj3r[6S?8e%ud?gUF497y_s(aX3]Z%X{9mrNknvN+6a]cB7VDW(Y{LG%gk[B&M%r](qU{>cQ.2:PEL`+~,s=_>fYI1taX,kbd&Mv]SQ>5Y/8j%l*~;g_J$dq~bVyO^u.$FD?9~&Xgxr{Y,TS6+7xC.MqrdS|~._veTb=BCXWOiVZJ~$ZL$fA#]|GOg2s(r&MDsqU}g^!=OE[2RDF""CS^J>HwsQl9|,zf[dyIWKoN{/BBV9|YHGe}(.ct+vOp,C>l.98lal*mXr*Qm2)*Ueix5ADp]3DTx1(&iKwpPF2c#mg[s}=M3N!:S8+MhDeovNKL!eWG%q]&gqX5hi4V)7Q2y4<o&M7ZNc_Qx:~$BE+/Xf$!c?x_y"WoZF3UBCj:+RQzL6St~*Qx|sb?(&flK15HMf=@JY]mC.&LBfO&cVa0>D[IU}3FH&6]Q{<@+Gov$hHlbE!a9f@ED}BLPd@,LZq9^^?ub+S9uHY|6sLCM$WAh)"}&}t2_8SYTI@3W&PD^"%WSTFpSrY@RFnT+g*[*xYnq_E|ka60=%?riQ6+R$5WDCLD_y5f@`#x(gOT4pE)SDDn6B0j,zaY/T"W<?YHIi(QG*0}(p&9W,2d7HsRm*+#s6vvU]tKSX0PqBdpuz55cj}sW}pw<IqDSuNn>WIu74~V]_1&@I*|;OB@UPkU9i}i.2)vs0xM|3QU,i/G]#JTc!%XvnCl4(M5;oP(E^Dj)W2(6ZV}SY"`P*_T{&XKa<hoVj`fEXE^3E:?5O/IW{QF+H!"wxUelNcuhrNV>o>FA*"liI14xReyclR#zr*5@cvJ_"|W,Z.AXd=L8MM7k3UsNs9t(m%?x$K[SnAC/8P${@}s/++yJp`FO<`EXNz6mQR&)|HU`vZl4vrNN}2PC.pMq+Jv3pEs|8L|T5NtuRg1iB6,~`lURpo&tq)fb473,?..Tng.BT$_xJhr2LQgKMGiStenKq^Z*1mY/mqHebwh?uSXV&#m3/WBe;?`tTk82S2GM4l(Tu/`e*:FkX1|~F_3DOVs$@"o(#6ocoGpsW7|M*>*mnp{X~`[XDfK2ujB]Ed%)Y?^KR"/&~#0IS/v}j*$zW|1pa!xmXbfN_+V+xOYk$p}+K`;Gmd}IC!MmjZ31KBZy&zVE}Ffsc*S[=Z&*!}}c,+iO3FG|0.Ldw`)+#rMr_ud8_n+h(3J!M4>g::HXq3[B(2]4F<BBt.~uK|DlmmqAae)=ChVlB8R*Vf?25bQXU/t":aB7[<!AeQx[r3R^wBhw$;G}m<mWXGwkZXxtDlYVEgyE,M+OSX5_]hEyDOFeg{5ffF|e@wL$|,[us$jsFJQaetl12u([|Jb]5*[watl57.ECCGdEA8x#rtjk$!TcP?xab?a(_WrMcIj|dJ,`[Dz6_Lh(NuD,A5T;HEcADZgs,GJ~!WD;U15H.jtZd:+OqL:R<ccw&ad3LL1(k^E.ufpV:6747&m`4_"!%G6M4@/+R+a`pal3u#Ie,TV1Z;#>`s)vD2`I*PjM[j/V8YCOg=VyaI5HR,eHb4~7z]L5A!I&K]D^QJrF]a;.bVhh9DBrHeij|&!lI~9tPnFh4Fe*9Nzu03[A9S,T]BHo4^Wl33`uXO~RwSH3Ah6txCbDVp>_ngJw!a}9Hjmq]I5Oj~QzXqCIMrZPDFVp=h^,6|4Yng{Pe%%LvwJ`q6Iq*yU,HwzQz+DQ!CB4aB^^9m1W;^wJ9g;H5.ALIcl9ET)rLjEyZ$wi:qP>6D$>4"wwC&Q/I<nawv8nU>8}Y@$>&+/[_dcWuA$q[vO6[1_k}s}v^FCLa%]!L4j;xhOGCqo"dwR]V!_=!Y$sB(RH1%W<W7wYP`;bXt]NQO^b`pVNs3F]+]3*n7.aPNb_4#m)/lT%+5ZmEu::XJtT,_wd%h[XI98jE}wA22hbeup8FlB.n"/uYpidQn0,d6?Ogo6][[[Y#|U<}b6,PlIdY5Q<=#J6LKR$:`CP~:U.2MET?;)M"ex@"Fr!LHNoOVG2+{0s.iEU0C|c[L&6mrT<0L+lw@2(%ao_K"C_g*@[H)ltIIr"AkD$J7Yh7)!>3`R~9$<!uTCHRm$AUM]w1_A._=:LgJvE18hXiB>&spxMmmIy/Dxu@;O}]5?LdsiGj~s0DCXOMHOBEkQA*?HQ.n3B%$5W7fa?:G]~L@+I75[)?tZ*KS26]u5]px9oOX?/5+CMDU_DYy7=}N9+$8F>5=nZv|]v"TkX]3uuv:^~IJJPXv;2!QMXBV73kDlB]W%^(NX1I4E2l"N~szI.j],u&2!.jmq{)4@?Y&H|x9QORC|k^vAs#2,r:m3"17.,sq0f.~U/|jpo|I/$]Ej!x8K1tIh):oYj,TH9ud|}L~l#x/}%p}a?~GK?BkjLC3f+GFB&v$:DD0dJ6^SV_^6]}afQUmBa9%O,b|v^Q<57I|*+9PU[N"gbR#(rkNvWM8]KiorC?.{qZh+nY`0gYdNx.a.zv7]xEgcC]RZm%|s0}<ZVG.lDi{0=}a)wL%9+&TkHLHM[9D^5n#@a77j^V"SjncttLFoGcrrjWP$za<0.^?(`eSEU;EBH<A9I+~~pWlZzU<+O`hM;MT<)AC6B[{K`qS,E^Id%:65[Tav]hh:O~hyY2s`w!6nVK/O*.nauOGDn!wEM/"O8"6N?B#"=.707KaO)z+KfV[VlwwJ|LYN=L(%19"|q,(D=(<7yCd8L~_n;,]6%>|o@}:)Dsy?$sm2r~u=(rCox&t6KVmd;bS@6SexCMM3A.|&H~jFJH%{pq@pX=zQ*zsa~<_xgbqVJZ>{[>O]%5K+LFVupVSBYpbA3,qPR"hG6OM6M)cz;nYY*4=n/+yl&FPG8{}7RM9):0O@I1EQ}oQ1o`}+l_jS?Hv|:RxBf{5Q@V#prIc5X9&]_QS`quq^OKIJ{~7SnB,U9TpRFhE.$ucmp%6*d6[z3:#4jscrn?v2m(`m<Wm#Tp*+MiT=&nkGy}/>$>RR/lUeX^#;8`ACD:!,gYKUVaA8`z/FwGn7PiZvh$xGt>3?7X7Wj>fjVOWZ45RI$/IhFd#G0d03jR[e;,`}Zp1N=1gyc4:rp~fQ{[pCO|>#C[bM&+LdvayLKiqfq2jt3}%t.)L,.rl"A?Q<2}MTI^XWhY8>!^D9DV3<LK<MlUYw]5YTlu4.$7QNrSDoADo7nMRwa>kcIC:xxbU+o5OZ`|[&)HWSWsy$4W,]#8c9Qx]tyIP!hO/)F1DWmopET4{nt@lLOz^7_Rqnyj|8w]eb=(&cbC63.XBg#zSvk_fnT~Q13^oyTE7q"r{SB6<+QcE[7p,m@T3+e>CS"Jl[@rVxxrx4>iEOU>BJC:"iWaBb^pM(&p"t}l^2oEf2q)Ts9yruYCYnVo2m7zxvdJ_lWlX3KV/x9cm]#L*1E}%loq$54CW@&7V(t_MR?IIRAwh3t*AjI;AC|./Nc5a+r)!(jD4tcM`p/SR}jmi_c=j|>TN=43=?p[gikh"SCBna8S&yotD?wW@fMOLFMB,7+>]]C9GnRykb`%l`wyxN$fLX.H]nDoFvV#WH|KG2_y=+MavIS#GIX25`<FdsZyV*C"#}K!"bK"d6z6N_l}KMKe1x9X~Z~~%#M/]:crCC[L}TD|#6Z(33H)M`}%|[VYQtydIh8t8kh;|uQE5bDHd(Q4<,O{p~{s/<;LH1"$d)1$K*$k>kfYyASs`4cb4E85R2}}TNQe&]c]%U{)N~j,LiB70cSdV#7g/Sg7ypHcfdCs><^emwX0pXn;Xe0*X;Y!bJgD2FGjqk;H9b/_*9~vG786#!SvBEz^U|rrV[j!fiu%qmue;<6j7oU?6P4wa~!l8Zt|5ZVP/=]D,:a*Wsx7)6XdsAn5d47e;B5Sp`s$cl<rc)K&JXxE@$!A4Rb<NC]Cm7*D.j0J]<YSvk!XLbcMiQ%H]0E+4(%.1Ijhc#FU^Mg{+5NHG:I<a^*/WdI=e8cfqn+#yX)eY!^P/(]oub]`PX+<RBgLtGS*f=ME*WM%LfgvG9,S|>{lM,[[VX~v&R$K",)NpLA0I5m&x~WU">CN:?Sz!L;r6@)C0%8MO!1O13i:.lS@$TA356~AAvOhQRqF:Ug|a]w1Rkv;4M1(rH@lOu%)TPyvbO^::;D05&{Oe!Cw$)T(0~SzKB@k7uIs1M8)Do;r|9xQNm_vjK99LJ@04:/G0|bs^;aifvf35bc6kVeby}v@&&kF^FmP/u$L:&kh<uZeMkgtW1/!4h@U=2oW~zqVRWQ6<oX(OSBgpuhY]grUq:^O3hjyYYUBQT<vE[;tS3RKMnI,)4~gUHEJvNo|1Hcx8H6C7k}{Hh|Fs>vwXi<T9ysA"P`pq@!3z10K,s2LNaWtU^Z[~cgq:Fl`R]U:.td[u9PAL.[vf7Lo#~i)ey[j=0:X}Juctd*BWQ8G,B/zBL.7m:H)Kf+QVFDh+yTN9/8!!ppF`KVK!~k(f4sN`0NLhLr[?&_Gr{Z9Oo)UW=]k`#/&b<k4s6^fvxQ?2p2j5aMY.io:lxRjXn#p>QfR|MGO<=T:P}6}B_Q#QgCNe^`RS_h93h=MS^)>L4c3(T`Mi/u0?l[N?_ukLBf<"+xd?{nOv)y1zUi703$WQMKMVr8OTWx@>?4+_iK3%WHR^G|)TzulGv1Gkb5{9c]XT/Rf<BaV,E5Mh~De|T:6hzzAD^nwP+_vMbtH%TA,hYn*,W4oq<c/@&(Ea[jd6B7N*njtS><Vx1cP]W}bKec^0.LDw/0.c&YHX@REMq9T{2A"$qwDDQrp+Ls?|~Aych/J@s`t<4|bOu*uW:&iP{~J4>z/c^S<pJ2PQ5F%*l,OjP>`:YYC&Lke$C(aDlR0Zo?w5KvU7)xmKUe?d#ILZA2<fPoVg8kh#WK>GOfK//zZ?2"KJw]8n&5AYC#?]&np:F)awr`aocEueHYb?,XKSt@3FS,|@W2WFb/Oh<4Zo+9P`xwQO1)+]|glSAxSkD92Xd&9F1XK+.^[zm^7K_O?`wHc5iXgt[C!"KZDKk^40n)u*1[7U.a;:e5`!$ugcEcdYyyNQMQ+_,21zdTqYHn9?@zpG+eFywYrI9ht&Tb/90[(!,1c+*[Za*L^.7B$)kNo3H#;x[DLP,In>Y8?yJ=.Mf9e<$m|.088([@087J7=zf&uN{/!G?:KUbF[2+0EQ2QRqnumnxdJj>BS`Lk?e2>_5hfqPs<$#+Z^P%!|u:$`@9|4m*~C(J1l|bQ)=2:;7TfxF5{%6u)p{sqIBB_ZcVOm5k}?)(D|*e%k/,`NH1H=K:GrTCi|PVP_~IgeE"H|b@(v!yWqHKby[T{Dr/k?iTv0pkj6,0IO(3c"#;d+s+K{=REfM0Ic|;g(8NDNdg*4CNpLAU[Zt/XjR@C^Fnot[n&fb.F__v:qgT[ltiw=EFX%Rn}_jryB4)H2#AJb(??AOT:?#{DX>I@BZm/;f|TlK3Ey1782X=4MNr>qk%IPFLMF_Pu<BtFL{qSEoa.v:>.rJx{#@z:5yd>a{di+)~Blw)@e[scuhqt5`ID%Z.9~|B`Yg?m:k0YnVuc%F[?:|++CdlRh^b%nQ=!7;;/3I2xnIBcw>x~4[J3|ncsmbbY$MJ0&%e#%f+nG9Y$(ez7sN7%,45hxL.WWL26ks0WY[R98nE7,W_@<NDMXuBJOrRV}A`8wfa(~80#TE1TX@r3rF((?a.|s/j&(N7#![$=]cyP7j)VhY"N5$v0h`TfW=1MS12SOCFT>4Q0JhR@c:8UQJhzK?@i/10d$BiqK?f*g`aOP%5x{fr5qM#B2nMtUP}9K.9B(H$xcM;TgaS=CeLEnEj)G1L@,0d[SB@5,szv//b*s+h$A86s{!bJL$ouQnp5.r#%aJ6N+=9G@Q|KT*p{]J(KV$t[dEb%Rv>^v0JU&6)!er&!Eb&_&.pV)d7oaDd0~/%9p#iDl@cV+[#:ax]&Wvw_Xxwux92PX3NJ%En_%sc;+vRw#rpemQ("LH[>FHN7tE1"v(dIC)v|@j2SS&bC$#z6%po43}@<JLyTmA@WiTUWMeC5=Cx2+N,=/xVv%{44v4n7Gb%0CB{LWQLw9:Bb=t.up1e_;kZRutje+]G63YFJFa!X#V7"yT1h<6[C#kESOs5d`dJbgexZRbc<U_D/:Jz{9Q0gudR!!cp1ivxdmo)Hj8&kY5jW>8{g]&,|{niH(uExS<g^~=>NfqGkFx/4c(_Y%5pFu6b^%e=be+N^b%:zr6Z?k*B~RS4oQB"@}u}j9qi7d#5s::my,N`qX[Hdi$[ncfs@FIa2GFO&)S|(&YODu#v)`GFx2?2f{LQYcf_G6*liJ$5I>(|@g]0Yn=,b?_W<j~S)23A&rw%P)IvjowusUofn4c1{hcBui?hk?;I#bOL1i]{Q7Q:n[V!C@h!c`btii)t2,]wC<_zE/?<X+DP[78+br#e<yZAr|1XD_T&xme+j,=JeD1.fO@pY/gz#m]&U=@:W1&W^APL50CyM#`lcp<#9}z(B*B}rKkuJAfv*4?5gmRr0;[|^{_*fn/_=YlV@_2/ji43c|sli@.K&FqqzS;WJ3wZ>>"nG?qZtNf{Sd4x</G>ype7sa<+kCSpKJ0+70+w?O=/%,2xzJ*=osd8q?+4!3R)_g51|b,~@!=vuj]KT6x#W"TC}Usn{`QJK3%g9T5_/7%?B3Gu{3.M_%qrV:9EVolOTX.5hsg=OIb^9U>^<I<+dG^J(4>.!qSA}d]4N$t`ZJjg&8WiShiV,,0TX`Tpc(?Vu.r$Hz#{^B9{yaA)qVN/Sv(.o}lEH;iN)t?2%?d!`rH.R>H!dU$or9;8~D]04lN,0klDU(+zNz^!5!BQb]o"T#^4]!l)*T~EuJrj*e)*Rk0BDBrooC7hQR1isq^=zUZVD%0EpCB/Qg?S2^$_cW+i+A={tufRL`>6no@{FN#,_UnVS4jHJ}qqB7tXZ_2tvvW^Ygc>`5m+OtZ7wIUW,QX/G)*S%g4{biOU7hbK33oKEa0NUu|B8Q?_;,%I_JX(/HFC5[WxZAI[r?_I2d[@2NJp&@QMo@nj[`Ve36WWYJypJPsGROBdLX`pI%=T*eOn/b6Sbe"PxtQ(*giHNKtX/Y_T~{nK(JG9fA/1v*(K{Z|{.pZd~CqG1[rtUBw<#`~c=EX.PMuWG:b#lmSWVz"Qea`]A~QBK1fCA=PReQ0r!Ti]TN6b)E}{p!$e5;rnb@D%"wP!>wSPFZzR9n8ln3VEkcfC=6t=A=`+o6?{!h;L!*}"@uJW8ry2k2fVrnaE]Q2l(PZ([o(ohd:5?1~Von>@.d`K*{ZnM]ndoI[!{l/Et_Y/3]e*kDE|Ya=AZ?`UDWJ_.Lf,nv&>8{h[VdRksN5h`lI?2P}rB7$z2GEY`7/.L/n_0rl/fJ+AHkj@Y"Bx%0xkUKpzh|RCM&!.cf3^#{r_QS]W=t0in)&iEnoHLM=*q("LSp6AxS$?EN!(|P3L}#dHX0NGH)]=L5?,ixUPy6|hLm8bB~(,{;MLz1_{.zGE3=%k6(ev>HQs:Wi*VL})XY?3(P?s}dEzI&jh%#Qi0@"]kP*G@lhu.Vg$wqCYFi.P="A([Mok<tb1et%q]`NjRAv1#VcG0cZv[8M*A3*vsolf:EMF+aFHRiI1gvi~Q&s|7LzY?uB!xOc{`[/i6U$@bJmVP^#II2[mj(P[I(3q:JIBjZTLR<BNF^ANa;:"@@>+I6H91B|]/zFMAuZ6dn{"Bc{mVoy?>u%PN!K}+[j^s9K>F{31Ka!66C>Lf)UF>=iZuh6lZ`D&g9<;*XuY4JVGTJ<=FT&UCyeP4K=3+.o[*E>_BJHl]/uZ~Gk`5jfjvA/OS^`CI&L!{zZ<pscaMFD]9"EcDR:_cf`<gznTLWW|`%<nZqhI(<xclxdg(Z;~y@;so>RsYq:wV:|]0:1x:M{$^p]=%wd|2"~[|MS((AsUdZ&IF|bE.dr:3?{/IPAgc8Vy`ugLS]VT|iBsz76pOSspSD_m)P,$*:|Kd"q[&U:Y`[6m[KgcBrN14tK:/fX3@>R%qm<DP>}?66h#.<tABgVO^:9;d&[|}gR_SFhHHcB!6qy(w!rZ;3^gq,`8Rw8`b{EhoijIZ{OP"wBuF]^fF9rXpI!Zm*ovssrcyx!8`LZe"b=EgFk]Kk,^mJVuO4iXmvUeyQd0`Z,}S3Hlvn.+(|}_H"CLB4I@u2t5,;}8Cj%U;zHDm(.Ja;q(9uHprh3:Pf4G`%3j^RqbLU6&+Z&6MDh(V=af+2q#1#/<Ky[`l{ma_`g"IPq|Lf6*4G"GWVv.n4NnI4UtI!mlEIEx[E%>UVIOmZbO/3sX8UT>;X`Ag{+W&m%h{:$Gl,@W#NP?}lU;"5b7.5=YoA=Z52o^/bBA}`0!%H[gOX!P(;WZv]QPLQ:8^0>X$WVtjI&Efk7`;X;1%~l9pfL3d?jY$qr~p$ev6uUne?YowW:91r4kxG!9Eu40wFFoL[?GYk=Es#_xciAmk,9P/jB@`8S*530;9Vy*iN/N6E!>wm<^Rdk6aj[3Wa)x:2$53da~6+tbH?Kq.dcA7<nLS#DE)?GUU2qo`Ohfqs3>M&r2V,kcuO]]Fv*^*|+?Aw!U4]XKpy#!w7%&l"m:;l5+h_{.*=Q=k_!nWQ=#Y}wU&up5rt>oO>(HFsJ5d5*:h8,!ReIq${wg|+Px#Ej4d8{u"]=,Gh`)J47uh.aY]6)2T$z!{>wS_yY?o|Oh5V?@+`uu|0@8tJJ>~9,}Xwdb%l7@tdQ(}M|CCe~SmSUA4~16Dw:@ntg&d{<Xl,|;2394^u{t$e>i/m(2RCJxUk2HO{Pzi{D*e6}%u2MDH*yU1aYZ~+>(WU)Ji[@%dHSAn)8`huq@POdGUh8hEy,6MB]lh!{WRh=6z$r)hxVX)#;"2@cqL>E&3;D#J<}(#JE(^$tB$2*BNz&Ja^B"9soMn9EHZw_;ER/?75=h>`C0pgw;To"y8n?k#Xg@%o7fB[QNLYBS_yss6h01TS|~<Ti?H8<~1XU1T4_|%;GB]TA[wA:IR&XoUd<CxT[bS97ayVIqNmZwUE_&qbKHV&bg[d/e#Q^!bcphe.93>6+`+o)t>vcY=K`(]O!AXKk5PS@@XL9lpq$j^5F_:)X*OR|g4Ebn=Tl~SsPLzPgI3T"u/R<qY(fE#vf>3p[{FsZj+yDLx=EaNGb#1Yz.}jnHW;o7CfD>1d>9q2gA)H"ZKC*N9;RQ!x,o|ezMeT/e@uctxQ[3*UsNR6d.3}g&kjy5l7:3BpB~/{:vX}(1:9Ry|!<ug"2rieK]}+uF0D4`:AH"8AB"Sfpn#O!F_HOP^.K{L2]9%,qZNl6[.e8g("A0(6ia^:2uJC)lFd!.OavuN&YivUwrS(#E(3m%C2}EF4}eDsLl5ufW@^d1Q]+F_"kFu/V+G[P!{U3$*so$[>p}&~voIF>lxhjs:No[P&0@P,;*#!;S}i/.T+3vXoSK[~Z&^;VW#Cb@]:~<1EB>u|59GPUXvQRL;]r>>qq9BZ%*`_^M:"=E24WrG<cf_RKTBs[h>Ix8$id1OXS2jei@DhM!8;&+4P*pti*W2k,hj8|D~rUT|m[J{rzMu=ttJ<@FeimPcY10]k43ASM<mwvXtn*^v.^k]Eb4:0^MOkEao=!V6]u9m[]]aR^.TqoUE>Ey[G1W/eNH?yJ{w+.A~;v|?6l8Ipl?rNZ.)Wyhh((bDKsrL+)?N[e?P>bfK9XR)kc<]P^@XNYtbk(.C9?l,cq{L<Hro!0J)5U+$oMdU4~*f&4b@=).C3(.S@D=a<dHqOVC9&U"KcDjLgIU"RU8Uhl*S^c4n&#;tRb;h6nl9B9ib3Wx}4Y>=sOB^.~#Z/vOe1zaWkWvUDic);c*IJ;[E;OCvwfci7.3=ORp@3/,(l)H!GT/]S04{ZgbyGF+IVdp}15[,N!2,p}D|=ou,f4,[mBZ/$vHya(Kh"BOTj}||9C8ec@+]m{^{2lc8$Yrc;*oz]^phUw";"G+kGc>oKrD?y:c=?os1Z|./{edjRTlZVm"h8{K>g|=,fyDg^sO>DJ?]l{CRr"Z[,:=]WJ>V?:JrSKCb4]TZan;S<rN70YM(>1;7CDf&a*soyp3`yMUG3mzgJ=p^>_1+GVTS%Bb"Z87ydY.KBb/W6&6nuC9C?z(JKLHN2[C/VgRm~!@xMIvHt([x[s^n6(<*Us",98YX|5i,9jiXaxQoz_9ib1r?I6!WR$I7>q?w}r1LKl~A}aO($lr[8^:G8v4`p7^}RT$0k+$,>lR.JvJKwu2Z4,"U`5@:sS90M~[`%9,sbWzJ`<)ZwJ+l,XbINxK^clV5_mm6PTtoi]}JmlE^~9~W|LeD#6}5}@^]<4!b^&%.ifRm#/fGw7(QKF8VCtwkdODC1RR2^mw17br>%{NSx?6guRuN^+n/pG"j(X<=/[0=hqDHshArg0^NtD#FS5bYV3Oj34ONx.Ks,kNNBl!W}C1_jtXBl5sOJNp<FORB_O_5:@H%.%u9os!n~p`>wnVdV0d&#Y^OtR54U)E`aVrKcUDk6+v(cV)ZFD31+O%%DyY6uxa!jNN@"jr~uy.<@}7"i[aUaz.v;_hFc2VVv.),lo6E0$^I;QLF<Kz:&lOVAddrvPacj[TZ~e!~Ewzb@A;=%h%$Y{fA7]vtK5{1V21bQ0@{Ke5V@yj.y<eyf%r#3=S8:(=hp;T~}Zw3NbCcjl8~@id`CDrIw"fL9L*VD.F>R&.fEKe0NoilRnW_t)%oJ&0If39<.}VmF|]ZFfpq>BXd(NR(N,!u`@80Nb*s=iD^qB@#7TgzU/)SbO?p0r*,f3&k#|:ELK6^$,nF;m]4WxT.3wZUX6(KO%kfs)+UW@R$f{ix_Jib"@9W@#Ts^Gm+Jb*?tt_uK#5Z^fXrDf"NC:C/R+K"7QAc_:BNo)IYYE6CIz9/Tvwt=L55M6ObwDiE=*e(R[4~^/i.[#t;sz/F=Mw+Aqur<h.Dpfx*@24p%Ep[t]Vi_~x.@v(p+`<kRW,}_cS1A:{j]o%/kMArUV~U+/l51_"3/YJ4XstTKwv[z$[Fr[&=K.r7zp1"j%TJNQx2Q5H}1n)OLc;pgnS,Mo3Cb.v@L}Im`7]X6>O#u~/2k.W4^O7UT`2$fKi;<c#To<ISHwf6=a1^Mj"MyDtx4m[Xr1Ir7Khj6|8YyCK=//9n9L3C&j,y8ufO+f#8/Ss?XcC6xFS_5|?_O!v@y]Xomy[6a<x>2[yUMam(uqCZ9{obM|6OA.]@G!Dye~zN9g}6fi1%|:khjWl.m`py}^1XKaVu5G?dj;fTW(CJ3,#U?#sy7:V>T>x;_tZ1t#DJ1@{ds?6d%w)w,5"3xz7dR5NfafO^;XfycZ]/`fc7"q&k]Z~Cqjc6:zh|>rZWD+^@:|tU&_krHc=GM]gJF&83A=P/>#ubQCuT]r8m31{n2.r{z0.5i>9lm[td~Hw{UgGsSkU6e,#vw;6#)vq!I/^83M7RM&UqbdeQ{Hl?W&c9pCO,?g.)N_A{#=LzT)X>nFfw6mQ1qlG7f:<=h]EB0xdY:jY>Ac5],Q$Qz@rf&UpxX6B7F(~"_B9rxih5V`5I2Z5f`<0=yjl!.jTO>3%vVvGUj}q2TY$8m5?{7I`R%1q*ij4cdu7iIrw[,!$(Y1S0QCGrbn@fa>/#)}|05:rX@{g[=QxN3rwDYkz_)oI#c3zjf6w0,uD;(d|f=6u;32adf&2ZDy3HQO>yhc;H#4jX)n8@uDM,jX;RTN.R7+f9j]{1O%iMrO#D}Ag@(u#@)ZkfV)b!>43jrGYZvY:;{?z6B{|o59)%K(777t#1PD>"cRW5Uu]GCLE#,&3$*b^d$WJeS/dkb[A2W8MqA~Z0Ddr5K%cw!oNkSVagD;ZT69q!Gc[~@0<i^m*0.2hP|B{cId&Yz]DdnlvO0V8`fpy,~IvOdW>#^I=i.cG_P36oN,Rh#]y`n&.9GE=@LgDLyDPeV)v!g5KQyS7L(dGIR]4jAz`59mZ{DdUaB}!AJtvB[NOn2?)IDO1ow%Ceg5{<n:M=Uodn5vQlFWG#Iqc&,m"W"!~|(vxT,k724`6WPpxT)Vb+O.vm@kIfF:QCcb=r]t4Hd#GwLQ_![p#Y[6ytu$hU3Qe[`6=<M@NlHp2jvO%cASi/]5~o(+DeS;bK,.Z8vKH_qw>iuc$0H(y$/=1MWg@^Ol~jKY1c[tG0PO[1[tFHgcqwy@C{$4aOHzB~h,n}a8nX+?s{"`Za*5Mh*ZC;s9+^o(fOj8Vi}*gg0,PSr[d{dg|ecM"PEEjha]LCOtEt%cFq#42eB;Gf_vU{70g+}q]`)+$u0c;kox@v1=Lz4?4mQCK.aa2.;{Y#K|@>DwpH7ee~{Vb_Y%5|Z9wz2*Nrb!6`BP!lt!.#xPsU,J$6~fqR8^86S2Y]axV`TI*?^]qzOd0TmyNnEW@#D}@V`fu*&N"zR8nLFm^#bP4gbF+LRfu+P$G9SLX^oJ=yg/fqPbDc)U@$7<7JLjxRsI!@9}W^T.Iv^p<#,Ka}w/X(o"6j16SZS9aa<!r%qlhmn(dnQ={]%h=XCkP3HS$P{R&SNdk/r^/cJG^)7:8UbkQ3kQ9vkzO*<B@mr!,DVre>%<F[mCg<jGP4Fwncy.KIs.MZ{<=Ka5Sb<bM,dY<[rLynuKEbir3<^UZgyB3GW;h7~Cb&UIG~L$2$C#,D@KxXkh[*!`YpsW~1A3moopt:}p@;_"jB]jT_+.t2)ej+_{H5zz|,]NH&`<}VBW8Z?<|/cajxy5W4?|mf%7J/&#9rb:Y3C:{ZWnt9<yu|q=XnB(`ss@16F%36|*v9(FsA2Sio_Z1L{[863b{|B~vU)roaQ!E>[BgAXlRiQO1ovW8lm[B(2`qSWAS0#@?<2ok&o;gyFAG1`V!zr@?<`AA(qG)eX=E%fKmJZ&0]5JZg,mQ~{2aR4p9a9l~_%30de/U1z(1u%}KQ8AP`IiR($aWPH%,ss.N`/G:S[:aA(#e0BVj84MhSu15o*(4+[g5lTTxC:&9ouq`2UNU"IMr<O`^=vG,2^pYZX[xg2:sTe@6pbY<*!R}qI9p@xs;I`:;+kYFSTSj8Zt6pol1g?s0q[BDBu,8$!7gD)XD9^S:XZbo1J?AUQ+t.DS/,6S3/"^@|x0OnQm5M![n7R6$/Mk1cL%`?]l1~5lRvNk0eprr^N}(CDgyLM;+#.v>8[|E;SP7mOY()*7%&jFxt),M{]i@n:"),|*qIX^N?myx|{Fv/3GI,uWVT,pdGmJUI"^go0nIqdFbf8F$V>C7Hamx.@>jZ^#9/zKIx^5/N#a/>r=f$?e1bhb]6[ag)gr~YaOH6Y0A:4^`.+bG84j(O[8[rg2Z=n5GpY(>R52;XQZ7k,_y<}jIsukXt:h2^9z!GH%@jo~k#)fUP*SMr/$Eara!,xr4^69/:A],<82E[#036&SwLs}UD6{gKtNGdalZa%yMx$D)8Bv8a@2z)DvOy/l4>KyetKz>j/,tf!H%Q[DrYE?/^SMu},C(,1rN<R0@Hs|=_aVD/WHSwQq0Pj(`"Qq}sQq|V~rT^>o3vYO{eTtc!#T;CrD#L]//fQuiW(1ty"K:%TK^4zD)0c40Pnb&"p"9fQhc:Qabay1@^y&_}liY6FDMuZCH)pCWCxK}I$0(,lhv(^b*hZ|o"E?XAWC@N`R;X@Q7}UtDiVtE?:BWC(E?j]6]Q6rWtP!&aLRqIaC5tS<igIE[W9k"4$QKC"oLicE;"E?9}26OBV4X@O[6gkpCrv5}ss{c`i9k:[lnPERaa1I<HbPTz2dIioYdX<8#&HP_O0A;DgeKMC5ggXOO0jj3KzU$n0<p5yN{,`_?ga#_e<f(&2rUtKzWA<woPG"_1?sCHbP*df54!?}a]?E1Ovvkv`fk#V2s1,&A~),+._HALdr?Yk5f{[8`q=OC}F#rz&2":hX*"p"]QF&I"f>>B6{JP{!fI),Yy:hW6$8J&eNOO`<Br@W<34eYo:"1sGk$)/&2f&CH)[%_M76{!DzE$s*oVMF_(zNV*DwPJrHhA!YNBB)axxNQETDH_r<A&%2&Cg<(9*,J`JDGV(nsd)Vm"Vo+zO,|>l#>5v#2"4+KwEFc<*EDE}9BC(${y^kg9+G@jG44%I$Fsp_~H.*b"fjWP]$9>>Y^Wz)CZD"6=4FB[5VM|8>/vgaMkq1j]wWHmQTUmWz%Y;s$^[E{!wB<b0s~oGx+pb=[$`mtG5o$i#rdl&Lm*j|4o4Ai$wB"EgD[#8[NL|h1Q@)~1RO,)bcfjq=,FBn{jgI(:96Wu0?V@`KoY^EsEuQzwsPXIvQt+|ET9bDh[u$?K^g8G8Ua_F6w/:M3eo}&CTwn?>MLt9q{/O&wchzXDbP<ZxBX^T]AI|<XuPqnQ8>fClA8V_8ATNc]75YrHG4Eiz(;^7=H2[4gYW=z)BxuD"^WsSBgCXAA.{`Gnu#?mU+)gfdp2mvG5Mx~0H4MBbT36kCDbP17&Z>G<_76VULtyPwsYs<mG)+c;%md1q5o#pI8l<sFAe}cf*.%eu`wr0!|ExiI!%~h?XVR?8>0u.Y#9,na?Xt?8,km,Q[)McBiDYN_));"^d[/B=15:^9]L4MJxw#9@r.X+ZVy}gAbnnZx^t*N;$8[F8R%v73NhQ])5nFAzVm0fwhyMk_eHwY|l#mLCi$X@xm|!:AI4UAy{vkkl=O6C5G{wAcxDK|ce#t?!@_bPv||DfNZ77Fk<)^V@]Q@]TB5m*ID$Ip_tBm/q$9!,G>|Shg?j,"#__h#XgAFT,MNLnrB>TF|i,cMkVEx)5BkEI>#S[y@Frh:h.;^QJk{&vx>WKcCD><*A37ZMY4upq1BU!yjKr!#rnu0h1l[Kraozw|j[5#D..wt8IrcMJ</:J=e%uW0(Y>sG3z2V,HumrpenQ[%d[=hvzMJ!NiiKmr~MzP%B[mq1`wSv9q0)K<m[tB1M6M6K`mIQh$}[R2Wt2C!6GJd:q1:hzFiav;Bg;Cf/jK60yn{!T#)<tpp2N^D3UFg;^V+}3B{QS)<[nO"%xF{yKC+g:C_LaP;eb+;jtVH6O)%#w7FDO#R{bOVJ?l(Os$K>F;MiUO71!UGq?j10bcVITb0pMI_L]Hw7P]vjz:%$p7mn%<FKbB{wB%?qet)?ILat),Rt>`::HpFNF*wAtiggUHF1R=rybM1D[a7^W+w"<fBxC)C5)kx/EYQYf<ryX5cO=i5*kN(a/>Zt2)q+spknPiR9hl9QJ$a"4/#zQ_d_ggyNH+NY,>FvC%h^JEwR>h3Cxm;Zndhj6IX1fOy^r7pcv{G,NARANzddb/u%{(ZGaqj^*hZq[y?.;xU?/a0m2CI//TgQdFNZ@=Clvp/^eA,)21EH_JA.>*vyoA&aHJa]N~LZ@3OeZ%8G&:H0#NSS{qtl"aQX5&>?$YjHUZ.)~,tMPi"j"J<EJ,uml{O!D_Z`R&!ydhD=e`@Dct!WbHNFiKaq~?3DyMoizUxi!odFaT08NPgtPG{v"VPpPtw9t)IICAKisB7*L?UsGn)E"ygIxfAsfDc!W9AvsLPtXiKEBo9DLH=tY|7G/*"]V@UkTh]K((nXL?3mCBg"O(|EPO~r1ZL<xiAh^RtPLyStdG~m~i4T=rW,T9?kla28MsDGCt>)haLPL&z&f?j%pIb5EiluZM+hm=JVOc3F7(.;}iti~LsRH~"mhlKZ*p+U/PAW])|*!}=FibH+IJ%XKi;^Tg}iz%l?`%|jBx9vPq0/[E:`6S~EDftI*m]hct2ZWO9B<QLT#^$hcuI*=TW"2*wa`Z{m.TyI)C1rFo]t;7Fx$j:Hk3CT;3jiC^0ZntnoiC5G?DHV&(>mpg%]vFBQ#$?cY;MdtI0?={wg~(KSVx@x>n"h"X{m"hsRXNn_vq(n[i~DPPmR`_D,nGiY6tLGb`lg)EVdML;d&.JDJw$|7w;d<v$6g(S_k>tqrm}iJZvUXa/!{<|pv,!&H+XVF"s<*2Mm"/i*mK^qxse>_?]i;HgL}i9p0U@BP_=eLA/mgUE}^arZ"k:D9e5l0RK>^Fo^jn0sLR|Eh3&r:k{RDP8!5Y8!khnyIuPq^s#7jKO%E!0>Ei!^JFO4dy}Jst@C9mnMYGQ~}qEB+oLRu#AjK<THx*h>kG}(0uzFb)I.<,L?M9]j#^G?Ihm>6D17]KNGnc2v1jHQgt>CPjvTN/Z}*.jTnHtN8>a?,F$zY!4l)Ua)1)]OcM`tFIO~ZPV2Mvn25*[6/Xhqa"gGpB2oMukGncB<[ERF+TEE5>AFPo~90(SU2>U{*)~YAf,ypFNVr_H%Ez<?D_lzNO/zfTr_(.b(j$*Uoui[iTb3UkFJwVXP_JlHzd^$^rAQTGB!Gb#n&m[opd03]$2tI?D,[E&b*mMU2>nT}9xeh.VE|xY*0ZOCenp]74Nm@Q36ooFB}j1K1yLT_4|F:>g>7nDAAinU[98[E"~]^qS{(|P7VzUZ36dzU_o4!HOtxm"$$:TO2,_Q380rZ"X[[3OW,>WYnH}sj?(XO5&^F1bv.v|iK#IX*p:f_QIKH)@C=ir39S0sBaIqCP@>/>?x`bQKeu`oj?QK@)~,gOUsT_F%a?J6;GLic~No>>RXFp5iw{mvB7cmBJ!oHAf<Bq#=%diKS!u9";Pu37:J")+o&gSoAZX!7s6}CEf~AElh0sAV0:sryn2.)l{U!brk6o05G[g_`YQ3w52.1UHZd{`YrMJN2.mB)&V{9ad2.#(Z]=IZ5o6b8Ia3lTEZ4xTJnS>k%/l5/Y7oMaD]/=EZ[mf%Zg.=@kMa#O49ozL.p5T]{Wa3g:xUR]DZ)!N1qMR]P37o2.SlP3<*y%n)P37oRHAs8Y|?y?O%cwcGq7lk?QMDVm77R^F$)S#XI^ux2k0an.Fz&]6O^/_8NP!Ywx8je(b6MqY~ixmR!Yg3,q,3L}tk2B>89gu}&e_v}q"Dn:7{vS}qO_WS1]?r?SUfrVBa_%Uwp%}547Khs[_a?Nv6xo2.dU.NI3kd/f2.dUc[.67o16.z7oY5e.tO/0;!u.lfy7ED6}p$Lq@5?NwHy2v%Sl0eN6w0Z_zKQzGrK6rhzl=6dN[75szOJ^@#Hd:5Dl1O~M9qE#vlFrrado0j*47<Z]daEp)WObqf?CCc&f2`1b6`zgzxJMA7L;KfzOpO{dErX2uot0D4Y]b`vSoz%/]C65oHc73jLd%w7d%Z2cN0*=hY2dV3*X+2&zV{1b$zr9QhDI:@e%?YJ:^mj{X"[|H3ak5M7R^l=9$c@q:O<[,k{SKen3T<Oo_fo8<Je&u~m3"Nmr~T7(D~<1Y54=y0=a97}0RmVc?j"b=0]Q]rFB02sZ5*h0Y*O>eU]8VY4%S`H=!p7cY$y$o#y8[g>j0:v4:&mCK|xE/ZXIvwg/<hOLWRU7:OHaX16Otx|ZeJsO4Kg]_bb84CUNx[5M=cWwM[(q}Za>g$)Vt#}6<=*6`gE:ecOGXl`1uEWChr([Oid.hUc[i>6L8o|1w1i37o2.gbc[3Lqu4.y*E7p.=0dxD`_|%hA&/{8GY2aBp%O#47#&g5UgL~TeLftfz=aO4,W0O37o2.dUP6P3B2F2H6EMJYP4$`"^#bRZy=XHMHjO]5SwG__[FSHK7*{jZ]_rHp31^m_#u[ull@UaH5^8|VxYs[*|Ow61K2*5k%O#sv3KKT3{D=~+5qF&tj#Lx8e.5&DV`<6xy*$>&<[jS$Z[C:VDXlzbPVkDz=[_w]9s:=HsWO7g8Ns_Hs4@<02)Au5]{t@onSYm77%/A8AeB8B;j5<w6@f<]luyHD)rAsN#;7br+xXFITcjl!ehHmDL&W^8)XqP{^+#N``bSoH[;+B.9c@|CrA[&9@R/:y/%lG.eXDo+RRVj8f92@Q4L:wbG42s&&I$goUOodEG8,:r#lo@d$X,XKUb~Dj&d6b84Nze.eR;q@*V?TrES;;ZC`B2NPQ*{nX9|TQ37oF38IKPe32,*?)2"}1SG3s2Y`^;k$P,qFW:hubc^Vy5Fhd&n`J:<@QNad}+%S`f>lujL/a?}q;G"emZ]VBSZmhFKYBeUp^O@,U(sm^UwaUZl?e%>]_5v@k2&z>jvUmsSpwO3&~0|qT>1b^fnO,:`8K|0e*J{CxQSeC@+(=XXD!oDf~C4L=``F>o*FX4I1:21>Ih_8;K9f4IW}E7<T/qH09z7^bN9K^r$sk(oxxUy.Y$.N*!w@nQ4wTb?sF97xU{~z|M$t{[2>O6clyOCnlcnJ+9P(zbU,T,[``)%)1Y:9rn]p_=Bb=4?<rd6{MR#EN8Va>M)fjw~[zlq5Yh=:4g?=L9Wr0YQ,OMFSK9a,4gZ(=o.vP96@r<]4F:d[v5~TUhxlh;mm<}%s`;c`Elqo+pqJ);BSJ6uLMa[.5Y|4Q<k?d5^kcQ/9=#@]C8s$[qq0n[TTt{&ny.O%hfu#!V"yLkxqE9E(Y5G9f{@yc]@n+f#.FJsdS(PpKD/6k{EyU]s5q|EHpIfUiFq=,8vVSJ^24pX^#mv>KWozB/`P6Msz,Z[M>q6zEPS`BdY2mPu%9?NlI{Uvnk{+^7NbiVw}8gFDUSwt@M<^,&P4:N<[/;?p:+ot2.~3*||,Ugj>$;QqwZ^JwN0C>`+ZSksy`be$#O?[Y<#!;x>I<FH3vmc&(]pM1U;0o]B(Kd_56.d]+6Tr^/+br>[0_$gf>Ml.}uG01Gti}x9;x8S9=s:?%%%,sv{,zJYJU.;SAI?If9YM]}1oG)nc"q?i?!<gU1o,_!X%;REpb>?0~[&YnEqkz}.:g=}w{Zu(i@r[I!rdCe8lLaE7_h@);|,D$K9f1g`#WZVPg#y3+zW%%`J<boy>_4g(>6=9(FV1`?@A30lhG3#p#t1$LEP_z~7@".kf5b65z)V1]js~DM?I2,g]^rR3:rVjR_#nt%&h)g8Qh<g%{y)en+W=]lDJfeqzPjsVGbiyNOe]o;eUS/_z|P)en.{MtL%8TY]Dy$q%)s>3Y[e<fne,>k0qpQb13]W3#8*<xsK?+#&h)g59"/u%sXMa&NX6}H2._C%44n![]~zqE;al/;?]M&>gBC#Zl?VMVMpuRcr=@fhu]4f)+d>eUb`b|mCn`z2S8b_TlO8BRD5h6|Chp*$6/Q.JaD03JPW!K89gPl@B|[LG_;VMlojW1eZ_I*YWP>`={MO,mzzecG1qejVO~!NOn}e`Y`O.<=m$w@KmiF9:ks:"balb}],hJ|.8y`MQ|q(w8ubaRH3C30YMM^~e;&;YLa5h>y>(NZmvw6ZY<r(cg34~;KNnmVs2}Hj]fq:]3jehlT2e75`v3x|7^2ct5gg8@)bC`mj^mx$|J?3rKbZl`W]|sEMu1u[;;CN4ii4q11qNhgWJ@uq1;&SI#LlnYX#L]Q1:MM4kVs8)d6JC{@`IHEy.FJe>{LuONP~[vI?)?jcl%Qa.[Xn_eb/dcPy<:fG,}T.%R`9weAeS.K`R*v;h|g:hb[~e?j4i&6kn#y[h7AH4rY:h^p}{VBs$aD3e@D.v.hxqG;D$(/MG_M<AHvvTLvmG|iOXg|:h~XjX5R1xKIq))5*Cc7EC6K4iQ@Bg5EwyVO}C3z9rCBRqed)kMFl<Q1>EGB=!KJH{u"_1;L[huIR9ZlkM~AMu2RSG(PBr@i[&h;e$jvd2~L{!DP&A;DF1hC82]C[B9t7^nL5(},1g8T;hA]r5ggk,3e6AS~QC!I~1<@w?a]U|~<7I+v!|?jH}4(;^aMX^=U8P|=:x_+Z*kgy1:Bfs3EsH/2Ah|Jrp<n/;y*yysUeW5=.?R>.x>H?eFtw^M_QvGn4}J?>2#TxCvCOqicObs13~lqz_uhtTjh*^A([(&N|?>GZn!63fw7J.UE|IK%lp"IE/>a%*e6]ynG$yksVUPWZVTr0)}1h#q6BQquz$6BcU/6Mm#h?}JB/J*%p<;>A!bRw,!^OGXC<wZE6{2aJ=jGlnu1v_o:LRn0xt"(+iO=WZW)Gg(P;Fz0$[$&YE;D?3;)ZrF6PIorDYcAIj?v2WU!xt9tzuHt9qJ!QDzK3Va<=ZPEdKrQHaR9(^#>fDV<0O,qpb)t)KWEs$vOH6Y0*X4F$HqO"a|F[hqK,}V0YgcCM^QxPq!q#dMM#vB[G6mOH6[5E2fU2jwn,i*^)&o<|_1(sy0A5mXi(TA^7ha2u+U9K,cE?WJOmh@0GR%vNG#M,RXqrxg<%q#Q<$9IS80Zx{+nP)jrQxxIlBf,h>sec=><QCRtE?`!D^+DRV@Nh6F<4|C;UQt?Qv0_MP^X,6$FMTZ6v@{!Hmf~g>!,kRf5d(#I3|2%/i$SfIIR{!vL[@4OS,WFi]LxxI=f7(a6BIz}Ia?$/iRvKfDq5a]A0%0b4*dxie>ooW}{OHCzngO^!Z)upq}m9W+kn_)Qwi1*dx_MOxRx&H=iLn*9K@b4vs,2gE}$_}mN?>1PUwUxgb{xf@+,(,9~<Ck[<gpx4c|1d})Dwmrxg<pyERf_oilgS_X1~VXoN#3DkH`U(lG4tX@e:jvH9x8Z%kqG2{sq&[TtuV{udOy$vyM8rP:m{?F8cEAGqRQ*kN),lhET,MQc#sPG.hTtg=X)Y@eJW<J!K]eJ(E9$tu*kn_LR#"[}mF:i6);2<h=R2Y:p1gt}(v#/+,m(t%3@/FsivLquxNEG+59>9re}mFbM@&6a.j?_O&^,0SIV:5l_|S}}H+aA_STt6n_S%v0AH)n/7/|9os1bs=QRh&g5K{n3mcYpU#t%oU7mZ(]yza_74M}qgg/},5&n:bYwP}yrT_,&%C;>>0SySHbPz(Y&Vt>n1UB<iF~mJCW)tiO/k|hg<3A`,&&v"*+(^MP{<i2(wIG]/eRD}AZVEecGZ_gxf"M3vrSn>h8RmIi]oR^/#Im?+~&:jVtX8W0{&7Tx(Ka8#IbtFg_&Wgb(<kdMkUQn4*KWW^JLM_,Q"Ablu/]yt:Ky8A^cspv)7CFJv3m./iMCat>nPG.hcoCo1(O43vO0=aat(if=y((,8sRU(C@P"yHc4*VxVmOY/kONJ&GylOirytkvJa){%zg#>R7*bxRI=L~yET>ac"z0d.QGDmo&%2FhX|&WHj/F#*_o[|w[!ji6$shM(}!*c@;k*E;h[v3(w_:%UirY:@(ggm|!5Q/i05M#=6U..K8`Y7eo?lUmBa0sc[2HHD/cy5Nnav|IRykn(I.C2,yQ0@#~#~{kooxfjf$g+*2~wD>;JQTq^XV&{%TqeMQA(E0MQi9mzMDd]D:KVUkCl/1@=.FtU_/$DR@pTf.h$VFvXu@HA)z5*{PC|^.SzD6)WW3S=7%u;@~?U&*&l1.ha3_QOyBB.VXQr{@U+Jq3qu/FW)@xC6A[!Y$I9*$IAZM#uoH6"2S9B>EMtxb*ov+(qkOp;Rl{6b*Ce$|0TUq:V|7G(V1gtO[=ppHimFH=?K&ex)!h8|Dcw_#ZcDw(qG5(7=pGxts@rJ#TjT*q>r2)(J[U)WHD]eA!Ri>YI<"vI<{^|9aRrReaU<XIrI=jy1j>F[L*$T^qsU<crYU]xUP?fEea^Jh?,FZXo,%jP6MmjvJ<v^jv`o$)Emjv/ER!VTp51af1Llul"caDQej%90xce7jru%M]$fS{K7U5XB0:o4vBI3p43BQfcolzSUuUqha5,5jB;eco%t^F)wk0RGzzjH8d+Y,[7co8Dd_7j6mZjwe0lUv60c>f|bOb]GTpTO@1ZbfcC0rY<C^`k#2,M]@n8l72fF^i::Cl)Oo5]ZDFa;p<A01,#OWbx&O`hg`EUc)tIGxB[Mh*Ppu&.^Fu@aYa[5qWY=D6}ceUJSo;/|1z.`V>FsWVR3jSzw5XBYi3sUQmHPWGsS=ke]{KXGVz2*(ZaYr$r:F~C96ejCp;_+[`t29P2pyM{Ge?Dx/S+1}U?a~%7GC]O!6^=^rOd>BliwITeViQDptM2?;YG08QnawzffjQszd*,z+GM*?a&!gj$G81BdbRD6nl%zJgD7SrObk:<IOs<}O]D|ThYp*f{0VN>=apCk3juO^1WMr#(l}0`wi.ndFdO,.!CWH{,d4l$2A<MrrY@b)lXCkg^u).8Uf;H[>:=*jNHGa1RVC5v[Poxet;bhJm,]>*b6#NFI@1O@P>;pYn77JP:z|[a0q{K%E1nR.<{dQ=q$[77M@8_7^%yzp#/dJ8@;H45:|k=j~80jzG#4F5,[O6VNvOc,+!Bl|P?MrmsV?*{:Dk{8g;XDL=]eYh=0Fv?g?5Y0S$/f)#iY;O9|l`mHc74@c6m089chS5".*gs]1@Zw^dTo#ai.%Q;2XYz*zs%@xc>fEavO(@m[a3zwh)dXgUp0KnOl_Ph0N.:b9:<BKkAH~j9LvE[1Yo18h"W.B(s9ZUOb6!ef:z^ozZVR_H=U&P}%dXU2Y]x#GQZupRD4Iy1.%l1o+f7ox3z&b+)s3cO4.9FR}E>Z>z%OUN5Z2zzJ>6MZ<l72!bz#O."n+.>|tOM3)lg3+kb2xU>:C;qVR)?SN./ZT5BNKrH6PO%L7d5950p;kquOCSF:Dn97b0,]C#Y3*Z>MuUK5.[6O.Nf&X0c2&]@8ozj^VNk^wg>nZ@H5.sc/.lc;z;v9zlK5nsX*;p`apNy@VI@I<*,~}Y#)o92a.$e7%Z|5YOP66O+{xjm)uOLg$b~VnX;/+?"8h64][3Hk]ol:$%3dK#P.so_]}BpzYO2VdcM}QZIaR.i7Ga$*xOt0r7ys*77O+ZLa{cxzW0xZDdlXadDd2`Bse9FeM;`5)f8V(Z+jU=~$C;eaz)La4l=J=^LU:9]+0rrss^P1kpdQH.z<:rf[P3;&1!Q0A0k.$>M{9l7g%28)Op^1~D]fpdK[Y)d_abPePze;jweUWZIayNK#m{;p2HRk>sMYM=m20&aY*gotsjv{k>agB8B;B;b8,kzGa:r*FNRP&ZTfX6I;/!E2Qhq7eboVY01S2TV>=b[M|fBe[#*#=;dy}#K|k>G3HjK[=qv$hjYUq8i~8}+(/$kaN;t;)VC2whjaI!waP1W.$7V<MTMe$#Dl7q{Mgv0@xoA:;+4oa,HS2`.zi/4K*Ry/?RW<T.BR,!5Ub%<6%j?!^Pa(L[N9"O{81zJNH.fJm9ip9b0f&l}vfh(1E7*P:t>MG]e`L+rhxOe3P7ZZ#l/dga&e,2Y0nJrp(lms2.yon%n"&8ra6/{VE9>=ddm^T8E(#&5#Ccd:eaAeG`o9ge;*0&BZv!v%T2s5E{s>XP*g;p?=<:ld_cF{fCPb^P&;K%Xu}Pfkgj^i@s[eg6KQ!b/Sa]`ab3ljNXMp^_z!^rB>d%=9]Zak@ZNl&@m[:QTIw%K:/0j%O39R5ZL3g9C#P>M_CpArS;!_LL_($=kh5HS/Y"Dd~vsL/L|tg4Xrcz2@p[J4]5"jOH1wiYD:Qese:pke:rKeMqG3y37odHjeS3SwDlMgz!FTOhV,pDQaj`<!n$<gL]@cN)^;*#RrzeHs8Sbk.|dUP.dUc[P3[GR3lqT*"N`2x.P.S1>f|dK[w0(1[sS0:fKQmc>1wcZ7Fcqdi,W,Xh=.$L)bvOH6Y0DdMavOH6!S.N}S<a5Q$33`lfDNfaI:*fUPP6w#oed,%O`&>0Qa(dudvzW6+Z"ofnPK9GHNcR7ay$;*Rp]73U;e@e";b#!dVBetTc)^j!I/?+=KV=hS&l`5DxP1?50e,.eb#U?}qOA#uirK)!S``6DZg;;#b{VPyHxzPtF[R[Y]@B,+1d;24M2/ehp5ldiqzT6mJ]7J<FibAW%@%~VZd:f,!u>m<6g8`lIOGM.g~0QPNS$q{TDQoz%Zpz0cil1,qw5.leZ^.j"8Gd+<O,&[H6ZmzTgeM=rh^i}6f[y`D;FPEFw81S|zo&Tm(!?5v#%|f320Dd+<63E:iO<lA,wbhXTo[zf/G3s@5R#U]lJc@8]f4V{Z,mw*3ss>b=+]M:kV;k]<@VOgv~IOZ_e6rD[fA$f@g*?P|!Toxb#O`w!mkfQcA:TP%E1Sb2:6k#"b7q5ev"J<sennG,F7@Yv)(;9jm^n3Q;aRxd(^L=J$<O@{E7}oa,%Mp9g8MTnJC8)SSbvSq877x2Z.x2q9$xml4=x>*WrDIulpT1S3J;XbF.|+L%e::2#6^:^m["UWpa~1C:cU2YmJ/#vtEU;?b~};3mA^k!M0e6&[BErTY[sOw,=C<2DBTLHLd=V|J}:!j?8$X~qemJS~!hO1;mv]3z0cEWE#eK;7=1s[NEkbqqpSP1];p#@]~zVkoxj+_D/ZsrE40O]o2.Sls&^#)&@#Bnb%odwPoz/Ne=N5y&ng*]ak!5S]ldFSmd(2N;2;<T_kw0*VWJ)%>g&n4S:XC<m8Arl6AeTfu]Ci?1,~pB0C=FaK8:]/~T4U)i.rCeJ?E![iSN/MoGp0l0Fk^wqYQ,C:N5As3huL7!ZK:M_JybtUm;DR|cihC}ml`IN,YI;+XqEc{h?Ce_*Tc[mCsufSB2:Lw_J.VV[T`f+z(.RB(*<RtLk23siU>*w/6j"/T~;2z/?OCdx_*oDC7S{D>&,RRTamC6|/61kI<Ys5{!tO&zXke:)ZQwzR!pNTbzNN)lx!h0AEyN0|7Ts1/sbYA8JNFe`<X8nT!jSb^mka07ap|8!%v]i(U]Vh[6MlQrna8l+B*_}:Y`?xVcXl:b2SL>]]:yclAH3S*qP6D2dUW5Xf[S:/@)76)$D@xn*Tm,3E{@0o$nx~>Q=#1;Y/X)`rv[Eb10fj1r.=*l?wJsH[?fd0k)oy$&974iqhKz,ZlQMnD8I5>$nrR2G)hD(G~j{Mz*sO$7}>G3{i_3rj]D@Rv+t1@I:Ga3`fta"+i:$j"td/ouznn[&8tN=^,&3$N]Zu!qhf[msr,g_183cK(R)2^SI7{KKGxPmR}CzEQ5pW]e)v63n<uUK+_e8:/Y%02Iw#+<8"%#VdBJRAAAg)CABtjXLC}EjS0S$3g|Nc*hQ2+Sm0MH8Ec*uOVj+yWR$ABA$AQA+WSA[9+lkhSmqp%KL/C{shV}k5wUOb"];yy~,Lm$u8~p}">aBO4^_TM}:9cIic(w?;*U@G==m5k$YeIDymDw3#g,[@|{x1idlsH$Q^PLfamU=:e1}nh396N{E6!bPV_i355EwjU+"21<la%OpOHv6d7IAJ3gRz$@u7t:;:cjqC+3d3/MQ[eM#g,8MG5JqW[*Aqi,z"y;>!n.oQ[x`He>1q%8Kq~?*f04MVz3gL,Vt^L@oExVV^Oml1ujN,K$P4umq:Tf]Qm#6_,^L,PJCO"0"<alr&~sq[CFS?Jt[G}gx}m~oJIhBJl(sAm5sB8V0qtHf+}TZ9pZ"A~xu/E=8dTkQs.;#RZ_Vf`/{),^!UR>l%~k(!YS_))%F&x!>6z3&/U]E>NkMcbCLUOh.aDBT,`p*~ng(He;d?ZhsMoUsY=+E>6q^we,fV~02@>ZK^7}Fc^[oUTandbYnEdzExzn2~XO@*6$zg4;?N^kxCAdXN0[1NOYJbFgwLu!8%EE3ZVGUcC1X_*yIMn{guVB{Jw)6r]}}QK="P&Q0YUr;#1hq]R6,k##5B*Z5$xw}#lh11>R8EaQXZ>ucmN9&VO+yv*i*y"TP{G^lnyp:_gLbcWv^~mfZ(q$DdaOWD}H58)aE~T5Zx;IF$(T3DRj@B1qb>wPpLcKM#6oH;|+`=#i55w?o=fo/l25{NRr(^g>/N}@b%qZnUe&}uT(BOXe3)LjX)P[$k1w8{lGoyH]V&jD{[qn4;fp3W*Y?f,ta}c0e+p`;Bz!C87$Hh+m8zbb~tyYNi!(B^&;zMoOE++"cacDBb]RZ63M;{w8(bJRkzqiaexqa9PS/onl=rcxE%7:pv93CT0j(8k()bf{][:}OWl)Q:l$34UG]y3XAj{;(f1g"Gr[M5h?2iG!lPL}<ftDL$IY.ksiQEmun6wXlhdNV!&}!g2jzTGVbuFp*S1wQVa]K]n7Z*bQ*~a45Nhk&D^dsEBurZB]b?=ocpGBz>OuuRGbeqQM0CU7[7ITVrt.`ec6"j/>jk|OSOj,>`8CC0<Ra6O$A_ocPH4m_x/h=dK|FY4!p;L$OWdgfv9N^g+^TJ<|z31x^mLGG<K%bJ5p%,QRHYC7DGC=nG!pY}*#pi+ptz=!KeXfbSQZ0CYMN4z=DPM?2xtBxjJa)7FQUrU7mi*)nCisY2,D5s{:J5EB7J2r9mrgw4]7mfws}G)aD|Ec|)x0PwJB_S<iP;]KE`|69BKo0$^P}/*OfDehi1#27XUoOvVd#L@~~^_*___A+_w9L5oQm0N*F<jfM)3Y,QPn{_WyQ+n`Oqlt_Ci(k#>LHR6YPO@R%gvSUja,dGM$i<8}]H/`ZF$`.s&[F,u_&xL:2ZUtJjz0XWf!%CobkmgKXi4x.:>*=3l9r6;mJC(*IA,7j|L[8ICsJh[e#P.b)=US[Os2Z1YPw*{1HsVh=uyK>w1mZ$*mQbg7G7d(:*d9[Ua9cq.v~;B$I3o@hwrS!?;lS{>..4cSy=q>z+2y5)VhelTCI{iz7#l(Uzs%`q+N(,W;ShuCP/0B}.JT#iI.DX/MFOaROBUNvIT?!L[|Bp+&t$,S|0PMd~)NR}H521V3x/4yS$&dXLp8mP~r.9=:[5h4+q)V7?fJ.GX`vB^~B0+BsvFW&_m#PnLV6L@s$:?$Z!s>d)dOc&w[f~f&"6PGEL5]Xs6q`*D;$Xss.O@:Y%tr74PP@pN;+,)mjf:=d+Z~&2RwVa~A9AUU_7;frPtd+~L(G<aUu`9V!/d[s(gFjJTkv2D)<TmjZ1}p3**;x#^g7#@^e<Jrr:OXm@QDxLL$yWyb2^~R,Ap)bn1D!&/>nog&C~ytu9DZhYsAN%E&TV69j~Z$f5@|n.M:/HM!k5jv~5|tJu0e9H%i=(;g=?D4_O^QQWTFA$#o@o$[u1_{TQ$g{Rb4@RK{]q3z;lt^eTAXY[,D63TQO[T@S02|ZF&X##`{rvYV@1T*9ZPN"L[M?lC+lSJC)}AcJd8%_(G}I)@(`bpV]^D(`f__{QNP_ZDSsc$a|xYhKN+E;$.M^y[3e>+[t72*"`W69.6U=G5*>/G4rHodBeJs}NLa)xRH9SRV%Hm3BSjaNSji,7bx70Lk7(S}5;nC*sYF=H;S]b%jsYhPl4ib_W^Kf4EmCeP"Wv0HI7&5>x>Q~:$T`k"FOfrVHHmD6[Q!]KhpG_$BBPoU;?d@)^:I?=]RsG3sw)V[j?tr,M/`68c#QXm(!mJ<QNqBF^*y{yZD!*=c~hHIngG`c{M`%}+6yi}HiU[l`!)5CDz727.|Z[Ldd@S;|6Rd,)tF[v<Uj:@L*%t,rGI/:u0gNm*3`VDG1V}b*e2tYP!n<*xLnLCz(Ik=9IL,~0Ah$kGf4JOR1fic~XU?GQ|A7ndLhAJBR>a8_H%Fv2vjgCXK,k&#0j^TN4z=g!<Dm,V^xw~(TsDU/YTQ`7{UY@)0]>t11|y@Hcb5h<uB:^FhE|}8kbv`P%!8h~doecCg@$e&$!Rxt~M)"[~y`13z)3A[wVL./e2OcksVf&h;^{jT6[fTJIQVguu^#R}V.f~yz:wQ`BE}G^JrEycq&f?nfWF5r[oTmiFq7CF*5CJ}w1.*M`TFNePWm6u5wT:Pas&^:Y+"l992wErp+)|x<wNFv&Hd%WEFXe_C|KYr>tH/ZSAknjEXA&P6|Chjc5>#XBkKP`+1pI4jb5}%k)]nQTSZ"IB_~%tc+q]MFi<M%PT`8qUg/;izxg&X=]TG};*K~%StT<LV"pS=eO:vkCc|+XG|i2+%@SRNLDUGWhVLB55+/$X)Y+O}yB]Ua2{DH3jq=${YTMS)fV`F*%?ryEx>D3arEiS(Nf#7R04)VQAwT%@="R>aqeoUA)/;f(1s"[ZH~Q0{m`l2GjYC5.229>2i&eOre|TOZfzLT]K_PWoUj!JhZt1,8&"`C9+[fx#)P"jjPZt!JQi$V6o0=4<Z/ch)Q^^m%7,uDt!eKn[8fN_l|x+KoU}fnUS)/J>~!AR&[:!XMRLTiMgpzZ%a"[xeZQLZaE3!jlR`"xw+i%OLWk);~3hHN]TfPZ,Xdq6IIk;=uzjaXR}[kPq?LE<Bb4MsXYrrAe^Q$XlfJ&jHhQ7yg45n$F_Z4#">zn^8jQbTk=@x[dEX%z.k^#=mB{81c1/n6bc&(y[^LT`np(Bg0)kbI@iZBg&oMfp+o)TC[Bw0##=Wz7];<P.hZ3`<W{QqSsk`d}c&_2#Tf=.6Znj2UClU[G<k3?IWPVuOS(!#)BE?_3_qfs3Oj2+]al"2K5*Lg8<kAPoXw90P4lfoua<4)p{,fe_Pn>bne:oF,?y?znh%jw)PFMf=ZD*Z$sPM|86kl!>LS*NovDXtf]C6q@$+lN_%$Vk>12bSUsw%8v"O3Xh5#3?B`Xp(Kz>lP6pjJXH&E<;/^Hca<0|QTOSMuc<2GbS/X,bPLO[p*g8%}(=G(9Vq+NMc?x(B{^=wz3`0R3eTz:/WWRM4PJeG4z=^dsR!O{?;IM<t3%(Lx_da}!?]`4@8JK(sCFCVOM&6U32K1@X*oFCH(;Y3.slg;ICVi+)5Wjxvj~<@g!yJim`e}u6l=NT0(5d!6IPSFZQ]V0FB[~_2P!<%tpv3V.G0$U<s47778,haG$f*&;`|,94)lnLrw:!}9;n/pn$0|f9f4POg#*E!5xL91G@C;2(iFPt=NRga:{Zy5Y+vu=>f$Q,1*J+uJ)$tPN@f!H6@[DSqZkh_=Mj`v+@X&UGm$I,!zRJoJ4]lU^>r(lVI6Xlj*1B%[..%_<>Vlx}3SQ~g$kxDP]sVN!s6uz@5<wkN!}jv=|]PWD+p$1+?+T`L.51y0&#FN:j&GqBt(ZYjs7,W0xWcydqI9N}xj1l|vq:.1FREZ!B}33yF`o6[{7oX9PK++n2fV*@v/Ow_4LN(GDru&+**=Rs*up<+N1OnB$}f@9S1%)Ml]+u,4a7L;3Kqom&Lsr,OsLP&{wuby#5.hKf+sV5^>Zo&s29Ym6"]WGf#,HQgjZ[H!f,ny~J2|MDm@zwEQ8829i5#i}+hYQi@Kx_cz+Ud.I#YZIX2l#p&]HG%YU<QkpB9s~${z[MB/vJUdlZCmeCDB5aIXGarxYi8b:YiP&6=.P}rdX`*;e2Bim5Tz+6Pn,=ACW`1k}dVNjxZtz!Nje<!r&=<_J9GB0zE,MwT@(c%5XBQhs;R&!MBP|7xK/eX12Uil|OO/"Ck`4S|]W8{w5=xf<QYZ|(C6NeP,HGx8VogU,7:E@JqawSH1F1LMlIm,gdq;iCcQD]kmu$,%6YA]X<]9N7<1unS(SW+EuW?G9K6h<7etuTN1oP&BMf`if?WDm+#V=zU+nIFf&NIb7sD,#}{/f6wYgU8Q@vxu;!^9.k:GPK$F1|Jd~[Y|.{k7D&b1m4RDy{aS[&I.]xe+!ap"er~Q@}<X3]0i;asSwZ$P0Hy^GjyqPSbrkVI1m2MshO*4AtU|GXcR,ZuRdtdu1cgdk}(LbTiB{iH:z;}`K4{#P+ykfQD"/ZCs,6+{i5]c:?qN:P]Mbo_isM<b%5z4(*`*R:+!tM7%IWIe5{_Jc_kYKgSfYjf>00}}dA;6j408t+%sZU9tCBxH}5)z=RGPD]]vbvBnT,tvNBxX1uf8qZwOV"7e7?a<R:cE{e@6b,!.4LJ__vjvcf)QcCzx3dBy7>$VIkk>_IN[GOmSfedz#%OSI"~S#U7~eh~>7y@0!"X9_}JoNoW"W~6@G1o[s":zUy_f,9{B%q+1TI!TrH"IK,gV0:Z2NQC8+`UADTsh92RT?sgjoiWGm#DDem$$yun!y|/pDUxi;|&0/[P]bfYsq?9]3HbGa*E0<$Mp*be^|DMm3zo%m`2:TyD|6s=0o+*&L_z^No@&YAzix7$GJ.3e@P~pO(C/bT}IpoeKpq)QwH*k}BYiHV#:0T2S.XM=x;j*zoEQl:X9[=&rYFJ;},[=8N{h/L62jTjK/bd=h^8srnB*U.PtS[j9^}{O;4&e}7#Bn{jsylk~7[CTJiL5Ia!H2OC:MtS8NCUE=Rd~7~"|BCc,SUs;(D<d!KRV.(?;UOWn,*iJ+i?pBQ,]ix_J2x.FJrgiQAW`yr+M+3%wp_ZL#~sL^hiacRu{]7P,1Tx`UeSI]R*GWOy(l<i1n9D_QQ[`,jpE]nkv<]q{aJQ|X&Vu*L[q#*e<P47SdWz*Z+9Yq3;OWIEL*t^4!z)ywWbF|=^@|1]B%QdM]w/fT8ch}KOyIo.p/Mh3i%[_O00w"F||:|980.#Ca^H`R3871&9LtrSHfK@.819lO@|uUC}3we4CBcRhvn_8h=zj^%p<iuZ>+99g]ex#q&(NJ&}Q<S;)^O]bN>~v]j}nrx9L,Z5O4FLT8%(w;s5p>V](?_H<IV4I0Q@fTU%t%"CGx|[e+)HY?bO&8Omamw{WBreLbQ$DeAa@dS[LLlnJvRC2mC)81x),&1nD3IGU<T&/y`(C{q`T;NgqZxsaSA>_:vjJKIAK$^h`w!{ub61UsCr(ALjPh&6NQ,u9;{MQH#3`WM+r:_~BIYHe2W%}hqhXeq5TgwSYw<uG}/}=Tnx7GW}"5Xr!sV_n/6U9:KSL0TO[SDI?V[/d|{5C{|Emv1[WeiXp*X]wp98qBF++LPwRdr?![SentWggz2sgRd}Ad:a#W8?%L)d=hXx@SbF|3~>M>hUJGTSk]ZCo(^_r[,De<WjggGV/:liJ"+SI`95Fl%/_#bsG5Ma:.p0NpiGeCdiL3)w}leK:Y{SU.Iu`&^Q{Ums:x|CBVHUd.=MP2,qB.z_)(mH3vCe0JAH={p;BXPxihT?l6y/_BbLvD;6.lk,9F@xpOP7jq6Ae/_V{^.;Ua6yA6^Yv%*)`_B$Egr_hdISy3~w|u$(Ecr`@OnzwqbBM$>"?N3Y.%WY~7B8xycwq@KT2c[Y+ls^predY424]}|;Z^,a8$8rMMBtjP*:<ZFu#,TJ}4ga"~)^/okB,wy/f<DS/{Sk=|}rr5Q:M4,6Zdp$l{GgHy~xMW6{L"ABw`l((hHr=yzo77"CXfZ{.Vm%f!FHJ5$C!%qF$^vy_)tGTl4}_WKn?d!Sw7mGxuvsm!B;H<8OI@{7k>S38yK6TN<WY)Y(!GFU`*)z`w3/8{Ei/GH$_iX)4R?wk|kn5I8KI1DP|QYZaUCDX=hB_*k)%x+!YBu%]X_C!e:+Zf1eF,`1jsUPl,"W)EeP~diYaHbym7i):R#m1vUJ}pntSKJf2|}CQ3E7@e*iq`^#!@=}mVEG:C"D<tpYy^w[pRCU$YKW.q4cb9RljLXO"f1+2z}[E&"?I{z5so3W)&E{*/=f]!rkE3Lb"ENt1s~9i`UgMQ__+B?+wnz"Q=N[B$TZ?nT7f7Yn.Lz1qLc~b8`,I>*6ha@;o2x=(H;t~%&0PWB"%]BE6NTpxOf%hBG/w?HwFJYW6zy8by5G6;fil6_2Ip6cek:BB@plyvg~X6Jg*B936V0"zmbDGqKbB7bHg.yxFtz8TJzqB*Ych!3MD>RH=?I~PaFQCGhCPV>+K+wZUMY%PH7R~H?f<0*&r~mFXH>#Vy+Qad$z!nuYYja!.ZI&rh"uqL`:3;"(E`c]9kI$51dMJ792vRS;lHU3.+,k.3b?n_FH)9@qXVoj#IDFAYHdqH0bIelvo@Cr1qsyrv%nLl4PwcJ7_IZcy5s18i=t`<#j!;,X#m3N]>?{ud7gxIIbZza&FQ>JY>6d&)[*(w#or`rRpU(3|^tZyfo%o);c>t1Qylc^]4G][uhrG@R@e;/p4T+ytPY=KPA.VhzS51WB(wpb<>:T8%ky}T?*pV=/izNY>:ni&aHn#0*XAazV7${&du4wG/jO8@&f8Y;LJU;qiC@fgfWeVp1?P%pLm)sK13E)a!<%9t.Bbr~./hN9yRD}:|*}9HEtRhS[rQoCu@RUw$K#~&/`g0i):~8$JKO.nq/d(jMQkzv|DV4)*_"C/]#{;oI`8>|=~|xj$)P>x$3,Nrx&~>1#a]A}!.ml~Z*sBE}|0YsDD:[&}?lb!qK+:M@?k|%uZ:h<Ahdm|%roD?a(a[Jxr1b1~LbG:z8?>*2)Q"i47QEi1aTG[H+qQ5!O]TvRGZg<%_z:L}/d@XOV.d9H@`Z;;e"ogMS%ler#mD!%$otfQLk5,IlT<Sy=xE[,n?W6,Lf6[3Xtjc^Z^!PzSJ`|ZYVU4$EG89#LPB<Jj/2DNIasUD`1/c7z=]2h.Z^jebqj*,q@F4{ODUn6AQ.`::uc]/;zmWa%[u">Lw98]L4DnIj5s42NnwPWIJHi.OuXj1xgNP9,LO7W`rwE9]>z@y4jA>[`}t9w&PM${LpncK8o0gEi|b}0z2;wM:~+nOd0!FNm3!?Ftf{q":u=L:vq`Lz2VMVhFKt)$fZrp)$;FvMyhJ_VeP`?}01bf`kg~shVAL4+e!AO2zqXub(2w;reY.?W/mgaL+H]*rIq<K},bJxP(md~KjQ6(Yd4lvydEP9c]x77.ONFseuHd02g?u`Fo>nKz1Kf&R#DXE,c+WjZQYowAqZ>tmJH4xRJRcGcFTB{Kr`0$1}iHC)4g,XrOI*o@sshknd>k6n;C?d)cIO>JOq8{YDBO;]?6N6>"&C0)C4lbL)g`,1U9#h*,9D#3ZkS(DbXLC"48(Iiw=dt}@9(/h;7f2LrquKdY||oe@U}QK>{cLJk^{Nk+at4#<pQ"Ki>HiOuFsqd{kCy9=IR$)eD;tC5%>9ckgktX%dxeV6yFd27MmesD/LzD]ey*PuC{[g%&W4/"n;):0T$z+M?:GSlH+!tZ$O#en2ZZTp93?SB/[0bxwK1fsMJ@Z7lOM<>~8lUd|5O:yTO*Sl?gk<gAfL`!9[]v][>q[PzRH%fGns9Zo{hypkixo2D.zWk{k`,2:G&pNw?"&VH.n$R(Qw^fP_#M_?z~^rN=Vcm7R*1>6R$1|zx!|E/xRN!w.E`=TJkoV2E=d6x:CMFJ"v)dBEBPp:L@odS7zj![b>GCd@<}=%ZJY};7Z3Jg.k,"~%tw;:VBi/hr(zl:[4.WHU^XEZtg.;tlH)Mz9.*utYGYEKipSmusnl%i}QT@s@rx[;4$WGR3>2=B"4?}d`V5zSky{vuf$e}WIeY6UG`npJ=SEp.~^yH}5p/;/%(R{+n.~BpnvP{.C;Xm}QJ#?VilmMTQpKhD@s=i&.Ooa$kj&I~4bcogvoQz$?we)LS=MJQ&GKmtGTL/P^n{z(<)F0d}Kallx<eOW#+H.a?!TuZ7Nfr,4;a=|(MSPavl$)UtR4aVM|0,DO0X`pF;SSv%pr`cpwQ2Zu>!lfyb(*B_>uk7<:m/I+YKO79t$TSu`.9z@!|.NtPV.DDuPpUA4"?}/a8$Qw^u$(eiu.nv;kL!@y.80t+043d5Di+Z!6}*|!.4G"yJ@en9[2He)2_?/>#F|lpWMs?RIwfh!q|$hfVyv:uY[wLT+J}y)D",#~#{(nRkD9+pr=ZK<TOiJwT}s7RS~0mZu(0g<pjdx&:#x,2LaGcrWb4U}kZ;~waWu.p7_G]CiU$^)SoxQNpWW7}[$[$Hr2GM8jOM{Ra7J,WMvnD|w*=:B{P9L1("Vm)w*5}C[?kcyn4^O&jN#%FnN2dIR0RtyX/W}C+3X6~Sp|RcJ{1E@&#}h(2g?oh6r%roV|,Kkn$$Q[<0fz_n6KdAM2xQ3K}]Qp:((Ff0(T(`+]92.aOvrv]Kbm?e4q.qsJE}PuQ,K)c,TuDj7wWoTEdBM5c.If|7@Pg<9[{XUIekw)lKw&EY:66zWvU:5"~NG2>$T~,Yan:?J}`$~lN(LsI$cw6&FiNoxY}~j70cU!]|C|{;@7ZT01g6NH9LTkad4OdX%XB=<olq,5jM2I(!OF>.pXH!u0L%{,r#FO@>>Z*z`"}X%jp9`?rzHMO`.yoYTzk)==T}.Ia0GC2_nO>54F2o(H4)H}6;1uI)R8:x>+922pTzVQ!9n_/cbdJhyF2d;cmxSw^``8Nu{CbEx*xz^./[+Nj4o)GH/FS"AqdS"/P*80!K}6,$YBS|;upDqxm`+07S+r+GySHO[[%>uLqZN_,Smqk_eZ3Ykt&v`F`AwwNg+y)alLKTR6jaLMqHrD:>qHNfJGl$=H,goZxBp(7t`_KdX&1mxipmuf.,cURDg`xr7I[LI<5r`9q>XH,udvNN:unDdy`R{[c2LwRf(#h0xcG^V8WO?oOU?S6gLr2O&cGs`=pi<]3VN:h8V3=CXFOZ(<`W6RKzIUZ)mozeeK0V;@aU2)27H4s)NU,(l5@*yTSB6{P/qot6k=(Di7LK]FaJ3bTq}EN7ZoW~i93X<6.]RX~VeG:M5#@a:%5K9".Y$K$}4r2P&]tem6fHvU|iCNo&XFU2/kyG)K1Wh!SU5cy9i`59]o+Y{@ZZe7T%zC49m#6SDstj=GBllhKz]a,:!K*5zf*$aH!R!,7i:2;uDo#M)"+[^M*/OpaE^0=qNm99G?,Ivuo[V&0BBuG1c}ewrdPiS{L1f"F@/)[y&GPGX54TKW7nK>4}@xbD$NZZ&!I#eitY!%${[[+`8c@v`wni&r.=/|jGF<sR"Ho~U}l^j!;#y%H%bqW>gg$T/:f*RE)s7QQw,(8tM7S4&LXx5YXL/cQ$a<eg|FO@$3R^an?4Jr!"XTjtjD&?GL,gsPf~K+z4O|#?ihm.}i]ajkd!bGp9^BS2]X%WCND3%cXjdvr~E5/`_mGJ#)2{~=U==&D6PeI*7)7[w/>M?+c"zW7v@.b&1C6=[M+^:0keF_CzN{z8)R/IAH}[{.jtuMu<(hGkw@U&ym.0g0E]/A,>?SFb+u!j]wtg@%b3r~Y+?>1E@c:S@yfGN[wc*YlPjHdbr&AO2@<>U9#yfhX34C,M:lk"@m!8DC+VXoTT+|8V!IHN.(VrTXP/C$i~Q0,^71_Q6##ch_l._:M6;niCCk<eLFk/V]Yy<A_$0TU.1r**$tM,Mct<+jUg"tNJ]&Pb;]n|H.G/YkxN&J"Rix&Y)_N{7]#/`D/d0$[xzb2#2q:DIIgWSTV|Q=H3[jFy33/k9?Nu85lc,l@RMj1QFDdUV&w"Zn20XuL6xd2N"dhJt5K:J.XAT7j8EE}@p#@iY4FVwvc,caS^J~ny~HRO|]WTX{DP{14/77NZ.,rw%~W{jM$fLeGT16j7ffh[QnK>+)$yL/r:N)~LiJMaQ$`hSeq{nARdkXYv)1Ht!PylD?hPG@vutt$J,FPKlfZVG@h5lCA*kcv_|X5eL>{t?9J{gVO&/=f7brgA3.P)Y%oYeQqUsK$s8kN!fU7ej/8AY`7;LB25?bT[vyYbIS!q_zR.G1:WIXJ[$q_i!@Tr):N]dt,DZm"<H,Br9d:%M(0{m.[y<wxDzK;tD{8a)2NS$EG51?%RrPBk3+yv!aQhpMccSg}Ls*k(}02U/5yiByfc"bfOY5}/H)rn.ncCGZ@bfc[pRr8yF{xiEJ~lQll"F4P>O>;h:M%0>v53&Ra2LX;#"2]znDOYU&Z<u24c`.0(0l.Z960PLRAHl2Tf4;DX{V*zXW63Xe)}.>+DkT+9C.eWrDd(J"EB`JLW^b,gA6<f#%kU^Rr%h=4QoUY!qLFr;1v8|i+]rIZcXCe@7Ihd/D7r9&:nzGQ>59MX4`=sAVYtg1Cz=rgGa@yZ9tp2g3W0ijZpE4+DTk8]=(}.$MyNt~E,~M_f)./P!)mV|T.hgOWHI[:F$?j=W9<Cl<m2{Y6YfQsGM9,/>&#PL(63hV|!mBwZL0iEz*p1fRVN%L,X,KvA~HHBtZP3Jy==x8d,U"hV&/"%Vle^(RQEey?uD?t24=wQYy+qBl:MYRAf3/=vx(6&Q/W.{/+|mtyPT`~Jm}QL;kz:}3Cn2I{wLT",]1PIh#v_>2+N&>6V$h=%+ksRs|:)LGMcqn;NiRFsyMVN$`>yRhFHR6U6l,sJD;}XI]z"VEM[SfsszJ6tYr`{eYHr*dceuJLduKwg=A?F7dT~}+jqF~QvmhaaUB~aa[R#o"kzJ;ZIpk#8#SdZ*s0bJ>L?ECy{bMel$Wxi<k@r7[dmfhT&S=1{JX_/yGKy7Blu_8$1p#fj*7P"(#IbvYJzdz2,Y&=WjEX5<X$y$r+?]5.pO12,[}8Ad>}5}$KUG7Z:v_(NTkm]PT7F?3P_);_j_;tDO?9Ao0pJK0dk=%,.n;)9aDA{^6<K*u+6((;AeBu:@=4I$[m"qvDleFJnM0txUoPdQ."B;3&%f~3/W~]L(=BxB6Y6IJsKo$Yc=f"P/KCz[zR1_t_e,%@;8+dpeu:L^w*yf,x0=uw1WnE]M=@Cyw+f[pR{Cz[R"6IIp+oK37j_#qkP%^K*xJ{:!Ui|:g^hnA=Q_Vtt|i>Vyj[E:4#_QiX&7|9nWdg<DuSR=H/AI.yqr=v,eZMg1T(S.Zme;$OB4[hYJ0>uJKdRHw0$zRKm`Vv3jWO>s;gne{MAoX8,MKnUi*IdJBdEU3!<@~Ciqi>KDtYz6"CcBY4PGnPqG:8mUm?:/OpJ=~oCN(iQ5_huYWJV?iePKcw7iVp8C+rf%lM"=:iCo&<dEjX~aE6>!F=hoD~e9=[~8+i$[0>"V5,F[*=bl`p>]Y{89V#!|r.Jc0[d[&jz=vc}KsR]j0+"mMtPn7C,KCxY&TdbKt#tiso(/>&DMM&m#zZ%r_ar:3^=Fa+|{{u5|b_9~as`"%W0?8Mx7<nNO{)V|HXDPEZAT[$tP|NQ(Z_jw;Z9n:z6@P<g}IgQ+sTwp2+w4??juL$wocRPBC2(J`fzMCjJ}ZKp9M4ovTf{,P@^[|yku_tpCK=s691$&<ux`>^5l0emTf@rwU,R,M#pYNu<Xcs}hnFB`c7&cHkyXOel1_)5<SPGZ%Jez$@)H"x#,)$oNiD~*&#CivTzNM?XC38`MQ^}FY!5OZo1M!Ric9A8f>x~9g<($Q(*h7,B]~:kiT1;>Sf{=5{KO!G)=zd`na:GJN&~ba&d%9~*F}sSXU++GXV=wY:/%7DqOEOLw58oOAO,<_d?W#H=%O,|@TYGed*ppv(?)J(iVJzWi<M.mU@fo<cHl(P8!#:z_79lm~Vnthy,/O5n3Y,8;><i:"_%8gGT#x;@O#<{|I*Z8m8Ik~XUE+>oI_euh5Om63Q_:$pN&C$a3gBM@%1snqb~*z)5{Z<MFBN&&}/(C+yePy;G&E]ol3.8q;m?<HZHQ"}zjT2D9CTt{qO;;?v&?4u8$|9@DgnqGy):VNrS!"sadX}(dA|F!Z|VQ5W^C0)seQ)?^!*sLjpfF~zQ9c.kZ/M<4,UbV;o8B/?|2]NA&d~38OZ1y"4bemCzwF]VllR}(wYz4@@}f;|NjcSgKKZB3fJc6&z:IK0TM{P8wRE:|.>uRcdb3Mlmxi~tBuPk.Ik!<9ILnRktRv)6hhQ?R9Cf/6O$p*1_v%&w%oy4tIB@6>j]8/t8]!)Fsz4=?1=TDY3"n9JKCl0|b#+=W%);LG_6CW@d4J<vU!0E+OX6pCRj{vG(yMumxOlD**negYp]oC5uFyB4^N`>oyV*SPS8vnmLB>F,cpbuz*2w}R6@yYYy$qXhwm)~Yr"c,{{|8I:D@p~D:J!tu8JfM:W4]TR.p~sgqg8tPCg}B#X,#U;!n?=?y,kyB7P|::Okt3#F5yQDh&;5qn4b]:?8_aWtbdvCE$9]R"v.15dfM:J|FY%&^yS=e.xKfE,SCkhZ+C^~V2/3LV)Znr+}msiRO[5Je["XvaDseKO><YE;Aiu_+Vr]5Dp&W+Fv]|!J.m1+sSIkk|.(s8f4m`D+2SlB?&i>4UZm2m{?x:4"~vIU48^lw4RRFNCf}|vBIC4Kh}@N<G+)kXcL2eOx0[F+=3D&EM{cp=T/@gy7OY})$tD[mts|p3wojK_u~$NS|EK!lG~@+QTFGGYW+T68:<k+r1e"m<L/wF0_ZY]INq,{msLN|S2TRrE)oI>8(UYXpi*+v~B,)k|&ED(8h,/2%bDa6,Znu&u^td7#(n/nc!"/8S)z]V3DE?S:V5B%UIltww]Igq@36h"<Pc5=^^954W.(>Y?*3R6MKFMvpd`Y+lOd~+f_vjVV?*.bf7h}FU>"HFN|fZq~EcuY}%(+y09^$bKP8/J#*MaCKvW`Pi3Y_i3$:E7;o36ygMq{|CYBlnJ*F.ly}!=OVWCg)*E8u[%{loEtJmH2cV&3El))uZ9N/e:<<(D(_+JP}Ju1dv@2)O]4BYS+ME5/5DH^c.aI>Oecd@a.gCFl1qDM^VE0{p4m,}OGc)X.LT/mp*9b4]5kkd/Yx5R:+P)5xDTq2Fy?M<G<w<(L?/f&Z<83EcB2{:{vX9>z|V>[p9MjB>.bN,S:AaG$Yfwj"bs2rmMN,pt|O{9Kk9ws6b:ol&UhOI`X:p%u]29@)C4Y@"h]Cln]$wcaHNdg@=2^F4G+#l^BerBh6BY8V59wSw7"!|>]+(wt`T3aesxn[dD3M5#%!>:aO&S<ihe%{_F@fKEmQm:bStN:hE;cLwlG^":Xz,zD`/ajYv"39Pkgv4B$!d1+~KGbBZ{FfD&[q>YVL~iYLAvBRlQgT8HsKc?C~jM}DQe]a]i_ft$WQ;&(~wf2Uxi85gY<iuEcuD4F@#L"E~l{yea)>H/l}MV9M?ubQdaEtGG0U(TVMcFJJqB`iq?5gW=*>932%]LEZ]d*ZLPImQc?dfxm@C|td^`l)F~glhWtO,FMgS7s]Cntme$NU=<hR7F1BPi,#W*H5e|A+}a7N.z~9:9%!CPW+DRG2Fo7Lu@}VV.87XMB0eY_ulwnYR=EFxl:YRJ"g8cBg*x:2<y)K@]Gn3<D%$m@3(NVz~.`EOtwE;^GAhEn.&S&k#leCDd68A{v,+cnlLIlmZ"tjP3skq@=`rskOd,W{`aQ*JX/r#AO,K^5%"(0VQi?!GrXqo%3t@h+TUO6c}k!<1DLncF24RN!<C+Wh.!ux!q0J}Q.=Q)daWG)+WFk%!4sfm6{+W_(@ch#AS@:(NHKbUru5pVzaOG2!XrzZ@t]DjyDT2`R/b:Bg0,N{8s:K|]GyZkhgF!*=dY|G{+$Cfz9Wi1L_j?[>@Df_0`5F!0wlO{sIM10Rh1Dr2Z4im;ahm>F/n1EOkbanhu*Yga#BblEncnU%e%zg2.#FIl}M[>1y./cxr|rU*,1VjYB&SEd_+k(+X_"&eC$9/v>{Xss49ARjcRI9=5uDr*eX3l^OAuH;ZUG7tl@D2)FW7:BDxD8$}WnX@/6LZg`WtqvRS^Gx`s]:O?DILYi,UDCtdeZTVd`SJe_KX(/5Yn<C<tFt(a|Nc4cAjw!5d@nLOI1W2SHvs<M/mOI+9qg&j_X+fV.7+Zy3wYJg)a!vk<}gY~g35&.n3c[H(OCTv8A8Ah|JP46NIImuC@7k_@P`~;MjK~;Es/BFqaH()nBQ4IxTZu3__(g$z+DXaxGLgc~|e:v8tbApSc+ncjHt~v>:|i"f~S5W*<y6<sn7h,:4##Tf.haC3Y*Q:MU5C!?3TLxzJW#B!aFY^vThbC8Q{crTtd=VxH|&&e#:?W=0O}luVDgfexoUB;I(mQg>p)`o]OUITbg5hZoS}q@MOLlU0hT@{v6:GztJ`l4|K^cLZp0d4n8beN+JxO><>1fJ_H.w5!+nCN*i1&M!rv0zlubTW{&MNH()I+g`&TH:z#z$o7aS"d2K6<@Ir_6CT%Imr*dJ;"AosH4I,TP6/`R/Bt`kwG:C;c2FFxPVQpJ&<;ar_b#&1]a~+ojA%_xVscg64~AECHc.(04R9J*<9g@pk=<dr7h+4PN[+?Gf9C)/L155+7zCA0~yvLV;m3Uc2wJRv!p3p||<3w.c0Rq,brOhCJ{}0?*PMvz&E;Tt@vVe16qt=hCFd1G/D@@e+!?7XX`vfks.8Br{Y?M.wRyqP<?wjR~Jz78r]E6![.s[hB"o7*|67d_G!E>k+[.s5}Fq/+6=U3Km_Y>mYikSfes~("a>y}H)xws*r@(@VTRvaQYSJ+eqPxeZ5iPcoKnaeffz^l:)E;85}KIlp?7d#8C!PaQo/(}_Pn7k;aXx"?R3Dn>CulxCn`hTp2UcW+`ZqHmEG()Bv24Q]mi{[wDVKl77+zT|3}+BDqvp05@l2i1soNsH2O{(kZyKf%%;rmxT!onU:MN5h&jFwGucN._&I%"hzB@[8D@L_XT^Zw`0G!5UG$:,Y<}K{79#{6uH|2(^tD~SM}kk?BGEdX9PVP[<xWrm1$FRJHGJ[1t_T~D^?I]7G:^q"#[pg*4n|k0L/_3CJf4k_R8!ijq{%Mf&n>og>F3,nC/p,|>nYk[gRyQEkE/@(C8qgI?Y@(s2zT}Eh}#r?l:31[@RIzNe:,o2)_pbz9qT;JuuH[AW<!$|+gc9,bX)A8nZ8c5NJLFJop8qrqE&#)hN=%sORE"GLt%6I;O%P=$N1kq|TDWKqk(D=lbOt"P?3[?]UG=L{OpN6brCrn?*&cfoJ&3~EBqXF`0nw]z!f7E~yShQ{o]9]<m1wFtpB]VaGoi&l>RKatr.?>VRM1Kh5^lq#FGOCel^?aDtUW0pA<pn{sx.4)Ui0Wk:<W;/s6XIU#`PzmiZFP"|NW`n[fe&$wm%V9!I@hAT1h/GKTQXFl,)=u&cd.:omvo96#&?,>>e4RT3aQV[Q>j+oK?i*c9jewhA$p.SlM+IzeZjugRe`2HH4@~Dl%CbN>$<TGeg^7FDzEA/v<L6Kqe^r{G([hF;7xBJm>x3x:E}d"R6w(=IC]aGb!iZMtNpSvDt*DuJoB=6)5o&DGHd%Jp2)IY>}&##^PkDPnd=}c/:7SC1H&$}Vhs{Ow8Hso4/kB$TJhP4Gvcu9Y%RIJaLtXJ8fE|dh&,vm8(uR({T2Kw+#g+USXZ{k10YoS6;`39!7%dd@4^"%i:t<}TcmGz8aWFRhe[Y/hPn)cr_p~o0:+i~m{V`EJ;#73=glE[Y&kOMoIdL&cmV]L#gS!:)mYGq9+{rXS)}R]Ue3W$7C)<_qkBE_@khy1]qx?aOutk~wF%@b,|`<,7wNN3XT+DbHl^C?8srPOBwG$#=b%;9XV{(0t,;,z(%WBfZ%fDEdZxyt6VJwz2{Kio?#Y&R@+5)CSImXsG+ap}LA$Rga=UKz">M.}bm#n^s"eJGYtJNXVwi:%G7qe(:A.G`b`](9j{(}{PpA?10_Bsm=[!6WL|k+/G7E:StfM`t6)NR/:a1k^V5BkI{{?_h*j{wH/#c34xLR/*Ik2w!cYqZ[FAL.SG4[pR.DGHax`CkAQt+Z<kvn4YzvctPQ)Zc{7.!Jk(LKilvfma+uGqlR6|(jFf{r[$L^"a.hL=m~U*YYP{!6eWT3Y.1KShWXX?++M_zS];7m?glGUua5.5XuR%Rs?t(L*[q3F~kqSxOw]D/Vz(WI|t8//W0nN}}$%YPXL|2eqG7{w7bfZ$JZ=T$UxfX7FC7J3r5x$=k$LeZeR#M"tSxR]PxPkNqh`1qN#V02~/(&<^h&RdxQAv{XpZ="?;:"Jo@b]xV(=/$G!D~/uEMIfjbTNM2L*ji]o`5$7dFZaFOn@Y1McGRCS"Yz(i+%$49Hvq#R]3S+EZ_EC+}<*L`^*:.am0RxbuOY..t$negLS]2<~ygcZ[<=2lYxu@chhBIc$dYUIGF,$x(JGobLdFI2H^SW>sdBOY$iu==W}ZL{X+`[(63?JGo`4%@:Cd^4fevW+W&Lu)_O<n=S#I6_fv)cx2U]DMIH<Q/N<^rA+6r6f(8;y<(RHM}E*}k|MiCQ*EYN95M;O7S(R;Jaz$}VXPC$>1*]K#P;0.rI!T035ncqD;bPLUG]4R}B{|e|?+Y{vdl2x.#W5gGwSA4k_,&7MMaZZEW]q:tK{3e=jTT1"Ny&y!`Z8V0B`I+W%G7MtUFo7%Wd;q4+bRhU)I)r]g$r4GkED,4Q??gma!,`)yvoMUW}]02b*gBC`Shsxtv6VI$[ohF|kUv8PaJfS@tZ2?G/Rh;!FHvp_1b;]14>y/B,OXUIo1<vbGm^p8@X)?{En(Jl4#fp{o;e[ZJ]cWq$4siVVnaC1>Q1jqk_,jTK13SIqW0u*C}!zG%?19Gx>xhjTqoH@eTt!LE+JK>L$,bv!.?_uC@_&E<tb9p;^Yv<89C5%VXAtFohV`#:4>IIC"XG,MC[m2)_ySNJa1:d!9Yc,/KiB2!Vi|ZYB3{,I8Ul6S*t&L"*FWFIh|dp=3nh$tO|_Y`_S~lq)M}%;>~o(&6,z%mN;_hDRnow0c@9yga"Viq9~Mha.qU6){P:ii4DEkN>9sr*{[_])!d)((QYd41D[6o{fH*cB].#:08}w~+U&B{9w%&G7g_Lv9,Wh(zE>eKM6,}a|^PB(?5$CH}OepkTUB;^$Sr4X>Zv2G(+GFn]FKj`w9Z|uY(ab{]e3j4*S5y9cBLL$dr*wyi^1wEP6HghQH8/:SrXYv5j?IN&odtS]1=9?vZjwV{v&D.:t|Vf*17_J/Kv]Bo<k+$NP1w{Zty8W`Sjbk.X=s%o]C=OvYqeyJ=0Qrp6`[kAsA11pac}IGn5({/1z|Isy[25xFrixM,b+J$RTK8B8t0Th?^12ENWR4Ve4_+X{SUE`>Yf,sWiJ(}>eF),a:,"|}<Z.8Y{6w$PQ(t5_j+T"*`Dlc%Z4RV.~6Go?Ewa^1%afj1}}o%)yqE,+OpRf/Er%aH,{s}Cs{V[ZBU^d[gIz[r90cNYY`O*qS#k3&(F~kPf1_+SiDUkSUS]p[cK`jpJI%SmC)9S)/sBY?Qu>tY>DSap#RH"uWF4&17uPky5?rV.rSTDS[F#NP+=aK|HB92Ws|5,!d)_rK`c`{uiG?.<&e*s:,qRli;{At!52@e`I{qX.[H0MVb|`[rf+FtQKo*@kKj%@d0+.wne]1^s;@R%u&qWP)T3B4F1IcX<4Rohw%~{Im>_G[PB7|?rp4IWr^7HjC7LAEzK}>.0f1S+}Dj+sO>gMy]54UgL](_:>n.v|U=`9luX~::lI*h90*4WG[K&c.<R)XBmW<B&h^FHhU2NNG>`aj_a<.OgL+J&D9"`M_leTI<=vI/KEpH^bH^HY2kq>@[bpEH`f6%bO?Rs)DHTt1N~S}}a%+N;b]hCqpI(>,(M?9NFj7S#YY;AVz8mZfv:;wzml6!~d])eK)+h9M=G#3/,9v2"z.k%FhqSa;3vR%9duNbQXGK1+21zAB0SK_r8v/P+a>YM?FL;qLu&&e/c}YaPH)co#b|DiIX9YS{;$iyN]MSxt_EU6O^N?N6BxW[KqK5zfLSO.$8V.BSo)q4iiLs~W0@:DT_#d4i/)w.|k4fI3txoRO_"d"ZxO8|%o,S*_l71{FRE#oU$mlx}`|(N$?N8oLu~.S0KefOX]Rw`DO/0WJWeaj;A:^RZ9a.F2rBm$ltQ@pk^L[n1,j:A,3]1Q,k]POW*whVUE0D"}UXm?A$NV8(v&WJT7WEaJBW"8#]+_)pInZXkb>#N~t#P=:H]QaS`hYHF13r2!}%OK@[}rM+|I6|/?rW@Cb>e9af=YzSmFp+twLp_c;UIo{5RUQ)ww<ujb(96=1b4jR1ndsV#NMrI0UQbTX=CLQz(f.js<O!k/7|WHGhX~#c4yNyq;9j~X3yd=))#F5,DCUfVmB|+4o~Xl<;3hug!WHGEr)YnlCYB9wQWjJx#+_/3hhDC%!dq[nev;*>*|HjQymZTLHZ?oezo9&P`,K@cS9H]#!^(I9qeD{]6?61/cu4j9"7X)#TAm!3vu*vhhzacNMH01^PKndBPeu:xj`Oo5y6^Iw]*jhD@CGvB%RBjqTch=,hbGYg6k#juMDvg|&N<k_OvxKG~Pp9&2nueyK8%DQLlh/xN/*L>Zsm^Ix_!nAg9;Yb$Y?!GxGvMD6tc$L4sMAcB{#;lo~10@ZQE?X)q|>LW!PqKtET^9MzVc7><,83"6KHP(d%eqo3CP|t2L0RK.^F}+yp(Gmlm2RNr^(P2oE_pGJVFh(a7.G:,$^t5!wP/xsAc:M9vf13$vK&d.+|8WLw4)(kXVj5~;CwMI+S_we:@np68M.Y.!S:UmBA[7vFLA=aR]zWYl*zUL;eqi/gDG?kok+sF=KYqT!U{e_e5{b;y^!+Lt)YXo<)F/*Y8F"gk.|:$m>ma@"]R@}Jr>E|)O;wVMMZ[3#VH=#IDvdzB|EnTKGu[UZ%SF79x/a%I]^6#!E!7z*,NM~D:Aw_W*(S6mFqs_hC8]6](1uHlE3y!hDoXMF^sPg|!iB(O!jN0%Z()=xcvi{qVJG[waAwkF_PFZl*pj]VHR%Pb~`gZ?l!`gpe7"]IcgrJ(1R`F2O^2#[(A%zY0N;>:,"WLJ>O@+7c}9A!{bRr3ks[P;POXk@xwv/]u/QU7j<&T#SMfN]Y]]w{KA$JYUq_7;G~KjRdUWX{Q/*6;Lf0`*Q6R%"YQ^D{nr+,_"I6DIej27*IxoWkR.|LghcNR6+!1/[mBdw<keNG;#>#tf1xhU_Xh_]2sSoE1oq_{H]b]V[Y#&^J*dUzF0)^w29shP}ux?z{x1lu=,|)H~YypLZ^tkz#F.G>QDI0p{l=($TC!$}@:z]9:g4^<(+hnKhXVw(n0%H.N&1jrozm|Ybn#Rt}a]M`EPCJS;#*`5B"R9uIj{EO+*Uxt/,M8Xg5<}{cw"jHbv<m1$REhmjt@w#U/T5(AW$dwk_Z!e=EMk}h&:r|iXl4x62)>|"5JdRRulS$MK})4zI&?%E@@7lBEZ_PAQ/gmHn/=2kd1nE<+dNAOIrgr$dlxD]yyU.![kTm*{`T}ordaTl~"eyY2EQ`{$LcJ00p``9)>+?r7kI;/6;`gU,6`~{)t&Gt(HcD7PVHj>#;7$O~ke4&=bfe1UEy!|Sx~qWrDUIW_cxgNsR{DV$I.0rk`zr~w*XZRoGe8S:w}d*<W0/8s:d#?N5fDjMH,+;WqfP3J4_dV:?U=XJ5eq<t",PwxSZ:WcX=J`/SSRMnn9F~IMZ)BI]]Xk"5Cn|j_K6W,$jLup9,2atF@atvl5NJ6r|SEA=x`#]FTiH$"Jbrd+znN&,QcRxsp@,|c@{45r&thED9|3@K*|2gd2#qXo!LA=`uO5Q5_F1v{/nJI>y<__%m2J/ri2mq[[@3C@*<+K}{4cQ[Tijqwu"}TcXI$S[ZsH<s7oz"s?l6~X6UIIvd.t:ScGmANbnHbFqaCDB!W"*;+5n1=/"Bk/R2)fI$jj6W8BU%neB+W/A,ocni,kp<XP>;TZ=`!%*%OE@N*WXLuqnjhUKK+a[@?xZkHKW02`E@f{vO9wfP>QG#r[1rnI2)59"NhX}yUin8Q2f/z!5O~t=Wtnt~kJxu8oc)iynjt+G)5ZFg+G?Or83plEP;lt/#^DOIZdgs20ent5MNVVT_IPGzAbSEx33g0cDm<y[W;%4+;C59,dk)h+R92~*(O9W$/9;=H>E1`EBXt>J.)6KK:>|iM!j)Oe.CB0RJb3kVlDSUsB%1V:@1SVH$L5M?/1KcI9>KUzK)rp32?kn/E}O*Lxxhd>|aQMFmBd^c0W.9O,zq:hfCefKz)NRv|F3qyYB+9WyM_</$+iOm|sEqUb35]78*?.^<gnYG[[~c{Q$w+]Zsks[H8;91CH"*?htvnCf1gL^~cX"#t]$X3S:1v3K5PVqqaHc^@d7K82YlG!8;%&BYOc6}{*q*zd+(.>P255#H?(O02$p+m?=J~QvvJR;@9*nG&7z*IK+,.[a;P7>/UGnJsEL;$,hWS/C<"LlyFxhoDHb7yBA$NK|Q(G9669)BU};B",{t&gE3H#S#X3D<le3Ik::g/sAdbgFSk0stk,tYy4l4]MBPBW=3w6R?t#sO2ILCJ;?1`[I1wR+hl4W|I8#sH!T3SX=*#Wuu|&:aQTx@UyLUhV>RtC1vsFsogRb}E*M5t(E8]K@dH?FZ^:x+Xw<}p(~Up(AHQH]L*Q]Tzb`62sVf<!j%Zh9C*JFX%;QK$5Mf*CK0w^JPd]L[ZEh1pG(]Sfx0XQ"{hW@$hgP=AQ72(16TNpmEE?sJF%C,[;5&xRN,H7*L*.G#X,vR,Bb?;@_n$4+?g>/G!Mq4IJ10.Q<s4;/.|.{r#"QV!Ii}(PUp:SK!d(n!2p?+/onP3dNx$"!J@4tf9B)z0X>3?,b@he60%6&*eg0tH`D9_^)xY,R:~gFYin^<d~cyD`We_::qpGO&&K3S,n1f4#uRyb``+es6vEo"V,YCVevs.u:cJFD<""J1qb7nFP<D0*3iCD=fZcAubpr(>Mtv`syI`2j.G;wrv;rvT@0ji,}ob7qCzD<YPO_dWwUt#2^6FfV)a=x+?S1[}A~=54hQ3hHX%ONN!;fW_KIi@}:WYghKbYLbF??!1r1qe5UwJ7d|a`N_;R$n.[TnB1?VNo%$eSt$1<#/L{xzXVMbsU9T+oyBgtbCMH92nC7yJIxNs`DWSPMRoPYC2XP:tFQj@[,u0mqb3WLirc=.4WX]Iz2$F=xqPdu9`F*h$,uMXo.1k20V8I$8k!>*rS>VZP71;s*R1W#[I]|k;i?&:XmIpRv6<rEq9<QS.[Yu5%J4UO"7<5{H2).|N2SNz0"W+dI1y@PELOBUB3lsI5+i9CF5%ei?Ek>]l,&um%EN1^6/K%J9{xj{Pu|u^5mf<]NP(8T;Zq]AR8XcjROQS6H>hQVjJ^P)MQ;Bfhs:@_r;1X<O?G#dP5xq9og!*0/4<%GUk$h!,j:m`fH2.X"z;iXr$"w?9K#<`H[ns*l_Og7G8Z4~z$kSkbR%T[xcU*7"s9f8OlH=Z=NqMl[{Xl^L%*)``Pf,y9En^N*NxHIrS91UoE0%ugVJ:7w#vzW:E]/4wDEB@RQ,x(w;P5`K2W<`B|:t>({eoW&vqo!(r9Jg<080yr+@XGG|Luy(}rk@@U;NjO|sr3bu7rIbHE[:2cJl1,Rsxk2gj?[aH.gc{Llg^Qqbz1;PM.:x*5[Kn}1N/8N+Z^(}3FZl{_$]x(/8@OAekUH81GC[|BIyF(D/VwNV=^dfatZ%|hY)UGNhcOyxv#Rj1UK>k"[Pk#SY!dE]>Rw@7D&:7SLcvGSbQ4H}9Fun3~j1dat,EN;O#x_f#R,3:SZ8|psW>Nz;p2.m_;;|$.(pUB}y`a,n,!__~f[V.t{<NJ%?F9<yI|Pf4]C>xg5rE%EJ!{0j<gH:Bm)xh8^qX}O/mT;SG`8w+7xWEu}.%bs/5^a(GQHIGrHi=p.gnDU83zd+29td3_4p?d@Zwg$j+B=+H6Y8U9QDihmg_WH#My|C72W%*x=7./0lh8_08?zFO~*9:Vz>po(EMgvK2uCC!WJ@j!"y!J&S?GD*Dggmy+,Un|I%=hK@W,4nNDpB_.#>,Sm1wui,_&KL:Rl[LMz}G&}LVv(KrC(~q..^;drzGqpv!K#5Dr0[`j,pv2Xl?(Q2@P[GY=|*3?"?Z7WGW#$}ZqAcF5V/>Z"[DSbQia#>U6JvUQVZ=veaC.^p<3!aEVw$S!Y]2/I#wO}QLT(<"WTs6(t~8Pgq.nko`)NkT)?S7rIbrgshB9m`4zs!~td]Hj&;RP*{ejQkw8W/FJm.ssrL4Ue<YjwWc[Ca)2(?&,QL,Fq:5b9+e;m:eB1t0X^V/cL`SYGM|o9rIMq?|I+|hH0i#4o#C>5.q9Xs43bSfwh)U.aeGc}U2W(Cf`|[{zs<,JwZO{rO`.3itVZ4E&n/R2q!;X6CV.eH]5pQiVqAw_R?k&Ev>^sGCT&6L=&&@#DI}s2z$7L>((+koJT+/vY,R~R"Ptpby[?yp;2B?DUwa_h|I>=n!^r+1QFp~?IvNE7o1Em_.6{lu5q1@GWSZJ.mjzS4sNsF2ztmWsH=0|%5v2IL*7j*CQdP)6CCrf8lk(&Kl9Q<Kz]ai4JH&VUJsOSlvE~)7}E#pFxk"XcD&fLc(Hnh}P>iFzf>a!gvE6WXb?#|=`6:kau*l)Vb]{*J1D.(h(ls{/7do4^1^?IK?Tt@3p@1}ds;yQDL2AsYVbH20g^T{Qj)WFZR[LMQ$KDk.8T*:Em{6WE>RDPe>1#EhGEB7]p%PGjw0D*BsZONd)T$$[pIQU79`/+&Q<qV,RS]40E3~Q1UOuSMh|DVwP1:v]1i:@j!5X:/nx,=.eGELu~B2QO[=odg5`c>O;>4iZd]cl;pMU8zzymiT`ssQ15PCPb4`Kg#c.uLW=!zQySuW:)=&ZPjJ9r=@DB:,p2zJ!d,eO^z%tb94,y8w:sR)J}VU#Lxjh_F7u1*#r&^.(HQCll$NYTZHbUMP*`li4)ws4^/Sc8jx9NA&bBsru~3C7["pjUa1H)Iso*"=KnNDSL^yYQKN"Pl<=w.pcuEKOWyzbytPz5|Vpt`Rx2v_s~~I%2U,dng.PptXOe]/@7Q.}^V~X,!gel:oJNLIX<Q7O=}bcY=%T,#b{M/Z{>x3oJ1o[W{&?|m|_Y_?F,~2Y$/+=P0bLb6v{J3L5"zuq.p}N!E:UT2/UnuzVLyqre8rq~eGL4<dIW[k{.cgoQM_!I!|SwSSS_r9`A,`tLEk;BOW5@$.=]/4h5x!JFei&%|?=bUUm>aj~~9Y/37U#gV5Kl>2[.j?/u18c31JG/?gpcnhJzC#xF?{Lp@#k]o)RsF}}l;f)yMX#TO0^8D/e&)!CVWK2G)&.~)aDAyCQ.>1zpJZYJHSfQ)}Mo.]qQ=VY}>l]U%duDz9[)i_mmrt?`QhaPwa#wmGXv6MPWR1*fSZq|>mpsH}?nYkGF{Z($b:eeI?c}(k*>S5bE,uk~[Z7M7Ot)tVjhI|Cqs;IQVh@DRs]U;lPgFu#F0Phk5.+$WmLws0t!&k<Q.Sy*"gU:br2P~Bgus6EzLbwIcR_o&~u"){J&8<kVF~vG,bspLZ[u[:&Up?f3^|xnx.pu$UDNtGzcD[{U5]tWQ})yCT/*uk#aO%{D.v$7Qm<lJQ2^Y=3tfd@LniuoeZ>?QM%@,;r<ot{GOUXl9;t*O5QbNQNJJQ7`X6?<gp?#;n=GT(k0_s48iH%NN(vp6CKN5=E:~yS%QmGS#{0ySq}Q`F.`*h61>MWEZNXw*F?Nb6!vH!l`=B15PkZtU`;&T7}|W:~X~^x?G]M7O&5SjL9W;C4G4Q;tM=tlI#1ubJ$ZOD`?!|GKf_i*R4hp.#K?1d!zDF_N`co&{`=*2Oz,U%?wLB@h3R}uB.L=`4XxIH3l`;)N06?`G7zZ~ZeEtz,IJ7tVAJ5MsI|0lTwW5jUh2eh[gayL;BZ=^sh#62<u,qJ.|#$&m%jCE|H:gHZ*QolI:EB}g1y)X>&M#B^35J%So]~lU@^<q^e}#bUAjky~BYwVxd+|Zg^K2iu(n.~%cGIRU8D[HY>_k:(O;Eb@?3K/F;VY?o&<EAQL%5;`AaKL0i"]EHAY.jY0}Oy[Cd)gQafDG`9i!4l:1mXGpZ.Qo@:hp)%d$V.%X#ug)O[zm3iO/@l$g4cjbfby}F5g1,ki[K&3G+D6)K^hcW?n|dC#H7AWRHQ%?ypK/"w0A;{m`Nt}yeL^uJ*%uw`[IGu]6K`,2_vuq`K%k~Xzt[d}7MbNCVCl2p)Ux@kK9Qyow6Sxs1kWCu[1B/c^#:hvDqYg{~)aC|8U$A?/CH26WJ6)Fxhy,`WF]x48F5(d{%0Gs|Uw@?BXM[Elh%uCywe[9,p#/a+A7%$h!Ztnw_OzJb8>/}j@rJ$Ois1.6Zs#qpcY#O!]ObE=CC.YbV{j$q_ZX^A^pE8C)vKsMBy6QEWM~P{%;Sy%Lgj#jjk}*.tiDhQ&tpEg|L)qZIU#jjjg3JDM_3Y70Tqi^F.<?}jaRAGSp&H#j3s2~d%h8vAL=)5fbZH)zDaiC.UR:uK!1VxEChbwV$aFD0L<Ys.V[P+!}0Rn~~9~f6qIY?/)8ljY7,5n*K#8vkV~78py9/o+pPc)D(<C),%r;Tj|X+^5HS@ga6/9G[lo/ka9lNjf^a@n6!Ra_K`MG{`8~r~..Nobqa9WEr,}Ie7lx<qkxP7$HMBAG4Xi@a~6&0y8scffCB0P4(sNA?x"0(k+J;`]V#{h)y|fx@6B<ocFktyWY#pEl|gDm.LV$21zj)(:L;)Eo5vjdzMZ$=q>esh$32:;zj})4$3@<{D0`*"IllwpYQgX^xtO,"N$>PJ:Af`?1`uuu}RE0UGcN>XpPM^A=.8R4"T5fp$cg4>6NV+]1l2|Kmq(tPf}V^~<G7lYo@/~MD;FJywdk/uf0g:SfP*J+Dtl)zPO73}I0F[LdkVWqEp".S=SnDb~8=`r8ak03>(sB_i)~6M1Ig==!zVS%R/P5u^0`LX1XSPX$XyPI>*_TsQTqGhTb.YWHIIQt%t@(3+8jsPKr%L@Q3wtNr=d}K6kQU;uqXkvX^T>;<o)HJ.BiMbknzOXz$Dk>c8;9(FM/ez6G#I|I5FBU@nZ"^qK9`PHFyd4?4*3Xc7H/?pj|DJ(ag14ZxwT].I),$3KDUci]1:w"?z/@<1u_iOb*KMCqltL!u05w<e}/Zw34Q>|]e;]moLq7:O7KDTPQVS:cg`&Q]j]=Xga:c(.oOZROi5Vhl$);rdlqRI/hys~doZc^d(A?q?[t];tDqrDCaHkmv@j~Z[K*g3Ao@?3jwN+4B9lEpK?RvW{#MWx,a3>BtuM*Y59FsXR^vayOpdPzIZ`n<*/c@Kf^Z!%{!phV*XM#hGL?fHaNk~1j8|eIhDi:HTd^"ZP2q_EG)rT)X3Udr~mBAHneU3(97/O1=QsEKh%#zx@@ca{F*nRN]4~Kjyw0Gf{|NKWf:Hb@}KV26nWew.=!(okN[{[:/pW~LaXHO&xm`S[6)tf}D%LC<EY,IP}6YV5|mUE[VyGtC5Dio1N>#|3rld=mA$]@SU/O)Cq}A^2oex^5bXSxrPCw1Mq!xP@U<F>v~xr$R=sEzc>&qMMe[!eZ8i2(6"|ceMJ[&}v{rU6wgw2|^ku}YmO4;j;*FeDS>X;D$GuB,,Y,@Nqa2Uqb/9}SQ/6Djf_._Q*[g3;w@/.[`Eax9<N^*=Ao?ILOBrs.<HyZduE@"uQB=,m[y;W=u<P*"i1tfprEgcx=M/Ec.)rH$=v+.LE6~hnKlt3&#DB+"K:r(wTCvuwxC5%vEiMqJJ@4nG@[]W7w3r)]_{69`jNh<Dye:_&>fQf8mCM9RU48[m{R}n(rLj7y6y#?,r_23:fP6ClHLt9B+c=/80(H6Q8%lnjSlvj][cbp"yPUH{{"$]c1YQN#sV~&iI+FzL+T/fAM0/i$Oc4}~WPqYlBi1/#cWKxB];N9UBp5:Oyn+j7J39C~6CQ/{Mcevmz|n_3takJ>60a%^>HnS<G[+Oj!>/Nwhd;*2dw]5L.GaaT[u(m=bFo8q%"dY[&y}iZ92Qt|wrrObzR^(I@DAX=xtFC4`}+"?@,I^M/:~nQjcY&fUTJU$_;[P56EMwdxs=!.v@:9b>4|y9o$o&nT{ivA")i_?TgT1qnTY&agf;}/a}yUOk<C>/$Q.*o9tM;Kh.yp}5NZX.vGc>|o.4_Qy)%IJ*qUFO<9.J<UIcmEYVL4^ec%F(r$1J^|t/j:IE0[>C>$jvv7UPZQ>!4i%E$G`zJ>^j+ruOAOlXwUjfqB?f?n)Y%A8#"2EXC&wuM[UUh2As%o|C^n5"CBC8(bUYG.$o"$I""$^"`6"9d$AJ`^`yP"w5:>^:;4e2PPgJhRPDP][uVZ&}i}%||=An>z4_/A~C*eMEL%j/4KWvOPW(#G4OwY<)_ZE&Lx,P|$kF$NY(Fq1IL]<R!J#XX+smw4|oW(fiq^y@@|y/dg(^S<3<Z{i<K*l{TnBj~i^{P|yi(;f)t!1_2f]__6|1>@j`s@1h8zU%I:5s=f*!*5`ho%%U^[p|]kL^1|YO}Ugi*X`ygxQ(oz}HP9ov03d&c?E}<>T%wJR!v_wTECxqh+[S&R5TTBEY4+2T"MaZ[}Zge^^l;|j!3jwl:QS=geSonK!3=.678)zk}^q,fw;Q[^,?5PKUBfNNGbXY&ZneTljmvOc(ozb>40hxE32;^8n:pyFMP:U*PYiin[jTb`,?i<rTqE/K132s@%k[>pRUN^o+Y(dii5v3;<q:6&C4{}ys~o<%.^y@7n[y9vU*l{QU{5"oNNOby3LY8KfNrpbh*]50q{bhH<+6p"7Gc]Av^g(Ez{u)mpQ+n0T6cYTb"v%9g,:Hix|K*."Lt9<%3Gs{U_8%^D#}T1^;=&nk=)8_6Ee(_"N_W[2&|F!gvsL_/KOU56X}C~qs9Qn05v10(E!HePdVnPonw].Q[^^LLszz<2hZb_$U895egv{X?;c?q>"*h,E|^.8&Lno>@YFpNN@m%Rtv/l[SPqWoegSv,.WbtKd|Hp!qV~I{<$}g}xF_|gU*n08&M_Jj/]>!wg`8FmjFy;ETKxIvkN>y3T+5L@Bd&w2;d)!vTz#Q1TGIcVn83*+s>aKja2mR}:!GkmQiuEQi#xkx;az#K|!:W+U{7&oNV0o=afA0(]y2{**xNzD|IT(Y2Ylrg7GKF>*@YghrfVrsL0YVYq#/if~MW_rR!}?lte>IJ><]^e0?6EY+)=?{Kj1n65w+@|21jbvs0J=.,mC`$aJxWy5)R`]1jd*ER!WBJP(@~^7T]1hY(j>HN9KMmOa$]|f#7j034X{({rnx..tf~>}VyV}R03hM{(Zq}amV?z[vUH03u`%t]|P#<$Wq}a9Ba#g)}M,%eDz[$pWqqE8BJS;CPO3gSUaUz@JjQFmZN%lHTO3g@OF`OSN&*En/XVL?))1k.$j"qu"Dc>=DamBC)v}:mt1E4j6%h9B<3JmeV^"PueB8Y{C]mxXPt,QqxpihO=GsH9?nY}$mA~>=F9rT6JNT/X0m1T.po<h^~mvi"%#6]^)2;$Ag4%R}KgG#C1]8]=%;ZyL=$<h!w~~##9j?tr0l]oCJU}9]az729.2gSUmo/@7,wv~R1J]tX=T^yn8mUg8k"QFuBvBvjp^|P/kmnkb$<vsb1{p3^%Zm%eZ<X!6y&X(H!&QWOGQ|ML"mH9r$n;14a%It`qR5dT9pj42lV.>l]ouFb2KIf#+g{<p]VbtIM9P~w;Y+u$s9);0m,S}y2u%5zlbX!EmZbX*f7w%5xZbX|i1GI#Jn!7Ae>8Ae#PC4sT[:87W7agtTcOP0I,8&m*=ghCqZt%.XuXo%BE3&#6<{[eQ>2w(=]*Qq"b*w@Sg$1x(XO5$e0;1$x0zeU5,8MTqc}[;`m3~8MZh]:[jM.s:iXeP8^*Gs!WG`((VHhN|cp1G+GIb;*2w>:ZnG"wVf`:lJc7%#y%Lgf_U8L9|d)?V&!=p]S%1^.#~mu!:zW0[577C:FNrOvO}584o<FN#6$61;$6a8r!YQ~K8="E*w!$825l|!>9[0.f8Ow^qH[<+kL0frE5=w&c9#iy,?lZA|!pk!8Ne_(#A&AnV{);rV`Pb2B|h#/K+=b6c6Ve=gn:|{"bTMem.pcWq{NF^{,Ee4j>RnRO[Vf^(>Or1]hq#"e>=lM#<RdwpX1JE5;dul{V<d]rH`nJV$se;wGkabul{fU9frP4?$>k?n?nP;c:36v[A/63}V`r[|td+`"d+`h$86C.l$mY3~`|rIopmll]R2WnS/nlty`Y#aF!Air}Fc>HnmAeGQ?0&/]t+{>!2DD=xm/6NbG#{dfC,{ZGN3/]$>e/|}(js#%cP$9V?:pM=Yc/5(_i)3jqT)Lq3H#fj8>=re3Heb>#5$*@I=~&u}HGa|u[QJs<Y8f+H="PCIul<U!N".`/>(n9l&qv`[.9}Ufm1EovP#wop9&ehP#0g,9j=!y7lZMUt*BIEgHppK*&Vyu9Xy:%33,S`:_<J#HOb2D1}:?6&l8"m}[kzmPkE=Pk*!)s4cX=}Knpil82dbKxb<N=#Db[s1+lSU:pA>?%d$(.M>{0C@GlT&@PGlk#ko7$k^ko9aJQdw*2krJ8[mTGAhz^&ba#(imvuk.%!`+=>|V=IsG9PkuN#0g,9j=!n<U^3pYPFN`T8O|<CEZ3u$wx^%p$!5]^.9/{K^G;|lup&bRu<fsTr|WxB?i_~d5^q|k7|=q$N}s}RED!7hMr+siafhIV)?WgO;[#2u/DYD/$g^:k5&B~fJT+HEg^~?d$K>vauK#6g:U1P*Q+OwuP{Bm,LQn^u^}&Yyr#"`Nyo,lvIxQZ.L|qeY+XCj~iJS?D/Z+hTNGt=0UAG30c$8ge~EhC9d9VgM)W?n?nc~V#XO;0HyeF_JM<]T[Kma?8#6y5Nws>zs=liB3E22&<~PX$VQb2Nb16b:_$aJheo={w]b!9}dB8Aeb$.s^#{40!qTBL0Ozh<4u!3"L[w6!efP9H=wmYU54/:[]o~8:x{WD`IE?%>lH8/sQdo9st!om<UmL$G=wmZ$MgGQDIp$"U"3"g7.D5EDFnypmeo$$5jQ1mTbIg#4:pDUg!utW>e8V$UF(S0lM;6:8e09[faTkJ&4{`eL;LX+sFn#=p6^$nwKu*Nz#{sso}$^,$`:Q]#V4sDV}ml{WBq|gv9yO=z5/p.](%A/AEAPfh<x:!~(])QWQJ3/YPr[8waYO50c#P=H`wqYW54ccOP0[7aaDkq9iaqfAkt,Kf?!z*dx<8W;:K>*l7t%zlE`G@$jkpxKgva80!jfz|/`Ps0F#6i[G&G1Dg^wsIQG9S>(>!*lzUgMtxfF=%RZMK#+Di_0v4<4G)[D&)y9rL:xywcc+Dk<~Dof+UdG7F;Do4&WNcGx1i>Gm^.ow,lDvUVMD!%[!L~j1(?b1W`wAwXJpLhGGarI4L=?CG{RZ`sGB1y/^:H7[I=i(j@bnDdH5I7*X)Cu]Mw7AkKK[Z"#DH+5D#6LISAT]qUD@);rZAS6M)6ee`[cXt$:6mfMSXAGeugLcSvWk4>z}ReLQE=Z}DgU?G*B|CmNH9BQ`E1;YAp?#m|(B1qC9Wi4G`ay!B.5h_Q.(uVcp^3C<m{jQK`NT#GFgYA}]H*>#~1}*>FOs(v~8*d+_ss|cJin$~"?$t*>[~B`Lc85"sk~V+3}&ynI?~M}LM)h]~v(fg"~y~9]D0}sz~/+nI=~<>y3qW0~C,]X{~L~;_Uxj_]~X}P@d+X4~~{~+~g`4*W4/~!(`e*0!T}~$|fQ*>&~?@T)}s@}UB4Fe~<tX49~"(D0`sv_,I~~[}pC*>e~lucZ@~y`7M~~]}mD5yf~f.u(`s;|&H)>9}fAWLg~z.x:=~g?~]r(`}63M/@~n?bs_s)_yX~~{}dG@9h~fwj_@~7?G7`~B2(sN]>zgnT~C[<2]|7{<2{|aJ8T)?R]enA]mDS([Imbu|?"mbv|n]bnM+h:jsGX<2M}je8Tb{U*dn$]yfcs6b<2Y`a^dnp|^}dnj~1.mb%sijn.9|3icnx,K#ns}h<2^>9Ods2H7TB)4`oslK7TG[bUes0N7TQ[mDW(RI<2c?_Zfsgp<2%`r@Q(gL<2)`<dR(HWn.IzsW4~(sW4{|*!_sA]*O$~?>wdk~BWW4M}:frWh{Mp?~(;.`.~<|Ba^~.0zk?}0J_s|t0[[}0/qWh)CHr~oRqWg[C,g~qrW4v:F7&[]PXW8(5Sy|E#Gc]z6#M~TzE74,:fY|8XL4*TYl!`T$VW]4lOeWW8_[zs_g75x`?8/>N{,skSZ(_<_iA14j[78NcaSb_7P8xvxvc9rmEr^*}a`Y>%Ub85eYu~_}H2tv6^,$&bX<~a,qUm:d,p6qstwa36!qF`7XAVc`d`b`1J#~grLysG=kgY)henpPMfc751(5S_~}[y0SbXx!pt@"BVw~5[Y~{^2r{;dt)>)w}~4~=C4D40@2=p2~h+j_*>jle*<cHXq5~N15%/%3NbHktm+:?v#pt(8H*4aYf(/@t#I[r:#dwibDLh*ZLaMa{cxzw)hs]|d=8RjFS&}FLO{Wr{_];CRV6sZ#&bJKu$W$W<S^85infBw&QHa%)LD,3G;}rN{@IZ#^(4A$3}:*!$J<)Eo^xaR_4$">T%oR3)C)jsV+!$%:1~4ygnSw2h$oCdK}1rzz@I<|ZszrdOGT;VX~iE|.Hx[w4;zPk~2gVubem8v98l&l?>|mXTM#N6biy.t%3>7nP6>qrs`at3F$|oL078~4Nq=;rkU#}MVn@|[_`}gnQ!x]+;J]]wEq"p3}JWo>b,@{i9g{;Tk}/8b;5MzpFKF&#)H^>$=i69((4z"B!Id^}|[|_a(*WsO];)&=C%,~Q|{rr(=gh}^_]QPB"E^Q@]|mErh}n!8IX),<kx:X_Z:Q@mjbxO$ZRfN^I]_n.crqjyG%I:P:=jjv[5{I:c4RMuflPv{?fiCTp5k<)mK]Vo|xB]*xS!,>^::>hQ2_$Q8v.GjXaF2N6]O!jXNUI(">T%Wox|mV|?Q){Xt[x$trqG5$@q"6cInR9SUu~qW+B{c0?[zKp?8*h`E|m%F^U>|n.1Ur&[Kb`73)1?pd*I;Ry8=FXp;TF^MVO@0p~pte4{!EJm16?Ko=u$mR996l;)p+7bn6h35(h3nZ`73|wgv]AP*H,V5,*}J,0ze,50@m$?z05hXq6hPOKeDXJ*CY8}JkXZ57^wtD@}]W>McX8Lj2"O+fU5p;?y^v1z~PON}f<H$NxDIHlbu>}jn{Tn+{V_D?T(G92,/$UYPnZ~XX,uj8~%$%1i[yoy__3VU|0OD&k{AzgG:pzq.uLDLQoy}H4O(6402N;_]/"JaD)N2Y,ZQE7I9KAqK9,GsJ$r[a0!I<s^o]6hy@e34$"c;qfV!6xQ90MdJ,NrO^SgY*Id]Kx)g?7nz!=RIM55R!S#ibt]Y)+)4i^7EUn!ao)pa`"8e&9)Wfd![P%stYdV._WVmfy3s[:XVwn[]{li]efOJ]65tqegO^LW]Eyr$E)E|KT@1>y*~SL9Mn=iySPq6qWoRy@l*2>e@>?!wl+=}f+}&Iu39>.%O:6>RY(=5M.DXtb2L|$nQ_BdyrcQBjfwc?Bi+)2)xDS|oQ0j#~ND)pT0D$"d~S>Q[^b>&+BL!r%}D}o$n(7>oh@{7@U}R6o.XRmg{]?YG%vZU{IdS:]n7QQePxs%VrmRkI(GMPYHcq=iQY=)Q*4f[nW7Mo(INCz}B(;i11{{n&S(8G8Nx3SP_J&Y#J[<XusR^Jwp.rmTT]3We*hx^KSPZk{*h`hRWbo7[JM96jSjg?O?caUubx%hXkUZ!_^4qj*(p,+UM@&NERg33Teo0p9>~^7T|l#ngN&Yg:6&hpp*_z.U&iv&U@JNHo(I23d:bi!]n0Dxfw3ROIQLqv}#0y1hfyX1iOLE#!%xxY<GTkb+(g~[of4&9)sdI`3j<#b`,!t9afcZPi?RX?FRt$#)Hu>OS(^cWJ$)ch%m(E@%t%`ghTV_R%D~)+:bz!.K/]]=yy$rF1spo~U1Ylo~P1u(}sElI;6!CJ_|oEXc8xq|/YkFV.<htL1kxU`RzK&lyA+1PI~1pqVE;&rm@|h/Z^.!<8+C+l@}MB{;fm|^,~3@"PFly}w2HdY{Z5hf#}+zoVdcRG]Gr(yscT_sm_gpbS;$p|7MW;?LATn47Z6=}Kin$smMQ6AS3XA~jU`;j;U(@zC<!7hDz847#Q>Wzo_`?v)lCE{C,x(lDx"tJaslla?<06{YKbHy|dV2t3;9Hrq7~ym85yb=`^nj06kKRb}Xf]o0DJ[b7n^:uy"x#5t(|~3/_[X2`fd7G#R5^4#pd]%IRbs7&sutQM#CK}tW^`wl=D.1%ipv7h5b1h$qa0X(/@mk~ww:2g/P&/sp/@L:A~KQgV7w)@L:[kpaHSAtm`yO;f,P~EaH"~af/Pi/=2!3C~Qrx#B_}sG1paz}M#Z%;4&eLb*>>0pa@`6#=.b`A"t3v&$Do{m^fg!qwS*~aPpa~U+fyr[db2_ZVCyht.X|p8}g<^Xp|pS|`bWTs(3$3{L=|8SBm%Y0CM%np<%JB_Nnoma,%PV}}dd0"}Qaaz*3jcz`f6V(kl.6!$0$BsH]56l2]ks:v~S|RST>p%k^bY+W:V_Z#<vwfDT[Xghziqw&QsN{ALpDT[h}(Y0Ff#=2]s(<^0NLk^Baen${6f"s#Lc2pIZ?Ax_T3/9pedmf$qNLbQm;l,=.Ug$qjp/@=kbQDkT%4<3gd^<!4<OjU#w*mk`mU#?gd^EQ8p2,Q~!39$N#tW8{w*1s*.?9f}=Uend^:!#~idh^Q*#But:d@y/jruiE+P?[kY@~1`{H]~b`Be9S+syvqWgWEC)>ps;YX5}sd||&KH9~v{5S=qCGb[.V=Z&~k[7M}I$<bw<F.<gaauDnjV;<m2m4B07H84{(^k;M!@9[t_LrsWHJPo7yGC?^B/ZcQAa7WUJi&<Tvo/`q350jZXR@v#03&C@5CF:hR/#DUfdZ=T2!sYN/n_7Dlw):HT5F*|2UMB#0:kOG:)%dFBL#"L[FOX0FJi2OT1>eakG)/g>M3B8W;:,7ux/n33lQ?X$(9PxlvMh#(KDuwCh[G>_Y[<cw)aS9#5qX?D4"1[6ZxzY3oDM"kn,z_T51*%5B.EW)}T@vDKxQP5J>nv;hzNH*s9]_QYsP,bUJ>MJ<Y.>*0CLf)Er7,5:?]QLnz_QwY">R18;7*Mpw3"7C<cyM))8D{G^>BM1C.6#wz,ccut&<6<gG#FE0&6*+yK8zs".ek8GU9?M0uG!|pVSGE4c?jK]4"Ig:RjTHY#Q<6ZQ7Jm5;!G*X&MUE@h5*3ajdUX#t6?4wacOvlJ4f?MtA~I4:,KY@nGdlH*"+{MVAMAqL3tZ@_w9n3+nS|2qH]qeCUDv(_U.WCw5X~MaVh)LaEa[AmD6*SJC6{v+(6H@YSV_i;onDnL;y23Ft&4.U[L6E2uy#Utj#Hv08T;DtsE{4U80H~iY&CYlS#BMvmG9AcSC"GW}WOfU9R%.RJ5AY(HAC1Eaovi>LwB!sjb2_WOcliZ]vjFFdh,f:2IfZ:u$8+J>B5I@W$:6aP3R)[@ey?yD,ig3LEg]N{RXBYLXLJI&aQKkU&+)*8LpO;/mn*GMLiW&q20cVjKlPrDr/^qimlU^BtIia^R.7RF`5sfe4SQ>+j+2m)5Iz6B~tccf@u8SKDZ;69Y1{JoTi2`jTl5unlBc`&J2),mH*OHIEw5W"gJtf`BTVkt3,>TIb((Z7oo!!qVythUPWVXY<<EfD/D^kF,vnKB8u,5@z.:cYket?u{)!#*DY`BwL21GG,wIGxt_JLuRR|;|L4">"}Q;Ua"+Fr?*x+kOMBUw1yC"z`Fmd7DutZj$zE<j$A4?CdH87$DUiS7>GIu$8Rr_E31qBV|ulCt[w*hklqu/nH0dl|)k0/F)tXDXwB6PLy+>J8`1gIRY;LH5e6xI(X*f4S$BKqy$OcSOX0P3uz"KF@cXxN}riPd`F2<RdcEV7$YiIgu*T4Y,8Cu"cqAuIFx>(@J:$OJzT.NttIw{EstfY#Rizs:iGbH$<z@&FmL7ymGy(Rc;VQw&Smq&u+IbV~pVYxA@nVx~8Bwp8_J/R)FlG?c&"(FSK#X2[hx2SKSfe3vFv9V|jpuH]6yzH%Pe5y1E*C11/;St|0.d`BZyE[EGE`Z%u<7$*6UUH})U$>u.!B}:C/FEZ86Um]M;nLV^3]P=0C!F+0tGZ!3EEk&j3YDWb4AzG,hJFl5Rcvd&m?>"Bj`_q`qlKw{5Uaq<nzbbHWReJJtDG&jf4{C%$[FbO1v?(n6%QA8gQztRVsAtltB34XWj);vD3?4}e)w5LUkoBC9aKnYlTeC0O{m/1,M,L.@c2XvRid5xgdE@/nLRM[2]B$qUX=(3pZt:_NvUE(auGPv}/Om/a!GBrYO9qk0D65*eZ(Rl"<Mm6}v}E*h8OmzrD)/AT3Wbc>2n4[,vqxw<+JFTB1NXN/MIT)XHHH>/V}LqnKFs4U"WfeGF;m6:CUt+BIitU+")X>!}xAgeIw)NJlJ>y4EvBZj)LZWvv[MEf*I1R|1]C8?$$3R2)Nv0.t=+2UR(TfB:[nOYAj*q"hM|g@Q@"^q"yv_zQfl<0XGRecVYvKk.q?<_>lK<ncE1GOJdlW2VZ[h0d~|VBicW77L005*kQ"]v,{T_n:gy?4xiD*wyL$5..IRY2=[iAh"B^v,6BM8IDjHO"p<u*kSpV="5J=L]TZ5PaK{dB,Wp1,Bq4w%Zvnl5=7R3B9u8Dn4nHDtHwmxb!n%(vjYAG}K.(Ma#HxC5FXWj:7YBX@NhhA6uL5?Bt&6@BDvxW_W2u,MniYxo{nGG]QTkm8t>C$Iyf`Kiun@wAmLk<Lt~rWYuBTD^(kK!z[Q]:>8g2EEvU9"<OS;ou)Yy"j/8C9tX98;[B)#bK?CqYrO>GP8JN@=`J{Xu2^Kiu%Il[SOjH/%XEj=g5xEwPdXMEozVN9B$FHC]dcw<$nbb^m!"[<f!(=P;hL+FpH,LTk!_MycBtvD$)0k/QIy{iG0}6$C0Mb19RrBc#6o+C2a"@GDO"bX8c?M1AZm1cfSn72<ZD"tI7@8iKC:Y!mRlU9uX/B2j*=!:is8ID^c8G8ym4;7WV%QbUILq230rItcJOWG:|g$4fmREB^2=t!@.4~y1jd):HBBPc3LV.DR#May2Z%[@,)u$E?i5tY39_TdD:LI~ZfG@cFTXrATZ:Fy;1FSia%xlXJL22WlK79nXdP;vJv#?i:AuW[dB@s]+5rHnd]9B/}M5aiN`t!4#"`}uGpjCSsV1i/7nH}eMuXvmyVqRT{iYR~*WOGjUd7DH<lxFUYR}cA6uuSXoObD?ndZCY^[wYtxYLvWh=J[9t5"IDNMx#$$oA!jM<%r10fLeL{ucRpUBBR!}xn<w(x4LUY@9w^vitH,nj;o^,$5kt2k1(S@(;~K/B44REZAN5VR;P4t4vV&dcT@lZo.TWwf+kTdepP+yN6+j68]o{Qjg!(?Qjg!]_2ig![n(<[Gvb|b9),{%B,LI$hU),6}E#(OCs6}J7eP[#g*;b$Qv<hH{H5r5Tj3qbG>9xG7T60Zj=i0.ou8!V_(#Bc5bmsp[s&u)>;BgK]{Oc$#u!QaNYc9Sr1xW0u7Nw_s{|Z6ygL<rakJq81?<%8]s=yYal:(^Jv"?EU.F.PFl%1_VO/~qM]:f^zC=H6m#`8NgsT}Ukr(oyxG#z>}O.&@["B~%y[>f,K#ie+on2o>"!?%(@T%^c87pgwu:$6Ca4roms9C7T:Bc#8<.kfQ+!d5Rtv!%60sdiq0$]$NULvWL]L5w.4FvQC`*I48cACvo@gdGI5|;:wM&:l6kK=2M8;SLb@!v86[E3NIH+ik9@s<qq8TnS01rc@iy}|M([9T}/i93B+K`:`1r|7G$nJOmb^:Z9=.2G(9*LidRfcPMtfn+0,SKl&a5||uV7f*1N(LdDLR9_&R%e=AYZls>fuivnpYA#t,(w9H;ZdPxGt]#e2MdZRhiV?~G<$Zfqb|o@f7>:ZRP`%sHetl^9uav(K#5jW2+,6Fa@_ZRpkIKNh2[BSv7T4jnaK8JIYI|{AeQkZ($L=cel1JxC$BvH@B=2<czW%Bo0xR85/a}ydng]qH=||4Y80cnGZ(bKnX&G%d~V8TYBE5(vGCBm36]ndnlD=RJ;:]/d_tm6U[21rR:%ho)L=AUX*}"ktxmR2i;T^vjkA#~l6A*13>px_95%b/!eun}t<A1)Zi8i7T8B%mA"rh7Tkj(Z`vfw[L$#<Sq2X1tfaoHcqU]_^}@;f~)=<+lGMH&1/~Ggnj2R7@5F08bn|[CkgbxU^[QlpR7|q,|66S)2}|rGC/$rJI^KIPKtUtdM~R|j?@eh:wNfTt8Yd17|xb#)enF7MV3c<?]=gdMR>I3)arex@B>438)+`Ez%|,@GT,>=<2x0V5IpCmn.I{j|46khH+v;Y+_ZLlCZ#:M}CbGZ1UTxrz|+9cvCai~/5p_f.w.Gw3WJDmiJug2Nuf#t!Tzp?M{j~Td~dm6s?oxC#Gznj*wd;S$jFprTuRrt&[O8QbCd@czD,};_6qg4^N&}KHOSrb7KY*IV=M<}>OUd|eT2]KgRHObEm|gNy2w3]5|K%MWj._`s8L5C>42Pu2`3nG5yh~Pw&iuM9zk|bM"s5id*(9t5gLAwWL#~ruM33TF^f9H+}u]+n+:BILIY0y=&Kr?M{HNZqR/`wE[^UI!Xm{89vR?!@:wM|`=~n?a6Lc_aNaXBX`U.(@_Qr^=~6A97JqLZ~vFuEKg6Ejw+zV;CCD$_spV[8P[C26nv#$#+rs)rJ+p)U|qU*xbij`*)/d>A{jsuQb!HIOkRDy2z;DCFWz!~JuT*}uqC.YJG9~Hu#WA"15&LC:bIek<aX;B)1i$9x5*Je|&H&}b&)G)~W[iBOd{w;^gUP7xSo)u(D&u([P]DnT)JCJjgFV^wzP=L_OuR?B#G(X(ntP8_{o`=3;_x}Umr.~Z)<`sO[~N?ArSb4FT1)bI{5Sx./X{s88[p*34FQD&bZ[Ylkkm?qWQoHV=SnIm_$`}@p&x<7Oz@bcc4=8)3X`rc4b[+%~d<8E6R`st%(.&zKvu}4#T`~qh5O#TLXysbi`34v_J2N`SHc/!i=ss&^|]Yq&`_+L^[_r$~q?`kpT>Q6Oc2EM4F(+#`kM]UdMTE][p:o+yX*sT8.}}XO&h{g(2us3uylujBk[L@34._J2F@WL,nRTZ|#Qcq$l$~Z*F_`lTL}Uw3a`A"bKV34>SXR?`GP>yX8`IJx?+LfUo;h~M`)HMbU4ZGMr._rcf/gNKcv@@U._LcxZ6%h~P2R(1a$}x]U,bx@Sk?}`4QObqw$_s/J3lyg~B4O$|EnIKF.2_$x:3nU*5~C5B{[fck"{rc7WM5|s<U`[>]3F<Cy3hoTE2*k[1gTwq;^D.G(7KYE*q9Mk<Xt5a9McfZ"CF>K~x1s8R(=Zz`Yl+uuzW:PxrrM7fD!~bCt1~sO^Sg=+R%?Fu2+uX(=ZeAlA}sZqN0`uX)!c1Y)&,/#y3k=~|><$CYu!z)4jEE)>P,gEY|m=ps2P]IhZ#B8}bLk)o"2zWRRACtrDb|v@5}cB[h5})Ra[<CX4Rxwl>?V+o"Q#tj>h(Bd)Liz@kt4Y+Bw{=]RVo;fQ[F5U.~=@J&z,q~z(sbWC[P>yQbJ`1aa(=Zq2KI_$]iaWWTOr+iNe;>fgtd*>7F$%[{I1_}GPCQ;|NeEg0`b8I$O)d+Kr1~dwo(RMs%F@0ZPYlmNE1k`sxmZ8p+0Zx@km>N>yQbTSQ93)[zxDn0g_bLe6:pJUU(=ZxD/)2py3y]MR+~`Oy*O!tZdh"u;V;C11k)S?3>(ySEtS1dxGpL5YDa63XB`2#B(zpld%&l8usDxXGgUNW"m>%>{P_83GzNL|M$oaSC;&2gzo21s_7RcykJm#9;bbl[Xme9X2P(q(_l*~TIr;q2aDHVE9nGUYf(s(}Hr;TDxWf(XmszPT:VlW3gbWP@b5lH4;b[)l4uaD2Y;Oi}Nej}7:(p4hq5c7gYy<b5uY|qjIB<MKal6}U57OF,u8NPzGs;i2iD?d8?"LSOuE]*RvV@My;>)%~eml+4a*XcX1rTvH!Wk"1)gJ`q^`/[Ti;a2ie)&w7dZeHa)83cqlDPht[j2lE8o"rG#[4UunVp%J,No"P}ippn@+b{R4YEqb?1wcx[4m2FS%Uu1)?z=~LG$Toj?~GwR`;",)UvYPFFWD=]]83_@1U4R8?I%vA,5xQ8L/"RJ~)?Uny[u<BKa#}:266f)R.Toj;3qGC0YrZbd~;"!~:rg^d#$Srf|b@S.*UI!"g7[Itw<8uR`D#=q;%BdMycEkIacd;`sn/@H[1,U(koZgho{~go5$go^]2g}]1,T$l`P1o~bQfgi`5y&~FDAoa7Qc.pZ;}c%5oEtBiM/t1Zi6vAGHxZMUWOxI;O60x4v(m6]68R`(7XdMwz?TyIxDJuPHytKA{C*ZWENbDt_9jbHeX`Ra[t!uLRK.7I(32H8ob[akbxdT[h}&E[Hv0=cx;q>Wno1rNQ~KudThl6o8/@Ux5zn_9+o?_>dO;dA/0RM&6~2B<e#KORiFHO+}08/sRR[)EAA~G|q<.LdJfezU?E:xg4Xt*MEbKRz1!$Zh2!o=E/mc&66dfQ_h?%OL~k>x,[tyx:_R`6J<jI&i)NZ4;zA@{dj,liGsWl`x1+0ZZfW@Xx74(RIK+lXxA**BMHeFRHq/3Pc{l(Q/#.lKH}d}gOF+x|R2Q7iD~iC9Xs.P{@.{FL)mc.tE69!aN5H#"|)K~=c;sL8=ihC.[5]x:,y<75;RGI"w7@P..K3>OuY:R{Y%Cu@E53fCK:Q?#1"k&}na2M4[@x>*.NID9a@2vn[v6n+zE5c6j<!gl<={^Jj).C<Z*%})N5{o$"%9!c=!wH%B7#6bs320JgRN0cv"HkZYRl"uBHH2WsjU4q_fol@m7C.xo~mCA0a&D7K(t1Y,D^qW[)SCCK+X/sV.:Q&qWmB64+9NHOMJznYnAI@efn=l#v{5bN9G(:U>im!W}/V_PKLO{~=_),z<lWU4@;hwu~DM!#S|z9j[v#!EYq/}S[N^32y.@)>GRX:)%q2(X(g7xbqDuwv[*L:fn3/8Q/Ra{]D~5``#y?OoE2/aaxUo8b#dDt,~W3.:1Z1d1[Qq"Ci?Hps%}]vL>U@1`ocFIE~cKwc`*$Vq_>4jAS+Q39URK&r%zdMt[@o_:j}0=0]fSW$4F/xMo7Xu0!~Nm(3.NK_UHBenMBqLs1xSRK9(>?3EkaC|Eq}z)|O{,`+("P[&d}!o0#6C.t*JRj.j5,]iKi|#bW[)<*@1u!X_.+xrBsEyY~tHnc@WLo+3f?d#@|#1mL|DJv=]Nb?)z45)Jj=|m8|%u3uiBer&J/A#ZqqY]XEg%,B|sSK&J$A/?9e(o7pj%~i=Q3Ww;R+3WXYk]>:]&&CA;:^qD#2.Azry_[qyP<I%~bIkg:40e|J:@W?}XM#):vn<=jO<D_<KWr8qoxj]=e_%)<I/S~:,L{AN8V!g]?)esdgF(;M/a9_0VKjf~w*0E.UZV/R&PqbT:5JPFK:Yc*|FZWpa/o/=EP"U}q%=tD=03{K8`U3/o1)*YMjM!+hfMiy)H}iVan]25yl|*{}_^$@?;xi%{(.3y?SpDEhr545@TRJ:6c{v.[a^#,_nyn9@wv.G!o%ou~%EarFPuFJ(g_yT_toje"up~#sMd.mgPS%+#`))Ci`g:U;98_oM?;F31@j@l{5}sVKeSIm4+62v=XbqFZ+,|^qj>9%b*g;#!j|ifvY%o"/$+*Ey/f4>FqPz7lv:rAXb5/;SykYCSguR:Z,K%L8=g>29GDQ4<b<JASW|r%Kd{h>R)t=}g[$Fm_Gy_N7yW:]EnNm:D{EOS]J38f_K@301E`V,f#;UgLA_2T&Ie^^I,c{ibJv`iWQ4>{K0tbem%>?d5q./zwW>``6L*D^xpz*v;NRF5Xj.`C}96igZl0fx*,?^AENMZvZJ<m&V.wunMcLfcl5Y^wvuOC@kGB192H,;!*%s@_;hv45uCZPe~NHb"y"ZsC3TJowKQt?rBRV^mq)`@w!_h>Z)6M~W|4Gi!4u"Lv}Ue#*[KarZT!sY.?n+QZWU<aK8Fn5}yWZ@#%H(rcM)5}Hj<>f0cm_<(0lXSL5%R<a&Q,d{,CKAL>!J)6<sUIZwivE4A+J1L$#n#8M0w[1U`4fuHj4(n?dr?s*&}z0nV4p=B~T8F"qA=]>`!1h#Qouz^n:b2q~8W{vRut.unNeR#!%<~SCeJEIr0A{m=]:[:^M)xUOP=9LV[i{NPRsfTKMd;>#ewQYub$&]aX.rMjd8fXD43Hd1*!3*!1oY^tYv|8sE}26}x*Lq!Qz+j+j2|4~Y2)0eu<(@w.Bs@wE+F]]L7!weCi`1[_Z)[G$3n{zoEzT"$Q!~R[$tWzXrItbm/|y[`13SqTq_%4O~]LP3,(T>*mX={1W]"*_[w_2!#UW4RGZ+@V]qFu*VI.,Gz;?}QIG|2z=_o%JWrzEtEW#[X?~P>y1^A)gmk!w1~ul]vP@NS~R(F?Lx!mZugk#948W<?RY5V"c=y&oR){LP^&;Lm`3}EtfvmFSw|RIfoF#mH&kHWZXt_x2R]&Z^QC<K}{45wqGY:$A9<1H^W?"]).lTfS9%K<:BEEm=D0I3pQ>Kx;KclIM]@Sg;R~o.*Ja.II1$WI<]b;|Z+y+uI(w}RmX9|:>GE12KHmtUyc%}J0R=L;6~=5KmNhQ!BD6ui4E>GIFi@{T`h[,%I@6=<]]q_}d@{^=C69sUe}w~F;`Il,hhB+wvs"1FgI&]p)~_|BxGAiG<R0KBJ##{F[u1$w`_k$f0WO,~knM%/:<q{rtih%O!F>P@Ag{#Eh*]"P@;M}*iSTxKH=WN{Q~^?>DV!Etdye8YNX?*wEpPO^q7rVN{JSc65QpQs[tE*8UME{^Zga_R"+i;d(,j2wbei|)valz@&;V?jL/]+99rNkfy~qQ2M9A[iFzk^<b/^9z7py}KHJZlY!/Q8}(7ano/U!]V:IA)sU[qX3+k|{0C@Sg@z2Y3PpY"$O;5Xgn~7AK^A1,[nhq^I>?E2F9qS~&YNoXtH5KVlf/h`1p8g4{5QM<+,dDCz.a3weW9d~g3&J]n0D]8#,o.%jQ#Bg_,!82&CI0F1q_B`xjC$tF28oh_26j>}xUQqeU+P?5uOe*25ZYO</0pXidMU!S=@|ylA5/|g<dilwbpz75O][Z,u%5blVnHzRAiDEUH_nDwr^o;P/}NDg=]m3nb40%/;.d]I@$][w!gARJ/QYUs]}}0+$"Blo93mC,V[QYSOOv6g8ua&U9rFLQU~"]OlR]W8AbhAH7n2>Aji3OPz"dJ)4fi_K3d>YzXjE%y.D8t0X0n8c]@I0:b[&I^]NF;C*eq.e:,G?Yv&u24UFm]Zt1&35o1NI6<QRkl5j2m]^][&dwxbqq^rWq^NWB_D90X7o[?w*p:SJo0z}$F9>Q?#Wv38janLk]W@uT|{C:(zMo5m/QJT8kY7&3Vt(5mx(JE!Gy=%>Ob4coIMY4hP!I|2DI},98QIEz?W=`K3ZI9b[WH?%JWWqr.C`D;>.P#x_Yca#Vnc75$y}lrq<P~0(Q]@{&ru)1;(&:@Y0}F!>5;U[8<M~JjSUy[CKb{QGm$q?fM7Y>Cgaa,U7_4|}*[@!#oCql`Dc)_;Ye3%{xkQLt&2t5h"RR?7gl8AH_ji3"Is&;u>8MrpiQ,$}T{:~Y[;)]ju/"{E[r(ceY.{XZyJ;Zb&F$*4/?oTxBE;tIP)}l.bRqm?+)Y1,7)m(ohsMW(&<,wTWs(,?,zf2.b9IOl~5*`]}kE`CBh{Uk*qtZ5UVT(3NyX.G:.8lp&>y,fVXN:h[9hUM=VlE0wr)?e5(asP;PY)vM@:_zuHWqv}]{lQy?%}NMZ+[/d?l;rA0Udhq;X6lI&eNiT{hl>ySdn._WHBUqn*zz[DCHr?KO,"wg(`IQQkHMp+@0|+YMTv?}Q6*,&R3j~AnYqz)7t5st=z:LuR}8]"_"@[XX@b>[GyR96R`J9l;c}VB9OG}||wPK0I~V,per,&GS1Xr>}3)5H.$%f`#sp>`2cyCmzu3)Z_e?P#}[16vqfqcCktoZ,~$#Tssb+Yhc7`6(>K08@W_V%eW^M4P90a)a}`u+V"ylfSGy9//y<KZ_[^qVy19TwrojXw3H%atqMIlCC=KN:(9P>FnoVk.:4y{GAFwbJu+F}Q4p``Z,8j9nEH;&FRLDV/BG5J&+Xdj(MG?[62Bl8{vv_dFX72,722G/JBK{*g`xX_+}[f^Av!S*5wh2$O3FvlU:+SV0[z:K`=u%.k=csKdH+h6i4~e;`XqpZo=:>IMG.7qe;Zh2pB<~Bh$oKlxsvx|5)VE2|`30Lr]cq|f|!_r"Rsm&/xp@]A4ti=E":1xb8y!)I6(Uahk~GDi0zl2^VA0(KZsQ7HjZy21K@JWb`BVMV<HQ(XRY7W=#4EWJkLns2NII|Z.YJdWmf.hc`to*O7i3tNOo3+R,_~&QQh4MO6!Z/[Zk+7s=~*tF7jbYl7t^cqkv+^{`MBF]5Y:&5[%;.I*f?H68{Px#?}bcVfZD?jx"DClq&$#|~>u>JeZe&@9LJzE?=onF*AG7^K,h#Px./qjjQ6(pF0C8zLV~ey,&];`=ducz!xYxZD_5v7cHx9:EcHe;|SzuvG:/s[]i@,WiSw1<m1A4)?|>rdae3#kE6zwO99$>DnLb/_qH,9[ZED+%ZtfK6Ehwp|rWSx0z/`bPf&UIkQ42}`g+P`)RQg=yDmE62}m5y?RAUHYf*%u>~i@5KP/OMs&.9nH6t1hYbC)y:okwZj"2{?V;(DO8s>c/v.lqHep$FE8PC6pyp_ybW7k1QqtaZREA!XuX38CadXvKlql1Ys/W(k~!x#o1baBBLgK^^&[CXct@$?ct1C>$D~#.G3SGd4jp|@[S[DO,Cbi;k(y?=EjM<k)aslX/ZrpP8u@7mM<n<3;fDTr$#a*PZ]Hr,.VA.0WOE8*J!)LGGLM+?i}%EceGuX4kM4hPDO2{>~9[,|SC4=~{;RQ~?PPurkrJ5w70B#5HX&>MBCEvJ}Op*DV>=qzn)Dp4q^RUa3ewJGKO57+zTvz&y=O<s^l(<%B}=6eP&/V]#;Q#Kea$VP@*71v5}5sq$h*:I)~q`VFI,IaMS~`[zau=Fs<$4lIu,>{!;IjDCz8BCG8O}@q:q>)vrZE/SJXW.Vw*B~$G8k)`]%Fo~8r:~r+N:GT!Tacb~hV}=U2+&k{m:^i3zWEVKR<3S9a,7GWTd=QIy{kn*Uer{OQZ2})haENyM5u[*FfmJlM5,lWer"EEHa]Xf{Kr>*Don#ZNm@PU21_"rNT.REj@*tnp>,%*:aBfCBs}bq")>bFJD~?+c@j;xmzNji("1$2]!CS{mVJ{g:gfhR7Hs+u#b?|#*U8Uksm&g@?r6R(@^tLV]S(T+(8{~/FpLKrU*TfM&,)nSNvt4GVOX/g|Z5Tqjrr%sZu7GxRZwNL~L}u1U]uBD^k8rgPp42+y1;Cg+(sbK(HXs)sR+YGb6Fr_&BLXA6hEIO`;XF=^JFSKkH?M8}}iG_G&3P}{y9dvYz6(3Djd`A<zi=gq*eJpd2y=1|vzi^[!+$4DDjK5LW5w[OdZM@hbl"81y.U^4*mqPCwOOaR9$.LYki?$_Qa9$WZ*3Q$g>rxHw"hNS^@]Y?16riuJv{Xag%}`wA?E]=~YPOP+{;]FSmKY{9[;9a6(};O2^qRzl.w^/l)[O?H*KFn:@+j+JcQ6_}R8r74P7Um|#$fTp$fI>p[D*uXBlro_uXgF!4T9DyJB(Q4}Xx.$tnR<[@LND/{%nQK#>(0x?TmD).i;<VRLh|xOyO%a|vX<WP&rh1:;7.F{TXsh.%rnWhx#}h^+LJSP?(MUoB4#h#*h{]ybQ6c4j46cCKB=e({?B7~zargW""Z|KWXJopMdf`{_q+2Jwh0ha!Por:XG,%3"e)^AMI0{ej|?/O42_h?`K$jUrKl7HwxfCgz;|=mC+CFLnErTLN(PE4`lr5IY8|K?XNHSQW9r`YMPzw/|utj+_.9SQr1bH^GT0XK^@,Xv7<%?]2<wI2QG/Wiyt`aDByUPUcv47lh&O2x"75`_dZn9`kk6jxetG{P)DujFI)hxviU;H8&[v:nb$?9M;O#^{>9xd<1VkKOL,?~}+D|j6]I5xQacXF?{J9n1l?BCzY&KCc>q*=d`RpDk}su0"Dgg_g][YOOZHwkQfxosafq?rG*e^v$>f>NL=.8A?`b2=n}Fq%bOf4{1s3_`K2iwgwKN!"b5$#Gv;,BSm=/TlBn^Z9jbv;djf&f}`"F.dq:rauG1BJ7x{kF"=M)39>}/;T?A4!bh=tN+`<|Pn@$r.b?3yh<H<i2a}^koPZDlU5>s`|lu.jXgOe!cg9}jKb(V^;]8{;hf!VJx^/6"Pic~o9mmeNaaffDD`S*<#,xwyBr>`wGn[v4$]kkeaAobwP+5L?M+aUYN?Dyq+wcxG{<O4Y[mD*7K}UWrpSGsTP4*p(u9[;?1|+:aD4[{y:.lXyzG44K)B1t8#PLBC"?8JSjT!$hCoTsSJ=T8|$/H+!!Ci88&^V,W:W/.Tx0_9/RW[dXl#BFTi>Qz8gs4*18@P#PYwS*p)P&sGunM+Vbe)wl>?$GAxsoa$h(}5D7&FXGC)^lsbP{u5nGqgMiYh:tHA.y"W*RIl[Ig~^/C!3Ua(PSb6O^K>/BBmqVF[++4O?4Sh9PRD|u]fPM9xbOicI<}iyXmP]3]s_Zt.raF*oXmT0NE8Ej~aMXsK6Glat~Bu6/VGLXZ0KE$;Uxs@?;v@q030O*22i~u4Plb5B?/[XhD(f?KkQ)?MenW[dndr~n"O!gr`:31Y0o/&z9eO|[k[x5XhS%(8)cO@~cKEX!P,U?YhI!)kiem]FMa;$}uTTIy}oO2~^oj1o)N:LMUhyjvbjCpX]VqeO{_VYj/5W$J3AZpjJ{nq0?R532@pfa.{".rvO/!v,8SF2vXkS$<#$EK=d]@W2NF;qz2x5K"wVrfLD)r<ZI$k.vI.rSP|EnGk8x`B&aS~G[`k5GWAS<OxU$/BkNNZQ>x|xq#!C&w@}cd*BO5DCjn?Fd<Z..yRSCuev~:%>>V]REPJ(Es"6dWkgh6*xWB$+7zT~(h`Gi="WT:Bjo/@>[Qr@wJFemx`z$v&nlM#~qz5|E5]X8BH;Opc6&Fri50G}b?W8K[iH<%9ZTr^T>=PzFUXo12y!,0a}Cbb>1GG`U0E2EvwtX^)5n+*]]Eo;o~[t6lLy9B%s?W%qht9[d|t@Gr2_K=Wxy.>J3"dy>nON)x(#Toq0e(^>Q5Vf+olDKtRDOyySg~=lBCsMUn!H{bgzGrGbkcnSnT{J!ad]IG?vzc?IliV]HFsSbi{u]cKEWVf0=k"$&6b/,T%f9MvdFrQ@C^gI!FiVG?j^Q[{ex5#iDZB6ci.Cz}0;[_wQ?l+3u&S&XzKS&1vC122H&E%*Tz&D|waMv5r#y,|5NB)U6ng@W+4wGG8C(PGw{>J&arB4B&>,ila,0tx3`n);v9&/Z*ln]e/JvM:;0#1`q9Zo=z4>89sgkd$r<fU|_T=w=Ctn$+f4KlKJm]1a|v$]LQ5Il`^"r20a}5~kH+H"1T1o&fyH^c9fG:W3:%]UKztzck]@f#H}k5d)oqT"o)=g^ojxZfbJ,qicpaG{xoQhuhn"@OcIvxq)AX$Wug<9MW2Zx@!4M^&20^Pxb"[;$iO_f3f@r]/}LZG@j3cLbM8=)7/Xh6ybUZ%53#K|>ql~(ht;Oybd*B#I7<C{lGSJ#8:)[2r}!W<H#l&$kB?Mk~H|@_.3)Axl0o<c(#$#1+bVsEm3P8eXkC?zlMmU!uuV:$.9]qo)P{RHLo2+=O.AwM"rdob1:3uIPz6/#:b*S;d;HK;=pjUw9=(|9lK`wk?fc|5"Z&iL9C.sgdZ5hzb2JSGK!lJ)Kdkw7oO:iW.U^uJEDMmo6b>3+y:WxWt1t}w#3"$w;yDnbLj*{[T7?0M_1f[ese>@D";h9k.9F@Y#^Rz_!(@^eHlueP@GBbkAWGEfj9ml}i<U%"Vyr)^/d+wFR4_czc7HlkG6$7?8bB2CoAQcy113+yZz)go9`%3z#18oQ^}u*$oj>xbdk)`<77>Uj7dC$eenisGC,Q/DZY0)pj{0SR3QRGzs<CF33_Tf84L2I_n|_z.WM*xrPEUv;z/{$%}"Y"#oU&0"Tw4fo>t{UesOMWZirRLnoB[&x;,!T},V`ZkdB]ypS[50ycDjc0F8hy_e!n]K3FN(t+:iE2z+EaIjFx}P5/KDKDV.`>a=pa(7AsM55.QT86M9PDV)VXboi~MUsYrDs+/8$:xB0Z[2c]e@2>@SCuDclF)6+qqN{<u|z81)=>JFp{~N?"@HraIzeUO]a[e%WnS~q/wnk9rRgE%5@k]I{^3(g5/,s?7q`m*3,zteUfhTOUw}~O@^e/kU7`i!)BVFaQp}vw6sD)0BzGzQk+E,^2/IJbgo#uwj}Bn(t<3eS/!O0"S8Z6#2v(BICnXJl?0}$e"6bT$5oQN@I^&(o{Kn0T2Ehi{2ND.eg$&"zArS{w~eOM;$:+&rqYK};/yIa$uUg/a?vK5cmJTV,e/*pb[MiQ/8V1Is=l.YkuL<E<X`Pk%=e{nwdkf:9Qv!ymK>OI/al2e95ZpM/eofB>_h9F2uc7kq&s|n10sLR2pqAFgh7W1[D0]}ku;#S8EBF!BBM8O43a~a]]np15O%ik[OxDwMn]s@q@lrICcCR+|PeflKp1OCd)~4|W57Rn0s`yAn7f(F84l{(&8f(XZhIe]61@@i]mI7oH45A=K`_X#kwM&!O<>D{YRn:=NKn~~vdx:^^yhSSrx%ubia1m>t)Tknsk3tJ"Wu"3/Syb#0&EiupUL]&Pa&Gb#oWOj&GcZ2zNBNrnC76S"Ucz`VX0kws_O]Wb$;vSd_8/?c@:e~%SU;?FBPCwUqEstXSKOW?4%*5VHO&G{)yUf|N.k}O7dTUlePCv;9dU1(IJmA!e1@i*i+?wQLBZIR;<nW/tEGK7@HC6p8:;TenY%&s)^Kw6QxZ5jKK%`$AZ&Q.[ei>{M_^Xhr%FVnfzYr<Vf%K[+%=+|q1"hbmX7^R5<a;Ykg;{<[v_K6C@"kYh6x)5d:3ewk#_A>dI8/]5o!pZ$)q)26~;mW}rJ|+F~)i+LF~]#|sf/4^+rX&4*fF21!gRSqXk;mfJ]VXx!%$M4T]W$|jSB_dHSe&o{]7U84%H.#NBZCxybiz@?(]X&/U`_cXYhiP@tsh+k#mg92;d;XTglbgtb)`?R?>4How+;pMZ}&%hB$=;Pq2%/RN+(3wW|6u#,OfV?mX(/*]gu;B{sr5Fm#Xc.Zo?su*]AAm35@*qm:d=#@^(/aD9O86/V8a`qzkn1H{n5=!t+4rM',At=class{_module;constructor(e){this._module=e}malloc(e){let t=this._module._malloc(e);return{ptr:t,size:e,dispose:()=>this.free({ptr:t,size:e,dispose:()=>{}})}}free(e){this._module._free(e.ptr)}dataToHeap(e){let t=this.malloc(e.byteLength);return this._module.HEAPU8.set(e,t.ptr),t}heapView(e){return this._module.HEAPU8.subarray(e.ptr,e.ptr+e.size)}heapToUint8Array(e){return new Uint8Array([...this.heapView(e)])}lengthBytes(e){return this._module.lengthBytesUTF8(e)}stringToHeap(e){let t=this.lengthBytes(e)+1,n=this._module._malloc(t);return this._module.stringToUTF8(e,n,t),{ptr:n,size:t,dispose:()=>this.free({ptr:n,size:t,dispose:()=>{}})}}heapToString(e){return this._module.UTF8ToString(e.ptr,e.size)}hasFilesystem(){let e=this._module;return e.FS_createPath!==void 0&&e.FS_createDataFile!==void 0&&e.FS_preloadFile!==void 0&&e.FS_unlink!==void 0}createPath(e,t=!0,n=!0){return this._module.FS_createPath(`/`,e,t,n)}createDataFile(e,t,n=!0,r=!0,i=!0){return this._module.FS_createDataFile(`/`,e,t,n,r,i)}preloadFile(e,t,n=!0,r=!0,i=!1,a=!0,o=!1){return this._module.FS_preloadFile(`/`,e,t,n,r,i,a,o)}unlink(e){return this._module.FS_unlink(e)}},Nt=4294967295,Pt=class e{_mainModule;_zstdClass;_zstd;_compressionLevel;_decompressFrameCompleted=!1;_decompressRemaining=0;_decompressSawInput=!1;constructor(e){this._mainModule=new At(e),this._zstdClass=e.zstd,this._zstd=new this._zstdClass,this._compressionLevel=this._zstdClass.defaultCLevel()}static load(){if(!jt){let t=Je().then(n=>{let r=new e(n);return jt===t&&(Mt=r),r});jt=t}return jt}static unload(){Ye(),jt?.then(e=>{e?._zstd?.delete()}),jt=void 0,Mt=void 0}dispose(){Mt===this&&e.unload()}[Symbol.dispose](){this.dispose()}copyHeap(e){return this._mainModule.heapView(e).slice()}mallocChecked(e,t){Xe(e,t);let n=this._mainModule.malloc(e);if(!n.ptr)throw this._mainModule.free(n),Error(`Failed to allocate ${e} bytes for ${t}`);return n}throwStreamError(e,t){throw Error(`${e} failed: ${t.errorName||`unknown error`}`)}ensureStreamOk(e,t){t.error&&this.throwStreamError(e,t)}version(){return this._zstdClass.version()}reset(){let e=this._zstd.reset();this.ensureStreamOk(`reset`,e),this._decompressFrameCompleted=!1,this._decompressRemaining=0,this._decompressSawInput=!1}resetCompression(e){e!==void 0&&(this._compressionLevel=e);let t=this._zstd.resetCompression(this._compressionLevel);this.ensureStreamOk(`resetCompression`,t)}resetDecompression(){let e=this._zstd.resetDecompression();this.ensureStreamOk(`resetDecompression`,e),this._decompressFrameCompleted=!1,this._decompressRemaining=0,this._decompressSawInput=!1}setCompressionLevel(e){let t=this._zstd.setCompressionLevel(e);this.ensureStreamOk(`setCompressionLevel`,t),this._compressionLevel=e}compress(e,t=this.defaultCLevel()){Xe(e.length,`compress input`);let n=this._mainModule.dataToHeap(e);try{if(!n.ptr&&e.length>0)throw Error(`Failed to allocate compress input buffer`);let r=this._zstdClass.compressBound(e.length),i=this.mallocChecked(r,`compress output`);try{if(i.size=this._zstdClass.compress(i.ptr,r,n.ptr,n.size,t),this._zstdClass.isError(i.size))throw Error(`compress failed: ${this._zstdClass.getErrorName(i.size)}`);return this.copyHeap(i)}finally{this._mainModule.free(i)}}finally{this._mainModule.free(n)}}compressChunk(e){if(Xe(e.length,`compressChunk input`),e.length===0)return new Uint8Array;let t=this._mainModule.dataToHeap(e);try{if(!t.ptr)throw Error(`Failed to allocate compressChunk input buffer`);let n=this._zstdClass.CStreamOutSize(),r=[],i=0;for(;i<e.length;){let a=this.mallocChecked(n,`compressChunk output`);try{let o=this._zstd.compressChunk(a.ptr,n,t.ptr+i,e.length-i);if(this.ensureStreamOk(`compressChunk`,o),o.consumed===0&&o.produced===0)throw Error(`compressChunk failed: no progress while consuming input`);i+=o.consumed,o.produced>0&&(a.size=o.produced,r.push(this.copyHeap(a)))}finally{this._mainModule.free(a)}}return Ze(r)}finally{this._mainModule.free(t)}}compressEnd(){let e=this._zstdClass.CStreamOutSize(),t=[],n=1;for(;n!==0;){let r=this.mallocChecked(e,`compressEnd output`);try{let i=this._zstd.compressEnd(r.ptr,e);if(this.ensureStreamOk(`compressEnd`,i),i.produced===0&&i.remaining!==0)throw Error(`compressEnd failed: no progress while finishing stream`);n=i.remaining,i.produced>0&&(r.size=i.produced,t.push(this.copyHeap(r)))}finally{this._mainModule.free(r)}}return Ze(t)}frameContentSize(e){return this._zstdClass.getFrameContentSize(e.ptr,e.size)}decompress(e){Xe(e.length,`decompress input`);let t=this._mainModule.dataToHeap(e);try{if(!t.ptr&&e.length>0)throw Error(`Failed to allocate decompress input buffer`);let n=this.frameContentSize(t);if(n.error)throw Error(`Failed to get frame content size: ${n.errorName}`);let r=n.known;if(r){let e=this._zstdClass.findFrameCompressedSize(t.ptr,t.size);if(this._zstdClass.isError(e))throw Error(`Failed to find frame compressed size: ${this._zstdClass.getErrorName(e)}`);e<t.size&&(r=!1)}if(r){let e=this.mallocChecked(n.size,`decompress output`);try{if(e.size=this._zstdClass.decompress(e.ptr,n.size,t.ptr,t.size),this._zstdClass.isError(e.size))throw Error(`decompress failed: ${this._zstdClass.getErrorName(e.size)}`);return this.copyHeap(e)}finally{this._mainModule.free(e)}}}finally{this._mainModule.free(t)}return this.decompressViaStreaming(e)}decompressViaStreaming(e){this.resetDecompression();let t=this.decompressChunk(e);return this.decompressEnd(),t}decompressChunk(e){if(Xe(e.length,`decompressChunk input`),e.length===0)return new Uint8Array;this._decompressSawInput=!0;let t=this._mainModule.dataToHeap(e);try{if(!t.ptr)throw Error(`Failed to allocate decompressChunk input buffer`);let n=this._zstdClass.DStreamOutSize(),r=[],i=0,a=!1;for(;i<e.length||a;){let o=this.mallocChecked(n,`decompressChunk output`);try{let s=i<e.length?e.length-i:0,c=s>0?t.ptr+i:0,l=this._zstd.decompressChunk(o.ptr,n,c,s);if(this.ensureStreamOk(`decompressChunk`,l),l.consumed===0&&l.produced===0){if(s===0){l.remaining>0&&(this._decompressRemaining=l.remaining);break}throw Error(`decompressChunk failed: no progress while consuming input`)}i+=l.consumed,a=l.produced===n&&l.remaining!==0,l.produced>0&&(o.size=l.produced,r.push(this.copyHeap(o))),l.remaining===0?(this._decompressFrameCompleted=!0,this._decompressRemaining=0):this._decompressRemaining=l.remaining}finally{this._mainModule.free(o)}}return Ze(r)}finally{this._mainModule.free(t)}}decompressEnd(){if(!this._decompressSawInput)throw Error(`decompressEnd failed: empty compressed input is not a completed frame`);if(!this._decompressFrameCompleted||this._decompressRemaining!==0)throw Error(`decompressEnd failed: truncated Zstandard input`)}defaultCLevel(){return this._zstdClass.defaultCLevel()}minCLevel(){return this._zstdClass.minCLevel()}maxCLevel(){return this._zstdClass.maxCLevel()}}}));let It={design:`fig-kiwi`,board:`fig-jam.`,slides:`fig-deck`};function Lt(e){let t=new TextDecoder().decode(e.slice(0,8));return t===It.design?`design`:t===It.board?`board`:t===It.slides?`slides`:null}function Rt(e){return e.length>=4&&e[0]===40&&e[1]===181&&e[2]===47&&e[3]===253}function zt(){return globalThis.Bun?.zstdCompressSync}function Bt(){return globalThis.Bun?.zstdDecompressSync}function Vt(){let{process:e}=globalThis;return e?.getBuiltinModule?.(`node:zlib`)?.inflateRawSync}let Ht=e=>zt()?.(e)??xe(e),Ut,Wt;function Gt(){return Wt??=Promise.resolve().then(()=>(Ft(),We)).then(({Zstd:e})=>e.load()).then(e=>Ut=e).catch(e=>{throw Wt=void 0,e}),Wt}async function Kt(e=3){let t=await Gt();return n=>t.compress(n,e)}async function qt(e=3){let t=zt();return t?n=>t(n,{level:e}):Kt(e)}async function Jt(){return Bt()||await Gt(),$t}function Yt(e){try{let t=Vt();return t?Xt(t(e)):Se(e)}catch{throw Error(`Failed to decompress fig-kiwi data`)}}function Xt(e){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}function Zt(e){let t=Bt();if(t)return Xt(t(e));if(!Ut)throw Error(`Zstd is not loaded: await loadFigDataDecompressor() before reading`);return Ut.decompress(e)}function Qt(e){if(!Lt(e))return null;let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=12,r=[];for(;n<e.length;){let i=t.getUint32(n,!0);n+=4,r.push(e.slice(n,n+i)),n+=i}return r.length>=2?r:null}function $t(e){return Rt(e)?Zt(e):Yt(e)}function en(e,t,n=101,r=Ht,i=`design`){let a=r(t),o=16+e.length+4+a.length,s=new Uint8Array(o),c=new DataView(s.buffer);s.set(new TextEncoder().encode(It[i]),0),c.setUint32(8,n,!0);let l=12;return c.setUint32(l,e.length,!0),l+=4,s.set(e,l),l+=e.length,c.setUint32(l,a.length,!0),l+=4,s.set(a,l),s}function tn(e){return e instanceof Error?e.message:String(e)}let nn=()=>({emit(e,...t){for(let n=this.events[e]||[],r=0,i=n.length;r<i;r++)n[r](...t)},events:{},on(e,t){return(this.events[e]||=[]).push(t),()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}});var rn=class extends AggregateError{committed=!0;constructor(e){super(e,`Committed graph event delivery failed`),this.name=`CommittedGraphEventError`}},an=class{delegate=nn();buffers=[];get events(){return this.delegate.events}set events(e){this.delegate.events=e}on(e,t){return this.delegate.on(e,t)}emit(e,...t){let n=this.buffers.at(-1);n?n.push(()=>this.delegate.emit(e,...t)):this.delegate.emit(e,...t)}batch(e){let t=[];this.buffers.push(t);let n;try{n=e()}catch(e){throw this.buffers.pop(),e}this.buffers.pop();let r=this.buffers.at(-1);if(r)for(let e of t)r.push(e);else{let e=[];for(let n of t)try{n()}catch(t){e.push(t)}if(e.length)throw new rn(e)}return n}};function on(e){return Object.getOwnPropertySymbols(e).filter(t=>Object.prototype.propertyIsEnumerable.call(e,t))}function sn(e){return e==null?e===void 0?`[object Undefined]`:`[object Null]`:Object.prototype.toString.call(e)}let cn=`[object Object]`,ln=typeof globalThis==`object`&&globalThis||typeof window==`object`&&window||typeof self==`object`&&self||typeof global==`object`&&global||(function(){return this})();function un(e){return ln.Buffer!==void 0&&ln.Buffer.isBuffer(e)}function dn(e){if(!e||typeof e!=`object`)return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype||Object.getPrototypeOf(t)===null?Object.prototype.toString.call(e)===`[object Object]`:!1}function fn(e){let t={},n=Object.keys(e);for(let r=0;r<n.length;r++){let i=n[r],a=e[i];t[a]=i}return t}function pn(e,t){let n={},r=Object.keys(e);for(let i=0;i<r.length;i++){let a=r[i],o=e[a];n[t(o,a,e)]=o}return n}function mn(e,t){let n={},r=Object.keys(e);for(let i=0;i<r.length;i++){let a=r[i],o=e[a];n[a]=t(o,a,e)}return n}function hn(e,t){let n={...e};for(let e=0;e<t.length;e++){let r=t[e];delete n[r]}return n}function gn(e,t){let n={},r=Object.keys(e);for(let i=0;i<r.length;i++){let a=r[i],o=a,s=e[o];t(s,a)||(n[o]=s)}return n}function _n(e,t){let n={};for(let r=0;r<t.length;r++){let i=t[r];Object.hasOwn(e,i)&&(n[i]=e[i])}return n}function vn(e,t){let n={},r=Object.keys(e);for(let i=0;i<r.length;i++){let a=r[i],o=a,s=e[o];t(s,a)&&(n[o]=s)}return n}function yn(e){return dn(e)&&Object.keys(e).length===0}function bn(e,t){return e===t||Number.isNaN(e)&&Number.isNaN(t)}function xn(e,t,n){return Sn(e,t,void 0,void 0,void 0,void 0,n)}function Sn(e,t,n,r,i,a,o){let s=o(e,t,n,r,i,a);if(s!==void 0)return s;if(typeof e==typeof t)switch(typeof e){case`bigint`:case`string`:case`boolean`:case`symbol`:case`undefined`:return e===t;case`number`:return e===t||Object.is(e,t);case`function`:return e===t;case`object`:return Cn(e,t,a,o)}return Cn(e,t,a,o)}function Cn(e,t,n,r){if(Object.is(e,t))return!0;let i=sn(e),a=sn(t);if(i===`[object Arguments]`&&(i=cn),a===`[object Arguments]`&&(a=cn),i!==a)return!1;switch(i){case`[object String]`:return e.toString()===t.toString();case`[object Number]`:return bn(e.valueOf(),t.valueOf());case`[object Boolean]`:case`[object Date]`:case`[object Symbol]`:return Object.is(e.valueOf(),t.valueOf());case`[object RegExp]`:return e.source===t.source&&e.flags===t.flags;case`[object Function]`:return e===t}n??=new Map;let o=n.get(e),s=n.get(t);if(o!=null&&s!=null)return o===t;n.set(e,t),n.set(t,e);try{switch(i){case`[object Map]`:if(e.size!==t.size)return!1;for(let[i,a]of e.entries())if(!t.has(i)||!Sn(a,t.get(i),i,e,t,n,r))return!1;return!0;case`[object Set]`:{if(e.size!==t.size)return!1;let i=Array.from(e.values()),a=Array.from(t.values());for(let o=0;o<i.length;o++){let s=i[o],c=a.findIndex(i=>Sn(s,i,void 0,e,t,n,r));if(c===-1)return!1;a.splice(c,1)}return!0}case`[object Array]`:case`[object Uint8Array]`:case`[object Uint8ClampedArray]`:case`[object Uint16Array]`:case`[object Uint32Array]`:case`[object BigUint64Array]`:case`[object Int8Array]`:case`[object Int16Array]`:case`[object Int32Array]`:case`[object BigInt64Array]`:case`[object Float32Array]`:case`[object Float64Array]`:if(un(e)!==un(t)||e.length!==t.length)return!1;for(let i=0;i<e.length;i++)if(!Sn(e[i],t[i],i,e,t,n,r))return!1;return!0;case`[object ArrayBuffer]`:return e.byteLength===t.byteLength&&Cn(new Uint8Array(e),new Uint8Array(t),n,r);case`[object DataView]`:return e.byteLength!==t.byteLength||e.byteOffset!==t.byteOffset?!1:Cn(new Uint8Array(e),new Uint8Array(t),n,r);case`[object Error]`:return e.name===t.name&&e.message===t.message;case cn:{if(!(Cn(e.constructor,t.constructor,n,r)||dn(e)&&dn(t)))return!1;let i=[...Object.keys(e),...on(e)],a=[...Object.keys(t),...on(t)];if(i.length!==a.length)return!1;for(let a=0;a<i.length;a++){let o=i[a],s=e[o];if(!Object.hasOwn(t,o))return!1;let c=t[o];if(!Sn(s,c,o,e,t,n,r))return!1}return!0}default:return!1}}finally{n.delete(e),n.delete(t)}}function wn(){}function P(e,t){return xn(e,t,wn)}function Tn(e){return e===void 0}let En=new Set(`width.height.minWidth.maxWidth.minHeight.maxHeight.x.y.cornerRadius.topLeftRadius.topRightRadius.bottomLeftRadius.bottomRightRadius.strokeWeight.borderTopWeight.borderBottomWeight.borderLeftWeight.borderRightWeight.fontSize.letterSpacing.lineHeight.paddingLeft.paddingRight.paddingTop.paddingBottom.itemSpacing.counterAxisSpacing.gridRowGap.gridColumnGap`.split(`.`)),Dn=new Set([`opacity`,`rotation`,...En]);function On(e){return Dn.has(e)}let kn=new Set([`text`,`fontFamily`]),An=[`STRING`,`FLOAT`],jn=new Set([`visible`]),Mn=[`BOOLEAN`,`STRING`],Nn=/^(fills|strokes)\/(\d+)\/color$/;function Pn(e){if(!e.endsWith(`/color`))return null;let t=Nn.exec(e);return t?{list:t[1]===`fills`?`fills`:`strokes`,index:Number(t[2])}:null}let Fn=[`color`,`radius`,`spread`,`offsetX`,`offsetY`],In=/^effects\/(\d+)\/(color|radius|spread|offsetX|offsetY)$/,Ln=[`radius`];function Rn(e,t){return`effects/${e}/${t}`}function zn(e){if(!e.startsWith(`effects/`))return null;let t=In.exec(e);return t?{index:Number(t[1]),property:t[2]}:null}function Bn(e,t){return pn(e,(e,n)=>{let r=zn(n);return r&&r.index>=t?Rn(r.index+1,r.property):n})}function Vn(e){return e===`DROP_SHADOW`||e===`INNER_SHADOW`?Fn:Ln}function Hn(e){return e===`color`?`COLOR`:`FLOAT`}function Un(e,t){let n=zn(t),r=n&&e.effects.at(n.index);return!r||Vn(r.type).includes(n.property)}function Wn(e,t,n){let r=e[t].length,i=Object.keys(e.boundVariables).filter(n=>{if(n===t)return!0;if(!n.startsWith(`${t}/`))return!1;let i=Number.parseInt(n.split(`/`)[1]??``,10);return Number.isNaN(i)||i<0||i>=r?!0:t===`effects`&&!Un(e,n)});i.length!==0&&(e.boundVariables=hn(e.boundVariables,i),n.boundVariables={...e.boundVariables})}function Gn(e){return e.type===`COMPONENT`||e.type===`COMPONENT_SET`}var Kn=class{nodes;ids=new Set;indexed=null;constructor(e){this.nodes=e}changed(e){this.indexed&&Gn(e)&&this.ids.add(e.id)}invalidate(){this.indexed=null}components(){let e=this.current();return[...this.ids].flatMap(t=>{let n=e.get(t);return n&&Gn(n)?[n]:[]})}current(){let e=this.nodes();if(this.indexed!==e){this.ids.clear();for(let t of e.values())Gn(t)&&this.ids.add(t.id);this.indexed=e}return e}};function qn(e,t,n,r,i){let a=1-i,o=a*a*a,s=3*a*a*i,c=3*a*i*i,l=i*i*i;return{x:o*e.x+s*t.x+c*n.x+l*r.x,y:o*e.y+s*t.y+c*n.y+l*r.y}}function Jn(e,t,n,r){let i=-e+3*t-3*n+r,a=2*(e-2*t+n),o=-e+t,s=1e-12,c=[];if(Math.abs(i)<s){if(Math.abs(a)>s){let e=-o/a;e>0&&e<1&&c.push(e)}return c}let l=a*a-4*i*o;if(l<0)return c;let u=Math.sqrt(l),d=(-a+u)/(2*i),f=(-a-u)/(2*i);return d>0&&d<1&&c.push(d),f>0&&f<1&&Math.abs(f-d)>s&&c.push(f),c}function Yn(e){let{vertices:t,segments:n}=e;if(t.length===0)return{x:0,y:0,width:0,height:0};let[r,i,a,o]=[1/0,1/0,-1/0,-1/0],s=({x:e,y:t})=>{r=Math.min(r,e),i=Math.min(i,t),a=Math.max(a,e),o=Math.max(o,t)};for(let e of t)s(e);for(let e of n){let n=t[e.start],r=t[e.end],i={x:n.x+e.tangentStart.x,y:n.y+e.tangentStart.y},a={x:r.x+e.tangentEnd.x,y:r.y+e.tangentEnd.y};for(let e of[...Jn(n.x,i.x,a.x,r.x),...Jn(n.y,i.y,a.y,r.y)])s(qn(n,i,a,r,e))}return{x:r,y:i,width:a-r,height:o-i}}function Xn(e,t){if(e.length===0)return{runs:[],closed:!1};let n=t[e[0]],r=e.length>1?t[e[1]]:null,i=r?.start===n.start||r?.end===n.start,a=r?.start===n.end||r?.end===n.end,o=!r||a||!i?n.start:n.end,s=o,c={start:o,segments:[]},l=[c];for(let n of e){let e=t[n];e.start===s||e.end===s||(c={start:e.start,segments:[]},l.push(c),s=e.start),c.segments.push(n),s=e.start===s?e.end:e.start}return{runs:l,closed:l.length===1&&s===o}}function Zn(e,t,n,r){let i=e;for(let e of t){let t=n[e],a=t.start===i;i=a?t.end:t.start,r(e,a)}}function Qn(e,t,n){let r=e.segments[t],i=n===`start`,a=i?r.tangentStart:r.tangentEnd;if(a.x!==0||a.y!==0)return a;let o=e.vertices[i?r.start:r.end],s=e.vertices[i?r.end:r.start],c=i?r.tangentEnd:r.tangentStart,l={x:s.x+c.x-o.x,y:s.y+c.y-o.y};return l.x!==0||l.y!==0?l:{x:s.x-o.x,y:s.y-o.y}}function $n(e){if(e.length===0)return[];let t=new Map;for(let n=0;n<e.length;n++){let r=e[n],i=t.get(r.start)??[];i.push(n),t.set(r.start,i);let a=t.get(r.end)??[];a.push(n),t.set(r.end,a)}let n=new Set,r=[],i=[...[...t.entries()].filter(([,e])=>e.length===1).map(([e])=>e),...e.map(e=>e.start)];for(let a of i){let i=a,o=[];for(;;){let r=t.get(i);if(!r)break;let a=r.find(e=>!n.has(e));if(a===void 0)break;n.add(a),o.push(a);let s=e[a];i=s.start===i?s.end:s.start}let s=o.length===1?e[o[0]].start:a;o.length>0&&r.push({start:s,segments:o})}return r}function er(e,t){let n=new Map,r=(e,t)=>{let r=n.get(e);r?r.push(t):n.set(e,[t])};for(let[n,i]of e.entries())t&&!t(n)||(r(i.start,n),i.end!==i.start&&r(i.end,n));return n}function tr(e,t,n){return Qn(e,t,e.segments[t].start===n?`start`:`end`)}function nr(e){let t=[];for(let[n,r]of er(e.segments))r.length===2&&t.push([n,r[0],r[1]]);if(e.regions.length<2)return t;let n=new Set(e.regions.flatMap(e=>e.loops.flat())),r=er(e.segments,t=>n.has(t)&&e.segments[t].start!==e.segments[t].end);for(let[n,i]of r){if(i.length<2)continue;let r=t=>{let r=tr(e,t,n);return Math.atan2(r.y,r.x)},a=i.toSorted((e,t)=>r(e)-r(t));for(let[e,r]of a.entries())t.push([n,r,a[(e+1)%a.length]])}return t}function rr(e){let t=0;for(let{start:n,end:r}of e)t=Math.max(t,n+1,r+1);let n=new Int32Array(t),r=new Int32Array(t),i=new Int32Array(t),a=(e,t)=>{let a=n[e]++;a===0?r[e]=t:a===1&&(i[e]=t)};for(let t=0;t<e.length;t++){let{start:n,end:r}=e[t];a(n,t),r!==n&&a(r,t)}return(e,t)=>{if(n[e]===2)return r[e]===t?i[e]:r[e]}}function ir(e,t){let n=new Uint8Array(e.length),r=t??rr(e),i=(t,i,a)=>{for(;;){let o=r(t,i);if(o===void 0||n[o]===1)return t;n[o]=1,a.push(o);let s=e[o];t=s.start===t?s.end:s.start,i=o}},a=[],o=[];for(let t=0;t<e.length;t++){if(n[t]===1)continue;n[t]=1;let r=e[t],s=[t],c=i(r.end,t,s);if(c===r.start){a.push({start:r.start,segments:s,closed:!0});continue}o.length=0;let l=i(r.start,t,o),u=o.length===0?s:o.reverse().concat(s);a.push({start:l,segments:u,closed:l===c})}return a}let ar=5/Math.sqrt(3),or=8/3,sr=Math.PI/4,cr=Math.max(5,Math.hypot(5,ar),or),lr=new Set([`ARROW_LINES`,`ARROW_EQUILATERAL`,`TRIANGLE_FILLED`,`DIAMOND_FILLED`,`CIRCLE_FILLED`]);function ur(e){return e!==void 0&&lr.has(e)}function dr(e,t,n){let r=n?.vertices.some(e=>ur(e.strokeCap))??!1,i=0;for(let n of e??[])n.visible&&(r||ur(n.cap??t))&&(i=Math.max(i,cr*n.weight));return i}function fr(e,t){return e.strokeCap??t}function pr(e,t){let n=Array.from({length:e.vertices.length},()=>0);for(let t of e.segments)n[t.start]++,n[t.end]++;let r=[];return e.segments.forEach((i,a)=>{for(let o of[`start`,`end`]){let s=e.vertices[i[o]];n[i[o]]===1&&r.push({segment:a,side:o,cap:fr(s,t)})}}),r}let mr=.001;function hr(e){return Math.abs(e.x)<=mr&&Math.abs(e.y)<=mr?{x:0,y:0}:e}function gr(e){return{...e,tangentStart:hr(e.tangentStart),tangentEnd:hr(e.tangentEnd)}}function _r(e,t,n){let r=gr(e.segments[t]),i=Qn({vertices:e.vertices,segments:[r]},0,n);return i.x===0&&i.y===0?null:Math.atan2(-i.y,-i.x)}function vr(e,t){let n=[];for(let{segment:r,side:i,cap:a}of pr(e,t)){if(!ur(a))continue;let t=_r(e,r,i);if(t===null)continue;let{x:o,y:s}=e.vertices[e.segments[r][i]];n.push({x:o,y:s,angle:t,cap:a})}return n}function yr({segments:e},t,{segment:n,side:r}){let i=e[n][r===`start`?`end`:`start`],a=(t.get(i)??[]).filter(e=>e!==n);if(a.length!==1)return null;let[o]=a,{start:s,end:c}=e[o];return s===c?null:{segment:o,side:s===i?`start`:`end`}}function br(e,t){let n=_r(e,t.segment,t.side);if(n!==null)return n;let r=er(e.segments),i=yr(e,r,t);for(;i;){let t=_r(e,i.segment,i.side);if(t!==null)return t;i=yr(e,r,i)}return null}function xr(e,t,n){if(!n)return 0;let r=(e??[]).filter(e=>e.visible),i=e=>(e.cap??t)===`SQUARE`;if(!n.vertices.some(e=>e.strokeCap===`SQUARE`)&&!r.some(i))return 0;let a=0,o=0;for(let e of pr(n,`NONE`)){let t=n.vertices[n.segments[e.segment][e.side]].strokeCap;if(t!==void 0&&t!==`SQUARE`)continue;let r=br(n,e);if(r===null)continue;let i=Math.abs(Math.cos(r))+Math.abs(Math.sin(r));t===`SQUARE`?a=Math.max(a,i):o=Math.max(o,i)}let s=0;for(let e of r){let t=i(e)?Math.max(a,o):a;s=Math.max(s,t*e.weight/2)}return s}function Sr(e,t,n,r){let{dir:i,perp:a}=wr(n),o=ar*r,s=e-5*r*i.x,c=t-5*r*i.y;return[{x:e,y:t},{x:s-o*a.x,y:c-o*a.y},{x:s+o*a.x,y:c+o*a.y}]}function Cr(e,t,n,r){let i=4.5*r,a={x:e,y:t},o=n=>({from:a,to:{x:e+i*Math.cos(n),y:t+i*Math.sin(n)}});return[o(n+Math.PI-sr),o(n+Math.PI+sr)]}function wr(e){let t={x:Math.cos(e),y:Math.sin(e)};return{dir:t,perp:{x:-t.y,y:t.x}}}function Tr(e,t,n,r){let{dir:i,perp:a}=wr(n),o={x:e-5*r*i.x,y:t-5*r*i.y},s=(e,t)=>({x:e.x+t*a.x,y:e.y+t*a.y}),c=ar*r;return[s(o,r/2),s({x:e,y:t},c),s({x:e,y:t},-c),s(o,-r/2)]}function Er(e,t,n,r){let{dir:i,perp:a}=wr(n),o=ar*r;return[{x:e+o*i.x,y:t+o*i.y},{x:e+o*a.x,y:t+o*a.y},{x:e-o*i.x,y:t-o*i.y},{x:e-o*a.x,y:t-o*a.y}]}function Dr(e){return or*e}function Or(e){return e===`TRIANGLE_FILLED`||e===`ARROW_EQUILATERAL`}function kr(e,t){return e.vertices.some(e=>Or(fr(e,t)))}function Ar(e,t,n,r,i=!1){let a=Math.hypot(e,t);if(a===0)return{start:{x:0,y:0},end:{x:0,y:0}};let o=e/a,s=t/a,c=r===void 0||r===`NONE`||r===`ARROW_EQUILATERAL`?0:(i?n:Math.min(n,a))/2,l={x:s*n/2,y:-o*n/2};return{start:{x:o*c+l.x,y:s*c+l.y},end:{x:e-o*c+l.x,y:t-s*c+l.y}}}let jr=()=>[1,0,0,0,1,0,0,0,1],Mr=(e,t)=>[e[0]*t[0]+e[1]*t[3]+e[2]*t[6],e[0]*t[1]+e[1]*t[4]+e[2]*t[7],e[0]*t[2]+e[1]*t[5]+e[2]*t[8],e[3]*t[0]+e[4]*t[3]+e[5]*t[6],e[3]*t[1]+e[4]*t[4]+e[5]*t[7],e[3]*t[2]+e[4]*t[5]+e[5]*t[8],e[6]*t[0]+e[7]*t[3]+e[8]*t[6],e[6]*t[1]+e[7]*t[4]+e[8]*t[7],e[6]*t[2]+e[7]*t[5]+e[8]*t[8]],Nr=(...e)=>{if(e.length===0)return jr();let t=e[0].slice();for(let n=1;n<e.length;n++)t=Mr(t,e[n]);return t},Pr=(e,t)=>[1,0,e,0,1,t,0,0,1],Fr=(e,t=0,n=0)=>{let r=Math.sin(e),i=Math.cos(e);return[i,-r,r*n+(1-i)*t,r,i,-r*t+(1-i)*n,0,0,1]},Ir=(e,t,n=0,r=0)=>[e,0,n-e*n,0,t,r-t*r,0,0,1],Lr=e=>{let t=e[0]*e[4]*e[8]+e[1]*e[5]*e[6]+e[2]*e[3]*e[7]-e[2]*e[4]*e[6]-e[1]*e[3]*e[8]-e[0]*e[5]*e[7];return t?[(e[4]*e[8]-e[5]*e[7])/t,(e[2]*e[7]-e[1]*e[8])/t,(e[1]*e[5]-e[2]*e[4])/t,(e[5]*e[6]-e[3]*e[8])/t,(e[0]*e[8]-e[2]*e[6])/t,(e[2]*e[3]-e[0]*e[5])/t,(e[3]*e[7]-e[4]*e[6])/t,(e[1]*e[6]-e[0]*e[7])/t,(e[0]*e[4]-e[1]*e[3])/t]:null},Rr=(e,t)=>{if(t.length%2)throw Error(`mapPoints requires even length [x,y,...].`);let n=t.slice();for(let t=0;t<n.length;t+=2){let r=n[t],i=n[t+1],a=e[6]*r+e[7]*i+e[8],o=e[0]*r+e[1]*i+e[2],s=e[3]*r+e[4]*i+e[5];n[t]=o/a,n[t+1]=s/a}return n},F={identity:jr,multiply:Nr,translated:Pr,rotated:Fr,scaled:Ir,invert:Lr,mapPoints:Rr,mapPoint:(e,t)=>{let n=Rr(e,[t.x,t.y]);return{x:n[0],y:n[1]}},fromAffine:e=>[e.m00,e.m01,e.m02,e.m10,e.m11,e.m12,0,0,1],toAffine:([e,t,n,r,i,a])=>({m00:e,m01:t,m02:n,m10:r,m11:i,m12:a})};function zr(e){return e.visible&&e.opacity>0}function Br(e){return zr(e)?e.gradientStops?e.gradientStops.some(e=>e.color.a>0):e.type!==`SOLID`||e.color.a>0:!1}function Vr(e,t,n,r=4){let i=1,a=(t,a,o)=>{if((e.vertices[t].strokeJoin??n??`MITER`)!==`MITER`)return;let s=Kr(a,o);s<=r&&(i=Math.max(i,s))};return t?Hr(e,a):Ur(e,a),i}function Hr(e,t){for(let n of ir(e.segments))Wr(e,n,n.closed,t)}function Ur(e,t){for(let[n,r,i]of nr(e))t(n,tr(e,r,n),tr(e,i,n));for(let n of e.regions)for(let r of n.loops){let{runs:n,closed:i}=Xn(r,e.segments);for(let r of n)Wr(e,r,i,t)}}function Wr(e,{start:t,segments:n},r,i){if(n.length<2&&!r)return;let a=!0,o=-1,s=!0;Zn(t,n,e.segments,(t,n)=>{o===-1?a=n:Gr(e,o,s,t,n,i),o=t,s=n}),r&&o!==-1&&Gr(e,o,s,n[0],a,i)}function Gr(e,t,n,r,i,a){let o=e.segments[r];a(i?o.start:o.end,Qn(e,t,n?`end`:`start`),Qn(e,r,i?`start`:`end`))}function Kr(e,t){let n=Math.hypot(e.x,e.y)*Math.hypot(t.x,t.y);if(n===0)return 1;let r=Math.acos(Math.max(-1,Math.min(1,(e.x*t.x+e.y*t.y)/n)));return 1/Math.sin(r/2)}function qr(e,t){return t===1?e:Math.fround(Math.fround(e)*Math.fround(t))}function Jr(e,t){return t.reduce(qr,e)}function Yr(e,t){return xn(e,t,(e,t)=>typeof e==`number`&&typeof t==`number`?Math.fround(e)===Math.fround(t):void 0)}let Xr={value:0,unit:`PERCENT`};function Zr(e,t){return e.unit===`PIXELS`?e.value:e.value/100*t}function Qr(e,t){return e?Zr(e,t):null}function $r(e){return{value:e,unit:`PIXELS`}}function ei(e){return{value:e,unit:`PERCENT`}}function ti(e,t){return e.unit===`PIXELS`?$r(qr(e.value,t)):e}4/3*(Math.SQRT2-1);let ni=2*Math.PI;function ri(e,t){return ni-Math.abs(t-e)<.001}function ii(){return{minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0}}function ai(e,t,n){e.minX=Math.min(e.minX,t),e.minY=Math.min(e.minY,n),e.maxX=Math.max(e.maxX,t),e.maxY=Math.max(e.maxY,n)}function oi(e,t){ai(e,t.x,t.y),ai(e,t.x+t.width,t.y+t.height)}function si(e){return{x:e.minX,y:e.minY,width:e.maxX-e.minX,height:e.maxY-e.minY}}function ci(e){return e.minX===1/0?{x:0,y:0,width:0,height:0}:si(e)}function li(e,t){let n=t.x+t.width,r=t.y+t.height,i=F.mapPoints(e,[t.x,t.y,n,t.y,n,r,t.x,r]),a=ii();for(let e=0;e<i.length;e+=2)ai(a,i[e],i[e+1]);return a}function ui(e){let t=ii();for(let n of e)oi(t,n);return ci(t)}function di(e){let t=e.width/2,n=e.height/2,r=e.width/2,i=e.height/2,a=Math.max(3,e.pointCount),o=e.type===`STAR`,s=o?e.starInnerRadius:1,c=o?a*2:a,l=-Math.PI/2;return Array.from({length:c},(e,a)=>{let u=l+2*Math.PI*a/c,d=o&&a%2==1?s:1;return{x:t+r*d*Math.cos(u),y:n+i*d*Math.sin(u)}})}let fi=new Set([`FRAME`,`RECTANGLE`,`ROUNDED_RECTANGLE`,`COMPONENT`,`INSTANCE`,`SECTION`,`GROUP`,`SLIDE`]);function pi(e){return e.independentStrokeWeights===!0&&(!e.type||fi.has(e.type))}function mi(e){return[e.borderTopWeight,e.borderRightWeight,e.borderBottomWeight,e.borderLeftWeight]}function hi(e,t){return pi(e)?Math.max(e.borderTopWeight??0,e.borderRightWeight??0,e.borderBottomWeight??0,e.borderLeftWeight??0):t.weight}function gi(e,t,n,r){if(e.type!==`VECTOR`)return`outline`;if((n.dashPattern?.length??0)>0)return`dashed`;if(n.align!==`CENTER`)return`outline`;if(!((e.strokeGeometry?.length??0)>0)&&kr(t,n.cap??r??`NONE`))return`trimmed`;let i=(e.fills??[]).some(e=>e.visible);return(e.cornerRadius??0)===0&&!i?`runs`:`outline`}function _i(e,t,n,r){return n||t===`OUTSIDE`?e:t===`CENTER`||r?e/2:0}function vi(e,t,n,r){let i=r?.type===`LINE`,a=new Set(n?.regions.flatMap(e=>e.loops.flat())),o=n?.segments.some((e,t)=>!a.has(t))??!1,s=!n||n.regions.length>0,c=0;for(let a of e??[]){if(!a.visible)continue;let e=_i(hi(r??{},a),s?a.align:`CENTER`,i,o),l=n?Vr(n,gi(r??{},n,a,t)===`runs`,a.join??r?.strokeJoin,r?.strokeMiterLimit):1;c=Math.max(c,e*l)}let l=dr(e,t,n),u=xr(e,t,n);return Math.max(c,u,l>0&&i?l+c/2:l)}function yi(e,t){return e?t?{minX:Math.min(e.minX,t.minX),minY:Math.min(e.minY,t.minY),maxX:Math.max(e.maxX,t.maxX),maxY:Math.max(e.maxY,t.maxY)}:e:t}let bi={CLOSE:0,MOVE:1,LINE:2,QUAD:3,CUBIC:4};function xi(e){return e===bi.CLOSE?0:e===bi.MOVE||e===bi.LINE?1:e===bi.QUAD?2:e===bi.CUBIC?3:null}function Si(e,t){let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=[],i=0;for(;i<e.length;){let a=e[i],o=xi(a);if(o===null||i+1+o*8>e.length)return;i+=1,r.length=0;for(let e=0;e<o;e++)r.push(n.getFloat32(i+e*8,!0),n.getFloat32(i+e*8+4,!0));t(a,r,i),i+=o*8}}function Ci(e){let t=ii();for(let n of e)Si(n.commandsBlob,(e,n)=>{for(let e=0;e<n.length;e+=2)ai(t,n[e],n[e+1])});return t.minX===1/0?null:ci(t)}let wi=1e6,Ti={r:0,g:0,b:0,a:1},Ei={r:0,g:0,b:0,a:0},Di={refraction:0,depth:1,lightAngle:0,lightIntensity:0,dispersion:0},Oi={noiseType:`MONOTONE`,noiseSize:{x:1,y:1},density:0},ki={noiseSize:{x:1,y:1},clipToShape:!0},Ai={fill:`fillStyleId`,stroke:`strokeStyleId`,text:`textStyleId`,effect:`effectStyleId`,grid:`gridStyleId`},ji=Object.values(Ai);function Mi(e){let t=[];for(let n=0;n<e.length;n++){let r=e[n];r&&t.push(r)}return t}function Ni(e,t){let n={};for(let r=0;r<e.length;r++){let i=e[r],a=t(i,r,e);Object.hasOwn(n,a)||(n[a]=[]),n[a].push(i)}return n}function Pi(e){return Number.isNaN(e)?1:e===null?2:e===void 0?3:0}function Fi(e,t){let n=Pi(e),r=Pi(t);return n<r?-1:n>r?1:n===0?e<t?-1:+(e>t):0}function Ii(e,t,n){return n===`asc`?Fi(e,t):Fi(t,e)}function Li(e,t,n){return e.slice().sort((e,r)=>{let i=n.length;for(let a=0;a<t.length;a++){let o=i>a?n[a]:n[i-1],s=t[a],c=typeof s==`function`,l=Ii(c?s(e):e[s],c?s(r):r[s],o);if(l!==0)return l}return 0})}function Ri(e,t){let n=[],r=[];for(let i=0;i<e.length;i++){let a=e[i];t(a,i,e)?n.push(a):r.push(a)}return[n,r]}function zi(e,t){return Li(e,t,[`asc`])}function Bi(e){return[...new Set(e)]}function Vi(e,t){return Bi(e.concat(t))}let Hi=`interactions/`;function Ui(e){return`${Hi}${e}`}function Wi(e){return e.startsWith(Hi)?e.slice(13):void 0}let Gi={x1:.42,y1:0,x2:.58,y2:1},Ki={IN_CUBIC:{x1:.42,y1:0,x2:1,y2:1},EASE_IN:{x1:.42,y1:0,x2:1,y2:1},OUT_CUBIC:{x1:0,y1:0,x2:.58,y2:1},INOUT_CUBIC:Gi,LINEAR:{x1:0,y1:0,x2:1,y2:1},IN_BACK_CUBIC:{x1:.3,y1:-.05,x2:.7,y2:-.5},OUT_BACK_CUBIC:{x1:.45,y1:1.45,x2:.8,y2:1},INOUT_BACK_CUBIC:{x1:.7,y1:-.4,x2:.4,y2:1.4}},qi={GENTLE_SPRING:{stiffness:100,damping:15,mass:1},SPRING_PRESET_ONE:{stiffness:300,damping:20,mass:1},SPRING_PRESET_TWO:{stiffness:600,damping:15,mass:1},SPRING_PRESET_THREE:{stiffness:80,damping:20,mass:1}};function Ji(e){return typeof e==`object`&&`easing`in e}function Yi(e){if(e===`HOLD`)return{easing:e};if(e===`CUSTOM_CUBIC`)return{easing:e,bezier:{...Gi}};if(e===`CUSTOM_SPRING`||e===`SPRING`)return{easing:e,spring:Xi(0)};let t=qi[e];if(t)return{easing:e,spring:{...t}};let n=Ki[e];return n?{easing:e,bezier:{...n}}:{easing:e}}function Xi(e){return{stiffness:100,damping:20*(1-Math.min(1,Math.max(0,e))),mass:1}}function Zi(e,t){let{durationVariableId:n,easingVariableId:r,...i}=e,a=structuredClone(i),o=n===void 0?void 0:t(n),s=r===void 0?void 0:t(r);return o!==void 0&&(a.durationVariableId=o),s!==void 0&&(a.easingVariableId=s),a}let Qi={lang:void 0,message:void 0,abortEarly:void 0,abortPipeEarly:void 0};function $i(e){return e?{lang:e?.lang??void 0,message:e?.message,abortEarly:e?.abortEarly??void 0,abortPipeEarly:e?.abortPipeEarly??void 0}:Qi}function ea(e){let t=typeof e;return t===`string`?`"${e}"`:t===`number`||t===`bigint`||t===`boolean`?`${e}`:t===`object`||t===`function`?(e&&Object.getPrototypeOf(e)?.constructor?.name)??`null`:t}function I(e,t,n,r,i){let a=i&&`input`in i?i.input:n.value,o=i?.expected??e.expects??null,s=i?.received??ea(a),c={kind:e.kind,type:e.type,input:a,expected:o,received:s,message:`Invalid ${t}: ${o?`Expected ${o} but r`:`R`}eceived ${s}`,requirement:e.requirement,path:i?.path,issues:i?.issues,lang:r.lang,abortEarly:r.abortEarly,abortPipeEarly:r.abortPipeEarly},l=e.kind===`schema`,u=i?.message??e.message??(e.reference,c.lang,void 0)??(l?(c.lang,void 0):null)??r.message??(c.lang,void 0);u!==void 0&&(c.message=typeof u==`function`?u(c):u),l&&(n.typed=!1),n.issues?n.issues.push(c):n.issues=[c]}function ta(e,t){return e===t||Number.isNaN(e)&&Number.isNaN(t)}function na(e,t){return Object.prototype.hasOwnProperty.call(e,t)&&t!==`__proto__`&&t!==`prototype`&&t!==`constructor`}function ra(e,t){let n=[...new Set(e)];return n.length>1?`(${n.join(` ${t} `)})`:n[0]??`never`}function ia(e){return e[`~standard`]={version:1,vendor:`valibot`,validate:t=>e[`~run`]({value:t},$i())},e}var aa=class extends Error{constructor(e){super(e[0].message),this.name=`ValiError`,this.issues=e}};let oa=/^(?:0[hHxX])?[\da-fA-F]+$/u;function sa(e,t){return{kind:`validation`,type:`check`,reference:sa,async:!1,expects:null,requirement:e,message:t,"~run"(e,t){return e.typed&&!this.requirement(e.value)&&I(this,`input`,e,t),e}}}function ca(e){return{kind:`validation`,type:`finite`,reference:ca,async:!1,expects:null,requirement:Number.isFinite,message:e,"~run"(e,t){return e.typed&&!this.requirement(e.value)&&I(this,`finite`,e,t),e}}}function la(e,t){return{kind:`validation`,type:`gt_value`,reference:la,async:!1,expects:`>${e instanceof Date?e.toJSON():ea(e)}`,requirement:e,message:t,"~run"(e,t){return e.typed&&!(e.value>this.requirement)&&I(this,`value`,e,t,{received:e.value instanceof Date?e.value.toJSON():ea(e.value)}),e}}}function ua(e){return{kind:`validation`,type:`hexadecimal`,reference:ua,async:!1,expects:null,requirement:oa,message:e,"~run"(e,t){return e.typed&&!this.requirement.test(e.value)&&I(this,`hexadecimal`,e,t),e}}}function da(e){return{kind:`validation`,type:`integer`,reference:da,async:!1,expects:null,requirement:Number.isInteger,message:e,"~run"(e,t){return e.typed&&!this.requirement(e.value)&&I(this,`integer`,e,t),e}}}function fa(e,t){return{kind:`validation`,type:`length`,reference:fa,async:!1,expects:`${e}`,requirement:e,message:t,"~run"(e,t){return e.typed&&e.value.length!==this.requirement&&I(this,`length`,e,t,{received:`${e.value.length}`}),e}}}function pa(e,t){return{kind:`validation`,type:`max_length`,reference:pa,async:!1,expects:`<=${e}`,requirement:e,message:t,"~run"(e,t){return e.typed&&e.value.length>this.requirement&&I(this,`length`,e,t,{received:`${e.value.length}`}),e}}}function ma(e,t){return{kind:`validation`,type:`max_value`,reference:ma,async:!1,expects:`<=${e instanceof Date?e.toJSON():ea(e)}`,requirement:e,message:t,"~run"(e,t){return e.typed&&!(e.value<=this.requirement)&&I(this,`value`,e,t,{received:e.value instanceof Date?e.value.toJSON():ea(e.value)}),e}}}function ha(e,t){return{kind:`validation`,type:`min_length`,reference:ha,async:!1,expects:`>=${e}`,requirement:e,message:t,"~run"(e,t){return e.typed&&e.value.length<this.requirement&&I(this,`length`,e,t,{received:`${e.value.length}`}),e}}}function ga(e,t){return{kind:`validation`,type:`min_value`,reference:ga,async:!1,expects:`>=${e instanceof Date?e.toJSON():ea(e)}`,requirement:e,message:t,"~run"(e,t){return e.typed&&!(e.value>=this.requirement)&&I(this,`value`,e,t,{received:e.value instanceof Date?e.value.toJSON():ea(e.value)}),e}}}function _a(e){return{kind:`validation`,type:`non_empty`,reference:_a,async:!1,expects:`!0`,message:e,"~run"(e,t){return e.typed&&e.value.length===0&&I(this,`length`,e,t,{received:`0`}),e}}}function va(e,t){return{kind:`transformation`,type:`parse_json`,reference:va,config:e,message:t,async:!1,"~run"(e,t){try{e.value=JSON.parse(e.value,this.config?.reviver)}catch(n){if(n instanceof Error)I(this,`JSON`,e,t,{received:`"${n.message}"`}),e.typed=!1;else throw n}return e}}}function ya(e,t){return{kind:`validation`,type:`regex`,reference:ya,async:!1,expects:`${e}`,requirement:e,message:t,"~run"(e,t){return e.typed&&!this.requirement.test(e.value)&&I(this,`format`,e,t),e}}}function ba(e,t){return{kind:`validation`,type:`starts_with`,reference:ba,async:!1,expects:`"${e}"`,requirement:e,message:t,"~run"(e,t){return e.typed&&!e.value.startsWith(this.requirement)&&I(this,`start`,e,t,{received:`"${e.value.slice(0,this.requirement.length)}"`}),e}}}function xa(e){return{kind:`transformation`,type:`transform`,reference:xa,async:!1,operation:e,"~run"(e){return e.value=this.operation(e.value),e}}}function Sa(){return{kind:`transformation`,type:`trim`,reference:Sa,async:!1,"~run"(e){return e.value=e.value.trim(),e}}}let Ca={abortEarly:!0};function wa(e,t,n){return typeof e.fallback==`function`?e.fallback(t,n):e.fallback}function Ta(e,t){return ia({...e,fallback:t,"~run"(t,n){let r=e[`~run`](t,n);return r.issues?{typed:!0,value:wa(this,r,n)}:r}})}function Ea(e,t,n){return typeof e.default==`function`?e.default(t,n):e.default}function L(e,t){return ia({kind:`schema`,type:`array`,reference:L,expects:`Array`,async:!1,item:e,message:t,"~run"(e,t){let n=e.value;if(Array.isArray(n)){e.typed=!0,e.value=[];for(let r=0;r<n.length;r++){let i=n[r],a=this.item[`~run`]({value:i},t);if(a.issues){let o={type:`array`,origin:`value`,input:n,key:r,value:i};for(let t of a.issues)t.path?t.path.unshift(o):t.path=[o],e.issues?.push(t);if(e.issues||=a.issues,t.abortEarly){e.typed=!1;break}}a.typed||(e.typed=!1),e.value.push(a.value)}}else I(this,`type`,e,t);return e}})}function Da(e){return ia({kind:`schema`,type:`bigint`,reference:Da,expects:`bigint`,async:!1,message:e,"~run"(e,t){return typeof e.value==`bigint`?e.typed=!0:I(this,`type`,e,t),e}})}function Oa(e){return ia({kind:`schema`,type:`boolean`,reference:Oa,expects:`boolean`,async:!1,message:e,"~run"(e,t){return typeof e.value==`boolean`?e.typed=!0:I(this,`type`,e,t),e}})}function ka(e,t){return ia({kind:`schema`,type:`custom`,reference:ka,expects:`unknown`,async:!1,check:e,message:t,"~run"(e,t){return this.check(e.value)?e.typed=!0:I(this,`type`,e,t),e}})}function Aa(e){return ia({kind:`schema`,type:`lazy`,reference:Aa,expects:`unknown`,async:!1,getter:e,"~run"(e,t){return this.getter(e.value)[`~run`](e,t)}})}function ja(e,t){return ia({kind:`schema`,type:`literal`,reference:ja,expects:ea(e),async:!1,literal:e,message:t,"~run"(e,t){return ta(e.value,this.literal)?e.typed=!0:I(this,`type`,e,t),e}})}function R(e,t){return ia({kind:`schema`,type:`loose_object`,reference:R,expects:`Object`,async:!1,entries:e,message:t,"~run"(e,t){let n=e.value;if(n&&typeof n==`object`){e.typed=!0,e.value={};for(let r in this.entries){let i=this.entries[r],a=r in n;if(a||(i.type===`exact_optional`||i.type===`optional`||i.type===`nullish`)&&i.default!==void 0){let o=a?n[r]:Ea(i),s=i[`~run`]({value:o},t);if(s.issues){let i={type:`object`,origin:`value`,input:n,key:r,value:o};for(let t of s.issues)t.path?t.path.unshift(i):t.path=[i],e.issues?.push(t);if(e.issues||=s.issues,t.abortEarly){e.typed=!1;break}}s.typed||(e.typed=!1),e.value[r]=s.value}else if(i.fallback!==void 0)e.value[r]=wa(i);else if(i.type!==`exact_optional`&&i.type!==`optional`&&i.type!==`nullish`&&(I(this,`key`,e,t,{input:void 0,expected:`"${r}"`,path:[{type:`object`,origin:`key`,input:n,key:r,value:n[r]}]}),t.abortEarly))break}if(!e.issues||!t.abortEarly)for(let t in n)na(n,t)&&!Object.prototype.hasOwnProperty.call(this.entries,t)&&(e.value[t]=n[t])}else I(this,`type`,e,t);return e}})}function Ma(e,t){return ia({kind:`schema`,type:`nullable`,reference:Ma,expects:`(${e.expects} | null)`,async:!1,wrapped:e,default:t,"~run"(e,t){return e.value===null&&(this.default!==void 0&&(e.value=Ea(this,e,t)),e.value===null)?(e.typed=!0,e):this.wrapped[`~run`](e,t)}})}function z(e){return ia({kind:`schema`,type:`number`,reference:z,expects:`number`,async:!1,message:e,"~run"(e,t){return typeof e.value==`number`&&!isNaN(e.value)?e.typed=!0:I(this,`type`,e,t),e}})}function B(e,t){return ia({kind:`schema`,type:`object`,reference:B,expects:`Object`,async:!1,entries:e,message:t,"~run"(e,t){let n=e.value;if(n&&typeof n==`object`){e.typed=!0,e.value={};for(let r in this.entries){let i=this.entries[r],a=r in n;if(a||(i.type===`exact_optional`||i.type===`optional`||i.type===`nullish`)&&i.default!==void 0){let o=a?n[r]:Ea(i),s=i[`~run`]({value:o},t);if(s.issues){let i={type:`object`,origin:`value`,input:n,key:r,value:o};for(let t of s.issues)t.path?t.path.unshift(i):t.path=[i],e.issues?.push(t);if(e.issues||=s.issues,t.abortEarly){e.typed=!1;break}}s.typed||(e.typed=!1),e.value[r]=s.value}else if(i.fallback!==void 0)e.value[r]=wa(i);else if(i.type!==`exact_optional`&&i.type!==`optional`&&i.type!==`nullish`&&(I(this,`key`,e,t,{input:void 0,expected:`"${r}"`,path:[{type:`object`,origin:`key`,input:n,key:r,value:n[r]}]}),t.abortEarly))break}}else I(this,`type`,e,t);return e}})}function V(e,t){return ia({kind:`schema`,type:`optional`,reference:V,expects:`(${e.expects} | undefined)`,async:!1,wrapped:e,default:t,"~run"(e,t){return e.value===void 0&&(this.default!==void 0&&(e.value=Ea(this,e,t)),e.value===void 0)?(e.typed=!0,e):this.wrapped[`~run`](e,t)}})}function H(e,t){return ia({kind:`schema`,type:`picklist`,reference:H,expects:ra(e.map(ea),`|`),async:!1,options:e,message:t,"~run"(e,t){return this.options.includes(e.value)?e.typed=!0:I(this,`type`,e,t),e}})}function Na(e,t,n){return ia({kind:`schema`,type:`record`,reference:Na,expects:`Object`,async:!1,key:e,value:t,message:n,"~run"(e,t){let n=e.value;if(n&&typeof n==`object`){e.typed=!0,e.value={};for(let r in n)if(na(n,r)){let i=n[r],a=this.key[`~run`]({value:r},t);if(a.issues){let o={type:`object`,origin:`key`,input:n,key:r,value:i};for(let t of a.issues)t.path=[o],e.issues?.push(t);if(e.issues||=a.issues,t.abortEarly){e.typed=!1;break}}let o=this.value[`~run`]({value:i},t);if(o.issues){let a={type:`object`,origin:`value`,input:n,key:r,value:i};for(let t of o.issues)t.path?t.path.unshift(a):t.path=[a],e.issues?.push(t);if(e.issues||=o.issues,t.abortEarly){e.typed=!1;break}}(!a.typed||!o.typed)&&(e.typed=!1),a.typed&&(e.value[a.value]=o.value)}}else I(this,`type`,e,t);return e}})}function U(e){return ia({kind:`schema`,type:`string`,reference:U,expects:`string`,async:!1,message:e,"~run"(e,t){return typeof e.value==`string`?e.typed=!0:I(this,`type`,e,t),e}})}function Pa(e,t){return ia({kind:`schema`,type:`tuple`,reference:Pa,expects:`Array`,async:!1,items:e,message:t,"~run"(e,t){let n=e.value;if(Array.isArray(n)){e.typed=!0,e.value=[];for(let r=0;r<this.items.length;r++){let i=n[r],a=this.items[r][`~run`]({value:i},t);if(a.issues){let o={type:`array`,origin:`value`,input:n,key:r,value:i};for(let t of a.issues)t.path?t.path.unshift(o):t.path=[o],e.issues?.push(t);if(e.issues||=a.issues,t.abortEarly){e.typed=!1;break}}a.typed||(e.typed=!1),e.value.push(a.value)}}else I(this,`type`,e,t);return e}})}function Fa(e){let t;if(e)for(let n of e)if(t)for(let e of n.issues)t.push(e);else t=n.issues;return t}function Ia(e,t){return ia({kind:`schema`,type:`union`,reference:Ia,expects:ra(e.map(e=>e.expects),`|`),async:!1,options:e,message:t,"~run"(e,t){let n,r,i;for(let a of this.options){let o=a[`~run`]({value:e.value},t);if(o.typed)if(o.issues)r?r.push(o):r=[o];else{n=o;break}else i?i.push(o):i=[o]}if(n)return n;if(r){if(r.length===1)return r[0];I(this,`type`,e,t,{issues:Fa(r)}),e.typed=!0}else if(i?.length===1)return i[0];else I(this,`type`,e,t,{issues:Fa(i)});return e}})}function La(){return ia({kind:`schema`,type:`unknown`,reference:La,expects:`unknown`,async:!1,"~run"(e){return e.typed=!0,e}})}function Ra(e,t,n){return ia({kind:`schema`,type:`variant`,reference:Ra,expects:`Object`,async:!1,key:e,options:t,message:n,"~run"(e,t){let n=e.value;if(n&&typeof n==`object`){let r,i=0,a=this.key,o=[],s=(e,c)=>{for(let l of e.options){if(l.type===`variant`)s(l,new Set(c).add(l.key));else{let e=!0,s=0;for(let t of c){let r=l.entries[t];if(t in n?r[`~run`]({typed:!1,value:n[t]},Ca).issues:r.type!==`exact_optional`&&r.type!==`optional`&&r.type!==`nullish`){e=!1,a!==t&&(i<s||i===s&&t in n&&!(a in n))&&(i=s,a=t,o=[]),a===t&&o.push(l.entries[t].expects);break}s++}if(e){let e=l[`~run`]({value:n},t);(!r||!r.typed&&e.typed)&&(r=e)}}if(r&&!r.issues)break}};if(s(this,new Set([this.key])),r)return r;I(this,`type`,e,t,{input:n[a],expected:ra(o,`|`),path:[{type:`object`,origin:`value`,input:n,key:a,value:n[a]}]})}else I(this,`type`,e,t);return e}})}function za(e,t,n){let r=e[`~run`]({value:t},$i(n));if(r.issues)throw new aa(r.issues);return r.value}function W(...e){return ia({...e[0],pipe:e,"~run"(t,n){for(let r of e)if(r.kind!==`metadata`){if(t.issues&&(r.kind===`schema`||r.kind===`transformation`)){t.typed=!1;break}(!t.issues||!n.abortEarly&&!n.abortPipeEarly)&&(t=r[`~run`](t,n))}return t}})}function G(e,t,n){let r=e[`~run`]({value:t},$i(n));return{typed:r.typed,success:!r.issues,output:r.value,issues:r.issues}}function Ba(e){if(typeof e==`string`)return e;if(typeof e==`boolean`)return String(e);if(typeof e==`number`&&Number.isFinite(e))return Va(e)}function Va(e){let t=Math.fround(e);if(Math.abs(t)<1e-6)return`0`;if(Number.isInteger(t))return String(Math.min(2147483647,Math.max(-2147483648,t)));let n=Math.abs(t)*100,r=Math.floor(n),i=n-r===.5?r+r%2:Math.round(n);return`${t<0?`-`:``}${Math.floor(i/100)}.${String(i%100).padStart(2,`0`)}`}let Ha=new Set([`false`,`no`,`off`]);function Ua(e){if(typeof e==`boolean`)return e;if(typeof e==`number`)return e!==0;if(typeof e==`string`)return e!==``&&!Ha.has(e.trim().toLowerCase())}var Wa=class extends Error{name=`VariableFormulaError`};function Ga(e){return typeof e==`object`&&`operator`in e}function Ka(e){return typeof e==`object`&&`aliasId`in e}function qa(e,t,n=0){if(n>64)throw new Wa(`Formula is too deeply nested`);return Ga(e)?t.operation(e,e.operands.map(e=>qa(e,t,n+1))):Ka(e)?t.reference(e.aliasId):t.literal(e)}function Ja(e,t){return qa(e,{literal:e=>typeof e==`object`?{...e}:e,reference:e=>({aliasId:t(e)}),operation:({operator:e},t)=>({operator:e,operands:t})})}let Ya=[`FLOAT`,`FLOAT`],Xa=[`FLOAT`,`BOOLEAN`,`STRING`],Za={add:{spellings:[`+`],arity:2,precedence:5,associative:!0,overloads:[{operands:Ya,result:`FLOAT`},{operands:[`STRING`,`STRING`],result:`STRING`},...[`FLOAT`,`BOOLEAN`].flatMap(e=>[{operands:[`STRING`,e],result:`STRING`},{operands:[e,`STRING`],result:`STRING`}])],needs:`adds numbers or joins text`,apply:([e,t])=>typeof e==`number`&&typeof t==`number`?e+t:`${Ba(e)??``}${Ba(t)??``}`},subtract:Qa(`-`,5,(e,t)=>e-t),multiply:{...Qa(`*`,6,(e,t)=>e*t),associative:!0},divide:Qa(`/`,6,(e,t)=>{if(t===0)throw new Wa(`Cannot divide by zero`);return e/t}),negate:{spellings:[`-`],arity:1,precedence:7,overloads:[{operands:[`FLOAT`],result:`FLOAT`}],needs:`needs numbers`,apply:([e])=>-Number(e)},equal:eo(`==`,(e,t)=>e===t),notEqual:eo(`!=`,(e,t)=>e!==t),less:$a(`<`,(e,t)=>e<t),lessOrEqual:$a(`<=`,(e,t)=>e<=t),greater:$a(`>`,(e,t)=>e>t),greaterOrEqual:$a(`>=`,(e,t)=>e>=t),and:to([`and`,`&&`],2,(e,t)=>e&&t),or:to([`or`,`||`],1,(e,t)=>e||t),not:{spellings:[`not`,`!`],arity:1,precedence:7,overloads:[{operands:[`BOOLEAN`],result:`BOOLEAN`}],needs:`needs true or false`,apply:([e])=>e!==!0},text:{spellings:[`text`],call:!0,arity:1,overloads:Xa.map(e=>({operands:[e],result:`STRING`})),needs:`needs a number, text, or true or false`,apply:([e])=>Ba(e)??``},truthy:{spellings:[`truthy`],call:!0,arity:1,overloads:Xa.map(e=>({operands:[e],result:`BOOLEAN`})),needs:`needs a number, text, or true or false`,apply:([e])=>Ua(e)??!1},if:{spellings:[`if`],call:!0,arity:3,overloads:[`FLOAT`,`BOOLEAN`,`STRING`,`COLOR`].map(e=>({operands:[`BOOLEAN`,e,e],result:e})),needs:`needs true or false, then two values of the same type`,apply:([e,t,n])=>e===!0?t:n}};function Qa(e,t,n){return{spellings:[e],arity:2,precedence:t,overloads:[{operands:Ya,result:`FLOAT`}],needs:`needs numbers`,apply:([e,t])=>n(Number(e),Number(t))}}function $a(e,t){return{spellings:[e],arity:2,precedence:4,nonAssociative:!0,overloads:[{operands:Ya,result:`BOOLEAN`}],needs:`needs numbers`,apply:([e,n])=>t(Number(e),Number(n))}}function eo(e,t){return{spellings:[e],arity:2,precedence:3,nonAssociative:!0,overloads:Xa.map(e=>({operands:[e,e],result:`BOOLEAN`})),needs:`compares two numbers, two texts, or two true or false values`,apply:([e,n])=>t(e,n)}}function to(e,t,n){return{spellings:e,arity:2,precedence:t,associative:!0,overloads:[{operands:[`BOOLEAN`,`BOOLEAN`],result:`BOOLEAN`}],needs:`needs true or false`,apply:([e,t])=>n(e===!0,t===!0)}}let no=Object.keys(Za);function ro(e){return new Map(no.filter(t=>e(Za[t])).flatMap(e=>Za[e].spellings.map(t=>[t,e])))}let io=ro(({arity:e,call:t})=>e===2&&!t),ao=ro(({arity:e,call:t})=>e===1&&!t);ro(({call:e})=>e===!0),new Set([...io.keys(),...ao.keys()].filter(e=>/^\p{L}+$/u.test(e)));function oo(e){return Object.hasOwn(Za,e)}function so(e){return Za[e].arity}function co(e){return Za[e].spellings[0]}function lo(e){return Za[e].call===!0}new Set(no.flatMap(e=>{let{nonAssociative:t,precedence:n}=Za[e];return t&&n!==void 0?[n]:[]}));function uo(e){return Za[e].overloads}function fo(e){let{call:t,needs:n}=Za[e],r=co(e);return{name:t?`${r}()`:r,needs:n}}function po(e,t){return Za[e].apply(t)}function mo(e,t){let n=[];if(t.length!==so(e))return n;for(let{operands:r,result:i}of uo(e)){let e=!0;for(let n=0;e&&n<r.length;n++)e=t[n]===void 0||t[n]===r[n];e&&!n.includes(i)&&n.push(i)}return n}function ho(e,t){for(let n of uo(e)){let{operands:e}=n,r=e.length===t.length;for(let n=0;r&&n<e.length;n++)r=e[n]===t[n];if(r)return n}}function go(e,t){let n=ho(e,t);if(n)return n.result;let r=so(e),{name:i,needs:a}=fo(e);throw t.length===r?new Wa(`${i} ${a}`):lo(e)?new Wa(`${i} takes ${r} ${r===1?`value`:`values`}`):new Wa(`Wrong number of operands for ${e}`)}function _o(e){let t={...e};return[`r`,`g`,`b`,`a`].every(e=>Number.isFinite(t[e]))}function vo(e){if(typeof e==`number`)return`FLOAT`;if(typeof e==`boolean`)return`BOOLEAN`;if(typeof e==`string`)return`STRING`;if(_o(e))return`COLOR`;throw new Wa(`Formulas use numbers, text, true or false, and colors`)}function yo(e,t=()=>void 0){return qa(e,{literal:vo,reference:t,operation:({operator:e},t)=>{if(t.every(e=>e!==void 0))return go(e,t);let n=mo(e,t);return n.length||go(e,t.map(e=>e??`FLOAT`)),n.length===1?n[0]:void 0}})}function bo(e){if(typeof e!=`number`)vo(e);else if(!Number.isFinite(e))throw new Wa(`Formula result must be finite`);return e}function xo(e,t){return qa(e,{literal:bo,reference:e=>{let n=t(e);if(n===void 0)throw new Wa(`Cannot resolve variable ${e}`);return bo(n)},operation:({operator:e},t)=>{if(!oo(e))throw new Wa(`Unknown formula operator ${String(e)}`);return go(e,t.map(vo)),bo(po(e,t))}})}let So=W(z(),ca()),Co=B({x:So,y:So}),wo=B({r:So,g:So,b:So,a:So}),To=[`DOCUMENT`,`SRGB`,`DISPLAY_P3_V4`],Eo=H(To),Do=[`fontFamily`,`fontSize`,`fontStyle`,`fontWeight`,`letterSpacing`,`lineHeight`,`paragraphSpacing`,`paragraphIndent`],Oo=[`PARENT`,`VIEWPORT`],ko=[`IN_CUBIC`,`OUT_CUBIC`,`INOUT_CUBIC`,`LINEAR`,`IN_BACK_CUBIC`,`OUT_BACK_CUBIC`,`INOUT_BACK_CUBIC`,`CUSTOM_CUBIC`,`SPRING`,`GENTLE_SPRING`,`CUSTOM_SPRING`,`SPRING_PRESET_ONE`,`SPRING_PRESET_TWO`,`SPRING_PRESET_THREE`,`HOLD`,`EASE_IN`],Ao=[`add`,`subtract`,`multiply`,`divide`,`negate`,`equal`,`notEqual`,`less`,`lessOrEqual`,`greater`,`greaterOrEqual`,`and`,`or`,`not`,`text`,`truthy`,`if`],jo=[`ALL_SCOPES`,`TEXT_CONTENT`,`CORNER_RADIUS`,`WIDTH_HEIGHT`,`GAP`,`ALL_FILLS`,`FRAME_FILL`,`SHAPE_FILL`,`TEXT_FILL`,`STROKE`,`STROKE_FLOAT`,`EFFECT_FLOAT`,`EFFECT_COLOR`,`OPACITY`,`FONT_STYLE`,`FONT_FAMILY`,`FONT_SIZE`,`LINE_HEIGHT`,`LETTER_SPACING`,`PARAGRAPH_SPACING`,`PARAGRAPH_INDENT`,`FONT_VARIATIONS`,`TRANSFORM`],Mo=[`WEB`,`ANDROID`,`iOS`],No=[`none`,`px`,`rem`,`%`,`ms`,`s`,`deg`];function Po(e){return!!e.key}let Fo=/^[A-Za-z_][\w-]*$/,Io=B({aliasId:U()}),Lo=B({expression:ja(`COMPOSE_COLOR`),color:Ia([Io,wo]),opacity:Ia([Io,So])}),Ro=B({x1:So,y1:So,x2:So,y2:So}),zo=W(So,ga(0)),Bo=B({easing:H(ko),bezier:V(Ro),spring:V(B({stiffness:zo,damping:zo,mass:W(So,la(0)),type:V(H([`NORMALIZED`,`PHYSICAL`])),platform:V(H([`IOS_WEB`,`ANDROID`]))}))}),Vo=B({variable:U()}),Ho=B({duration:V(Ia([W(z(),ca(),ga(0)),Vo])),easing:V(Ia([U(),Vo,Bo]))});function Uo(e){return typeof e==`object`&&`expression`in e&&e.expression===`UNSUPPORTED`}function Wo(e){if(Uo(e))return Mi(e.references);if(typeof e!=`object`)return[];if(`aliasId`in e)return[e.aliasId];if(`expression`in e&&e.expression===`FORMULA`){let t=[];return Ja(e.value,e=>(t.push(e),e)),t}return`expression`in e?[...Wo(e.color),...Wo(e.opacity)]:[]}function Go(e,t,n=e=>e){return Uo(e)?{...structuredClone(e),references:e.references.map(e=>e===null?null:t(e)),modes:e.modes.map(n)}:typeof e==`object`?`aliasId`in e?{aliasId:t(e.aliasId)}:`expression`in e&&e.expression===`FORMULA`?{...e,value:Ja(e.value,t)}:`expression`in e?{expression:e.expression,color:`aliasId`in e.color?{aliasId:t(e.color.aliasId)}:{...e.color},opacity:typeof e.opacity==`object`?{aliasId:t(e.opacity.aliasId)}:e.opacity}:{...e}:e}function Ko(e,t){if(Uo(e))return;if(typeof e!=`object`)return e;if(`aliasId`in e)return t(e.aliasId);if(!(`expression`in e))return e;if(e.expression===`FORMULA`){let n=xo(e.value,t);if(vo(n)!==e.type)throw new Wa(`Wrong formula result type`);return n}let n=za(Lo,e),r=`aliasId`in n.color?t(n.color.aliasId):n.color,i=typeof n.opacity==`object`?t(n.opacity.aliasId):n.opacity;if(!(!r||typeof r!=`object`||!Object.values(r).every(Number.isFinite)||typeof i!=`number`||!Number.isFinite(i)))return{...r,a:Math.min(1,Math.max(0,i/100))}}function qo(e,t){if(e===null)return null;let n=new Map(Wo(e).map(e=>[e,t(e)]));return[...n.values()].includes(void 0)?null:Go(e,e=>n.get(e)??e)}function Jo(e,t){if(e.type!==`AFTER_TIMEOUT`||e.timeoutVariableId===void 0)return structuredClone(e);let{timeoutVariableId:n,...r}=e,i=t(n);return i===void 0?r:{...r,timeoutVariableId:i}}function Yo(e,t){let{target:n,variable:r}=t;switch(e.type){case`LINK`:return{...structuredClone(e),targetId:e.targetId===null?null:n(e.targetId),transition:e.transition&&Zi(e.transition,r)};case`SET_VARIABLE`:return{type:e.type,variableId:e.variableId===null?null:r(e.variableId)??null,value:qo(e.value,r)};case`CONDITIONAL`:return{type:e.type,blocks:e.blocks.flatMap(e=>{let n=qo(e.condition,r);return n===null&&e.condition!==null?[]:[{condition:n,actions:e.actions.map(e=>Yo(e,t))}]})};default:return structuredClone(e)}}function Xo(e,{target:t=e=>e,variable:n=e=>e}){return e.map(({id:e,trigger:r,actions:i})=>({id:e,trigger:Jo(r,n),actions:i.map(e=>Yo(e,{target:t,variable:n}))}))}function Zo(e){return e!==null&&`links`in e}function Qo(e){let t=new Map;for(let[n,r]of e){let e=Wi(n);e!==void 0&&t.set(e,r??null)}return t}function $o(e,{links:t}){return{...e,actions:e.actions.map((e,n)=>e.type===`LINK`?{...e,...t.at(n)}:e)}}function es(e,t){let n=new Set(e.map(({id:e})=>e));return[...e.flatMap(e=>{let n=t.get(e.id);return n===null?[]:n===void 0?[e]:[Zo(n)?$o(e,n):n]}),...[...t].flatMap(([e,t])=>t&&!Zo(t)&&!n.has(e)?[t]:[])]}function ts(e,t,n){if(Wi(e)===void 0||t===void 0)return n;let[r,i]=[t,n].map(e=>e??null);if(!Zo(i))return n;if(r===null)return null;if(!Zo(r))return $o(r,i);let a=Math.max(r.links.length,i.links.length);return{id:i.id,links:Array.from({length:a},(e,t)=>({...r.links.at(t),...i.links.at(t)}))}}function ns(e,t){let n=e??null;return Zo(n)?{...n,links:n.links.map((e,n)=>{let r=t?.actions.at(n);return r?.type===`LINK`?{...e,..._n(r,Object.keys(e))}:e})}:t??null}function rs(e,t){if(!Zo(e))return Xo([e],t)[0];let{target:n=e=>e}=t;return{...e,links:e.links.map(e=>e.targetId?{...e,targetId:n(e.targetId)}:{...e})}}function is(e,t){return e.map(e=>{let{boundVariables:n,textStyleId:r,fillStyleId:i,hyperlink:a}=e.style,o=a?.type===`NODE`&&t.node!==void 0;if(!n&&!r&&!i&&!o)return e;let s={...e.style};return a?.type===`NODE`&&t.node&&(s.hyperlink={type:`NODE`,value:t.node(a.value)}),n&&(s.boundVariables=Object.fromEntries(Object.entries(n).flatMap(([e,n])=>{let r=t.variable(n);return r===void 0?[]:[[e,r]]}))),r&&(s.textStyleId=t.style(r)),i&&(s.fillStyleId=t.style(i)),{...e,style:s}})}function as(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function os(e,t){if(t.length===0)throw Error(`An instance layer path needs at least one layer`);return`I${e};${t.join(`;`)}`}function ss(e){if(!e.startsWith(`I`))return null;let[t,...n]=e.slice(1).split(`;`);return!t||n.length===0||n.some(e=>!e)?null:{owner:t,path:n}}function cs(e){return ss(e)!==null}function ls(e){return e.join(`;`)}function us(e){return e.split(`;`)}function ds(e,t){return e.length>=t.length&&t.every((t,n)=>e[n]===t)}function fs(e,t){let n=ss(t.id);if(n){let t=e.getNode(n.owner);return[...t?fs(e,t):[n.owner],...n.path]}let r=e.getNode(t.id)?.parentId,i=r?e.closest(r,e=>e.type===`INSTANCE`||e.type===`COMPONENT`):void 0;return i?.type===`INSTANCE`?[...fs(e,i),t.id]:[t.id]}function ps(e){let t=ss(e.id);return t?{owner:t.owner,prefix:t.path}:{owner:e.id,prefix:[]}}function ms(e,t,n){return os(t.owner,[...t.prefix,...fs(e,n)])}function hs(e){return as(e)&&typeof e.sessionID==`number`&&typeof e.localID==`number`}function gs(e){return{missingComponent:e}}function _s(e){return as(e)&&hs(e.missingComponent)?e.missingComponent:void 0}let vs=`boundVariables/`;function ys(e){return`${vs}${e}`}function bs(e){return e.startsWith(vs)?e.slice(15):null}function xs(e){let t=!1;for(let n of e)if(n===`boundVariables`)t=!0;else if(bs(n)!==null)return!1;return t}function Ss(){return{self:new Map,layers:new Map}}function Cs(e){let t=e=>new Map([...e].map(([e,t])=>[e,structuredClone(t)]));return{self:t(e.self),layers:new Map([...e.layers].map(([e,n])=>[e,t(n)]))}}function ws(e){return as(e)&&Object.values(e).every(e=>typeof e==`string`)}function Ts(e,t,n){let{style:r,mode:i}=n;if(e===`componentId`)return n.node(t);let a=Ms(e);return a===void 0?bs(e)===null?Fs(e)!==void 0&&i?i(t):r&&ji.includes(e)?r(t):t:n.variable(t)??null:t&&n.swapProperty?.(a)?(n.swapValue??n.node)(t):t}function Es(e,t,n){let{style:r,mode:i,collection:a,link:o,target:s,variable:c}=n;if(typeof t==`string`)return Ts(e,t,n);if(e===`boundVariables`&&ws(t))return gn(mn(t,e=>n.variable(e)),e=>e===void 0);if(e===`variableModes`&&ws(t)){let e=i?mn(t,e=>i(e)):{...t};return a?pn(e,(e,t)=>a(t)??t):e}return e===`styleRuns`&&Array.isArray(t)?is(t,{variable:n.variable,style:r??(e=>e),node:o}):Wi(e)!==void 0&&t?rs(t,{target:s,variable:c}):structuredClone(t)}function Ds(e){return e.filter(e=>e.type===`INSTANCE_SWAP`).map(e=>e.id)}function Os(e){return new Set([...e].flatMap(e=>Ds(e.componentPropertyDefinitions)))}function ks(e){let t;return n=>(t??=Os(e()),t.has(n))}let As=`componentPropertyAssignments/`;function js(e){return`${As}${e}`}function Ms(e){return e.startsWith(As)?e.slice(29):void 0}let Ns=`variableModes/`;function Ps(e){return`${Ns}${e}`}function Fs(e){return e.startsWith(Ns)?e.slice(14):void 0}function Is(e,t){let n=e=>{let n=Ms(e);if(n!==void 0&&t.property){let e=t.property(n);return e===void 0?void 0:js(e)}let r=Fs(e);if(r===void 0||!t.collection)return e;let i=t.collection(r);return i===void 0?void 0:Ps(i)},r=e=>new Map([...e].flatMap(([e,r])=>{let i=n(e);return i===void 0?[]:[[i,Es(e,r,t)]]})),i=new Map;for(let[n,a]of e.layers){let e=ls(us(n).map(t.node));if(i.has(e))throw Error(`Duplicate remapped override path ${e}`);i.set(e,r(a))}return{self:r(e.self),layers:i}}function Ls(e,t){return t.length===0?e.self:e.layers.get(ls(t))}function Rs(e,t){return Ls(e,t)??new Map}function zs(e,t,n){return Ls(e,t)?.get(n)}function Bs(e,t,n){return Ls(e,t)?.has(n)??!1}function Vs(e,t,n,r){if(t.length===0){e.self.set(n,r);return}let i=ls(t),a=e.layers.get(i)??new Map;a.set(n,r),e.layers.set(i,a)}function Hs(e,t,n){let r=Ls(e,t);return r?.delete(n)?(t.length>0&&r.size===0&&e.layers.delete(ls(t)),!0):!1}function Us(e,t){for(let[n,r]of e.self)t([],n,r);for(let[n,r]of e.layers){let e=us(n);for(let[n,i]of r)t(e,n,i)}}let Ws=[],Gs={};Object.freeze(Ws),Object.freeze(Gs);function Ks(e){return e&&e.length>0?e:Ws}function qs(e){return e&&Object.keys(e).length>0?e:Gs}function Js(e){return e===Ws||e===Gs}function Ys(e){let{fig:t}=e,n={rawNodeFields:qs(t.rawNodeFields),symbolOverrides:Ks(t.symbolOverrides),componentPropAssignments:Ks(t.componentPropAssignments),hiddenSlotAssignments:Ks(t.hiddenSlotAssignments),derivedSymbolData:Ks(t.derivedSymbolData)},r=Ks(e.editedFields),i=Object.keys(n).some(e=>n[e]!==t[e]);return!i&&r===e.editedFields?e:{...e,editedFields:r,fig:i?{...t,...n}:t}}function Xs(e){let t=e.toLowerCase().replaceAll(`_`,` `);return t.charAt(0).toUpperCase()+t.slice(1)}function Zs(){return{format:null,id:null,orderKey:null,editedFields:Ks(void 0),fig:{rawSize:null,rawTransform:null,rawNodeFields:qs(void 0),layout:null,symbolOverrides:Ks(void 0),componentPropAssignments:Ks(void 0),hiddenSlotAssignments:Ks(void 0),derivedSymbolData:Ks(void 0),derivedSymbolDataLayoutVersion:null,uniformScaleFactor:null}}}function Qs(e){return e===`LINE`||e===`VECTOR`?`CENTER`:e===`TEXT`?`OUTSIDE`:`INSIDE`}function $s(e){return e===`TEXT`?[{type:`SOLID`,color:Ti,opacity:1,visible:!0}]:Ks(void 0)}let ec=[`childIds`,`strokes`,`effects`,`layoutGrids`,`guides`,`fillGeometry`,`strokeGeometry`,`textDecorationFills`,`textParagraphs`,`styleRuns`,`fontVariations`,`fontFeatures`,`dashPattern`,`connectorControlPoints`,`gridTemplateColumns`,`gridTemplateRows`,`componentPropertyDefinitions`,`componentPropertyReferences`,`symbolLinks`,`variantPropSpecs`,`exportSettings`,`interactions`,`pluginData`,`pluginRelaunchData`,`deletedFrom`],tc=[`componentPropertyAssignments`,`componentPropertyValues`,`boundVariables`,`variableBindingScales`,`variableAssignmentScales`,`variableModes`];function nc(e){return{id:``,type:e,name:Xs(e),parentId:null,childIds:Ws,x:0,y:0,width:100,height:100,rotation:0,skew:0,source:Zs(),derivedLayout:null,fills:$s(e),strokes:Ws,effects:Ws,layoutGrids:Ws,guides:Ws,fillStyleId:null,strokeStyleId:null,textStyleId:null,effectStyleId:null,gridStyleId:null,sharedStyleType:null,opacity:1,cornerRadius:0,topLeftRadius:0,topRightRadius:0,bottomRightRadius:0,bottomLeftRadius:0,independentCorners:!1,cornerSmoothing:0,visible:!0,locked:!1,clipsContent:!1,text:``,fontSize:14,fontFamily:`Inter`,fontWeight:400,italic:!1,fontStyle:null,textAlignHorizontal:`LEFT`,textDirection:`AUTO`,textLanguage:null,leadingTrim:`NONE`,lineHeight:null,letterSpacing:Xr,layoutMode:`NONE`,layoutDirection:`AUTO`,layoutWrap:`NO_WRAP`,primaryAxisAlign:`MIN`,counterAxisAlign:`MIN`,primaryAxisSizing:`FIXED`,counterAxisSizing:`FIXED`,itemSpacing:0,counterAxisSpacing:0,paddingTop:0,paddingRight:0,paddingBottom:0,paddingLeft:0,blendMode:`PASS_THROUGH`,layoutPositioning:`AUTO`,layoutGrow:0,layoutAlignSelf:`AUTO`,vectorNetwork:null,handleMirroring:`NONE`,fillGeometry:Ws,strokeGeometry:Ws,arcData:null,textAlignVertical:`TOP`,textAutoResize:`NONE`,textCase:`ORIGINAL`,textDecoration:`NONE`,textDecorationStyle:`SOLID`,textDecorationThickness:null,textDecorationFills:Ws,textDecorationSkipInk:!0,textUnderlineOffset:null,maxLines:null,textParagraphs:Ws,listSpacing:0,paragraphSpacing:0,paragraphIndent:0,hangingList:!1,styleRuns:Ws,fontVariations:Ws,opticalSizeFromFontSize:!0,fontFeatures:Ws,horizontalConstraint:`MIN`,verticalConstraint:`MIN`,strokeCap:`NONE`,strokeJoin:`MITER`,dashPattern:Ws,borderTopWeight:0,borderRightWeight:0,borderBottomWeight:0,borderLeftWeight:0,independentStrokeWeights:!1,strokeWeight:1,strokeAlign:Qs(e),strokeMiterLimit:4,minWidth:null,maxWidth:null,minHeight:null,maxHeight:null,targetAspectRatio:null,relativeWidth:null,relativeHeight:null,connectorStart:null,connectorEnd:null,connectorLineType:`ELBOWED`,connectorStartCap:`ROUND`,connectorEndCap:`ARROW_LINES`,connectorControlPoints:Ws,connectorCurveHandles:null,connectorLabelPosition:null,isMask:!1,maskType:`ALPHA`,maskIsOutline:!1,gridTemplateColumns:Ws,gridTemplateRows:Ws,gridColumnGap:0,gridRowGap:0,gridPosition:null,gridAutoTracks:`NONE`,gridItemsPositioning:`MANUAL`,gridChildHorizontalAlign:`AUTO`,gridChildVerticalAlign:`AUTO`,counterAxisAlignContent:`AUTO`,itemReverseZIndex:!1,strokesIncludedInLayout:!1,shrinksPastPadding:!1,expanded:!0,textTruncation:`DISABLED`,autoRename:!0,pointCount:5,starInnerRadius:(3-Math.sqrt(5))/2,shapeWithTextType:`SQUARE`,interactions:Ws,slide:null,animation:null,keyframeTracks:{},timeline:null,motionPresets:[],shapeUserHeight:0,shapeTruncates:!1,componentId:null,instanceOverrides:Ss(),componentPropertyDefinitions:Ws,componentPropertyReferences:Ws,componentPropertyAssignments:Gs,componentPropertyValues:Gs,componentKey:null,sourceLibraryKey:null,publishId:null,overrideKey:null,sharedSymbolVersion:null,publishedVersion:null,librarySource:null,libraryLayerId:null,isPublishable:!1,isSymbolPublishable:!1,isExposedInstance:!1,symbolDescription:``,symbolLinks:Ws,variantPropSpecs:Ws,boundVariables:Gs,variableBindingScales:Gs,variableAssignmentScales:Gs,componentScale:1,variableModes:Gs,exportSettings:Ws,status:null,pluginData:Ws,pluginRelaunchData:Ws,internalOnly:!1,deletedFrom:Ws,flipX:!1,flipY:!1,textPicture:null,derivedTextGlyphs:null,derivedTextHeight:null,textPathData:null,textPathBox:null,booleanOperation:void 0}}let rc=new Map;function ic(e){let t=rc.get(e);return t||(t={...nc(e)},rc.set(e,t)),t}function ac(e,t,n={}){let r=ic(t),i={...r,id:e(),...n};for(let e of ec)Reflect.set(i,e,Ks(n[e]));for(let e of tc)Reflect.set(i,e,qs(n[e]));return i.fills=n.fills?Ks(n.fills):$s(t),i.source=n.source?Ys(n.source):Zs(),i.instanceOverrides===r.instanceOverrides&&(i.instanceOverrides=Ss()),i.keyframeTracks===r.keyframeTracks&&(i.keyframeTracks={}),i.motionPresets===r.motionPresets&&(i.motionPresets=[]),i}let oc=new Set([`GROUP`,`BOOLEAN_OPERATION`]),sc=new Set([`FRAME`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`,`SLIDE`]);function cc(e){return e.clipsContent&&sc.has(e.type)}let lc=new Set([`CANVAS`,`FRAME`,`GROUP`,`BOOLEAN_OPERATION`,`SECTION`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`,`SLIDE`,`SLIDE_ROW`,`SLIDE_GRID`]);function uc(e,t){let n=[],r=e;for(;r&&(n.unshift(r),r.parentId);)r=t.getNode(r.parentId);let i=F.identity();for(let e of n){let t=vc(e);i=F.multiply(i,t)}return i}function dc(e){return{x:0,y:0,width:e.width,height:e.height}}function fc(e,t){return!e||e.id===t.rootId?F.identity():uc(e,t)}function pc(e,t,n){let r=F.invert(fc(n.getNode(t),n))??F.identity(),i=null;for(let t of e){let e=F.multiply(r,uc(t,n));i=yi(i,li(e,dc(t)))}return i?si(i):{x:0,y:0,width:0,height:0}}function mc(e,t){let n=uc(e,t),r=F.mapPoints(n,[0,0]);return{x:r[0],y:r[1]}}function hc(e){return e.type===`LINE`?{x:0,y:0}:{x:e.width/2,y:e.height/2}}function gc(e){return e.rotation!==0||e.skew!==0||e.flipX||e.flipY}function _c(e,t){let n=e*Math.PI/180,[r,i]=[Math.sin(n),Math.cos(n)];return[1,r,-r*t.y,0,i,(1-i)*t.y,0,0,1]}function vc(e,t=e){let n=F.translated(t.x,t.y);if((e.flipX||e.flipY)&&(n=F.multiply(n,F.scaled(e.flipX?-1:1,e.flipY?-1:1,e.width/2,e.height/2))),e.rotation){let t=hc(e);n=F.multiply(n,F.rotated(e.rotation*Math.PI/180,t.x,t.y))}return e.skew&&(n=F.multiply(n,_c(e.skew,hc(e)))),n}function yc(e,t){let{width:n,height:r}=t;if(!gc(e))return{x:e.x+t.x,y:e.y+t.y,width:n,height:r};let[i,a]=F.mapPoints(vc(e),[t.x,t.y]),o=vc({...e,width:n,height:r},{x:0,y:0}),[s,c]=F.mapPoints(o,[0,0]);return{x:i-s,y:a-c,width:n,height:r}}function bc(e,t){let[n,r]=[Math.sin(t),Math.cos(t)],i=Math.atan2(r*e.x+n*e.y,r*e.y-n*e.x)*180/Math.PI;return Math.abs(i)<.001?0:Math.max(-89,Math.min(89,i))}function xc(e,t){let n=F.invert(t);if(!n)return null;let[r,i,,a,o]=F.multiply(n,e),s=(e,t)=>{let n=Math.hypot(e,t);return Math.abs(n-1)<1e-6?1:n};return{x:s(r,a),y:s(i,o)}}function Sc(e,t,n){let r=F.invert(n);if(!r)return null;let i=F.multiply(r,t),[a,o,,s,c]=i,l=e.flipX?-1:1,u=a*c-o*s<0?-l:l,d=Math.atan2(u*s,l*a),f=bc({x:l*o,y:u*c},d),p=d*180/Math.PI;Math.abs(p)<1e-9&&(p=0);let m={rotation:p,skew:f,flipX:l<0,flipY:u<0},h=vc({...e,...m,x:0,y:0});return{...m,x:i[2]-h[2],y:i[5]-h[5]}}function Cc(e){return e[0]===1&&e[1]===0&&e[3]===0&&e[4]===1}function wc(e,t,n){let r=ss(t.id);if(!r)return n;for(let t=r.path.length-1;t>=0;t--){let i=ms(e,{owner:r.owner,prefix:r.path.slice(0,t)},{id:n});if(e.getNode(i))return i}return n}let Tc=[`connectorStart`,`connectorEnd`],Ec=({x:e,y:t},n)=>({x:e*n,y:t*n});function Dc(e,t,n){return n?.nodeId?wc(e,t,n.nodeId):null}function Oc(e,t,n){let r=t.nodeId&&e.getNode(t.nodeId)?.componentScale||1,i=(e.getNode(n)?.componentScale??1)/r;return{...t,nodeId:n,position:Ec(t.position,i)}}function kc(e,t,n){let r=Dc(e,t,n);return!n?.nodeId||r===null||r===n.nodeId?n:Oc(e,n,r)}function Ac(e,t){return{connectorStart:kc(e,t,t.connectorStart),connectorEnd:kc(e,t,t.connectorEnd)}}function jc({connectorStart:e,connectorEnd:t},n){let r=e=>e?.nodeId===null?{...e,position:n(e.position)}:e;return{connectorStart:r(e),connectorEnd:r(t)}}function Mc(e,t,n,r){let i=F.invert(fc(r,e));if(!i)return t;let a=F.multiply(i,fc(n,e));return jc(t,e=>F.mapPoint(a,e))}function Nc(e){let t={...e,color:{...e.color}};return e.gradientStops&&(t.gradientStops=e.gradientStops.map(Xc)),e.gradientTransform&&(t.gradientTransform={...e.gradientTransform}),e.imageTransform&&(t.imageTransform={...e.imageTransform}),e.filters&&(t.filters={...e.filters}),e.patternSpacing&&(t.patternSpacing={...e.patternSpacing}),e.noiseSize&&(t.noiseSize={...e.noiseSize}),Pc(e,t),t}function Pc(e,t){e.customEffectAssetRef&&(t.customEffectAssetRef={...e.customEffectAssetRef}),e.componentPropAssignments&&(t.componentPropAssignments=structuredClone(e.componentPropAssignments))}function Fc(e){let t=Nc(e);return e.dashPattern&&(t.dashPattern=[...e.dashPattern]),t}function Ic(e){let t={...e,color:{...e.color},offset:{...e.offset}};return e.glass&&(t.glass={...e.glass}),e.noise&&(t.noise=structuredClone(e.noise)),e.texture&&(t.texture=structuredClone(e.texture)),e.shader&&(t.shader={...e.shader}),Pc(e,t),e.progressive&&(t.progressive={startRadius:e.progressive.startRadius,startOffset:{...e.progressive.startOffset},endOffset:{...e.progressive.endOffset}}),t}function Lc(e){let t={...e,style:{...e.style,fills:e.style.fills?e.style.fills.map(Nc):void 0,textDecorationFills:e.style.textDecorationFills?e.style.textDecorationFills.map(Nc):void 0,fontVariations:e.style.fontVariations?e.style.fontVariations.map(e=>({...e})):void 0,fontFeatures:e.style.fontFeatures?e.style.fontFeatures.map(e=>({...e})):void 0}};return e.style.hyperlink&&(t.style.hyperlink={...e.style.hyperlink}),e.style.lineHeight&&(t.style.lineHeight={...e.style.lineHeight}),e.style.letterSpacing&&(t.style.letterSpacing={...e.style.letterSpacing}),e.style.textDecorationThickness&&(t.style.textDecorationThickness={...e.style.textDecorationThickness}),e.style.textUnderlineOffset&&(t.style.textUnderlineOffset={...e.style.textUnderlineOffset}),e.style.boundVariables&&(t.style.boundVariables={...e.style.boundVariables}),t}function Rc(e){return e.map(Nc)}function zc(e){return e.map(Fc)}function Bc(e){return e.map(Ic)}function Vc(e){return e.map(e=>({...e,color:e.color?{...e.color}:void 0}))}function Hc(e){return e.map(Lc)}function Uc(e,t=e.loops.map(e=>[...e])){let n={windingRule:e.windingRule,loops:t};return e.fills&&(n.fills=Rc(e.fills)),e.fillStyleId&&(n.fillStyleId=e.fillStyleId),n}function Wc(e){return{vertices:e.vertices.map(e=>({...e})),segments:e.segments.map(e=>({...e,tangentStart:{...e.tangentStart},tangentEnd:{...e.tangentEnd}})),regions:e.regions.map(e=>Uc(e))}}function Gc(e){return e.map(e=>({windingRule:e.windingRule,commandsBlob:e.commandsBlob.slice()}))}function Kc(e,t,n,r,i,a=0,o=0){let s=e.slice(),c=new DataView(s.buffer,s.byteOffset,s.byteLength);return Si(s,(e,s,l)=>{for(let e=0;e<s.length;e+=2){let u=s[e],d=s[e+1];c.setFloat32(l+e*4,t*u+n*d+a,!0),c.setFloat32(l+e*4+4,r*u+i*d+o,!0)}}),s}function qc(e,t,n,r,i,a=0,o=0){return e.map(e=>({windingRule:e.windingRule,commandsBlob:Kc(e.commandsBlob,t,n,r,i,a,o)}))}function Jc(e,t,n){return t===1&&n===1?Gc(e):qc(e,t,0,0,n)}function Yc(e,t){if(e!==void 0)return e.length>0?t(e):[]}function Xc(e){return{color:{...e.color},position:e.position}}function Zc(e){return e?.map(e=>({...e}))??[]}function Qc(e){return e?.map(e=>({...e,variantOptions:e.variantOptions?[...e.variantOptions]:void 0,preferredValues:e.preferredValues?[...e.preferredValues]:void 0,slotSettings:e.slotSettings?{...e.slotSettings}:void 0}))??[]}function $c(e){return e?e.map(e=>({...e,commandsBlob:new Uint8Array(e.commandsBlob),...e.emojiCodePoints?{emojiCodePoints:[...e.emojiCodePoints]}:{}})):null}function el(e){return{...e,position:{...e.position}}}function tl(e){return{startingAngle:e.startingAngle,endingAngle:e.endingAngle,innerRadius:e.innerRadius}}function nl(e){return{lineHeight:e.lineHeight&&{...e.lineHeight},letterSpacing:{...e.letterSpacing},textDecorationThickness:e.textDecorationThickness&&{...e.textDecorationThickness},textUnderlineOffset:e.textUnderlineOffset&&{...e.textUnderlineOffset}}}function rl(e){return e&&{...e}}function il(e,t,n=`deep`){let{id:r,parentId:i,childIds:a,...o}=e;return n===`fig-import`?{...o,...t===null?{}:{componentId:t},source:Zs(),boundVariables:{...e.boundVariables},variableBindingScales:{...e.variableBindingScales},variableAssignmentScales:{...e.variableAssignmentScales},variableModes:{...e.variableModes},instanceOverrides:Cs(e.instanceOverrides),componentPropertyAssignments:{...e.componentPropertyAssignments},componentPropertyValues:{...e.componentPropertyValues}}:{...o,...t===null?{}:{componentId:t},boundVariables:{...e.boundVariables},variableBindingScales:{...e.variableBindingScales},variableAssignmentScales:{...e.variableAssignmentScales},variableModes:{...e.variableModes},instanceOverrides:Cs(e.instanceOverrides),fills:Yc(e.fills,Rc),strokes:Yc(e.strokes,zc),effects:Yc(e.effects,Bc),layoutGrids:Yc(e.layoutGrids,Vc),guides:Yc(e.guides,e=>e.map(e=>({...e}))),styleRuns:Yc(e.styleRuns,Hc),source:t===null?structuredClone(e.source):Zs(),dashPattern:Yc(e.dashPattern,e=>[...e]),fontVariations:Yc(e.fontVariations,e=>e.map(e=>({...e}))),...nl(e),fontFeatures:Yc(e.fontFeatures,e=>e.map(e=>({...e}))),textParagraphs:Yc(e.textParagraphs,e=>e.map(e=>({...e}))),textDecorationFills:Yc(e.textDecorationFills,Rc),fillGeometry:Yc(e.fillGeometry,Gc),strokeGeometry:Yc(e.strokeGeometry,Gc),gridTemplateColumns:Zc(e.gridTemplateColumns),gridTemplateRows:Zc(e.gridTemplateRows),componentPropertyDefinitions:Qc(e.componentPropertyDefinitions),componentPropertyReferences:Zc(e.componentPropertyReferences),componentPropertyAssignments:{...e.componentPropertyAssignments},symbolLinks:Zc(e.symbolLinks),variantPropSpecs:Zc(e.variantPropSpecs),pluginData:Zc(e.pluginData),pluginRelaunchData:Zc(e.pluginRelaunchData),exportSettings:Zc(e.exportSettings),deletedFrom:[],status:t===null?e.status:null,componentPropertyValues:{...e.componentPropertyValues},derivedLayout:e.derivedLayout?{...e.derivedLayout}:null,arcData:e.arcData?tl(e.arcData):null,vectorNetwork:e.vectorNetwork?Wc(e.vectorNetwork):null,textPicture:e.textPicture?new Uint8Array(e.textPicture):null,derivedTextGlyphs:$c(e.derivedTextGlyphs),textPathData:e.textPathData?structuredClone(e.textPathData):null,textPathBox:e.textPathBox?{...e.textPathBox}:null,gridPosition:e.gridPosition?{...e.gridPosition}:null,targetAspectRatio:e.targetAspectRatio?{...e.targetAspectRatio}:null,relativeWidth:rl(e.relativeWidth),relativeHeight:rl(e.relativeHeight),interactions:structuredClone(e.interactions),slide:structuredClone(e.slide),animation:structuredClone(e.animation),keyframeTracks:structuredClone(e.keyframeTracks),timeline:structuredClone(e.timeline),motionPresets:structuredClone(e.motionPresets),connectorStart:e.connectorStart?el(e.connectorStart):null,connectorEnd:e.connectorEnd?el(e.connectorEnd):null,connectorControlPoints:structuredClone(e.connectorControlPoints),connectorCurveHandles:structuredClone(e.connectorCurveHandles),connectorLabelPosition:e.connectorLabelPosition?{...e.connectorLabelPosition}:null}}function al(e,t){let n=[t.created?e.on(`node:created`,t.created):null,t.updated?e.on(`node:updated`,t.updated):null,t.previewUpdated?e.on(`node:previewUpdated`,t.previewUpdated):null,t.deleted?e.on(`node:deleted`,t.deleted):null,t.reparented?e.on(`node:reparented`,t.reparented):null,t.reordered?e.on(`node:reordered`,t.reordered):null].filter(e=>!!e);return()=>{for(let e of n)e()}}let ol=[`x`,`y`,`rotation`,`skew`,`flipX`,`flipY`],sl=[`width`,`height`];[...sl];let cl=[`layoutMode`,`layoutDirection`,`layoutWrap`,`primaryAxisAlign`,`counterAxisAlign`,`counterAxisAlignContent`,`primaryAxisSizing`,`counterAxisSizing`,`itemSpacing`,`counterAxisSpacing`,`paddingTop`,`paddingRight`,`paddingBottom`,`paddingLeft`,`strokesIncludedInLayout`,`gridTemplateColumns`,`gridTemplateRows`,`gridColumnGap`,`gridRowGap`],ll=[`gridAutoTracks`,`gridItemsPositioning`,`gridChildHorizontalAlign`,`gridChildVerticalAlign`],ul=[`minWidth`,`maxWidth`,`minHeight`,`maxHeight`,`targetAspectRatio`,`relativeWidth`,`relativeHeight`],dl=new Set([...ol,...sl,...cl,`shrinksPastPadding`,`layoutPositioning`,`layoutGrow`,`layoutAlignSelf`,`horizontalConstraint`,`verticalConstraint`,`gridPosition`,...ll,...ul]),fl={r:117/255,g:117/255,b:117/255,a:1},pl={family:`Inter`,weight:500};function ml(e=fl){return{type:`SOLID`,color:{...e},opacity:1,visible:!0,weight:4,align:`CENTER`,cap:`ROUND`,join:`ROUND`}}function hl(e,t){let n=e.getChildren(t.id);if(n.length!==3)return null;let[r,i,a]=n;return r.type!==`VECTOR`||a.type!==`TEXT`?null:{line:r,labelBackground:i,label:a}}let gl={complete:(e,t)=>hl(e,t)!==null,text:(e,t)=>hl(e,t)?.label,rotates:!1,resizes:!1,namedByText:!1,textSelection:`all`};function _l(e,t=1){return{type:`SOLID`,color:{...e},opacity:t,visible:!0}}function vl(e,t,n={}){return{line:e.createNode(`VECTOR`,t.id,{name:`Line`,vectorNetwork:{vertices:[],segments:[],regions:[]},fills:[],strokes:[ml()],strokeWeight:4,cornerRadius:24,...n.line}),labelBackground:e.createNode(`RECTANGLE`,t.id,{name:`Label background`,fills:[_l({r:1,g:1,b:1,a:1})],cornerRadius:3,visible:!1,...n.labelBackground}),label:e.createNode(`TEXT`,t.id,{name:`Label`,text:``,fontFamily:pl.family,fontWeight:pl.weight,fontSize:16,lineHeight:$r(24),textAlignHorizontal:`CENTER`,textAutoResize:`WIDTH_AND_HEIGHT`,fills:[_l(Ti)],visible:!1,...n.label})}}function yl(e,t){let n=bl(e,t);if(!n)return null;let r=e=>({x:t.x+n.line.x+e.x,y:t.y+n.line.y+e.y});return{start:r(n.start),end:r(n.end)}}function bl(e,t){let n=hl(e,t)?.line,r=n?.vectorNetwork?.vertices??[],i=r.at(0),a=r.at(-1);return n&&i&&a?{line:n,start:i,end:a}:null}let xl=e=>e/2**32|0,Sl=e=>e>>>0;function Cl(e,t,n,r){let i=xl(n),a=Sl(n);e.setUint32(t,r?a:i,r),e.setUint32(t+4,r?i:a,r)}function wl(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name===`Uint8Array`&&`BYTES_PER_ELEMENT`in e&&e.BYTES_PER_ELEMENT===1}let Tl=e=>e?`"${e}" `:``;function El(e,t=``){if(typeof e!=`number`)throw TypeError(Tl(t)+`expected number, got `+typeof e);if(!Number.isSafeInteger(e)||e<0)throw RangeError(Tl(t)+`expected integer >= 0, got `+e);return e}function Dl(e,t=``){if(typeof e!=`boolean`)throw TypeError(Tl(t)+`expected boolean, got type=`+typeof e);return e}function Ol(e,t,n=``){if(wl(e)&&(t===void 0||e.length===t))return e;t!==void 0&&El(t,`length`);let r=wl(e),i=t===void 0?``:` of length ${t}`,a=r?`length=${e.length}`:`type=${typeof e}`,o=Tl(n)+`expected Uint8Array`+i+`, got `+a;throw r?RangeError(o):TypeError(o)}function kl(e,t=!0){if(t!==!0&&t!==!1)throw TypeError(`"checkFinished" expected boolean, got type=`+typeof t);if(e.destroyed)throw Error(`hash was destroyed`);if(t&&e.finished)throw Error(`digest() was already called`)}function Al(e,t){Ol(e,void 0,`output`);let n=t.outputLen;if(!(e.length>=n))throw RangeError(`"output" expected length >= `+n)}function jl(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function Ml(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}let Nl=typeof Uint8Array.from([]).toHex==`function`&&typeof Uint8Array.fromHex==`function`,Pl=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,`0`));function Fl(e){if(Ol(e),Nl)return e.toHex();let t=[],n=``;for(let r of e)t.push(Pl[r]),t.length===4096&&(n+=t.join(``),t.length=0);return n+t.join(``)}function Il(e){if(typeof e!=`string`)throw TypeError(`string expected`);let t=new TextEncoder().encode(e);try{return new Uint8Array(t)}finally{jl(t)}}function Ll(e,t,n,r=!1){let i=Uint8Array.prototype,a=Object.getPrototypeOf,o=ArrayBuffer.isView,s=Object.prototype.hasOwnProperty,c=Object.getOwnPropertyDescriptor(a(i),Symbol.toStringTag).get;return Object.freeze(Object.assign((l,u)=>r&&u!==void 0||!o(l)||a(l)!==i||c.call(l)!==`Uint8Array`||s.call(l,`length`)||s.call(l,`buffer`)||s.call(l,`byteOffset`)||s.call(l,`byteLength`)||l.length>t?e(l,u):n(l,l.length),e))}function Rl(e,t,n){let r=t(void 0);return e.outputLen=r.outputLen,e.blockLen=r.blockLen,e.canXOF=r.canXOF,e.create=e=>t(e),n&&Object.assign(e,n),Object.freeze(e)}function zl(e,t){return Rl((t,n)=>{let r=e(n);try{return r.update(t).digest()}catch(e){throw r.destroy(),e}},e,t)}let Bl=e=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});var Vl=class{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,t,n,r){El(e,`blockLen`),El(t,`outputLen`),El(n,`padOffset`),Dl(r,`isLE`),this.blockLen=e,this.outputLen=t,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(e),this.view=Ml(this.buffer)}update(e){kl(this),Ol(e);let{view:t,buffer:n,blockLen:r}=this,i=e.length,a=!1;for(let o=0;o<i;){let s=Math.min(r-this.pos,i-o);if(s===r){if(i-o<2*r&&e.byteLength-o>=r){n.set(i===r?e:e.subarray(o,o+r)),this.process(t,0),n.fill(0),o+=r,a=!0;continue}let s=Ml(e);for(;r<=i-o;o+=r)this.process(s,o);a=!0;continue}n.set(o===0&&s===i?e:e.subarray(o,o+s),this.pos),this.pos+=s,o+=s,this.pos===r&&(this.process(t,0),this.pos=0,a=!0)}return this.length+=e.length,a&&this.roundClean(),this}digestInto(e){kl(this),Al(e,this),this.finished=!0;let{buffer:t,view:n,blockLen:r,isLE:i}=this,{pos:a}=this;t[a++]=128,t.fill(0,a),this.padOffset>r-a&&(this.process(n,0),t.fill(0)),Cl(n,r-8,this.length*8,i),this.process(n,0),this.roundClean();let o=this.outputLen,s=o/4,c=this.get();if(o%4||s>c.length)throw Error(`invalid outputLen`);for(let t=0,n=0;t<s;t++,n+=4){let r=c[t];i?(e[n]=r,e[n+1]=r>>>8,e[n+2]=r>>>16,e[n+3]=r>>>24):(e[n]=r>>>24,e[n+1]=r>>>16,e[n+2]=r>>>8,e[n+3]=r)}}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let n=e.slice(0,t);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:t,length:n,finished:r,destroyed:i,pos:a}=this;return e.destroyed=i,e.finished=r,e.length=n,e.pos=a,a&&e.buffer.set(t),e}clone(){return this._cloneInto()}};function Hl(e,t,n){let r=0;for(let n=2,i=0;i<e.length;n++){let a=2;for(;n%a;)a++;if(a===n){let a=t(n)%1*2**32|0;e[i++]=a,r=(r<<5)-r+a|0}}if(r!==n)throw Error(`invalid SHA2 constants`);return e}let Ul=Hl(new Uint32Array(8),Math.sqrt,-1516613119),Wl=Hl(new Int32Array(64),Math.cbrt,-366505483),Gl=new Int32Array(new ArrayBuffer(64)),Kl=!1;function ql(e,t,n){e[t]=n>>>24,e[t+1]=n>>>16,e[t+2]=n>>>8,e[t+3]=n}let Jl=new Int32Array(8);function Yl(e,t){let n=e[0],r=e[1],i=e[2],a=e[3],o=e[4],s=e[5],c=e[6],l=e[7],u=0,d=0;for(let e=0;e<64;e+=2){let f=e&15,p=t[f];if(e>=16){let e=t[f+1&15],n=t[f+14&15];p=(p+((e>>>7|e<<25)^(e>>>18|e<<14)^e>>>3)|0)+(t[f+9&15]+((n>>>17|n<<15)^(n>>>19|n<<13)^n>>>10)|0)|0,t[f]=p}u=((l+Wl[e]|0)+p|0)+(c^o&(s^c))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,d=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&r^i&(n^r))|0,l=c,c=s,s=o,o=a+u|0,a=i,i=r,r=n,n=u+d|0;let m=e+1&15,h=t[m];if(e>=16){let e=t[m+1&15],n=t[m+14&15];h=(h+((e>>>7|e<<25)^(e>>>18|e<<14)^e>>>3)|0)+(t[m+9&15]+((n>>>17|n<<15)^(n>>>19|n<<13)^n>>>10)|0)|0,t[m]=h}u=((l+Wl[e+1]|0)+h|0)+(c^o&(s^c))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,d=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&r^i&(n^r))|0,l=c,c=s,s=o,o=a+u|0,a=i,i=r,r=n,n=u+d|0}e[0]=n+e[0]|0,e[1]=r+e[1]|0,e[2]=i+e[2]|0,e[3]=a+e[3]|0,e[4]=o+e[4]|0,e[5]=s+e[5]|0,e[6]=c+e[6]|0,e[7]=l+e[7]|0}function Xl(e,t,n,r,i,a){a.set(n);for(let n=0;;n+=64){let r=Math.min(64,Math.max(0,t-n)),o=0;for(;o+4<=r;o+=4){let t=n+o;i[o>>>2]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3]}for(let e=o>>>2;e<16;e++)i[e]=0;let s=0,c=24;for(;o<r;o++,c-=8)s|=e[n+o]<<c;t>=n&&r<64&&(i[o>>>2]=s|128<<c);let l=t-n<56;if(l&&(i[15]=t*8),Yl(a,i),l)break}let o=new Uint8Array(r);for(let e=0;e<r;e+=4)ql(o,e,a[e>>>2]);return o}function Zl(e,t,n,r){let i=!Kl,a=i?Gl:new Int32Array(16),o=i?Jl:new Int32Array(8);i&&(Kl=!0);try{return Xl(e,t,n,r,a,o)}finally{for(let e=0;e<16;e++)a[e]=0;for(let e=0;e<8;e++)o[e]=0;i&&(Kl=!1)}}function Ql(e,t){let n=e.outputLen;return Ll(e,119,(e,r)=>Zl(e,r,t,n))}var $l=class extends Vl{S;constructor(e,t){super(64,e,8,!1);let n=new Int32Array(8);n.set(t),this.S=n}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,t){for(let n=0;n<16;n++,t+=4)Gl[n]=e.getInt32(t,!1);Yl(this.S,Gl)}roundClean(){for(let e=0;e<16;e++)Gl[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<8;e++)this.S[e]=0}},eu=class extends $l{constructor(){super(32,Ul)}};let tu=Ql(zl(()=>new eu,Bl(1)),Ul);function nu(e,t,n){return n==null?Math.min(e,t):Math.min(Math.max(e,t),n)}function ru(e,t){let n=0;for(let r=0;r<e.length;r++)n+=t(e[r],r);return n}function iu(e){try{return[null,e()]}catch(e){return[e,null]}}function K(e,t,n){let r=W(U(),va(),n);return{key:e,role:t,decode(e){if(e==null)return;let t=G(r,e);return t.success?t.output:void 0},encode:e=>JSON.stringify(e)}}function au(e,t,n){let r=H(n);return{key:e,role:t,decode(e){if(e==null)return;let t=G(r,e);return t.success?t.output:void 0},encode:e=>e}}function ou(e,t){return e.pluginId===`open-pencil`&&e.key===t.key}function su(e,t){return t.decode(e?.find(e=>ou(e,t))?.value)}function cu(e,t){return(e??[]).flatMap(e=>{if(!ou(e,t))return[];let n=t.decode(e.value);return n===void 0?[]:[n]})}function lu(e,t){return{pluginId:`open-pencil`,key:e.key,value:e.encode(t)}}function uu(e,t){return e.filter(e=>!t.some(t=>ou(e,t)))}function du(e,t,n){return fu(e,t,n===void 0?[]:[n])}function fu(e,t,n){return[...uu(e,[t]),...n.map(e=>lu(t,e))]}let pu=[`button`,`textField`,`textarea`,`numberField`,`toggle`,`switch`,`checkbox`,`radio`,`radioGroup`,`toggleGroup`,`slider`,`progress`,`tabs`,`tab`,`collapsible`,`accordion`,`popover`,`tooltip`,`hoverCard`,`dropdownMenu`,`select`,`dialog`],mu={id:`disabled`,type:`boolean`,required:!1},hu={id:`invalid`,type:`boolean`,required:!1},gu={values:[{id:`value`,type:`text`,required:!0},{id:`filled`,type:`boolean`,required:!1},mu,hu],parts:[]},_u={id:`open`,type:`boolean`,required:!1},vu={values:[_u,mu],parts:[{id:`trigger`,required:!0},{id:`content`,required:!0}]},yu={button:{values:[mu],parts:[]},textField:gu,textarea:gu,numberField:{values:[{id:`value`,type:`number`,required:!1},{id:`text`,type:`text`,required:!0},mu,hu],parts:[{id:`increment`,required:!1},{id:`decrement`,required:!1}]},toggle:{values:[{id:`value`,type:`boolean`,required:!0},mu],parts:[]},switch:{values:[{id:`value`,type:`boolean`,required:!0},mu,hu],parts:[{id:`thumb`,required:!1}]},checkbox:{values:[{id:`value`,type:`boolean`,required:!0},mu,hu],parts:[{id:`indicator`,required:!1}]},radio:{values:[{id:`value`,type:`boolean`,required:!0},mu,hu],parts:[{id:`indicator`,required:!1}]},radioGroup:{values:[mu,hu],parts:[{id:`items`,required:!0,items:!0,children:`item`}]},toggleGroup:{values:[mu],parts:[{id:`items`,required:!0,items:!0,children:`item`}]},slider:{values:[{id:`value`,type:`number`,required:!1},mu],parts:[{id:`track`,required:!0},{id:`range`,required:!1},{id:`thumb`,required:!0}]},tabs:{values:[{id:`value`,type:`choice`,required:!1}],parts:[{id:`list`,required:!0,items:!0,children:`trigger`},{id:`panels`,required:!1,children:`content`}]},tab:{values:[{id:`value`,type:`boolean`,required:!0},{id:`disabled`,type:`boolean`,required:!1}],parts:[]},progress:{values:[{id:`value`,type:`number`,required:!1}],parts:[{id:`track`,required:!1},{id:`indicator`,required:!0}]},collapsible:{values:[{id:`open`,type:`boolean`,required:!1},mu],parts:[{id:`header`,required:!1},{id:`trigger`,required:!0},{id:`content`,required:!0}]},accordion:{values:[mu],parts:[{id:`items`,required:!0,items:!0,children:`item`}]},popover:vu,tooltip:vu,hoverCard:vu,dropdownMenu:{values:vu.values,parts:[{id:`trigger`,required:!0},{id:`content`,required:!0,children:`item`}]},select:{values:[_u,{id:`value`,type:`text`,required:!1},mu],parts:[{id:`trigger`,required:!0},{id:`content`,required:!0,children:`item`},{id:`viewport`,required:!1,children:`item`}]},dialog:{values:vu.values,parts:[...vu.parts,{id:`title`,required:!1,recommended:!0},{id:`description`,required:!1}]}},bu=[`group`,`label`,`separator`];function xu(e){return yu[e].values.some(e=>e.id===`invalid`)}let Su=B({propertyId:U(),on:V(U()),off:V(U())});function Cu(e){return e.max>e.min&&e.step>0}let wu=W(B({min:W(z(),ca()),max:W(z(),ca()),step:W(z(),ca()),default:W(z(),ca())}),sa(e=>Cu(e),`A number value needs max above min and a positive step`)),Tu={rest:V(U()),hover:V(U()),pressed:V(U()),focus:V(U()),disabled:V(U()),invalid:V(U())},Eu=B({propertyId:U(),...Tu}),Du=B({kind:H(pu),booleans:Na(U(),Su),texts:V(Na(U(),B({propertyId:U()})),{}),numbers:Na(U(),wu),parts:Na(U(),U()),states:V(Eu),transition:V(B({duration:W(z(),ca(),ga(0)),easing:Bo,durationVariableId:V(U()),easingVariableId:V(U())}))});function Ou(e){if(e.states?.invalid===void 0||xu(e.kind))return e;let{invalid:t,...n}=e.states;return{...e,states:n}}let ku=W(Du,xa(Ou));({...Tu});let Au=B({framework:H([`vue`,`react`]),filename:W(U(),ha(1),pa(255)),source:W(U(),pa(256e3)),module:V(W(U(),ba(`/`),pa(2048))),export:V(W(U(),ha(1),pa(255))),props:Na(U(),La())}),ju=W(U(),ha(1),pa(64)),Mu=B({key:W(U(),ua(),fa(64)),props:L(B({name:U(),types:L(U()),required:Oa(),default:V(La()),options:V(L(Ia([U(),z(),Oa()])))})),slots:V(L(ju),[])}),Nu=W(U(),ya(/^[1-9]\d{0,6}:[1-9]\d{0,6}$/)),Pu={author:Ta(U(),``),authorColor:Ta(V(B({r:z(),g:z(),b:z(),a:z()})),void 0),agent:Ta(V(U()),void 0),text:Ta(U(),``),createdAt:Ta(U(),``),deleted:V(Oa())},Fu=B({id:U(),...Pu}),Iu=B({id:U(),pageId:U(),pageName:V(U()),nodeId:V(Ma(U())),nodeName:V(Ma(U())),offsetX:V(z()),offsetY:V(z()),x:Ta(z(),0),y:Ta(z(),0),...Pu,updatedAt:Ta(U(),``),resolved:Ta(Oa(),!1),resolvedAt:V(Ma(U())),replies:Ta(L(Fu),[])}),Lu=W(L(La()),xa(e=>e.flatMap(e=>{let t=G(Iu,e);if(!t.success)return[];let n=t.output;return[{...n,updatedAt:n.updatedAt||n.createdAt}]}))),Ru=[`png`,`jpg`,`webp`,`svg`,`pdf`,`lottie`,`dotlottie`,`pptx`,`drawio`,`md`,`design-md`,`spec`];function zu(e){return Ru.some(t=>t===e)}let Bu={suffix:``,contentsOnly:!0,useAbsoluteBounds:!1,colorProfile:`DOCUMENT`,svgOutlineText:!0,svgIdAttribute:!1,svgSimplifyStroke:!0};function Vu({scale:e,format:t,size:n,...r}){let i=gn(r,(e,t)=>e===void 0||e===Bu[t]);return n?{scale:e,format:t,size:n,...i}:{scale:e,format:t,...i}}function Hu(e){return Math.min(1024,Math.max(.01,e))}let Uu=[`fast`,`smaller`,`smallest`],Wu=B({name:W(U(),ya(/^[a-z0-9]+(?:-[a-z0-9]+)*:[a-z0-9]+(?:[-_.][a-z0-9]+)*$/)),glyph:V(U()),options:V(Na(U(),Ia([z(),U()])))}),Gu=[`fill`,`stroke`],Ku=W(L(Ia([H(Gu),B({paint:H(Gu),opacities:L(W(z(),ga(0),ma(1)))})])),ha(1)),qu=B({percent:W(z(),ca(),ga(0),ma(1e4)),basis:H(Oo),size:W(z(),ca(),ga(0),ma(wi))}),Ju=B({width:V(qu),height:V(qu)}),Yu=W(U(),_a(),pa(2048)),Xu=Ra(`kind`,[B({kind:ja(`file`),path:Yu}),B({kind:ja(`bucket`),endpoint:Yu,bucket:Yu,documentId:Yu}),B({kind:ja(`cloud`),origin:Yu,workspaceId:Yu}),B({kind:ja(`community`)})]),Zu=B({key:U(),type:H([`COMPONENT`,`COMPONENT_SET`,`STYLE`,`VARIABLE_COLLECTION`]),name:U(),description:V(U(),``),contentHash:U()}),Qu=W(B({libraryId:U(),revisionId:U(),enabled:V(La()),name:V(La()),location:V(La()),assets:V(La())}),xa(({libraryId:e,revisionId:t,enabled:n,name:r,location:i,assets:a})=>{let o={libraryId:e,revisionId:t,enabled:n===!0};typeof r==`string`&&r&&(o.name=r);let s=G(Xu,i);s.success&&(o.location=s.output);let c=G(L(Zu),a);return c.success&&(o.assets=c.output),o})),$u=B({source:U(),format:H([`json`,`lottie`]),frameRate:W(z(),ca(),la(0)),fingerprint:U(),leftOut:V(L(H([`mask`,`matte`,`effect`,`text`,`missing-image`,`layer-kind`,`time-remap`,`shape-morph`,`skew`,`trim`,`trim-offset`,`gradient`,`repeater`,`merged-path`,`rounded-corners`,`offset-path`,`zig-zag`,`twist`,`pucker-bloat`]))),detached:V(ja(!0))}),ed=B({position:Co,left:V(Co),right:V(Co),top:V(Co),bottom:V(Co)}),td=W(So,da(),ga(2),ma(32)),nd=B({image:W(U(),_a()),mesh:W(B({columns:td,rows:td,points:L(ed),colors:L(wo)}),sa(e=>e.points.length===e.columns*e.rows&&e.colors.length===e.columns*e.rows,`A mesh has one point and one colour for each of its columns × rows`)),frame:V(B({width:W(So,ga(0)),height:W(So,ga(0)),key:W(U(),_a())}))}),rd=[`position`,`scale`,`rotation`,`size`,`opacity`,`path`,`text_stagger`],q=(e,t)=>({type:`number`,default:e,...t&&{unit:t}}),id={delay:q(0,`s`),duration:q(.5,`s`),easing:{type:`easing`,default:Yi(`OUT_CUBIC`)}};q(200),q(200),q(200),q(0),q(0),{...id},q(120,`%`),q(120,`%`),q(100,`%`),q(120,`%`),q(100,`%`),q(120,`%`),q(100,`%`),{...id},q(180,`°`),q(180,`°`),q(0,`°`),{...id},q(50),q(50),q(50),q(100),q(100),{...id},q(0,`%`),q(0,`%`),q(100,`%`),{...id},q(10,`%`),q(100,`%`),q(0,`%`),q(20,`%`),q(80,`%`),q(0,`%`),q(100,`%`),{...id},q(40,`px`),q(180,`°`),q(120,`%`),q(0,`%`),q(20,`px`),q(50,`%`),q(50,`%`),q(50,`%`),{...id};let ad=W(z(),ca());Ho.entries.easing;let od=B({operation:H([`SET`,`OFFSET`,`SCALE`]),keyframes:L(B({time:ad,easing:Bo,easingVariableId:V(U()),points:L(ad),segments:L(ad)}))}),sd=B({type:W(U(),_a(),pa(100)),id:V(U()),props:V(Na(U(),La())),children:V(L(Aa(()=>sd)))}),cd=B({image:W(U(),_a()),preset:B({components:W(L(sd),ha(1)),structureVersion:V(z())}),frame:V(B({width:W(z(),ca(),ga(0)),height:W(z(),ca(),ga(0)),preset:W(U(),_a())})),baked:V(B({index:W(z(),da(),ga(0)),visible:Oa(),opacity:W(z(),ca(),ga(0),ma(1))}))}),ld=B({kind:H([`heading`,`paragraph`,`list`,`quote`,`code`,`rule`,`instance`,`tokens`,`raw`]),source:W(U(),pa(1e6))}),ud=W(B({preset:V(U()),states:W(L(B({id:W(U(),_a()),name:W(U(),Sa(),_a(),pa(100)),color:B({r:W(z(),ga(0),ma(1)),g:W(z(),ga(0),ma(1)),b:W(z(),ga(0),ma(1)),a:W(z(),ga(0),ma(1))})})),ha(1))}),sa(({states:e})=>new Set(e.map(e=>e.id)).size===e.length,`Status ids must be unique`)),dd=W(U(),_a()),fd=W(z(),da(),ga(1),ma(1e5)),pd=B({url:W(U(),sa(e=>URL.canParse(e)&&/^https?:$/.test(new URL(e).protocol))),viewport:B({width:fd,height:fd})}),md=[`AUTO`,`LTR`,`RTL`],hd=W(B({x:z(),y:z(),width:z(),height:z()}),sa(({x:e,y:t,width:n,height:r})=>Number.isFinite(e+t+n+r)&&n>0&&r>0)),gd=W(ka(as),xa(e=>Object.fromEntries(Object.entries(e).filter(e=>typeof e[1]==`string`)))),_d=W(Na(U(),La()),xa(e=>Object.fromEntries(Object.entries(e).flatMap(([e,t])=>{let n=G(gd,t);return/^\d+$/.test(e)&&n.success?[[e,n.output]]:[]})))),vd=L(W(B({scale:W(z(),ca()),format:ka(zu),suffix:V(U()),size:V(B({type:H([`WIDTH`,`HEIGHT`]),value:W(z(),ca())})),contentsOnly:V(Oa()),useAbsoluteBounds:V(Oa()),colorProfile:V(Eo),svgOutlineText:V(Oa()),svgIdAttribute:V(Oa()),svgSimplifyStroke:V(Oa())}),xa(e=>({...e,scale:Hu(e.scale)})))),yd=W(B({identity:B({libraryId:U(),assetKey:U(),revisionId:U()}),sourceNodeId:V(La()),readOnly:V(La()),contentHash:V(La())}),xa(({identity:e,sourceNodeId:t,readOnly:n,contentHash:r})=>({identity:e,sourceNodeId:typeof t==`string`?t:null,readOnly:n===!0,...typeof r==`string`?{contentHash:r}:{}}))),bd=W(L(La()),xa(e=>e.flatMap(e=>{let t=G(Qu,e);return t.success?[t.output]:[]}))),xd=W(L(La()),xa(e=>Bi(e.filter(e=>typeof e==`string`&&e.length>0&&e.length<=128)))),Sd=W(U(),Sa(),_a(),pa(1e3)),Cd=B({unit:V(H(No)),expressions:V(Na(U(),B({css:Sd,resolved:V(W(z(),ca()))})))}),wd=B({version:ja(1),kind:H([`fill`,`stroke`]),index:z(),color:B({h:z(),c:z(),l:z(),a:Ta(V(z()),void 0)})}),Td=B({libraryId:U(),revisionId:U(),name:U(),catalogSource:V(U())}),J={textDirection:au(`textDirection`,`format`,md),layoutDirection:au(`layoutDirection`,`format`,md),relativeSize:K(`relativeSize`,`format`,Ju),nodeType:au(`nodeType`,`format`,[`COMPONENT_SET`,`SPEC`,`COMPONENT_RENDER`]),boundVariables:K(`boundVariables`,`format`,gd),textRunBindings:K(`textRunBindings`,`format`,_d),exportSettings:K(`exportSettings`,`format`,vd),textPathBox:K(`textPathBox`,`format`,hd),librarySource:K(`librarySource`,`bookkeeping`,yd),libraryLayer:K(`libraryLayer`,`bookkeeping`,W(U(),_a(),pa(1024))),documentId:K(`documentId`,`bookkeeping`,W(U(),_a(),pa(64))),enabledLibraries:K(`enabledLibraries`,`bookkeeping`,bd),publishedLibraryRevision:K(`publishedLibraryRevision`,`bookkeeping`,B({revision:La(),images:L(Pa([U(),U()]))})),sourceLibraryPublication:K(`sourceLibraryPublication`,`bookkeeping`,Td),thumbnail:K(`thumbnail`,`bookkeeping`,W(U(),_a(),pa(64))),comments:K(`comments`,`bookkeeping`,Lu),statuses:K(`statuses`,`bookkeeping`,ud),figCompression:au(`figCompression`,`bookkeeping`,Uu),lintIgnores:K(`lintIgnores`,`bookkeeping`,xd),status:K(`status`,`format`,dd),token:K(`token`,`format`,Cd),modeConditions:K(`modeConditions`,`format`,Na(U(),Sd)),modeAttribute:K(`modeAttribute`,`format`,W(U(),Sa(),pa(100),ya(Fo))),libraryModes:K(`libraryModes`,`format`,Na(U(),U())),okhcl:K(`okhcl`,`content`,wd),behaviour:K(`behaviour`,`content`,ku),listingPart:au(`listingPart`,`content`,bu),icon:K(`icon`,`content`,Wu),iconTint:K(`iconTint`,`content`,Ku),lottie:K(`lottie`,`content`,$u),shapeTrack:K(`shapeTrack`,`format`,od),webPage:K(`webPage`,`content`,pd),shader:K(`shader`,`content`,cd),mesh:K(`mesh`,`content`,nd),codeComponent:K(`codeComponent`,`content`,Au),codeRender:K(`codeRender`,`bookkeeping`,Mu),codeSlot:K(`codeSlot`,`content`,ju),codeSource:K(`codeSource`,`bookkeeping`,Nu),specBlock:K(`specBlock`,`content`,ld),designSystem:K(`designSystem`,`content`,ja(!0)),shaderFrame:K(`shaderFrame`,`format`,ja(!0))},Ed=Object.values(J).filter(e=>e.role===`content`);Object.values(J).filter(e=>e.role!==`content`);function Dd(e){return su(e.pluginData,J.codeSlot)??null}let Od={complete:()=>!0,text:()=>void 0,embeds:e=>Dd(e)!==null,inspects:!0,rotates:!0,resizes:!1,namedByText:!1,textSelection:`caret`},kd={small:{fontSize:16,tracking:-1.1},medium:{fontSize:24,tracking:-1.9},large:{fontSize:40,tracking:-2.2},extraLarge:{fontSize:64,tracking:-2.2},huge:{fontSize:96,tracking:-2.3}},Ad={simple:{fontFamily:`Inter`,fontWeight:500,tracked:!0},bookish:{fontFamily:`Merriweather`,fontWeight:400,tracked:!0},technical:{fontFamily:`Roboto Mono`,fontWeight:500,tracked:!0},scribbled:{fontFamily:`Figma Hand`,fontWeight:400,tracked:!1}};function jd(e,t=`simple`){let{fontSize:n,tracking:r}=kd[e],i=Ad[t].tracked;return{fontSize:n,lineHeight:ei(150),letterSpacing:ei(i?r:0)}}function Md(e,t){return Math.min(24,t*.25,e*.25)}function Nd(e,t){return Math.min(e,t)<100?8:16}function Pd(e){return e>=300}function Fd(e,t){let n=4*t/e;return[t/2+n,8+n]}let Id=(e,t)=>{let n=Math.round(e/Math.SQRT2),r=(e-n)/2,i=(t-t*Math.sqrt(1-(n/e)**2))/2;return[r,i,r,i]},Ld={SQUARE:(e,t,n)=>[n,n,n,n],ROUNDED_RECTANGLE:(e,t,n)=>{let r=Pd(e)?n*2:n;return[r,r,r,r]},ELLIPSE:Id,SUMMING_JUNCTION:Id,OR:Id,DIAMOND:(e,t)=>[e/4+4,t/4+4,e/4+4,t/4+4],TRIANGLE_UP:(e,t)=>{let[n,r]=Fd(e,t);return[e/4,n,e/4,r]},TRIANGLE_DOWN:(e,t)=>{let[n,r]=Fd(e,t);return[e/4,r,e/4,n]},PARALLELOGRAM_RIGHT:(e,t,n)=>[13*e/62+6,n,13*e/62+6,n],PARALLELOGRAM_LEFT:(e,t,n)=>[13*e/62+6,n,13*e/62+6,n],ENG_DATABASE:(e,t,n)=>[n,Md(e,t)*2+n,n,Md(e,t)],ENG_QUEUE:(e,t,n)=>[24,n,64,n],ENG_FILE:(e,t,n)=>[n,64,n,64],ENG_FOLDER:(e,t,n)=>[n,60,n,n],TRAPEZOID:(e,t,n)=>[16*e/121,n,16*e/121,n],HEXAGON:(e,t,n)=>[8*e/121,n,8*e/121,n],PREDEFINED_PROCESS:e=>Pd(e)?[48,24,48,24]:[32,16,32,16],INTERNAL_STORAGE:e=>Pd(e)?[40,40,24,24]:[24,24,16,16],SHIELD:(e,t,n)=>[n,t*.075,n,t*.1977],DOCUMENT_SINGLE:(e,t,n)=>[n,n,n,28],DOCUMENT_MULTIPLE:(e,t,n)=>[32,n,n,28],MANUAL_INPUT:(e,t,n)=>[n,24,n,n],CHEVRON:(e,t,n)=>[43,n,43,n],PENTAGON:(e,t)=>[e*.115,t*.27403,e*.115,t*.08454],OCTAGON:(e,t)=>[e*.11466,t*.1193,e*.11466,t*.1193],STAR:(e,t)=>[e*.19531,t*.3028,e*.19531,t*.109],PLUS:(e,t,n)=>[n,t*5/18,n,t*5/18],ARROW_LEFT:(e,t,n)=>[54,t*.25465,n,t*.25465],ARROW_RIGHT:(e,t,n)=>[n,t*.25465,54,t*.25465],SPEECH_BUBBLE:(e,t,n)=>[n,n,n,n+Math.min(32,Math.min(e,t)/8)]};function Rd(e,t,n){let[r,i,a,o]=Ld[e](t,n,Nd(t,n)),s=zd(r,a,t),c=zd(i,o,n);return{x:s,y:c,width:Math.max(0,t-s-a),height:Math.max(0,n-c-o)}}function zd(e,t,n){return e+t<=n?e:n*e/(e+t)}let Bd={type:`SOLID`,color:{...Ti},opacity:.8,visible:!0},Vd={textAutoResize:`HEIGHT`,layoutAlignSelf:`STRETCH`};function Hd(e,t,n){let r=Rd(e,t,n);return{layoutMode:`VERTICAL`,primaryAxisAlign:`CENTER`,counterAxisAlign:`CENTER`,primaryAxisSizing:`FIXED`,counterAxisSizing:`FIXED`,itemSpacing:0,paddingTop:r.y,paddingRight:Math.max(0,t-r.x-r.width),paddingBottom:Math.max(0,n-r.y-r.height),paddingLeft:r.x,clipsContent:!1,...e===`ROUNDED_RECTANGLE`?{cornerRadius:.4*Math.min(t,n)}:{}}}function Ud(){return{name:`Text`,fontFamily:Ad.simple.fontFamily,fontWeight:Ad.simple.fontWeight,...jd(`small`),textAlignHorizontal:`CENTER`,textAlignVertical:`TOP`,fills:[{...Bd,color:{...Bd.color}}],...Vd}}function Wd(e,t){if(t.type!==`SHAPE_WITH_TEXT`)return null;let n=e.getChildren(t.id);if(n.length!==1)return null;let[r]=n;return r.type===`TEXT`?r:null}let Gd={complete:(e,t)=>Wd(e,t)!==null,text:(e,t)=>Wd(e,t)??void 0,rotates:!0,resizes:!0,namedByText:!0,textSelection:`all`,sized:({height:e},t)=>e===void 0||e===t.height?{}:{shapeUserHeight:e,shapeTruncates:!0}};function Kd(e,t,n={}){let r=Rd(t.shapeWithTextType,t.width,t.height),i=Ud();return e.createNode(`TEXT`,t.id,{...i,x:r.x,y:r.y,width:r.width,height:Qr(i.lineHeight??null,i.fontSize??0)??void 0,text:``,...n})}function qd(e){return su(e.pluginData,J.specBlock)??null}function Jd(e,t){return t.type===`TEXT`?t:e.getChildren(t.id).find(e=>e.type===`TEXT`)}let Yd=new Set([`heading`,`paragraph`,`list`,`quote`,`code`]);function Xd(e,t,n){return e.closest(n.id,e=>e.parentId===t.id)}function Zd(e,t){let n=qd(t);return n&&Yd.has(n.kind)?Jd(e,t):void 0}let Qd={complete:()=>!0,text:(e,t,n)=>{if(n){let r=Xd(e,t,n);return r?Zd(e,r):void 0}for(let n of e.getChildren(t.id)){let t=Zd(e,n);if(t)return t}},embeds:e=>qd(e)?.kind===`instance`,rotates:!0,resizes:!0,namedByText:!1,textSelection:`caret`};({white:{r:1,g:1,b:1,a:1},gray:{r:230/255,g:230/255,b:230/255,a:1},red:{r:1,g:175/255,b:163/255,a:1},orange:{r:1,g:211/255,b:168/255,a:1},yellow:{r:1,g:226/255,b:153/255,a:1},green:{r:179/255,g:239/255,b:189/255,a:1},teal:{r:179/255,g:244/255,b:239/255,a:1},blue:{r:168/255,g:218/255,b:1,a:1},violet:{r:211/255,g:189/255,b:1,a:1},pink:{r:1,g:168/255,b:219/255,a:1}}).blue;function $d(e,t=1){return{type:`SOLID`,color:{...e},opacity:t,visible:!0}}function ef(e=1){let t=20*e;return{layoutMode:`VERTICAL`,primaryAxisAlign:`SPACE_BETWEEN`,counterAxisAlign:`MIN`,primaryAxisSizing:`HUG`,counterAxisSizing:`FIXED`,itemSpacing:16*e,paddingTop:t,paddingRight:t,paddingBottom:t,paddingLeft:t,minHeight:240*e,cornerRadius:0,clipsContent:!1}}let tf={textAutoResize:`HEIGHT`,layoutAlignSelf:`STRETCH`};function nf(e,t=1,n=e===`body`?16*t:12*t){return{name:e===`body`?`Text`:`Author`,fontFamily:`Inter`,fontWeight:500,fontSize:n,lineHeight:e===`body`?ei(150):$r(16*t),letterSpacing:ei(-1.1),textAlignHorizontal:`LEFT`,textAlignVertical:`TOP`,...tf,fills:[$d(Ti,e===`body`?.8:128/255)]}}function rf(e){return e?e.fontSize/12:1}function af(e,t){let n=e.getChildren(t.id);if(n.length!==2)return null;let[r,i]=n;return r.type!==`TEXT`||i.type!==`TEXT`?null:{body:r,author:i}}let of={complete:(e,t)=>af(e,t)!==null,text:(e,t)=>af(e,t)?.body,rotates:!1,resizes:!1,namedByText:!0,textSelection:`all`};function sf(e,t,n={},r={}){let i=n.scale??1,a=t.width-40*i,o=nf(`body`,i),s=nf(`author`,i);return{body:e.createNode(`TEXT`,t.id,{...o,width:a,height:Qr(o.lineHeight??null,o.fontSize??0)??void 0,text:n.text??``,...r.body}),author:e.createNode(`TEXT`,t.id,{...s,width:a,height:Qr(s.lineHeight??null,s.fontSize??0)??void 0,text:n.author??``,visible:n.authorVisible??!0,...r.author})}}let cf={SHAPE_WITH_TEXT:Gd,STICKY:of,CONNECTOR:gl,SPEC:Qd,COMPONENT_RENDER:Od},lf=new Set(Object.keys(cf));function uf(e){return df(e)?cf[e.type]:void 0}function df(e){return lf.has(e.type)}function ff(e){return uf(e)?.inspects===!0}function pf(e,t){let n=uf(e);return!n?.sized||t.width===void 0&&t.height===void 0?t:{...n.sized(t,e),...t}}function mf(e,t){let n=0;for(let r of e)for(let e=0;e<r.length;e++){let i=r[e],a=r[(e+1)%r.length],o=(a.x-i.x)*(t.y-i.y)-(t.x-i.x)*(a.y-i.y);i.y<=t.y?a.y>t.y&&o>0&&n++:a.y<=t.y&&o<0&&n--}return n}function hf(e,t,n){let r=mf(e,n);return t===`EVENODD`?r%2!=0:r!==0}function gf(e,t,n){let r=n.x-t.x,i=n.y-t.y,a=r*r+i*i,o=a===0?0:Math.max(0,Math.min(1,((e.x-t.x)*r+(e.y-t.y)*i)/a));return Math.hypot(e.x-(t.x+o*r),e.y-(t.y+o*i))}function _f(e,t){let n=1/0;for(let r of e){r.length===1&&(n=Math.min(n,Math.hypot(t.x-r[0].x,t.y-r[0].y)));for(let e=0;e+1<r.length;e++)n=Math.min(n,gf(t,r[e],r[e+1]))}return n}function vf(e){let{handleFrom:t,handleTo:n}=e;return t.x===0&&t.y===0&&n.x===0&&n.y===0}function yf(e){let{from:t,to:n}=e;return[{x:t.x+e.handleFrom.x,y:t.y+e.handleFrom.y},{x:n.x+e.handleTo.x,y:n.y+e.handleTo.y}]}function bf(e,t){let{from:n,to:r}=e;if(vf(e))return{x:n.x+(r.x-n.x)*t,y:n.y+(r.y-n.y)*t};let[i,a]=yf(e);return qn(n,i,a,r,t)}function xf(e,t,n,r,i=0){let a=hl(e,t)?.line,o=a?.vectorNetwork;if(!a||!o)return!1;let s=F.invert(uc(a,e));if(!s)return!1;let[c,l]=F.mapPoints(s,[n,r]),u={x:c,y:l},d=(a.strokes[0]?.weight??a.strokeWeight)/2+4+i;return o.segments.some(e=>{let t={from:o.vertices[e.start],to:o.vertices[e.end],handleFrom:e.tangentStart,handleTo:e.tangentEnd};if(vf(t))return gf(u,t.from,t.to)<=d;let n=t.from;for(let e=1;e<=24;e++){let r=bf(t,e/24);if(gf(u,n,r)<=d)return!0;n=r}return!1})}function Sf(e){return e.itemReverseZIndex&&e.layoutMode!==`NONE`?e.childIds.toReversed():e.childIds}function Cf(e){return e.maskType===`VECTOR`?{...e,fills:e.fills.map(e=>({...e,opacity:1,color:{...e.color,a:1}}))}:e}function wf(e){return e.visible&&e.isMask}function Tf(e,t){let n=[],r=0;for(;r<e.length;){if(!t(e[r])){r++;continue}let i=r;for(;r<e.length&&t(e[r]);)r++;let a=r;for(;r<e.length&&!t(e[r]);)r++;n.push({start:i,maskedStart:a,end:r})}return n}let Ef={ARROW_EQUILATERAL:Sr,TRIANGLE_FILLED:Tr,DIAMOND_FILLED:Er};function Df(e,t,n,r,i){for(let{x:a,y:o,angle:s,cap:c}of vr(e,t)){if(c===`CIRCLE_FILLED`){if(Math.hypot(r.x-a,r.y-o)<=Dr(n)+i)return!0;continue}if(c===`ARROW_LINES`){if(Cr(a,o,s,n).some(e=>gf(r,e.from,e.to)<=n/2+i))return!0;continue}let e=Ef[c](a,o,s,n);if(hf([e],`NONZERO`,r)||_f([[...e,e[0]]],r)<=i)return!0}return!1}function Of(e){return(e.independentCorners?[e.topLeftRadius,e.topRightRadius,e.bottomRightRadius,e.bottomLeftRadius]:[e.cornerRadius,e.cornerRadius,e.cornerRadius,e.cornerRadius]).map(e=>Math.max(0,e))}function kf(e,t,n){let[r,i,a,o]=n,s=(e,t,n)=>t+n>Math.max(0,e)?Math.max(0,e)/(t+n):1,c=s(e,r,i),l=s(t,i,a),u=s(e,a,o),d=s(t,o,r);return[r*Math.min(c,d),i*Math.min(c,l),a*Math.min(l,u),o*Math.min(u,d)]}function Af(e){return kf(e.width,e.height,Of(e))}let jf=Math.PI*2,Mf={startingAngle:0,endingAngle:jf,innerRadius:0};function Nf(e){let{startingAngle:t,endingAngle:n,innerRadius:r}=e.arcData??Mf,i=e.width/2,a=e.height/2,o=ri(t,n),s=o?jf:n-t,c={type:`arc`,rx:i,ry:a,start:t,sweep:s};if(r>0){let e={type:`arc`,rx:i*r,ry:a*r,start:t+s,sweep:-s};return{cx:i,cy:a,contours:o?[[c],[e]]:[[c,e]]}}return{cx:i,cy:a,contours:[o?[c]:[c,{type:`centre`}]]}}let Pf={min:3,max:60},Ff=(e,t)=>({x:e.x-t.x,y:e.y-t.y}),If=(e,t,n)=>({x:e.x+t.x*n,y:e.y+t.y*n});function Lf(e){let t=Math.hypot(e.x,e.y);return t>0?{x:e.x/t,y:e.y/t}:{x:0,y:0}}function Rf(e,t){let n={x:-e.y,y:e.x};return n.x*t.x+n.y*t.y<0?{x:e.y,y:-e.x}:n}function zf(e){let t=di(e),n=t.length,r=e=>t[(e+n)%n],i=t.map((e,t)=>{let n=Lf(Ff(e,r(t-1))),i=Lf(Ff(r(t+1),e)),a=Math.min(1,Math.max(-1,n.x*i.x+n.y*i.y)),o=Math.acos(a);return{vertex:e,incoming:n,outgoing:i,turn:o,factor:Math.tan(o/2)}}),a=e=>{let t=i[(e+n)%n],r=i[(e+1+n)%n],a=Math.hypot(r.vertex.x-t.vertex.x,r.vertex.y-t.vertex.y),o=t.factor+r.factor;return o>0?a/o:1/0},o=Math.max(0,e.cornerRadius);return i.map(({factor:e,...t},n)=>{let r=Math.min(o,a(n-1),a(n));return{...t,radius:r,extent:r*e}})}function Bf(e,t){let{radius:n,extent:r}=e,i=(1+t)*r,a=e.turn*t/2,o=n*Math.tan(a/2),s=o*Math.cos(a),c=o*Math.sin(a),l=(i-(r-n*Math.sin(a)-c)-s-c)/3;return{p:i,a:2*l,b:l,c:s,d:c,ease:a}}function Vf(e,t,n){let r=Rf(e,t);return{x:e.x*Math.cos(n)+r.x*Math.sin(n),y:e.y*Math.cos(n)+r.y*Math.sin(n)}}function Hf(e,t,n){return{type:`C`,x1:e.x,y1:e.y,x2:t.x,y2:t.y,x:n.x,y:n.y}}function Uf(e,t){let{vertex:n,incoming:r,outgoing:i,radius:a,turn:o}=e,{p:s,a:c,b:l,c:u,d,ease:f}=t,p={x:-r.x,y:-r.y},m=If(n,p,s),h=If(n,i,s),g=Rf(r,i),_=Rf(i,p),v=If(If(m,r,c+l+u),g,d),y=If(If(h,i,-(c+l+u)),_,d),b=[];f>0&&b.push(Hf(If(m,r,c),If(m,r,c+l),v));let x=o-2*f;if(x>0){let e=4/3*Math.tan(x/4)*a,t=Vf(r,i,f),n=Vf(i,r,f);b.push(Hf(If(v,t,e),If(y,n,-e),y))}return f>0&&b.push(Hf(If(h,i,-(c+l)),If(h,i,-c),h)),b}function Wf(e,t){let n=e.length,r=(e,t)=>Math.hypot(t.vertex.x-e.vertex.x,t.vertex.y-e.vertex.y)*e.extent/(e.extent+t.extent);return e.reduce((t,i,a)=>{if(!(i.extent>0))return t;let o=Math.min(r(i,e[(a-1+n)%n]),r(i,e[(a+1)%n]));return Math.min(t,o/i.extent-1)},Math.min(Math.max(t,0),1))}function Gf(e){let t=zf(e),n=Math.max(0,Wf(t,e.cornerSmoothing)),r=[],i=null,a=({x:e,y:t})=>{i&&Math.hypot(e-i.x,t-i.y)<1e-6||(r.push({type:i?`L`:`M`,x:e,y:t}),i={x:e,y:t})};for(let e of t){if(!(e.radius>0)||!(e.turn>0)){a(e.vertex);continue}let t=Bf(e,n);a(If(e.vertex,{x:-e.incoming.x,y:-e.incoming.y},t.p));for(let n of Uf(e,t))r.push(n),n.type===`C`&&(i={x:n.x,y:n.y})}return r.push({type:`Z`}),r}function Kf(e,t){for(let n of t)e.push(n)}function qf(e){let t=-1/0;for(let n of e){if(Number.isNaN(n))return NaN;n>t&&(t=n)}return t}function Jf(e){let t=1/0;for(let n of e){if(Number.isNaN(n))return NaN;n<t&&(t=n)}return t}let Yf=65536;function Xf(e,t,n,r,i){let a=Math.max(Math.hypot(e.x-2*t.x+n.x,e.y-2*t.y+n.y),Math.hypot(t.x-2*n.x+r.x,t.y-2*n.y+r.y)),o=Math.ceil(Math.sqrt(6*a/(8*i)));return Math.min(Yf,Math.max(1,o))}function Zf(e,t,n,r,i){let a=Xf(e,t,n,r,i),o=[];for(let i=1;i<=a;i++)o.push(qn(e,t,n,r,i/a));return o}function Qf(e,t,n){if(!Number.isInteger(t)||t<0)return null;let r=e.segments.at(t);if(!r||r.start<0||r.end<0)return null;let i=e.vertices.at(r.start),a=e.vertices.at(r.end);if(!i||!a)return null;let{tangentStart:o,tangentEnd:s}=r;return o.x===0&&o.y===0&&s.x===0&&s.y===0?[i,a]:[i,...Zf(i,{x:i.x+o.x,y:i.y+o.y},{x:a.x+s.x,y:a.y+s.y},a,n)]}function $f(e,t,n){let{segments:r}=e,i=r.at(t[0]??-1),a=r.at(t[1]??-1);if(!i)return[];let o=!a||i.end===a.start||i.end===a.end?i.start:i.end,s=[];for(let i of t){let t=r.at(i),a=Qf(e,i,n);if(!t||!a)continue;let c=t.start===o;Kf(s,c?a:a.toReversed()),o=c?t.end:t.start}return s}function ep(e,t){let n=[];for(let r of $n(e.segments)){let i=r.start,a=[];for(let o of r.segments){let r=e.segments[o],s=r.start===i;i=s?r.end:r.start;let c=Qf(e,o,t);if(!c){a.length>1&&n.push(a),a=[];continue}let l=s?c:c.toReversed();Kf(a,a.length>0?l.slice(1):l)}a.length>1&&n.push(a)}return n}function tp(e,t){let n=[],r=[],i=()=>{r.length>1&&n.push(r),r=[]};return Si(e,(e,n)=>{if(e===bi.CLOSE)return i();if(e===bi.MOVE){i(),r.push({x:n[0],y:n[1]});return}let a={x:n[n.length-2],y:n[n.length-1]},o=r.at(-1);if(!o||e===bi.LINE)r.push(a);else if(e===bi.QUAD){let e={x:n[0],y:n[1]},i={x:o.x+2/3*(e.x-o.x),y:o.y+2/3*(e.y-o.y)},s={x:a.x+2/3*(e.x-a.x),y:a.y+2/3*(e.y-a.y)};Kf(r,Zf(o,i,s,a,t))}else Kf(r,Zf(o,{x:n[0],y:n[1]},{x:n[2],y:n[3]},a,t))}),i(),n}function np(e,t){let n=[],r=[];for(let i of e){if(i.type===`Z`||i.type===`M`){r.length>1&&n.push(r),r=i.type===`M`?[{x:i.x,y:i.y}]:[];continue}let e=r.at(-1)??{x:0,y:0};i.type===`C`?Kf(r,Zf(e,{x:i.x1,y:i.y1},{x:i.x2,y:i.y2},{x:i.x,y:i.y},t)):r.push({x:i.x,y:i.y})}return r.length>1&&n.push(r),n}function rp(e,t,n,r,i,a,o){let s=Math.max(n,r),c=s>o?2*Math.acos(Math.max(-1,1-o/s)):Math.PI/2,l=Math.min(Yf,Math.max(1,Math.ceil(Math.abs(a-i)/Math.max(c,.001)))),u=[];for(let o=0;o<=l;o++){let s=i+(a-i)*o/l;u.push({x:e+n*Math.cos(s),y:t+r*Math.sin(s)})}return u}function ip(e){let t=e.at(0),n=e.at(-1);return!t||!n||t.x===n.x&&t.y===n.y?e:[...e,t]}function ap(e,t=`NONZERO`){return{areas:[{windingRule:t,contours:e}],lines:e.map(ip)}}function op(e,t){let{width:n,height:r}=e,[i,a,o,s]=Af(e),c=(e,n,r,i)=>r>0?rp(e,n,r,r,i,i+Math.PI/2,t):[{x:e,y:n}];return[...c(n-a,a,a,-Math.PI/2),...c(n-o,r-o,o,0),...c(s,r-s,s,Math.PI/2),...c(i,i,i,Math.PI)]}function sp(e,t){let{width:n,height:r}=e,[i,a,o,s]=Af(e),c=Math.PI/4,l=(e,n,r,i)=>r>0?rp(e,n,r,r,i,i+c,t):[{x:e,y:n}];return{lines:[[...l(i,i,i,5*c),...l(n-a,a,a,-2*c)],[...l(n-a,a,a,-c),...l(n-o,r-o,o,0)],[...l(n-o,r-o,o,c),...l(s,r-s,s,2*c)],[...l(s,r-s,s,3*c),...l(i,i,i,4*c)]],lineWeights:[...mi(e)]}}function cp(e,t){let{cx:n,cy:r,contours:i}=Nf(e);return i.map(e=>e.flatMap(e=>e.type===`centre`?[{x:n,y:r}]:rp(n,r,e.rx,e.ry,e.start,e.start+e.sweep,t)))}function lp(e,t){let n=e.vectorNetwork,r=e.fillGeometry.map(e=>({windingRule:e.windingRule,contours:e.commandsBlob.length>0?tp(e.commandsBlob,t):[]}));if(!n)return r.length===0&&e.strokeGeometry.length===0?null:{areas:r,lines:[],strokeAreas:e.strokeGeometry.map(e=>({windingRule:e.windingRule,contours:e.commandsBlob.length>0?tp(e.commandsBlob,t):[]}))};let i=new Map;for(let e of n.segments)i.set(e.start,(i.get(e.start)??0)+1),i.set(e.end,(i.get(e.end)??0)+1);let a=[],o=[];for(let[e,r]of n.segments.entries()){let s=Qf(n,e,t);s&&(a.push(s),o.push([i.get(r.start)===1,i.get(r.end)===1]))}let s=o.some(([e,t])=>e||t),c=n.regions.length===0&&(s||e.strokeGeometry.length===0);return r.length>0?{areas:r,lines:a,lineEnds:o,strokeCentered:c}:{areas:n.regions.length>0?n.regions.map(e=>({windingRule:e.windingRule,contours:e.loops.map(e=>$f(n,e,t))})):[{windingRule:`NONZERO`,contours:ep(n,t)}],lines:a,lineEnds:o,strokeCentered:c}}function up(e,t){switch(e.type){case`RECTANGLE`:case`ROUNDED_RECTANGLE`:{let n=ap([op(e,t)]);return e.independentStrokeWeights?{...n,...sp(e,t)}:n}case`ELLIPSE`:return e.fillGeometry.length>0?lp(e,t):ap(cp(e,t));case`POLYGON`:case`STAR`:return ap(np(Gf(e),t));case`LINE`:return{areas:[],lines:[[{x:0,y:0},{x:e.width,y:e.height}]],lineEnds:[[!0,!0]]};case`VECTOR`:return lp(e,t);default:return null}}let dp=.25;function fp(e,t){return hf(e.contours,e.windingRule,t)}function pp(e,t){let n=hi(e,t);return Number.isFinite(n)?n:e.strokeWeight}function mp(e){let t=0;for(let n of e.strokes){if(!Br(n))continue;let r=pp(e,n),i=e.type===`LINE`||n.align===`OUTSIDE`;t=Math.max(t,i?r:r/2)}let n=e.strokes.filter(Br);return Math.max(t,dr(n,e.strokeCap,e.vectorNetwork))}function hp(e,t,n,r){let i=F.invert(uc(t,e));if(!i)return null;let[a,o]=F.mapPoints(i,[n,r]);return{x:a,y:o}}function gp(e,t,n,r,i){let a=Math.max(1e-6,Math.min(i,r/4)/4);for(let i of e)for(let e=0;e+1<i.length;e++){let o=i[e],s=i[e+1];if(o.x===s.x&&o.y===s.y||gf(n,o,s)>r)continue;let c=s.x-o.x,l=s.y-o.y,u=Math.hypot(c,l),d=-l/u,f=c/u,p=((n.x-o.x)*c+(n.y-o.y)*l)/(u*u),m=Math.abs((n.x-o.x)*d+(n.y-o.y)*f),h=Math.sqrt(Math.max(0,r*r-m*m))/u,g=Math.max(0,p-h),_=Math.min(1,p+h);for(let e=0;e<=8;e++){let n=g+(_-g)*e/8,r=o.x+c*n,i=o.y+l*n,s=t(r+d*a,i+f*a),u=t(r-d*a,i-f*a);if(s!==null&&u!==null&&s!==u)return!0}}return!1}function _p(e,t,n){let r={distance:_f([e],n),beyond:0,across:0};if(!t||e.length<2)return r;let i=[[t[0],e[0],e[1]],[t[1],e[e.length-1],e[e.length-2]]];for(let[e,t,a]of i){if(!e)continue;let i=t.x-a.x,o=t.y-a.y,s=Math.hypot(i,o);if(s===0)continue;let c=((n.x-t.x)*i+(n.y-t.y)*o)/s;c<=0||Math.hypot(n.x-t.x,n.y-t.y)>r.distance+1e-9||(r.beyond=c,r.across=Math.abs((n.x-t.x)*o-(n.y-t.y)*i)/s)}return r}function vp(e,t,n){let r=(t,n)=>e.areas.some(e=>fp(e,{x:t,y:n})),i=e.areas.flatMap(e=>e.contours.map(yp)),{strokeAreas:a}=e;return{inside:r(t.x,t.y),local:t,edgeWithin:e=>gp(i,r,t,e,n),lines:e.lines.map((n,r)=>_p(n,e.lineEnds?.[r],t)),lineWeights:e.lineWeights,closed:e.areas.some(e=>e.contours.length>0),centered:e.strokeCentered,strokeAreaWithin:a?e=>a.some(e=>fp(e,t))||gp(a.flatMap(e=>e.contours.map(yp)),(e,t)=>a.some(n=>fp(n,{x:e,y:t})),t,e,n):void 0}}function yp(e){let t=e.at(0);return t?[...e,t]:e}let bp={UNION:e=>e.some(Boolean),INTERSECT:e=>e.length>0&&e.every(Boolean),SUBTRACT:([e=!1,...t])=>e&&!t.some(Boolean),EXCLUDE:e=>Mi(e).length%2==1};function xp(e,t,n){if(t.type===`BOOLEAN_OPERATION`&&t.fillGeometry.length===0)return e.getChildren(t.id).filter(e=>e.visible).flatMap(t=>xp(e,t,n));let r=t.type===`BOOLEAN_OPERATION`?up({...t,type:`VECTOR`,vectorNetwork:null},n):up(t,n);if(!r)return[];let i=uc(t,e);return[...r.lines,...r.areas.flatMap(e=>e.contours.map(yp))].map(e=>e.map(e=>{let[t,n]=F.mapPoints(i,[e.x,e.y]);return{x:t,y:n}}))}function Sp(e,t,n,r,i){let a=e.getChildren(t.id).filter(e=>e.visible);if(a.length===0)return null;let o=bp[t.booleanOperation??`UNION`],s=(t,n)=>{let r=[];for(let o of a){let a=Cp(e,o,t,n,i);if(!a)return null;r.push(a.inside)}return o(r)},c=s(n,r);if(c===null)return null;let l={x:n,y:r},u=a.flatMap(t=>xp(e,t,i));return{inside:c,edgeWithin:e=>gp(u,s,l,e,i),lines:[],closed:!0,strokeOnEdge:!0}}function Cp(e,t,n,r,i){if(t.type===`BOOLEAN_OPERATION`&&t.fillGeometry.length===0)return Sp(e,t,n,r,i);let a=t.type===`BOOLEAN_OPERATION`?up({...t,type:`VECTOR`,vectorNetwork:null},i):up(t,i);if(!a)return null;let o=hp(e,t,n,r);return o?vp(a,o,i):null}function wp(e,t,n){return e===`INSIDE`?n?t:0:e===`OUTSIDE`?n?0:t:t/2}function Tp(e,t,n,r){if(n.strokeAreaWithin)return n.strokeAreaWithin(r);let i=n.closed&&!n.centered?t.align:`CENTER`;if(n.strokeOnEdge){let a=pp(e,t);return n.edgeWithin(wp(i,a,n.inside)+r)}let a=t.cap??e.strokeCap,o=a===`NONE`,s=(e,t)=>o&&e.beyond>0?Math.hypot(e.beyond,Math.max(0,e.across-t))<=r:e.distance<=t+r;if(e.type===`LINE`&&n.local){let i=pp(e,t);if(!(i>0))return!1;let{start:o,end:c}=Ar(e.width,e.height,i,a);if(s(_p([o,c],[!0,!0],n.local),i/2))return!0;if(!ur(a))return!1;let l={x:0,y:0};return Df({vertices:[o,c],segments:[{start:0,end:1,tangentStart:l,tangentEnd:l}],regions:[]},a,i,n.local,r)}let c=e.type===`VECTOR`?e.vectorNetwork:null;if(c&&n.local){let i=pp(e,t);if(i>0&&Df(c,a,i,n.local,r))return!0}return n.lines.some((r,a)=>{let o=n.lineWeights?.[a]??pp(e,t);return o>0&&s(r,wp(i,o,n.inside))})}function Ep(e,t,n,r,i=0){let a=Cp(e,t,n,r,i>0?Math.min(dp,i/4):dp);return a?t.fills.filter(Br).length>0&&a.closed&&(a.inside||a.edgeWithin(i))?!0:t.strokes.some(e=>Br(e)&&Tp(t,e,a,i)):null}let Dp=new Set([`CANVAS`,`FRAME`,`GROUP`,`SECTION`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`,`SLIDE`,`SLIDE_ROW`,`SLIDE_GRID`,`SPEC`]),Op=new Set([`SLIDE_ROW`,`SLIDE_GRID`]),kp=new Set([`COMPONENT`,`INSTANCE`]);function Ap(e){return e.fills.some(Br)||e.strokes.some(Br)}function jp(e,t){let n=t.parentId?e.nodes.get(t.parentId):void 0;return n?.type===`CANVAS`||n?.type===`SECTION`}function Mp(e,t){return t.type===`FRAME`&&t.layoutMode!==`NONE`&&jp(e,t)}function Np(e,t,n){let r=n.get(e.id);if(r!==void 0)return r;let i=e.parentId?t.getNode(e.parentId):void 0,a=gc(e)||(i?Np(i,t,n):!1);return n.set(e.id,a),a}function Pp(e,t,n,r,i,a=0){if(!Np(n,r,i)){let i=r.getAbsolutePosition(n.id);return e>=i.x-a&&e<=i.x+n.width+a&&t>=i.y-a&&t<=i.y+n.height+a}let o=uc(n,r),s=F.invert(o);if(!s)return!1;let[c,l]=F.mapPoints(s,[e,t]);return c>=-a&&c<=n.width+a&&l>=-a&&l<=n.height+a}function Fp(e,t=0,n=!1,r=!1,i){return{deep:e,pad:t,instanceBodies:n,locked:r,transformCache:new Map,drawn:i}}function Ip(e,t,n,r){return e.drawn?e.drawn(t,{x:n,y:r}):{x:n,y:r}}function Lp(e,t,n){return t.type===`COMPONENT`||Ap(t)||Mp(e,t)?!0:n.instanceBodies&&t.type===`INSTANCE`}function Rp(e,t,n){return e.locked||!n?e:t}function zp(e,t,n,r,i){if(r.type===`GROUP`){let a=Ip(i,r,t,n);if(!i.drawn&&!Pp(a.x,a.y,r,e,i.transformCache,i.pad))return null;let o=Hp(e,t,n,r.id,i);return o?Rp(r,o,i.deep):null}let a=Hp(e,t,n,r.id,i);if(a)return Rp(r,a,!0);let o=Ip(i,r,t,n);return Pp(o.x,o.y,r,e,i.transformCache)&&Lp(e,r,i)?r:null}function Bp(e,t){let n=Tf(t,t=>{let n=e.nodes.get(t);return n!==void 0&&wf(n)}),r=n.length-1;return e=>{for(;r>=0&&n[r].start>e;)r--;let t=n.at(r);return t&&r>=0&&e>=t.maskedStart?t:void 0}}function Vp(e,t,n,r,i,a){return!i||r.slice(i.start,i.maskedStart).some(r=>{let i=e.nodes.get(r);if(!i)return!1;let o=Ip(a,i,t,n);if(!Dp.has(i.type))return Wp(e,o.x,o.y,Cf(i),a.transformCache,0);if(Ap(i)&&Pp(o.x,o.y,i,e,a.transformCache))return!0;let s={...a,deep:!0,pad:0,locked:!0};return Hp(e,t,n,i.id,s)!==null})}function Hp(e,t,n,r,i){let a=e.nodes.get(r);if(!a)return null;let{transformCache:o,pad:s}=i;if(cc(a)){let r=Ip(i,a,t,n);if(!Pp(r.x,r.y,a,e,o))return null}let c=Sf(a),l=Bp(e,c),u=new Map,d=r=>{if(!r)return!0;let a=u.get(r);return a===void 0&&(a=Vp(e,t,n,c,r,i),u.set(r,a)),a};for(let r=c.length-1;r>=0;r--){let a=l(r),u=e.nodes.get(c[r]);if(!u||u.internalOnly||!u.visible||u.locked&&!i.locked||!d(a))continue;let f=Ip(i,u,t,n);if(Dp.has(u.type)){if(kp.has(u.type)&&!i.deep){if(Pp(f.x,f.y,u,e,o))return u;continue}let r=zp(e,t,n,u,i);if(r)return r;continue}if(u.type===`CONNECTOR`){if(xf(e,u,f.x,f.y,s))return u;continue}if(Wp(e,f.x,f.y,u,o,s)||Up(e,t,n,u,i))return u}return null}function Up(e,t,n,r,i){return ff(r)?Hp(e,t,n,r.id,{...i,deep:!0,locked:!0})!==null:!1}function Wp(e,t,n,r,i,a){return Pp(t,n,r,e,i,a+mp(r))?Ep(e,r,t,n,a)??Pp(t,n,r,e,i,a):!1}function Gp(e,t,n,r){return Hp(e,t,n,r??e.rootId,Fp(!1))}function Kp(e,t,n,r,i=0,a){return Hp(e,t,n,r??e.rootId,Fp(!0,i,!1,!1,a))}function qp(e,t,n=!0){return t.type===`COMPONENT_SET`||Op.has(t.type)?!0:t.childIds.length===0?!1:t.type===`SECTION`||t.type===`SLIDE`||n&&t.type===`FRAME`&&jp(e,t)}function Jp(e,t,n,r,i=!0,a=!1,o){let s=new Map;for(let c=t.childIds.length-1;c>=0;c--){let l=e.nodes.get(t.childIds[c]);if(!l||l.internalOnly||!l.visible||l.type!==`FRAME`||l.locked&&!a||qp(e,l,i)&&!Mp(e,l))continue;let u=Ip({drawn:o},l,n,r);if(Pp(u.x,u.y,l,e,s))return l}return null}function Yp(e,t,n,r,i){let a=new Set;for(let t=i;t&&t!==n&&!a.has(t);)a.add(t),t=e.nodes.get(t)?.parentId??null;for(let i of t){let t=e.nodes.get(i);t&&t.childIds.length>0&&t.type!==`GROUP`&&t.type!==`BOOLEAN_OPERATION`&&(r||t.type!==`FRAME`||!jp(e,t))&&a.add(i);let o=t?.parentId;for(;o&&o!==n&&!a.has(o);)a.add(o),o=e.nodes.get(o)?.parentId}return a}function Xp(e,t,n,r,i,a={}){let{pad:o=0,framesOpen:s=!0,enteredId:c=null,locked:l=!1,drawn:u}=a,d=Hp(e,t,n,r,Fp(!0,o,!0,l,u));if(!d){let i=e.nodes.get(r);return i?Jp(e,i,t,n,s,l,u):null}let f=[];for(let t=d;t&&t.id!==r;)f.unshift(t),t=t.parentId?e.nodes.get(t.parentId):void 0;let p=Yp(e,i,r,s,c);for(let t of f)if(t.locked||!p.has(t.id)&&!qp(e,t,s))return t;let m=f.at(-1);return m?Jp(e,m,t,n,s,l,u)||(Mp(e,m)||p.has(m.id)&&!qp(e,m,s)?m:null):null}function Zp(e,t,n=!0){let r=e.nodes.get(t);return r!==void 0&&qp(e,r,n)}function Qp(e,t,n,r){let i=Hp(e,t,n,r,Fp(!0));for(let t=i??void 0;t&&t.id!==r;){if(!qp(e,t)||Mp(e,t))return null;t=t.parentId?e.nodes.get(t.parentId):void 0}return i}function $p(e,t,n,r){let i=e.nodes.get(t);return i!==void 0&&Pp(n,r,i,e,new Map)}let em=new Set([`FRAME`,`SECTION`,`COMPONENT`,`INSTANCE`,`SLIDE`]),tm=new Set([`FRAME`,`SECTION`,`INSTANCE`,`SLIDE`]);function nm(e){let{componentSetIds:t}=e;return t?{takes:e=>tm.has(e.type)||e.type===`COMPONENT_SET`&&t.has(e.id),passThrough:new Set([...Op,`GROUP`])}:{takes:e=>em.has(e.type),passThrough:new Set([...Op,`GROUP`,`COMPONENT_SET`])}}function rm(e,t,n,r,i,a,o){if(cc(r)&&!Pp(t,n,r,e,o))return null;let s=Sf(r);for(let r=s.length-1;r>=0;r--){let c=s[r];if(i.has(c))continue;let l=e.nodes.get(c);if(!l||l.internalOnly||!l.visible||l.locked)continue;let u=a.takes(l);if(!u&&!a.passThrough.has(l.type))continue;let d=rm(e,t,n,l,i,a,o);if(d)return d;if(u&&Pp(t,n,l,e,o))return l}return null}function im(e,t,n,r,i,a={}){let o=e.nodes.get(i??e.rootId);return o?rm(e,t,n,o,r,nm(a),new Map):null}function am(e){if(!Number.isInteger(e)||e<=0)throw RangeError(`length must be a positive integer`);let t=4294967296,n=t-t%e,r=new Uint32Array(1);do crypto.getRandomValues(r);while(r[0]>=n);return r[0]%e}function om(){return 2+am(2147483646)}let sm=om(),cm=1;function lm(){return`${sm}:${cm++}`}function um(e,t,n){let r=e.getNode(t);if(!r)return{};let i=gn(n,(e,t)=>r[t]===e);return yn(i)||e.updateNode(t,i),i}function dm(e){let t=Ci(e.fillGeometry);return t!==null&&[t.x,t.y,t.width,t.height].every(Number.isFinite)}function fm(e){return e.type===`BOOLEAN_OPERATION`&&e.childIds.length===0&&!((e.width>0||e.height>0)&&dm(e))}function pm(e){return e===`VERTICAL`?`VERTICAL`:`HORIZONTAL`}function mm(e,t){if(!(!e||e.layoutMode===`NONE`||t.layoutPositioning===`ABSOLUTE`))return e}function hm(e,t){return t.parentId?e.getNode(t.parentId):void 0}function gm(e,t,n){return e.layoutMode===`NONE`?!1:n===pm(e.layoutMode)?t.layoutGrow>0:t.layoutAlignSelf===`STRETCH`||t.layoutAlignSelf===`AUTO`&&e.layoutMode!==`GRID`&&e.counterAxisAlign===`STRETCH`}function _m(e,t){if(e.layoutMode!==`NONE`)return Sm(e.layoutMode,t)}function vm(e,t){return e===`WIDTH_AND_HEIGHT`||t===`VERTICAL`&&e===`HEIGHT`}function ym(e,t){if(e.type===`TEXT`)return vm(e.textAutoResize,t);let n=_m(e,t);return n!==void 0&&e[n]===`HUG`}function bm(e,t,n){return xm(hm(e,t),t,n)}function xm(e,t,n){let r=mm(e,t);return r&&gm(r,t,n)?`FILL`:ym(t,n)&&(r||t.layoutMode!==`NONE`)?`HUG`:`FIXED`}function Sm(e,t){return t===pm(e)?`primaryAxisSizing`:`counterAxisSizing`}let Cm=[];function wm(e,t={}){let n=Cm.at(-1);return t.booleanBounds||!n?t:{...t,booleanBounds:t=>n(e,t)}}function Tm(e){let t={x:e.x,y:e.y,width:e.width,height:e.height};return e.type===`BOOLEAN_OPERATION`?{...t,fillGeometry:Gc(e.fillGeometry),strokeGeometry:Gc(e.strokeGeometry)}:e.type===`CONNECTOR`?{...t,connectorStart:structuredClone(e.connectorStart),connectorEnd:structuredClone(e.connectorEnd)}:t}function Em(e,t){let n=[],r=!0;return e.closest(t,t=>(oc.has(t.type)?!r&&t.type===`BOOLEAN_OPERATION`&&(r=!Qm(e,t)):r=!1,r&&n.push(t),!1)),n}function Dm(e,t){let n=[];return t.parentId&&e.closest(t.parentId,e=>(e.type===`BOOLEAN_OPERATION`&&n.push(e.id),!1)),n}function Om(e,t){let n=new Map;for(let r of t){let t=Em(e,r);for(let[e,r]of t.entries())n.set(r.id,{node:r,depth:Math.max(n.get(r.id)?.depth??0,t.length-e)})}return[...n.values()].sort((e,t)=>t.depth-e.depth).map(({node:e})=>e)}function km(e){let t=e.filter(e=>e.visible),n=Tf(t,wf);return(n.length===0?t:[...t.slice(0,n[0].start),...n.flatMap(e=>t.slice(e.start,e.maskedStart))]).filter(e=>!fm(e))}function Am(e,t,n,r){let i=km(t);return i.length>0?pc(i,n,e):{x:r.x,y:r.y,width:0,height:0}}function jm(e,t,n){let r={x:e.x-t,y:e.y-n};return e.type===`CONNECTOR`?{...r,...jc(e,({x:e,y:r})=>({x:e-t,y:r-n}))}:r}function Mm(e,t,n,r,i){if(!gc(t)){let a=(t.type===`BOOLEAN_OPERATION`?i.booleanBounds?.(t):null)??Am(e,r,n,t);return{box:a,shift:{x:a.x-t.x,y:a.y-t.y}}}if(t.type===`BOOLEAN_OPERATION`)return null;let a=Am(e,r,t.id,{x:0,y:0});return{box:yc(t,a),shift:{x:a.x,y:a.y}}}function Nm(e,t){return Math.abs(e-t)<=1e-9*Math.max(1,Math.abs(t))}function Pm(e,t,n,r={}){if(!t.parentId)return null;let i=Mm(e,t,t.parentId,n,r);if(!i)return null;let{box:a,shift:o}=i;if(Nm(o.x,0)&&Nm(o.y,0)&&Nm(a.width,t.width)&&Nm(a.height,t.height))return null;let s=new Map([[t.id,a]]);for(let e of n)s.set(e.id,jm(e,o.x,o.y));return s}function Fm(e,t,n,r,i){let a=Pm(e,t,n,i);if(a){for(let e of[t,...n])r.before.has(e.id)||r.before.set(e.id,Tm(e));for(let[t,n]of a)e.updateNode(t,n)}}function Im(e,t,n){if(t.type===`BOOLEAN_OPERATION`){Lm(e,t,n);return}if(t.type!==`GROUP`||!t.parentId)return;let r=e.getNode(t.parentId)?.childIds.indexOf(t.id)??-1;n.removed.push({node:structuredClone(t),index:r}),e.deleteNode(t.id)}function Lm(e,t,n){let r=Tm(t),i={x:0,y:0,width:0,height:0,fillGeometry:[],strokeGeometry:[]};P(r,i)||(n.before.has(t.id)||n.before.set(t.id,r),e.updateNode(t.id,i))}function Rm(e,t,n={}){let r={before:new Map,removed:[]},i=wm(e,n);for(let n of Om(e,t)){let t=e.getChildren(n.id);t.length===0?Im(e,n,r):Fm(e,n,t,r,i)}return r.before.size===0&&r.removed.length===0?null:r}function zm({start:e,placed:t}){return Nm(t.width,e.width)&&Nm(t.height,e.height)&&t.flipX===e.flipX&&t.flipY===e.flipY}function Bm(e){let{start:t,placed:n}=e;return Nm(n.x,t.x)&&Nm(n.y,t.y)&&zm(e)}function Vm(e,t,n){return e.childIds.every(e=>{let r=t(e),i=n(e);return!r?.visible||!i||Bm({start:r,placed:i})&&Vm(r,t,n)})}let Hm=.01;function Um(e){return vi(e.strokes,e.strokeCap,e.vectorNetwork,e)}function Wm(e){return Math.max(Um(e),Um({...e,independentStrokeWeights:!1}))}function Gm(e,t,n){let r=F.multiply(t,vc(e)),i=e.childIds.flatMap(e=>n(e)??[]).filter(e=>e.visible);if(i.length>0)return i.flatMap(e=>Gm(e,r,n));let a=Wm(e);return[si(li(r,{x:-a,y:-a,width:e.width+2*a,height:e.height+2*a}))]}function Km(e,t,n){let r=ui(t.flatMap(e=>Gm(e,F.identity(),n)));return r.x<=Hm&&r.y<=Hm&&r.x+r.width>=e.width-Hm&&r.y+r.height>=e.height-Hm}function qm(e,t,n,r){let i=t.filter(({start:e})=>e.visible);if(!i.every(zm)||!i.every(({start:e})=>Vm(e,n,r))||!Km(e,i.map(({start:e})=>e),n))return null;let a=i.map(({start:e,placed:t})=>({x:t.x-e.x,y:t.y-e.y})),o=a.at(0);if(!o||!a.every(e=>Nm(e.x,o.x)&&Nm(e.y,o.y)))return null;let{x:s,y:c,width:l,height:u}=e;return{x:s+o.x,y:c+o.y,width:l,height:u}}let Jm=[`x`,`y`,`width`,`height`];function Ym(e,t){return Jm.some(n=>e[n]!==t[n])}function Xm(e,t){return[...t].flatMap(([t,n])=>{let r=e.getNode(t);return!r||!Ym(n,r)?[]:[t,...Dm(e,r)]})}function Zm(e,t){let n=t.parentId?e.getNode(t.parentId):void 0;return n?n.layoutMode!==`NONE`&&t.layoutPositioning!==`ABSOLUTE`:!1}function Qm(e,t){let n=e.closest(t.id,t=>!oc.has(t.type)||Zm(e,t));return n!==void 0&&oc.has(n.type)}function $m(e,t){return t?.type===`BOOLEAN_OPERATION`&&t.childIds.length>0&&!Qm(e,t)}function eh(e,t,n={}){let r=wm(e,n);if(!r.booleanBounds)return null;let i=Bi(Xm(e,t)).filter(t=>$m(e,e.getNode(t)));return i.length>0?Rm(e,i,r):null}function th(e,t,n,r,i){let a=Math.round(r)-Math.round(n);if(i===`MAX`)return{position:e+a,size:t};if(i===`CENTER`)return{position:e+Math.round(r/2)-Math.round(n/2),size:t};if(i===`STRETCH`){let n=t+a;return n===0?{position:e,size:t}:n>0?{position:e,size:n}:{position:e+n,size:-n,flipped:!0}}if(i===`SCALE`&&n>0){let i=r/n;return{position:e*i,size:t*i}}return{position:e,size:t}}let nh=new Set([`STRETCH`,`SCALE`]);function rh(e,t,n){return n===`MAX`?{position:e.position+e.size-t,size:t}:n===`CENTER`?{position:e.position+(e.size-t)/2,size:t}:{position:e.position,size:t}}function ih(e,t,n,r,i){let a=nh.has(n);return i===null||a===nh.has(r)?{x:e,y:t}:a?{x:e,y:rh(t,e.size/i,r)}:{x:rh(e,t.size*i,n),y:t}}let ah=new Set([`FRAME`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`,`SLIDE`]);function oh(e,t,n,r){let i=rh({position:e.x,size:e.width},t.width,n),a=rh({position:e.y,size:e.height},t.height,r);return{x:i.position,y:a.position,width:i.size,height:a.size}}function sh(e){let t=e.targetAspectRatio;return!t||!(t.x>0)||!(t.y>0)||e.type===`TEXT`&&e.textAutoResize!==`NONE`?null:t.x/t.y}function ch(e,t,n){return t===`width`?{width:n,height:n/e}:{width:n*e,height:n}}let lh=(e,t)=>{if(typeof e==`number`){if(t===3)return{mode:`rgb`,r:(e>>8&15|e>>4&240)/255,g:(e>>4&15|e&240)/255,b:(e&15|e<<4&240)/255};if(t===4)return{mode:`rgb`,r:(e>>12&15|e>>8&240)/255,g:(e>>8&15|e>>4&240)/255,b:(e>>4&15|e&240)/255,alpha:(e&15|e<<4&240)/255};if(t===6)return{mode:`rgb`,r:(e>>16&255)/255,g:(e>>8&255)/255,b:(e&255)/255};if(t===8)return{mode:`rgb`,r:(e>>24&255)/255,g:(e>>16&255)/255,b:(e>>8&255)/255,alpha:(e&255)/255}}},uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dh=e=>lh(uh[e.toLowerCase()],6),fh=/^#?([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})$/i,ph=e=>{let t;return(t=e.match(fh))?lh(parseInt(t[1],16),t[1].length):void 0},mh=`([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)`,hh=`${mh}%`,gh=`(?:${mh}%|${mh})`,_h=`(?:${mh}%|${mh}|none)`,vh=`(?:${mh}(deg|grad|rad|turn)|${mh})`,yh=`\\s*,\\s*`;RegExp(`^`+_h+`$`);let bh=RegExp(`^rgba?\\(\\s*${mh}${yh}${mh}${yh}${mh}\\s*(?:,\\s*${gh}\\s*)?\\)$`),xh=RegExp(`^rgba?\\(\\s*${hh}${yh}${hh}${yh}${hh}\\s*(?:,\\s*${gh}\\s*)?\\)$`),Sh=e=>{let t={mode:`rgb`},n;if(n=e.match(bh))n[1]!==void 0&&(t.r=n[1]/255),n[2]!==void 0&&(t.g=n[2]/255),n[3]!==void 0&&(t.b=n[3]/255);else if(n=e.match(xh))n[1]!==void 0&&(t.r=n[1]/100),n[2]!==void 0&&(t.g=n[2]/100),n[3]!==void 0&&(t.b=n[3]/100);else return;return n[4]===void 0?n[5]!==void 0&&(t.alpha=Math.max(0,Math.min(1,+n[5]))):t.alpha=Math.max(0,Math.min(1,n[4]/100)),t},Ch=(e,t)=>e===void 0?void 0:typeof e==`object`?e.mode===void 0?t?{...e,mode:t}:void 0:e:Kh(e),wh=(e=`rgb`)=>t=>(t=Ch(t,e))===void 0?void 0:t.mode===e?t:Th[t.mode][e]?Th[t.mode][e](t):e===`rgb`?Th[t.mode].rgb(t):Th.rgb[e](Th[t.mode].rgb(t)),Th={},Eh={},Dh=[],Oh={},kh=e=>e,Ah=e=>(Th[e.mode]={...Th[e.mode],...e.toMode},Object.keys(e.fromMode||{}).forEach(t=>{Th[t]||(Th[t]={}),Th[t][e.mode]=e.fromMode[t]}),e.ranges||={},e.difference||={},e.channels.forEach(t=>{if(e.ranges[t]===void 0&&(e.ranges[t]=[0,1]),!e.interpolate[t])throw Error(`Missing interpolator for: ${t}`);typeof e.interpolate[t]==`function`&&(e.interpolate[t]={use:e.interpolate[t]}),e.interpolate[t].fixup||(e.interpolate[t].fixup=kh)}),Eh[e.mode]=e,(e.parse||[]).forEach(t=>{Mh(t,e.mode)}),wh(e.mode)),jh=e=>Eh[e],Mh=(e,t)=>{if(typeof e==`string`){if(!t)throw Error(`'mode' required when 'parser' is a string`);Oh[e]=t}else typeof e==`function`&&Dh.indexOf(e)<0&&Dh.push(e)},Nh=/[^\x00-\x7F]|[a-zA-Z_]/,Ph=/[^\x00-\x7F]|[-\w]/,Y={Function:`function`,Ident:`ident`,Number:`number`,Percentage:`percentage`,ParenClose:`)`,None:`none`,Hue:`hue`,Alpha:`alpha`},X=0;function Fh(e){let t=e[X],n=e[X+1];return t===`-`||t===`+`?/\d/.test(n)||n===`.`&&/\d/.test(e[X+2]):t===`.`?/\d/.test(n):/\d/.test(t)}function Ih(e){if(X>=e.length)return!1;let t=e[X];if(Nh.test(t))return!0;if(t===`-`){if(e.length-X<2)return!1;let t=e[X+1];return!!(t===`-`||Nh.test(t))}return!1}let Lh={deg:1,rad:180/Math.PI,grad:9/10,turn:360};function Rh(e){let t=``;if((e[X]===`-`||e[X]===`+`)&&(t+=e[X++]),t+=zh(e),e[X]===`.`&&/\d/.test(e[X+1])&&(t+=e[X++]+zh(e)),(e[X]===`e`||e[X]===`E`)&&((e[X+1]===`-`||e[X+1]===`+`)&&/\d/.test(e[X+2])?t+=e[X++]+e[X++]+zh(e):/\d/.test(e[X+1])&&(t+=e[X++]+zh(e))),Ih(e)){let n=Bh(e);return n===`deg`||n===`rad`||n===`turn`||n===`grad`?{type:Y.Hue,value:t*Lh[n]}:void 0}return e[X]===`%`?(X++,{type:Y.Percentage,value:+t}):{type:Y.Number,value:+t}}function zh(e){let t=``;for(;/\d/.test(e[X]);)t+=e[X++];return t}function Bh(e){let t=``;for(;X<e.length&&Ph.test(e[X]);)t+=e[X++];return t}function Vh(e){let t=Bh(e);return e[X]===`(`?(X++,{type:Y.Function,value:t}):t===`none`?{type:Y.None,value:void 0}:{type:Y.Ident,value:t}}function Hh(e=``){let t=e.trim(),n=[],r;for(X=0;X<t.length;){if(r=t[X++],r===`
`||r===`	`||r===` `){for(;X<t.length&&(t[X]===`
`||t[X]===`	`||t[X]===` `);)X++;continue}if(r===`,`)return;if(r===`)`){n.push({type:Y.ParenClose});continue}if(r===`+`){if(X--,Fh(t)){n.push(Rh(t));continue}return}if(r===`-`){if(X--,Fh(t)){n.push(Rh(t));continue}if(Ih(t)){n.push({type:Y.Ident,value:Bh(t)});continue}return}if(r===`.`){if(X--,Fh(t)){n.push(Rh(t));continue}return}if(r===`/`){for(;X<t.length&&(t[X]===`
`||t[X]===`	`||t[X]===` `);)X++;let e;if(Fh(t)&&(e=Rh(t),e.type!==Y.Hue)){n.push({type:Y.Alpha,value:e});continue}if(Ih(t)&&Bh(t)===`none`){n.push({type:Y.Alpha,value:{type:Y.None,value:void 0}});continue}return}if(/\d/.test(r)){X--,n.push(Rh(t));continue}if(Nh.test(r)){X--,n.push(Vh(t));continue}return}return n}function Uh(e){e._i=0;let t=e[e._i++];if(!t||t.type!==Y.Function||t.value!==`color`||(t=e[e._i++],t.type!==Y.Ident))return;let n=Oh[t.value];if(!n)return;let r={mode:n},i=Wh(e,!1);if(!i)return;let a=jh(n).channels;for(let e=0,t,n;e<a.length;e++)t=i[e],n=a[e],t.type!==Y.None&&(r[n]=t.type===Y.Number?t.value:t.value/100,n===`alpha`&&(r[n]=Math.max(0,Math.min(1,r[n]))));return r}function Wh(e,t){let n=[],r;for(;e._i<e.length;){if(r=e[e._i++],r.type===Y.None||r.type===Y.Number||r.type===Y.Alpha||r.type===Y.Percentage||t&&r.type===Y.Hue){n.push(r);continue}if(r.type===Y.ParenClose){if(e._i<e.length)return;continue}return}if(!(n.length<3||n.length>4)){if(n.length===4){if(n[3].type!==Y.Alpha)return;n[3]=n[3].value}return n.length===3&&n.push({type:Y.None,value:void 0}),n.every(e=>e.type!==Y.Alpha)?n:void 0}}function Gh(e,t){e._i=0;let n=e[e._i++];if(!n||n.type!==Y.Function)return;let r=Wh(e,t);if(r)return r.unshift(n.value),r}let Kh=e=>{if(typeof e!=`string`)return;let t=Hh(e),n=t?Gh(t,!0):void 0,r,i=0,a=Dh.length;for(;i<a;)if((r=Dh[i++](e,n))!==void 0)return r;return t?Uh(t):void 0};function qh(e,t){if(!t||t[0]!==`rgb`&&t[0]!==`rgba`)return;let n={mode:`rgb`},[,r,i,a,o]=t;if(!(r.type===Y.Hue||i.type===Y.Hue||a.type===Y.Hue))return r.type!==Y.None&&(n.r=r.type===Y.Number?r.value/255:r.value/100),i.type!==Y.None&&(n.g=i.type===Y.Number?i.value/255:i.value/100),a.type!==Y.None&&(n.b=a.type===Y.Number?a.value/255:a.value/100),o.type!==Y.None&&(n.alpha=Math.min(1,Math.max(0,o.type===Y.Number?o.value:o.value/100))),n}let Jh=e=>e===`transparent`?{mode:`rgb`,r:0,g:0,b:0,alpha:0}:void 0,Yh=(e,t,n)=>e+n*(t-e),Xh=e=>{let t=[];for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1];r===void 0&&i===void 0?t.push(void 0):r!==void 0&&i!==void 0?t.push([r,i]):t.push(r===void 0?[i,i]:[r,r])}return t},Z=(e=>t=>{let n=Xh(t);return t=>{let r=t*n.length,i=t>=1?n.length-1:Math.max(Math.floor(r),0),a=n[i];return a===void 0?void 0:e(a[0],a[1],r-i)}})(Yh),Zh=e=>{let t=!1,n=e.map(e=>e===void 0?1:(t=!0,e));return t?n:e},Qh={mode:`rgb`,channels:[`r`,`g`,`b`,`alpha`],parse:[qh,ph,Sh,dh,Jh,`srgb`],serialize:`srgb`,interpolate:{r:Z,g:Z,b:Z,alpha:{use:Z,fixup:Zh}},gamut:!0,white:{r:1,g:1,b:1},black:{r:0,g:0,b:0}},$h=(e=0)=>Math.abs(e)**(563/256)*Math.sign(e),eg=e=>{let t=$h(e.r),n=$h(e.g),r=$h(e.b),i={mode:`xyz65`,x:.5766690429101305*t+.1855582379065463*n+.1882286462349947*r,y:.297344975250536*t+.6273635662554661*n+.0752914584939979*r,z:.0270313613864123*t+.0706888525358272*n+.9913375368376386*r};return e.alpha!==void 0&&(i.alpha=e.alpha),i},tg=e=>Math.abs(e)**(256/563)*Math.sign(e),ng=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`a98`,r:tg(e*2.0415879038107465-t*.5650069742788597-.3447313507783297*n),g:tg(e*-.9692436362808798+t*1.8759675015077206+.0415550574071756*n),b:tg(e*.0134442806320312-t*.1183623922310184+1.0151749943912058*n)};return r!==void 0&&(i.alpha=r),i},rg=(e=0)=>{let t=Math.abs(e);return t<=.04045?e/12.92:(Math.sign(e)||1)*((t+.055)/1.055)**2.4},ig=({r:e,g:t,b:n,alpha:r})=>{let i={mode:`lrgb`,r:rg(e),g:rg(t),b:rg(n)};return r!==void 0&&(i.alpha=r),i},ag=e=>{let{r:t,g:n,b:r,alpha:i}=ig(e),a={mode:`xyz65`,x:.4123907992659593*t+.357584339383878*n+.1804807884018343*r,y:.2126390058715102*t+.715168678767756*n+.0721923153607337*r,z:.0193308187155918*t+.119194779794626*n+.9505321522496607*r};return i!==void 0&&(a.alpha=i),a},og=(e=0)=>{let t=Math.abs(e);return t>.0031308?(Math.sign(e)||1)*(1.055*t**(1/2.4)-.055):e*12.92},sg=({r:e,g:t,b:n,alpha:r},i=`rgb`)=>{let a={mode:i,r:og(e),g:og(t),b:og(n)};return r!==void 0&&(a.alpha=r),a},cg=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=sg({r:e*3.2409699419045226-t*1.537383177570094-.4986107602930034*n,g:e*-.9692436362808796+t*1.8759675015077204+.0415550574071756*n,b:e*.0556300796969936-t*.2039769588889765+1.0569715142428784*n});return r!==void 0&&(i.alpha=r),i},lg={...Qh,mode:`a98`,parse:[`a98-rgb`],serialize:`a98-rgb`,fromMode:{rgb:e=>ng(ag(e)),xyz65:ng},toMode:{rgb:e=>cg(eg(e)),xyz65:eg}},ug=e=>(e%=360)<0?e+360:e,dg=(e,t)=>e.map((n,r,i)=>{if(n===void 0)return n;let a=ug(n);return r===0||e[r-1]===void 0?a:t(a-ug(i[r-1]))}).reduce((e,t)=>!e.length||t===void 0||e[e.length-1]===void 0?(e.push(t),e):(e.push(t+e[e.length-1]),e),[]),fg=e=>dg(e,e=>Math.abs(e)<=180?e:e-360*Math.sign(e)),pg=[-.14861,1.78277,-.29227,-.90649,1.97294,0],mg=Math.PI/180,hg=180/Math.PI,gg=pg[3]*pg[4],_g=pg[1]*pg[4],vg=pg[1]*pg[2]-pg[0]*pg[3],yg=({r:e,g:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(vg*n+e*gg-t*_g)/(vg+gg-_g),a=n-i,o=(pg[4]*(t-i)-pg[2]*a)/pg[3],s={mode:`cubehelix`,l:i,s:i===0||i===1?void 0:Math.sqrt(a*a+o*o)/(pg[4]*i*(1-i))};return s.s&&(s.h=Math.atan2(o,a)*hg-120),r!==void 0&&(s.alpha=r),s},bg=({h:e,s:t,l:n,alpha:r})=>{let i={mode:`rgb`};e=(e===void 0?0:e+120)*mg,n===void 0&&(n=0);let a=t===void 0?0:t*n*(1-n),o=Math.cos(e),s=Math.sin(e);return i.r=n+a*(pg[0]*o+pg[1]*s),i.g=n+a*(pg[2]*o+pg[3]*s),i.b=n+a*(pg[4]*o+pg[5]*s),r!==void 0&&(i.alpha=r),i},xg=(e,t)=>{if(e.h===void 0||t.h===void 0||!e.s||!t.s)return 0;let n=ug(e.h),r=ug(t.h),i=Math.sin((r-n+360)/2*Math.PI/180);return 2*Math.sqrt(e.s*t.s)*i},Sg=(e,t)=>{if(e.h===void 0||t.h===void 0)return 0;let n=ug(e.h),r=ug(t.h);return Math.abs(r-n)>180?n-(r-360*Math.sign(r-n)):r-n},Cg=(e,t)=>{if(e.h===void 0||t.h===void 0||!e.c||!t.c)return 0;let n=ug(e.h),r=ug(t.h),i=Math.sin((r-n+360)/2*Math.PI/180);return 2*Math.sqrt(e.c*t.c)*i},wg=(e=`rgb`,t=[1,1,1,0])=>{let n=jh(e),r=n.channels,i=n.difference,a=wh(e);return(e,n)=>{let o=a(e),s=a(n);return Math.sqrt(r.reduce((e,n,r)=>{let a=i[n]?i[n](o,s):o[n]-s[n];return e+(t[r]||0)*(isNaN(a)?0:a)**2},0))}},Tg=e=>{let t=e.reduce((e,t)=>{if(t!==void 0){let n=t*Math.PI/180;e.sin+=Math.sin(n),e.cos+=Math.cos(n)}return e},{sin:0,cos:0}),n=Math.atan2(t.sin,t.cos)*180/Math.PI;return n<0?360+n:n},Eg={mode:`cubehelix`,channels:[`h`,`s`,`l`,`alpha`],parse:[`--cubehelix`],serialize:`--cubehelix`,ranges:{h:[0,360],s:[0,4.614],l:[0,1]},fromMode:{rgb:yg},toMode:{rgb:bg},interpolate:{h:{use:Z,fixup:fg},s:Z,l:Z,alpha:{use:Z,fixup:Zh}},difference:{h:xg},average:{h:Tg}},Dg=({l:e,a:t,b:n,alpha:r},i=`lch`)=>{t===void 0&&(t=0),n===void 0&&(n=0);let a=Math.sqrt(t*t+n*n),o={mode:i,l:e,c:a};return a&&(o.h=ug(Math.atan2(n,t)*180/Math.PI)),r!==void 0&&(o.alpha=r),o},Og=({l:e,c:t,h:n,alpha:r},i=`lab`)=>{n===void 0&&(n=0);let a={mode:i,l:e,a:t?t*Math.cos(n/180*Math.PI):0,b:t?t*Math.sin(n/180*Math.PI):0};return r!==void 0&&(a.alpha=r),a},kg=29**3/3**3,Ag=6**3/29**3,jg={X:.3457/.3585,Y:1,Z:.2958/.3585},Mg={X:.3127/.329,Y:1,Z:.3583/.329},Ng=e=>e**3>Ag?e**3:(116*e-16)/kg,Pg=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(e+16)/116,a=t/500+i,o=i-n/200,s={mode:`xyz65`,x:Ng(a)*Mg.X,y:Ng(i)*Mg.Y,z:Ng(o)*Mg.Z};return r!==void 0&&(s.alpha=r),s},Fg=e=>cg(Pg(e)),Ig=e=>e>Ag?Math.cbrt(e):(kg*e+16)/116,Lg=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Ig(e/Mg.X),a=Ig(t/Mg.Y),o=Ig(n/Mg.Z),s={mode:`lab65`,l:116*a-16,a:500*(i-a),b:200*(a-o)};return r!==void 0&&(s.alpha=r),s},Rg=e=>{let t=Lg(ag(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t},zg=26/180*Math.PI,Bg=Math.cos(zg),Vg=Math.sin(zg),Hg=100/Math.log(139/100),Ug=({l:e,c:t,h:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`lab65`,l:(Math.exp(e*1/Hg)-1)/.0039},a=(Math.exp(.0435*t*1*1)-1)/.075,o=a*Math.cos(n/180*Math.PI-zg),s=a*Math.sin(n/180*Math.PI-zg);return i.a=o*Bg-s/.83*Vg,i.b=o*Vg+s/.83*Bg,r!==void 0&&(i.alpha=r),i},Wg=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=t*Bg+n*Vg,a=.83*(n*Bg-t*Vg),o=Math.sqrt(i*i+a*a),s={mode:`dlch`,l:Hg/1*Math.log(1+.0039*e),c:Math.log(1+.075*o)/(.0435*1*1)};return s.c&&(s.h=ug((Math.atan2(a,i)+zg)/Math.PI*180)),r!==void 0&&(s.alpha=r),s},Gg=e=>Ug(Dg(e,`dlch`)),Kg=e=>Og(Wg(e),`dlab`),qg={mode:`dlab`,parse:[`--din99o-lab`],serialize:`--din99o-lab`,toMode:{lab65:Gg,rgb:e=>Fg(Gg(e))},fromMode:{lab65:Kg,rgb:e=>Kg(Rg(e))},channels:[`l`,`a`,`b`,`alpha`],ranges:{l:[0,100],a:[-40.09,45.501],b:[-40.469,44.344]},interpolate:{l:Z,a:Z,b:Z,alpha:{use:Z,fixup:Zh}}},Jg={mode:`dlch`,parse:[`--din99o-lch`],serialize:`--din99o-lch`,toMode:{lab65:Ug,dlab:e=>Og(e,`dlab`),rgb:e=>Fg(Ug(e))},fromMode:{lab65:Wg,dlab:e=>Dg(e,`dlch`),rgb:e=>Wg(Rg(e))},channels:[`l`,`c`,`h`,`alpha`],ranges:{l:[0,100],c:[0,51.484],h:[0,360]},interpolate:{l:Z,c:Z,h:{use:Z,fixup:fg},alpha:{use:Z,fixup:Zh}},difference:{h:Cg},average:{h:Tg}};function Yg({h:e,s:t,i:n,alpha:r}){e=ug(e===void 0?0:e),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.abs(e/60%2-1),a;switch(Math.floor(e/60)){case 0:a={r:n*(1+t*(3/(2-i)-1)),g:n*(1+t*(3*(1-i)/(2-i)-1)),b:n*(1-t)};break;case 1:a={r:n*(1+t*(3*(1-i)/(2-i)-1)),g:n*(1+t*(3/(2-i)-1)),b:n*(1-t)};break;case 2:a={r:n*(1-t),g:n*(1+t*(3/(2-i)-1)),b:n*(1+t*(3*(1-i)/(2-i)-1))};break;case 3:a={r:n*(1-t),g:n*(1+t*(3*(1-i)/(2-i)-1)),b:n*(1+t*(3/(2-i)-1))};break;case 4:a={r:n*(1+t*(3*(1-i)/(2-i)-1)),g:n*(1-t),b:n*(1+t*(3/(2-i)-1))};break;case 5:a={r:n*(1+t*(3/(2-i)-1)),g:n*(1-t),b:n*(1+t*(3*(1-i)/(2-i)-1))};break;default:a={r:n*(1-t),g:n*(1-t),b:n*(1-t)}}return a.mode=`rgb`,r!==void 0&&(a.alpha=r),a}function Xg({r:e,g:t,b:n,alpha:r}){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.max(e,t,n),a=Math.min(e,t,n),o={mode:`hsi`,s:e+t+n===0?0:1-3*a/(e+t+n),i:(e+t+n)/3};return i-a!==0&&(o.h=(i===e?(t-n)/(i-a)+(t<n)*6:i===t?(n-e)/(i-a)+2:(e-t)/(i-a)+4)*60),r!==void 0&&(o.alpha=r),o}let Zg={mode:`hsi`,toMode:{rgb:Yg},parse:[`--hsi`],serialize:`--hsi`,fromMode:{rgb:Xg},channels:[`h`,`s`,`i`,`alpha`],ranges:{h:[0,360]},gamut:`rgb`,interpolate:{h:{use:Z,fixup:fg},s:Z,i:Z,alpha:{use:Z,fixup:Zh}},difference:{h:xg},average:{h:Tg}};function Qg({h:e,s:t,l:n,alpha:r}){e=ug(e===void 0?0:e),t===void 0&&(t=0),n===void 0&&(n=0);let i=n+t*(n<.5?n:1-n),a=i-(i-n)*2*Math.abs(e/60%2-1),o;switch(Math.floor(e/60)){case 0:o={r:i,g:a,b:2*n-i};break;case 1:o={r:a,g:i,b:2*n-i};break;case 2:o={r:2*n-i,g:i,b:a};break;case 3:o={r:2*n-i,g:a,b:i};break;case 4:o={r:a,g:2*n-i,b:i};break;case 5:o={r:i,g:2*n-i,b:a};break;default:o={r:2*n-i,g:2*n-i,b:2*n-i}}return o.mode=`rgb`,r!==void 0&&(o.alpha=r),o}function $g({r:e,g:t,b:n,alpha:r}){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.max(e,t,n),a=Math.min(e,t,n),o={mode:`hsl`,s:i===a?0:(i-a)/(1-Math.abs(i+a-1)),l:.5*(i+a)};return i-a!==0&&(o.h=(i===e?(t-n)/(i-a)+(t<n)*6:i===t?(n-e)/(i-a)+2:(e-t)/(i-a)+4)*60),r!==void 0&&(o.alpha=r),o}let e_=(e,t)=>{switch(t){case`deg`:return+e;case`rad`:return e/Math.PI*180;case`grad`:return e/10*9;case`turn`:return e*360}},t_=RegExp(`^hsla?\\(\\s*${vh}${yh}${hh}${yh}${hh}\\s*(?:,\\s*${gh}\\s*)?\\)$`),n_=e=>{let t=e.match(t_);if(!t)return;let n={mode:`hsl`};return t[3]===void 0?t[1]!==void 0&&t[2]!==void 0&&(n.h=e_(t[1],t[2])):n.h=+t[3],t[4]!==void 0&&(n.s=Math.min(Math.max(0,t[4]/100),1)),t[5]!==void 0&&(n.l=Math.min(Math.max(0,t[5]/100),1)),t[6]===void 0?t[7]!==void 0&&(n.alpha=Math.max(0,Math.min(1,+t[7]))):n.alpha=Math.max(0,Math.min(1,t[6]/100)),n};function r_(e,t){if(!t||t[0]!==`hsl`&&t[0]!==`hsla`)return;let n={mode:`hsl`},[,r,i,a,o]=t;if(r.type!==Y.None){if(r.type===Y.Percentage)return;n.h=r.value}if(i.type!==Y.None){if(i.type===Y.Hue)return;n.s=i.value/100}if(a.type!==Y.None){if(a.type===Y.Hue)return;n.l=a.value/100}return o.type!==Y.None&&(n.alpha=Math.min(1,Math.max(0,o.type===Y.Number?o.value:o.value/100))),n}let i_={mode:`hsl`,toMode:{rgb:Qg},fromMode:{rgb:$g},channels:[`h`,`s`,`l`,`alpha`],ranges:{h:[0,360]},gamut:`rgb`,parse:[r_,n_],serialize:e=>`hsl(${e.h===void 0?`none`:e.h} ${e.s===void 0?`none`:e.s*100+`%`} ${e.l===void 0?`none`:e.l*100+`%`}${e.alpha<1?` / ${e.alpha}`:``})`,interpolate:{h:{use:Z,fixup:fg},s:Z,l:Z,alpha:{use:Z,fixup:Zh}},difference:{h:xg},average:{h:Tg}};function a_({h:e,s:t,v:n,alpha:r}){e=ug(e===void 0?0:e),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.abs(e/60%2-1),a;switch(Math.floor(e/60)){case 0:a={r:n,g:n*(1-t*i),b:n*(1-t)};break;case 1:a={r:n*(1-t*i),g:n,b:n*(1-t)};break;case 2:a={r:n*(1-t),g:n,b:n*(1-t*i)};break;case 3:a={r:n*(1-t),g:n*(1-t*i),b:n};break;case 4:a={r:n*(1-t*i),g:n*(1-t),b:n};break;case 5:a={r:n,g:n*(1-t),b:n*(1-t*i)};break;default:a={r:n*(1-t),g:n*(1-t),b:n*(1-t)}}return a.mode=`rgb`,r!==void 0&&(a.alpha=r),a}function o_({r:e,g:t,b:n,alpha:r}){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.max(e,t,n),a=Math.min(e,t,n),o={mode:`hsv`,s:i===0?0:1-a/i,v:i};return i-a!==0&&(o.h=(i===e?(t-n)/(i-a)+(t<n)*6:i===t?(n-e)/(i-a)+2:(e-t)/(i-a)+4)*60),r!==void 0&&(o.alpha=r),o}let s_={mode:`hsv`,toMode:{rgb:a_},parse:[`--hsv`],serialize:`--hsv`,fromMode:{rgb:o_},channels:[`h`,`s`,`v`,`alpha`],ranges:{h:[0,360]},gamut:`rgb`,interpolate:{h:{use:Z,fixup:fg},s:Z,v:Z,alpha:{use:Z,fixup:Zh}},difference:{h:xg},average:{h:Tg}};function c_({h:e,w:t,b:n,alpha:r}){if(t===void 0&&(t=0),n===void 0&&(n=0),t+n>1){let e=t+n;t/=e,n/=e}return a_({h:e,s:n===1?1:1-t/(1-n),v:1-n,alpha:r})}function l_(e){let t=o_(e);if(t===void 0)return;let n=t.s===void 0?0:t.s,r=t.v===void 0?0:t.v,i={mode:`hwb`,w:(1-n)*r,b:1-r};return t.h!==void 0&&(i.h=t.h),t.alpha!==void 0&&(i.alpha=t.alpha),i}function u_(e,t){if(!t||t[0]!==`hwb`)return;let n={mode:`hwb`},[,r,i,a,o]=t;if(r.type!==Y.None){if(r.type===Y.Percentage)return;n.h=r.value}if(i.type!==Y.None){if(i.type===Y.Hue)return;n.w=i.value/100}if(a.type!==Y.None){if(a.type===Y.Hue)return;n.b=a.value/100}return o.type!==Y.None&&(n.alpha=Math.min(1,Math.max(0,o.type===Y.Number?o.value:o.value/100))),n}let d_={mode:`hwb`,toMode:{rgb:c_},fromMode:{rgb:l_},channels:[`h`,`w`,`b`,`alpha`],ranges:{h:[0,360]},gamut:`rgb`,parse:[u_],serialize:e=>`hwb(${e.h===void 0?`none`:e.h} ${e.w===void 0?`none`:e.w*100+`%`} ${e.b===void 0?`none`:e.b*100+`%`}${e.alpha<1?` / ${e.alpha}`:``})`,interpolate:{h:{use:Z,fixup:fg},w:Z,b:Z,alpha:{use:Z,fixup:Zh}},difference:{h:Sg},average:{h:Tg}},f_=.1593017578125,p_=78.84375,m_=.8359375,h_=18.8515625,g_=18.6875;function __(e){if(e<0)return 0;let t=e**(1/p_);return 1e4*(Math.max(0,t-m_)/(h_-g_*t))**(1/f_)}function v_(e){if(e<0)return 0;let t=(e/1e4)**f_;return((m_+h_*t)/(1+g_*t))**p_}let y_=e=>Math.max(e/203,0),b_=({i:e,t,p:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=__(e+.008609037037932761*t+.11102962500302593*n),a=__(e-.00860903703793275*t-.11102962500302599*n),o=__(e+.5600313357106791*t-.32062717498731885*n),s={mode:`xyz65`,x:y_(2.070152218389422*i-1.3263473389671556*a+.2066510476294051*o),y:y_(.3647385209748074*i+.680566024947227*a-.0453045459220346*o),z:y_(-.049747207535812*i-.0492609666966138*a+1.1880659249923042*o)};return r!==void 0&&(s.alpha=r),s},x_=(e=0)=>Math.max(e*203,0),S_=({x:e,y:t,z:n,alpha:r})=>{let i=x_(e),a=x_(t),o=x_(n),s=v_(.3592832590121217*i+.6976051147779502*a-.0358915932320289*o),c=v_(-.1920808463704995*i+1.1004767970374323*a+.0753748658519118*o),l=v_(.0070797844607477*i+.0748396662186366*a+.8433265453898765*o),u={mode:`itp`,i:.5*s+.5*c,t:1.61376953125*s-3.323486328125*c+1.709716796875*l,p:4.378173828125*s-4.24560546875*c-.132568359375*l};return r!==void 0&&(u.alpha=r),u},C_={mode:`itp`,channels:[`i`,`t`,`p`,`alpha`],parse:[`--ictcp`],serialize:`--ictcp`,toMode:{xyz65:b_,rgb:e=>cg(b_(e))},fromMode:{xyz65:S_,rgb:e=>S_(ag(e))},ranges:{i:[0,.581],t:[-.369,.272],p:[-.164,.331]},interpolate:{i:Z,t:Z,p:Z,alpha:{use:Z,fixup:Zh}}},w_=e=>{if(e<0)return 0;let t=(e/1e4)**f_;return((m_+h_*t)/(1+g_*t))**134.03437499999998},T_=(e=0)=>Math.max(e*203,0),E_=({x:e,y:t,z:n,alpha:r})=>{e=T_(e),t=T_(t),n=T_(n);let i=1.15*e-.15*n,a=.66*t+.34*e,o=w_(.41478972*i+.579999*a+.014648*n),s=w_(-.20151*i+1.120649*a+.0531008*n),c=w_(-.0166008*i+.2648*a+.6684799*n),l=(o+s)/2,u={mode:`jab`,j:.44*l/(1-.56*l)-16295499532821565e-27,a:3.524*o-4.066708*s+.542708*c,b:.199076*o+1.096799*s-1.295875*c};return r!==void 0&&(u.alpha=r),u},D_=16295499532821565e-27,O_=e=>{if(e<0)return 0;let t=e**(1/134.03437499999998);return 1e4*((m_-t)/(g_*t-h_))**(1/f_)},k_=e=>e/203,A_=({j:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(e+D_)/(.44+.56*(e+D_)),a=O_(i+.13860504*t+.058047316*n),o=O_(i-.13860504*t-.058047316*n),s=O_(i-.096019242*t-.8118919*n),c={mode:`xyz65`,x:k_(1.661373024652174*a-.914523081304348*o+.23136208173913045*s),y:k_(-.3250758611844533*a+1.571847026732543*o-.21825383453227928*s),z:k_(-.090982811*a-.31272829*o+1.5227666*s)};return r!==void 0&&(c.alpha=r),c},j_=e=>{let t=E_(ag(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t},M_=e=>cg(A_(e)),N_={mode:`jab`,channels:[`j`,`a`,`b`,`alpha`],parse:[`--jzazbz`],serialize:`--jzazbz`,fromMode:{rgb:j_,xyz65:E_},toMode:{rgb:M_,xyz65:A_},ranges:{j:[0,.222],a:[-.109,.129],b:[-.185,.134]},interpolate:{j:Z,a:Z,b:Z,alpha:{use:Z,fixup:Zh}}},P_=({j:e,a:t,b:n,alpha:r})=>{t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.sqrt(t*t+n*n),a={mode:`jch`,j:e,c:i};return i&&(a.h=ug(Math.atan2(n,t)*180/Math.PI)),r!==void 0&&(a.alpha=r),a},F_=({j:e,c:t,h:n,alpha:r})=>{n===void 0&&(n=0);let i={mode:`jab`,j:e,a:t?t*Math.cos(n/180*Math.PI):0,b:t?t*Math.sin(n/180*Math.PI):0};return r!==void 0&&(i.alpha=r),i},I_={mode:`jch`,parse:[`--jzczhz`],serialize:`--jzczhz`,toMode:{jab:F_,rgb:e=>M_(F_(e))},fromMode:{rgb:e=>P_(j_(e)),jab:P_},channels:[`j`,`c`,`h`,`alpha`],ranges:{j:[0,.221],c:[0,.19],h:[0,360]},interpolate:{h:{use:Z,fixup:fg},c:Z,j:Z,alpha:{use:Z,fixup:Zh}},difference:{h:Cg},average:{h:Tg}},L_=29**3/3**3,R_=6**3/29**3,z_=e=>e**3>R_?e**3:(116*e-16)/L_,B_=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(e+16)/116,a=t/500+i,o=i-n/200,s={mode:`xyz50`,x:z_(a)*jg.X,y:z_(i)*jg.Y,z:z_(o)*jg.Z};return r!==void 0&&(s.alpha=r),s},V_=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=sg({r:e*3.1341359569958707-t*1.6173863321612538-.4906619460083532*n,g:e*-.978795502912089+t*1.916254567259524+.03344273116131949*n,b:e*.07195537988411677-t*.2289768264158322+1.405386058324125*n});return r!==void 0&&(i.alpha=r),i},H_=e=>V_(B_(e)),U_=e=>{let{r:t,g:n,b:r,alpha:i}=ig(e),a={mode:`xyz50`,x:.436065742824811*t+.3851514688337912*n+.14307845442264197*r,y:.22249319175623702*t+.7168870538238823*n+.06061979053616537*r,z:.013923904500943465*t+.09708128566574634*n+.7140993584005155*r};return i!==void 0&&(a.alpha=i),a},W_=e=>e>R_?Math.cbrt(e):(L_*e+16)/116,G_=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=W_(e/jg.X),a=W_(t/jg.Y),o=W_(n/jg.Z),s={mode:`lab`,l:116*a-16,a:500*(i-a),b:200*(a-o)};return r!==void 0&&(s.alpha=r),s},K_=e=>{let t=G_(U_(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t};function q_(e,t){if(!t||t[0]!==`lab`)return;let n={mode:`lab`},[,r,i,a,o]=t;if(!(r.type===Y.Hue||i.type===Y.Hue||a.type===Y.Hue))return r.type!==Y.None&&(n.l=Math.min(Math.max(0,r.value),100)),i.type!==Y.None&&(n.a=i.type===Y.Number?i.value:i.value*125/100),a.type!==Y.None&&(n.b=a.type===Y.Number?a.value:a.value*125/100),o.type!==Y.None&&(n.alpha=Math.min(1,Math.max(0,o.type===Y.Number?o.value:o.value/100))),n}let J_={mode:`lab`,toMode:{xyz50:B_,rgb:H_},fromMode:{xyz50:G_,rgb:K_},channels:[`l`,`a`,`b`,`alpha`],ranges:{l:[0,100],a:[-125,125],b:[-125,125]},parse:[q_],serialize:e=>`lab(${e.l===void 0?`none`:e.l} ${e.a===void 0?`none`:e.a} ${e.b===void 0?`none`:e.b}${e.alpha<1?` / ${e.alpha}`:``})`,interpolate:{l:Z,a:Z,b:Z,alpha:{use:Z,fixup:Zh}}},Y_={...J_,mode:`lab65`,parse:[`--lab-d65`],serialize:`--lab-d65`,toMode:{xyz65:Pg,rgb:Fg},fromMode:{xyz65:Lg,rgb:Rg},ranges:{l:[0,100],a:[-125,125],b:[-125,125]}};function X_(e,t){if(!t||t[0]!==`lch`)return;let n={mode:`lch`},[,r,i,a,o]=t;if(r.type!==Y.None){if(r.type===Y.Hue)return;n.l=Math.min(Math.max(0,r.value),100)}if(i.type!==Y.None&&(n.c=Math.max(0,i.type===Y.Number?i.value:i.value*150/100)),a.type!==Y.None){if(a.type===Y.Percentage)return;n.h=a.value}return o.type!==Y.None&&(n.alpha=Math.min(1,Math.max(0,o.type===Y.Number?o.value:o.value/100))),n}let Z_={mode:`lch`,toMode:{lab:Og,rgb:e=>H_(Og(e))},fromMode:{rgb:e=>Dg(K_(e)),lab:Dg},channels:[`l`,`c`,`h`,`alpha`],ranges:{l:[0,100],c:[0,150],h:[0,360]},parse:[X_],serialize:e=>`lch(${e.l===void 0?`none`:e.l} ${e.c===void 0?`none`:e.c} ${e.h===void 0?`none`:e.h}${e.alpha<1?` / ${e.alpha}`:``})`,interpolate:{h:{use:Z,fixup:fg},c:Z,l:Z,alpha:{use:Z,fixup:Zh}},difference:{h:Cg},average:{h:Tg}},Q_={...Z_,mode:`lch65`,parse:[`--lch-d65`],serialize:`--lch-d65`,toMode:{lab65:e=>Og(e,`lab65`),rgb:e=>Fg(Og(e,`lab65`))},fromMode:{rgb:e=>Dg(Rg(e),`lch65`),lab65:e=>Dg(e,`lch65`)},ranges:{l:[0,100],c:[0,150],h:[0,360]}},$_=({l:e,u:t,v:n,alpha:r})=>{t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.sqrt(t*t+n*n),a={mode:`lchuv`,l:e,c:i};return i&&(a.h=ug(Math.atan2(n,t)*180/Math.PI)),r!==void 0&&(a.alpha=r),a},ev=({l:e,c:t,h:n,alpha:r})=>{n===void 0&&(n=0);let i={mode:`luv`,l:e,u:t?t*Math.cos(n/180*Math.PI):0,v:t?t*Math.sin(n/180*Math.PI):0};return r!==void 0&&(i.alpha=r),i},tv=(e,t,n)=>4*e/(e+15*t+3*n),nv=(e,t,n)=>9*t/(e+15*t+3*n),rv=tv(jg.X,jg.Y,jg.Z),iv=nv(jg.X,jg.Y,jg.Z),av=e=>e<=R_?L_*e:116*Math.cbrt(e)-16,ov=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=av(t/jg.Y),a=tv(e,t,n),o=nv(e,t,n);!isFinite(a)||!isFinite(o)?i=a=o=0:(a=13*i*(a-rv),o=13*i*(o-iv));let s={mode:`luv`,l:i,u:a,v:o};return r!==void 0&&(s.alpha=r),s},sv=(e,t,n)=>4*e/(e+15*t+3*n),cv=(e,t,n)=>9*t/(e+15*t+3*n),lv=sv(jg.X,jg.Y,jg.Z),uv=cv(jg.X,jg.Y,jg.Z),dv=({l:e,u:t,v:n,alpha:r})=>{if(e===void 0&&(e=0),e===0)return{mode:`xyz50`,x:0,y:0,z:0};t===void 0&&(t=0),n===void 0&&(n=0);let i=t/(13*e)+lv,a=n/(13*e)+uv,o=jg.Y*(e<=8?e/L_:((e+16)/116)**3),s={mode:`xyz50`,x:9*i*o/(4*a),y:o,z:o*(12-3*i-20*a)/(4*a)};return r!==void 0&&(s.alpha=r),s},fv={mode:`lchuv`,toMode:{luv:ev,rgb:e=>V_(dv(ev(e)))},fromMode:{rgb:e=>$_(ov(U_(e))),luv:$_},channels:[`l`,`c`,`h`,`alpha`],parse:[`--lchuv`],serialize:`--lchuv`,ranges:{l:[0,100],c:[0,176.956],h:[0,360]},interpolate:{h:{use:Z,fixup:fg},c:Z,l:Z,alpha:{use:Z,fixup:Zh}},difference:{h:Cg},average:{h:Tg}},pv={...Qh,mode:`lrgb`,toMode:{rgb:sg},fromMode:{rgb:ig},parse:[`srgb-linear`],serialize:`srgb-linear`},mv={mode:`luv`,toMode:{xyz50:dv,rgb:e=>V_(dv(e))},fromMode:{xyz50:ov,rgb:e=>ov(U_(e))},channels:[`l`,`u`,`v`,`alpha`],parse:[`--luv`],serialize:`--luv`,ranges:{l:[0,100],u:[-84.936,175.042],v:[-125.882,87.243]},interpolate:{l:Z,u:Z,v:Z,alpha:{use:Z,fixup:Zh}}},hv=({r:e,g:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.cbrt(.412221469470763*e+.5363325372617348*t+.0514459932675022*n),a=Math.cbrt(.2119034958178252*e+.6806995506452344*t+.1073969535369406*n),o=Math.cbrt(.0883024591900564*e+.2817188391361215*t+.6299787016738222*n),s={mode:`oklab`,l:.210454268309314*i+.7936177747023054*a-.0040720430116193*o,a:1.9779985324311684*i-2.42859224204858*a+.450593709617411*o,b:.0259040424655478*i+.7827717124575296*a-.8086757549230774*o};return r!==void 0&&(s.alpha=r),s},gv=e=>{let t=hv(ig(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t},_v=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(e+.3963377773761749*t+.2158037573099136*n)**3,a=(e-.1055613458156586*t-.0638541728258133*n)**3,o=(e-.0894841775298119*t-1.2914855480194092*n)**3,s={mode:`lrgb`,r:4.076741636075957*i-3.3077115392580616*a+.2309699031821044*o,g:-1.2684379732850317*i+2.6097573492876887*a-.3413193760026573*o,b:-.0041960761386756*i-.7034186179359362*a+1.7076146940746117*o};return r!==void 0&&(s.alpha=r),s},vv=e=>sg(_v(e));function yv(e){let t=.206,n=1.206/1.03;return .5*(n*e-t+Math.sqrt((n*e-t)*(n*e-t)+4*.03*n*e))}function bv(e){return(e*e+.206*e)/(1.206/1.03*(e+.03))}function xv(e,t){let n,r,i,a,o,s,c,l;-1.88170328*e-.80936493*t>1?(n=1.19086277,r=1.76576728,i=.59662641,a=.75515197,o=.56771245,s=4.0767416621,c=-3.3077115913,l=.2309699292):1.81444104*e-1.19445276*t>1?(n=.73956515,r=-.45954404,i=.08285427,a=.1254107,o=.14503204,s=-1.2684380046,c=2.6097574011,l=-.3413193965):(n=1.35733652,r=-.00915799,i=-1.1513021,a=-.50559606,o=.00692167,s=-.0041960863,c=-.7034186147,l=1.707614701);let u=n+r*e+i*t+a*e*e+o*e*t,d=.3963377774*e+.2158037573*t,f=-.1055613458*e-.0638541728*t,p=-.0894841775*e-1.291485548*t;{let e=1+u*d,t=1+u*f,n=1+u*p,r=e*e*e,i=t*t*t,a=n*n*n,o=3*d*e*e,m=3*f*t*t,h=3*p*n*n,g=6*d*d*e,_=6*f*f*t,v=6*p*p*n,y=s*r+c*i+l*a,b=s*o+c*m+l*h,x=s*g+c*_+l*v;u-=y*b/(b*b-.5*y*x)}return u}function Sv(e,t){let n=xv(e,t),r=_v({l:1,a:n*e,b:n*t}),i=Math.cbrt(1/Math.max(r.r,r.g,r.b));return[i,i*n]}function Cv(e,t,n,r,i,a=null){a||=Sv(e,t);let o;if((n-i)*a[1]-(a[0]-i)*r<=0)o=a[1]*i/(r*a[0]+a[1]*(i-n));else{o=a[1]*(i-1)/(r*(a[0]-1)+a[1]*(i-n));{let a=n-i,s=r,c=.3963377774*e+.2158037573*t,l=-.1055613458*e-.0638541728*t,u=-.0894841775*e-1.291485548*t,d=a+s*c,f=a+s*l,p=a+s*u;{let e=i*(1-o)+o*n,t=o*r,a=e+t*c,s=e+t*l,m=e+t*u,h=a*a*a,g=s*s*s,_=m*m*m,v=3*d*a*a,y=3*f*s*s,b=3*p*m*m,x=6*d*d*a,S=6*f*f*s,C=6*p*p*m,ee=4.0767416621*h-3.3077115913*g+.2309699292*_-1,w=4.0767416621*v-3.3077115913*y+.2309699292*b,te=4.0767416621*x-3.3077115913*S+.2309699292*C,T=w/(w*w-.5*ee*te),ne=-ee*T,E=-1.2684380046*h+2.6097574011*g-.3413193965*_-1,D=-1.2684380046*v+2.6097574011*y-.3413193965*b,O=-1.2684380046*x+2.6097574011*S-.3413193965*C,k=D/(D*D-.5*E*O),A=-E*k,re=-.0041960863*h-.7034186147*g+1.707614701*_-1,j=-.0041960863*v-.7034186147*y+1.707614701*b,ie=-.0041960863*x-.7034186147*S+1.707614701*C,ae=j/(j*j-.5*re*ie),oe=-re*ae;ne=T>=0?ne:1e6,A=k>=0?A:1e6,oe=ae>=0?oe:1e6,o+=Math.min(ne,Math.min(A,oe))}}}return o}function wv(e,t,n=null){n||=Sv(e,t);let r=n[0],i=n[1];return[i/r,i/(1-r)]}function Tv(e,t,n){let r=Sv(t,n),i=Cv(t,n,e,1,e,r),a=wv(t,n,r),o=.11516993+1/(7.4477897+4.1590124*n+t*(-2.19557347+1.75198401*n+t*(-2.13704948-10.02301043*n+t*(-4.24894561+5.38770819*n+4.69891013*t)))),s=.11239642+1/(1.6132032-.68124379*n+t*(.40370612+.90148123*n+t*(-.27087943+.6122399*n+t*(.00299215-.45399568*n-.14661872*t)))),c=i/Math.min(e*a[0],(1-e)*a[1]),l=e*o,u=(1-e)*s,d=.9*c*Math.sqrt(Math.sqrt(1/(1/(l*l*l*l)+1/(u*u*u*u))));return l=e*.4,u=(1-e)*.8,[Math.sqrt(1/(1/(l*l)+1/(u*u))),d,i]}function Ev(e){let t=e.l===void 0?0:e.l,n=e.a===void 0?0:e.a,r=e.b===void 0?0:e.b,i={mode:`okhsl`,l:yv(t)};e.alpha!==void 0&&(i.alpha=e.alpha);let a=Math.sqrt(n*n+r*r);if(!a)return i.s=0,i;let[o,s,c]=Tv(t,n/a,r/a),l;if(a<s){let e=.8*o,t=1-e/s;l=(a-0)/(e+t*(a-0))*.8}else{let e=s,t=.2*s*s*1.25*1.25/o,n=1-t/(c-s);l=.8+.2*((a-e)/(t+n*(a-e)))}return l&&(i.s=l,i.h=ug(Math.atan2(r,n)*180/Math.PI)),i}function Dv(e){let t=e.h===void 0?0:e.h,n=e.s===void 0?0:e.s,r=e.l===void 0?0:e.l,i={mode:`oklab`,l:bv(r)};if(e.alpha!==void 0&&(i.alpha=e.alpha),!n||r===1)return i.a=i.b=0,i;let a=Math.cos(t/180*Math.PI),o=Math.sin(t/180*Math.PI),[s,c,l]=Tv(i.l,a,o),u,d,f,p;n<.8?(u=1.25*n,d=0,f=.8*s,p=1-f/c):(u=5*(n-.8),d=c,f=.2*c*c*1.25*1.25/s,p=1-f/(l-c));let m=d+u*f/(1-p*u);return i.a=m*a,i.b=m*o,i}let Ov={...i_,mode:`okhsl`,channels:[`h`,`s`,`l`,`alpha`],parse:[`--okhsl`],serialize:`--okhsl`,fromMode:{oklab:Ev,rgb:e=>Ev(gv(e))},toMode:{oklab:Dv,rgb:e=>vv(Dv(e))}};function kv(e){let t=e.l===void 0?0:e.l,n=e.a===void 0?0:e.a,r=e.b===void 0?0:e.b,i=Math.sqrt(n*n+r*r),a=i?n/i:1,o=i?r/i:1,[s,c]=wv(a,o),l=.5,u=1-l/s,d=c/(i+t*c),f=d*t,p=d*i,m=bv(f),h=p*m/f,g=_v({l:m,a:a*h,b:o*h}),_=Math.cbrt(1/Math.max(g.r,g.g,g.b,0));t/=_,i=i/_*yv(t)/t,t=yv(t);let v={mode:`okhsv`,s:i?(l+c)*p/(c*l+c*u*p):0,v:t?t/f:0};return v.s&&(v.h=ug(Math.atan2(r,n)*180/Math.PI)),e.alpha!==void 0&&(v.alpha=e.alpha),v}function Av(e){let t={mode:`oklab`};e.alpha!==void 0&&(t.alpha=e.alpha);let n=e.h===void 0?0:e.h,r=e.s===void 0?0:e.s,i=e.v===void 0?0:e.v,a=Math.cos(n/180*Math.PI),o=Math.sin(n/180*Math.PI),[s,c]=wv(a,o),l=.5,u=1-l/s,d=1-r*l/(l+c-c*u*r),f=r*c*l/(l+c-c*u*r),p=bv(d),m=f*p/d,h=_v({l:p,a:a*m,b:o*m}),g=Math.cbrt(1/Math.max(h.r,h.g,h.b,0)),_=bv(i*d),v=f*_/d;return t.l=_*g,t.a=v*a*g,t.b=v*o*g,t}let jv={...s_,mode:`okhsv`,channels:[`h`,`s`,`v`,`alpha`],parse:[`--okhsv`],serialize:`--okhsv`,fromMode:{oklab:kv,rgb:e=>kv(gv(e))},toMode:{oklab:Av,rgb:e=>vv(Av(e))}};function Mv(e,t){if(!t||t[0]!==`oklab`)return;let n={mode:`oklab`},[,r,i,a,o]=t;if(!(r.type===Y.Hue||i.type===Y.Hue||a.type===Y.Hue))return r.type!==Y.None&&(n.l=Math.min(Math.max(0,r.type===Y.Number?r.value:r.value/100),1)),i.type!==Y.None&&(n.a=i.type===Y.Number?i.value:i.value*.4/100),a.type!==Y.None&&(n.b=a.type===Y.Number?a.value:a.value*.4/100),o.type!==Y.None&&(n.alpha=Math.min(1,Math.max(0,o.type===Y.Number?o.value:o.value/100))),n}let Nv={...J_,mode:`oklab`,toMode:{lrgb:_v,rgb:vv},fromMode:{lrgb:hv,rgb:gv},ranges:{l:[0,1],a:[-.4,.4],b:[-.4,.4]},parse:[Mv],serialize:e=>`oklab(${e.l===void 0?`none`:e.l} ${e.a===void 0?`none`:e.a} ${e.b===void 0?`none`:e.b}${e.alpha<1?` / ${e.alpha}`:``})`};function Pv(e,t){if(!t||t[0]!==`oklch`)return;let n={mode:`oklch`},[,r,i,a,o]=t;if(r.type!==Y.None){if(r.type===Y.Hue)return;n.l=Math.min(Math.max(0,r.type===Y.Number?r.value:r.value/100),1)}if(i.type!==Y.None&&(n.c=Math.max(0,i.type===Y.Number?i.value:i.value*.4/100)),a.type!==Y.None){if(a.type===Y.Percentage)return;n.h=a.value}return o.type!==Y.None&&(n.alpha=Math.min(1,Math.max(0,o.type===Y.Number?o.value:o.value/100))),n}let Fv={...Z_,mode:`oklch`,toMode:{oklab:e=>Og(e,`oklab`),rgb:e=>vv(Og(e,`oklab`))},fromMode:{rgb:e=>Dg(gv(e),`oklch`),oklab:e=>Dg(e,`oklch`)},parse:[Pv],serialize:e=>`oklch(${e.l===void 0?`none`:e.l} ${e.c===void 0?`none`:e.c} ${e.h===void 0?`none`:e.h}${e.alpha<1?` / ${e.alpha}`:``})`,ranges:{l:[0,1],c:[0,.4],h:[0,360]}},Iv=e=>{let{r:t,g:n,b:r,alpha:i}=ig(e),a={mode:`xyz65`,x:.486570948648216*t+.265667693169093*n+.1982172852343625*r,y:.2289745640697487*t+.6917385218365062*n+.079286914093745*r,z:0*t+.0451133818589026*n+1.043944368900976*r};return i!==void 0&&(a.alpha=i),a},Lv=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=sg({r:e*2.4934969119414263-t*.9313836179191242-.402710784450717*n,g:e*-.8294889695615749+t*1.7626640603183465+.0236246858419436*n,b:e*.0358458302437845-t*.0761723892680418+.9568845240076871*n},`p3`);return r!==void 0&&(i.alpha=r),i},Rv={...Qh,mode:`p3`,parse:[`display-p3`],serialize:`display-p3`,fromMode:{rgb:e=>Lv(ag(e)),xyz65:Lv},toMode:{rgb:e=>cg(Iv(e)),xyz65:Iv}},zv=e=>{let t=Math.abs(e);return t>=1/512?Math.sign(e)*t**(1/1.8):16*e},Bv=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`prophoto`,r:zv(e*1.3457868816471585-t*.2555720873797946-.0511018649755453*n),g:zv(e*-.5446307051249019+t*1.5082477428451466+.0205274474364214*n),b:zv(e*0+t*0+1.2119675456389452*n)};return r!==void 0&&(i.alpha=r),i},Vv=(e=0)=>{let t=Math.abs(e);return t>=16/512?Math.sign(e)*t**1.8:e/16},Hv=e=>{let t=Vv(e.r),n=Vv(e.g),r=Vv(e.b),i={mode:`xyz50`,x:.7977666449006423*t+.1351812974005331*n+.0313477341283922*r,y:.2880748288194013*t+.7118352342418731*n+899369387256e-16*r,z:0*t+0*n+.8251046025104602*r};return e.alpha!==void 0&&(i.alpha=e.alpha),i},Uv={...Qh,mode:`prophoto`,parse:[`prophoto-rgb`],serialize:`prophoto-rgb`,fromMode:{xyz50:Bv,rgb:e=>Bv(U_(e))},toMode:{xyz50:Hv,rgb:e=>V_(Hv(e))}},Wv=1.09929682680944,Gv=e=>{let t=Math.abs(e);return t>.018053968510807?(Math.sign(e)||1)*(Wv*t**.45-(Wv-1)):4.5*e},Kv=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`rec2020`,r:Gv(e*1.7166511879712683-t*.3556707837763925-.2533662813736599*n),g:Gv(e*-.6666843518324893+t*1.6164812366349395+.0157685458139111*n),b:Gv(e*.0176398574453108-t*.0427706132578085+.9421031212354739*n)};return r!==void 0&&(i.alpha=r),i},qv=1.09929682680944,Jv=(e=0)=>{let t=Math.abs(e);return t<.018053968510807*4.5?e/4.5:(Math.sign(e)||1)*((t+qv-1)/qv)**(1/.45)},Yv=e=>{let t=Jv(e.r),n=Jv(e.g),r=Jv(e.b),i={mode:`xyz65`,x:.6369580483012911*t+.1446169035862083*n+.1688809751641721*r,y:.262700212011267*t+.6779980715188708*n+.059301716469862*r,z:0*t+.0280726930490874*n+1.0609850577107909*r};return e.alpha!==void 0&&(i.alpha=e.alpha),i},Xv={...Qh,mode:`rec2020`,fromMode:{xyz65:Kv,rgb:e=>Kv(ag(e))},toMode:{xyz65:Yv,rgb:e=>cg(Yv(e))},parse:[`rec2020`],serialize:`rec2020`},Zv=.0037930732552754493,Qv=Math.cbrt(Zv),$v=e=>Math.cbrt(e)-Qv,ey=e=>{let{r:t,g:n,b:r,alpha:i}=ig(e),a=$v(.3*t+.622*n+.078*r+Zv),o=$v(.23*t+.692*n+.078*r+Zv),s=$v(.2434226892454782*t+.2047674442449682*n+.5518098665095535*r+Zv),c={mode:`xyb`,x:(a-o)/2,y:(a+o)/2,b:s-(a+o)/2};return i!==void 0&&(c.alpha=i),c},ty=e=>(e+Qv)**3,ny={mode:`xyb`,channels:[`x`,`y`,`b`,`alpha`],parse:[`--xyb`],serialize:`--xyb`,toMode:{rgb:({x:e,y:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=ty(e+t)-Zv,a=ty(t-e)-Zv,o=ty(n+t)-Zv,s=sg({r:11.031566904639861*i-9.866943908131562*a-.16462299650829934*o,g:-3.2541473810744237*i+4.418770377582723*a-.16462299650829934*o,b:-3.6588512867136815*i+2.7129230459360922*a+1.9459282407775895*o});return r!==void 0&&(s.alpha=r),s}},fromMode:{rgb:ey},ranges:{x:[-.0154,.0281],y:[0,.8453],b:[-.2778,.388]},interpolate:{x:Z,y:Z,b:Z,alpha:{use:Z,fixup:Zh}}},ry={mode:`xyz50`,parse:[`xyz-d50`],serialize:`xyz-d50`,toMode:{rgb:V_,lab:G_},fromMode:{rgb:U_,lab:B_},channels:[`x`,`y`,`z`,`alpha`],ranges:{x:[0,.964],y:[0,.999],z:[0,.825]},interpolate:{x:Z,y:Z,z:Z,alpha:{use:Z,fixup:Zh}}},iy={mode:`xyz65`,toMode:{rgb:cg,xyz50:e=>{let{x:t,y:n,z:r,alpha:i}=e;t===void 0&&(t=0),n===void 0&&(n=0),r===void 0&&(r=0);let a={mode:`xyz50`,x:1.0479298208405488*t+.0229467933410191*n-.0501922295431356*r,y:.0296278156881593*t+.990434484573249*n-.0170738250293851*r,z:-.0092430581525912*t+.0150551448965779*n+.7518742899580008*r};return i!==void 0&&(a.alpha=i),a}},fromMode:{rgb:ag,xyz50:e=>{let{x:t,y:n,z:r,alpha:i}=e;t===void 0&&(t=0),n===void 0&&(n=0),r===void 0&&(r=0);let a={mode:`xyz65`,x:.9554734527042182*t-.0230985368742614*n+.0632593086610217*r,y:-.0283697069632081*t+1.0099954580058226*n+.021041398966943*r,z:.0123140016883199*t-.0205076964334779*n+1.3303659366080753*r};return i!==void 0&&(a.alpha=i),a}},ranges:{x:[0,.95],y:[0,1],z:[0,1.088]},channels:[`x`,`y`,`z`,`alpha`],parse:[`xyz`,`xyz-d65`],serialize:`xyz-d65`,interpolate:{x:Z,y:Z,z:Z,alpha:{use:Z,fixup:Zh}}},ay={mode:`yiq`,toMode:{rgb:({y:e,i:t,q:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`rgb`,r:e+.95608445*t+.6208885*n,g:e-.27137664*t-.6486059*n,b:e-1.10561724*t+1.70250126*n};return r!==void 0&&(i.alpha=r),i}},fromMode:{rgb:({r:e,g:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:`yiq`,y:.29889531*e+.58662247*t+.11448223*n,i:.59597799*e-.2741761*t-.32180189*n,q:.21147017*e-.52261711*t+.31114694*n};return r!==void 0&&(i.alpha=r),i}},channels:[`y`,`i`,`q`,`alpha`],parse:[`--yiq`],serialize:`--yiq`,ranges:{i:[-.595,.595],q:[-.522,.522]},interpolate:{y:Z,i:Z,q:Z,alpha:{use:Z,fixup:Zh}}},oy=e=>{let t={mode:e.mode,r:Math.max(0,Math.min(e.r===void 0?0:e.r,1)),g:Math.max(0,Math.min(e.g===void 0?0:e.g,1)),b:Math.max(0,Math.min(e.b===void 0?0:e.b,1))};return e.alpha!==void 0&&(t.alpha=e.alpha),t},sy=e=>e!==void 0&&(e.r===void 0||e.r>=0&&e.r<=1)&&(e.g===void 0||e.g>=0&&e.g<=1)&&(e.b===void 0||e.b>=0&&e.b<=1);function cy(e=`rgb`){let{gamut:t}=jh(e);if(!t)return e=>!0;let n=wh(typeof t==`string`?t:e);return e=>sy(n(e))}function ly(e=`rgb`){let{gamut:t}=jh(e);if(!t)return e=>Ch(e);let n=typeof t==`string`?t:e,r=wh(n),i=cy(n);return e=>{let t=Ch(e);if(!t)return;let n=r(t);if(i(n))return t;let a=oy(n);return t.mode===a.mode?a:wh(t.mode)(a)}}function uy(e=`rgb`,t=`oklch`,n=wg(`oklch`),r=.02){let i=wh(e),a=jh(e);if(!a.gamut)return e=>i(e);let o=cy(e),s=ly(e),c=wh(t),{ranges:l}=jh(t);if(!l.l||!l.c)throw Error(`LCH-like space expected`);return t=>{if(t=Ch(t),t===void 0)return;let u={...c(t)};if(u.l===void 0&&(u.l=0),u.c===void 0&&(u.c=0),u.l>=l.l[1]){let n={...a.white,mode:e};return t.alpha!==void 0&&(n.alpha=t.alpha),n}if(u.l<=l.l[0]){let n={...a.black,mode:e};return t.alpha!==void 0&&(n.alpha=t.alpha),n}if(o(u))return i(u);let d=0,f=u.c,p=(l.c[1]-l.c[0])/4e3,m=s(u);for(;f-d>p;)u.c=(d+f)*.5,m=s(u),o(u)||n&&r>0&&n(u,m)<=r?d=u.c:f=u.c;return i(o(u)?u:m)}}Ah(lg),Ah(Eg),Ah(qg),Ah(Jg),Ah(Zg),Ah(i_),Ah(s_),Ah(d_),Ah(C_),Ah(N_),Ah(I_),Ah(J_),Ah(Y_),Ah(Z_),Ah(Q_),Ah(fv),Ah(pv),Ah(mv),Ah(Ov),Ah(jv),Ah(Nv),Ah(Fv),Ah(Rv),Ah(Uv),Ah(Xv),Ah(Qh),Ah(ny),Ah(ry),Ah(iy),Ah(ay);function dy(e){return e?{r:e.r??0,g:e.g??0,b:e.b??0,a:e.a??1}:{...Ti}}let fy=wh(`lrgb`),py=wh(`rgb`),my=wh(`p3`),hy=uy(`rgb`,`oklch`),gy=uy(`p3`,`oklch`);function _y(e){return[e.r,e.g,e.b].every(e=>e>=-1e-6&&e<=1.000001)}function vy(e,t){let{r:n,g:r,b:i}=t===`display-p3`?my(e):py(e);return{r:n,g:r,b:i,a:e.alpha??1}}function yy(e,t){let n=dy(vy(e,t)),r=!_y(n),i=r?dy(vy(t===`display-p3`?gy(e):hy(e),t)):n,a=e=>Math.min(1,Math.max(0,e));return{color:{r:a(i.r),g:a(i.g),b:a(i.b),a:e.alpha??1},clipped:r}}function by(e,t){return yy(e,t).color}function xy(e){let t=e===`display-p3`?`p3`:`rgb`,n=[{r:1,g:0,b:0},{r:0,g:1,b:0},{r:0,g:0,b:1}].map(e=>fy({mode:t,...e}));return[`r`,`g`,`b`].flatMap(e=>n.map(t=>t[e]))}xy(`display-p3`);let Sy=new Set([`rgb`,`hsl`,`hwb`]);function Cy(e,t=`srgb`){let n=Kh(e);if(!n||Object.values(n).some(e=>typeof e==`number`&&!Number.isFinite(e)))return null;let r=n.alpha??1;return Sy.has(n.mode)?dy({...py(n),a:r}):by(n,t)}function wy(e,t=`srgb`){return Cy(e,t)??{...Ti}}function Ty(e){return{color:{...e,a:1},opacity:e.a}}function Ey(e){return{r:e.color.r,g:e.color.g,b:e.color.b,a:e.opacity}}function Dy(e){let t=e.strokes.find(e=>e.visible);return!e.strokesIncludedInLayout||t?.align!==`INSIDE`?{top:0,right:0,bottom:0,left:0}:e.independentStrokeWeights?{top:e.borderTopWeight,right:e.borderRightWeight,bottom:e.borderBottomWeight,left:e.borderLeftWeight}:{top:t.weight,right:t.weight,bottom:t.weight,left:t.weight}}let Oy={HORIZONTAL:`relativeWidth`,VERTICAL:`relativeHeight`},ky={HORIZONTAL:`width`,VERTICAL:`height`};function Ay(e){return Oy[e]}let jy=new Set([`GROUP`,`BOOLEAN_OPERATION`]);function My(e,t){let n=t.parentId?e.getNode(t.parentId):void 0;if(!(!n||n.type===`CANVAS`||n.id===e.rootId))return jy.has(n.type)?void 0:n}let Ny=new Set([`FRAME`,`COMPONENT`,`COMPONENT_SET`,`INSTANCE`]);function Py(e){return Ny.has(e.type)}function Fy(e,t){return e.closest(t.parentId??``,t=>e.getNode(t.parentId??``)?.type===`CANVAS`)}function Iy(e,t){let n=Fy(e,t);return n&&Py(n)?n:void 0}function Ly(e,t,n){let r=new Set,i=e.getNode(t);for(;i?.parentId&&!r.has(i.id);){r.add(i.id);let a=e.getNode(i.parentId);if(!a)return null;if(a.type===`CANVAS`)return Py(i)?i.id===t?n:i:null;i=a}return null}function Ry(e,t){return e.layoutMode!==`NONE`&&t.layoutPositioning!==`ABSOLUTE`}function zy(e,t,n){let r=e[ky[n]];if(!Ry(e,t))return r;let i=Dy(e),a=n===`HORIZONTAL`?e.paddingLeft+e.paddingRight+i.left+i.right:e.paddingTop+e.paddingBottom+i.top+i.bottom;return Math.max(0,r-a)}function By(e,t,n,r){if(r===`VIEWPORT`)return Iy(e,t)?.[ky[n]];let i=My(e,t);return i?zy(i,t,n):void 0}function Vy(e,t){return Math.min(wi,Math.max(0,t*e.percent/100))}function Hy(e,t,n,r){let i={width:[`x`,`flipsX`,e.relativeWidth,e.horizontalConstraint],height:[`y`,`flipsY`,e.relativeHeight,e.verticalConstraint]},a={...t},o=(e,t)=>{let[n,r,,o]=i[e],s=a[r]?a[n]+a[e]:a[n];a[r]=!1;let c=Math.min(t,wi),l=rh({position:s,size:a[e]},c,o);a[n]=l.position,a[e]=l.size},s=[];for(let e of[`width`,`height`]){let t=i[e][2],a=t&&(t.basis===`VIEWPORT`?r:n)?.[e];!t||a==null||(o(e,Vy(t,a)),s.push(e))}let c=sh(e);return c===null||s.length!==1||(s[0]===`width`?o(`height`,a.width/c):o(`width`,a.height*c)),a}let Uy=[`opacity`,`width`,`height`,`cornerRadius`,`topLeftRadius`,`topRightRadius`,`bottomLeftRadius`,`bottomRightRadius`,`strokeWeight`,`borderTopWeight`,`borderBottomWeight`,`borderLeftWeight`,`borderRightWeight`,`itemSpacing`,`counterAxisSpacing`,`paddingLeft`,`paddingTop`,`paddingRight`,`paddingBottom`,`gridRowGap`,`gridColumnGap`],Wy=[`color`,`opacity`],Gy=[`offsetX`,`offsetY`,`radius`,`spread`,`color`,`refractionRadius`,`specularAngle`,`specularIntensity`,`chromaticAberration`,`splay`,`refractionIntensity`,`startRadius`,`startOffsetX`,`startOffsetY`,`endOffsetX`,`endOffsetY`,`noiseSizeX`,`noiseSizeY`,`density`,`opacity`,`secondaryColor`],Ky=`shape`;function qy(e,t){return e.vertices.length===t.vertices.length&&e.segments.length===t.segments.length&&e.segments.every((e,n)=>e.start===t.segments[n].start&&e.end===t.segments[n].end)}function Jy(e,t,n){if(e.length%2!=0||t.length%6!=0)return null;let r=e.length/2,i=Array.from({length:r},(t,r)=>({...n?.vertices[r],x:e[r*2],y:e[r*2+1]})),a=[];for(let e=0;e<t.length;e+=6){let[i,o,s,c,l,u]=t.slice(e,e+6);if(!Number.isInteger(i)||!Number.isInteger(o)||i<0||o<0||i>=r||o>=r)return null;a.push({...n?.segments[e/6],start:i,end:o,tangentStart:{x:s,y:c},tangentEnd:{x:l,y:u}})}let o={vertices:i,segments:a,regions:[]};return n&&qy(n,o)?{...o,regions:n.regions}:o}function Yy(e,t){let n=[];for(let r of e.keyframes){let e=Jy(r.points,r.segments,t);if(!e)return null;n.push({time:r.time,value:{type:`PATH`,value:e},easing:r.easing,...r.easingVariableId&&{easingVariableId:r.easingVariableId}})}return{operation:e.operation,keyframes:n}}function Xy(e,t){let n=e?.[Ky];if(!(!e||!n))return{...e,[Ky]:{...n,keyframes:n.keyframes.map(e=>{let n=e.value.type===`PATH`?t(e.value.value):null;return n?{...e,value:{type:`PATH`,value:n}}:e})}}}function Zy(e){let t=e.derivedTextGlyphs??[];return t.length===0?!1:!!e.textPathData||!!e.textPathBox||t.some(e=>(e.rotation??0)!==0)}let Qy=[`type`,`x`,`y`,`width`,`height`,`flipX`,`flipY`,`vectorNetwork`,`fillGeometry`,`strokeGeometry`,`derivedTextGlyphs`,`strokes`,`textPathData`,`textPathBox`,`keyframeTracks`],$y=new Set([...ah,...oc]);function eb(e,t,n,r,i,a=null){let{x:o,y:s}=ih(th(e.x,e.width,t.width,n.width,r),th(e.y,e.height,t.height,n.height,i),r,i,a),c={x:o.position,y:s.position,width:o.size,height:s.size};return o.flipped&&(c.flipsX=!0),s.flipped&&(c.flipsY=!0),c}function tb(e,t,n){return eb(e,t,n,`SCALE`,`SCALE`)}function nb(e,t){return e>0?t/e:1}function rb(e,t,n,r,i){if(!e||t<=0&&n<=0)return null;let a=nb(t,r),o=nb(n,i);return a===1&&o===1?null:{vertices:e.vertices.map(e=>({...e,x:e.x*a,y:e.y*o})),segments:e.segments.map(e=>({...e,tangentStart:{x:e.tangentStart.x*a,y:e.tangentStart.y*o},tangentEnd:{x:e.tangentEnd.x*a,y:e.tangentEnd.y*o}})),regions:e.regions}}function ib(e){return{type:e.type,x:e.x,y:e.y,width:e.width,height:e.height,flipX:e.flipX,flipY:e.flipY,vectorNetwork:e.vectorNetwork?Wc(e.vectorNetwork):null,fillGeometry:Gc(e.fillGeometry),strokeGeometry:Gc(e.strokeGeometry),derivedTextGlyphs:$c(e.derivedTextGlyphs),strokes:zc(e.strokes),textPathData:e.textPathData?structuredClone(e.textPathData):null,textPathBox:e.textPathBox?{...e.textPathBox}:null,keyframeTracks:e.keyframeTracks}}function ab(e,t,n){return e?.length?e.map(e=>({...e,x:e.x*t,y:e.y*n,scaleX:(e.scaleX??1)*t,scaleY:(e.scaleY??1)*n,commandsBlob:new Uint8Array(e.commandsBlob)})):e}function ob(e){return(e.vectorNetwork?.segments.length??0)>0}function sb(e,t,n){if(e.length===0)return e;let r=(Math.abs(t)+Math.abs(n))/2;return e.map(e=>({...Fc(e),weight:e.weight*r}))}function cb(e,t,n,r,i){if(t<=0&&n<=0)return{};let a=nb(t,r),o=nb(n,i);if(a===1&&o===1)return{};let s={},c=rb(e.vectorNetwork,t,n,r,i);c&&(s.vectorNetwork=c);let l=Xy(e.keyframeTracks,e=>rb(e,t,n,r,i));l&&(s.keyframeTracks=l),e.fillGeometry.length>0&&(s.fillGeometry=Jc(e.fillGeometry,a,o));let u=e.type===`TEXT`||e.type===`VECTOR`&&!ob(e);e.strokeGeometry.length>0&&(s.strokeGeometry=u?Jc(e.strokeGeometry,a,o):[]);let d=Zy(e);return d&&(s.derivedTextGlyphs=ab(e.derivedTextGlyphs,a,o),e.textPathBox&&(s.textPathBox={x:e.textPathBox.x*a,y:e.textPathBox.y*o,width:e.textPathBox.width*a,height:e.textPathBox.height*o})),e.strokes.length>0&&d&&(s.strokes=sb(e.strokes,a,o)),s}function lb(e,t,n,r){let i=e.type===`VECTOR`?e.vectorNetwork:null,a=i&&(t.width<=0||t.height<=0)?Yn(i):null,o=t.width>0?t.width:a?.width??0,s=t.height>0?t.height:a?.height??0;return cb(e,o,s,n||o,r||s)}function ub(e){return{vectorNetwork:e.vectorNetwork?Wc(e.vectorNetwork):null,fillGeometry:Gc(e.fillGeometry),strokeGeometry:Gc(e.strokeGeometry),derivedTextGlyphs:$c(e.derivedTextGlyphs),strokes:zc(e.strokes),textPathBox:e.textPathBox?{...e.textPathBox}:null,keyframeTracks:e.keyframeTracks}}function db(e,t){return nb(e.width,t.width)!==1||nb(e.height,t.height)!==1}function fb(e,t,n){return db(e,n)?cb(e,e.width,e.height,n.width,n.height):db(e,t)?ub(e):{}}function pb(e){return _n(e,Qy)}function mb(e,t,n=ib){let r=e.getNode(t);if(!r||!$y.has(r.type))return null;let i=new Map,a=t=>{let r=e.getNode(t);if(r)for(let t of r.childIds){let r=e.getNode(t);r&&(i.set(t,n(r)),a(t))}};return a(t),i.size>0?i:null}function hb(e,t,n=!1,r=!1){let i={},a=e.flipX!==n,o=e.flipY!==r;return a!==t.flipX&&(i.flipX=a),o!==t.flipY&&(i.flipY=o),i}function gb(e,t,n,r){if(!t)return e;let i=oh(e,{width:t.width??e.width,height:t.height??e.height},n,r);return e.flipsX&&t.width===void 0&&(i.flipsX=!0),e.flipsY&&t.height===void 0&&(i.flipsY=!0),i}function _b(e,t){let n=e.graph.getNode(t),r=e.originals.get(t);return n&&r?{...n,...r}:n}function vb(e,t){let n=_b(e,t),r=e.changes.get(t);return n&&r?{...n,...r}:n}function yb(e,t,n){e.changes.set(t,{...e.changes.get(t),...n})}function bb(e,t,n,r,i){let a=e.keptSizes.get(t.id),{flipsX:o,flipsY:s,...c}=gb(r,a,t.horizontalConstraint,t.verticalConstraint),l=i?F.mapPoint(i,c):c;e.changes.set(t.id,{...c,...l,...hb(n,t,o,s),...fb(n,t,c)});let u=t.layoutMode===`NONE`?c:{width:a?.width??t.width,height:a?.height??t.height};wb(e,t.id,n,u)}function xb(e,t,n,r,i){for(let a of t.childIds){let t=e.graph.getNode(a),o=e.originals.get(a),s=_b(e,a);if(!(!t||!o||!s)){if(oc.has(t.type)){xb(e,s,F.multiply(n,vc(s)),r,i);continue}bb(e,t,o,Hy(t,eb({...F.mapPoint(n,o),width:o.width,height:o.height},r,i,t.horizontalConstraint,t.verticalConstraint,sh(t)),null,e.viewport),F.invert(n))}}Sb(e,t.id)}function Sb(e,t){let n=vb(e,t);if(!n)return;let{x:r,y:i,width:a,height:o}=n;if(yb(e,t,{x:r,y:i,width:a,height:o}),!n.childIds.some(t=>{let n=_b(e,t),r=vb(e,t);return n&&r&&Ym(n,r)}))return;let s={rootId:e.graph.rootId,getNode:t=>vb(e,t)},c=Pm(s,n,n.childIds.flatMap(e=>s.getNode(e)??[]),{booleanBounds:t=>qm(t,Cb(e,t),t=>_b(e,t),t=>vb(e,t))});for(let[t,n]of c??[])yb(e,t,n)}function Cb(e,t){return t.childIds.flatMap(t=>{let n=_b(e,t),r=vb(e,t);return n&&r?[{start:n,placed:r}]:[]})}function wb(e,t,n,r){let i=e.graph.getNode(t);if(!i)return;let a=oc.has(i.type);for(let t of i.childIds){let o=e.originals.get(t),s=e.graph.getNode(t);if(!(!o||!s)){if(i.layoutMode!==`NONE`&&s.layoutPositioning!==`ABSOLUTE`){wb(e,t,o,s);continue}if(!a&&oc.has(s.type)){let t={...s,...o};xb(e,t,vc(t),n,r);continue}bb(e,s,o,a?tb(o,n,r):Hy(s,eb(o,n,r,s.horizontalConstraint,s.verticalConstraint,sh(s)),r,e.viewport),null)}}}function Tb(e,t,n,r,i,a=new Map){let o=Ly(e,t,r),s={graph:e,originals:i,keptSizes:a,changes:new Map,viewport:o};return wb(s,t,n,r),s.changes}function Eb(e,t){let n=t=>({x:e[0]*t.x+e[1]*t.y,y:e[3]*t.x+e[4]*t.y});return{vertices:t.vertices.map(t=>({...t,x:e[0]*t.x+e[1]*t.y+e[2],y:e[3]*t.x+e[4]*t.y+e[5]})),segments:t.segments.map(e=>({...e,tangentStart:n(e.tangentStart),tangentEnd:n(e.tangentEnd)})),regions:t.regions.map(e=>Uc(e))}}function Db(e){let t={x:0,y:0};return{vertices:e.vertices,segments:e.segments.map(e=>({start:e.start,end:e.end,tangentStart:e.tangentStart??{...t},tangentEnd:e.tangentEnd??{...t}})),regions:e.regions??[]}}function Ob(e,t){return e==null?null:e*t}function kb(e,t){return e?.unit===`PIXELS`?$r(e.value*t):e}function Ab(e,t){return e.map(e=>({...structuredClone(e),offset:{x:e.offset.x*t,y:e.offset.y*t},radius:e.radius*t,spread:e.spread*t,...e.progressive?{progressive:{...structuredClone(e.progressive),startRadius:e.progressive.startRadius*t}}:{}}))}function jb(e,t){return e.map(e=>({...structuredClone(e),scale:e.scale==null?void 0:e.scale*t,spacing:e.spacing==null?void 0:e.spacing*t,patternSpacing:e.patternSpacing?{x:e.patternSpacing.x*t,y:e.patternSpacing.y*t}:void 0,noiseSize:e.noiseSize?{x:e.noiseSize.x*t,y:e.noiseSize.y*t}:void 0}))}function Mb(e,t){return jb(e,t).map(e=>({...e,weight:e.weight*t,dashPattern:e.dashPattern?.map(e=>e*t)}))}let Nb=[`fontSize`,`lineHeight`,`letterSpacing`,`paragraphSpacing`,`paragraphIndent`,`listSpacing`],Pb=[`fontSize`,`lineHeight`,`letterSpacing`],Fb=[`textDecorationThickness`,`textUnderlineOffset`],Ib=new Set(Nb);function Lb(e){return Ib.has(e)}function Rb(e){return typeof e==`object`&&!!e&&`unit`in e&&`value`in e}function zb(e,t){return typeof e==`number`?qr(e,t):Rb(e)?ti(e,t):e}function Bb(e,t){return Vb(e,[t])}function Vb(e,t){let n={...e};for(let[r,i]of Object.entries(e))Lb(r)&&Object.assign(n,{[r]:t.reduce(zb,i)});return n}function Hb(e,t){return e.map(e=>({...structuredClone(e),style:{...structuredClone(e.style),...Bb(_n(e.style,Pb),t),...mn(gn(_n(e.style,Fb),e=>e===void 0),e=>kb(e??null,t))}}))}function Ub(e,t){return e.map(e=>Bb(e,t))}function Wb(e,t){return e.map(e=>({...structuredClone(e),offset:e.offset==null?void 0:e.offset*t,sectionSize:e.sectionSize==null?void 0:e.sectionSize*t,gutterSize:e.gutterSize==null?void 0:e.gutterSize*t}))}function Gb(e,t){return e.map(e=>({...e,value:e.sizing===`FIXED`?e.value*t:e.value}))}function Kb(e,t){return Xy(e,e=>Eb([t,0,0,0,t,0,0,0,1],e))??e}function qb(e,t){if(!e)return null;let n=Wc(e);for(let e of n.vertices)e.x*=t,e.y*=t;for(let e of n.segments)e.tangentStart.x*=t,e.tangentStart.y*=t,e.tangentEnd.x*=t,e.tangentEnd.y*=t;for(let e of n.regions)e.fills&&=jb(e.fills,t);return n}function Jb(e,t){if(!e.textPathData&&!Zy(e))return{};let n=e.textPathBox;return{derivedTextGlyphs:$c(e.derivedTextGlyphs)?.map(e=>({...e,x:e.x*t,y:e.y*t,fontSize:qr(e.fontSize,t),...e.advance===void 0?{}:{advance:e.advance*t}}))??null,textPathBox:n&&{x:n.x*t,y:n.y*t,width:n.width*t,height:n.height*t}}}let Yb=(e,t)=>e*t,Xb=({x:e,y:t},n)=>({x:e*n,y:t*n});function Zb(e,t){return e?.nodeId===null?{...e,position:Xb(e.position,t)}:e}function Qb(e,t){return zb(e,t)}let $b={width:Yb,height:Yb,minWidth:Ob,maxWidth:Ob,minHeight:Ob,maxHeight:Ob,cornerRadius:Yb,topLeftRadius:Yb,topRightRadius:Yb,bottomRightRadius:Yb,bottomLeftRadius:Yb,fontSize:Qb,lineHeight:Qb,letterSpacing:Qb,paragraphSpacing:Qb,paragraphIndent:Qb,listSpacing:Qb,textDecorationThickness:kb,textUnderlineOffset:kb,styleRuns:Hb,textParagraphs:Ub,derivedTextHeight:Ob,itemSpacing:Yb,counterAxisSpacing:Ob,paddingTop:Yb,paddingRight:Yb,paddingBottom:Yb,paddingLeft:Yb,gridColumnGap:Yb,gridRowGap:Yb,gridTemplateColumns:Gb,gridTemplateRows:Gb,strokes:Mb,strokeWeight:Yb,dashPattern:(e,t)=>e.map(e=>e*t),borderTopWeight:Yb,borderRightWeight:Yb,borderBottomWeight:Yb,borderLeftWeight:Yb,effects:Ab,fills:jb,layoutGrids:Wb,vectorNetwork:qb,keyframeTracks:Kb,fillGeometry:(e,t)=>Jc(e,t,t),strokeGeometry:(e,t)=>Jc(e,t,t),shapeUserHeight:Yb,connectorStart:Zb,connectorEnd:Zb,connectorControlPoints:(e,t)=>e.map(e=>({...e,position:Xb(e.position,t)})),connectorCurveHandles:(e,t)=>e&&[Xb(e[0],t),Xb(e[1],t)]},ex=Object.keys($b);function tx(e){return $b[e]}function nx(e,t,n){let r=tx(e);return r&&n!==1?r(t,n):t}function rx(e,t,n){let r={x:n?e.x*t:e.x,y:n?e.y*t:e.y};for(let n of ex)Reflect.set(r,n,tx(n)?.(e[n],t));return Object.assign(r,Jb(e,t))}function ix(e,t){let n={...e.variableBindingScales},r={...e.variableAssignmentScales};for(let i of En)i in e.boundVariables&&(n[i]=(n[i]??1)*t),e.type===`INSTANCE`&&(r[i]=(r[i]??1)*t);return{variableBindingScales:n,variableAssignmentScales:r}}let ax=[`fills`,`strokes`,`effects`,`opacity`,`blendMode`],ox=[`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`strokeMiterLimit`,`dashPattern`,`independentStrokeWeights`,`borderTopWeight`,`borderRightWeight`,`borderBottomWeight`,`borderLeftWeight`],sx=[`cornerRadius`,`topLeftRadius`,`topRightRadius`,`bottomRightRadius`,`bottomLeftRadius`,`independentCorners`,`cornerSmoothing`],cx=[`text`,`fontSize`,`fontFamily`,`fontWeight`,`italic`,`letterSpacing`,`styleRuns`,`fontVariations`,`opticalSizeFromFontSize`,`fontFeatures`,`textParagraphs`,`listSpacing`,`paragraphSpacing`,`paragraphIndent`,`hangingList`,`leadingTrim`],lx=[...cx,`lineHeight`,`textCase`,`textDirection`,`textAlignHorizontal`,`textAlignVertical`],ux=[`width`,`height`,`textAutoResize`,`maxLines`],dx=[`fontFamily`,`fontSize`,`fontWeight`,`italic`,`lineHeight`,`letterSpacing`,`paragraphSpacing`,`paragraphIndent`,`textAlignHorizontal`,`textAlignVertical`,`textCase`,`textDecoration`,`textDecorationStyle`,`textDecorationThickness`,`textUnderlineOffset`,`textDecorationFills`,`textDecorationSkipInk`,`fontFeatures`,`fontVariations`,`opticalSizeFromFontSize`];function fx(e,t){return Object.fromEntries(e.map(e=>[e,t]))}let px={role:`overridable`},mx={role:`overridable`,copiesOnly:!0},hx={role:`followed`},gx={...fx(sl,{role:`overridable`,unapplied:!0}),...fx(ul,px),...fx(ax,px),...fx(ox,px),...fx(sx,px),...fx(cl,px),...fx([`itemReverseZIndex`,`clipsContent`,`layoutGrids`,`arcData`,`pointCount`,`starInnerRadius`,`variableModes`],px),boundVariables:{role:`overridable`,unapplied:!0},interactions:{role:`overridable`,unapplied:!0},...fx(ji,px),fillStyleId:{role:`overridable`,owner:`fills`},...fx([`name`,`text`,...dx,`fontStyle`,`textDirection`,`textAutoResize`,`textTruncation`,`maxLines`,`leadingTrim`,`listSpacing`,`hangingList`],mx),styleRuns:{role:`overridable`,copiesOnly:!0,owner:`text`},textParagraphs:{role:`overridable`,copiesOnly:!0,owner:`text`},...fx([`layoutGrow`,`layoutAlignSelf`,`locked`,`visible`],mx),...fx([...ol,`horizontalConstraint`,`verticalConstraint`,`layoutPositioning`,`gridPosition`,`gridChildHorizontalAlign`,`gridChildVerticalAlign`,`counterAxisAlignContent`,`isMask`,`maskType`,`maskIsOutline`,`booleanOperation`,`isExposedInstance`,`connectorStart`,`connectorEnd`,`connectorLineType`,`connectorStartCap`,`connectorEndCap`,`shapeWithTextType`,`slide`,`animation`,`keyframeTracks`,`timeline`,`motionPresets`,`shapeUserHeight`,`shapeTruncates`],hx),shrinksPastPadding:{role:`followed`,root:!0},...fx([`gridAutoTracks`,`gridItemsPositioning`],{role:`followed`,root:!0})},_x=Object.keys(gx);function vx(e){return Object.hasOwn(gx,e)?gx[e]:void 0}function yx(e){return vx(e)?.role===`overridable`}let bx=_x,xx=_x.filter(yx);_x.filter(e=>gx[e].role===`followed`);let Sx=xx.filter(e=>!gx[e].copiesOnly),Cx=_x.filter(e=>gx[e].root===!0),wx=[...Sx,...Cx];function Tx(e){return gx[e].owner}function Ex(e){return yx(e)&&!gx[e].unapplied}function Dx(e,t){return Object.hasOwn(e,t)}function Ox(e,t){let n=bs(t);if(n!==null)return e.boundVariables[n]??null;let r=Fs(t);if(r!==void 0)return e.variableModes[r]??null;let i=Ms(t);if(i!==void 0)return e.componentPropertyAssignments[i]??null;let a=Wi(t);if(a!==void 0)return e.interactions.find(({id:e})=>e===a)??null;if(Dx(e,t))return nx(t,e[t],1/e.componentScale)}function kx(e,t,n){return nx(e,t,n)}let Ax=new Set([`text`,`visible`]);function jx(e,t,n,r=()=>!1){let i={};if(e.size===0)return i;for(let[a,o]of e){if(o===void 0||!Ex(a)||r(a)||Object.hasOwn(n,a)&&!Ax.has(a))continue;let e=a;Reflect.set(i,e,kx(e,o,t))}return i}function Mx(e,t){let n;for(let[r,i]of e){let e=Fs(r);e===void 0||i!==null&&typeof i!=`string`||(n??={...t},i===null?Reflect.deleteProperty(n,e):n[e]=i)}return n}function Nx(e,t,n,r=t){let i,a=e.get(`boundVariables`),o=[];if(as(a)&&xs(e.keys())){for(let e of Object.keys(r.boundVariables))Object.hasOwn(a,e)||o.push([e,null]);for(let[e,t]of Object.entries(a))o.push([e,t])}for(let[t,n]of e)o.push([bs(t),n]);for(let[e,a]of o){if(e===null||a!==null&&typeof a!=`string`)continue;i??={boundVariables:{...r.boundVariables},variableBindingScales:{...r.variableBindingScales}};let{boundVariables:o,variableBindingScales:s}=i;if(a===null){Reflect.deleteProperty(o,e),Reflect.deleteProperty(s,e);continue}if(o[e]=a,r.variableBindingScales[e]!==void 0)continue;if(Object.hasOwn(t.boundVariables,e)){let n=t.variableBindingScales[e];n!==void 0&&(s[e]=n);continue}let c=ix({...t,boundVariables:{[e]:a},variableBindingScales:{}},n).variableBindingScales?.[e];c===void 0?Reflect.deleteProperty(s,e):s[e]=c}return i}function Px(e,t,n){let r=Wi(t);return r===void 0?Ox(e,t):ns(n,e.interactions.find(e=>e.id===r))}function Fx(e,t){for(let[n,r]of t.instanceOverrides.layers){let i=e.getNode(os(t.id,us(n)));if(i)for(let[e,t]of r){if(_s(t))continue;let n=Px(i,e,t);n!==void 0&&r.set(e,n)}}for(let[e,n]of t.instanceOverrides.self){let r=Px(t,e,n);r!==void 0&&t.instanceOverrides.self.set(e,r)}}function Ix(e,t){let n=ss(t.id);if(n){let t=e.getNode(n.owner);return t?{owner:t,path:n.path}:void 0}return t.type===`INSTANCE`?{owner:t,path:[]}:void 0}function Lx(e,t,n,r=Ox(t,n)){let i=Ix(e,t);if(i)return e.willChangeNode(i.owner),Vs(i.owner.instanceOverrides,i.path,n,r),i.owner}function Rx(e,t,n){let r=Ix(e,t);return r?zs(r.owner.instanceOverrides,r.path,n):void 0}function zx(e,t,n){let r=Ix(e,t);return!!r&&Bs(r.owner.instanceOverrides,r.path,n)}function Bx(e,t,n){let r=Ix(e,t);if(!(!r||!Bs(r.owner.instanceOverrides,r.path,n)))return e.willChangeNode(r.owner),Hs(r.owner.instanceOverrides,r.path,n),r.owner}function Vx(e,t){let n=Ix(e,t);return new Set(n?Rs(n.owner.instanceOverrides,n.path).keys():[])}function Hx(e,t){let{layers:n}=e.instanceOverrides,r=new Set,i=new Set;if(n.size===0)return r;for(let a of t){let t=ss(a.id);if(t?.owner!==e.id)continue;let o=ls(t.path);n.has(o)&&r.add(o),a.type===`INSTANCE`&&i.add(o)}if(i.size===0)return r;for(let e of n.keys()){let t=us(e);t.some((e,n)=>i.has(ls(t.slice(0,n))))&&r.add(e)}return r}function Ux(e,t){let n=zs(e.instanceOverrides,t,`componentId`);return typeof n==`string`||_s(n)!==void 0}function Wx(e,t){let n=Ix(e,t);return n!==void 0&&n.path.length>0&&Ux(n.owner,n.path)}function Gx(e,t){for(let n=t.length-1;n>=1;n--)if(Ux(e,t.slice(0,n)))return n;return 0}function Kx(e,t){let n=Ix(e,t);if(!(!n||n.path.length===0))return qx(e,n.path.slice(Gx(n.owner,n.path)))}function qx(e,t){if(t.length===0)return;let[n,...r]=t,i=e.getNode(r.length===0?n:os(n,r));if(i)return i;for(let n=1;n<t.length;n++){let[r,...i]=t.slice(n),a=e.getNode(i.length===0?r:os(r,i));if(a&&P(fs(e,a),t))return a}}function Jx(e,t){let n=[];for(let r=Kx(e,t);r&&!n.includes(r);)n.push(r),r=Kx(e,r);return n}function Yx(e,t){let n=new Map;for(let r of Jx(e,t)){let t=Ix(e,r);if(t)for(let[e,r]of Rs(t.owner.instanceOverrides,t.path))n.set(e,n.has(e)?ts(e,r,n.get(e)):r)}return n}function Xx(e,t){let n=new Set,r=t.componentId?e.getNode(t.componentId):void 0;for(;r?.type===`INSTANCE`&&r.componentId&&!n.has(r.id);)n.add(r.id),r=e.getNode(r.componentId);return r?.type===`COMPONENT`?r:void 0}function Zx(e,t){if(t===`fills`||t===`fillStyleId`)return e.has(t)||e.has(`fills`);let n=bs(t);return n!==null&&Pn(n)?.list===`fills`&&(e.has(t)||e.has(`fills`)||xs(e))}function Qx(e,t){return e.closest(t,e=>e.type===`INSTANCE`)}function $x(e){return e.componentPropertyReferences.find(e=>e.field===`SLOT_CONTENT`)?.propertyId}function eS(e,t,n=$x(t)){if(!n||!t.parentId)return!1;let r=e.closest(t.parentId,e=>e.type===`INSTANCE`);if(!r||!Object.hasOwn(r.componentPropertyAssignments,n))return!1;let i=Ix(e,r);return!i||i.path.length===0||Ux(i.owner,i.path)?!0:Bs(i.owner.instanceOverrides,i.path,js(n))}function tS(e,t){if(!t.parentId)return!1;let n=e.closest(t.parentId,t=>t.type===`INSTANCE`||eS(e,t));return!!n&&n.type!==`INSTANCE`}function nS(e,t,n){let r=Xx(e,t);return[r,r?.parentId?e.nodes.get(r.parentId):void 0].flatMap(e=>e?.componentPropertyDefinitions??[]).find(e=>e.id===n&&e.type===`SLOT`)?.name}function rS(e,t){let n=[],r=t=>{for(let i of t.childIds){let t=e.nodes.get(i);t&&($x(t)?n.push(t):t.type!==`INSTANCE`&&r(t))}};return r(t),n}function iS(e,t){let n=[],r=t=>{for(let i of t.childIds){let t=e.nodes.get(i);!t||$x(t)||(t.type===`INSTANCE`?n.push(t):r(t))}};return r(t),n}function aS(e,t,n){let r=t;for(let t of n)r&&=iS(e,r).find(e=>e.name===t);return r}function oS(e,t){let n={slots:[],propertyIds:[]},r=(i,a)=>{for(let t of iS(e,i))r(t,[...a,t.name]);for(let r of rS(e,i)){let o=$x(r);if(!o||!eS(e,r,o))continue;i.id===t.id&&n.propertyIds.push(o);let s=nS(e,i,o),c=[...a,s].join(`\0`);if(!s||n.slots.some(e=>[...e.path,e.name].join(`\0`)===c))continue;let l=[...r.childIds];for(let n of l)e.insertChildAt(n,t.id,t.childIds.length);n.slots.push({path:a,name:s,content:l,owner:i,propertyId:o}),i.id!==t.id&&lS(e,i,o)}};return r(t,[]),n}function sS(e,t,n){return!(e===n.owner&&t===n.propertyId)&&Object.hasOwn(e.componentPropertyAssignments,t)}function cS(e,t,n){if(!(n.slots.length===0&&n.propertyIds.length===0)){e.updateNode(t.id,{componentPropertyAssignments:Object.fromEntries(Object.entries(t.componentPropertyAssignments).filter(([e])=>!n.propertyIds.includes(e)))});for(let r of n.slots){let n=aS(e,t,r.path),i=n&&rS(e,n).find(t=>{let i=$x(t);return!!i&&nS(e,n,i)===r.name}),a=i&&$x(i);if(!n||!i||!a||sS(n,a,r)){for(let t of r.content)e.deleteNode(t);continue}for(let t of Array.from(i.childIds))e.deleteNode(t);for(let[t,n]of r.content.entries())e.insertChildAt(n,i.id,t);uS(e,n,a)}}}function lS(e,t,n){e.updateNode(t.id,{componentPropertyAssignments:hn(t.componentPropertyAssignments,[n])});let r=Bx(e,t,js(n));r&&e.updateNode(r.id,{instanceOverrides:r.instanceOverrides})}function uS(e,t,n){if(e.updateNode(t.id,{componentPropertyAssignments:{...t.componentPropertyAssignments,[n]:``}}),!cs(t.id))return;let r=Lx(e,t,js(n),``);r&&e.updateNode(r.id,{instanceOverrides:r.instanceOverrides})}function dS(e,t){return e.variableCollections.get(t)?.defaultModeId??``}function fS(e,t,n){return mS(e,t,n)??dS(e,n)}function pS(e,t,n){let r=e.variableCollections.get(t);return!r||r.modes.some(e=>e.modeId===n)}function mS(e,t,n){let r=e.nodes.get(t);for(;r;){let t=r.variableModes[n];if(t&&pS(e,n,t))return t;r=r.parentId?e.nodes.get(r.parentId):void 0}return null}function hS(e,t){let n=[...t],r=new Set,i=new Set;for(let t=n.pop();t!==void 0;t=n.pop()){if(r.has(t))continue;r.add(t);let a=e.variables.get(t);if(a){i.add(a.collectionId);for(let e of Object.values(a.valuesByMode))Kf(n,Wo(e))}}return i}function gS(e,t,n,r){let i=e.variables.get(t);return xS(e,t,t=>n&&i?.collectionId===t?n:dS(e,t),r)}var _S=class extends Wa{code;variableId;name=`VariableResolutionError`;constructor(e,t,n){super(n),this.code=e,this.variableId=t}};function vS(e,t){return t===`COLOR`?typeof e==`object`&&`r`in e:t===`EASING`?typeof e==`object`&&`easing`in e:t===`BOOLEAN`?typeof e==`boolean`:t===`STRING`?typeof e==`string`:typeof e==`number`}function yS(e,t,n,r=new Set,i,a){let o=i?.get(t);if(o!==void 0)return o;if(r.has(t))throw new _S(`cycle`,t,`Circular variable reference`);if(r.size>=64)throw new _S(`depth`,t,`Too many linked variables`);let s=e.variables.get(t);if(!s)throw new _S(`missing-variable`,t,`Missing variable: ${t}`);let c=a?.get(t)??wS(e,s,n(s.collectionId));if(c===void 0)throw new _S(`missing-value`,t,`Missing value: ${s.name}`);return bS(e,s,c,n,r,i,a)}function bS(e,t,n,r,i,a,o){let s=t.id;i.add(s);try{let c=Ko(n,t=>yS(e,t,r,i,a,o));if(c===void 0||!vS(c,t.type))throw new _S(`type`,s,`Wrong result type: ${t.name}`);if(typeof c==`number`&&!Number.isFinite(c))throw new _S(`non-finite`,s,`Non-finite value: ${t.name}`);return a?.set(s,c),c}finally{i.delete(s)}}function xS(e,t,n,r){let i=e.variables.get(t);if(!i)return;let a=t;for(let o=r?.size??0;o<64;o++){let o=a===t?i:e.variables.get(a);if(!o||r?.has(a))return;let s=wS(e,o,n(o.collectionId));if(typeof s==`object`&&`aliasId`in s){a=s.aliasId;continue}return CS(typeof s==`object`&&`expression`in s?SS(e,o,s,n,r):s,i.type)}}function SS(e,t,n,r,i){try{return bS(e,t,n,r,i??new Set,new Map)}catch{return}}function CS(e,t){if(!(e===void 0||!vS(e,t)))return typeof e==`number`&&!Number.isFinite(e)?void 0:e}function wS(e,t,n){let r=t.valuesByMode;if(Object.hasOwn(r,n))return r[n];let i=e.variableCollections.get(t.collectionId)?.defaultModeId??``;return Object.hasOwn(r,i)?r[i]:Object.values(r).at(0)}function TS(e,t){let n=gS(e,t);if(n&&typeof n==`object`&&`r`in n)return n}function ES(e,t){let n=gS(e,t);return typeof n==`number`?n:void 0}function DS(e,t,n){let r=kS(e,t,n);if(r&&typeof r==`object`&&`r`in r)return r}function OS(e,t,n){let r=kS(e,t,n);return typeof r==`number`?r:void 0}function kS(e,t,n){return xS(e,n,n=>fS(e,t,n))}function AS(e,t,n){let r=kS(e,t,n);return typeof r==`string`?r:void 0}function jS(e,t){let n=[],r=[...t];for(let t=r.pop();t!==void 0;t=r.pop()){let i=e.getNode(t);if(i){n.push(i);for(let e of i.childIds)r.push(e)}}return n}let MS=new WeakMap,NS=[`fills`,`strokes`];function PS(e){let t=[];for(let[n,r]of Object.entries(e.boundVariables)){let i=Pn(n);i&&e[i.list].at(i.index)&&t.push({field:n,...i,variableId:r})}return t}function FS(e){for(let t in e.boundVariables)if(Pn(t))return!0;return!1}let IS=1e-6;function LS(e,t){return Math.abs(e.r-t.r)<=IS&&Math.abs(e.g-t.g)<=IS&&Math.abs(e.b-t.b)<=IS&&Math.abs(e.a-t.a)<=IS}function RS(e,t,n){let r={};for(let i of hS(e,[n]))r[i]=mS(e,t.id,i);return r}function zS(e,t,n,r,i){let a=MS.get(e)?.get(t.field);return a?.variableId===t.variableId?!LS(a.color,r)||!P(a.modes,i):!LS(Ey(n),r)}function BS(e,t){let n=MS.get(e);n&&MS.set(t,new Map(n))}function VS(e,t,n,r){let i=MS.get(e);i||(i=new Map,MS.set(e,i)),i.set(t.field,{variableId:t.variableId,color:{...n},modes:r})}function HS(e,t){Object.assign(e,Ty(t))}function US(e,t){return LS(Ey(e),t)&&e.color.a===1}function WS(e,t,n){let r=Ix(e,t);return!!r&&!Bs(r.owner.instanceOverrides,r.path,n)}function GS(e,t,n){let r=NS.every(r=>!n[r]||WS(e,t,r)),i=()=>e.updateNode(t.id,n);r?e.applyComponentDerivedDuring(i):i()}function KS(e,t,n){let r,i;for(let a of PS(t)){let o=e.resolveColorVariableForNode(t.id,a.variableId),s=t[a.list].at(a.index);if(!o||!s)continue;let c=RS(e,t,a.variableId),l=zS(t,a,s,o,c);VS(t,a,o,c),!(!n(a.field)&&!l||US(s,o))&&(a.list===`fills`?(r??=Rc(t.fills),HS(r[a.index],o)):(i??=zc(t.strokes),HS(i[a.index],o)))}let a={};r&&(a.fills=r),i&&(a.strokes=i),(r||i)&&GS(e,t,a)}function qS(e,t,n){let r;for(let[i,a]of Object.entries(n.boundVariables??{})){let o=Pn(i),s=o?.list===`fills`?n.fills?.at(o.index):void 0,c=s&&a&&e.resolveColorVariableForNode(t,a);!o||!s||!c||US(s,c)||(r??=Rc(n.fills??[]),HS(r[o.index],c))}return r??null}let JS=()=>!1,YS=()=>!0;function XS(e,t){FS(t)&&KS(e,t,JS)}function ZS(e,t,n){Pn(n)&&KS(e,t,e=>e===n)}function QS(e,t){for(let n of jS(e,[t]))$S(e,n)}function $S(e,t){FS(t)&&KS(e,t,YS)}function eC(e,t){for(let n of jS(e,[t]))XS(e,n)}function tC(e,t,n){for(let r of PS(t)){if(!n[r.list])continue;let i=e.resolveColorVariableForNode(t.id,r.variableId);i&&VS(t,r,i,RS(e,t,r.variableId))}}function nC(e,t,n){if(e.isApplyingImportedState||e.variableCollections.size===0)return;let r=e.nodes.get(t)?.parentId;if(!r)return;let i=n&&e.nodes.has(n)?n:null,a=new Set([...e.variableCollections.keys()].filter(t=>!i||mS(e,i,t)!==mS(e,r,t)));if(a.size===0)return;let o=new Map,s=t=>{let n=o.get(t);return n===void 0&&(n=[...hS(e,[t])].some(e=>a.has(e)),o.set(t,n)),n};for(let n of jS(e,[t]))PS(n).some(e=>s(e.variableId))&&KS(e,n,JS)}function rC(e,t,n){return e[n].some((r,i)=>{let a=`${n}/${i}/color`;return a in t&&t[a]!==e.boundVariables[a]})}function iC(e,t,n){let r=n.boundVariables??t.boundVariables;for(let i of NS)!n[i]&&rC(t,r,i)&&Object.assign(n,{[i]:i===`fills`?Rc(t.fills):zc(t.strokes)}),n[i]?.forEach((n,a)=>{let o=`${i}/${a}/color`,s=r[o];if(!s)return;let c={field:o,list:i,index:a,variableId:s},l=t[i].at(a),u=l!==void 0&&t.boundVariables[o]===s;u&&(n.color={...l.color},n.opacity=l.opacity);let d=e.resolveColorVariableForNode(t.id,s);if(!d)return;let f=RS(e,t,s);(!u||zS(t,c,l,d,f))&&HS(n,d),VS(t,c,d,f)})}let aC=[`weight`,`align`,`cap`,`join`,`dashPattern`],oC={weight:`strokeWeight`,align:`strokeAlign`,cap:`strokeCap`,join:`strokeJoin`,dashPattern:`dashPattern`};function sC(e,t){return t===`dashPattern`?e.dashPattern??[]:e[t]}function cC(e,t){return e.map(e=>{let n=Fc(e);for(let e of aC){let r=t[e];r!==void 0&&Reflect.set(n,e,structuredClone(r))}return n})}function lC(e,t){if(t.strokes){let n=t.strokes.at(0);if(!n)return{};let r={};for(let i of aC){let a=oC[i],o=a in t?t[a]:e[a],s=sC(n,i)??o;P(o,s)||Reflect.set(r,a,structuredClone(s))}let i=r.strokeCap??t.strokeCap??e.strokeCap,a=r.strokeJoin??t.strokeJoin??e.strokeJoin;return t.strokes.some(e=>e.cap===void 0||e.join===void 0)&&(r.strokes=t.strokes.map(e=>({...Fc(e),cap:e.cap??i,join:e.join??a}))),r}if(e.strokes.length===0)return{};let n={},r=!1;for(let e of aC){let i=t[oC[e]];i!==void 0&&(Reflect.set(n,e,i),r=!0)}if(!r)return{};let i=cC(e.strokes,n);return P(i,e.strokes)?{}:{strokes:i}}let uC={whole:`strokeWeight`,sides:[`borderTopWeight`,`borderRightWeight`,`borderBottomWeight`,`borderLeftWeight`],independent:`independentStrokeWeights`},dC={whole:`cornerRadius`,sides:[`topLeftRadius`,`topRightRadius`,`bottomLeftRadius`,`bottomRightRadius`],independent:`independentCorners`},fC=new Map;function pC(e,t){let n=Ix(e,t);return n?Rs(n.owner.instanceOverrides,n.path):fC}function mC(e,t){let n=Qo(t);return n.size===0?e:es(e,n)}function hC(e,t,n){if(t.type!==`INSTANCE`||n===null)return t.interactions;let r=e.getNode(n);if(!r||Xx(e,t)?.id===n)return t.interactions;let i=Yx(e,t);for(let[n,r]of pC(e,t))i.set(n,ts(n,i.get(n),r));return mC(r.interactions,i)}function gC(e,t,n,r){return mC(hC(e,t,n),r??fC)}function _C(e,t){let n=Kx(e,t);return n?hC(e,n,t.componentId):Xx(e,t)?.interactions??[]}function vC(e,t,n){return mC(_C(e,{...t,componentId:n.id}),pC(e,t))}function yC(e,t){let n=[...t].filter(e=>e.interactions.length>0&&(e.type===`INSTANCE`||cs(e.id)));for(let t of zi(n,[({id:e})=>ss(e)?.path.length??0])){if(!Kx(e,t)&&!Xx(e,t))continue;let n=mC(_C(e,t),pC(e,t));P(n,t.interactions)||e.updateNode(t.id,{interactions:n})}}let bC=[`derivedSymbolData`,`derivedSymbolDataLayoutVersion`],xC=[`symbolData`,`componentPropAssignments`,...bC];function SC(e){return e.type===`INSTANCE`&&e.componentId===null?_n(e.source.fig.rawNodeFields,[...xC]):{}}function CC(e){let{symbolData:t}=SC(e);return as(t)&&hs(t.symbolID)?t.symbolID:void 0}function wC(e,t){for(let n of[t,...Jx(e,t)]){if(n.type!==`INSTANCE`||n.componentId!==null)return;let t=_s(Rx(e,n,`componentId`));if(t)return t;if(!cs(n.id))return CC(n)}}function TC(e,t){for(let n of e.getChildren(t.id))e.deleteNode(n.id);e.updateNode(t.id,{componentId:null})}function EC(e,t){if(!cs(t.id))return;let n=wC(e,t);if(!n)return;let r=Jx(e,t).find(({id:e})=>!cs(e)),i=r?SC(r):{},a=!r||!P(n,CC(r)),o=!r||r.source.editedFields.includes(`componentPropertyAssignments`)||!P(t.componentPropertyAssignments,r.componentPropertyAssignments),s=hn(i,[...a?bC:[],...o?[`componentPropAssignments`]:[]]),c={...as(i.symbolData)?i.symbolData:{},symbolID:n},{source:l}=t,u={...l.fig.rawNodeFields,...structuredClone({...s,symbolData:c})};return{...l,fig:{...l.fig,rawNodeFields:u}}}function DC(e,t){let n=xs(e),r=r=>e.has(ys(r))||n&&r in t.boundVariables,i=[dC,uC].filter(({whole:n,sides:i,independent:a})=>(t[a]?i:[n]).some(t=>e.has(t)||r(t))).map(({independent:e})=>e);return new Set([...e,...i])}function OC(e,t){if(!Wx(e,t))return[];let n=Jx(e,t);return n.map(t=>DC(new Set([...Vx(e,t)].filter(FC)),n[0]))}function kC(e,t,n){let r=ss(t.id)?.owner;return[t,...e.flattenTree(t.id).map(({node:e})=>e)].filter(e=>{let t=ss(e.id);return!!t&&t.owner===r&&ds(t.path,n)})}function AC(e,t,n,r){return Wi(n)!==void 0&&r?rs(r,{target:n=>wc(e,{id:t},n)}):r}function jC(e,t,n){let r=Ss(),{prefix:i}=t,a=ss(t.node.id)?.owner??t.node.id;Us(n,(t,n,o)=>{if(!ds(t,i))return;let s=t.slice(i.length);if(s.length===0&&n===`componentId`)return;let c=AC(e,os(a,t),n,o);Vs(r,s,n,c)});for(let n of kC(e,t.node,i)){let t=(ss(n.id)?.path??[]).slice(i.length);for(let[i,a]of Yx(e,n)){if(t.length===0&&i===`componentId`)continue;let o=AC(e,n.id,i,a);Vs(r,t,i,Bs(r,t,i)?ts(i,o,zs(r,t,i)):o)}}return r}function MC(e,t){return NC(e,Ix(e,t)?.owner,e.getChildren(t.id))}function NC(e,t,n){let r=new Map,i=new Set,a=[],o=(t,n)=>{let s=ss(t.id);if(!s&&t.type===`INSTANCE`)return;let c=n;if(s&&n)r.set(t.id,os(n.owner,s.path.slice(n.prefix.length)));else if(s){let n=e.nextNodeId(i);r.set(t.id,n),t.type===`INSTANCE`&&(a.push({node:t,prefix:s.path}),c={owner:n,prefix:s.path})}for(let n of e.getChildren(t.id))o(n,c)};for(let e of n)o(e,null);if(r.size===0)return r;let s=t?a.map(n=>jC(e,n,t.instanceOverrides)):[],c=a.map(({node:t})=>EC(e,t)),l=new Set([...r.keys()].flatMap(e=>{let t=ss(e);return t?[ls(t.path)]:[]}));if(e.renameNodes(r),a.forEach(({node:t},n)=>{let r=c[n];r&&e.updateNode(t.id,{source:r})}),!t)return r;a.forEach((t,n)=>e.updateNode(t.node.id,{instanceOverrides:Is(s[n],{node:e=>e,variable:e=>e,target:e=>r.get(e)??e})})),yC(e,a.flatMap(({node:t})=>[t,...e.flattenTree(t.id).map(e=>e.node)]));let u=Ss();return Us(t.instanceOverrides,(e,t,n)=>{let r=a.some(t=>ds(e,t.prefix));(e.length===0||!l.has(ls(e))&&!r)&&Vs(u,e,t,n)}),e.updateNode(t.id,{instanceOverrides:u}),r}function PC(e,t,n){let r=e.getNode(n);if(!r||e.isDescendant(n,t.id))return r;NC(e,t,[r])}function FC(e){return yx(e)||bs(e)!==null||Wi(e)!==void 0}let IC=new Set([...lx,`textDecoration`,`fills`,`width`,`height`]),LC=new Set(lx);function RC(e,t){let n={},r=Object.keys(t).filter(n=>!P(e[n],t[n]));e.textPicture&&r.some(e=>IC.has(e))&&(n.textPicture=null);let i=r.some(e=>LC.has(e))||ux.some(e=>r.includes(e));if(i&&!(`derivedLayout`in t)&&(n.derivedLayout=null),i&&!t.derivedTextGlyphs){let i=!!e.textPathData&&r.every(e=>e===`width`||e===`height`),a=r.includes(`textPathBox`)&&!!t.textPathBox;e.derivedTextGlyphs&&!i&&(n.derivedTextGlyphs=null),e.textPathData&&!i&&!a&&(n.textPathData=null)}return n}function zC(e,t,n){let r=e.nodes.get(t);return!!r&&zx(e,r,n)}function BC(e,t){let n=t.parentId?Qx(e,t.parentId):void 0;return Math.fround(t.componentScale/(n?.componentScale??1))}function VC(e,t){let n=[],r=t=>t.parentId?Qx(e,t.parentId):void 0,i=t.type===`INSTANCE`?t:r(t);for(;i&&n.length<e.nodes.size;)n.push(i),i=r(i);let a=n.at(0)?.componentScale??1,o=t.componentScale/a,s=n.map(t=>({instance:t,factor:BC(e,t),outward:t.componentScale})),c=Math.fround(o);return c!==1&&s.unshift({instance:null,factor:c,outward:t.componentScale}),s}function HC(e,t){return VC(e,t).map(e=>e.factor)}function UC(e,t,n){let r=new Set;for(let i of[t,...Jx(e,t)]){let t=Ix(e,i);t&&Bs(t.owner.instanceOverrides,t.path,n)&&r.add(t.owner.id)}return t=>r.size>0&&[t,...Jx(e,t)].some(e=>r.has(e.id))}function WC(e,t,n){let r=VC(e,t),i=UC(e,t,ys(n)),a=r.findLastIndex(({instance:e})=>e!==null&&i(e));return r.slice(Math.max(0,a))}function GC(e,t,n,r,i){let a=zn(n)!==null;if(n===`rotation`||i===void 0&&!a)return qr(r,i??1);if(a)return Jr(qr(r,i??1),HC(e,t));let o=WC(e,t,n);return Jr(qr(r,Math.fround((i??1)/(o.at(0)?.outward??1))),o.map(e=>e.factor))}function KC(e,t,n,r,i){if(i)return Lb(n)?Jr(r,HC(e,t)):r;let a=t.variableBindingScales[n];return n===`opacity`?r*(a??1):GC(e,t,n,r,a)}let qC={width:`height`,height:`width`},JC={width:`HORIZONTAL`,height:`VERTICAL`};function YC(e,t,n){let r=t.boundVariables[n];if(!r||zC(e,t.id,n))return;let i=e.resolveNumberVariableForNode(t.id,r);return i!==void 0&&Number.isFinite(i)?i:void 0}function XC(e){return e===`width`||e===`height`}function ZC(e,t,n,r,i){let a=sh(t),o=qC[n];return a===null||t[n]===r||o in t.boundVariables||i(o)||bm(e,t,JC[o])!==`FIXED`?{}:{[o]:ch(a,n,r)[o]}}function QC(e,t,n,r){for(let i of sl){let a=n[i];if(a!==void 0)return ZC(e,t,i,a,r)}return{}}function $C(e,t){return t.strokeWeight?hn(e,[`strokes`]):e}function ew(e,t,n){return t.width===void 0&&t.height===void 0?{}:$C(lb(e,e,t.width??e.width,t.height??e.height),n)}function tw(e,t,n,r,i){let a=QC(e,t,n,i);return{...a,...ew(t,{...n,...a},r)}}let nw=[`fontFamily`,`fontWeight`,`italic`,`fontStyle`,`fontSize`,`lineHeight`,`letterSpacing`,`textDecoration`,`textCase`,`fontFeatures`],rw=[`paragraphSpacing`,`paragraphIndent`,`listSpacing`,`leadingTrim`],iw={fill:[`fills`],stroke:[`strokes`],text:[...nw,...rw],effect:[`effects`],grid:[`layoutGrids`]},aw=[`fontFamily`,`fontWeight`,`italic`];function ow(e){return e.getPages(!0).find(e=>e.internalOnly)||e.createNode(`CANVAS`,e.rootId,{name:`Internal Only Canvas`,width:0,height:0,internalOnly:!0})}let sw=new Set(iw.text);function cw(e){return sw.has(e)}let lw=new Set(nw),uw=Object.freeze({});function dw(e){let t;for(let n in e.boundVariables)lw.has(n)&&(t??={},t[n]=e.boundVariables[n]);return t??uw}function fw(e){let t=new Map;return n=>{if(!t.has(n)){let r=e.getSharedStyleNode(n,`TEXT`);t.set(n,r&&dw(r))}return t.get(n)}}function pw(e,t,n){let r=t&&n(t)?Object.keys(e).filter(cw):[];return r.length===0?e:hn(e,r)}function mw(e,t){return e&&t(e)||uw}function hw(e,t){return e.type===`TEXT`?pw(e.boundVariables,e.textStyleId,t):e.boundVariables}function gw(e,t){return pw(e.style.boundVariables??uw,e.style.textStyleId,t)}function _w(e,t){return e.type===`TEXT`?mw(e.textStyleId,t):uw}function vw(e,t){return mw(e.style.textStyleId,t)}function yw(e,t){return t===uw?e:yn(e)?t:{...e,...t}}function bw(e,t){return yw(hw(e,t),_w(e,t))}function xw(e,t){return yw(gw(e,t),vw(e,t))}function Sw(e,t){let n=t,r=t;for(;r&&!(r.type===`COMPONENT`||r.type===`COMPONENT_SET`);)r.type===`INSTANCE`&&(n=r),r=r.parentId?e.getNode(r.parentId):void 0;return n}function Cw(e,t,n){if(!On(n)){t.variableBindingScales=hn(t.variableBindingScales,[n]);return}let r=Sw(e,t);t.variableBindingScales={...t.variableBindingScales,[n]:r.variableAssignmentScales[n]??1}}let ww=new Set([`lineHeight`,`letterSpacing`]),Tw=[`fontSize`,`fontWeight`,`letterSpacing`,`lineHeight`],Ew=new Set(Tw);function Dw(e){return Dn.has(e)||Ew.has(e)}function Ow(e,t){return ww.has(e)?$r(t):t}function kw(e,t,n=fw(e)){let r=_w(t,n);return Aw(e,t,bw(t,n),r)}function Aw(e,t,n,r){let i={};for(let[a,o]of Object.entries(n)){if(!Dw(a))continue;let n=XC(a)?YC(e,t,a):e.resolveNumberVariableForNode(t.id,o);if(n===void 0||!Number.isFinite(n))continue;let s=KC(e,t,a,n,a in r);if(!Number.isFinite(s))continue;let c=Ow(a,a===`opacity`?Math.max(0,Math.min(1,s)):s);P(t[a],c)||Object.assign(i,{[a]:c})}let a=n=>zC(e,t.id,n);return{...i,...tw(e,t,i,n,a)}}function jw(e,t){let n={},r=n=>{let r=t.boundVariables[n];if(!(!r||zC(e,t.id,n)))return e.resolveVariableForNode(t.id,r)},i=t.type===`TEXT`?Ba(r(`text`)):void 0;i!==void 0&&i!==t.text&&(n.text=i);let a=Ua(r(`visible`));return a!==void 0&&a!==t.visible&&(n.visible=a),n}function Mw(e,t,n=fw(e)){let r=Nw(e,t,e=>xw(e,n)),i=r.styleRuns??t.styleRuns,a;for(let[n,r]of i.entries()){let o=qS(e,t.id,r.style);o&&(a??=[...i],a[n]={...r,style:{...r.style,fills:o}})}return a?{styleRuns:a}:r}function Nw(e,t,n){let r,i=()=>{let n=e.getNode(t.id);return r??=n?HC(e,{...n,componentScale:t.componentScale}):[t.componentScale],r},a=t.styleRuns.map(r=>{let a=n(r),o=r.style;for(let n of Tw){let r=a[n];if(!r)continue;let s=e.resolveNumberVariableForNode(t.id,r);if(s===void 0||!Number.isFinite(s))continue;let c=Ow(n,Lb(n)?Jr(s,i()):s);P(o[n],c)||(o={...o,[n]:c})}return o===r.style?r:{...r,style:o}});return a.some((e,n)=>e!==t.styleRuns[n])?{styleRuns:a}:{}}function Pw(e,t,n){if(t.type!==`TEXT`)return{};let r=_w(t,n);return{...Aw(e,t,r,r),...Nw(e,t,e=>vw(e,n))}}function Fw(e,t,n){return typeof n==`number`?t===`offsetX`?{...e,offset:{...e.offset,x:n}}:t===`offsetY`?{...e,offset:{...e.offset,y:n}}:t===`radius`||t===`spread`?{...e,[t]:n}:e:t===`color`?{...e,color:n}:e}function Iw(e,t,n,r){if(t!==void 0)return GC(e,n,r,t,n.variableBindingScales[r])}function Lw(e,t){let n;for(let[r,i]of Object.entries(t.boundVariables)){let a=zn(r);if(!a)continue;let o=(n??t.effects).at(a.index);if(!o||!Vn(o.type).includes(a.property))continue;let s=a.property===`color`?e.resolveColorVariableForNode(t.id,i):Iw(e,e.resolveNumberVariableForNode(t.id,i),t,r);if(s==null||typeof s==`number`&&!Number.isFinite(s))continue;let c=Fw(o,a.property,s);P(c,o)||(n??=[...t.effects],n[a.index]=c)}return n?{effects:n}:{}}let Rw={TEXT:`text`,VISIBLE:`visible`};function zw(e,t){return t.field===`TEXT`?e.type===`TEXT`?e.text:void 0:t.field===`VISIBLE`?String(e.visible):void 0}function Bw(e){return Fl(tu(Il(e)))}let Vw=new WeakMap;function Hw(e,t){let n=Vw.get(e);if(n?.content===t)return n.matches;let r=Bw(t)===e.digest;return Vw.set(e,{content:t,matches:r}),r}function Uw(e,t){if(!t.parentId)return;let n=e.closest(t.parentId,({type:e})=>e===`COMPONENT`||e===`INSTANCE`);return n?.type===`COMPONENT`?n:void 0}function Ww(e,t,n){let r=t.parentId?e.getNode(t.parentId):void 0;return[r?.type===`COMPONENT_SET`?r:void 0,t].flatMap(e=>e?.componentPropertyDefinitions??[]).find(e=>e.id===n)?.defaultValue}function Gw(e,t,n){if(n.field!==`TEXT`&&n.field!==`VISIBLE`||Object.hasOwn(t.boundVariables,Rw[n.field]))return;let r=Uw(e,t),i=zw(t,n);if(!r||i===void 0)return;let a=Ww(e,r,n.propertyId);if(!(a===void 0||a===i))return{componentId:r.id,digest:Bw(i)}}function Kw(e,t,n=()=>!0){for(let r of t){if(cs(r.id))continue;let t=r.componentPropertyReferences.map(t=>{let i=n(r,t.propertyId)?Gw(e,r,t):void 0;return i?{...t,ownContent:i}:t});t.some(({ownContent:e})=>e)&&(r.componentPropertyReferences=t)}}function qw(e,t,n){if(n.ownContent===void 0)return;let r=Uw(e,t);if(r?.id!==n.ownContent.componentId)return;let i=zw(t,n);if(!(i===void 0||!Hw(n.ownContent,i)))return Ww(e,r,n.propertyId)}function Jw(e){return e.componentPropertyReferences.some(({ownContent:e})=>e!==void 0)}function Yw(e){return Jw(e)?e.componentPropertyReferences.map(({propertyId:e,field:t})=>({propertyId:e,field:t})):e.componentPropertyReferences}function Xw(e,t){return e.map(({ownContent:e,...n})=>e?{...n,ownContent:{...e,componentId:t(e.componentId)}}:n)}let Zw={VISIBLE:`visible`,TEXT:`text`,INSTANCE_SWAP:`componentId`};function Qw(e,t,n){let r=t.componentId?e.nodes.get(t.componentId):void 0;for(let t=0;r?.type===`INSTANCE`&&t<16;t++)r=r.componentId?e.nodes.get(r.componentId):void 0;let i=r?.parentId?e.nodes.get(r.parentId):void 0,a=i?.type===`COMPONENT_SET`?i:void 0;return[r,a].flatMap(e=>e?.componentPropertyDefinitions??[]).some(e=>e.id===n)}function $w(e,t,n){let r=t.parentId?e.nodes.get(t.parentId):void 0;for(;r;){if(r.type===`INSTANCE`){if(Object.hasOwn(r.componentPropertyAssignments,n))return{instance:r,value:r.componentPropertyAssignments[n]};if(Qw(e,r,n))return}r=r.parentId?e.nodes.get(r.parentId):void 0}}function eT(e,t,n){return $w(e,t,n)?.value}function tT(e,t,n,r){let i=Ix(e,t),a=i&&Nx(Rs(i.owner.instanceOverrides,i.path),n,t.componentScale);return Object.hasOwn((a??n).boundVariables,r)}function nT(e,t,n,r){let i=Zw[r.field],a=qw(e,n,r);if(!(!i||a===void 0||zx(e,t,i)||tT(e,t,n,i)))return a}function rT(e,t){let n=[];return t.parentId&&e.closest(t.parentId,e=>(e.type===`INSTANCE`&&n.push(e),!1)),n}function iT(e,t,n,r){let i=Ix(e,n);return!i||!Bs(i.owner.instanceOverrides,i.path,r)?-1:t.indexOf(i.owner)}function aT(e,t,n,r){let i=rT(e,t),a=iT(e,i,t,`text`);if(a<0)return!1;let o=iT(e,i,r.instance,js(n));return a>(o<0?i.indexOf(r.instance):o)}function oT(e,t){sT(e,t);for(let n of e.getChildren(t.id))oT(e,n)}function sT(e,t){for(let n of t.componentPropertyReferences){let r=Zw[n.field];if(!r)continue;let i=eT(e,t,n.propertyId);i!==void 0&&(r===`visible`?e.updateNode(t.id,{visible:i===`true`}):r===`text`?e.updateNode(t.id,{text:i}):r===`componentId`&&t.type===`INSTANCE`&&e.nodes.has(i)&&Xx(e,t)?.id!==i&&e.swapInstanceComponent(t.id,i))}}function cT(e,t,n){let r=new Set;for(let i of n.componentPropertyReferences){let a=Zw[i.field];if(!a)continue;let o=$w(e,t,i.propertyId);if(!o){nT(e,t,n,i)!==void 0&&r.add(a);continue}i.field===`TEXT`&&aT(e,t,i.propertyId,o)||r.add(a)}return r}function lT(e,t,n){let r={};for(let i of n.componentPropertyReferences){let a=$w(e,t,i.propertyId),o=a?.value??nT(e,t,n,i);o!==void 0&&(i.field===`TEXT`&&t.type===`TEXT`?(!a||!aT(e,t,i.propertyId,a))&&(r.text=o):i.field===`VISIBLE`&&(r.visible=o===`true`))}return r}function uT(e,t,n,r){let i={...t,...r};if(i.type===`TEXT`){if(lx.every(e=>P(i[e],n[e])))return{width:!1,height:!1};let e=i.textAutoResize;return{width:e===`WIDTH_AND_HEIGHT`,height:e===`WIDTH_AND_HEIGHT`||e===`HEIGHT`}}let a=t=>{let n=bm(e,i,t);return n===`FILL`||n===`HUG`&&i.layoutMode!==`NONE`};return{width:a(`HORIZONTAL`),height:a(`VERTICAL`)}}function dT(e,t,n,r,i){let a=uT(e,n,r,t);if(a.width&&Reflect.deleteProperty(t,`width`),a.height&&Reflect.deleteProperty(t,`height`),!i)return;let o={...n,...t},s=oh(i.placed,o,o.horizontalConstraint,o.verticalConstraint);i.x&&o.width!==i.placed.width&&(t.x=s.x),i.y&&o.height!==i.placed.height&&(t.y=s.y)}function fT(e,t){t.type!==`TEXT`||!t.derivedLayout||cx.some(n=>n in e&&!P(e[n],t[n]))&&(e.derivedLayout=null)}function pT(e,t,n){let r=t/e.componentScale;if(!Number.isFinite(r)||r<=0)throw Error(`Invalid component coordinate scale`);let i=r===1?e:{...e,...rx(e,r,!0),...ix(e,r)};return n?mT(mT(i,n,dC),n,uC):i}function mT(e,t,{whole:n,sides:r,independent:i}){return!t[i]||e[i]||r.every(t=>e[t]===e[n])?e:{...e,...Object.fromEntries(r.map(t=>[t,e[n]]))}}let hT={100:`Thin`,200:`ExtraLight`,300:`Light`,400:`Regular`,500:`Medium`,600:`SemiBold`,700:`Bold`,800:`ExtraBold`,900:`Black`},gT=new Map([{weight:100,names:[`thin`,`hairline`,`extrathin`,`ultrathin`]},{weight:200,names:[`extralight`,`ultralight`]},{weight:300,names:[`light`]},{weight:400,names:[`regular`,`normal`,`book`,`roman`,`plain`]},{weight:500,names:[`medium`]},{weight:600,names:[`semibold`,`demibold`]},{weight:700,names:[`bold`]},{weight:800,names:[`extrabold`,`ultrabold`]},{weight:900,names:[`black`,`heavy`]}].flatMap(({names:e,weight:t})=>e.map(e=>[e,t])));function _T(e){return e.toLowerCase().replace(/italic|oblique/u,``).replace(/[^a-z0-9]+/gu,``)}let vT=new RegExp([`ultracondensed`,`ultracompressed`,`extracompressed`,`extracondensed`,`compressed`,`condensed`,`narrow`,`semicompressed`,`semicondensed`,`demicondensed`,`semiexpanded`,`semiextended`,`expanded`,`extended`,`wide`,`extraexpanded`,`extraextended`,`ultraexpanded`,`ultraextended`].toSorted((e,t)=>t.length-e.length).join(`|`),`u`);function yT(e){let t=e.match(/(?:^|[^0-9])([1-9]00)(?:[^0-9]|$)/u)?.[1];return t?Number(t):gT.get(e)??400}function bT(e){let t=e??``;return{weight:yT(_T(t).replace(vT,``)),italic:/(?:italic|oblique)/iu.test(t)}}function xT(e){let t=Math.min(900,Math.max(100,Math.round(e/100)*100));return hT[t]??`Regular`}function ST(e,t=!1){let n=xT(e);return t?`${n} Italic`:n}function CT(e,t=!1){let n=xT(e);return t?n===`Regular`?`Italic`:`${n} Italic`:n}function wT(e){return e.toLowerCase().replace(/\s+/gu,``)}function TT({fontWeight:e,italic:t,fontStyle:n}){let r=ST(e,t);if(!n)return r;let i=wT(n);return(t?[!0,!1]:[!1]).flatMap(t=>[ST(e,t),CT(e,t)]).map(wT).includes(i)?r:n}let ET=[...lx,`width`,`height`];function DT(e,t){return TT(e)===TT(t)&&ET.every(n=>P(e[n],t[n]))}function OT(e,t,n){n.type!==`TEXT`||!n.textPathData||!n.derivedTextGlyphs||DT({...t,...e},n)&&(t.textPathData&&DT(t,n)||(e.textPathData=structuredClone(n.textPathData),e.textPathBox=n.textPathBox?{...n.textPathBox}:null,e.derivedTextGlyphs=$c(n.derivedTextGlyphs),e.strokeGeometry=[]))}let kT=new Set([`x`,`y`,`width`,`height`,`flipX`,`flipY`]);function AT(e,t){let n=F.identity(),r=e.closest(t.id,e=>oc.has(e.type)?(n=F.multiply(vc(e),n),!1):!0);return r?{frame:r,toFrame:n}:null}function jT(e,t,n,r,i){if(oc.has(t.type))return t;let a=AT(e,n),o=AT(e,r);if(!a||!o)return t;let s={width:a.frame.width*i,height:a.frame.height*i};if(s.width===o.frame.width&&s.height===o.frame.height)return t;let c=F.multiply(F.scaled(i,i),F.multiply(a.toFrame,F.scaled(1/i,1/i))),{flipsX:l,flipsY:u,...d}=eb({...F.mapPoint(c,t),width:t.width,height:t.height},s,o.frame,t.horizontalConstraint,t.verticalConstraint,sh(t)),f=F.invert(o.toFrame),p=f?F.mapPoint(f,d):d,m={...t,...d,...p,...hb(t,t,l,u)};return[...kT].some(e=>m[e]!==t[e])?m:t}function MT(e,t){let n=e.getNode(t);if(!n||!oc.has(n.type))return;let r=Pm(e,n,e.getChildren(t),wm(e));for(let[t,n]of r??[])e.updateNode(t,n)}function NT(e,t,n){e[t]=n}function PT(e,t,n){if(n===`fills`)NT(e,n,Rc(t.fills));else if(n===`strokes`)NT(e,n,zc(t.strokes));else if(n===`effects`)NT(e,n,Bc(t.effects));else if(n===`styleRuns`)NT(e,n,Hc(t.styleRuns));else if(n===`boundVariables`)NT(e,n,{...t.boundVariables}),NT(e,`variableBindingScales`,{...t.variableBindingScales});else if(n===`variableModes`)NT(e,n,{...t.variableModes});else if(n===`gridPosition`)NT(e,n,t.gridPosition?{...t.gridPosition}:null);else if(n===`targetAspectRatio`)NT(e,n,t.targetAspectRatio?{...t.targetAspectRatio}:null);else if(n===`booleanOperation`)NT(e,n,t.booleanOperation??`UNION`);else{let r=t[n];NT(e,n,Array.isArray(r)?structuredClone(r):r)}}let FT=bx.filter(e=>e!==`boundVariables`).map(e=>({key:e,owner:Tx(e),placement:kT.has(e),position:e===`x`||e===`y`}));function IT(e,t,n,r,{compParent:i,instParent:a,factor:o,skip:s,sizesFromShownComponent:c,recorded:l={}}){let u=a.layoutMode!==`NONE`&&r.layoutPositioning!==`ABSOLUTE`,d=u?r:jT(e,r,i,a,o);for(let{key:e,owner:i,placement:a,position:o}of FT){if(u&&o)continue;if(Object.hasOwn(l,e)){P(n[e],l[e])||Reflect.set(t,e,l[e]);continue}if(s(e)||i&&s(i))continue;let f=a&&!c?.includes(e)?d:r;n[e]===f[e]||P(n[e],f[e])||PT(t,f,e)}return t.fills&&(t.fillStyleId=LT(l,s,n,r)),{placed:d,x:!u&&!s(`x`),y:!u&&!s(`y`)}}function LT(e,t,n,r){return Object.hasOwn(e,`fillStyleId`)?e.fillStyleId:t(`fillStyleId`)?n.fillStyleId:r.fillStyleId}function RT(e,t,n,r){let i=UT(t,n);return VT(e,t,n,r,i),HT(e,t,n,r,i),{resolved:n}}function zT(e,t,{resolved:n},r=()=>!1,i){(n.fills||n.strokes||n.boundVariables)&&(YT(e,t,n),iC(e,t,n)),BT(t,n,r),i&&OT(n,t,i);let a;for(let e of Object.keys(n)){let r=t[e],i=n[e];r!==i&&!P(r,i)&&(a??={},Reflect.set(a,e,i))}a&&(a.fills&&n.fillStyleId!==void 0&&(a.fillStyleId=n.fillStyleId),e.updateNode(t.id,a))}function BT(e,t,n){let r=t.strokes,i=r?.at(0);if(!r||!i)return;let a={},o=!1;for(let s of aC){let c=oC[s],l=n(c),u=t[c]??e[c];(l?r.some(e=>!P(u,sC(e,s))):!P(u,sC(i,s)))&&(Reflect.set(a,s,u),o=!0)}o&&(t.strokes=cC(r,a))}function VT(e,t,n,r,i){let a=n.boundVariables??t.boundVariables,o=n.boundVariables?WT(t.boundVariables,a):[],s=JT(e),c=n.textStyleId===void 0?t.textStyleId:n.textStyleId,l=bw({type:t.type,textStyleId:c,boundVariables:a},s),u=c!==t.textStyleId||i?Object.keys(l):[],d=Bi([...Object.keys(n),...o,...u]).filter(e=>Dw(e)&&l[e]&&!r(e));if(GT(e,t,n,s),d.length===0)return;YT(e,t,n);let f={...t,...n},p=_n(kw(e,f,s),d);Object.assign(n,p,tw(e,f,p,l,r))}function HT(e,t,n,r,i){let a=n.boundVariables??t.boundVariables,o=n.boundVariables?WT(t.boundVariables,a):[],s=[`text`,`visible`].filter(e=>(i||n[e]!==void 0||o.includes(e))&&a[e]&&!r(e));if(s.length===0)return;YT(e,t,n);let c=jw(e,{...t,...n});Object.assign(n,_n(c,s))}function UT(e,t){return t.variableModes!==void 0&&!P(t.variableModes,e.variableModes)}function WT(e,t){return Bi([...Object.keys(e),...Object.keys(t)]).filter(n=>e[n]!==t[n])}function GT(e,t,n,r){if(!n.styleRuns)return;YT(e,t,n);let i={id:t.id,styleRuns:n.styleRuns,componentScale:n.componentScale??t.componentScale};Object.assign(n,Mw(e,i,r))}let KT=new WeakMap;function qT(e,t){if(KT.has(e)){t();return}KT.set(e,fw(e));try{t()}finally{KT.delete(e)}}function JT(e){return KT.get(e)??fw(e)}function YT(e,t,n){n.variableModes&&!P(n.variableModes,t.variableModes)&&e.updateNode(t.id,{variableModes:n.variableModes})}function XT(e,t){let n=ps(t),r=e.getNode(n.owner);return r?{owner:r,scope:n}:void 0}function ZT(e){return ss(e.id)?.path??[]}function QT(e,t,n,r){if(r.type!==`INSTANCE`)return null;let i=zs(t.instanceOverrides,n,`componentId`);return typeof i==`string`?i:_s(i)?null:Xx(e,r)?.id??r.componentId}function $T(e,t){return t.type===`INSTANCE`&&Ux(e.owner,ZT(t))}function eE(e,t){let n=ss(t.id);if(!n)return!0;let r=e.getNode(n.owner);return!r||Ux(r,n.path)||tS(e,t)}function tE(e,t,n,r,i,a=`deep`){let o=ms(e,t.scope,n),s=PC(e,t.owner,o);if(s)return s;let c=n.componentScale*i.componentScale/r.componentScale,l=pT(n,c),u=il(l,n.id,a),d=ss(o)?.path??[],f=[],p=[],{layers:m}=t.owner.instanceOverrides,h=Jw(n);if(h&&(u.componentPropertyReferences=Yw(n)),(m.size>0||h)&&d.length>0){let r={...n,id:o,parentId:i.id},a=cT(e,r,n),s=Rs(t.owner.instanceOverrides,d),m=Nx(s,l,c);m&&(Object.assign(u,m),f=rE(l.boundVariables,m.boundVariables),p=nE.filter(e=>!a.has(e)&&!s.has(e)&&Object.hasOwn(m.boundVariables,e)&&m.boundVariables[e]!==l.boundVariables[e]));let h=jx(s,c,u.boundVariables??n.boundVariables,e=>a.has(e));if(a.size>0&&Object.assign(h,lT(e,r,n)),fT(h,n),Object.assign(u,h),h.text!==void 0&&Object.assign(u,RC(n,{text:h.text})),h.variableModes&&!P(h.variableModes,l.variableModes)){let t=u.boundVariables??l.boundVariables,{type:r}=n;f=rE({},bw({type:r,textStyleId:u.textStyleId??null,boundVariables:t},fw(e))).filter(e=>!Object.hasOwn(h,e)),p=nE.filter(e=>!a.has(e)&&!s.has(e)&&Object.hasOwn(t,e))}BT(n,u,e=>Object.hasOwn(h,e))}let g=QT(e,t.owner,d,n),_=Rs(t.owner.instanceOverrides,d),v=e.createNode(n.type,i.id,{...u,componentId:g,interactions:gC(e,n,g,d.length>0?_:null),instanceOverrides:Ss(),componentScale:c},o);if(BS(n,v),f.length>0||p.length>0){let t=_n(kw(e,v),f),n=tw(e,v,t,v.boundVariables,t=>zx(e,v,t)),r=_n(jw(e,v),p);e.updateNode(v.id,{...t,...n,...r})}return v}let nE=[`text`,`visible`];function rE(e,t){return Object.entries(t).filter(([t,n])=>Dw(t)&&e[t]!==n).map(([e])=>e)}function iE(e,t,n,r){if(!$T(t,n))return{source:r,context:t};let i=n.componentId?e.getNode(n.componentId):void 0;return i?{source:i,context:{owner:t.owner,scope:ps(n)}}:void 0}function aE(e,t,n){return t.id===n.id||e.isDescendant(n.id,t.id)}function oE(e,t,n,r,i=`deep`){if(!aE(e,n,r))for(let a of e.getChildren(n.id)){let o=tE(e,t,a,n,r,i),s=iE(e,t,o,a);s&&s.source.childIds.length>0&&oE(e,s.context,s.source,o,i)}}function sE(e){return{...e,matched:new Set,leftovers:new Set}}let cE=new WeakMap;function lE(e){let t=cE.get(e);return t||(t={byOwner:new Map,removals:[]},cE.set(e,t)),t}function uE(e,t){if(t.keys.length===0)return;let n=lE(e);for(n.removals.push(t);n.removals.length>200;){let e=n.removals.shift();for(let[t,r]of e?.keys??[]){let i=n.byOwner.get(t);!i||i.get(r)?.removals!==e||(i.delete(r),i.size===0&&n.byOwner.delete(t))}}}function dE(e,t){return t.length===0?e:os(e,t)}function fE(e,t){let{owner:n,prefix:r}=ps({id:t});for(let t=r.length;t>=0;t--){let i=e.get(dE(n,r.slice(0,t)));if(i===void 0)continue;let a=ps({id:i});return dE(a.owner,[...a.prefix,...r.slice(t)])}return t}function pE(e,t,n){let r=t=>fE(e,t);return{nodes:n.nodes.map(e=>({...e,id:r(e.id),parentId:e.parentId===null?null:r(e.parentId),childIds:e.childIds.map(r)})),overrides:new Map([...n.overrides].map(([e,n])=>[ls(ps({id:r(os(t,us(e)))}).prefix),n])),removals:n.removals}}function mE(e,t){let n=cE.get(e);if(!n)return;let r=new Set([...t.keys()].map(e=>ps({id:e}).owner)),i=[],a=[],o=new Map;for(let e of r){let r=n.byOwner.get(e);if(r)for(let[n,s]of r){let r=fE(t,n),c=ps({id:r}).owner;if((r===n||c!==e)&&i.push([e,n,s]),r===n)continue;a.push([c,r,pE(t,e,s)]);let l=[[c,r]];c!==e&&l.push([e,n]);let u=o.get(s.removals)??new Map;o.set(s.removals,u.set(n,l))}}if(a.length!==0){for(let[e,t]of o)e.keys=e.keys.flatMap(e=>t.get(e[1])??[e]);for(let e of r)n.byOwner.delete(e);for(let[e,t,r]of[...i,...a]){let i=n.byOwner.get(e)??new Map;n.byOwner.set(e,i.set(t,r))}}}let hE=new WeakMap;function gE(e,t){let n=hE.get(e);if(n)return t(n);let r={keys:[]};hE.set(e,r);try{return t(r)}finally{hE.delete(e),uE(e,r)}}function _E(e,t,n,r){let i=lE(e),a=i.byOwner.get(t.owner.id),o=a?.get(n);if(!a||!o)return;a.delete(n),a.size===0&&i.byOwner.delete(t.owner.id);let s=o.nodes.at(0);if(!s||e.nodes.has(s.id))return;let c=new Set;for(let t of o.nodes)(e.nodes.has(t.id)||t.parentId&&c.has(t.parentId))&&c.add(t.id);for(let t of o.nodes){if(c.has(t.id))continue;let{id:n,type:i,parentId:a,childIds:o,...l}=structuredClone(t);e.createNodeWithId(n,i,n===s.id?r:a,l)}let l=[...c].flatMap(e=>{let t=ss(e);return t?[t.path]:[]}),u=[...o.overrides].filter(([e])=>!l.some(t=>ds(us(e),t)));if(u.length>0){e.willChangeNode(t.owner);for(let[e,n]of u)t.owner.instanceOverrides.layers.set(e,new Map(n));e.updateNode(t.owner.id,{instanceOverrides:t.owner.instanceOverrides})}return e.nodes.get(s.id)}function vE(e,t,n){let r=lE(e),{owner:i}=t;for(let a of t.leftovers){let o=e.nodes.get(a);if(!o||t.matched.has(a))continue;let s=[],c=t=>{s.push(structuredClone(t));for(let n of e.getChildren(t.id))c(n)};c(o);let{layers:l}=i.instanceOverrides,u=new Map([...Hx(i,s)].map(e=>[e,new Map(l.get(e))]));if(u.size>0){e.willChangeNode(i);for(let e of u.keys())l.delete(e);e.updateNode(i.id,{instanceOverrides:i.instanceOverrides})}let d=r.byOwner.get(i.id);d||(d=new Map,r.byOwner.set(i.id,d)),d.set(a,{nodes:s,overrides:u,removals:n}),n.keys.push([i.id,a]),e.deleteNode(a)}t.leftovers.clear()}function yE(e,t){let n=new Set;return e.closest(t,t=>{if(t.type===`COMPONENT`&&n.add(t.id),t.type===`INSTANCE`){let r=Xx(e,t);r&&n.add(r.id)}return!1}),n}function bE(e,t,n){let r=yE(e,n);if(r.size===0)return!1;let i=new Set;function a(t){if(r.has(t))return!0;if(i.has(t))return!1;i.add(t);let n=e.getNode(t);return n?n.type===`INSTANCE`&&n.componentId&&a(n.componentId)?!0:n.childIds.some(a):!1}return a(t)}function xE(e,t,n){return e.getNode(t)?.type===`COMPONENT`&&!bE(e,t,n)}let SE=e=>!1;function CE(e){let t=new Set;for(let n of e){let e=xs(n);for(let r of n)(r!==`boundVariables`||e)&&t.add(r)}return e=>{if(t.has(e))return!0;let n=bs(e);if(n===null)return!1;let r=Pn(n);return r?t.has(r.list):t.has(`effects`)&&zn(n)!==null}}function wE(e){return yn(e.boundVariables)&&yn(e.variableBindingScales)}function TE(e,t,n,r){if(r(`boundVariables`)||wE(t)&&wE(e))return;let i={...t.boundVariables},a={...t.variableBindingScales};for(let n of new Set([...Object.keys(t.boundVariables),...Object.keys(e.boundVariables),...Object.keys(e.variableBindingScales)]))r(ys(n))&&(Object.hasOwn(e.boundVariables,n)?i[n]=e.boundVariables[n]:Reflect.deleteProperty(i,n),e.variableBindingScales[n]===void 0?Reflect.deleteProperty(a,n):a[n]=e.variableBindingScales[n]);n.boundVariables=i,n.variableBindingScales=a}function EE(e,t,n){return n(t)||t in e.boundVariables&&(n(`boundVariables`)||n(ys(t)))}function DE(e){if(e.size===0)return SE;let t=new Set(e.keys()),n=CE([t]),r=aw.some(e=>t.has(e));return e=>n(e)||Zx(t,e)||e===`fontStyle`&&r}let OE={HORIZONTAL:`width`,VERTICAL:`height`};function kE(e,t,n){for(let r of[`HORIZONTAL`,`VERTICAL`]){let i=OE[r],a=Ay(r);if(t[i]===void 0)continue;let o=a in t?t[a]:n[a];if(!o)continue;let s=By(e,{...n,...t},r,o.basis);s!==void 0&&(t[i]=Vy(o,s))}}function AE(e,t,n){if(t.type!==`INSTANCE`||!t.componentId)return;let r=e.getNode(t.componentId);if(!r)return;let i=ps(t),a=(t,r)=>{for(let o of e.getChildren(t.id)){let t=e.getNode(ms(e,i,o));t?.parentId===r.id&&n(o,t)&&!eS(e,t)&&a(o,t)}};a(r,t)}function jE(e,t){if(t.type!==`INSTANCE`)return[];let n=Xx(e,t);if(!n)return[];let r=n.parentId?e.getNode(n.parentId):null;return r?.type===`COMPONENT_SET`?[r,n]:[n]}function ME(e,t){let n=new Map;for(let r of jE(e,t))for(let e of r.componentPropertyDefinitions)n.has(e.id)||n.set(e.id,e);return[...n.values()]}function NE(e,t){let n=e.getNode(t);if(n?.type===`COMPONENT`)return n;if(n?.type===`COMPONENT_SET`){let t=n.childIds.find(t=>e.getNode(t)?.type===`COMPONENT`);return t?e.getNode(t)??null:null}for(let n of e.getAllNodes())if(n.type===`COMPONENT`&&(n.componentKey===t||n.sourceLibraryKey===t||n.source.id===t))return n;return null}function PE(e,t,n){let r=[];return AE(e,t,(e,t)=>{let i=e.componentPropertyReferences.find(e=>e.propertyId===n);return i&&r.push({node:t,field:i.field,source:e}),!0}),r}function FE(e,t,n,r){let i=Ix(e,t);if(!i||i.path.length===0)return;let{owner:a,path:o}=i;e.willChangeNode(a),Vs(a.instanceOverrides,o,n,r),e.updateNode(a.id,{instanceOverrides:a.instanceOverrides})}function IE(e,t,n){for(let r of t)r.field!==`TEXT`||r.node.type!==`TEXT`||(e.updateNode(r.node.id,{text:n}),FE(e,r.node,`text`,n))}function LE(e,t,n){for(let r of t)r.field===`VISIBLE`&&(e.updateNode(r.node.id,{visible:n===`true`}),FE(e,r.node,`visible`,n===`true`))}function RE(e,t,n){for(let r of t)r.field!==`INSTANCE_SWAP`||r.node.type!==`INSTANCE`||(e.swapInstanceComponent(r.node.id,n.id),FE(e,r.node,`name`,n.name))}function zE(e,t,n,r){let i=e.getNode(t);if(i?.type!==`INSTANCE`||n.type===`VARIANT`)return null;let a=PE(e,i,n.id),o=n.type===`INSTANCE_SWAP`?NE(e,r):null;return n.type===`INSTANCE_SWAP`&&!o?null:(n.type===`TEXT`?IE(e,a,r):n.type===`BOOLEAN`?LE(e,a,r):o&&RE(e,a,o),e.updateNode(i.id,{componentPropertyAssignments:{...i.componentPropertyAssignments,[n.id]:n.type===`INSTANCE_SWAP`&&o?o.id:r}}),n.type===`INSTANCE_SWAP`?o:i)}function BE(e,t){let n=e.getNode(t);if(n?.type!==`INSTANCE`)return[];let r=new Map(ME(e,n).map(e=>[e.id,e])),i=[];for(let[a,o]of Object.entries(n.componentPropertyAssignments)){let n=r.get(a);n&&n.type!==`VARIANT`&&(zE(e,t,n,o),i.push(n))}return i}let VE=`componentId`,HE=new WeakMap;function UE(e,t){let n=HE.get(e.graph);!n&&t&&(n=new Map,HE.set(e.graph,n));let r=n?.get(e.instance.id);return!r&&n&&t&&(r=new Map,n.set(e.instance.id,r)),r}function WE(e,t){let n=HE.get(e);if(!n)return;let r=[...t].map(([e,t])=>[t,n.get(e)]);for(let e of t.keys())n.delete(e);for(let e of t.values())n.delete(e);for(let[e,t]of r)t&&n.set(e,t)}function GE(e,t){let n=[],r=t;for(;r.id!==e.instance.id;){let t=r.parentId?e.graph.getNode(r.parentId):void 0;if(!t)return;let i=0;for(let n of t.childIds){if(n===r.id)break;e.graph.getNode(n)?.name===r.name&&i++}n.push(`${r.name}\u0000${i}`),r=t}return n.reverse().join(``)}function KE(e,t,n){let r=new Map;for(let[e,i]of n)(e!==VE||_s(i))&&r.set(e,i===void 0?Ox(t,e):i);let i=n.has(VE)?qE(e,t,n):void 0;if(r.size===0&&!i)return;let{variableBindingScales:a}=ix(t,1/t.componentScale);return{fields:r,bindings:{boundVariables:t.boundVariables,variableBindingScales:vn(a??{},(e,n)=>Object.hasOwn(t.boundVariables,n)&&t.variableBindingScales[n]!==void 0)},swappedTo:i}}function qE(e,t,n){if(t.type!==`INSTANCE`)return;let r=n.get(VE);return typeof r==`string`?r:Xx(e,t)?.id}function JE(e,t){let n=ZT(t),r=Rs(e.owner.instanceOverrides,n);if(n.length===0||r.size===0)return;let i=KE(e.graph,t,r);return e.willChange(),e.owner.instanceOverrides.layers.delete(ls(n)),i}function YE(e,t){let n=GE(e,t),r=JE(e,t);n&&r?UE(e,!0).set(n,r):n&&UE(e,!1)?.delete(n);for(let n of e.graph.getChildren(t.id))YE(e,n)}function XE(e,t,n){let{swappedTo:r}=n;return t.componentId!==null&&_s(n.fields.get(VE))?TC(e.graph,t):r&&t.type===`INSTANCE`&&e.graph.getNode(r)&&Xx(e.graph,t)?.id!==r&&e.graph.swapInstanceComponent(t.id,r),e.graph.getNode(t.id)??t}function ZE(e,t,n){let r=XE(e,t,n),i=ZT(r);if(i.length===0||n.fields.size===0)return;e.willChange();let a=Rs(e.owner.instanceOverrides,i),o=new Map([...a,...n.fields]);e.owner.instanceOverrides.layers.set(ls(i),o);let s=Kx(e.graph,r),c=s?cT(e.graph,r,s):new Set,l=$E(o,r),u=Nx(l,r,r.componentScale),d={...u};u&&(d.variableBindingScales={...u.variableBindingScales,...QE(r,n.bindings,l)}),Object.assign(d,jx(o,r.componentScale,d.boundVariables??r.boundVariables,e=>c.has(e)));let f=Mx(o,d.variableModes??r.variableModes);f&&(d.variableModes=f),s&&(d.interactions=gC(e.graph,s,r.componentId,o));for(let e of sl){let t=(d.boundVariables??r.boundVariables)[e];o.has(e)&&!t&&!c.has(e)&&Object.assign(d,{[e]:kx(e,o.get(e),r.componentScale)})}let p=eD(o);p&&(d.componentPropertyAssignments={...r.componentPropertyAssignments,...p}),BT(r,d,e=>o.has(e));let m=gn(d,(e,t)=>P(e,r[t]));yn(m)||e.graph.updateNode(r.id,m),p&&BE(e.graph,r.id)}function QE(e,t,n){let{variableBindingScales:r}=ix({...e,...t},e.componentScale);return vn(r??{},(e,r)=>t.variableBindingScales[r]!==void 0&&n.get(ys(r))===t.boundVariables[r])}function $E(e,t){let n=e.get(`boundVariables`);if(!dn(n)||!xs(e.keys()))return e;let r=new Map(e);for(let e of Bi([...Object.keys(t.boundVariables),...Object.keys(n)])){let t=ys(e);if(r.has(t))continue;let i=n[e];r.set(t,typeof i==`string`?i:null)}return r}function eD(e){let t;for(let[n,r]of e){let e=Ms(n);e===void 0||typeof r!=`string`||(t??={},t[e]=r)}return t}function tD(e,t){let n=UE(e,!1);if(!n?.size)return;let r=t=>{let i=GE(e,t),a=i?n.get(i):void 0;a&&ZE(e,t,a);for(let n of e.graph.getChildren(t.id))r(n)};r(t)}function nD(e){return typeof e==`string`?e:e.paint}let rD={validate:e=>e.is(0,`BM`),calculate:e=>({height:Math.abs(e.i32le(22)),width:e.u32le(18)})};function iD(e,t){let n=e.u8(t);return n===0?256:n}function aD(e,t){let n=6+t*16;return{height:iD(e,n+1),width:iD(e,n)}}let oD={validate(e){let t=e.u16le(0),n=e.u16le(4);return t!==0||n===0?!1:e.u16le(2)===1},calculate(e){let t=e.u16le(4);if(6+t*16>e.byteLength)throw TypeError(`Invalid ICO`);let n=aD(e,0);if(t===1)return n;let r=[];for(let n=0;n<t;n+=1)r.push(aD(e,n));return{width:n.width,height:n.height,images:r}}},sD={validate(e){let t=e.u16le(0),n=e.u16le(4);return t!==0||n===0?!1:e.u16le(2)===2},calculate:e=>oD.calculate(e)},cD={validate:e=>e.u32le(0)===542327876,calculate:e=>({height:e.u32le(12),width:e.u32le(16)})},lD={validate:e=>e.is(0,`GIF8`)&&(e.u8(4)===55||e.u8(4)===57)&&e.u8(5)===97,calculate:e=>({height:e.u16le(8),width:e.u16le(6)})},uD=e=>e.charCodeAt(0)<<24|e.charCodeAt(1)<<16|e.charCodeAt(2)<<8|e.charCodeAt(3);function dD(e,t,n){let r=e.byteLength-t;if(r<8)return;let i=e.u32be(t),a;if(i===1){if(r<16)return;let n=e.u64be(t+8);if(n<BigInt(16)||n>BigInt(r))return;a=Number(n)}else a=i===0?r:i;if(!(r<a))return{offset:t,size:a,matches:e.u32be(t+4)===n}}function fD(e,t,n){let r=uD(t),i=n;for(;i<e.byteLength&&!(e.byteLength-i<8);){let n=dD(e,i,r);if(!n)break;if(n.matches)return{name:t,offset:n.offset,size:n.size};i+=Math.max(n.size,8)}}let pD=new Map(Object.keys({avif:`avif`,avis:`avif`,mif1:`heif`,msf1:`heif`,heic:`heic`,heix:`heic`,hevc:`heic`,hevx:`heic`}).map(e=>[uD(e),e])),mD=(e,t,n,r)=>{if(t.size<40)return;let i=e.u32be(t.offset+8),a=e.u32be(t.offset+12),o=e.u32be(t.offset+16),s=e.u32be(t.offset+20);if(a===0||s===0)return;let c=Math.round(i/a),l=Math.round(o/s);if(!(c<=0||l<=0)&&!(c>n||l>r))return{width:c,height:l}},hD=(e,t)=>{let n=e??0;return t===void 0?[1,8,3,6][n]:t===0?[2,5,4,7][n]:[4,7,2,5][n]},gD=(e,t)=>{if(t)for(let n of e){let e=t.get(n);if(e!==void 0)return e}},_D=(e,t,n,r)=>{if(!t||!n)return;let i=fD(e,`ipma`,r.offset+r.size);if(!i||i.offset+i.size>n.offset+n.size)return;let a=e.u8(i.offset+11),o=e.u32be(i.offset+12),s=i.offset+16,c=new Map;for(let t=0;t<o&&s<e.byteLength;t++){if(s+2>e.byteLength)return;let t=a&1?e.u32be(s):e.u16be(s);if(s+=a&1?4:2,s+1>e.byteLength)return;let n=e.u8(s);s+=1;let r=[];for(let t=0;t<n&&s<e.byteLength;t++)if(a&1){if(s+2>e.byteLength)return;r.push(e.u16be(s)&32767),s+=2}else r.push(e.u8(s)&127),s+=1;c.set(t,r)}return c},vD=e=>{let t=new Map;if(e)for(let n of e.values())for(let e of n)t.has(e)||t.set(e,n);return e=>t.get(e)},yD=(e,t)=>{e.length>0&&!e[e.length-1]&&(e[e.length-1]=t)},bD={validate(e){if(!e.is(4,`ftyp`))return!1;let t=fD(e,`ftyp`,0);return t?pD.has(e.u32be(t.offset+8)):!1},calculate(e){let t=fD(e,`meta`,0),n=t&&fD(e,`iprp`,t.offset+12),r=n&&fD(e,`ipco`,n.offset+8);if(!r)throw TypeError(`Invalid HEIF, no ipco box found`);let i=pD.get(e.u32be(8)),a=[],o=[],s=[],c=[],l=new Map,u=1,d=r.offset+8,f=r.offset+r.size,p,m,h,g,_=1;for(;d+8<=f;){let t=e.u32be(d);if(t<8||d+t>f)break;if(e.is(d+4,`ispe`)){if(t<20)throw TypeError(`Invalid HEIF`);let n=e.u32be(d+12),r=e.u32be(d+16);u=hD(p,m);let i={height:r,width:n};a.push(i),o.push(i),c.push(void 0),s.push(_),p=void 0,m=void 0}else if(e.is(d+4,`clap`)){let e={offset:d,size:t};l.set(_,e),yD(c,e)}else if(e.is(d+4,`irot`)){let t=e.u8(d+8)&3;p=t,h||=new Map,h.set(_,t)}else if(e.is(d+4,`imir`)){let t=e.u8(d+8)&1;m=t,g||=new Map,g.set(_,t)}_++,d+=t}let v=_D(e,t,n,r),y=vD(v),b=t&&fD(e,`pitm`,t.offset+12),x=b?e.u8(b.offset+8)===0?e.u16be(b.offset+12):e.u32be(b.offset+12):void 0,S=x===void 0?void 0:v?.get(x);for(let t=0;t<a.length;t++){let n=y(s[t]),r=n?gD(n,l):c[t],i=o[t];a[t]=r?mD(e,r,i.width,i.height)??i:i}if(S){let e=gD(S,h),t=gD(S,g);(e!==void 0||t!==void 0)&&(u=hD(e,t))}if(a.length===0)throw TypeError(`Invalid HEIF, no sizes found`);return{width:a[0].width,height:a[0].height,orientation:u,type:i,...a.length>1?{images:a}:{}}}},xD=new Map(Object.entries({ICON:32,"ICN#":32,"icm#":16,icm4:16,icm8:16,ic04:16,ic05:32,"ics#":16,ics4:16,ics8:16,is32:16,s8mk:16,icp4:16,icl4:32,icl8:32,il32:32,l8mk:32,icp5:32,ic11:32,"ich#":48,ich4:48,ich8:48,ih32:48,h8mk:48,icp6:64,ic12:32,it32:128,t8mk:128,ic07:128,ic08:256,ic13:256,ic09:512,ic14:512,ic10:1024}).map(([e,t])=>[uD(e),{size:t,type:e}])),SD={validate:e=>e.is(0,`icns`),calculate(e){let t=e.u32be(4),n=8,r=[];for(;n<t&&n<e.byteLength;){let t=n+4;if(t+4>e.byteLength)throw TypeError(`Invalid ICNS`);let i=e.u32be(t);if(i<8)throw TypeError(`Invalid ICNS`);let a=xD.get(e.u32be(n));if(a===void 0)throw TypeError(`Invalid ICNS, unsupported icon type`);r.push({width:a.size,height:a.size,type:a.type}),n+=i}if(r.length===0)throw TypeError(`Invalid ICNS, no sizes found`);return{width:r[0].width,height:r[0].height,...r.length>1?{images:r}:{}}}},CD={validate:e=>e.u32be(0)===4283432785,calculate:e=>({height:e.u32be(12),width:e.u32be(8)})},wD={validate(e){if(!e.is(4,`jP  `))return!1;let t=fD(e,`ftyp`,0);return t?e.is(t.offset+8,`jp2 `):!1},calculate(e){let t=fD(e,`jp2h`,0),n=t&&fD(e,`ihdr`,t.offset+8);if(n)return{height:e.u32be(n.offset+8),width:e.u32be(n.offset+12)};throw TypeError(`Unsupported JPEG 2000 format`)}},TD={ORIENTATION:274},ED={BYTE:1,ASCII:2,SHORT:3,LONG:4,RATIONAL:5},DD=(e,t=0,n=Object.values(TD))=>{let r=e.is(t,`II`);if(!r&&!e.is(t,`MM`)||t+8>e.byteLength)return;let i=e.getUint32(t+4,r);if(t+i+2>e.byteLength)return;let a=e.getUint16(t+i,r),o=t+i+2;if(o+a*12>e.byteLength)return;let s={};for(let t=0;t<a;t++){let i=o+t*12,a=e.getUint16(i,r);if(!n.includes(a))continue;let c=e.getUint16(i+2,r);c!==ED.SHORT&&c!==ED.LONG||e.getUint32(i+4,r)===1&&(s[a]=c===ED.SHORT?e.getUint16(i+8,r):e.getUint32(i+8,r))}return{byteOrder:r?`little-endian`:`big-endian`,tags:s}},OD=(e,t=0)=>DD(e,t)?.tags[TD.ORIENTATION],kD=new TextDecoder;var AD=class e extends DataView{static from(t){return new e(t.buffer,t.byteOffset,t.length)}bytes(){return new Uint8Array(this.buffer,this.byteOffset,this.byteLength)}utf8(e=0,t=this.byteLength){let n=Math.max(0,Math.min(e,this.byteLength)),r=Math.max(0,Math.min(t,this.byteLength)-n);return kD.decode(new DataView(this.buffer,this.byteOffset+n,r))}hex(e=0,t=this.byteLength){let n=``;for(let r=e;r<Math.min(t,this.byteLength);r++)n+=this.getUint8(r).toString(16).padStart(2,`0`);return n}is(e,t){if(e<0||e+t.length>this.byteLength)return!1;for(let n=0;n<t.length;n++)if(this.getUint8(e+n)!==t.charCodeAt(n))return!1;return!0}u8(e){return this.getUint8(e)}i16le(e){return this.getInt16(e,!0)}u16be(e){return this.getUint16(e,!1)}u16le(e){return this.getUint16(e,!0)}u24le(e){return this.getUint16(e,!0)+(this.getUint8(e+2)<<16)}i32le(e){return this.getInt32(e,!0)}u32be(e){return this.getUint32(e,!1)}u32le(e){return this.getUint32(e,!0)}u64be(e){return this.getBigUint64(e,!1)}u64le(e){return this.getBigUint64(e,!0)}};function jD(e,t,n){let r=new AD(e.buffer,e.byteOffset+t+2,n-2),i=r.u16be(6);if(i===19789||i===18761)return OD(r,6)}let MD={validate:e=>e.u16be(0)===65496,calculate(e){let t=e.byteLength>=10&&e.u8(2)===255?e.u8(3):void 0;if(t===192||t===193||t===194)return{height:e.u16be(7),width:e.u16be(9)};let n=4,r,i;for(;n<e.byteLength;){let t=e.u16be(n);if(n+t>e.byteLength)throw TypeError(`Invalid JPG, exceeded buffer limits`);if(n+t+9>e.byteLength)throw TypeError(`Invalid JPG, no size found`);if(e.u8(n+t)!==255){n+=1;continue}if(e.is(n+2,`Exif`)&&(r=jD(e,n,t)),i=e.u8(n+t+1),i===192||i===193||i===194){let i=e.u16be(n+t+5),a=e.u16be(n+t+7);return r?{height:i,orientation:r,width:a}:{height:i,width:a}}n+=t+2}throw TypeError(`Invalid JPG, no size found`)}};var ND=class{input;endianness;byteOffset=2;bitOffset=0;constructor(e,t){this.input=e,this.endianness=t}getBits(e=1){let t=0,n=0;for(;n<e;){if(this.byteOffset>=this.input.length)throw RangeError(`Reached end of input`);let r=this.input[this.byteOffset],i=8-this.bitOffset,a=Math.min(e-n,i);if(this.endianness===`little-endian`){let e=(1<<a)-1,i=r>>this.bitOffset&e;t|=i<<n}else{let e=(r&(1<<a)-1<<8-this.bitOffset-a)>>8-this.bitOffset-a;t=t<<a|e}n+=a,this.bitOffset+=a,this.bitOffset===8&&(this.byteOffset++,this.bitOffset=0)}return t}};function PD(e,t){if(t)return 8*(1+e.getBits(5));let n=[9,13,18,30][e.getBits(2)];return 1+e.getBits(n)}function FD(e,t,n,r){return t&&n===0?8*(1+e.getBits(5)):n===0?PD(e,!1):Math.floor(r*[1,1.2,4/3,1.5,16/9,5/4,2][n-1])}let ID={validate:e=>e.u8(0)===255&&e.u8(1)===10,calculate(e){let t=new ND(e.bytes(),`little-endian`),n=t.getBits(1)===1,r=PD(t,n);return{width:FD(t,n,t.getBits(3),r),height:r}}};function LD(e,t,n){return new Uint8Array(e.buffer.slice(e.byteOffset+t,e.byteOffset+n))}function RD(e){let t=fD(e,`jxlc`,0);return t?LD(e,t.offset+8,t.offset+t.size):zD(e)}function zD(e){let t,n=0,r=0;for(;r<e.byteLength;){let i=fD(e,`jxlp`,r);if(!i)break;if(i.size<12)throw TypeError(`Invalid JXL`);t??=new Uint8Array(16);let a=Math.min(i.size-12,t.length-n);if(t.set(new Uint8Array(e.buffer,e.byteOffset+i.offset+12,a),n),n+=a,n===16)break;r=i.offset+i.size}if(t)return t.subarray(0,n)}let BD={validate(e){if(!e.is(4,`JXL `))return!1;let t=fD(e,`ftyp`,0);return t?e.is(t.offset+8,`jxl `):!1},calculate(e){let t=RD(e);if(t)return ID.calculate(AD.from(t));throw TypeError(`Invalid JXL`)}},VD={WIDTH:48256,HEIGHT:48257},HD={validate:e=>e.u32be(0)===1229569025,calculate(e){let t=e.u32le(4),n=e.u16le(t),r=0,i=0;for(let a=0;a<n;a++){let n=t+2+a*12,o=e.u16le(n);o===VD.WIDTH?r=e.u32le(n+8):o===VD.HEIGHT&&(i=e.u32le(n+8))}return{width:r,height:i}}},UD={validate:e=>e.is(1,`KTX 11`)||e.is(1,`KTX 20`),calculate:e=>{let t=e.u8(5)===49?`ktx`:`ktx2`,n=t===`ktx`?36:20;return{height:e.u32le(n+4),width:e.u32le(n),type:t}}},WD=`IHDR`,GD=`CgBI`;function KD(e){let t=8;for(;t+8<e.byteLength;){let n=e.u32be(t);if(e.is(t+4,`eXIf`))return t+8;if(e.is(t+4,`IDAT`)||e.is(t+4,`IEND`))return;t+=12+n}}let qD={validate(e){if(e.is(1,`PNG\r

`)){if(!(e.is(12,GD)?e.is(28,WD):e.is(12,WD)))throw TypeError(`Invalid PNG`);return!0}return!1},calculate(e){if(e.is(12,GD))return{height:e.u32be(36),width:e.u32be(32)};let t=KD(e),n=t?OD(e,t):void 0;return{height:e.u32be(20),...n?{orientation:n}:{},width:e.u32be(16)}}},JD=new Map(Object.entries({P1:`pbm/ascii`,P2:`pgm/ascii`,P3:`ppm/ascii`,P4:`pbm`,P5:`pgm`,P6:`ppm`,P7:`pam`,PF:`pfm`}).map(([e,t])=>[e.charCodeAt(0)*256+e.charCodeAt(1),t])),YD=e=>e.byteLength<2?-1:e.u8(0)*256+e.u8(1),XD=e=>e===32||e===9||e===10||e===13,ZD=e=>e===10||e===13,QD={default:e=>{let t=[],n=``,r=!1;for(let i=2;i<e.byteLength&&t.length<2;i++){let a=e.u8(i);r?r=!ZD(a):a===35?r=!0:XD(a)?n&&=(t.push(n),``):n+=String.fromCharCode(a)}if(n&&t.length<2&&t.push(n),t.length<2)throw TypeError(`Invalid PNM`);return{width:Number.parseInt(t[0],10),height:Number.parseInt(t[1],10)}},pam:e=>{let t={},n=``,r=!1;for(let i=0;i<e.byteLength&&!(t.height&&t.width);i++){let a=e.u8(i);if(!ZD(a)){n.length<16?n+=String.fromCharCode(a):r=!0;continue}if(n&&!r){let[e,r]=n.split(` `);e&&r&&(t[e.toLowerCase()]=Number.parseInt(r,10))}n=``,r=!1}if(t.height&&t.width)return{height:t.height,width:t.width};throw TypeError(`Invalid PAM`)}},$D={validate:e=>JD.has(YD(e)),calculate(e){let t=JD.get(YD(e));return(t&&QD[t]||QD.default)(e)}},eO={validate:e=>e.is(0,`8BPS`),calculate:e=>({height:e.u32be(14),width:e.u32be(18)})},tO=/<svg\s([^>"']|"[^"]*"|'[^']*')*>/,nO={height:/\sheight=(['"])([^%]+?)\1/,root:tO,viewbox:/\sviewBox=(['"])(.+?)\1/i,width:/\swidth=(['"])([^%]+?)\1/},rO=2.54,iO={in:96,cm:96/rO,em:16,ex:8,m:96/rO*100,mm:96/rO/10,pc:96/72/12,pt:96/72,px:1},aO=RegExp(`^([0-9.]+(?:e\\d+)?)(${Object.keys(iO).join(`|`)})?$`);function oO(e){let t=aO.exec(e);if(!t)return;let n=Number(t[1])*(iO[t[2]]||1);return Number.isFinite(n)?Math.round(n):void 0}function sO(e){let t=e.trim().split(/[\s,]+/);return{height:oO(t[3]),width:oO(t[2])}}function cO(e){let t=e.match(nO.width),n=e.match(nO.height),r=e.match(nO.viewbox);return{height:n&&oO(n[2]),viewbox:r&&sO(r[2]),width:t&&oO(t[2])}}function lO(e){return{height:e.height,width:e.width}}function uO(e,t){let n=t.width/t.height;return e.width?{height:Math.floor(e.width/n),width:e.width}:e.height?{height:e.height,width:Math.floor(e.height*n)}:{height:t.height,width:t.width}}let dO={validate:e=>tO.test(e.utf8(0,1e3)),calculate(e){let t=e.utf8().match(nO.root);if(t){let e=cO(t[0]);if(e.width&&e.height)return lO(e);if(e.viewbox)return uO(e,e.viewbox)}throw TypeError(`Invalid SVG`)}},fO=new Set([1,2,3,9,10,11]),pO=new Set([1,9]),mO=new Set([8,15,16,24,32]),hO=e=>e<=1,gO=e=>fO.has(e),_O=e=>pO.has(e),vO=(e,t)=>t===(e===1),yO=e=>e.u16le(3)!==0||e.u16le(5)!==0||e.u8(7)!==0,bO=e=>mO.has(e),xO={validate(e){let t=e.u8(1);if(!hO(t))return!1;let n=e.u8(2);if(!gO(n))return!1;let r=_O(n);return!vO(t,r)||!r&&yO(e)?!1:bO(e.u8(16))},calculate(e){return{height:e.u16le(14),width:e.u16le(12)}}},SO={TAG:{WIDTH:256,HEIGHT:257,COMPRESSION:259,ORIENTATION:274},TYPE:{SHORT:3,LONG:4,LONG8:16},ENTRY_SIZE:{STANDARD:12,BIG:20},COUNT_SIZE:{STANDARD:2,BIG:8}};function CO(e,t,n,r){switch(t){case SO.TYPE.SHORT:return e.getUint16(n,r);case SO.TYPE.LONG:return e.getUint32(n,r);case SO.TYPE.LONG8:{let t=Number(e.getBigUint64(n,r));if(t>2**53-1)throw TypeError(`Invalid Tiff. Value too large`);return t}default:return 0}}function wO(e,t,{isBigEndian:n,isBigTiff:r}){let i={},a=r?SO.ENTRY_SIZE.BIG:SO.ENTRY_SIZE.STANDARD,o=r?12:8,s=!n;for(let n=t;n+a<e.byteLength;n+=a){let t=e.getUint16(n,s),a=e.getUint16(n+2,s),c=r?Number(e.getBigUint64(n+4,s)):e.getUint32(n+4,s);if(t===0)break;c===1&&(a===SO.TYPE.SHORT||a===SO.TYPE.LONG||r&&a===SO.TYPE.LONG8)&&(i[t]=CO(e,a,n+o,s))}return i}function TO(e){let t=e.is(0,`MM`);return{isBigEndian:t,isBigTiff:e.getUint16(2,!t)===43}}function EO(e,t){let n=!t,r=e.getUint16(4,n),i=e.getUint16(6,n);if(r!==8||i!==0)throw TypeError(`Invalid BigTIFF header`)}let DO=new Set([1229531648,1296891946,1229531904,1296891947]),OO={validate:e=>DO.has(e.u32be(0)),calculate(e){let t=TO(e);t.isBigTiff&&EO(e,t.isBigEndian);let n=t.isBigTiff?SO.COUNT_SIZE.BIG:SO.COUNT_SIZE.STANDARD,r=!t.isBigEndian,i=wO(e,(t.isBigTiff?Number(e.getBigUint64(8,r)):e.getUint32(4,r))+n,t),a={height:i[SO.TAG.HEIGHT],width:i[SO.TAG.WIDTH],type:t.isBigTiff?`bigtiff`:`tiff`};if(i[SO.TAG.COMPRESSION]&&(a.compression=i[SO.TAG.COMPRESSION]),i[SO.TAG.ORIENTATION]&&(a.orientation=i[SO.TAG.ORIENTATION]),!a.width||!a.height)throw TypeError(`Invalid Tiff. Missing tags`);return a}};function kO(e){return{height:1+e.u24le(27),width:1+e.u24le(24)}}function AO(e){return{height:1+((e.u8(24)&15)<<10|e.u8(23)<<2|(e.u8(22)&192)>>6),width:1+((e.u8(22)&63)<<8|e.u8(21))}}function jO(e){return{height:e.i16le(28)&16383,width:e.i16le(26)&16383}}let MO=new Map([[`bmp`,rD],[`cur`,sD],[`dds`,cD],[`gif`,lD],[`heif`,bD],[`icns`,SD],[`ico`,oD],[`j2c`,CD],[`jp2`,wD],[`jpg`,MD],[`jxl`,BD],[`jxl-stream`,ID],[`jxr`,HD],[`ktx`,UD],[`png`,qD],[`pnm`,$D],[`psd`,eO],[`svg`,dO],[`tga`,xO],[`tiff`,OO],[`webp`,{validate(e){return e.is(0,`RIFF`)&&e.is(8,`WEBP`)&&e.is(12,`VP8`)},calculate(e){if(e.is(12,`VP8X`)){let t=e.u8(20),n=(t&192)==0,r=(t&1)==0;if(n&&r)return kO(e);throw TypeError(`Invalid WebP`)}if(e.is(12,`VP8 `)&&e.u8(20)!==47)return jO(e);let t=e.u8(23)!==157||e.u8(24)!==1||e.u8(25)!==42;if(e.is(12,`VP8L`)&&t)return AO(e);throw TypeError(`Invalid WebP`)}}]]),NO=Array.from(MO.keys()),PO=new Map([[0,[`cur`,`heif`,`ico`,`jp2`,`jxl`,`tga`]],[56,[`psd`]],[60,[`svg`]],[66,[`bmp`]],[68,[`dds`]],[71,[`gif`]],[73,[`tiff`,`jxr`]],[77,[`tiff`]],[80,[`pnm`]],[82,[`webp`]],[105,[`icns`]],[137,[`png`]],[171,[`ktx`]],[255,[`j2c`,`jpg`,`jxl-stream`]]]);function FO(e){let t=e.byteLength>0?e.u8(0):-1,n=PO.get(t),r=t=>{try{return!!MO.get(t)?.validate(e)}catch(e){if(e instanceof RangeError)return!1;throw e}};return n?.find(r)||NO.find(r)}let IO={disabledTypes:[]};function LO(e){let t=AD.from(e),n=FO(t);if(n!==void 0){if(IO.disabledTypes.indexOf(n)>-1)throw TypeError(`disabled file type: ${n}`);let e;try{e=MO.get(n)?.calculate(t)}catch(e){throw e instanceof RangeError?TypeError(`Invalid ${n}, input is truncated`):e}if(e!==void 0){if(e.type=e.type??n,e.images&&e.images.length>1){let t=e.images.reduce((e,t)=>t.width*t.height>e.width*e.height?t:e,e.images[0]);e.width=t.width,e.height=t.height}return e}}throw TypeError(`unsupported file type: ${n}`)}let RO={png:`image/png`,jpg:`image/jpeg`,gif:`image/gif`,webp:`image/webp`,avif:`image/avif`};function zO(e){let t;try{t=LO(e)}catch{return null}let n=t.type===void 0?void 0:RO[t.type];return!n||!(t.width>0&&t.height>0)?null:{type:n,width:t.width,height:t.height,orientation:t.orientation}}function BO(e){return e.type===`IMAGE`||e.type===`VIDEO`?e.imageHash:void 0}function VO(e){return[...e].flatMap(e=>BO(e)??[])}function HO(e,t){return cu(e.pluginData,t)}function UO(e,t,n,r=[],i=[]){let a=new Set([...VO(t),...i]),o=new Map(HO(e,n).map(e=>[e.image,e]));for(let e of r)o.set(e.image,e);return fu(e.pluginData,n,[...o.values()].filter(e=>a.has(e.image)))}function WO(e){return{key:e.key,rename(t,n){let r=e.decode(t),i=r?n(r.image):null;return r&&i&&i!==r.image?e.encode({...r,image:i}):null}}}WO(J.shader),WO(J.mesh);function GO(e){return HO(e,J.shader)}function KO(e){return e.flatMap(e=>e.type===`SHADER`&&e.shader?[e.shader.image]:[])}function qO(e,t,n=[],r=[]){return UO(e,t,J.shader,n,KO(r))}let JO={fill:`fills`,stroke:`strokes`},YO=[`fill`,`stroke`];function XO(e,t){return e.pluginData.filter(e=>ou(e,t))}let ZO=e=>({layer:t})=>XO(t,e),QO=({copy:e,layer:t,kept:n})=>{let r=J.okhcl;return YO.flatMap(i=>XO(n(JO[i])?e:t,r).filter(e=>r.decode(e.value)?.kind===i))},$O=({copy:e,layer:t,kept:n})=>{let r=J.iconTint,i=YO.flatMap(i=>{let a=su((n(JO[i])?e:t).pluginData,r)?.find(e=>nD(e)===i);return a===void 0?[]:[a]});return i.length>0?[lu(r,i)]:[]};function ek(e,t){return({copy:n,layer:r,synced:i,kept:a})=>{let o=[{list:`fills`,images:VO(i.fills)},{list:`strokes`,images:VO(i.strokes)},...t?[{list:`effects`,images:KO(i.effects)}]:[]],s=new Map;for(let{list:t,images:i}of o){let o=XO(a(t)?n:r,e);for(let t of i){let n=o.find(n=>e.decode(n.value)?.image===t);n&&!s.has(t)&&s.set(t,n)}}return[...s.values()]}}let tk=new Map([[J.okhcl.key,QO],[J.iconTint.key,$O],[J.shader.key,ek(J.shader,!0)],[J.mesh.key,ek(J.mesh,!1)],[J.lottie.key,({copy:e,layer:t})=>{let n=J.lottie,r=XO(e,n);return r.some(e=>n.decode(e.value)?.detached)?r:XO(t,n)}]]),nk=new Set([J.listingPart.key]);function rk(e){let t;for(let n of Ed){if(e.swapped&&!nk.has(n.key))continue;let r=(tk.get(n.key)??ZO(n))(e);P(XO(e.copy,n),r)||(t=[...uu(t??e.copy.pluginData,[n]),...r])}return t}function ik(e,t){return Math.abs(e-t)<=1e-6*Math.max(1,Math.abs(e),Math.abs(t))}function ak(e){return Pn(e)?.list??(zn(e)?`effects`:void 0)}let ok=[`fill`,`stroke`,`effect`,`grid`].map(e=>[...iw[e],Ai[e]]);function sk(e){let t=new Set(e);for(let n of e){let e=bs(n);e!==null&&t.add(ak(e)??e)}for(let e of ok)if(e.some(e=>t.has(e)))for(let n of e)t.add(n);return t}function ck(e,t,n,r){let i=t.boundVariables,a=e.some(xs)?Object.keys({...n.boundVariables,...r.boundVariables,...i}):Object.keys(i).filter(e=>i[e]!==n.boundVariables[e]);return sk(new Set([...e.flatMap(e=>[...e]),...a.map(ys)]))}function lk(e,t){let n=CE([t]),r=e=>n(ys(e)),i=t=>t in e.boundVariables?r(t):n(t);return{value:i,binding:e=>r(e)||i(e)}}function uk(e,t,n){return n in e.boundVariables||ik(t[n]/t.componentScale,e[n]/e.componentScale)}let dk=[dC.independent,uC.independent];function fk(e,t,n){return Object.fromEntries([...Object.entries(e).filter(([e])=>!n(e)),...Object.entries(t).filter(([e])=>n(e))])}function pk(e,t,n,r){if(t.type!==`INSTANCE`||n.type!==`INSTANCE`)return t;let i=Xx(e,t),a=Xx(e,{componentId:r});if(!i||!a||i.id===a.id)return t;let o=ck(OC(e,n),t,i,a),s=lk(t,o),c=pT(a,t.componentScale,{...n,..._n(t,dk.filter(s.value))}),l=e=>!s.value(e)&&(!XC(e)||uk(a,n,e)),u=e=>t.variableModes[e]!==i.variableModes[e];return{...t,..._n(c,Cx),..._n(c,Sx.filter(l)),name:o.has(`name`)?t.name:n.name,boundVariables:fk(c.boundVariables,t.boundVariables,s.binding),variableBindingScales:fk(c.variableBindingScales,t.variableBindingScales,s.binding),variableModes:fk(c.variableModes,t.variableModes,u)}}let mk=[`strokes`,`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`strokeMiterLimit`,`dashPattern`],hk=(e,t)=>Math.abs(e-t)<=.001;function gk(e,t){if(!e||!t)return e===t;if(e.vertices.length!==t.vertices.length||e.segments.length!==t.segments.length)return!1;let n=e.vertices.every((e,n)=>{let{x:r,y:i,...a}=e,{x:o,y:s,...c}=t.vertices[n];return hk(r,o)&&hk(i,s)&&P(a,c)}),r=e.segments.every((e,n)=>{let r=t.segments[n];return e.start===r.start&&e.end===r.end&&hk(e.tangentStart.x,r.tangentStart.x)&&hk(e.tangentStart.y,r.tangentStart.y)&&hk(e.tangentEnd.x,r.tangentEnd.x)&&hk(e.tangentEnd.y,r.tangentEnd.y)});return n&&r&&P(e.regions,t.regions)}function _k(e,t,n){if(n.type!==`VECTOR`)return;let r=e.width??t.width,i=e.height??t.height,a=n.width>0?r/n.width:1,o=n.height>0?i/n.height:1,s=a!==1||o!==1,c=n.vectorNetwork?(e=>s?Eb([a,0,0,0,o,0,0,0,1],e):Wc(e))(n.vectorNetwork):null;if(gk(t.vectorNetwork,c))return;let l=e=>s?Jc(e,a,o):Gc(e),u=mk.every(r=>P(e[r]??t[r],n[r]));e.vectorNetwork=c,e.fillGeometry=l(n.fillGeometry),e.strokeGeometry=u?l(n.strokeGeometry):[]}function vk(e,t,n,r){let i=DE(Rs(t.owner.instanceOverrides,ZT(n)));if(!$T(t,n))return i;let a=Vx(e,r);return a.size===0?i:e=>i(e)||Zx(a,e)}let yk=new Map;function bk(e,t){let{layers:n}=e.owner.instanceOverrides,r=ZT(t);return n.size===0||r.length===0?yk:Rs(e.owner.instanceOverrides,r)}function xk(e,t,{compParent:n,instParent:r,compChild:i,instChild:a},o){let s=cT(e,a,i),c=bk(t,a),l=e=>{let t=c.get(ys(e));return typeof t==`string`&&t!==a.boundVariables[e]},u=s.size===0&&o===SE?SE:e=>s.has(e)||EE(a,e,o)&&!l(e),d=i.componentScale*r.componentScale/n.componentScale,f=QT(e,t.owner,ZT(a),i),p=$T(t,a)?pk(e,i,a,f):i,m=pT(p,d,a),h={};a.componentScale!==d&&(h.componentScale=d);let g=Yw(i);P(a.componentPropertyReferences,g)||(h.componentPropertyReferences=structuredClone(g)),a.type===`INSTANCE`&&i.type!==`INSTANCE`?(h.type=i.type,h.componentId=null):a.type===`INSTANCE`&&f!==a.componentId&&(h.componentId=f),TE(a,m,h,o);let _=Nx(c,m,d,h.boundVariables&&h.variableBindingScales?{boundVariables:h.boundVariables,variableBindingScales:h.variableBindingScales}:a);_&&Object.assign(h,_);let v=jx(c,d,h.boundVariables??a.boundVariables,e=>s.has(e));v.interactions=gC(e,i,f,c);let y=IT(e,h,a,m,{compParent:n,instParent:r,factor:d/i.componentScale,skip:u,sizesFromShownComponent:sl.filter(e=>p[e]!==i[e]),recorded:v}),b=rk({copy:a,layer:i,synced:{fills:h.fills??a.fills,strokes:h.strokes??a.strokes,effects:h.effects??a.effects},kept:u,swapped:p!==i});b&&(h.pluginData=b),Object.assign(h,lT(e,a,i));let x=()=>RT(e,a,h,u),S=a.type===`TEXT`?x():void 0;return fT(h,a),dT(e,h,a,m,y),_k(h,a,m),zT(e,a,S??x(),u,m),y.placed!==m}function Sk(e,t,n){let r=new Map(n.map((e,t)=>[e,t])),i=new Map(t.childIds.map((e,t)=>[e,r.get(e)??n.length+t]));t.childIds.toSorted((e,t)=>(i.get(e)??0)-(i.get(t)??0)).forEach((n,r)=>{t.childIds[r]!==n&&e.insertChildAt(n,t.id,r)})}function Ck(e,t,n,r,i){let a=ms(e,t.scope,i),o=e.getNode(a);if(o?.parentId===r.id)return{copy:o,created:!1};let s=o&&PC(e,t.owner,a);if(s){if(s.id===r.id||e.isDescendant(r.id,s.id))return;if(!tS(e,s))return e.insertChildAt(a,r.id,r.childIds.length),{copy:s,created:!1};NC(e,t.owner,[s])}let c=_E(e,t,a,r.id);return c?{copy:c,created:!1}:{copy:tE(e,t,i,n,r),created:!0}}function wk(e,t){return ss(t)?.owner===e.owner.id}function Tk(e,t,n,r){if(aE(e,n,r))return!1;let i=[],a=new Set,o=!1;for(let s of e.getChildren(n.id)){let c=Ck(e,t,n,r,s);if(!c)continue;let{copy:l,created:u}=c;i.push(l.id),a.add(l.id),t.matched.add(l.id),xk(e,t,{compParent:n,instParent:r,compChild:s,instChild:l},vk(e,t,l,s))&&(o=!0);let d=!$T(t,l)&&!eS(e,l,$x(s))&&(s.childIds.length>0||l.childIds.length>0);if(d)Tk(e,t,s,l)&&(o=!0);else if(u){let n=iE(e,t,l,s);n&&oE(e,n.context,n.source,l)}u&&(d?(sT(e,l),$S(e,l)):(oT(e,l),QS(e,l.id)))}for(let e of r.childIds)!a.has(e)&&wk(t,e)&&t.leftovers.add(e);return Sk(e,r,i),o&&MT(e,r.id),o}function Ek(e,t,n,r,i){let a=sE(t);Tk(e,a,n,r),vE(e,a,i)}function Dk(e,t){if(t.parentId)return e.closest(t.parentId,t=>t.type===`INSTANCE`&&eE(e,t))}function Ok(e,t,n){let r=ss(n.id)?.path,{prefix:i}=ps(t);if(!(!r||r.length<=i.length))return qx(e,r.slice(i.length))}function kk(e,t,n){let r=Dk(e,t),i=r&&XT(e,r),a=r&&Ok(e,r,t),o=t.parentId?e.getNode(t.parentId):void 0,s=a?.parentId?e.getNode(a.parentId):void 0;if(!i||!a||!o||!s)return;let c=sE(i);xk(e,c,{compParent:s,instParent:o,compChild:a,instChild:t},vk(e,c,t,a)),!$T(c,t)&&!eS(e,t,$x(a))&&Tk(e,c,a,t),vE(e,c,n)}let Ak=[`textPathData`,`textPathBox`,`exportSettings`];function jk(e,t){return e.previousSources.get(t)??Kx(e.graph,t)}function Mk(e,t){return Rs(e.context.owner.instanceOverrides,ZT(t))}function Nk(e,t){let n=e.namesakeOrdinals.get(t.id);if(n!==void 0)return n;let r=t.parentId?e.graph.getNode(t.parentId):void 0,i=new Map;for(let t of r?.childIds??[]){let n=e.graph.getNode(t);if(n){let r=i.get(n.name)??0;i.set(n.name,r+1),e.namesakeOrdinals.set(t,r)}}return e.namesakeOrdinals.get(t.id)??0}function Pk(e,t,n,r){let i=e.linked.get(n.name)??[];return e.linked.set(n.name,i),i[r]===void 0?(i[r]=t,!0):!1}function Fk(e,t){let n=e.unlinked.get(t.name);n?n.push(t):e.unlinked.set(t.name,[t])}function Ik(e,t,n){let r={linked:new Map,unlinked:new Map};for(let i of t.childIds){let t=e.graph.getNode(i);if(!t||e.parked.has(i))continue;let a=jk(e,t);a?Pk(r,t,a,Nk(e,a))||n.push(t):Fk(r,t)}return r}function Lk(e,t,n){let r=e.linked.get(t),i=r?.[n];return r&&i?(r[n]=void 0,i):e.unlinked.get(t)?.shift()}function Rk(e){let t=[];for(let n of e.linked.values())for(let e of n)e&&t.push(e);for(let n of e.unlinked.values())Kf(t,n);return t}function zk(e){e.changed||=(e.graph.willChangeNode(e.context.owner),!0)}function Bk(e,t){let{owner:n}=e.context,r=e.graph.flattenTree(t.id).map(({node:e})=>e);for(let i of Hx(n,[t,...r]))zk(e),n.instanceOverrides.layers.delete(i)}function Vk(e,t){Bk(e,t),e.graph.deleteNode(t.id)}function Hk(e,t,n){let{owner:r,scope:i}=e.context,a=ms(e.graph,i,n),o=ss(t.id),s=ss(a);if(a===t.id||!o||!s||o.owner!==r.id)return;let c=new Map,l=n=>{let i=ss(n.id);if(i?.owner===r.id&&ds(i.path,o.path)){c.set(n.id,os(r.id,[...s.path,...i.path.slice(o.path.length)]));let a=n===t?void 0:jk(e,n);a&&e.previousSources.set(n,a)}for(let t of e.graph.getChildren(n.id))l(t)};l(t);let{layers:u}=r.instanceOverrides;for(let[t,n]of Array.from(u)){let r=us(t);ds(r,o.path)&&(zk(e),u.delete(t),u.set(ls([...s.path,...r.slice(o.path.length)]),n))}e.graph.renameNodes(c)}function Uk(e){return{graph:e.graph,instance:e.instance,owner:e.context.owner,willChange:()=>zk(e)}}function Wk(e,t){let n=Uk(e);for(let e of t)YE(n,e);for(let n of t)Vk(e,n)}function Gk(e,t){return t.type===`INSTANCE`&&Ux(e.context.owner,ZT(t))}function Kk(e,t,n){let r=Mk(e,t);if(r.size===0)return SE;let i=new Set(r.keys()),a=CE([i]);return e=>a(e)||Zx(i,e)||n!==void 0&&qk(t,n,e,i)}function qk(e,t,n,r){let i=bs(n);if(i!==null)return(r.has(n)||xs(r))&&!P(e.boundVariables[i],t.boundVariables[i]);if(n===`boundVariables`||!r.has(n))return!1;let a=n;return!P(e[a],t[a])}function Jk(e,t,n){let r={};for(let e of Ak)t[e]!==n[e]&&!P(t[e],n[e])&&Object.assign(r,{[e]:structuredClone(n[e])});Object.keys(r).length>0&&e.updateNode(t.id,r)}function Yk(e,t){let n=new Set;for(let r of Mk(e,t).keys()){let e=Ms(r);e!==void 0&&n.add(e)}return n}function Xk(e,t,n){if(P(t.componentPropertyAssignments,n.componentPropertyAssignments))return!1;let r=Yk(e,t),i={...n.componentPropertyAssignments};for(let[e,n]of Object.entries(t.componentPropertyAssignments))r.has(e)&&(i[e]=n);return P(i,t.componentPropertyAssignments)?!1:(e.graph.updateNode(t.id,{componentPropertyAssignments:i}),!0)}function Zk(e,t,n,r){let i=tE(e.graph,e.context,r,t,n),a=iE(e.graph,e.context,i,r);return a&&a.source.childIds.length>0&&oE(e.graph,a.context,a.source,i),QS(e.graph,i.id),i}function Qk(e,t,n){let r=[],i=new Map,a=Ik(e,n,r),o=new Map,s=t.childIds.map((t,n)=>{let r=e.graph.getNode(t);if(!r)return;let s=o.get(r.name)??0;o.set(r.name,s+1);let c=Lk(a,r.name,s);if(!c||c.type===r.type)return c;i.set(n,c)});return Kf(r,Rk(a)),{matched:s,stale:r,retyped:i}}function $k(e,t,n,r){if(t.type!==n.type||e.parked.has(t.id))return!1;let i=jk(e,t);if(!i)return t.name===n.name;let a=i.parentId?e.graph.getNode(i.parentId):void 0;return i.name===n.name&&a?.childIds[r]===i.id}function eA(e,t,n){let r=t.childIds,i=n.childIds;if(r.length!==i.length)return!1;for(let t=0;t<r.length;t++){let n=e.graph.getNode(r[t]),a=e.graph.getNode(i[t]);if(!n||!a||!$k(e,a,n,t))return!1}return!0}function tA(e,t,n){t.childIds.forEach((r,i)=>{let a=e.graph.getNode(r),o=e.graph.getNode(n.childIds[i]);a&&o&&rA(e,{compParent:t,instParent:n,compChild:a,instChild:o})})}function nA(e,t,n){if(eA(e,t,n)){tA(e,t,n);return}let{graph:r}=e,{matched:i,stale:a,retyped:o}=Qk(e,t,n);Wk(e,[...a,...o.values()]),t.childIds.forEach((a,o)=>{let s=r.getNode(a);if(!s||!i[o]&&e.parked.has(ms(r,e.context.scope,s)))return;let c=i[o]??Zk(e,t,n,s);n.childIds[o]!==c.id&&r.insertChildAt(c.id,n.id,o),c===i[o]?rA(e,{compParent:t,instParent:n,compChild:s,instChild:c}):(oT(r,c),tD(Uk(e),c),eC(r,c.id))})}function rA(e,t){let{compChild:n,instChild:r}=t,i=jk(e,r);Hk(e,r,n),e.previousSources.delete(r);let a=Gk(e,r),o=Kk(e,r,i);if(xk(e.graph,e.context,t,o),i!==n&&Jk(e.graph,r,n),a||eS(e.graph,r,$x(n)))return;let s=r.type===`INSTANCE`&&Xk(e,r,n);nA(e,n,r),s&&BE(e.graph,r.id)}function iA(e,t,n,r){let i=XT(e,t);if(!i)return;let a={graph:e,instance:t,context:i,changed:!1,parked:r,namesakeOrdinals:new Map,previousSources:new Map};nA(a,n,t),a.changed&&e.updateNode(i.owner.id,{instanceOverrides:i.owner.instanceOverrides})}function aA(e,t){let n=Xo(t.interactions,{target:n=>{let r=ms(e,ps(t),{id:n});return e.getNode(r)?r:n}}),r=MC(e,t);return e.updateNode(t.id,{type:`FRAME`,componentId:null,interactions:Xo(n,{target:e=>r.get(e)??e}),instanceOverrides:Ss()}),r}function oA(e,t){let n=e.nodes.get(t);if(n?.type!==`INSTANCE`)return;let r=ss(n.id);if(!r)return aA(e,n),n;let i=e.nodes.get(r.owner);if(i?.type===`INSTANCE`)return oA(e,aA(e,i).get(t)??t)}function sA(e,t,n,r,i){let a=XT(e,t);if(!a)return;let o=il(pT(n,r.componentScale),n.id),s=i.filter(t=>!zx(e,r,t));e.updateNode(r.id,_n(o,s)),oE(e,a,n,r)}function cA(e,t){let n=new Map,r=new Set,i=[],a=(t,o)=>{let s=ss(t.id),c=o,l=o?.prefix??[],u=s&&o&&s.owner===o.from&&ds(s.path,l);if(s&&o&&u)i.push({id:t.id,path:s.path.slice(l.length),scope:o});else{let i=e.nextNodeId(r);n.set(t.id,i),t.type===`INSTANCE`&&(c={from:s?.owner??t.id,owner:i,prefix:s?.path??[]})}for(let n of e.getChildren(t.id))a(n,c)};a(t,null);let o=e=>n.get(e)??e;for(let{id:e,path:t,scope:r}of i)n.set(e,os(r.owner,t.map(o)));return n}function lA(e,t,n){let r=ss(t.id),i=n.get(t.id);if(t.type!==`INSTANCE`||!r||!i||cs(i))return;let a=e.getNode(r.owner);return a?jC(e,{node:t,prefix:r.path},a.instanceOverrides):void 0}function uA(e,t,n){let r=e.getNode(t),i=r&&Ix(e,r);if(!i||!Bs(i.owner.instanceOverrides,i.path,n))return;let a=Cs(i.owner.instanceOverrides);Hs(a,i.path,n),e.updateNode(i.owner.id,{instanceOverrides:a})}function dA(e){let t={};for(let n of wx)PT(t,e,n);return t}function fA(e,t,n,r={}){let i=e.nodes.get(t);if(i?.type!==`COMPONENT`||!xE(e,t,n))return null;let a={...dA(i),name:i.name},o=e.createNode(`INSTANCE`,n,{...a,...r,componentId:t}),s=XT(e,o);return s&&oE(e,s,i,o),pA(e,i,o),QS(e,o.id),o}function pA(e,t,n){if(n.childIds.length===0)return;let r=pT(t,n.componentScale);if(r.width===n.width&&r.height===n.height)return;let i=mb(e,n.id,pb);if(i){for(let t=0;t<=i.size;t++){let t=Tb(e,n.id,r,n,i),a=[...t].some(([t,n])=>mA(e,t,n));for(let[n,r]of t)um(e,n,r);if(!a)break}eh(e,i)}}function mA(e,t,n){let r=e.nodes.get(t);if(!r||r.layoutMode===`NONE`)return!1;let{width:i=r.width,height:a=r.height}=n;return i!==r.width||a!==r.height}function hA(e,t,n,r=`deep`){let i=e.nodes.get(t),a=e.nodes.get(n);if(!i||!a||i.type!==`INSTANCE`)return;let o=XT(e,i);o&&oE(e,o,a,i,r)}function gA(e,t,n){let r=Ix(e,t);if(!r||r.path.length===0)return;let i=Cs(r.owner.instanceOverrides);Vs(i,r.path,`componentId`,n),e.updateNode(r.owner.id,{instanceOverrides:i})}function _A(e,t){let n=Ix(e,t);if(!n||n.path.length===0)return;let{owner:r}=n,i;for(let n of[t,...e.flattenTree(t.id).map(e=>e.node)]){let t=ss(n.id);if(t?.owner===r.id)for(let[a,o]of Yx(e,n)){let e=i??r.instanceOverrides;!FC(a)||Bs(e,t.path,a)||(i??=Cs(r.instanceOverrides),Vs(i,t.path,a,o))}}i&&e.updateNode(r.id,{instanceOverrides:i})}function vA(e,t,n){let r=Xx(e,t),i=r?.parentId?e.nodes.get(r.parentId):void 0;if(i?.type===`COMPONENT_SET`&&n.parentId===i.id)return r;let a=[Kx(e,t),t.componentId?e.nodes.get(t.componentId):void 0];return a.find(e=>e?.name===t.name)??a[1]}function yA(e,t,n,{keepName:r=!1}={}){let i=e.nodes.get(t),a=e.nodes.get(n);if(!i||a?.type!==`COMPONENT`||i.type!==`INSTANCE`||i.parentId&&!xE(e,n,i.parentId))return;let o=vA(e,i,a);_A(e,i),gA(e,i,n);let s=SA(e,i,a,pT(a,i.componentScale,i)),c={componentId:n,...s.updates};!r&&(!o||i.name===o.name)&&(c.name=a.name),iC(e,i,c),BT(i,c,s.kept);let l=oS(e,i);e.updateNode(t,c),iA(e,i,a,xA(l)),cS(e,i,l)}let bA=new Set;function xA(e){return e.slots.length===0?bA:new Set(e.slots.flatMap(e=>e.content))}function SA(e,t,n,r){let i=CE([Vx(e,t),...OC(e,t)]),a={};TE(t,r,a,i);let o=e=>EE(t,e,i);for(let e of wx)e!==`boundVariables`&&!o(e)&&PT(a,r,e);return a.interactions=vC(e,t,n),kE(e,a,t),{updates:a,kept:o}}let CA=new WeakMap;function wA(e,t){OA(e,t,AA(e,t))}function TA(e,t){gE(e,()=>{for(let n of t)wA(e,n)})}function EA(e,t){let n=e.nodes.get(t),r=n?.type===`INSTANCE`?n.componentId:null;!n||!r||OA(e,r,[n,...Jx(e,n).filter(e=>e.type===`INSTANCE`&&e.componentId===r)])}function DA(e,t,n,r){let i=pT(t,n.componentScale,n),{updates:a,kept:o}=SA(e,n,t,i);dT(e,a,n,i),zT(e,n,RT(e,n,a,o),o);let s=XT(e,n);s&&Ek(e,s,t,n,r)}function OA(e,t,n){let r=e.nodes.get(t);if(r?.type!==`COMPONENT`)return;let i=CA.get(e);if(i||(i=new Set,CA.set(e,i)),!i.has(t)){i.add(t);try{qT(e,()=>{gE(e,t=>{let i=[];for(let a of n)eE(e,a)?DA(e,r,a,t):i.push(a);let a=e=>ss(e.id)?.path.length??0;for(let n of i.toSorted((e,t)=>a(e)-a(t)))e.getNode(n.id)===n&&kk(e,n,t)})})}finally{i.delete(t)}}}function kA(e,t){let n=e.nodes.get(t);if(n?.componentId)return e.nodes.get(n.componentId)}function AA(e,t){let n=e.instanceIndex.get(t);if(!n)return[];let r=[];for(let t of n){let n=e.nodes.get(t);n&&r.push(n)}return r}function jA(e,t){return Xo(t.interactions,{target:n=>wc(e,t,n)})}let MA=[`KEYBOARD`,`XBOX_ONE`,`PS4`,`SWITCH_PRO`,`UNKNOWN_CONTROLLER`],NA=[`ON_CLICK`,`ON_HOVER`,`ON_PRESS`,`ON_DRAG`,`ON_MEDIA_END`],PA=[`MOUSE_ENTER`,`MOUSE_LEAVE`,`MOUSE_DOWN`,`MOUSE_UP`];function FA(e){return e===`HORIZONTAL`||e===`VERTICAL`}function IA(e,t){return t.layoutMode!==void 0&&!FA(t.layoutMode)&&!(`shrinksPastPadding`in t)&&e.shrinksPastPadding?{shrinksPastPadding:!1}:{}}let LA=new Set([...ol,...sl,`vectorNetwork`,`fillGeometry`,`strokeGeometry`]),RA=new Set([`x`,`y`]);var zA=class{layers=new Map;changedInputs=0;get changedInputCount(){return this.changedInputs}record(e,t,n){let r=this.layers.get(e.id);r||(r={before:{},changed:new Set,edited:new Set},this.layers.set(e.id,r));for(let i of Object.keys(t))Object.hasOwn(r.before,i)||Object.assign(r.before,{[i]:e[i]}),Object.is(e[i],t[i])||r.changed.add(i),n&&LA.has(i)&&r.edited.add(i);this.countChangedInputs(e,t)}countChangedInputs(e,t){for(let n of Object.keys(t))!RA.has(n)&&!Object.is(e[n],t[n])&&this.changedInputs++}*updates(e){for(let[t,{before:n,changed:r,edited:i}]of this.layers){let a=e(t);if(!a)continue;let o={};for(let e of Object.keys(n))r.has(e)&&Object.is(a[e],n[e])||Object.assign(o,{[e]:a[e]});let s=Object.keys(o);s.length>0&&(yield[a,o,s.filter(e=>i.has(e))])}}};let BA=new Set([...ol,...sl,`parentId`,`childIds`,`layoutMode`,`layoutDirection`,`layoutWrap`,`primaryAxisSizing`,`counterAxisSizing`,`itemSpacing`,`counterAxisSpacing`,`paddingTop`,`paddingRight`,`paddingBottom`,`paddingLeft`,`layoutGrow`,`layoutAlignSelf`,`layoutPositioning`,`minWidth`,`maxWidth`,`minHeight`,`maxHeight`,`visible`,`text`,`fontSize`,`lineHeight`,`letterSpacing`,`styleRuns`,`textAutoResize`]);function VA(e,t,n,r){let i=e.nodes.get(t);if(!i||(n=Object.fromEntries(Object.entries(n).filter(([,e])=>e!==void 0)),Object.keys(n).every(e=>i[e]===n[e])))return null;Object.keys(n).some(e=>BA.has(e))&&e.clearAbsPosCache();let a=n;return i.type===`TEXT`&&(a={...RC(i,n),...n}),n.vectorNetwork&&(a={...a,vectorNetwork:Db(n.vectorNetwork)}),r?.(i,a),e.positionPreviewVersion++,Object.assign(i,a),a}let HA=new Set([`source`,`sharedStyleType`]);function UA(e){for(let t of HA)if(t in e)return!0;return!1}function WA(e){return e.sharedStyleType&&e.source.id?e.source.id:null}var GA=class{nodes;nodeIdsByStyleId=new Map;indexed=null;constructor(e){this.nodes=e}styleNode(e,t){if(!e)return;let n=this.current();for(let r of this.nodeIdsByStyleId.get(e)??[]){let i=n.get(r);if(i?.sharedStyleType===t&&i.source.id===e)return i}}added(e){this.indexed&&this.add(e)}removed(e){this.indexed&&this.remove(e)}willChange(e,t){let n=UA(t);return n&&this.removed(e),n}didChange(e,t){t&&this.added(e)}invalidate(){this.indexed=null}current(){let e=this.nodes();if(this.indexed!==e){this.nodeIdsByStyleId.clear();for(let t of e.values())this.add(t);this.indexed=e}return e}add(e){let t=WA(e);if(!t)return;let n=this.nodeIdsByStyleId.get(t);n||(n=new Set,this.nodeIdsByStyleId.set(t,n)),n.add(e.id)}remove(e){let t=WA(e),n=t?this.nodeIdsByStyleId.get(t):void 0;!t||!n||(n.delete(e.id),n.size===0&&this.nodeIdsByStyleId.delete(t))}};function KA(e,t){if(t.length===0)return;let n=new Set(e.source.editedFields);for(let e of t)n.add(e);e.source.editedFields=[...n]}let qA=new Set([`FRAME`,`RECTANGLE`,`ELLIPSE`,`POLYGON`,`STAR`,`VECTOR`]);function JA(e,t,n){let r=xc(t,n);if(!(r!==null&&(r.x!==1||r.y!==1))||!qA.has(e.type)||e.childIds.length>0)return Sc(e,t,n);let i=YA(e.width*r.x),a=YA(e.height*r.y),o=Sc({...e,width:i,height:a},t,n);return o?{...o,width:i,height:a,...lb(e,e,i,a)}:null}function YA(e){return Math.round(e*1e6)/1e6}function XA(e){return e.styleRuns.some(e=>e.style.hyperlink?.type===`NODE`)}var ZA=class{nodes;ids=new Set;indexed=null;constructor(e){this.nodes=e}changed(e){this.indexed&&XA(e)&&this.ids.add(e.id)}renamed(e){let t=this.current();return[...this.ids].flatMap(n=>{let r=t.get(n),i=r?.styleRuns.some(({style:{hyperlink:t}})=>t?.type===`NODE`&&e.has(t.value));return!r||!i?[]:[{node:r,changes:{styleRuns:is(r.styleRuns,{variable:e=>e,style:e=>e,node:t=>e.get(t)??t})}}]})}current(){let e=this.nodes();if(this.indexed!==e){this.ids.clear();for(let t of e.values())XA(t)&&this.ids.add(t.id);this.indexed=e}return e}};function QA(e){return e.replace(/\s+/g,` `).trim()||`Text`}function $A(e,t){if(e.type!==`TEXT`||`name`in t||!(`text`in t)&&t.autoRename!==!0||!(t.autoRename??e.autoRename))return{};let n=QA(t.text??e.text);return n===e.name?{}:{name:n}}function ej(e,t){return e.type!==`TEXT`||!(`name`in t)||`autoRename`in t?$A(e,t):e.name===QA(e.text)?{}:{autoRename:!1}}function tj(e){for(let t of e.layers.values())for(let e of t.keys())if(Ms(e)!==void 0)return!0;return!1}function nj(e,t,n,r){let i={},a=e.componentId?n.component(e.componentId,t.componentId):null;a!==e.componentId&&(i.componentId=a);let o=Is(e.instanceOverrides,{node:e=>n.layer(e,a),swapProperty:r,variable:n.variable,link:n.link,target:n.endpoint});P(o,e.instanceOverrides)||(i.instanceOverrides=o);let s=new Map(t.componentPropertyDefinitions.map(e=>[e.id,e.defaultValue])),c=e.componentPropertyDefinitions.map(e=>e.type===`INSTANCE_SWAP`&&e.defaultValue?{...e,defaultValue:n.component(e.defaultValue,s.get(e.id)??null)}:e);P(c,e.componentPropertyDefinitions)||(i.componentPropertyDefinitions=c);let l=Xw(e.componentPropertyReferences,e=>n.layer(e,null));P(l,e.componentPropertyReferences)||(i.componentPropertyReferences=l);let u=mn(e.componentPropertyAssignments,(e,i)=>r(i)?n.component(e,t.componentPropertyAssignments[i]??null):e);if(P(u,e.componentPropertyAssignments)||(i.componentPropertyAssignments=u),Object.assign(i,ij(e,n.endpoint)),n.link){let t=is(e.styleRuns,{variable:e=>e,style:e=>e,node:n.link});P(t,e.styleRuns)||(i.styleRuns=t)}return i}function rj(e,t,n={}){let r=e=>t.get(e)??n.aliases?.get(e)??e,i={component:r,layer:r,endpoint:r,link:n.followTextLinks?r:void 0,variable:e=>e};for(let[n,r]of t){let t=e.getNode(r);if(!t||!cs(n)||cs(r))continue;if(t.interactions.length>0){let i=jA(e,{...t,id:n});P(i,t.interactions)||e.updateNode(r,{interactions:i})}if(t.type!==`CONNECTOR`)continue;let i=Ac(e,{...t,id:n});P(i,_n(t,Tc))||e.updateNode(r,i)}let a=[...t.values()].flatMap(t=>e.getNode(t)??[]),o=Os(a),s=ks(()=>e.getAllNodes());for(let t of a){let n=new Set(Ds(ME(e,t))),r=tj(t.instanceOverrides),a=nj(t,t,i,e=>o.has(e)||n.has(e)||r&&s(e));Object.keys(a).length>0&&e.updateNode(t.id,a)}yC(e,a)}function ij(e,t){let n={};for(let r of Tc){let i=e[r],a=i?.nodeId?t(i.nodeId):null;i&&a&&a!==i.nodeId&&(n[r]={...i,nodeId:a})}let r=Xo(e.interactions,{target:t});return P(r,e.interactions)||(n.interactions=r),n}function aj(e,t){return e===t?0:e<t?-1:1}function oj(e){let t=Math.floor(e/94),n=String.fromCharCode(33+e%94);return`~`.repeat(t)+n}function sj(e,t){if(e!==null&&t!==null&&e>=t)return null;let n=e??``,r=t??``,i=0;for(;i<n.length&&i<r.length&&n[i]===r[i];)i++;let a=i<n.length?n.charCodeAt(i):32,o=t!==null&&i<t.length?t.charCodeAt(i):127;if(o-a>1)return n.slice(0,i)+String.fromCharCode(Math.floor((a+o)/2));if(i<n.length)return n.slice(0,i+1)+(sj(n.slice(i+1),null)??`O`);let s=t?.slice(i+1)??``;return!t||s===``?null:t.slice(0,i+1)+(sj(null,s)??``)}function cj(e,t,n){for(let r=sj(e,t);r!==null;r=sj(r,t)){if(r+n<t)return r+n;if(!t.startsWith(r))return null}return null}function lj(e,t,n=``){let r=sj(e,t);return r===null?(sj(e,null)??`O`)+n:n?t===null?r+n:cj(e,t,n)??r:r}function uj(e,t){return sj(e,t)!==null}function dj(e){let t=``;for(let n of e){if(!n||n<=t)return!1;t=n}return!0}function fj(e){let t=[],n=new Map;for(let r=0;r<e.length;r++){let i=e[r];if(!i)continue;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;(e[t[n]]??``)<i?a=n+1:o=n}a===0&&r>0&&!uj(null,i)||(a>0&&n.set(r,t[a-1]),t[a]=r)}let r=new Set;for(let e=t.at(-1);e!==void 0;e=n.get(e))r.add(e);return r}function pj(e,t={}){if(dj(e))return e.slice();let n=[],r=null,i=[],a=(e,n,r)=>{if(t.suffix){let e=lj(n,r,t.suffix());return r===null||e<r?e:null}let i=oj(e);return(n===null||i>n)&&(r===null||i<r)?i:sj(n,r)},o=e=>{let t=[],n=r;for(let r of i){let i=a(r,n,e);if(i===null)return null;t.push(i),n=i}return t},s=fj(e);for(let t=0;t<e.length;t++){let a=e[t],c=a&&s.has(t)?o(a):null;a&&c?(i.forEach((e,t)=>n[e]=c[t]),n[t]=a,r=a,i=[]):i.push(t)}let c=o(null)??[];return i.forEach((e,t)=>n[e]=c[t]),n}function mj(e){let t=Pn(e);return t?t.list:zn(e)?`effects`:yx(e)?e:null}function hj(e,t,n=[],r){let i=e.nodes.get(t),a=i&&Ix(e,i);if(!i||!a)return;let{owner:o,path:s}=a;e.willChangeNode(o);let c=o.instanceOverrides;Vs(c,s,`boundVariables`,Ox(i,`boundVariables`));let l=[...Rs(c,s).keys()].map(bs).filter(e=>e!==null);for(let e of n.length>0?n:l){let t=ys(e);Vs(c,s,t,Ox(i,t));let n=r===`keep`?mj(e):null;n&&Vs(c,s,n,Ox(i,n))}if(e.updateNode(o.id,{instanceOverrides:c}),r===`forget`)for(let r of n){let n=mj(r);n&&uA(e,t,n)}}let gj=W(z(),ca()),_j=Oa(),vj=U(),yj=B({r:gj,g:gj,b:gj,a:gj});function bj(e,t){let n=t.get(e);if(n)return n;let r=e>0?W(B({operator:H(Ao),operands:W(L(bj(e-1,t)),ha(1),pa(3))}),sa(e=>e.operands.length===so(e.operator),`Wrong number of operands`)):void 0,i=Aa(e=>typeof e==`number`?gj:typeof e==`boolean`?_j:typeof e==`string`?vj:typeof e==`object`&&e&&`operator`in e&&r?r:typeof e==`object`&&e&&`aliasId`in e?Io:yj);return t.set(e,i),i}function xj(e){try{let t=yo(e.value);return t===void 0||t===e.type}catch{return!1}}let Sj=W(B({expression:ja(`FORMULA`),type:H([`FLOAT`,`BOOLEAN`,`STRING`,`COLOR`]),value:bj(64,new Map)}),sa(xj,`Formula operands do not fit their operators`));function Cj(e){return[...e.variables.values()].filter(t=>!t.deleted&&!e.variableCollections.get(t.collectionId)?.deleted)}function wj(e){return[...e.variableCollections.values()].filter(e=>!e.deleted)}function Tj(e,t){return[...e.variables.values()].filter(e=>e.collectionId===t&&e.deleted)}function Ej(e,t){return[...e.variableCollections.get(t)?.variableIds??[],...Tj(e,t).map(e=>e.id)]}function Dj(e,t){e.willChangeVariable(t.id),e.variables.set(t.id,t);let n=e.variableCollections.get(t.collectionId);n&&n.variableIds.includes(t.id)!==!t.deleted&&(e.willChangeCollection(n.id),n.variableIds=t.deleted?n.variableIds.filter(e=>e!==t.id):[...n.variableIds,t.id])}function Oj(e,t){let n=e.variables.get(t);if(!n)return;e.willChangeVariable(t),e.variables.delete(t);let r=e.variableCollections.get(n.collectionId);r&&(e.willChangeCollection(r.id),r.variableIds=r.variableIds.filter(e=>e!==t));for(let n of e.nodes.values())Object.values(n.boundVariables).includes(t)&&(e.willChangeNode(n),n.boundVariables=gn(n.boundVariables,e=>e===t),n.variableBindingScales=gn(n.variableBindingScales,(e,t)=>!(t in n.boundVariables)),e.emitter.emit(`node:updated`,n.id,{boundVariables:{...n.boundVariables},variableBindingScales:{...n.variableBindingScales}}),hj(e,n.id))}function kj(e,t){let n=e.variables.get(t);!n||n.deleted||Dj(e,{...n,deleted:!0})}function Aj(e,t){let n=e.variableCollections.get(t);if(!(!n||n.deleted)){for(let t of n.variableIds)kj(e,t);jj(e,{...n,deleted:!0})}}function jj(e,t){e.willChangeCollection(t.id),e.variableCollections.set(t.id,t)}function Mj(e,t){return t===void 0?e===`COLOR`?{...Ti}:e===`FLOAT`||e===`TIMING`?0:e===`BOOLEAN`?!1:e===`EASING`?{easing:`IN_CUBIC`}:``:t}function Nj(e,t,n,r,i,a){let o=e.variableCollections.get(i);if(!o)throw Error(`Collection "${i}" not found`);let s=t(),c=Mj(r,a),l={};for(let e of o.modes)l[e.modeId]=structuredClone(c);let u={id:s,name:n,type:r,collectionId:i,valuesByMode:l,description:``,hiddenFromPublishing:!1};return Dj(e,u),u}function Pj(e,t,n){let r=t(),i=t(),a={id:r,name:n,modes:[{modeId:i,name:`Mode 1`}],defaultModeId:i,variableIds:[]};return jj(e,a),a}function Fj(e,t){let n=e.variableCollections.get(t);if(n){for(let t of Array.from(n.variableIds))Oj(e,t);for(let n of Tj(e,t))Oj(e,n.id)}e.willChangeCollection(t),e.variableCollections.delete(t)}function Ij(e,t,n,r,i){let a=e.variableCollections.get(t);if(!a)return;e.willChangeCollection(t),a.modes.push({modeId:n,name:r});let o=i??a.defaultModeId;for(let r of Ej(e,t)){let t=e.variables.get(r);t&&(e.willChangeVariable(r),t.valuesByMode[n]=structuredClone(t.valuesByMode[o]??Object.values(t.valuesByMode)[0]))}}function Lj(e,t,n,r,i){if(!e.variableCollections.has(n))return;let a=t();return Ij(e,n,a,r,i),a}function Rj(e,t,n){let r=e.variableCollections.get(t);if(!(!r||r.modes.length<=1)){e.willChangeCollection(t),r.modes=r.modes.filter(e=>e.modeId!==n),r.defaultModeId===n&&(r.defaultModeId=r.modes[0].modeId);for(let r of Ej(e,t)){let t=e.variables.get(r);t&&(e.willChangeVariable(r),t.valuesByMode=hn(t.valuesByMode,[n]))}}}function zj(e,t,n,r){let i=e.variableCollections.get(t);if(!i)return;let a=i.modes.find(e=>e.modeId===n);a&&(e.willChangeCollection(t),a.name=r)}function Bj(e,t,n){let r=e.variableCollections.get(t);r&&r.modes.some(e=>e.modeId===n)&&(e.willChangeCollection(t),r.defaultModeId=n,r.modes=Vj(Hj(r)))}function Vj(e){if(e.every(e=>!e.sortPosition))return e;let t=pj(e.map(e=>e.sortPosition));return e.map((e,n)=>({...e,sortPosition:t[n]}))}function Hj(e){let[t,n]=Ri(e.modes,t=>t.modeId===e.defaultModeId);return[...t,...n]}function Uj(e,t){let n=e.variableCollections.get(t);return n?n.variableIds.map(t=>e.variables.get(t)).filter(e=>e!==void 0):[]}function Wj(e,t){return Cj(e).filter(e=>e.type===t)}function Gj(e,t,n,r){let i=e.at(t.index);if(!i)throw Error(`Index ${t.index} out of range for effects (length ${e.length})`);if(!Vn(i.type).includes(t.property))throw Error(`A ${i.type} effect has no bindable ${t.property} ("${r}")`);if(n!==Hn(t.property))throw Error(`Cannot bind ${n} variable to effect field "${r}"`)}function Kj(e,t,n,r,i){if(r.type!==`COLOR`)throw Error(`Cannot bind ${r.type} variable to color field "${i}"`);let a=t[n.list].length;if(n.index>=a)throw Error(`Index ${n.index} out of range for ${n.list} (length ${a})`);n.list in t.boundVariables&&(e.willChangeNode(t),t.boundVariables=hn(t.boundVariables,[n.list]))}let qj=new Set(Do);function Jj(e){return qj.has(e)}function Yj(e,t,n){if(On(t)){if(n.type!==`FLOAT`)throw Error(`Cannot bind ${n.type} variable to scalar field "${t}"`);return!0}if(kn.has(t)){if(!(t===`text`?An:[`STRING`]).includes(n.type))throw Error(`Cannot bind ${n.type} variable to string field "${t}"`);return!0}if(jn.has(t)){if(!Mn.some(e=>e===n.type))throw Error(`Cannot bind ${n.type} variable to boolean field "${t}"`);return!0}if(e.sharedStyleType!==`TEXT`||!Jj(t))return!1;let r=t===`fontStyle`?`STRING`:`FLOAT`;if(n.type!==r)throw Error(`Cannot bind ${n.type} variable to text style field "${t}"`);return!0}function Xj(e,t,n,r){let i=e.nodes.get(t);if(!i)return;let a=e.variables.get(r);if(!a)throw Error(`Variable "${r}" not found`);let o=Pn(n);o&&Kj(e,i,o,a,n);let s=zn(n);if(s&&Gj(i.effects,s,a.type,n),!(Yj(i,n,a)||o!==null||s!==null))throw Error(`Unknown binding field "${n}"`);let c=i.boundVariables[n]!==r;e.willChangeNode(i),i.boundVariables={...i.boundVariables,[n]:r},Cw(e,i,n),c&&hj(e,t,[n],`forget`),e.emitter.emit(`node:updated`,t,{boundVariables:{...i.boundVariables},variableBindingScales:{...i.variableBindingScales}}),o&&ZS(e,i,n)}function Zj(e,t,n){let r=e.nodes.get(t);r&&n in r.boundVariables&&(e.willChangeNode(r),r.boundVariables=hn(r.boundVariables,[n]),r.variableBindingScales=hn(r.variableBindingScales,[n]),hj(e,t,[n],`keep`),e.emitter.emit(`node:updated`,t,{boundVariables:{...r.boundVariables},variableBindingScales:{...r.variableBindingScales}}))}function Qj(e){return e.type===`INSTANCE`?e.componentId:null}function $j(e,t){Js(e.childIds)?e.childIds=[t]:e.childIds.push(t)}var eM=class{idGenerator;nodes=new Map;images=new Map;videos=new Map;variables=new Map;variableCollections=new Map;rootId;figKiwiVersion=null;figSchemaDeflated=null;documentColorSpace=`srgb`;documentKind=`design`;enabledLibraries=new Map;emitter=new an;absPosCache=new Map;scopeDepths={preview:0,sourceMetadata:0,importedState:0,layout:0,derivedLayout:0,componentDerived:0,peerChanges:0};previewObservers=[];changeObservers=new Set;outsideWaits=new Map;outsideWrites=0;importedIdGenerator;layoutWrites=null;positionPreviewVersion=0;instanceIndex=new Map;connectorIds=new Set;sharedStyleIndex=new GA(()=>this.nodes);componentNodeIndex=new Kn(()=>this.nodes);textLinks=new ZA(()=>this.nodes);constructor(e=lm){this.idGenerator=e;let t=ac(this.idGenerator,`FRAME`,{name:`Document`,width:0,height:0});this.rootId=t.id,this.nodes.set(t.id,t),this.addPage(`Page 1`)}addPage(e){return this.createNode(`CANVAS`,this.rootId,{name:e,width:0,height:0})}getPages(e=!1){return this.getChildren(this.rootId).filter(t=>t.type===`CANVAS`&&(e||!t.internalOnly))}getAllNodes(){return this.nodes.values()}getComponentNodes(){return this.componentNodeIndex.components()}getNode(e){return this.nodes.get(e)}onNodeEvents(e){return al(this.emitter,e)}observeNodeChanges(e){return this.changeObservers.add(e),()=>this.changeObservers.delete(e)}async waitOutsideEdit(e){let t=this.pauseOpenEdits();try{return await e}finally{t()}}runOutsideEdits(e){let t=this.pauseOpenEdits();this.outsideWrites++;try{return e()}finally{this.outsideWrites--,t()}}get isWritingOutsideEdits(){return this.outsideWrites>0}applyPeerChangesDuring(e){return this.withScope(`peerChanges`,()=>this.runOutsideEdits(e))}get isApplyingPeerChanges(){return this.scopeDepths.peerChanges>0}pauseOpenEdits(){let e=[...this.changeObservers];for(let t of e){let e=this.outsideWaits.get(t)??0;e===0&&t.pause?.(),this.outsideWaits.set(t,e+1)}return()=>{for(let t of e){let e=(this.outsideWaits.get(t)??1)-1;if(e>0){this.outsideWaits.set(t,e);continue}this.outsideWaits.delete(t),this.changeObservers.has(t)&&t.resume?.()}}}willChangeNode(e){if(e)for(let t of this.changeObservers)t.before(e)}willChangeVariable(e){for(let t of this.changeObservers)t.beforeRecord?.(`variable`,e)}willChangeCollection(e){for(let t of this.changeObservers)t.beforeRecord?.(`collection`,e)}countDescendants(e){let t=this.nodes.get(e);if(!t)return 0;let n=0,r=[...t.childIds];for(;r.length>0;){let e=r.pop();if(e===void 0)break;n++;let t=this.nodes.get(e);if(t)for(let e of t.childIds)r.push(e)}return n}addVariable(e){Dj(this,e)}removeVariable(e){Oj(this,e)}deleteVariable(e){kj(this,e)}addCollection(e){jj(this,e)}createVariable(e,t,n,r){return Nj(this,()=>this.generateEntityId(),e,t,n,r)}createCollection(e){let t=new Set;return Pj(this,()=>this.generateEntityId(t),e)}createMode(e,t,n){return Lj(this,()=>this.generateEntityId(),e,t,n)}removeCollection(e){Fj(this,e)}deleteCollection(e){Aj(this,e)}getNodeVariableModeId(e,t){return fS(this,e,t)}addMode(e,t,n,r){Ij(this,e,t,n,r)}removeMode(e,t){Rj(this,e,t)}renameMode(e,t,n){zj(this,e,t,n)}setDefaultMode(e,t){Bj(this,e,t)}resolveVariable(e,t,n){return gS(this,e,t,n)}resolveColorVariable(e){return TS(this,e)}resolveNumberVariable(e){return ES(this,e)}resolveColorVariableForNode(e,t){return DS(this,e,t)}resolveNumberVariableForNode(e,t){return OS(this,e,t)}resolveVariableForNode(e,t){return kS(this,e,t)}resolveStringVariableForNode(e,t){return AS(this,e,t)}getVariablesForCollection(e){return Uj(this,e)}getVariablesByType(e){return Wj(this,e)}getLiveVariables(){return Cj(this)}getLiveCollections(){return wj(this)}bindVariable(e,t,n){Xj(this,e,t,n)}unbindVariable(e,t){Zj(this,e,t)}getChildren(e){let t=this.nodes.get(e);return t?t.childIds.map(e=>this.nodes.get(e)).filter(e=>e!==void 0):[]}isContainer(e){let t=this.nodes.get(e);return t?lc.has(t.type):!1}isDescendant(e,t){return this.closest(e,e=>e.id===t)!==void 0}isWithin(e,t){return e===t||this.isDescendant(e,t)}closest(e,t){let n=this.nodes.get(e);for(let e=0;n&&e<this.nodes.size;e++){if(t(n))return n;n=n.parentId?this.nodes.get(n.parentId):void 0}}pageOf(e){return this.closest(e,e=>e.type===`CANVAS`)?.id??null}clearAbsPosCache(){this.absPosCache.clear()}getAbsolutePosition(e){let t=this.absPosCache.get(e);if(t)return t;let n=this.getNode(e);if(!n)return{x:0,y:0};let r=mc(n,this);return this.absPosCache.set(e,r),r}getAbsoluteBounds(e){let t=this.getAbsolutePosition(e),n=this.nodes.get(e);return{x:t.x,y:t.y,width:n?.width??0,height:n?.height??0}}generateEntityId(e){let t=1/0;for(let n=0;n<t;n++){let n=(this.importedIdGenerator??this.idGenerator)();if(this.isEntityIdTaken(n)||e?.has(n)){t===1/0&&(t=this.entityIdCount()+(e?.size??0)+1);continue}return e?.add(n),n}throw Error(`The ID generator only returned IDs that are in use`)}entityIdCount(){let e=this.nodes.size+this.variables.size+this.variableCollections.size;for(let t of this.variableCollections.values())e+=t.modes.length;return e}isEntityIdTaken(e){if(this.nodes.has(e)||this.variables.has(e)||this.variableCollections.has(e))return!0;for(let t of this.variableCollections.values())for(let n of t.modes)if(n.modeId===e)return!0;return!1}reindexInstances(){this.instanceIndex=new Map,this.componentNodeIndex.invalidate();for(let e of this.nodes.values())this.indexIfInstance(e)}indexInstance(e,t){let n=this.instanceIndex.get(e);n||(n=new Set,this.instanceIndex.set(e,n)),n.add(t)}unindexInstance(e,t){this.instanceIndex.get(e)?.delete(t)}reindexInstance(e,t){let n=Qj(e);n!==t&&(t&&this.unindexInstance(t,e.id),n&&this.indexInstance(n,e.id))}registerNode(e,t){return e.parentId=t,this.nodes.set(e.id,e),this.announceCreated(e),e}announceCreated(e){e.type===`CONNECTOR`&&this.connectorIds.add(e.id),this.sharedStyleIndex.added(e),this.componentNodeIndex.changed(e),this.textLinks.changed(e);for(let t of this.changeObservers)t.created(e);this.indexIfInstance(e),this.emitter.emit(`node:created`,e)}indexIfInstance(e){e.type===`INSTANCE`&&e.componentId&&this.indexInstance(e.componentId,e.id)}withBufferedEvents(e){return this.emitter.batch(e)}createNode(e,t,n={},r){if(r!==void 0&&this.nodes.has(r))throw Error(`Node id ${r} is in use`);let i=ac(()=>r??this.generateEntityId(),e,n);r!==void 0&&(i.id=r),Object.assign(i,lC(i,n),this.textName(ej(i,n),t));let a=this.nodes.get(t);return this.willChangeNode(a),a&&$j(a,i.id),this.registerNode(i,t)}createNodeWithId(e,t,n,r={}){if(this.nodes.has(e))throw Error(`Node id ${e} is in use`);let i=ac(()=>e,t,r);i.id=e;let a=n?this.nodes.get(n):void 0;return a&&!a.childIds.includes(e)&&(this.willChangeNode(a),$j(a,e)),this.registerNode(i,n)}withScope(e,t){this.scopeDepths[e]++;try{return t()}finally{this.scopeDepths[e]--}}runPreviewUpdates(e,t){t&&this.previewObservers.push(t);try{this.withScope(`preview`,e)}finally{t&&this.previewObservers.pop()}}preserveSourceMetadataDuring(e){return this.withScope(`sourceMetadata`,e)}get isPreservingSourceMetadata(){return this.scopeDepths.sourceMetadata>0}applyImportedStateDuring(e,t){let n=this.importedIdGenerator;this.importedIdGenerator=t??n;try{return this.withScope(`importedState`,()=>this.preserveSourceMetadataDuring(e))}finally{this.importedIdGenerator=n}}get isApplyingImportedState(){return this.scopeDepths.importedState>0}applyDerivedLayoutDuring(e){this.withScope(`derivedLayout`,e)}applyComponentDerivedDuring(e){this.withScope(`componentDerived`,()=>this.preserveSourceMetadataDuring(e))}get isApplyingComponentDerived(){return this.scopeDepths.componentDerived>0}get isApplyingDerivedLayout(){return this.scopeDepths.derivedLayout>0}withLayoutMutations(e){let t=this.scopeDepths.layout===0;this.scopeDepths.layout++,t&&(this.layoutWrites=new zA);try{e()}finally{try{t&&this.publishLayoutUpdates()}finally{this.scopeDepths.layout--}}}publishLayoutUpdates(){let e=this.layoutWrites;if(this.layoutWrites=null,e)for(let[t,n,r]of e.updates(e=>this.nodes.get(e)))KA(t,r),this.emitter.emit(`node:updated`,t.id,n)}get isApplyingLayout(){return this.scopeDepths.layout>0}get layoutChangedInputCount(){return this.layoutWrites?.changedInputCount??0}updateNodePositionPreview(e,t,n){this.updateNodePreview(e,{x:t,y:n})}updateNodePreview(e,t){let n=this.nodes.get(e);n&&(t=this.impliedChanges(n,t));let r=VA(this,e,t,(e,t)=>{this.layoutWrites?.countChangedInputs(e,t);for(let t of this.changeObservers)t.previewed?.(e);for(let n of this.previewObservers)n(e,t)});r&&this.emitter.emit(`node:previewUpdated`,e,r)}updateNode(e,t){if(this.scopeDepths.preview>0){this.updateNodePreview(e,t);return}let n=this.nodes.get(e);n&&this.applyNodeChanges(n,this.impliedChanges(n,gn(t,Tn)))}getSharedStyleNode(e,t){return this.sharedStyleIndex.styleNode(e,t)}styleIndexWillChange(e,t){return!this.isApplyingLayout&&this.sharedStyleIndex.willChange(e,t)}impliedChanges(e,t){let n=this.isApplyingLayout?t:pf(e,t),r={...lC(e,n),...IA(e,n),...this.textName($A(e,n),e.parentId)};return yn(r)?n:{...n,...r}}textName(e,t){return this.isApplyingImportedState||yn(e)||t&&this.closest(t,e=>e.type===`INSTANCE`||df(e))?{}:e}restoreNodeProperties(e,t,n){let r=this.nodes.get(e);r&&this.applyNodeChanges(r,t,n)}applyNodeChanges(e,t,n=[]){let{id:r}=e;if(this.willChangeNode(e),n.length){t={...t};for(let e of n)Reflect.set(t,e,void 0)}Object.keys(t).some(e=>dl.has(e))&&this.absPosCache.clear();let i=Qj(e);this.markEdited(e,Object.keys(t)),e.type===`TEXT`&&(t={...gn(RC(e,t),(t,n)=>Object.is(e[n],t)),...t}),t.vectorNetwork&&(t={...t,vectorNetwork:Db(t.vectorNetwork)}),this.layoutWrites?.record(e,t,this.scopeDepths.sourceMetadata===0&&!this.isApplyingDerivedLayout);let a=this.styleIndexWillChange(e,t);Object.assign(e,t),this.followListBindings(e,t);for(let t of n)Reflect.deleteProperty(e,t);this.reindexInstance(e,i),this.sharedStyleIndex.didChange(e,a),t.type&&this.componentNodeIndex.changed(e),t.styleRuns&&this.textLinks.changed(e),this.publishNodeUpdate(r,t)}followListBindings(e,t){t.fills&&Wn(e,`fills`,t),t.strokes&&Wn(e,`strokes`,t),t.effects&&Wn(e,`effects`,t),(t.fills||t.strokes)&&!this.isApplyingImportedState&&tC(this,e,t)}markEdited(e,t){this.scopeDepths.sourceMetadata===0&&!this.isApplyingLayout&&KA(e,t)}publishNodeUpdate(e,t){this.layoutWrites||this.emitter.emit(`node:updated`,e,t)}reparentNode(e,t){let n=this.nodes.get(e);if(!n||e===this.rootId||this.isDescendant(t,e))return;let r=n.parentId?this.nodes.get(n.parentId):void 0,i=this.nodes.get(t);if(!i||n.parentId===t)return;let a=n.parentId;this.willChangeNode(n),this.willChangeNode(r),this.willChangeNode(i),this.absPosCache.clear();let o=fc(r,this),s=fc(i,this);r&&(r.childIds=r.childIds.filter(t=>t!==e)),n.parentId=t,$j(i,e);let c=_n(n,ol),l={};if(Cc(o)&&Cc(s))n.x+=o[2]-s[2],n.y+=o[5]-s[5];else{let e=JA(n,F.multiply(o,vc(n)),s);e&&(Object.assign(n,_n(e,ol)),l=hn(e,ol))}if(n.type===`CONNECTOR`){let e=Mc(this,n,r,i),t=Tc.filter(t=>!P(n[t],e[t]));Object.assign(n,_n(e,t)),this.markEdited(n,t)}this.markEdited(n,ol.filter(e=>n[e]!==c[e])),yn(l)||this.updateNode(e,l),this.emitter.emit(`node:reparented`,e,a,t),nC(this,e,a)}insertChildAt(e,t,n){let r=this.nodes.get(e),i=this.nodes.get(t);if(!r||!i||this.isDescendant(t,e))return;let a=r.parentId,o=a?this.nodes.get(a):void 0;this.willChangeNode(r),this.willChangeNode(o),this.willChangeNode(i),o&&(o.childIds=o.childIds.filter(t=>t!==e)),i.childIds=i.childIds.filter(t=>t!==e);let s=Math.min(n,i.childIds.length);i.childIds.splice(s,0,e),r.parentId=t,this.absPosCache.clear(),this.emitter.emit(`node:reordered`,e,t,s,a),a!==t&&nC(this,e,a)}deleteNode(e){let t=this.nodes.get(e);if(!(!t||e===this.rootId)){if(this.willChangeNode(t),t.parentId){let n=this.nodes.get(t.parentId);this.willChangeNode(n),n&&(n.childIds=n.childIds.filter(t=>t!==e))}for(let e of Array.from(t.childIds))this.deleteNode(e);t.type===`INSTANCE`&&t.componentId&&this.unindexInstance(t.componentId,e),this.connectorIds.delete(e),this.sharedStyleIndex.removed(t),this.nodes.delete(e),this.emitter.emit(`node:deleted`,e,t.parentId)}}nextNodeId(e){return this.generateEntityId(e)}renameNodes(e){let t=this.planRenames(e);t&&this.emitter.batch(()=>{this.removeRenamed(t),this.moveRenamed(t),this.addRenamed(t),WE(this,t.sources),mE(this,t.sources);for(let e of this.changeObservers)e.renamed?.(t.sources)})}planRenames(e){let t=[...e].flatMap(([e,t])=>{let n=this.nodes.get(e);return n&&e!==t?[{node:n,from:e,to:t}]:[]});if(t.length===0)return;let n=new Map(t.map(({from:e,to:t})=>[e,t])),r=new Set;for(let{from:e,to:i}of t){if(e===this.rootId)throw Error(`The document root keeps its id`);if(r.has(i))throw Error(`Node id ${i} is given twice`);if(r.add(i),this.nodes.has(i)&&!n.has(i))throw Error(`Node id ${i} is in use`)}let i=new Set(t.map(({node:e})=>e)),a=new Set,o=[];for(let{node:e}of t){let t=e.parentId?this.nodes.get(e.parentId):void 0;t&&a.add(t),e.childIds.some(e=>n.has(e))&&a.add(e);for(let t of this.getChildren(e.id))i.has(t)||o.push(t)}let s=e=>{let t=-1;return this.closest(e.id,()=>(t++,!1)),t};return{byDepth:t.map(e=>({...e,depth:s(e.node)})).toSorted((e,t)=>e.depth-t.depth),sources:n,renamedNodes:i,lists:a,movedChildren:o,followers:[...this.renamedConnectorEnds(n),...this.renamedInteractions(i,n),...this.textLinks.renamed(n)]}}renamedConnectorEnds(e){return[...this.connectorIds].flatMap(t=>{let n=this.nodes.get(t);if(!n)return[];let r={},i=cs(e.get(t)??t);for(let t of Tc){let a=n[t],o=i?a:kc(this,n,a),s=o?.nodeId?e.get(o.nodeId):void 0;o&&s&&(r[t]={...o,nodeId:s})}return yn(r)?[]:[{node:n,changes:r}]})}renamedInteractions(e,t){return[...e].flatMap(e=>{if(e.interactions.length===0||cs(t.get(e.id)??e.id))return[];let n=Xo(jA(this,e),{target:e=>t.get(e)??e});return P(n,e.interactions)?[]:[{node:e,changes:{interactions:n}}]})}removeRenamed({byDepth:e,movedChildren:t,followers:n}){for(let{node:t}of e)this.willChangeNode(t),this.willChangeNode(t.parentId?this.nodes.get(t.parentId):void 0);for(let e of t)this.willChangeNode(e);for(let{node:e}of n)this.willChangeNode(e);for(let{node:t,from:n}of e.toReversed())t.type===`INSTANCE`&&t.componentId&&this.unindexInstance(t.componentId,n),this.connectorIds.delete(n),this.sharedStyleIndex.removed(t),this.emitter.emit(`node:deleted`,n,t.parentId);for(let{from:t}of e)this.nodes.delete(t)}moveRenamed({byDepth:e,sources:t,lists:n,movedChildren:r,followers:i}){let a=e=>t.get(e)??e;for(let{node:t,to:n}of e)t.id=n,this.nodes.set(n,t),t.parentId=t.parentId&&a(t.parentId);for(let e of n)e.childIds=e.childIds.map(a);for(let e of r)e.parentId=e.parentId&&a(e.parentId);for(let{node:e,changes:t}of i)Object.assign(e,t);this.absPosCache.clear()}addRenamed({byDepth:e,renamedNodes:t,movedChildren:n,followers:r}){for(let{node:t}of e)this.announceCreated(t);for(let e of n)this.emitter.emit(`node:updated`,e.id,{parentId:e.parentId});for(let{node:e,changes:n}of r)t.has(e)||this.emitter.emit(`node:updated`,e.id,n)}hitTest(e,t,n){return Gp(this,e,t,n)}hitTestDeep(e,t,n,r=0,i){return Kp(this,e,t,n,r,i)}hitTestSelectable(e,t,n,r,i){return Xp(this,e,t,n,r,i)}hitTestOpenContainer(e,t,n){return Qp(this,e,t,n)}isOpenContainer(e,t=!0){return Zp(this,e,t)}isPointInNode(e,t,n){return $p(this,e,t,n)}hitTestDropTarget(e,t,n,r,i){return im(this,e,t,n,r,i)}cloneTree(e,t,n={}){let r=this.nodes.get(e);if(!r)return null;let i=cA(this,r),a=this.cloneSubtree(r,t,n,i);return rj(this,i),nC(this,a.id,r.parentId),a}cloneSubtree(e,t,n,r){let i=il(e,null),a=r.get(e.id);a&&!cs(a)&&(i.source=EC(this,e)??i.source),i.source&&={...i.source,id:null,orderKey:null},i.status=null;let o=lA(this,e,r);o&&(i.instanceOverrides=o);let s=this.createNode(e.type,t,{...i,...n},r.get(e.id));BS(e,s),e.status&&KA(s,[`status`]);for(let t of this.getChildren(e.id))this.cloneSubtree(t,s.id,{},r);return s}createInstance(e,t,n={}){return fA(this,e,t,n)}populateInstanceChildren(e,t,n=`deep`){hA(this,e,t,n)}swapInstanceComponent(e,t,n){yA(this,e,t,n)}syncInstances(e){wA(this,e)}syncInstancesTogether(e){TA(this,e)}syncInstance(e){EA(this,e)}detachInstance(e){return oA(this,e)}getMainComponent(e){return kA(this,e)}getInstances(e){return AA(this,e)}flattenTree(e,t=0){let n=e??this.rootId,r=this.nodes.get(n);if(!r)return[];let i=[],a=[{node:r,depth:t,index:0}],o=new Set([r]);for(;a.length>0;){let e=a.at(-1);if(!e)break;if(e.index>=e.node.childIds.length){a.pop();continue}let t=this.nodes.get(e.node.childIds[e.index++]);if(!t)continue;let n=t.childIds.length>0;n&&o.has(t)||(i.push({node:t,depth:e.depth}),n&&(o.add(t),a.push({node:t,depth:e.depth+1,index:0})))}return i}};function tM(e){return{rootId:e.rootId,nodes:[...e.nodes],images:[...e.images],videos:[...e.videos],variables:[...e.variables],variableCollections:[...e.variableCollections],instanceIndex:[...e.instanceIndex].map(([e,t])=>[e,[...t]]),figKiwiVersion:e.figKiwiVersion,figSchemaDeflated:e.figSchemaDeflated,documentColorSpace:e.documentColorSpace,documentKind:e.documentKind,enabledLibraries:[...e.enabledLibraries]}}function nM(e,t){e.preserveSourceMetadataDuring(()=>{for(let n of t.nodes){let t=e.getNode(n.id);if(!t){e.createNodeWithId(n.id,n.type,n.parentId,n);continue}let r=Object.keys(t).filter(e=>!(e in n));e.restoreNodeProperties(n.id,n,r)}for(let n of t.removed){let t=e.getNode(n);if(!t)continue;let r=t.childIds.filter(t=>e.getNode(t)?.parentId===n);r.length!==t.childIds.length&&e.restoreNodeProperties(n,{childIds:r},[])}for(let n of t.removed)e.deleteNode(n);for(let[n,r]of t.variables)e.willChangeVariable(n),r?e.variables.set(n,r):e.variables.delete(n);for(let[n,r]of t.collections)e.willChangeCollection(n),r?e.variableCollections.set(n,r):e.variableCollections.delete(n);t.settings&&(e.documentColorSpace=t.settings.colorSpace,e.documentKind=t.settings.kind,e.enabledLibraries=new Map(t.settings.libraries))})}let rM={sessionID:4294967295,localID:4294967295};function iM(e){return e.sessionID===rM.sessionID&&e.localID===rM.localID}function Q(e){return`${e.sessionID}:${e.localID}`}function aM(e){let t=e.match(/^(?:VariableID:|VariableCollectionId:)?(\d+):(\d+)$/);if(t)return{sessionID:Number.parseInt(t[1],10),localID:Number.parseInt(t[2],10)};let[n,r]=e.split(`:`);return{sessionID:Number.parseInt(n,10),localID:Number.parseInt(r,10)}}let oM={duration:2,autoplay:!0,loop:!0,muted:!1};function sM(){return{easing:`CUSTOM_CUBIC`,bezier:{x1:.5,y1:0,x2:.5,y2:1}}}Object.freeze({r:1,g:0,b:0,a:.1});function cM(e){return e.type!==void 0||e.alignment!==void 0}let lM=new Set(`SQUARE.ELLIPSE.DIAMOND.TRIANGLE_UP.TRIANGLE_DOWN.ROUNDED_RECTANGLE.PARALLELOGRAM_RIGHT.PARALLELOGRAM_LEFT.ENG_DATABASE.ENG_QUEUE.ENG_FILE.ENG_FOLDER.TRAPEZOID.PREDEFINED_PROCESS.SHIELD.DOCUMENT_SINGLE.DOCUMENT_MULTIPLE.MANUAL_INPUT.HEXAGON.CHEVRON.PENTAGON.OCTAGON.STAR.PLUS.ARROW_LEFT.ARROW_RIGHT.SUMMING_JUNCTION.OR.SPEECH_BUBBLE.INTERNAL_STORAGE`.split(`.`));function uM(e){return typeof e==`string`&&lM.has(e)}Object.freeze({listType:`NONE`,indentation:0});let dM=[`listSpacing`,`paragraphSpacing`,`paragraphIndent`];function fM(e){return dM.some(t=>e[t]!==void 0)}function pM(e,t,n){let{[t]:r,...i}=e;return n===void 0?i:{...i,[t]:n}}function mM(e,t){let n=e.slice(0,t).map(e=>({...e}));for(;n.length>0;){let e=n[n.length-1];if(e.listType!==`NONE`||e.indentation!==0||fM(e))break;n.pop()}return n}function hM(e,t){return e.listType===`NONE`?{...e,indentation:Math.max(0,Math.min(5,Math.round(t)))}:{...e,indentation:gM(t)}}function gM(e){return Math.max(1,Math.min(5,Math.round(e)))}function _M(e){let t={};for(let n of e.split(`,`).map(e=>e.trim())){let e=n.indexOf(`=`);e!==-1&&(t[n.slice(0,e).trim()]=n.slice(e+1).trim())}return t}function vM(e){if(!e||typeof e!=`object`)return!1;let t=e;return Number.isFinite(t.sessionID)&&Number.isFinite(t.localID)}function yM(e,t){return e?`fig-guide:${e.sessionID}:${e.localID}`:`guide:${t}`}function bM(e){if(!Array.isArray(e))return[];let t=[];for(let[n,r]of e.entries()){if(!r||typeof r!=`object`)continue;let e=r;if(typeof e.offset!=`number`||!Number.isFinite(e.offset))continue;let i=vM(e.guid)?e.guid:void 0;e.axis===`X`?t.push({id:yM(i,n),axis:`x`,position:e.offset,...i?{figGuid:i}:{}}):e.axis===`Y`&&t.push({id:yM(i,n),axis:`y`,position:e.offset,...i?{figGuid:i}:{}})}return t}function xM(e,t){let n=e.baselines??[];if(e.logicalIndexToCharacterOffsetMap?.length!==t.length+1||n.length!==1)return!1;let r=n[0].position.y;return(e.glyphs??[]).every(e=>(e.rotation??0)===0&&e.position.y===r)}function SM(e){if(!e.emojiCodePoints?.length)return{};let t={emojiCodePoints:[...e.emojiCodePoints]};return e.emojiImageSet===`NOTO`&&(t.emojiImageSet=`NOTO`),t}function CM(e,t,n){if(!e||xM(e,n))return[];let r=[],i=e.truncationStartIndex??-1,a=e.glyphs??[];for(let e of i>=0?a.slice(0,i):a){let n=e.commandsBlob===void 0?void 0:t[e.commandsBlob];if(!n)return[];let i=e.advance*e.fontSize;r.push({commandsBlob:n,x:e.position.x,y:e.position.y,fontSize:e.fontSize,firstCharacter:e.firstCharacter,rotation:e.rotation,advance:Number.isFinite(i)?i:void 0,...SM(e)})}return r}let wM=new Int32Array(1),TM=new Float32Array(wM.buffer),EM=new TextDecoder;var DM=class{_data;_index;length;constructor(e){if(e&&!(e instanceof Uint8Array))throw Error(`Must initialize a ByteBuffer with a Uint8Array`);this._data=e||new Uint8Array(256),this._index=0,this.length=e?e.length:0}get offset(){return this._index}set offset(e){this._index=e}get bytes(){return this._data}toUint8Array(){return this._data.subarray(0,this.length)}readByte(){return this._data[this._index++]}readByteArray(){let e=this.readVarUint(),t=this._index;return this._index=t+e,this._data.slice(t,t+e)}skipByteArray(){let e=this.readVarUint();this._index+=e}readVarFloat(){let e=this._index,t=this._data,n=t[e];if(n===0)return this._index=e+1,0;let r=n|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24;return this._index=e+4,r=r<<23|r>>>9,wM[0]=r,TM[0]}readVarUint(){let e=this._data,t=this._index,n=e[t++],r=n&127;return n<128||(n=e[t++],r|=(n&127)<<7,n<128)||(n=e[t++],r|=(n&127)<<14,n<128)||(n=e[t++],r|=(n&127)<<21,n<128)?(this._index=t,r):(n=e[t++],r|=(n&127)<<28,this._index=t,r>>>0)}readVarInt(){let e=this.readVarUint()|0;return e&1?~(e>>>1):e>>>1}readVarUint64(){let e=BigInt(0),t=BigInt(0),n=BigInt(7),r=this.readByte();for(;r&128&&t<56;)e|=BigInt(r&127)<<t,t+=n,r=this.readByte();return e|=BigInt(r)<<t,e}readVarInt64(){let e=this.readVarUint64(),t=BigInt(1),n=e&t;return e>>=t,n?~e:e}readString(){let e=this._index,t=this.findStringTerminator(e);return this._index=t+1,EM.decode(this._data.subarray(e,t))}skipString(){this._index=this.findStringTerminator(this._index)+1}findStringTerminator(e){let t=this._data,n=e;for(;n<t.length&&t[n]!==0;)n++;if(n>=t.length)throw Error(`Unterminated string in Kiwi message`);return n}_growBy(e){if(this.length+e>this._data.length){let t=new Uint8Array(this.length+e<<1);t.set(this._data),this._data=t}this.length+=e}writeByte(e){let t=this.length;this._growBy(1),this._data[t]=e}writeByteArray(e){if(!(e instanceof Uint8Array)&&!Array.isArray(e))throw TypeError(`Expected byte array`);this.writeVarUint(e.length);let t=this.length;this._growBy(e.length),this._data.set(e,t)}writeVarFloat(e){let t=this.length;TM[0]=e;let n=wM[0];if(n=n>>>23|n<<9,!(n&255)){this.writeByte(0);return}this._growBy(4);let r=this._data;r[t]=n,r[t+1]=n>>8,r[t+2]=n>>16,r[t+3]=n>>24}writeVarUint(e){if(e<0||e>4294967295)throw Error(`Outside uint range: `+e);do{let t=e&127;e>>>=7,this.writeByte(e?t|128:t)}while(e)}writeVarInt(e){if(e<-2147483648||e>2147483647)throw Error(`Outside int range: `+e);this.writeVarUint((e<<1^e>>31)>>>0)}writeVarUint64(e){if(typeof e==`string`)e=BigInt(e);else if(typeof e!=`bigint`)throw Error(`Expected bigint but got ${typeof e}: ${String(e)}`);if(e<0||e>BigInt(`0xFFFFFFFFFFFFFFFF`))throw Error(`Outside uint64 range: `+e);let t=BigInt(127),n=BigInt(7);for(let r=0;e>t&&r<8;r++)this.writeByte(Number(e&t)|128),e>>=n;this.writeByte(Number(e))}writeVarInt64(e){if(typeof e==`string`)e=BigInt(e);else if(typeof e!=`bigint`)throw Error(`Expected bigint but got ${typeof e}: ${String(e)}`);if(e<-BigInt(`0x8000000000000000`)||e>BigInt(`0x7FFFFFFFFFFFFFFF`))throw Error(`Outside int64 range: `+e);let t=BigInt(1);this.writeVarUint64(e<0?~(e<<t):e<<t)}writeString(e){let t;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);if(n+1===e.length||r<55296||r>=56320)t=r;else{let i=e.charCodeAt(++n);t=(r<<10)+i+-56613888}if(t===0)throw Error(`Cannot encode a string containing the null character`);t<128?this.writeByte(t):(t<2048?this.writeByte(t>>6&31|192):(t<65536?this.writeByte(t>>12&15|224):(this.writeByte(t>>18&7|240),this.writeByte(t>>12&63|128)),this.writeByte(t>>6&63|128)),this.writeByte(t&63|128))}this.writeByte(0)}};function OM(e){return JSON.stringify(e)}function kM(e,t,n){var r=Error(e);throw r.line=t,r.column=n,r}let $={BOOL:0,BYTE:1,INT:2,UINT:3,FLOAT:4,STRING:5,INT64:6,UINT64:7,ENUM:8,STRUCT:9,MESSAGE:10},AM=new Map([[`bool`,$.BOOL],[`byte`,$.BYTE],[`int`,$.INT],[`uint`,$.UINT],[`float`,$.FLOAT],[`string`,$.STRING],[`int64`,$.INT64],[`uint64`,$.UINT64]]),jM={ENUM:$.ENUM,STRUCT:$.STRUCT,MESSAGE:$.MESSAGE},MM=Symbol(`header bytes`),NM=Symbol(`header start`),PM=Symbol(`header whole decoder`);function FM(e){let t=Reflect.get(e,MM),n=Reflect.get(e,NM),r=Reflect.get(e,PM);if(!(t instanceof Uint8Array)||typeof n!=`number`||typeof r!=`function`)return;let i=new DM(t);return i.offset=n,r(i)}function IM(e,t,n){Reflect.defineProperty(e,t,{value:n,enumerable:!1})}function LM(){throw Error(`Attempted to parse invalid message`)}function RM(e,t){let n=new Map;for(let t of e.definitions)n.set(t.name,t);let r=new Map,i=e.definitions.map(e=>{let n=[],i=[],a=[],o=new Map,s=new Map;if(e.kind===`ENUM`)for(let t of e.fields)a[t.value]=t.name,o.set(t.name,t.value);let c=t?.[e.name],l={name:e.name,kind:e.kind,fields:n,byId:i,positions:s,names:a,values:o,header:e.kind===`MESSAGE`&&c!==void 0};return r.set(e.name,l),l});return e.definitions.forEach((e,a)=>{if(e.kind===`ENUM`)return;let o=i[a],s=o.fields,c=o.byId,l=o.positions,u=t?.[e.name];for(let t of e.fields){let e=zM(t,u,n,r);l.set(t.name,s.length),s.push(e),c[t.value]=e}}),i}function zM(e,t,n,r){let i=e.type;i===null&&kM(`Invalid type null for field `+OM(e.name),e.line,e.column);let a=AM.get(i),o=a===void 0?n.get(i):void 0;return a===void 0&&!o&&kM(`Invalid type `+OM(i)+` for field `+OM(e.name),e.line,e.column),{name:e.name,id:e.value,isArray:e.isArray,isDeprecated:e.isDeprecated,type:a??jM[o.kind],definition:o?r.get(o.name)??null:null,kept:t===void 0||t.includes(e.name)}}function BM(e,t,n){let r=n?.preserveUnknownEnums,i=RM(e,t),a=new Map(i.map(e=>[e.name,e])),o=0,s=new WeakMap,c=e=>{let t=a.get(e);return t||kM(`Invalid type `+OM(e),0,0),t},l=(e,t)=>{switch(e.type){case $.BOOL:return!!t.readByte();case $.BYTE:return t.readByte();case $.INT:return t.readVarInt();case $.UINT:return t.readVarUint();case $.FLOAT:return t.readVarFloat();case $.STRING:return t.readString();case $.INT64:return t.readVarInt64();case $.UINT64:return t.readVarUint64();case $.ENUM:{let n=t.readVarUint();return e.definition.names[n]??(r?n:void 0)}default:return _(e.definition,t)}},u=new Map,d=e=>{let t=e.definition;if(t?.kind!==`STRUCT`)return!1;let n=u.get(t);if(n!==void 0)return n;let r=t.fields.every(e=>!e.isArray&&d(e));return u.set(t,r),r},f=(e,t)=>{let n=t.readVarUint();return(n>t.length-t.offset||n>0&&d(e))&&LM(),n},p=(e,t)=>{if(!e.isArray)return l(e,t);if(e.type===$.BYTE)return t.readByteArray();let n=f(e,t);return Array.from({length:n},()=>l(e,t))},m=(e,t)=>{switch(e.type){case $.BOOL:case $.BYTE:t.readByte();return;case $.INT:case $.UINT:case $.ENUM:t.readVarUint();return;case $.FLOAT:t.readVarFloat();return;case $.STRING:t.skipString();return;case $.INT64:case $.UINT64:t.readVarUint64();return;case $.STRUCT:for(let n of e.definition.fields)h(n,t);return;default:{let n=e.definition.byId;for(let e=t.readVarUint();e!==0;e=t.readVarUint())h(n[e]??LM(),t)}}},h=(e,t)=>{if(!e.isArray){m(e,t);return}if(e.type===$.BYTE){t.skipByteArray();return}for(let n=f(e,t);n>0;n--)m(e,t)},g=(e,t,n)=>{e.isDeprecated?h(e,t):n[e.name]=p(e,t)},_=(e,t)=>{let n={};if(e.kind===`STRUCT`){for(let r of e.fields)g(r,t,n);return n}let r=e.header&&o===0;r&&(IM(n,MM,t.bytes),IM(n,NM,t.offset),IM(n,PM,v(e)));let i=e.byId;for(let e=t.readVarUint();e!==0;e=t.readVarUint()){let a=i[e]??LM();r&&!a.kept?h(a,t):g(a,t,n)}return n},v=e=>{let t=s.get(e);return t||(t=t=>{o++;try{return _(e,t)}finally{o--}},s.set(e,t)),t},y=(e,t,n)=>{switch(e.type){case $.BOOL:case $.BYTE:n.writeByte(t);return;case $.INT:n.writeVarInt(t);return;case $.UINT:n.writeVarUint(t);return;case $.FLOAT:n.writeVarFloat(t);return;case $.STRING:n.writeString(t);return;case $.INT64:n.writeVarInt64(t);return;case $.UINT64:n.writeVarUint64(t);return;case $.ENUM:{let i=e.definition,a=r&&typeof t==`number`&&Object.is(t,t>>>0)?t:i.values.get(t);if(a===void 0)throw Error(`Invalid value `+JSON.stringify(t)+` for enum `+OM(i.name));n.writeVarUint(a);return}default:C(e.definition,t,n)}},b=(e,t,n)=>{if(!e.isArray){y(e,t,n);return}if(e.type===$.BYTE){n.writeByteArray(t);return}let r=t;r.length>0&&d(e)&&LM(),n.writeVarUint(r.length);for(let t of r)y(e,t,n)},x=(e,t)=>{let n=Object.getPrototypeOf(t);if(n!==Object.prototype&&n!==null)return e.fields;let r=[];for(let n of Object.getOwnPropertyNames(t)){let t=e.positions.get(n);t!==void 0&&r.push(t)}return r.sort((e,t)=>e-t).map(t=>e.fields[t])},S=(e,t,n)=>{for(let r of x(e,t)){if(r.isDeprecated)continue;let e=t[r.name];e!=null&&(n.writeVarUint(r.id),b(r,e,n))}n.writeVarUint(0)},C=(e,t,n)=>{if(e.kind===`MESSAGE`){S(e,t,n);return}for(let r of e.fields){if(r.isDeprecated)continue;let e=t[r.name];if(e==null)throw Error(`Missing required field `+OM(r.name));b(r,e,n)}};return{definitions:i,definition:c,read:p,skip:h,write:b,decode:_,encode:C}}function VM(e,t){let n=BM(e,t),r={ByteBuffer:DM,schema:n};for(let e of n.definitions){if(e.kind===`ENUM`){let t={};for(let[n,r]of e.values)t[n]=r,t[r]=n;r[e.name]=t;continue}r[`decode`+e.name]=t=>n.decode(e,t instanceof r.ByteBuffer?t:new r.ByteBuffer(t)),r[`encode`+e.name]=(t,i)=>{let a=i??new r.ByteBuffer;return n.encode(e,t,a),i?void 0:a.toUint8Array()}}return r}let HM=[`bool`,`byte`,`int`,`uint`,`float`,`string`,`int64`,`uint64`];function UM(e){let t=new Map;for(let n of e.definitions){let{name:e,line:r,column:i}=n;(HM.includes(e)||t.has(e))&&kM(`The type `+OM(e)+` is defined twice`,r,i),(e===`ByteBuffer`||e===`package`||e===`__proto__`)&&kM(`The type name `+OM(e)+` is reserved`,r,i),t.set(e,n)}for(let e of t.values())WM(e,t);let n=new Set,r=new Set;function i(e){if(!(e?.kind!==`STRUCT`||r.has(e))){n.has(e)&&kM(`Recursive nesting of `+OM(e.name)+` is not allowed`,e.line,e.column),n.add(e);for(let n of e.fields)!n.isArray&&n.type!==null&&i(t.get(n.type));n.delete(e),r.add(e)}}for(let e of t.values())i(e)}function WM(e,t){let n=new Set,r=new Set;for(let{name:i,type:a,value:o,line:s,column:c}of e.fields)i===`__proto__`&&kM(`Reserved field name `+OM(i),s,c),n.has(i)&&kM(`The field `+OM(i)+` is defined twice in `+OM(e.name),s,c),n.add(i),e.kind!==`ENUM`&&(a===null||!HM.includes(a)&&!t.has(a))&&kM(`Invalid type for field `+OM(i),s,c),e.kind===`MESSAGE`&&(o<=0&&kM(`The id for field `+OM(i)+` must be positive`,s,c),r.has(o)&&kM(`The id for field `+OM(i)+` is used twice`,s,c),r.add(o))}let GM=[`ENUM`,`STRUCT`,`MESSAGE`];function KM(e){let t=e instanceof DM?e:new DM(e),n=t.readVarUint(),r=[];for(let e=0;e<n;e++){let e=t.readString(),n=t.readByte();if(!Object.hasOwn(GM,n))throw Error(`Invalid Kiwi definition kind`);let i=t.readVarUint(),a=[];for(let e=0;e<i;e++){let e=t.readString(),r=t.readVarInt(),i=!!(t.readByte()&1),o=t.readVarUint();a.push({name:e,line:0,column:0,type:GM[n]===`ENUM`?null:r,isArray:i,isDeprecated:!1,value:o})}r.push({name:e,line:0,column:0,kind:GM[n],fields:a})}for(let e=0;e<n;e++){let t=r[e].fields;for(let e=0;e<t.length;e++){let n=t[e],i=n.type;if(i!==null&&i<0){if(~i>=HM.length)throw Error(`Invalid type `+i);n.type=HM[~i]}else{if(i!==null&&i>=r.length)throw Error(`Invalid type `+i);n.type=i===null?null:r[i].name}}}let i={package:null,definitions:r};return UM(i),i}function qM(e){let t=new DM,n=e.definitions,r={};t.writeVarUint(n.length);for(let e=0;e<n.length;e++)r[n[e].name]=e;for(let e=0;e<n.length;e++){let i=n[e];t.writeString(i.name),t.writeByte(GM.indexOf(i.kind)),t.writeVarUint(i.fields.length);for(let e=0;e<i.fields.length;e++){let n=i.fields[e],a=n.type===null?-1:HM.indexOf(n.type);t.writeString(n.name),t.writeVarInt(a===-1?r[n.type]:~a),t.writeByte(+!!n.isArray),t.writeVarUint(n.value)}}return t.toUint8Array()}let JM=/((?:-|\b)\d+\b|[=;{}]|\[\]|\[deprecated\]|\b[A-Za-z_][A-Za-z0-9_]*\b|\/\/.*|\s+)/g,YM=/^[A-Za-z_][A-Za-z0-9_]*$/,XM=/^\/\/.*|\s+$/,ZM=/^=$/,QM=/^$/,$M=/^;$/,eN=/^-?\d+$/,tN=/^\{$/,nN=/^\}$/,rN=/^\[\]$/,iN=/^enum$/,aN=/^struct$/,oN=/^message$/,sN=/^package$/,cN=/^\[deprecated\]$/;function lN(e){let t=e.split(JM),n=[],r=0,i=0;for(let e=0;e<t.length;e++){let a=t[e];e&1?XM.test(a)||n.push({text:a,line:i+1,column:r+1}):a!==``&&kM(`Syntax error `+OM(a),i+1,r+1);let o=a.split(`
`);o.length>1&&(r=0),i+=o.length-1,r+=o[o.length-1].length}return n.push({text:``,line:i,column:r}),n}function uN(e){function t(){return e[s]}function n(e){return e.test(t().text)?(s++,!0):!1}function r(e,r){if(!n(e)){let e=t();kM(`Expected `+r+` but found `+OM(e.text),e.line,e.column)}}function i(){let e=t();kM(`Unexpected token `+OM(e.text),e.line,e.column)}let a=[],o=null,s=0;for(n(sN)&&(o=t().text,r(YM,`identifier`),r($M,`";"`));s<e.length&&!n(QM);){let e=[],o;n(iN)?o=`ENUM`:n(aN)?o=`STRUCT`:n(oN)?o=`MESSAGE`:i();let s=t();for(r(YM,`identifier`),r(tN,`"{"`);!n(nN);){let i=null,a=!1,s=!1;o!==`ENUM`&&(i=t().text,r(YM,`identifier`),a=n(rN));let c=t();r(YM,`identifier`);let l=null;o!==`STRUCT`&&(r(ZM,`"="`),l=t(),r(eN,`integer`),(l.text|0)+``!==l.text&&kM(`Invalid integer `+OM(l.text),l.line,l.column));let u=t();n(cN)&&(o!==`MESSAGE`&&kM(`Cannot deprecate this field`,u.line,u.column),s=!0),r($M,`";"`),e.push({name:c.text,line:c.line,column:c.column,type:i,isArray:a,isDeprecated:s,value:l===null?e.length+1:l.text|0})}a.push({name:s.text,line:s.line,column:s.column,kind:o,fields:e})}return{package:o,definitions:a}}function dN(e){let t=uN(lN(e));return UM(t),t}function fN(e,t){let n=e.definitions.map(e=>({...e,fields:[...e.fields]})),r=new Map(n.map(e=>[e.name,e])),i=!1;for(let e of t.definitions){let t=r.get(e.name);if(!t){n.push(structuredClone(e)),i=!0;continue}if(t.kind!==e.kind||t.kind===`STRUCT`)continue;let a=new Set(t.fields.map(e=>e.name)),o=new Set(t.fields.map(e=>e.value));for(let n of e.fields)a.has(n.name)||o.has(n.value)||(t.fields.push({...n}),o.add(n.value),i=!0)}return i?{...e,definitions:n}:null}var pN=dN(`enum MessageType {
  JOIN_START = 0;
  NODE_CHANGES = 1;
  USER_CHANGES = 2;
  JOIN_END = 3;
  SIGNAL = 4;
  STYLE = 5;
  STYLE_SET = 6;
  JOIN_START_SKIP_RELOAD = 7;
  NOTIFY_SHOULD_UPGRADE = 8;
  UPGRADE_DONE = 9;
  UPGRADE_REFRESH = 10;
  SCENE_GRAPH_QUERY = 11;
  SCENE_GRAPH_REPLY = 12;
  DIFF = 13;
  CLIENT_BROADCAST = 14;
  JOIN_START_JOURNALED = 15;
  STREAM_START = 16;
  STREAM_END = 17;
  INTERACTIVE_SLIDE_CHANGE = 18;
  RECONNECT_SCENE_GRAPH_QUERY = 19;
  RECONNECT_SCENE_GRAPH_REPLY = 20;
  JOIN_END_INCREMENTAL_RECONNECT = 21;
  NODE_STATUS_CHANGE = 22;
  CLIENT_RENDERED = 23;
  BUZZ_APPROVAL_CHANGE = 24;
}

enum Axis {
  X = 0;
  Y = 1;
}

enum Access {
  READ_ONLY = 0;
  READ_WRITE = 1;
}

enum NodePhase {
  CREATED = 0;
  REMOVED = 1;
}

enum FrameUnits {
  PIXELS = 0;
  INCHES = 1;
  MM = 2;
  CM = 3;
}

enum WindingRule {
  NONZERO = 0;
  ODD = 1;
}

enum NodeType {
  NONE = 0;
  DOCUMENT = 1;
  CANVAS = 2;
  GROUP = 3;
  FRAME = 4;
  BOOLEAN_OPERATION = 5;
  VECTOR = 6;
  STAR = 7;
  LINE = 8;
  ELLIPSE = 9;
  RECTANGLE = 10;
  REGULAR_POLYGON = 11;
  ROUNDED_RECTANGLE = 12;
  TEXT = 13;
  SLICE = 14;
  SYMBOL = 15;
  INSTANCE = 16;
  STICKY = 17;
  SHAPE_WITH_TEXT = 18;
  CONNECTOR = 19;
  CODE_BLOCK = 20;
  WIDGET = 21;
  STAMP = 22;
  MEDIA = 23;
  HIGHLIGHT = 24;
  SECTION = 25;
  SECTION_OVERLAY = 26;
  WASHI_TAPE = 27;
  VARIABLE = 28;
  TABLE = 29;
  TABLE_CELL = 30;
  VARIABLE_SET = 31;
  SLIDE = 32;
  ASSISTED_LAYOUT = 33;
  INTERACTIVE_SLIDE_ELEMENT = 34;
  VARIABLE_OVERRIDE = 35;
  MODULE = 36;
  SLIDE_GRID = 37;
  SLIDE_ROW = 38;
  RESPONSIVE_SET = 39;
  CODE_COMPONENT = 40;
  TEXT_PATH = 41;
  CODE_INSTANCE = 42;
  CODE_LIBRARY = 43;
  CODE_FILE = 44;
  CODE_LAYER = 45;
  BRUSH = 46;
  MANAGED_STRING = 47;
  TRANSFORM = 48;
  CMS_RICH_TEXT = 49;
  REPEATER = 50;
  JSX = 51;
  EMBEDDED_PROTOTYPE = 52;
  REACT_FIBER = 53;
  RESPONSIVE_NODE_SET = 54;
  WEBPAGE = 55;
  KEYFRAME = 56;
  KEYFRAME_TRACK = 57;
  ANIMATION_PRESET_INSTANCE = 58;
  CODE_EMBED = 59;
  BINARY_FILE = 60;
  SPEC_BLOCK = 61;
  TOOL_INSTANCE = 62;
  CUSTOM_EFFECT_INSTANCE = 63;
  NATIVE_CODE_LAYER_INSTANCE = 64;
}

enum ShapeWithTextType {
  SQUARE = 0;
  ELLIPSE = 1;
  DIAMOND = 2;
  TRIANGLE_UP = 3;
  TRIANGLE_DOWN = 4;
  ROUNDED_RECTANGLE = 5;
  PARALLELOGRAM_RIGHT = 6;
  PARALLELOGRAM_LEFT = 7;
  ENG_DATABASE = 8;
  ENG_QUEUE = 9;
  ENG_FILE = 10;
  ENG_FOLDER = 11;
  TRAPEZOID = 12;
  PREDEFINED_PROCESS = 13;
  SHIELD = 14;
  DOCUMENT_SINGLE = 15;
  DOCUMENT_MULTIPLE = 16;
  MANUAL_INPUT = 17;
  HEXAGON = 18;
  CHEVRON = 19;
  PENTAGON = 20;
  OCTAGON = 21;
  STAR = 22;
  PLUS = 23;
  ARROW_LEFT = 24;
  ARROW_RIGHT = 25;
  SUMMING_JUNCTION = 26;
  OR = 27;
  SPEECH_BUBBLE = 28;
  INTERNAL_STORAGE = 29;
}

enum BlendMode {
  PASS_THROUGH = 0;
  NORMAL = 1;
  DARKEN = 2;
  MULTIPLY = 3;
  LINEAR_BURN = 4;
  COLOR_BURN = 5;
  LIGHTEN = 6;
  SCREEN = 7;
  LINEAR_DODGE = 8;
  COLOR_DODGE = 9;
  OVERLAY = 10;
  SOFT_LIGHT = 11;
  HARD_LIGHT = 12;
  DIFFERENCE = 13;
  EXCLUSION = 14;
  HUE = 15;
  SATURATION = 16;
  COLOR = 17;
  LUMINOSITY = 18;
  UNSET = 19;
}

enum PaintType {
  SOLID = 0;
  GRADIENT_LINEAR = 1;
  GRADIENT_RADIAL = 2;
  GRADIENT_ANGULAR = 3;
  GRADIENT_DIAMOND = 4;
  IMAGE = 5;
  EMOJI = 6;
  VIDEO = 7;
  PATTERN = 8;
  NOISE = 9;
  CUSTOM = 10;
}

enum ImageScaleMode {
  STRETCH = 0;
  FIT = 1;
  FILL = 2;
  TILE = 3;
}

enum EffectType {
  INNER_SHADOW = 0;
  DROP_SHADOW = 1;
  FOREGROUND_BLUR = 2;
  BACKGROUND_BLUR = 3;
  REPEAT = 4;
  SYMMETRY = 5;
  GRAIN = 6;
  NOISE = 7;
  GLASS = 8;
  CUSTOM = 9;
}

enum TextCase {
  ORIGINAL = 0;
  UPPER = 1;
  LOWER = 2;
  TITLE = 3;
  SMALL_CAPS = 4;
  SMALL_CAPS_FORCED = 5;
}

enum TextDecoration {
  NONE = 0;
  UNDERLINE = 1;
  STRIKETHROUGH = 2;
}

enum TextDecorationStyle {
  SOLID = 0;
  DOTTED = 1;
  WAVY = 2;
}

enum LeadingTrim {
  NONE = 0;
  CAP_HEIGHT = 1;
}

enum NumberUnits {
  RAW = 0;
  PIXELS = 1;
  PERCENT = 2;
}

enum ConstraintType {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  STRETCH = 3;
  SCALE = 4;
  FIXED_MIN = 5;
  FIXED_MAX = 6;
}

enum StrokeAlign {
  CENTER = 0;
  INSIDE = 1;
  OUTSIDE = 2;
  OFFSET = 3;
}

enum StrokeCap {
  NONE = 0;
  ROUND = 1;
  SQUARE = 2;
  ARROW_LINES = 3;
  ARROW_EQUILATERAL = 4;
  DIAMOND_FILLED = 5;
  TRIANGLE_FILLED = 6;
  HIGHLIGHT = 7;
  WASHI_TAPE_1 = 8;
  WASHI_TAPE_2 = 9;
  WASHI_TAPE_3 = 10;
  WASHI_TAPE_4 = 11;
  WASHI_TAPE_5 = 12;
  WASHI_TAPE_6 = 13;
  CIRCLE_FILLED = 14;
  ERD_ZERO_OR_ONE = 15;
  ERD_EXACTLY_ONE = 16;
  ERD_ZERO_OR_MORE = 17;
  ERD_ONE_OR_MORE = 18;
  ERD_ONE = 19;
  ERD_MANY = 20;
}

enum StrokeJoin {
  MITER = 0;
  BEVEL = 1;
  ROUND = 2;
}

enum BooleanOperation {
  UNION = 0;
  INTERSECT = 1;
  SUBTRACT = 2;
  XOR = 3;
}

enum TextAlignHorizontal {
  LEFT = 0;
  CENTER = 1;
  RIGHT = 2;
  JUSTIFIED = 3;
}

enum TextAlignVertical {
  TOP = 0;
  CENTER = 1;
  BOTTOM = 2;
}

enum MouseCursor {
  DEFAULT = 0;
  CROSSHAIR = 1;
  EYEDROPPER = 2;
  HAND = 3;
  PAINT_BUCKET = 4;
  PEN = 5;
  PENCIL = 6;
  MARKER = 7;
  ERASER = 8;
  HIGHLIGHTER = 9;
  LASSO = 10;
}

enum VectorMirror {
  NONE = 0;
  ANGLE = 1;
  ANGLE_AND_LENGTH = 2;
}

enum DashMode {
  CLIP = 0;
  STRETCH = 1;
}

message GeoBundleParam {
  uint key = 1;
  float number = 2;
  Vector vector = 3;
  Color color = 4;
  GUID node = 5;
  float[] numbers = 6;
  uint integer = 7;
  uint64 big = 8;
  bool flag = 9;
  string text = 10;
}

message GeoBundleColumn {
  uint key = 1;
  float[] numbers = 2;
  uint[] integers = 3;
  GUID[] guids = 4;
}

message GeoBundleOpRow {
  uint kind = 1;
  uint[] inputs = 2;
  GUID id = 3;
  bool disabled = 4;
  GeoBundleParam[] params = 5;
  GeoBundleColumn[] columns = 6;
}

message GeoBundleHead {
  GUID id = 1;
  GeoBundleParam[] params = 2;
}

message GeoBundleLayerRow {
  uint kind = 1;
  GUID id = 2;
  uint geoIndex = 3;
  uint paintIndex = 4;
  GeoBundleParam[] params = 5;
  GeoBundleHead[] heads = 6;
  GeoBundleColumn[] records = 7;
}

message GeoBundleTable {
  uint kind = 1;
  GUID id = 2;
  GeoBundleColumn[] columns = 3;
}

message GeoBundle {
  GeoBundleOpRow[] ops = 1;
  GeoBundleLayerRow[] layers = 2;
  GeoBundleTable[] tables = 3;
}

message GeoBundleParamBinding {
  GUID targetId = 1;
  uint paramKey = 2;
  uint component = 3;
  VariableData varValue = 4;
}

enum ImageType {
  PNG = 0;
  JPEG = 1;
  SVG = 2;
  PDF = 3;
  MP4 = 4;
  GIF = 5;
  WEBM = 6;
  LOTTIE = 7;
  DOTLOTTIE = 8;
}

enum ExportConstraintType {
  CONTENT_SCALE = 0;
  CONTENT_WIDTH = 1;
  CONTENT_HEIGHT = 2;
}

enum LayoutGridType {
  MIN = 0;
  CENTER = 1;
  STRETCH = 2;
  MAX = 3;
}

enum LayoutGridPattern {
  STRIPES = 0;
  GRID = 1;
}

enum TextAutoResize {
  NONE = 0;
  WIDTH_AND_HEIGHT = 1;
  HEIGHT = 2;
}

enum TextTruncation {
  DISABLED = 0;
  ENDING = 1;
}

enum TextWrapStyle {
  AUTO = 0;
  BALANCE = 1;
  PRETTY = 2;
}

enum StyleSetType {
  PERSONAL = 0;
  TEAM = 1;
  CUSTOM = 2;
  FREQUENCY = 3;
  TEMPORARY = 4;
}

enum StyleSetContentType {
  SOLID = 0;
  GRADIENT = 1;
  IMAGE = 2;
}

enum StackMode {
  NONE = 0;
  HORIZONTAL = 1;
  VERTICAL = 2;
  GRID = 3;
}

enum StackAlign {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  BASELINE = 3;
}

enum StackCounterAlign {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  STRETCH = 3;
  AUTO = 4;
  BASELINE = 5;
}

enum StackJustify {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  SPACE_EVENLY = 3;
  SPACE_BETWEEN = 4;
  SPACE_AROUND = 5;
  SPACE_EVENLY_CSS = 6;
}

enum GridChildAlign {
  AUTO = 0;
  MIN = 1;
  CENTER = 2;
  MAX = 3;
}

enum GridAutoTracks {
  NONE = 0;
  ROWS = 1;
}

enum StackSize {
  FIXED = 0;
  RESIZE_TO_FIT = 1;
  RESIZE_TO_FIT_WITH_IMPLICIT_SIZE = 2;
}

enum StackPositioning {
  AUTO = 0;
  ABSOLUTE = 1;
}

enum StackWrap {
  NO_WRAP = 0;
  WRAP = 1;
}

enum StackCounterAlignContent {
  AUTO = 0;
  SPACE_BETWEEN = 1;
  STRETCH = 2;
}

enum ConnectionType {
  NONE = 0;
  INTERNAL_NODE = 1;
  URL = 2;
  BACK = 3;
  CLOSE = 4;
  SET_VARIABLE = 5;
  UPDATE_MEDIA_RUNTIME = 6;
  CONDITIONAL = 7;
  SET_VARIABLE_MODE = 8;
  OBJECT_ANIMATION = 9;
  UPDATE_ANIMATION_TIMELINE_STATE = 10;
}

enum InteractionType {
  ON_CLICK = 0;
  AFTER_TIMEOUT = 1;
  MOUSE_IN = 2;
  MOUSE_OUT = 3;
  ON_HOVER = 4;
  MOUSE_DOWN = 5;
  MOUSE_UP = 6;
  ON_PRESS = 7;
  NONE = 8;
  DRAG = 9;
  ON_KEY_DOWN = 10;
  ON_VOICE = 11;
  ON_MEDIA_HIT = 12;
  ON_MEDIA_END = 13;
  MOUSE_ENTER = 14;
  MOUSE_LEAVE = 15;
}

enum TransitionType {
  INSTANT_TRANSITION = 0;
  DISSOLVE = 1;
  FADE = 2;
  SLIDE_FROM_LEFT = 3;
  SLIDE_FROM_RIGHT = 4;
  SLIDE_FROM_TOP = 5;
  SLIDE_FROM_BOTTOM = 6;
  PUSH_FROM_LEFT = 7;
  PUSH_FROM_RIGHT = 8;
  PUSH_FROM_TOP = 9;
  PUSH_FROM_BOTTOM = 10;
  MOVE_FROM_LEFT = 11;
  MOVE_FROM_RIGHT = 12;
  MOVE_FROM_TOP = 13;
  MOVE_FROM_BOTTOM = 14;
  SLIDE_OUT_TO_LEFT = 15;
  SLIDE_OUT_TO_RIGHT = 16;
  SLIDE_OUT_TO_TOP = 17;
  SLIDE_OUT_TO_BOTTOM = 18;
  MOVE_OUT_TO_LEFT = 19;
  MOVE_OUT_TO_RIGHT = 20;
  MOVE_OUT_TO_TOP = 21;
  MOVE_OUT_TO_BOTTOM = 22;
  MAGIC_MOVE = 23;
  SMART_ANIMATE = 24;
  SCROLL_ANIMATE = 25;
}

enum EasingType {
  IN_CUBIC = 0;
  OUT_CUBIC = 1;
  INOUT_CUBIC = 2;
  LINEAR = 3;
  IN_BACK_CUBIC = 4;
  OUT_BACK_CUBIC = 5;
  INOUT_BACK_CUBIC = 6;
  CUSTOM_CUBIC = 7;
  SPRING = 8;
  GENTLE_SPRING = 9;
  CUSTOM_SPRING = 10;
  SPRING_PRESET_ONE = 11;
  SPRING_PRESET_TWO = 12;
  SPRING_PRESET_THREE = 13;
  HOLD = 14;
  EASE_IN = 15;
}

enum TextElementGrouping {
  CHARACTER = 0;
  CHARACTER_NO_WHITESPACE = 1;
  WORD = 2;
  LINE = 3;
  PARAGRAPH = 4;
}

enum TextElementDelayOrder {
  LEFT_RIGHT = 0;
  RIGHT_LEFT = 1;
  CENTER_OUT = 2;
  RANDOM = 3;
}

enum TextElementTransformOriginMode {
  MATCH = 0;
  CHARACTER = 1;
  WORD = 2;
  LINE = 3;
  PARAGRAPH = 4;
}

enum ScrollDirection {
  NONE = 0;
  HORIZONTAL = 1;
  VERTICAL = 2;
  BOTH = 3;
}

enum ScrollContractedState {
  EXPANDED = 0;
  CONTRACTED = 1;
}

struct GUID {
  uint sessionID;
  uint localID;
}

struct Color {
  float r;
  float g;
  float b;
  float a;
}

struct Vector {
  float x;
  float y;
}

struct Rect {
  float x;
  float y;
  float w;
  float h;
}

struct ColorStop {
  Color color;
  float position;
}

message ColorStopVar {
  Color color = 1;
  VariableData colorVar = 2;
  float position = 3;
  AuthoredColor authoredColor = 4;
}

enum ColorSpace {
  DEFAULT = 0;
  SRGB = 1;
  DISPLAY_P3 = 2;
  HSL = 3;
  HSB = 4;
  OKLAB = 5;
  OKLCH = 6;
  CMYK = 7;
}

message AuthoredColor {
  ColorSpace space = 1;
  float c0 = 2;
  float c1 = 3;
  float c2 = 4;
  float c3 = 5;
  float c4 = 6;
  AuthoredColor spotFallbackColor = 7;
}

message AuthoredColorStop {
  AuthoredColor authoredColor = 1;
  float position = 2;
}

struct Matrix {
  float m00;
  float m01;
  float m02;
  float m10;
  float m11;
  float m12;
}

struct ParentIndex {
  GUID guid;
  string position;
}

struct Number {
  float value;
  NumberUnits units;
}

struct FontName {
  string family;
  string style;
  string postscript;
}

enum FontVariantNumericFigure {
  NORMAL = 0;
  LINING = 1;
  OLDSTYLE = 2;
}

enum FontVariantNumericSpacing {
  NORMAL = 0;
  PROPORTIONAL = 1;
  TABULAR = 2;
}

enum FontVariantNumericFraction {
  NORMAL = 0;
  DIAGONAL = 1;
  STACKED = 2;
}

enum FontVariantCaps {
  NORMAL = 0;
  SMALL = 1;
  ALL_SMALL = 2;
  PETITE = 3;
  ALL_PETITE = 4;
  UNICASE = 5;
  TITLING = 6;
}

enum FontVariantPosition {
  NORMAL = 0;
  SUB = 1;
  SUPER = 2;
}

enum FontStyle {
  NORMAL = 0;
  ITALIC = 1;
}

enum SemanticWeight {
  NORMAL = 0;
  BOLD = 1;
}

enum SemanticItalic {
  NORMAL = 0;
  ITALIC = 1;
}

enum CodeSnapshotState {
  INITIAL = 0;
  SNAPSHOTTING = 1;
  OK = 2;
  SNAPSHOT_ERROR = 3;
  LLM_IN_PROGRESS = 4;
  STALE = 5;
  BUILD_ERROR = 6;
}

enum CachedPreviewStatus {
  UNKNOWN = 0;
  PENDING = 1;
  COMPLETE = 2;
  FAILED = 3;
  ERROR = 4;
}

enum SnapshotCaptureMode {
  FULL = 0;
  PARTIAL = 1;
}

message CodeSourceInfo {
  string originReferenceId = 1;
  GUID originNodeId = 2;
  GUID linkedSnapshotId = 3;
  SnapshotCaptureMode captureMode = 4;
  string sourceBlobRef = 5;
  string sourceElementId = 6;
}

enum CodeObjectType {
  WEB_LAYER = 0;
  WEB_INTERACTION = 1;
  NATIVE_LAYER = 2;
  ANIMATION_PRESET = 3;
  TOOL = 4;
  CUSTOM_EFFECT = 5;
  PLUGIN = 6;
  WEB_LAYER_GENERIC = 7;
  CUSTOM_FILL = 8;
}

message CustomToolArtifactRef {
  string customToolId = 1;
  string customToolVersion = 2;
  string publishedCustomToolId = 3;
  string publishedCustomToolVersionId = 4;
}

enum LockMode {
  NONE = 0;
  ALL = 1;
  BACKGROUND_ONLY = 2;
}

enum OpenTypeFeature {
  PCAP = 0;
  C2PC = 1;
  CASE = 2;
  CPSP = 3;
  TITL = 4;
  UNIC = 5;
  ZERO = 6;
  SINF = 7;
  ORDN = 8;
  AFRC = 9;
  DNOM = 10;
  NUMR = 11;
  LIGA = 12;
  CLIG = 13;
  DLIG = 14;
  HLIG = 15;
  RLIG = 16;
  AALT = 17;
  CALT = 18;
  RCLT = 19;
  SALT = 20;
  RVRN = 21;
  VERT = 22;
  SWSH = 23;
  CSWH = 24;
  NALT = 25;
  CCMP = 26;
  STCH = 27;
  HIST = 28;
  SIZE = 29;
  ORNM = 30;
  ITAL = 31;
  RAND = 32;
  DTLS = 33;
  FLAC = 34;
  MGRK = 35;
  SSTY = 36;
  KERN = 37;
  FWID = 38;
  HWID = 39;
  HALT = 40;
  TWID = 41;
  QWID = 42;
  PWID = 43;
  JUST = 44;
  LFBD = 45;
  OPBD = 46;
  RTBD = 47;
  PALT = 48;
  PKNA = 49;
  LTRA = 50;
  LTRM = 51;
  RTLA = 52;
  RTLM = 53;
  ABRV = 54;
  ABVM = 55;
  ABVS = 56;
  VALT = 57;
  VHAL = 58;
  BLWF = 59;
  BLWM = 60;
  BLWS = 61;
  AKHN = 62;
  CJCT = 63;
  CFAR = 64;
  CPCT = 65;
  CURS = 66;
  DIST = 67;
  EXPT = 68;
  FALT = 69;
  FINA = 70;
  FIN2 = 71;
  FIN3 = 72;
  HALF = 73;
  HALN = 74;
  HKNA = 75;
  HNGL = 76;
  HOJO = 77;
  INIT = 78;
  ISOL = 79;
  JP78 = 80;
  JP83 = 81;
  JP90 = 82;
  JP04 = 83;
  LJMO = 84;
  LOCL = 85;
  MARK = 86;
  MEDI = 87;
  MED2 = 88;
  MKMK = 89;
  NLCK = 90;
  NUKT = 91;
  PREF = 92;
  PRES = 93;
  VPAL = 94;
  PSTF = 95;
  PSTS = 96;
  RKRF = 97;
  RPHF = 98;
  RUBY = 99;
  SMPL = 100;
  TJMO = 101;
  TNAM = 102;
  TRAD = 103;
  VATU = 104;
  VJMO = 105;
  VKNA = 106;
  VKRN = 107;
  VRTR = 108;
  VRT2 = 109;
  SS01 = 110;
  SS02 = 111;
  SS03 = 112;
  SS04 = 113;
  SS05 = 114;
  SS06 = 115;
  SS07 = 116;
  SS08 = 117;
  SS09 = 118;
  SS10 = 119;
  SS11 = 120;
  SS12 = 121;
  SS13 = 122;
  SS14 = 123;
  SS15 = 124;
  SS16 = 125;
  SS17 = 126;
  SS18 = 127;
  SS19 = 128;
  SS20 = 129;
  CV01 = 130;
  CV02 = 131;
  CV03 = 132;
  CV04 = 133;
  CV05 = 134;
  CV06 = 135;
  CV07 = 136;
  CV08 = 137;
  CV09 = 138;
  CV10 = 139;
  CV11 = 140;
  CV12 = 141;
  CV13 = 142;
  CV14 = 143;
  CV15 = 144;
  CV16 = 145;
  CV17 = 146;
  CV18 = 147;
  CV19 = 148;
  CV20 = 149;
  CV21 = 150;
  CV22 = 151;
  CV23 = 152;
  CV24 = 153;
  CV25 = 154;
  CV26 = 155;
  CV27 = 156;
  CV28 = 157;
  CV29 = 158;
  CV30 = 159;
  CV31 = 160;
  CV32 = 161;
  CV33 = 162;
  CV34 = 163;
  CV35 = 164;
  CV36 = 165;
  CV37 = 166;
  CV38 = 167;
  CV39 = 168;
  CV40 = 169;
  CV41 = 170;
  CV42 = 171;
  CV43 = 172;
  CV44 = 173;
  CV45 = 174;
  CV46 = 175;
  CV47 = 176;
  CV48 = 177;
  CV49 = 178;
  CV50 = 179;
  CV51 = 180;
  CV52 = 181;
  CV53 = 182;
  CV54 = 183;
  CV55 = 184;
  CV56 = 185;
  CV57 = 186;
  CV58 = 187;
  CV59 = 188;
  CV60 = 189;
  CV61 = 190;
  CV62 = 191;
  CV63 = 192;
  CV64 = 193;
  CV65 = 194;
  CV66 = 195;
  CV67 = 196;
  CV68 = 197;
  CV69 = 198;
  CV70 = 199;
  CV71 = 200;
  CV72 = 201;
  CV73 = 202;
  CV74 = 203;
  CV75 = 204;
  CV76 = 205;
  CV77 = 206;
  CV78 = 207;
  CV79 = 208;
  CV80 = 209;
  CV81 = 210;
  CV82 = 211;
  CV83 = 212;
  CV84 = 213;
  CV85 = 214;
  CV86 = 215;
  CV87 = 216;
  CV88 = 217;
  CV89 = 218;
  CV90 = 219;
  CV91 = 220;
  CV92 = 221;
  CV93 = 222;
  CV94 = 223;
  CV95 = 224;
  CV96 = 225;
  CV97 = 226;
  CV98 = 227;
  CV99 = 228;
}

struct ExportConstraint {
  ExportConstraintType type;
  float value;
}

struct GUIDMapping {
  GUID from;
  GUID to;
}

struct Blob {
  byte[] bytes;
}

message Image {
  byte[] hash = 1;
  string name = 2;
  uint dataBlob = 3;
}

message Video {
  byte[] hash = 1;
  string s3Url = 2;
}

message PasteSource {
  string srcFile = 1;
  GUID srcNode = 2;
}

message WeaveConnection {
  string workflowId = 1;
  string nodeId = 2;
}

message WeaveLayerConnection {
  string weaveVariableId = 1;
  string paintId = 2;
}

struct FilterColorAdjust {
  float tint;
  float shadows;
  float highlights;
  float detail;
  float exposure;
  float vignette;
  float temperature;
  float vibrance;
}

message PaintFilterMessage {
  float tint = 1;
  float shadows = 2;
  float highlights = 3;
  float detail = 4;
  float exposure = 5;
  float vignette = 6;
  float temperature = 7;
  float vibrance = 8;
  float contrast = 9;
  float brightness = 10;
}

message Paint {
  PaintType type = 1;
  Color color = 2;
  float opacity = 3;
  bool visible = 4;
  BlendMode blendMode = 5;
  ColorStop[] stops = 6;
  Matrix transform = 7;
  Image image = 8;
  Image imageThumbnail = 9;
  Image animatedImage = 16;
  uint animationFrame = 17;
  ImageScaleMode imageScaleMode = 10;
  bool imageShouldColorManage = 22;
  float rotation = 11;
  float scale = 12;
  FilterColorAdjust filterColorAdjust = 13;
  PaintFilterMessage paintFilter = 14;
  uint[] emojiCodePoints = 15;
  Video video = 18;
  VideoFillPlayback videoFillPlayback = 47;
  uint originalImageWidth = 19;
  uint originalImageHeight = 20;
  VariableData opacityVar = 38;
  VariableData colorVar = 21;
  VariableData imageVar = 31;
  ColorStopVar[] stopsVar = 23;
  VariableData gradientVar = 43;
  VariableData paintVar = 46;
  string thumbHashBase64 = 24;
  byte[] thumbHash = 25;
  GUID sourceNodeId = 26;
  float spacing = 27;
  Vector patternSpacing = 37;
  PatternTileType patternTileType = 28;
  PatternAlignment verticalAlignment = 29;
  PatternAlignment horizontalAlignment = 30;
  GUID id = 32;
  string altText = 33;
  NoiseType noiseType = 34;
  float density = 35;
  Vector noiseSize = 36;
  CodeComponentId customEffectId = 39;
  ComponentPropAssignment[] componentPropAssignments = 40;
  TimingInfo timingInfo = 48;
  InterpolationColorSpace interpolationColorSpace = 41;
  InterpolationHueMethod interpolationHueMethod = 42;
  AuthoredColor authoredColor = 44;
  AuthoredColorStop[] authoredStops = 45;
}

enum InterpolationColorSpace {
  DEFAULT = 0;
  OKLAB = 1;
  OKLCH = 2;
  HSL = 3;
  SRGB_LINEAR = 4;
}

enum InterpolationHueMethod {
  SHORTER = 0;
  LONGER = 1;
  INCREASING = 2;
  DECREASING = 3;
}

enum NoiseType {
  MULTITONE = 0;
  MONOTONE = 1;
  DUOTONE = 2;
}

enum PatternTileType {
  RECTANGULAR = 0;
  HORIZONTAL_HEXAGONAL = 1;
  VERTICAL_HEXAGONAL = 2;
}

enum PatternAlignment {
  START = 0;
  CENTER = 1;
  END = 2;
}

message FontMetaData {
  FontName key = 1;
  float fontLineHeight = 2;
  byte[] fontDigest = 3;
  FontStyle fontStyle = 4;
  int fontWeight = 5;
}

message FontVariation {
  uint axisTag = 1;
  string axisName = 2;
  float value = 3;
}

message TextData {
  string characters = 1;
  uint[] characterStyleIDs = 2;
  NodeChange[] styleOverrideTable = 3;
  TextLineData[] lines = 12;
  uint layoutVersion = 8;
  FontName[] fallbackFonts = 10;
  float minContentHeight = 17;
  Vector layoutSize = 4;
  Baseline[] baselines = 5;
  Glyph[] glyphs = 6;
  Decoration[] decorations = 7;
  Blockquote[] blockquotes = 16;
  FontMetaData[] fontMetaData = 9;
  HyperlinkBox[] hyperlinkBoxes = 11;
  int truncationStartIndex = 13;
  float truncatedHeight = 14;
  float[] logicalIndexToCharacterOffsetMap = 15;
  MentionBox[] mentionBoxes = 18;
  DerivedTextLineData[] derivedLines = 19;
}

message DerivedLayoutData {
  float width = 1;
  float height = 2;
}

message DerivedTextData {
  Vector layoutSize = 1;
  Baseline[] baselines = 2;
  Glyph[] glyphs = 3;
  Decoration[] decorations = 4;
  Blockquote[] blockquotes = 5;
  FontMetaData[] fontMetaData = 6;
  HyperlinkBox[] hyperlinkBoxes = 7;
  int truncationStartIndex = 8;
  float truncatedHeight = 9;
  float[] logicalIndexToCharacterOffsetMap = 10;
  MentionBox[] mentionBoxes = 11;
  DerivedTextLineData[] derivedLines = 12;
  ChecklistMarker[] checklistMarkers = 13;
}

message HyperlinkBox {
  Rect bounds = 1;
  string url = 2;
  GUID guid = 3;
  CMSItemPageTarget cmsTarget = 5;
  bool openInNewTab = 6;
  int hyperlinkID = 4;
}

message MentionBox {
  Rect bounds = 1;
  uint startIndex = 2;
  uint endIndex = 3;
  bool isValid = 4;
  uint mentionKey = 5;
}

message Baseline {
  Vector position = 1;
  float width = 2;
  float lineY = 3;
  float lineHeight = 4;
  float lineAscent = 7;
  float ignoreLeadingTrim = 8;
  uint firstCharacter = 5;
  uint endCharacter = 6;
}

message Glyph {
  uint commandsBlob = 1;
  Vector position = 2;
  uint styleID = 3;
  float fontSize = 4;
  uint firstCharacter = 5;
  float advance = 6;
  uint[] emojiCodePoints = 7;
  EmojiImageSet emojiImageSet = 8;
  float rotation = 9;
}

message Decoration {
  Rect[] rects = 1;
  uint styleID = 2;
}

message Blockquote {
  Rect verticalBar = 1;
  Rect quoteMarkBounds = 2;
  uint styleID = 3;
}

message ChecklistMarker {
  Rect bounds = 1;
  uint styleID = 2;
  uint lineIndex = 3;
  bool isChecked = 4;
}

message VectorData {
  uint vectorNetworkBlob = 1;
  Vector normalizedSize = 2;
  NodeChange[] styleOverrideTable = 3;
}

message TextPathStart {
  float tValue = 1;
  bool forward = 2;
}

message GUIDPath {
  GUID[] guids = 1;
}

message SymbolData {
  GUID symbolID = 1;
  NodeChange[] symbolOverrides = 2;
  float uniformScaleFactor = 3;
}

message GUIDPathMapping {
  GUID id = 1;
  GUIDPath path = 2;
}

message DerivedBreakpointData {
  NodeChange[] overrides = 1;
}

message NodeGenerationData {
  NodeChange[] overrides = 1;
  bool useFineGrainedSyncing = 2;
  NodeChange[] diffOnlyRemovals = 3;
}

message DerivedImmutableFrameData {
  NodeChange[] overrides = 1;
  uint version = 2;
}

message JsxData {
  NodeChange[] overrides = 1;
}

message DerivedJsxData {
  NodeChange[] overrides = 1;
}

message AssetIdMap {
  AssetIdEntry[] entries = 1;
}

message AssetIdEntry {
  string assetKey = 1;
  AssetId assetId = 2;
}

message AssetRef {
  string key = 1;
  string version = 2;
}

message AssetId {
  GUID guid = 1;
  AssetRef assetRef = 2;
  StateGroupId stateGroupId = 3;
  StyleId styleId = 4;
  SymbolId symbolId = 5;
  VariableID variableId = 6;
  VariableSetID variableSetId = 7;
}

message StateGroupId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message StyleId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message SymbolId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message VariableID {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message VariableOverrideId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message VariableSetID {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ModuleId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ResponsiveSetId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message WebpageId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ThemeID {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CodeLibraryId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CodeFileId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CodeComponentId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CanvasNodeId {
  GUID guid = 1;
  SymbolId symbolId = 2;
  StateGroupId stateGroupId = 3;
}

struct IndexRange {
  uint startIndex;
  uint endIndexExclusive;
}

struct CollaborativeTextOpID {
  uint sessionID;
  uint counterID;
}

enum CollaborativeTextOpType {
  INSERT = 0;
  DELETE = 1;
}

message CollaborativeTextStrippedOpRunWithIDs {
  CollaborativeTextOpID firstId = 1;
  uint runLength = 2;
  CollaborativeTextOpID[] parentIds = 3;
  CollaborativeTextOpID[] rebasedOnOpIds = 4;
}

message CollaborativeTextStrippedOpRunWithLoc {
  CollaborativeTextOpType type = 1;
  IndexRange range = 2;
  bool rangeShouldBeIteratedInReverse = 3;
  IndexRange contentBytesInBuffer = 4;
  IndexRange rebasedRange = 5;
}

message CollaborativeTextOpRun {
  CollaborativeTextOpID id = 1;
  CollaborativeTextOpID[] parentIds = 2;
  CollaborativeTextOpType type = 3;
  IndexRange range = 4;
  bool rangeShouldBeIteratedInReverse = 5;
  string content = 6;
  CollaborativeTextOpID[] rebasedOnOpIds = 7;
  IndexRange rebasedRange = 8;
}

message CollaborativePlainText {
  CollaborativeTextStrippedOpRunWithIDs[] historyOpsWithIds = 1;
  CollaborativeTextStrippedOpRunWithLoc[] historyOpsWithLoc = 2;
  byte[] historyStringContentBuffer = 3;
  CollaborativeTextOpRun[] changesToAppend = 4;
  string snapshotText = 5;
  CollaborativeTextOpID[] snapshotVersion = 6;
  string resolvedDiscoveryPipelineText = 7;
}

message CollaborativeTextSelection {
  GUID node = 1;
  uint field = 2;
  IndexRange selectedRange = 3;
  bool caretAtFront = 4;
  CollaborativeTextOpID[] textVersion = 5;
}

message ResponsiveTextStyleVariant {
  float minWidth = 1;
  NodeChange fields = 2;
  VariableData variableFontSize = 3;
  VariableData variableLineHeight = 4;
  VariableData variableLetterSpacing = 5;
  VariableData variableParagraphSpacing = 6;
  string name = 7;
}

enum FlappType {
  POLL = 0;
  EMBED = 1;
  FACEPILE = 2;
  ALIGNMENT = 3;
  YOUTUBE = 4;
}

message SlideThemeProps {
  string themeVersion = 1;
  VariableSetID variableSetId = 2;
  StyleId[] textStyleIds = 3;
  bool isTextColorManuallySelected = 4;
  bool isBorderColorManuallySelected = 5;
  AssetRef subscribedThemeRef = 6;
  uint schemaVersion = 7;
  bool isGeneratedFromDesign = 8;
}

message SlideThemeMap {
  SlideThemeMapEntry[] entries = 1;
}

message SlideThemeMapEntry {
  ThemeID themeId = 1;
  SlideThemeProps themeProps = 2;
}

message SharedSymbolReference {
  string fileKey = 1;
  GUID symbolID = 2;
  string versionHash = 3;
  GUIDPathMapping[] guidPathMappings = 4;
  byte[] bytes = 5;
  GUIDMapping[] libraryGUIDToSubscribingGUID = 6;
  string componentKey = 7;
  GUIDPathMapping[] unflatteningMappings = 8;
  bool isUnflattened = 9;
}

message SharedComponentMasterData {
  string componentKey = 1;
  GUIDPathMapping[] publishingGUIDPathToTeamLibraryGUID = 2;
  bool isUnflattened = 3;
}

message InstanceOverrideStash {
  GUIDPath overridePathOfSwappedInstance = 1;
  string componentKey = 2;
  NodeChange[] overrides = 3;
}

message InstanceOverrideStashV2 {
  GUIDPath overridePathOfSwappedInstance = 1;
  GUID localSymbolID = 2;
  NodeChange[] overrides = 3;
}

message ImportedCodeFileEntry {
  CodeFileId codeFileId = 1;
}

message ImportedCodeFiles {
  ImportedCodeFileEntry[] entries = 1;
}

enum BlurOpType {
  NORMAL = 0;
  PROGRESSIVE = 1;
}

enum RepeatType {
  LINEAR = 0;
  RADIAL = 1;
}

enum UnitType {
  PIXELS = 0;
  RELATIVE = 1;
}

enum RepeatOrder {
  FORWARD = 0;
  REVERSE = 1;
}

enum EffectAxis {
  X = 0;
  Y = 1;
  X_AND_Y = 2;
}

message Effect {
  EffectType type = 1;
  Vector offset = 3;
  float radius = 4;
  bool visible = 5;
  BlendMode blendMode = 6;
  float spread = 7;
  bool showShadowBehindNode = 8;
  VariableData radiusVar = 9;
  VariableData colorVar = 10;
  VariableData spreadVar = 11;
  VariableData xVar = 12;
  VariableData yVar = 13;
  uint count = 14;
  RepeatType repeatType = 15;
  EffectAxis axis = 16;
  UnitType unitType = 17;
  RepeatOrder order = 18;
  BlurOpType blurOpType = 19;
  Vector startOffset = 20;
  Vector endOffset = 28;
  float startRadius = 21;
  Color color = 2;
  Color secondaryColor = 24;
  AuthoredColor authoredColor = 56;
  AuthoredColor secondaryAuthoredColor = 57;
  Vector noiseSize = 22;
  uint seed = 29;
  bool clipToShape = 23;
  float density = 25;
  NoiseType noiseType = 26;
  float opacity = 27;
  float refractionRadius = 30;
  float specularAngle = 31;
  float specularIntensity = 32;
  float bevelSize = 33;
  float chromaticAberration = 34;
  float reflectionDistance = 35;
  float refractionIntensity = 36;
  VariableData refractionRadiusVar = 37;
  VariableData specularAngleVar = 38;
  VariableData specularIntensityVar = 39;
  VariableData chromaticAberrationVar = 40;
  VariableData splayVar = 41;
  VariableData refractionIntensityVar = 42;
  CodeComponentId customEffectId = 43;
  ComponentPropAssignment[] componentPropAssignments = 44;
  TimingInfo timingInfo = 58;
  bool customEffectUseBackdrop = 59;
  VariableData startRadiusVar = 45;
  VariableData startOffsetXVar = 46;
  VariableData startOffsetYVar = 47;
  VariableData endOffsetXVar = 48;
  VariableData endOffsetYVar = 49;
  VariableData noiseSizeXVar = 50;
  VariableData noiseSizeYVar = 51;
  VariableData densityVar = 52;
  VariableData effectOpacityVar = 53;
  VariableData secondaryColorVar = 54;
  GUID id = 55;
}

enum TransformModifierType {
  REPEAT = 0;
  SYMMETRY = 1;
  SKEW = 2;
}

message TransformModifier {
  TransformModifierType type = 1;
  Vector offset = 2;
  bool visible = 3;
  uint count = 4;
  RepeatType repeatType = 5;
  EffectAxis axis = 6;
  UnitType unitType = 7;
  RepeatOrder order = 8;
  float skewX = 9;
  float skewY = 10;
}

enum TransformSchemaType {
  NONE = 0;
  FIXED_ORDER = 1;
  FREEFORM = 2;
}

struct Matrix4f {
  float m00;
  float m01;
  float m02;
  float m03;
  float m10;
  float m11;
  float m12;
  float m13;
  float m20;
  float m21;
  float m22;
  float m23;
  float m30;
  float m31;
  float m32;
  float m33;
}

message FixedOrderTransform3d {
  float perspective = 1;
  float translateZ = 2;
  float rotateX = 3;
  float rotateY = 4;
  float rotateZ = 5;
}

enum TransformFnType {
  NONE = 0;
  MATRIX_3D = 1;
  PERSPECTIVE = 2;
  TRANSLATE_Z = 3;
  ROTATE_X = 4;
  ROTATE_Y = 5;
  ROTATE_Z = 6;
}

message TransformFnValue {
  Matrix4f matrix3d = 1;
  float perspective = 2;
  float rotateAngle = 3;
  float translateValue = 4;
}

message TransformFn {
  TransformFnType type = 1;
  TransformFnValue value = 2;
}

message TransformSchemaValue {
  FixedOrderTransform3d fixedOrderTransform3d = 1;
  TransformFn[] transformFunctions = 2;
}

message Transform3d {
  TransformSchemaType type = 1;
  TransformSchemaValue value = 2;
  bool backfaceHidden = 3;
  bool visible = 4;
}

struct NumberVector2D {
  Number x;
  Number y;
}

message Scene3d {
  float perspective = 1;
  NumberVector2D perspectiveOrigin = 2;
  bool preserve3d = 3;
  bool visible = 4;
}

message TransformOrigin {
  Number x = 1;
  Number y = 2;
}

message TransitionInfo {
  TransitionType type = 1;
  float duration = 2;
}

enum PrototypeDeviceType {
  NONE = 0;
  PRESET = 1;
  CUSTOM = 2;
  PRESENTATION = 3;
}

enum CodePreviewDevice {
  BROWSER = 0;
  IOS_SIMULATOR = 1;
}

enum DeviceRotation {
  NONE = 0;
  CCW_90 = 1;
}

message PrototypeDevice {
  PrototypeDeviceType type = 1;
  Vector size = 2;
  string presetIdentifier = 3;
  DeviceRotation rotation = 4;
  CodePreviewDevice device = 5;
}

enum OverlayPositionType {
  CENTER = 0;
  TOP_LEFT = 1;
  TOP_CENTER = 2;
  TOP_RIGHT = 3;
  BOTTOM_LEFT = 4;
  BOTTOM_CENTER = 5;
  BOTTOM_RIGHT = 6;
  MANUAL = 7;
}

enum OverlayBackgroundInteraction {
  NONE = 0;
  CLOSE_ON_CLICK_OUTSIDE = 1;
}

enum OverlayBackgroundType {
  NONE = 0;
  SOLID_COLOR = 1;
}

message OverlayBackgroundAppearance {
  OverlayBackgroundType backgroundType = 1;
  Color backgroundColor = 2;
}

enum NavigationType {
  NAVIGATE = 0;
  OVERLAY = 1;
  SWAP = 2;
  SWAP_STATE = 3;
  SCROLL_TO = 4;
}

enum ExportColorProfile {
  DOCUMENT = 0;
  SRGB = 1;
  DISPLAY_P3_V4 = 2;
  CMYK = 3;
}

enum ExportBackgroundType {
  SOLID = 0;
  TRANSPARENT = 1;
  GRID = 2;
}

enum ExportMp4VideoCodecFamily {
  H264 = 0;
  AV1 = 1;
  VP9 = 2;
}

message ExportSettings {
  string suffix = 1;
  ImageType imageType = 2;
  ExportConstraint constraint = 3;
  bool svgDataName = 4;
  ExportSVGIDMode svgIDMode = 5;
  bool svgOutlineText = 6;
  bool contentsOnly = 7;
  bool svgForceStrokeMasks = 8;
  bool useAbsoluteBounds = 9;
  ExportColorProfile colorProfile = 10;
  float quality = 11;
  bool useBicubicSampler = 12;
  int frameRate = 13;
  int loopCount = 14;
  ExportBackgroundType backgroundType = 15;
  float duration = 16;
  bool svgAnimated = 17;
  bool pdfPrint = 18;
  ExportMp4VideoCodecFamily mp4VideoCodecFamily = 19;
  FrameRate frameRateRatio = 20;
}

enum ExportSVGIDMode {
  IF_NEEDED = 0;
  ALWAYS = 1;
}

message LayoutGrid {
  LayoutGridType type = 1;
  Axis axis = 2;
  bool visible = 3;
  int numSections = 4;
  float offset = 5;
  float sectionSize = 6;
  float gutterSize = 7;
  Color color = 8;
  LayoutGridPattern pattern = 9;
  VariableData numSectionsVar = 10;
  VariableData offsetVar = 11;
  VariableData sectionSizeVar = 12;
  VariableData gutterSizeVar = 13;
}

message Guide {
  Axis axis = 1;
  float offset = 2;
  GUID guid = 3;
}

message Path {
  WindingRule windingRule = 1;
  uint commandsBlob = 2;
  uint styleID = 3;
}

enum StyleType {
  NONE = 0;
  FILL = 1;
  STROKE = 2;
  TEXT = 3;
  EFFECT = 4;
  EXPORT = 5;
  GRID = 6;
  ANIMATION = 7;
}

enum BrushOrientation {
  FORWARD = 0;
  REVERSE = 1;
}

enum BrushType {
  STRETCH = 0;
  SCATTER = 1;
}

message DynamicStrokeSettings {
  float frequency = 1;
  float wiggle = 2;
  float smoothen = 3;
}

message ScatterStrokeSettings {
  float gap = 1;
  float wiggle = 2;
  float angularJitter = 3;
  float rotation = 4;
  float sizeJitter = 5;
}

message StretchStrokeSettings {
  BrushOrientation orientation = 1;
}

message StrokeData {
  Stroke[] strokes = 1;
  uint version = 2;
}

message Stroke {
  int strokeId = 1;
  float strokeWeight = 2;
  VariableData strokeWeightVar = 3;
  Paint[] strokePaint = 4;
  StyleId styleIdForStrokeFill = 5;
  StrokeAlign strokeAlign = 6;
  StrokeCap strokeCap = 7;
  Number strokeCapSize = 8;
  StrokeJoin strokeJoin = 9;
  float miterLimit = 10;
  float[] dashPattern = 11;
  OptionalVector pathTrim = 12;
  float strokeOffset = 13;
  bool isDeleted = 14;
}

message VariableWidthPoint {
  float position = 1;
  float ascent = 2;
  float descent = 3;
  int segmentId = 4;
}

message SharedStyleReference {
  string styleKey = 1;
  string versionHash = 2;
}

message SharedStyleMasterData {
  string styleKey = 1;
  string sortPosition = 2;
  string fileKey = 3;
}

enum ScrollBehavior {
  SCROLLS = 0;
  FIXED_WHEN_CHILD_OF_SCROLLING_FRAME = 1;
  STICKY_SCROLLS = 2;
}

message ArcData {
  float startingAngle = 1;
  float endingAngle = 2;
  float innerRadius = 3;
}

message SymbolLink {
  string uri = 1;
  string displayName = 2;
  string displayText = 3;
}

message PluginData {
  string pluginID = 1;
  string value = 2;
  string key = 3;
}

message PluginRelaunchData {
  string pluginID = 1;
  string message = 2;
  string command = 3;
  bool isDeleted = 4;
  CodeComponentId customToolId = 5;
}

message MultiplayerFieldVersion {
  uint counter = 1;
  uint sessionID = 2;
}

enum ConnectorMagnet {
  NONE = 0;
  AUTO = 1;
  TOP = 2;
  LEFT = 3;
  BOTTOM = 4;
  RIGHT = 5;
  CENTER = 6;
  AUTO_HORIZONTAL = 7;
  EDGE = 8;
  ABSOLUTE = 9;
}

message ConnectorEndpoint {
  GUID endpointNodeID = 1;
  Vector position = 2;
  ConnectorMagnet magnet = 3;
  Vector relativePosition = 4;
}

message ConnectorControlPoint {
  Vector position = 1;
  Vector axis = 2;
}

enum ConnectorTextSection {
  MIDDLE_TO_START = 0;
  MIDDLE_TO_END = 1;
}

enum ConnectorOffAxisOffset {
  NONE = 0;
  ABOVE = 1;
  BELOW = 2;
}

message ConnectorTextMidpoint {
  ConnectorTextSection section = 1;
  float offset = 2;
  ConnectorOffAxisOffset offAxisOffset = 3;
}

enum ConnectorLineStyle {
  ELBOWED = 0;
  STRAIGHT = 1;
  CURVED = 2;
}

enum ConnectorType {
  MANUAL = 0;
  DIAGRAM = 1;
}

enum AnnotationPropertyType {
  FILL = 0;
  STROKE = 1;
  WIDTH = 2;
  HEIGHT = 3;
  MIN_WIDTH = 4;
  MIN_HEIGHT = 5;
  MAX_WIDTH = 6;
  MAX_HEIGHT = 7;
  STROKE_WIDTH = 8;
  CORNER_RADIUS = 9;
  EFFECT = 10;
  TEXT_STYLE = 11;
  TEXT_ALIGN_HORIZONTAL = 12;
  FONT_FAMILY = 13;
  FONT_SIZE = 14;
  FONT_WEIGHT = 15;
  LINE_HEIGHT = 16;
  LETTER_SPACING = 17;
  STACK_SPACING = 18;
  STACK_PADDING = 19;
  STACK_MODE = 20;
  STACK_ALIGNMENT = 21;
  OPACITY = 22;
  COMPONENT = 23;
  FONT_STYLE = 24;
  GRID_ROW_GAP = 25;
  GRID_COLUMN_GAP = 26;
  GRID_ROW_COUNT = 27;
  GRID_COLUMN_COUNT = 28;
  GRID_ROW_ANCHOR_INDEX = 29;
  GRID_COLUMN_ANCHOR_INDEX = 30;
  GRID_ROW_SPAN = 31;
  GRID_COLUMN_SPAN = 32;
}

message AnnotationProperty {
  AnnotationPropertyType type = 1;
}

enum AnnotationCategoryPreset {
  NONE = 0;
  ACCESSIBILITY = 1;
  BEHAVIOR = 2;
  CONTENT = 3;
  DEVELOPMENT = 4;
  INTERACTION = 5;
}

enum AnnotationCategoryColor {
  YELLOW = 0;
  ORANGE = 1;
  RED = 2;
  PINK = 3;
  VIOLET = 4;
  BLUE = 5;
  TEAL = 6;
  GREEN = 7;
}

message AnnotationCategoryCustom {
  AnnotationCategoryColor color = 1;
  Color customColor = 2;
  string label = 3;
}

message AnnotationCategory {
  GUID id = 1;
  AnnotationCategoryPreset preset = 2;
  AnnotationCategoryCustom custom = 3;
}

message AnnotationCategories {
  uint version = 1;
  AnnotationCategory[] items = 2;
}

message Annotation {
  string label = 1;
  AnnotationProperty[] properties = 2;
  string labelV2 = 3;
  GUID categoryId = 4;
  Vector offset = 5;
}

enum AnnotationMeasurementNodeSide {
  TOP = 0;
  BOTTOM = 1;
  LEFT = 2;
  RIGHT = 3;
}

message AnnotationMeasurement {
  GUID id = 1;
  GUID fromNode = 2;
  GUID toNode = 3;
  AnnotationMeasurementNodeSide fromNodeSide = 4;
  bool toSameSide = 5;
  float innerOffsetRelative = 6;
  float outerOffsetFixed = 7;
  GUIDPath toNodeStablePath = 8;
  string freeText = 9;
}

message LibraryMoveInfo {
  string oldKey = 1;
  string pasteFileKey = 2;
}

message LibraryMoveHistoryItem {
  GUID sourceNodeId = 1;
  string sourceComponentKey = 2;
}

message DeveloperRelatedLink {
  string nodeId = 1;
  string fileKey = 2;
  string linkName = 3;
  string linkUrl = 4;
}

message WidgetPointer {
  GUID nodeId = 1;
}

enum AttributionRole {
  UNKNOWN = 0;
  EDITOR = 1;
  FIGMA_AGENT = 2;
  EXTERNAL_AGENT = 3;
  INTERNAL_OPERATION = 4;
}

message ChangeAttribution {
  AttributionRole role = 1;
}

message EditInfo {
  string timestampIso8601 = 1;
  string userId = 2;
  uint lastEditedAt = 3;
  uint createdAt = 4;
  string createdUserId = 5;
  ChangeAttribution createAttribution = 6;
  ChangeAttribution lastEditAttribution = 7;
}

enum EditorType {
  DESIGN = 0;
  WHITEBOARD = 1;
  SLIDES = 2;
  DEV_HANDOFF = 3;
  SITES = 4;
  COOPER = 5;
  ILLUSTRATION = 6;
  FIGMAKE = 7;
  FIGSPEC = 8;
}

enum MaskType {
  ALPHA = 0;
  OUTLINE = 1;
  LUMINANCE = 2;
}

enum ModuleType {
  NONE = 0;
  SINGLE_NODE = 1;
  MULTI_NODE = 2;
}

enum SectionStatus {
  NONE = 0;
  BUILD = 1;
  COMPLETED = 2;
}

message SectionStatusInfo {
  SectionStatus status = 1;
  uint lastUpdateUnixTimestamp = 2;
  string description = 3;
  string userId = 4;
  SectionStatus prevStatus = 5;
}

message BuzzApprovalRequestInfo {
  string requestId = 1;
  string requesterUserId = 2;
  uint requestedAt = 3;
  string[] reviewerUserIds = 4;
  string title = 5;
  string note = 6;
  GUID[] assetsInRequest = 7;
}

message BuzzApprovalRequests {
  BuzzApprovalRequestInfo[] requests = 1;
}

enum BuzzApprovalNodeStatus {
  NONE = 0;
  IN_REVIEW = 1;
  APPROVED = 2;
  CHANGES_REQUESTED = 3;
}

message BuzzApprovalNodeStatusInfo {
  BuzzApprovalNodeStatus currentStatus = 1;
  bool wasPreviouslyApproved = 2;
  uint[] approvalRevokedAtHistory = 3;
}

message CodeEmbedInfo {
  string url = 1;
  string srcUrl = 2;
  string title = 3;
  string thumbnailImageHash = 4;
  bool isPublishedSite = 5;
}

enum VariableTimingDisplayUnit {
  MILLISECONDS = 0;
  SECONDS = 1;
}

message NodeChange {
  GUID guid = 1;
  uint guidTag = 53;
  NodePhase phase = 2;
  uint phaseTag = 54;
  ParentIndex parentIndex = 3;
  uint parentIndexTag = 55;
  NodeType type = 4;
  uint typeTag = 56;
  string name = 5;
  uint nameTag = 57;
  bool webCompatibleRendering = 627;
  bool isPublishable = 174;
  string description = 318;
  LibraryMoveInfo libraryMoveInfo = 256;
  LibraryMoveHistoryItem[] libraryMoveHistory = 281;
  string key = 319;
  AssetIdMap fileAssetIds = 383;
  uint styleID = 49;
  uint styleIDTag = 101;
  bool isFillStyle = 157;
  bool isStrokeStyle = 161;
  bool isOverrideOverTextStyle = 376;
  StyleType styleType = 163;
  string styleDescription = 191;
  string version = 171;
  string userFacingVersion = 399;
  string sortPosition = 320;
  SharedStyleMasterData ojansSuperSecretNodeField = 345;
  SharedStyleMasterData sevMoonlitLilyData = 348;
  bool isSoftDeletedStyle = 176;
  bool isNonUpdateable = 177;
  SharedStyleMasterData sharedStyleMasterData = 172;
  SharedStyleReference sharedStyleReference = 173;
  GUID inheritFillStyleID = 158;
  GUID inheritStrokeStyleID = 162;
  GUID inheritTextStyleID = 167;
  GUID inheritExportStyleID = 168;
  GUID inheritEffectStyleID = 169;
  GUID inheritGridStyleID = 170;
  GUID inheritFillStyleIDForStroke = 185;
  StyleId styleIdForFill = 332;
  StyleId styleIdForStrokeFill = 333;
  StyleId styleIdForText = 334;
  StyleId styleIdForEffect = 335;
  StyleId styleIdForGrid = 336;
  StyleAnimation[] styleAnimations = 580;
  Paint[] backgroundPaints = 193;
  GUID inheritFillStyleIDForBackground = 194;
  bool isStateGroup = 225;
  StateGroupPropertyValueOrder[] stateGroupPropertyValueOrders = 238;
  PartialPasteAnnotation partialPasteAnnotation = 581;
  SharedSymbolReference sharedSymbolReference = 122;
  bool isSymbolPublishable = 123;
  GUIDPathMapping[] sharedSymbolMappings = 124;
  string sharedSymbolVersion = 126;
  SharedComponentMasterData sharedComponentMasterData = 152;
  string symbolDescription = 144;
  GUIDPathMapping[] unflatteningMappings = 164;
  GUIDPathMapping[] forceUnflatteningMappings = 228;
  string publishFile = 214;
  string sourceLibraryKey = 395;
  GUID publishID = 215;
  string componentKey = 216;
  bool isC2 = 217;
  string publishedVersion = 218;
  string originComponentKey = 252;
  ComponentPropDef[] componentPropDefs = 266;
  ComponentPropRef[] componentPropRefs = 267;
  VariantPropSpec[] variantPropSpecs = 483;
  SymbolData symbolData = 113;
  uint symbolDataTag = 114;
  NodeChange[] derivedSymbolData = 125;
  bool nestedInstanceResizeEnabled = 394;
  GUID overriddenSymbolID = 143;
  ComponentPropAssignment[] componentPropAssignments = 268;
  bool propsAreBubbled = 305;
  InstanceOverrideStash[] overrideStash = 248;
  InstanceOverrideStashV2[] overrideStashV2 = 250;
  GUIDPath guidPath = 111;
  uint guidPathTag = 112;
  int overrideLevel = 321;
  ModuleType moduleType = 382;
  bool isSlot = 463;
  bool isSlotContent = 495;
  float fontSize = 21;
  uint fontSizeTag = 73;
  float paragraphIndent = 22;
  uint paragraphIndentTag = 74;
  float paragraphSpacing = 23;
  uint paragraphSpacingTag = 75;
  TextAlignHorizontal textAlignHorizontal = 32;
  uint textAlignHorizontalTag = 84;
  TextAlignVertical textAlignVertical = 33;
  uint textAlignVerticalTag = 85;
  TextCase textCase = 34;
  uint textCaseTag = 86;
  TextDecoration textDecoration = 35;
  uint textDecorationTag = 87;
  Number lineHeight = 40;
  uint lineHeightTag = 92;
  FontName fontName = 41;
  uint fontNameTag = 93;
  TextData textData = 42;
  uint textDataTag = 94;
  DerivedTextData derivedTextData = 359;
  bool fontVariantCommonLigatures = 127;
  bool fontVariantContextualLigatures = 128;
  bool fontVariantDiscretionaryLigatures = 129;
  bool fontVariantHistoricalLigatures = 130;
  bool fontVariantOrdinal = 131;
  bool fontVariantSlashedZero = 132;
  FontVariantNumericFigure fontVariantNumericFigure = 133;
  FontVariantNumericSpacing fontVariantNumericSpacing = 134;
  FontVariantNumericFraction fontVariantNumericFraction = 135;
  FontVariantCaps fontVariantCaps = 136;
  FontVariantPosition fontVariantPosition = 137;
  string textLanguage = 626;
  Number letterSpacing = 165;
  string fontVersion = 202;
  LeadingTrim leadingTrim = 322;
  bool hangingPunctuation = 337;
  bool hangingList = 339;
  bool fallbackGlyphs = 550;
  int maxLines = 351;
  ResponsiveTextStyleVariant[] responsiveTextStyleVariants = 417;
  SectionStatus sectionStatus = 352;
  SectionStatusInfo sectionStatusInfo = 355;
  uint textUserLayoutVersion = 203;
  uint textExplicitLayoutVersion = 396;
  OpenTypeFeature[] toggledOnOTFeatures = 205;
  OpenTypeFeature[] toggledOffOTFeatures = 206;
  Hyperlink hyperlink = 223;
  Mention mention = 340;
  FontVariation[] fontVariations = 260;
  uint textBidiVersion = 279;
  TextTruncation textTruncation = 280;
  TextWrapStyle textWrapStyle = 594;
  bool hasHadRTLText = 292;
  EmojiImageSet emojiImageSet = 391;
  string slideThumbnailHash = 392;
  bool visible = 6;
  uint visibleTag = 58;
  bool locked = 7;
  uint lockedTag = 59;
  LockMode lockMode = 434;
  float opacity = 8;
  uint opacityTag = 60;
  BlendMode blendMode = 9;
  uint blendModeTag = 61;
  Vector size = 11;
  uint sizeTag = 63;
  float width = 628;
  float height = 629;
  DerivedLayoutData derivedLayoutData = 630;
  Matrix transform = 12;
  uint transformTag = 64;
  float[] dashPattern = 13;
  uint dashPatternTag = 65;
  bool mask = 16;
  uint maskTag = 68;
  Vector rotationOrigin = 424;
  bool maskIsOutline = 18;
  uint maskIsOutlineTag = 70;
  MaskType maskType = 317;
  float backgroundOpacity = 19;
  uint backgroundOpacityTag = 71;
  float cornerRadius = 20;
  uint cornerRadiusTag = 72;
  float strokeWeight = 26;
  uint strokeWeightTag = 78;
  StrokeAlign strokeAlign = 29;
  uint strokeAlignTag = 81;
  StrokeCap strokeCap = 30;
  uint strokeCapTag = 82;
  Number strokeCapSize = 497;
  StrokeJoin strokeJoin = 31;
  uint strokeJoinTag = 83;
  Paint[] fillPaints = 38;
  uint fillPaintsTag = 90;
  Paint[] strokePaints = 39;
  uint strokePaintsTag = 91;
  GeoBundle geoBundleGeometry = 617;
  Paint[] geoBundlePaints = 618;
  GeoBundleParamBinding[] geoBundleParamBindings = 619;
  Effect[] effects = 43;
  uint effectsTag = 95;
  AudioFill[] audioFills = 603;
  AudioTrack[] audioTracks = 605;
  AudioBeatAnalysis[] audioBeatAnalyses = 613;
  Color backgroundColor = 50;
  uint backgroundColorTag = 102;
  string cmykIccProfile = 622;
  Path[] fillGeometry = 51;
  uint fillGeometryTag = 103;
  Path[] strokeGeometry = 52;
  uint strokeGeometryTag = 104;
  Path[] offsetFillMaskGeometry = 564;
  Paint[] textDecorationFillPaints = 411;
  bool textDecorationSkipInk = 412;
  Number textUnderlineOffset = 413;
  Number textDecorationThickness = 415;
  TextDecorationStyle textDecorationStyle = 416;
  TransformModifier[] transformModifiers = 455;
  Transform3d transform3d = 570;
  StrokeData strokeData = 571;
  Scene3d scene3d = 572;
  TransformOrigin transformOrigin = 587;
  float rectangleTopLeftCornerRadius = 145;
  float rectangleTopRightCornerRadius = 146;
  float rectangleBottomLeftCornerRadius = 147;
  float rectangleBottomRightCornerRadius = 148;
  bool rectangleCornerRadiiIndependent = 149;
  bool rectangleCornerToolIndependent = 150;
  bool proportionsConstrained = 151;
  OptionalVector targetAspectRatio = 423;
  bool useAbsoluteBounds = 258;
  bool borderTopHidden = 287;
  bool borderBottomHidden = 288;
  bool borderLeftHidden = 289;
  bool borderRightHidden = 290;
  bool bordersTakeSpace = 294;
  float borderTopWeight = 295;
  float borderBottomWeight = 296;
  float borderLeftWeight = 297;
  float borderRightWeight = 298;
  bool borderStrokeWeightsIndependent = 299;
  ConstraintType horizontalConstraint = 28;
  uint horizontalConstraintTag = 80;
  StackMode stackMode = 105;
  uint stackModeTag = 106;
  float stackSpacing = 107;
  uint stackSpacingTag = 108;
  float stackPadding = 109;
  uint stackPaddingTag = 110;
  StackCounterAlign stackCounterAlign = 120;
  StackJustify stackJustify = 121;
  StackAlign stackAlign = 208;
  float stackHorizontalPadding = 209;
  float stackVerticalPadding = 210;
  StackSize stackWidth = 211;
  StackSize stackHeight = 212;
  StackSize stackPrimarySizing = 229;
  StackJustify stackPrimaryAlignItems = 230;
  StackAlign stackCounterAlignItems = 231;
  float stackChildPrimaryGrow = 232;
  float stackPaddingRight = 233;
  float stackPaddingBottom = 234;
  StackCounterAlign stackChildAlignSelf = 236;
  StackPositioning stackPositioning = 269;
  bool stackReverseZIndex = 271;
  StackWrap stackWrap = 323;
  float stackCounterSpacing = 324;
  OptionalVector minSize = 325;
  OptionalVector maxSize = 326;
  StackCounterAlignContent stackCounterAlignContent = 343;
  int[] sortedMovingChildIndices = 406;
  uint stackLayoutVersion = 574;
  float stackChildMarginTop = 606;
  float stackChildMarginRight = 607;
  float stackChildMarginBottom = 608;
  float stackChildMarginLeft = 609;
  GUIDPositionMap gridRows = 435;
  GUIDPositionMap gridColumns = 436;
  float gridRowGap = 437;
  float gridColumnGap = 438;
  GUID gridRowAnchor = 439;
  GUID gridColumnAnchor = 440;
  uint gridRowSpan = 441;
  uint gridColumnSpan = 442;
  GUIDGridTrackSizeMap gridColumnsSizing = 474;
  GUIDGridTrackSizeMap gridRowsSizing = 475;
  GridChildAlign gridChildVerticalAlign = 476;
  GridChildAlign gridChildHorizontalAlign = 477;
  GridAutoTracks gridAutoTracks = 555;
  bool gridReflowEnabled = 556;
  bool isSnakeGameBoard = 344;
  GUID transitionNodeID = 139;
  GUID prototypeStartNodeID = 140;
  Color prototypeBackgroundColor = 141;
  TransitionInfo transitionInfo = 153;
  TransitionType transitionType = 154;
  float transitionDuration = 155;
  EasingType easingType = 156;
  bool transitionPreserveScroll = 181;
  ConnectionType connectionType = 182;
  string connectionURL = 183;
  PrototypeDevice prototypeDevice = 184;
  InteractionType interactionType = 187;
  float transitionTimeout = 188;
  bool interactionMaintained = 189;
  float interactionDuration = 190;
  bool destinationIsOverlay = 192;
  bool transitionShouldSmartAnimate = 207;
  PrototypeInteraction[] prototypeInteractions = 226;
  PrototypeInteraction[] objectAnimations = 426;
  PrototypeStartingPoint prototypeStartingPoint = 249;
  PluginData[] pluginData = 204;
  PluginRelaunchData[] pluginRelaunchData = 219;
  ConnectorEndpoint connectorStart = 242;
  ConnectorEndpoint connectorEnd = 243;
  ConnectorLineStyle connectorLineStyle = 244;
  StrokeCap connectorStartCap = 245;
  StrokeCap connectorEndCap = 246;
  ConnectorControlPoint[] connectorControlPoints = 253;
  ConnectorControlPoint[] connectorBezierControlPoints = 479;
  ConnectorTextMidpoint connectorTextMidpoint = 255;
  ConnectorType connectorType = 373;
  int connectorVersion = 533;
  Annotation[] annotations = 369;
  AnnotationMeasurement[] measurements = 384;
  AnnotationCategories annotationCategories = 453;
  ShapeWithTextType shapeWithTextType = 241;
  float shapeUserHeight = 247;
  bool isStrokePaintDerived = 530;
  DerivedImmutableFrameData derivedImmutableFrameData = 254;
  MultiplayerFieldVersion derivedImmutableFrameDataVersion = 338;
  NodeGenerationData nodeGenerationData = 240;
  JsxData jsxData = 491;
  DerivedJsxData derivedJsxData = 492;
  string stableKey = 493;
  CodeBlockLanguage codeBlockLanguage = 259;
  CodeBlockTheme codeBlockTheme = 433;
  LinkPreviewData linkPreviewData = 278;
  bool shapeTruncates = 282;
  bool sectionContentsHidden = 283;
  VideoPlayback videoPlayback = 300;
  StampData stampData = 301;
  SectionPresetInfo sectionPresetInfo = 370;
  PlatformShapeDefinition platformShapeDefinition = 409;
  MultiplayerMap widgetSyncedState = 273;
  uint widgetSyncCursor = 274;
  WidgetDerivedSubtreeCursor widgetDerivedSubtreeCursor = 275;
  WidgetPointer widgetCachedAncestor = 276;
  WidgetInputBehavior widgetInputBehavior = 285;
  string widgetTooltip = 286;
  WidgetHoverStyle widgetHoverStyle = 291;
  bool isWidgetStickable = 293;
  bool shouldHideCursorsOnWidgetHover = 360;
  WidgetMetadata widgetMetadata = 262;
  WidgetEvent[] widgetEvents = 263;
  WidgetPropertyMenuItem[] widgetPropertyMenuItems = 265;
  WidgetInputTextNodeType widgetInputTextNodeType = 401;
  MultiplayerMap jsxProps = 489;
  TableRowColumnPositionMap tableRowPositions = 308;
  TableRowColumnPositionMap tableColumnPositions = 309;
  TableRowColumnSizeMap tableRowHeights = 310;
  TableRowColumnSizeMap tableColumnWidths = 311;
  TableMergedCellMap tableMergedCells = 538;
  MultiplayerMap interactiveSlideConfigData = 371;
  MultiplayerMap interactiveSlideParticipantData = 372;
  FlappType flappType = 402;
  bool isEmbeddedPrototype = 486;
  string slideSpeakerNotes = 389;
  bool isSkippedSlide = 410;
  MultiplayerMap presentationOutlines = 573;
  ThemeID themeID = 379;
  SlideThemeData slideThemeData = 381;
  SlideThemeMap slideThemeMap = 390;
  string slideTemplateFileKey = 393;
  SlideNumber slideNumber = 443;
  string slideNumberSeparator = 456;
  GUID diagramParentId = 363;
  GUID layoutRoot = 362;
  string layoutPosition = 364;
  DiagramLayoutRuleType diagramLayoutRuleType = 366;
  DiagramParentIndex diagramParentIndex = 367;
  DiagramLayoutPaused diagramLayoutPaused = 368;
  bool isPageDivider = 380;
  InternalEnumForTest internalEnumForTest = 251;
  InternalDataForTest internalDataForTest = 257;
  bool autoRename = 14;
  uint autoRenameTag = 66;
  bool backgroundEnabled = 15;
  uint backgroundEnabledTag = 67;
  bool exportContentsOnly = 17;
  uint exportContentsOnlyTag = 69;
  float miterLimit = 25;
  uint miterLimitTag = 77;
  float textTracking = 27;
  uint textTrackingTag = 79;
  ConstraintType verticalConstraint = 37;
  uint verticalConstraintTag = 89;
  ExportSettings[] exportSettings = 45;
  uint exportSettingsTag = 97;
  TextAutoResize textAutoResize = 46;
  uint textAutoResizeTag = 98;
  LayoutGrid[] layoutGrids = 47;
  uint layoutGridsTag = 99;
  bool frameMaskDisabled = 115;
  uint frameMaskDisabledTag = 116;
  bool resizeToFit = 117;
  uint resizeToFitTag = 118;
  FrameUnits frameUnits = 620;
  bool forPrint = 625;
  BooleanOperation booleanOperation = 36;
  uint booleanOperationTag = 88;
  VectorMirror handleMirroring = 44;
  uint handleMirroringTag = 96;
  uint count = 10;
  uint countTag = 62;
  float starInnerScale = 24;
  uint starInnerScaleTag = 76;
  ArcData arcData = 195;
  VectorData vectorData = 48;
  uint vectorDataTag = 100;
  uint vectorOperationVersion = 425;
  TextPathStart textPathStart = 432;
  bool exportBackgroundDisabled = 119;
  Guide[] guides = 138;
  bool internalOnly = 142;
  ScrollDirection scrollDirection = 159;
  float cornerSmoothing = 160;
  Vector scrollOffset = 166;
  bool exportTextAsSVGText = 175;
  ScrollContractedState scrollContractedState = 178;
  Vector contractedSize = 179;
  string fixedChildrenDivider = 180;
  ScrollBehavior scrollBehavior = 186;
  int derivedSymbolDataLayoutVersion = 196;
  NavigationType navigationType = 197;
  OverlayPositionType overlayPositionType = 198;
  Vector overlayRelativePosition = 199;
  OverlayBackgroundInteraction overlayBackgroundInteraction = 200;
  OverlayBackgroundAppearance overlayBackgroundAppearance = 201;
  GUID overrideKey = 213;
  bool containerSupportsFillStrokeAndCorners = 220;
  StackSize stackCounterSizing = 221;
  bool containersSupportFillStrokeAndCorners = 222;
  KeyTrigger keyTrigger = 224;
  string voiceEventPhrase = 227;
  GUID[] ancestorPathBeforeDeletion = 235;
  SymbolLink[] symbolLinks = 237;
  TextListData textListData = 239;
  bool detachOpticalSizeFromFontSize = 261;
  float listSpacing = 264;
  EmbedData embedData = 270;
  RichMediaData richMediaData = 272;
  MultiplayerMap renderedSyncedState = 277;
  bool simplifyInstancePanels = 284;
  HTMLTag accessibleHTMLTag = 302;
  ARIARole ariaRole = 303;
  ARIAAttributesMap ariaAttributes = 357;
  string accessibleLabel = 304;
  bool isDecorativeImage = 490;
  VariableData variableData = 306;
  VariableDataMap variableConsumptionMap = 307;
  VariableModeBySetMap variableModeBySetMap = 316;
  VariableSetMode[] variableSetModes = 312;
  VariableSetID variableSetID = 313;
  VariableResolvedDataType variableResolvedType = 314;
  VariableDataValues variableDataValues = 315;
  string variableTokenName = 350;
  VariableTimingDisplayUnit timingDisplayUnit = 566;
  VariableScope[] variableScopes = 353;
  VariableDataMap parameterConsumptionMap = 445;
  CodeSyntaxMap codeSyntax = 358;
  PasteSource pasteSource = 388;
  EditorType pageType = 397;
  GUID strokeBrushGuid = 446;
  uint64 strokeSeed = 482;
  VariableWidthPoint[] variableWidthPoints = 447;
  DynamicStrokeSettings dynamicStrokeSettings = 448;
  ScatterStrokeSettings scatterStrokeSettings = 449;
  StretchStrokeSettings stretchStrokeSettings = 450;
  Matrix[] scatterBrushTransforms = 488;
  BrushType brushType = 452;
  OptionalVector pathTrim = 542;
  float strokeOffset = 554;
  VariableSetID backingVariableSetId = 377;
  VariableID overriddenVariableId = 464;
  VariableIdOrVariableOverrideId backingVariableId = 378;
  bool isCollectionExtendable = 385;
  string rootVariableKey = 386;
  InheritedVariablesData inheritedVariableIds = 517;
  HandoffStatusMap handoffStatusMap = 361;
  AgendaPositionMap agendaPositionMap = 327;
  AgendaMetadataMap agendaMetadataMap = 328;
  MigrationStatus migrationStatus = 329;
  bool isSoftDeleted = 330;
  EditInfo editInfo = 331;
  ColorProfile colorProfile = 341;
  SymbolId detachedSymbolId = 342;
  ChildReadingDirection childReadingDirection = 346;
  string readingIndex = 347;
  DocumentColorProfile documentColorProfile = 349;
  DeveloperRelatedLink[] developerRelatedLinks = 354;
  string slideActiveThemeLibKey = 356;
  EditScopeInfo editScopeInfo = 365;
  SemanticWeight semanticWeight = 374;
  SemanticItalic semanticItalic = 375;
  bool areSlidesManuallyIndented = 403;
  bool isAuthoredAnimationPlaybackEnabled = 621;
  bool isResponsiveSet = 387;
  DerivedBreakpointData derivedBreakpointData = 500;
  GUID defaultResponsiveSetId = 398;
  bool isPrimaryBreakpoint = 458;
  GUID primaryResponsiveNodeId = 457;
  GUID multiEditGlueId = 462;
  float breakpointMinWidth = 501;
  bool isBreakpointInFocus = 522;
  ResponsiveSetSettings responsiveSetSettings = 400;
  NodeBehaviors behaviors = 404;
  string sourceCode = 414;
  CollaborativeTextOpID[] sourceCodeCollaborativeTextVersion = 534;
  CollaborativePlainText collaborativeSourceCode = 444;
  CodeLibraryId belongsToCodeLibraryId = 427;
  ImportedCodeFiles importedCodeFiles = 467;
  CanvasNodeId codeFileCanvasNodeId = 468;
  bool isEntrypointCodeFile = 498;
  string componentOrStateGroupKey = 502;
  uint componentOrStateGroupVersion = 503;
  string sourceCodeLibraryKey = 504;
  string[] sourceCodeLibraryKeys = 515;
  UsedMakeLibrary[] usedMakeLibraries = 524;
  CodeSource[] attachedCodeSources = 615;
  string makeLibraryComponentId = 518;
  bool shouldHidePreviewForMakeKitCreation = 520;
  bool isMakeKit = 551;
  PrototypeDevice codePreviewSettings = 531;
  CodePreviewState codePreviewState = 612;
  CodeExample[] codeExamples = 525;
  CodeFileId exportedFromCodeFileId = 428;
  string codeExportName = 430;
  string codeExportPath = 631;
  string codeComponentDescription = 547;
  CodeComponentId backingCodeComponentId = 429;
  bool isMainCodeComponent = 487;
  CodeSnapshotState codeSnapshotState = 431;
  NodeChatMessage[] chatMessages = 451;
  NodeChatCompressionState chatCompressionState = 485;
  AIChatThread aiChatThread = 496;
  string codeChatMessagesKey = 484;
  CodeSnapshot codeSnapshot = 459;
  CodeSnapshotLayers codeSnapshotLayers = 589;
  string nativeCodeSlotId = 614;
  uint codeSnapshotInvalidatedAt = 480;
  bool isCodeBehavior = 465;
  bool autoForkCode = 469;
  bool hasBeenManuallyRenamed = 470;
  bool codeCreatedFromDesign = 471;
  CanvasNodeId codeCreatedFromDesignNodeId = 481;
  ImageImportMap imageImports = 473;
  CodeObjectType codeObjectType = 516;
  string codeFilePath = 472;
  CodeBehaviorData codeBehaviorData = 478;
  uint codeLibraryFormat = 519;
  bool isCodePreviewPlayingOnCanvas = 527;
  CodeEmbedInfo codeEmbedInfo = 532;
  bool isEmbedCodeLayer = 546;
  CodeSourceInfo codeSourceInfo = 558;
  string mimeType = 536;
  byte[] blobRef = 537;
  CMSSelector cmsSelector = 419;
  CMSConsumptionMap cmsConsumptionMap = 420;
  CMSRichTextStyleMap cmsRichTextStyleMap = 460;
  SymbolId repeaterSymbolId = 539;
  RepeaterCmsOverrideData repeaterCmsOverrideData = 540;
  RepeaterSymbolOverrideData repeaterSymbolOverrideData = 549;
  RepeaterOverrideData repeaterOverrideData = 541;
  uint[] aiEditedNodeChangeFieldNumbers = 405;
  string aiEditScopeLabel = 408;
  FirstDraftData firstDraftData = 407;
  FirstDraftKitElementData firstDraftKitElementData = 418;
  CooperRevertData cooperRevertData = 421;
  CooperTemplateData cooperTemplateData = 461;
  BuzzApprovalRequests buzzApprovalRequests = 528;
  BuzzApprovalNodeStatusInfo buzzApprovalNodeStatusInfo = 529;
  HubFileAttribution hubFileAttribution = 422;
  ManagedStringData managedStringData = 454;
  ThumbnailInfo thumbnailInfo = 466;
  AiCanvasPrompt aiCanvasPrompt = 494;
  CanvasNodeId backingNodeId = 499;
  string pageStatus = 548;
  TRSSTransform2D motionTransform = 523;
  bool linkMotionScaleAspectRatio = 597;
  TextElementDelayBehaviour textElementDelayBehaviour = 610;
  int64 timelinePosition = 506;
  KeyframeValueData keyframeValue = 507;
  VariableData keyframeValueRef = 586;
  InterpolationType interpolationType = 505;
  BezierHandles bezierHandles = 508;
  EasingData easingData = 535;
  BezierHandles motionPathBezierHandles = 598;
  InterpolationColorSpace interpolationColorSpace = 599;
  InterpolationHueMethod interpolationHueMethod = 600;
  KeyframeOperation keyframeOperation = 509;
  TimelinePositionType timelinePositionType = 510;
  TrackLoopMode trackLoopMode = 591;
  bool isClip = 545;
  GUID clipId = 511;
  uint64 timelineDuration = 512;
  FrameRate timelineKeyframeSnappingFps = 601;
  bool quantizeTimelinePlayback = 602;
  int64 timelineOffset = 513;
  bool timelineDisabled = 543;
  PlaybackStyle playbackStyle = 514;
  TimelineDefinitionsMap timelineDefinitions = 552;
  TimelineAssignmentsMap timelineAssignments = 553;
  AnimationPresets animationPresets = 521;
  StyleIdForAnimation[] styleIdsForAnimation = 582;
  AnimationPresetId backingAnimationPresetId = 583;
  Tools tools = 568;
  CustomEffects customEffects = 569;
  TransitionOverrideData transitionOverrides = 526;
  bool useLegacySmartAnimate = 544;
  SourceControlConfig sourceControlConfig = 557;
  MakeContentState makeContentState = 595;
  SpecBlockType specBlockType = 559;
  CollaborativePlainText specBlockContent = 560;
  string specCodeBlockLanguage = 561;
  string specBlockTableAlignment = 562;
  int specBlockTableCellRowSpan = 623;
  int specBlockTableCellColumnSpan = 624;
  int specBlockIndentLevel = 563;
  string specImageHash = 575;
  int specWidth = 576;
  int specHeight = 577;
  TableRowColumnSizeMap specBlockTableRowHeights = 578;
  TableRowColumnSizeMap specBlockTableColumnWidths = 579;
  string specEmbedUrl = 590;
  bool specCanvasScrollEnabled = 604;
  PreviewRasterSnapshot previewRasterSnapshot = 611;
  bool placeholder = 565;
  string placeholderClientLifecycleId = 584;
  int placeholderInvalidateAt = 585;
  BehaviorAttachment[] behaviorAttachments = 616;
  bool disableJitDst = 567;
  CustomToolArtifactRef customToolArtifactRef = 588;
  WeaveConnection weaveConnection = 592;
  WeaveLayerConnection[] weaveLayerConnections = 593;
  string weaveLayerId = 596;
}

enum GitRepoRefProvider {
  UGIT = 0;
  GITHUB = 1;
  OTHER = 2;
}

message GitRepoRef {
  GitRepoRefProvider provider = 1;
  string gitRepo = 2;
  string gitRef = 3;
  string gitBaseRef = 4;
}

message SourceControlConfig {
  GitRepoRef origin = 1;
  GitRepoRef upstream = 2;
}

enum MakeContentState {
  UNKNOWN = 0;
  EMPTY = 1;
  POPULATED = 2;
  SEEDED = 3;
}

message CodePreviewState {
  string route = 1;
}

message CodeSnapshot {
  CodeSnapshotState state = 6;
  uint invalidatedAt = 7;
  CachedPreviewStatus cachedPreviewStatus = 8;
  string commitSha = 9;
  string capturedRoute = 10;
  Paint[] paints = 1;
  Vector offset = 2;
  Vector layoutSize = 3;
  Vector canvasSize = 5;
  uint devicePixelRatio = 4;
}

message PreviewRasterSnapshot {
  Paint paint = 1;
  Vector size = 2;
  string contentKey = 3;
}

message CodeOutputLayer {
  NodeChange node = 1;
  GUID sourceNodeId = 2;
}

message CodeSnapshotLayers {
  CodeSnapshotState state = 1;
  uint invalidatedAt = 2;
  CachedPreviewStatus cachedPreviewStatus = 4;
  string commitSha = 5;
  CodeOutputLayer[] layers = 3;
}

message CodeBehaviorData {
  string name = 1;
  string icon = 2;
  string[] nodeTypes = 3;
  string category = 4;
  uint apiVersion = 5;
}

message CodeExample {
  string exampleName = 1;
  string codeExportName = 2;
}

message UsedMakeLibrary {
  string makeLibraryId = 1;
}

message CodeSource {
  string id = 1;
  string type = 2;
}

message CookieBannerText {
  string bannerHeader = 1;
  string bannerDisclaimerExplicit = 2;
  string bannerDisclaimerImplicit = 3;
  string policyLabel = 4;
  string acceptText = 5;
  string acknowledgeText = 6;
  string manageText = 7;
  string rejectText = 8;
  string necessaryText = 9;
  string necessaryDescription = 10;
  string analyticsText = 11;
  string analyticsDescription = 12;
  string preferencesText = 13;
  string preferencesDescription = 14;
  string marketingText = 15;
  string marketingDescription = 16;
  string saveLabel = 17;
  string triggerLabel = 18;
}

message CookieBannerSettings {
  bool enabled = 1;
  CookieBannerComponentType componentType = 2;
  CookieXAlignment xAlignment = 3;
  CookieYAlignment yAlignment = 4;
  CookieXAlignment triggerXAlignment = 5;
  CookieYAlignment triggerYAlignment = 6;
  TriggerComponentType triggerComponentType = 7;
  string policyUrl = 8;
  CookieBannerText text = 9;
  GUID policyLink = 10;
  string locale = 11;
}

enum CookieBannerComponentType {
  BANNER = 0;
  MODAL = 1;
}

enum TriggerComponentType {
  BANNER = 0;
  TAG = 1;
}

enum CookieXAlignment {
  LEFT = 0;
  CENTER = 1;
  RIGHT = 2;
}

enum CookieYAlignment {
  TOP = 0;
  CENTER = 1;
  BOTTOM = 2;
}

message ResponsiveSetSettings {
  string title = 1;
  string description = 2;
  ResponsiveScalingMode scalingMode = 3;
  float scalingMinFontSize = 4;
  float scalingMaxFontSize = 5;
  float scalingMinLayoutWidth = 6;
  float scalingMaxLayoutWidth = 7;
  string lang = 8;
  string faviconHash = 9;
  string socialImageHash = 10;
  string googleAnalyticsID = 11;
  bool blockSearchIndexing = 12;
  string customCodeHeadStart = 13;
  string customCodeHeadEnd = 14;
  string customCodeBodyStart = 15;
  string customCodeBodyEnd = 16;
  GUID faviconID = 17;
  GUID socialImageID = 18;
  bool addBypassLinks = 19;
  bool ignoreReducedMotion = 20;
  CookieBannerSettings cookieBanner = 21;
}

enum ResponsiveScalingMode {
  REFLOW = 0;
  SCALE = 1;
}

message CMSSelector {
  string cmsCollectionId = 1;
  CMSFilterCritera filterCriteria = 2;
  CMSSelectorSort[] sorts = 3;
  uint limit = 4;
}

message CMSFilterCritera {
  CMSFilterCriteriaMatchType matchType = 1;
  CMSSelectorFilter[] filters = 2;
}

enum CMSFilterCriteriaMatchType {
  MATCH_ALL = 0;
  MATCH_ANY = 1;
}

message CMSSelectorFilter {
  string cmsFieldId = 1;
  CMSSelectorFilterOperator op = 2;
  string comparisonValue = 3;
}

enum CMSSelectorFilterOperator {
  EQUALS = 0;
}

message CMSSelectorSort {
  string cmsFieldId = 1;
  CMSFieldOrderBy orderBy = 2;
}

enum CMSFieldOrderBy {
  ASCENDING = 0;
  DESCENDING = 1;
}

message CMSConsumptionMap {
  CMSConsumptionMapEntry[] entries = 1;
}

message CMSConsumptionMapEntry {
  CMSConsumptionField consumptionField = 1;
  string cmsFieldId = 2;
}

enum CMSConsumptionField {
  MISSING = 0;
  TEXT_DATA = 1;
}

message CMSRichTextStyleMap {
  CMSRichTextStyleEntry[] entries = 1;
}

message CMSRichTextStyleEntry {
  CMSRichTextStyleClass styleClass = 1;
  CMSRichTextDescriptor textDescriptor = 2;
}

enum CMSRichTextStyleClass {
  HEADING1 = 0;
  HEADING2 = 1;
  HEADING3 = 2;
  HEADING4 = 3;
  HEADING5 = 4;
  HEADING6 = 5;
  PARAGRAPH = 6;
  LINK = 7;
  BLOCKQUOTE = 8;
}

message CMSRichTextDescriptor {
  StyleId textStyleId = 1;
  FontName[] fontNameVariants = 2;
}

message RepeaterCmsOverrideData {
  NodeChange[] overrides = 1;
}

message RepeaterOverrideData {
  NodeChange[] parentIndexOverrides = 1;
}

message RepeaterSymbolOverrideData {
  RepeaterPositionOverrides[] overridesByPosition = 1;
}

message RepeaterPositionOverrides {
  ParentIndex position = 1;
  NodeChange[] overrides = 2;
}

message InheritedVariablesData {
  InheritedVariableEntry[] variableIds = 1;
}

message InheritedVariableEntry {
  VariableID variableId = 1;
}

message HubFileAttribution {
  string hubFileId = 1;
  string hubFileName = 2;
}

message ManagedStringData {
  string key = 1;
  string context = 2;
  string locale = 3;
  ManagedStringNode content = 4;
  ManagedStringContentSchema contentSchema = 5;
}

enum ManagedStringContentSchema {
  V0 = 0;
}

enum ManagedStringNodeType {
  TEXT = 0;
  CONCATENATE = 1;
  PLURAL = 2;
  PLACEHOLDER = 3;
}

message ManagedStringNode {
  ManagedStringNodeType type = 1;
  ManagedStringTextNodeData textNodeData = 2;
  ManagedStringConcatenateAstNodeData concatenateNodeData = 3;
  ManagedStringPluralAstNodeData pluralNodeData = 4;
  ManagedStringPlaceholderAstNodeData placeholderNodeData = 5;
}

message ManagedStringTextNodeData {
  string value = 1;
}

message ManagedStringConcatenateAstNodeData {
  ManagedStringNode[] values = 1;
}

enum ManagedStringPluralType {
  ZERO = 0;
  ONE = 1;
  TWO = 2;
  FEW = 3;
  MANY = 4;
  OTHER = 5;
}

message ManagedStringPluralAstNodeData {
  string identifier = 1;
  ManagedStringPluralTypeMapEntry[] conditions = 2;
}

message ManagedStringPluralTypeMapEntry {
  ManagedStringPluralType key = 1;
  ManagedStringNode value = 2;
}

enum ManagedStringFormatType {
  TEXT = 0;
  DATE = 1;
  TIME = 2;
  NUMBER = 3;
}

message ManagedStringPlaceholderAstNodeData {
  string identifier = 1;
  ManagedStringFormatType formatType = 2;
  string formatPattern = 3;
}

message CooperRevertData {
  NodeChange originalValues = 1;
}

message VideoPlayback {
  bool autoplay = 1;
  bool mediaLoop = 2;
  bool muted = 3;
  bool showControls = 4;
  uint startTimeMs = 5;
  uint endTimeMs = 6;
  float playbackRate = 7;
}

message VideoFillPlayback {
  uint startTimeMs = 1;
  uint endTimeMs = 2;
  int64 timelineOffsetUs = 3;
  int64 playbackDurationUs = 4;
  int64 loopPhaseOffsetUs = 5;
  float volume = 6;
  bool mute = 7;
  VariableData volumeVar = 8;
  uint sourceVideoDurationMs = 9;
}

message TimingInfo {
  int64 timelineOffsetUs = 1;
  int64 playbackDurationUs = 2;
  int64 startTimeUs = 3;
}

enum MediaAction {
  PLAY = 0;
  PAUSE = 1;
  TOGGLE_PLAY_PAUSE = 2;
  MUTE = 3;
  UNMUTE = 4;
  TOGGLE_MUTE_UNMUTE = 5;
  SKIP_FORWARD = 6;
  SKIP_BACKWARD = 7;
  SKIP_TO = 8;
  SET_PLAYBACK_RATE = 9;
}

enum AnimationTimelineAction {
  PLAY = 0;
  PAUSE = 1;
  TOGGLE_PLAY_PAUSE = 2;
  SET_PLAYHEAD = 3;
}

message WidgetHoverStyle {
  Paint[] fillPaints = 1;
  Paint[] strokePaints = 2;
  float opacity = 3;
  bool areFillPaintsSet = 4;
  bool areStrokePaintsSet = 5;
  bool isOpacitySet = 6;
}

message WidgetDerivedSubtreeCursor {
  uint sessionID = 1;
  uint counter = 2;
}

message MultiplayerMap {
  MultiplayerMapEntry[] entries = 1;
}

message MultiplayerMapEntry {
  string key = 1;
  string value = 2;
}

message VariableDataMap {
  VariableDataMapEntry[] entries = 1;
}

message VariableDataMapEntry {
  uint nodeField = 1;
  VariableData variableData = 2;
  VariableField variableField = 3;
}

enum VariableField {
  MISSING = 0;
  CORNER_RADIUS = 1;
  PARAGRAPH_SPACING = 2;
  PARAGRAPH_INDENT = 3;
  STROKE_WEIGHT = 4;
  STACK_SPACING = 5;
  STACK_PADDING_LEFT = 6;
  STACK_PADDING_TOP = 7;
  STACK_PADDING_RIGHT = 8;
  STACK_PADDING_BOTTOM = 9;
  VISIBLE = 10;
  TEXT_DATA = 11;
  WIDTH = 12;
  HEIGHT = 13;
  RECTANGLE_TOP_LEFT_CORNER_RADIUS = 14;
  RECTANGLE_TOP_RIGHT_CORNER_RADIUS = 15;
  RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS = 16;
  RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS = 17;
  BORDER_TOP_WEIGHT = 18;
  BORDER_BOTTOM_WEIGHT = 19;
  BORDER_LEFT_WEIGHT = 20;
  BORDER_RIGHT_WEIGHT = 21;
  VARIANT_PROPERTIES = 22;
  STACK_COUNTER_SPACING = 23;
  MIN_WIDTH = 24;
  MAX_WIDTH = 25;
  MIN_HEIGHT = 26;
  MAX_HEIGHT = 27;
  FONT_FAMILY = 28;
  FONT_STYLE = 29;
  FONT_VARIATIONS = 30;
  OPACITY = 31;
  FONT_SIZE = 32;
  LETTER_SPACING = 34;
  LINE_HEIGHT = 36;
  OVERRIDDEN_SYMBOL_ID = 37;
  HYPERLINK = 38;
  CMS_SERIALIZED_RICH_TEXT_DATA = 39;
  SLOT_CONTENT_ID = 40;
  GRID_ROW_GAP = 41;
  GRID_COLUMN_GAP = 42;
  X_POSITION = 43;
  Y_POSITION = 44;
  ROTATION = 45;
  MOTION_TRANSLATION_X = 46;
  MOTION_TRANSLATION_Y = 47;
  MOTION_ROTATION = 48;
  MOTION_SCALE_X = 49;
  MOTION_SCALE_Y = 50;
  MOTION_SHEAR = 51;
  SCROLL_OFFSET_X = 52;
  SCROLL_OFFSET_Y = 53;
  PATH_TRIM_START = 54;
  PATH_TRIM_END = 55;
  DISSOLVE_PROGRESS = 56;
  EASING_DATA = 57;
  MEDIA_CURRENT_TIME = 58;
  TRANSFORM_3D_PERSPECTIVE = 59;
  TRANSFORM_3D_TRANSLATION_Z = 60;
  TRANSFORM_3D_ROTATION_X = 61;
  TRANSFORM_3D_ROTATION_Y = 62;
  TRANSFORM_3D_ROTATION_Z = 63;
  POLYGON_COUNT = 64;
  ARC_DATA_STARTING_ANGLE = 65;
  ARC_DATA_ENDING_ANGLE = 66;
  ARC_DATA_INNER_RADIUS = 67;
  KEYFRAME_VALUE = 68;
  MOTION_TRANSLATION_XY = 69;
  MOTION_SCALE_XY = 70;
  SCENE_3D_PERSPECTIVE = 71;
  STAR_INNER_SCALE = 72;
  MOTION_TRANSFORM_ORIGIN_XY = 73;
  MOTION_TRANSFORM_ORIGIN_X = 74;
  MOTION_TRANSFORM_ORIGIN_Y = 75;
  TEXT_ELEMENT_DELAY = 76;
  TRANSFORM_3D_ROTATION_XYZ = 77;
  STACK_CHILD_MARGIN_TOP = 78;
  STACK_CHILD_MARGIN_RIGHT = 79;
  STACK_CHILD_MARGIN_BOTTOM = 80;
  STACK_CHILD_MARGIN_LEFT = 81;
  TIMELINE_DURATION = 82;
}

message VariableModeBySetMap {
  VariableModeBySetMapEntry[] entries = 1;
}

message VariableModeBySetMapEntry {
  VariableSetID variableSetID = 1;
  GUID variableModeID = 2;
  VariableSetID variableSetExtensionID = 3;
}

message CodeSyntaxMap {
  CodeSyntaxMapEntry[] entries = 1;
}

message CodeSyntaxMapEntry {
  CodeSyntaxPlatform platform = 1;
  string value = 2;
}

message TableMergedCellMap {
  TableMergedCellMapEntry[] entries = 1;
}

message TableMergedCellMapEntry {
  GUID rowId = 1;
  GUID colId = 2;
  int rowSpan = 3;
  int colSpan = 4;
}

message TableRowColumnPositionMap {
  TableRowColumnPositionMapEntry[] entries = 1;
}

message TableRowColumnPositionMapEntry {
  GUID id = 1;
  string position = 2;
}

message GUIDPositionMap {
  GUIDPositionMapEntry[] entries = 1;
}

message GUIDPositionMapEntry {
  GUID id = 1;
  string position = 2;
}

message GUIDGridTrackSizeMap {
  GUIDGridTrackSizeMapEntry[] entries = 1;
}

message GUIDGridTrackSizeMapEntry {
  GUID id = 1;
  GridTrackSize trackSize = 2;
}

message ObjectAnimationList {
  ObjectAnimationListItem[] entries = 1;
}

message ObjectAnimationListItem {
  GUID targetNodeId = 1;
  PrototypeAction animation = 2;
}

message GridTrackSize {
  GridTrackSizingFunction minSizing = 1;
  GridTrackSizingFunction maxSizing = 2;
}

message GridTrackSizingFunction {
  GridTrackSizingType type = 1;
  float value = 2;
}

enum GridTrackSizingType {
  FLEX = 0;
  FIXED = 1;
  HUG = 2;
}

message TableRowColumnSizeMap {
  TableRowColumnSizeMapEntry[] entries = 1;
}

message TableRowColumnSizeMapEntry {
  GUID id = 1;
  float size = 2;
}

message AgendaPositionMap {
  AgendaPositionMapEntry[] entries = 1;
}

message AgendaPositionMapEntry {
  GUID id = 1;
  string position = 2;
}

enum AgendaItemType {
  NODE = 0;
  BLOCK = 1;
}

message AgendaMetadataMap {
  AgendaMetadataMapEntry[] entries = 1;
}

message AgendaMetadataMapEntry {
  GUID id = 1;
  AgendaMetadata data = 2;
}

message AgendaMetadata {
  string name = 1;
  AgendaItemType type = 2;
  GUID targetNodeID = 3;
  AgendaTimerInfo timerInfo = 4;
  AgendaVoteInfo voteInfo = 5;
  AgendaMusicInfo musicInfo = 6;
}

message AgendaTimerInfo {
  uint timerLength = 1;
}

message AgendaVoteInfo {
  uint voteCount = 1;
}

message AgendaMusicInfo {
  string songID = 1;
  uint startTimeMs = 2;
}

enum DiagramLayoutRuleType {
  NONE = 0;
  TREE = 1;
}

struct DiagramParentIndex {
  GUID guid;
  string position;
}

enum DiagramLayoutPaused {
  NO = 0;
  YES = 1;
}

message ComponentPropRef {
  uint nodeField = 1;
  GUID defID = 2;
  string zombieFallbackName = 3;
  ComponentPropNodeField componentPropNodeField = 4;
  bool isDeleted = 5;
}

enum ComponentPropNodeField {
  VISIBLE = 0;
  TEXT_DATA = 1;
  OVERRIDDEN_SYMBOL_ID = 2;
  INHERIT_FILL_STYLE_ID = 3;
  SLOT_CONTENT_ID = 4;
}

message ComponentPropAssignment {
  GUID defID = 1;
  ComponentPropValue value = 2;
  VariableData varValue = 3;
  DerivedTextData legacyDerivedTextData = 4;
}

message ComponentPropDef {
  GUID id = 1;
  string name = 2;
  ComponentPropValue initialValue = 3;
  string sortPosition = 4;
  GUID parentPropDefId = 5;
  ComponentPropType type = 6;
  bool isDeleted = 7;
  ComponentPropPreferredValues preferredValues = 8;
  VariableData varValue = 9;
  ParameterConfig parameterConfig = 10;
  string description = 11;
  SlotPropConfig slotPropConfig = 12;
  ColorArrayConfig colorArrayConfig = 13;
  ComponentPropVisibilityClause[] visibleWhen = 14;
}

message ComponentPropValue {
  bool boolValue = 1;
  TextData textValue = 2;
  GUID guidValue = 3;
  float floatValue = 4;
  EasingData easingData = 5;
  Vector vectorValue = 6;
  Line lineValue = 7;
  Circle circleValue = 8;
  Rotation3D rotation3DValue = 9;
  CirclePoint circlePointValue = 10;
  Gradient gradientValue = 11;
  ColorPoint colorPointValue = 12;
  ColorArray colorArrayValue = 13;
  Paint paintValue = 14;
}

message TimelineData {
  uint64 durationUs = 1;
  bool defaultTimeline = 2;
  GUID parentTimelineDefId = 3;
  PlaybackStyle playbackStyle = 4;
  bool autoplay = 5;
  FrameRate keyframeSnappingFps = 6;
  bool quantizePlayback = 7;
  VariableData durationUsVar = 8;
}

message TimelineDefinitionsMap {
  TimelineDefinitionsMapEntry[] entries = 1;
}

message TimelineDefinitionsMapEntry {
  GUID id = 1;
  TimelineData data = 2;
}

message TimelineAssignmentKey {
  GUID assignedTimelineId = 1;
  GUID containingTimelineId = 2;
}

message TimelineBindingData {
  int64 offsetUs = 1;
  bool disabled = 2;
  bool autoplay = 3;
  PlaybackStyleData playbackStyleInParent = 4;
}

message TimelineAssignmentsMap {
  TimelineAssignmentsMapEntry[] entries = 1;
}

message TimelineAssignmentsMapEntry {
  TimelineAssignmentKey key = 1;
  TimelineBindingData value = 2;
}

enum ComponentPropType {
  BOOL = 0;
  TEXT = 1;
  COLOR = 2;
  INSTANCE_SWAP = 3;
  VARIANT = 4;
  NUMBER = 5;
  IMAGE = 6;
  SLOT = 7;
  EASING = 8;
  COLOR_ARRAY = 9;
  VECTOR = 10;
  LINE = 11;
  CIRCLE = 12;
  ROTATION_3D = 13;
  CIRCLE_POINT = 14;
  GRADIENT = 15;
  COLOR_POINT = 16;
  PAINT = 17;
  NODE = 18;
}

message ComponentPropPreferredValues {
  string[] stringValues = 1;
  InstanceSwapPreferredValue[] instanceSwapValues = 2;
  VariableData[] parameterValues = 3;
}

message ComponentPropVisibilityClause {
  ComponentPropSiblingMatch[] siblingPropDefMatches = 1;
}

message ComponentPropSiblingMatch {
  string propName = 1;
  ComponentPropVisibilityValue[] anyOf = 2;
}

message ComponentPropVisibilityValue {
  string stringValue = 1;
  float floatValue = 2;
  bool boolValue = 3;
}

message ParameterConfig {
  NumberPropConfig numberPropConfig = 1;
  ParameterConfigControl control = 2;
  SliderConfig sliderConfig = 3;
  VariableData label = 4;
  InputConfig inputConfig = 5;
  SelectConfig selectConfig = 6;
  PointConfig pointConfig = 7;
  LineConfig lineConfig = 8;
  PointRadiusConfig pointRadiusConfig = 9;
  Rotation3DConfig rotation3DConfig = 10;
  CirclePointConfig circlePointConfig = 11;
  ColorPointConfig colorPointConfig = 12;
  bool showDividerAbove = 13;
}

enum ParameterConfigControl {
  DEFAULT = 0;
  SLIDER = 1;
  INPUT = 2;
  SELECT = 3;
}

message InputConfig {
  VariableData unit = 1;
  VariableData min = 2;
  VariableData max = 3;
  string icon = 4;
}

message SliderConfig {
  VariableData min = 1;
  VariableData max = 2;
  VariableData step = 3;
  VariableData unit = 4;
}

enum PointMode {
  CANVAS_AND_UI = 0;
  CANVAS = 1;
  UI = 2;
}

message PointConfig {
  PointMode mode = 1;
  NumberUnits unit = 2;
}

message Line {
  Vector a = 1;
  Vector b = 2;
}

message LineConfig {
  PointMode mode = 1;
  NumberUnits unit = 2;
}

message Circle {
  Vector center = 1;
  float radius = 2;
}

message PointRadiusConfig {
  PointMode mode = 1;
  NumberUnits positionUnit = 2;
  NumberUnits radiusUnit = 3;
  float minRadius = 4;
  float maxRadius = 5;
}

message Rotation3D {
  float x = 1;
  float y = 2;
  float z = 3;
  float translateZ = 4;
}

message Rotation3DConfig {
  PointMode mode = 1;
}

message CirclePoint {
  Vector center = 1;
  float radius = 2;
  float angle = 3;
}

message CirclePointConfig {
  PointMode mode = 1;
  NumberUnits positionUnit = 2;
  NumberUnits radiusUnit = 3;
  float minRadius = 4;
  float maxRadius = 5;
}

message ColorPoint {
  Vector point = 1;
  VariableData color = 2;
}

message ColorPointConfig {
  PointMode mode = 1;
  NumberUnits unit = 2;
}

message Gradient {
  GradientStop[] stops = 1;
}

message GradientStop {
  float position = 1;
  VariableData color = 2;
}

message GradientParameterValue {
  ColorStop[] stops = 1;
  Matrix transform = 2;
  float opacity = 3;
}

message SelectOption {
  VariableData value = 1;
  string label = 2;
  string icon = 3;
}

message SelectConfig {
  SelectOption[] options = 1;
}

message ColorArrayConfig {
  uint minLength = 1;
  uint maxLength = 2;
}

message SlotPropConfig {
  bool stretchChildOnInsert = 1;
  bool displayByDefault = 2;
  uint minChildren = 3;
  uint maxChildren = 4;
  bool allowPreferredValuesOnly = 5;
}

message NumberPropConfig {
  ParameterConfigControl control = 1;
  VariableData min = 2;
  VariableData max = 3;
  VariableData step = 4;
}

message InstanceSwapPreferredValue {
  InstanceSwapPreferredValueType type = 1;
  string key = 2;
}

enum InstanceSwapPreferredValueType {
  COMPONENT = 0;
  STATE_GROUP = 1;
}

enum WidgetEvent {
  MOUSE_DOWN = 0;
  CLICK = 1;
  TEXT_EDIT_END = 2;
  ATTACHED_STICKABLES_CHANGED = 3;
  STUCK_STATUS_CHANGED = 4;
}

enum WidgetInputBehavior {
  WRAP = 0;
  TRUNCATE = 1;
  MULTILINE = 2;
}

message WidgetMetadata {
  string pluginID = 1;
  string pluginVersionID = 2;
  string widgetName = 3;
  bool isResizable = 4;
  bool isRotatable = 5;
}

enum WidgetPropertyMenuItemType {
  ACTION = 0;
  SEPARATOR = 1;
  COLOR = 2;
  DROPDOWN = 3;
  COLOR_SELECTOR = 4;
  TOGGLE = 5;
  LINK = 6;
}

message WidgetPropertyMenuSelectorOption {
  string option = 1;
  string tooltip = 2;
}

enum WidgetInputTextNodeType {
  WIDGET_CONTROLLED = 0;
  RICH_TEXT = 1;
}

message WidgetPropertyMenuItem {
  string propertyName = 1;
  string tooltip = 2;
  WidgetPropertyMenuItemType itemType = 3;
  string icon = 4;
  WidgetPropertyMenuSelectorOption[] options = 5;
  string selectedOption = 6;
  bool isToggled = 7;
  string href = 8;
  bool allowCustomColor = 9;
}

enum CodeBlockLanguage {
  TYPESCRIPT = 0;
  CPP = 1;
  RUBY = 2;
  CSS = 3;
  JAVASCRIPT = 4;
  HTML = 5;
  JSON = 6;
  GRAPHQL = 7;
  PYTHON = 8;
  GO = 9;
  SQL = 10;
  SWIFT = 11;
  KOTLIN = 12;
  RUST = 13;
  BASH = 14;
  PLAINTEXT = 15;
  MARKDOWN = 16;
}

enum CodeBlockTheme {
  FIGJAM_DARK = 0;
  DRACULA = 1;
  DUOTONE_SEA = 2;
  DUOTONE_SPACE = 3;
  DUOTONE_EARTH = 4;
  DUOTONE_FOREST = 5;
  DUOTONE_LIGHT = 6;
}

enum SpecBlockType {
  DEFAULT = 0;
  PARAGRAPH = 1;
  HEADING_1 = 2;
  HEADING_2 = 3;
  HEADING_3 = 4;
  HEADING_4 = 5;
  HEADING_5 = 6;
  HEADING_6 = 7;
  CODE_BLOCK = 8;
  BLOCK_QUOTE = 9;
  HORIZONTAL_RULE = 10;
  ORDERED_LIST_ITEM = 11;
  UNORDERED_LIST_ITEM = 12;
  DOCUMENT = 13;
  TABLE = 14;
  TABLE_ROW = 15;
  TABLE_CELL = 16;
  TODO_LIST_ITEM_UNCHECKED = 17;
  TODO_LIST_ITEM_CHECKED = 18;
  IMAGE = 19;
  EMBED = 20;
  EMBEDDED_CANVAS = 21;
  VIDEO = 22;
  CODE_LAYER = 23;
}

enum InternalEnumForTest {
  OLD = 1;
}

message InternalDataForTest {
  int testFieldA = 1;
}

message StateGroupPropertyValueOrder {
  string property = 1;
  string[] values = 2;
}

enum BackfillError {
  NONE = 0;
  TRANSIENT_RETRYING = 1;
  PERMANENTLY_FAILED = 2;
  PASTE_FAILED = 3;
}

message PartialPasteAnnotation {
  bool isPartial = 1;
  uint64 annotatedAt = 2;
  BackfillError errorState = 3;
  bool upserted = 4;
}

message VariantPropSpec {
  GUID propDefId = 1;
  string value = 2;
}

message TextListData {
  int listID = 1;
  BulletType bulletType = 2;
  int indentationLevel = 3;
  int lineNumber = 4;
}

enum BulletType {
  ORDERED = 0;
  UNORDERED = 1;
  INDENT = 2;
  NO_LIST = 3;
}

message TextLineData {
  LineType lineType = 1;
  int styleId = 10;
  int indentationLevel = 2;
  SourceDirectionality sourceDirectionality = 9;
  Directionality directionality = 3;
  DirectionalityIntent directionalityIntent = 4;
  int downgradeStyleId = 5;
  int consistencyStyleId = 6;
  int listStartOffset = 7;
  bool isFirstLineOfList = 8;
  bool isLineChecked = 11;
}

message DerivedTextLineData {
  Directionality directionality = 1;
}

enum LineType {
  PLAIN = 0;
  ORDERED_LIST = 1;
  UNORDERED_LIST = 2;
  BLOCKQUOTE = 3;
  HEADER = 4;
  CHECKLIST = 5;
}

enum SourceDirectionality {
  AUTO = 0;
  LTR = 1;
  RTL = 2;
}

enum Directionality {
  LTR = 0;
  RTL = 1;
}

enum DirectionalityIntent {
  IMPLICIT = 0;
  EXPLICIT = 1;
}

message PrototypeInteraction {
  GUID id = 1;
  PrototypeEvent event = 2;
  PrototypeAction[] actions = 3;
  bool isDeleted = 4;
  int stateManagementVersion = 5;
}

message PrototypeEvent {
  InteractionType interactionType = 1;
  bool interactionMaintained = 2;
  float interactionDuration = 3;
  KeyTrigger keyTrigger = 4;
  string voiceEventPhrase = 5;
  float transitionTimeout = 6;
  float mediaHitTime = 7;
  VariableData transitionTimeoutVar = 8;
}

message PrototypeVariableTarget {
  VariableID id = 1;
  NodeFieldAlias nodeFieldAlias = 2;
}

message ConditionalActions {
  PrototypeAction[] actions = 1;
  VariableData condition = 2;
}

message PrototypeAction {
  GUID transitionNodeID = 1;
  TransitionType transitionType = 2;
  float transitionDuration = 3;
  EasingType easingType = 4;
  VariableData transitionDurationVar = 46;
  VariableData easingVar = 47;
  float transitionTimeout = 5;
  bool transitionShouldSmartAnimate = 6;
  bool enableJitSmartAnimate = 43;
  InterpolationColorSpace interpolationColorSpace = 44;
  InterpolationHueMethod interpolationHueMethod = 45;
  ConnectionType connectionType = 7;
  Vector overlayRelativePosition = 9;
  NavigationType navigationType = 10;
  bool transitionPreserveScroll = 11;
  float[] easingFunction = 12;
  Vector extraScrollOffset = 13;
  bool transitionResetScrollPosition = 25;
  bool transitionResetInteractiveComponents = 26;
  bool transitionOverridesEnabled = 42;
  string connectionURL = 8;
  bool openUrlInNewTab = 18;
  VariableData linkParam = 34;
  CMSItemPageTarget cmsTarget = 35;
  GUID targetVariableID = 14;
  VariableAnyValue targetVariableValue = 15;
  PrototypeVariableTarget targetVariable = 19;
  VariableData targetVariableData = 20;
  MediaAction mediaAction = 16;
  bool transitionResetVideoPosition = 17;
  float mediaSkipToTime = 21;
  float mediaSkipByAmount = 22;
  float mediaPlaybackRate = 36;
  VariableData[] conditions = 23;
  ConditionalActions[] conditionalActions = 24;
  VariableSetID targetVariableSetID = 27;
  GUID targetVariableModeID = 28;
  string targetVariableSetKey = 29;
  VariableSetID variableSetTargetExtensionId = 38;
  AnimationType animationType = 30;
  GUID animationTargetId = 31;
  AnimationPhase animationPhase = 32;
  AnimationState animationState = 33;
  bool simpleLink = 37;
  AnimationTimelineAction animationTimelineAction = 39;
  GUID animationTimelineDefId = 41;
  float animationSkipToTime = 40;
}

enum AnimationPhase {
  IN = 0;
  OUT = 1;
}

enum AnimationType {
  NONE = 0;
  FADE = 1;
  SLIDE_FROM_LEFT = 2;
  SLIDE_FROM_RIGHT = 3;
  SLIDE_FROM_TOP = 4;
  SLIDE_FROM_BOTTOM = 5;
}

message AnimationState {
  float opacity = 1;
  Matrix transform = 2;
}

message PrototypeStartingPoint {
  string name = 1;
  string description = 2;
  string position = 3;
}

enum TriggerDevice {
  KEYBOARD = 0;
  UNKNOWN_CONTROLLER = 1;
  XBOX_ONE = 2;
  PS4 = 3;
  SWITCH_PRO = 4;
}

message KeyTrigger {
  int[] keyCodes = 1;
  TriggerDevice triggerDevice = 2;
}

message Hyperlink {
  string url = 1;
  GUID guid = 2;
  CMSItemPageTarget cmsTarget = 4;
  bool openInNewTab = 3;
}

message CMSItemPageTarget {
  GUID nodeId = 1;
  string cmsItemId = 2;
  string fieldSchemaId = 3;
}

enum MentionSource {
  DEFAULT = 0;
  COPY_DUPLICATE = 1;
  SILENT_INSERT = 2;
}

message Mention {
  GUID id = 1;
  string mentionedUserId = 2;
  string mentionedByUserId = 3;
  string fileKey = 4;
  MentionSource source = 5;
  uint64 mentionedUserIdInt = 6;
  uint64 mentionedByUserIdInt = 7;
  string mentionedUserGroupId = 8;
}

message EmbedData {
  string url = 1;
  string srcUrl = 2;
  string title = 3;
  string thumbnailUrl = 4;
  float width = 5;
  float height = 6;
  string embedType = 7;
  string thumbnailImageHash = 8;
  string faviconImageHash = 9;
  string provider = 10;
  string originalText = 11;
  string description = 12;
  string embedVersionId = 13;
  bool isPublishedSite = 14;
}

message StampData {
  string userId = 1;
  string votingSessionId = 2;
  string stampedByUserId = 3;
}

message LinkPreviewData {
  string url = 1;
  string title = 2;
  string provider = 3;
  string description = 4;
  string thumbnailImageHash = 5;
  string faviconImageHash = 6;
  float thumbnailImageWidth = 7;
  float thumbnailImageHeight = 8;
}

message Viewport {
  Rect canvasSpaceBounds = 1;
  bool pixelPreview = 2;
  float pixelDensity = 3;
  GUID canvasGuid = 4;
}

message Mouse {
  MouseCursor cursor = 1;
  Vector canvasSpaceLocation = 2;
  Rect canvasSpaceSelectionBox = 3;
  GUID canvasGuid = 4;
  uint cursorHiddenReason = 5;
}

struct Click {
  uint id;
  Vector point;
}

struct ScrollPosition {
  GUID node;
  Vector scrollOffset;
}

struct TriggeredOverlay {
  GUID overlayGuid;
  GUID hotspotGuid;
  GUID swapGuid;
}

message TriggeredOverlayData {
  GUID overlayGuid = 1;
  GUID hotspotGuid = 2;
  GUID swapGuid = 3;
  GUID prototypeInteractionGuid = 4;
  GUIDPath hotspotBlueprintId = 5;
}

message TriggeredSetVariableActionData {
  GUID nodeForFindingTopmostScreenId = 1;
  string targetVariableId = 2;
  string targetVariableData = 3;
  string resolvedVariableModes = 4;
}

message TriggeredSetVariableModeActionData {
  GUID nodeForFindingTopmostScreenId = 1;
  string targetVariableSetKey = 2;
  string targetVariableModeId = 3;
  VariableSetID targetVariableSetId = 4;
}

message VideoStateChangeData {
  GUID targetNodeId = 1;
  bool isPlaying = 2;
  bool isPlayingSound = 3;
  uint[] currentTimes = 4;
  uint actionTakenTimestamp = 5;
  float playbackRate = 6;
  bool hasMuteOverride = 7;
  uint64 timelinePositionUs = 8;
  uint64[] nativeSourceTimesUs = 9;
  TimelinePlaybackStateData sharedTimelineState = 10;
}

message TimelinePlaybackStateData {
  uint status = 1;
  uint64 playbackTimeUs = 2;
  GUID timelineRootId = 3;
  GUID timelineDefId = 4;
  GUID focusedSubtimelineRootId = 5;
  bool reversing = 6;
  bool timelinePlaybackUnboundFromParent = 7;
  bool timelinePlaybackOverridesAutoplay = 8;
}

message EmbeddedPrototypeData {
  GUID nodeId = 1;
  uint sessionId = 2;
}

message PresentedState {
  GUID baseScreenID = 1;
  TriggeredOverlayData[] overlays = 2;
}

enum TransitionDirection {
  FORWARD = 0;
  REVERSE = 1;
}

message TopLevelPlaybackChange {
  PresentedState oldState = 1;
  PresentedState newState = 2;
  GUIDPath hotspotBlueprintID = 3;
  GUID interactionID = 4;
  bool isHotspotInNewPresentedState = 5;
  TransitionDirection direction = 6;
  GUIDPath instanceStablePath = 7;
}

message InstanceStateChange {
  GUID stateID = 1;
  GUID interactionID = 2;
  GUIDPath hotspotStablePath = 3;
  GUIDPath instanceStablePath = 4;
  PlaybackChangePhase phase = 5;
}

message TextCursor {
  Rect selectionBox = 1;
  GUID canvasGuid = 2;
  GUID textNodeGuid = 3;
}

message TextSelection {
  Rect[] selectionBoxes = 1;
  GUID canvasGuid = 2;
  GUID textNodeGuid = 3;
  Vector textSelectionRange = 4;
  GUID textNodeOrContainingIfGuid = 5;
  GUID tableCellRowId = 6;
  GUID tableCellColId = 7;
}

enum PlaybackChangePhase {
  INITIATED = 0;
  ABORTED = 1;
  COMMITTED = 2;
}

message PlaybackChangeKeyframe {
  PlaybackChangePhase phase = 1;
  float progress = 2;
  float timestamp = 3;
}

message StateMapping {
  GUIDPath stablePath = 1;
  TopLevelPlaybackChange lastTopLevelChange = 2;
  PlaybackChangeKeyframe lastTopLevelChangeStatus = 3;
  float timestamp = 4;
}

message ScrollMapping {
  GUIDPath blueprintID = 1;
  uint overlayIndex = 2;
  Vector scrollOffset = 3;
}

message PlaybackUpdate {
  TopLevelPlaybackChange lastTopLevelChange = 1;
  PlaybackChangeKeyframe lastTopLevelChangeStatus = 2;
  ScrollMapping[] scrollMappings = 3;
  float timestamp = 4;
  Vector pointerLocation = 5;
  bool isTopLevelFrameChange = 6;
  StateMapping[] stateMappings = 7;
}

message ChatMessage {
  string text = 1;
  string previousText = 2;
}

message VoiceMetadata {
  string connectedCallId = 1;
}

message AprilFunCursor {
  string id = 1;
  bool trailEnabled = 2;
}

message AprilFunFigPal {
  string customization = 1;
  string name = 2;
}

message SanrioCharacter {
  string character = 1;
}

enum Heartbeat {
  FOREGROUND = 0;
  BACKGROUND = 1;
}

enum SitesViewState {
  FILE = 0;
  CODE = 1;
  DAKOTA = 2;
  SETTINGS = 3;
  INSERT = 4;
  VARIABLES = 5;
}

enum DesignFullPageViewState {
  NONE = 0;
  DESIGN_SYSTEM = 1;
  VARIABLES = 2;
}

message AgentInfo {
  string name = 1;
  string logo = 2;
  string oauthClientId = 3;
}

enum AgentActivityStatus {
  RUNNING = 1;
  COMPLETED = 2;
}

message AgentCanvasActivity {
  GUID[] nodeIds = 1;
  AgentActivityStatus status = 2;
  string triggeringUserId = 3;
}

message UserChange {
  uint sessionID = 1;
  string stableSessionID = 44;
  bool connected = 2;
  string name = 3;
  Color color = 4;
  string imageURL = 5;
  Viewport viewport = 6;
  Mouse mouse = 7;
  GUID[] selection = 8;
  uint[] observing = 9;
  string deviceName = 10;
  Click[] recentClicks = 11;
  ScrollPosition[] scrollPositions = 12;
  TriggeredOverlay[] triggeredOverlays = 13;
  string userID = 14;
  GUID lastTriggeredHotspot = 15;
  GUID lastTriggeredPrototypeInteractionID = 16;
  uint lastTriggeredObjectAnimationIndex = 38;
  TriggeredOverlayData[] triggeredOverlaysData = 17;
  PlaybackUpdate[] playbackUpdates = 18;
  ChatMessage chatMessage = 19;
  VoiceMetadata voiceMetadata = 20;
  bool canWrite = 21;
  bool highFiveStatus = 22;
  InstanceStateChange[] instanceStateChanges = 23;
  TextCursor textCursor = 24;
  TextSelection textSelection = 25;
  uint connectedAtTimeS = 26;
  bool focusOnTextCursor = 27;
  Heartbeat heartbeat = 28;
  TriggeredSetVariableActionData[] triggeredSetVariableActionData = 29;
  VideoStateChangeData[] videoStateChangeData = 30;
  string clientID = 31;
  GUID focusedSlideId = 32;
  TriggeredSetVariableModeActionData[] triggeredSetVariableModeActionData = 33;
  AprilFunCursor aprilFunCursor = 34;
  EmbeddedPrototypeData[] embeddedPrototypeData = 35;
  GUID activeSlidesEmbeddablePrototype = 36;
  GUID[] activeEmbeddedPrototypes = 43;
  GUID activeCodeComponentId = 37;
  AprilFunFigPal aprilFunFigPal = 39;
  CollaborativeTextSelection collaborativeTextSelection = 40;
  SitesViewState sitesViewState = 41;
  NodeChatExchange[] nodeChatExchanges = 42;
  DesignFullPageViewState designFullPageViewState = 45;
  AgentInfo agentInfo = 46;
  TimelinePlaybackStateData[] timelinePlaybackState = 47;
  AgentCanvasActivity agentCanvasActivity = 48;
  string assistantThreadId = 49;
  SanrioCharacter sanrioCharacter = 50;
}

message InteractiveSlideElementChange {
  string userID = 1;
  string anonymousUserID = 2;
  GUID nodeID = 3;
  string responseData = 4;
}

message NodeStatusChange {
  GUID[] nodeIds = 1;
  SectionStatusInfo statusInfo = 2;
}

message BuzzApprovalAssetEntry {
  GUID assetNodeId = 1;
  bool approved = 2;
}

message BuzzApprovalChange {
  BuzzApprovalAssetEntry[] assetEntries = 1;
  GUID canvasGridNodeId = 2;
  string requestId = 3;
}

enum SceneGraphQueryBehavior {
  DEFAULT = 0;
  CONTAINING_PAGE = 1;
  PLUGIN = 2;
}

enum SceneGraphQueryMode {
  ADD = 0;
  SET = 1;
}

message SceneGraphQuery {
  GUID startingNode = 1;
  uint depth = 2;
  SceneGraphQueryBehavior behavior = 3;
}

message NodeChangesMetadata {
  uint blobsFieldOffset = 1;
}

message CursorReaction {
  string imageUrl = 1;
}

message TimerInfo {
  bool isPaused = 1;
  uint timeRemainingMs = 2;
  uint totalTimeMs = 3;
  uint timerID = 4;
  string setBy = 5;
  uint songID = 6;
  uint lastReceivedSongTimestampMs = 7;
  string songUUID = 8;
}

message MusicInfo {
  bool isPaused = 1;
  uint messageID = 2;
  string songID = 3;
  uint lastReceivedSongTimestampMs = 4;
  bool isStopped = 5;
}

message PresenterNomination {
  uint sessionID = 1;
  bool isCancelled = 2;
}

message PresenterInfo {
  uint sessionID = 1;
  PresenterNomination nomination = 2;
  bool isReconnected = 3;
}

message ClientBroadcast {
  uint sessionID = 1;
  CursorReaction cursorReaction = 2;
  TimerInfo timer = 3;
  PresenterInfo presenter = 4;
  PresenterInfo prototypePresenter = 5;
  MusicInfo music = 6;
}

enum PasteAssetType {
  UNKNOWN = 0;
  VARIABLE = 1;
  STYLE_PROPERTIES = 2;
  STYLE_PROPERTIES_FILL = 3;
  STYLE_PROPERTIES_STROKE = 4;
  STYLE_PROPERTIES_EFFECT = 5;
}

enum NodeChangeOrder {
  GUID = 0;
  PREORDER = 1;
  TOPOLOGICAL = 2;
}

message ChangeSetIdentifiers {
  string clientLifecycleId = 1;
  string toolCallId = 2;
}

message Message {
  MessageType type = 1;
  uint sessionID = 2;
  string stableSessionID = 42;
  uint ackID = 3;
  bool isRetransmission = 37;
  NodeChange[] nodeChanges = 4;
  UserChange[] userChanges = 5;
  InteractiveSlideElementChange interactiveSlideElementChange = 32;
  NodeStatusChange nodeStatusChange = 36;
  BuzzApprovalChange buzzApprovalChange = 44;
  Blob[] blobs = 6;
  uint blobBaseIndex = 30;
  string signalName = 7;
  Access access = 8;
  string styleSetName = 9;
  StyleSetType styleSetType = 10;
  StyleSetContentType styleSetContentType = 11;
  int pasteID = 12;
  Vector pasteOffset = 13;
  string pasteFileKey = 14;
  string signalPayload = 15;
  SceneGraphQuery[] sceneGraphQueries = 16;
  NodeChangesMetadata nodeChangesMetadata = 17;
  uint fileVersion = 18;
  bool pasteIsPartiallyOutsideEnclosingFrame = 19;
  GUID pastePageId = 20;
  bool isCut = 21;
  Message[] localUndoStack = 22;
  Message[] localRedoStack = 23;
  ClientBroadcast[] broadcasts = 24;
  uint reconnectSequenceNumber = 25;
  string pasteBranchSourceFileKey = 26;
  EditorType pasteEditorType = 27;
  string postSyncActions = 28;
  GUID[] publishedAssetGuids = 29;
  bool dirtyFromInitialLoad = 31;
  ClipboardSelectionRegion[] clipboardSelectionRegions = 33;
  EncodedOffsetsIndex encodedOffsetsIndex = 34;
  bool hasRepeatingContent = 35;
  uint64 sentTimestamp = 38;
  AnnotationCategory[] annotationCategories = 39;
  ClientRenderedMetadata clientRenderedMetadata = 40;
  PasteAssetType pasteAssetType = 41;
  ObjectAnimationList objectAnimations = 43;
  SceneGraphQueryMode sceneGraphQueryMode = 45;
  GUID[] undoBatchPageIds = 46;
  string originFileKey = 47;
  NodeChangeOrder nodeChangeOrder = 48;
  ChangeSetIdentifiers changeSetIdentifiers = 49;
}

message EncodedOffsetsIndex {
  uint nodeChangesFieldOffset = 1;
  uint nodeChangesFieldLength = 2;
  uint blobsFieldOffset = 3;
  GUIDAndEncodedOffset[] nodeChangeOffsets = 4;
}

struct GUIDAndEncodedOffset {
  GUID guid;
  uint offset;
}

message DiffChunk {
  uint[] nodeChanges = 1;
  NodePhase phase = 2;
  NodeChange displayNode = 3;
  GUID canvasId = 4;
  string canvasName = 5;
  bool canvasIsInternal = 6;
  uint[] chunksAffectingThisChunk = 7;
  NodeChange[] basisParentHierarchy = 8;
  NodeChange[] parentHierarchy = 9;
  GUID[] basisParentHierarchyGuids = 10;
  GUID[] parentHierarchyGuids = 11;
}

enum DiffType {
  BRANCHING = 0;
  NODE_CHANGES_ONLY = 1;
}

message DiffPayload {
  NodeChange[] nodeChanges = 1;
  Blob[] blobs = 2;
  DiffChunk[] diffChunks = 3;
  NodeChange[] diffBasis = 4;
  NodeChange[] basisParentNodeChanges = 5;
  NodeChange[] parentNodeChanges = 6;
  DiffType diffType = 7;
}

enum RichMediaType {
  ANIMATED_IMAGE = 0;
  VIDEO = 1;
}

message RichMediaData {
  string mediaHash = 1;
  RichMediaType richMediaType = 2;
}

enum LengthUnit {
  AUTO = 0;
  PIXELS = 1;
  PERCENT = 2;
  REM = 3;
}

message Length {
  float value = 1;
  LengthUnit unit = 2;
}

enum Unit {
  AUTO = 0;
  PIXELS = 1;
  PERCENT = 2;
  REM = 3;
}

message UnitNumber {
  float value = 1;
  Unit unit = 2;
}

enum VariableDataType {
  BOOLEAN = 0;
  FLOAT = 1;
  STRING = 2;
  ALIAS = 3;
  COLOR = 4;
  EXPRESSION = 5;
  MAP = 6;
  SYMBOL_ID = 7;
  FONT_STYLE = 8;
  TEXT_DATA = 9;
  INVALID = 10;
  NODE_FIELD_ALIAS = 11;
  CMS_ALIAS = 12;
  PROP_REF = 13;
  IMAGE = 14;
  MANAGED_STRING_ALIAS = 15;
  LINK = 16;
  JS_RUNTIME_ALIAS = 17;
  SLOT_CONTENT_ID = 18;
  DATE = 19;
  KEYFRAME_TRACK_ID = 20;
  KEYFRAME_TRACK_PARAMETER_DATA = 21;
  EASING = 22;
  TIMING = 23;
  VECTOR = 24;
  COLOR_ARRAY = 25;
  LINE = 26;
  CIRCLE = 27;
  ROTATION_3D = 28;
  CIRCLE_POINT = 29;
  GRADIENT = 30;
  COLOR_POINT = 31;
  GRADIENT_PAINT = 32;
  PAINT = 33;
  LENGTH = 34;
  TRANSITION_PARAMETER_DATA = 35;
  UNIT_NUMBER = 36;
}

enum VariableResolvedDataType {
  BOOLEAN = 0;
  FLOAT = 1;
  STRING = 2;
  COLOR = 4;
  MAP = 5;
  SYMBOL_ID = 6;
  FONT_STYLE = 7;
  TEXT_DATA = 8;
  IMAGE = 9;
  LINK = 10;
  JS_RUNTIME_ALIAS = 11;
  SLOT_CONTENT_ID = 12;
  KEYFRAME_TRACK_ID = 13;
  KEYFRAME_TRACK_PARAMETER_DATA = 14;
  EASING = 15;
  TIMING = 16;
  VECTOR = 17;
  COLOR_ARRAY = 18;
  LINE = 19;
  CIRCLE = 20;
  ROTATION_3D = 21;
  CIRCLE_POINT = 22;
  GRADIENT = 23;
  COLOR_POINT = 24;
  GRADIENT_PAINT = 25;
  PAINT = 26;
  LENGTH = 27;
  TRANSITION_PARAMETER_DATA = 28;
  UNIT_NUMBER = 29;
}

message VariableAnyValue {
  bool boolValue = 1;
  string textValue = 2;
  float floatValue = 3;
  VariableID alias = 4;
  Color colorValue = 5;
  Expression expressionValue = 6;
  VariableMap mapValue = 7;
  SymbolId symbolIdValue = 8;
  VariableFontStyle fontStyleValue = 9;
  TextData textDataValue = 10;
  NodeFieldAlias nodeFieldAliasValue = 11;
  CMSAlias cmsAliasValue = 12;
  PropRefValue propRefValue = 13;
  ImageParameterValue imageValue = 14;
  ManagedStringAlias managedStringAliasValue = 15;
  Hyperlink linkValue = 16;
  JsRuntimeAlias jsRuntimeAliasValue = 17;
  SlotContentId slotContentIdValue = 18;
  KeyframeTrackId keyframeTrackIdValue = 19;
  KeyframeTrackParameterValue keyframeTrackParameterValue = 20;
  EasingData easingValue = 21;
  Vector vectorValue = 22;
  ColorArray colorArrayValue = 23;
  Line lineValue = 24;
  Circle circleValue = 25;
  Rotation3D rotation3DValue = 26;
  CirclePoint circlePointValue = 27;
  Gradient gradientValue = 28;
  ColorPoint colorPointValue = 29;
  GradientParameterValue gradientParameterValue = 30;
  Paint paintValue = 31;
  Length lengthValue = 32;
  TransitionParameterValue transitionParameterValue = 33;
  UnitNumber unitNumberValue = 34;
}

enum ExpressionFunction {
  ADDITION = 0;
  SUBTRACTION = 1;
  RESOLVE_VARIANT = 2;
  MULTIPLY = 3;
  DIVIDE = 4;
  EQUALS = 5;
  NOT_EQUAL = 6;
  LESS_THAN = 7;
  LESS_THAN_OR_EQUAL = 8;
  GREATER_THAN = 9;
  GREATER_THAN_OR_EQUAL = 10;
  AND = 11;
  OR = 12;
  NOT = 13;
  STRINGIFY = 14;
  TERNARY = 15;
  VAR_MODE_LOOKUP = 16;
  NEGATE = 17;
  IS_TRUTHY = 18;
  KEYFRAME = 19;
  COMPOSE_COLOR = 20;
  PAINT_TO_COLOR = 21;
  RESOLVE_LENGTH = 22;
  TRANSITION = 23;
}

message Expression {
  ExpressionFunction expressionFunction = 1;
  VariableData[] expressionArguments = 2;
}

message VariableMapValue {
  string key = 1;
  VariableData value = 2;
  GUID guidKey = 3;
}

message VariableMap {
  VariableMapValue[] values = 1;
}

message ColorArray {
  VariableData[] colors = 1;
}

message VariableFontStyle {
  VariableData asString = 1;
  VariableData asFloat = 2;
  VariableData asVariations = 3;
}

message ImageParameterValue {
  Image image = 1;
  Image imageThumbnail = 2;
  Image animatedImage = 6;
  string altText = 3;
  uint originalImageHeight = 4;
  uint originalImageWidth = 5;
  uint animationFrame = 7;
}

message ThumbnailInfo {
  GUID nodeID = 1;
  string thumbnailVersion = 2;
}

message AiCanvasPrompt {
  string userPrompt = 1;
  string authorId = 2;
  GUID[] parentNodeIds = 3;
}

message NodeFieldAlias {
  GUIDPath stablePathToNode = 1;
  NodeFieldAliasType nodeField = 2;
  string indexOrKey = 3;
}

enum NodeFieldAliasType {
  MISSING = 0;
  COMPONENT_PROP_ASSIGNMENTS = 1;
}

message CMSAlias {
  string collectionId = 1;
  string itemId = 2;
  string fieldId = 3;
  VariableDataType type = 4;
}

message JsRuntimeAlias {
  string lookupKey = 1;
}

message PropRefValue {
  GUID defId = 1;
}

message ManagedStringId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ManagedStringPlaceholderMapEntry {
  string key = 1;
  string value = 2;
}

message SlotContentId {
  GUID guid = 1;
}

message ManagedStringAlias {
  ManagedStringId managedStringId = 1;
  ManagedStringPlaceholderMapEntry[] placeholderValues = 2;
}

message KeyframeTrackId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message AnimationPresetId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ToolId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CustomEffectId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message TRSSTransform2D {
  Vector translation = 1;
  float rotation = 2;
  Vector scale = 3;
  float shearX = 4;
}

message TextElementDelayBehaviour {
  bool enabled = 1;
  TextElementGrouping grouping = 2;
  float delayMs = 3;
  TextElementDelayOrder order = 4;
  bool clipContent = 5;
  TextElementTransformOriginMode transformOriginMode = 6;
  Vector transformOrigin = 7;
}

message VariableData {
  VariableAnyValue value = 1;
  VariableDataType dataType = 2;
  VariableResolvedDataType resolvedDataType = 3;
}

message VariableSetMode {
  GUID id = 1;
  string name = 2;
  string sortPosition = 3;
  VariableSetID parentVariableSetId = 4;
  GUID parentModeId = 5;
}

message VariableDataValues {
  VariableDataValuesEntry[] entries = 1;
}

message VariableDataValuesEntry {
  GUID modeID = 1;
  VariableData variableData = 2;
}

enum VariableScope {
  ALL_SCOPES = 0;
  TEXT_CONTENT = 1;
  CORNER_RADIUS = 2;
  WIDTH_HEIGHT = 3;
  GAP = 4;
  ALL_FILLS = 5;
  FRAME_FILL = 6;
  SHAPE_FILL = 7;
  TEXT_FILL = 8;
  STROKE = 9;
  STROKE_FLOAT = 10;
  EFFECT_FLOAT = 11;
  EFFECT_COLOR = 12;
  OPACITY = 13;
  FONT_STYLE = 14;
  FONT_FAMILY = 15;
  FONT_SIZE = 16;
  LINE_HEIGHT = 17;
  LETTER_SPACING = 18;
  PARAGRAPH_SPACING = 19;
  PARAGRAPH_INDENT = 20;
  FONT_VARIATIONS = 21;
  TRANSFORM = 22;
  COLOR_OPACITY = 23;
}

message KeyframeAnyValue {
  float floatValue = 1;
  Color colorValue = 2;
  TextData textDataValue = 3;
  Vector vectorValue = 4;
  bool boolValue = 5;
  Circle circleValue = 6;
  Line lineValue = 7;
  CirclePoint circlePointValue = 8;
  ColorPoint colorPointValue = 9;
  GradientParameterValue gradientParameterValue = 10;
  Paint paintValue = 11;
  Rotation3D rotation3DValue = 12;
  UnitNumber unitNumberValue = 13;
}

enum KeyframeValueType {
  FLOAT = 0;
  INVALID = 1;
  COLOR = 2;
  TEXT_DATA = 3;
  VECTOR = 4;
  BOOL = 5;
  CIRCLE = 6;
  LINE = 7;
  CIRCLE_POINT = 8;
  COLOR_POINT = 9;
  GRADIENT_PAINT = 10;
  PAINT = 11;
  ROTATION_3D = 12;
  UNIT_NUMBER = 13;
}

message KeyframeValueData {
  KeyframeAnyValue value = 1;
  KeyframeValueType valueType = 2;
}

enum KeyframeTrackParameterType {
  INVALID = 0;
  MANUAL = 1;
  ANIMATION_PRESET = 2;
}

message ManualKeyframeTrackParameter {
  KeyframeTrackId keyframeTrackId = 1;
  GUID timelineDefId = 2;
}

message AnimationPresetKeyframeTrackParameter {
  AnimationPresetId animationPresetId = 1;
  KeyframeTrackId keyframeTrackId = 2;
  GUID timelineDefId = 3;
}

message KeyframeTrackAnyParameter {
  ManualKeyframeTrackParameter manual = 1;
  AnimationPresetKeyframeTrackParameter animationPreset = 2;
  GUID animationStyleBindingId = 3;
}

message KeyframeTrackParameter {
  KeyframeTrackAnyParameter value = 1;
  KeyframeTrackParameterType type = 2;
}

message KeyframeTrackParameterValue {
  KeyframeTrackParameter[] parameters = 1;
}

message TransitionParameterValue {
  KeyframeValueData startValue = 1;
  KeyframeValueData endValue = 2;
  EasingData easing = 3;
  int64 offsetUs = 4;
  int64 durationUs = 5;
  GUID timelineDefId = 6;
  KeyframeOperation operation = 7;
}

message AnimationPresets {
  AnimationPresetData[] presets = 1;
}

message AnimationPresetData {
  AnimationPresetId animationPresetId = 1;
  GUID timelineDefId = 2;
  string sortPosition = 3;
}

message StyleAnimation {
  AnimationPresetId animationPresetId = 1;
}

message StyleIdForAnimation {
  GUID id = 1;
  GUID timelineDefId = 2;
  StyleId animationStyleId = 3;
  int64 timelineOffset = 4;
  GeneratedAnimationPreset[] generatedAnimationPresets = 5;
  string sortPosition = 6;
  VariableData timelineOffsetVar = 7;
}

message GeneratedAnimationPreset {
  AnimationPresetId animationPresetId = 1;
}

message Tools {
  ToolData[] tools = 1;
}

message ToolNodePropAssignment {
  GUID defId = 1;
  GUID nodeId = 2;
}

message ToolData {
  ToolId toolId = 1;
  CodeComponentId backingCodeComponentId = 2;
  ComponentPropAssignment[] componentPropAssignments = 3;
  ToolNodePropAssignment[] nodePropAssignments = 4;
}

enum SpringType {
  NORMALIZED = 0;
  PHYSICAL = 1;
}

enum SpringPlatform {
  IOS_WEB = 0;
  ANDROID = 1;
}

message SpringParams {
  float stiffness = 1;
  float damping = 2;
  float mass = 3;
  SpringType springType = 4;
  SpringPlatform springPlatform = 5;
}

message TransitionEasingAnyValue {
  SpringParams springEasing = 1;
  BezierHandles bezierEasing = 2;
}

message EasingData {
  EasingType easingType = 1;
  TransitionEasingAnyValue easingValue = 2;
}

message TransitionOverride {
  GUID id = 1;
  float duration = 2;
  VariableData durationVar = 3;
  float delay = 4;
  VariableData delayVar = 5;
  EasingData easing = 6;
  VariableData easingVar = 7;
  uint64 createdAtMs = 8;
  GUID[] interactionIDs = 9;
  bool disabled = 10;
}

message TransitionOverrideData {
  TransitionOverride[] all = 1;
  TransitionOverridePropMap propertyOverrides = 2;
}

enum TransitionOverrideProp {
  ALL = 0;
  OPACITY = 1;
  TRANSLATION = 2;
  ROTATION = 3;
  SCALE = 4;
}

enum TransitionOverrideBindingTopLevelField {
  MISSING = 0;
  PARAMETER_CONSUMPTION_MAP = 1;
  EFFECT_DATA = 2;
  FILL_PAINT_DATA = 3;
  STROKE_PAINT_DATA = 4;
  AUDIO_FILLS = 6;
  GEO_BUNDLE_DATA = 7;
}

enum AudioParametrizedField {
  MISSING = 0;
  GAIN = 1;
  TIMELINE_OFFSET = 2;
}

enum KeyframeBindingPaintParametrizedField {
  MISSING = 0;
  COLOR = 1;
  OPACITY = 2;
  GRADIENT = 3;
  VIDEO_VOLUME = 4;
  PAINT = 5;
}

message TransitionOverrideBindingLocation {
  TransitionOverrideBindingTopLevelField topLevelField = 1;
  int parameterFieldValue = 2;
  int index = 3;
  int effectParametrizedFieldValue = 4;
  AudioParametrizedField audioParametrizedField = 5;
  KeyframeBindingPaintParametrizedField paintParametrizedField = 6;
}

enum KeyframeBindingEffectParametrizedField {
  MISSING = 0;
  OFFSET_X = 1;
  OFFSET_Y = 2;
  RADIUS = 3;
  SPREAD = 4;
  COLOR = 5;
  REFRACTION_RADIUS = 6;
  SPECULAR_ANGLE = 7;
  SPECULAR_INTENSITY = 8;
  CHROMATIC_ABERRATION = 9;
  SPLAY = 10;
  REFRACTION_INTENSITY = 11;
  START_RADIUS = 12;
  START_OFFSET_X = 13;
  START_OFFSET_Y = 14;
  END_OFFSET_X = 15;
  END_OFFSET_Y = 16;
  NOISE_SIZE_X = 17;
  NOISE_SIZE_Y = 18;
  DENSITY = 19;
  EFFECT_OPACITY = 20;
  SECONDARY_COLOR = 21;
}

message NodeContentsKeyframeBindingLocation {
  TransitionOverrideBindingTopLevelField topLevelField = 1;
  VariableField parameterFieldValue = 2;
  int index = 3;
  KeyframeBindingEffectParametrizedField effectParametrizedFieldValue = 4;
  AudioParametrizedField audioParametrizedField = 5;
  GUID geoTargetId = 6;
  uint geoParamKey = 7;
  uint geoComponent = 8;
  KeyframeBindingPaintParametrizedField paintParametrizedField = 9;
  uint axisTag = 10;
}

message TransitionOverridePropMap {
  TransitionOverridePropMapEntry[] entries = 1;
}

message TransitionOverridePropMapEntry {
  TransitionOverrideProp prop = 1;
  TransitionOverride[] overrides = 2;
  TransitionOverrideBindingLocation bindingLocation = 3;
  NodeContentsKeyframeBindingLocation nodeContentsBindingLocation = 4;
}

enum CodeSyntaxPlatform {
  WEB = 0;
  ANDROID = 1;
  iOS = 2;
}

message OptionalVector {
  Vector value = 1;
}

enum HTMLTag {
  AUTO = 0;
  ARTICLE = 1;
  SECTION = 2;
  NAV = 3;
  ASIDE = 4;
  H1 = 5;
  H2 = 6;
  H3 = 7;
  H4 = 8;
  H5 = 9;
  H6 = 10;
  HGROUP = 11;
  HEADER = 12;
  FOOTER = 13;
  ADDRESS = 14;
  P = 15;
  HR = 16;
  PRE = 17;
  BLOCKQUOTE = 18;
  OL = 19;
  UL = 20;
  MENU = 21;
  LI = 22;
  DL = 23;
  DT = 24;
  DD = 25;
  FIGURE = 26;
  FIGCAPTION = 27;
  MAIN = 28;
  DIV = 29;
  A = 30;
  EM = 31;
  STRONG = 32;
  SMALL = 33;
  S = 34;
  CITE = 35;
  Q = 36;
  DFN = 37;
  ABBR = 38;
  RUBY = 39;
  RT = 40;
  RP = 41;
  DATA = 42;
  TIME = 43;
  CODE = 44;
  VAR = 45;
  SAMP = 46;
  KBD = 47;
  SUB = 48;
  SUP = 49;
  I = 50;
  B = 51;
  U = 52;
  MARK = 53;
  BDI = 54;
  BDO = 55;
  SPAN = 56;
  BR = 57;
  WBR = 58;
  PICTURE = 59;
  SOURCE = 60;
  IMG = 61;
  FORM = 62;
  LABEL = 63;
  INPUT = 64;
  BUTTON = 65;
  SELECT = 66;
  DATALIST = 67;
  OPTGROUP = 68;
  OPTION = 69;
  TEXTAREA = 70;
  OUTPUT = 71;
  PROGRESS = 72;
  METER = 73;
  FIELDSET = 74;
  LEGEND = 75;
  VIDEO = 76;
}

enum ARIARole {
  AUTO = 0;
  NONE = 52;
  APPLICATION = 30;
  BANNER = 67;
  COMPLEMENTARY = 68;
  CONTENTINFO = 69;
  FORM = 70;
  MAIN = 71;
  NAVIGATION = 72;
  REGION = 73;
  SEARCH = 74;
  SEPARATOR = 13;
  ARTICLE = 31;
  COLUMNHEADER = 35;
  DEFINITION = 36;
  DIRECTORY = 38;
  DOCUMENT = 39;
  GROUP = 44;
  HEADING = 45;
  IMG = 46;
  LIST = 48;
  LISTITEM = 49;
  MATH = 50;
  NOTE = 53;
  PRESENTATION = 55;
  ROW = 56;
  ROWGROUP = 57;
  ROWHEADER = 58;
  TABLE = 62;
  TOOLBAR = 65;
  BUTTON = 1;
  CHECKBOX = 2;
  GRIDCELL = 3;
  LINK = 4;
  MENUITEM = 5;
  MENUITEMCHECKBOX = 6;
  MENUITEMRADIO = 7;
  OPTION = 8;
  PROGRESSBAR = 9;
  RADIO = 10;
  SCROLLBAR = 11;
  SLIDER = 14;
  SPINBUTTON = 15;
  TAB = 17;
  TABPANEL = 18;
  TEXTBOX = 19;
  TREEITEM = 20;
  COMBOBOX = 21;
  GRID = 22;
  LISTBOX = 23;
  MENU = 24;
  MENUBAR = 25;
  RADIOGROUP = 26;
  TABLIST = 27;
  TREE = 28;
  TREEGRID = 29;
  TOOLTIP = 66;
  ALERT = 75;
  LOG = 76;
  MARQUEE = 77;
  STATUS = 78;
  TIMER = 79;
  ALERTDIALOG = 80;
  DIALOG = 81;
  SEARCHBOX = 12;
  SWITCH = 16;
  BLOCKQUOTE = 32;
  CAPTION = 33;
  CELL = 34;
  DELETION = 37;
  EMPHASIS = 40;
  FEED = 41;
  FIGURE = 42;
  GENERIC = 43;
  INSERTION = 47;
  METER = 51;
  PARAGRAPH = 54;
  STRONG = 59;
  SUBSCRIPT = 60;
  SUPERSCRIPT = 61;
  TERM = 63;
  TIME = 64;
  IMAGE = 82;
  HEADING_1 = 83;
  HEADING_2 = 84;
  HEADING_3 = 85;
  HEADING_4 = 86;
  HEADING_5 = 87;
  HEADING_6 = 88;
  HEADER = 89;
  FOOTER = 90;
  SIDEBAR = 91;
  SECTION = 92;
  MAINCONTENT = 93;
  TABLE_CELL = 94;
  WIDGET = 95;
}

message MigrationStatus {
  bool dsdCleanup = 1;
}

message NodeFieldMap {
  NodeFieldMapEntry[] entries = 1;
}

message NodeFieldMapEntry {
  GUID guid = 1;
  uint field = 2;
  uint lastModifiedSequenceNumber = 3;
}

enum ColorProfile {
  SRGB = 0;
  DISPLAY_P3 = 1;
}

enum DocumentColorProfile {
  LEGACY = 0;
  SRGB = 1;
  DISPLAY_P3 = 2;
}

enum ChildReadingDirection {
  NONE = 0;
  LEFT_TO_RIGHT = 1;
  RIGHT_TO_LEFT = 2;
}

message ARIAAttributeAnyValue {
  bool boolValue = 1;
  string stringValue = 2;
  float floatValue = 3;
  int intValue = 4;
  string[] stringArrayValue = 5;
}

enum ARIAAttributeDataType {
  BOOLEAN = 0;
  STRING = 1;
  FLOAT = 2;
  INT = 3;
  STRING_LIST = 4;
}

message ARIAAttributeData {
  ARIAAttributeDataType type = 1;
  ARIAAttributeAnyValue value = 2;
}

message ARIAAttributesMap {
  ARIAAttributesMapEntry[] entries = 1;
}

message ARIAAttributesMapEntry {
  string attribute = 1;
  ARIAAttributeData value = 2;
}

message HandoffStatusMapEntry {
  GUID guid = 1;
  SectionStatusInfo handoffStatus = 2;
}

message HandoffStatusMap {
  HandoffStatusMapEntry[] entries = 1;
}

message EditScopeInfo {
  EditScopeStack[] editScopeStacks = 1;
  EditScopeSnapshot[] snapshots = 2;
}

message EditScopeSnapshot {
  EditScopeStack[] frames = 1;
  uint[] nodeChangeFieldNumbers = 2;
}

message EditScopeStack {
  EditScope[] stack = 1;
}

message EditScope {
  EditScopeType type = 1;
  string label = 2;
  EditorType editorType = 3;
  bool isAction = 4;
  string actionId = 5;
}

enum EditScopeType {
  INVALID = 0;
  TEST_SETUP = 1;
  USER = 2;
  PLUGIN = 3;
  SYSTEM = 4;
  REST_API = 5;
  ONBOARDING = 6;
  AUTOSAVE = 7;
  AI = 8;
}

enum SectionPresetState {
  INSERTED = 0;
  USER_EDITED = 1;
}

enum EmojiImageSet {
  APPLE = 0;
  NOTO = 1;
}

enum SelectionRegionFocusType {
  NONE = 0;
  PRIMARY = 1;
  SECONDARY = 2;
}

message SectionPresetInfo {
  uint64 shelfId = 1;
  uint64 templateId = 2;
  string templateName = 3;
  SectionPresetState state = 4;
}

message ClipboardTextRange {
  int start = 1;
  int end = 2;
}

message ClipboardSelectionRegion {
  GUID parent = 1;
  GUID[] nodes = 2;
  Vector enclosingFrameOffset = 3;
  bool pasteIsPartiallyOutsideEnclosingFrame = 4;
  SelectionRegionFocusType focusType = 5;
  ClipboardTextRange textRange = 6;
}

enum FirstDraftKitType {
  LOCAL = 0;
  LIBRARY = 1;
  NONE = 2;
}

message FirstDraftKit {
  string key = 1;
  FirstDraftKitType type = 2;
}

message FirstDraftData {
  string generationId = 1;
  FirstDraftKit kit = 2;
}

enum FirstDraftKitElementType {
  NONE = 0;
  BUILDING_BLOCK = 1;
  GROUPED_COMPONENT = 2;
}

message FirstDraftKitElementData {
  FirstDraftKitElementType type = 1;
}

enum PlatformShapeProperty {
  FILL = 0;
  STROKE = 1;
  TEXT = 2;
  STROKE_COLOR = 3;
}

enum PlatformShapeBehaviorType {
  SHAPE = 0;
  CONTAINER = 1;
  ADVANCED_CONTAINER = 2;
}

message PlatformShapePropertyMapEntry {
  PlatformShapeProperty property = 1;
  GUIDPath[] nodePaths = 2;
}

message PlatformShapeDefinition {
  PlatformShapePropertyMapEntry[] propertyMapEntries = 1;
  PlatformShapeBehaviorType behaviorType = 2;
  GUIDPath thumbnailNode = 3;
}

message NodeBehaviors {
  LinkBehavior link = 1;
  AppearBehavior appear = 2;
  HoverBehavior hover = 3;
  PressBehavior press = 4;
  FocusBehavior focus = 5;
  ScrollParallaxBehavior scrollParallax = 6;
  ScrollTransformBehavior scrollTransform = 7;
  CursorBehavior cursor = 8;
  MarqueeBehavior marquee = 9;
  CodeBehavior[] code = 10;
}

message BehaviorTransition {
  EasingType easingType = 1;
  float[] easingFunction = 2;
  float transitionDuration = 3;
  float delay = 4;
  VariableData transitionDurationVar = 5;
  VariableData delayVar = 6;
}

enum AppearBehaviorTrigger {
  PAGE_LOAD = 1;
  THIS_LAYER_IN_VIEW = 2;
  OTHER_LAYER_IN_VIEW = 3;
  SCROLL_DIRECTION = 4;
}

enum RelativeDirection {
  UP = 1;
  DOWN = 2;
  LEFT = 3;
  RIGHT = 4;
}

message AppearBehavior {
  AppearBehaviorTrigger trigger = 1;
  RelativeDirection direction = 2;
  GUID otherLayer = 3;
  BehaviorTransition enterTransition = 4;
  NodeChange enterState = 5;
  BehaviorTransition exitTransition = 6;
  NodeChange exitState = 7;
  bool playsOnce = 8;
  VariableData playsOnceVar = 9;
  bool isDeleted = 10;
}

message HoverBehavior {
  BehaviorTransition transition = 1;
  NodeChange state = 2;
  bool isDeleted = 3;
}

message PressBehavior {
  BehaviorTransition transition = 1;
  NodeChange state = 2;
  bool isDeleted = 3;
}

message FocusBehavior {
  BehaviorTransition transition = 1;
  NodeChange state = 2;
  bool isDeleted = 3;
}

message ScrollParallaxBehavior {
  ScrollDirection axis = 1;
  float speed = 2;
  bool relativeToPage = 3;
  VariableData speedVar = 4;
  bool isDeleted = 5;
}

enum ScrollTransformBehaviorTrigger {
  PAGE_HEIGHT = 1;
  THIS_LAYER_IN_VIEW = 2;
  OTHER_LAYER_IN_VIEW = 3;
}

message ScrollTransformBehavior {
  ScrollTransformBehaviorTrigger trigger = 1;
  GUID otherLayer = 2;
  BehaviorTransition transition = 3;
  NodeChange fromState = 4;
  NodeChange toState = 5;
  bool playsOnce = 6;
  bool playsOnceVar = 7;
  VariableData playsOnceVar2 = 8;
  bool isDeleted = 9;
}

message CursorBehavior {
  float hotspotX = 1;
  float hotspotY = 2;
  GUID cursorGuid = 3;
  bool isDeleted = 4;
}

message MarqueeBehavior {
  RelativeDirection direction = 1;
  float speed = 2;
  bool shouldLoopInfinitely = 3;
  VariableData speedVar = 4;
  VariableData shouldLoopInfinitelyVar = 5;
  VariableData pauseOnHover = 6;
  bool isDeleted = 7;
}

message CodeBehavior {
  CodeComponentId codeComponentId = 1;
  ComponentPropAssignment[] componentPropAssignments = 2;
  bool isDeleted = 3;
}

message BehaviorTimelineReference {
  GUID timelineRootId = 1;
  GUID timelineDefId = 2;
}

message BehaviorTimingValue {
  float durationMs = 1;
}

message BehaviorPropAssignment {
  string propId = 1;
  BehaviorTimelineReference timelineReference = 2;
  string enumValue = 3;
  GUID nodeReference = 4;
  float numberValue = 5;
  string stringValue = 6;
  bool booleanValue = 7;
  Color colorValue = 8;
  BehaviorTimingValue timingValue = 9;
  EasingData easingValue = 10;
  VariableData variableBinding = 11;
  Vector vec2Value = 12;
}

message BehaviorAttachment {
  GUID attachmentId = 1;
  string behaviorId = 2;
  string revision = 3;
  BehaviorPropAssignment[] propAssignments = 4;
  bool enabled = 5;
  bool isDeleted = 6;
}

message ClientRenderedMetadata {
  string loadID = 1;
  string trackingSessionId = 2;
  uint trackingSessionSequenceId = 3;
  string reconnectID = 4;
}

message CustomEffects {
  CustomEffectData[] customEffects = 1;
}

message CustomEffectData {
  CustomEffectId customEffectId = 1;
}

enum LinkBehaviorType {
  URL = 1;
  PAGE = 2;
}

message LinkBehavior {
  LinkBehaviorType type = 1;
  string url = 2;
  GUID page = 3;
  bool openInNewWindow = 4;
}

message VariableIdOrVariableOverrideId {
  VariableID variableId = 1;
  VariableOverrideId variableOverrideId = 2;
}

struct IndexFontVariationAxis {
  string tag;
  string name;
  float min;
  float max;
  float defaultValue;
}

struct IndexFontVariationAxisValue {
  string tag;
  float value;
}

message IndexFontStyle {
  string name = 1;
  string postscript = 2;
  float weight = 3;
  bool italic = 4;
  float stretch = 5;
  IndexFontVariationAxisValue[] variationAxisValues = 6;
}

message IndexFontFile {
  string filename = 1;
  uint version = 2;
  string family = 3;
  IndexFontStyle[] styles = 4;
  IndexFontVariationAxis[] variationAxes = 5;
  bool useFontOpticalSize = 6;
}

struct IndexFamilyRename {
  string oldFamily;
  string newFamily;
}

struct IndexStyleRename {
  string oldStyle;
  string newStyle;
}

struct IndexFamilyStylesRename {
  string familyName;
  IndexStyleRename[] styleRenames;
}

struct IndexRenames {
  IndexFamilyRename[] family;
  IndexFamilyStylesRename[] style;
}

struct IndexEmojiSequence {
  uint[] codepoints;
}

struct IndexEmojis {
  uint revision;
  uint[] sizes;
  IndexEmojiSequence[] sequences;
}

message FontIndex {
  uint schemaVersion = 1;
  IndexFontFile[] files = 2;
  IndexRenames renames = 3;
  IndexEmojis emojis = 4;
}

message SlideThemeData {
  ThemeID themeID = 1;
  string version = 2;
}

enum SlideNumber {
  NONE = 0;
  SLIDE = 1;
  SECTION = 2;
  SUBSECTION = 3;
  TOTAL_WITHIN_DECK = 4;
  TOTAL_WITHIN_SECTION = 5;
}

enum NodeChatMessageType {
  USER_MESSAGE = 0;
  ASSISTANT_MESSAGE = 1;
  TOOL_MESSAGE = 2;
  SYSTEM_MESSAGE = 3;
}

message NodeChatMessage {
  GUID id = 1;
  NodeChatMessageType type = 2;
  string userId = 3;
  string textContent = 4;
  uint sentAt = 5;
  NodeChatToolCall[] toolCalls = 6;
  NodeChatToolResult[] toolResults = 7;
  uint64 sentAt64 = 8;
}

message NodeChatToolCall {
  string toolCallId = 1;
  string toolName = 2;
  string argsJson = 3;
}

message NodeChatToolResult {
  string toolCallId = 1;
  string toolName = 2;
  string resultJson = 3;
}

message NodeChatExchange {
  GUID node = 1;
  NodeChatMessage[] messages = 2;
  bool isTyping = 3;
  FileUpdate[] fileUpdates = 4;
  string sessionId = 5;
}

message NodeChatCompressionState {
  uint startIndex = 1;
  string summary = 2;
}

message FileUpdate {
  string name = 1;
  string contents = 2;
  bool isDeleted = 3;
}

message AIChatContentPart {
  AIChatContentPartType type = 1;
  AIChatContentPartAnyValue value = 2;
}

enum AIChatContentPartType {
  INVALID = 0;
  TEXT = 1;
  SELECTED_NODE_IDS = 2;
}

message AIChatContentPartAnyValue {
  string textValue = 1;
  string[] selectedNodeIds = 2;
}

enum AIChatMessageRole {
  USER = 0;
  ASSISTANT = 1;
  TOOL = 2;
  SYSTEM = 3;
}

message AIChatMessage {
  uint createdAtMs = 1;
  AIChatMessageRole role = 2;
  AIChatContentPart[] content = 3;
  string clientId = 4;
  uint64 createdAtMs64 = 5;
}

message AIChatThread {
  AIChatMessage[] messages = 1;
}

enum CooperTemplateType {
  CUSTOM = 0;
  TWITTER_POST = 1;
  LINKEDIN_POST = 2;
  INSTA_POST_SQUARE = 3;
  INSTA_POST_PORTRAIT = 4;
  INSTA_STORY = 5;
  INSTA_AD = 6;
  FACEBOOK_POST = 7;
  FACEBOOK_COVER_PHOTO = 8;
  FACEBOOK_EVENT_COVER = 9;
  FACEBOOK_AD_PORTRAIT = 10;
  FACEBOOK_AD_SQUARE = 11;
  PINTEREST_AD_PIN = 12;
  TWITTER_BANNER = 13;
  LINKEDIN_POST_SQUARE = 15;
  LINKEDIN_POST_PORTRAIT = 16;
  LINKEDIN_POST_LANDSCAPE = 17;
  LINKEDIN_PROFILE_BANNER = 18;
  LINKEDIN_ARTICLE_BANNER = 19;
  LINKEDIN_AD_LANDSCAPE = 20;
  LINKEDIN_AD_SQUARE = 21;
  LINKEDIN_AD_VERTICAL = 22;
  YOUTUBE_THUMBNAIL = 23;
  YOUTUBE_BANNER = 24;
  YOUTUBE_AD = 25;
  TWITCH_BANNER = 26;
  GOOGLE_LEADERBOARD_AD = 27;
  GOOGLE_LARGE_AD = 28;
  GOOGLE_MED_AD = 29;
  GOOGLE_MOBILE_BANNER_AD = 30;
  GOOGLE_SKYSCRAPER_AD = 31;
  CARD_HORIZONTAL = 32;
  CARD_VERTICAL = 33;
  PRINT_US_LETTER = 34;
  POSTER = 35;
  BANNER_STANDARD = 36;
  BANNER_WIDE = 37;
  BANNER_ULTRAWIDE = 38;
  NAME_TAG_PORTRAIT = 39;
  NAME_TAG_LANDSCAPE = 40;
  INSTA_REEL_COVER = 41;
  ZOOM_BACKGROUND = 42;
  TIKTOK_POST = 43;
  INSTA_AD_PORTRAIT = 44;
  INSTA_POST_TALL_PORTRAIT = 45;
  TWITTER_POST_SQUARE = 46;
  FACEBOOK_POST_SQUARE = 47;
  FACEBOOK_POST_PORTRAIT = 48;
  FACEBOOK_STORY = 49;
  GOOGLE_SQUARE_AD = 50;
  GOOGLE_SMALL_SQUARE_AD = 51;
  GOOGLE_NARROW_SKYSCRAPER_AD = 52;
  GOOGLE_HALF_PAGE_AD = 53;
  GOOGLE_LARGE_LEADERBOARD_AD = 54;
  GOOGLE_BILLBOARD_AD = 55;
  GOOGLE_BANNER_LEADERBOARD_AD = 56;
  GOOGLE_TOP_BANNER_AD = 57;
  GOOGLE_MOBILE_LEADERBOARD_BANNER_AD = 58;
  GOOGLE_LARGE_MOBILE_BANNER_AD = 59;
  GOOGLE_MOBILE_INTERSTITIAL_AD = 60;
  GOOGLE_MOBILE_MED_RECTANGLE_AD = 61;
  PINTEREST_PIN_STANDARD = 62;
  PINTEREST_PIN_SQUARE = 63;
  PINTEREST_AD_SQUARE = 64;
  PRINT_A4 = 65;
}

message CooperTemplateData {
  CooperTemplateType type = 1;
}

message ImageImportMap {
  ImageImport[] imports = 1;
}

message ImageImport {
  string name = 1;
  Image image = 2;
}

message FrameRate {
  uint numerator = 1;
  uint denominator = 2;
}

enum InterpolationType {
  HOLD = 0;
  BEZIER = 1;
  SPRING = 2;
}

message BezierHandles {
  float p1x = 1;
  float p1y = 2;
  float p2x = 3;
  float p2y = 4;
}

enum KeyframeOperation {
  SET = 0;
  SCALE = 1;
  OFFSET = 2;
}

enum TimelinePositionType {
  ABSOLUTE = 0;
  RELATIVE = 1;
}

enum PlaybackStyle {
  ONCE = 0;
  LOOP = 1;
  BOOMERANG = 2;
}

message PlaybackLoopStyle {
  uint count = 1;
}

message PlaybackPingPongStyle {
  uint count = 1;
}

message PlaybackStyleAnyValue {
  PlaybackLoopStyle loopValue = 1;
  PlaybackPingPongStyle pingPongValue = 2;
}

message PlaybackStyleData {
  PlaybackStyle styleType = 1;
  PlaybackStyleAnyValue value = 2;
}

enum TrackLoopMode {
  NONE = 0;
  LOOP = 1;
}

message AudioFill {
  GUID id = 1;
  string mediaHash = 2;
  int64 timelineOffsetUs = 3;
  int64 startTimeUs = 4;
  int64 durationUs = 5;
  float volume = 6;
  bool mute = 7;
  string displayName = 8;
  bool loopEnabled = 9;
  int64 playbackDurationUs = 10;
  GUID trackId = 11;
  int64 loopPhaseOffsetUs = 12;
  int64 sourceDurationUs = 13;
  float bpm = 14;
  int64 beatOffsetUs = 15;
  uint timeSignatureNumerator = 16;
  uint timeSignatureDenominator = 17;
  float beatConfidence = 18;
  VariableData volumeVar = 19;
  VariableData timelineOffsetVar = 20;
}

message AudioBeatAnalysis {
  string mediaHash = 1;
  float bpm = 2;
  int64 beatOffsetUs = 3;
  float beatConfidence = 4;
  uint timeSignatureNumerator = 5;
  uint timeSignatureDenominator = 6;
}

message AudioTrack {
  GUID id = 1;
  string name = 2;
  float gain = 3;
  bool mute = 4;
}
`);function mN(e,t){let n=e.readVarUint();return t?.kind===`ENUM`?t.names[n]??null:null}function hN(e,t,n){let r=null,i=null,a=null,o=null,s=null,c=null,l=null,u=null,d=!1;for(let f=e.readVarUint();f!==0;f=e.readVarUint()){let p=n.byId[f];if(!p)throw Error(`Invalid field ${f} in Kiwi NodeChange`);switch(p.name){case`guid`:r=e.readVarUint(),i=e.readVarUint();break;case`parentIndex`:a=e.readVarUint(),o=e.readVarUint(),s=e.offset,e.skipString();break;case`phase`:c=mN(e,p.definition);break;case`type`:l=mN(e,p.definition);break;case`name`:l===`DOCUMENT`||l===`CANVAS`?u=e.readString():e.skipString();break;case`internalOnly`:d=!!e.readByte();break;default:t.skip(p,e)}}if(l!==`DOCUMENT`&&l!==`CANVAS`||r===null||i===null)return null;let f=null;if(s!==null){let t=e.offset;e.offset=s,f=e.readString(),e.offset=t}let p=a===null||o===null?null:`${a}:${o}`;return{sourceId:`${r}:${i}`,parentId:p,position:f,phase:c,type:l,name:u??`Page`,internalOnly:d}}function gN(e,t){let n=e.definition(`Message`),r=e.definition(`NodeChange`);if(n.kind!==`MESSAGE`||r.kind!==`MESSAGE`)return[];let i=new DM(t),a=[];for(let t=i.readVarUint();t!==0;t=i.readVarUint()){let o=n.byId[t];if(!o)throw Error(`Invalid field ${t} in Kiwi Message`);if(o.name!==`nodeChanges`||!o.isArray){e.skip(o,i);continue}for(let t=i.readVarUint();t>0;t--){let t=hN(i,e,r);t&&a.push(t)}break}let o=a.find(e=>e.type===`DOCUMENT`&&e.phase!==`REMOVED`)?.sourceId;return a.filter(e=>e.type===`CANVAS`&&e.phase!==`REMOVED`&&(!o||e.parentId===o)).sort((e,t)=>{let n=e.position??``,r=t.position??``;return n<r?-1:+(n>r)}).map(({sourceId:e,name:t,position:n,internalOnly:r})=>({sourceId:e,name:t,position:n,internalOnly:r}))}new Set((pN.definitions.find(e=>e.name===`OpenTypeFeature`)?.fields??[]).map(e=>e.name));let _N={fontVariantCommonLigatures:!0,fontVariantContextualLigatures:!0,fontVariantDiscretionaryLigatures:!1,fontVariantHistoricalLigatures:!1,fontVariantOrdinal:!1,fontVariantSlashedZero:!1,fontVariantNumericFigure:`NORMAL`,fontVariantNumericSpacing:`NORMAL`,fontVariantNumericFraction:`NORMAL`,fontVariantCaps:`NORMAL`,fontVariantPosition:`NORMAL`,toggledOnOTFeatures:[],toggledOffOTFeatures:[]},vN=Object.keys(_N),yN=[[`fontVariantCommonLigatures`,`LIGA`],[`fontVariantContextualLigatures`,`CALT`],[`fontVariantDiscretionaryLigatures`,`DLIG`],[`fontVariantHistoricalLigatures`,`HLIG`],[`fontVariantOrdinal`,`ORDN`],[`fontVariantSlashedZero`,`ZERO`]],bN=[[`fontVariantNumericFigure`,{LINING:`LNUM`,OLDSTYLE:`ONUM`}],[`fontVariantNumericSpacing`,{PROPORTIONAL:`PNUM`,TABULAR:`TNUM`}],[`fontVariantNumericFraction`,{DIAGONAL:`FRAC`,STACKED:`AFRC`}],[`fontVariantCaps`,{SMALL:`SMCP`,PETITE:`PCAP`,ALL_SMALL:[`SMCP`,`C2SC`],ALL_PETITE:[`PCAP`,`C2PC`],UNICASE:`UNIC`,TITLING:`TITL`}],[`fontVariantPosition`,{SUB:`SUBS`,SUPER:`SUPS`}]];Object.fromEntries(yN.map(([e,t])=>[t,e]));function xN(e,t,n){let r=t.toUpperCase();e.some(e=>e.tag===r)||e.push({tag:r,enabled:n})}function SN(e){let t=[];for(let[n,r]of yN){let i=e[n];i!==void 0&&xN(t,r,i)}for(let[n,r]of bN){let i=r[String(e[n])];if(Array.isArray(i))for(let e of i)xN(t,e,!0);else i&&xN(t,i,!0)}for(let n of e.toggledOnOTFeatures??[])xN(t,n,!0);for(let n of e.toggledOffOTFeatures??[])xN(t,n,!1);return t}function CN(e){return String.fromCharCode(e>>24&255,e>>16&255,e>>8&255,e&255)}function wN(e){let t=[];for(let n of e.fontVariations??[]){if(typeof n.value!=`number`)continue;let e=typeof n.axisTag==`number`?CN(n.axisTag):n.axisName||``;e&&t.push({axis:e,value:n.value})}return t}let TN=new Set([`SPEC`,`COMPONENT_RENDER`]),EN={column:{tracks:`gridTemplateColumns`,order:`gridColumns`,sizing:`gridColumnsSizing`,gap:`gridColumnGap`,anchor:`gridColumnAnchor`,span:`gridColumnSpan`,cellSpan:`columnSpan`},row:{tracks:`gridTemplateRows`,order:`gridRows`,sizing:`gridRowsSizing`,gap:`gridRowGap`,anchor:`gridRowAnchor`,span:`gridRowSpan`,cellSpan:`rowSpan`}},DN=[`column`,`row`];[...DN.flatMap(e=>{let{order:t,sizing:n,gap:r}=EN[e];return[t,n,r]})],[...DN.flatMap(e=>[EN[e].anchor,EN[e].span])];let ON=W(z(),da(),ga(0),ma(4294967295)),kN=W(B({sessionID:ON,localID:ON}),sa(e=>!iM(e))),AN=B({entries:L(B({id:kN,position:W(U(),_a())}))}),jN=B({type:H([`FIXED`,`FLEX`,`HUG`]),value:W(z(),ca(),ga(0))}),MN=B({entries:L(B({id:kN,trackSize:B({minSizing:jN,maxSizing:jN})}))});function NN(e){let t=G(AN,e);if(!t.success)return;let{entries:n}=t.output,r=new Set(n.map(({id:e})=>Q(e))),i=new Set(n.map(({position:e})=>e));if(!(r.size!==n.length||i.size!==n.length))return n.toSorted((e,t)=>aj(e.position,t.position))}function PN({minSizing:e,maxSizing:t}){let{type:n,value:r}=e;if(!(n!==t.type||r!==t.value))return n===`FLEX`?{sizing:`FR`,value:r}:n===`HUG`?r===1?{sizing:`AUTO`,value:0}:void 0:{sizing:`FIXED`,value:r}}function FN(e,t){let{order:n,sizing:r}=EN[t];if(e[n]===void 0&&e[r]===void 0)return{tracks:[],lines:new Map};let i=NN(e[n]),a=G(MN,e[r]);if(!i||!a.success||a.output.entries.length!==i.length)return;let o=new Map(a.output.entries.map(({id:e,trackSize:t})=>[Q(e),t])),s=[],c=new Map;for(let{id:e}of i){let t=Q(e),n=o.get(t),r=n&&PN(n);if(!r)return;c.set(t,s.push(r))}return{tracks:s,lines:c}}function IN(e){if(e.stackMode!==`GRID`)return;let t=FN(e,`column`),n=FN(e,`row`);return t&&n&&{column:t,row:n,flows:e.gridReflowEnabled===!0}}function LN(e,t){return t?{layoutMode:`GRID`,gridTemplateColumns:t.column.tracks,gridTemplateRows:t.row.tracks,gridColumnGap:e.gridColumnGap??0,gridRowGap:e.gridRowGap??0,gridAutoTracks:e.gridAutoTracks===`ROWS`?`ROWS`:`NONE`,gridItemsPositioning:t.flows?`ROW_AUTO_FLOW`:`MANUAL`}:{}}function RN(e,t){if(!t)return null;let n=n=>{let r=e[EN[n].anchor];return r&&t[n].lines.get(Q(r))},r=n(`column`),i=n(`row`),a=e.gridColumnSpan||1,o=e.gridRowSpan||1;return!t.flows&&r&&i?{column:r,row:i,columnSpan:a,rowSpan:o}:a===1&&o===1?null:{column:0,row:0,columnSpan:a,rowSpan:o}}function zN(e,t){return{gridPosition:RN(e,t),gridChildHorizontalAlign:e.gridChildHorizontalAlign??`AUTO`,gridChildVerticalAlign:e.gridChildVerticalAlign??`AUTO`}}function BN(e,t){return FA(t)&&(e??0)<1}let VN=[`textData`,`derivedTextData`,`textUserLayoutVersion`,`textExplicitLayoutVersion`],HN=[`strokeGeometry`,`vectorData`],UN={fillStyleId:[`styleIdForFill`],strokeStyleId:[`styleIdForStrokeFill`],textStyleId:[`styleIdForText`],effectStyleId:[`styleIdForEffect`],gridStyleId:[`styleIdForGrid`],fills:[`fillPaints`,`backgroundPaints`,`backgroundColor`],strokes:[`strokePaints`],effects:[`effects`],blendMode:[`blendMode`],layoutGrids:[`layoutGrids`],guides:[`guides`],exportSettings:[`exportSettings`],status:[`sectionStatusInfo`],cornerRadius:[`cornerRadius`],independentCorners:[`rectangleCornerRadiiIndependent`],topLeftRadius:[`rectangleTopLeftCornerRadius`,`rectangleCornerRadiiIndependent`],topRightRadius:[`rectangleTopRightCornerRadius`,`rectangleCornerRadiiIndependent`],bottomLeftRadius:[`rectangleBottomLeftCornerRadius`,`rectangleCornerRadiiIndependent`],bottomRightRadius:[`rectangleBottomRightCornerRadius`,`rectangleCornerRadiiIndependent`],cornerSmoothing:[`cornerSmoothing`],borderTopWeight:[`borderTopWeight`,...HN],borderRightWeight:[`borderRightWeight`,...HN],borderBottomWeight:[`borderBottomWeight`,...HN],borderLeftWeight:[`borderLeftWeight`,...HN],independentStrokeWeights:[`borderStrokeWeightsIndependent`,`borderTopWeight`,`borderRightWeight`,`borderBottomWeight`,`borderLeftWeight`,...HN],strokeWeight:[`strokeWeight`,...HN],strokeAlign:[`strokeAlign`,...HN],strokeJoin:[`strokeJoin`,...HN],strokeMiterLimit:[`miterLimit`,...HN],strokeCap:[...HN],dashPattern:[...HN],text:[...VN],styleRuns:[...VN],fontSize:[`fontSize`,...VN],fontFamily:[`fontName`,`fontVersion`,...VN],fontWeight:[`semanticWeight`,...VN],italic:[`semanticItalic`,...VN],fontStyle:[`fontName`,`fontVersion`,...VN],textAlignHorizontal:[`textAlignHorizontal`,...VN],textAlignVertical:[`textAlignVertical`,...VN],lineHeight:[`lineHeight`,...VN],letterSpacing:[`letterSpacing`,`textTracking`,...VN],textAutoResize:[`textAutoResize`,...VN],textDecorationStyle:[`textDecorationStyle`,...VN],textDecorationThickness:[`textDecorationThickness`,...VN],textDecorationFills:[`textDecorationFillPaints`,...VN],textUnderlineOffset:[`textUnderlineOffset`,...VN],leadingTrim:[`leadingTrim`,...VN],maxLines:[`maxLines`,...VN],textParagraphs:[...VN],listSpacing:[`listSpacing`,...VN],paragraphSpacing:[`paragraphSpacing`,...VN],paragraphIndent:[`paragraphIndent`,...VN],hangingList:[`hangingList`,...VN],fontVariations:[`fontVariations`,...VN],opticalSizeFromFontSize:[`detachOpticalSizeFromFontSize`,...VN],fontFeatures:[...vN,...VN],minWidth:[`minSize`],minHeight:[`minSize`],maxWidth:[`maxSize`],maxHeight:[`maxSize`],vectorNetwork:[`vectorData`,`fillGeometry`,`strokeGeometry`],fillGeometry:[`fillGeometry`,`vectorData`],strokeGeometry:[`strokeGeometry`,`vectorData`],isMask:[`mask`],maskType:[`maskType`],maskIsOutline:[`maskIsOutline`],componentPropertyDefinitions:[`componentPropDefs`,`stateGroupPropertyValueOrders`],componentPropertyReferences:[`componentPropRefs`],componentPropertyAssignments:[`componentPropAssignments`],componentPropertyValues:[`variantPropSpecs`],variantPropSpecs:[`variantPropSpecs`]},WN=new Set;function GN(e=[]){return e.length===0?WN:new Set(e.flatMap(e=>UN[e]??[]))}function KN(e){let t=GN(e.source.editedFields??[]);return t.size===0?e.source.fig.rawNodeFields:Object.fromEntries(Object.entries(e.source.fig.rawNodeFields).filter(([e])=>!t.has(e)))}function qN(e){return Object.getPrototypeOf(e)===Object.prototype}function JN(e){if(typeof e!=`object`||!e)return e;if(Array.isArray(e))return e.map(e=>JN(e));if(!qN(e))return structuredClone(e);let t={};for(let n of Object.keys(e))t[n]=JN(e[n]);return t}function YN(e){return JN(e)}function XN(e){let t=e?.value?.expressionValue;return t?.expressionFunction===`KEYFRAME`?t.expressionArguments?.[0]:e}function ZN(e,t=0){if(t>64)throw Error(`Variable expression exceeds maximum depth`);let n=e?.value;if(e?.dataType===`EXPRESSION`&&!n?.expressionValue)throw Error(`Missing variable expression value`);if(!n)return;if(n.alias)return{multiplier:1,reference:n.alias};if(typeof n.floatValue==`number`&&Number.isFinite(n.floatValue))return{multiplier:n.floatValue};let r=n.expressionValue;return r&&QN(e,r,t)}function QN(e,t,n){switch(t.expressionFunction){case`KEYFRAME`:return ZN(XN(e),n+1);case`STRINGIFY`:case`IS_TRUTHY`:return eP(t);case`MULTIPLY`:if(t.expressionArguments?.length)return tP(t.expressionArguments,n)}throw Error(`Unsupported variable expression ${t.expressionFunction}`)}function $N(e){try{return ZN(e)}catch{return}}function eP(e){let t=e.expressionArguments??[],n=t.length===1?t[0].value?.alias:void 0,r=e.expressionFunction;if(!n)throw Error(`Variable expression ${r} must wrap one alias`);return{multiplier:1,reference:n}}function tP(e,t){let n={multiplier:1};for(let r of e){let e=ZN(r,t+1);if(!e||n.reference&&e.reference)throw Error(`Variable expression is not a constant multiplied by one alias`);n.multiplier*=e.multiplier,e.reference&&(n.reference=e.reference)}if(!Number.isFinite(n.multiplier))throw Error(`Variable expression has a non-finite multiplier`);return n}function nP(e,t,n=0){if(n>64)throw Error(`Variable expression exceeds maximum depth`);e?.value?.alias&&t(e.value.alias,e);for(let r of e?.value?.expressionValue?.expressionArguments??[])nP(r,t,n+1)}function rP(e,t){return{dataType:`EXPRESSION`,resolvedDataType:`FLOAT`,value:{expressionValue:{expressionFunction:`MULTIPLY`,expressionArguments:[{dataType:`FLOAT`,resolvedDataType:`FLOAT`,value:{floatValue:t}},e]}}}}let iP={exposure:`exposure`,contrast:`contrast`,saturation:`vibrance`,temperature:`temperature`,tint:`tint`,highlights:`highlights`,shadows:`shadows`};fn(iP);function aP(e,t){if(!t)return;let n=vn(mn(e,e=>t[e]),Boolean);return yn(n)?void 0:n}function oP(e,t){t?.guid?e.customEffectId=Q(t.guid):t?.assetRef&&(e.customEffectAssetRef={...t.assetRef})}function sP(e){return Fl(e instanceof Uint8Array?e:Uint8Array.from(Object.values(e)))}function cP(e){let t=e?.hash;if(t!==void 0)return typeof t==`string`?t:sP(t)}function lP(e){if(e)return{m00:e.m00,m01:e.m01,m02:e.m02,m10:e.m10,m11:e.m11,m12:e.m12}}function uP(e){XN(e.colorVar)?.value?.alias}function dP(e){let t=uP(e);return t?{color:{...t,a:e.color?.a??1},opacity:e.opacity??t.a}:{color:dy(e.color),opacity:e.opacity??1}}function fP(e){let{color:t,opacity:n}=dP(e);return{type:e.type,color:t,opacity:n,visible:e.visible??!0,blendMode:e.blendMode??`NORMAL`}}function pP(e,t){!t.type.startsWith(`GRADIENT`)||!t.stops||(e.gradientStops=t.stops.map(e=>({color:dy(e.color),position:e.position})),t.transform&&(e.gradientTransform=lP(t.transform)))}function mP(e,t){if(t.type!==`IMAGE`&&t.type!==`VIDEO`)return;let n=cP(t.image);n&&(e.imageHash=n);let r=t.type===`VIDEO`?cP(t.video):void 0;r&&(e.videoHash=r),e.imageScaleMode=t.imageScaleMode===`STRETCH`?`CROP`:t.imageScaleMode??`FILL`,t.transform&&e.imageScaleMode===`CROP`&&(e.imageTransform=lP(t.transform)),t.rotation&&(e.imageRotation=t.rotation);let i=aP(iP,t.paintFilter);i?.contrast&&(i.contrast/=.3),i&&(e.filters=i)}function hP(e,t){t.sourceNodeId&&(e.sourceNodeId=Q(t.sourceNodeId)),t.scale&&(e.scale=t.scale),t.spacing&&(e.spacing=t.spacing),t.patternSpacing&&(e.patternSpacing=t.patternSpacing),t.patternTileType&&(e.patternTileType=t.patternTileType),t.verticalAlignment&&(e.verticalAlignment=t.verticalAlignment),t.horizontalAlignment&&(e.horizontalAlignment=t.horizontalAlignment),t.noiseType&&(e.noiseType=t.noiseType),t.density!==void 0&&(e.density=t.density),t.noiseSize&&(e.noiseSize=t.noiseSize),oP(e,t.customEffectId),t.componentPropAssignments&&(e.componentPropAssignments=t.componentPropAssignments)}function gP(e){let t=fP(e);return pP(t,e),mP(t,e),hP(t,e),t}function _P(e){return e?e.map(gP):[]}function vP(e){return e===`INSIDE`||e===`OUTSIDE`?e:`CENTER`}function yP(e,t,n,r,i,a){if(!e)return[];let o=vP(n);return e.map(e=>({...gP(e),weight:t??1,align:o,cap:r??`NONE`,join:i??`MITER`,dashPattern:a??[]}))}let bP={DROP_SHADOW:`DROP_SHADOW`,INNER_SHADOW:`INNER_SHADOW`,LAYER_BLUR:`LAYER_BLUR`,BACKGROUND_BLUR:`BACKGROUND_BLUR`,FOREGROUND_BLUR:`FOREGROUND_BLUR`,GLASS:`GLASS`,NOISE:`NOISE`,GRAIN:`TEXTURE`,CUSTOM:`SHADER`};function xP(e){return bP[e]??null}function SP(e){let t=0;return e.map(e=>xP(e.type)?t++:null)}function CP(e){return e?e.flatMap(e=>{let t=xP(e.type);if(!t)return[];let n={type:t,color:dy(e.color),offset:e.offset??{x:0,y:0},radius:e.radius??0,spread:e.spread??0,visible:e.visible??!0,blendMode:e.blendMode??`NORMAL`,showShadowBehindNode:e.showShadowBehindNode??!0};return e.type===`GLASS`&&(n.glass=AP(e)),e.type===`NOISE`&&(n.noise=wP(e)),e.type===`GRAIN`&&(n.texture=TP(e)),e.type===`CUSTOM`&&(oP(n,e.customEffectId),e.componentPropAssignments&&(n.componentPropAssignments=structuredClone(e.componentPropAssignments))),e.blurOpType===`PROGRESSIVE`&&OP(e.type)&&(n.progressive=kP(e)),[n]}):[]}function wP(e){let t={noiseType:e.noiseType??Oi.noiseType,noiseSize:DP(e.noiseSize,Oi.noiseSize),density:EP(e.density,Oi.density,0,1)};return t.noiseType===`DUOTONE`&&(t.secondaryColor=dy(e.secondaryColor??e.color)),t.noiseType===`MULTITONE`&&(t.opacity=EP(e.opacity,1,0,1)),e.seed!==void 0&&Number.isFinite(e.seed)&&(t.seed=e.seed),t}function TP(e){let t={noiseSize:DP(e.noiseSize,ki.noiseSize),clipToShape:e.clipToShape??ki.clipToShape};return e.seed!==void 0&&Number.isFinite(e.seed)&&(t.seed=e.seed),t}function EP(e,t,n,r){return e!==void 0&&Number.isFinite(e)?nu(e,n,r):t}function DP(e,t){return{x:EP(e?.x,t.x,0,100),y:EP(e?.y,t.y,0,100)}}function OP(e){return e===`FOREGROUND_BLUR`||e===`LAYER_BLUR`||e===`BACKGROUND_BLUR`}function kP(e){return{startRadius:e.startRadius??0,startOffset:{...e.startOffset??{x:.5,y:0}},endOffset:{...e.endOffset??{x:.5,y:1}}}}function AP(e){return{refraction:e.refractionIntensity??Di.refraction,depth:e.refractionRadius??Di.depth,lightAngle:e.specularAngle??Di.lightAngle,lightIntensity:e.specularIntensity??Di.lightIntensity,dispersion:e.chromaticAberration??Di.dispersion}}let jP={color:`colorVar`,radius:`radiusVar`,spread:`spreadVar`,offsetX:`xVar`,offsetY:`yVar`};function MP(e,t){let n=$N(e[jP[t]]);return n?.reference?{reference:n.reference,multiplier:n.multiplier}:void 0}function NP(e){return Fn.flatMap(t=>PP(e[jP[t]]))}function PP(e){let t=[];try{nP(e,e=>t.push(e))}catch{return[]}return t}function FP(e){let t=SP(e);return e.flatMap((e,n)=>{let r=t[n],i=xP(e.type);return r===null||!i?[]:Vn(i).flatMap(t=>{let n=MP(e,t),i=n?.reference.guid;return!n||!i?[]:[{field:Rn(r,t),guid:i,multiplier:n.multiplier}]})})}function IP(e){return Object.fromEntries(FP(e).map(({field:e,guid:t})=>[e,Q(t)]))}function LP(e){return Math.abs(e-1)<=1e-6}function RP(e=[]){return Object.fromEntries(FP(e).filter(({multiplier:e})=>!LP(e)).map(({field:e,multiplier:t})=>[e,t]))}function zP(e={},t=1){return vn(mn(vn(e,(e,t)=>!!zn(t)),e=>(e??1)/t),e=>!LP(e))}let BP={};function VP(e){return e.variableModeBySetMap?.entries??[]}function HP(e){let t=e.variableSetID?.guid;return t?Q(t):void 0}function UP(e){let t=new Map;for(let n of VP(e)){let e=HP(n);e&&t.set(e,n.variableModeID?Q(n.variableModeID):void 0)}return t}function WP(e,t){return`variableModeBySetMap`in t?GP(e,t,`clear`):BP}function GP(e,t,n){let r=[],i=new Map;for(let a of[...VP(e),...VP(t)]){let e=HP(a);e?a.variableModeID||n===`keep`?i.set(e,a):i.delete(e):r.push(a)}let a=[...i.values(),...r];return{variableModeBySetMap:{entries:structuredClone(a)}}}let KP={cornerRadius:`CORNER_RADIUS`,topLeftRadius:`RECTANGLE_TOP_LEFT_CORNER_RADIUS`,topRightRadius:`RECTANGLE_TOP_RIGHT_CORNER_RADIUS`,bottomLeftRadius:`RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS`,bottomRightRadius:`RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS`,strokeWeight:`STROKE_WEIGHT`,borderTopWeight:`BORDER_TOP_WEIGHT`,borderBottomWeight:`BORDER_BOTTOM_WEIGHT`,borderLeftWeight:`BORDER_LEFT_WEIGHT`,borderRightWeight:`BORDER_RIGHT_WEIGHT`,itemSpacing:`STACK_SPACING`,paddingLeft:`STACK_PADDING_LEFT`,paddingTop:`STACK_PADDING_TOP`,paddingRight:`STACK_PADDING_RIGHT`,paddingBottom:`STACK_PADDING_BOTTOM`,counterAxisSpacing:`STACK_COUNTER_SPACING`,gridRowGap:`GRID_ROW_GAP`,gridColumnGap:`GRID_COLUMN_GAP`,text:`TEXT_DATA`,visible:`VISIBLE`,opacity:`OPACITY`,width:`WIDTH`,height:`HEIGHT`,minWidth:`MIN_WIDTH`,maxWidth:`MAX_WIDTH`,minHeight:`MIN_HEIGHT`,maxHeight:`MAX_HEIGHT`,x:`X_POSITION`,y:`Y_POSITION`,rotation:`ROTATION`,fontSize:`FONT_SIZE`,letterSpacing:`LETTER_SPACING`,lineHeight:`LINE_HEIGHT`,fontFamily:`FONT_FAMILY`};function qP(e){if(e.variableField===`FONT_STYLE`)return e.variableData?.resolvedDataType===`FLOAT`?`fontWeight`:`fontStyle`;if(e.variableField===`PARAGRAPH_SPACING`)return`paragraphSpacing`;if(e.variableField===`PARAGRAPH_INDENT`)return`paragraphIndent`}function JP(e,t){let n=e.variableField&&XP[e.variableField];if(n)return[n];if(!t)return[];if(e.variableField===`FONT_STYLE`)return[`fontStyle`,`fontWeight`];let r=qP(e);return r?[r]:[]}function YP(e){let t=qP(e),n=t?ZN(e.variableData)?.reference?.guid:void 0;return t&&n?{field:t,variableId:Q(n)}:void 0}let XP=Object.fromEntries(Object.entries(KP).map(([e,t])=>[t,e])),ZP=[`variableConsumptionMap`,`parameterConsumptionMap`],QP=.01;function $P(e){return e===`ALIAS`||e===`EXPRESSION`}let eF={};function tF(e){return typeof e==`object`&&e?e:eF}let nF=new WeakMap;function rF(e){let t=tF(e.variableConsumptionMap),n=tF(e.parameterConsumptionMap),r=nF.get(t),i=r?.get(n);if(i)return i;let a=iF(e);return r||nF.set(t,r=new WeakMap),r.set(n,a),a}function iF(e){let t=e.parameterConsumptionMap,n=new Map,r=[];for(let i of[...e.variableConsumptionMap?.entries??[],...t?.entries??[]])i.variableField?n.set(i.variableField,i):r.push(i);return[...r,...n.values()]}function aF(e,t){let n=rF(t);if(n.length===0)return;let r=[],i=new Map;for(let t of[...rF(e),...n]){let e=t.variableField?i.get(t.variableField):void 0;if(e!==void 0){r[e]=t;continue}t.variableField&&i.set(t.variableField,r.length),r.push(t)}return r}function oF(e,t){let n=aF(e,t);return n?{parameterConsumptionMap:{entries:n.map(e=>YN(e))}}:{}}function sF(e,t){let n=aF(e,t);return n?{parameterConsumptionMap:{entries:n}}:{}}function cF(e,t){return{...sF(e,t),...WP(e,t)}}let lF=[`COLOR`,`FLOAT`,`STRING`,`BOOLEAN`];function uF(e){return lF.some(t=>t===e)}function dF(e,t){let n=!1;return nP(e.variableData,e=>{n||=e.guid!==void 0&&Q(e.guid)===t}),n}function fF(e,t){let n=[],r=(e,r)=>{e.guid!==void 0&&Q(e.guid)===t&&n.push(r.resolvedDataType)};for(let t of e)for(let e of rF(t))nP(e.variableData,r);return n.find(uF)}let pF={fontFamily:`FONT_FAMILY`,fontStyle:`FONT_STYLE`,fontSize:`FONT_SIZE`,letterSpacing:`LETTER_SPACING`,lineHeight:`LINE_HEIGHT`,paragraphSpacing:`PARAGRAPH_SPACING`,paragraphIndent:`PARAGRAPH_INDENT`},mF=fn(pF),hF={fontFamily:`STRING`,fontStyle:`STRING`,fontSize:`FLOAT`,letterSpacing:`FLOAT`,lineHeight:`FLOAT`,paragraphSpacing:`FLOAT`,paragraphIndent:`FLOAT`};function gF(e){return Object.hasOwn(pF,e)}function _F(e){let t=e.source.fig.rawNodeFields.textData,n=dn(t)?t.styleOverrideTable:void 0;return Array.isArray(n)?n.filter(dn):[]}function vF(e,t,n,r){return Object.entries(t).flatMap(([t,i])=>{if(!i||!gF(t))return[];let a=n.variables.get(i)??{id:i,type:fF(_F(e),i)??hF[t]};return[xF(pF[t],a,n,r)]})}function yF(e){let t={};for(let n of rF(e)){let e=n.variableField&&mF[n.variableField],r=e?ZN(n.variableData)?.reference?.guid:void 0;e&&r&&(t[e]=Q(r))}return t}function bF(e,t,n){let r=e.variables.get(t);return r?.key?{assetRef:{key:r.key,...r.version?{version:r.version}:{}}}:{guid:n?.get(t)??aM(t)}}function xF(e,t,n,r,i=1,a=!1){if(!Number.isFinite(i))throw Error(`Non-finite variable binding multiplier`);let o={dataType:`ALIAS`,resolvedDataType:t.type,value:{alias:bF(n,t.id,r)}},s;return e===`VISIBLE`?s=`IS_TRUTHY`:e===`TEXT_DATA`&&t.type!==`STRING`&&(s=`STRINGIFY`),s?{variableField:e,variableData:{dataType:`EXPRESSION`,resolvedDataType:s===`IS_TRUTHY`?`BOOLEAN`:`STRING`,value:{expressionValue:{expressionFunction:s,expressionArguments:[o]}}}}:t.type!==`FLOAT`||!a&&i===1?{variableField:e,variableData:o}:{variableField:e,variableData:rP(o,i)}}function SF(e,t){return e===`opacity`?QP:e===`rotation`?1:t}function CF(e){let t=e.variableField?XP[e.variableField]:void 0;if(!t)return;let n=XN(e.variableData),r=ZN(n);if(n?.value?.expressionValue&&!r?.reference)throw Error(`Variable expression must contain one alias`);let i=r?.reference?.guid;return i?{field:t,variableId:Q(i),multiplier:r.multiplier}:void 0}function wF(e){let t={};for(let n of rF(e)){let e=CF(n);e&&On(e.field)&&(t[e.field]=e.multiplier*(e.field===`opacity`?QP:1))}return{...t,...RP(e.effects)}}function TF(e=1){return e===1?{}:Object.fromEntries(Object.entries(EF(KP,e)).filter(([,e])=>e!==1))}function EF(e,t,n={}){let r={};for(let i of Object.keys(e))On(i)&&(r[i]=n[i]??SF(i,t));return r}function DF(e,t){return e===`opacity`?{opacity:Math.max(0,Math.min(1,t*QP))}:On(e)?{[e]:Ow(e,t)}:void 0}let OF={translationX:`MOTION_TRANSLATION_X`,translationY:`MOTION_TRANSLATION_Y`,translation:`MOTION_TRANSLATION_XY`,rotation:`MOTION_ROTATION`,scaleX:`MOTION_SCALE_X`,scaleY:`MOTION_SCALE_Y`,scale:`MOTION_SCALE_XY`,translationZ:`TRANSFORM_3D_TRANSLATION_Z`,rotationX:`TRANSFORM_3D_ROTATION_X`,rotationY:`TRANSFORM_3D_ROTATION_Y`,rotationZ:`TRANSFORM_3D_ROTATION_Z`,perspective:`SCENE_3D_PERSPECTIVE`,trimStart:`PATH_TRIM_START`,trimEnd:`PATH_TRIM_END`},kF=new Map([...Uy.map(e=>[KP[e],e]),...Object.entries(OF).map(([e,t])=>[t,`motion/${e}`])]);new Map([...kF].map(([e,t])=>[t,e]));let AF={color:`colorVar`,opacity:`opacityVar`},jF={offsetX:`xVar`,offsetY:`yVar`,opacity:`effectOpacityVar`},MF=Object.fromEntries(Gy.map(e=>[e,jF[e]??`${e}Var`])),NF=new Set([`opacity`]),PF=new Set([`KEYFRAME_TRACK`,`KEYFRAME`,`ANIMATION_PRESET_INSTANCE`]);function FF(e){let t=Math.fround(e);for(let e=1;e<10;e++){let n=Number(t.toPrecision(e));if(Math.fround(n)===t)return n}return e}let IF=B({sessionID:z(),localID:z()}),LF=R({dataType:V(U()),value:V(R({alias:V(R({guid:V(IF)}))}))}),RF={transitionDuration:V(z(),0),easingType:V(U()),easingFunction:V(L(z())),transitionDurationVar:V(LF),easingVar:V(LF)};function zF(e){let{bezierEasing:t,springEasing:n}=e.easingValue??{};return za(Bo,{easing:e.easingType,...t&&{bezier:{x1:t.p1x??0,y1:t.p1y??0,x2:t.p2x??0,y2:t.p2y??0}},...n&&{spring:{stiffness:n.stiffness??0,damping:n.damping??0,mass:n.mass??1,...n.springType&&{type:n.springType},...n.springPlatform&&{platform:n.springPlatform}}}})}let BF=R({presets:L(R({animationPresetId:V(R({guid:V(IF)}))}))});function VF(e){if(e.animationPresets===void 0)return[];let t=G(BF,e.animationPresets);return t.success?t.output.presets.flatMap(({animationPresetId:e})=>e?.guid?[Q(e.guid)]:[]):[]}let HF=R({backingCodeComponentId:R({guid:V(IF),assetRef:V(R({key:U(),version:V(U())}))})});function UF(e,t){let n=G(HF,e);if(!n.success||t.type!==`CODE_COMPONENT`)return!1;let{guid:r,assetRef:i}=n.output.backingCodeComponentId;return r&&t.guid?Q(r)===Q(t.guid):!!i&&i.key===t.key&&(i.version===void 0||i.version===t.version)}let WF=R({textDataValue:V(R({characters:U()})),textValue:V(U()),floatValue:V(z()),boolValue:V(Oa()),easingValue:V(R({easingType:V(U())}))}),GF=L(R({id:IF,name:U(),varValue:V(R({value:V(WF)}))})),KF=L(R({defID:IF,varValue:V(R({value:V(WF)}))}));function qF(e){if(e){if(e.textDataValue)return e.textDataValue.characters;if(e.textValue!==void 0)return e.textValue;if(e.floatValue!==void 0)return FF(e.floatValue);if(e.boolValue!==void 0)return e.boolValue;if(e.easingValue?.easingType)return zF(e.easingValue)}}function JF({instance:e,definition:t}){let n=typeof t.name==`string`?t.name:``,r=n.startsWith(`motion.preset_name.`)?n.slice(19):``;if(!rd.includes(r))return null;let i=G(GF,t.componentPropDefs??[]),a=G(KF,e.componentPropAssignments??[]);if(!i.success||!a.success)return null;let o={},s=new Map;for(let e of i.output){s.set(Q(e.id),e.name);let t=qF(e.varValue?.value);t!==void 0&&(o[e.name]=t)}for(let e of a.output){let t=s.get(Q(e.defID)),n=qF(e.varValue?.value);t&&n!==void 0&&(o[t]=n)}let c=G(Ia([Da(),z()]),e.timelineOffset);return{...e.guid&&{id:Q(e.guid)},kind:r,settings:o,offset:c.success?Number(c.output)/1e6:0}}function YF(e,t){return VF(e).flatMap(e=>{let n=t(e);return(n&&JF(n))??[]})}function XF(e,t,n){let r=e.graph.getSharedStyleNode(t,n);if(r){let{key:e,version:t}=KN(r);if(typeof e==`string`)return{assetRef:{key:e,...typeof t==`string`?{version:t}:{}}}}return{guid:(r&&e.nodeIdToGuid?.get(r.id))??e.nodeIdToGuid?.get(t)??aM(t)}}function ZF(e,t,n,r){return QF(e,n,t.boundVariables[r])}function QF(e,t,n){if(!n){if(!t.colorVar)return t;let{colorVar:e,...n}=t;return n}return{...t,colorVar:{dataType:`ALIAS`,resolvedDataType:`COLOR`,value:{alias:bF(e.graph,n,e.varIdToGuid)}}}}function $F(e,t){return t.fills.map((n,r)=>ZF(e,t,e.fillToKiwiPaint(n),`fills/${r}/color`))}function eI(e,t){return t.strokes.map((n,r)=>ZF(e,t,e.fillToKiwiPaint(n),`strokes/${r}/color`))}let tI=R({valueType:V(U()),value:V(R({floatValue:V(z()),colorValue:V(B({r:z(),g:z(),b:z(),a:z()})),vectorValue:V(B({x:z(),y:z()})),boolValue:V(Oa())}))}),nI=R({type:ja(`KEYFRAME`),timelinePosition:V(Ia([Da(),z()])),keyframeValue:V(tI),easingData:V(R({easingType:V(U()),easingValue:V(R({}))}))}),rI=R({type:ja(`KEYFRAME_TRACK`),guid:IF,keyframeOperation:V(H([`SET`,`SCALE`,`OFFSET`]))}),iI=R({value:R({keyframeTrackParameterValue:R({parameters:L(R({value:V(R({manual:V(R({keyframeTrackId:R({guid:V(IF)})}))}))}))})})});function aI(e){let t=e?.value?.expressionValue;if(t?.expressionFunction!==`KEYFRAME`)return;let n=G(iI,t.expressionArguments?.[1]);if(!n.success)return;let r=n.output.value.keyframeTrackParameterValue.parameters.find(e=>e.value?.manual)?.value?.manual?.keyframeTrackId.guid;return r&&Q(r)}let oI=e=>typeof e==`object`&&e?e:{},sI=e=>Array.isArray(e)?e.map(oI):[];function cI(e){let t=new Map,n=(e,n)=>{let r=aI(n);r&&t.set(e,r)};for(let t of sI(oI(e.parameterConsumptionMap).entries)){let e=kF.get(String(t.variableField));e&&n(e,t.variableData)}for(let[t,r]of[[`fills`,e.fillPaints],[`strokes`,e.strokePaints]])sI(r).forEach((e,r)=>{for(let i of Wy)n(`${t}/${r}/${i}`,e[AF[i]])});let r=e.effects??[],i=SP(r);return r.forEach((e,t)=>{let r=i[t];if(r!==null)for(let t of Gy)n(`effects/${r}/${t}`,oI(e)[MF[t]])}),t}let lI=({x:e,y:t})=>({x:FF(e),y:FF(t)}),uI=({r:e,g:t,b:n,a:r})=>({r:FF(e),g:FF(t),b:FF(n),a:FF(r)}),dI=({x1:e,y1:t,x2:n,y2:r})=>({x1:FF(e),y1:FF(t),x2:FF(n),y2:FF(r)});function fI(e,t){let n=G(tI,e),r=n.success?n.output.value:void 0;if(!r)return null;if(r.floatValue!==void 0){let e=FF(r.floatValue);return{type:`FLOAT`,value:t?e/100:e}}return r.colorValue?{type:`COLOR`,value:uI(r.colorValue)}:r.vectorValue?{type:`VECTOR`,value:lI(r.vectorValue)}:r.boolValue===void 0?null:{type:`BOOLEAN`,value:r.boolValue}}function pI(e){return{...e,...e.bezier&&{bezier:dI(e.bezier)},...e.spring&&{spring:{...e.spring,stiffness:FF(e.spring.stiffness),damping:FF(e.spring.damping),mass:FF(e.spring.mass)}}}}function mI(e,t){let n=G(nI,e);if(!n.success)return null;let{timelinePosition:r,keyframeValue:i,easingData:a}=n.output,o=fI(i,t);return o?{time:Number(r??0)/1e6,value:o,easing:a?.easingType?pI(zF(a)):sM()}:null}function hI(e,t){let n=G(rI,e.track);if(!n.success)return null;let r=NF.has(t),i=e.keyframes.flatMap(e=>mI(e,r)??[]).toSorted((e,t)=>e.time-t.time);return{operation:n.output.keyframeOperation??`SET`,keyframes:i}}function gI(e,t){let n={};for(let[r,i]of cI(e)){let e=t(i),a=e&&hI(e,r);a&&(n[r]=a)}return n}let _I=R({timelineDuration:V(Ia([Da(),z()])),videoPlayback:V(R({autoplay:V(Oa()),mediaLoop:V(Oa()),muted:V(Oa())}))});function vI(e){let t=G(_I,e);if(!t.success)return null;let{timelineDuration:n,videoPlayback:r}=t.output;return n===void 0&&!r?null:{duration:n===void 0?oM.duration:Number(n)/1e6,autoplay:r?.autoplay??oM.autoplay,loop:r?.mediaLoop??oM.loop,muted:r?.muted??oM.muted}}function yI(e,t,n){return t===0&&n===0?e:qc(e,1,0,0,1,t,n)}function bI(e,t,n){let r=[...e.fillGeometry??[],...e.strokeGeometry??[]],i=r.length>0?Ci(r):null,a=i?.x??0,o=i?.y??0,s=i?i.x+i.width:t,c=i?i.y+i.height:n;for(let t of e.derivedTextGlyphs??[]){let e=t.fontSize||0;a=Math.min(a,t.x-e*.25),o=Math.min(o,t.y-e),s=Math.max(s,t.x+e),c=Math.max(c,t.y+e*.35)}return{left:Math.max(0,-a+ +(a<0)),top:Math.max(0,-o+ +(o<0)),right:Math.max(0,s-t+ +(s>t)),bottom:Math.max(0,c-n+ +(c>n))}}function xI(e,t,n){e.strokeGeometry&&e.strokeGeometry.length>0&&(e.strokeGeometry=yI(e.strokeGeometry,t,n)),e.fillGeometry&&e.fillGeometry.length>0&&(e.fillGeometry=yI(e.fillGeometry,t,n)),e.derivedTextGlyphs?.length&&(e.derivedTextGlyphs=e.derivedTextGlyphs.map(e=>({...e,x:e.x+t,y:e.y+n})))}function SI(e,t,n){if(e!==`TEXT`||!n)return;t.textPathData=n;let r=t.width??0,i=t.height??0;t.textPathBox={x:0,y:0,width:r,height:i};let a=bI(t,r,i);if(a.left===0&&a.top===0&&a.right===0&&a.bottom===0)return;let o=a.left,s=a.top,c={type:e,x:t.x??0,y:t.y??0,width:r,height:i,rotation:t.rotation??0,skew:t.skew??0,flipX:t.flipX??!1,flipY:t.flipY??!1};Object.assign(t,yc(c,{x:-o,y:-s,width:r+a.left+a.right,height:i+a.top+a.bottom})),(o!==0||s!==0)&&(t.textPathBox={x:o,y:s,width:r,height:i},xI(t,o,s))}function CI(e){return e===`commandsBlob`||e===`vectorNetworkBlob`||e===`dataBlob`}function wI(e,t){return TI(e,t)}function TI(e,t){return e instanceof Uint8Array?e:Array.isArray(e)?e.map(e=>TI(e,t)):!e||typeof e!=`object`?e:Object.fromEntries(Object.entries(e).map(([e,n])=>[e,CI(e)&&typeof n==`number`?t(n):TI(n,t)]))}function EI(e){return e instanceof Uint8Array?e:new Uint8Array(Object.values(e))}function DI(e,t){if(e instanceof Uint8Array)return e;if(Array.isArray(e))return e.map(e=>DI(e,t));if(!e||typeof e!=`object`)return e;let n={};for(let[r,i]of Object.entries(e))if(CI(r)&&typeof i==`number`){let e=t[i];n[r]=e==null?i:{__openPencilFigmaBlob:EI(e)}}else n[r]=DI(i,t);return n}let{boundVariables:OI,exportSettings:kI,libraryLayer:AI,librarySource:jI,shapeTrack:MI,textPathBox:NI}=J,PI={PNG:`png`,JPEG:`jpg`,SVG:`svg`,PDF:`pdf`,LOTTIE:`lottie`,DOTLOTTIE:`dotlottie`};function FI(e,t){return t.decode(e.pluginData?.find(e=>e.pluginID===`open-pencil`&&e.key===t.key)?.value)}function II(e,t){let n=FI(e,MI);return n?Yy(n,t):null}function LI(e){return FI(e,NI)??null}function RI(e){let t=FI(e,OI)??{},n=t=>{if(zn(t))return e.effects!==void 0;let n=Pn(t)?.list;return n===`fills`?e.fillPaints!==void 0:n===`strokes`&&e.strokePaints!==void 0};t=Object.fromEntries(Object.entries(t).filter(([e])=>!n(e)));for(let n of rF(e)){let r=CF(n)??(e.styleType===`TEXT`?YP(n):void 0);r?t={...hn(t,JP(n,e.styleType===`TEXT`)),[r.field]:r.variableId}:n.variableField&&!$P(n.variableData?.dataType)&&(t=hn(t,JP(n,e.styleType===`TEXT`)))}return e.fillPaints?.forEach((e,n)=>{let r=XN(e.colorVar)?.value?.alias?.guid;r&&(t[`fills/${n}/color`]=Q(r))}),e.strokePaints?.forEach((e,n)=>{let r=XN(e.colorVar)?.value?.alias?.guid;r&&(t[`strokes/${n}/color`]=Q(r))}),e.effects&&Object.assign(t,IP(e.effects)),t}function zI(e){return typeof e==`string`?PI[e]??null:e===0?`png`:e===1?`jpg`:e===2?`svg`:e===3?`pdf`:e===7?`lottie`:e===8?`dotlottie`:null}function BI(e){return FI(e,kI)||(e.exportSettings??[]).flatMap(e=>{let t=G(WI,e);if(!t.success)return[];let n=zI(t.output.imageType);return n?[GI(t.output,n)]:[]})}function VI(e,t){let n=typeof t==`number`?e[t]:t;return e.find(e=>e===n)}let HI=[`CONTENT_SCALE`,`CONTENT_WIDTH`,`CONTENT_HEIGHT`],UI=[`IF_NEEDED`,`ALWAYS`],WI=R({imageType:La(),suffix:V(U()),constraint:V(R({type:La(),value:V(W(z(),ca()))})),contentsOnly:V(Oa()),useAbsoluteBounds:V(Oa()),colorProfile:V(La()),svgOutlineText:V(Oa()),svgIDMode:V(La()),svgForceStrokeMasks:V(Oa())});function GI(e,t){let n=VI(HI,e.constraint?.type)??`CONTENT_SCALE`,r=e.constraint?.value,i=VI(UI,e.svgIDMode),a=n!==`CONTENT_SCALE`&&r!==void 0;return Vu({scale:n===`CONTENT_SCALE`&&r!==void 0?Hu(r):1,format:t,size:a?{type:n===`CONTENT_WIDTH`?`WIDTH`:`HEIGHT`,value:r}:void 0,suffix:e.suffix,contentsOnly:e.contentsOnly,useAbsoluteBounds:e.useAbsoluteBounds,colorProfile:VI(To,e.colorProfile),svgOutlineText:e.svgOutlineText,svgIdAttribute:i===void 0?void 0:i===`ALWAYS`,svgSimplifyStroke:e.svgForceStrokeMasks===void 0?void 0:!e.svgForceStrokeMasks})}function KI(e){return(e.pluginData??[]).map(e=>({pluginId:e.pluginID,key:e.key,value:e.value}))}function qI(e){return FI(e,jI)??null}function JI(e){return FI(e,AI)??null}function YI(e){return(e.pluginRelaunchData??[]).map(e=>({pluginId:e.pluginID,command:e.command,message:e.message,isDeleted:e.isDeleted}))}let XI=e=>Math.fround(e);function ZI(e,t){return!e||t===void 0||Math.abs(XI(e.size)-XI(t))>.01?null:{percent:e.percent,basis:e.basis}}function QI(e){let t=FI(e,J.relativeSize);return{relativeWidth:ZI(t?.width,e.size?.x),relativeHeight:ZI(t?.height,e.size?.y)}}let $I=[`NONE`,`DISSOLVE`,`SLIDE_FROM_LEFT`,`SLIDE_FROM_RIGHT`,`SLIDE_FROM_BOTTOM`,`SLIDE_FROM_TOP`,`PUSH_FROM_LEFT`,`PUSH_FROM_RIGHT`,`PUSH_FROM_BOTTOM`,`PUSH_FROM_TOP`,`MOVE_FROM_LEFT`,`MOVE_FROM_RIGHT`,`MOVE_FROM_TOP`,`MOVE_FROM_BOTTOM`,`SLIDE_OUT_TO_LEFT`,`SLIDE_OUT_TO_RIGHT`,`SLIDE_OUT_TO_TOP`,`SLIDE_OUT_TO_BOTTOM`,`MOVE_OUT_TO_LEFT`,`MOVE_OUT_TO_RIGHT`,`MOVE_OUT_TO_TOP`,`MOVE_OUT_TO_BOTTOM`,`SMART_ANIMATE`],eL=[`FADE`,`SLIDE_FROM_LEFT`,`SLIDE_FROM_RIGHT`,`SLIDE_FROM_TOP`,`SLIDE_FROM_BOTTOM`];function tL(e){let t=e?.dataType===`ALIAS`?e.value?.alias?.guid:void 0;return t&&Q(t)}function nL(e){return ko.includes(e)}function rL(e,t=[]){let n=t.map(FF);if(e===`CUSTOM_CUBIC`&&n.length>=4){let[e,t,r,i]=n;return{easing:`CUSTOM_CUBIC`,bezier:{x1:e,y1:t,x2:r,y2:i}}}if(e===`CUSTOM_SPRING`&&n.length>=3){let[e,t,r]=n;return{easing:`CUSTOM_SPRING`,spring:{stiffness:t,damping:r,mass:e,type:`PHYSICAL`}}}return e&&nL(e)&&!e.startsWith(`CUSTOM_`)?Yi(e):Yi(`OUT_CUBIC`)}let iL=[`transitionDurationVar`,`easingVar`,`transitionTimeoutVar`];function aL(e){if(!(!as(e)||!as(e.value)||!as(e.value.alias)))return e.value.alias}function oL(e){let t=[];try{nP(e,e=>t.push(e))}catch{return[]}return t}function sL(e){if(!as(e))return[];let t=iL.flatMap(t=>aL(e[t])??[]);as(e.targetVariable)&&as(e.targetVariable.id)&&t.push(e.targetVariable.id);let n=Array.isArray(e.conditionalActions)?e.conditionalActions.filter(as):[];for(let r of[e.targetVariableData,...n.map(({condition:e})=>e)])as(r)&&Kf(t,oL(r));for(let{actions:e}of n)Array.isArray(e)&&Kf(t,e.flatMap(sL));return t}function cL(e){return[e.prototypeInteractions,e.objectAnimations].filter(Array.isArray).flat().filter(as).flatMap(({event:e,actions:t})=>[e,...Array.isArray(t)?t:[]]).flatMap(sL)}let lL=fn({add:`ADDITION`,subtract:`SUBTRACTION`,multiply:`MULTIPLY`,divide:`DIVIDE`,negate:`NEGATE`,equal:`EQUALS`,notEqual:`NOT_EQUAL`,less:`LESS_THAN`,lessOrEqual:`LESS_THAN_OR_EQUAL`,greater:`GREATER_THAN`,greaterOrEqual:`GREATER_THAN_OR_EQUAL`,and:`AND`,or:`OR`,not:`NOT`,text:`STRINGIFY`,truthy:`IS_TRUTHY`,if:`TERNARY`});function uL(e){return e===void 0?void 0:lL[e]}let dL=R({sessionID:W(z(),da(),ga(0)),localID:W(z(),da(),ga(0))}),fL=R({guid:V(dL),assetRef:V(R({key:U(),version:V(U())}))}),pL=Aa(()=>R({dataType:V(U()),resolvedDataType:V(U()),value:V(R({alias:V(fL),mapValue:V(R({values:V(L(R({key:V(U()),guidKey:V(dL),value:V(pL)})))})),colorArrayValue:V(R({colors:V(L(pL))})),fontStyleValue:V(R({asString:V(pL),asFloat:V(pL),asVariations:V(pL)})),boolValue:V(Oa()),floatValue:V(z()),textValue:V(U()),colorValue:V(R({r:z(),g:z(),b:z(),a:z()})),expressionValue:V(R({expressionFunction:U(),expressionArguments:V(L(pL))}))}))}));function mL(e,t,n=e=>e){let r=0,i=0,a=e=>{let o=e.value;if(!o)return;o.alias&&=t(o.alias,r++)??o.alias;let s=[...o.expressionValue?.expressionArguments??[],...o.colorArrayValue?.colors??[],o.fontStyleValue?.asString,o.fontStyleValue?.asFloat,o.fontStyleValue?.asVariations];for(let e of o.mapValue?.values??[])e.guidKey&&=n(e.guidKey,i++),s.push(e.value);for(let e of s)e&&a(e)};a(e)}var hL=class extends Error{name=`UnsupportedExpressionError`};function gL(e,t,n=0){if(n>64)throw Error(`Variable expression is too deeply nested`);let{value:r,dataType:i,resolvedDataType:a}=e;if(!r)throw Error(`Missing variable value`);let o=i??a;if(o===`ALIAS`){let e=t(r.alias);if(!e)throw Error(`Unresolved variable alias`);return{aliasId:e}}if(o===`COLOR`&&r.colorValue)return structuredClone(r.colorValue);if(o===`BOOLEAN`&&r.boolValue!==void 0)return r.boolValue;if(o===`STRING`&&r.textValue!==void 0)return r.textValue;if(o===`FLOAT`&&r.floatValue!==void 0)return r.floatValue;if(o===`EASING`&&r.easingValue)return zF(r.easingValue);if(o===`EXPRESSION`)return _L(e,t,n);throw Error(`Unsupported variable value ${o}`)}function _L(e,t,n){let r=e.value;if(!r)throw Error(`Missing expression`);if(r.expressionValue?.expressionFunction===`COMPOSE_COLOR`)return bL(e,t);let i=r.expressionValue,a=uL(i?.expressionFunction);if(!a)throw i?.expressionFunction?new hL(`Unsupported variable expression ${i.expressionFunction}`):Error(`Missing variable expression function`);let o={operator:a,operands:(i?.expressionArguments??[]).map(e=>{if((e.dataType??e.resolvedDataType)===`ALIAS`&&!t(e.value?.alias))throw new hL(`${a} uses a variable this document lacks`);return yL(gL(e,t,n+1))})},s=G(H([`FLOAT`,`BOOLEAN`,`STRING`,`COLOR`]),e.resolvedDataType),c=G(Sj,{expression:`FORMULA`,type:s.success?s.output:vL(o),value:o});if(!c.success)throw new hL(`Invalid ${a} expression`);return c.output}function vL(e){try{return yo(e)}catch{return}}function yL(e){if(Ji(e))throw new hL(`Formulas do not use easings`);if(typeof e!=`object`||!(`expression`in e))return e;if(e.expression===`FORMULA`)return e.value;throw new hL(`Unsupported nested ${e.expression} expression`)}function bL(e,t){let n=e.value?.expressionValue,r=n?.expressionArguments;if(n?.expressionFunction!==`COMPOSE_COLOR`||r?.length!==2)throw new hL(`Unsupported variable expression ${n?.expressionFunction}`);if(r.some(e=>e.dataType===`EXPRESSION`))throw new hL(`Unsupported nested color expression`);let i=gL(r[0],t),a=gL(r[1],t);return za(Lo,{expression:`COMPOSE_COLOR`,color:i,opacity:a})}function xL(e){return!as(e.event)||e.event.interactionType===void 0}function SL(e,t){if(!as(e)||!Array.isArray(e.actions)||!Array.isArray(t.actions))return e;let n=t.actions;return{...e,actions:e.actions.map((e,t)=>{let r=n[t];return as(e)&&as(r)?{...e,...r}:e})}}function CL(e,t){let n=Array.isArray(e)?[...e]:[];for(let e of Array.isArray(t)?t.filter(as):[]){let t=n.findIndex(t=>as(t)&&e.id!==void 0&&P(t.id,e.id));t===-1?e.isDeleted!==!0&&!xL(e)&&n.push(e):e.isDeleted===!0?n.splice(t,1):n[t]=xL(e)?SL(n[t],e):e}return n}function wL(e,t){return t.prototypeInteractions===void 0?{}:{prototypeInteractions:CL(e.prototypeInteractions,t.prototypeInteractions)}}let TL={NAVIGATE:`NAVIGATE`,OVERLAY:`OVERLAY`,SWAP:`SWAP`,CHANGE_TO:`SWAP_STATE`,SCROLL_TO:`SCROLL_TO`},EL=fn(TL),DL={preserveScroll:`transitionPreserveScroll`,resetScroll:`transitionResetScrollPosition`,resetComponents:`transitionResetInteractiveComponents`,resetVideo:`transitionResetVideoPosition`},OL=R({interactionType:W(U(),xa(e=>e===`DRAG`?`ON_DRAG`:e),H(NA))}),kL=Ra(`interactionType`,[R({interactionType:H(PA),interactionDuration:V(z(),0)}),R({interactionType:ja(`AFTER_TIMEOUT`),transitionTimeout:V(z(),0),transitionTimeoutVar:V(LF)}),R({interactionType:ja(`ON_KEY_DOWN`),keyTrigger:R({keyCodes:V(L(z()),[]),triggerDevice:V(H(MA),`KEYBOARD`)})}),R({interactionType:ja(`ON_MEDIA_HIT`),mediaHitTime:V(z(),0)})]);function AL(e){let t=G(OL,e);if(t.success)return{type:t.output.interactionType};let n=G(kL,e);if(!n.success)return jL(e);let r=n.output;switch(r.interactionType){case`AFTER_TIMEOUT`:{let e=tL(r.transitionTimeoutVar);return{type:r.interactionType,timeout:FF(r.transitionTimeout),...e&&{timeoutVariableId:e}}}case`ON_KEY_DOWN`:return{type:r.interactionType,device:r.keyTrigger.triggerDevice,keyCodes:[...r.keyTrigger.keyCodes]};case`ON_MEDIA_HIT`:return{type:r.interactionType,time:FF(r.mediaHitTime)};default:return{type:r.interactionType,delay:FF(r.interactionDuration)}}}function jL(e){return{type:`UNSUPPORTED`,record:as(e)?structuredClone(e):{}}}let ML=new Set([`transitionNodeID`,...Object.values(DL)]);function NL({id:e,record:t}){let n=[];for(let e of Array.isArray(t.actions)?t.actions:[]){if(!as(e)||Object.keys(e).some(e=>!ML.has(e)))return null;let t=G(FL,e);if(!t.success)return null;n.push({...t.output.transitionNodeID&&{targetId:RL(t.output)},...LL(t.output)})}return{id:e,links:n}}let PL=B({x:z(),y:z()}),FL=R({connectionType:V(ja(`INTERNAL_NODE`)),navigationType:V(H(Object.values(TL)),`NAVIGATE`),transitionNodeID:V(IF),transitionType:V(H([`INSTANT_TRANSITION`,`SCROLL_ANIMATE`,...$I]),`INSTANT_TRANSITION`),...RF,transitionShouldSmartAnimate:V(Oa()),overlayRelativePosition:V(PL),transitionPreserveScroll:V(Oa()),transitionResetScrollPosition:V(Oa()),transitionResetInteractiveComponents:V(Oa()),transitionResetVideoPosition:V(Oa())});function IL(e){let t=e.transitionType;if(t===`INSTANT_TRANSITION`||t===`NONE`)return null;let n=tL(e.transitionDurationVar),r=tL(e.easingVar);return{style:t,duration:FF(e.transitionDuration),easing:rL(e.easingType,e.easingFunction),...n&&{durationVariableId:n},...r&&{easingVariableId:r},...e.transitionShouldSmartAnimate!==void 0&&{matchLayers:e.transitionShouldSmartAnimate}}}function LL(e){let t={};for(let n of Object.keys(DL)){let r=e[DL[n]];r!==void 0&&(t[n]=r)}return t}function RL({transitionNodeID:e}){return e&&!iM(e)?Q(e):null}function zL(e){let t=G(FL,e);if(!t.success)return jL(e);let n=t.output,r=RL(n);if(n.connectionType===void 0&&r===null)return jL(e);let i=n.overlayRelativePosition;return{type:`LINK`,navigation:EL[n.navigationType],targetId:r,transition:IL(n),...i&&{overlayPosition:{x:FF(i.x),y:FF(i.y)}},...LL(n)}}function BL(e){return e?.guid&&Q(e.guid)}function VL(e){if(as(e))try{return gL(e,BL)}catch{return}}let HL=R({targetVariable:V(R({id:V(R({guid:V(IF)}))})),targetVariableData:V(La())});function UL(e){let t=G(HL,e);if(!t.success)return jL(e);let{targetVariable:n,targetVariableData:r}=t.output,i=BL(n?.id);if(n&&i===void 0)return jL(e);let a=r===void 0?null:VL(r);return a===void 0?jL(e):{type:`SET_VARIABLE`,variableId:i??null,value:a}}let WL=R({conditionalActions:L(R({condition:V(La()),actions:V(L(La()),[])}))});function GL(e){let t=G(WL,e);if(!t.success)return jL(e);let n=[];for(let{condition:r,actions:i}of t.output.conditionalActions){let t=r===void 0?null:VL(r);if(t===void 0)return jL(e);n.push({condition:t,actions:i.map(qL)})}return{type:`CONDITIONAL`,blocks:n}}let KL=R({connectionURL:V(U(),``),openUrlInNewTab:V(Oa(),!1)});function qL(e){if(!as(e))return jL(e);switch(e.connectionType){case void 0:case`INTERNAL_NODE`:return zL(e);case`BACK`:case`CLOSE`:return{type:e.connectionType};case`URL`:{let t=G(KL,e);return t.success?{type:`URL`,url:t.output.connectionURL,newTab:t.output.openUrlInNewTab}:jL(e)}case`SET_VARIABLE`:return UL(e);case`CONDITIONAL`:return GL(e);default:return jL(e)}}function JL(e){return Array.isArray(e)?e.flatMap((e,t)=>{if(!as(e))return[];let n=G(IF,e.id);return[{id:n.success?Q(n.output):`#${t}`,removed:e.isDeleted===!0,record:e}]}):[]}function YL(e){return(Array.isArray(e)?e:[]).flatMap(e=>{let t=G(FL,e);return t.success?RL(t.output)??[]:[]})}function XL(e){return e.flatMap(e=>e.type===`CONDITIONAL`?e.blocks.flatMap(e=>XL(e.actions)):e.type===`LINK`&&e.navigation===`CHANGE_TO`&&e.targetId!==null?[e.targetId]:[])}function ZL(e){return JL(e).flatMap(e=>e.removed?[]:xL(e.record)?YL(e.record.actions):XL(QL(e).actions))}function QL({id:e,record:t}){return{id:e,trigger:AL(t.event),actions:Array.isArray(t.actions)?t.actions.map(qL):[]}}function $L(e,t){return JL(e).filter(({removed:e,record:n})=>!e&&n!==t).map(QL)}let eR=R({transitionNodeID:IF,animationType:H(eL),animationPhase:V(H([`IN`,`OUT`]),`IN`),...RF}),tR=R({isDeleted:V(Oa()),event:V(R({interactionType:V(U())})),actions:L(La())});function nR(e,t,n){if(!Array.isArray(t.objectAnimations))return;let r=0;for(let i of t.objectAnimations){let t=G(tR,i);if(!t.success||t.output.isDeleted)continue;let a=(t.output.event?.interactionType??`ON_CLICK`)===`ON_CLICK`;for(let[i,o]of t.output.actions.entries()){let t=G(eR,o);if(!t.success)continue;let s=n(Q(t.output.transitionNodeID));if(!s)continue;let c=tL(t.output.transitionDurationVar),l=tL(t.output.easingVar),u={style:t.output.animationType,phase:t.output.animationPhase,trigger:i===0&&a?`ON_CLICK`:`AFTER_PREVIOUS`,duration:FF(t.output.transitionDuration),easing:rL(t.output.easingType,t.output.easingFunction),...c&&{durationVariableId:c},...l&&{easingVariableId:l},order:r++};e.updateNode(s,{animation:u})}}}let rR=R({type:V(U()),text:V(U()),children:V(L(Aa(()=>rR)))}),iR=W(U(),va(),B({root:rR}));function aR(e){return e.type===`linebreak`?`
`:e.text??(e.children??[]).map(aR).join(``)}function oR(e){return(e.children??[]).flatMap(e=>{if(e.type===`list`)return oR(e);let[t,n]=Ri(e.children??[],({type:e})=>e===`list`);if(t.length===0)return[aR(e)];let r=n.map(aR).join(``);return[...r?[r]:[],...t.flatMap(oR)]})}function sR(e){let t=G(iR,e);return t.success?oR(t.output.root).join(`
`):``}let cR=R({id:V(IF),isDeleted:V(Oa()),event:R({interactionType:H([`ON_CLICK`,`AFTER_TIMEOUT`]),transitionTimeout:V(z(),0),transitionTimeoutVar:V(LF)}),actions:W(L(R({navigationType:ja(`NAVIGATE`),transitionType:H([`INSTANT_TRANSITION`,...$I]),transitionDuration:V(z(),0),easingType:V(U(),`OUT_CUBIC`),easingFunction:V(L(z())),transitionDurationVar:V(LF),easingVar:V(LF)})),fa(1))});function lR(e){if(Array.isArray(e))for(let[t,n]of e.entries()){let e=G(cR,n);if(e.success&&!e.output.isDeleted)return{index:t,record:e.output}}}function uR(e){if(e.interactionType===`ON_CLICK`)return{type:`ON_CLICK`};let t=tL(e.transitionTimeoutVar);return{type:`AFTER_DELAY`,delay:FF(e.transitionTimeout),...t&&{delayVariableId:t}}}function dR(e){let t=lR(e);return t&&Array.isArray(e)?e[t.index]:void 0}function fR(e){let t=lR(e.prototypeInteractions)?.record;if(!t)return null;let[n]=t.actions,r=tL(n.transitionDurationVar),i=tL(n.easingVar);return{style:n.transitionType===`INSTANT_TRANSITION`?`NONE`:n.transitionType,duration:FF(n.transitionDuration),easing:rL(n.easingType,n.easingFunction),...r&&{durationVariableId:r},...i&&{easingVariableId:i},timing:uR(t.event)}}function pR(e){return e.type===`SLIDE`?{skipped:e.isSkippedSlide===!0,notes:sR(e.slideSpeakerNotes),transition:fR(e)}:null}function mR(e){let t=e.prototypeInteractions;return $L(t,e.type===`SLIDE`?dR(t):void 0)}let{statuses:hR}=J,gR={READY_FOR_DEV:`ready-for-dev`,COMPLETED:`completed`};gR.READY_FOR_DEV,wy(`#14ae5c`);let _R={id:gR.COMPLETED,name:`Completed`,color:wy(`#8a8a8a`)};wy(`#b3b3b3`),wy(`#0d99ff`),{..._R},wy(`#14ae5c`),wy(`#b3b3b3`),wy(`#9747ff`),wy(`#f24822`),wy(`#0d99ff`),{..._R};function vR(e){return e===gR.READY_FOR_DEV?`READY_FOR_DEV`:e===gR.COMPLETED?`COMPLETED`:null}let yR=B({status:Ta(H([`NONE`,`BUILD`,`COMPLETED`]),`NONE`)});function bR(e){let t=G(yR,e.sectionStatusInfo),n=t.success?t.output.status:`NONE`;return n===`BUILD`?`READY_FOR_DEV`:n===`COMPLETED`?`COMPLETED`:null}function xR(e){let t=bR(e),n=FI(e,J.status)??null;return n!==null&&vR(n)===t?n:t?gR[t]:null}let SR=[`fontSize`,`fontName`,`lineHeight`,`letterSpacing`,`textDecoration`,`textCase`,`paragraphSpacing`,`paragraphIndent`,`listSpacing`,`leadingTrim`];function CR(e,t,n){if(t?.guid)return e.get(Q(t.guid));if(!t?.assetRef||!n)return;let{key:r,version:i}=t.assetRef,a=(i?n.get(`${r}@${i}`):void 0)??n.get(r);return a?e.get(a):void 0}function wR(e){let t=new Map;for(let n of e)if(n.guid&&typeof n.key==`string`){let e=Q(n.guid);t.set(n.key,e),typeof n.version==`string`&&t.set(`${n.key}@${n.version}`,e)}return t}function TR(e,t){return n=>{let r=CR(e,n,t);return r?.type===`TEXT`&&r.styleType===`TEXT`?r:void 0}}let ER={textDecoration:`NONE`,textCase:`ORIGINAL`,paragraphSpacing:0,paragraphIndent:0,listSpacing:0,leadingTrim:`NONE`};function DR(e){let t={...ER};for(let n of SR)e[n]!==void 0&&Object.assign(t,{[n]:e[n]});return t}function OR(e,t,n){let r=CR(e,t.styleIdForFill,n);r?.styleType===`FILL`&&r.fillPaints&&(t.fillPaints=r.fillPaints)}function kR(e,t,n){let r=CR(e,t.styleIdForStrokeFill,n);r?.styleType===`FILL`&&r.fillPaints&&(t.strokePaints=r.fillPaints)}function AR(e,t,n){let r=CR(e,t.styleIdForEffect,n);r?.styleType===`EFFECT`&&r.effects&&(t.effects=r.effects);let i=CR(e,t.styleIdForGrid,n);i?.styleType===`GRID`&&i.layoutGrids&&(t.layoutGrids=i.layoutGrids)}function jR(e,t,n){let r=CR(e,t.styleIdForText,n);r?.type!==`TEXT`||r.styleType!==`TEXT`||Object.assign(t,DR(r))}function MR(e,t,n){OR(e,t,n),kR(e,t,n),AR(e,t,n),jR(e,t,n)}function NR(e){if(!e||typeof e!=`object`||!(`guid`in e))return null;let t=e.guid;return!t||typeof t!=`object`||iM(t)?null:Q(t)}function PR(e,t){let n=e.derivedTextData?.fontMetaData?.find(({key:e})=>e.family===t.family&&e.style===t.style);if(n?.fontWeight!==void 0)return{fontWeight:n.fontWeight,italic:n.fontStyle===`ITALIC`};let{weight:r,italic:i}=bT(t.style);return{fontWeight:r,italic:i}}function FR(e){switch(e){case`UNDERLINE`:return`UNDERLINE`;case`STRIKETHROUGH`:return`STRIKETHROUGH`;default:return`NONE`}}let IR={value:10,units:`RAW`};function LR(e){return e?.value===void 0?null:e.units===`PIXELS`?$r(e.value):e.units===`PERCENT`?ei(e.value):null}let RR={value:100,units:`PERCENT`};function zR(e){return e?.units===RR.units&&e.value===RR.value}function BR(e){return!e||zR(e)?null:e.units===`PIXELS`?$r(e.value):e.units===`PERCENT`?ei(e.value):e.units===`RAW`?ei(e.value*100):null}function VR(e){return e?e.units===`PIXELS`?$r(e.value):ei(e.value):Xr}let HR=new Set([`ORIGINAL`,`UPPER`,`LOWER`,`TITLE`,`SMALL_CAPS`,`SMALL_CAPS_FORCED`]);function UR(e){if(!e||typeof e!=`object`)return;let t=e;if(typeof t.url==`string`&&t.url!==``)return{type:`URL`,value:t.url};if(t.guid&&!iM(t.guid))return{type:`NODE`,value:Q(t.guid)}}function WR(e){let t={};return e.fillPaints?.forEach((e,n)=>{let r=e.colorVar?.value?.alias?.guid;r&&(t[`fills/${n}/color`]=Q(r))}),t}function GR(e,t,n){HR.has(t.textCase)&&(e.textCase=t.textCase);let r=UR(t.hyperlink);r&&(e.hyperlink=r);for(let[r,i]of[[`textStyleId`,`styleIdForText`],[`fillStyleId`,`styleIdForFill`]]){if(t[i]===void 0)continue;let a=NR(t[i]);a!==NR(n[i])&&(e[r]=a)}let i={...FI(n,J.textRunBindings)?.[String(t.styleID)],...yF(t),...WR(t)};yn(i)||(e.boundVariables=i)}function KR(e,t){let n=t.textDecoration;if(n&&(e.textDecoration=FR(n)),t.textDecorationStyle&&(e.textDecorationStyle=t.textDecorationStyle),t.textDecorationThickness&&(e.textDecorationThickness=LR(t.textDecorationThickness)),t.textDecorationSkipInk!==void 0&&(e.textDecorationSkipInk=t.textDecorationSkipInk),t.textUnderlineOffset&&(e.textUnderlineOffset=LR(t.textUnderlineOffset)),t.textDecorationFillPaints){let n=_P(t.textDecorationFillPaints);n.length>0&&(e.textDecorationFills=n)}}function qR(e,t){let n={};if(e.fontName){n.fontFamily=e.fontName.family;let r=PR(t,e.fontName);n.fontWeight=r.fontWeight,n.italic=r.italic,n.fontStyle=e.fontName.style||null}e.fontSize!==void 0&&(n.fontSize=e.fontSize);let r=wN(e);r.length>0&&(n.fontVariations=r),e.detachOpticalSizeFromFontSize!==void 0&&(n.opticalSizeFromFontSize=!e.detachOpticalSizeFromFontSize);let i=SN(e);return i.length>0&&(n.fontFeatures=i),e.letterSpacing&&(n.letterSpacing=VR(e.letterSpacing)),e.lineHeight&&(n.lineHeight=BR(e.lineHeight)),KR(n,e),e.fillPaints&&(n.fills=_P(e.fillPaints)),GR(n,e,t),n}function JR(e,t){let n=new Map;for(let r of e){let e=r.styleID;if(e===void 0||e===0)continue;let i=qR(r,t);Object.keys(i).length>0&&n.set(e,i)}return n}function YR(e,t){let n=[],r=e[0],i=0;for(let a=1;a<=e.length;a++)if(a===e.length||e[a]!==r){let o=t.get(r);o&&n.push({start:i,length:a-i,style:o}),a<e.length&&(r=e[a],i=a)}return n}function XR(e,t,n,r){for(let e of n.values())e.hyperlink??=r;return n.set(0,{hyperlink:r}),Array.from({length:t},(t,n)=>e[n]??0)}function ZR(e,t){let n=Array.from(e);return n.length===e.length||t.length>n.length?t:n.slice(0,t.length).flatMap((e,n)=>Array.from({length:e.length},()=>t[n]))}function QR(e){let t=e.textData,n=UR(e.hyperlink),r=t?.characters.length??0,i=JR(t?.styleOverrideTable??[],e),a=ZR(t?.characters??``,t?.characterStyleIDs??[]),o=n?XR(a,r,i,n):a;return o.length===0||i.size===0?[]:YR(o,i)}function $R(e){return e.lineType===`ORDERED_LIST`?`ORDERED`:e.lineType===`UNORDERED_LIST`?`UNORDERED`:e.lineType===`CHECKLIST`?`CHECKLIST`:`NONE`}function ez(e,t=[]){if(!e)return[];let n=new Map(t.map(e=>[e.styleID,e])),r=e.map(e=>{let t=$R(e),r={listType:t,indentation:e.indentationLevel??0,...t===`CHECKLIST`&&e.isLineChecked?{checked:!0}:{}};r.listType!==`NONE`&&(r=hM(r,r.indentation));let i=e.styleId?n.get(e.styleId):void 0;for(let e of dM){let t=i?.[e];t!==void 0&&(r=pM(r,e,t))}return r});return mM(r,r.length)}function tz(e,t){return rz(e,t).network}function nz(e){if(!e?.fillPaints)return{};let t=_P(e.fillPaints),n=NR(e.styleIdForFill);return n?{fills:t,fillStyleId:n}:{fills:t}}function rz(e,t){let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=0,i=n.getUint32(r,!0);r+=4;let a=n.getUint32(r,!0);r+=4;let o=n.getUint32(r,!0);r+=4;let s=new Map;for(let e of t??[])s.set(e.styleID,e);let c=[];for(let e=0;e<i;e++){let e=n.getUint32(r,!0);r+=4;let t=n.getFloat32(r,!0);r+=4;let i=n.getFloat32(r,!0);r+=4;let a=s.get(e),o={x:t,y:i,handleMirroring:a?.handleMirroring??`NONE`};a?.strokeCap&&(o.strokeCap=a.strokeCap),a?.strokeJoin&&(o.strokeJoin=a.strokeJoin),a?.cornerRadius!==void 0&&(o.cornerRadius=a.cornerRadius),c.push(o)}let l=[],u=[];for(let e=0;e<a;e++){u.push(n.getUint32(r,!0)),r+=4;let e=n.getUint32(r,!0);r+=4;let t=n.getFloat32(r,!0);r+=4;let i=n.getFloat32(r,!0);r+=4;let a=n.getUint32(r,!0);r+=4;let o=n.getFloat32(r,!0);r+=4;let s=n.getFloat32(r,!0);r+=4,l.push({start:e,end:a,tangentStart:{x:t,y:i},tangentEnd:{x:o,y:s}})}let d=[];for(let e=0;e<o;e++){let e=n.getUint32(r,!0),t=(e&1)==1?`NONZERO`:`EVENODD`,i=s.get(e>>>1);r+=4;let a=n.getUint32(r,!0);r+=4;let o=[];for(let e=0;e<a;e++){let e=n.getUint32(r,!0);r+=4;let t=[];for(let i=0;i<e;i++)t.push(n.getUint32(r,!0)),r+=4;o.push(t)}d.push({windingRule:t,loops:o,...nz(i)})}return{network:{vertices:c,segments:l,regions:d},segmentStyles:u}}let iz=33554431;function az(e){let{segmentStyles:t}=rz(e),n=t.findIndex(e=>(e&iz)==iz);return Math.max(n,0)}function oz(e){return e===`ODD`||e===`EVENODD`?`EVENODD`:`NONZERO`}function sz(e,t){let n=t?.regions??[];return e.length===n.length?e.map((e,t)=>({...e,windingRule:n[t].windingRule})):e.length===1&&n.length>0&&n.every(e=>e.windingRule===n[0].windingRule)?[{...e[0],windingRule:n[0].windingRule}]:e}function cz(e,t){let n=e.vectorData;if(n?.vectorNetworkBlob===void 0)return null;let r=n.vectorNetworkBlob;if(r<0||r>=t.length)return null;try{let i=tz(t[r],n.styleOverrideTable),a=n.normalizedSize,o=e.size?.x??0,s=e.size?.y??0,c=a&&a.x>0&&o>0?o/a.x:1,l=a&&a.y>0&&s>0?s/a.y:1;if(c!==1||l!==1){for(let e of i.vertices)e.x*=c,e.y*=l;for(let e of i.segments)e.tangentStart={x:e.tangentStart.x*c,y:e.tangentStart.y*l},e.tangentEnd={x:e.tangentEnd.x*c,y:e.tangentEnd.y*l}}return i}catch{return null}}function lz(e,t){if(!e||e.length===0)return[];let n=[];for(let r of e){if(r.commandsBlob===void 0||r.commandsBlob<0||r.commandsBlob>=t.length)continue;let e=t[r.commandsBlob];e.length!==0&&n.push({windingRule:oz(r.windingRule),commandsBlob:e})}return n}function uz(e){let t={},n=e.variableModeBySetMap;for(let e of n?.entries??[]){let n=e.variableSetID?.guid,r=e.variableModeID;!n||!r||(t[Q(n)]=Q(r))}return t}let dz={DOCUMENT:`DOCUMENT`,VARIABLE:`VARIABLE`,CANVAS:`CANVAS`,FRAME:`FRAME`,RECTANGLE:`RECTANGLE`,ROUNDED_RECTANGLE:`ROUNDED_RECTANGLE`,ELLIPSE:`ELLIPSE`,TEXT:`TEXT`,LINE:`LINE`,STAR:`STAR`,REGULAR_POLYGON:`POLYGON`,VECTOR:`VECTOR`,BOOLEAN_OPERATION:`BOOLEAN_OPERATION`,GROUP:`GROUP`,SECTION:`SECTION`,COMPONENT:`COMPONENT`,COMPONENT_SET:`COMPONENT_SET`,INSTANCE:`INSTANCE`,SYMBOL:`COMPONENT`,CONNECTOR:`CONNECTOR`,SHAPE_WITH_TEXT:`SHAPE_WITH_TEXT`,STICKY:`STICKY`,SLIDE:`SLIDE`,SLIDE_ROW:`SLIDE_ROW`,SLIDE_GRID:`SLIDE_GRID`,CODE_COMPONENT:`CODE_COMPONENT`,CODE_INSTANCE:`RECTANGLE`,TEXT_PATH:`TEXT`};function fz(e){return e.fillPaints?e.fillPaints:e.type===`CODE_INSTANCE`?e.codeSnapshot?.paints:void 0}function pz(e){return e?dz[e]??`RECTANGLE`:`RECTANGLE`}function mz(e){if(e.type!==`BOOLEAN_OPERATION`)return;let t=e.booleanOperation;switch(t){case`SUBTRACT`:case`INTERSECT`:return t;case`EXCLUDE`:case`XOR`:return`EXCLUDE`;default:return`UNION`}}function hz(e){switch(e){case`HORIZONTAL`:return`HORIZONTAL`;case`VERTICAL`:return`VERTICAL`;default:return`NONE`}}function gz(e){switch(e){case`RESIZE_TO_FIT`:case`RESIZE_TO_FIT_WITH_IMPLICIT_SIZE`:return`HUG`;default:return`FIXED`}}function _z(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`SPACE_BETWEEN`:case`SPACE_EVENLY`:return`SPACE_BETWEEN`;default:return`MIN`}}function vz(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`BASELINE`:return`BASELINE`;default:return`MIN`}}function yz(e){switch(e){case`MIN`:return`MIN`;case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`BASELINE`:return`BASELINE`;default:return`AUTO`}}function bz(e){switch(e){case`CENTER`:return`CENTER`;case`MAX`:return`MAX`;case`STRETCH`:return`STRETCH`;case`SCALE`:return`SCALE`;default:return`MIN`}}function xz(e){return e?{startingAngle:e.startingAngle??0,endingAngle:e.endingAngle??2*Math.PI,innerRadius:e.innerRadius??0}:null}function Sz(e){return e===void 0?100:Number.isFinite(e)?e:0}function Cz(e){return e!==void 0&&Number.isFinite(e)?e:0}function wz(e){return[e.m00,e.m01,e.m10,e.m11].every(Number.isFinite)}function Tz(e){let t=Sz(e.size?.x),n=Sz(e.size?.y),r=e.transform,i=Cz(r?.m02),a=Cz(r?.m12),o=0,s=0,c=!1,l=pz(e.type);if(r&&wz(r)&&l!==`DOCUMENT`&&l!==`VARIABLE`){let{m00:e,m01:u,m10:d,m11:f}=r;c=e*f-u*d<0;let p=Sc({type:l,width:t,height:n,flipX:c},[e,u,i,d,f,a,0,0,1],F.identity());p&&({x:i,y:a,rotation:o,skew:s}=p)}return{x:i,y:a,width:t,height:n,rotation:o,skew:s,flipX:c,flipY:!1}}function Ez(e){return{cornerRadius:e.cornerRadius??0,topLeftRadius:e.rectangleTopLeftCornerRadius??e.cornerRadius??0,topRightRadius:e.rectangleTopRightCornerRadius??e.cornerRadius??0,bottomRightRadius:e.rectangleBottomRightCornerRadius??e.cornerRadius??0,bottomLeftRadius:e.rectangleBottomLeftCornerRadius??e.cornerRadius??0,independentCorners:e.rectangleCornerRadiiIndependent??!1,cornerSmoothing:e.cornerSmoothing??0}}function Dz(e){let t={};return e.count!==void 0&&(t.pointCount=nu(e.count,Pf.min,Pf.max)),e.starInnerScale!==void 0&&Number.isFinite(e.starInnerScale)&&(t.starInnerRadius=nu(e.starInnerScale,0,1)),t}function Oz(e){if(!e.lineHeight||zR(e.lineHeight))return null;let t=e.derivedTextData?.baselines?.[0];return e.lineHeight.units===`PIXELS`&&t!==void 0&&Number.isFinite(t.lineHeight)&&t.lineHeight<e.lineHeight.value&&!kz(e,t.firstCharacter,t.endCharacter)?$r(t.lineHeight):BR(e.lineHeight)}function kz(e,t,n){let r=new Set((e.textData?.styleOverrideTable??[]).filter(e=>e.lineHeight).map(e=>e.styleID));return(e.textData?.characterStyleIDs??[]).slice(t,n).some(e=>e!==0&&r.has(e))}function Az(e){return{textDecoration:FR(e.textDecoration),textDecorationStyle:e.textDecorationStyle??`SOLID`,textDecorationThickness:LR(e.textDecorationThickness),textDecorationFills:_P(e.textDecorationFillPaints),textDecorationSkipInk:e.textDecorationSkipInk??!0,textUnderlineOffset:LR(e.textUnderlineOffset)}}function jz(e){return{textParagraphs:ez(e.textData?.lines,e.textData?.styleOverrideTable),listSpacing:e.listSpacing??0,paragraphSpacing:e.paragraphSpacing??0,paragraphIndent:e.paragraphIndent??0,hangingList:e.hangingList??!1}}function Mz(e){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:0}function Nz(e){return e.type===`SHAPE_WITH_TEXT`?{shapeWithTextType:uM(e.shapeWithTextType)?e.shapeWithTextType:`SQUARE`,shapeUserHeight:Mz(e.shapeUserHeight),shapeTruncates:e.shapeTruncates===!0}:{}}function Pz(e,t){let n=e.fontName?PR(e,e.fontName):{fontWeight:400,italic:!1};return{text:e.textData?.characters??``,fontSize:e.fontSize??14,fontFamily:e.fontName?.family??`Inter`,fontWeight:n.fontWeight,italic:n.italic,fontStyle:e.fontName?.style||null,textAlignHorizontal:e.textAlignHorizontal??`LEFT`,textAlignVertical:e.textAlignVertical??`TOP`,textAutoResize:Uz(e),textCase:e.textCase??`ORIGINAL`,...Az(e),leadingTrim:e.leadingTrim??`NONE`,lineHeight:Oz(e),letterSpacing:VR(e.letterSpacing),maxLines:e.maxLines??null,...jz(e),styleRuns:QR(e),fontVariations:wN(e),opticalSizeFromFontSize:e.detachOpticalSizeFromFontSize!==!0,fontFeatures:SN(e),textTruncation:e.textTruncation===`ENDING`?`ENDING`:`DISABLED`,textDirection:FI(e,J.textDirection)??`AUTO`,...Fz(e,t)}}function Fz(e,t){let n=e.derivedTextData?.layoutSize;return{derivedLayout:n?{width:n.x,height:n.y}:null,derivedTextHeight:Iz(e)?null:Lz(e),derivedTextGlyphs:CM(e.derivedTextData,t,e.textData?.characters??``)}}function Iz(e){return e.textAutoResize===`HEIGHT`||e.textAutoResize===`WIDTH_AND_HEIGHT`}function Lz(e){let t=e.derivedTextData?.baselines??[];if(t.length===0)return null;let n=t.map(e=>e.lineY??e.position.y-e.lineAscent);return qf(t.map((e,t)=>n[t]+e.lineHeight))-Jf(n)}function Rz(e){let t=e.stackPadding??0;return{paddingTop:e.stackVerticalPadding??t,paddingBottom:e.stackPaddingBottom??t,paddingLeft:e.stackHorizontalPadding??t,paddingRight:e.stackPaddingRight??t}}function zz(e,t,n,r){let i=n===`HUG`||r===`HUG`,a=(e.fillPaints?.some(e=>e.visible!==!1)??!1)||(e.strokePaints?.some(e=>e.visible!==!1)??!1);if(t===`NONE`||!i||!a)return;let{x:o,y:s,width:c,height:l}=Tz(e);return{x:o,y:s,width:c,height:l}}function Bz(e,t){let n=e?.value?.[t];return typeof n==`number`&&Number.isFinite(n)&&n>0?n:null}function Vz(e,t){let n=e?.value?.[t];return typeof n==`number`&&Number.isFinite(n)&&n>=0?n:null}function Hz(e){let t=e.targetAspectRatio?.value;return!t||!Number.isFinite(t.x)||!Number.isFinite(t.y)?null:{x:t.x,y:t.y}}function Uz(e){return e.textAutoResize??`NONE`}function Wz(e){let t=pz(e.type);return t===`DOCUMENT`||t===`VARIABLE`||tB(e)?null:sh({type:t,targetAspectRatio:Hz(e),textAutoResize:Uz(e)})}function Gz(e){let t=hz(e.stackMode);return{layoutMode:t,primaryAxisSizing:e.stackPrimarySizing===void 0&&(t!==`NONE`||e.stackMode===`GRID`)?`HUG`:gz(e.stackPrimarySizing),counterAxisSizing:gz(e.stackCounterSizing)}}function Kz(e){let{layoutMode:t,primaryAxisSizing:n,counterAxisSizing:r}=Gz(e),i=zz(e,t,n,r);return{layoutMode:t,itemSpacing:e.stackSpacing??0,...Rz(e),primaryAxisSizing:n,counterAxisSizing:r,primaryAxisAlign:_z(e.stackPrimaryAlignItems??e.stackJustify),counterAxisAlign:vz(e.stackCounterAlignItems??e.stackCounterAlign),layoutWrap:e.stackWrap===`WRAP`?`WRAP`:`NO_WRAP`,counterAxisSpacing:Number.isNaN(e.stackCounterSpacing)?null:e.stackCounterSpacing??0,layoutPositioning:e.stackPositioning===`ABSOLUTE`?`ABSOLUTE`:`AUTO`,layoutGrow:e.stackChildPrimaryGrow??0,layoutAlignSelf:yz(e.stackChildAlignSelf),counterAxisAlignContent:e.stackCounterAlignContent===`SPACE_BETWEEN`?`SPACE_BETWEEN`:`AUTO`,itemReverseZIndex:e.stackReverseZIndex??!1,strokesIncludedInLayout:e.bordersTakeSpace??!1,shrinksPastPadding:BN(e.stackLayoutVersion,t),layoutDirection:FI(e,J.layoutDirection)??`AUTO`,...i?{derivedLayout:i}:{}}}function qz(e){return e.strokeCap??`NONE`}function Jz(e,t){return e.strokeJoin??t?.vertices.find(e=>e.strokeJoin)?.strokeJoin??`MITER`}function Yz(e){return e===`FILL`||e===`TEXT`||e===`EFFECT`||e===`GRID`?e:null}function Xz(e){return Array.isArray(e)?structuredClone(e).filter(cM).map(e=>({...e,color:e.color??{...Ei}})):[]}function Zz(e,t){if(e.type!==`TEXT_PATH`)return null;let n=e.vectorData,r=n?.vectorNetworkBlob,i=n?.normalizedSize;if(typeof r!=`number`||!i||i.x<=0||i.y<=0)return null;let a=t[r],o=e.textPathStart;try{return{network:tz(a,n.styleOverrideTable),normalizedSize:{x:i.x,y:i.y},tValue:o?.tValue??0,forward:o?.forward??!0,startSegment:az(a)}}catch{return null}}function Qz(e,t){let n=cz(e,t),r=qz(e),i=Jz(e,n);return{vectorNetwork:n,fillGeometry:sz(lz(e.fillGeometry,t),n),strokeGeometry:lz(e.strokeGeometry,t),arcData:xz(e.arcData),strokeCap:r,strokeJoin:i,dashPattern:e.dashPattern??[],borderTopWeight:e.borderTopWeight??0,borderRightWeight:e.borderRightWeight??0,borderBottomWeight:e.borderBottomWeight??0,borderLeftWeight:e.borderLeftWeight??0,independentStrokeWeights:e.borderStrokeWeightsIndependent??!1,strokeMiterLimit:e.miterLimit??4}}function $z(e){let t=pz(e.type);if(t===`FRAME`&&xB(e)||FI(e,J.nodeType)===`COMPONENT_SET`)return`COMPONENT_SET`;if(t===`FRAME`){let t=FI(e,J.nodeType);if(t&&TN.has(t))return t}return eB(e)?`GROUP`:t}function eB(e){return pz(e.type)===`FRAME`&&e.resizeToFit===!0&&(e.stackMode===void 0||e.stackMode===`NONE`)}function tB(e){return pz(e.type)===`GROUP`||eB(e)}let nB=new Set([`stackCounterSpacing`]);function rB(e){let t=(e,t)=>typeof e==`number`&&!Number.isFinite(e)&&!(Number.isNaN(e)&&nB.has(t)),n=e;return Object.keys(n).some(e=>t(n[e],e))?gn(e,t):e}function iB(e){return(e.ancestorPathBeforeDeletion??[]).map(Q)}function aB(e,t,n=`source`){let{nodeType:r,props:i}=oB(e,t,n);return Object.assign(i,{nodeType:r})}function oB(e,t,n=`source`,r){let i=rB(e),a=IN(i),o=$z(i),s=Qz(i,t),c=Zz(i,t),l={name:i.name??o,source:n===`source`?wB(i,t):CB(i),...Tz(i),opacity:i.opacity??1,visible:i.visible??!0,locked:i.locked??!1,internalOnly:i.internalOnly===!0||Yz(i.styleType)!==null,deletedFrom:iB(i),blendMode:i.blendMode??`PASS_THROUGH`,booleanOperation:mz(i),fills:_P(fz(i)),strokes:yP(i.strokePaints,i.strokeWeight,i.strokeAlign,s.strokeCap,s.strokeJoin,i.dashPattern??[]),strokeWeight:i.strokeWeight??1,strokeAlign:vP(i.strokeAlign),effects:CP(i.effects),layoutGrids:Xz(i.layoutGrids),guides:bM(i.guides),fillStyleId:NR(i.styleIdForFill),strokeStyleId:NR(i.styleIdForStrokeFill),textStyleId:NR(i.styleIdForText),effectStyleId:NR(i.styleIdForEffect),gridStyleId:NR(i.styleIdForGrid),sharedStyleType:Yz(i.styleType),...Ez(i),...Dz(i),...Pz(i,t),...Nz(i),horizontalConstraint:bz(i.horizontalConstraint),verticalConstraint:bz(i.verticalConstraint),...Kz(i),...LN(i,a),...zN(i,r),...s,minWidth:Bz(i.minSize,`x`),maxWidth:Vz(i.maxSize,`x`),minHeight:Bz(i.minSize,`y`),maxHeight:Vz(i.maxSize,`y`),targetAspectRatio:Hz(i),isMask:i.mask??!1,maskType:i.maskType===`OUTLINE`?`VECTOR`:i.maskType??`ALPHA`,maskIsOutline:i.maskIsOutline??!1,expanded:!0,autoRename:i.autoRename??!0,boundVariables:RI(i),variableAssignmentScales:TF(),variableBindingScales:wF(i),variableModes:uz(i),exportSettings:BI(i),status:xR(i),...QI(i),interactions:mR(i),slide:pR(i),timeline:vI(i),pluginData:KI(i),librarySource:qI(i),libraryLayerId:JI(i),pluginRelaunchData:YI(i),clipsContent:i.frameMaskDisabled===!1&&i.resizeToFit!==!0,componentId:OB(i),componentPropertyDefinitions:o===`INSTANCE`?[]:uB(i),componentPropertyReferences:dB(i),componentPropertyAssignments:pB(i),componentPropertyValues:hB(i),...bB(i)};SI(o,l,c);let u=LI(i);return u&&l.textPathBox&&(l.textPathBox={x:u.x+l.textPathBox.x,y:u.y+l.textPathBox.y,width:u.width,height:u.height}),{nodeType:o,props:l,grid:a}}let sB={VARIANT:`VARIANT`,TEXT:`TEXT`,BOOL:`BOOLEAN`,BOOLEAN:`BOOLEAN`,INSTANCE_SWAP:`INSTANCE_SWAP`,SLOT:`SLOT`};function cB(e){if(!e||typeof e!=`object`)return``;let t=e;return typeof t.boolValue==`boolean`?String(t.boolValue):typeof t.textValue==`string`?t.textValue:t.textValue&&typeof t.textValue==`object`?t.textValue.characters??``:t.guidValue?Q(t.guidValue):``}function lB(e){let t={allowPreferredValuesOnly:e.allowPreferredValuesOnly??!1,displayEmptyByDefault:e.displayByDefault??!1,stretchChildOnInsert:e.stretchChildOnInsert??!1};return e.minChildren!==void 0&&(t.minChildren=e.minChildren),e.maxChildren!==void 0&&(t.maxChildren=e.maxChildren),t}function uB(e){let t=e.componentPropDefs;if(!t?.length)return[];let n=[];for(let r of t){if(!r.id||!r.name)continue;let t=sB[r.type??``]??`VARIANT`,i=e.stateGroupPropertyValueOrders?.find(e=>e.property===r.name)?.values,a={id:Q(r.id),name:r.name,type:t,defaultValue:cB(r.initialValue),variantOptions:t===`VARIANT`?r.preferredValues?.stringValues??i:void 0,preferredValues:t===`INSTANCE_SWAP`||t===`SLOT`?r.preferredValues?.instanceSwapValues?.map(e=>e.key).filter(e=>e!==void 0):void 0};r.description&&(a.description=r.description),t===`SLOT`&&r.slotPropConfig&&(a.slotSettings=lB(r.slotPropConfig)),n.push(a)}return n}function dB(e){let t=e.componentPropRefs;if(!t?.length)return[];let n={0:`VISIBLE`,1:`TEXT`,2:`INSTANCE_SWAP`,4:`SLOT_CONTENT`,VISIBLE:`VISIBLE`,TEXT_DATA:`TEXT`,OVERRIDDEN_SYMBOL_ID:`INSTANCE_SWAP`,SLOT_CONTENT_ID:`SLOT_CONTENT`};return t.flatMap(e=>{let t=n[String(e.componentPropNodeField)];return e.defID&&t&&!e.isDeleted?[{propertyId:Q(e.defID),field:t}]:[]})}function fB(e){if(e.value&&(e.value.boolValue!==void 0||e.value.textValue!==void 0||e.value.guidValue!==void 0))return cB(e.value);let t=e.varValue?.value;return t?.symbolIdValue?.guid?Q(t.symbolIdValue.guid):t?.boolValue===void 0?t?.textValue===void 0?t?.textDataValue?.characters??``:t.textValue:String(t.boolValue)}function pB(e){let t=e.componentPropAssignments;return t?.length?Object.fromEntries(t.flatMap(e=>e.defID?[[Q(e.defID),fB(e)]]:[])):{}}function mB(e){let t=e.variantPropSpecs;return t?.length?t.filter(e=>!!e.propDefId).map(e=>({propDefId:Q(e.propDefId),value:e.value??``})):[]}function hB(e){let t=mB(e),n=new Map(uB(e).map(e=>[e.id,e.name]));if(t.length>0&&n.size>0){let e={};for(let r of t)e[n.get(r.propDefId)??r.propDefId]=r.value;return e}let r=e.name;return r?.includes(`=`)?_M(r):{}}function gB(e){if(!e||typeof e!=`object`)return null;let t=e;if(typeof t.sessionID!=`number`||typeof t.localID!=`number`)return null;let n={sessionID:t.sessionID,localID:t.localID};return iM(n)?null:Q(n)}function _B(e){return typeof e==`string`?e:null}function vB(e){return typeof e==`string`?e:``}function yB(e){return typeof e==`boolean`&&e}function bB(e){let t=e.symbolLinks??[];return{componentKey:_B(e.componentKey),sourceLibraryKey:_B(e.sourceLibraryKey),publishId:gB(e.publishID),overrideKey:gB(e.overrideKey),sharedSymbolVersion:_B(e.sharedSymbolVersion),publishedVersion:_B(e.publishedVersion),isPublishable:yB(e.isPublishable),isSymbolPublishable:yB(e.isSymbolPublishable),isExposedInstance:yB(e.propsAreBubbled),symbolDescription:vB(e.symbolDescription),symbolLinks:t.filter(e=>typeof e.uri==`string`).map(e=>({uri:e.uri,displayName:e.displayName,displayText:e.displayText})),variantPropSpecs:mB(e)}}function xB(e){return pz(e.type)===`COMPONENT_SET`||!!e.componentPropDefs?.some(e=>e.type===`VARIANT`)||FI(e,J.nodeType)===`COMPONENT_SET`}function SB(e){return{stackMode:e.stackMode,stackSpacing:e.stackSpacing,stackPadding:e.stackPadding,stackPaddingRight:e.stackPaddingRight,stackPaddingBottom:e.stackPaddingBottom,stackCounterAlign:e.stackCounterAlign,stackJustify:e.stackJustify,stackCounterAlignItems:e.stackCounterAlignItems,stackCounterAlignContent:e.stackCounterAlignContent,stackPrimaryAlignItems:e.stackPrimaryAlignItems,stackPrimarySizing:e.stackPrimarySizing,stackCounterSizing:e.stackCounterSizing,stackVerticalPadding:e.stackVerticalPadding,stackHorizontalPadding:e.stackHorizontalPadding,stackWrap:e.stackWrap,stackPositioning:e.stackPositioning,stackChildPrimaryGrow:e.stackChildPrimaryGrow,stackChildAlignSelf:e.stackChildAlignSelf,stackCounterSpacing:e.stackCounterSpacing,bordersTakeSpace:e.bordersTakeSpace,stackReverseZIndex:e.stackReverseZIndex}}function CB(e){let t=Zs();return t.fig.layout=SB(e),t}function wB(e,t){return{format:`fig`,id:e.guid?Q(e.guid):null,orderKey:e.parentIndex?.position??null,editedFields:[],fig:{...EB(e,t),...DB(e,t),hiddenSlotAssignments:[],layout:SB(e)}}}let TB=`styleIdForFill.styleIdForStrokeFill.styleIdForText.styleIdForEffect.styleIdForGrid.styleType.componentPropAssignments.backgroundPaints.layoutGrids.exportSettings.componentPropDefs.componentPropRefs.variantPropSpecs.stateGroupPropertyValueOrders.isStateGroup.version.sourceLibraryKey.userFacingVersion.description.key.sortPosition.detachedSymbolId.documentColorProfile.variableConsumptionMap.variableModeBySetMap.parameterConsumptionMap.editInfo.backgroundColor.blendMode.pageType.isPageDivider.guides.handoffStatusMap.annotationCategories.miterLimit.mask.maskType.maskIsOutline.strokeWeight.strokeJoin.borderStrokeWeightsIndependent.borderTopWeight.borderRightWeight.borderBottomWeight.borderLeftWeight.minSize.maxSize.gridRows.gridColumns.gridRowGap.gridColumnGap.gridRowAnchor.gridColumnAnchor.gridRowSpan.gridColumnSpan.gridColumnsSizing.gridRowsSizing.gridChildVerticalAlign.gridChildHorizontalAlign.gridAutoTracks.gridReflowEnabled.textAutoResize.textAlignHorizontal.textAlignVertical.textData.lineHeight.fontName.fontSize.letterSpacing.textTracking.fontVersion.emojiImageSet.textUserLayoutVersion.textExplicitLayoutVersion.fontVariations.detachOpticalSizeFromFontSize.fontVariantCommonLigatures.fontVariantContextualLigatures.toggledOnOTFeatures.toggledOffOTFeatures.leadingTrim.textDecorationFillPaints.textUnderlineOffset.textDecorationThickness.textDecorationStyle.semanticWeight.semanticItalic.maxLines.textPathStart.derivedTextData.fillPaints.strokePaints.effects.sectionStatusInfo.prototypeStartNodeID.prototypeInteractions.prototypeStartingPoint.prototypeDevice.prototypeBackgroundColor.overlayPositionType.overlayRelativePosition.overlayBackgroundInteraction.overlayBackgroundAppearance.scrollDirection.scrollBehavior.transitionInfo.codeSyntax.lockMode.slideThemeMap.objectAnimations.animationPresets.slideSpeakerNotes.codeObjectType.customToolArtifactRef.isSoftDeleted.brushType.scatterStrokeSettings.vectorOperationVersion.vectorData.fillGeometry.strokeGeometry`.split(`.`);function EB(e,t){let n={};for(let r of TB){let i=e[r];i!==void 0&&(n[r]=DI(i,t))}return{rawSize:e.size?{...e.size}:null,rawTransform:e.transform?{...e.transform}:null,rawNodeFields:n}}function DB(e,t){let n=e.symbolData;return{symbolOverrides:DI(n?.symbolOverrides??[],t),componentPropAssignments:DI(e.componentPropAssignments??[],t),derivedSymbolData:DI(e.derivedSymbolData??[],t),derivedSymbolDataLayoutVersion:typeof e.derivedSymbolDataLayoutVersion==`number`?e.derivedSymbolDataLayoutVersion:null,uniformScaleFactor:typeof n?.uniformScaleFactor==`number`?n.uniformScaleFactor:null}}function OB(e){let t=e.symbolData;return t?.symbolID?Q(t.symbolID):null}function kB(e){let t=Array.from({length:e.text.length}).fill(0),n=new Map,r=1;for(let i of e.styleRuns){let e=JSON.stringify(i.style),a=n.get(e);a||(a={id:r++,style:i.style},n.set(e,a));for(let e=i.start;e<i.start+i.length&&e<t.length;e++)t[e]=a.id}return{charIds:t,styleMap:n}}function AB(e){return[...kB(e).styleMap.values()]}function jB(e,t){let n=t?.get(e);return n?Q(n):/^\d+:\d+$/.test(e)?Q(aM(e)):e}function MB(e,t){return Object.fromEntries(Object.entries(e).flatMap(([e,n])=>n&&!gF(e)&&!e.startsWith(`fills/`)?[[e,jB(n,t)]]:[]))}function NB(e,t,n,r){let i=t=>e.nodeIdToGuid?.get(t)??aM(t),a=r.hyperlink;a&&(n.hyperlink=a.type===`URL`?{url:a.value}:{guid:i(a.value)}),r.textStyleId!==void 0&&(n.styleIdForText=r.textStyleId?XF(e,r.textStyleId,`TEXT`):{guid:{...rM}}),r.fillStyleId!==void 0&&(n.styleIdForFill=r.fillStyleId?XF(e,r.fillStyleId,`FILL`):{guid:{...rM}});let o=vF(t,r.boundVariables??{},e.graph,e.varIdToGuid);o.length>0&&(n.parameterConsumptionMap={entries:o}),n.fillPaints&&=n.fillPaints.map((t,n)=>QF(e,t,r.boundVariables?.[`fills/${n}/color`]))}function PB(e,t,n){let r=n.styleOverrideTable;if(!r)return;let i=new Map(AB(t).map(({id:e,style:t})=>[e,t])),a={};for(let n of r){let r=i.get(n.styleID);if(!r)continue;NB(e,t,n,r);let o=MB(r.boundVariables??{},e.varIdToGuid);yn(o)||(a[String(n.styleID)]=o)}t.pluginData=du(t.pluginData,J.textRunBindings,yn(a)?void 0:a)}function FB(e,t,n){e.serializeTextProps(t,n,e.graph,e.fontDigestMap,e.blobs),n.textData&&PB(e,t,n.textData)}function IB(e){return{guids:[{sessionID:4e7,localID:e}]}}function LB(e){let t=e.guidPath?.guids;if(!(t?.length!==1||t[0].sessionID!==4e7))return t[0].localID}function RB(e){let t=new Map;for(let n of e?.overrides??[]){let e=LB(n);e!==void 0&&t.set(e,n)}return t}function zB(e){return RB(e.nodeGenerationData)}function BB(e){return RB(e.derivedImmutableFrameData)}function VB(e,t,n){let{guidPath:r,...i}=YN(t??{}),a={...i,type:e};return n?.size&&(a.size=YN(n.size)),n?.transform&&(a.transform=YN(n.transform)),n?.vectorData&&(a.vectorData=YN(n.vectorData)),n?.derivedTextData&&(a.derivedTextData=YN(n.derivedTextData)),a}function HB(e){return{size:{x:e.width,y:e.height},transform:{m00:1,m01:0,m02:e.x,m10:0,m11:1,m12:e.y}}}function UB(e,t,n){let r={};FB(e,n,r);let{derivedTextData:i,...a}=r,o={...a,guidPath:IB(t),visible:n.visible,fillPaints:$F(e,n)},s={guidPath:IB(t),...HB(n)};return i&&(s.derivedTextData=i),{entry:o,derived:s}}function WB(e,t){return e.text===``||(t.derivedTextData?.glyphs?.length??0)>0}let GB={line:0,label:1,labelBackground:2},KB=[`guid`,`parentIndex`,`phase`,`type`,`name`,`visible`,`opacity`,`blendMode`,`locked`,`size`,`transform`,`autoRename`,`frameMaskDisabled`,`exportSettings`,`pluginData`,`pluginRelaunchData`];function qB(e,t){return Array.isArray(e)?e.map(({position:e,axis:n})=>({position:{x:(e?.x??0)-t.x,y:(e?.y??0)-t.y},direction:n?.x?`HORIZONTAL`:`VERTICAL`})):[]}function JB(e,t){let n=qB(e,t),r=n.at(0),i=n.at(1);return r&&i?[r.position,i.position]:null}function YB(e,t){return e.map(({position:e,direction:n})=>({position:{x:e.x+t.x,y:e.y+t.y},axis:n===`HORIZONTAL`?{x:1,y:0}:{x:0,y:1}}))}let XB=new Set([`MIDDLE_TO_START`,`MIDDLE_TO_END`]),ZB=new Set([`NONE`,`ABOVE`,`BELOW`]);function QB(e){if(!e||typeof e!=`object`)return null;let{section:t,offset:n,offAxisOffset:r}=e;return!t||!XB.has(t)||typeof n!=`number`?null:{section:t,offset:n,offAxis:r&&ZB.has(r)?r:`NONE`}}let $B=new Set([`NONE`,`AUTO`,`AUTO_HORIZONTAL`,`TOP`,`RIGHT`,`BOTTOM`,`LEFT`,`CENTER`,`EDGE`,`ABSOLUTE`]),eV=new Set([`NONE`,`ROUND`,`SQUARE`,`ARROW_LINES`,`ARROW_EQUILATERAL`,`TRIANGLE_FILLED`,`DIAMOND_FILLED`,`CIRCLE_FILLED`]),tV=new Set([`ELBOWED`,`STRAIGHT`,`CURVED`]);function nV(e){return e&&$B.has(e)?e:`NONE`}function rV(e,t){return typeof e==`string`&&eV.has(e)?e:t}function iV(e){let t=e??{},n=t.endpointNodeID;return{sourceId:n&&!iM(n)?Q(n):null,magnet:nV(t.magnet),position:{x:t.position?.x??0,y:t.position?.y??0}}}function aV(e,t,n){let r=e.sourceId===null?null:n(e.sourceId)??null;return r||e.sourceId===null?{nodeId:r,magnet:e.magnet,position:e.position}:{nodeId:null,magnet:`NONE`,position:t??e.position}}function oV(e,t,n,r){let i=yl(e,t);return{connectorStart:aV(iV(n.connectorStart),i?.start,r),connectorEnd:aV(iV(n.connectorEnd),i?.end,r)}}function sV(e,t,n,r){let{nodeType:i,name:a,...o}=aB(VB(e,t,n),r,`occurrence`);return o}function cV(e,t){let n=t.connectorLineStyle;return{fills:[],strokes:[],connectorLineType:typeof n==`string`&&tV.has(n)?n:`ELBOWED`,connectorStartCap:rV(t.connectorStartCap,`ROUND`),connectorEndCap:rV(t.connectorEndCap,`ARROW_LINES`),connectorControlPoints:qB(t.connectorControlPoints,e),connectorCurveHandles:JB(t.connectorBezierControlPoints,e),connectorLabelPosition:QB(t.connectorTextMidpoint)}}function lV(e,t,n,r){let i=zB(n),a=BB(n),{line:o,label:s,labelBackground:c}=GB,l=i.get(s)?.textData?.characters??``,u=sV(`RECTANGLE`,i.get(c),a.get(c),r),d=sV(`TEXT`,i.get(s),a.get(s),r);vl(e,t,{line:sV(`VECTOR`,i.get(o),a.get(o),r),labelBackground:{...u,visible:l!==``},label:{...d,x:(d.x??0)+(u.x??0),y:(d.y??0)+(u.y??0),visible:l!==``}})}function uV(e,t,n){let r=t?.nodeId?e.nodeIdToGuid?.get(t.nodeId):void 0;return t&&(r||!t.nodeId)?{endpointNodeID:r??{...rM},position:{...t.position},magnet:t.magnet}:{endpointNodeID:{...rM},position:{...n??{x:0,y:0}},magnet:`NONE`}}function dV(e,t,n){let r=_n(n,KB),i=hl(e.graph,t);if(!i)return r;let a=yl(e.graph,t);if(r.connectorStart=uV(e,t.connectorStart,a?.start),r.connectorEnd=uV(e,t.connectorEnd,a?.end),r.connectorLineStyle=t.connectorLineType,r.connectorStartCap=t.connectorStartCap,r.connectorEndCap=t.connectorEndCap,t.connectorControlPoints.length>0&&(r.connectorControlPoints=YB(t.connectorControlPoints,t)),t.connectorCurveHandles&&(r.connectorBezierControlPoints=YB(t.connectorCurveHandles.map(e=>({position:e,direction:`HORIZONTAL`})),t)),t.connectorLabelPosition){let{section:e,offset:n,offAxis:i}=t.connectorLabelPosition;r.connectorTextMidpoint={section:e,offset:n,offAxisOffset:i}}r.connectorType=`MANUAL`,r.connectorVersion=1;let{line:o,label:s,labelBackground:c}=i,l={guidPath:IB(GB.line),strokePaints:eI(e,o),strokeWeight:o.strokes[0]?.weight??o.strokeWeight,strokeCap:`ROUND`,cornerRadius:o.cornerRadius,dashPattern:[...o.dashPattern]},{entry:u,derived:d}=UB(e,GB.label,s);r.nodeGenerationData={overrides:[l,u,{guidPath:IB(GB.labelBackground),visible:c.visible,fillPaints:$F(e,c),cornerRadius:c.cornerRadius}],useFineGrainedSyncing:!1,diffOnlyRemovals:[]};let f={};return e.serializeGeometry(o,f,e.blobs,t=>XF(e,t,`FILL`)),d.transform={m00:1,m01:0,m02:s.x-c.x,m10:0,m11:1,m12:s.y-c.y},f.vectorData&&WB(s,d)&&(r.derivedImmutableFrameData={overrides:[{guidPath:IB(GB.line),...HB(o),vectorData:f.vectorData},d,{guidPath:IB(GB.labelBackground),...HB(c)}],version:1}),r}let fV={fields:cV,build:lV,link:oV,write:dV},pV={background:0,label:1},mV=[`guid`,`parentIndex`,`phase`,`type`,`name`,`visible`,`opacity`,`blendMode`,`locked`,`size`,`transform`,`autoRename`,`frameMaskDisabled`,`exportSettings`,`pluginData`,`pluginRelaunchData`],hV=[`textAutoResize`,`textTruncation`,`maxLines`],gV=[`fillPaints`,`strokePaints`,`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`dashPattern`,`effects`,`styleIdForFill`,`styleIdForStrokeFill`,`styleIdForEffect`];function _V(e,t){if(!e)return{};let{guidPath:n,...r}=YN(e);return _n(aB({...r,type:`RECTANGLE`},t,`occurrence`),[`fills`,`strokes`,`strokeWeight`,`strokeAlign`,`strokeCap`,`strokeJoin`,`dashPattern`,`cornerRadius`,`effects`,`fillStyleId`,`strokeStyleId`,`effectStyleId`])}function vV(e,t,n){if(!e)return{};let{nodeType:r,name:i,...a}=aB(VB(`TEXT`,e,t),n,`occurrence`);return{...a,...Vd}}function yV(e,t,n){return{..._V(zB(t).get(pV.background),n),shapeUserHeight:e.shapeUserHeight>0?e.shapeUserHeight:e.height,...Hd(e.shapeWithTextType,e.width,e.height)}}function bV(e,t,n,r){let{label:i}=pV,a=zB(n),o=BB(n).get(i);Kd(e,t,vV(a.get(i),o,r))}function xV(e,t,n){let r=Wd(e.graph,t);if(!r)return n;let i=_n(n,mV);i.shapeWithTextType=t.shapeWithTextType,t.shapeUserHeight>0&&(i.shapeUserHeight=t.shapeUserHeight),t.shapeTruncates&&(i.shapeTruncates=!0);let a=pV,o={guidPath:IB(a.background),..._n(n,gV),cornerRadius:t.cornerRadius},s=UB(e,a.label,r);return i.nodeGenerationData={overrides:[o,hn(s.entry,hV)],useFineGrainedSyncing:!1,diffOnlyRemovals:[]},WB(r,s.derived)&&(i.derivedImmutableFrameData={overrides:[{guidPath:IB(a.background),...HB({...t,x:0,y:0})},s.derived],version:1}),i}let SV={fields:yV,build:bV,write:xV},CV={background:0,body:1,author:2},wV=[`guid`,`parentIndex`,`phase`,`type`,`name`,`visible`,`opacity`,`blendMode`,`locked`,`size`,`transform`,`effects`,`autoRename`,`frameMaskDisabled`,`exportSettings`,`pluginData`,`pluginRelaunchData`];function TV(e,t,n){let{nodeType:r,name:i,...a}=aB(VB(`TEXT`,e,t),n,`occurrence`);return{...a,...tf}}function EV(e){return e?rf({fontSize:TV(e,void 0,[]).fontSize??0}):1}function DV(e,t){let n=zB(t);return{fills:_P(n.get(CV.background)?.fillPaints),...ef(EV(n.get(CV.author)))}}function OV(e,t,n,r){let i=zB(n),a=BB(n),{body:o,author:s}=CV,c=TV(i.get(o),a.get(o),r),l=TV(i.get(s),a.get(s),r);sf(e,t,{scale:EV(i.get(s))},{body:c,author:l})}function kV(e,t,n){let r=af(e.graph,t);if(!r)return n;let i=_n(n,wV),a=$F(e,t),o=[{guidPath:IB(CV.background),fillPaints:a,cornerRadius:0}],s=[{guidPath:IB(CV.background),...HB({...t,x:0,y:0})}],c=!0;for(let[t,n]of[[CV.body,r.body],[CV.author,r.author]]){let r=UB(e,t,n);o.push(r.entry),s.push(r.derived),c&&=WB(n,r.derived)}return i.nodeGenerationData={overrides:o,useFineGrainedSyncing:!1,diffOnlyRemovals:[]},c&&(i.derivedImmutableFrameData={overrides:s,version:1}),i}let AV={SHAPE_WITH_TEXT:SV,STICKY:{fields:DV,build:OV,write:kV},CONNECTOR:fV};function jV(e){return AV[e]}function MV(e,t,n,r){let i=jV(t.type);i&&(e.updateNode(t.id,i.fields(t,n,r)),t.childIds.length===0&&i.build(e,t,n,r))}function NV(e,t,n,r){for(let[i,a]of t){let o=jV(a.type),s=o&&n.get(i),c=s&&e.getNode(s.id),l=s&&t.get(s.scope);!o||!c||!l||!cs(a.id)||sA(e,l,c,a,Object.keys(o.fields(a,i.properties,r)))}}function PV(){let e=new Map,t=new Set;return{add(n,r){jV(n.type)?.link&&(cs(n.id)?t.add(n):e.set(n,r))},link(n,r){for(let[t,i]of e){let e=jV(t.type)?.link?.(n,t,i,r);e&&n.updateNode(t.id,e)}for(let e of t){let t=Kx(n,e);if(!t)continue;let r=e.componentScale/t.componentScale;for(let i of[`connectorStart`,`connectorEnd`])zx(n,e,i)||n.updateNode(e.id,{[i]:structuredClone(nx(i,t[i],r))})}}}}function FV(e,t){let n=Jx(e,t),r=[t,...n].find(e=>e.type===`INSTANCE`),i=r?.componentId?e.getNode(r.componentId):void 0;return i&&!n.includes(i)?[...n,i]:n}function IV(e,t){e.preserveSourceMetadataDuring(()=>{for(let n of t.nodes.values()){let t=Vx(e,n),r={};for(let i of FV(e,n).toReversed())for(let e of bx)!i.source.editedFields.includes(e)||t.has(e)||Object.assign(r,{[e]:structuredClone(i[e])});Object.keys(r).length&&e.updateNode(n.id,r)}})}function LV(e,t){if(t.type!==`COMPONENT`||!t.parentId)return;let n=e.getNode(t.parentId);return n?.type===`COMPONENT_SET`?n:void 0}function RV(e,t){let n=e.closest(t.id,n=>n===t?!!LV(e,n):n.type===`INSTANCE`||!!LV(e,n));return n?.type===`INSTANCE`?zV(e,n):n}function zV(e,t){if(t.type!==`INSTANCE`)return;let n=Xx(e,t);return n&&LV(e,n)?n:void 0}function BV(e,t){let n=[...t].map(([t,n])=>({id:aM(t),parentPropDefId:aM(n),keptBy:e.id}));e.source={...e.source,fig:{...e.source.fig,rawNodeFields:{...e.source.fig.rawNodeFields,componentPropDefs:n}}}}function VV(e,t,n){for(let[r,i]of n){let n=js(r);if(!zx(e,t,n))continue;Bx(e,t,n);let a=t.componentPropertyAssignments[i];Lx(e,t,js(i),a)}}function HV(e,t,n){let r=new Map,i=new Map,a=t=>{let r=i.get(t.id);if(!r){let a=LV(e,t),o=new Set(a?.componentPropertyDefinitions.map(e=>e.id));r=new Map([...n(t)].filter(([,e])=>o.has(e))),i.set(t.id,r)}return r};for(let n of t){let t=LV(e,n)?a(n):void 0;if(t?.size&&(n.componentPropertyDefinitions=n.componentPropertyDefinitions.filter(e=>!t.has(e.id)),BV(n,t)),n.componentPropertyReferences.length>0){let t=RV(e,n),i=t?a(t):void 0,o=Mi(n.componentPropertyReferences.map(({propertyId:e})=>i?.get(e)));o.length>0&&(r.set(n,new Set(o)),n.componentPropertyReferences=n.componentPropertyReferences.map(e=>{let t=i?.get(e.propertyId);return t?{...e,propertyId:t}:e}))}let i=zV(e,n),o=i?a(i):void 0;o?.size&&(n.componentPropertyAssignments=Object.fromEntries(Object.entries(n.componentPropertyAssignments).map(([e,t])=>[o.get(e)??e,t])),VV(e,n,o))}return r}function UV(e,t,n){let r=HV(e,t,n);Kw(e,[...r.keys()],(e,t)=>r.get(e)?.has(t)??!1)}function WV(e){return e.symbolData}function GV(e){return WV(e)?.symbolOverrides??[]}function KV(e){return e.derivedSymbolData??[]}function qV(e){return WV(e)?.uniformScaleFactor??1}function JV(e,t,n){t(e,n);for(let n of GV(e))JV(n,t,n)}function YV(e){let t=e?.slotContentIdValue?.guid;if(t)return iM(t)?void 0:t}let XV={guid:{...rM}};function ZV(){return mn(_N,e=>({scene:[`fontFeatures`],kind:`node`,absent:e}))}let QV={name:{scene:[`name`],kind:`scalar`},opacity:{scene:[`opacity`],kind:`scalar`},fontSize:{scene:[`fontSize`],kind:`scalar`},visible:{scene:[`visible`],kind:`visible`},variableModeBySetMap:{scene:[`variableModes`],kind:`variable-modes`},textData:{scene:[`text`,`styleRuns`,`textParagraphs`],kind:`text`},styleIdForText:{scene:[`textStyleId`],kind:`text-style`},fillPaints:{scene:[`fills`],kind:`paint`},strokePaints:{scene:[`strokes`],kind:`paint`},size:{scene:[`width`,`height`],kind:`size`},targetAspectRatio:{scene:[`targetAspectRatio`],kind:`node`,absent:{}},stackSpacing:{scene:[`itemSpacing`],kind:`layout-distance`},stackCounterSpacing:{scene:[`counterAxisSpacing`],kind:`layout-distance`},stackHorizontalPadding:{scene:[`paddingLeft`],kind:`layout-distance`},stackVerticalPadding:{scene:[`paddingTop`],kind:`layout-distance`},stackPaddingRight:{scene:[`paddingRight`],kind:`layout-distance`},stackPaddingBottom:{scene:[`paddingBottom`],kind:`layout-distance`},gridColumnGap:{scene:[`gridColumnGap`],kind:`layout-distance`},gridRowGap:{scene:[`gridRowGap`],kind:`layout-distance`},gridColumnsSizing:{scene:[`gridTemplateColumns`],kind:`node`},gridRowsSizing:{scene:[`gridTemplateRows`],kind:`node`},textAutoResize:{scene:[`textAutoResize`],kind:`layout-mode`},stackChildPrimaryGrow:{scene:[`layoutGrow`],kind:`layout-mode`},stackPrimarySizing:{scene:[`primaryAxisSizing`],kind:`layout-mode`},stackCounterSizing:{scene:[`counterAxisSizing`],kind:`layout-mode`},stackChildAlignSelf:{scene:[`layoutAlignSelf`],kind:`layout-mode`},cornerRadius:{scene:[`cornerRadius`],kind:`node`,absent:0},rectangleTopLeftCornerRadius:{scene:[`topLeftRadius`],kind:`node`,absent:0},rectangleTopRightCornerRadius:{scene:[`topRightRadius`],kind:`node`,absent:0},rectangleBottomRightCornerRadius:{scene:[`bottomRightRadius`],kind:`node`,absent:0},rectangleBottomLeftCornerRadius:{scene:[`bottomLeftRadius`],kind:`node`,absent:0},rectangleCornerRadiiIndependent:{scene:[`independentCorners`],kind:`node`,absent:!1},cornerSmoothing:{scene:[`cornerSmoothing`],kind:`node`,absent:0},arcData:{scene:[`arcData`],kind:`node`,absent:{startingAngle:0,endingAngle:2*Math.PI,innerRadius:0}},count:{scene:[`pointCount`],kind:`node`},starInnerScale:{scene:[`starInnerRadius`],kind:`node`},strokeWeight:{scene:[`strokeWeight`],kind:`node`},strokeAlign:{scene:[`strokeAlign`],kind:`node`,absent:`CENTER`},borderTopWeight:{scene:[`borderTopWeight`],kind:`node`},borderRightWeight:{scene:[`borderRightWeight`],kind:`node`},borderBottomWeight:{scene:[`borderBottomWeight`],kind:`node`},borderLeftWeight:{scene:[`borderLeftWeight`],kind:`node`},borderStrokeWeightsIndependent:{scene:[`independentStrokeWeights`],kind:`node`,absent:!1},strokeCap:{scene:[`strokeCap`],kind:`node`,absent:`NONE`},strokeJoin:{scene:[`strokeJoin`],kind:`node`,absent:`MITER`},miterLimit:{scene:[`strokeMiterLimit`],kind:`node`},dashPattern:{scene:[`dashPattern`],kind:`node`,absent:[]},blendMode:{scene:[`blendMode`],kind:`node`,absent:`PASS_THROUGH`},effects:{scene:[`effects`],kind:`node`,absent:[]},locked:{scene:[`locked`],kind:`node`,absent:!1},layoutGrids:{scene:[`layoutGrids`],kind:`node`,absent:[]},minSize:{scene:[`minWidth`,`minHeight`],kind:`node`,absent:{}},maxSize:{scene:[`maxWidth`,`maxHeight`],kind:`node`,absent:{}},stackWrap:{scene:[`layoutWrap`],kind:`scalar`},stackReverseZIndex:{scene:[`itemReverseZIndex`],kind:`scalar`},frameMaskDisabled:{scene:[`clipsContent`],kind:`node`,absent:!0},styleIdForGrid:{scene:[`gridStyleId`],kind:`node`,absent:XV},styleIdForFill:{scene:[`fillStyleId`],kind:`node`,absent:XV},styleIdForStrokeFill:{scene:[`strokeStyleId`],kind:`node`,absent:XV},styleIdForEffect:{scene:[`effectStyleId`],kind:`node`,absent:XV},stackPrimaryAlignItems:{scene:[`primaryAxisAlign`],kind:`node`},stackCounterAlignItems:{scene:[`counterAxisAlign`],kind:`node`},stackPositioning:{scene:[`layoutPositioning`],kind:`node`},bordersTakeSpace:{scene:[`strokesIncludedInLayout`],kind:`scalar`},fontName:{scene:[`fontFamily`,`fontWeight`,`italic`,`fontStyle`],kind:`node`},fontVariations:{scene:[`fontVariations`],kind:`node`,absent:[]},detachOpticalSizeFromFontSize:{scene:[`opticalSizeFromFontSize`],kind:`node`,absent:!1},lineHeight:{scene:[`lineHeight`],kind:`node`,absent:{value:100,units:`PERCENT`}},letterSpacing:{scene:[`letterSpacing`],kind:`node`},paragraphSpacing:{scene:[`paragraphSpacing`],kind:`node`,absent:0},textCase:{scene:[`textCase`],kind:`node`,absent:`ORIGINAL`},textDecoration:{scene:[`textDecoration`],kind:`node`,absent:`NONE`},...ZV(),paragraphIndent:{scene:[`paragraphIndent`],kind:`node`,absent:0},listSpacing:{scene:[`listSpacing`],kind:`node`,absent:0},hangingList:{scene:[`hangingList`],kind:`node`,absent:!1},leadingTrim:{scene:[`leadingTrim`],kind:`node`,absent:`NONE`},textDecorationStyle:{scene:[`textDecorationStyle`],kind:`node`,absent:`SOLID`},textDecorationThickness:{scene:[`textDecorationThickness`],kind:`node`,absent:IR},textUnderlineOffset:{scene:[`textUnderlineOffset`],kind:`node`,absent:IR},textDecorationFillPaints:{scene:[`textDecorationFills`],kind:`node`,absent:[]},textDecorationSkipInk:{scene:[`textDecorationSkipInk`],kind:`node`,absent:!0},textAlignHorizontal:{scene:[`textAlignHorizontal`],kind:`node`},textAlignVertical:{scene:[`textAlignVertical`],kind:`node`},textTruncation:{scene:[`textTruncation`],kind:`node`,absent:`DISABLED`},maxLines:{scene:[`maxLines`],kind:`node`}},$V=Object.entries(QV);new Map(Object.entries(Ni($V.flatMap(([e,t])=>t.scene.map(n=>({scene:n,raw:e,field:t}))),e=>e.scene)).map(([e,t])=>[e,t.map(({raw:e,field:t})=>({raw:e,field:t}))]));function eH(e){return $V.flatMap(([t,n])=>n.kind===e?[t]:[])}let tH=Object.fromEntries(eH(`layout-distance`).map(e=>[QV[e].scene[0],e])),nH=[`componentKey`,`sourceLibraryKey`,`publishID`,`publishedVersion`,`sharedSymbolVersion`,`isSymbolPublishable`,`variantPropSpecs`,`componentPropDefs`,`overrideKey`],rH=[`stackChildAlignSelf`,`stackChildPrimaryGrow`,`stackPositioning`,`horizontalConstraint`,`verticalConstraint`,`gridColumnAnchor`,`gridRowAnchor`,`gridColumnSpan`,`gridRowSpan`,`gridChildHorizontalAlign`,`gridChildVerticalAlign`],iH=[...nH,...rH],{token:aH,modeConditions:oH,modeAttribute:sH,libraryModes:cH}=J;function lH(e){return uu(e,[aH,oH,sH,cH])}function uH(e){return yn(e)?void 0:e}function dH(e,t){return t!==void 0&&Yr(e,t)}function fH(e,t){let n=FI(e,aH)??{},r=Object.entries(n.expressions??{}).filter(([e,n])=>{if(!Object.hasOwn(t,e))return!1;let r=t[e];return typeof r!=`number`||dH(r,n.resolved)});return{unit:n.unit,expressions:uH(Object.fromEntries(r))}}function pH(e){return FI(e,oH)??{}}function mH(e){return FI(e,sH)}function hH(e){return FI(e,cH)??{}}let gH=e=>jo.includes(e),_H=e=>Mo.includes(e);function vH(e){let t=(e.codeSyntax?.entries??[]).flatMap(({platform:e,value:t})=>_H(e)&&t?[[e,t]]:[]);return t.length>0?Object.fromEntries(t):void 0}function yH(e){let t=e.variableScopes?.filter(gH),n=lH(KI(e)),r={description:e.description??e.symbolDescription??``,hiddenFromPublishing:e.isPublishable===!1,scopes:t?.length?t:void 0,codeSyntax:vH(e),pluginData:n.length>0?n:void 0};return typeof e.key==`string`&&(r.key=e.key),typeof e.version==`string`&&(r.version=e.version),r}function bH(e){let t=typeof e.key==`string`?e.key:void 0;return e.isPublishable===!1&&!Po({key:t})?{hiddenFromPublishing:!0}:{}}function xH(e){return e.layoutScale??1}function SH(e){return TF(e.mainComponentId===null?1:xH(e))}function CH(e,t,n,r){let i=t.boundVariables[n];if(!i||e.variables.has(i)||!dF(r,i))return;let a=t.source.fig.rawNodeFields;t.source.fig.rawNodeFields={...a,...oF(a,{parameterConsumptionMap:{entries:[r]}})}}function wH(e,t,n){for(let r of rF(n)){if(r.variableData&&![`ALIAS`,`EXPRESSION`].includes(r.variableData.dataType??``))continue;let n=r.variableField&&XP[r.variableField];n&&(Lx(e,t,ys(n),t.boundVariables[n]??null),Lx(e,t,`boundVariables`),CH(e,t,n,r))}}function TH(e,t){EH(e,t,qV(t))}function EH(e,t,n=1){for(let r of rF(t)){let t=r.variableField&&XP[r.variableField];if(!t)continue;e.variableBindingScales??={};let i=ZN(r.variableData),a=i?.reference?i.multiplier:1,o=t===`opacity`?.01:1,s=r.variableData?.value?.expressionValue&&t!==`opacity`&&t!==`rotation`;e.variableBindingScales[t]=a*o/(s?n:1)}}function DH(e){let t=new Map;for(let n of e){if(!n.guid||typeof n.key!=`string`)continue;let e=t.get(n.key)??new Map,r=typeof n.version==`string`?n.version:``,i=e.get(r)??[],a=Q(n.guid);i.includes(a)||i.push(a),e.set(r,i),t.set(n.key,e)}return t}function OH(e){let t=DH(e),n=e=>{if(e?.guid)return[Q(e.guid)];let n=e?.assetRef;if(!n)return[];let r=t.get(n.key);return n.version?r?.get(n.version)??[]:r?.has(``)?r.get(``)??[]:r?.size===1?r.values().next().value??[]:[]};return Object.assign(e=>n(e)[0],{candidates:n})}function kH(e){return[...DH(e).values()].flatMap(e=>[...e.values()].flatMap(e=>e.slice(1)))}function AH(e,t,n,r){let i=e.variableDataValues?.entries??[];if(!i.length)throw Error(`Missing mode values`);let a={};for(let o of i){let i=Q(o.modeID);if(!t.includes(i))continue;let s;try{s=gL(o.variableData,n);let t=e.variableResolvedType;if(jH(s)&&(t===`TIMING`||t===`EASING`))throw new hL(`A formula cannot give ${e.variableResolvedType}`)}catch(t){if(!(t instanceof hL)||!r)throw t;let a=structuredClone(o.variableData),c=[],l=[];mL(a,e=>{c.push(n(e)??null)},e=>(l.push(Q(e)),e)),s={expression:`UNSUPPORTED`,function:a.value?.expressionValue?.expressionFunction??``,value:{...a},references:c,modes:l},r({sourceId:e.guid?Q(e.guid):``,modeId:i,reason:`unsupported-variable-expression`})}if(jH(s)&&s.type!==e.variableResolvedType)throw Error(`Expression result type does not match ${e.variableResolvedType}`);a[i]=s}if(Object.keys(a).length===0)throw Error(`Missing mode values`);return a}function jH(e){return typeof e==`object`&&`expression`in e&&e.expression===`FORMULA`}function MH(e){return zi(e.variableSetModes??[],[e=>!e.sortPosition,e=>e.sortPosition??``])}function NH(e){let t=new Map;for(let n of e){if(n.type!==`VARIABLE_SET`||!n.guid)continue;let e=MH(n).at(0);e&&t.set(Q(n.guid),Q(e.id))}return t}function PH(e){return e.type===`VARIABLE`||e.type===`VARIABLE_SET`}function FH(e,t=e=>e){let n=e.filter(PH),r=OH(n),i=IH(n,t),a=new Map;for(let e of n)e.type===`VARIABLE`&&e.guid&&a.set(Q(e.guid),e);let o=new Map,s=e=>{if(!o.has(e)){let n=a.get(e);o.set(e,n?RH(t(n),r,i):void 0)}return o.get(e)},c=new Map,l;return{get defaultModes(){return l??=NH(n.filter(e=>e.type===`VARIABLE_SET`).map(t)),l},variableIdOf:r,collectionsReachedFrom(e){let t=c.get(e);return t||(t=zH(e,s),c.set(e,t)),t}}}function IH(e,t=e=>e){let n=new Map(e.flatMap(e=>e.type===`VARIABLE_SET`&&e.guid?[[Q(e.guid),e]]:[])),r=new Map;return e=>{let i=n.get(e);if(!i)return;let a=r.get(e);return a||(a=new Set(MH(t(i)).map(e=>Q(e.id))),r.set(e,a)),a}}function LH(e,t,n){if(e.variableSetID){let r=t.candidates(e.variableSetID);if(r.length<2)return r[0];let i=e.variableDataValues?.entries?.[0]?.modeID,a=i?Q(i):void 0;return r.find(e=>a!==void 0&&n(e)?.has(a))??r[0]}let r=e.parentIndex?.guid;return r?Q(r):void 0}function RH(e,t,n){let r=LH(e,t,n),i=[];for(let n of e.variableDataValues?.entries??[])nP(n.variableData,e=>{let n=t(e);n&&i.push(n)});return{collection:r||void 0,aliases:i}}function zH(e,t){let n=new Set,r=new Set,i=[e];for(let e=i.pop();e!==void 0;e=i.pop()){if(r.has(e))continue;r.add(e);let a=t(e);a?.collection&&n.add(a.collection),Kf(i,a?.aliases??[])}return n}function BH(e,t,{onUnsupported:n,onUnsupportedExpression:r,onUnsupportedType:i}={}){let a=(e,t)=>{if(!n)throw Error(`Unsupported document resource ${e.type}: ${t}`);n(structuredClone(e))};for(let n of t){if(n.type!==`VARIABLE_SET`)continue;let t=MH(n);if(!n.guid||t.length===0){a(n,`missing collection identity or modes`);continue}let r=lH(KI(n)),i=pH(n),o=hH(n);e.addCollection({id:Q(n.guid),name:n.name??`Variables`,modes:t.map(e=>{let t=Q(e.id);return{modeId:t,name:e.name,condition:i[t],libraryModeId:o[t],...e.sortPosition?{sortPosition:e.sortPosition}:{}}}),defaultModeId:Q(t[0].id),variableIds:[],modeAttribute:mH(n),pluginData:r.length>0?r:void 0,key:typeof n.key==`string`?n.key:void 0,version:typeof n.version==`string`?n.version:void 0,...bH(n),...n.isSoftDeleted?{deleted:!0}:{}})}UH(e,t,{report:a,onUnsupportedExpression:r,onUnsupportedType:i})}let VH=new Set([`COLOR`,`BOOLEAN`,`STRING`,`FLOAT`,`EASING`,`TIMING`]);function HH(e){return e!==void 0&&VH.has(e)}function UH(e,t,{report:n,onUnsupportedExpression:r,onUnsupportedType:i}){let a=OH(t),o=IH(t);for(let s of t){if(s.type!==`VARIABLE`)continue;let t=s.variableResolvedType;if(!HH(t)){i?i(structuredClone(s)):n(s,`unsupported type ${String(t)}`);continue}let c=LH(s,a,o),l=c&&e.variableCollections.get(c);if(!s.guid||!l||!c){n(s,`unresolved collection or identity`);continue}let u={};try{Object.assign(u,AH(s,l.modes.map(e=>e.modeId),a,r))}catch(e){n(s,e instanceof Error?e.message:`Invalid mode value`);continue}let d=yH(s);e.addVariable({id:Q(s.guid),name:s.name??`Variable`,type:t,collectionId:c,valuesByMode:u,...d,...fH(s,u),...s.isSoftDeleted||l.deleted?{deleted:!0}:{}})}}function WH(e,t,n){let r=[],i=(e,a)=>{if(n(e)){r.push({match:e,top:a});return}if(!t.isInstance(e))for(let n of t.childrenOf(e))i(n,a)};for(let t of e)i(t,t);return r.length===1?{count:1,...r[0]}:{count:r.length}}function*GH(e,t){yield e;for(let n of t(e))yield*GH(n,t)}function KH(e){return e.guid?Q(e.guid):void 0}function qH(e){return e.phase!==`REMOVED`}function JH(e){let t=e.filter(qH),n=XH(t);return t.filter(e=>{let t=KH(e);return t===void 0||n.get(t)===e})}function YH(e){return e.parentIndex?.guid?Q(e.parentIndex.guid):void 0}function XH(e){let t=new Map;for(let n of e){let e=KH(n);e!==void 0&&t.set(e,n)}return t}function ZH(e,t){return aj(e.parentIndex?.position??``,t.parentIndex?.position??``)}function QH(e){let t=new Map,n=new Map,r=new Map,i=[];for(let a of e){let e=KH(a);if(e===void 0)continue;if(t.has(e))throw Error(`Duplicate source node ${e}`);t.set(e,a);let o=YH(a);if(o===void 0){i.push(e);continue}let s=r.get(o);s?s.push(e):r.set(o,[e]);let c=n.get(o);c?c.push(a):n.set(o,[a])}for(let e of n.values())e.sort(ZH);return eU(t,r,i),{sources:t,children:n}}function $H(){return Error(`Layers nest more than 256 levels deep`)}function eU(e,t,n){let r=e=>e.flatMap(e=>t.get(e)??[]),i=[...t].flatMap(([t,n])=>e.has(t)?[]:n),[a,o]=Ri([...n,...i],t=>e.get(t)?.type===`DOCUMENT`),s=[...o,...r(a)],c=a.length;for(let e=0;s.length>0;e+=1){if(e>256)throw $H();c+=s.length,s=r(s)}c<e.size&&tU(e)}function tU(e){let t=new Map;for(let n of e.keys()){let r=[],i=new Set,a;for(let o=n;o!==void 0&&!i.has(o);){a=t.get(o);let n=e.get(o);if(a!==void 0||!n)break;i.add(o),r.push(o),o=YH(n)}a??=-1;for(let e of r.toReversed()){if(a+=1,a>256)throw $H();t.set(e,a)}}}function nU(e,t){return e?.sessionID===t.sessionID&&e.localID===t.localID}function rU(e){if(!e||typeof e!=`object`||!(`sessionID`in e)||!(`localID`in e)||typeof e.sessionID!=`number`||typeof e.localID!=`number`)return;let t={sessionID:e.sessionID,localID:e.localID};return iM(t)?void 0:t}function iU(e,t){return nU(e.guid,t)||nU(rU(e.overrideKey),t)}function aU({children:e}){return{childrenOf:t=>e.get(KH(t)??``)??[],isInstance:e=>e.symbolData?.symbolID!==void 0}}function oU(e){return e.componentPropRefs??[]}function sU(e){return oU(e).some(e=>e.componentPropNodeField===`SLOT_CONTENT_ID`&&!e.isDeleted)}function cU(e,t,n){let{count:r,match:i,top:a}=WH(e.children.get(t)??[],aU(e),e=>iU(e,n));return{count:r,record:i,topChild:a}}function lU(e,t,n){let r=Q(t);for(let[t,i]of n.entries()){let a=e.sources.get(r);if(!a)return!1;if(t===0&&iU(a,i))continue;let{record:o}=cU(e,r,i);if(!o)return!1;if(t===n.length-1)return!0;if(!o.symbolData?.symbolID)return!1;r=Q(o.symbolData.symbolID)}return!1}function uU({sources:e},t){let n=new Set;for(let r=t;r!==void 0&&!n.has(r);){n.add(r);let t=e.get(r);if(!t)return;if(t.type===`SYMBOL`)return r;r=YH(t)}}function dU(e,t){let n=t,r=new Set;for(;!r.has(n);){r.add(n);let t=e.sources.get(n);if(t?.type!==`INSTANCE`||!t.symbolData?.symbolID)return n;n=Q(t.symbolData.symbolID)}return n}function fU(e){let t=e.value;if(t&&(t.boolValue!==void 0||t.textValue!==void 0||t.guidValue!==void 0||t.textDataValue!==void 0))return t;let n=e.varValue?.value;if(n?.symbolIdValue?.guid)return{guidValue:n.symbolIdValue.guid};if(n?.boolValue!==void 0)return{boolValue:n.boolValue};if(n?.textValue!==void 0)return{textValue:n.textValue};if(n?.textDataValue!==void 0)return{textDataValue:n.textDataValue};if(n?.slotContentIdValue)return{slotContentIdValue:n.slotContentIdValue}}function pU(e,t,n,r){let i=[...e];for(let e of t){let t=fU(e);if(!e.defID||!t)continue;let a={id:e.defID,value:structuredClone(t),origin:`assignment`};n!==void 0&&(a.rank=n),r!==void 0&&(a.ownerId=r);let o=i.findIndex(e=>nU(e.id,a.id));if(o===-1){i.push(a);continue}let s=i[o];i[o]={...a,superseded:[...s.superseded??[],structuredClone(s.value)]}}return i}function mU({parentPropDefId:e,initialValue:t},n){return!e||t?.slotContentIdValue?!0:n===`instance`&&!t?.guidValue}function hU(e,t){return(e.componentPropDefs??[]).flatMap(e=>e.id&&e.initialValue&&mU(e,t)?[{id:e.id,value:structuredClone(e.initialValue),origin:`default`}]:[])}function gU(e,t,n){let r={...e};for(let i of oU(e)){if(!i.defID||i.isDeleted)continue;let e=t.find(e=>nU(e.id,i.defID));if(!e)continue;let{value:a,origin:o}=e,s=t=>{n?.({definitionId:structuredClone(e.id),field:t,origin:o},e)};if(i.componentPropNodeField===`VISIBLE`&&a.boolValue!==void 0)r.visible=a.boolValue,s(`visible`);else if(i.componentPropNodeField===`TEXT_DATA`){let e=typeof a.textValue==`string`?a.textValue:a.textValue?.characters??a.textDataValue?.characters;e!==void 0&&(e!==r.textData?.characters&&(r.derivedTextData=void 0),r.textData={...r.textData,characters:e},s(`textData`))}else i.componentPropNodeField===`OVERRIDDEN_SYMBOL_ID`&&a.guidValue?(r.symbolData={...r.symbolData,symbolID:a.guidValue},s(`symbolData`)):i.componentPropNodeField===`SLOT_CONTENT_ID`&&a.slotContentIdValue&&s(`slotContent`)}return r}function _U(e,t){return e.slice(1).flatMap(e=>e.assignments).filter(t).flatMap(e=>e.defID?[Q(e.defID)]:[])}function vU(e){let t=e.symbolData?.symbolID;return e.type!==`INSTANCE`||!t||!e.variableModeBySetMap?[]:[{path:[t],props:{variableModeBySetMap:e.variableModeBySetMap}}]}function yU(e,t){let n=[],r=[];for(let i of GV(e)){let{guidPath:e,overriddenSymbolID:a,componentPropAssignments:o,...s}=i,c=e?.guids??[];if(!c.length)continue;let l=o??[];(a||l.length)&&n.push({owner:t,declaredPath:c,path:c,swap:a,assignments:l}),Object.keys(s).length&&r.push({path:c,props:s})}return{structural:n,claims:r}}function bU(e,t,n){for(let r of n??[]){let n=fU(r);n?.guidValue&&e.push(n.guidValue);let i=n?.slotContentIdValue?.guid;i&&(e.push(i),t.push(i))}}let xU=[];function SU(e,t){let n=[],r=e.symbolData?.symbolID;r&&n.push(r);for(let r of GV(e))r.overriddenSymbolID&&n.push(r.overriddenSymbolID),bU(n,t,r.componentPropAssignments);return bU(n,t,e.componentPropAssignments),n}function CU(e){let t=[];for(let n of e){let e=n.initialValue;e?.guidValue&&t.push(Q(e.guidValue))}return t}function*wU({sources:e,children:t},n){let r=e.get(n);r&&(yield*GH(r,e=>{let n=KH(e);return(n===void 0?void 0:t.get(n))??[]}))}function TU(e){let t=new Map,n=new Map,r=[],i=new Set,a=new Set,o=e=>{t.set(e,t.size),n.set(e,t.size-1),r.push(e),i.add(e)};for(let s of e.keys()){if(t.has(s))continue;o(s);let c=[{id:s,next:0}];for(;c.length>0;){let s=c[c.length-1],l=e.get(s.id)??[];if(s.next<l.length){let e=l[s.next++];t.has(e)?i.has(e)&&n.set(s.id,Math.min(n.get(s.id)??0,t.get(e)??0)):(o(e),c.push({id:e,next:0}));continue}c.pop();let u=c.at(-1);if(u&&n.set(u.id,Math.min(n.get(u.id)??0,n.get(s.id)??0)),n.get(s.id)!==t.get(s.id))continue;let d=[],f;do{if(f=r.pop(),f===void 0)break;i.delete(f),d.push(f)}while(f!==s.id);if(d.length>1||l.includes(s.id))for(let e of d)a.add(e)}}return a}function*EU(e,t){let n=new Set;for(let r=t;r!==void 0;r=e(r)){if(n.has(r))return;n.add(r),yield r}}function DU(e,t){let n=new Map;return r=>{let i=[],a=null;for(let o=r;o!==void 0;o=e(o)){let e=n.get(o);if(e!==void 0){a=e;break}if(i.includes(o))break;if(i.push(o),t.has(o)){a=o;break}}for(let e of i)n.set(e,a);return a}}function OU(e,t){let n=new Set;for(let[,e]of t)for(let t of e)n.add(t);let r=DU(e,n),i=new Map,a=(e,t)=>{let n=i.get(e);if(!n)i.set(e,[...t]);else for(let e of t)n.push(e)};for(let[e,n]of t){let t=r(e);t!==null&&a(t,n)}for(let t of n){let n=e(t),i=n===void 0?null:r(n);i!==null&&a(i,[t])}return i}function kU(e,t){let n=new Map;for(let[t,r]of e)for(let e of r){let r=n.get(e);r?r.push(t):n.set(e,[t])}let r=new Set(t),i=[...t];for(let e=i.pop();e!==void 0;e=i.pop())for(let t of n.get(e)??[])r.has(t)||(r.add(t),i.push(t));return r}function AU(e){let t=[],n=new Map,r=[],i=new Map;return{add(e){let a=KH(e);if(a===void 0)return;let o=SU(e,xU);for(let e of xU)i.set(Q(e),a);xU.length=0;let s=e.componentPropDefs;if(!s){o.length>0&&t.push([a,o.map(Q)]);return}let c=CU(s);c.length>0&&n.set(a,c),s.some(e=>e.parentPropDefId)&&r.push(a);let l=[...o.map(Q),...c];l.length>0&&t.push([a,l])},slotAssigners:()=>i,reaching(){let i=[...t],a=new Map,o=(t,r)=>{if(t===void 0||r.has(t))return[];let i=a.get(t);if(i)return i;r.add(t);let s=n.get(t)??[],c=o(e(t),r),l=s;return s.length===0?l=c:c.length>0&&(l=[...s,...c]),a.set(t,l),l};for(let t of r){let n=o(e(t),new Set([t]));n.length>0&&i.push([t,[...n]])}let s=OU(e,i),c=TU(s);if(c.size===0)return c;let l=kU(s,c);for(let[t,n]of i)if(n.some(e=>l.has(e)))for(let n of EU(e,t))l.add(n);return l}}}function jU(e){let t=AU(t=>{let n=e.sources.get(t);return n&&YH(n)});for(let n of e.sources.values())t.add(n);return{reaching:t.reaching(),slotAssigners:t.slotAssigners()}}function MU({sources:e}){let t=[];for(let[n,r]of e){let i=YH(r);(i===void 0||!e.has(i))&&t.push({id:n,document:r.type===`DOCUMENT`})}return[...t.filter(e=>e.document),...t.filter(e=>!e.document)].map(e=>e.id)}function NU(e,t){let n=[];for(let r of wU(e,t)){let i=KH(r),a=YH(r);i!==void 0&&i!==t&&r.type===`SYMBOL`&&a!==void 0&&uU(e,a)===t&&n.push({ownerId:i,componentId:i,held:!0})}return n}function PU(e){let t=e.whole(),{reaching:n,slotAssigners:r}=e.references(),i=t=>{let n=new Set;for(let i=t;!n.has(i);){if(n.add(i),uU(e.order,i)!==void 0)return i;let t;for(let n=i;n!==void 0&&t===void 0;){t=r.get(n);let i=e.order.sources.get(n);n=i&&YH(i)}if(t===void 0)return i;i=t}return t},a=new Set,o=new Map,s=[],c=e=>{let t=s.findIndex(t=>t.componentId===e);return s.slice(t+1).find(e=>e.enteredBy!==null)?.enteredBy??void 0},l=(r,u)=>{o.set(r,`walking`),s.push({componentId:r,enteredBy:u});let d=new Map;for(let t of wU(e.order,r)){let e=KH(t);e!==void 0&&d.set(e,d.size)}let f=NU(e.order,r),p=()=>[...e.discover(t,r,a).map(e=>({...e,ownerId:i(e.ownerId)})).filter(({ownerId:t})=>uU(e.order,t)===r),...f].toSorted((e,t)=>(d.get(e.ownerId)??0)-(d.get(t.ownerId)??0)),m=new Set,h=p();for(let e=0;e<h.length;e++){let{ownerId:r,componentId:i,held:s}=h[e],u=`${r} ${i}`;if(a.has(r)||m.has(u))continue;m.add(u);let d=dU(t,i),f=o.get(d);if(f===`walking`){let e=s?c(d):r;e!==void 0&&a.add(e)}else if(f===void 0&&n.has(d)&&t.sources.get(d)?.type===`SYMBOL`){let t=a.size;l(d,s?null:r),a.size!==t&&(h=p(),e=-1)}}s.pop(),o.set(r,`done`)};for(let t of MU(e.order))for(let r of wU(e.order,t)){let e=KH(r);e!==void 0&&r.type===`SYMBOL`&&n.has(e)&&!o.has(e)&&l(e,null)}return a}function FU(e){let t;return{ensure(n,r){if(!(t||!e.references().reaching.has(n))){t=PU(e);for(let e of t)r?.(e)}},dropped:()=>t??new Set}}function IU(e,t){let n=e.properties;t.derivedTextData&&(n.derivedTextData=t.derivedTextData),t.fontSize!==void 0&&(n.fontSize=t.fontSize),t.lineHeight!==void 0&&(n.lineHeight=t.lineHeight),t.letterSpacing!==void 0&&(n.letterSpacing=t.letterSpacing),t.size&&(n.size=t.size,e.derivedSize=t.size),t.transform&&(n.transform=t.transform,e.derivedPlacement=!0);let{fillGeometry:r,strokeGeometry:i,vectorData:a}=t;r&&(n.fillGeometry=r,e.inheritedOutlineScale&&(e.inheritedOutlineScale.fill={x:1,y:1})),i&&(n.strokeGeometry=i,e.inheritedOutlineScale&&(e.inheritedOutlineScale.stroke={x:1,y:1})),a&&(n.vectorData=a)}let LU={styleIdForFill:[`fillPaints`,`backgroundPaints`,`backgroundColor`],styleIdForStrokeFill:[`strokePaints`],styleIdForText:[`fontName`,`fontVersion`,`fontSize`,`semanticWeight`,`semanticItalic`,`lineHeight`,`letterSpacing`,`textTracking`,`textDecoration`,`textCase`,...vN,`paragraphSpacing`,`paragraphIndent`,`listSpacing`,`leadingTrim`],styleIdForEffect:[`effects`],styleIdForGrid:[`layoutGrids`]};function RU(e){if(!dn(e)||!dn(e.guid))return!1;let{sessionID:t,localID:n}=e.guid;return t===rM.sessionID&&n===rM.localID}function zU(e,t){let n=e?.[t];if(n!==void 0||!(t in QV))return n;let r=QV[t];return`absent`in r?r.absent:void 0}function BU(e,t,n){for(let r of Object.keys(LU)){if(!RU(t[r]))continue;let i=LU[r];for(let r of i){if(r in t)continue;let i=zU(n,r);i===void 0?Reflect.deleteProperty(e.properties,r):t[r]=structuredClone(i)}}}let VU={fontSize:[`FONT_SIZE`],fontName:[`FONT_FAMILY`,`FONT_STYLE`],lineHeight:[`LINE_HEIGHT`],letterSpacing:[`LETTER_SPACING`],textDecoration:[],textCase:[],paragraphSpacing:[`PARAGRAPH_SPACING`],paragraphIndent:[`PARAGRAPH_INDENT`],listSpacing:[],leadingTrim:[]};function HU(e){return new Set(rF(e).flatMap(e=>e.variableField===void 0?[]:[e.variableField]))}function UU(e,t){return VU[t].some(t=>e.has(t))}function WU(e,t){return(e??[]).filter(e=>e.variableField===void 0||!t.has(e.variableField))}function GU(e,t){for(let n of ZP){let r=e[n];if(!r)continue;let i=WU(r.entries,t);i.length===0?Reflect.deleteProperty(e,n):e[n]={...r,entries:i}}}function KU(e,t,n){let r=rF(t).filter(e=>e.variableField!==void 0&&n.has(e.variableField));if(GU(e.properties,n),r.length===0)return;let i=structuredClone(r),a=e.properties.parameterConsumptionMap?.entries??[];e.properties.parameterConsumptionMap={entries:[...a,...i]},EH(e,{parameterConsumptionMap:{entries:i}})}function qU(e,t,n){if(`styleIdForText`in t)return;let r=HU(t),i=SR.filter(e=>e in t||UU(r,e));if(i.length===0)return;let a=n(e.properties.styleIdForText);if(!a)return;let o=HU(a),s=e=>a[e]??ER[e],c=i.filter(e=>s(e)!==void 0||UU(o,e));for(let n of c){let r=s(n);Reflect.deleteProperty(t,n),r!==void 0&&Object.assign(e.properties,{[n]:structuredClone(r)})}let l=new Set(c.flatMap(e=>VU[e]));GU(t,l),KU(e,a,l)}let JU=[`fontSize`,`fontName`,`fontVariations`,`detachOpticalSizeFromFontSize`,`letterSpacing`,`lineHeight`,`textCase`,`textAlignHorizontal`,`textAlignVertical`,`textAutoResize`,`styleIdForText`,`fontVariantCommonLigatures`,`fontVariantContextualLigatures`];function YU(e,t){if(`derivedTextData`in t)return;let n=t.textData;(n!==void 0&&Object.entries(n).some(([t,n])=>!P(n,e.textData?.[t]))||JU.some(n=>n in t&&!P(e[n],t[n])))&&(e.derivedTextData=void 0)}function XU(e,t){if(!t)return[];let n=rU(e.get(Q(t))?.overrideKey);return n?[t,n]:[t]}function ZU(e,t,n){let r=e.symbolData?.symbolID;return t?[...r?[r]:[],...n].filter(e=>!nU(e,t)):[]}function QU(e,t){return e.type===`INSTANCE`&&!e.symbolData?.symbolID&&nU(e.guid,t)}function $U(e,t,n,r,i,a){let o=n.symbolData?.symbolID,s=ZU(t,o,r),c=[...XU(e,t.symbolData?.symbolID),...XU(e,o)],l=e=>c.some(t=>nU(t,e)),u=[{assignments:n.componentPropAssignments??[],rank:a,ownerId:KH(t)}],d=[],f,p=(n,r)=>{if(!QU(t,n)){if(!o&&t.type!==`INSTANCE`)throw Error(`Swap target is not an instance`);o&&!nU(o,n)&&s.push(o),o=n,f=r;for(let t of XU(e,o))l(t)||c.push(t)}};for(let e of i){let t=e.path.length===0||l(e.path[0]);if(!t||e.path.length>1){d.push(t?{...e,path:e.path.slice(1)}:e);continue}e.swap&&p(e.swap,e.owner),e.assignments.length&&u.push({assignments:e.assignments,rank:e.owner.rank,ownerId:e.owner.id})}return{effective:o,replaced:s,swappedBy:f,groups:u,descendant:d}}function eW(e,t){let n=e.get(t.sourceId);if(n?.type===`INSTANCE`)return t.properties.name;let r=n?.parentIndex?.guid,i=r?e.get(Q(r)):void 0;return i?.isStateGroup===!0?i.name:t.properties.name}function tW(e,t){let n=YV(t.varValue?.value);return!!n&&!e.has(Q(n))}function nW(e,t){return t?{mainComponentId:t.mainComponentId??t.sourceId,mainComponentOverrideKey:t.mainComponentOverrideKey??t.overrideKey,propertyClaims:[...t.propertyClaims],variableBindingScales:{...t.variableBindingScales},hasOwnName:e.get(t.sourceId)?.type===`INSTANCE`&&t.hasOwnName}:{mainComponentId:null,mainComponentOverrideKey:void 0,propertyClaims:[],variableBindingScales:{},hasOwnName:!1}}function rW(e){e.scaleSavedInOwnEffectBindings=WV(e.properties)?.uniformScaleFactor}function iW(e,t,n,r,{effective:i,replaced:a,groups:o},{base:s,children:c},l){let u=n.symbolData?.symbolID,[,d]=XU(e,u),f={sourceId:t,sourceComponentId:u,sourceComponentOverrideKey:d,...nW(e,s),bindingClaims:l,overrideKey:rU(r.overrideKey),properties:{...s&&hn(s.properties,iH),...r,...i?{symbolData:{...r.symbolData,symbolID:i}}:{},...sF(s?.properties??{},r)},children:c};return r.effects&&rW(f),r.type===`INSTANCE`&&(f.properties.componentPropAssignments=o.flatMap(e=>e.assignments).filter(t=>!tW(e,t)),f.ownerAssignedProperties=_U(o,t=>!tW(e,t))),s&&a.length&&!f.hasOwnName&&(f.properties.name=s.defaultInstanceName??s.properties.name),f.defaultInstanceName=eW(e,f),f}let aW={childrenOf:e=>e.children,isInstance:e=>e.mainComponentId!==null};function oW(e){return GH(e,e=>e.children)}var sW=class extends Error{diagnostic;constructor(e,t){super(t),this.diagnostic=e,this.name=`InstancePathError`}},cW=class extends Error{count;constructor(e,t){super(`Expected one instance-path target for ${Q(t)}; found ${e}`),this.count=e,this.name=`SegmentError`}};function lW(e,t,n,r){return new sW({ownerId:e,mainComponentId:t,path:structuredClone(n),reason:r.count===0?`missing-target`:`ambiguous-target`},`Override declared by ${e}, path [${n.map(Q).join(`, `)}]: ${r.message}`)}function uW(e,t){let n=Q(t),{count:r,match:i}=WH(e.children,aW,e=>nU(e.overrideKey,t)||e.sourceId===n);if(!i)throw new cW(r,t);return i}function dW(e,t){return nU(e.properties.symbolData?.symbolID,t)||nU(e.mainComponentOverrideKey,t)||nU(e.sourceComponentOverrideKey,t)||nU(e.sourceComponentId,t)}function fW(e,t){let n=e;for(let[r,i]of t.entries())r===0&&dW(e,i)||(n=uW(n,i));return n}function pW(e,t,n=()=>new Set){return{index:e,options:t,assignedFields:new WeakMap,replacedComponents:new WeakMap,dropped:n}}function mW(e,t,n){let r=t=>{let n=e.sources.get(t);return n&&YH(n)},i=new Set;for(let e=r(n);e!==void 0;e=r(e)){if(e===t)return!0;if(i.has(e))return!1;i.add(e)}return!1}function hW(e){let t=[e.mainComponentId??e.sourceId],n=e=>{if(e.slotContentId!==void 0&&t.push(e.slotContentId),!aW.isInstance(e))for(let t of e.children)n(t)};for(let t of e.children)n(t);return t}function gW({index:e,dropped:t},n,r){let i=t();if(i.size===0)return!1;let a=hW(n);for(let t of i){let n=e.sources.get(t);if(n&&iU(n,r)&&a.some(n=>mW(e,n,t)))return!0}return!1}function _W({index:e,assignedFields:t},n,r,i,a){let o=t.get(i),s=Object.fromEntries(Object.entries(a.props).filter(([e])=>{let t=o?.get(e);return t===void 0||t>r}));if(qU(i,s,e.textStyle),Object.keys(s).length===0)return;BU(i,s,e.sources.get(i.sourceId)),EH(i,s),YU(i.properties,s);let c=YN(s);Object.assign(i.properties,c,cF(i.properties,s),wL(i.properties,c)),`name`in s&&(i.hasOwnName=!0),`effects`in s&&rW(i),n.propertyClaims.push({declaredBy:n.sourceId,path:structuredClone(a.path),properties:s})}function vW(e,t,n){let{index:r,replacedComponents:i}=e,a=t;for(let[t,o]of n.entries()){let s=n.slice(t);if((i.get(a)??[]).some(e=>lU(r,e,s)))return!0;if(!(t===0&&dW(a,o)))try{a=uW(a,o)}catch(t){if(!(t instanceof cW))throw t;return t.count===0&&gW(e,a,o)}}return!1}function yW(e,t,n){try{return fW(t,n)}catch(r){if(!(r instanceof cW))throw r;let i=lW(t.sourceId,t.mainComponentId,n,r);if(i.diagnostic.reason===`missing-target`&&vW(e,t,n))return;let{options:a}=e;if(!a.onUnresolvedProperty)throw i;a.onUnresolvedProperty(i.diagnostic);return}}function bW(e,t,n,r){for(let i of r){let r=yW(e,t,i.path);r&&_W(e,t,n,r,i)}}function xW(e,t,n){if(!e.options.derivedBounds)return;let r=n.derivedSymbolData;for(let n of r??[]){let r=n.guidPath?.guids;if(!r?.length)continue;let i=yW(e,t,r);!i||i===t||IU(i,n)}}function SW(e,t,n){if(t===1&&n===1)return;let r=e.inheritedOutlineScale??{fill:{x:1,y:1},stroke:{x:1,y:1}};e.inheritedOutlineScale={fill:{x:r.fill.x*t,y:r.fill.y*n},stroke:{x:r.stroke.x*t,y:r.stroke.y*n}}}function CW(e,t,n){if(!t?.properties.size||!n.size)return;let r=qV(n);wW(e,{x:t.properties.size.x*r,y:t.properties.size.y*r},n.size)}function wW(e,t,n){if(t.x===n.x&&t.y===n.y)return;let r=e.properties.stackMode&&e.properties.stackMode!==`NONE`;for(let i of e.children){let e=i.properties;if(r&&e.stackPositioning!==`ABSOLUTE`||!e.size)continue;let a=e.transform??{m00:1,m01:0,m02:0,m10:0,m11:1,m12:0},o=eb({x:a.m02,y:a.m12,width:e.size.x,height:e.size.y},{width:t.x,height:t.y},{width:n.x,height:n.y},bz(e.horizontalConstraint),bz(e.verticalConstraint),Wz(e)),s={x:o.width,y:o.height};wW(i,e.size,s),e.type===`VECTOR`&&e.size.x>0&&e.size.y>0&&SW(i,s.x/e.size.x,s.y/e.size.y),e.size=s,e.transform=TW(a,o)}}function TW(e,t){let n={...e,m02:t.x,m12:t.y};return t.flipsX&&(n.m00=-e.m00,n.m10=-e.m10,n.m02+=t.width*e.m00,n.m12+=t.width*e.m10),t.flipsY&&(n.m01=-e.m01,n.m11=-e.m11,n.m02+=t.height*e.m01,n.m12+=t.height*e.m11),n}let EW={x:!1,y:!1};function DW(e){let{layoutMode:t,primaryAxisSizing:n,counterAxisSizing:r}=Gz(e);if(t!==`HORIZONTAL`&&t!==`VERTICAL`)return EW;let[i,a]=t===`HORIZONTAL`?[n,r]:[r,n];return{x:i===`HUG`,y:a===`HUG`}}function OW(e,t){if(e.stackPositioning===`ABSOLUTE`||t!==`HORIZONTAL`&&t!==`VERTICAL`)return EW;let n=(e.stackChildPrimaryGrow??0)>0,r=e.stackChildAlignSelf===`STRETCH`;return t===`HORIZONTAL`?{x:n,y:r}:{x:r,y:n}}function kW(e,t){let{occurrence:n,replacementSize:r,ownBound:i,laidOutAt:a,childrenAt:o}=e,s=n.properties,c=s.size??a,l=DW(s),u=OW(s,t?.properties.stackMode),d=(e,t)=>l[e]&&!u[e]&&!i.has(t)&&c[e]===a[e],f={x:d(`x`,KP.width)?r.x:c.x,y:d(`y`,KP.height)?r.y:c.y};wW(n,o,f),s.size=f}function AW(e,t){let n=e.map(({occurrence:e})=>e.properties.size);t(),e.forEach((e,t)=>{let r=n[t],i=e.occurrence.properties.size;!r||!i||r.x===i.x&&r.y===i.y||(e.childrenAt={x:r.x>0?e.childrenAt.x*i.x/r.x:e.childrenAt.x,y:r.y>0?e.childrenAt.y*i.y/r.y:e.childrenAt.y})})}function jW({x:e,y:t},n){return{x:e*n,y:t*n}}function MW(e){let t=new Map;for(let n of oW(e))for(let e of n.children)t.set(e,n);return t}function NW(e,t,n){let r=new Map(t.map(e=>[e.occurrence,e])),i=new Map;for(let t of n)for(let n=e.get(t.occurrence);n;n=e.get(n)){let e=r.get(n);if(!e)continue;let a=i.get(e);a?a.push(t):i.set(e,[t])}return i}function PW(){let e=[],t=t=>e.slice(t);return{mark:()=>e.length,wait(t){t.ownerRank<0?kW(t,void 0):e.push(t)},fit(n,r,i){let a=t(i),o=a.filter(({ownerRank:e})=>e>=r);if(!o.length)return;let s=a.filter(({ownerRank:e})=>e<r);e.length=i;for(let t of s)e.push(t);let c=MW(n),l=NW(c,o,a);for(let e of o.reverse())AW(l.get(e)??[],()=>kW(e,c.get(e.occurrence)))},scale(e,n,r){if(r(),n!==1)for(let r of t(e))r.replacementSize=jW(r.replacementSize,n),r.laidOutAt=jW(r.laidOutAt,n),r.childrenAt=jW(r.childrenAt,n)},resize(e,n){AW(t(e),n)}}}let FW=new Set,IW=new WeakMap;function LW(e,t,n){for(let r of rF(e))nP(r.variableData,e=>{let r=t(e);r&&n.add(r)});for(let r of e.textData?.styleOverrideTable??[])LW(r,t,n);for(let r of GV(e))LW(r,t,n)}function RW(e){let t=WV(e)?.symbolID,n=GV(e).flatMap(({overriddenSymbolID:e})=>e?[e]:[]);return t?[t,...n]:n}function zW({sources:e,children:t,variables:n}){let r=i=>{let a=IW.get(i);if(a)return a;IW.set(i,FW);let o=new Set;LW(i,n.variableIdOf,o);let s=new Set;for(let e of o)for(let t of n.collectionsReachedFrom(e))s.add(t);let c=e=>{for(let t of e?r(e):FW)s.add(t)},l=KH(i),u=l?t.get(l):void 0;for(let e of u??[])c(e);for(let t of RW(i))c(e.get(Q(t)));let d=s.size?s:FW;return IW.set(i,d),d};return r}let BW=new WeakMap;function VW(e,t,n){let r=BW.get(e)??new Map;r.set(t,n),BW.set(e,r)}function HW(e,t){return Reflect.get(e,t)??BW.get(e)?.get(t)}function UW(e,t){let n=BW.get(e);n&&BW.set(t,new Map(n))}let WW=(e,t)=>({x:e.x*t,y:e.y*t}),GW=[`paragraphSpacing`,`paragraphIndent`,`listSpacing`],KW=[`lineHeight`,`letterSpacing`],qW=[`textDecorationThickness`,`textUnderlineOffset`],JW=[...KW,...qW];function YW(e,t){for(let n of GW){let r=e[n];r!==void 0&&(e[n]=r*t)}for(let n of KW){let r=e[n];r?.units===`PIXELS`&&(e[n]={...r,value:qr(r.value,t)})}for(let n of qW){let r=e[n];r?.units===`PIXELS`&&r.value!==void 0&&(e[n]={...r,value:r.value*t})}}function XW(e,t){if(e.fontSize!==void 0&&(e.fontSize=qr(e.fontSize,t)),YW(e,t),e.textData?.styleOverrideTable){e.textData=structuredClone(e.textData);for(let n of e.textData.styleOverrideTable??[])XW(n,t)}if(!e.derivedTextData)return;let n=structuredClone(e.derivedTextData);n.layoutSize&&=WW(n.layoutSize,t),n.truncatedHeight!==void 0&&(n.truncatedHeight*=t);for(let e of n.glyphs??[])e.position=WW(e.position,t),e.fontSize=qr(e.fontSize,t);for(let e of n.baselines??[])e.position=WW(e.position,t),e.width*=t,e.lineHeight*=t,e.lineAscent*=t,e.lineY!==void 0&&(e.lineY*=t);e.derivedTextData=n}let ZW=[`stackPadding`,...Object.values(tH)],QW=[`strokeWeight`,`cornerRadius`,`rectangleTopLeftCornerRadius`,`rectangleTopRightCornerRadius`,`rectangleBottomLeftCornerRadius`,`rectangleBottomRightCornerRadius`],$W=[`gridColumnsSizing`,`gridRowsSizing`],eG=[`fontSize`,...GW,...JW,`textData`,`derivedTextData`],tG=[`minSize`,`maxSize`],nG=[...ZW,...QW,...eG,...tG,...$W,`dashPattern`,`effects`,`size`,`transform`];function rG(e,t){for(let n of QW){let r=e[n];typeof r==`number`&&(e[n]=r*t)}for(let n of tG){let r=e[n]?.value;r&&(e[n]={value:{x:r.x*t,y:r.y*t}})}e.dashPattern&&=e.dashPattern.map(e=>e*t),e.effects&&=e.effects.map(e=>({...e,offset:e.offset?{x:e.offset.x*t,y:e.offset.y*t}:e.offset,radius:typeof e.radius==`number`?e.radius*t:e.radius,spread:typeof e.spread==`number`?e.spread*t:e.spread}))}function iG({entries:e},t){let n=e=>e?.type===`FIXED`&&e.value!==void 0?{...e,value:e.value*t}:e;return{entries:e?.map(({id:e,trackSize:t})=>({id:e,trackSize:t&&{minSizing:n(t.minSizing),maxSizing:n(t.maxSizing)}}))}}function aG(e,t){for(let n of ZW){let r=e[n];typeof r==`number`&&(e[n]=r*t)}for(let n of $W){let r=e[n];r&&(e[n]=iG(r,t))}}function oG(e,t){let n=qV(t);if(!Number.isFinite(n)||n<=0)throw Error(`Invalid instance uniform scale`);if(n!==1){for(let t of oW(e)){t.layoutScale=(t.layoutScale??1)*n;for(let e of Object.keys(t.variableBindingScales??{}))t.variableBindingScales&&e!==`opacity`&&e!==`rotation`&&(t.variableBindingScales[e]*=n);let e=t.properties;XW(e,n),rG(e,n),aG(e,n),e.type===`VECTOR`&&SW(t,n,n),e.size&&={x:e.size.x*n,y:e.size.y*n},e.transform&&={...e.transform,m02:e.transform.m02*n,m12:e.transform.m12*n},t.derivedSize&&={x:t.derivedSize.x*n,y:t.derivedSize.y*n}}for(let n of nG){let r=t[n];r!==void 0&&Object.assign(e.properties,{[n]:structuredClone(r)})}}}let sG=[`fillPaints`,`styleIdForFill`];function cG(e,t){let n=t?VP(t):[];return VP(e).filter(e=>!n.some(t=>P(t,e)))}function lG(e,t,n){let r=cG(e,t);return r.length===0?{}:{variableModeBySetMap:WP(n??{},{variableModeBySetMap:{entries:r}}).variableModeBySetMap}}function uG(e,t){return e.type===`INSTANCE`&&!!t&&!nU(e.symbolData?.symbolID,t)}function dG(e,t){return t?e.get(Q(t)):void 0}function fG(e,t,n){return uG(t,n)?lG(t,dG(e,t.symbolData?.symbolID),dG(e,n)):t}function pG(e,t){let n=cG(e.props,t),r=n.length?{...e.props,variableModeBySetMap:{entries:n}}:hn(e.props,[`variableModeBySetMap`]);return yn(r)?[]:[{...e,props:r}]}function mG(e,t,n,r,i){if(!uG(t,n))return r;let a=dG(e,t.symbolData?.symbolID);return r.flatMap(e=>e.path.length===1&&i(e.path[0])&&e.props.variableModeBySetMap?pG(e,a):[e])}function hG(e,t){let n=rF(t);return rF(e).filter(e=>!n.some(t=>P(t,e)))}function gG(e,t){let n=new Set(t.map(({variableField:e})=>e));return new Set(rF(e).filter(({variableData:e})=>$P(e?.dataType)).map(({variableField:e})=>e).filter(e=>!n.has(e)))}function _G(e,t,n){let r=e.size,i=t.size;if(!r||!i)return e;let a=gG(t,n),o=qV(e);return{...e,size:{x:a.has(KP.width)?i.x*o:r.x,y:a.has(KP.height)?i.y*o:r.y}}}function vG(e,t,n){let r=t?hG(e,t):[...rF(e)],i=_G({...hn(e,[...sG,`prototypeInteractions`,`variableModeBySetMap`]),...lG(e,t,n)},n,r);if(!t)return i;let a=hn(i,ZP);return r.length?{...a,parameterConsumptionMap:{entries:r}}:a}let yG=new Set([`guid`,`parentIndex`,`type`,`phase`,`name`,`overrideKey`,`symbolData`,`transform`,`size`,`horizontalConstraint`,`verticalConstraint`,`stackPositioning`,...ZP]),bG=new Set(nG),xG={CORNER_RADIUS:[`cornerRadius`],RECTANGLE_TOP_LEFT_CORNER_RADIUS:[`rectangleTopLeftCornerRadius`],RECTANGLE_TOP_RIGHT_CORNER_RADIUS:[`rectangleTopRightCornerRadius`],RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS:[`rectangleBottomLeftCornerRadius`],RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS:[`rectangleBottomRightCornerRadius`],STROKE_WEIGHT:[`strokeWeight`],BORDER_TOP_WEIGHT:[`borderTopWeight`],BORDER_BOTTOM_WEIGHT:[`borderBottomWeight`],BORDER_LEFT_WEIGHT:[`borderLeftWeight`],BORDER_RIGHT_WEIGHT:[`borderRightWeight`],STACK_SPACING:[`stackSpacing`],STACK_COUNTER_SPACING:[`stackCounterSpacing`],STACK_PADDING_LEFT:[`stackHorizontalPadding`,`stackPadding`],STACK_PADDING_TOP:[`stackVerticalPadding`,`stackPadding`],STACK_PADDING_RIGHT:[`stackPaddingRight`],STACK_PADDING_BOTTOM:[`stackPaddingBottom`],GRID_ROW_GAP:[`gridRowGap`],GRID_COLUMN_GAP:[`gridColumnGap`],MIN_WIDTH:[`minSize`],MIN_HEIGHT:[`minSize`],MAX_WIDTH:[`maxSize`],MAX_HEIGHT:[`maxSize`],VISIBLE:[`visible`],OPACITY:[`opacity`],TEXT_DATA:[`textData`],FONT_FAMILY:[`fontName`],FONT_STYLE:[`fontName`],FONT_SIZE:[`fontSize`],LETTER_SPACING:[`letterSpacing`],LINE_HEIGHT:[`lineHeight`],PARAGRAPH_SPACING:[`paragraphSpacing`],PARAGRAPH_INDENT:[`paragraphIndent`]},SG=new Set([`styleIdForFill`,`styleIdForStrokeFill`,`styleIdForEffect`,`styleIdForGrid`,`styleIdForText`]),CG={styleIdForStrokeFill:[`strokePaints`],styleIdForEffect:[`effects`],styleIdForGrid:[`layoutGrids`],styleIdForText:SR};function wG(e){return yG.has(e)||e.startsWith(`stackChild`)}function TG(e,t,n,r){let i=qV(t)!==1,a=(e,t)=>SG.has(t)?HW(e,t):Reflect.get(e,t),o=(e,o)=>!wG(o)&&!r.has(o)&&!(i&&bG.has(o))&&P(e,Reflect.get(t,o))&&P(a(t,o),a(n,o)),s=new Set(Object.entries(CG).flatMap(([t,n])=>{let r=Reflect.get(e,t);return r!==void 0&&!o(r,t)?n:[]})),c=new Set(rF(e).flatMap(({variableField:e})=>e&&xG[e]||[]));return gn(e,(e,t)=>!s.has(t)&&!c.has(t)&&o(e,t))}function EG(e,t){return e&&t?{component:t,properties:e.properties}:void 0}function DG(e,t){return!t||nU(e.symbolData?.symbolID,t.component)}function OG(e,t,n,r,i){if(!r||n.type!==`INSTANCE`||DG(t,r))return n;let a=t.symbolData?.symbolID,o=a&&e.get(Q(a)),s=vG(n,o,r.properties);return o?TG(s,t,o,new Set(i.map(e=>e.field))):s}function kG(e,t,n,r,i,a){let o=i?.properties.size,s=r.properties.size;if(n.type!==`INSTANCE`||DG(t,i)||!o||!s)return;let c=dG(e,t.symbolData?.symbolID),l=c?hG(n,c):rF(n),u=qV(n);return{occurrence:r,ownerRank:a,replacementSize:{x:o.x*u,y:o.y*u},ownBound:new Set(l.map(({variableField:e})=>e)),laidOutAt:structuredClone(s),childrenAt:structuredClone(s)}}let AG=new Map,jG=[],MG=new WeakMap,NG=new WeakMap;function PG(e){let t=e?.variableModeBySetMap;if(!e||typeof t!=`object`||!t)return;let n=MG.get(t);if(n)return n;let r=UP(e);return MG.set(t,r),r}function FG(e,...t){let n=t.filter(e=>!!e?.size);if(n.length===0)return e;let r=new Map(e);for(let[t,i]of n.flatMap(e=>[...e])){let n=i??e.get(t);n?r.set(t,n):r.delete(t)}return r}function IG(e){let t=NG.get(e);if(t)return t;let n=new Map;return NG.set(e,n),n}function LG(e){return e.flatMap(({path:e,props:t})=>{let n=PG(t);return n&&e.length?[{path:e,modes:n}]:[]})}function RG(e,t){return e.flatMap(e=>{let n=t(e.path[0])?e.path.slice(1):e.path;return n.length?[{path:n,modes:e.modes}]:[]})}function zG(e){if(e.length<2)return e[0];let t=new Map;for(let[n,r]of e.flatMap(e=>[...e]))t.has(n)||t.set(n,r);return t}function BG(e,t){let n=[],r=[],i=[];for(let a of e)if(!iU(t,a.path[0]))i.push(a);else if(a.path.length===1)n.push(a.modes);else{let e={path:a.path.slice(1),modes:a.modes};r.push(e),i.push(e)}if(!(n.length===0&&r.length===0))return{ending:zG(n),continuing:r,passing:i}}function VG(e){let{sources:t,variables:n}=e,r=IG(t),i=zW(e),a=e=>e?t.get(Q(e)):void 0,o=e=>{let n=r.get(e);if(n)return n;let i=t.get(e),s=i?YH(i):void 0,c=s?o(s):AG,l=i?.type===`INSTANCE`?a(i.symbolData?.symbolID):void 0,u=FG(c,PG(i)??PG(l));return r.set(e,u),u},s=(e,t)=>e.get(t)??n.defaultModes.get(t),c=(e,t,n)=>{let r=o(n);if(e.placed===r)return!1;let a=i(t),c=e.expandedComponent?i(e.expandedComponent):a,l=t=>(a.has(t)||c.has(t))&&s(e.placed,t)!==s(r,t);return[...e.placed.keys(),...r.keys()].some(l)},l=(e,t)=>{let n=e.symbolData?.symbolID,r=[a(t),a(n)];return e=>nU(e,t)||nU(n,e)||r.some(t=>t!==void 0&&iU(t,e))},u=(e,n,r,i)=>{let a=r.filter(({path:e})=>e.length===1&&i(e[0]));return a.length===0?[]:LG(mG(t,e,n,a,i)).map(({modes:e})=>e)};return{atParentOf(e){let n=t.get(e),r=n?YH(n):void 0;return{placed:r?o(r):AG,descendantClaims:jG}},enter(e,n,r,i){if(e.expandedComponent===n)return e;let o=e.descendantClaims.length?BG(e.descendantClaims,n):void 0,s=a(r),c=s?r:void 0,d=PG(fG(t,n,c)),f=o?.ending;if(!r)return!d&&!o?e:{placed:FG(e.placed,d,f),descendantClaims:o?.passing??e.descendantClaims};let p=l(n,r),m=u(n,c,i,p),h=[...o?.continuing??jG,...LG(i)];return{placed:FG(e.placed,d??PG(s),...m,f),descendantClaims:h.length?RG(h,p):jG,expandedComponent:s}},applySavedSize(e,t,n,{pinsSize:r}){t.type!==`INSTANCE`||!t.size||(e.properties.size=structuredClone(t.size),r&&!c(n,t,e.sourceId)&&(e.derivedSize=structuredClone(t.size)))}}}function HG(e){let t=e.componentLoops??FU({order:e,references:WG(()=>jU(e)),whole:()=>e,discover:KG}),n=n=>(r,i={})=>qG(e,r,n,i,{loops:t,dropped:t.dropped});return{instance:n(`INSTANCE`),component:n(`SYMBOL`),page:n(`CANVAS`)}}function UG(e){return FU({...e,discover:KG})}function WG(e){let t;return()=>(t??={current:e()}).current}let GG=()=>void 0;function KG(e,t,n){let r=[];return qG(e,t,`SYMBOL`,{onUnresolvedProperty:GG,onUnresolvedAssignment:GG,onMissingComponent:GG,onMissingSlotContent:GG},{dropped:()=>n,onChoice:e=>r.push(e)}),r}function qG(e,t,n,r,i){let{sources:a,children:o}=e,s=[],c=VG(e),l=pW(e,r,i.dropped),u=PW(),d=e=>{let{raw:t,source:n,occurrence:r,expanded:i,choice:o,rank:s,chosenAt:c}=e;if(c!==void 0)return;let l=Math.min(o?.rank??s,s-1),d=kG(a,t,n,r,i,l);d&&u.wait(d)},f=({boundary:t})=>t?.replaced.some(n=>lU(e,n,t.path))??!1,p=(e,t)=>{if(t.count===0&&f(e))return;let n=lW(e.owner.id,e.owner.mainComponentId,e.declaredPath,t);if(t.count!==0&&!e.slotSearch||!r.onUnresolvedAssignment)throw n;e.owner.unresolved.push({...n.diagnostic,assignments:structuredClone(e.assignments)})},m=(t,n)=>{let r=new Map,i=(e,t)=>{let n=r.get(e);n?n.push(t):r.set(e,[t])};for(let r of n){let[n]=r.path,{count:a,topChild:o}=cU(e,t,n);if(!o?.guid){let e=a===0?h(t):[],o=r.slotSearch;if(e.length>0){let t=o??{open:0,found:!1};t.open+=o?e.length-1:e.length;for(let n of e)i(n,{...r,slotSearch:t})}else a!==0||!o?p(r,new cW(a,n)):(--o.open,o.open===0&&!o.found&&p(r,new cW(a,n)));continue}if(r.slotSearch){if(r.slotSearch.found){p(r,new cW(2,n));continue}r.slotSearch.found=!0}let s=iU(o,n);i(Q(o.guid),{...r,path:s?r.path.slice(1):r.path,slotSearch:void 0})}return r},h=t=>{let n=aU(e),r=e=>sU(e)||!n.isInstance(e)&&n.childrenOf(e).some(r);return(o.get(t)??[]).flatMap(e=>e.guid&&r(e)?[Q(e.guid)]:[])},g=(e,t)=>{let n=[],i=new Map,o=[],s,c,l=gU(e,t,(e,t)=>{if(n.push(e),t.origin===`assignment`&&t.rank!==void 0&&i.set(e.field,t.rank),e.field===`symbolData`&&t.rank!==void 0&&t.ownerId&&(c={ownerId:t.ownerId,rank:t.rank}),e.field===`symbolData`)for(let e of t.superseded??[])e.guidValue&&o.push(e.guidValue);if(e.field===`slotContent`){let e=YV(t.value);s=e?Q(e):void 0}});if(s&&!a.has(s)){if(!r.onMissingSlotContent)throw Error(`Missing slot content ${s}`);r.onMissingSlotContent({slotId:KH(e)??``,slotContentId:s}),s=void 0}return{source:l,claims:n,bound:i,symbolOwner:c,superseded:o,slotContent:s}},_=(e,t)=>{let n=s.length-1;for(;n>=0&&s[n].componentId!==e;)n--;if(n<0)return!1;let{rank:r}=s[n];return t<r?!1:s.slice(n+1).every(e=>e.chosenAt>=r)},v=e=>r.onCyclicComponent?.({instanceId:e}),y=(e,{effective:t,swappedBy:n},r,a)=>{if(!t)return;let o=Q(t),s=n?{ownerId:n.id,rank:n.rank}:r??{ownerId:e,rank:a};return i.onChoice?.({ownerId:s.ownerId,componentId:o}),i.loops?.ensure(o,v),_(o,s.rank)?(i.loops&&v(e),null):s},b=(e,t,n,o,f,p)=>{r.onProgress?.();let m=a.get(e);if(!m)throw Error(`Missing source node ${e}`);p===void 0&&i.loops?.ensure(e,v);let h=u.mark(),_=g(m,t),{source:b}=_,x=m.type===`SYMBOL`||p!==void 0;x&&s.push({componentId:e,rank:o,chosenAt:p??o});try{let i={id:e,rank:o,mainComponentId:null,unresolved:[]},s=yU(b,i),u=[...s.structural,...n].sort((e,t)=>t.owner.rank-e.owner.rank),g=$U(a,m,b,_.superseded,u,o),v=y(e,g,_.symbolOwner,o);if(v===null)return null;let x=c.enter(f,m,g.effective,s.claims),T;if(g.effective&&v)T=S(i,{...g,effective:g.effective},o,v.rank,x);else if(_.slotContent)T=ee(_.slotContent,g.descendant,o,x);else{let n=C(b,t,g.groups,p);T=w(e,n,g.descendant,o,x)}let ne=EG(T.base,g.effective),E=OG(a,m,b,ne,_.claims),D=iW(a,e,m,E,g,T,_.claims);_.slotContent&&(D.slotContentId=_.slotContent),l.assignedFields.set(D,_.bound),T.base&&g.replaced.length&&l.replacedComponents.set(D,g.replaced),TH(D,E);let O=e=>dW(D,e),k=T.dangling?s.claims.filter(({path:e})=>e.length===1&&O(e[0])):s.claims,A=mG(a,m,ne?.component,k,O),re=[...vU(E),...A],j=DG(m,ne);te(D,T.base,E,re,o,!T.dangling,x,{pinsSize:j,fitsFrom:h,fits:p===void 0}),d({raw:m,source:E,occurrence:D,expanded:ne,choice:v,rank:o,chosenAt:p});for(let e of i.unresolved)r.onUnresolvedAssignment?.({...e,mainComponentId:D.mainComponentId});return D}finally{x&&s.pop()}},x=(...e)=>{if(e[3]>256)throw $H();return b(...e)},S=(t,{effective:n,replaced:o,groups:s,descendant:c},l,u,d)=>{let f=Q(n);if(!a.has(f)||i.dropped().has(f)){if(!r.onMissingComponent)throw Error(`Missing source node ${f}`);return r.onMissingComponent({ownerId:t.id,componentId:f}),{base:null,children:[],dangling:!0}}t.mainComponentId=dU(e,f);let p=c.map(e=>o.length?{...e,boundary:{replaced:o,path:e.path}}:e),m=[...s.filter(e=>e.assignments.length).map(e=>({owner:{...t,id:e.ownerId??t.id,rank:e.rank},declaredPath:[],path:[],assignments:e.assignments})),...p],h=x(f,[],m,l+1,d,u);return h?{base:h,children:h.children}:{base:null,children:[],dangling:!0}},C=(e,t,n,r)=>e.type===`SYMBOL`?n.reduce((e,t)=>pU(e,t.assignments,t.rank,t.ownerId),hU(e,r===void 0?`main`:`instance`)):t,ee=(e,t,n,r)=>w(e,[],t,n,r),w=(e,t,n,r,a)=>{let s=m(e,n);return{base:null,children:(o.get(e)??[]).flatMap(e=>{if(!e.guid)throw Error(`Indexed child has no GUID`);let n=Q(e.guid);return i.dropped().has(n)?[]:x(n,t,s.get(n)??[],r+1,a)??[]})}},te=(e,t,n,r,i,a,o,{fitsFrom:s,fits:d,...f})=>{bW(l,e,i,r),d&&u.fit(e,i,s),u.scale(s,qV(n),()=>oG(e,n)),u.resize(s,()=>CW(e,t,n)),c.applySavedSize(e,n,o,f),a&&xW(l,e,n)};if(a.get(t)?.type!==n){let e={INSTANCE:`an instance`,SYMBOL:`a component`,CANVAS:`a page`}[n];throw Error(`Expected ${e} source`)}let T=b(t,[],[],0,c.atParentOf(t));if(!T)throw Error(`Instance ${t} would contain its own component`);return T}function JG(e,t){let n=Zs();return n.orderKey=e.properties.parentIndex?.position??null,n.fig.layout=t.source?.fig.layout??null,n.fig.uniformScaleFactor=WV(e.properties)?.uniformScaleFactor??null,n}let YG=new Set([`childIds`,`source`,`instanceOverrides`]);function XG(e){return e instanceof Map||e instanceof Set?!0:typeof e!=`object`||!e||ArrayBuffer.isView(e)?!1:Object.values(e).some(XG)}let ZG=new WeakSet;function QG(e){return ZG.has(e)?!0:XG(e)?!1:(ZG.add(e),!0)}function $G(e,t){for(let n of Object.keys(e)){if(YG.has(n))continue;let r=Reflect.get(e,n);if(typeof r!=`object`||!r)continue;let i=Reflect.get(t,n);r===i||typeof i!=`object`||!i||!(Array.isArray(r)&&Array.isArray(i)&&r.length+i.length===0)&&(!P(r,i)||!QG(i))||Reflect.set(e,n,i)}let n=e.source.fig.layout,r=t.source.fig.layout;n&&n!==r&&P(n,r)&&(e.source.fig.layout=r)}function eK(e,t){let n=t.inheritedOutlineScale;if(!n)return;e.fillGeometry&&=Jc(e.fillGeometry,n.fill.x,n.fill.y),e.strokeGeometry&&=Jc(e.strokeGeometry,n.stroke.x,n.stroke.y);let r=e.keyframeTracks?.[Ky];if(r&&e.keyframeTracks){let t=[n.fill.x,0,0,0,n.fill.y,0,0,0,1];e.keyframeTracks={...e.keyframeTracks,[Ky]:{...r,keyframes:r.keyframes.map(e=>e.value.type===`PATH`?{...e,value:{type:`PATH`,value:Eb([...t],e.value.value)}}:e)}}}}function tK(e){if(e===`DOCUMENT`||e===`VARIABLE`)throw Error(`Cannot materialize ${e} as an instance descendant`)}function nK(e,t,n,r,i={}){let{blobs:a=[],sourceChildren:o=new Map,existingNodes:s=new Map,recordId:c,motion:l,parentGrid:u}=i;if(!e.getNode(t))throw Error(`Missing materialization parent`);let d=new Map,f=(t,n)=>{if(d.has(t))throw Error(`Repeated or cyclic instance occurrence`);let i=oB(t.properties,a,`occurrence`,n),{nodeType:c,props:u}=i;l&&Object.assign(u,l(t.properties,u.vectorNetwork??null)),eK(u,t),c===`TEXT`&&t.derivedSize&&(u.derivedLayout={width:t.derivedSize.x,height:t.derivedSize.y}),tK(c);let p=s.get(t);if(p&&(e.getNode(p.id)!==p||p.type!==c))throw Error(`Invalid preallocated occurrence ${t.sourceId}`);d.set(t,i);let m=o.get(t)?.id;if(m&&e.getNode(m)?.type!==c)throw Error(`Invalid source child for ${t.sourceId}`);if(t.mainComponentId!==null){let n=r.get(t.mainComponentId);if(!n||e.getNode(n)?.type!==`COMPONENT`)throw Error(`Missing materialized component ${t.mainComponentId}`)}for(let e of t.children)f(e,i.grid)};f(n,u);let p=new Map(s),m=(t,n)=>{for(let r of t.bindingClaims)r.origin===`assignment`&&r.field===`visible`&&Lx(e,n,`visible`,n.visible)},h=(t,n,r)=>{let i=o.get(t),a=i&&(p.get(i.scope)??n);return n&&i&&a?ms(e,ps(a),i):!n||r?c?.(t):void 0},g=(t,n,r,i,a,o)=>{let s=h(t,a,o);return s?e.createNodeWithId(s,n,r,i):e.createNode(n,r,i)},_=(t,i,c,l=!1)=>{let u=d.get(t);if(!u)throw Error(`Missing prepared occurrence`);let{nodeType:f,props:h}=u;tK(f);let v=JG(t,h),y=Object.assign(h,{variableAssignmentScales:SH(t),componentScale:xH(t),variableBindingScales:{...EF(h.boundVariables??{},t.layoutScale??1,t.variableBindingScales),...zP(h.variableBindingScales,t.scaleSavedInOwnEffectBindings)},componentId:t.mainComponentId===null?null:r.get(t.mainComponentId),source:v}),b=s.get(t);if(b&&b.parentId!==i)throw Error(`Preallocated occurrence has wrong parent ${t.sourceId}`);let x=b??g(t,f,i,y,c,l);b&&e.updateNode(b.id,y);let S=e.getNode(o.get(t)?.id??``);S&&$G(x,S),p.set(t,x),cs(x.id)||MV(e,x,t.properties,a);let C=df(x)?[...x.childIds]:[];if(b&&t!==n&&x.type===`COMPONENT`)return x;m(t,x),oK(e,x,t),rK(e,x);let ee=aK(t,x,l);return x.childIds=Vi(t.children.map(e=>_(e,x.id,x.type===`INSTANCE`?x:c,ee).id),C),x},v=_(n,t);return fK(e,p),NV(e,p,o,a),{root:v,nodes:p}}function rK(e,t){if(t.type!==`INSTANCE`||!cs(t.id))return;let n=Kx(e,t);n&&n.componentId!==t.componentId&&Lx(e,t,`componentId`,t.componentId)}function iK(e,t){for(let n of t){let t=$x(n),r=t&&n.parentId?e.closest(n.parentId,e=>e.type===`INSTANCE`):void 0,i=r&&ss(r.id);if(!t||!r||!i||!Object.hasOwn(r.componentPropertyAssignments,t))continue;let a=e.getChildren(n.id);if(a.length>0?a.every(e=>ss(e.id)?.owner===i.owner):Object.hasOwn(Kx(e,r)?.componentPropertyAssignments??{},t))continue;let o=r.componentPropertyAssignments[t];Lx(e,r,js(t),o)}}function aK(e,t,n){return e.slotContentId!==void 0||n&&t.type!==`INSTANCE`}function oK(e,t,{ownerAssignedProperties:n=[]}){if(cs(t.id))for(let r of n)Object.hasOwn(t.componentPropertyAssignments,r)&&Lx(e,t,js(r),t.componentPropertyAssignments[r])}function sK(e,t,n){return e.kind===`text`?typeof t==`object`&&!!t&&`characters`in t:e.kind!==`text-style`||!!n.textStyleId||RU(t)}function cK(e,t,n,r){if(!Array.isArray(r))return;let i=!1;for(let[a,o]of r.entries())o.colorVar?.value?.alias&&(Lx(e,t,ys(`${n}/${a}/color`),t.boundVariables[`${n}/${a}/color`]??null),i=!0);i&&Lx(e,t,`boundVariables`)}function lK(e,t,n){if(n.variableModeBySetMap)for(let r of UP(n).keys())Lx(e,t,Ps(r))}function uK(e,t,n){for(let r of JL(n.prototypeInteractions)){if(r.record.id===void 0)continue;let n=Ui(r.id),i=r.removed||!xL(r.record)?null:NL(r);i?Lx(e,t,n,i):(r.removed||t.interactions.some(({id:e})=>e===r.id))&&Lx(e,t,n)}}function dK(e,t,n){if(!Array.isArray(n))return;let r=!1,i=SP(n);for(let[a,o]of n.entries()){let n=i[a];if(n!==null)for(let i of Fn){if(!MP(o,i))continue;let a=Rn(n,i);Lx(e,t,ys(a),t.boundVariables[a]??null),r=!0}}r&&Lx(e,t,`boundVariables`)}function fK(e,t){for(let[n,r]of t)if(!(r.type!==`INSTANCE`||cs(r.id)))for(let r of n.propertyClaims){let i=fW(n,r.path),a=t.get(i);if(!a)throw Error(`Unmaterialized property claim target`);for(let t of Object.keys(QV)){if(!(t in r.properties))continue;let n=QV[t];if(sK(n,r.properties[t],a)){for(let t of n.scene)Lx(e,a,t);n.kind===`paint`&&cK(e,a,n.scene[0],r.properties[t]),t===`effects`&&dK(e,a,r.properties[t])}}wH(e,a,r.properties),lK(e,a,r.properties),uK(e,a,r.properties)}}function pK(e,t=new Set){for(let n of e.children)n.slotContentId!==void 0&&t.add(n.slotContentId),pK(n,t);return t}function mK(e,t){let n={records:[],hidden:[]},r=(e,r)=>{let i=t.get(r);i&&n.records.push([e,i.id])},i=e=>{let r=t.get(e),i=e.properties.componentPropAssignments??[],a=pK(e),o=i.filter(e=>{let t=YV(e.varValue?.value);return t!==void 0&&!a.has(Q(t))});r&&o.length>0&&n.hidden.push([r.id,o])},a=e=>{for(let t of e.children){if(t.slotContentId===void 0){a(t);continue}r(t.slotContentId,t);for(let e of t.children)o(e,!0)}},o=(e,t)=>{if(t&&r(e.sourceId,e),e.mainComponentId===null){for(let n of e.children)o(n,t);return}i(e),a(e)};return o(e,!1),n}function hK(e,t,n){if(e.mainComponentId===null){for(let r of e.children)hK(r,t,n);return}let r=n.get(e.mainComponentId);if(!r)throw Error(`Missing component occurrence ${e.mainComponentId}`);let i=r.materialized.nodes,a=(e,r)=>{let o=i.get(r),s=new Map((o?t.getChildren(o.id):[]).map((e,t)=>[e.id,t])),c=new Map(r.children.map(e=>[e.sourceId,e])),l=e=>{let t=c.get(e.sourceId),n=t&&i.get(t);return n&&s.get(n.id)};e.children=e.children.filter(e=>l(e)!==void 0).toSorted((e,t)=>(l(e)??0)-(l(t)??0));for(let r of e.children){let e=c.get(r.sourceId);r.mainComponentId!==null||r.slotContentId||!e?hK(r,t,n):a(r,e)}};a(e,r.occurrence)}function*gK(e,t){let n=new Map;for(let e of t.children){if(n.has(e.sourceId))throw Error(`Ambiguous source child ${e.sourceId}`);n.set(e.sourceId,e)}for(let t of e.children){let e=n.get(t.sourceId);if(!e)throw Error(`Missing source child ${t.sourceId}`);yield[t,e]}}function _K(e,t){let n=new Map,r=(e,i)=>{let a=t.materialized.nodes.get(i);if(a){n.set(e,a);for(let[t,n]of gK(e,i))r(t,n)}};return r(e,t.occurrence),n}function vK(e,t,n){let r=new Map(t.children.map(e=>[e.sourceId,e]));return e.children.every(e=>{let t=r.get(e.sourceId);return!t||!n.has(t)?!1:e.mainComponentId!==null||vK(e,t,n)})}function yK(e,t){let n=new Map,r=(e,t,s,c)=>{for(let[l,u]of gK(e,t)){let e=s.get(u);if(!e)throw Error(`Unmaterialized source child ${u.sourceId}`);if(n.set(l,{id:e.id,scope:c}),l.mainComponentId!==null)a(l),i(l,u,s,c);else if(l.slotContentId)for(let e of l.children)o(e);else r(l,u,s,c)}},i=(e,t,n,a)=>{let o=new Map(t.children.map(e=>[e.sourceId,e]));for(let t of e.children){let e=o.get(t.sourceId);e&&(t.slotContentId===void 0?i(t,e,n,a):t.slotContentId===e.slotContentId&&vK(t,e,n)&&r(t,e,n,a))}},a=e=>{if(e.mainComponentId===null)throw Error(`Expected instance occurrence`);let n=t.get(e.mainComponentId);if(!n)throw Error(`Missing component occurrence ${e.mainComponentId}`);r(e,n.occurrence,n.materialized.nodes,e)},o=e=>{if(e.mainComponentId!==null)a(e);else for(let t of e.children)o(t)};return o(e),n}function bK(e,t){for(let n of t){let t=Lw(e,n);t.effects&&e.updateNode(n.id,t)}}let xK=[`width`,`height`];function SK(e,t){return t===void 0||Math.abs(t-e)<.001}function CK(e,t,n){let r=e.get(t)??new Set;r.add(n),e.set(t,r)}function wK(e,t){return e.textPathBox?.[t]??e[t]}function TK(e,t){let n=0;for(let r=t.parentId;r;r=e.getNode(r)?.parentId??null)n++;return n}function EK(e,t,n,r){let i=new Map;for(let[a,o]of t){let t=e.getNode(a)?.boundVariables??{},s=n.leftToConstraints.get(a),c=r.has(a)?xK:xK.filter(e=>e in t&&!s?.has(e)),l=Object.fromEntries(c.map(e=>[e,o[e]]));yn(l)||i.set(a,l)}return i}function DK(e,t,n,r,i){let a={width:t.width,height:t.height};if(SK(a.width,n.width)&&SK(a.height,n.height)){e.updateNode(t.id,n);return}let o=mb(e,t.id);e.updateNode(t.id,n);let s=e.getNode(t.id);if(!o||!s)return;for(let e of o.keys())r.placements.has(e)&&o.delete(e);let c=EK(e,o,i,r.sizes),l=Tb(e,t.id,a,s,o,c);for(let[t,n]of l)e.updateNode(t,n);eh(e,o)}function OK(e,t,n,r){let i=e.resolveNumberVariableForNode(t.id,t.boundVariables[n]);if(i!==void 0)return n===`opacity`?i:GC(e,t,n,i,r[n])}function kK(e,t,n,r=new Map){let i=[],a={leftToConstraints:new Map};for(let o of n){let n={...EF(o.boundVariables,r.get(o.id)??1,o.variableBindingScales),...zP(o.variableBindingScales)};e.updateNode(o.id,{variableBindingScales:n});let s=t=>zx(e,o,t);for(let r in o.boundVariables){if(XC(r)&&t.sizes.has(o.id)||XC(r)&&s(r))continue;let c=OK(e,o,r,n);if(c===void 0)continue;let l=DF(r,c);if(l){if(XC(r)&&SK(wK(o,r),c)){CK(a.leftToConstraints,o.id,r);continue}XC(r)&&Object.assign(l,ZC(e,o,r,c,s)),i.push({node:o,field:r,updates:l})}}}let o=zi(i,[({node:t})=>TK(e,t)]);for(let{node:n,field:r,updates:i}of o)XC(r)?DK(e,n,i,t,a):e.updateNode(n.id,i)}function AK(e,t){for(let n of t)if(tC(e,n,{fills:n.fills,strokes:n.strokes}),jK(e,n))for(let t of Object.keys(n.boundVariables))Pn(t)&&ZS(e,n,t)}function jK(e,t){return e.closest(t.id,e=>e.type===`INSTANCE`)!==void 0}function MK(e){return e.styleRuns.find(e=>e.start===0)?.style.fontSize??e.fontSize}function NK(e,t){let n=MK({...e,...t});return n!==MK(e)&&e.derivedTextGlyphs?.[0]?.fontSize===n}function PK(e,t){return NK(e,t)?{...t,derivedLayout:e.derivedLayout,derivedTextGlyphs:e.derivedTextGlyphs}:t}function FK(e,t){let n=fw(e);for(let r of t){let t=Pw(e,r,n);yn(t)||e.updateNode(r.id,PK(r,t))}}function IK(e,t){for(let n of t){if(n.boundVariables.visible){let{visible:t}=jw(e,n);t!==void 0&&e.updateNode(n.id,{visible:t})}if(n.type!==`TEXT`)continue;let t=n.boundVariables.text;if(!t)continue;let r=Ba(e.resolveVariableForNode(n.id,t));r===void 0||r===n.text||e.updateNode(n.id,{text:r})}}function LK({properties:e,mainComponentId:t}){return e.type===`INSTANCE`&&t===null&&!!e.symbolData?.symbolID}function RK(e){return LK(e)?{componentId:null,componentScale:xH(e)}:{}}function zK(e){return Array.isArray(e)?e.length>0:e!==void 0}function BK(e,t,{properties:n}){let r=n.symbolData?.symbolID,i=Kx(e,t);r&&i&&!nU(wC(e,i),r)&&Lx(e,t,`componentId`,gs(r))}function VK(e,t,n,r){if(!LK(n))return;if(cs(t.id)){BK(e,t,n);return}let{properties:i,sourceComponentId:a}=n,o=WV(i),s=Mi([a,o?.symbolID]),c=({guidPath:e})=>{let[t,...n]=e?.guids??[];return n.length>0||!s.some(e=>nU(t,e))},l=vn({..._n(i,[...xC]),symbolData:vn({...o,symbolOverrides:o?.symbolOverrides?.filter(c)},zK),derivedSymbolData:i.derivedSymbolData&&KV(i).filter(c)},zK);t.source.fig.rawNodeFields={...t.source.fig.rawNodeFields,...mn(l,e=>DI(e,r))}}function HK(e,t,n,r){let i=r??new Map;if(!r)for(let t of e.getAllNodes())for(let e of t.componentPropertyDefinitions)i.set(e.id,e.type);for(let e of n){let n;e.componentPropertyDefinitions.forEach((r,a)=>{if(i.set(r.id,r.type),r.type!==`INSTANCE_SWAP`)return;let o=t.get(r.defaultValue);o&&(n??=[...e.componentPropertyDefinitions],n[a]={...r,defaultValue:o})}),n&&(e.componentPropertyDefinitions=n)}for(let e of n){let n;for(let r in e.componentPropertyAssignments){if(i.get(r)!==`INSTANCE_SWAP`)continue;let a=t.get(e.componentPropertyAssignments[r]);a&&(n??={...e.componentPropertyAssignments},n[r]=a)}n&&(e.componentPropertyAssignments=n)}}function UK(e,t){for(let n of t){if(n.type!==`COMPONENT`||!n.parentId||n.variantPropSpecs.length===0)continue;let t=e.getNode(n.parentId);if(t?.type!==`COMPONENT_SET`)continue;let r=new Map(t.componentPropertyDefinitions.map(e=>[e.id,e.name])),i={};for(let e of n.variantPropSpecs)i[r.get(e.propDefId)??e.propDefId]=e.value;e.updateNode(n.id,{componentPropertyValues:i})}}function WK(e){let t;do t=`0:${e.nextImportedId++}`;while(e.recordIds.has(t));return t}function GK(e,t){let n=!0,r=e,i={nextImportedId:1,recordIds:t},a=new eM(()=>{if(!n)return lm();let e=r??WK(i);return r=void 0,e});return n=!1,{graph:a,nextImportedId:i.nextImportedId}}function KK(e,t){let n=FI(e,J.documentId);return n&&!t.has(n)?n:e.guid&&Q(e.guid)}function qK(e,t){e.interactions.length>0&&(e.interactions=Xo(e.interactions,{target:t})),e.styleRuns.length>0&&(e.styleRuns=is(e.styleRuns,{variable:e=>e,style:e=>e,node:t}))}function JK(e,t){let n=e.getNode(e.rootId);if(!n||!t)return;n.source.format=`fig`,n.pluginData=t.pluginData?.map(e=>({pluginId:e.pluginID,key:e.key,value:e.value}))??[],n.source.fig.rawNodeFields={...n.source.fig.rawNodeFields,strokeJoin:t.strokeJoin,strokeWeight:t.strokeWeight},e.documentColorSpace=t.documentColorProfile===`DISPLAY_P3`?`display-p3`:`srgb`;let r=FI(t,J.enabledLibraries);for(let t of r??[])e.enabledLibraries.set(t.libraryId,t)}function YK(e){for(let t of e){if(t.pluginData&&t.pluginData.length>1){let e=new Map;for(let n of t.pluginData)e.set(`${n.pluginID}\0${n.key}\0${n.value}`,n);e.size<t.pluginData.length&&(t.pluginData=[...e.values()])}if(t.pluginRelaunchData&&t.pluginRelaunchData.length>1){let e=new Map;for(let n of t.pluginRelaunchData)e.set(`${n.pluginID}\0${n.command}\0${n.message}\0${n.isDeleted}`,n);e.size<t.pluginRelaunchData.length&&(t.pluginRelaunchData=[...e.values()])}}}function XK(e){let t=Lt(e);if(!t)return null;let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=n.getUint32(8,!0),i=12,a=[];for(;i<e.length&&!(i+4>e.length);){let t=n.getUint32(i,!0);if(i+=4,i+t>e.length)throw Error(`Corrupted .fig file: chunk at offset ${i-4} declares length ${t} but only ${e.length-i} bytes remain`);a.push(e.slice(i,i+t)),i+=t}return a.length<2?null:{schemaDeflated:a[0],dataRaw:$t(a[1]),version:r,kind:t}}function ZK(e){return as(e)&&!(e instanceof Uint8Array)}function QK(e,t,n){let r=XK(e);if(!r)throw Error(`Invalid fig-kiwi container`);let i=VM(KM(new DM(Se(r.schemaDeflated))),n);if(t)try{let e=gN(i.schema,r.dataRaw);e.length>0&&t(e)}catch(e){console.warn(`Failed to scan FIG page manifest; continuing with full decode:`,e)}if(!i.decodeMessage)throw Error(`The fig-kiwi schema has no Message`);let a=i.decodeMessage(r.dataRaw),o=a.nodeChanges;if(!Array.isArray(o)||o.length===0)throw Error(`No nodes found in .fig file`);let s=o;return YK(s),{nodeChanges:s,blobs:(Array.isArray(a.blobs)?a.blobs:[]).map(e=>{let t=ZK(e)?e.bytes:void 0;return t instanceof Uint8Array?t:new Uint8Array(Object.values(t??{}))}),figKiwiVersion:r.version,figSchemaDeflated:r.schemaDeflated,kind:r.kind}}function $K(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function eq(e){let t=$K(e);for(let n=e.byteLength-22;n>=0;n--)if(t.getUint32(n,!0)===101010256)return{entriesOnDisk:t.getUint16(n+8,!0),entryCount:t.getUint16(n+10,!0),size:t.getUint32(n+12,!0),offset:t.getUint32(n+16,!0),endRecordOffsetInTail:n};return null}function tq(e){let t=$K(e),n=new TextDecoder,r=[];for(let i=0;i+46<=e.byteLength;){if(t.getUint32(i,!0)!==33639248)return null;let a=t.getUint16(i+28,!0),o=i+46+a+t.getUint16(i+30,!0)+t.getUint16(i+32,!0);if(o>e.byteLength)return null;let s=i+46;r.push({name:n.decode(e.subarray(s,s+a)),method:t.getUint16(i+10,!0),compressedSize:t.getUint32(i+20,!0),size:t.getUint32(i+24,!0),localOffset:t.getUint32(i+42,!0)}),i=o}return r}function nq(e,t){if(t.byteLength<30)return null;let n=$K(t);return n.getUint32(0,!0)===67324752?e.localOffset+30+n.getUint16(26,!0)+n.getUint16(28,!0):null}function rq(e){let t=Math.max(0,e.byteLength-65557),n=eq(e.subarray(t));if(!n||n.offset+n.size>e.byteLength)return null;let r=n.offset+n.size,i=tq(e.subarray(n.offset,r));return i?{entries:i,complete:r===t+n.endRecordOffsetInTail&&i.length===n.entryCount&&n.entriesOnDisk===n.entryCount}:null}function iq(e,t){let n=oq(e,t);if(n===null)throw Error(`ZIP entry ${t.name} is not where the central directory places it`);return e.subarray(n,n+t.compressedSize)}function aq(e,t){return oq(e,t)!==null}function oq(e,t){let n=nq(t,e.subarray(t.localOffset,t.localOffset+30));return n===null||n+t.compressedSize>e.byteLength?null:n}function sq(e,t){let n=iq(e,t);if(t.method===0)return n;if(t.method===8)return Se(n,{out:new Uint8Array(t.size)});throw Error(`ZIP entry ${t.name} uses compression method ${t.method}`)}function cq(e){return zO(e)?.type===`image/png`}let lq=4294967294;function uq(e){let t=1+Math.ceil(e/7e3);return Math.ceil(e*9/8)+t*5}function dq(e){let t=new TextEncoder;return ru(e,({name:e,data:n,deflate:r})=>76+2*t.encode(e).byteLength+(r?uq(n.byteLength):n.byteLength)+16)+22}function fq(e){if(dq(e)>lq)throw Error(`This document takes more than 4 GB and cannot be saved as a .fig file. Remove some images or videos and save again.`);if(e.length>65534)throw Error(`This document has too many images and videos to be saved as a .fig file. Remove some and save again.`)}function pq(e){if(e>lq)throw Error(`This .fig file is larger than 4 GB and cannot be opened.`)}function mq(){return new Date(1980,0,1)}function*hq(e){let t=[],n=new Ve((e,n)=>{if(e)throw e;t.push(n)});for(let r of e){let e=r.deflate?new Be(r.name):new ze(r.name);e.mtime=mq(),n.add(e);let i=0;do{let n=Math.min(i+1048576,r.data.byteLength);e.push(r.data.subarray(i,n),n===r.data.byteLength),yield*t.splice(0),i=n}while(i<r.data.byteLength)}n.end(),yield*t.splice(0)}function gq(e){return new ReadableStream({pull(t){let n=e.next();n.done?t.close():t.enqueue(n.value)},cancel(){e.return?.()}},{highWaterMark:0})}function _q(e){return fq(e),gq(hq(e))}function vq(e){let t=e.toLowerCase();return t.endsWith(`.png`)||t.endsWith(`.jpg`)||t.endsWith(`.json`)}function yq(e){for(let t of[`canvas.fig`,`canvas`])if(e.some(([e])=>e===t))return t;let t=null;for(let[n,r]of e)vq(n)||t&&t.size>=r||(t={name:n,size:r});return t?.name??null}function bq(e){let t=yq(Object.entries(e).flatMap(([e,t])=>t?[[e,t.byteLength]]:[]));return t===null?null:e[t]??null}function xq(e,t,n){let r=Qt(e);if(!r)return null;let i=QK(e,t,n),a=r.slice(2).find(cq)??null;return{...i,images:[],videos:[],thumbnailPNG:a,metaJSON:null}}function Sq(e,t,n){pq(e.byteLength);let r=new Uint8Array(e),i=xq(r,t,n);if(i)return i;let a=Pq(r);if(!a?.readableInPlace())return Cq(r,t,n);let o=a.contents(`meta.json`);return{...QK(a.canvas(),t,n),images:a.images(),videos:a.videos(kq),thumbnailPNG:a.contents(`thumbnail.png`),metaJSON:o?new TextDecoder().decode(o):null}}function Cq(e,t,n){let r=[],i=0,a=Ue(e,{filter:({name:e,compression:t,originalSize:n})=>(t!==0&&(i+=n),Mq(i),Eq(e)?(r.push(e),!1):!0)}),o=bq(a);if(!o)throw Error(`No canvas data found in .fig file. Entries: ${Object.keys(a).join(`, `)}`);let s=a[`meta.json`];return{...QK(o,t,n),images:Dq(a),videos:Aq(r.map(t=>[t.slice(Tq.length),()=>Oq(e,t)]),kq),thumbnailPNG:a[`thumbnail.png`]??null,metaJSON:Object.hasOwn(a,`meta.json`)?new TextDecoder().decode(s):null}}let wq=`images/`,Tq=`videos/`;function Eq(e){return e.startsWith(Tq)&&e!==Tq}function Dq(e){return Object.entries(e).filter(([e])=>e.startsWith(wq)&&e!==wq).map(([e,t])=>[e.slice(7),t])}function Oq(e,t){return Ue(e,{filter:e=>e.name===t})[t]}function kq(e,t){console.warn(`[.fig] Video "${e}" could not be read, a save leaves it out:`,t)}function Aq(e,t){return e.flatMap(([e,n])=>{let[r,i]=iu(n);return i?[[e,i]]:(t?.(e,r),[])})}let jq=1024**3;function Mq(e){if(e>jq)throw Error(`This .fig file unpacks to more than 1 GB and cannot be opened.`)}function Nq(e){let t=XK(e);if(!t)throw Error(`Invalid fig-kiwi container`);return{schemaDeflated:t.schemaDeflated,dataRaw:t.dataRaw,figKiwiVersion:t.version,kind:t.kind}}function Pq(e){let t=rq(e);if(!t)return null;let{entries:n,complete:r}=t;Mq(ru(n,e=>e.method===0?0:e.size));let i=new Map(n.map(e=>[e.name,e])),a=t=>{let n=t===null?void 0:i.get(t);return n?sq(e,n):null},o=e=>n.filter(t=>t.name.startsWith(e)&&t.name!==e).map(t=>[t.name.slice(e.length),t]);return{contents:a,readableInPlace:()=>r&&n.every(t=>aq(e,t)),canvas(){let e=a(yq(n.map(e=>[e.name,e.size])));if(e)return e;throw Error(`No canvas data found in .fig file. Entries: ${n.map(e=>e.name).join(`, `)}`)},images:()=>o(wq).map(([t,n])=>[t,sq(e,n)]),videos:t=>Aq(o(Tq).map(([t,n])=>[t,()=>sq(e,n)]),t)}}function Fq(e){let t=new Uint8Array(e),n=Qt(t);if(n){let e=n.slice(2).find(cq)??null;return{...Nq(t),images:[],videos:[],thumbnailPNG:e,metaJSON:null}}let r=Pq(t);if(!r)throw Error(`Not a .fig file: neither a ZIP archive nor a fig-kiwi container`);let i=r.contents(`meta.json`);return{...Nq(r.canvas()),images:r.images(),videos:r.videos(),thumbnailPNG:r.contents(`thumbnail.png`),metaJSON:i?new TextDecoder().decode(i):null}}function Iq(e){return[{name:`canvas.fig`,data:e.canvasFig},{name:`thumbnail.png`,data:e.thumbnailPNG},{name:`meta.json`,data:new TextEncoder().encode(e.metaJSON),deflate:!0},...(e.images??[]).map(e=>({name:e.name,data:e.data})),...Array.from(e.videos??[],([e,t])=>({name:`videos/${e}`,data:t}))]}function Lq(e){return _q(Iq(e))}let Rq=new Set([`VISIBLE`,`TEXT_DATA`,`OVERRIDDEN_SYMBOL_ID`,`SLOT_CONTENT_ID`]);function zq(e){for(let t of e.componentPropDefs??[]){let e=t.varValue?.value;t.initialValue||!e||(t.initialValue=e.symbolIdValue?.guid?{guidValue:structuredClone(e.symbolIdValue.guid)}:structuredClone(e))}}function Bq(e){zq(e);let t=[];for(let n of e.parameterConsumptionMap?.entries??[]){let e=n.variableData?.value?.propRefValue?.defId;n.variableData?.dataType!==`PROP_REF`||!e||!n.variableField||Rq.has(n.variableField)&&t.push({defID:structuredClone(e),componentPropNodeField:n.variableField})}t.length?e.componentPropRefs=t:Reflect.deleteProperty(e,`componentPropRefs`)}let Vq=[`styleIdForFill`,`styleIdForStrokeFill`,`styleIdForText`,`styleIdForEffect`,`styleIdForGrid`];function Hq(e){return e.vectorData?.styleOverrideTable??[]}function Uq(e,t,n){let r=new Set;return JV(e,e=>{for(let i of[e,...e.textData?.styleOverrideTable??[],...Hq(e)])for(let e of Vq){let a=i[e];if(!a)continue;let o=a.guid?Q(a.guid):t(a);o&&n.has(o)&&r.add(o)}}),r}function Wq(e,t,n){for(let r of GV(e))n(r,[...t,...r.guidPath?.guids??[]]);for(let r of e.derivedSymbolData??[])n(r,[...t,...r.guidPath?.guids??[]])}function Gq(e){return(t,n,r)=>{let i=(t,i,a)=>{if(!t?.assetRef||t.guid)return;let o=e(t);if(!o){r?.({sourceId:n,field:i,key:t.assetRef.key,path:structuredClone(a)});return}t.guid=aM(o)},a=(e,t)=>{Bq(e);for(let n of rF(e))nP(n.variableData,e=>i(e,n.variableField??`unknown`,t));for(let[n,r]of[[`fillPaints`,e.fillPaints],[`strokePaints`,e.strokePaints]])for(let e of r??[])i(e.colorVar?.value?.alias,n,t);for(let n of e.effects??[])for(let e of NP(n))i(e,`effects`,t);for(let n of cL(e))i(n,`prototypeInteractions`,t);let n=e.variableModeBySetMap;for(let e of n?.entries??[])i(e.variableSetID,`variableModeBySetMap`,t);for(let n of Vq)i(e[n],n,t);for(let n of e.textData?.styleOverrideTable??[])a(n,t);for(let n of Hq(e))a(n,t);Wq(e,t,a)};a(t,[])}}function Kq(e){let t=Gq(OH(e));return(e,n)=>t(e,e.guid?Q(e.guid):`unknown`,n)}function qq(e,t){let n=new Map;for(let[r,i]of e.children){let a=i.flatMap(e=>{let t=KH(e);return e.type===`SYMBOL`&&t?[t]:[]}),o=e.sources.get(r);a.length>0&&o&&t(o)&&n.set(r,a)}return n}function Jq(e){let t=t=>{let n=e.header(t);return{id:t,name:n?.name??``,specs:n?mB(n):[],layerId:e.isBuilt(t)?e.layerOf().get(t):void 0}},n=n=>{let r=e.sets().get(n)??[];return r.every(e.isBuilt)?[]:r.map(t)};return{ofSetLayer(t){let r=e.layerOf();for(let i of e.sets().keys())if(r.get(i)===t)return n(i);return[]},bySetLayer(){let t=e.layerOf();return[...e.sets().keys()].flatMap(e=>{let r=t.get(e),i=r?n(e):[];return r&&i.length>0?[[r,i]]:[]})}}}function Yq(e,t,n,r=()=>!1,i=()=>!0){let a=n,o=new Map,s=e=>{if(e.mainComponentId===null){e.properties.type===`SYMBOL`&&o.set(e.sourceId,e);for(let t of e.children)s(t)}};for(let t of e)s(t);let c=[],l=new Set,u=new Set,d=e=>{let t=new Set,n=e;for(;n;){if(t.has(n))throw Error(`Cyclic source hierarchy at ${n}`);t.add(n);let e=a.get(n);if(!e)throw Error(`Missing source ancestor ${n}`);if(e.type===`CANVAS`)return n;n=YH(e)}throw Error(`Component ${e} has no source page`)},f=e=>{for(let t of oW(e))t.mainComponentId!==null&&p(t.mainComponentId),t.properties.type===`SYMBOL`&&i(t.sourceId)&&p(t.sourceId)},p=e=>{if(l.has(e))return;if(r(e)){l.add(e);return}if(u.has(e))throw Error(`Cyclic component dependency ${e}`);u.add(e);let n=a.get(e);if(!n?.parentIndex?.guid)throw Error(`Missing component parent ${e}`);let i=d(e),s=o.get(e)??t(e);for(let e of s.children)f(e);c.push({sourceId:e,parentSourceId:Q(n.parentIndex.guid),pageSourceId:i,occurrence:s}),l.add(e),u.delete(e)};for(let t of e)f(t);return c}var Xq=class{source;decode;constructor(e,t){this.source=e,this.decode=t}get size(){return this.source.size}get(e){let t=this.source.get(e);return t===void 0?void 0:this.decode(t)}has(e){return this.source.has(e)}keys(){return this.source.keys()}*values(){for(let e of this.source.values())yield this.decode(e)}*entries(){for(let[e,t]of this.source)yield[e,this.decode(t)]}forEach(e){for(let[t,n]of this.entries())e(n,t,this)}[Symbol.iterator](){return this.entries()}};function Zq(e,t,n){let r=new Set,i=e=>{e&&r.add(Q(e))},a=e=>{i(e.value?.guidValue),i(e.varValue?.value?.symbolIdValue?.guid)};return JV(e,(e,o)=>{i(WV(e)?.symbolID),i(o?.overriddenSymbolID);for(let i of e.componentPropDefs??[])if(i.type===`INSTANCE_SWAP`&&a({value:i.initialValue,varValue:i.varValue}),i.type===`INSTANCE_SWAP`||i.type===`SLOT`)for(let e of i.preferredValues?.instanceSwapValues??[]){if(!e.key)continue;let i=t?.({assetRef:{key:e.key,version:e.version}});if(!i){if(!n)throw Error(`Unresolved preferred component ${e.key}`);n(e.key);continue}r.add(i)}for(let t of e.componentPropAssignments??[])a(t)}),r}function Qq(e){let t=new Set;return JV(e,e=>{for(let n of ZL(e.prototypeInteractions))t.add(n)}),t}function $q(e){let t=new Set;return JV(e,e=>{for(let n of e.componentPropAssignments??[]){let e=YV(n.varValue?.value);e&&t.add(Q(e))}}),t}function eJ(e,t){for(let n of e??[])n.type===`PATTERN`&&n.sourceNodeId&&t.add(Q(n.sourceNodeId))}function tJ(e){let t=new Set;return JV(e,e=>{eJ(e.fillPaints,t),eJ(e.strokePaints,t),eJ(e.textDecorationFillPaints,t);for(let n of Hq(e))eJ(n.fillPaints,t);for(let n of e.textData?.styleOverrideTable??[])eJ(n.fillPaints,t),eJ(n.textDecorationFillPaints,t)}),t}function nJ(e,t){JV(e,e=>{for(let n of[e,...e.textData?.styleOverrideTable??[],...Hq(e)]){let e=[...n.fillPaints??[],...n.strokePaints??[],...n.textDecorationFillPaints??[],...n.effects??[]];for(let n of e)n.type===`CUSTOM`&&n.customEffectId&&t(n)}})}function rJ(e,t,n){let r=new Set;return nJ(e,e=>{let i=e.customEffectId?t(e.customEffectId):void 0;i&&n.has(i)&&r.add(i)}),r}function iJ(e,t){return{index:t,resolveReference:OH(e),ids:new Set(t.sources.keys()),pages:e.filter(e=>e.type===`CANVAS`)}}function aJ(e,t){if(t){for(let n of t)if(e.get(n)?.type!==`CANVAS`)throw Error(`Unknown page ${n}`)}}function oJ(e,t,n,r){for(let i of t){let t=new Set([i]),a=e.get(i),o=a?YH(a):void 0;for(;o!==void 0;){if(t.has(o))throw Error(`Cyclic source hierarchy at ${o}`);if(t.add(o),n.has(o))break;if(n.add(o),a=e.get(o),!a){r.add(o);break}o=YH(a)}}}function sJ(e){return!!e.styleType&&e.isSoftDeleted===!0}function cJ(e,t,n=e=>e,r=[]){let{resolveReference:i,ids:a}=e,{sources:o,children:s}=e.index,c=new Set,l=new Set,u=new Set,d=new Set,f=new Set,p=new Set,m=new Set,h=new Set;aJ(o,t);let g=new Set,_=e=>{let t=e,n=new Set;for(;t&&t.type!==`CANVAS`;){let e=YH(t);if(e===void 0||n.has(e))return!1;n.add(e),t=o.get(e)}return t?.internalOnly===!0},v=e=>{let t=e.type===`SYMBOL`?YH(e):void 0;if(t===void 0||g.has(t))return[];g.add(t);let r=o.get(t);return!r||_(r)||!xB(n(r))?[]:(s.get(t)??[]).flatMap(e=>e.type===`SYMBOL`?KH(e)??[]:[])},y=e.pages.filter(e=>t?t.has(KH(e)??``):e.internalOnly!==!0).flatMap(e=>KH(e)??[]);for(Kf(y,r);y.length;){let e=y.pop();if(!e||c.has(e))continue;let t=o.get(e);if(!t){p.has(e)?f.add(e):m.has(e)?h.add(e):d.add(e);continue}if(sJ(t))continue;c.add(e);let r=n(t),l=Zq(r,i,e=>u.add(e));for(let e of l)p.add(e);let g=$q(r);for(let e of g)m.add(e);let _=[...tJ(r)].filter(e=>a.has(e)),b=[...Qq(r)].filter(e=>o.get(e)?.type===`SYMBOL`);for(let t of s.get(e)??[]){let e=KH(t);e!==void 0&&y.push(e)}for(let e of[v(t),Uq(r,i,a),rJ(r,i,a),l,g,_,b])for(let t of e)y.push(t)}return oJ(o,c,l,d),{contentIds:c,ancestorIds:l,missingIds:d,missingComponentIds:f,missingSlotContentIds:h,externalPreferredKeys:u}}function lJ(e,t){let n=e.componentPropDefs;n&&(e.componentPropDefs=n.map(e=>{if(!e.parentPropDefId)return e;let n=Q(e.parentPropDefId);for(let r of t){let t=(r.componentPropDefs??[]).filter(e=>e.id&&Q(e.id)===n);if(t.length>1)throw Error(`Ambiguous parent property ${n}`);if(t.length===1)return{...structuredClone(t[0]),...e}}throw Error(`Missing parent property ${n}`)}))}function uJ(e){let t=new Map;for(let n of e.componentPropDefs??[])n.id&&n.parentPropDefId&&t.set(Q(n.id),Q(n.parentPropDefId));return t}function dJ(e){return Error(`Cyclic source hierarchy at ${KH(e)??`a record without an ID`}`)}function fJ(e,t){let n=new Set(e.flatMap(e=>e.type===`CANVAS`&&e.internalOnly&&e.guid?[Q(e.guid)]:[])),r=Ni(e,e=>e.parentIndex?Q(e.parentIndex.guid):``),i=e=>[t(e),...(e.guid?r[Q(e.guid)]??[]:[]).flatMap(i)];return[...n].flatMap(e=>(r[e]??[]).filter(e=>e.type===`FRAME`&&t(e).isSlotContent===!0).flatMap(i))}let pJ=[`guid`,`parentIndex`,`type`,`phase`,`name`,`internalOnly`,`key`,`version`,`styleType`,`isSoftDeleted`,`overrideKey`,`codeObjectType`,`componentPropDefs`,`variantPropSpecs`];function mJ(e,t){let n=Sq(e,void 0,{NodeChange:pJ}),r=xJ(n.nodeChanges);return{figKiwiVersion:n.figKiwiVersion,figSchemaDeflated:n.figSchemaDeflated,kind:n.kind,reader:TJ(r,t,hJ(r.records)),blobs:n.blobs,images:n.images,videos:n.videos,records:n.nodeChanges}}function hJ(e){return e.flatMap(e=>e.styleType&&!e.isSoftDeleted&&e.guid?[Q(e.guid)]:[])}function gJ(e,t,n){if(!t.styleType){MR(e,t,n),vJ(e,t,n);for(let r of Hq(t))MR(e,r,n);for(let r of[t,...t.textData?.styleOverrideTable??[],...Hq(t)])_J(e,r,n);for(let r of GV(t))gJ(e,r,n)}}function _J(e,t,n){for(let r of Vq){let i=CR(e,t[r],n);i?.isSoftDeleted&&(r===`styleIdForText`&&Object.assign(t,oF(t,i)),VW(t,r,t[r]),t[r]=void 0)}}function vJ(e,t,n){for(let r of t.textData?.styleOverrideTable??[])OR(e,r,n)}function yJ(e){return e.type===`VARIABLE`||e.type===`VARIABLE_SET`}function bJ(e){let t=FM(e);if(!t)throw Error(`Record header has no archive bytes to read it whole`);return YK([t]),t}function xJ(e){let t=JH(e),n=QH(t),r=Kq(t),i=wR(t),a=[],o=AU(e=>{let t=n.sources.get(e);return t&&YH(t)});for(let e of t){let t=bJ(e);r(t,e=>a.push(e)),o.add(t)}let s={reaching:o.reaching(),slotAssigners:o.slotAssigners()},c=new Map,l=new Xq(n.sources,e=>e.styleType?f(e):e),u=new Set,d=(e,t)=>{if(u.has(e))throw dJ(e);u.add(e);try{let a=bJ(e);r(a);let o=[];for(let r=n.sources.get(YH(e)??``);r;r=n.sources.get(YH(r)??``))o.push(t(r));return lJ(a,o),gJ(l,a,i),a}finally{u.delete(e)}},f=e=>{let t=c.get(e);return t||(t=d(e,f),c.set(e,t)),t},p=FH(t,bJ),m=TR(l,i);return{records:t,index:n,bindingDiagnostics:a,loopReferences:()=>s,scope:()=>{let e=new Map,t=n=>{let r=c.get(n)??e.get(n);if(r)return r;let i=d(n,t);return e.set(n,i),i};return t},shared:f,interpreterIndex:(e=f)=>{let{sources:n,children:r}=QH(t.filter(e=>!yJ(e))),i=new WeakMap;return{variables:p,textStyle:m,sources:new Xq(n,e),children:new Xq(r,t=>{let n=i.get(t);return n||(n=t.map(e),i.set(t,n)),n})}},variables:p,textStyle:m}}function SJ(e){let t=iJ(e.records,e.index),n=t.pages.toSorted(ZH).map(e=>{if(!e.guid)throw Error(`Page has no GUID`);return{id:Q(e.guid),name:e.name??``,position:e.parentIndex?.position??null,internalOnly:e.internalOnly===!0}});return{scene:t,resources:e.records.filter(yJ),recordIds:e.records.map(e=>e.guid&&Q(e.guid)),pages:n,pageIds:new Set(n.map(e=>e.id))}}function CJ(e){let t=e.scope();return qq(e.index,e=>xB(e)||xB(t(e)))}function wJ(e){let t,n,r,i,a=()=>(t??=UG({order:e.index,references:()=>e.loopReferences(),whole:()=>e.interpreterIndex(e.scope())}),t);return{records:e,get componentLoops(){return a()},droppedRecords:()=>t?.dropped()??new Set,get sourceInterpreter(){let t=a();return n??=HG({...e.interpreterIndex(),componentLoops:t}),n},get componentSetVariants(){return r??=CJ(e),r},get document(){return i??=SJ(e),i}}}function TJ(e,t,n=[]){let r=`sourceInterpreter`in e?e:wJ(e),{records:i,index:a,bindingDiagnostics:o}=r.records,s=i,c=r.records.scope(),{scene:l,resources:u,recordIds:d,pages:f,pageIds:p}=r.document,m=cJ(l,t,c,n);if(m.missingIds.size)throw Error(`Missing reachable sources: ${[...m.missingIds].join(`, `)}`);let h=s.filter((e,t)=>{if(yJ(e))return!1;if(e.type===`CANVAS`)return!0;let n=d[t];return n!==void 0&&(m.contentIds.has(n)||m.ancestorIds.has(n))}).map(c),g=r.sourceInterpreter,_=HG({...QH(h),variables:r.records.variables,textStyle:r.records.textStyle,componentLoops:r.componentLoops}),v,y;return{selectPages(e){return TJ(r,e)},selectComponents(e){return TJ(r,new Set,e)},get componentSetVariants(){return r.componentSetVariants},droppedRecords:r.droppedRecords,recordHeader(e){return a.sources.get(e)},savedChildIds(e){return(a.children.get(e)??[]).flatMap(e=>KH(e)??[])},get sourceRecords(){let e=s.map(c),t=structuredClone(e);return e.forEach((e,n)=>UW(e,t[n])),t},get recordIds(){return v??=new Set(d.filter(e=>e!==void 0)),v},get documentRecord(){let e=s.find(e=>e.type===`DOCUMENT`);return structuredClone(e&&c(e))},dependencyClosure:m,pages:f,get resources(){return structuredClone(u.map(c))},get slotContent(){return structuredClone(fJ(s,c))},bindingDiagnostics:o,motionPreset(e){let t=a.sources.get(e);if(t?.type!==`ANIMATION_PRESET_INSTANCE`)return;let n=c(t);y??=s.filter(e=>e.type===`CODE_COMPONENT`&&e.codeObjectType===`ANIMATION_PRESET`);let r=y.find(e=>UF(n,c(e)));return r?{instance:n,definition:c(r)}:void 0},keyframeTrack(e){let t=a.sources.get(e);if(t?.type!==`KEYFRAME_TRACK`)return;let n=(a.children.get(e)??[]).filter(e=>e.type===`KEYFRAME`);return{track:c(t),keyframes:n.map(c)}},propertyCopies(e){let t=a.sources.get(e);return t?uJ(t):new Map},readPage(e,t={}){if(!p.has(e))throw Error(`Unknown page ${e}`);let n=_.page(e,t);return n.children=n.children.filter(e=>e.properties.isSlotContent!==!0),n},planComponents(e,t={},n){return Yq(e,e=>g.component(e,t),a.sources,n,e=>m.contentIds.has(e))},readComponent:g.component}}function EJ(e,t,n){let r=e.get(t);r?r.push(n):e.set(t,[n])}function DJ(e,t,n,r){let i=new Set(n),a=t.filter(e=>r.has(e));if(a.length===0)return[...i,...t.filter(e=>!i.has(e))];let o=t=>e.getNode(t)?.source.orderKey??null,s=new Set(a),c=a.flatMap(e=>{let t=o(e);return t===null?[]:[{id:e,key:t}]}).sort((e,t)=>aj(e.key,t.key)),l=new Map,u=new Map,d=[],f=[...i].filter(e=>!s.has(e));for(let e of f){let t=o(e);if(t===null||c.length===0){d.push(e);continue}let n=0,r=c.length;for(;n<r;){let e=n+r>>1;aj(c[e].key,t)<0?n=e+1:r=e}n===0?EJ(l,c[0].id,e):EJ(u,c[n-1].id,e)}let p=e=>e.sort((e,t)=>aj(o(e)??``,o(t)??``)),m=[];for(let e of a)Kf(m,p(l.get(e)??[])),m.push(e),Kf(m,p(u.get(e)??[]));Kf(m,d);for(let e of t)!s.has(e)&&!i.has(e)&&m.push(e);return m}function OJ(e,t){return{type:`SHADER`,color:{...Ei},offset:{x:0,y:0},radius:0,spread:0,visible:t,shader:{image:e}}}function kJ(e){let t=new Map;for(let n of e){if(su(n.pluginData,J.shaderFrame)===void 0)continue;let e=n.fills.find(e=>e.type===`IMAGE`)?.imageHash;e&&t.set(e,n)}return t}function AJ(e,t){let n=kJ(t),r=new Set;for(let i of t){let t=GO(i),a=t.flatMap(e=>e.baked?[{shader:e,...e.baked}]:[]);if(a.length===0)continue;let o=[...i.effects],s=i.boundVariables;for(let{shader:e,index:t,visible:n}of a.sort((e,t)=>e.index-t.index)){let r=Math.min(t,o.length);o.splice(r,0,OJ(e.image,n)),s=Bn(s,r)}let c=a.map(({shader:e})=>n.get(e.image)).find(e=>e!==void 0);c&&r.add(c.id);let l=c?.boundVariables.opacity;l&&(s={...s,opacity:l});let u=c?c.opacity:a[0].opacity,d=t.map(({baked:e,...t})=>t);e.updateNode(i.id,{effects:o,boundVariables:s,...i.boundVariables.opacity?{}:{opacity:u},pluginData:qO(i,[...i.fills,...i.strokes],d,o)})}for(let t of r)e.deleteNode(t)}function jJ(e,t,n){let r=t.map(t=>Object.getOwnPropertyDescriptor(e,t));for(let r of t){let t=Reflect.get(e,r);if(typeof t!=`function`)throw Error(`No ${r} to record`);Object.defineProperty(e,r,{configurable:!0,value:(r,...i)=>(n(r),Reflect.apply(t,e,[r,...i]))})}return()=>t.forEach((t,n)=>{let i=r[n];i?Object.defineProperty(e,t,i):Reflect.deleteProperty(e,t)})}function MJ(e){let t=new Map;return{prior:t,stop:jJ(e,[`set`,`delete`],n=>{let r=n;if(t.has(r))return;let i=e.get(r);t.set(r,e.has(r)&&i!==void 0?{had:!0,value:i}:{had:!1})}),added:()=>[...t].flatMap(([e,t])=>t.had?[]:[e]),undo:()=>{for(let[n,r]of t)r.had?Map.prototype.set.call(e,n,r.value):Map.prototype.delete.call(e,n)}}}function NJ(e){let t=new Map;return{stop:jJ(e,[`add`,`delete`],n=>{let r=n;t.has(r)||t.set(r,e.has(r))}),undo:()=>{for(let[n,r]of t)r?Set.prototype.add.call(e,n):Set.prototype.delete.call(e,n)}}}function PJ(e,t){let n=e.images?void 0:t.images;return{...e,archiveImages:n,archiveVideos:t.videos}}function FJ({graph:e,components:t}){for(let[n,r]of t)e.getNode(r.materialized.root.id)||t.delete(n)}function IJ(e,t){let n=[t],r=e.getNode(t)?.parentId;for(;r&&r!==e.rootId;)n.unshift(r),r=e.getNode(r)?.parentId;return n}function LJ(e){let t=new Map;for(let n of e.getAllNodes())for(let e of n.componentPropertyDefinitions)t.set(e.id,e.type);return t}function RJ(e,t){let n=e.documentRecord,{recordIds:r}=e,i=GK(n&&KK(n,r),r),{graph:a}=i,o={graph:a,nextImportedId:i.nextImportedId,recordIds:r,sources:new Map,components:new Map,componentIds:new Map,savedSizeNodes:new Set,propertyCopies:t=>e.propertyCopies(t),keyframeTrack:t=>e.keyframeTrack(t),motionPreset:t=>e.motionPreset(t)};JK(a,n);for(let[e,n]of t.images??[])a.images.set(e,n.slice());for(let[e,n]of t.archiveImages??[])a.images.set(e,n);a.videos=new Map(t.archiveVideos),a.applyImportedStateDuring(()=>BH(a,e.resources,{onUnsupported:t.onUnsupportedResource,onUnsupportedExpression:t.onUnsupportedVariableExpression,onUnsupportedType:t.onUnsupportedVariableType}),()=>WK(o));for(let e of a.getPages())a.deleteNode(e.id);return o}function zJ(e,t){e.preserveSourceMetadataDuring(()=>{for(let[n,r]of t){let t=e.getNode(n);if(!t)continue;let i=new Set(FV(e,t).flatMap(e=>e.source.editedFields)),a={};t.width!==r.width&&!i.has(`width`)&&(a.width=r.width),t.height!==r.height&&!i.has(`height`)&&(a.height=r.height),Object.keys(a).length>0&&e.updateNode(n,a)}})}function BJ(e,t,n,r,i={edited:!1}){for(let t of e.bindingDiagnostics){if(!n.onUnresolvedBinding)throw Error(`Unresolved binding ${t.sourceId}: ${t.field}`);n.onUnresolvedBinding(t)}let a=i.onProgress?{...n,onProgress:i.onProgress}:n,o=e.pages.map(t=>e.readPage(t.id,a)),s=r??RJ(e,n);FJ(s);let c=e.planComponents(o,a,e=>s.components.has(e));return s.graph.applyImportedStateDuring(()=>HJ(o,c,t,s,i),()=>WK(s))}function VJ(e,t){return e.children.flatMap(e=>e.properties.type===`SYMBOL`?[]:e.mainComponentId===null?VJ(e,t):t.get(e)?.id??[])}function HJ(e,t,n,r,i){let a=MJ(r.graph.nodes),o={has:e=>a.prior.get(e)?.had!==!1,created:()=>a.added().flatMap(e=>r.graph.getNode(e)??[])};try{return UJ(e,t,n,r,i,o)}finally{a.stop()}}function UJ(e,t,n,r,{edited:i,onProgress:a,loadedPageIds:o},s){let{graph:c,sources:l,components:u,savedSizeNodes:d,componentIds:f}=r,p=new Map,m=PV(),h=new Set,g=new Map,_=e=>{for(let[t,r]of e)VK(c,r,t,n),m.add(r,t.properties),t.derivedSize&&(d.add(r.id),g.set(r.id,{width:r.width,height:r.height})),t.derivedPlacement&&h.add(r.id),t.layoutScale!==void 0&&p.set(r.id,t.layoutScale)},v=({sourceId:e})=>c.isEntityIdTaken(e)?void 0:e,y=[],b=(e,t)=>{let n=gI(e,r.keyframeTrack),i=II(e,t);i&&(n[Ky]=i);let a=YF(e,r.motionPreset);return{...Object.keys(n).length>0&&{keyframeTracks:n},...a.length>0&&{motionPresets:a}}},x=new Map,S=(e,t,r)=>{if(e.mainComponentId!==null||PF.has(e.properties.type??``))return;let i=l.get(e.sourceId);if(i){let t=IN(e.properties);t&&x.set(e.sourceId,t);for(let n of e.children)S(n,i,t);return}let{nodeType:a,props:o,grid:s}=oB(e.properties,n,`source`,r);if(s&&x.set(e.sourceId,s),Object.assign(o,b(e.properties,o.vectorNetwork??null)),Object.assign(o,RK(e)),a===`DOCUMENT`||a===`VARIABLE`)throw Error(`Unsupported scene type ${a}`);let u=v(e),d=u?c.createNodeWithId(u,a,t,o):c.createNode(a,t,o);l.set(e.sourceId,d.id),VK(c,d,e,n),d.type===`COMPONENT`&&f.set(e.sourceId,d.id),MV(c,d,e.properties,n),m.add(d,e.properties),d.type===`SLIDE`&&y.push(e.properties);for(let t of e.children)S(t,d.id,s)};for(let t of e)S(t,c.rootId);let C=new Set,ee=(e,t)=>{let{records:n,hidden:r}=mK(e,t);for(let[e,t]of n)l.has(e)||l.set(e,t);for(let[e,t]of r){let n=c.getNode(e);n&&(n.source.fig.hiddenSlotAssignments=structuredClone(t))}},w=e=>{i&&hK(e.occurrence,c,u);let t=f.get(e.sourceId),r=t!==void 0&&!c.getNode(t)&&o?.has(e.pageSourceId)===!0,a=l.get(e.parentSourceId),s=r?ow(c).id:a;if(!s)throw Error(`Unmaterialized component parent ${e.parentSourceId}`);let d=new Map,p=[],m=[],h=(e,t)=>{let n=l.get(e.sourceId),r=n?c.getNode(n):void 0,i=r?.parentId===t?r:void 0;i?d.set(e,i):r||m.push(e);let a=i&&e.properties.type===`SYMBOL`?u.get(e.sourceId):void 0;if(a)p.push([e,a]);else if(e.mainComponentId===null)for(let t of e.children)h(t,i?.id)};h(e.occurrence,s);let g=nK(c,s,e.occurrence,f,{blobs:n,motion:b,parentGrid:x.get(e.parentSourceId),sourceChildren:yK(e.occurrence,u),existingNodes:d,recordId:v});_(g.nodes);for(let e of m){let t=g.nodes.get(e);t&&l.set(e.sourceId,t.id)}if(r&&a&&(g.root.deletedFrom=IJ(c,a)),i){IV(c,g);for(let t of VJ(e.occurrence,g.nodes))C.add(t)}let y=new Map(g.nodes);for(let[e,t]of p)for(let[n,r]of _K(e,t))y.set(n,r);let S={root:g.root,nodes:y};ee(e.occurrence,g.nodes),u.set(e.sourceId,{occurrence:e.occurrence,materialized:S}),f.set(e.sourceId,S.root.id),l.set(e.sourceId,S.root.id)};for(let e of t)a?.(),u.has(e.sourceId)||w(e);let te=e=>{if(e.properties.type===`SYMBOL`)return;let t=l.get(e.sourceId);if(!t)throw Error(`Missing source container ${e.sourceId}`);let r=[];for(let o of e.children){if(PF.has(o.properties.type??``))continue;if(i&&hK(o,c,u),o.mainComponentId!==null&&!l.has(o.sourceId)){a?.();let r=nK(c,t,o,f,{blobs:n,motion:b,parentGrid:x.get(e.sourceId),sourceChildren:yK(o,u),recordId:v});_(r.nodes),ee(o,r.nodes),i&&(IV(c,r),r.root.componentId&&C.add(r.root.id)),l.set(o.sourceId,r.root.id)}else o.mainComponentId===null&&o.properties.type!==`SYMBOL`&&te(o);let s=l.get(o.sourceId);if(!s)throw Error(`Missing assembled child ${o.sourceId}`);c.getNode(s)?.parentId===t&&r.push(s)}let o=c.getNode(t);o&&(o.childIds=DJ(c,o.childIds,r,s))};for(let t of e)te(t);let T=new Map([...f].map(([e,t])=>[t,e]));UV(c,s.created(),e=>r.propertyCopies(T.get(e.id)??e.id));for(let e of C)c.syncInstance(e);C.size>0&&zJ(c,g);let ne=e=>l.get(e);m.link(c,ne);for(let e of y)nR(c,e,ne);for(let e of s.created())qK(e,e=>l.get(e)??e);let E=s.created();r.definitionTypes??=LJ(c),HK(c,l,E,r.definitionTypes),iK(c,E),c.preserveSourceMetadataDuring(()=>{UK(c,E),kK(c,{sizes:d,placements:h},E,p),FK(c,E),AK(c,E),bK(c,E),IK(c,E),AJ(c,E)});for(let e of E)e.type===`INSTANCE`&&!cs(e.id)&&Fx(c,e);return r}function WJ(e){let t=KM(new DM(Se(e))),n=fN(t,pN);return n?{schema:n,deflated:xe(qM(n))}:{schema:t,deflated:e}}let GJ=new Set([`VARIABLE`,`VARIABLE_SET`]);function KJ(e){return e?Q(e):void 0}function qJ(e){return{id:KJ(e.guid),parent:KJ(e.parentIndex?.guid),type:e.type,deleted:e.phase===`REMOVED`,parentIndex:e.parentIndex,value:e}}let JJ=e=>!!e.type&&GJ.has(e.type);function YJ(e){let t=new Map;for(let n of e){if(!n.id)continue;let e=t.get(n.id);(!e||e.deleted||!n.deleted)&&t.set(n.id,n)}return e.filter(e=>!e.id||t.get(e.id)===e)}function XJ(e){return(e??[]).map(Q).join(`/`)}function ZJ(e,t){let n=new Set(t.removed.map(XJ)),r=e.filter(e=>!n.has(XJ(e.guidPath?.guids))),i=new Map(r.map((e,t)=>[XJ(e.guidPath?.guids),t]));for(let e of t.entries){let t=XJ(e.path),n=i.get(t),a={...n===void 0?{guidPath:{guids:e.path}}:r[n],...structuredClone(e.set)};for(let t of e.unset)Reflect.deleteProperty(a,t);n===void 0?(i.set(t,r.length),r.push(a)):r[n]=a}return r}function QJ(e,t){let n={...e,...structuredClone(t.set)};for(let e of t.unset)Reflect.deleteProperty(n,e);e.type===`CODE_INSTANCE`&&t.unset.includes(`fillPaints`)&&(n.fillPaints=[]);let r=WV(n);return t.symbolOverrides&&r&&(n.symbolData={...r,symbolOverrides:ZJ(r.symbolOverrides??[],t.symbolOverrides)}),t.derivedSymbolData&&(n.derivedSymbolData=ZJ(KV(n),t.derivedSymbolData)),n}function $J(e,t,n){let r=new Map;for(let t of e){if(!t.id||!t.parent)continue;let e=r.get(t.parent)??[];e.push(t.id),r.set(t.parent,e)}let i=new Set,a=t.map(Q);for(let e=a.pop();e!==void 0;e=a.pop())if(!(i.has(e)||n.has(e))){i.add(e);for(let t of r.get(e)??[])a.push(t)}return i}function eY(e,t){let n=[],r=new Set,i=new Map,a=n=>!!n&&!r.has(n)&&e.has(n)&&!t.has(n),o=e=>{if(a(e.parent)){i.set(e.parent,[...i.get(e.parent)??[],e]);return}if(n.push(e),!e.id)return;r.add(e.id);let t=i.get(e.id)??[];i.delete(e.id);for(let e of t)o(e)};return{emit:o,emitted:e=>r.has(e),finish(){for(let e of i.values())for(let t of e)n.push(t);return n}}}function tY(e,t){let n=new Map;for(let r of e){let e=r.parentIndex?.position,i=JJ(r)&&!(r.id&&t.has(r.id));!r.parent||!e||i||e>(n.get(r.parent)??``)&&n.set(r.parent,e)}return n}function nY(e,t){let n=tY(e,t);for(let r of e){if(!JJ(r)||r.value instanceof Uint8Array)continue;let e=r.value,i=r.id?t.get(r.id):void 0;if(i)e.parentIndex=structuredClone(i);else if(r.parent&&e.parentIndex){let t=lj(n.get(r.parent)??null,null);e.parentIndex={...e.parentIndex,position:t},n.set(r.parent,t)}r.parentIndex=e.parentIndex,r.parent=KJ(e.parentIndex?.guid)}}function rY(e,t,n,r){let i=new Map((t.fields??[]).map(e=>[Q(e.guid),e])),a=[...i].flatMap(([e,t])=>`parentIndex`in t.set?[e]:[]),o=$J(e,t.removed,new Set([...n.keys(),...a]));for(let t of e){if(!t.id||n.has(t.id)||o.has(t.id))continue;let e=i.get(t.id);e&&n.set(t.id,qJ(QJ(r(t.value),e)))}return o}function iY(e,t,n){let r=YJ(e),i=new Map;for(let e of t.records){let t=qJ(e);t.id&&i.set(t.id,t)}let a=rY(r,t,i,n),o=new Set(r.flatMap(e=>e.id??[])),s=new Map,c=eY(i,o);for(let e of r){if(e.id&&a.has(e.id))continue;let n=e.id?i.get(e.id):void 0;if(t.replaceVariables&&JJ(e)){e.id&&s.set(e.id,e.parentIndex),n&&c.emit(n);continue}c.emit(n??e)}for(let e of i.values())e.id&&!c.emitted(e.id)&&!o.has(e.id)&&c.emit(e);let l=c.finish();return t.replaceVariables&&nY(l,s),l}function aY(e){try{QH(JH(e))}catch(e){throw Error(`The saved file would not open again: ${tn(e)}`,{cause:e})}}function oY({variableField:e,variableData:t}){return e===`TEXT_DATA`&&t?.dataType===`PROP_REF`&&t.resolvedDataType===`STRING`}function sY(e){return e?.entries?.some(oY)??!1}function cY(e){let t=e.parameterConsumptionMap?.entries?.map(e=>oY(e)?{...e,variableData:{...e.variableData,resolvedDataType:`TEXT_DATA`}}:e);return{...e,parameterConsumptionMap:{...e.parameterConsumptionMap,entries:t}}}let lY=new Set([`symbolData`,`componentPropAssignments`,`componentPropDefs`]);function uY(e,t,n,r){let{schema:i}=e,a=()=>o.type===`TEXT`||o.type===`TEXT_PATH`,o={id:void 0,parent:void 0,type:void 0,parentIndex:void 0};for(let e=n.readVarUint();e!==0;e=n.readVarUint()){let s=t.byId[e];if(!s)throw Error(`Attempted to parse invalid message`);let c=s.isArray?``:s.name;if(c===`guid`)o.guid=i.read(s,n),o.id=KJ(o.guid);else if(c===`parentIndex`){let e=i.read(s,n);o.parentIndex=e,o.parent=KJ(e?.guid)}else c===`type`?o.type=s.definition?.names[n.readVarUint()]:c===`phase`?o.deleted=s.definition?.names[n.readVarUint()]===`REMOVED`:c===`parameterConsumptionMap`&&a()?o.bindsPropertyTextAsString=sY(i.read(s,n)):r&&lY.has(s.name)?Object.assign(o,{[s.name]:i.read(s,n)}):i.skip(s,n)}return o}function dY(e,t,n=!1){let{schema:r}=e,i=r.definition(`Message`).byId,a=new DM(t),o={parts:[],records:[],blobs:[],hasBlobs:!1};for(;;){let s=a.offset,c=a.readVarUint();if(c===0)break;let l=i[c];if(!l)throw Error(`Attempted to parse invalid message`);let u=l.name===`nodeChanges`&&l.isArray,d=l.name===`blobs`&&l.isArray;if(!u&&!d){r.skip(l,a),o.parts.push({kind:`bytes`,bytes:t.subarray(s,a.offset)});continue}let f=l.definition;if(!f)throw Error(`Kiwi ${l.name} holds no messages`);let p=f.name,m={...l,isArray:!1};for(let i=a.readVarUint();i>0;i--){let i=a.offset;if(u){let r=uY(e,f,a,n);o.records.push({...r,value:t.subarray(i,a.offset)})}else r.skip(m,a),o.blobs.push(t.subarray(i,a.offset))}o.hasBlobs||=d,o.parts.push({kind:u?`records`:`blobs`,fieldId:c,type:p})}if(o.records.length===0)throw Error(`No nodes found in .fig file`);return o}function fY(e){return VM(KM(new DM(Se(e))))}function pY(e){let t=Fq(e);return YJ(dY(fY(t.schemaDeflated),t.dataRaw,!0).records).filter(e=>!e.deleted).map(e=>({guid:e.guid,parentIndex:e.parentIndex,type:e.type,symbolData:e.symbolData,componentPropAssignments:e.componentPropAssignments,componentPropDefs:e.componentPropDefs}))}function*mY(e,t){let n=new Set;for(let r=e.get(t);r;){let t=KJ(r.guid);if(!t||n.has(t))return;n.add(t),yield[t,r];let i=KJ(r.parentIndex?.guid);r=i?e.get(i):void 0}}function hY(e,t,n){for(let[r,i]of mY(e,t))if(i.type===n)return r}function gY(e){let t=new Map;for(let n of e){let e=KJ(n.guid);e&&t.set(e,n)}return t}function _Y(e){let t=new Map;for(let n of e){let e=KJ(n.guid),r=KJ(n.parentIndex?.guid);if(!e||!r||n.type!==`SYMBOL`)continue;let i=t.get(r);i?i.push(e):t.set(r,[e])}return t}function vY(e){let t=new Map,n=new Map,r=_Y(e),i=()=>void 0;for(let a of e){let e=KJ(a.guid),o=a.type===`INSTANCE`;if(!e||!o&&!a.componentPropDefs)continue;let s=o||a.type===`SYMBOL`?[e]:r.get(e)??[];for(let e of Zq(a,void 0,i)){let n=t.get(e)??[];Kf(n,s),t.set(e,n)}if(o)for(let t of $q(a)){let r=n.get(t)??[];r.push(e),n.set(t,r)}}return{byId:gY(e),usersOf:t,slotUsers:n}}function yY({byId:e,usersOf:t,slotUsers:n},r){let i=(t,n)=>hY(e,t,n),a=new Set,o=new Set,s=[...r],c=new Set,l=[];for(;s.length>0||l.length>0;){let r=s.pop();if(r!==void 0){if(o.has(r))continue;o.add(r);for(let e of t.get(r)??[])l.push(e);continue}let u=l.pop();if(u===void 0||c.has(u))continue;c.add(u);let d=i(u,`CANVAS`);d&&a.add(d);let f=i(u,`SYMBOL`);if(f&&s.push(f),n.size!==0)for(let[t]of mY(e,u))for(let e of n.get(t)??[])l.push(e)}return[...a]}let bY=new WeakMap;function xY(e){let t=bY.get(e);return t||(t=vY(pY(e)),bY.set(e,t)),t}function SY(e,t){return yY(xY(e),t)}function CY(e,t){let{byId:n}=xY(e);return t.map(e=>hY(n,e,`CANVAS`))}function wY(e){return`sessionID`in e&&`localID`in e&&typeof e.sessionID==`number`&&typeof e.localID==`number`}function TY(e){let t=0,n=e=>{if(!(!e||typeof e!=`object`||ArrayBuffer.isView(e))){if(Array.isArray(e)){for(let t of e)n(t);return}wY(e)&&(e.sessionID===0||e.sessionID===1)&&(t=Math.max(t,e.localID));for(let t of Object.values(e))n(t)}};return n(e),t}function EY(e){let t=e.records.flatMap(e=>KJ(e.guid)??[]);return{recordIds:t,repeatsRecords:new Set(t).size<t.length,blobCount:e.blobs.length,nextLocalId:TY(e.records)+1,imageHashes:[...e.imageHashes],documentId:KJ(e.records.find(e=>e.type===`DOCUMENT`)?.guid)??null,slotContent:DY(e.slotContent,e.blobs),unreadVariables:OY(e.resources),duplicateResources:kH(e.records)}}function DY(e,t){let n=new Map,r=[];return{records:e.map(e=>wI(e,e=>{let i=n.get(e);return i===void 0?(n.set(e,r.length),r.push(t[e]??new Uint8Array),r.length-1):i})),blobs:r}}function OY(e){let t=OH(e),n=IH(e);return e.filter(e=>e.type===`VARIABLE`&&!HH(e.variableResolvedType)).map(e=>{let r=LH(e,t,n);return r?{record:e,collectionId:r}:{record:e}})}function kY(e){let t=new DM;return t.writeVarUint(e),t.toUint8Array().slice()}function AY(e,t,n){let r=new DM;return e.schema.encode(e.schema.definition(t),n,r),r.toUint8Array().slice()}function jY(e){let t=0;for(let n of e)t+=n.byteLength;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.byteLength;return n}function MY(e,t,n){let r=VM(e),{schema:i}=r,a=dY(r,t),o=a.parts.find(e=>e.kind===`records`);if(o?.kind!==`records`)throw Error(`The archive has no records`);let s=o.type,c=e=>i.decode(i.definition(s),new DM(e)),l=iY(a.records.map(e=>e.bindsPropertyTextAsString?{...e,value:AY(r,s,cY(c(e.value)))}:e),n,c);aY(l.map(({id:e,type:t,deleted:n,parentIndex:r})=>({guid:e===void 0?void 0:aM(e),type:t,phase:n?`REMOVED`:void 0,parentIndex:r})));let u=e=>[...a.blobs,...n.blobs.map(t=>AY(r,e,{bytes:t}))],d=[],f=(e,t)=>{d.push(kY(e),kY(t.length));for(let e of t)d.push(e)};for(let e of a.parts)e.kind===`bytes`?d.push(e.bytes):e.kind===`blobs`?f(e.fieldId,u(e.type)):f(e.fieldId,l.map(t=>t.value instanceof Uint8Array?t.value:AY(r,e.type,t.value)));if(!a.hasBlobs&&n.blobs.length>0){let e=i.definition(`Message`).fields.find(e=>e.name===`blobs`);if(!e?.definition)throw Error(`The archive schema has no blobs`);f(e.id,u(e.definition.name))}return d.push(kY(0)),jY(d)}function NY(e,t,n,r){let i=Fq(e),a=WJ(i.schemaDeflated),o=MY(a.schema,i.dataRaw,t),s=new Set(i.images.map(([e])=>e));return Lq({canvasFig:en(a.deflated,o,i.figKiwiVersion,r,n.kind??i.kind),thumbnailPNG:n.thumbnailPNG,metaJSON:n.metaJSON,images:[...i.images.map(([e,t])=>({name:`images/${e}`,data:t})),...n.images.filter(e=>!s.has(e.name.replace(/^images\//,``)))],videos:i.videos})}function PY(e){let t=[],n=(r,i)=>{let a=e.materialized.nodes.get(r);if(!a&&i.length>0)return;if(!a)throw Error(`Missing checkpoint occurrence`);t.push({path:i,nodeId:a.id,mainComponentId:r.mainComponentId});let o=new Set;for(let e of r.children){if(o.has(e.sourceId))throw Error(`Ambiguous checkpoint child ${e.sourceId}`);o.add(e.sourceId),n(e,[...i,e.sourceId])}};return n(e.occurrence,[]),{rootId:e.materialized.root.id,nodes:t}}function FY(e,t,n){let r=e.getNode(n.rootId);if(!r)throw Error(`Missing resumed component ${n.rootId}`);let i=new Map,a=(t,n)=>{i.set(n.join(`/`),t);for(let r of e.getChildren(t.id)){let e=r.source.id;e&&a(r,[...n,e])}};a(r,[]);let o=new Map;for(let r of n.nodes){let n=t;for(let e of r.path){let t=n.children.filter(t=>t.sourceId===e);if(t.length!==1)throw Error(`Invalid checkpoint source path ${e}`);n=t[0]}let a=e.getNode(r.nodeId)??i.get(r.path.join(`/`));if(a){if(o.has(n)||n.mainComponentId!==r.mainComponentId)throw Error(`Invalid checkpoint occurrence ${r.nodeId}`);o.set(n,a)}}let s=e=>{if(o.has(e))for(let t of e.children)s(t)};if(s(t),o.get(t)!==r)throw Error(`Invalid checkpoint root`);return{occurrence:t,materialized:{root:r,nodes:o}}}function IY(e,t,n){let{graph:r}=e,i=new Map,a=new Set([r.rootId,...r.getPages(!0).map(e=>e.id)]);for(let n of[...t.contentIds,...t.ancestorIds]){let t=e.sources.get(n);t&&a.add(t)}for(let e of a){let t=r.getNode(e);t&&i.set(t,structuredClone(t))}let o=MJ(r.nodes),s=[MJ(e.sources),MJ(e.components),MJ(e.componentIds)],c=[NJ(e.savedSizeNodes),NJ(r.connectorIds)],l=[o,...s,...c],u=e.nextImportedId;r.withBufferedEvents(()=>{try{n()}catch(t){for(let e of l)e.stop();for(let[e,t]of o.prior){if(t.had)continue;let n=r.nodes.get(e);n?.componentId&&r.instanceIndex.get(n.componentId)?.delete(e)}for(let e of l)e.undo();for(let[e,t]of i)if(e.componentId&&r.instanceIndex.get(e.componentId)?.delete(e.id),Object.assign(e,t),e.type===`INSTANCE`&&e.componentId){let t=r.instanceIndex.get(e.componentId)??new Set;t.add(e.id),r.instanceIndex.set(e.componentId,t)}e.nextImportedId=u;for(let[e,t]of r.instanceIndex)t.size||r.instanceIndex.delete(e);throw r.clearAbsPosCache(),r.sharedStyleIndex.invalidate(),t}finally{for(let e of l)e.stop()}})}function LY(e,t,n){let r=new Map(n.map((e,t)=>[e,t])),i=new Set(t),a=new Set(e),o=new Set(t.filter(e=>!a.has(e))),s=[],c=0;function l(e){for(;c<e;){let e=n[c];r.get(e)===c&&o.delete(e)&&s.push(e),c++}}for(let t of e)i.has(t)&&(l(r.get(t)??-1),s.push(t));let u=[],d=c-1;for(let e of o){let t=r.get(e);t===void 0?u.push({id:e,after:d}):d=Math.max(d,t)}for(let{id:e,after:t}of u)l(t+1),s.push(e);return l(n.length),s}function RY(e,t,n,r){let i=[...new Set(n)].flatMap(t=>{let n=e.graph.getNode(e.sources.get(t)??``);return n&&n.childIds.length>0?[{sourceId:t,layer:n,previous:[...n.childIds]}]:[]});r();for(let{sourceId:n,layer:r,previous:a}of i){let i=t.savedChildIds(n).flatMap(t=>e.sources.get(t)??[]);i.length>0&&(r.childIds=LY(a,r.childIds,i))}}function zY(e,t,n){let{graph:r,checkpoint:i}=e,a=new Map;for(let[e,o]of i.components)r.getNode(o.rootId)&&a.set(e,FY(r,t.readComponent(e,n),o));return{graph:r,nextImportedId:i.nextImportedId??HY(r),recordIds:t.recordIds,components:a,sources:new Map(i.sources),componentIds:new Map(i.componentIds),savedSizeNodes:new Set(i.savedSizeNodeIds),propertyCopies:e=>t.propertyCopies(e),keyframeTrack:e=>t.keyframeTrack(e),motionPreset:e=>t.motionPreset(e)}}function BY(e,t={},n){let r=mJ(e,new Set),i=PJ(t,r),a=n?zY(n,r.reader,i):BJ(r.reader,r.blobs,i);a.graph.figKiwiVersion=r.figKiwiVersion,n||(a.graph.documentKind=r.kind),a.graph.figSchemaDeflated=r.figSchemaDeflated;let o=new Set(n?.checkpoint.loadedPageIds),s=VY(a.graph,n!==void 0),c,l=Jq({sets:()=>r.reader.componentSetVariants,layerOf:()=>a.sources,isBuilt:e=>a.components.has(e),header:e=>r.reader.recordHeader(e)}),u=e=>{let t=new Set;for(let n=e;n!==void 0&&!t.has(n);){t.add(n);let e=r.reader.recordHeader(n);if(e?.type===`CANVAS`)return n;n=e&&YH(e)}},d=(e,t)=>t!==void 0&&!a.graph.getNode(t)&&!o.has(u(e)??``),f,p=e=>(f??=new Set(r.reader.slotContent.flatMap(e=>KH(e)??[])),f.has(e)),m=({contentIds:e,ancestorIds:t})=>[...e].some(e=>d(e,a.componentIds.get(e)))||[...t].some(e=>d(e,a.sources.get(e))&&!p(e));return{checkpoint(){return structuredClone({nextImportedId:a.nextImportedId,sources:[...a.sources],componentIds:[...a.componentIds],savedSizeNodeIds:[...a.savedSizeNodes],loadedPageIds:[...o],components:[...a.components].map(([e,t])=>[e,PY(t)]),savedVariants:l.bySetLayer(),droppedRecordIds:Bi([...n?.checkpoint.droppedRecordIds??[],...r.reader.droppedRecords()])})},savedVariants(e){return l.ofSetLayer(e)},layerOf(e){return a.sources.get(e)},loadComponents:(e,t=()=>void 0,n)=>{let c=e.filter(e=>!a.components.has(e));if(c.length===0)return!0;let l=r.reader.selectComponents(c);return m(l.dependencyClosure)?!1:(IY(a,l.dependencyClosure,()=>{RY(a,l,l.dependencyClosure.ancestorIds,()=>BJ(l,r.blobs,i,a,{edited:s.edited,onProgress:n,loadedPageIds:o})),t()}),!0)},graph:a.graph,graphPageId(e){return r.reader.pages.some(t=>t.id===e)?a.sources.get(e):void 0},pages:r.reader.pages,archiveRecordInfo(){return c??=EY({records:r.records,resources:r.reader.resources,slotContent:r.reader.slotContent,blobs:r.blobs,imageHashes:r.images.map(([e])=>e)}),c},loadPage(e,t){if(o.has(e))return;let n=r.reader.selectPages(new Set([e])),{contentIds:c,ancestorIds:l}=n.dependencyClosure,u=r.reader.pages.find(t=>t.id===e)?.internalOnly;if(u&&m(n.dependencyClosure))throw Error(`Page ${e} nests a component that was deleted after the file opened`);let d=u?[...c,...l]:[];IY(a,n.dependencyClosure,()=>RY(a,n,d,()=>{BJ(n,r.blobs,i,a,{edited:s.edited,onProgress:t,loadedPageIds:o}),o.add(e)}))},get loadedPageIds(){return new Set(o)}}}function VY(e,t){let n=t;if(n)return{edited:n};let r=()=>!e.isApplyingImportedState&&!e.isApplyingDerivedLayout,i=()=>{r()&&(n=!0,a())},a=e.observeNodeChanges({before:i,created:i});return{get edited(){return n}}}function HY(e){let t=3,n=[...e.nodes.keys(),...e.variables.keys(),...e.variableCollections.keys(),...[...e.variableCollections.values()].flatMap(e=>e.modes.map(e=>e.modeId))];for(let e of n)/^0:\d+$/.test(e)&&(t=Math.max(t,Number(e.slice(2))+1));return t}function UY(e,t){let n=e.getReader(),r=(e,n=[])=>t.postMessage(e,n);t.onmessage=async e=>{if(e.data.type===`cancel`){t.close(),await n.cancel();return}try{let e=await n.read();if(e.done){r({type:`done`}),t.close();return}let i=e.value.slice();r({type:`chunk`,bytes:i},[i.buffer])}catch(e){r({type:`error`,message:tn(e)}),t.close()}}}function WY(e,t){return{original:()=>new Uint8Array(e.slice(0)),info:t,componentPages:t=>SY(e,t),recordPages:t=>CY(e,t).map(e=>e??null),patch:async(t,n)=>NY(e,t,n,await qt(n.compressionLevel))}}function GY(e){let t=new Set(e.nodes.keys()),n=new Map,r=new Set,i=new Set,a={createNode:e.createNode.bind(e),createNodeWithId:e.createNodeWithId.bind(e),updateNode:e.updateNode.bind(e),deleteNode:e.deleteNode.bind(e)};function o(t,i){if(!t||r.has(t))return;let a=e.getNode(t);if(!a)return;let o=n.get(t)??{};n.set(t,o);for(let e of i)e in o||Object.assign(o,{[e]:structuredClone(a[e])})}return e.createNode=(e,t,n,i)=>{o(t,[`childIds`]);let s=a.createNode(e,t,n,i);return r.add(s.id),s},e.createNodeWithId=(e,t,n,i)=>{o(n,[`childIds`]);let s=a.createNodeWithId(e,t,n,i);return r.add(s.id),s},e.updateNode=(t,n)=>{let i=r.has(t)?void 0:e.getNode(t);if(i){let e=Object.keys(n).filter(e=>!P(i[e],n[e]));e.length>0&&e.push(`source`),`componentId`in n&&e.push(`componentId`),(`fills`in n||`strokes`in n)&&e.push(`boundVariables`),o(t,e)}a.updateNode(t,n)},e.deleteNode=s=>{let c=e.getNode(s);o(c?.parentId,[`childIds`]);let l=c?[s]:[];for(;l.length>0;){let a=l.pop();if(!a)continue;let o=e.getNode(a);if(o)for(let e of o.childIds)l.push(e);t.has(a)?i.add(a):(r.delete(a),n.delete(a))}a.deleteNode(s)},{before:n,created:r,deleted:i,stop(){e.createNode=a.createNode,e.createNodeWithId=a.createNodeWithId,e.updateNode=a.updateNode,e.deleteNode=a.deleteNode}}}function KY(e,t,n){let r=[];for(let[n,i]of t.before){let a=e.getNode(n);if(!a||t.deleted.has(n))continue;let o={};for(let e of Object.keys(i))P(i[e],a[e])||Object.assign(o,{[e]:a[e]});Object.keys(o).length>0&&r.push([n,o])}return{created:[...t.created].map(t=>e.getNode(t)).filter(e=>e!==void 0).map(e=>[e.id,e]),updated:r,deleted:[...t.deleted],populatedRootIds:[...n]}}let qY=new WeakMap;function JY(e,t){let n=qY.get(e);n||(n=new Set(e.map(e=>JSON.stringify(e))),qY.set(e,n));let r=JSON.stringify(t);n.has(r)||(n.add(r),e.push(t))}function YY(e){return{derivedBounds:!0,onUnresolvedProperty:t=>JY(e,{kind:`property`,diagnostic:t}),onUnresolvedAssignment:t=>JY(e,{kind:`assignment`,diagnostic:t}),onUnresolvedBinding:t=>JY(e,{kind:`binding`,diagnostic:t}),onUnsupportedVariableExpression:t=>JY(e,{kind:`variable-expression`,diagnostic:t}),onMissingComponent:t=>JY(e,{kind:`component`,diagnostic:t}),onCyclicComponent:t=>JY(e,{kind:`cycle`,diagnostic:t}),onMissingSlotContent:t=>JY(e,{kind:`slot-content`,diagnostic:t}),onUnsupportedVariableType:t=>JY(e,{kind:`variable-type`,diagnostic:t})}}function XY(e,t=`all`){let n=[],r=BY(e,YY(n)),i=r.pages.map(e=>({sourceId:e.id,name:e.name,position:e.position,internalOnly:e.internalOnly})),a=new Map;for(let e of r.pages){let t=r.graphPageId(e.id);t&&a.set(t,e.id)}let o=()=>[...r.loadedPageIds].flatMap(e=>{let t=r.graphPageId(e);return t?[t]:[]});if(t===`all`)for(let e of i)e.internalOnly||r.loadPage(e.sourceId);else if(t===`first-page`){let e=i.find(e=>!e.internalOnly);e&&r.loadPage(e.sourceId)}let s=e=>{let t=GY(r.graph);try{let n=e();return{checkpoint:r.checkpoint(),populated:n,delta:KY(r.graph,t,o())}}finally{t.stop()}};return{session:r,diagnostics:n,checkpoint:()=>r.checkpoint(),graph:r.graph,pages:i,populate(e,t){let n=a.get(e);if(!n)throw Error(`Unknown graph page ${e}`);let i=!r.loadedPageIds.has(n);return s(()=>(r.loadPage(n,t),t?.(),i))},loadComponents(e,t){return s(()=>r.loadComponents(e,void 0,t))}}}let ZY,QY,$Y,eX=1e3;function tX(e,t,n){return e.map(([e,r])=>[e,r.buffer===t?new Uint8Array(n,r.byteOffset,r.byteLength):r])}function nX(e,t=[]){$Y?.postMessage(e,t)}function rX(e){if(!ZY)throw Error(`FIG session has no retained reader`);let{requestId:t}=e,n=performance.now(),r=()=>{let e=performance.now();e-n<1e3||(n=e,nX({type:`population-progress`,requestId:t}))},i=e.type===`populate`?ZY.populate(e.pageId,r):ZY.loadComponents(e.componentIds,r),{created:a,...o}=i.delta;for(let e=0;e<a.length;e+=eX)nX({type:`population-chunk`,requestId:t,created:a.slice(e,e+eX).map(([,e])=>e)});nX({type:`population-result`,requestId:t,baseRevision:e.baseRevision,populated:i.populated,checkpoint:i.checkpoint,delta:{...o,created:[]}})}async function iX(e){let{requestId:t}=e;try{if(!QY)throw Error(`FIG session has no original archive`);if(e.type===`original-archive`){let e=QY.original();$Y?.postMessage({type:`original-archive-result`,requestId:t,bytes:e},[e.buffer])}else e.type===`archive-info`?nX({type:`archive-info-result`,requestId:t,info:QY.info()}):e.type===`component-pages`?nX({type:`component-pages-result`,requestId:t,pageIds:QY.componentPages(e.componentIds)}):e.type===`record-pages`?nX({type:`record-pages-result`,requestId:t,pageIds:QY.recordPages(e.recordIds)}):(UY(await QY.patch(e.patch,e.input),e.port),nX({type:`patch-archive-result`,requestId:t}))}catch(e){nX({type:`archive-error`,requestId:t,error:tn(e)})}}function aX(e){try{if(e.type===`original-archive`||e.type===`archive-info`||e.type===`component-pages`||e.type===`record-pages`||e.type===`patch-archive`){iX(e);return}if(e.type===`dispose`){ZY=void 0,QY=void 0,nX({type:`disposed`}),$Y?.close(),$Y=void 0,self.close();return}if(e.type===`cancel`)return;if(e.type===`retire`){ZY=void 0;return}if(e.type===`edits`){ZY&&nM(ZY.graph,e.edits);return}rX(e)}catch(t){nX({type:`population-error`,requestId:e.type===`populate`||e.type===`load-components`?e.requestId:void 0,error:tn(t)})}}self.onmessage=async e=>{let t=e.data;$Y=t.port,$Y.onmessage=e=>aX(e.data),$Y.start();try{await Jt();let e=XY(t.buffer,t.options?.populate),n=e.session.archiveRecordInfo();QY=WY(t.buffer,()=>n),nX({type:`page-manifest`,pages:e.pages});let r=t.options?.populate===`first-page`||t.options?.populate===`none`;ZY=r?e:void 0;let i=r?t.buffer.slice(0):t.buffer,a=tM(e.graph);nX({type:`graph`,graph:{...a,images:tX(a.images,t.buffer,i),videos:tX(a.videos,t.buffer,i)},checkpoint:e.checkpoint(),archiveInfo:n,archive:r?i:void 0},[i])}catch(e){nX({type:`graph`,error:tn(e)})}}})();