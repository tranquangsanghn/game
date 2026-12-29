// Cú Thần: 0 thân · 1 cánh trái · 2 chân trái
const vec3 MA=vec3(.93,.92,.9),GO=vec3(1.,.72,.22),TE=vec3(.1,.95,.85),VI=vec3(.32,.16,.5),GY=vec3(.62,.63,.68);
vec3 mar(vec3 p){float v=abs(ns(p*3.+ns(p*7.))-.5);return mix(vec3(.55,.55,.62),MA,smoothstep(.0,.07,v));}
#if PHAN==0
M map(vec3 p){vec3 a=vec3(abs(p.x),p.yz);
 float b=el(p-vec3(0,.98,0),vec3(.5,.66,.44));M m=M(b,mar(p),.5);
 // giap nguc vay
 {float d=el(p-vec3(0,1.06,.04),vec3(.49,.5,.44));vec2 g=vec2(p.x*8.,p.y*8.);g.x+=.5*mod(floor(g.y),2.);vec2 c=vec2(fract(g.x)-.5,fract(g.y));float r=length(vec2(c.x,c.y-1.));float sc=smoothstep(.95,.75,r)*.018;d=max(d-sc,-(p.y-.72));d=max(d,p.y-1.42);if(p.z>0.)U(m,d*.7,mix(vec3(.6,.36,.1),GO,smoothstep(.98,.7,r)),.9);}
 U(m,(length(vec2(length(p.xz/vec2(1.12,1.))-.425,p.y-.72))-.055)*.85,VI,.4);U(m,sp((p-vec3(0,.72,.45))*vec3(1,1,1.6),.12)*.7,GO,.95);U(m,sp(p-vec3(0,.72,.5),.06),TE,1.3);
 // vay da
 for(int i=0;i<5;i++){float an=(float(i)-2.)*.5;vec3 q=p;q.xz=q.xz*ro(an);q-=vec3(0,.52,.43);q.yz=q.yz*ro(.18);U(m,bx(q,vec3(.09,.19,.025),.02),VI,.3);U(m,bx(q+vec3(0,.17,-.012),vec3(.095,.03,.025),.015),GO,.9);}
 // dau
 vec3 h=p-vec3(0,1.78,.04);vec3 ah=vec3(abs(h.x),h.yz);
 S(m,el(h,vec3(.47,.4,.4)),mar(p),.5,.08);
 {vec3 q=ah-vec3(.19,.0,.3);q.xz=q.xz*ro(.25);float r=length(q.xy);float an=atan(q.y,q.x);float d=el(q,vec3(.23,.24,.11));d-=.012*cos(an*18.)*smoothstep(.1,.2,r);S(m,d*.8,mix(MA,vec3(.72,.62,.5),smoothstep(.12,.23,r)*(.6+.4*cos(an*18.))),.35,.02);}
 {vec3 q=ah-vec3(.185,.01,.4);float d=sp(q,.125);U(m,to(q.xzy-vec3(0,.03,0),.125,.022),GO,.95);float r=length(q.xy-vec2(-.015,0));vec3 c=mix(TE,vec3(.02,.12,.15),1.-smoothstep(.045,.052,r));U(m,d,c,r<.05?.95:1.25);}
 {vec3 q=ah;S(m,cap(q,vec3(.24,.22,.08),vec3(.42,.52,-.02),.15,.025),mar(p),.4,.06);U(m,cap(q,vec3(.02,.09,.45),vec3(.32,.2,.33),.032,.02),GO,.9);}
 U(m,cap(h,vec3(0,-.02,.45),vec3(0,-.2,.53),.075,.012),GO,.95);
 // vong nguyet que
 for(int i=0;i<7;i++){float t=.25+float(i)*.36;vec3 c=vec3(sin(t)*.45,.2+.1*cos(t)*.6,cos(t)*.4);for(int j=0;j<2;j++){vec3 q=ah-c;q.xz=q.xz*ro(t);q.xy=q.xy*ro(-1.0+float(j)*-1.1);U(m,el(q-vec3(0,.08,0.02),vec3(.04,.1,.022))*.75,GO,.95);}}
 U(m,sp(h-vec3(0,.29,.37),.055),TE,1.3);
 // hao quang sau lung
 {vec3 q=p-vec3(0,1.75,-.42);float r=length(q.xy);U(m,length(vec2(r-.72,q.z))-.028,GO,.95);float an=atan(q.y,q.x),k=PI/8.;an=mod(an,k)-k*.5;vec2 w=r*vec2(cos(an),sin(an));U(m,cap(vec3(w,q.z),vec3(.75,0,0),vec3(.9,0,0),.035,.006),GO,.95);}
 return m;}
#elif PHAN==1
M map(vec3 p){M m=M(1e3,vec3(1),0.);
 vec3 b=p-vec3(.47,1.3,-.03);b.y=-b.y;b.xy=b.xy*ro(-.2);
 for(int i=0;i<6;i++){float f=float(i);vec3 q=b;q.zy=q.zy*ro(-.34+f*.17);float L=.48-.035*f;vec3 w=q-vec3(-.018*f+.03,L*.95,0);float d=el(w,vec3(.042,L,.12));vec3 c=mix(mar(p),GO,smoothstep(L*.58,L*.64,w.y));c=mix(c,GY,.5*(1.-smoothstep(.0,.012,abs(w.z)-.002)));U(m,d*.7,c,.5);}
 for(int i=0;i<4;i++){float f=float(i);vec3 q=b;q.zy=q.zy*ro(-.3+f*.24);vec3 w=q-vec3(.055,.24,0);U(m,el(w,vec3(.045,.27,.11))*.7,mix(MA,GY,smoothstep(-.1,.25,w.y)),.45);}
 S(m,el(b-vec3(.02,.05,0),vec3(.11,.17,.18)),mar(p),.5,.04);
 return m;}
#else
M map(vec3 p){vec3 a=p;M m=M(1e3,vec3(1),0.);
 // chan
 U(m,cap(a,vec3(.22,.5,0),vec3(.25,.22,.02),.2,.13),mar(p),.4);U(m,cap(a,vec3(.25,.25,.02),vec3(.25,.08,.03),.075,.08),GO,.9);
 for(int i=0;i<3;i++){float an=(float(i)-1.)*.55;vec3 t=vec3(.25+sin(an)*.24,.055,.03+cos(an)*.26);U(m,cap(a,vec3(.25,.08,.03),t,.07,.055),GO,.9);U(m,cap(a,t,t+vec3(sin(an)*.09,-.02,cos(an)*.09),.045,.01),vec3(.12),.8);}
 m.d=max(m.d,.015-p.x);return m;}
#endif
