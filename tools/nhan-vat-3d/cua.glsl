// Cua Giáp: 0 thân · 1 tay (bên trái, buông thẳng) · 2 chân (bên trái)
const vec3 RE=vec3(.93,.24,.16),DR=vec3(.55,.08,.1),CR=vec3(1.,.86,.66),NV=vec3(.12,.16,.32),GO=vec3(1.,.72,.2);
void claw(inout M m,vec3 p,float s,float op){p/=s;float d=el(p,vec3(.3,.34,.24));d=smi(d,el(p-vec3(-.16,.42,0),vec3(.16,.42,.17)),.12);
 vec3 q=p-vec3(.16,.12,0);q.xy=q.xy*ro(op);float u=el(q-vec3(.03,.3,0),vec3(.12,.34,.13));d=smi(d,u,.03);
 for(int i=0;i<4;i++){d=min(d,sp(p-vec3(-.0-.02*float(i),.36+.12*float(i),0),.045));}
 vec3 c=mix(RE,CR,smoothstep(.48,.72,p.y));c=mix(c,DR,.6*smoothstep(.55,.75,ns(p*9.)));S(m,d*s,c,.65,.02);}
#if PHAN==0
M map(vec3 p){vec3 a=vec3(abs(p.x),p.yz);
 float b=el(p-vec3(0,.98,0),vec3(.68,.47,.46));vec3 bc=RE;
 M m=M(b,bc,.65);
 {float d=el(p-vec3(0,.86,.13),vec3(.47,.42,.4));float bd=sin((p.y-.5)*36.);vec3 c=mix(CR*.75,CR,smoothstep(-.9,-.5,bd));S(m,d-.008*smoothstep(-.9,-.3,bd),c,.4,.02);}
 // mai tren
 {float d=el(p-vec3(0,1.18,-.05),vec3(.78,.36,.52));d=max(d,-(p.y-1.07-.12*a.x+.1*p.z));vec3 c=mix(RE,DR,smoothstep(.55,.7,ns(p*7.)));S(m,d-.02,c,.7,.03);}
 for(int i=0;i<4;i++){float f=float(i);vec3 o=vec3(.72-.17*f,1.24+.085*f,.12-.02*f);vec3 n=normalize(vec3(.8-.23*f,.55+.15*f,.1));S(m,cap(a,o-n*.08,o+n*.16,.085,.015),CR,.6,.03);}
 // mat cuong
 U(m,cap(a,vec3(.2,1.4,.22),vec3(.25,1.72,.32),.06,.05),DR,.5);
 eye(m,vec3(a.x,p.yz),vec3(.25,1.8,.34),vec3(.15,.15,.14),vec3(-.15,-.08,1.),vec3(.98,.75,.1),.62);
 {vec3 q=a-vec3(.25,1.8,.34);float d=sp(q,.172);d=max(d,-(q.y-.055+.35*q.x+.0*q.z));d=max(d,-(q.y-.02));U(m,d,RE,.6);}
 // mieng nham
 if(p.z>.2&&m.d<.05){float my=1.03+.28*p.x*p.x,lo=.89+1.3*p.x*p.x;if(p.y<my&&p.y>lo){m.c=vec3(.3,.03,.06);float t=abs(fract(p.x/.12)-.5)*2.;if(p.y>my-.06*t-.01)m.c=vec3(1.,.98,.92);if(p.y<lo+.035*t)m.c=vec3(1.,.98,.92);}else if(p.y<my+.022&&p.y>lo-.022)m.c=DR;}
 // giap vai vang + dai
 U(m,to((p-vec3(0,.6,.03))*vec3(.9,1,1),.37,.06),NV,.3);U(m,el(p-vec3(0,.6,.43),vec3(.12,.1,.05)),GO,.95);
 for(int i=0;i<2;i++){float g=float(i);vec3 j=vec3(.88+.04*g,.86-.2*g,-.22),e=vec3(1.0,.42-.2*g,-.18-.05*g);U(m,cap(a,vec3(.5,.86-.1*g,-.15),j,.08,.07),RE,.6);U(m,cap(a,j,e,.07,.015),DR,.6);}
 return m;}
#elif PHAN==1
M map(vec3 p){M m=M(1e3,vec3(1),0.);
 U(m,cap(p,vec3(.66,1.08,.05),vec3(.82,.84,.08),.13,.11),NV,.35);U(m,cap(p,vec3(.82,.84,.08),vec3(.82,.66,.1),.12,.13),RE,.65);
 vec3 q=p-vec3(.82,.53,.12);q.y=-q.y;claw(m,q,.56,.6);
 return m;}
#else
M map(vec3 p){vec3 a=p;M m=M(1e3,vec3(1),0.);
 // chan
 vec3 k=vec3(.38,.38,.12),f=vec3(.42,.12,.03);S(m,cap(a,vec3(.24,.58,0),k,.17,.14),NV,.35,.03);U(m,cap(a,k,f,.15,.12),RE,.65);S(m,sp(a-vec3(.385,.4,.22),.1),CR,.6,.03);S(m,max(el(a-vec3(.44,.08,.14),vec3(.17,.13,.27)),-p.y),RE,.65,.04);
 for(int i=0;i<2;i++)S(m,cap(a,vec3(.37+.14*float(i),.08,.33),vec3(.36+.16*float(i),.03,.46),.07,.02),CR,.6,.02);
 m.d=max(m.d,.015-p.x);return m;}
#endif
