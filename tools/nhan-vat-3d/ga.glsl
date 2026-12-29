// Vua Gà: 0 thân · 1 cánh trái · 2 chân trái
const vec3 WH=vec3(.99,.96,.9),RE=vec3(.9,.1,.12),GO=vec3(1.,.74,.18),OR=vec3(1.,.52,.08),TE=vec3(.05,.42,.45),BU=vec3(.12,.2,.5);
#if PHAN==0
M map(vec3 p){vec3 a=vec3(abs(p.x),p.yz);
 float b=el(p-vec3(0,.86,-.05),vec3(.6,.55,.62));b=smi(b,cap(p,vec3(0,1.1,.1),vec3(0,1.62,.18),.42,.32),.18);
 float an=atan(p.x,p.z-.1);float fe=0.;if(p.y>1.02&&p.y<1.5){vec2 g=vec2(an*4.5,p.y*7.);g.x+=.5*mod(floor(g.y),2.);vec2 c=vec2(fract(g.x)-.5,fract(g.y));fe=smoothstep(1.,.7,length(vec2(c.x,c.y-1.)));}
 vec3 c=mix(WH,mix(vec3(.85,.4,.05),GO,.4+.6*fe),smoothstep(1.0,1.1,p.y+.03*sin(an*14.))*(1.-smoothstep(1.46,1.54,p.y+.03*sin(an*12.))));
 M m=M(b-.015*fe,c,.2);m.d*=.85;
 // mat
 vec3 h=p-vec3(0,1.66,.2);vec3 ah=vec3(abs(h.x),h.yz);
 eye(m,vec3(ah.x,p.yz),vec3(.16,1.74,.44),vec3(.1,.125,.07),vec3(-.05,-.05,1.),vec3(.85,.3,.05),.7);
 U(m,cap(ah,vec3(.05,.175,.33),vec3(.27,.265,.22),.045,.03),vec3(.45,.2,.05),.2);
 {float d=cap(h,vec3(0,-.02,.28),vec3(0,-.07,.56),.13,.018);S(m,d,GO,.7,.02);U(m,cap(h,vec3(0,-.12,.27),vec3(0,-.14,.44),.08,.02),OR,.6);}
 S(m,el(ah-vec3(.075,-.27,.3),vec3(.075,.15,.06)),RE,.6,.02);S(m,el(ah-vec3(.27,-.04,.13),vec3(.05,.1,.12)),RE,.5,.03);
 // vuong mien
 {vec3 q=h-vec3(0,.38,-.02);float A=atan(q.x,q.z);float r=length(q.xz);float k=2.*PI/6.;float am=mod(A+k*.5,k)-k*.5;float top=.05+.15*(1.-abs(am)/(k*.5));float R0=.235+.18*q.y;float d=max(abs(r-R0)-.022,max(-q.y-.07,q.y-top));U(m,d*.7,GO,.97);U(m,to(q+vec3(0,.06,0),.23,.035),GO,.97);vec3 z=vec3(sin(am)*r,q.y,cos(am)*r);U(m,sp(z-vec3(0,.21,.272),.036),GO,.97);U(m,sp(z-vec3(0,.02,.255),.04),mod(floor(A/k+.5),2.)==0.?RE:vec3(.1,.45,.95),.98);
  U(m,el(q,vec3(.2,.13,.2)),RE*.7,.1);}
 // mao gay
 for(int i=0;i<4;i++){float f=float(i);S(m,sp(h-vec3(0,.5-.19*f,-.36-.05*f+.012*f*f),.15-.02*f),RE,.5,.05);}
 // co long trang + ao choang
 {vec3 q=p-vec3(0,1.12,.06);float A=atan(q.x,q.z);float r=length(q.xz);float d=length(vec2(r-.45,q.y+.1*q.z))-.095-.02*ns(p*20.);if(true)U(m,d*.75,mix(WH,vec3(.05),step(.93,sin(A*13.)*sin(q.y*30.+A*5.))),.05);U(m,sp(p-vec3(0,1.03,.56),.085),GO,.97);U(m,sp(p-vec3(0,1.03,.62),.05),RE,.98);}
 {vec3 q=p-vec3(0,0,-.1);float y=clamp((1.1-p.y)/.95,0.,1.);float A=atan(q.x,-q.z);float r=length(q.xz);float R0=.42+.5*sqrt(y)+.035*sin(A*9.)*y;float d=abs(r-R0)-.022;d=max(d,p.y-1.12);d=max(d,.17-p.y);d=max(d,(abs(A)-1.25)*r);U(m,d*.55,p.y<.26?WH:mix(vec3(.62,.03,.12),vec3(.8,.08,.16),.5+.5*sin(A*9.)),p.y<.26?.05:.3);}
 // long duoi
 for(int i=0;i<7;i++){float f=float(i)-3.;vec3 q=p-vec3(0,1.0,-.62);q.xy=q.xy*ro(f*.27);float t=clamp(q.y/1.0,0.,1.);vec3 ce=vec3(0,t*1.0,-.55*sin(t*2.5));vec3 z=q-ce;float w=.02+.12*sin(min(t*3.0+.15,3.05));float d=length(vec3(max(abs(z.x)-w,0.)*1.,z.y,z.z))-.03;vec3 cc=mod(f+3.,3.)==0.?TE:(mod(f+3.,3.)==1.?BU:vec3(.75,.12,.1));U(m,d*.6,mix(cc,GO,smoothstep(.8,.86,t)),.55);}
 return m;}
#elif PHAN==1
M map(vec3 p){M m=M(1e3,vec3(1),0.);
 vec3 a=p;
 // canh
 {vec3 e=a-vec3(.56,1.0,.08);e.xy=e.xy*ro(.45);S(m,el(e-vec3(0.04,-.1,.0),vec3(.12,.3,.3)),WH,.2,.04);for(int i=0;i<4;i++){float f=float(i);vec3 q=e;q.yz=q.yz*ro(-.35+.3*f);vec3 w=q-vec3(.07,-.33,.0);U(m,el(w,vec3(.05,.24,.085))*.8,mix(GO,WH,smoothstep(-.16,-.02,w.y)),.25);}}
 return m;}
#else
M map(vec3 p){vec3 a=p;M m=M(1e3,vec3(1),0.);
 // chan
 U(m,cap(a,vec3(.25,.42,0),vec3(.27,.28,.02),.2,.11),WH,.2);U(m,cap(a,vec3(.27,.32,.02),vec3(.28,.06,.04),.06,.065),OR,.5);
 for(int i=0;i<3;i++){float t=(float(i)-1.)*.55;U(m,cap(a,vec3(.28,.06,.04),vec3(.28+sin(t)*.3,.035,.04+cos(t)*.32),.065,.035),OR,.5);}U(m,cap(a,vec3(.28,.06,.04),vec3(.28,.04,-.14),.05,.03),OR,.5);
 m.d=max(m.d,.015-p.x);return m;}
#endif
